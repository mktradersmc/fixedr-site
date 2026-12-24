// FXR-2058: was die Warteliste dem Besucher sagt, folgt der Antwort des Lizenzservers.
// Vertrag (fixedr-server/src/waitlist/API.md, FXR-2057): 200 { ok:true, code:'CHECK_INBOX' } heisst nur
// „Anfrage angenommen" — der Versand laeuft NACH der Antwort und der Server unterscheidet neue und bekannte
// Adressen bewusst nicht. Von einem gesendeten Link sprechen wir nur, wenn der Server den Versand ausdruecklich
// bestaetigt (`sent: true`); ein ausdruecklich gescheiterter Versand (`sent: false`) ist ein Fehler.
//
// FXR-3988: die Regel selbst steht in `waitlist-antwort-regel.mjs`, die deutschen Texte in
// `waitlist-antwort.de.mjs`. Je Sprache eine Datei, damit das Skript einer Seite nur ihre Sprache ausliefert.
import { makeDescribe } from './waitlist-antwort-regel.mjs';

export const MESSAGES = {
  CONSENT_REQUIRED: 'Please tick the box to agree to the e-mails.',
  INVALID_EMAIL: 'Please enter a valid e-mail address.',
  CONSENT_OUTDATED: 'This page is out of date. Please reload it and try again.',
  TOO_MANY_REQUESTS: 'Too many attempts from your connection. Please try again in an hour.',
  SIGNUP_UNAVAILABLE: 'Signing up is not available right now. Please try again later.',
  ORIGIN_NOT_ALLOWED: 'Signing up is not available from this page right now. Please try again later.',
  SEND_FAILED: 'We could not send the confirmation e-mail. Please try again later.',
  GENERIC: 'That did not work. Please try again.',
  UNREACHABLE: 'The server cannot be reached. Please check your connection and try again.',
};

export const STATES = {
  already: { title: 'You are already on the list.', text: 'This address is already confirmed, so there is nothing more to do.' },
  sent: { title: 'Check your inbox.', text: 'We sent a link to {email}. You are on the list once you click it. The link is valid for 48 hours.' },
  accepted: {
    title: 'Request received.',
    text: 'We are sending a confirmation link to {email}. You are on the list once you click it. Nothing there within a few minutes? Check your spam folder, or sign up again.',
  },
};

export const describeSignup = makeDescribe(MESSAGES, STATES);
