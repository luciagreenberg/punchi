import type { PatternId } from '../types'

// Pattern size slider range (1 = the default size)
export const PATTERN_SCALE = { min: 0.5, max: 2.5, step: 0.1, default: 1 }

export const PATTERNS: { id: PatternId; label: string }[] = [
  { id: 'plain', label: 'Plain' },
  { id: 'zigzag', label: 'Zig zag' },
  { id: 'dots', label: 'Polka dots' },
  { id: 'stripes', label: 'Stripes' },
  { id: 'checkers', label: 'Checkers' },
  { id: 'hearts', label: 'Hearts' },
  { id: 'stars', label: 'Stars' },
]
