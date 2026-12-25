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
