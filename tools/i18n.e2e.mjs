#!/usr/bin/env node
/**
 * FXR-3988 — language check in a real browser, on the BUILT site (`dist/`).
 *
 *   node tools/i18n.e2e.mjs                 → measures every page at 1440 and 390 px
 *   node tools/i18n.e2e.mjs --shots=<dir>   → also writes screenshots of the home page, the
 *                                             product page and the pricing section, both languages
 *
 * Michael, 2026-12-24: „jetzt öffne ich die webseite und sehe immernoch einen alten stand ohne
 * deutsch". `tools/i18n-check.mjs` reads the HTML; this one opens it. It measures what only a
 * browser shows:
 *   1. every page loads in both languages without a script error or a missing file,
 *   2. the language switch is VISIBLE at 1440 and at 390 px and leads to the same page,
 *   3. nothing is wider than the phone screen,
 *   4. a German browser gets German on its first visit of the home page, a remembered choice
 *      wins, and no other page is turned around.
 *
 * Not part of `npm run build`: Playwright is not a dependency of this site (same rule as
 * `tools/banner.e2e.mjs`). The script looks for an installation and stops LOUDLY without one.
 * The site is served the way nginx serves it (`try_files $uri $uri.html`), on 127.0.0.1 only.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, extname, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repoRoot = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const DIST = join(repoRoot, 'dist');
if (!existsSync(DIST)) {
  console.error('i18n.e2e ABGEBROCHEN: dist/ fehlt — erst `npm run build`.');
  process.exit(1);
}
const shotsArg = process.argv.find((a) => a.startsWith('--shots='));
const shotsDir = shotsArg ? shotsArg.slice('--shots='.length) : null;
if (shotsDir) mkdirSync(shotsDir, { recursive: true });

const CANDIDATES = [
  join(repoRoot, 'node_modules/playwright/index.mjs'),
  join(repoRoot, '../content.ai/node_modules/playwright/index.mjs'),
  join(repoRoot, '../../content.ai/node_modules/playwright/index.mjs'),
  join(repoRoot, '../awesome-cockpit/node_modules/playwright/index.mjs'),
  'C:/forge-os/content.ai/node_modules/playwright/index.mjs',
];
const playwrightPath = CANDIDATES.find((p) => existsSync(p));
if (!playwrightPath) {
  console.error(['i18n.e2e ABGEBROCHEN: keine Playwright-Installation gefunden.', 'Gesucht in:', ...CANDIDATES.map((k) => '  ' + k)].join('\n'));
  process.exit(1);
}
const { chromium } = await import(pathToFileURL(playwrightPath).href);

const MIME = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf', '.txt': 'text/plain',
};
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  // nginx: `location ~ ^(.+)/$ { return 301 $1 }`
  if (p.length > 1 && p.endsWith('/')) { res.writeHead(301, { location: p.slice(0, -1) }); return res.end(); }
  for (const candidate of [join(DIST, p), join(DIST, p + '.html')]) {
    try {
      if (statSync(candidate).isDirectory()) continue;
      const buf = await readFile(candidate);
      res.writeHead(200, { 'content-type': MIME[extname(candidate)] ?? 'application/octet-stream' });
      return res.end(buf);
    } catch { /* next candidate */ }
  }
  res.writeHead(404, { 'content-type': 'text/plain' }).end('not found');
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (extname(name) === '.html') yield p;
  }
}
const routeOf = (file) => {
  const rel = relative(DIST, file).split('\\').join('/').replace(/\.html$/, '').replace(/(^|\/)index$/, '');
  return '/' + rel.replace(/\/$/, '');
};
const isGerman = (route) => route === '/de' || route.startsWith('/de/');
const toGerman = (route) => (route === '/' ? '/de' : `/de${route}`);
const toEnglish = (route) => (route === '/de' ? '/' : route.slice(3));
// Channel stubs and /features forward at once, and the print pages carry no site frame: none of
// them shows a switch. Their counterparts are still proven by tools/i18n-check.mjs.
const routes = [...walk(DIST)].map(routeOf)
  .filter((r) => !r.startsWith('/s/') && !r.endsWith('/lead-magnet/print') && !r.endsWith('/features')).sort();
const routeSet = new Set(routes);

const results = [];
const ok = (name, value) => results.push([Boolean(value), name]);
const browser = await chromium.launch();

// ── 1–3: every page, both widths ───────────────────────────────────────────────
// A stored choice keeps the home page from redirecting while it is measured in its own language.
let measured = 0;
for (const width of [1440, 390]) {
  for (const lang of ['en', 'de']) {
    const context = await browser.newContext({
      viewport: { width, height: 900 }, locale: lang === 'de' ? 'de-DE' : 'en-US', reducedMotion: 'reduce',
      isMobile: width === 390, hasTouch: width === 390,
    });
    await context.addInitScript((value) => { try { localStorage.setItem('fixedr-lang', value); } catch { /* blocked */ } }, lang === 'de' ? 'DE' : 'EN');
    const page = await context.newPage();
    const problems = [];
    page.on('pageerror', (e) => problems.push(`script error: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
    page.on('requestfailed', (r) => problems.push(`request failed: ${r.url()}`));
    page.on('response', (r) => { if (r.status() >= 400) problems.push(`${r.status()}: ${r.url()}`); });
    for (const route of routes.filter((r) => isGerman(r) === (lang === 'de'))) {
      problems.length = 0;
      const response = await page.goto(origin + route, { waitUntil: 'load' });
      const label = `${route} @${width}`;
      const facts = await page.evaluate(() => {
        const active = document.querySelector('header.site .lang-switch .seg.active');
        const other = document.querySelector('header.site .lang-switch .seg:not(.active)');
        const box = other?.getBoundingClientRect();
        const style = other ? getComputedStyle(other) : null;
        return {
          htmlLang: document.documentElement.lang,
          active: active?.textContent?.trim() ?? null,
          otherHref: other?.getAttribute('href') ?? null,
          switchVisible: Boolean(box && box.width > 0 && box.height > 0 && box.left >= 0 && box.right <= window.innerWidth
            && box.top >= 0 && box.bottom <= window.innerHeight && style.visibility !== 'hidden' && style.display !== 'none'),
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          cssLoaded: getComputedStyle(document.querySelector('header.site')).position,
          path: location.pathname,
        };
      });
      const counterpart = lang === 'de' ? toEnglish(route) : toGerman(route);
      const fine = response.status() === 200 && problems.length === 0 && facts.path === route && facts.htmlLang === lang
        && facts.active === (lang === 'de' ? 'DE' : 'EN') && facts.switchVisible && facts.otherHref === counterpart
        && routeSet.has(counterpart) && facts.overflow <= 1 && facts.cssLoaded === 'sticky';
      measured++;
      if (!fine) {
        ok(`${label}: status ${response.status()}, lang ${facts.htmlLang}, aktiv ${facts.active}, Schalter sichtbar ${facts.switchVisible}, `
          + `Ziel ${facts.otherHref} (erwartet ${counterpart}), Überbreite ${facts.overflow}px, CSS ${facts.cssLoaded}, Pfad ${facts.path}`
          + (problems.length ? `, ${problems.join(' | ')}` : ''), false);
      }
    }
    if (shotsDir) {
      for (const [name, path] of [['start', '/'], ['produkt', '/product']]) {
        await page.goto(origin + (lang === 'de' ? toGerman(path) : path), { waitUntil: 'load' });
        await page.screenshot({ path: join(shotsDir, `${name}-${lang}-${width}.png`), fullPage: true });
      }
      await page.goto(origin + (lang === 'de' ? '/de' : '/'), { waitUntil: 'load' });
      // the sticky header would lie across the section in an element screenshot
      await page.addStyleTag({ content: 'header.site{position:static !important}' });
      await page.locator('#pricing').screenshot({ path: join(shotsDir, `preise-${lang}-${width}.png`) });
    }
    await context.close();
  }
}
ok(`${measured} Seitenaufrufe (${routes.length} Seiten × 1440 und 390 px): geladen, richtige Sprache, Schalter sichtbar und zur selben Seite, keine Überbreite, keine Skript- oder Ladefehler`,
  measured === routes.length * 2 && results.every(([good]) => good));

// ── 4: first visit, remembered choice ──────────────────────────────────────────
const visit = async ({ locale, stored, path, click, javaScript = true }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 800 }, locale, javaScriptEnabled: javaScript });
  if (stored) await context.addInitScript((value) => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('fixedr-lang', value); sessionStorage.setItem('seeded', '1'); } }, stored);
  const page = await context.newPage();
  await page.goto(origin + path, { waitUntil: 'load' });
  await page.waitForLoadState('load');
  if (click) {
    await page.locator(`header.site [data-lang-${click}]`).click();
    await page.waitForLoadState('load');
  }
  const state = { path: new URL(page.url()).pathname, stored: javaScript ? await page.evaluate(() => localStorage.getItem('fixedr-lang')) : null };
  if (click) {
    // the choice must hold on the next visit of the home page
    await page.goto(origin + '/', { waitUntil: 'load' });
    await page.waitForLoadState('load');
    state.homeAfter = new URL(page.url()).pathname;
  }
  await context.close();
  return state;
};
let s;
s = await visit({ locale: 'de-DE', path: '/' });
ok(`Deutscher Browser, erster Besuch der Startseite → /de (ist ${s.path})`, s.path === '/de');
s = await visit({ locale: 'en-US', path: '/' });
ok(`Englischer Browser, erster Besuch der Startseite → / (ist ${s.path})`, s.path === '/');
s = await visit({ locale: 'fr-FR', path: '/' });
ok(`Französischer Browser → / (ist ${s.path})`, s.path === '/');
s = await visit({ locale: 'de-AT', path: '/' });
ok(`Österreichischer Browser (de-AT) → /de (ist ${s.path})`, s.path === '/de');
s = await visit({ locale: 'de-DE', stored: 'EN', path: '/' });
ok(`Deutscher Browser mit gemerkter Wahl EN → bleibt auf / (ist ${s.path})`, s.path === '/');
s = await visit({ locale: 'en-US', stored: 'DE', path: '/' });
ok(`Englischer Browser mit gemerkter Wahl DE → /de (ist ${s.path})`, s.path === '/de');
s = await visit({ locale: 'en-US', path: '/de' });
ok(`Englischer Browser öffnet /de ohne gemerkte Wahl → bleibt auf /de (ist ${s.path})`, s.path === '/de');
s = await visit({ locale: 'en-US', stored: 'EN', path: '/de' });
ok(`Gemerkte Wahl EN, Aufruf von /de → / (ist ${s.path})`, s.path === '/');
s = await visit({ locale: 'de-DE', path: '/product' });
ok(`Deutscher Browser öffnet einen englischen Link /product → bleibt dort (ist ${s.path})`, s.path === '/product');
s = await visit({ locale: 'en-US', path: '/de/hilfe' });
ok(`Englischer Browser öffnet /de/hilfe → bleibt dort (ist ${s.path})`, s.path === '/de/hilfe');
s = await visit({ locale: 'de-DE', path: '/de', click: 'en' });
ok(`Klick auf EN auf der deutschen Startseite → /, gemerkt EN, nächster Besuch bleibt englisch (ist ${s.path}, ${s.stored}, ${s.homeAfter})`,
  s.path === '/' && s.stored === 'EN' && s.homeAfter === '/');
s = await visit({ locale: 'en-US', path: '/product/charts', click: 'de' });
ok(`Klick auf DE auf /product/charts → /de/product/charts, gemerkt DE, Startseite danach deutsch (ist ${s.path}, ${s.stored}, ${s.homeAfter})`,
  s.path === '/de/product/charts' && s.stored === 'DE' && s.homeAfter === '/de');
s = await visit({ locale: 'de-DE', path: '/', javaScript: false });
ok(`Ohne JavaScript bleibt die Seite in ihrer Sprache (ist ${s.path})`, s.path === '/');
s = await visit({ locale: 'de-DE', path: '/s/yt' });
ok(`Kanal-Link /s/yt im deutschen Browser → /de (ist ${s.path})`, s.path === '/de');
s = await visit({ locale: 'de-DE', path: '/s/nl' });
ok(`Kanal-Link /s/nl im deutschen Browser → /de/waitlist (ist ${s.path})`, s.path === '/de/waitlist');
s = await visit({ locale: 'en-US', path: '/s/nl' });
ok(`Kanal-Link /s/nl im englischen Browser → /waitlist (ist ${s.path})`, s.path === '/waitlist');

await browser.close();
server.close();

const failed = results.filter(([good]) => !good);
for (const [good, name] of results) console.log(`${good ? 'OK  ' : 'FAIL'}  ${name}`);
if (failed.length) {
  console.error(`\ni18n.e2e ROT — ${failed.length} von ${results.length} Prüfungen.`);
  process.exit(1);
}
console.log(`\ni18n.e2e grün: ${results.length} Prüfungen${shotsDir ? `, Bildschirmfotos in ${shotsDir}` : ''}.`);
