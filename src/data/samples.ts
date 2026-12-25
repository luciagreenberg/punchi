import type { Card, PatternId, PunchShape } from '../types'
import { findColorway } from './colorways'
import { PATTERN_SCALE } from './patterns'
import { newId } from '../lib/id'

// Temporary demo cards — removed once the "Add card" form exists (step 4).
const jitter = () => ({ x: Math.random() * 0.3 - 0.15, y: Math.random() * 0.3 - 0.15, r: Math.random() * 24 - 12 })

const make = (
  goal: string,
  holes: number,
  done: number,
  pattern: PatternId,
  punchShape: PunchShape,
  colorwayId: string,
  reward?: string,
): Card => {
  const cw = findColorway(colorwayId)!
  return {
    id: newId(),
    goal,
    reward,
    holes,
    punches: Array.from({ length: holes }, (_, i) => (i < done ? jitter() : null)),
    pattern,
    patternScale: PATTERN_SCALE.default,
    punchShape,
    bg: cw.bg,
    fg: cw.fg,
    colorwayId,
    createdAt: Date.now(),
  }
}

export const SAMPLE_CARDS: Card[] = [
  make('Go to the gym', 10, 7, 'hearts', 'heart', 'strawberry-latte', 'New running shoes'),
  make('Read 20 pages', 5, 2, 'zigzag', 'flower', 'butterfly-clip'),
  make('Drink 8 glasses of water', 20, 12, 'dots', 'star', 'midnight', 'Sushi night'),
  make('Study for stats', 10, 3, 'stripes', 'clover', 'matcha'),
  make('Meditate', 10, 5, 'checkers', 'moon', 'cherry', 'Face mask + bath'),
  make('Practice guitar', 5, 1, 'stars', 'sparkle', 'arcade'),
  make('No phone after 11pm', 7, 4, 'plain', 'circle', 'classic'),
  make('Journal', 5, 3, 'plain', 'diamond', 'monochrome'),
]
