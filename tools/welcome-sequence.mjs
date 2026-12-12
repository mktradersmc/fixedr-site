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
 * Exit 0 = gruen, 1 = Befund, 2 = Aufruf falsch.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { checkIssue } from './check-newsletter-issue.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'marketing', 'welcome');
const HTML_DIR = path.join(DIR, 'html');
const DAYS = [0, 2, 5, 9, 14];

export const FOOTER = [
  "You're getting this because you joined the waitlist on fixedr.com and confirmed your address. Unsubscribe with one click: {{ unsubscribe }}",
  '[IMPRINT] · FixedR is software, not investment advice. Trading involves risk of loss.',
];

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

export function textOf(mail) {
  return `Subject: ${mail.subject}\nPreheader: ${mail.preheader}\n\n${mail.body}\n\n—\n${FOOTER.join('\n')}\n`;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s).replace(/\{\{ unsubscribe \}\}/g, '<a href="{{ unsubscribe }}" style="color:#5f6670;">{{ unsubscribe }}</a>');

/** Absaetze, Aufzaehlungen (- / 1.), sonst nichts — eine Spalte, keine Bilder, keine Zaehlpixel von uns. */
export function htmlOf(mail) {
  const P = 'margin:0 0 16px 0;';
  const blocks = mail.body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean).map((b) => {
    const lines = b.split(/\n/);
    if (lines.every((l) => /^- /.test(l))) return `<ul style="margin:0 0 16px 0;padding-left:20px;">${lines.map((l) => `<li style="margin:0 0 8px 0;">${inline(l.slice(2))}</li>`).join('')}</ul>`;
    if (lines.every((l) => /^\d+\. /.test(l))) return `<ol style="margin:0 0 16px 0;padding-left:20px;">${lines.map((l) => `<li style="margin:0 0 8px 0;">${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    return `<p style="${P}">${lines.map(inline).join('<br>')}</p>`;
  });
  return `<!DOCTYPE html>
<!-- FXR-3089 — erzeugt von tools/welcome-sequence.mjs aus marketing/welcome/mail-${mail.mail}.md; nicht von Hand aendern. -->
<html lang="en">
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
<p style="margin:12px 0 8px 0;">You're getting this because you joined the waitlist on fixedr.com and confirmed your address. <a href="{{ unsubscribe }}" style="color:#5f6670;">Unsubscribe with one click</a>.</p>
<p style="margin:0;">[IMPRINT] · FixedR is software, not investment advice. Trading involves risk of loss.</p>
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

export function checkSequence(mails, { final = false, html = null } = {}) {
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
    for (const f of checkIssue(textOf(m), { final })) add(f.rule, `${where}: ${f.detail}`);
    if (html && html[m.mail] !== undefined) {
      if (toLf(html[m.mail]) !== htmlOf(m)) add('html.inSync', `${where}: html/mail-${m.mail}.html differs from the .md — run build`);
      for (const f of checkIssue(html[m.mail], { final })) add(f.rule, `${where} (html): ${f.detail}`);
    } else if (html) add('html.inSync', `${where}: html/mail-${m.mail}.html missing — run build`);
  }
  const m2 = sorted.find((m) => m.mail === 2);
  if (m2) {
    if (linksIn(m2.body) !== 1) add('mail2.oneLink', `mail 2 has ${linksIn(m2.body)} links, exactly one (the clip) expected`);
    if (/\b(buy|price|discount|offer ends|sign up now|apply now)\b/i.test(m2.body.replace(/No offer in this mail/i, ''))) add('mail2.oneLink', 'mail 2 contains a call to buy');
  }
  const m1 = sorted.find((m) => m.mail === 1);
  if (m1 && !(/\bfirm\b/i.test(m1.body) && /\bplatform\b/i.test(m1.body) && /reply/i.test(m1.body))) add('mail1.question', 'mail 1 must ask for firm and platform by reply');
  return findings;
}

function readMails() {
  return readdirSync(DIR).filter((n) => /^mail-\d\.md$/.test(n)).sort().map((n) => parseMail(readText(path.join(DIR, n))));
}

function readHtml(mails) {
  const out = {};
  for (const m of mails) {
    const f = path.join(HTML_DIR, `mail-${m.mail}.html`);
    if (existsSync(f)) out[m.mail] = readText(f);
  }
  return out;
}

function build() {
  mkdirSync(HTML_DIR, { recursive: true });
  const mails = readMails();
  for (const m of mails) writeFileSync(path.join(HTML_DIR, `mail-${m.mail}.html`), htmlOf(m));
  console.log(`gebaut: ${mails.length} Mails nach ${path.relative(ROOT, HTML_DIR)}`);
  return 0;
}

function report(findings) {
  for (const f of findings) console.log(`   ${f.rule}: ${f.detail}`);
  return findings.length ? 1 : 0;
}

function rotprobe() {
  const good = readMails();
  const clone = () => good.map((m) => ({ ...m }));
  const edit = (n, fn) => { const c = clone(); const m = c.find((x) => x.mail === n); fn(m); return c; };
  const cases = [
    ['sequence.days', clone().filter((m) => m.mail !== 4)],
    ['sequence.days', edit(3, (m) => { m.day = 4; })],
    ['sequence.head', edit(2, (m) => { m.preheader = ''; })],
    ['sequence.sender', edit(3, (m) => { m.body = m.body.replace(/\nMichael\s*$/, '\nThe FixedR team'); })],
    ['mail2.oneLink', edit(2, (m) => { m.body += '\n\nSee https://fixedr.com/pricing'; })],
    ['mail2.oneLink', edit(2, (m) => { m.body = m.body.replace('No offer in this mail.', 'Buy now at a discount.'); })],
    ['mail1.question', edit(1, (m) => { m.body = m.body.replace(/One question[^\n]*/, ''); })],
    ['noMoney', edit(4, (m) => { m.body += '\nThat challenge cost $600.'; })],
    ['noInternals', edit(5, (m) => { m.body += '\nDrafted with an LLM.'; })],
    ['noPromise', edit(3, (m) => { m.body += '\nYou are guaranteed to pass.'; })],
  ];
  let bad = 0;
  const base = checkSequence(good);
  if (base.length) { console.error('ROT: Strecke selbst ist nicht gruen'); report(base); bad += 1; }
  for (const [rule, mails] of cases) {
    const hit = checkSequence(mails).some((f) => f.rule === rule);
    console.log(`${hit ? 'rot wie erwartet' : 'FEHLT'}  ${rule}`);
    if (!hit) bad += 1;
  }
  const htmlHit = checkSequence(good, { html: { ...readHtml(good), 3: '<p>stale</p>' } }).some((f) => f.rule === 'html.inSync');
  console.log(`${htmlHit ? 'rot wie erwartet' : 'FEHLT'}  html.inSync`);
  if (!htmlHit) bad += 1;
  // FXR-3400: dieselbe Strecke als CRLF-Ausspielung (Quellen und HTML) muss genauso gruen sein wie mit LF.
  const lfSources = readdirSync(DIR).filter((n) => /^mail-\d\.md$/.test(n)).sort().map((n) => readText(path.join(DIR, n)));
  const crlf = (t) => t.replace(/\n/g, '\r\n');
  const crlfMails = lfSources.map((t) => parseMail(crlf(t)));
  const crlfHtml = Object.fromEntries(Object.entries(readHtml(good)).map(([k, v]) => [k, crlf(v)]));
  const crlfFindings = checkSequence(crlfMails, { html: crlfHtml });
  const crlfSame = JSON.stringify(crlfMails) === JSON.stringify(good);
  console.log(`${!crlfFindings.length && crlfSame ? 'gruen wie erwartet' : 'ROT'}  crlf.neutral`);
  if (crlfFindings.length || !crlfSame) { report(crlfFindings); bad += 1; }
  const finalHit = checkSequence(good, { final: true }).some((f) => f.rule === 'final.placeholders');
  console.log(`${finalHit ? 'rot wie erwartet' : 'FEHLT'}  final.placeholders`);
  if (!finalHit) bad += 1;
  return bad ? 1 : 0;
}

function main(argv) {
  if (argv.includes('--rotprobe')) return rotprobe();
  if (argv[0] === 'build') return build();
  if (argv[0] === 'check') {
    const mails = readMails();
    const findings = checkSequence(mails, { final: argv.includes('--final'), html: readHtml(mails) });
    console.log(findings.length ? `ROT  ${findings.length} Befund(e)` : `gruen  ${mails.length} Mails`);
    const open = mails.flatMap((m) => (textOf(m).match(/\[\[[^\]]*\]\]/g) || []).map((p) => `mail ${m.mail}: ${p}`));
    if (open.length && !argv.includes('--final')) { console.log(`offene Platzhalter (${open.length}):`); for (const o of open) console.log(`   ${o}`); }
    return report(findings);
  }
  console.error('Aufruf: node tools/welcome-sequence.mjs build | check [--final] | --rotprobe');
  return 2;
}

if (process.argv[1] && process.argv[1].endsWith('welcome-sequence.mjs')) process.exitCode = main(process.argv.slice(2));
