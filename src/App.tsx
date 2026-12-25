import { useState } from 'react'
import TabBar, { type Tab } from './components/TabBar'

export default function App() {
  // Plain React state instead of a router: two tabs don't need URLs.
  const [tab, setTab] = useState<Tab>('active')

  return (
    <div className="min-h-full">
      <main
        className="mx-auto max-w-md px-4 pb-28"
        style={{ paddingTop: 'max(1.5rem, env(safe-area-inset-top))' }}
      >
        <h1 className="mb-6 text-3xl font-bold tracking-tight">
          {tab === 'active' ? 'Punch Cards' : 'Finished'}
        </h1>

        {tab === 'active' ? (
          <>
            <button
              type="button"
              className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl border-2 border-black text-lg font-semibold active:bg-black active:text-white"
            >
              <span aria-hidden className="text-2xl leading-none">+</span> Add card
            </button>
            <p className="mt-10 text-center text-neutral-500">No cards yet.</p>
          </>
        ) : (
          <p className="mt-10 text-center text-neutral-500">Finished cards will show up here.</p>
        )}
      </main>
      <TabBar tab={tab} onChange={setTab} />
    </div>
  )
}
