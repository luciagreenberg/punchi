import { useState } from 'react'
import TabBar, { type Tab } from './components/TabBar'
import PunchCard from './components/PunchCard'
import Gallery from './components/Gallery'
import { useCards } from './lib/useCards'

export default function App() {
  // Plain React state instead of a router: two tabs don't need URLs.
  const [tab, setTab] = useState<Tab>('active')
  const { cards, setPunch } = useCards()

  if (import.meta.env.DEV && location.search.includes('gallery')) return <Gallery />

  return (
    <div className="min-h-full">
      <main
        className="mx-auto max-w-md px-4 pb-28"
        style={{ paddingTop: 'max(1.5rem, env(safe-area-inset-top))' }}
      >
        <h1 className="mb-6 font-display text-4xl font-semibold">
          {tab === 'active' ? 'Punch Cards' : 'Finished'}
        </h1>

        {tab === 'active' ? (
          <>
            <button
              type="button"
              className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl border-2 border-black font-display text-xl font-medium active:bg-black active:text-white"
            >
              <span aria-hidden className="text-2xl leading-none">+</span> Add card
            </button>
            <div className="mt-6 space-y-6">
              {cards.map(c => (
                <PunchCard key={c.id} card={c} onPunch={(i, punch) => setPunch(c.id, i, punch)} />
              ))}
            </div>
          </>
        ) : (
          <p className="mt-10 text-center text-neutral-500">Finished cards will show up here.</p>
        )}
      </main>
      <TabBar tab={tab} onChange={setTab} />
    </div>
  )
}
