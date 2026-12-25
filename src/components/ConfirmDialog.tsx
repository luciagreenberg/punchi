import { useEffect } from 'react'

type Props = {
  title: string
  message?: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

/** A simple "are you sure?" pop-up. Tapping the dimmed background cancels. */
export default function ConfirmDialog({ title, message, confirmLabel, onConfirm, onCancel }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-4 sm:items-center" onClick={onCancel}>
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={e => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl border-2 border-black bg-white p-5 shadow-[0_4px_0_0_#000]"
        style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      >
        <h2 id="confirm-title" className="font-display text-2xl font-medium">
          {title}
        </h2>
        {message && <p className="mt-2 text-neutral-600">{message}</p>}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" onClick={onCancel} className="h-12 rounded-2xl border-2 border-black font-display text-lg active:bg-neutral-100">
            Cancel
          </button>
          <button type="button" onClick={onConfirm} autoFocus className="h-12 rounded-2xl border-2 border-black bg-black font-display text-lg text-white active:opacity-80">
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
