import type { Card } from '../types'

// Everything is stored under one localStorage key as JSON — like json.dump() to a file.
// The version number lets a future update convert old data instead of breaking it.
const KEY = 'punch-cards'
const VERSION = 1

type SavedData = { version: number; cards: Card[] }

/** Returns the saved cards, or null if nothing has been saved yet (first launch). */
export function loadCards(): Card[] | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as SavedData
    if (!Array.isArray(data.cards)) return null
    // Future: if (data.version < VERSION) migrate(data)
    return data.cards.filter(isCard)
  } catch {
    // Corrupt JSON or storage blocked: start fresh rather than crash.
    return null
  }
}

export function saveCards(cards: Card[]): void {
  try {
    const data: SavedData = { version: VERSION, cards }
    localStorage.setItem(KEY, JSON.stringify(data))
  } catch (err) {
    console.error('Could not save cards', err)
  }
}

/**
 * Ask the browser to treat our storage as "persistent" so it isn't cleared to
 * free up space. Installed (home-screen) apps usually get this automatically.
 */
export function requestPersistentStorage(): void {
  navigator.storage?.persist?.().catch(() => {})
}

// Minimal shape check so one bad record can't break the whole app.
function isCard(c: unknown): c is Card {
  const x = c as Card
  return (
    !!x &&
    typeof x.id === 'string' &&
    typeof x.goal === 'string' &&
    typeof x.holes === 'number' &&
    Array.isArray(x.punched) &&
    typeof x.bg === 'string' &&
    typeof x.fg === 'string'
  )
}
