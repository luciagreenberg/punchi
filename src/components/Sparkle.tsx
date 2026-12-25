import type { CSSProperties } from 'react'

// A 4-pointed "twinkle" shape
const TWINKLE = 'M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z'
const COUNT = 10

/** A one-shot burst of twinkles around a hole, in the card's own colors. */
export default function Sparkle({ colors }: { colors: string[] }) {
  return (
    <span className="pointer-events-none absolute inset-0 z-10" aria-hidden>
      <span className="sparkle-ring" style={{ borderColor: colors[0] }} />
      {Array.from({ length: COUNT }, (_, i) => {
        const big = i % 2 === 0
        const style = {
          '--a': `${(i * 360) / COUNT + (big ? 0 : 10)}deg`,
          '--d': `${big ? 46 : 36}px`,
          '--s': `${big ? 16 : 11}px`,
          color: colors[i % colors.length],
        } as CSSProperties
        return (
          <svg key={i} viewBox="0 0 24 24" className="sparkle-bit" style={style}>
            {/* thin black outline keeps pale twinkles visible on any card */}
            <path d={TWINKLE} fill="currentColor" stroke="#000" strokeWidth="1.2" />
          </svg>
        )
      })}
    </span>
  )
}
