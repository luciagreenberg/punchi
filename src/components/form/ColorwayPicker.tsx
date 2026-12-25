import { useId } from 'react'
import type { PatternId } from '../../types'
import { COLORWAY_GROUPS } from '../../data/colorways'
import PatternFill from '../PatternFill'

type Props = {
  selectedId?: string
  pattern: PatternId
  onPick: (c: { id: string; bg: string; fg: string }) => void
}

/**
 * Preset colorways grouped by color family. Each family is a row you can
 * swipe sideways; swatches show the card's current pattern in that colorway.
 */
export default function ColorwayPicker({ selectedId, pattern, onPick }: Props) {
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, '')
  // A plain card has no pattern to show, so swatches use dots to show both colors.
  const swatchPattern = pattern === 'plain' ? 'dots' : pattern

  return (
    <div className="space-y-4">
      {COLORWAY_GROUPS.map(group => (
        <div key={group.label}>
          <h4 className="mb-2 text-xs font-bold tracking-wider text-neutral-500 uppercase">{group.label}</h4>
          {/* -mx/px lets the row scroll edge-to-edge while lining up with the page */}
          <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pt-1 pb-2 [scrollbar-width:none]">
            {group.colorways.map(cw => {
              const selected = cw.id === selectedId
              return (
                <button
                  key={cw.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onPick(cw)}
                  className="flex w-[76px] shrink-0 snap-start flex-col items-center gap-1.5"
                >
                  <span
                    className={`relative block h-16 w-16 overflow-hidden rounded-2xl border-2 border-black ${
                      selected ? 'ring-2 ring-black ring-offset-2' : ''
                    }`}
                  >
                    <PatternFill id={`cw${baseId}${cw.id}`} pattern={swatchPattern} bg={cw.bg} fg={cw.fg} />
                    {selected && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-black bg-white">
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                      </span>
                    )}
                  </span>
                  <span className={`text-center text-xs leading-tight ${selected ? 'font-extrabold' : 'font-semibold'}`}>
                    {cw.name}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
