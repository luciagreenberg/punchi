import type { PunchShape } from '../types'

// All shapes are drawn in a 24×24 box centered on (12, 12).

/** A full circle as a path. All circles are drawn the same direction, so overlapping ones merge into one shape. */
const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`

/**
 * Outline of `count` round petals arranged in a ring (flower, clover).
 * Traces only the outer edge of each petal, from where it meets the previous
 * petal to where it meets the next — so a dashed outline has no lines inside.
 */
function lobes(count: number, dist: number, r: number, startDeg: number): string {
  const rad = (deg: number) => (deg * Math.PI) / 180
  const step = 360 / count
  const half = rad(step / 2)
  // Distance from the middle to where two neighbouring petals cross (outer side)
  const crossR = dist * Math.cos(half) + Math.sqrt(r * r - (dist * Math.sin(half)) ** 2)
  const cross = (deg: number) => [12 + crossR * Math.cos(rad(deg)), 12 + crossR * Math.sin(rad(deg))]
  const f = (n: number) => +n.toFixed(3)

  let d = ''
  for (let k = 0; k < count; k++) {
    const mid = startDeg + k * step
    const [ax, ay] = cross(mid - step / 2)
    const [bx, by] = cross(mid + step / 2)
    if (k === 0) d += `M${f(ax)} ${f(ay)}`
    // The outer part of a petal is more than half a circle → large-arc flag 1
    d += `A${r} ${r} 0 1 1 ${f(bx)} ${f(by)}`
  }
  return d + 'z'
}

export const PUNCH_SHAPES: { id: PunchShape; label: string; path: string }[] = [
  { id: 'circle', label: 'Circle', path: circle(12, 12, 10.5) },
  {
    id: 'heart',
    label: 'Heart',
    path: 'M12 21.5s-8.6-5.1-10.6-10.3C-.1 6.8 2.4 2.6 6.4 2.6c2.4 0 4.4 1.3 5.6 3.3 1.2-2 3.2-3.3 5.6-3.3 4 0 6.5 4.2 5 8.6-2 5.2-10.6 10.3-10.6 10.3z',
  },
  { id: 'star', label: 'Star', path: 'M12 1l3.3 7.2 7.7.8-5.8 5.2 1.7 7.8-6.9-4-6.9 4 1.7-7.8L1 9l7.7-.8z' },
  { id: 'flower', label: 'Flower', path: lobes(5, 6, 5, -90) },
  { id: 'moon', label: 'Moon', path: 'M21.5 14.2A10 10 0 1 1 9.8 2.5a8 8 0 0 0 11.7 11.7z' },
  { id: 'sparkle', label: 'Sparkle', path: 'M12 1C13.3 8.2 15.8 10.7 23 12 15.8 13.3 13.3 15.8 12 23 10.7 15.8 8.2 13.3 1 12 8.2 10.7 10.7 8.2 12 1z' },
  { id: 'clover', label: 'Clover', path: lobes(4, 5, 5.3, 45) },
  { id: 'diamond', label: 'Diamond', path: 'M12 1l10 11-10 11L2 12z' },
]

export const shapePath = (id: PunchShape) => (PUNCH_SHAPES.find(s => s.id === id) ?? PUNCH_SHAPES[0]).path
