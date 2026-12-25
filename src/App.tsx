import { useEffect, useState } from 'react'
import type { Card } from './types'
import TabBar, { type Tab } from './components/TabBar'
import ActiveView from './components/ActiveView'
import FinishedView from './components/FinishedView'
import Celebration from './components/Celebration'
import CardForm from './components/form/CardForm'
import Gallery from './components/Gallery'
import { useCards } from './lib/useCards'

// Which form is open: none, "new card", or "edit this card".
type FormState = null | { mode: 'new' } | { mode: 'edit'; card: Card }

export default function App() {
  // Plain React state instead of a router: two tabs don't need URLs.
  const [tab, setTab] = useState<Tab>('active')
  const [form, setForm] = useState<FormState>(null)
  const { cards, addCard, editCard, deleteCard, setPunch, completeCard } = useCards()
  const [celebratingId, setCelebratingId] = useState<string | null>(null)

  // When an active card has every hole punched, wait a moment (so the last punch
  // animation can play), then mark it finished and celebrate. If the last punch
  // is undone during that moment, `filledId` changes and the timer is cancelled.
  const filledId = cards.find(c => !c.completedAt && c.punches.every(Boolean))?.id
  useEffect(() => {
    if (!filledId) return
    const t = setTimeout(() => {
      completeCard(filledId)
      setCelebratingId(filledId)
    }, 800)
    return () => clearTimeout(t)
  }, [filledId]) // eslint-disable-line react-hooks/exhaustive-deps

  if (import.meta.env.DEV && location.search.includes('gallery')) return <Gallery />

  const activeCards = cards.filter(c => !c.completedAt)
  const finishedCards = cards.filter(c => c.completedAt)
  const celebrating = cards.find(c => c.id === celebratingId)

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
          <FinishedView cards={finishedCards} onDelete={deleteCard} />
        )}
      </main>
      <TabBar tab={tab} onChange={setTab} />

      {celebrating && (
        <Celebration
          card={celebrating}
          onClose={() => setCelebratingId(null)}
          onViewFinished={() => {
            setCelebratingId(null)
            setTab('finished')
            window.scrollTo(0, 0)
          }}
        />
      )}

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
