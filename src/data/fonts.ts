// Every font a card can use. Each card stores one of these ids.
// `display` is used for the goal + count, `body` for the reward line.

export type FontId =
  | 'fredoka' | 'dynapuff' | 'baloo' | 'sniglet' | 'comfortaa' | 'quicksand' | 'grandstander' | 'chewy' | 'varela'
  | 'gaegu' | 'mali' | 'fuzzy' | 'shantell'
  | 'tinos' | 'baskerville' | 'garamond' | 'cormorant' | 'lora'
  | 'playfair' | 'bodoni' | 'dmserif' | 'gloock' | 'instrument' | 'youngserif' | 'fraunces'

type Face = { family: string; weight: number }

export type CardFont = {
  id: FontId
  label: string
  display: Face // goal + "7 / 10"
  body: Face // reward text
  strong: number // weight of the word "Reward:"
  /** Some fonts look smaller than others at the same size; this evens them out. */
  size: number
  /** Extra CSS for variable fonts (e.g. Fraunces' soft, wonky style). */
  variation?: string
}

const f = (
  id: FontId,
  label: string,
  display: [string, number],
  body: [string, number],
  strong: number,
  size = 1,
  variation?: string,
): CardFont => ({
  id,
  label,
  display: { family: display[0], weight: display[1] },
  body: { family: body[0], weight: body[1] },
  strong,
  size,
  variation,
})

export const FONT_GROUPS: { label: string; fonts: CardFont[] }[] = [
  {
    label: 'Cute & round',
    fonts: [
      f('fredoka', 'Fredoka', ['Fredoka Variable', 500], ['Nunito Variable', 500], 800),
      f('dynapuff', 'DynaPuff', ['DynaPuff', 500], ['DynaPuff', 400], 600),
      f('baloo', 'Baloo 2', ['Baloo 2', 700], ['Baloo 2', 500], 800),
      f('sniglet', 'Sniglet', ['Sniglet', 800], ['Sniglet', 400], 800),
      f('comfortaa', 'Comfortaa', ['Comfortaa', 700], ['Comfortaa', 500], 700),
      f('quicksand', 'Quicksand', ['Quicksand', 700], ['Quicksand', 500], 700),
      f('grandstander', 'Grandstander', ['Grandstander', 700], ['Grandstander', 500], 800),
      f('chewy', 'Chewy', ['Chewy', 400], ['Chewy', 400], 400, 1.05),
      f('varela', 'Varela Round', ['Varela Round', 400], ['Varela Round', 400], 400),
    ],
  },
  {
    label: 'Handwritten',
    fonts: [
      f('gaegu', 'Gaegu', ['Gaegu', 700], ['Gaegu', 400], 700, 1.25),
      f('mali', 'Mali', ['Mali', 600], ['Mali', 500], 700),
      f('fuzzy', 'Fuzzy Bubbles', ['Fuzzy Bubbles', 700], ['Fuzzy Bubbles', 400], 700, 0.95),
      f('shantell', 'Shantell Sans', ['Shantell Sans', 600], ['Shantell Sans', 500], 700),
    ],
  },
  {
    label: 'Classic serif',
    fonts: [
      f('tinos', 'Tinos', ['Tinos', 700], ['Tinos', 400], 700),
      f('baskerville', 'Baskerville', ['Libre Baskerville', 700], ['Libre Baskerville', 400], 700),
      f('garamond', 'EB Garamond', ['EB Garamond', 600], ['EB Garamond', 500], 700, 1.1),
      f('cormorant', 'Cormorant', ['Cormorant Garamond', 700], ['Cormorant Garamond', 600], 700, 1.2),
      f('lora', 'Lora', ['Lora', 600], ['Lora', 400], 700),
    ],
  },
  {
    label: 'Fashion & display',
    fonts: [
      f('playfair', 'Playfair', ['Playfair Display', 700], ['Playfair Display', 400], 700),
      f('bodoni', 'Bodoni', ['Bodoni Moda', 700], ['Bodoni Moda', 500], 800),
      f('dmserif', 'DM Serif', ['DM Serif Display', 400], ['Lora', 400], 700),
      f('gloock', 'Gloock', ['Gloock', 400], ['Lora', 400], 700),
      f('instrument', 'Instrument', ['Instrument Serif', 400], ['Lora', 400], 700, 1.2),
      f('youngserif', 'Young Serif', ['Young Serif', 400], ['Lora', 400], 700),
      f('fraunces', 'Fraunces', ['Fraunces Variable', 700], ['Fraunces Variable', 400], 700, 1, "'SOFT' 100, 'WONK' 1"),
    ],
  },
]

export const ALL_FONTS = FONT_GROUPS.flatMap(g => g.fonts)
export const DEFAULT_FONT: FontId = 'fredoka'

export const findFont = (id?: string): CardFont => ALL_FONTS.find(x => x.id === id) ?? ALL_FONTS[0]

/** Inline style for a piece of card text in the given face, at `rem` size (before evening out). */
export const faceStyle = (font: CardFont, face: Face, rem: number): React.CSSProperties => ({
  fontFamily: `'${face.family}', ui-rounded, system-ui, sans-serif`,
  fontWeight: face.weight,
  fontSize: `${rem * (face.family === font.display.family ? font.size : 1)}rem`,
  fontVariationSettings: font.variation,
})
