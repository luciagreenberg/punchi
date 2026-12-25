import { useState } from 'react'
import type { Card } from './types'
import TabBar, { type Tab } from './components/TabBar'
import ActiveView from './components/ActiveView'
import CardForm from './components/form/CardForm'
import Gallery from './components/Gallery'
import { useCards } from './lib/useCards'

// Which form is open: none, "new card", or "edit this card".
type FormState = null | { mode: 'new' } | { mode: 'edit'; card: Card }

export default function App() {
  // Plain React state instead of a router: two tabs don't need URLs.
  const [tab, setTab] = useState<Tab>('active')
  const [form, setForm] = useState<FormState>(null)
  const { cards, addCard, editCard, deleteCard, setPunch } = useCards()

  if (import.meta.env.DEV && location.search.includes('gallery')) return <Gallery />

  const activeCards = cards.filter(c => !c.completedAt)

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
          <ActiveView
            cards={activeCards}
            onAdd={() => setForm({ mode: 'new' })}
            onEdit={card => setForm({ mode: 'edit', card })}
            onPunch={setPunch}
          />
        ) : (
          <p className="mt-10 text-center text-neutral-500">Finished cards will show up here.</p>
        )}
      </main>
      <TabBar tab={tab} onChange={setTab} />

      {form && (
        <CardForm
          // `key` makes React start a fresh form when switching between cards
          key={form.mode === 'edit' ? form.card.id : 'new'}
          initial={form.mode === 'edit' ? form.card : undefined}
          onCancel={() => setForm(null)}
          onSave={input => {
            if (form.mode === 'edit') editCard(form.card.id, input)
            else addCard(input)
            setForm(null)
          }}
          onDelete={
            form.mode === 'edit'
              ? () => {
                  deleteCard(form.card.id)
                  setForm(null)
                }
              : undefined
          }
        />
      )}
    </div>
  )
}
