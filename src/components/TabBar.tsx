export type Tab = 'active' | 'finished'

type Props = {
  tab: Tab
  onChange: (tab: Tab) => void
}

const TABS: { id: Tab; label: string }[] = [
  { id: 'active', label: 'Active' },
  { id: 'finished', label: 'Finished' },
]

export default function TabBar({ tab, onChange }: Props) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 border-t border-black bg-white"
      // Leave room for the iPhone home indicator
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex max-w-md">
        {TABS.map(t => {
          const selected = t.id === tab
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onChange(t.id)}
              aria-current={selected ? 'page' : undefined}
              className={`flex h-16 flex-1 items-center justify-center font-display text-lg ${
                selected ? 'font-medium underline underline-offset-8 decoration-2' : 'text-neutral-500'
              }`}
            >
              {t.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
