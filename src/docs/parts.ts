// Building blocks of the docs texts, shared by both languages (FXR-3988).
import type { Lang } from '../i18n';
import { localizePath } from '../i18n';
import { shotHtml, type ShotOptions } from '../shots';

export const shotIn = (lang: Lang) => (name: string, alt: string, opt?: ShotOptions) => shotHtml(lang, name, alt, opt);

/** Link to a page of this site in the language of the text. */
export const a = (lang: Lang, path: string, text: string) => `<a href="${localizePath(path, lang)}">${text}</a>`;

/** On a phone every row becomes a block; `data-head` then names the cell (docs.css). */
export const table = (head: string[], rows: string[][]) =>
  `<div class="table-wrap" tabindex="0"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>` +
  `<tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td${i > 0 ? ` data-head="${head[i]}"` : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/** Rows of an example; the last one is the result. */
export const calc = (head: string, rows: [string, string][]) =>
  `<div class="calc"><div class="calc-head">${head}</div>` +
  `${rows.map(([k, v], i) => `<div class="calc-row${i === rows.length - 1 ? ' sum' : ''}"><span>${k}</span><b>${v}</b></div>`).join('')}</div>`;

export const limit = (label: string, text: string) =>
  `<div class="hint warn"><span class="hint-label">${label}</span><p>${text}</p></div>`;
