// Cuts the product captures of the website out of the full captures kept with the tickets.
//
//   node tools/gen-shots.mjs [--source=<folder>]
//
// Every picture on the site is a capture of the running application with sample data. The full
// captures live next to the tickets in the business repository, not here; this script only documents
// which piece ends up under src/assets/shots and rebuilds it. English pieces exist only where an
// English capture exists (`konten-3-hell-en.png`); all other pictures show the German interface.
import sharp from 'sharp';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const arg = process.argv.find((a) => a.startsWith('--source='));
const SOURCE = arg ? arg.slice('--source='.length) : 'C:/forge-os/getting-out/work-packages-cockpit/anhaenge';
const OUT = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'src', 'assets', 'shots');
const A = 'FXR-4069/stand/';
const V = 'FXR-3647/views/';

// [source, name, [left, top, width, height]]
const JOBS = [
  [A + 'konten-3-hell.png', 'accounts-light', [0, 0, 1920, 860]],
  [A + 'konten-3-dunkel.png', 'accounts-dark', [0, 0, 1920, 860]],
  [A + 'konten-3-hell-en.png', 'accounts-en', [0, 0, 1920, 860]],
  [A + 'konten-3-hell.png', 'next-trade-light', [0, 40, 808, 770]],
  [A + 'konten-3-dunkel.png', 'next-trade-dark', [0, 40, 808, 770]],
  [A + 'konten-3-hell-en.png', 'next-trade-en', [0, 40, 808, 770]],
  [A + 'konten-3-hell.png', 'risk-light', [812, 44, 1100, 216]],
  [A + 'konten-3-dunkel.png', 'risk-dark', [812, 44, 1100, 216]],
  [A + 'konten-3-hell-en.png', 'risk-en', [812, 44, 1100, 216]],
  [A + 'abschnitt-risk-hell.png', 'steps-light', [812, 501, 1100, 470]],
  [A + 'konten-3-hell-en.png', 'steps-en', [812, 492, 1100, 476]],
  [A + 'abschnitt-limits-hell.png', 'limits-light', [815, 572, 1095, 245]],
  [A + 'konten-3-hell-en.png', 'limits-en', [812, 246, 1100, 204]],
  [A + 'firma-hell.png', 'firm-light', [812, 44, 1100, 240]],
  [A + 'neues-konto-hell.png', 'new-account-light', [812, 44, 1100, 580]],
  [A + 'abschnitt-challenge-hell.png', 'rules-light', [826, 862, 1080, 330]],
  [V + 'trading-light.png', 'chart-light', [0, 0, 1600, 838]],
  [V + 'trading-dark.png', 'chart-dark', [0, 0, 1600, 838]],
  [V + 'trading-light.png', 'timeframes-light', [46, 78, 830, 32]],
  [V + 'trading-dark.png', 'timeframes-dark', [46, 78, 830, 32]],
  [V + 'dialog-footprint-light.png', 'footprint', [46, 116, 500, 650]],
  [V + 'journal-light.png', 'journal-light', [0, 40, 1280, 330]],
  [V + 'journal-dark.png', 'journal-dark', [0, 40, 1280, 330]],
  [V + 'journal-analysis-shots-light.png', 'review-light', [0, 40, 1600, 830]],
  [V + 'journal-analysis-shots-dark.png', 'review-dark', [0, 40, 1600, 830]],
  [V + 'planning-light.png', 'week-light', [44, 622, 1512, 214]],
  [V + 'planning-dark.png', 'week-dark', [44, 622, 1512, 214]],
  [V + 'metric-light.png', 'metrics-light', [0, 184, 1600, 650]],
  [V + 'metric-dark.png', 'metrics-dark', [0, 184, 1600, 650]],
  [V + 'strategies-light.png', 'ladder-light', [0, 80, 1600, 188]],
  [V + 'strategies-dark.png', 'ladder-dark', [0, 80, 1600, 188]],
  [V + 'home-light.png', 'way-light', [0, 78, 1076, 372]],
  [V + 'home-dark.png', 'way-dark', [0, 78, 1076, 372]],
];

for (const [src, name, [left, top, width, height]] of JOBS) {
  let image = sharp(join(SOURCE, src)).extract({ left, top, width, height });
  // The footprint capture is dimmed by the dialog in front of it; stretch it back to full contrast.
  if (name === 'footprint') image = image.normalise();
  const info = await image.webp({ quality: 84 }).toFile(join(OUT, `${name}.webp`));
  console.log(`${name} ${info.width}x${info.height} ${info.size}`);
}
