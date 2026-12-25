import type { Card } from '../types'
import { PATTERN_SCALE, clampScale } from '../data/patterns'
import { DEFAULT_FONT, findFont } from '../data/fonts'

// Everything is stored under one localStorage key as JSON — like json.dump() to a file.
// The version number lets a future update convert old data instead of breaking it.
const KEY = 'punch-cards'
const VERSION = 2 // v2: punches store position + shape

type SavedData = { version: number; cards: Card[] }

/** Returns the saved cards, or null if nothing has been saved yet (first launch). */
export function loadCards(): Card[] | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as SavedData
    if (!Array.isArray(data.cards)) return null
    const cards = data.version < 2 ? data.cards.map(migrateV1) : data.cards
    // Cards saved before the pattern-size setting existed get the default size;
    // sizes outside the current slider range are pulled back into it.
    return cards
      .filter(isCard)
      .map(c => ({
        ...c,
        patternScale: clampScale(c.patternScale ?? PATTERN_SCALE.default),
        font: c.font ? findFont(c.font).id : DEFAULT_FONT, // cards from before fonts existed
      }))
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
    Array.isArray(x.punches) &&
    typeof x.bg === 'string' &&
    typeof x.fg === 'string'
  )
}

/** Version 1 stored punches as true/false and had no punch shape: convert to centered circle punches. */
function migrateV1(old: Card & { punched?: boolean[] }): Card {
  const { punched = [], ...rest } = old
  return {
    ...rest,
    punchShape: rest.punchShape ?? 'circle',
    punches: punched.map(p => (p ? { x: 0, y: 0, r: 0 } : null)),
  }
}
