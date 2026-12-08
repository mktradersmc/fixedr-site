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
