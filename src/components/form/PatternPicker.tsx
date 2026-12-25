import { useId } from 'react'
import type { PatternId } from '../../types'
import { PATTERNS } from '../../data/patterns'
import PatternFill from '../PatternFill'

type Props = { value: PatternId; bg: string; fg: string; onChange: (p: PatternId) => void }

/** Each option is a small tile of the pattern in the card's current colors. */
export default function PatternPicker({ value, bg, fg, onChange }: Props) {
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, '')
  return (
    <div className="grid grid-cols-4 gap-x-2 gap-y-3">
      {PATTERNS.map(p => {
        const selected = value === p.id
        return (
          <button
            key={p.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(p.id)}
            className="flex flex-col items-center gap-1.5"
          >
            <span
              className={`relative block aspect-square w-full overflow-hidden rounded-2xl border-2 border-black ${
                selected ? 'ring-2 ring-black ring-offset-2' : ''
              }`}
            >
              <PatternFill id={`pp${baseId}${p.id}`} pattern={p.id} bg={bg} fg={fg} />
            </span>
            <span className={`text-xs ${selected ? 'font-extrabold' : 'font-semibold'}`}>{p.label}</span>
          </button>
        )
      })}
    </div>
  )
}
