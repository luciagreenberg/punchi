import type { PatternId } from '../types'
import { PATTERN_ANGLE, STRIPE_ANGLE } from '../data/patterns'

// 24×24 icon paths, scaled down inside the pattern tiles.
const HEART =
  'M12 21s-7.5-4.6-9.6-9.1C.9 8.4 2.7 4.5 6.4 4.1c2.2-.2 4 1 5.6 3 1.6-2 3.4-3.2 5.6-3 3.7.4 5.5 4.3 4 7.8C19.5 16.4 12 21 12 21z'
const STAR = 'M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z'

type Props = {
  pattern: PatternId
  scale?: number // 1 = normal size; bigger = chunkier pattern
  bg: string
  fg: string
  /** Must be unique on the page — SVG patterns are referenced by id. */
  id: string
}

/**
 * Fills its parent with the card background + repeating pattern.
 * An SVG <pattern> is a small "tile" the browser repeats; because it's vector,
 * it stays crisp at any size or zoom level.
 */
export default function PatternFill({ pattern, scale = 1, bg, fg, id }: Props) {
  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>{pattern !== 'plain' && <Tile pattern={pattern} scale={scale} fg={fg} id={id} />}</defs>
      <rect width="100%" height="100%" fill={bg} />
      {pattern !== 'plain' && <rect width="100%" height="100%" fill={`url(#${id})`} />}
    </svg>
  )
}

function Tile({ pattern, scale, fg, id }: { pattern: PatternId; scale: number; fg: string; id: string }) {
  // patternTransform tilts and scales the whole tile — lines get thicker and shapes bigger together.
  const common = {
    id,
    patternUnits: 'userSpaceOnUse' as const,
    patternTransform: `rotate(${PATTERN_ANGLE}) scale(${scale})`,
  }
  switch (pattern) {
    case 'zigzag':
      return (
        <pattern {...common} width="28" height="16">
          <path d="M-7 4 L0 12 L7 4 L14 12 L21 4 L28 12 L35 4" fill="none" stroke={fg} strokeWidth="3.5" />
        </pattern>
      )
    case 'dots':
      return (
        <pattern {...common} width="24" height="24">
          <circle cx="6" cy="6" r="3.8" fill={fg} />
          <circle cx="18" cy="18" r="3.8" fill={fg} />
        </pattern>
      )
    case 'stripes':
      return (
        <pattern {...common} width="20" height="20" patternTransform={`rotate(${STRIPE_ANGLE}) scale(${scale})`}>
          <rect width="9" height="20" fill={fg} />
        </pattern>
      )
    case 'checkers':
      return (
        <pattern {...common} width="32" height="32">
          <rect width="16" height="16" fill={fg} />
          <rect x="16" y="16" width="16" height="16" fill={fg} />
        </pattern>
      )
    case 'hearts':
    case 'stars': {
      const d = pattern === 'hearts' ? HEART : STAR
      // Two motifs per tile, offset diagonally ("half-drop"), so rows interlock.
      return (
        <pattern {...common} width="40" height="40">
          <path d={d} fill={fg} transform="translate(2 2) scale(0.67)" />
          <path d={d} fill={fg} transform="translate(22 22) scale(0.67)" />
        </pattern>
      )
    }
    default:
      return null
  }
}
