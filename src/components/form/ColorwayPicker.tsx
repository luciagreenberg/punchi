import { useId } from 'react'
import type { PatternId } from '../../types'
import { COLORWAY_GROUPS } from '../../data/colorways'
import PatternFill from '../PatternFill'

type Props = {
  selectedId?: string // undefined = custom colors
  pattern: PatternId
  bg: string // current card colors (shown on the Custom swatch)
  fg: string
  onPick: (c: { id: string; bg: string; fg: string }) => void
  onCustom: () => void
}

/**
 * Preset colorways grouped by color family. Each family is a row you can
 * swipe sideways; swatches show the card's current pattern in that colorway.
 */
export default function ColorwayPicker({ selectedId, pattern, bg, fg, onPick, onCustom }: Props) {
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
                <Swatch
                  key={cw.id}
                  id={`cw${baseId}${cw.id}`}
                  name={cw.name}
                  pattern={swatchPattern}
                  bg={cw.bg}
                  fg={cw.fg}
                  selected={selected}
                  onClick={() => onPick(cw)}
                />
              )
            })}
          </div>
        </div>
      ))}

      <div>
        <h4 className="mb-2 text-xs font-bold tracking-wider text-neutral-500 uppercase">Your own</h4>
        <div className="flex gap-3 pt-1 pb-2">
          <Swatch
            id={`cw${baseId}custom`}
            name={selectedId ? 'Custom…' : 'Custom (edit)'}
            pattern={swatchPattern}
            bg={selectedId ? '#FFFFFF' : bg}
            fg={selectedId ? '#111111' : fg}
            selected={!selectedId}
            onClick={onCustom}
            rainbow={!!selectedId}
          />
        </div>
      </div>
    </div>
  )
}

type SwatchProps = {
  id: string
  name: string
  pattern: PatternId
  bg: string
  fg: string
  selected: boolean
  onClick: () => void
  /** Show a color-wheel badge instead of a checkmark (for the Custom option). */
  rainbow?: boolean
}

function Swatch({ id, name, pattern, bg, fg, selected, onClick, rainbow }: SwatchProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className="flex w-[76px] shrink-0 snap-start flex-col items-center gap-1.5"
    >
      <span
        className={`relative block h-16 w-16 overflow-hidden rounded-2xl border-2 border-black ${
          selected ? 'ring-2 ring-black ring-offset-2' : ''
        }`}
      >
        <PatternFill id={id} pattern={pattern} bg={bg} fg={fg} />
        {(selected || rainbow) && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-black bg-white"
              style={rainbow ? { background: 'conic-gradient(red, yellow, lime, cyan, blue, magenta, red)' } : undefined}
            >
              {!rainbow && (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              )}
            </span>
          </span>
        )}
      </span>
      <span className={`text-center text-xs leading-tight ${selected ? 'font-extrabold' : 'font-semibold'}`}>{name}</span>
    </button>
  )
}
