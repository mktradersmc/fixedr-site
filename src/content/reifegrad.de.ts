// German notes for the maturity chips (FXR-3379) — shown as the chip's title attribute.
// Keys are the ids from `reifegrad.ts`; status and structure stay there.
export const REIFEGRAD_NOTES_DE: Record<string, string> = {
  'mandatory-stop': 'Kein Stop, kein Trade – strukturell, nicht als Gewohnheit.',
  'position-size-from-risk': 'Die Positionsgröße ergibt sich aus Stop-Abstand und deinem Risiko.',
  'across-accounts': 'Eine Order, verteilt nach Konfiguration – nichts wird geraten.',
  'r-only-display': 'Jedes Ergebnis in R. Kein Geldmodus, kein Schalter.',
  'multi-timeframe-sync': 'Rollen (HTF/MTF/LTF) steuern die Synchronisierung, nicht die Fensterposition.',
  'on-your-machine': 'Windows-Anwendung mit Installer. Die Handelsdaten bleiben auf diesem Rechner; angemeldet wird mit deinem FixedR-Konto.',
  'payout-lock': 'Der Handel auf einem Konto lässt sich pausieren, sobald es auszahlungsreif ist.',
  'dynamic-risk-rule': 'R kann einer schriftlichen Regel zum Kontostand folgen.',
  'auto-documentation': 'Der Plan neben dem Ergebnis, ohne Abtippen – für Orders, die über FixedR gesetzt wurden.',
  'firm-rule-profiles': 'Gepflegte Regelwerke je Prop Firm, von uns geliefert.',
  'news-protection': 'News-Fenster mit Puffer, sperrt nur das betroffene Symbol. Ein Netz, kein Garant.',
  'guardian-statement': 'Was das Werkzeug in einem Monat still verhindert hat.',
  'local-only': 'Der Server erfährt nie, was du handelst.',
  'stop-loss-at-broker': 'Das Sicherheitsnetz liegt beim Broker, nicht bei uns.',
  'sunset-clause': 'Die Absicht steht fest; der genaue Wortlaut ist noch nicht geschrieben.',
  'data-export': 'Zugesagt, noch nicht gebaut – Export in offene Formate.',
};
