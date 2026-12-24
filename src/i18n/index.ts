// Language plumbing for the bilingual site (FXR-3379).
//
// English lives under `/`, German under `/de/`. Paths stay English in both languages
// (`/de/waitlist`, `/de/imprint`), so every page has exactly one counterpart and the
// mapping is a prefix, not a table. `tools/i18n-check.mjs` proves that parity on dist/.
export type Lang = 'en' | 'de';

/** `Astro.currentLocale` → Lang. Anything unknown is English, the default locale. */
export const langOf = (locale: string | undefined): Lang => (locale === 'de' ? 'de' : 'en');

/** `/docs` → `/de/docs` for German; English paths stay as they are. */
export const localizePath = (path: string, lang: Lang): string => {
  if (lang === 'en') return path;
  return path === '/' ? '/de' : `/de${path}`;
};

/** `/de/docs` → `/docs`, `/de` → `/`. English paths are returned unchanged. */
export const stripLocale = (path: string): string => {
  if (path === '/de') return '/';
  return path.startsWith('/de/') ? path.slice(3) : path;
};

/**
 * `Astro.url.pathname` → language-neutral page path. During the build the pathname carries `.html`
 * (`build.format: 'file'`), so the ending is cut before anything is compared or linked.
 */
export const neutralPath = (pathname: string): string =>
  stripLocale(pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '') || '/');

/** Strings of the shared frame: header, footer, layouts, small components. */
export const UI = {
  en: {
    claim: 'The trading environment for prop traders',
    homeLabel: 'FixedR home',
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    menuLabel: 'Menu',
    themeLabel: 'Light or dark',
    langSwitchLabel: 'Language',
    navOneTrade: 'One trade, many accounts',
    navPricing: 'Pricing',
    navTrust: 'Trust',
    navFaq: 'FAQ',
    navBlog: 'Blog',
    navHelp: 'Help',
    waitlist: 'Waitlist',
    footerImprint: 'Imprint',
    footerPrivacy: 'Privacy',
    disclaimerShort: 'No bot, no signals, no promise of profit. Trading is risky.',
    footerDisclaimer:
      'FixedR is a Windows application. It places orders through your own MetaTrader or NinjaTrader installation and holds no accounts, funds or market data. Nothing on this site is investment advice. Prop-firm names describe compatibility and belong to their owners.',
    footerNoTrack: 'This site sets no cookies and loads nothing from third parties.',
    captured: 'Captured in FixedR · sample data',
    capturedGerman: 'Captured in FixedR, German interface · sample data',
    maturity: { built: 'built', 'in-progress': 'in progress', planned: 'planned' },
    moved: 'This page has moved.',
    movedTo: 'Continue to',
    blogInThisPost: 'In this post',
    blogReadingTime: (minutes: number) => `Reading time · about ${minutes} minutes`,
    blogAllPosts: '← All posts',
    blogKeepReading: 'Keep reading',
    blogRead: 'Read →',
    joinTitle: 'FixedR is not open yet.',
    joinText: 'Leave your address. You get a message as soon as you can install it.',
    docsSearch: 'Search',
    docsSearchEmpty: 'Nothing found.',
    docsSearchFailed: 'The search could not be loaded. Please reload the page.',
    docsContents: 'Contents',
    docsOnThisPage: 'On this page',
    docsBack: 'Back',
    docsNext: 'Next',
  },
  de: {
    claim: 'Die Trading-Umgebung für Prop-Trader',
    homeLabel: 'FixedR Startseite',
    skip: 'Zum Inhalt springen',
    navLabel: 'Hauptnavigation',
    menuLabel: 'Menü',
    themeLabel: 'Hell oder dunkel',
    langSwitchLabel: 'Sprache',
    navOneTrade: 'Ein Trade, viele Konten',
    navPricing: 'Preise',
    navTrust: 'Vertrauen',
    navFaq: 'FAQ',
    navBlog: 'Blog',
    navHelp: 'Hilfe',
    waitlist: 'Warteliste',
    footerImprint: 'Impressum',
    footerPrivacy: 'Datenschutz',
    disclaimerShort: 'Kein Bot, keine Signale, kein Gewinnversprechen. Trading ist riskant.',
    footerDisclaimer:
      'FixedR ist eine Anwendung für Windows. Sie platziert Orders über deine eigene MetaTrader- oder NinjaTrader-Installation und verwahrt weder Konten noch Gelder noch Marktdaten. Nichts auf dieser Website ist Anlageberatung. Namen von Prop Firms beschreiben die Kompatibilität und gehören ihren Inhabern.',
    footerNoTrack: 'Diese Website setzt keine Cookies und lädt nichts von Dritten.',
    captured: 'Aufnahme aus FixedR · Beispieldaten',
    capturedGerman: 'Aufnahme aus FixedR · Beispieldaten',
    maturity: { built: 'gebaut', 'in-progress': 'in Arbeit', planned: 'geplant' },
    moved: 'Diese Seite ist umgezogen.',
    movedTo: 'Weiter zu',
    blogInThisPost: 'In diesem Beitrag',
    blogReadingTime: (minutes: number) => `Lesezeit · etwa ${minutes} Minuten`,
    blogAllPosts: '← Alle Beiträge',
    blogKeepReading: 'Weiterlesen',
    blogRead: 'Lesen →',
    joinTitle: 'FixedR ist noch nicht offen.',
    joinText: 'Trag dich ein. Du bekommst eine Nachricht, sobald du es installieren kannst.',
    docsSearch: 'Suchen',
    docsSearchEmpty: 'Nichts gefunden.',
    docsSearchFailed: 'Die Suche konnte nicht geladen werden. Bitte lade die Seite neu.',
    docsContents: 'Inhalt',
    docsOnThisPage: 'Auf dieser Seite',
    docsBack: 'Zurück',
    docsNext: 'Weiter',
  },
} as const;
