import { useEffect, useRef, useState } from 'react'

interface Options {
  start?: number
  end: number
  duration?: number
  active: boolean
  decimals?: number
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

export function useCountUp({ start = 0, end, duration = 1400, active, decimals = 0 }: Options) {
  const [value, setValue] = useState(start)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!active || startedRef.current) return
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(end)
      return
    }
    startedRef.current = true
    let frame = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const elapsed = now - t0
      const p = Math.min(1, elapsed / duration)
      const eased = easeOutCubic(p)
      const next = start + (end - start) * eased
      setValue(decimals > 0 ? Number(next.toFixed(decimals)) : Math.round(next))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, start, end, duration, decimals])

  return value
}
