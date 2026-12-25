import { FONT_GROUPS, faceStyle, type FontId } from '../../data/fonts'

/** Fonts grouped by style; each row scrolls sideways. Every option is drawn in its own font. */
export default function FontPicker({ value, onChange }: { value: FontId; onChange: (id: FontId) => void }) {
  return (
    <div className="space-y-4">
      {FONT_GROUPS.map(group => (
        <div key={group.label}>
          <h4 className="mb-2 text-xs font-bold tracking-wider text-neutral-500 uppercase">{group.label}</h4>
          <div className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pt-1 pb-2 [scrollbar-width:none]">
            {group.fonts.map(font => {
              const selected = font.id === value
              return (
                <button
                  key={font.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onChange(font.id)}
                  className={`flex h-[84px] w-[104px] shrink-0 snap-start flex-col items-center justify-center rounded-2xl border-2 border-black px-1 ${
                    selected ? 'bg-black text-white' : 'bg-white active:bg-neutral-100'
                  }`}
                >
                  <span className="leading-none" style={faceStyle(font, font.display, 1.9)}>
                    Aa
                  </span>
                  <span className="mt-1.5 block max-w-full truncate leading-tight" style={faceStyle(font, font.body, 0.8)}>
                    {font.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
