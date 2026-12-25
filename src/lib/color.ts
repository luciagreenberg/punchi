// Small color helpers. Contrast math follows the WCAG definition of
// "relative luminance" — the same formula accessibility checkers use.

export function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace('#', '')
  if (h.length === 3) h = h.split('').map(c => c + c).join('')
  const n = parseInt(h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/** 0 = black, 1 = white, weighted by how bright each channel looks to the eye. */
export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map(v => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Contrast ratio between two colors: 1 (identical) … 21 (black on white). */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Black or white — whichever reads better on top of `bg`. */
export function inkOn(bg: string): string {
  return contrast('#111111', bg) >= contrast('#ffffff', bg) ? '#111111' : '#ffffff'
}

/** Color for the twinkles: the card's pattern color if it stands out from the background, else black/white. */
export function glintColor(fg: string, bg: string): string {
  return contrast(fg, bg) >= 1.8 ? fg : inkOn(bg)
}

// ---------- HSV (hue, saturation, value) ----------
// The custom picker works in HSV because it maps directly onto the controls:
// hue = the rainbow slider (0–360°), saturation = left→right in the square (0–1),
// value = top→bottom in the square (1 = bright, 0 = black).

export type HSV = { h: number; s: number; v: number }

export function hexToHsv(hex: string): HSV {
  const [r, g, b] = hexToRgb(hex).map(c => c / 255)
  const max = Math.max(r, g, b)
  const d = max - Math.min(r, g, b)
  let h = 0
  if (d) {
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h = (h * 60 + 360) % 360
  }
  return { h, s: max ? d / max : 0, v: max }
}

export function hsvToHex({ h, s, v }: HSV): string {
  const f = (n: number) => {
    const k = (n + h / 60) % 6
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1))
  }
  return '#' + [f(5), f(3), f(1)].map(c => Math.round(c * 255).toString(16).padStart(2, '0')).join('').toUpperCase()
}

/** Accepts "f8c", "#F8C8DC", "f8c8dc" … returns "#F8C8DC", or null if it isn't a valid hex color. */
export function normalizeHex(input: string): string | null {
  let h = input.trim().replace(/^#/, '')
  if (/^[0-9a-f]{3}$/i.test(h)) h = h.split('').map(c => c + c).join('')
  return /^[0-9a-f]{6}$/i.test(h) ? '#' + h.toUpperCase() : null
}
