import { useState } from 'react'
import TabBar, { type Tab } from './components/TabBar'
import PunchCard from './components/PunchCard'
import Gallery from './components/Gallery'
import { SAMPLE_CARDS } from './data/samples'

export default function App() {
  // Plain React state instead of a router: two tabs don't need URLs.
  const [tab, setTab] = useState<Tab>('active')
  // Step 2: demo cards held in memory only (punches reset on reload). Saving comes in step 3.
  const [cards, setCards] = useState(SAMPLE_CARDS)

  if (import.meta.env.DEV && location.search.includes('gallery')) return <Gallery />

  const toggleHole = (cardId: string, index: number) =>
    setCards(cs =>
      cs.map(c => (c.id === cardId ? { ...c, punched: c.punched.map((p, i) => (i === index ? !p : p)) } : c)),
    )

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
                <PunchCard key={c.id} card={c} onToggleHole={i => toggleHole(c.id, i)} />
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
