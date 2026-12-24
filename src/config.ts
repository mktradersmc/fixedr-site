// Zentrale Site-Konfiguration.
// WARTELISTE (E-C132, FXR-1938): Empfänger ist der eigene Lizenzserver (fixedr-server,
// `POST /api/waitlist/subscribe`, Double-Opt-in). Die Adresse kommt beim Bau aus der
// Umgebung (`PUBLIC_WAITLIST_ENDPOINT`, z. B. https://<dienst>/api/waitlist/subscribe),
// nie fest in den Quelltext. Leer = die Seite rendert den mailto:-Fallback wie bisher.
export const WAITLIST_ENDPOINT: string = String(import.meta.env.PUBLIC_WAITLIST_ENDPOINT ?? '').trim();

// FXR-1938: der Wortlaut der Einwilligung MIT Fassung. Er muss Zeichen für Zeichen dem
// Register des Servers entsprechen (fixedr-server `src/waitlist/consent.js`) — der Server
// vergleicht den gezeigten Text und lehnt eine Abweichung mit 409 ab, statt einen Nachweis
// über einen Text zu speichern, den niemand gesehen hat. Neue Fassung = beide Stellen.
// FXR-3988 (2026-12-24): neue Fassung, siehe Ticket. Der Server muss sie VOR einem Bau mit
// PUBLIC_WAITLIST_ENDPOINT kennen, sonst beantwortet er jede Anmeldung mit 409.
export const WAITLIST_CONSENT_VERSION = '2026-12-24';
export const WAITLIST_CONSENT_TEXT =
  'I want to join the FixedR waitlist. FixedR may e-mail me about the launch, ' +
  'and occasionally about the topics of the guide and about FixedR. I can unsubscribe at any time with one click ' +
  'in every e-mail.';

// Postfach für den mailto:-Fallback. HINWEIS: E-Mail auf der Domain ist noch nicht
// eingerichtet (Michael-Handarbeit, z. B. Cloudflare Email Routing — gratis).
export const WAITLIST_EMAIL = 'waitlist@fixedr.com';

export const SITE_TITLE = 'FixedR';
// E-C157 (2026-08-27): löst „your trading cockpit." ab. Exakt so geschrieben, beide
// Punkte — sie sind das Gestaltungselement. Sparsamkeitsregel: EIN Slogan, keine
// „By design."-Serien im Fließtext. „Plan your trade, trade your plan" eröffnet die
// Methodik-Seite und steht NICHT unter dem Logo.
export const TAGLINE = 'Trade Calm. By Design.';
// Suchergebnis und Vorschau: dieselbe Aussage wie der Aufmacher der Startseite (FXR-3988).
export const DESCRIPTION =
  'One trade on all your prop-firm accounts. Risk in R, size worked out per account, the rules of each firm in view before the order leaves. For MetaTrader 5 and NinjaTrader 8, on your own Windows machine.';

// ── German (FXR-3379) ───────────────────────────────────────────────────────────
// The slogan stays English in both languages: it is drawn into the logo as paths and
// is part of the brand, not a sentence to translate.
export const DESCRIPTION_DE =
  'Ein Trade auf alle deine Prop-Firm-Konten. Das Risiko in R, die Größe je Konto gerechnet, die Regeln jeder Firma im Blick, bevor die Order rausgeht. Für MetaTrader 5 und NinjaTrader 8, auf deinem eigenen Windows-Rechner.';

// The German consent wording. Like the English one it must match the server register
// character for character (fixedr-server `src/waitlist/consent.js`, version below, key `de`);
// the server answers 409 on any difference. Same version as the English text.
export const WAITLIST_CONSENT_TEXT_DE =
  'Ich möchte auf die Warteliste von FixedR. FixedR darf mir E-Mails zum Start ' +
  'schicken, gelegentlich auch zu den Themen des Leitfadens und zu FixedR. Ich kann mich jederzeit mit einem Klick ' +
  'in jeder E-Mail abmelden.';
