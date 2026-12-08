// FXR-3033 — Waechter fuer /.well-known/security.txt (RFC 9116, Cyber Resilience Act: Meldeweg fuer Schwachstellen).
//
//   node tools/security-txt-check.mjs            -> prueft public/.well-known/security.txt
//   node tools/security-txt-check.mjs --dist     -> prueft dist/.well-known/security.txt (das Ausgelieferte)
//   node tools/security-txt-check.mjs --selftest -> Rotproben gegen erfundene Dateien
//
// Pflicht nach RFC 9116: mindestens ein `Contact:` (mailto:/https:), genau ein `Expires:` in der Zukunft. Dazu hier: Expires
// hoechstens 365 Tage voraus (RFC-Empfehlung) und eine Warnung, wenn weniger als 60 Tage bleiben — eine abgelaufene Datei
// sieht aus wie keine. `Canonical:` muss auf fixedr.com zeigen.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DAY = 86_400_000;

export function checkSecurityTxt(text, now = Date.now()) {
  const errors = [];
  const warnings = [];
  const fields = text.split(/\r?\n/).filter((l) => l.trim() && !l.startsWith('#')).map((l) => {
    const i = l.indexOf(':');
    return i < 0 ? { key: l.trim(), value: '' } : { key: l.slice(0, i).trim().toLowerCase(), value: l.slice(i + 1).trim() };
  });
  const all = (k) => fields.filter((f) => f.key === k).map((f) => f.value);
  const contacts = all('contact');
  if (contacts.length === 0) errors.push('no Contact field');
  for (const c of contacts) if (!/^(mailto:[^@\s]+@[^@\s]+|https:\/\/\S+|tel:\S+)$/.test(c)) errors.push(`Contact not a mailto:/https:/tel: URI: ${c}`);
  const expires = all('expires');
  if (expires.length !== 1) errors.push(`Expires must appear exactly once (found ${expires.length})`);
  else {
    const t = Date.parse(expires[0]);
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/.test(expires[0]) || Number.isNaN(t)) errors.push(`Expires not an ISO 8601 date-time: ${expires[0]}`);
    else if (t <= now) errors.push(`Expires is in the past: ${expires[0]}`);
    else if (t - now > 366 * DAY) errors.push(`Expires more than a year ahead: ${expires[0]}`);
    else if (t - now < 60 * DAY) warnings.push(`Expires in less than 60 days: ${expires[0]} - renew the file`);
  }
  for (const c of all('canonical')) if (!/^https:\/\/fixedr\.com\/\.well-known\/security\.txt$/.test(c)) errors.push(`Canonical not on fixedr.com: ${c}`);
  for (const f of fields) if (!['contact', 'expires', 'encryption', 'acknowledgments', 'preferred-languages', 'canonical', 'policy', 'hiring', 'csaf'].includes(f.key)) errors.push(`unknown field: ${f.key}`);
  return { ok: errors.length === 0, errors, warnings };
}

function selftest() {
  const now = Date.parse('2026-12-04T00:00:00Z');
  const good = 'Contact: mailto:security@fixedr.com\nExpires: 2027-11-30T23:00:00.000Z\nCanonical: https://fixedr.com/.well-known/security.txt\n';
  const cases = [
    ['good file passes', good, true],
    ['red: no Contact', good.replace(/^Contact:.*\n/m, ''), false],
    ['red: Expires in the past', good.replace('2027-11-30', '2026-11-30'), false],
    ['red: Expires more than a year ahead', good.replace('2027-11-30', '2028-12-30'), false],
    ['red: two Expires', `${good}Expires: 2027-10-01T00:00:00Z\n`, false],
    ['red: Canonical elsewhere', good.replace('https://fixedr.com', 'https://example.org'), false],
    ['red: Contact without scheme', good.replace('mailto:security@fixedr.com', 'security@fixedr.com'), false],
  ];
  let failed = 0;
  for (const [name, text, expectOk] of cases) {
    const r = checkSecurityTxt(text, now);
    const pass = r.ok === expectOk;
    if (!pass) failed += 1;
    console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${name}${r.errors.length ? ` (${r.errors.join('; ')})` : ''}`);
  }
  const soon = checkSecurityTxt(good, Date.parse('2027-11-01T00:00:00Z'));
  const warnPass = soon.ok && soon.warnings.length === 1;
  if (!warnPass) failed += 1;
  console.log(`  ${warnPass ? 'PASS' : 'FAIL'}  warning 30 days before Expires`);
  return failed === 0 ? 0 : 1;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  if (process.argv.includes('--selftest')) process.exit(selftest());
  const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
  const file = join(root, process.argv.includes('--dist') ? 'dist' : 'public', '.well-known', 'security.txt');
  if (!existsSync(file)) { console.error(`[security.txt] missing: ${file}`); process.exit(1); }
  const r = checkSecurityTxt(readFileSync(file, 'utf8'));
  for (const w of r.warnings) console.warn(`[security.txt] WARNING ${w}`);
  for (const e of r.errors) console.error(`[security.txt] ${e}`);
  console.log(`[security.txt] ${r.ok ? 'OK' : 'FAILED'}: ${file}`);
  process.exit(r.ok ? 0 : 1);
}
