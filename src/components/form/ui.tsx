// Small shared pieces for the card form.

export function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg font-medium">{title}</h3>
        {hint && <span className="text-sm text-neutral-500">{hint}</span>}
      </div>
      {children}
    </section>
  )
}

/** An outlined button that turns solid black when selected. */
export function Choice({
  selected,
  onClick,
  children,
  label,
  className = '',
}: {
  selected: boolean
  onClick: () => void
  children: React.ReactNode
  label?: string
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={label}
      className={`rounded-2xl border-2 border-black transition-colors ${
        selected ? 'bg-black text-white' : 'bg-white active:bg-neutral-100'
      } ${className}`}
    >
      {children}
    </button>
  )
}
