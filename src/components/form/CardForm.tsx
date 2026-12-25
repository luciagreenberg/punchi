import { useState } from 'react'
import type { Card, PatternId, Punch, PunchShape } from '../../types'
import type { NewCard } from '../../lib/useCards'
import { PATTERN_SCALE } from '../../data/patterns'
import { findColorway } from '../../data/colorways'
import { useBodyScrollLock } from '../../lib/useBodyScrollLock'
import PunchCard from '../PunchCard'
import ConfirmDialog from '../ConfirmDialog'
import HoleCountPicker from './HoleCountPicker'
import PunchShapePicker from './PunchShapePicker'
import PatternPicker from './PatternPicker'
import ColorwayPicker from './ColorwayPicker'
import FitPreview from './FitPreview'
import FontPicker from './FontPicker'
import CustomColorPicker from './CustomColorPicker'
import { DEFAULT_FONT, type FontId } from '../../data/fonts'
import { Section } from './ui'

const GOAL_MAX = 60
const REWARD_MAX = 60
const DEFAULT_COLORWAY = findColorway('strawberry-latte')!

type Props = {
  /** The card being edited, or undefined when adding a new one. */
  initial?: Card
  onSave: (input: NewCard) => void
  onCancel: () => void
  onDelete?: () => void
}

/** Full-screen sheet for adding or editing a card, with a live preview pinned at the top. */
export default function CardForm({ initial, onSave, onCancel, onDelete }: Props) {
  useBodyScrollLock()
  const editing = !!initial

  // One piece of state per field. (In React, each useState is a value + a setter.)
  const [goal, setGoal] = useState(initial?.goal ?? '')
  const [reward, setReward] = useState(initial?.reward ?? '')
  const [holes, setHoles] = useState(initial?.holes ?? 10)
  const [punchShape, setPunchShape] = useState<PunchShape>(initial?.punchShape ?? 'heart')
  const [font, setFont] = useState<FontId>(initial?.font ?? DEFAULT_FONT)
  const [pattern, setPattern] = useState<PatternId>(initial?.pattern ?? 'hearts')
  const [patternScale, setPatternScale] = useState(initial?.patternScale ?? PATTERN_SCALE.default)
  const [colors, setColors] = useState({
    colorwayId: initial ? initial.colorwayId : DEFAULT_COLORWAY.id,
    bg: initial?.bg ?? DEFAULT_COLORWAY.bg,
    fg: initial?.fg ?? DEFAULT_COLORWAY.fg,
  })
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [customOpen, setCustomOpen] = useState(false)

  // Preview punches: an edited card shows its real punches; a new card starts with
  // one sample punch so you can see the shape. Tapping the new-card preview tries it out.
  const [previewPunches, setPreviewPunches] = useState<(Punch | null)[]>(
    () => initial?.punches ?? [{ x: 0.06, y: -0.05, r: -8 }],
  )
  const punches = Array.from({ length: holes }, (_, i) => previewPunches[i] ?? null)

  const trimmedGoal = goal.trim()
  const canSave = trimmedGoal.length > 0

  const save = () => {
    if (!canSave) return
    onSave({
      goal: trimmedGoal,
      reward: reward.trim() || undefined,
      holes,
      punchShape,
      font,
      pattern,
      patternScale,
      ...colors,
    })
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-white" role="dialog" aria-modal="true" aria-label={editing ? 'Edit card' : 'New card'}>
      {/* Pinned header + live preview */}
      <div className="sticky top-0 z-10 border-b-2 border-black bg-white" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
        <div className="mx-auto flex h-14 max-w-md items-center justify-between px-2">
          <button type="button" onClick={onCancel} className="h-11 rounded-xl px-3 text-base font-semibold active:bg-neutral-100">
            Cancel
          </button>
          <h2 className="font-display text-xl font-medium">{editing ? 'Edit card' : 'New card'}</h2>
          <button
            type="button"
            onClick={save}
            disabled={!canSave}
            className="h-11 rounded-xl border-2 border-black bg-black px-4 font-display text-base text-white disabled:border-neutral-300 disabled:bg-neutral-300"
          >
            Save
          </button>
        </div>
        <div className="mx-auto max-w-md px-4 pt-1 pb-3">
          <FitPreview maxHeight={170}>
            <PunchCard
              card={{ goal: trimmedGoal, reward: reward.trim(), holes, punches, punchShape, font, pattern, patternScale, bg: colors.bg, fg: colors.fg }}
              onPunch={
                editing
                  ? undefined
                  : (i, p) => setPreviewPunches(Array.from({ length: holes }, (_, j) => (j === i ? p : punches[j])))
              }
            />
          </FitPreview>
          {!editing && <p className="mt-1.5 text-center text-xs text-neutral-500">Tap a spot in the preview to try your punch</p>}
        </div>
      </div>

      <form
        className="mx-auto max-w-md space-y-8 px-4 pt-6"
        style={{ paddingBottom: 'calc(2.5rem + env(safe-area-inset-bottom))' }}
        onSubmit={e => {
          e.preventDefault() // stop the browser's default "reload the page" form behavior
          save()
        }}
      >
        <Section title="Goal" hint={`${goal.length}/${GOAL_MAX}`}>
          <input
            value={goal}
            onChange={e => setGoal(e.target.value)}
            maxLength={GOAL_MAX}
            placeholder="e.g. Go to the gym"
            autoFocus={!editing}
            enterKeyHint="done"
            aria-label="Goal"
            className="h-14 w-full rounded-2xl border-2 border-black px-4 text-lg outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-black focus:ring-offset-2"
          />
        </Section>

        <Section title="Reward" hint="Optional">
          <input
            value={reward}
            onChange={e => setReward(e.target.value)}
            maxLength={REWARD_MAX}
            placeholder="e.g. Sushi night"
            enterKeyHint="done"
            aria-label="Reward"
            className="h-14 w-full rounded-2xl border-2 border-black px-4 text-lg outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-black focus:ring-offset-2"
          />
        </Section>

        <Section title="Font">
          <FontPicker value={font} onChange={setFont} />
        </Section>

        <Section title="Punch holes" hint={`${holes} hole${holes === 1 ? '' : 's'}`}>
          <HoleCountPicker value={holes} onChange={setHoles} />
        </Section>

        <Section title="Punch shape">
          <PunchShapePicker value={punchShape} onChange={setPunchShape} />
        </Section>

        <Section title="Pattern">
          <PatternPicker value={pattern} bg={colors.bg} fg={colors.fg} onChange={setPattern} />
          <label className={`flex items-center gap-3 pt-2 ${pattern === 'plain' ? 'opacity-40' : ''}`}>
            <span className="text-sm font-semibold">Size</span>
            <input
              type="range"
              min={PATTERN_SCALE.min}
              max={PATTERN_SCALE.max}
              step={PATTERN_SCALE.step}
              value={patternScale}
              disabled={pattern === 'plain'}
              onChange={e => setPatternScale(Number(e.target.value))}
              aria-label="Pattern size"
              className="h-10 flex-1 accent-black"
            />
          </label>
        </Section>

        <Section title="Colors">
          <ColorwayPicker
            selectedId={colors.colorwayId}
            pattern={pattern}
            bg={colors.bg}
            fg={colors.fg}
            onPick={cw => setColors({ colorwayId: cw.id, bg: cw.bg, fg: cw.fg })}
            onCustom={() => {
              setColors(c => ({ ...c, colorwayId: undefined })) // start from the current colors
              setCustomOpen(true)
            }}
          />
        </Section>

        {editing && onDelete && (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="h-14 w-full rounded-2xl border-2 border-black font-display text-lg active:bg-black active:text-white"
          >
            Delete card
          </button>
        )}
      </form>

      {customOpen && (
        <CustomColorPicker
          bg={colors.bg}
          fg={colors.fg}
          onChange={c => setColors({ colorwayId: undefined, ...c })}
          onClose={() => setCustomOpen(false)}
        />
      )}

      {confirmDelete && onDelete && (
        <ConfirmDialog
          title="Delete this card?"
          message={`“${initial?.goal}” and its punches will be gone for good.`}
          confirmLabel="Delete"
          onConfirm={onDelete}
          onCancel={() => setConfirmDelete(false)}
        />
      )}
    </div>
  )
}
