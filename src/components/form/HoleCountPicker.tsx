import { useState } from 'react'
import { Choice } from './ui'

const QUICK = [5, 10, 20]
export const MIN_HOLES = 1
export const MAX_HOLES = 50
const clampHoles = (n: number) => Math.min(MAX_HOLES, Math.max(MIN_HOLES, Math.round(n)))

/** Quick picks 5 / 10 / 20, or a custom number 1–50 with − / + buttons. */
export default function HoleCountPicker({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const [custom, setCustom] = useState(!QUICK.includes(value))
  // Separate text state so the box can be briefly empty while you type a new number.
  const [text, setText] = useState(String(value))

  const set = (n: number) => {
    const v = clampHoles(n)
    onChange(v)
    setText(String(v))
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-4 gap-2">
        {QUICK.map(n => (
          <Choice
            key={n}
            selected={!custom && value === n}
            onClick={() => {
              setCustom(false)
              set(n)
            }}
            className="h-12 font-display text-lg"
          >
            {n}
          </Choice>
        ))}
        <Choice selected={custom} onClick={() => setCustom(true)} className="h-12 font-display text-base">
          Custom
        </Choice>
      </div>

      {custom && (
        <div className="flex items-center gap-2">
          <StepButton label="One fewer hole" onClick={() => set(value - 1)} disabled={value <= MIN_HOLES}>
            −
          </StepButton>
          <input
            type="number"
            inputMode="numeric"
            min={MIN_HOLES}
            max={MAX_HOLES}
            value={text}
            aria-label="Number of holes"
            onChange={e => {
              setText(e.target.value)
              const n = Number(e.target.value)
              if (e.target.value !== '' && Number.isFinite(n)) onChange(clampHoles(n))
            }}
            onBlur={() => setText(String(value))}
            className="h-12 w-full min-w-0 flex-1 rounded-2xl border-2 border-black text-center font-display text-xl outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          />
          <StepButton label="One more hole" onClick={() => set(value + 1)} disabled={value >= MAX_HOLES}>
            +
          </StepButton>
        </div>
      )}
      {custom && <p className="text-center text-sm text-neutral-500">Any number from 1 to 50</p>}
    </div>
  )
}

function StepButton(props: { label: string; onClick: () => void; disabled: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={props.label}
      onClick={props.onClick}
      disabled={props.disabled}
      className="h-12 w-14 shrink-0 rounded-2xl border-2 border-black font-display text-2xl active:bg-black active:text-white disabled:opacity-30"
    >
      {props.children}
    </button>
  )
}
