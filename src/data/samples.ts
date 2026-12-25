import type { Card, PatternId } from '../types'
import { findColorway } from './colorways'
import { newId } from '../lib/id'

// Temporary demo cards for step 2 — replaced by saved cards in step 3.
const make = (goal: string, holes: number, done: number, pattern: PatternId, colorwayId: string, reward?: string): Card => {
  const cw = findColorway(colorwayId)!
  return {
    id: newId(),
    goal,
    reward,
    holes,
    punched: Array.from({ length: holes }, (_, i) => i < done),
    pattern,
    bg: cw.bg,
    fg: cw.fg,
    colorwayId,
    createdAt: Date.now(),
  }
}

export const SAMPLE_CARDS: Card[] = [
  make('Go to the gym', 10, 7, 'hearts', 'strawberry-latte', 'New running shoes'),
  make('Read 20 pages', 5, 2, 'zigzag', 'butterfly-clip'),
  make('Drink 8 glasses of water', 20, 12, 'dots', 'midnight', 'Sushi night'),
  make('Study for stats', 10, 3, 'stripes', 'matcha'),
  make('Meditate', 10, 5, 'checkers', 'cherry', 'Face mask + bath'),
  make('Practice guitar', 5, 1, 'stars', 'arcade'),
  make('No phone after 11pm', 7, 4, 'plain', 'classic'),
]
