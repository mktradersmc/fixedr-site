# Newsletter-Ausgabe — Vorlage (FXR-3074)

Aufbau nach FXR-3027 Abschnitt 2 (`C:\forge-os\getting-out\work-packages-cockpit\anhaenge\FXR-3027\konzept.html`):
alle zwei Wochen dienstags, fünf Minuten Lesezeit, Absender Michael, englisch (E-C321).

| Datei | Zweck |
|---|---|
| `issue-template.md` | Text-Fassung einer Ausgabe (auch Grundlage der Text-Alternative im Versand) |
| `issue-template.html` | HTML-Fassung, eine Spalte, Systemschrift, keine Bilder, keine eigenen Zählpixel |
| `../../tools/check-newsletter-issue.mjs` | Prüfung vor dem Versand; `--final` für die gesetzte Ausgabe, `--rotprobe` belegt jede Regel |

## Säulen einer Ausgabe

1. **Rule Watch** — eingefügt wird nur der von Michael freigegebene Entwurf aus
   `fixedr-server tools/rule-watch-draft.js` (FXR-3076). Jede Zeile: Firma, Programm, Regeln, geprüft am, Quelle;
   „unchanged since …“ und „could not check …“ sind gültige Zeilen.
2. **Real time** — eine Session aus „The week, played through“, in R, nie in Geld.
3. **One rule, explained** — eine Regelmechanik, ein Beispiel mit runden Zahlen (FXR-3019 P4 bis P9).
4. **Builder's note** — drei Sätze von Michael.

## Fußzeile (Pflicht, von der Prüfung erzwungen)

- warum der Leser die Mail bekommt (Warteliste, Adresse bestätigt — Double-Opt-in FXR-1938)
- Abmeldung mit einem Klick: `{{ unsubscribe }}`
- Impressum: `[IMPRINT]` bis FXR-3028 entschieden ist; `--final` lässt eine Ausgabe mit Platzhalter nicht durch
- „FixedR is software, not investment advice. Trading involves risk of loss.“

Platzhalterarten: `[[…]]` füllt der Setzer, `{{ … }}` ersetzt der Versanddienst, `[IMPRINT]` hängt an FXR-3028.

⚠️ Ungeprüft: dass Brevo den Abmeldelink genau unter `{{ unsubscribe }}` einsetzt. Die Hilfe-Seiten von Brevo
antworteten dem Abruf am 2026-12-04 mit HTTP 403; beim Einrichten von Brevo an einer Probe-Ausgabe nachmessen.

## Brevo: Öffnungsmessung abschalten? (Nachschlagen 2026-12-04, nur Doku)

**Befund: ein Schalter „Öffnungsmessung aus“ ist in Brevos offizieller Doku nicht zu finden; belegt ist nur das
Anonymisieren.**

- **Kampagnen-API:** `POST /v3/emailCampaigns` hat kein Feld zum Abschalten der Öffnungs- oder Klickmessung; nur
  `utm*`-Felder. Quelle: https://developers.brevo.com/reference/create-email-campaign
- **Anonymisieren je Kontakt (CNIL):** Feld `contactPixelTrackingConsent`. `false`: „open event is anonymized and
  counted only in aggregate statistics“; `true`: „the open pixel identifies them“; ohne Angabe anonym, außer das
  Konto ist auf Zählen bei unbekannter Einwilligung gestellt; wirkungslos, „When the feature is not enabled for your
  account“. Quelle: https://developers.brevo.com/changelog/2026/7/20 (Änderungsprotokoll vom 20.07.2026).
- **Hilfe-Artikel dazu:** „About email tracking pixels and the CNIL recommendation in Brevo“,
  https://help.brevo.com/hc/en-us/articles/37113920427922 — Abruf mit HTTP 403 gesperrt, Inhalt nur aus dem
  Suchauszug (Pixel und personalisierte Links sind Standard). **Nicht wörtlich geprüft.**
- **Transaktionsmails:** Abschalten der Messung „upon request for our Enterprise customers“ — nur ein Beitrag in
  Brevos Community vom 10.07.2024, keine offizielle Doku:
  https://community.brevo.com/t/no-way-to-disable-by-option-tracking-in-transactional-e-mail/201/28
- **Klickmessung abschalten:** in offizieller Doku nicht bestätigt (Community: über den Support).

Folge für die Vorlage: keine eigenen Zählpixel, keine Kurzlinks; Öffnungen sind laut FXR-3027 ohnehin „nur Trend,
nie Ziel“. Ob das Konto auf „anonym ohne Einwilligung“ steht, ist beim Einrichten (FXR-2050) einzustellen und
gehört in die Datenschutzerklärung (FXR-3028).

**Deutsche Fassung (FXR-3379):** `de/issue-template.md` und `de/issue-template.html`, gleicher Aufbau, Fusszeile auf Deutsch.
Die Pruefung erkennt Dateien unter `de/` als deutsch (sonst `--lang=de`); `--rotprobe` belegt die Fusszeilenregeln auch fuer die deutsche Vorlage.
