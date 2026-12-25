import type { Colorway, ColorwayGroup } from '../types'

// Each tuple is [name, pattern color, background color] — "X on Y" means X is the pattern, Y the background.
type Row = [name: string, fg: string, bg: string]

const group = (label: string, rows: Row[]): ColorwayGroup => ({
  label,
  colorways: rows.map(([name, fg, bg]) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name,
    fg,
    bg,
  })),
})

export const COLORWAY_GROUPS: ColorwayGroup[] = [
  group('Y2K pinks & browns', [
    ['Strawberry Latte', '#F8C8DC', '#8B6A55'],
    ['Mocha Bubblegum', '#FF4FA3', '#4E2A1E'],
    ['Cocoa Kiss', '#5C3317', '#F6D3D6'],
    ['Juicy', '#FF8FC7', '#3B2219'],
    ['Lip Gloss', '#E8869E', '#C68E5A'],
    ['Pink Champagne', '#FBE1E6', '#B08463'],
  ]),
  group('Funky & Y2K', [
    ['Butterfly Clip', '#C8A2E8', '#9BD33B'],
    ['Tamagotchi', '#5FE3D6', '#FF3EA5'],
    ['Gel Pen', '#8A3FD1', '#3FD6C8'],
    ['Lava Lamp', '#FF8A1F', '#D6168B'],
    ['Disco Ball', '#D9D9E3', '#7A1FE0'],
    ['Doll Party', '#FF4FA3', '#30D5C8'],
    ['Highlighter', '#F4FF3A', '#111111'],
    ['Flip Phone', '#C9CCD3', '#F8C8DC'],
    ['Slushie', '#2E6BFF', '#D2122E'],
    ['Glitter Jelly', '#FFB3D9', '#C9B6F2'],
    ['Sour Candy', '#B6FF3B', '#1F5BFF'],
    ['Vaporwave', '#FF4FC1', '#3EE8F2'],
    ['Arcade', '#39FF6A', '#2A0F4F'],
    ['Groovy', '#E1AD21', '#C1531B'],
    ['Shag Carpet', '#DAA520', '#6B7C2A'],
    ['Mood Ring', '#1FA8A0', '#6A2FB5'],
    ['Cyber', '#B6FF3B', '#333438'],
    ['Bubble Tea', '#C9A27E', '#C8A2E8'],
  ]),
  group('Greens', [
    ['Matcha', '#F5F0DC', '#9CAF88'],
    ['Pistachio', '#F6C1CC', '#B7CF8C'],
    ['Mint Chip', '#5C3317', '#BDF0D6'],
    ['Forest', '#F5F0DC', '#1F3D2B'],
    ['Olive Martini', '#F6E7A1', '#708238'],
    ['Clover', '#FFFFFF', '#2BA84A'],
    ['Lime Soda', '#FF4FA3', '#A8E63C'],
    ['Eucalyptus', '#7C98B3', '#CFDCC8'],
    ['Jade', '#D4AF37', '#00A36C'],
    ['Moss & Terracotta', '#D0703F', '#6B7A3A'],
  ]),
  group('Blues', [
    ['Ocean', '#FFFFFF', '#0F7C80'],
    ['Midnight', '#D4AF37', '#14213D'],
    ['Denim', '#FFFFFF', '#6F8FAF'],
    ['Blueberry Milk', '#9FA8F0', '#FBF5E6'],
    ['Cloud', '#A9D3F5', '#FFFFFF'],
    ['Aqua Y2K', '#B8BEC6', '#6FE0E0'],
  ]),
  group('Purples', [
    ['Sunset', '#FF8A3D', '#C9B6F2'],
    ['Grape Soda', '#C8A2E8', '#3E1A6B'],
    ['Lavender Haze', '#FFFFFF', '#C3B1E1'],
    ['Plum', '#F6D3D6', '#5E2750'],
  ]),
  group('Warm & bright', [
    ['Cherry', '#D2122E', '#F6D3D6'],
    ['Lemonade', '#FFE45C', '#8EC9F0'],
    ['Creamsicle', '#FF9F45', '#FFF4E0'],
    ['Peach Fuzz', '#FF7A6B', '#FFD3B5'],
    ['Honey', '#E59A12', '#FBEBA0'],
    ['Tomato Girl', '#D7352B', '#FAF3E3'],
    ['Watermelon', '#FF6B8B', '#3FA34D'],
  ]),
  group('Neutrals & classics', [
    ['Classic', '#111111', '#C8A27A'],
    ['Monochrome', '#111111', '#FFFFFF'],
    ['Ink', '#FFFFFF', '#111111'],
    ['Oatmeal', '#7A5230', '#E9DFCC'],
    ['Espresso Cream', '#F5EBDD', '#3B2219'],
    ['Chrome', '#C9CCD3', '#333438'],
  ]),
]

export const ALL_COLORWAYS: Colorway[] = COLORWAY_GROUPS.flatMap(g => g.colorways)

export const findColorway = (id?: string) => ALL_COLORWAYS.find(c => c.id === id)
