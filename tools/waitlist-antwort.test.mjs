// FXR-2058: Probe — die Wartelisten-Seite behauptet keinen gesendeten Link ohne Bestaetigung des Servers.
// Lauf: node tools/waitlist-antwort.test.mjs
import assert from 'node:assert/strict';
import { describeSignup, MESSAGES } from '../src/content/waitlist-antwort.mjs';

const neutral = describeSignup(true, { ok: true, code: 'CHECK_INBOX' });
assert.equal(neutral.kind, 'accepted');
assert.ok(!/We sent a link/i.test(neutral.text), 'Antwort ohne Versandzusage darf kein "We sent" sagen');
assert.equal(describeSignup(true, { ok: true, code: 'CHECK_INBOX', sent: true }).kind, 'sent');
// gescheiterter Versand: Fehler, kein Erfolgstext
const failed = describeSignup(true, { ok: true, code: 'CHECK_INBOX', sent: false });
assert.equal(failed.kind, 'error');
assert.equal(failed.text, MESSAGES.SEND_FAILED);
assert.equal(describeSignup(true, { ok: true, code: 'ALREADY_CONFIRMED' }).kind, 'already');
assert.equal(describeSignup(false, { ok: false, code: 'SIGNUP_UNAVAILABLE' }).text, MESSAGES.SIGNUP_UNAVAILABLE);
assert.equal(describeSignup(false, {}).text, MESSAGES.GENERIC);
assert.equal(describeSignup(true, null).kind, 'error');
console.log('waitlist-antwort: ok');

// FXR-3988: die deutsche Fassung hat dieselben Schluessel und dieselbe Regel, und keinen englischen Satz.
import * as de from '../src/content/waitlist-antwort.de.mjs';
import { STATES } from '../src/content/waitlist-antwort.mjs';
assert.deepEqual(Object.keys(de.MESSAGES).sort(), Object.keys(MESSAGES).sort(), 'deutsche Meldungen: gleiche Schluessel');
assert.deepEqual(Object.keys(de.STATES).sort(), Object.keys(STATES).sort(), 'deutsche Zustaende: gleiche Schluessel');
for (const key of Object.keys(MESSAGES)) assert.notEqual(de.MESSAGES[key], MESSAGES[key], `deutsche Meldung ${key} ist nicht uebersetzt`);
const neutralDe = de.describeSignup(true, { ok: true, code: 'CHECK_INBOX' });
assert.equal(neutralDe.kind, 'accepted');
assert.ok(!/haben einen Link/i.test(neutralDe.text), 'deutsche Antwort ohne Versandzusage darf keinen gesendeten Link behaupten');
assert.ok(neutralDe.text.includes('{email}'));
assert.equal(de.describeSignup(true, { ok: true, code: 'CHECK_INBOX', sent: true }).kind, 'sent');
assert.equal(de.describeSignup(true, { ok: true, code: 'CHECK_INBOX', sent: false }).text, de.MESSAGES.SEND_FAILED);
assert.equal(de.describeSignup(false, {}).text, de.MESSAGES.GENERIC);
console.log('waitlist-antwort (de): ok');
