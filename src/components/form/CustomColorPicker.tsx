import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { hexToHsv, hsvToHex, normalizeHex, type HSV } from '../../lib/color'

type Target = 'bg' | 'fg'
type Props = {
  bg: string
  fg: string
  onChange: (colors: { bg: string; fg: string }) => void
  onClose: () => void
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))

/**
 * Bottom sheet for picking custom colors. Edits apply live, so the card preview
 * at the top of the form updates as you drag.
 */
export default function CustomColorPicker({ bg, fg, onChange, onClose }: Props) {
  const [target, setTarget] = useState<Target>('bg')
  const current = target === 'bg' ? bg : fg

  // We keep HSV in state (not just hex) so the hue doesn't jump back to red
  // when you drag into the gray/black corners, where hue can't be read from hex.
  const [hsv, setHsv] = useState<HSV>(() => hexToHsv(current))
  const [hexText, setHexText] = useState(current)

  // When switching between Background/Pattern, load that color.
  const switchTo = (t: Target) => {
    const hex = t === 'bg' ? bg : fg
    setTarget(t)
    setHsv(hexToHsv(hex))
    setHexText(hex)
  }

  const apply = (hex: string, next: HSV = hexToHsv(hex)) => {
    setHsv(next)
    setHexText(hex)
    onChange(target === 'bg' ? { bg: hex, fg } : { bg, fg: hex })
  }
  const applyHsv = (next: HSV) => apply(hsvToHex(next), next)

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <>
      {/* Invisible backdrop: tap outside to close, without hiding the preview */}
      <div className="fixed inset-0 z-[55]" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-label="Custom colors"
        className="fixed inset-x-0 bottom-0 z-[56] mx-auto max-w-md rounded-t-3xl border-2 border-b-0 border-black bg-white px-4 pt-3 shadow-[0_-6px_24px_rgba(0,0,0,0.15)]"
        style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
      >
        <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-neutral-300" aria-hidden />
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-medium">Custom colors</h3>
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-xl border-2 border-black bg-black px-4 font-display text-white active:opacity-80"
          >
            Done
          </button>
        </div>

        {/* Background / Pattern tabs, each showing its current color */}
        <div className="mt-2 grid grid-cols-[1fr_1fr_auto] gap-2">
          {(['bg', 'fg'] as const).map(t => (
            <button
              key={t}
              type="button"
              aria-pressed={target === t}
              onClick={() => switchTo(t)}
              className={`flex h-12 items-center gap-2 rounded-2xl border-2 border-black px-3 font-semibold ${
                target === t ? 'bg-black text-white' : 'bg-white'
              }`}
            >
              <span
                className="h-6 w-6 shrink-0 rounded-full border-2 border-black ring-2 ring-white"
                style={{ background: t === 'bg' ? bg : fg }}
              />
              {t === 'bg' ? 'Background' : 'Pattern'}
            </button>
          ))}
          <button
            type="button"
            aria-label="Swap background and pattern colors"
            onClick={() => {
              onChange({ bg: fg, fg: bg })
              const hex = target === 'bg' ? fg : bg
              setHsv(hexToHsv(hex))
              setHexText(hex)
            }}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-black active:bg-black active:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3" />
            </svg>
          </button>
        </div>

        <SpectrumSquare hsv={hsv} onChange={applyHsv} />
        <HueSlider hue={hsv.h} onChange={h => applyHsv({ ...hsv, h })} />

        <label className="mt-3 flex items-center gap-3">
          <span className="text-sm font-semibold">Hex</span>
          <span className="flex h-12 flex-1 items-center rounded-2xl border-2 border-black px-3 focus-within:ring-2 focus-within:ring-black focus-within:ring-offset-2">
            <span className="h-6 w-6 shrink-0 rounded-md border-2 border-black" style={{ background: current }} />
            <input
              value={hexText}
              onChange={e => {
                setHexText(e.target.value)
                const hex = normalizeHex(e.target.value)
                if (hex && e.target.value.replace('#', '').length === 6) apply(hex)
              }}
              onBlur={() => {
                const hex = normalizeHex(hexText)
                if (hex) apply(hex)
                else setHexText(current) // invalid → put the real color back
              }}
              maxLength={7}
              spellCheck={false}
              autoCapitalize="characters"
              autoComplete="off"
              enterKeyHint="done"
              aria-label="Hex color code"
              className="ml-3 w-full min-w-0 bg-transparent font-mono text-lg uppercase outline-none"
            />
          </span>
        </label>
      </div>
    </>
  )
}

/**
 * Calls `onMove` with the pointer's position inside the element (0–1 on each axis)
 * while a finger/mouse is pressed down — including when it slides outside the element.
 */
function useDrag(onMove: (x: number, y: number) => void) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = ref.current!.getBoundingClientRect()
    onMove(clamp01((e.clientX - r.left) / r.width), clamp01((e.clientY - r.top) / r.height))
  }
  return {
    ref,
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId) // keep getting moves while dragging
      move(e)
    },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e)
    },
  }
}

/** Saturation (left → right) and brightness (top → bottom) for the current hue. */
function SpectrumSquare({ hsv, onChange }: { hsv: HSV; onChange: (hsv: HSV) => void }) {
  const drag = useDrag((x, y) => onChange({ h: hsv.h, s: x, v: 1 - y }))
  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 0.1 : 0.02
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }
    const m = moves[e.key]
    if (!m) return
    e.preventDefault()
    onChange({ h: hsv.h, s: clamp01(hsv.s + m[0]), v: clamp01(hsv.v + m[1]) })
  }
  return (
    <div
      {...drag}
      role="slider"
      tabIndex={0}
      aria-label="Saturation and brightness"
      aria-valuetext={`Saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`}
      onKeyDown={onKeyDown}
      className="relative mt-3 h-[min(170px,20vh)] cursor-crosshair touch-none rounded-2xl border-2 border-black outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
      style={{
        // Pure hue underneath, fading to white on the left and to black at the bottom
        background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${hsv.h} 100% 50%)`,
      }}
    >
      <Thumb x={hsv.s} y={1 - hsv.v} color={hsvToHex(hsv)} />
    </div>
  )
}

function HueSlider({ hue, onChange }: { hue: number; onChange: (h: number) => void }) {
  const drag = useDrag(x => onChange(Math.min(359.9, x * 360)))
  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 20 : 4
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onChange(Math.max(0, hue - step))
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onChange(Math.min(359.9, hue + step))
    else return
    e.preventDefault()
  }
  return (
    <div
      {...drag}
      role="slider"
      tabIndex={0}
      aria-label="Hue"
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={Math.round(hue)}
      onKeyDown={onKeyDown}
      className="relative mt-3 h-9 cursor-pointer touch-none rounded-full border-2 border-black outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
      style={{
        background:
          'linear-gradient(to right, hsl(0 100% 50%), hsl(60 100% 50%), hsl(120 100% 50%), hsl(180 100% 50%), hsl(240 100% 50%), hsl(300 100% 50%), hsl(360 100% 50%))',
      }}
    >
      <Thumb x={hue / 360} y={0.5} color={`hsl(${hue} 100% 50%)`} inset />
    </div>
  )
}

/** The draggable circle. `inset` keeps it inside the hue bar's rounded ends. */
function Thumb({ x, y, color, inset }: { x: number; y: number; color: string; inset?: boolean }) {
  const left = inset ? `calc(14px + ${x} * (100% - 28px))` : `${x * 100}%`
  return (
    <span
      className="pointer-events-none absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white shadow-[0_0_0_2px_#000,0_2px_6px_rgba(0,0,0,0.4)]"
      style={{ left, top: `${y * 100}%`, background: color }}
    />
  )
}
