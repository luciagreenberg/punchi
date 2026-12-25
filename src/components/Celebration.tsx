import { useEffect, useState, type CSSProperties } from 'react'
import type { Card } from '../types'
import { shapePath } from '../data/punchShapes'
import { useBodyScrollLock } from '../lib/useBodyScrollLock'
import PunchCard, { GiftIcon } from './PunchCard'
import FitPreview from './form/FitPreview'

type Props = { card: Card; onClose: () => void; onViewFinished: () => void }

const PIECES = 44

/** Confetti pieces shaped like the card's punch, in the card's colors. Random once per celebration. */
function makeConfetti(colors: string[]) {
  return Array.from({ length: PIECES }, (_, i) => ({
    left: Math.random() * 100,
    size: 10 + Math.random() * 12,
    color: colors[i % colors.length],
    style: {
      '--dur': `${1.8 + Math.random() * 1.4}s`,
      '--delay': `${Math.random() * 0.7}s`,
      '--drift': `${Math.round(Math.random() * 120 - 60)}px`,
      '--spin': `${Math.round(Math.random() * 720 - 360)}deg`,
    } as CSSProperties,
  }))
}

/** Full-screen "Card complete!" moment shown when the last hole is punched. */
export default function Celebration({ card, onClose, onViewFinished }: Props) {
  useBodyScrollLock()
  const shape = shapePath(card.punchShape)
  // useState's initializer runs once, so the confetti doesn't re-randomize on re-render.
  const [confetti] = useState(() => makeConfetti([card.fg, card.bg, '#111111', card.fg]))

  useEffect(() => {
    navigator.vibrate?.([30, 50, 30, 50, 80]) // celebratory buzz on Android
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebrate-title"
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-white px-6"
      style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {/* Confetti layer */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {confetti.map((c, i) => (
          <svg
            key={i}
            viewBox="-2 -2 28 28"
            className="confetti-piece"
            style={{ ...c.style, left: `${c.left}%`, width: c.size, height: c.size }}
          >
            <path d={shape} fill={c.color} stroke="#000" strokeWidth="1.5" />
          </svg>
        ))}
      </div>

      <div className="relative w-full max-w-sm text-center">
        <p className="celebrate-rise font-display text-lg text-neutral-500" style={{ animationDelay: '150ms' }}>
          {card.holes} / {card.holes}
        </p>
        <h2 id="celebrate-title" className="celebrate-rise font-display text-4xl font-semibold" style={{ animationDelay: '200ms' }}>
          Card complete!
        </h2>

        <div className="celebrate-pop mt-6">
          <FitPreview maxHeight={260}>
            <PunchCard card={card} />
          </FitPreview>
        </div>

        {card.reward ? (
          <div
            className="celebrate-rise mt-6 rounded-2xl border-2 border-black px-4 py-3 shadow-[0_3px_0_0_#000]"
            style={{ animationDelay: '450ms' }}
          >
            <p className="flex items-center justify-center gap-2 text-sm font-bold tracking-wider text-neutral-500 uppercase">
              <GiftIcon /> You earned
            </p>
            <p className="mt-1 font-display text-2xl font-medium break-words">{card.reward}</p>
          </div>
        ) : (
          <p className="celebrate-rise mt-6 text-lg" style={{ animationDelay: '450ms' }}>
            You did it — nice work!
          </p>
        )}

        <div className="celebrate-rise mt-6 space-y-2" style={{ animationDelay: '600ms' }}>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="h-14 w-full rounded-2xl border-2 border-black bg-black font-display text-xl text-white active:opacity-80"
          >
            Yay!
          </button>
          <button type="button" onClick={onViewFinished} className="h-12 w-full rounded-2xl font-semibold underline underline-offset-4">
            See finished cards
          </button>
        </div>
      </div>
    </div>
  )
}
