// FXR-2058 / FXR-3988: die Regel, welcher Text auf welche Antwort des Lizenzservers folgt — ohne Texte.
// Beide Sprachfassungen (`waitlist-antwort.mjs`, `waitlist-antwort.de.mjs`) bauen ihre Auswertung hieraus,
// damit die Regel nur einmal steht und kein Skript die Saetze der anderen Sprache mit ausliefert.

/**
 * @param {Record<string, string>} messages  Fehlermeldungen je Servercode, dazu SEND_FAILED und GENERIC
 * @param {{ already: {title: string, text: string}, sent: {title: string, text: string}, accepted: {title: string, text: string} }} states
 */
export function makeDescribe(messages, states) {
  /**
   * @param {boolean} httpOk  response.ok
   * @param {any} body  geparster JSON-Rumpf ({} wenn nicht lesbar)
   * @returns {{ kind: 'sent'|'accepted'|'already'|'error', title?: string, text: string }}
   */
  return function describe(httpOk, body) {
    const b = body && typeof body === 'object' ? body : {};
    if (httpOk && b.ok === true) {
      if (b.sent === false) return { kind: 'error', text: messages.SEND_FAILED };
      if (b.code === 'ALREADY_CONFIRMED') return { kind: 'already', ...states.already };
      if (b.sent === true) return { kind: 'sent', ...states.sent };
      return { kind: 'accepted', ...states.accepted };
    }
    return { kind: 'error', text: messages[b.code] ?? messages.GENERIC };
  };
}
