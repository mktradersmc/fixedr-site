# Willkommensstrecke (FXR-3089, nach FXR-3027 Abschnitt 2)

Fuenf Mails nach dem Double-Opt-in, englisch, Absender Michael. Ersetzt das Geruest in `marketing/SEQUENZ.md`.

| Mail | Tag | Betreff | Inhalt |
|---|---|---|---|
| 1 | 0 | You're on the list. Here's what happens next. | Anmeldung bestaetigt, zwei Merkmale (ein Trade auf alle Konten, Warnung vor dem Senden), was kommt, Frage nach Firma und Plattform (Antwortschleife FXR-3090) |
| 2 | 2 | Your backtest has a pause button. The market doesn't. | Problem P1, Echtzeit-Backtest, einziger Link: Clip S1 |
| 3 | 5 | Where is your trailing drawdown right now? Exactly? | Problem P4/P7, zwei Arten mitziehender Grenze mit runden Zahlen, Link zum Rechner (FXR-3073) |
| 4 | 9 | The trade our own tool refused | Michaels eigener Fall (D7), Warnung statt Verbot, alles auf dem eigenen Rechner |
| 5 | 14 | What happens when FixedR opens | Genau eine Mail zum Start, drei Stufen ohne Betrag, Links auf Preise und Docs, Frage |

**Quelle ist allein `mail-N.md`.** Fusszeile und `html/mail-N.html` (Brevo-fertig, eine Spalte, keine Bilder, keine
Zaehlpixel von uns) erzeugt `node tools/welcome-sequence.mjs build`; `check` prueft beides, `check --final` verlangt
alle Platzhalter gefuellt, `--rotprobe` zeigt jede Regel rot.

Gruenderkreis und Gruenderpreis sind seit dem 2026-12-24 entfallen (FXR-4104, FXR-3988).

Platzhalter `[[D5 …]]`, `[[D7 …]]` haengen an Michaels Entscheidungen (Seite 04.12.);
`[[Link: …]]` an Clip S1 und Rechner; `[IMPRINT]` an FXR-3028. Zitat in Mail 3: Elite Trader, p0box4, 2025-01-11,
im Rohtext wortgleich geprueft (FXR-3072, `belege.md` Zeile P7). Trustpilot-Zitate sind nicht pruefbar und stehen
deshalb in keiner Mail.

Nicht hier: Einspielen in Brevo (Konto fehlt, FXR-2050), Durchlauf an einer echten Adresse.

**Deutsche Fassung (FXR-3379):** `de/mail-N.md` → `de/html/mail-N.html`, Satz fuer Satz wie die englische, Seitenlinks auf `https://fixedr.com/de/...`.
`build`, `check` und `--rotprobe` laufen ueber beide Sprachen; die deutsche Strecke wird mit deutscher Fusszeile und deutschem Regelwortlaut geprueft.
