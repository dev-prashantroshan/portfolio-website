import { useEffect, useRef } from 'react'

/**
 * One wheel "step" jumps to the next/previous section when you're at the
 * top or bottom of the current section. Long sections still scroll normally
 * until their end, then the next gesture moves on.
 */
export function useSectionWheelSnap(sectionIds) {
  const lockUntilRef = useRef(0)

  useEffect(() => {
    const getSections = () =>
      sectionIds.map((id) => document.getElementById(id)).filter(Boolean)

    const onWheel = (e) => {
      const now = performance.now()
      if (now < lockUntilRef.current) {
        e.preventDefault()
        return
      }

      const sections = getSections()
      if (sections.length < 2) return

      const delta = e.deltaY
      if (Math.abs(delta) < 2) return

      let idx = 0
      let bestVis = 0
      for (let i = 0; i < sections.length; i++) {
        const r = sections[i].getBoundingClientRect()
        const vis = Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0))
        if (vis > bestVis) {
          bestVis = vis
          idx = i
        }
      }

      const r = sections[idx].getBoundingClientRect()
      const eps = 28
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const lockMs = reduceMotion ? 90 : 650

      if (delta > 0) {
        const moreBelowInsideSection = r.bottom > window.innerHeight + eps
        if (moreBelowInsideSection) return
        if (idx < sections.length - 1) {
          e.preventDefault()
          sections[idx + 1].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
          lockUntilRef.current = now + lockMs
        }
      } else {
        const moreAboveInsideSection = r.top < -eps
        if (moreAboveInsideSection) return
        if (idx > 0) {
          e.preventDefault()
          sections[idx - 1].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
          lockUntilRef.current = now + lockMs
        }
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [sectionIds])
}
