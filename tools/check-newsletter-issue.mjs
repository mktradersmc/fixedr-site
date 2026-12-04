#!/usr/bin/env node
/**
 * FXR-3074 — Pruefung einer Newsletter-Ausgabe (Text oder HTML) vor dem Versand.
 *
 *   node tools/check-newsletter-issue.mjs <datei> [<datei> …]          Vorlage: Platzhalter erlaubt
 *   node tools/check-newsletter-issue.mjs --final <datei>              gesetzte Ausgabe: keine [[…]], kein [IMPRINT]
 *   node tools/check-newsletter-issue.mjs --rotprobe                   jede Regel muss an einem kaputten Beispiel rot werden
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

function visibleText(source) {
  return source
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<a[^>]*href="\{\{\s*unsubscribe\s*\}\}"[^>]*>/gi, ' {{ unsubscribe }} ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ');
}

export function checkIssue(source, { final = false } = {}) {
  const text = visibleText(source);
  const findings = [];
  const need = (ok, rule, detail) => { if (!ok) findings.push({ rule, detail }); };
  need(/\{\{\s*unsubscribe\s*\}\}/.test(text) && /unsubscribe/i.test(text.replace(/\{\{\s*unsubscribe\s*\}\}/g, '')), 'footer.unsubscribe', 'one-click unsubscribe link {{ unsubscribe }} with visible wording');
  need(/\[IMPRINT\]/.test(text) || /\bimprint\b|\blegal notice\b/i.test(text), 'footer.imprint', 'imprint placeholder [IMPRINT] or the real imprint');
  need(/not investment advice/i.test(text) && /risk of loss/i.test(text), 'footer.noAdvice', '"not investment advice" and "risk of loss"');
  need(/joined the waitlist/i.test(text) && /confirmed your address/i.test(text), 'footer.why', 'why the reader gets this mail');
  const internal = text.match(INTERNALS);
  need(!internal, 'noInternals', internal ? `found "${internal[0]}"` : '');
  const promise = text.match(PROMISE);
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
  return bad ? 1 : 0;
}

function main(argv) {
  if (argv.includes('--rotprobe')) return rotprobe();
  const final = argv.includes('--final');
  const files = argv.filter((a) => !a.startsWith('--'));
  if (!files.length) { console.error('Aufruf: node tools/check-newsletter-issue.mjs [--final] <datei> …'); return 2; }
  let total = 0;
  for (const file of files) {
    const findings = checkIssue(readFileSync(file, 'utf8'), { final });
    total += findings.length;
    console.log(findings.length ? `ROT  ${file}` : `gruen  ${file}`);
    for (const f of findings) console.log(`   ${f.rule}: ${f.detail}`);
  }
  return total ? 1 : 0;
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1].endsWith('check-newsletter-issue.mjs')) {
  process.exitCode = main(process.argv.slice(2));
}
