export type PatternId = 'plain' | 'zigzag' | 'dots' | 'stripes' | 'checkers' | 'hearts' | 'stars'

/** The look of a card: what the "Add card" form lets you choose. */
export type CardDesign = {
  pattern: PatternId
  bg: string // background color, hex like "#f8c8dc"
  fg: string // pattern color
  colorwayId?: string // which preset was picked (undefined = custom colors)
}

export type Card = CardDesign & {
  id: string
  goal: string
  reward?: string
  holes: number
  punched: boolean[] // one entry per hole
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
