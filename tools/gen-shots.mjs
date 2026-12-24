// Product captures of the website (FXR-3988): PNG out of the application -> WebP under src/assets/shots.
//
// 1. In the application repository (src/trading-cockpit), without backend, dev server or trading account:
//      node test/e2e/fxr3988-site-shots.e2e.mjs --out=<folder> [--only=accounts,order,...]
// 2. Here:
//      node tools/gen-shots.mjs --source=<folder>
//
// Every picture is a real surface of the application with sample data, in German and English, light and
// dark: `<name>-<de|en>-<light|dark>`. Pictures without words of the interface (chart, footprint) carry
// no language: `<name>-<light|dark>`. Only the names below end up on the site; step 2 converts what the
// folder holds and leaves the other pictures alone, so one group can be renewed by itself.
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const arg = process.argv.find((a) => a.startsWith('--source='));
if (!arg) { console.error('gen-shots: --source=<folder with the captures> is missing.'); process.exit(1); }
const SOURCE = arg.slice('--source='.length);
const OUT = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'src', 'assets', 'shots');

/** name -> largest width in pixels (twice the width it is shown at). */
const NAMES = {
  'order': 800, 'order-limit': 800, 'order-open-trade': 800, 'order-no-stop': 800, 'brake': 900,
  'accounts': 2360, 'next-trade': 1200, 'risk': 1800, 'steps': 1800, 'limits': 1800, 'firm': 1800, 'new-account': 1800,
  'journal': 1800, 'journal-trade': 2360, 'metrics': 1800, 'ladder': 2360, 'week': 1800, 'way': 1126, 'phone': 800,
};
const WORDLESS = { 'chart': 2360, 'chart-plan': 2360, 'footprint': 1100 };

/** Pieces cut out of a capture: [capture, left, top, width, height] in parts of its size. */
const CUTS = {
  'chart-r': ['chart', 0.5, 0.03, 0.5, 0.47],
  'metrics-top': ['metrics', 0, 0, 1, 0.525],
};

let count = 0; let bytes = 0;
const convert = async (file, width, cut, from = join(SOURCE, `${file}.png`)) => {
  if (!existsSync(from)) return false;
  let image = sharp(from);
  if (cut) {
    const { width: w, height: h } = await image.metadata();
    const [left, top, right, bottom] = [cut[0] * w, cut[1] * h, (cut[0] + cut[2]) * w, (cut[1] + cut[3]) * h].map(Math.round);
    image = image.extract({ left, top, width: right - left, height: bottom - top });
  }
  const info = await image.resize({ width, withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(join(OUT, `${file}.webp`));
  count += 1; bytes += info.size;
  return true;
};
const missing = [];
for (const theme of ['light', 'dark']) {
  for (const [name, width] of Object.entries(WORDLESS)) if (!(await convert(`${name}-${theme}`, width))) missing.push(`${name}-${theme}`);
  for (const lang of ['de', 'en']) for (const [name, width] of Object.entries(NAMES)) if (!(await convert(`${name}-${lang}-${theme}`, width))) missing.push(`${name}-${lang}-${theme}`);
}
for (const [name, [source, ...cut]] of Object.entries(CUTS)) for (const suffix of ['light', 'dark', 'de-light', 'de-dark', 'en-light', 'en-dark']) {
  await convert(`${name}-${suffix}`, 2360, cut, join(SOURCE, `${source}-${suffix}.png`));
}
console.log(`${count} pictures, ${Math.round(bytes / 1024)} KB${missing.length ? ` · not in the folder, left as they are: ${missing.length}` : ''}`);
if (!count) process.exit(1);
