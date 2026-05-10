import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

interface RevealProps {
  children: ReactNode
  delay?: 0 | 1 | 2 | 3
  as?: 'div' | 'section'
}

export function Reveal({ children, delay = 0, as: Tag = 'div' }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const cls = `fade-up${delay ? ` delay-${delay}` : ''}${inView ? ' in' : ''}`
  return (
    <Tag ref={ref as never} className={cls}>
      {children}
    </Tag>
  )
}
