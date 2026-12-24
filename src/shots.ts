// Captures of the application as HTML, for the pages and for the docs texts (FXR-3988).
//
// `<name>-<de|en>-<light|dark>`, or `<name>-<light|dark>` for a picture without words of the interface.
// The language follows the page, the theme follows the visitor. A missing piece stops the build: an
// English page never shows the German interface. Made by tools/gen-shots.mjs.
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
  const of = (theme: 'light' | 'dark'): ImageMetadata => {
    const found = piece(`${name}-${lang}-${theme}`) ?? piece(`${name}-${theme}`);
    if (!found) throw new Error(`shotHtml: no picture "${name}" (${lang}, ${theme}) in src/assets/shots.`);
    return found;
  };
  const img = (meta: ImageMetadata, cls = '') =>
    `<img${cls ? ` class="${cls}"` : ''} src="${meta.src}" width="${meta.width}" height="${meta.height}" alt="${alt}"${opt.eager ? '' : ' loading="lazy"'} decoding="async">`;
  const inner = opt.dark ? img(of('dark')) : img(of('light'), 'only-light') + img(of('dark'), 'only-dark');
  const caption = opt.plain ? '' : `<figcaption>${opt.cap ? `${opt.cap} · ` : ''}${UI[lang].captured}</figcaption>`;
  return `<figure class="shot ${opt.cls ?? ''}"><div class="shot-frame">${inner}</div>${caption}</figure>`;
}
