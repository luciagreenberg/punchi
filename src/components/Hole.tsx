import { useEffect, useId, useState, type MouseEvent } from 'react'
import type { Punch } from '../types'

// Slot geometry, in a 100×100 box (the SVG viewBox below).
const SHAPE_SIZE = 62 // how big the punched shape is
const MAX_OFFSET = 0.2 // how far (fraction of the spot) a punch can land from center

// Little 4-point glints that twinkle around a fresh punch: [x, y, size, delay ms] relative to the hole.
const GLINTS: [number, number, number, number][] = [
  [38, -36, 30, 0],
  [-42, -14, 20, 90],
  [34, 30, 16, 160],
]
const GLINT = 'M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0z'

type Props = {
  index: number
  punch: Punch | null
  shape: string // SVG path of the punch shape (24×24 box)
  bg: string // card background color
  ink: string // black or white, whichever reads on bg
  glint: string // twinkle color
  patternId: string // the card's SVG pattern, reused to paint the punched-out piece
  onChange?: (punch: Punch | null) => void
}

/** SVG transform that places a 24×24 shape centered at (cx, cy), rotated r°, scaled to `size`. */
const place = (cx: number, cy: number, r: number, size: number) =>
  `translate(${cx} ${cy}) rotate(${r}) scale(${size / 24}) translate(-12 -12)`

const round = (v: number) => Math.round(v * 1000) / 1000
const clamp = (v: number) => Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, v))

/**
 * One punch spot. Empty: a dashed outline of the shape printed on the card.
 * Punched: a real-looking hole — filled with the page's white so it reads as
 * see-through, with a thin shadow along its top edge for card thickness.
 */
export default function Hole({ index, punch, shape, bg, ink, glint, patternId, onChange }: Props) {
  const clipId = 'clip' + useId().replace(/[^a-zA-Z0-9]/g, '')
  // Changes on each punch; used as a React `key` so the animation restarts.
  const [burst, setBurst] = useState<number | null>(null)

  useEffect(() => {
    if (burst === null) return
    const t = setTimeout(() => setBurst(null), 900) // unmount the animation once it's done
    return () => clearTimeout(t)
  }, [burst])

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (!onChange) return
    if (punch) return onChange(null) // tap a punched spot to undo

    // Where did the finger land, relative to the spot's center? (e.detail is 0 for keyboard "clicks")
    let x = 0
    let y = 0
    if (e.detail > 0) {
      const rect = e.currentTarget.getBoundingClientRect()
      x = (e.clientX - rect.left) / rect.width - 0.5
      y = (e.clientY - rect.top) / rect.height - 0.5
    }
    onChange({ x: round(clamp(x)), y: round(clamp(y)), r: Math.round(Math.random() * 24 - 12) })
    setBurst(Date.now())
    navigator.vibrate?.(12) // tiny haptic tap on Android (iPhones ignore this)
  }

  const cx = 50 + (punch?.x ?? 0) * 100
  const cy = 50 + (punch?.y ?? 0) * 100
  const holeT = place(cx, cy, punch?.r ?? 0, SHAPE_SIZE)

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!onChange}
      aria-pressed={!!punch}
      aria-label={punch ? `Hole ${index + 1}, punched. Tap to undo.` : `Punch hole ${index + 1}`}
      className="relative aspect-square w-full max-w-[60px] touch-manipulation select-none active:scale-95 disabled:active:scale-100"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden>
        <defs>
          <clipPath id={clipId}>
            <path d={shape} transform={holeT} />
          </clipPath>
        </defs>

        {/* The printed guide: dashed outline of the shape, on a soft halo of
            background color so it stays readable over any pattern */}
        <path
          d={shape}
          transform={place(50, 50, 0, SHAPE_SIZE)}
          fill="none"
          stroke={bg}
          strokeWidth="6"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={shape}
          transform={place(50, 50, 0, SHAPE_SIZE)}
          fill="none"
          stroke={ink}
          strokeOpacity="0.6"
          strokeWidth="2"
          strokeDasharray="5 4"
          vectorEffect="non-scaling-stroke"
        />

        {punch && (
          <g>
            {/* Hole = page-white shape, with the shape shifted down inside it
                so a dark sliver shows along the top edge (the card's thickness). */}
            <path d={shape} transform={holeT} fill="rgba(0,0,0,0.32)" />
            <g clipPath={`url(#${clipId})`}>
              <path d={shape} transform={place(cx, cy + 4, punch.r, SHAPE_SIZE)} fill="#fff" />
            </g>
            <path
              d={shape}
              transform={holeT}
              fill="none"
              stroke="rgba(0,0,0,0.4)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        )}

        {punch && burst !== null && (
          <g key={burst} className="pointer-events-none">
            {/* The punched-out piece ("chad") drops and tumbles away */}
            <g transform={holeT}>
              <g className="chad-fall">
                <path d={shape} fill={bg} />
                <path d={shape} fill={`url(#${patternId})`} />
                <path d={shape} fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </g>
            </g>
            {/* A few glints twinkle in place */}
            {GLINTS.map(([dx, dy, size, delay], i) => (
              <g key={i} transform={place(cx + dx, cy + dy, 0, size)}>
                <path d={GLINT} fill={glint} className="glint" style={{ animationDelay: `${delay}ms` }} />
              </g>
            ))}
          </g>
        )}
      </svg>
    </button>
  )
}
