import { useEffect, useState } from 'react'
import type { Card } from '../types'
import { loadCards, requestPersistentStorage, saveCards } from './storage'
import { newId } from './id'
import { SAMPLE_CARDS } from '../data/samples'

export type NewCard = Omit<Card, 'id' | 'punched' | 'createdAt' | 'completedAt'>

/**
 * A custom hook: one place that owns the list of cards and every way to change it.
 * Components call these functions; the hook saves to localStorage after each change.
 */
export function useCards() {
  // The function form of useState runs only once, on first render — so we read storage once.
  // (Step 3 only: if nothing is saved yet, start with the sample cards so there's something to punch.)
  const [cards, setCards] = useState<Card[]>(() => loadCards() ?? SAMPLE_CARDS)

  // Save whenever `cards` changes. useEffect = "after rendering, do this side effect".
  useEffect(() => saveCards(cards), [cards])
  useEffect(() => requestPersistentStorage(), [])

  const update = (id: string, change: (c: Card) => Card) =>
    setCards(cs => cs.map(c => (c.id === id ? change(c) : c)))

  return {
    cards,

    addCard(input: NewCard) {
      const card: Card = {
        ...input,
        id: newId(),
        punched: Array(input.holes).fill(false),
        createdAt: Date.now(),
      }
      setCards(cs => [card, ...cs])
    },

    /** Edit goal/reward/design/hole count. Keeps existing punches (trimmed if fewer holes). */
    editCard(id: string, input: NewCard) {
      update(id, c => ({
        ...c,
        ...input,
        punched: Array.from({ length: input.holes }, (_, i) => c.punched[i] ?? false),
      }))
    },

    deleteCard(id: string) {
      setCards(cs => cs.filter(c => c.id !== id))
    },

    toggleHole(id: string, index: number) {
      update(id, c => ({ ...c, punched: c.punched.map((p, i) => (i === index ? !p : p)) }))
    },
  }
}
