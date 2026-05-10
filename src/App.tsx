import { useTheme } from './hooks/useTheme'
import { useScrollProgress } from './hooks/useScrollProgress'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { ProblemStats } from './components/ProblemStats'
import { PullQuote } from './components/PullQuote'
import { Features } from './components/Features'
import { Architecture } from './components/Architecture'
import { Testimonials } from './components/Testimonials'
import { Pricing } from './components/Pricing'
import { HowItWorks } from './components/HowItWorks'
import { Metrics } from './components/Metrics'
import { FAQ } from './components/FAQ'
import { CTA } from './components/CTA'
import { Footer } from './components/Footer'
import { Reveal } from './components/Reveal'

export function App() {
  const { theme, toggle } = useTheme()
  const { progress, stuck } = useScrollProgress()

  return (
    <>
      <div
        className="progress-bar"
        style={{ width: '100%', transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <Header stuck={stuck} theme={theme} onToggleTheme={toggle} />

      <Hero />
      <Marquee />

      <Reveal>
        <ProblemStats />
      </Reveal>

      <Reveal>
        <PullQuote />
      </Reveal>

      <Reveal>
        <Features />
      </Reveal>

      <Reveal>
        <Architecture />
      </Reveal>

      <Reveal>
        <Testimonials />
      </Reveal>

      <Reveal>
        <Pricing />
      </Reveal>

      <Reveal>
        <HowItWorks />
      </Reveal>

      <Reveal>
        <Metrics />
      </Reveal>

      <Reveal>
        <FAQ />
      </Reveal>

      <CTA />
      <Footer />
    </>
  )
}
