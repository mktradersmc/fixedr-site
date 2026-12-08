// Language plumbing for the bilingual site (FXR-3379).
//
// English lives under `/`, German under `/de/`. Paths stay English in both languages
// (`/de/waitlist`, `/de/imprint`), so every page has exactly one counterpart and the
// mapping is a prefix, not a table. `tools/i18n-check.mjs` proves that parity on dist/.
export type Lang = 'en' | 'de';

export const LANGS: Lang[] = ['en', 'de'];

/** `Astro.currentLocale` → Lang. Anything unknown is English, the default locale. */
export const langOf = (locale: string | undefined): Lang => (locale === 'de' ? 'de' : 'en');

/** `/product` → `/de/product` for German; English paths stay as they are. */
export const localizePath = (path: string, lang: Lang): string => {
  if (lang === 'en') return path;
  if (path === '/') return '/de';
  // Anchors and absolute downloads keep working: only site-internal page paths get the prefix.
  return `/de${path}`;
};

/** `/de/product` → `/product`, `/de` → `/`. English paths are returned unchanged. */
export const stripLocale = (path: string): string => {
  if (path === '/de') return '/';
  if (path.startsWith('/de/')) return path.slice(3);
  return path;
};

/** Strings of the shared chrome: header, footer, layouts, small components. */
export const UI = {
  en: {
    homeLabel: 'FixedR home',
    logoAlt: 'FixedR — trade calm. by design.',
    navProduct: 'Product',
    navMethodology: 'Methodology',
    navTrust: 'Trust',
    navManifesto: 'Manifesto',
    navFaq: 'FAQ',
    navBlog: 'Blog',
    langSwitchLabel: 'Language',
    cta: 'Join the waitlist',
    footerBrand: 'A trading cockpit for prop-firm accounts. Local-first, Windows, no cloud account.',
    footerProduct: 'Product',
    footerFeatures: 'Features',
    footerRead: 'Read',
    footerLegal: 'Legal',
    footerImprint: 'Imprint',
    footerPrivacy: 'Privacy',
    footerDisclaimer:
      'FixedR is a local-first Windows application. It places orders through your own MetaTrader or NinjaTrader installation and does not hold accounts, funds or market data. Nothing on this site is investment advice. Prop-firm names are used to describe compatibility and belong to their owners.',
    footerNoTrack: 'This site sets no cookies and loads nothing from third parties.',
    maturity: { built: 'built', 'in-progress': 'in progress', planned: 'planned' },
    featurePre: 'Product /',
    keepReading: 'Keep reading',
    allEightKicker: 'All eight',
    allEightTitle: 'Everything the cockpit does',
    blogInThisPost: 'In this post',
    blogReadingTime: (minutes: number) => `Reading time · about ${minutes} minutes`,
    blogAllPosts: '← All posts',
    blogJoin: 'Join the FixedR waitlist',
    blogRead: 'Read →',
  },
  de: {
    homeLabel: 'FixedR Startseite',
    logoAlt: 'FixedR — Trade Calm. By Design.',
    navProduct: 'Produkt',
    navMethodology: 'Methodik',
    navTrust: 'Vertrauen',
    navManifesto: 'Manifest',
    navFaq: 'FAQ',
    navBlog: 'Blog',
    langSwitchLabel: 'Sprache',
    cta: 'Auf die Warteliste',
    footerBrand: 'Ein Trading-Cockpit für Prop-Firm-Konten. Local-first, Windows, kein Cloud-Konto.',
    footerProduct: 'Produkt',
    footerFeatures: 'Funktionen',
    footerRead: 'Lesen',
    footerLegal: 'Rechtliches',
    footerImprint: 'Impressum',
    footerPrivacy: 'Datenschutz',
    footerDisclaimer:
      'FixedR ist eine Local-first-Anwendung für Windows. Sie platziert Orders über deine eigene MetaTrader- oder NinjaTrader-Installation und verwahrt weder Konten noch Gelder noch Marktdaten. Nichts auf dieser Website ist Anlageberatung. Namen von Prop Firms beschreiben die Kompatibilität und gehören ihren Inhabern.',
    footerNoTrack: 'Diese Website setzt keine Cookies und lädt nichts von Dritten.',
    maturity: { built: 'gebaut', 'in-progress': 'in Arbeit', planned: 'geplant' },
    featurePre: 'Produkt /',
    keepReading: 'Weiterlesen',
    allEightKicker: 'Alle acht',
    allEightTitle: 'Alles, was das Cockpit kann',
    blogInThisPost: 'In diesem Beitrag',
    blogReadingTime: (minutes: number) => `Lesezeit · etwa ${minutes} Minuten`,
    blogAllPosts: '← Alle Beiträge',
    blogJoin: 'Auf die FixedR-Warteliste',
    blogRead: 'Lesen →',
  },
} as const;
