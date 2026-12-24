// FXR-3988: deutsche Texte der Warteliste. Gleiche Schluessel und gleiche Regel wie die englische
// Fassung (`waitlist-antwort.mjs`); `tools/waitlist-antwort.test.mjs` prueft, dass kein Schluessel fehlt.
import { makeDescribe } from './waitlist-antwort-regel.mjs';

export const MESSAGES = {
  CONSENT_REQUIRED: 'Bitte setz den Haken, um den E-Mails zuzustimmen.',
  INVALID_EMAIL: 'Bitte gib eine gültige E-Mail-Adresse ein.',
  CONSENT_OUTDATED: 'Diese Seite ist nicht mehr aktuell. Bitte lade sie neu und versuch es noch einmal.',
  TOO_MANY_REQUESTS: 'Zu viele Versuche von deinem Anschluss. Bitte versuch es in einer Stunde noch einmal.',
  SIGNUP_UNAVAILABLE: 'Die Anmeldung ist gerade nicht möglich. Bitte versuch es später noch einmal.',
  ORIGIN_NOT_ALLOWED: 'Die Anmeldung ist von dieser Seite aus gerade nicht möglich. Bitte versuch es später noch einmal.',
  SEND_FAILED: 'Wir konnten die Bestätigungsmail nicht senden. Bitte versuch es später noch einmal.',
  GENERIC: 'Das hat nicht geklappt. Bitte versuch es noch einmal.',
  UNREACHABLE: 'Der Server ist nicht erreichbar. Bitte prüf deine Verbindung und versuch es noch einmal.',
};

export const STATES = {
  already: { title: 'Du stehst schon auf der Liste.', text: 'Diese Adresse ist bereits bestätigt, du musst nichts weiter tun.' },
  sent: { title: 'Schau in dein Postfach.', text: 'Wir haben einen Link an {email} geschickt. Du stehst auf der Liste, sobald du ihn anklickst. Der Link gilt 48 Stunden.' },
  accepted: {
    title: 'Anfrage angekommen.',
    text: 'Wir schicken einen Bestätigungslink an {email}. Du stehst auf der Liste, sobald du ihn anklickst. Nach ein paar Minuten noch nichts da? Sieh im Spam-Ordner nach oder melde dich noch einmal an.',
  },
};

export const describeSignup = makeDescribe(MESSAGES, STATES);
