import { useEffect, useState } from 'react'

export function useTypewriter(text, speedMs = 42, startDelayMs = 600) {
  const [display, setDisplay] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!text) {
      setDone(true)
      return undefined
    }

    const timeouts = []
    const clearAll = () => timeouts.forEach((t) => window.clearTimeout(t))

    setDisplay('')
    setDone(false)

    let i = 0
    const schedule = (fn, ms) => {
      const id = window.setTimeout(fn, ms)
      timeouts.push(id)
      return id
    }

    schedule(() => {
      const tick = () => {
        i += 1
        setDisplay(text.slice(0, i))
        if (i >= text.length) {
          setDone(true)
          return
        }
        schedule(tick, speedMs)
      }
      tick()
    }, startDelayMs)

    return clearAll
  }, [text, speedMs, startDelayMs])

  return { display, done }
}
