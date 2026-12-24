// Selection, order and search index of the docs (FXR-3988).
import type { Lang } from '../i18n';
import { localizePath } from '../i18n';
import type { DocPage, DocSet, DocSlug } from './types';
import { DOCS_DE, OVERVIEW_DE } from './de';
import { DOCS_EN, OVERVIEW_EN } from './en';

export const docs = (lang: Lang): DocSet => (lang === 'de' ? DOCS_DE : DOCS_EN);
export const overview = (lang: Lang) => (lang === 'de' ? OVERVIEW_DE : OVERVIEW_EN);

/**
 * Order of the contents: the three pillars of the home page (FXR-3988), then what belongs to none of them.
 * Replay and backtest stand last in their pillar on purpose: FixedR is not a backtest tool.
 */
export const GROUPS: { id: string; de: string; en: string; slugs: DocSlug[] }[] = [
  { id: 'practise', de: 'Üben', en: 'Practise', slugs: ['charts', 'planning', 'alerts', 'replay-and-backtest'] },
  { id: 'execute', de: 'Ausführen', en: 'Execute', slugs: ['one-trade-many-accounts', 'warning-before-sending', 'rules-per-firm'] },
  { id: 'measure', de: 'Messen', en: 'Measure', slugs: ['journal', 'metrics-in-r'] },
  { id: 'basics', de: 'Grundlagen', en: 'Basics', slugs: ['first-steps', 'what-is-r', 'phone-app'] },
];
export const ORDER: DocSlug[] = GROUPS.flatMap((g) => g.slugs);
export const docHref = (lang: Lang, slug?: string, anchor?: string) =>
  localizePath(slug ? `/docs/${slug}` : '/docs', lang) + (anchor ? `#${anchor}` : '');
export const groupOf = (lang: Lang, slug: DocSlug) => GROUPS.find((g) => g.slugs.includes(slug))![lang];

const plain = (html: string) =>
  html.replace(/<figure[\s\S]*?<\/figure>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();

export interface SearchEntry { t: string; p: string; u: string; x: string }
/** One entry per page and per section: heading, page name, address, full text. */
export function searchIndex(lang: Lang): SearchEntry[] {
  const set = docs(lang);
  return ORDER.flatMap((slug) => {
    const page: DocPage = set[slug];
    return [
      { t: page.title, p: groupOf(lang, slug), u: docHref(lang, slug), x: plain(`${page.lead ?? ''} ${page.short ?? ''} ${page.description}`) },
      ...page.sections.map((s) => ({ t: plain(s.h), p: page.nav, u: docHref(lang, slug, s.id), x: plain(s.html) })),
    ];
  });
}

for (const slug of ORDER) {
  const de = DOCS_DE[slug]?.sections.map((s) => s.id).join(',');
  const en = DOCS_EN[slug]?.sections.map((s) => s.id).join(',');
  if (!de || de !== en) throw new Error(`docs: "${slug}" differs between the languages (de: ${de} · en: ${en}).`);
}
