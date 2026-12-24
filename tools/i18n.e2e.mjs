#!/usr/bin/env node
/**
 * FXR-3988 — language check in a real browser, on the BUILT site (`dist/`).
 *
 *   node tools/i18n.e2e.mjs                 → measures every page at 1440 and 390 px
 *   node tools/i18n.e2e.mjs --shots=<dir>   → also writes a full-page JPEG of every page, both widths, both themes
 *
 * Michael, 2026-12-24: „jetzt öffne ich die webseite und sehe immernoch einen alten stand ohne
 * deutsch". `tools/i18n-check.mjs` reads the HTML; this one opens it. It measures what only a
 * browser shows:
 *   1. every page loads in both languages without a script error or a missing file,
 *   2. the language switch is VISIBLE at 1440 and at 390 px and leads to the same page,
 *   3. nothing is wider than the phone screen,
 *   4. a German browser gets German on its first visit of the home page, a remembered choice
 *      wins, and no other page is turned around,
 *   5. (FXR-3988) every page in light and dark, the theme follows the system until it is switched,
 *      the docs search finds pages, old addresses lead to their successor, an unknown address shows
 *      our own 404 page, the phone menu opens and the waitlist form says what happens.
 *
 * Not part of `npm run build`: Playwright is not a dependency of this site (same rule as
 * `tools/banner.e2e.mjs`). The script looks for an installation and stops LOUDLY without one.
 * The site is served the way nginx serves it (`try_files $uri $uri.html`), on 127.0.0.1 only.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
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
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf', '.webp': 'image/webp', '.json': 'application/json', '.txt': 'text/plain',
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
  // as in anhaenge/FXR-4104/nginx.md: our own page, German under /de/
  res.writeHead(404, { 'content-type': 'text/html' }).end(await readFile(join(DIST, p.startsWith('/de/') ? 'de/404.html' : '404.html')));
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
// Channel stubs and moved pages forward at once, and the print pages carry no site frame: none of
// them shows a switch. Their counterparts are still proven by tools/i18n-check.mjs.
const allRoutes = [...walk(DIST)].map((file) => ({ route: routeOf(file), html: readFileSync(file, 'utf8') }));
const moved = allRoutes.filter(({ html }) => /http-equiv="refresh"/.test(html))
  .map(({ route, html }) => [route, html.match(/content="0; url=([^"]+)"/)[1]]);
const routes = allRoutes.map(({ route }) => route)
  .filter((r) => !r.startsWith('/s/') && !r.endsWith('/lead-magnet/print') && !moved.some(([m]) => m === r)).sort();
const routeSet = new Set(routes);

const results = [];
const ok = (name, value) => results.push([Boolean(value), name]);
const browser = await chromium.launch();

// ── 1–3: every page, both widths ───────────────────────────────────────────────
// A stored choice keeps the home page from redirecting while it is measured in its own language.
let measured = 0;
for (const [width, theme] of [[1440, 'light'], [1440, 'dark'], [390, 'light'], [390, 'dark']]) {
  for (const lang of ['en', 'de']) {
    const context = await browser.newContext({
      viewport: { width, height: 900 }, locale: lang === 'de' ? 'de-DE' : 'en-US', reducedMotion: 'reduce', colorScheme: theme,
      isMobile: width === 390, hasTouch: width === 390,
    });
    await context.addInitScript((value) => { try { localStorage.setItem('fixedr-lang', value); } catch { /* blocked */ } }, lang === 'de' ? 'DE' : 'EN');
    const page = await context.newPage();
    const problems = [];
    page.on('pageerror', (e) => problems.push(`script error: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
    // A request cut off by going to the next page (late picture on a busy machine) is no missing file: that one answers with 404 below.
    page.on('requestfailed', (r) => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') problems.push(`request failed: ${r.url()} ${r.failure()?.errorText}`); });
    page.on('response', (r) => { if (r.status() >= 400) problems.push(`${r.status()}: ${r.url()}`); });
    for (const route of routes.filter((r) => isGerman(r) === (lang === 'de'))) {
      problems.length = 0;
      const response = await page.goto(origin + route, { waitUntil: 'load' });
      const label = `${route} @${width} ${theme}`;
      await page.evaluate(async () => {
        document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
        await document.fonts.ready;
        await Promise.all([...document.images].filter((i) => i.offsetParent).map((i) => i.decode()));
      });
      // The width we asked for, not innerWidth: on a phone the layout viewport grows with an overflowing page and hides it.
      const facts = await page.evaluate((asked) => {
        const active = document.querySelector('header .lang a[aria-current]');
        const other = document.querySelector('header .lang a:not([aria-current])');
        const box = other?.getBoundingClientRect();
        const style = other ? getComputedStyle(other) : null;
        return {
          htmlLang: document.documentElement.lang,
          active: active?.textContent?.trim() ?? null,
          otherHref: other?.getAttribute('href') ?? null,
          switchVisible: Boolean(box && box.width > 0 && box.height > 0 && box.left >= 0 && box.right <= window.innerWidth
            && box.top >= 0 && box.bottom <= window.innerHeight && style.visibility !== 'hidden' && style.display !== 'none'),
          overflow: document.documentElement.scrollWidth - asked,
          cssLoaded: getComputedStyle(document.querySelector('header')).position,
          theme: document.documentElement.dataset.theme,
          dark: (() => { const [r] = getComputedStyle(document.body).backgroundColor.match(/\d+/g).map(Number); return r < 60; })(),
          h1: document.querySelectorAll('h1').length,
          // Text wider than its box, except where a frame scrolls on purpose (tables, wide captures).
          cut: [...document.querySelectorAll('h1,h2,h3,p,a,b,span,td,button')].filter((e) => e.offsetParent && !e.closest('.sr,.hp,.table-wrap,.shot-frame') && e.getBoundingClientRect().right > asked + 1).length,
          path: location.pathname,
        };
      }, width);
      const counterpart = lang === 'de' ? toEnglish(route) : toGerman(route);
      const fine = response.status() === 200 && problems.length === 0 && facts.path === route && facts.htmlLang === lang
        && facts.active === (lang === 'de' ? 'DE' : 'EN') && facts.switchVisible && facts.otherHref === counterpart
        && facts.theme === theme && facts.dark === (theme === 'dark') && facts.h1 === 1 && facts.cut === 0
        && routeSet.has(counterpart) && facts.overflow <= 1 && facts.cssLoaded === 'sticky';
      measured++;
      if (shotsDir) {
        const file = `${(route === '/' ? 'start' : route === '/de' ? 'start' : route.replace(/^\/(de\/)?/, '').replaceAll('/', '_'))}-${lang}-${width}-${theme}.jpg`;
        await page.screenshot({ path: join(shotsDir, file), fullPage: true, type: 'jpeg', quality: 62 });
      }
      if (!fine) {
        ok(`${label}: status ${response.status()}, lang ${facts.htmlLang}, aktiv ${facts.active}, Schalter sichtbar ${facts.switchVisible}, `
          + `Ziel ${facts.otherHref} (erwartet ${counterpart}), Überbreite ${facts.overflow}px, abgeschnitten ${facts.cut}, h1 ${facts.h1}, Farbschema ${facts.theme}/${facts.dark}, CSS ${facts.cssLoaded}, Pfad ${facts.path}`
          + (problems.length ? `, ${problems.join(' | ')}` : ''), false);
      }
    }
    await context.close();
  }
}
ok(`${measured} Seitenaufrufe (${routes.length} Seiten × 1440 und 390 px × hell und dunkel): geladen, richtige Sprache, Schalter sichtbar und zur selben Seite, keine Überbreite, keine Skript- oder Ladefehler`,
  measured === routes.length * 4 && results.every(([good]) => good));

// ── 4: first visit, remembered choice ──────────────────────────────────────────
const visit = async ({ locale, stored, path, click, javaScript = true }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 800 }, locale, javaScriptEnabled: javaScript });
  if (stored) await context.addInitScript((value) => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('fixedr-lang', value); sessionStorage.setItem('seeded', '1'); } }, stored);
  const page = await context.newPage();
  await page.goto(origin + path, { waitUntil: 'load' });
  await page.waitForLoadState('load');
  if (click) {
    await page.locator(`header [data-lang-${click}]`).click();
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
s = await visit({ locale: 'de-DE', path: '/docs' });
ok(`Deutscher Browser öffnet einen englischen Link /docs → bleibt dort (ist ${s.path})`, s.path === '/docs');
s = await visit({ locale: 'en-US', path: '/de/hilfe' });
ok(`Englischer Browser öffnet /de/hilfe → bleibt dort (ist ${s.path})`, s.path === '/de/hilfe');
s = await visit({ locale: 'de-DE', path: '/de', click: 'en' });
ok(`Klick auf EN auf der deutschen Startseite → /, gemerkt EN, nächster Besuch bleibt englisch (ist ${s.path}, ${s.stored}, ${s.homeAfter})`,
  s.path === '/' && s.stored === 'EN' && s.homeAfter === '/');
s = await visit({ locale: 'en-US', path: '/docs/charts', click: 'de' });
ok(`Klick auf DE auf /docs/charts → /de/docs/charts, gemerkt DE, Startseite danach deutsch (ist ${s.path}, ${s.stored}, ${s.homeAfter})`,
  s.path === '/de/docs/charts' && s.stored === 'DE' && s.homeAfter === '/de');
s = await visit({ locale: 'de-DE', path: '/', javaScript: false });
ok(`Ohne JavaScript bleibt die Seite in ihrer Sprache (ist ${s.path})`, s.path === '/');
s = await visit({ locale: 'de-DE', path: '/s/yt' });
ok(`Kanal-Link /s/yt im deutschen Browser → /de (ist ${s.path})`, s.path === '/de');
s = await visit({ locale: 'de-DE', path: '/s/nl' });
ok(`Kanal-Link /s/nl im deutschen Browser → /de/waitlist (ist ${s.path})`, s.path === '/de/waitlist');
s = await visit({ locale: 'en-US', path: '/s/nl' });
ok(`Kanal-Link /s/nl im englischen Browser → /waitlist (ist ${s.path})`, s.path === '/waitlist');

// ── 5: theme, search, moved pages, 404, menu, form ─────────────────────────────
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'de-DE', colorScheme: 'dark' });
  const page = await context.newPage();
  const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
  await page.goto(origin + '/de/docs', { waitUntil: 'load' });
  const system = await theme();
  await page.emulateMedia({ colorScheme: 'light' });
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  await page.locator('header [data-toggle-theme]').click();
  const chosen = await theme();
  await page.goto(origin + '/de', { waitUntil: 'load' });
  ok(`Farbschema folgt dem System (${system} → light), die Wahl hält auf der nächsten Seite (${chosen}, ${await theme()})`,
    system === 'dark' && chosen === 'dark' && (await theme()) === 'dark');

  for (const [path, query, expected] of [['/de/docs', 'tagesverlust', '/de/docs/warning-before-sending'], ['/de/docs/journal', 'footprint', '/de/docs/charts'],
    ['/de/docs', 'QR-Code', '/de/docs/phone-app'], ['/docs', 'daily loss', '/docs/warning-before-sending'], ['/docs/charts', 'news window', '/docs/']]) {
    await page.goto(origin + path, { waitUntil: 'load' });
    await page.locator('#docs-search').fill(query);
    await page.waitForSelector('.top .results.open a, .top .results.open p');
    const hits = await page.locator('.top .results a').evaluateAll((a) => a.map((x) => x.getAttribute('href')));
    ok(`Suche „${query}" auf ${path}: ${hits.length} Treffer, darunter ${expected}`, hits.some((h) => h.startsWith(expected)));
  }
  await page.locator('#docs-search').fill('gibtesnicht');
  await page.waitForSelector('.top .results.open p');
  ok('Suche ohne Treffer sagt es', (await page.locator('.top .results').innerText()).trim() === 'Nothing found.');
  await page.goto(origin + '/de/docs', { waitUntil: 'load' });
  await page.locator('#docs-search').fill('Trotzdem senden');
  await page.waitForSelector('.top .results.open a');
  await page.keyboard.press('Enter');
  await page.waitForURL(/\/de\/docs\/.+/);
  ok(`Eingabetaste öffnet den ersten Treffer (${new URL(page.url()).pathname})`, true);

  const wrong = [];
  for (const [route, target] of moved) {
    await page.goto(origin + route, { waitUntil: 'load' });
    await page.waitForURL(origin + target, { timeout: 5000 }).catch(() => {});
    const url = new URL(page.url());
    const [, anchor] = target.split('#');
    const there = await page.evaluate((id) => !id || !!document.getElementById(id), anchor);
    if (url.pathname + url.hash !== target || !there) wrong.push(`${route} → ${url.pathname}${url.hash} statt ${target}`);
  }
  ok(`${moved.length} alte Adressen führen auf ihre neue Seite und deren Sprungmarke${wrong.length ? ': ' + wrong.join(', ') : ''}`, moved.length > 0 && !wrong.length);

  for (const [path, words] of [['/gibt-es-nicht', 'This page hit its stop.'], ['/de/gibt-es-nicht', 'Diese Seite wurde ausgestoppt.']]) {
    const response = await page.goto(origin + path, { waitUntil: 'load' });
    ok(`${path} → 404 mit eigener Seite`, response.status() === 404 && (await page.locator('h1').innerText()) === words);
  }
  await context.close();
}
{
  const context = await browser.newContext({ viewport: { width: 390, height: 800 }, locale: 'de-DE', isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.goto(origin + '/de', { waitUntil: 'load' });
  await page.locator('[data-toggle-menu]').tap();
  ok('Handy: das Menü der Startseite öffnet und zeigt drei Ziele', (await page.locator('.nav-links a:visible').count()) === 3);
  await page.goto(origin + '/de/docs/charts', { waitUntil: 'load' });
  await page.locator('[data-toggle-menu]').tap();
  await page.locator('#docs-search-side').fill('alarm');
  await page.waitForSelector('.side .results.open a');
  ok('Handy: Inhaltsverzeichnis der Docs öffnet, die Suche darin findet etwas', (await page.locator('.side .results a').count()) > 0);
  await page.goto(origin + '/de/waitlist', { waitUntil: 'load' });
  await page.locator('form[data-waitlist] button[type=submit]').tap();
  ok('Leeres Formular der Warteliste sagt, was fehlt', (await page.locator('[data-status]').innerText()) === 'Bitte gib eine gültige E-Mail-Adresse ein.');
  await context.close();
}

// ── 6: the four reasons of the home page (message arc, FXR-3988) ───────────────
{
  const openOnes = (page) => page.locator('.reasons details').evaluateAll((all) => all.map((d) => (d.open ? 1 : 0)).join(''));
  const shown = (page) => page.locator('.reasons .reason-shot').evaluateAll((all) => all.filter((f) => f.checkVisibility({ contentVisibilityAuto: true }) && f.getBoundingClientRect().height > 100).length);
  for (const javaScriptEnabled of [true, false]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: 'en-US', javaScriptEnabled });
    const page = await context.newPage();
    await page.goto(origin + '/de', { waitUntil: 'load' });
    const mode = javaScriptEnabled ? 'mit' : 'ohne';
    const first = await openOnes(page);
    await page.waitForTimeout(1200);
    ok(`Vier Gründe ${mode} JavaScript: der erste offen, nichts läuft von selbst (${first}, später ${await openOnes(page)})`, first === '1000' && (await openOnes(page)) === '1000');
    await page.locator('.reasons summary').nth(2).click();
    ok(`Klick auf den dritten Grund ${mode} JavaScript: nur er offen, genau ein Bild (${await openOnes(page)}, ${await shown(page)})`, (await openOnes(page)) === '0010' && (await shown(page)) === 1);
    await page.locator('.reasons summary').nth(2).focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    ok(`Tastatur ${mode} JavaScript: Tab und Eingabe öffnen den vierten Grund (${await openOnes(page)})`, (await openOnes(page)) === '0001');
    if (javaScriptEnabled) {
      await page.keyboard.press('Enter');
      ok('Breiter Schirm: ein Grund bleibt immer offen', (await openOnes(page)) === '0001');
    }
    await context.close();
  }
  const context = await browser.newContext({ viewport: { width: 390, height: 800 }, locale: 'en-US', isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.goto(origin + '/', { waitUntil: 'load' });
  await page.locator('.reasons summary').nth(1).tap();
  const list = await page.evaluate(() => {
    const d = document.querySelectorAll('.reasons details')[1]; const box = (e) => e.getBoundingClientRect();
    return { open: d.open, below: box(d.querySelector('.reason-shot')).top > box(d.querySelector('summary')).bottom, targets: [...document.querySelectorAll('.reasons summary')].every((x) => box(x).height >= 44) };
  });
  ok(`Handy: Aufklappliste, Bild unter der Antwort, Tippflächen mindestens 44 px (${JSON.stringify(list)})`, list.open && list.below && list.targets);
  await page.locator('.reasons summary').nth(1).tap();
  ok('Handy: ein offener Grund lässt sich wieder schließen', (await openOnes(page)) === '0000');
  await context.close();
}

await browser.close();
server.close();

const failed = results.filter(([good]) => !good);
for (const [good, name] of results) console.log(`${good ? 'OK  ' : 'FAIL'}  ${name}`);
if (failed.length) {
  console.error(`\ni18n.e2e ROT — ${failed.length} von ${results.length} Prüfungen.`);
  process.exit(1);
}
console.log(`\ni18n.e2e grün: ${results.length} Prüfungen${shotsDir ? `, Bildschirmfotos in ${shotsDir}` : ''}.`);
