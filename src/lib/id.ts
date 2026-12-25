/**
 * Unique id for a card. crypto.randomUUID() only exists on https/localhost pages,
 * so fall back to time + random when testing over plain http (e.g. phone on Wi-Fi).
 */
export const newId = (): string =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2, 10)
