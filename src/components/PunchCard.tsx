import { useId } from 'react'
import type { Card, Punch } from '../types'
import { glintColor, inkOn } from '../lib/color'
import { shapePath } from '../data/punchShapes'
import { faceStyle, findFont } from '../data/fonts'
import PatternFill from './PatternFill'
import Hole from './Hole'

type Props = {
  card: Pick<Card, 'goal' | 'reward' | 'holes' | 'punches' | 'pattern' | 'patternScale' | 'punchShape' | 'font' | 'bg' | 'fg'>
  onPunch?: (index: number, punch: Punch | null) => void
  /** Small extra controls (e.g. an edit button) shown in the label's corner. */
  actions?: React.ReactNode
  /** Anything drawn on top of the card (e.g. the "Completed" stamp). */
  overlay?: React.ReactNode
}

export function PencilIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z" />
    </svg>
  )
}

export function GiftIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
    </svg>
  )
}

/** 5 columns fits a phone comfortably; bigger cards go to 6 so they don't get too tall. */
const columnsFor = (n: number) => (n <= 4 ? n : n <= 25 ? 5 : 6)

export default function PunchCard({ card, onPunch, actions, overlay }: Props) {
  // useId gives a unique id per card so each card's SVG pattern doesn't clash with others.
  const patternId = 'pat' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const done = card.punches.filter(Boolean).length
  const cols = columnsFor(card.holes)
  const shape = shapePath(card.punchShape)
  const ink = inkOn(card.bg)
  const glint = glintColor(card.fg, card.bg)
  const font = findFont(card.font)

  return (
    <article className="relative rounded-3xl border-2 border-black shadow-[0_3px_0_0_#000]">
      {/* Clip only the background, so sparkles can fly past the card's edge */}
      <div className="absolute inset-0 overflow-hidden rounded-[22px]">
        <PatternFill id={patternId} pattern={card.pattern} scale={card.patternScale} bg={card.bg} fg={card.fg} />
      </div>

      <div className="relative p-4">
        {/* The label: always white with black text, so the goal is readable on every design */}
        <div className="rounded-2xl border-2 border-black bg-white px-4 py-3 text-left">
          <div className="flex items-start gap-3">
            <h2 className="min-w-0 flex-1 leading-snug break-words" style={faceStyle(font, font.display, 1.25)}>
              {card.goal || <span className="text-neutral-400">Your goal</span>}
            </h2>
            <span className="shrink-0 pt-px tabular-nums" style={faceStyle(font, font.display, 1.125)} aria-label={`${done} of ${card.holes} punched`}>
              {done} / {card.holes}
            </span>
            {actions}
          </div>
          {card.reward && (
            <p className="mt-2 flex items-center gap-1.5 border-t border-dashed border-black/30 pt-2" style={faceStyle(font, font.body, 0.9375)}>
              <GiftIcon />
              <span className="min-w-0 break-words">
                <span style={{ fontWeight: font.strong }}>Reward:</span> {card.reward}
              </span>
            </p>
          )}
        </div>

        <div
          className="mt-4 mb-1 grid justify-items-center gap-x-2.5 gap-y-2.5"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {card.punches.map((p, i) => (
            <Hole
              key={i}
              index={i}
              punch={p}
              shape={shape}
              bg={card.bg}
              ink={ink}
              glint={glint}
              patternId={patternId}
              onChange={onPunch ? punch => onPunch(i, punch) : undefined}
            />
          ))}
        </div>
      </div>
      {overlay}
    </article>
  )
}
