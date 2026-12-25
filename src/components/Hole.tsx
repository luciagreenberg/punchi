const STAR = 'M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z'

type Props = {
  index: number
  punched: boolean
  accent: string // color of the punch mark
  onToggle?: () => void
}

/**
 * One punch hole. Every hole is a solid white "paper" circle with a dark ring,
 * so it reads clearly on any pattern or color. Punched holes show a star
 * punched through, in the card's own color.
 */
export default function Hole({ index, punched, accent, onToggle }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={!onToggle}
      aria-pressed={punched}
      aria-label={punched ? `Hole ${index + 1}, punched. Tap to undo.` : `Punch hole ${index + 1}`}
      className="relative flex aspect-square w-full max-w-14 items-center justify-center rounded-full border-2 border-black bg-white transition-transform active:scale-90 disabled:active:scale-100"
      style={{ boxShadow: '0 0 0 3px rgba(255,255,255,0.6)' }}
    >
      {punched ? (
        <span
          className="flex h-[78%] w-[78%] items-center justify-center rounded-full"
          style={{ background: accent, boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.35)' }}
        >
          <svg viewBox="0 0 24 24" className="h-[62%] w-[62%]" aria-hidden>
            <path d={STAR} fill="#fff" />
          </svg>
        </span>
      ) : (
        <span className="h-[78%] w-[78%] rounded-full border-2 border-dashed border-black/25" />
      )}
    </button>
  )
}
