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

/**
 * Pick the card color that shows up best against white (used for the punch mark
 * inside a white hole). Falls back to near-black if neither card color is dark enough.
 */
export function accentOnWhite(fg: string, bg: string): string {
  const best = contrast(fg, '#ffffff') >= contrast(bg, '#ffffff') ? fg : bg
  return contrast(best, '#ffffff') >= 2.2 ? best : '#111111'
}
