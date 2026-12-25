import type { PatternId } from '../types'

// Pattern size slider range (1 = the pattern tiles' drawn size)
export const PATTERN_SCALE = { min: 1.2, max: 3.2, step: 0.1, default: 1.6 }

/** Keep a size inside the slider's range (e.g. for cards saved with an older range). */
export const clampScale = (s: number) => Math.min(PATTERN_SCALE.max, Math.max(PATTERN_SCALE.min, s))

// Patterns are tilted so their rows don't line up with the rows of punch holes.
export const PATTERN_ANGLE = 15
export const STRIPE_ANGLE = 45

export const PATTERNS: { id: PatternId; label: string }[] = [
  { id: 'plain', label: 'Plain' },
  { id: 'zigzag', label: 'Zig zag' },
  { id: 'dots', label: 'Polka dots' },
  { id: 'stripes', label: 'Stripes' },
  { id: 'checkers', label: 'Checkers' },
  { id: 'hearts', label: 'Hearts' },
  { id: 'stars', label: 'Stars' },
]
