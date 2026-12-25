import { useLayoutEffect, useRef, useState } from 'react'

/**
 * Shrinks its child to fit within `maxHeight` (keeps the live preview small
 * enough for big 50-hole cards). Uses a ResizeObserver to re-measure whenever
 * the card's real size changes.
 */
export default function FitPreview({ maxHeight, children }: { maxHeight: number; children: React.ReactNode }) {
  const inner = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)

  useLayoutEffect(() => {
    const el = inner.current
    if (!el) return
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const scale = height > maxHeight ? maxHeight / height : 1
  return (
    // CSS transforms don't change layout size, so we set the outer height ourselves.
    <div style={{ height: height ? height * scale : undefined }}>
      <div ref={inner} style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
        {children}
      </div>
    </div>
  )
}
