import type { Card, Punch } from '../types'
import PunchCard, { PencilIcon } from './PunchCard'

type Props = {
  cards: Card[]
  onAdd: () => void
  onEdit: (card: Card) => void
  onPunch: (cardId: string, index: number, punch: Punch | null) => void
}

export default function ActiveView({ cards, onAdd, onEdit, onPunch }: Props) {
  return (
    <>
      <button
        type="button"
        onClick={onAdd}
        className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl border-2 border-black font-display text-xl font-medium active:bg-black active:text-white"
      >
        <span aria-hidden className="text-2xl leading-none">+</span> Add card
      </button>

      {cards.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="font-display text-xl">No cards yet</p>
          <p className="mt-1 text-neutral-500">Tap “Add card” to make your first punch card.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {cards.map(c => (
            <PunchCard
              key={c.id}
              card={c}
              onPunch={(i, punch) => onPunch(c.id, i, punch)}
              actions={
                <button
                  type="button"
                  onClick={() => onEdit(c)}
                  aria-label={`Edit “${c.goal}”`}
                  className="-my-1.5 -mr-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-black active:bg-black active:text-white"
                >
                  <PencilIcon />
                </button>
              }
            />
          ))}
        </div>
      )}
    </>
  )
}
