import { useEffect, useState } from 'react'

/**
 * Tracks the vertical scroll progress of the page as a value from 0 to 1.
 * Also exposes whether the user has scrolled past a given threshold (default 40px),
 * useful for toggling a "scrolled" navbar state.
 */
export default function useScrollProgress(threshold = 40) {
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let ticking = false

    const update = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? scrollTop / docHeight : 0
      setProgress(Math.min(1, Math.max(0, ratio)))
      setScrolled(scrollTop > threshold)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return { progress, scrolled }
}
