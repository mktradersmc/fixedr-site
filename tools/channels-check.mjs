#!/usr/bin/env node
/**
 * FXR-3079 — Pruefung der Quellen-Links je Kanal am gebauten Stand (nach `npm run build`).
 *
 *   1. jede id aus src/channels.ts ist eindeutig, kurz, passt zu SOURCE_PATTERN und zur Herkunftsregel des Servers
 *      (fixedr-server src/waitlist/service.js cleanSource: /^\/[a-z0-9/_-]{0,80}$/)
 *   2. dist/s/<id>.html existiert, traegt noindex und data-channel-stub, und ihr Skript — ausgefuehrt mit
 *      nachgebautem sessionStorage/location — legt genau `/s/<id>` ab und leitet auf das Ziel des Kanals
 *   3. die Herkunftsfunktion des Formulars nimmt /s/<id> und keinen Fremdwert, und jede Seite mit Formular laedt ihr
 *      Skript als Modul
 *   4. Rotprobe der Waechter-Ausnahme: eine Seite unter /s/ MIT Inhalt ist keine Weiterleitung
 * Exit 0 = gruen, 1 = Befund.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { channelSource } from '../src/content/waitlist-herkunft.mjs';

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

// FXR-3988: die Herkunft liest src/content/waitlist-herkunft.mjs; hier laeuft dieselbe Funktion, die das Formular
// importiert. Dazu gilt fuer den gebauten Stand: jede Seite mit Formular laedt ihr Skript als Modul, und kein
// woertlich ausgeliefertes Skript enthaelt ein import (genau das war bis 2026-12-24 der Fall: Syntaxfehler im Browser).
const pattern = new RegExp((src.match(/SOURCE_PATTERN\s*=\s*\/(.+)\/;/) || [])[1] || '(?!)');
const run = (value) => channelSource(key, pattern, { getItem: (k) => (k === key ? value : null) });
if (run('/s/yt') !== '/s/yt' || run('/s/calc') !== '/s/calc') findings.push('waitlist-herkunft liest den Kanal nicht');
if (run('https://evil.example/x') !== null) findings.push('waitlist-herkunft nimmt einen Fremdwert als Herkunft');
let forms = 0;
for (const page of ['index', 'de', 'waitlist', 'de/waitlist']) {
  const file = join(root, 'dist', `${page}.html`);
  if (!existsSync(file)) { findings.push(`dist/${page}.html fehlt`); continue; }
  const html = readFileSync(file, 'utf8');
  if (!/<form[^>]*data-waitlist/.test(html)) { findings.push(`${page}: Formular der Warteliste fehlt`); continue; }
  forms += 1;
  const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
  for (const [, attrs, code] of scripts) if (!/type="module"/.test(attrs) && /^\s*import\s/m.test(code)) findings.push(`${page}: Skript mit import wird woertlich ausgeliefert`);
  const code = scripts.map(([, attrs, inline]) => { const s = (attrs.match(/src="([^"]+)"/) || [])[1]; return s ? readFileSync(join(root, 'dist', s), 'utf8') : inline; }).join('\n');
  if (!code.includes('consentVersion') || !code.includes(key)) findings.push(`${page}: das Skript des Formulars fehlt oder kennt den Kanal nicht`);
}

// Rotprobe der Ausnahme im Waechter (gleiche Bedingung wie tools/guards.mjs isChannelStub)
const stubBody = (html) => (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [])[1] || '';
const exempt = (html) => /data-channel-stub/.test(html) && (stubBody(html).match(/<a\b/gi) || []).length === 1 && !/<(h1|h2|form|section|main)\b/i.test(stubBody(html));
if (!exempt('<html data-channel-stub><body><p><a href="/">x</a></p></body></html>')) findings.push('Rotprobe: echte Weiterleitung nicht ausgenommen');
if (exempt('<html data-channel-stub><body><main><h1>Seite</h1><a href="/">x</a></main></body></html>')) findings.push('Rotprobe: Seite mit Inhalt waere ausgenommen');

if (findings.length) { for (const f of findings) console.log(`ROT  ${f}`); process.exitCode = 1; }
else console.log(`gruen: ${channels.length} Kanaele, je /s/<id> legt die Herkunft ab und leitet weiter; ${forms} Formularseiten; Rotprobe der Ausnahme 2/2`);
