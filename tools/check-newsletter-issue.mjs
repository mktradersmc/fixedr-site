#!/usr/bin/env node
/**
 * FXR-3074 — Pruefung einer Newsletter-Ausgabe (Text oder HTML) vor dem Versand.
 *
 *   node tools/check-newsletter-issue.mjs <datei> [<datei> …]          Vorlage: Platzhalter erlaubt
 *   node tools/check-newsletter-issue.mjs --final <datei>              gesetzte Ausgabe: keine [[…]], kein [IMPRINT]
 *   node tools/check-newsletter-issue.mjs --rotprobe                   jede Regel muss an einem kaputten Beispiel rot werden
 *   node tools/check-newsletter-issue.mjs --lang=de <datei>            deutsche Fassung (FXR-3379); ohne Angabe gilt
 *                                                                      Deutsch fuer Dateien unter einem Ordner de/, sonst Englisch
 *
 * Regeln (FXR-3027 Abschnitt 2, FXR-3074):
 *   footer.unsubscribe   Abmeldung mit einem Klick (Platzhalter des Versanddienstes {{ unsubscribe }})
 *   footer.imprint       Impressum (bis FXR-3028 der Platzhalter [IMPRINT]; --final verlangt den echten Text)
 *   footer.noAdvice      "not investment advice" und "risk of loss"
 *   footer.why           warum der Leser die Mail bekommt (Warteliste, bestaetigt)
 *   noInternals          keine Modell-/Anbieter-/Werkzeug-Interna im Kundentext (memory keine-llm-interna-fuer-kunden)
 *   noPromise            keine Ergebnisversprechen (pass guaranteed, guaranteed profit …)
 *   noMoney              Rubrik „Real time" in R, nie in Geld: keine Betraege mit $/€/USD/EUR
 *   final.placeholders   (--final) keine [[…]] und kein [IMPRINT] mehr
 * Exit 0 = gruen, 1 = Befund, 2 = Aufruf falsch.
 */
import { readFileSync } from 'node:fs';

const INTERNALS = /\b(claude|anthropic|openai|gpt-?\d|deepseek|qwen|sonnet|opus|haiku|llm|language model|tokens?\b|prompt)\b/i;
const PROMISE = /\b(guaranteed?|pass (your|the) (challenge|evaluation) for sure|risk[- ]free|sure profit|can'?t lose)\b/i;
const MONEY = /([$€]\s?\d|\d\s?(usd|eur|€|\$)\b)/i;

// FXR-3379 — dieselben Regeln fuer die deutsche Fassung: die Fusszeile hat deutschen Wortlaut, die Versprechen deutsche
// Woerter. Englisch bleibt unveraendert der Standard.
const WORDING = {
  en: {
    unsubscribe: /unsubscribe/i,
    imprint: /\bimprint\b|\blegal notice\b/i,
    advice: [/not investment advice/i, /risk of loss/i],
    why: [/joined the waitlist/i, /confirmed your address/i],
    promise: PROMISE,
  },
  de: {
    unsubscribe: /abmelden|abmeldung/i,
    imprint: /\bimpressum\b/i,
    advice: [/keine Anlageberatung/i, /Risiko von Verlusten/i],
    why: [/in die Warteliste eingetragen/i, /Adresse bestätigt/i],
    promise: /\b(garantiert|garantie|sicher bestanden|risikolos|ohne Risiko|kein Verlust)\b/i,
  },
};

/** Sprache einer Datei: Ordner de/ → Deutsch, sonst Englisch. */
export const langOfFile = (file) => (/(^|[\\/])de[\\/]/.test(file) ? 'de' : 'en');

function visibleText(source) {
  return source
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<a[^>]*href="\{\{\s*unsubscribe\s*\}\}"[^>]*>/gi, ' {{ unsubscribe }} ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ');
}

export function checkIssue(source, { final = false, lang = 'en' } = {}) {
  const w = WORDING[lang] || WORDING.en;
  const text = visibleText(source);
  const findings = [];
  const need = (ok, rule, detail) => { if (!ok) findings.push({ rule, detail }); };
  need(/\{\{\s*unsubscribe\s*\}\}/.test(text) && w.unsubscribe.test(text.replace(/\{\{\s*unsubscribe\s*\}\}/g, '')), 'footer.unsubscribe', 'one-click unsubscribe link {{ unsubscribe }} with visible wording');
  need(/\[IMPRINT\]/.test(text) || w.imprint.test(text), 'footer.imprint', 'imprint placeholder [IMPRINT] or the real imprint');
  need(w.advice.every((re) => re.test(text)), 'footer.noAdvice', lang === 'de' ? '"keine Anlageberatung" and "Risiko von Verlusten"' : '"not investment advice" and "risk of loss"');
  need(w.why.every((re) => re.test(text)), 'footer.why', 'why the reader gets this mail');
  const internal = text.match(INTERNALS);
  need(!internal, 'noInternals', internal ? `found "${internal[0]}"` : '');
  const promise = text.match(w.promise) || text.match(PROMISE);
  need(!promise, 'noPromise', promise ? `found "${promise[0]}"` : '');
  const money = text.match(MONEY);
  need(!money, 'noMoney', money ? `found "${money[0]}"` : '');
  if (final) {
    const open = text.match(/\[\[[^\]]*\]\]|\[IMPRINT\]/);
    need(!open, 'final.placeholders', open ? `still open: ${open[0].slice(0, 60)}` : '');
  }
  return findings;
}

function rotprobe() {
  const good = readFileSync(new URL('../marketing/newsletter/issue-template.md', import.meta.url), 'utf8');
  const filled = good.replace(/\[\[[^\]]*\]\]/g, 'Filled.').split('[IMPRINT] · ').join('Imprint: Example Name, Example Street 1, 00000 City · ');
  const cases = [
    ['footer.unsubscribe', good.replace(/Unsubscribe with one click: \{\{ unsubscribe \}\}/, '')],
    ['footer.imprint', good.replace('[IMPRINT] · ', '')],
    ['footer.noAdvice', good.replace('not investment advice', 'great software')],
    ['footer.why', good.replace('joined the waitlist', 'are here')],
    ['noInternals', `${good}\nWritten with Claude.`],
    ['noPromise', `${good}\nGuaranteed to pass.`],
    ['noMoney', `${good}\nHe made $2,400 that day.`],
  ];
  let bad = 0;
  if (checkIssue(good).length) { console.error('ROT: Vorlage selbst ist nicht gruen', checkIssue(good)); bad += 1; }
  if (checkIssue(filled, { final: true }).length) { console.error('ROT: gefuellte Vorlage ist nicht gruen', checkIssue(filled, { final: true })); bad += 1; }
  for (const [rule, src] of cases) {
    const hit = checkIssue(src).some((f) => f.rule === rule);
    console.log(`${hit ? 'rot wie erwartet' : 'FEHLT'}  ${rule}`);
    if (!hit) bad += 1;
  }
  const finalHit = checkIssue(good, { final: true }).some((f) => f.rule === 'final.placeholders');
  console.log(`${finalHit ? 'rot wie erwartet' : 'FEHLT'}  final.placeholders`);
  if (!finalHit) bad += 1;
  // FXR-3379 — deutsche Vorlage: gruen in ihrer Sprache, jede Fusszeilenregel und die Versprechen rot am kaputten Beispiel.
  const de = readFileSync(new URL('../marketing/newsletter/de/issue-template.md', import.meta.url), 'utf8');
  const opt = { lang: 'de' };
  if (checkIssue(de, opt).length) { console.error('ROT: deutsche Vorlage ist nicht gruen', checkIssue(de, opt)); bad += 1; }
  if (!checkIssue(de).some((f) => f.rule === 'footer.why')) { console.error('FEHLT  de: englische Regeln muessen die deutsche Fusszeile ablehnen'); bad += 1; }
  const deCases = [
    ['footer.unsubscribe', de.replace(/Mit einem Klick abmelden: \{\{ unsubscribe \}\}/, '')],
    ['footer.imprint', de.replace('[IMPRINT] · ', '')],
    ['footer.noAdvice', de.replace('keine Anlageberatung', 'tolle Software')],
    ['footer.why', de.replace('in die Warteliste eingetragen', 'hier')],
    ['noPromise', `${de}\nDu bestehst garantiert.`],
    ['noMoney', `${de}\nAn dem Tag hat er $2.400 gemacht.`],
  ];
  for (const [rule, src] of deCases) {
    const hit = checkIssue(src, opt).some((f) => f.rule === rule);
    console.log(`${hit ? 'rot wie erwartet' : 'FEHLT'}  de ${rule}`);
    if (!hit) bad += 1;
  }
  return bad ? 1 : 0;
}

function main(argv) {
  if (argv.includes('--rotprobe')) return rotprobe();
  const final = argv.includes('--final');
  const langArg = argv.find((a) => a.startsWith('--lang='));
  const files = argv.filter((a) => !a.startsWith('--'));
  if (!files.length) { console.error('Aufruf: node tools/check-newsletter-issue.mjs [--final] <datei> …'); return 2; }
  let total = 0;
  for (const file of files) {
    const findings = checkIssue(readFileSync(file, 'utf8'), { final, lang: langArg ? langArg.slice(7) : langOfFile(file) });
    total += findings.length;
    console.log(findings.length ? `ROT  ${file}` : `gruen  ${file}`);
    for (const f of findings) console.log(`   ${f.rule}: ${f.detail}`);
  }
  return total ? 1 : 0;
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1].endsWith('check-newsletter-issue.mjs')) {
  process.exitCode = main(process.argv.slice(2));
}
