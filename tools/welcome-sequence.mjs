#!/usr/bin/env node
/**
 * FXR-3089 — Willkommensstrecke (FXR-3027 Abschnitt 2): fuenf Mails nach dem Double-Opt-in.
 *
 *   node tools/welcome-sequence.mjs build        marketing/welcome/mail-N.md → marketing/welcome/html/mail-N.html (Brevo-fertig)
 *   node tools/welcome-sequence.mjs check        prueft Text und HTML jeder Mail und die Strecke als Ganzes
 *   node tools/welcome-sequence.mjs check --final   wie check, dazu: kein [[…]] und kein [IMPRINT] mehr (vor dem Einspielen)
 *   node tools/welcome-sequence.mjs --rotprobe   jede Regel muss an einem kaputten Beispiel rot werden
 *
 * Quelle ist allein die .md-Datei je Mail (Kopf: mail, day, subject, preheader); Fusszeile und HTML erzeugt dieses
 * Werkzeug, damit sie nicht auseinanderlaufen. Pro Mail gelten die Regeln der Newsletter-Pruefung (FXR-3074:
 * Abmeldung, Impressum, keine Anlageberatung, warum diese Mail, keine Interna, keine Versprechen, keine Geldbetraege),
 * dazu fuer die Strecke:
 *   sequence.days        genau fuenf Mails an Tag 0, 2, 5, 9, 14 (FXR-3027)
 *   sequence.head        jede Mail hat Betreff und Vorschauzeile, die Vorschauzeile ist nicht der erste Satz
 *   sequence.sender      jede Mail endet mit Michael (Absender ist Michael, nicht „das FixedR-Team")
 *   mail2.oneLink        Mail 2 hat genau einen Link (den Clip) und keinen Kaufaufruf
 *   mail1.question       Mail 1 fragt nach Firma und Plattform (Antwortschleife FXR-3090)
 *   html.inSync          das HTML entspricht dem, was build aus der .md erzeugt
 * FXR-3379 — deutsche Fassung: marketing/welcome/de/mail-N.md → marketing/welcome/de/html/mail-N.html. build, check und
 * --rotprobe laufen ueber beide Sprachen; die deutsche Strecke hat deutsche Fusszeile und dieselben Regeln mit deutschem
 * Wortlaut (Newsletter-Pruefung mit lang: 'de', Kaufaufruf und Frage in Mail 1/2 auf Deutsch).
 * Exit 0 = gruen, 1 = Befund, 2 = Aufruf falsch.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { checkIssue } from './check-newsletter-issue.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'marketing', 'welcome');
const DAYS = [0, 2, 5, 9, 14];

export const FOOTER = [
  "You're getting this because you joined the waitlist on fixedr.com and confirmed your address. Unsubscribe with one click: {{ unsubscribe }}",
  '[IMPRINT] · FixedR is software, not investment advice. Trading involves risk of loss.',
];

/** FXR-3379 — je Sprache: Ordner, Fusszeile (Text und HTML) und der Wortlaut der Strecken-Regeln. */
export const LANGS = {
  en: {
    dir: DIR,
    source: 'marketing/welcome',
    footer: FOOTER,
    footerHtml: [
      'You\'re getting this because you joined the waitlist on fixedr.com and confirmed your address. <a href="{{ unsubscribe }}" style="color:#5f6670;">Unsubscribe with one click</a>.',
      '[IMPRINT] · FixedR is software, not investment advice. Trading involves risk of loss.',
    ],
    noOffer: /No offer in this mail/i,
    buy: /\b(buy|price|discount|offer ends|sign up now|apply now)\b/i,
    question: [/\bfirm\b/i, /\bplatform\b/i, /reply/i],
  },
  de: {
    dir: path.join(DIR, 'de'),
    source: 'marketing/welcome/de',
    footer: [
      'Du bekommst diese Mail, weil du dich auf fixedr.com in die Warteliste eingetragen und deine Adresse bestätigt hast. Mit einem Klick abmelden: {{ unsubscribe }}',
      '[IMPRINT] · FixedR ist Software, keine Anlageberatung. Trading birgt das Risiko von Verlusten.',
    ],
    footerHtml: [
      'Du bekommst diese Mail, weil du dich auf fixedr.com in die Warteliste eingetragen und deine Adresse bestätigt hast. <a href="{{ unsubscribe }}" style="color:#5f6670;">Mit einem Klick abmelden</a>.',
      '[IMPRINT] · FixedR ist Software, keine Anlageberatung. Trading birgt das Risiko von Verlusten.',
    ],
    noOffer: /Kein Angebot in dieser Mail/i,
    buy: /\b(kaufen|kauf|preis|preise|rabatt|angebot endet|jetzt anmelden|jetzt bewerben)\b/i,
    question: [/\bFirma\b/i, /\bPlattform\b/i, /antworte/i],
  },
};
const htmlDir = (lang) => path.join(LANGS[lang].dir, 'html');

/** FXR-3400: Zeilenenden neutral lesen — ein Arbeitsbaum mit core.autocrlf=true liefert CRLF, sonst LF; die Pruefung sieht immer LF. */
export const toLf = (text) => text.replace(/\r\n/g, '\n');
const readText = (file) => toLf(readFileSync(file, 'utf8'));

export function parseMail(source) {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(toLf(source));
  if (!m) return null;
  const head = {};
  for (const line of m[1].split('\n')) {
    const kv = /^(\w+):\s*(.*)$/.exec(line);
    if (kv) head[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1');
  }
  return { mail: Number(head.mail), day: Number(head.day), subject: head.subject || '', preheader: head.preheader || '', body: m[2].trim() };
}

export function textOf(mail, lang = 'en') {
  return `Subject: ${mail.subject}\nPreheader: ${mail.preheader}\n\n${mail.body}\n\n—\n${LANGS[lang].footer.join('\n')}\n`;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s).replace(/\{\{ unsubscribe \}\}/g, '<a href="{{ unsubscribe }}" style="color:#5f6670;">{{ unsubscribe }}</a>');

/** Absaetze, Aufzaehlungen (- / 1.), sonst nichts — eine Spalte, keine Bilder, keine Zaehlpixel von uns. */
export function htmlOf(mail, lang = 'en') {
  const L = LANGS[lang];
  const P = 'margin:0 0 16px 0;';
  const blocks = mail.body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean).map((b) => {
    const lines = b.split(/\n/);
    if (lines.every((l) => /^- /.test(l))) return `<ul style="margin:0 0 16px 0;padding-left:20px;">${lines.map((l) => `<li style="margin:0 0 8px 0;">${inline(l.slice(2))}</li>`).join('')}</ul>`;
    if (lines.every((l) => /^\d+\. /.test(l))) return `<ol style="margin:0 0 16px 0;padding-left:20px;">${lines.map((l) => `<li style="margin:0 0 8px 0;">${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    return `<p style="${P}">${lines.map(inline).join('<br>')}</p>`;
  });
  return `<!DOCTYPE html>
<!-- FXR-3089 — erzeugt von tools/welcome-sequence.mjs aus ${L.source}/mail-${mail.mail}.md; nicht von Hand aendern. -->
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(mail.subject)}</title>
</head>
<body style="margin:0;padding:0;background:#f7f7f4;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(mail.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f7f4;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #dcdfe3;border-radius:6px;">
<tr><td style="padding:28px 28px 8px 28px;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.55;color:#1c1f23;">
${blocks.join('\n')}
</td></tr>
<tr><td style="padding:8px 28px 24px 28px;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:12px;line-height:1.5;color:#5f6670;border-top:1px solid #eceef0;">
<p style="margin:12px 0 8px 0;">${L.footerHtml[0]}</p>
<p style="margin:0;">${L.footerHtml[1]}</p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>
`;
}

/** Linkstellen im Text: [[Link: …]] (noch offen) oder eine Adresse. */
const linksIn = (body) => (body.match(/\[\[Link:[^\]]*\]\]|https?:\/\/\S+/g) || []).length;

export function checkSequence(mails, { final = false, html = null, lang = 'en' } = {}) {
  const L = LANGS[lang];
  const findings = [];
  const add = (rule, detail) => findings.push({ rule, detail });
  const sorted = mails.slice().sort((a, b) => a.mail - b.mail);
  const days = sorted.map((m) => m.day);
  if (sorted.length !== 5 || days.join() !== DAYS.join()) add('sequence.days', `expected days ${DAYS.join(', ')}, got ${days.join(', ') || 'none'}`);
  for (const m of sorted) {
    const where = `mail ${m.mail}`;
    if (!m.subject || !m.preheader) add('sequence.head', `${where}: subject and preheader are required`);
    else if (m.body.split(/\n/).slice(0, 3).join(' ').includes(m.preheader)) add('sequence.head', `${where}: preheader repeats the opening`);
    if (!/\n\s*Michael(\n|$)/.test(`\n${m.body.split(/\n/).slice(-3).join('\n')}`)) add('sequence.sender', `${where}: must end with Michael`);
    for (const f of checkIssue(textOf(m, lang), { final, lang })) add(f.rule, `${where}: ${f.detail}`);
    if (html && html[m.mail] !== undefined) {
      if (toLf(html[m.mail]) !== htmlOf(m, lang)) add('html.inSync', `${where}: html/mail-${m.mail}.html differs from the .md — run build`);
      for (const f of checkIssue(html[m.mail], { final, lang })) add(f.rule, `${where} (html): ${f.detail}`);
    } else if (html) add('html.inSync', `${where}: html/mail-${m.mail}.html missing — run build`);
  }
  const m2 = sorted.find((m) => m.mail === 2);
  if (m2) {
    if (linksIn(m2.body) !== 1) add('mail2.oneLink', `mail 2 has ${linksIn(m2.body)} links, exactly one (the clip) expected`);
    if (L.buy.test(m2.body.replace(L.noOffer, ''))) add('mail2.oneLink', 'mail 2 contains a call to buy');
  }
  const m1 = sorted.find((m) => m.mail === 1);
  if (m1 && !L.question.every((re) => re.test(m1.body))) add('mail1.question', 'mail 1 must ask for firm and platform by reply');
  return findings;
}

const sourceFiles = (lang) => readdirSync(LANGS[lang].dir).filter((n) => /^mail-\d\.md$/.test(n)).sort();

function readMails(lang = 'en') {
  return sourceFiles(lang).map((n) => parseMail(readText(path.join(LANGS[lang].dir, n))));
}

function readHtml(mails, lang = 'en') {
  const out = {};
  for (const m of mails) {
    const f = path.join(htmlDir(lang), `mail-${m.mail}.html`);
    if (existsSync(f)) out[m.mail] = readText(f);
  }
  return out;
}

function build() {
  for (const lang of Object.keys(LANGS)) {
    mkdirSync(htmlDir(lang), { recursive: true });
    const mails = readMails(lang);
    for (const m of mails) writeFileSync(path.join(htmlDir(lang), `mail-${m.mail}.html`), htmlOf(m, lang));
    console.log(`gebaut: ${mails.length} Mails nach ${path.relative(ROOT, htmlDir(lang))}`);
  }
  return 0;
}

function report(findings) {
  for (const f of findings) console.log(`   ${f.rule}: ${f.detail}`);
  return findings.length ? 1 : 0;
}

/** FXR-3379 — Wortlaut der kaputten Beispiele je Sprache. */
const PROBE = {
  en: { team: '\nThe FixedR team', link: '\n\nSee https://fixedr.com/pricing', offer: ['No offer in this mail.', 'Buy now at a discount.'], question: /One question[^\n]*/,
    money: '\nThat challenge cost $600.', internals: '\nDrafted with an LLM.', promise: '\nYou are guaranteed to pass.' },
  de: { team: '\nDas FixedR-Team', link: '\n\nSiehe https://fixedr.com/de/pricing', offer: ['Kein Angebot in dieser Mail.', 'Jetzt mit Rabatt kaufen.'], question: /Eine Frage[^\n]*/,
    money: '\nDie Challenge hat $600 gekostet.', internals: '\nGeschrieben mit einem LLM.', promise: '\nDu bestehst garantiert.' },
};

function rotprobe() {
  let bad = 0;
  for (const lang of Object.keys(LANGS)) {
    console.log(`— ${lang}`);
    bad += rotprobeLang(lang);
  }
  return bad ? 1 : 0;
}

function rotprobeLang(lang) {
  const P = PROBE[lang];
  const opt = { lang };
  const good = readMails(lang);
  const clone = () => good.map((m) => ({ ...m }));
  const edit = (n, fn) => { const c = clone(); const m = c.find((x) => x.mail === n); fn(m); return c; };
  const cases = [
    ['sequence.days', clone().filter((m) => m.mail !== 4)],
    ['sequence.days', edit(3, (m) => { m.day = 4; })],
    ['sequence.head', edit(2, (m) => { m.preheader = ''; })],
    ['sequence.sender', edit(3, (m) => { m.body = m.body.replace(/\nMichael\s*$/, P.team); })],
    ['mail2.oneLink', edit(2, (m) => { m.body += P.link; })],
    ['mail2.oneLink', edit(2, (m) => { m.body = m.body.replace(P.offer[0], P.offer[1]); })],
    ['mail1.question', edit(1, (m) => { m.body = m.body.replace(P.question, ''); })],
    ['noMoney', edit(4, (m) => { m.body += P.money; })],
    ['noInternals', edit(5, (m) => { m.body += P.internals; })],
    ['noPromise', edit(3, (m) => { m.body += P.promise; })],
  ];
  let bad = 0;
  const base = checkSequence(good, opt);
  if (base.length) { console.error('ROT: Strecke selbst ist nicht gruen'); report(base); bad += 1; }
  for (const [rule, mails] of cases) {
    const hit = checkSequence(mails, opt).some((f) => f.rule === rule);
    console.log(`${hit ? 'rot wie erwartet' : 'FEHLT'}  ${rule}`);
    if (!hit) bad += 1;
  }
  const htmlHit = checkSequence(good, { ...opt, html: { ...readHtml(good, lang), 3: '<p>stale</p>' } }).some((f) => f.rule === 'html.inSync');
  console.log(`${htmlHit ? 'rot wie erwartet' : 'FEHLT'}  html.inSync`);
  if (!htmlHit) bad += 1;
  // FXR-3400: dieselbe Strecke als CRLF-Ausspielung (Quellen und HTML) muss genauso gruen sein wie mit LF.
  const lfSources = sourceFiles(lang).map((n) => readText(path.join(LANGS[lang].dir, n)));
  const crlf = (t) => t.replace(/\n/g, '\r\n');
  const crlfMails = lfSources.map((t) => parseMail(crlf(t)));
  const crlfHtml = Object.fromEntries(Object.entries(readHtml(good, lang)).map(([k, v]) => [k, crlf(v)]));
  const crlfFindings = checkSequence(crlfMails, { ...opt, html: crlfHtml });
  const crlfSame = JSON.stringify(crlfMails) === JSON.stringify(good);
  console.log(`${!crlfFindings.length && crlfSame ? 'gruen wie erwartet' : 'ROT'}  crlf.neutral`);
  if (crlfFindings.length || !crlfSame) { report(crlfFindings); bad += 1; }
  const finalHit = checkSequence(good, { ...opt, final: true }).some((f) => f.rule === 'final.placeholders');
  console.log(`${finalHit ? 'rot wie erwartet' : 'FEHLT'}  final.placeholders`);
  if (!finalHit) bad += 1;
  return bad;
}

function main(argv) {
  if (argv.includes('--rotprobe')) return rotprobe();
  if (argv[0] === 'build') return build();
  if (argv[0] === 'check') {
    let exit = 0;
    for (const lang of Object.keys(LANGS)) {
      const mails = readMails(lang);
      const findings = checkSequence(mails, { lang, final: argv.includes('--final'), html: readHtml(mails, lang) });
      console.log(findings.length ? `ROT  ${lang}: ${findings.length} Befund(e)` : `gruen  ${lang}: ${mails.length} Mails`);
      const open = mails.flatMap((m) => (textOf(m, lang).match(/\[\[[^\]]*\]\]/g) || []).map((p) => `mail ${m.mail}: ${p}`));
      if (open.length && !argv.includes('--final')) { console.log(`offene Platzhalter (${open.length}):`); for (const o of open) console.log(`   ${o}`); }
      exit = Math.max(exit, report(findings));
    }
    return exit;
  }
  console.error('Aufruf: node tools/welcome-sequence.mjs build | check [--final] | --rotprobe');
  return 2;
}

if (process.argv[1] && process.argv[1].endsWith('welcome-sequence.mjs')) process.exitCode = main(process.argv.slice(2));
