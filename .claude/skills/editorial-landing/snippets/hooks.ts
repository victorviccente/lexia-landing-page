/**
 * Editorial Landing — reusable hooks
 *
 * Drop these into a React + TypeScript project as `src/hooks/*.ts`.
 * No external dependencies. Compatible with React 18+ and React 19.
 */

// =========================================================================
// useTheme — light/dark toggle with localStorage persistence
// =========================================================================
import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'lexia-theme'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem(STORAGE_KEY) as Theme | null
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const toggle = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return { theme, toggle }
}

// =========================================================================
// useScrollProgress — scrollY/maxScroll ratio + stuck flag for sticky headers
// =========================================================================
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const doc = document.documentElement
        const max = doc.scrollHeight - doc.clientHeight
        const y = window.scrollY
        setProgress(max > 0 ? Math.min(1, y / max) : 0)
        setStuck(y > 80)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return { progress, stuck }
}

// =========================================================================
// useInView — IntersectionObserver, fires once and unobserves
// =========================================================================
import { useRef } from 'react'

export function useInView<T extends Element = HTMLDivElement>(
  options: IntersectionObserverInit = { threshold: 0.18, rootMargin: '0px 0px -10% 0px' },
) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.unobserve(entry.target)
        }
      })
    }, options)
    obs.observe(el)
    return () => obs.disconnect()
  }, [options])

  return { ref, inView }
}

// =========================================================================
// useCountUp — eased number animation, respects prefers-reduced-motion
// =========================================================================
interface CountUpOptions {
  start?: number
  end: number
  duration?: number
  active: boolean
  decimals?: number
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

export function useCountUp({
  start = 0,
  end,
  duration = 1400,
  active,
  decimals = 0,
}: CountUpOptions) {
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
