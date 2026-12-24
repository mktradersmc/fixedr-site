// FXR-3079: where a signup came from. A channel link /s/<id> stores itself for the session; the form
// sends that instead of its own path. Own module, so tools/channels-check.mjs runs the real function.

/**
 * @param {string} key  SOURCE_KEY from src/channels.ts
 * @param {RegExp} pattern  SOURCE_PATTERN from src/channels.ts
 * @param {{ getItem(key: string): string | null }} [storage]
 * @returns {string | null} `/s/<id>`, or null when there is none or the value is foreign
 */
export function channelSource(key, pattern, storage) {
  try {
    const value = (storage ?? sessionStorage).getItem(key) || '';
    return pattern.test(value) ? value : null;
  } catch {
    return null; // storage blocked: the signup counts for the page the form is on
  }
}
