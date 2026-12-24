// Captures of the application as HTML, for the pages and for the docs texts (FXR-3988).
//
// Per picture there may be three pieces: `<name>-light`, `<name>-dark` (German interface) and
// `<name>-en` (English interface). An English page takes the English piece where there is one and
// otherwise says that the interface is shown in German. A German page follows the theme.
import type { Lang } from './i18n';
import { UI } from './i18n';

const FILES = import.meta.glob<{ default: ImageMetadata }>('./assets/shots/*.webp', { eager: true });
const piece = (name: string): ImageMetadata | undefined => FILES[`./assets/shots/${name}.webp`]?.default;

export interface ShotOptions {
  cls?: string;
  /** Words in front of the caption, e.g. „Footprint". */
  cap?: string;
  /** Always the dark piece (the hero stands on ink in both themes). */
  dark?: boolean;
  /** No caption. */
  plain?: boolean;
  eager?: boolean;
}

export function shotHtml(lang: Lang, name: string, alt: string, opt: ShotOptions = {}): string {
  const single = piece(name);
  const light = piece(`${name}-light`);
  const dark = piece(`${name}-dark`);
  const english = lang === 'en' ? piece(`${name}-en`) : undefined;
  const img = (meta: ImageMetadata, cls = '') =>
    `<img${cls ? ` class="${cls}"` : ''} src="${meta.src}" width="${meta.width}" height="${meta.height}" alt="${alt}"${opt.eager ? '' : ' loading="lazy"'} decoding="async">`;
  let inner: string;
  if (single) inner = img(single);
  else if (english) inner = img(english);
  else if (opt.dark && dark) inner = img(dark);
  else if (light && dark) inner = img(light, 'only-light') + img(dark, 'only-dark');
  else if (light) inner = img(light);
  else throw new Error(`shotHtml: no picture "${name}" in src/assets/shots.`);
  // The footprint piece carries no words of the interface.
  const source = lang === 'en' && !english && !single ? UI.en.capturedGerman : UI[lang].captured;
  const caption = opt.plain ? '' : `<figcaption>${opt.cap ? `${opt.cap} · ` : ''}${source}</figcaption>`;
  return `<figure class="shot ${opt.cls ?? ''}"><div class="shot-frame">${inner}</div>${caption}</figure>`;
}
