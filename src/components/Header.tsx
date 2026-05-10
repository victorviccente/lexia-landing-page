import type { Theme } from '../hooks/useTheme'

interface HeaderProps {
  stuck: boolean
  theme: Theme
  onToggleTheme: () => void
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

export function Header({ stuck, theme, onToggleTheme }: HeaderProps) {
  return (
    <div className={`sticky-shell${stuck ? ' is-stuck' : ''}`}>
      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <div className="meta mono">
          <div className="l">
            <span>
              <span className="dot" />
              SISTEMAS OPERANDO · 99,7% UPTIME
            </span>
            <span className="muted">São Paulo · 09 Mai 2026</span>
          </div>
          <div className="r">
            <span className="muted">Edição BR · Vol. I · Nº 04</span>
            <span>PT&#8209;BR / EN</span>
          </div>
        </div>

        <header className="mast">
          <nav className="nav">
            <a href="#produto">Produto</a>
            <a href="#arquitetura">Arquitetura</a>
            <a href="#planos">Planos</a>
            <a href="#fluxo">Como funciona</a>
          </nav>
          <div className="brand">
            Lexia AI<sup>BR</sup>
          </div>
          <div className="nav right">
            <a href="#login" style={{ fontStyle: 'normal' }}>
              Entrar
            </a>
            <button className="pill solid" type="button">
              Começar análise &rarr;
            </button>
            <button
              className="theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
              title={theme === 'light' ? 'Modo escuro' : 'Modo claro'}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
          </div>
        </header>

        <div className="subhead mono" style={{ fontStyle: 'normal' }}>
          <span>&ldquo;A tribuna da inteligência jurídica brasileira&rdquo;</span>
          <span className="muted">Análise · Jurisprudência · Conformidade · Minutas</span>
          <span>R$ 0,00 · gratuito para começar</span>
        </div>
      </div>
    </div>
  )
}
