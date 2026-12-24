// Reifegrad je Feature-Aussage (product\10 §4.1/§4.2, FXR-26 Nachtrag 2026-09-01 Punkt 4).
// Der Reifegrad ist Gliederung, nicht Fußnote — deshalb liegt er hier als Daten und
// nicht in der Prosa: eine Aussage ohne Eintrag darf nicht als "built" durchrutschen.
//
// <ReifegradChip id="…" /> schlägt in dieser Liste nach und wirft beim Bau, wenn eine
// zitierte id fehlt — dieselbe Regel wie bei Ticketnummern (erst anlegen, dann zitieren).
export type ReifegradStatus = 'built' | 'in-progress' | 'planned';

export interface ReifegradEntry {
  id: string;
  status: ReifegradStatus;
  /** Kurzer Grund/Beleg, sichtbar als title-Attribut des Chips. Bei "planned" Pflicht. */
  note?: string;
}

export const REIFEGRAD: ReifegradEntry[] = [

  { id: 'local-only', status: 'built', note: 'The server never learns what you trade.' },
  { id: 'stop-loss-at-broker', status: 'built', note: 'The safety net sits with the broker, not with us.' },
  { id: 'sunset-clause', status: 'planned', note: 'Intent decided; exact terms not yet written.' },
  { id: 'data-export', status: 'built', note: 'Export my data: a ZIP file with CSV and JSON.' },
];
