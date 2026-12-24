// German wording for the product navigation (FXR-3379).
//
// This file carries TEXT only. Slugs, icons and the order come from `produktnavigation.ts`,
// so the German banner cannot drift from the English one: a page or banner item added
// there without German wording here breaks the build instead of shipping half-translated.
import { BANNER_LANES, FEATURE_PAGES, type BannerLane, type FeaturePageRef } from './produktnavigation';

const PAGE_TEXT: Record<string, { title: string; lane: string }> = {
  accounts: { title: 'Konten und Risiko', lane: 'Der Trade' },
  protection: { title: 'Schutz', lane: 'Der Trade' },
  charts: { title: 'Charts und Zeichnen', lane: 'Der Trade' },
  indicators: { title: 'Indikatoren', lane: 'Der Trade' },
  workspaces: { title: 'Arbeitsbereiche und Timeframes', lane: 'Der Trade' },
  backtesting: { title: 'Backtesting und Replay', lane: 'Üben und auswerten' },
  journal: { title: 'Journal', lane: 'Üben und auswerten' },
  metrics: { title: 'Kennzahlen in R', lane: 'Üben und auswerten' },
  planning: { title: 'Planungsansicht', lane: 'Drumherum' },
  alerts: { title: 'Alarme und Kalender', lane: 'Drumherum' },
  start: { title: 'Erste Schritte', lane: 'Drumherum' },
};

const LANE_TEXT: { name: string; items: { title: string; text: string }[] }[] = [
  {
    name: 'Deine Arbeitsfläche',
    items: [
      { title: 'Charts und Zeichenwerkzeuge', text: 'Über 60 Werkzeuge, automatisch gespeichert, im Replay identisch' },
      { title: 'Layouts und eigene Timeframes', text: 'Gespeicherte Anordnungen, Intervalle wie M90' },
      { title: 'Alarme', text: 'Preisniveaus, Trendlinien, Kerzenmuster – und sie erreichen dein Handy' },
      { title: 'Befehlspalette und Kalender', text: 'Strg+K findet alles; der Wirtschaftskalender sitzt in einem eigenen Bereich' },
      { title: 'Indikatoren', text: 'Über 50 Standardindikatoren, 18 Kerzenmuster und eigene, im Replay identisch' },
      { title: 'Planungsansicht', text: 'Wochenkalender und Wirtschaftskalender in einem Fenster' },
    ],
  },
  {
    name: 'Strategie testen und aufbauen',
    items: [
      { title: 'Replay-Steuerung', text: 'Abspielen, anhalten, Schritt für Schritt, springen; mehrere Symbole auf einer Uhr' },
      { title: 'Sitzungen zum Weitermachen', text: 'Einen Backtest dort fortsetzen, wo du aufgehört hast' },
      { title: 'Von der Idee zur Strategie', text: 'Setup beschreiben, ein testbares Regelwerk erhalten' },
      { title: 'Erwartungswert in R', text: 'Je Symbol, je Woche, je Sitzung' },
    ],
  },
  {
    name: 'Konten über eine ganze Laufbahn',
    items: [
      { title: 'Lebenszyklus der Konten', text: 'Eine gescheiterte Challenge archivieren, die Historie bleibt' },
      { title: 'Wächter für Live-Daten', text: 'Grün nur, wenn wirklich Kerzen ankommen – und er repariert sich selbst' },
      { title: 'Regelprofile der Firmen', text: 'Gepflegte Regelwerke je Prop Firm statt von Hand eingetragener Zahlen' },
      { title: 'Schutz', text: 'Drawdown, Tagesverlust und News-Fenster, überwacht im Terminal' },
      { title: 'Geführte Einrichtung', text: 'Sechs Anleitungen für sechs Zwecke, dazu eine Aufgabenliste, bis alles steht' },
    ],
  },
  {
    name: 'In Arbeit',
    items: [
      { title: 'Automatische Trade-Dokumentation', text: 'Der Plan neben dem Ergebnis, ohne Abtippen' },
      { title: 'Der monatliche Schutzbericht', text: 'Was das Werkzeug in einem Monat still verhindert hat' },
    ],
  },
];

export const FEATURE_PAGES_DE: FeaturePageRef[] = FEATURE_PAGES.map((page) => {
  const text = PAGE_TEXT[page.slug];
  if (!text) {
    throw new Error(`produktnavigation.de: German wording for the page "${page.slug}" is missing.`);
  }
  return { ...page, ...text };
});

export const BANNER_LANES_DE: BannerLane[] = BANNER_LANES.map((lane, i) => {
  const text = LANE_TEXT[i];
  if (!text || text.items.length !== lane.items.length) {
    throw new Error(`produktnavigation.de: German wording for the banner lane "${lane.name}" is missing or incomplete.`);
  }
  return { ...lane, name: text.name, items: lane.items.map((item, j) => ({ ...item, ...text.items[j] })) };
});
