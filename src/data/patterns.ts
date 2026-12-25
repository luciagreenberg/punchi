import type { PatternId } from '../types'

// Pattern size slider range (1 = the pattern tiles' drawn size)
export const PATTERN_SCALE = { min: 1.2, max: 3.2, step: 0.1, default: 1.6 }

/** Keep a size inside the slider's range (e.g. for cards saved with an older range). */
export const clampScale = (s: number) => Math.min(PATTERN_SCALE.max, Math.max(PATTERN_SCALE.min, s))

// Tilt (degrees, negative = counter-clockwise) per pattern. Dots, hearts and stars are tilted so their rows
// don't line up with the punch holes; zig zag and checkers stay straight.
export const PATTERN_ANGLE: Record<PatternId, number> = {
  plain: 0,
  zigzag: 0,
  dots: 15,
  stripes: 45,
  checkers: 0,
  hearts: -20,
  stars: -20,
}

export const PATTERNS: { id: PatternId; label: string }[] = [
  { id: 'plain', label: 'Plain' },
  { id: 'zigzag', label: 'Zig zag' },
  { id: 'dots', label: 'Polka dots' },
  { id: 'stripes', label: 'Stripes' },
  { id: 'checkers', label: 'Checkers' },
  { id: 'hearts', label: 'Hearts' },
  { id: 'stars', label: 'Stars' },
]
