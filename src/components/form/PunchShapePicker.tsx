import type { PunchShape } from '../../types'
import { PUNCH_SHAPES } from '../../data/punchShapes'
import { Choice } from './ui'

export default function PunchShapePicker({ value, onChange }: { value: PunchShape; onChange: (s: PunchShape) => void }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {PUNCH_SHAPES.map(s => (
        <Choice
          key={s.id}
          selected={value === s.id}
          onClick={() => onChange(s.id)}
          className="flex h-[74px] flex-col items-center justify-center gap-1"
        >
          <svg viewBox="-1 -1 26 26" className="h-8 w-8" aria-hidden>
            <path d={s.path} fill="currentColor" />
          </svg>
          <span className="text-xs font-semibold">{s.label}</span>
        </Choice>
      ))}
    </div>
  )
}
