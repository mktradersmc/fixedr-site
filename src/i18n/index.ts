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
    footerBrand: 'The trading environment for prop-firm accounts. Windows, local-first: your trading data stays on your machine.',
    navHelp: 'Help',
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
    allPagesKicker: 'All eleven',
    allPagesTitle: 'Everything the cockpit does',
    notOpenYet: 'FixedR is not open for sign-up yet.',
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
    footerBrand: 'Die Trading-Umgebung für Prop-Firm-Konten. Windows, Local-first: Deine Trading-Daten bleiben auf deinem Rechner.',
    navHelp: 'Hilfe',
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
    allPagesKicker: 'Alle elf',
    allPagesTitle: 'Alles, was das Cockpit kann',
    notOpenYet: 'Für FixedR kannst du dich noch nicht anmelden.',
    blogInThisPost: 'In diesem Beitrag',
    blogReadingTime: (minutes: number) => `Lesezeit · etwa ${minutes} Minuten`,
    blogAllPosts: '← Alle Beiträge',
    blogJoin: 'Auf die FixedR-Warteliste',
    blogRead: 'Lesen →',
  },
} as const;
