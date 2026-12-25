import { useEffect, useState } from 'react'
import Sparkle from './Sparkle'

const STAR = 'M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z'

type Props = {
  index: number
  punched: boolean
  accent: string // color of the punch mark
  sparkleColors: string[]
  onToggle?: () => void
}

/**
 * One punch hole. Every hole is a solid white "paper" circle with a dark ring,
 * so it reads clearly on any pattern or color. Punched holes show a star
 * punched through, in the card's own color.
 */
export default function Hole({ index, punched, accent, sparkleColors, onToggle }: Props) {
  // A number that changes on each punch; used as a React `key` so the animation restarts.
  const [burst, setBurst] = useState<number | null>(null)

  useEffect(() => {
    if (burst === null) return
    const t = setTimeout(() => setBurst(null), 700) // remove sparkles after they finish
    return () => clearTimeout(t)
  }, [burst])

  const handleClick = () => {
    if (!onToggle) return
    if (!punched) {
      setBurst(Date.now())
      navigator.vibrate?.(12) // tiny haptic tap on Android (iPhones ignore this)
    }
    onToggle()
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!onToggle}
      aria-pressed={punched}
      aria-label={punched ? `Hole ${index + 1}, punched. Tap to undo.` : `Punch hole ${index + 1}`}
      className="relative flex aspect-square w-full max-w-14 touch-manipulation items-center justify-center rounded-full border-2 border-black bg-white transition-transform select-none active:scale-90 disabled:active:scale-100"
      style={{ boxShadow: '0 0 0 3px rgba(255,255,255,0.6)' }}
    >
      {punched ? (
        <span
          className={`flex h-[78%] w-[78%] items-center justify-center rounded-full ${burst ? 'punch-pop' : ''}`}
          style={{ background: accent, boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.35)' }}
        >
          <svg viewBox="0 0 24 24" className="h-[62%] w-[62%]" aria-hidden>
            <path d={STAR} fill="#fff" />
          </svg>
        </span>
      ) : (
        <span className="h-[78%] w-[78%] rounded-full border-2 border-dashed border-black/25" />
      )}
      {burst !== null && <Sparkle key={burst} colors={sparkleColors} />}
    </button>
  )
}
