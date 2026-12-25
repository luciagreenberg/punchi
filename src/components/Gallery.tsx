import { useState } from 'react'
import { COLORWAY_GROUPS } from '../data/colorways'
import { PATTERNS, PATTERN_SCALE } from '../data/patterns'
import { PUNCH_SHAPES } from '../data/punchShapes'
import PunchCard from './PunchCard'

/** Dev-only page (open /?gallery) to eyeball every colorway × a rotating pattern. */
export default function Gallery() {
  // Temporary pattern-size slider for trying it out (the real one goes in the card form).
  const [scale, setScale] = useState(PATTERN_SCALE.default)
  return (
    <main className="mx-auto max-w-md space-y-6 p-4">
      <label className="sticky top-0 z-20 flex items-center gap-3 border-b-2 border-black bg-white py-3 font-display">
        Pattern size
        <input
          type="range"
          min={PATTERN_SCALE.min}
          max={PATTERN_SCALE.max}
          step={PATTERN_SCALE.step}
          value={scale}
          onChange={e => setScale(Number(e.target.value))}
          className="flex-1 accent-black"
        />
        <span className="w-10 text-right tabular-nums">{scale.toFixed(1)}×</span>
      </label>
      {COLORWAY_GROUPS.map((g, gi) => (
        <section key={g.label} className="space-y-4">
          <h2 className="font-display text-sm font-medium tracking-wider uppercase">{g.label}</h2>
          {g.colorways.map((cw, ci) => {
            const pattern = PATTERNS[1 + ((gi * 3 + ci) % (PATTERNS.length - 1))].id
            return (
              <PunchCard
                key={cw.id}
                card={{
                  goal: `${cw.name} · ${pattern}`,
                  holes: 5,
                  punches: [{ x: -0.12, y: 0.08, r: -8 }, { x: 0.1, y: -0.1, r: 10 }, null, null, null],
                  pattern,
                  patternScale: scale,
                  font: 'fredoka',
                  punchShape: PUNCH_SHAPES[(gi + ci) % PUNCH_SHAPES.length].id,
                  bg: cw.bg,
                  fg: cw.fg,
                }}
              />
            )
          })}
        </section>
      ))}
    </main>
  )
}
