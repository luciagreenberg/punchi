import { useEffect } from 'react'

/** While a full-screen sheet is open, stop the page behind it from scrolling. */
export function useBodyScrollLock() {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])
}
