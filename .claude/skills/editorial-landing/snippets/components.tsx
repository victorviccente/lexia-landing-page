/**
 * Editorial Landing — reusable components
 *
 * Drop into `src/components/*.tsx`. Imports assume hooks live at `../hooks/`
 * and `global.css` (from snippets/) is imported in main.tsx.
 *
 * The section-specific components (Hero, Pricing, Features, etc.) are NOT
 * shipped as snippets — generate them per project from references/components.md
 * with the user's actual copy. Only the truly-reusable shells are here.
 */

import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'
import type { Theme } from '../hooks/useTheme'

// =========================================================================
// <Reveal> — fade-up wrapper using IntersectionObserver
// =========================================================================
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

// =========================================================================
// <ProgressBar> — fixed scroll progress indicator
// =========================================================================
export function ProgressBar({ progress }: { progress: number }) {
  return (
    <div
      className="progress-bar"
      style={{ width: '100%', transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  )
}

// =========================================================================
// <Header> — sticky three-tier masthead with theme toggle
// =========================================================================
interface HeaderProps {
  stuck: boolean
  theme: Theme
  onToggleTheme: () => void
  brand?: string
  brandSup?: string
  navLinks?: { label: string; href: string }[]
  signInLabel?: string
  ctaLabel?: string
  metaLeft?: ReactNode
  metaRight?: ReactNode
  subhead?: { quote: string; tags: string; price: string }
}

const SunIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
)

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
)

const DEFAULT_NAV = [
  { label: 'Produto', href: '#produto' },
  { label: 'Arquitetura', href: '#arquitetura' },
  { label: 'Planos', href: '#planos' },
  { label: 'Como funciona', href: '#fluxo' },
]

export function Header({
  stuck,
  theme,
  onToggleTheme,
  brand = 'Lexia AI',
  brandSup = 'BR',
  navLinks = DEFAULT_NAV,
  signInLabel = 'Entrar',
  ctaLabel = 'Começar análise →',
  metaLeft,
  metaRight,
  subhead,
}: HeaderProps) {
  return (
    <div className={`sticky-shell${stuck ? ' is-stuck' : ''}`}>
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <div className="meta mono">
          <div className="l">
            {metaLeft ?? (
              <>
                <span>
                  <span className="dot" />
                  SISTEMAS OPERANDO · 99,7% UPTIME
                </span>
                <span className="muted">São Paulo · 09 Mai 2026</span>
              </>
            )}
          </div>
          <div className="r">
            {metaRight ?? (
              <>
                <span className="muted">Edição BR · Vol. I · Nº 04</span>
                <span>PT-BR / EN</span>
              </>
            )}
          </div>
        </div>

        <header className="mast">
          <nav className="nav">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="brand">
            {brand}
            {brandSup && <sup>{brandSup}</sup>}
          </div>
          <div className="nav right">
            <a href="#login" style={{ fontStyle: 'normal' }}>
              {signInLabel}
            </a>
            <button className="pill solid" type="button">
              {ctaLabel}
            </button>
            <button
              className="theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
          </div>
        </header>

        {subhead && (
          <div className="subhead mono" style={{ fontStyle: 'normal' }}>
            <span>{subhead.quote}</span>
            <span className="muted">{subhead.tags}</span>
            <span>{subhead.price}</span>
          </div>
        )}
      </div>
    </div>
  )
}

// =========================================================================
// <Marquee> — animated horizontal scroller for editorial slogans
// =========================================================================
export function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i}>
            {item} <span className="dot" />
          </span>
        ))}
      </div>
    </div>
  )
}

// =========================================================================
// <SectionHeader> — § label + h2 + lede grid used at the top of every section
// =========================================================================
interface SectionHeaderProps {
  label: string
  title: ReactNode
  lede: ReactNode
}

export function SectionHeader({ label, title, lede }: SectionHeaderProps) {
  return (
    <div className="sec-head">
      <div>
        <div className="label">{label}</div>
        <h2>{title}</h2>
      </div>
      <p className="lede">{lede}</p>
    </div>
  )
}

// =========================================================================
// <Pill> — newspaper-style CTA button
// =========================================================================
interface PillProps {
  variant?: 'default' | 'solid' | 'accent' | 'gold'
  children: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit'
  fullWidth?: boolean
}

export function Pill({
  variant = 'default',
  children,
  onClick,
  type = 'button',
  fullWidth,
}: PillProps) {
  const cls = ['pill', variant !== 'default' ? variant : ''].filter(Boolean).join(' ')
  return (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      style={fullWidth ? { width: '100%' } : undefined}
    >
      {children}
    </button>
  )
}

// =========================================================================
// <Stamp> — rotated rubber-stamp tag for certifications, beta tags, etc.
// =========================================================================
interface StampProps {
  children: ReactNode
  rotate?: number
  variant?: 'accent' | 'ink'
}

export function Stamp({ children, rotate = -2, variant = 'accent' }: StampProps) {
  const style: React.CSSProperties = {
    transform: `rotate(${rotate}deg)`,
    ...(variant === 'ink'
      ? { color: 'var(--ink)', borderColor: 'var(--ink)' }
      : null),
  }
  return (
    <span className="stamp" style={style}>
      {children}
    </span>
  )
}
