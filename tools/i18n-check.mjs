// Language check over the BUILT dist/ (FXR-3379).
//
//   node tools/i18n-check.mjs              → measures dist/
//   node tools/i18n-check.mjs --outdir=x   → measures another build folder
//
// Michael, 2026-12-08: „ganz grundsätzlich muss die webseite auch auf deutsch verfügbar sein“.
// The sentence breaks in three ways, and each one is measured here on what is shipped:
//
//   1. PARITY     — a page exists in one language only.
//   2. LINKS      — a German page links to an English page (or the other way round), so a
//                   reader falls out of their language by clicking; hreflang or <html lang>
//                   is missing or points to the wrong counterpart.
//   3. RESIDUE    — English text is left on a page under /de/ (visible text, attributes
//                   that are read out or shown, and the UI strings of its scripts).
//
// English residue is found by English function words and a list of English words this
// site uses. Both lists contain only words that are NOT also German. What may stay
// English on German pages is listed in ALLOWED_TERMS — product and tier names, trading
// terms, indicator names and two quoted English phrases.
//
// The detector proves itself before every run (see `selfTest`): a green result from a
// detector that cannot find anything would be worth nothing.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const outdirArg = process.argv.find((a) => a.startsWith('--outdir='));
const outdirName = outdirArg ? outdirArg.slice('--outdir='.length) : 'dist';
const dist = join(root, outdirName);

// ── What may stay English on German pages ───────────────────────────────────────
// Removed from the text before the word check. Longest first, case-insensitive.
const ALLOWED_TERMS = [
  // brand: product name, tier names, the slogan drawn into the logo
  'FixedR', 'Basic', 'Advanced', 'Pro',
  'Trade Calm. By Design.',
  // the adage every trader knows in these words — quoted, not translated
  'Plan your trade, trade your plan',
  'trade your plan',
  // the hero claim keeps its English imperative
  'Trade in R',
  // trading terms
  'Drawdown', 'Stop Loss', 'Stop-Loss', 'Take Profit', 'Footprint', 'CVD', 'Prop Firm', 'Prop Firms', 'Prop-Firm',
  'Funded', 'Challenge', 'Evaluation', 'Evaluations', 'Setup', 'Setups', 'Edge', 'Tilt', 'Revenge-Trade',
  'Revenge-Trades', 'Revenge-Trading', 'Replay', 'Backtest', 'Backtesting', 'Pullback', 'Entry', 'Target',
  'Timeframe', 'Timeframes', 'Session', 'Sessions', 'London Open', 'NY Session', 'Profit Factor', 'Sweep',
  'Calls', 'Call', 'Trading', 'Trader', 'Trade', 'Trades', 'Order', 'Orders', 'Local-first',
  // indicator names are never translated
  'Support and Resistance', 'ICT Sessions', 'Market Structure', 'Fair Value Gaps',
  'Economic Calendar', 'Opening Gaps', 'Order Blocks', 'Auto Key Levels',
  // labels of the application and terms without a German word in trading
  'Set and Forget', 'Add-on', 'Future', 'Futures',
  // platforms and firms
  'MetaTrader', 'NinjaTrader', 'FTMO Swing', 'Apex PA',
  // FXR-3988: firm names of the rule profiles, and the payout as traders call it in German too
  'The5ers', 'Payout', 'Payouts', 'Payout-Schutz',
].sort((a, b) => b.length - a.length);

// English function words that are not German words as well. Left out on purpose because
// German uses them too: in, an, was, die, so, also, war, hat, man, will, all, a.
const ENGLISH_FUNCTION_WORDS = new Set([
  'the', 'and', 'of', 'with', 'your', 'you', 'is', 'are', 'to', 'for', 'this', 'that', 'from', 'it', 'on',
  'by', 'at', 'as', 'or', 'we', 'our', 'what', 'when', 'where', 'which', 'every', 'each', 'before', 'after',
  'without', 'never', 'only', 'no', 'how', 'why', 'more', 'than', 'then', 'there', 'here', 'have', 'has',
  'does', 'do', 'can', 'its', 'they', 'their', 'them', 'his', 'she', 'if', 'but', 'into', 'about', 'been',
  'between', 'both', 'any', 'one', 'two', 'three', 'not', 'be', 'yes',
]);

// English words this site uses and that the German pages replace by German wording.
const ENGLISH_SITE_WORDS = new Set([
  'account', 'accounts', 'waitlist', 'risk', 'rule', 'rules', 'size', 'money', 'payout', 'daily', 'month',
  'week', 'loss', 'losses', 'result', 'results', 'read', 'built', 'planned', 'product', 'methodology',
  'trust', 'privacy', 'imprint', 'features', 'pricing', 'founders', 'circle', 'guide', 'chapter', 'contents',
  'minutes', 'reading', 'posts', 'join', 'inbox', 'closed', 'paused', 'eligible', 'configured', 'contracts',
  'hidden', 'future', 'distance', 'search', 'everything', 'calendar', 'metrics', 'workspaces', 'alerts',
  'started', 'may', 'please', 'enter', 'valid', 'address', 'try', 'again', 'placeholder', 'legal', 'language', 'home', 'questions', 'keep', 'thanks', 'found',
]);

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ALLOWED_RE = new RegExp(
  `(?<![\\p{L}])(?:${ALLOWED_TERMS.map(escapeRe).join('|')})(?![\\p{L}])`,
  'giu',
);

/**
 * English words found in a piece of text, after the allowed terms are taken out.
 * "Not" is also a German noun (emergency). German capitalises the noun, English writes
 * the word in lower case inside a sentence — so the capitalised form is let through.
 */
function findEnglish(text) {
  // Addresses and paths are not prose: `/de/product` stays an English path by design.
  const cleaned = text
    .replace(/https?:\/\/\S+/g, ' ')
    // FXR-3988: an e-mail address is not prose (`waitlist@fixedr.com` on the legal pages), and
    // `DO` in capitals is the German weekday column of the planning mock (MO DI MI DO FR).
    .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, ' ')
    .replace(/(?<![\p{L}])DO(?![\p{L}])/gu, ' ')
    .replace(/(?<![\p{L}\d])\/[a-z0-9][a-z0-9/-]*/gu, ' ')
    .replace(ALLOWED_RE, ' ').replace(/(?<![\p{L}])Not(?![\p{L}])/gu, ' ');
  const hits = [];
  for (const m of cleaned.matchAll(/[\p{L}]+/gu)) {
    const word = m[0].toLowerCase();
    if (ENGLISH_FUNCTION_WORDS.has(word) || ENGLISH_SITE_WORDS.has(word)) {
      const from = Math.max(0, m.index - 30);
      hits.push({ word: m[0], context: cleaned.slice(from, m.index + m[0].length + 30).replace(/\s+/g, ' ').trim() });
    }
  }
  return hits;
}

function selfTest() {
  const mustTrip = [
    'Join the waitlist',
    'Reading time · about 6 minutes',
    'One ticket · three accounts',
    'This page hit its stop.',
    'Please enter a valid e-mail address.',
    'What do you trade?',
  ];
  const mustPass = [
    'Auf die Warteliste',
    'Lesezeit · etwa 6 Minuten',
    'Kein Stop, kein Trade. Das Risiko steht vor dem Einstieg fest.',
    'Plan your trade, trade your plan.',
    'Mit „Set and Forget“ öffnen; das Add-on führt im 6E-Future aus.',
    'Support and Resistance, ICT Sessions, Market Structure und Fair Value Gaps',
    'FixedR Basic, Advanced und Pro – Drawdown, Stop Loss, Take Profit, Footprint, CVD und Prop Firm',
    'Art. 6 Abs. 1 lit. a DSGVO',
    'Was er will, war in der Not so nicht zu haben; man hat es also gelassen.',
    'Schick eine neue E-Mail an waitlist@fixedr.com, und zwar von deiner Adresse.',
    'MO DI MI DO FR',
    'Regelprofile in Vorbereitung: FundedNext, The5ers und MyFundedFutures. Den Payout schützen.',
  ];
  const errors = [];
  for (const s of mustTrip) if (findEnglish(s).length === 0) errors.push(`must find English, found none: ${s}`);
  for (const s of mustPass) {
    const hits = findEnglish(s);
    if (hits.length) errors.push(`must pass, but reports "${hits[0].word}": ${s}`);
  }
  return errors;
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (extname(name) === '.html') yield p;
  }
}

/** Route of a built file: `de/product/metrics.html` → `/de/product/metrics`. */
function routeOf(file) {
  let rel = relative(dist, file).split('\\').join('/');
  rel = rel.replace(/\.html$/, '').replace(/(^|\/)index$/, '');
  return '/' + rel.replace(/\/$/, '');
}
const isGerman = (route) => route === '/de' || route.startsWith('/de/');
// FXR-3988: the channel links `/s/<id>` (FXR-3079) are stubs without text of their own. They store the
// channel and forward at once, to the German page for a German reader. One address per channel,
// so they have no counterpart and no hreflang.
const isNeutral = (route) => route.startsWith('/s/');
const toGerman = (route) => (route === '/' ? '/de' : `/de${route}`);
const toEnglish = (route) => (route === '/de' ? '/' : route.slice(3));

const decodeEntities = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));

/** Everything a reader sees or hears on the page, as [kind, text] pairs. */
function readableParts(html) {
  const parts = [];
  const head = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ');
  // Elements that declare themselves English (the "EN" segment of the switch) are skipped.
  const body = head.replace(/<([a-z0-9]+)\b[^>]*\slang="en"[^>]*>[\s\S]*?<\/\1>/gi, ' ');
  for (const m of body.matchAll(/\s(alt|title|aria-label|placeholder)="([^"]*)"/gi)) parts.push([m[1], decodeEntities(m[2])]);
  for (const m of body.matchAll(/<meta\s+(?:name|property)="(description|og:title|og:description)"\s+content="([^"]*)"/gi)) {
    parts.push([`meta ${m[1]}`, decodeEntities(m[2])]);
  }
  parts.push(['text', decodeEntities(body.replace(/<[^>]+>/g, ' '))]);
  return parts;
}

/** UI strings of a script: string literals with at least three words. */
function scriptStrings(js) {
  const out = [];
  for (const m of js.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g)) {
    const literal = m[1] ?? m[2] ?? m[3] ?? '';
    const words = literal.match(/[\p{L}]{2,}/gu) ?? [];
    // Selectors, templates and URLs are code, not something a reader sees.
    const isCode = /^[.#\[]/.test(literal) || literal.includes('${') || literal.includes('=');
    if (!isCode && words.length >= 3 && /\s/.test(literal)) out.push(literal);
  }
  return out;
}

// ── Run ─────────────────────────────────────────────────────────────────────────
{
  const selfErrors = selfTest();
  if (selfErrors.length) {
    console.error(`I18N-CHECK ABGEBROCHEN — der Prüfer besteht seine eigene Probe nicht (${selfErrors.length}):`);
    for (const e of selfErrors) console.error('  ' + e);
    process.exit(1);
  }
  if (!existsSync(dist)) {
    console.error(`i18n-check: ${outdirName}/ fehlt — erst bauen.`);
    process.exit(1);
  }

  const files = [...walk(dist)];
  const routes = new Map(files.map((f) => [routeOf(f), f]));
  const errors = [];
  let pairs = 0;
  let germanPages = 0;

  // 1. Parity
  for (const route of routes.keys()) {
    if (isNeutral(route)) continue;
    if (isGerman(route)) {
      if (!routes.has(toEnglish(route))) errors.push(`[parity] ${route} exists in German only — no English page ${toEnglish(route)}`);
    } else if (!routes.has(toGerman(route))) {
      errors.push(`[parity] ${route} has no German page ${toGerman(route)}`);
    } else {
      pairs++;
    }
  }

  for (const [route, file] of routes) {
    if (isNeutral(route)) continue;
    const html = readFileSync(file, 'utf8');
    const german = isGerman(route);
    const rel = relative(dist, file).split('\\').join('/');
    const neutral = german ? toEnglish(route) : route;

    // 2a. <html lang>
    const langAttr = html.match(/<html[^>]*\slang="([a-z-]+)"/i)?.[1];
    if (langAttr !== (german ? 'de' : 'en')) {
      errors.push(`[lang] ${rel}: <html lang="${langAttr ?? ''}">, expected "${german ? 'de' : 'en'}"`);
    }

    // The print pages go without the site frame (no header, no links) — like in guards.mjs.
    const isPrint = rel.endsWith('lead-magnet/print.html');

    // 2b. hreflang pair points at the counterpart
    if (!isPrint) {
      const alternates = Object.fromEntries(
        [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([a-z-]+)"\s+href="([^"]+)"/gi)].map((m) => [m[1], m[2]]),
      );
      const pathOf = (url) => {
        try { return new URL(url).pathname.replace(/\/$/, '') || '/'; } catch { return null; }
      };
      if (pathOf(alternates.en ?? '') !== neutral) errors.push(`[hreflang] ${rel}: hreflang="en" is ${alternates.en ?? 'missing'}, expected ${neutral}`);
      if (pathOf(alternates.de ?? '') !== toGerman(neutral)) errors.push(`[hreflang] ${rel}: hreflang="de" is ${alternates.de ?? 'missing'}, expected ${toGerman(neutral)}`);
      if (!alternates['x-default']) errors.push(`[hreflang] ${rel}: x-default is missing`);
      // FXR-3988: canonical and the page's own hreflang must be the same address.
      const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
      if (pathOf(canonical ?? '') !== route) errors.push(`[hreflang] ${rel}: canonical is ${canonical ?? 'missing'}, expected ${route}`);
    }

    // 2c. internal links stay in the page's language (the language switch is the one exception)
    for (const m of html.matchAll(/<a\b([^>]*)>/gi)) {
      const attrs = m[1];
      const href = attrs.match(/\shref="([^"]*)"/i)?.[1];
      if (!href || !href.startsWith('/') || href.startsWith('//')) continue;
      if (/\sdata-lang-(en|de)\b/.test(attrs)) continue;
      const path = href.split('#')[0].split('?')[0].replace(/\/$/, '') || '/';
      if (/\.[a-z0-9]{2,5}$/i.test(path)) continue; // files: downloads, images
      const targetGerman = isGerman(path);
      if (german && !targetGerman) errors.push(`[links] ${rel}: German page links to the English page ${href}`);
      if (!german && targetGerman) errors.push(`[links] ${rel}: English page links to the German page ${href}`);
    }
    for (const m of html.matchAll(/<meta\s+http-equiv="refresh"\s+content="[^"]*url=([^"]+)"/gi)) {
      if (german !== isGerman(m[1])) errors.push(`[links] ${rel}: redirect leaves the page language (${m[1]})`);
    }

    if (!german) continue;
    germanPages++;

    // 3a. English residue in what a reader sees or hears
    for (const [kind, text] of readableParts(html)) {
      for (const hit of findEnglish(text)) {
        errors.push(`[english] ${rel} (${kind}): "${hit.word}" in „… ${hit.context} …“`);
      }
    }

    // 3b. English residue in the UI strings of the page's scripts
    const scripts = [];
    for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      const src = m[1].match(/\ssrc="([^"]+)"/i)?.[1];
      if (src && src.startsWith('/')) {
        const p = join(dist, src.split('?')[0]);
        if (existsSync(p)) scripts.push([src, readFileSync(p, 'utf8')]);
      } else if (!src && m[2].trim()) {
        scripts.push(['inline script', m[2]]);
      }
    }
    for (const [name, js] of scripts) {
      for (const literal of scriptStrings(js)) {
        for (const hit of findEnglish(literal)) {
          errors.push(`[english] ${rel} (${name}): "${hit.word}" in „${literal.slice(0, 90)}“`);
        }
      }
    }
  }

  if (pairs === 0 || germanPages === 0) {
    errors.push(`[parity] nothing measured: ${pairs} page pairs, ${germanPages} German pages — a check without pages is not a result.`);
  }

  if (errors.length) {
    const unique = [...new Set(errors)];
    console.error(`I18N-CHECK ROT — ${unique.length} Fund(e) in ${outdirName}/:`);
    for (const e of unique) console.error('  ' + e);
    process.exit(1);
  }
  console.log(
    `i18n-check grün: ${pairs} Seitenpaare (Englisch und Deutsch), ${germanPages} deutsche Seiten ohne englische Textreste ` +
      `(${ALLOWED_TERMS.length} erlaubte Begriffe), Links und hreflang je Sprache stimmig.`,
  );
}
