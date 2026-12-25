import { useState } from 'react'
import type { Card } from '../types'
import { formatDate } from '../lib/date'
import PunchCard from './PunchCard'
import ConfirmDialog from './ConfirmDialog'

type Props = { cards: Card[]; onDelete: (id: string) => void }

export function TrashIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />
    </svg>
  )
}

/** A rubber-stamp style "Completed" mark with the date, slightly tilted. */
function CompletedStamp({ date }: { date: number }) {
  return (
    <div
      className="pointer-events-none absolute right-4 -bottom-5 rotate-[-6deg] rounded-xl border-[3px] border-black bg-white px-3 py-1.5 text-center shadow-[0_2px_0_0_#000]"
      aria-label={`Completed ${formatDate(date)}`}
    >
      <p className="font-display text-sm leading-none font-semibold tracking-[0.18em] uppercase">Completed</p>
      <p className="mt-1 text-xs leading-none font-bold">{formatDate(date)}</p>
    </div>
  )
}

export default function FinishedView({ cards, onDelete }: Props) {
  const [toDelete, setToDelete] = useState<Card | null>(null)
  // Most recently finished first
  const sorted = [...cards].sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0))

  if (sorted.length === 0) {
    return (
      <div className="mt-16 text-center">
        <p className="font-display text-xl">Nothing finished yet</p>
        <p className="mt-1 text-neutral-500">Fill every hole on a card and it’ll land here.</p>
      </div>
    )
  }

  return (
    <>
      <p className="-mt-3 mb-5 text-neutral-500">
        {sorted.length} card{sorted.length === 1 ? '' : 's'} completed
      </p>
      {/* extra gap: each stamp hangs off the bottom of its card */}
      <div className="space-y-10 pb-4">
        {sorted.map(c => (
          <PunchCard
            key={c.id}
            card={c}
            overlay={<CompletedStamp date={c.completedAt!} />}
            actions={
              <button
                type="button"
                onClick={() => setToDelete(c)}
                aria-label={`Delete “${c.goal}”`}
                className="-my-1.5 -mr-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-black active:bg-black active:text-white"
              >
                <TrashIcon />
              </button>
            }
          />
        ))}
      </div>

      {toDelete && (
        <ConfirmDialog
          title="Delete this card?"
          message={`“${toDelete.goal}” will be removed from your finished cards for good.`}
          confirmLabel="Delete"
          onConfirm={() => {
            onDelete(toDelete.id)
            setToDelete(null)
          }}
          onCancel={() => setToDelete(null)}
        />
      )}
    </>
  )
}
