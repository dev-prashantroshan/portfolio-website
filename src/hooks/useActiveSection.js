import { useEffect, useState } from 'react'

export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0] ?? 'hero')

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return undefined

    const heroEl = document.getElementById('hero')

    const pickFromScroll = () => {
      if (heroEl && window.scrollY < 120) {
        setActiveId('hero')
        return true
      }
      return false
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (pickFromScroll()) return

        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        root: null,
        rootMargin: '-18% 0px -52% 0px',
        threshold: [0, 0.12, 0.3, 0.5],
      },
    )

    const onScroll = () => {
      pickFromScroll()
    }

    elements.forEach((el) => observer.observe(el))
    window.addEventListener('scroll', onScroll, { passive: true })
    pickFromScroll()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [ids])

  return activeId
}
