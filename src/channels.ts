// FXR-3079 — EIGENE QUELLEN-LINKS JE KANAL (E-C161: eine Kanalzahl = bestätigte Anmeldungen je Quelle und Woche).
//
// Jeder Kanal bekommt einen kurzen Pfad auf fixedr.com: /s/<id>. Die Seite merkt sich den Kanal für diese Sitzung
// (sessionStorage) und leitet sofort weiter; das Wartelistenformular schickt dann `/s/<id>` als Herkunft statt des
// eigenen Pfads. Keine UTM-Parameter, kein fremder Zähldienst, kein Cookie. Der Server nimmt nur einen Pfad an
// (fixedr-server `src/waitlist/service.js` cleanSource: /^\/[a-z0-9/_-]{0,80}$/), `/s/yt` passt dazu.
//
// Neue Kanäle NUR hier eintragen; die Seiten unter /s/ entstehen daraus beim Bau. Eine id wird nie umgewidmet,
// sonst zählen alte Links in den neuen Kanal.
export type Channel = { id: string; name: string; target: string };

export const CHANNELS: readonly Channel[] = [
  { id: 'yt', name: 'YouTube (videos, description and pinned comment)', target: '/' },
  { id: 'ys', name: 'YouTube Shorts', target: '/' },
  { id: 'tt', name: 'TikTok', target: '/' },
  { id: 'ig', name: 'Instagram', target: '/' },
  { id: 'x', name: 'X', target: '/' },
  { id: 'rd', name: 'Reddit', target: '/' },
  { id: 'fo', name: 'Forums (Elite Trader, Futures.io and similar)', target: '/' },
  { id: 'nl', name: 'Newsletter (forwarded issue)', target: '/waitlist' },
  { id: 'dm', name: 'Direct message from Michael', target: '/waitlist' },
  { id: 'calc', name: 'Drawdown room calculator', target: '/waitlist' },
];

export const SOURCE_KEY = 'fixedr.source';
export const SOURCE_PATTERN = /^\/s\/[a-z0-9-]{1,20}$/;
