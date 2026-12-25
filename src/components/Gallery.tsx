import { COLORWAY_GROUPS } from '../data/colorways'
import { PATTERNS } from '../data/patterns'
import PunchCard from './PunchCard'

/** Dev-only page (open /?gallery) to eyeball every colorway × a rotating pattern. */
export default function Gallery() {
  return (
    <main className="mx-auto max-w-md space-y-6 p-4">
      {COLORWAY_GROUPS.map((g, gi) => (
        <section key={g.label} className="space-y-4">
          <h2 className="font-display text-sm font-medium tracking-wider uppercase">{g.label}</h2>
          {g.colorways.map((cw, ci) => {
            const pattern = PATTERNS[1 + ((gi * 3 + ci) % (PATTERNS.length - 1))].id
            return (
              <PunchCard
                key={cw.id}
                card={{ goal: `${cw.name} · ${pattern}`, holes: 5, punched: [true, true, false, false, false], pattern, bg: cw.bg, fg: cw.fg }}
              />
            )
          })}
        </section>
      ))}
    </main>
  )
}
