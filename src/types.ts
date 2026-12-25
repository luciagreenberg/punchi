import type { FontId } from './data/fonts'

export type PatternId = 'plain' | 'zigzag' | 'dots' | 'stripes' | 'checkers' | 'hearts' | 'stars'

export type PunchShape = 'circle' | 'heart' | 'star' | 'flower' | 'moon' | 'sparkle' | 'clover' | 'diamond'

/**
 * Where a punch landed inside its spot: x/y are offsets from the spot's center as a
 * fraction of the spot's size (−0.5 … 0.5), r is a small tilt in degrees.
 */
export type Punch = { x: number; y: number; r: number }

/** The look of a card: what the "Add card" form lets you choose. */
export type CardDesign = {
  pattern: PatternId
  patternScale: number // size of the pattern: 1 = normal, 0.5 = half, 2.5 = 2.5× bigger
  punchShape: PunchShape
  font: FontId // font for the goal, count and reward
  bg: string // background color, hex like "#f8c8dc"
  fg: string // pattern color
  colorwayId?: string // which preset was picked (undefined = custom colors)
}

export type Card = CardDesign & {
  id: string
  goal: string
  reward?: string
  holes: number
  punches: (Punch | null)[] // one entry per hole; null = not punched yet
  createdAt: number // ms timestamp (Date.now())
  completedAt?: number // set when every hole is punched → card moves to Finished
}

export type Colorway = {
  id: string
  name: string
  fg: string // pattern color ("X on Y" → X)
  bg: string // background color ("X on Y" → Y)
}

export type ColorwayGroup = {
  label: string
  colorways: Colorway[]
}
