#!/usr/bin/env node
/**
 * FXR-3079 — Pruefung der Quellen-Links je Kanal am gebauten Stand (nach `npm run build`).
 *
 *   1. jede id aus src/channels.ts ist eindeutig, kurz, passt zu SOURCE_PATTERN und zur Herkunftsregel des Servers
 *      (fixedr-server src/waitlist/service.js cleanSource: /^\/[a-z0-9/_-]{0,80}$/)
 *   2. dist/s/<id>.html existiert, traegt noindex und data-channel-stub, und ihr Skript — ausgefuehrt mit
 *      nachgebautem sessionStorage/location — legt genau `/s/<id>` ab und leitet auf das Ziel des Kanals
 *   3. das gebaute Wartelistenskript liest den Schluessel (sonst kaeme die Herkunft nie beim Server an); nur pruefbar,
 *      wenn mit PUBLIC_WAITLIST_ENDPOINT gebaut wurde
 *   4. Rotprobe der Waechter-Ausnahme: eine Seite unter /s/ MIT Inhalt ist keine Weiterleitung
 * Exit 0 = gruen, 1 = Befund.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const findings = [];
const src = readFileSync(join(root, 'src', 'channels.ts'), 'utf8');
const channels = [...src.matchAll(/\{\s*id:\s*'([^']+)',\s*name:\s*'[^']*',\s*target:\s*'([^']+)'\s*\}/g)].map((m) => ({ id: m[1], target: m[2] }));
const sourcePattern = /^\/s\/[a-z0-9-]{1,20}$/;
const serverPattern = /^\/[a-z0-9/_-]{0,80}$/;
const keyMatch = src.match(/SOURCE_KEY\s*=\s*'([^']+)'/);
const key = keyMatch ? keyMatch[1] : null;

if (!channels.length) findings.push('keine Kanaele in src/channels.ts gelesen');
if (!key) findings.push('SOURCE_KEY nicht gefunden');
const ids = new Set();
for (const c of channels) {
  if (ids.has(c.id)) findings.push(`id doppelt: ${c.id}`);
  ids.add(c.id);
  const source = `/s/${c.id}`;
  if (!sourcePattern.test(source)) findings.push(`${source} passt nicht zu SOURCE_PATTERN`);
  if (!serverPattern.test(source)) findings.push(`${source} wuerde vom Server als „unbekannt" gespeichert`);
  const file = join(root, 'dist', 's', `${c.id}.html`);
  if (!existsSync(file)) { findings.push(`dist/s/${c.id}.html fehlt`); continue; }
  const html = readFileSync(file, 'utf8');
  if (!/noindex/.test(html)) findings.push(`${c.id}: noindex fehlt`);
  if (!/data-channel-stub/.test(html)) findings.push(`${c.id}: data-channel-stub fehlt`);
  const script = (html.match(/<script>([\s\S]*?)<\/script>/) || [])[1];
  if (!script) { findings.push(`${c.id}: Skript fehlt`); continue; }
  const store = new Map();
  let replacedWith = null;
  vm.runInNewContext(script, { sessionStorage: { setItem: (k, v) => store.set(k, v) }, location: { replace: (t) => { replacedWith = t; } } });
  if (store.get(key) !== source) findings.push(`${c.id}: legt ${JSON.stringify(store.get(key))} statt ${source} ab`);
  if (replacedWith !== c.target) findings.push(`${c.id}: leitet auf ${replacedWith} statt ${c.target}`);
}

const astroDir = join(root, 'dist', '_astro');
const waitlistHtml = existsSync(join(root, 'dist', 'waitlist.html')) ? readFileSync(join(root, 'dist', 'waitlist.html'), 'utf8') : '';
if (/data-endpoint/.test(waitlistHtml)) {
  const bundles = existsSync(astroDir) ? readdirSync(astroDir).filter((n) => n.endsWith('.js')).map((n) => readFileSync(join(astroDir, n), 'utf8')) : [];
  const inline = [...waitlistHtml.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const code = [...bundles, ...inline].find((c) => /consentVersion/.test(c) && /channelSource/.test(c));
  if (!code) findings.push('Wartelistenskript liest den Kanal nicht (channelSource fehlt)');
  else {
    if (/^\s*import\s/m.test(code)) findings.push('Wartelistenskript enthaelt import, wird aber woertlich ausgeliefert (Syntaxfehler im Browser)');
    try { new vm.Script(code); } catch (e) { findings.push(`Wartelistenskript ist kein gueltiges Skript: ${e.message}`); }
    // die Herkunftsfunktion allein ausfuehren: mit /s/yt in der Sitzung → /s/yt; mit Fremdwert → null
    const fn = (code.match(/const channelSource = (\(\(\) => \{[\s\S]*?\}\)\(\));/) || [])[1];
    if (!fn) findings.push('channelSource-Ausdruck nicht gefunden');
    else {
      const run = (value) => vm.runInNewContext(fn, { sessionStorage: { getItem: (k) => (k === key ? value : null) } });
      if (run('/s/yt') !== '/s/yt') findings.push(`Wartelistenskript liest Schluessel ${key} nicht (gleich SOURCE_KEY?)`);
      if (run('https://evil.example/x') !== null) findings.push('Wartelistenskript nimmt einen Fremdwert als Herkunft');
      if (!sourcePattern.test('/s/calc') || run('/s/calc') !== '/s/calc') findings.push('Muster im Wartelistenskript weicht von SOURCE_PATTERN ab');
    }
  }
} else {
  console.log('Hinweis: ohne PUBLIC_WAITLIST_ENDPOINT gebaut — Punkt 3 nicht pruefbar.');
}

// Rotprobe der Ausnahme im Waechter (gleiche Bedingung wie tools/guards.mjs isChannelStub)
const stubBody = (html) => (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [])[1] || '';
const exempt = (html) => /data-channel-stub/.test(html) && (stubBody(html).match(/<a\b/gi) || []).length === 1 && !/<(h1|h2|form|section|main)\b/i.test(stubBody(html));
if (!exempt('<html data-channel-stub><body><p><a href="/">x</a></p></body></html>')) findings.push('Rotprobe: echte Weiterleitung nicht ausgenommen');
if (exempt('<html data-channel-stub><body><main><h1>Seite</h1><a href="/">x</a></main></body></html>')) findings.push('Rotprobe: Seite mit Inhalt waere ausgenommen');

if (findings.length) { for (const f of findings) console.log(`ROT  ${f}`); process.exitCode = 1; }
else console.log(`gruen: ${channels.length} Kanaele, je /s/<id> legt die Herkunft ab und leitet weiter; Rotprobe der Ausnahme 2/2`);
