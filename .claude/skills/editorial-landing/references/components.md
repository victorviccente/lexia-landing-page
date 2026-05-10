# Components — Section by Section

Each section has a defined skeleton. The structure rarely changes between projects; only the copy and data do. Components are listed in the order they appear on the canonical page.

---

## 1. Header (sticky shell)

A three-tier masthead inspired by newspaper front pages:

```
┌─────────────────────────────────────────────────────────────────┐
│ ● SISTEMAS OPERANDO · 99,7%      Edição BR · Vol. I · Nº 04   │  meta
├─────────────────────────────────────────────────────────────────┤
│  Produto  Solução      Lexia AI^BR        Entrar  [Começar →] │  masthead
├─────────────────────────────────────────────────────────────────┤
│ "A tribuna da inteligência…"   Análise · Jurisprudência · …   │  subhead
└─────────────────────────────────────────────────────────────────┘
```

- `.sticky-shell` wraps everything; `is-stuck` class added when `scrollY > 80`.
- `.meta` is mono uppercase, has the pulsing oxblood `.dot` for status.
- `.mast` is a 3-column grid `1fr auto 1fr` — left nav, centered brand, right nav with theme toggle.
- Brand is `Instrument Serif` 54px with `<sup>BR</sup>` in mono uppercase 10px.
- `.subhead` has `border-bottom: 3px double var(--rule)` — the only place this rule weight appears outside the footer.

Theme toggle: 38px circle with sun/moon SVG icon. Rotates 15° on hover.

---

## 2. Hero

Two-column grid (`7fr 5fr`):

**Left column:**
- Kicker row: `.kicker` with mono label, horizontal line filling the remaining space, then a rotated `.stamp`
- Headline: `<h1 class="headline">` with one italic accent word in oxblood and one `.small-cap` word for variation
- Deck: `<p class="deck">` with a 84px `Instrument Serif` drop-cap floated left
- CTA row: `.hero-ct` with a primary `.pill.accent` and secondary `.pill`, plus muted mono microcopy
- Byline: 36px circular avatar with a single letter, then trust copy (LGPD/zero-retention)

**Right column — Specimen card:**
- `.specimen` background `var(--paper-2)`, border 1px, double inner border via `::before` inset 6px
- `.spec-head` with mono tag (ink background) and process number
- `.spec-doc` simulates the actual analysis output:
  - Centered uppercase title (Instrument Serif 18px)
  - Centered mono subtitle (page count, time, score)
  - Body paragraphs with bolded clause numbers
  - Highlighted clauses: `.clause.high` (oxblood border + tint) and `.clause.med` (gold border + tint), each with a positioned `.badge`
- `.spec-foot` 3-column grid with mono labels and Instrument Serif numbers (one in `--accent`)

Hover: lift + slight rotation `(-0.3deg)`.

---

## 3. Marquee

Single horizontal strip between hero and problem section:

- `.marquee` border-top + border-bottom in `--rule`, background `--paper-2`
- `.marquee-track` flex with 64px gap, `animation: scroll 40s linear infinite`
- Items separated by 6px oxblood `.dot`
- Duplicate the items array (`[...ITEMS, ...ITEMS]`) so the loop is seamless
- `aria-hidden="true"` — purely decorative

Items are short editorial slogans: "Lex et Intellegentia", "Direito Brasileiro", "STF · STJ · TRT · TJSP", etc.

---

## 4. Problem stats (dark band)

The first major section in the canonical page. Inverts to a dark band for contrast.

- `<section class="problem">` with `background: #15110D`, `color: #F2ECDF`
- `.sec-head` with label, h2, and lede (label and h2 italic-em recolored to gold-bright)
- `.stats` 4-column grid; each `.stat` has:
  - `.num` — Instrument Serif 88px with one `<em>` italicized in gold
  - `.lbl` — mono uppercase 10.5px in muted parchment
  - `<p>` — 15px / line-height 1.5 in 82% parchment opacity

Stats animate via `useCountUp` when the `.stats` container enters viewport. Hover overlay: `::before` height grows from 0 to 100% with a subtle gold gradient.

Use real numbers: 1.4M advogados, +340% adoption, −70% cost, R$ 12.4bi TAM (those are the canonical Lexia numbers — change them to fit the project).

---

## 5. Pull-quote

A dedicated section, no other content. Massive serif quote centered, oversized parchment quotes in the corners.

```html
<div class="pull">
  <span class="corner tl">"</span>
  <span class="corner br">"</span>
  <div class="wrap">
    <blockquote>
      A Lexia <em>amplifica</em> o advogado.<br/>
      Não o substitui.
    </blockquote>
    <div class="credit">— Princípio fundacional · Manifesto, 2026</div>
  </div>
</div>
```

`.corner` are 160px Instrument Serif glyphs in `--paper-3` color, positioned absolutely at top-left and bottom-right (the BR one rotated 180°). `<blockquote>` is `clamp(40px, 5vw, 72px)`, max-width `22ch`, centered.

---

## 6. Features grid (12-column rhythm)

Five cells with mixed spans to create variety:

| Span 8 (dark) | Span 4 |
| Span 4 | Span 4 | Span 4 |
| Span 12 |

- `.features-grid` is the container (border-top + border-left).
- Each `.ft` cell has: `.num` (mono oxblood label like "F-01 / Análise"), `<h3>` (Instrument Serif 34px with italic accent), `<p>` (16px Newsreader 42ch max), then a `.vis` block with the visual gadget pinned to bottom via `margin-top:auto`.
- `.ft.dark` reverses to ink background. Useful for the largest cell to anchor the grid.

Visual gadgets you can mount inside `.vis`:
- `.clause-stack` — stack of mono rows with status pip (high/med/low colored dots), text, and right-aligned level label
- `.chat` — simulated message exchange with `.msg` (assistant) and `.msg.u` (user)
- `.gauge` — flex of variable-height bars; `.b.acc` / `.b.gold` for accent bars; rise animation staggered
- `.timeline` — 5-column sub-grid with mono step labels separated by soft rules

Always 5 features unless the user explicitly wants fewer. F-01 is the "money" feature in dark span-8.

---

## 7. Architecture (NEW — derived from PRD §4)

Two-column grid with rich content from the technical PRD. Use this when the user wants to communicate engineering depth without losing the editorial frame.

- Left card: stack table (`.arch-list`) — rows of `Layer · Tech · Tag` separated by dashed soft rules. Each row gets a `§` bullet from `::before`.
- Right card: numbered flow (`.arch-flow`) — rows of `[circle number] · Title · Description`. Circle is 32px, mono number, oxblood text, `--rule` border.

Background `var(--paper-2)` to differentiate from the features grid.

---

## 8. Testimonials (3-column)

`.quotes` container (border-top + border-left), three `.q` cells. Each has:
- `<blockquote>` — Instrument Serif 24px with an oversized 60px opening quote glyph from `::before` in `--accent`
- `.who` — italic muted line below; `<b>` inside flips to non-italic ink for the name

3 quotes is the canonical count. Vary the audience: a partner at a law firm, an in-house GC, a citizen on the free plan — three personas the product serves.

---

## 9. Pricing (5-column)

Five plans across the row. Featured plan inverted.

| Free | Starter | **Professional** (dark) | Business | Enterprise |

- `.pricing` container (border-top + border-left).
- Each `.price` cell min-height `540px`, flex column.
- Featured cell adds `.feat` class → ink background, parchment text, gold `--gold-bright` for italic accents and `§` list bullets, `.ribbon` "Mais escolhido" anchored top-right (extends 1px past the border on each side).
- Price number in Instrument Serif 54px (42px when value is text like "Sob consulta").
- Feature list: each `<li>` uses `::before` content `"§"` in oxblood (gold for featured cell).
- CTA pinned to bottom via `margin-top:auto` on `.cta`. Featured cell uses `.pill.gold` (gold background, ink text).

Mobile collapses to 2-col then 1-col with featured spanning full width.

---

## 10. How-it-works (flow)

4-column horizontal grid, each cell is a step with a giant ghosted number.

- `.flow` container (border-top + border-left).
- Each `.step`: `.step-n` (Instrument Serif 84px in `--paper-3`, recolors to oxblood on cell hover), `<h4>` 24px, `<p>` 15px, `.meta` (mono oxblood time estimate like "≤ 8s") pinned to bottom.

Background `var(--paper-2)` so it alternates with the white sections.

---

## 11. Metrics / KPIs (NEW — derived from PRD §8)

Three-column grid of operational metrics. Add this when the user wants to project transparency about what they measure.

- `.metrics-band` section with `var(--paper-2)` background.
- `.metrics-grid` container (border-top + border-left), 3 columns.
- Each `.metric`:
  - `.head` row: oxblood mono `.label` left, muted `.freq` right (e.g. "Diário", "Semanal", "Tempo real")
  - `<h4>` 28px Instrument Serif (the metric's full name)
  - `.targets` 2-column footer with two periods (e.g. "Mês 6" → "R$ 50k", "Mês 12" → "R$ 150k")
- Animated `::after` underline grows from left to right on hover (1s, oxblood, 3px).

6 metrics is the canonical count: MRR, Latency, NPS, Churn, Volume, Cost-per-analysis.

---

## 12. FAQ

Native `<details>` + `<summary>` for the open/close interaction (no JS needed).

- `.faq` 2-column grid (1 col on mobile).
- Each `<details>` cell padded `24px 28px`. `<summary>` is Instrument Serif 22px.
- The `§` symbol is added via `summary::after`. On `details[open]` it rotates 45° → looks like a `+` becoming `×`.
- Body `<p>` slides in via `@keyframes faqSlide` (8px translate + opacity).

8 questions is the canonical count. Always include a question about regulatory compliance, one about data protection / model retention, and one about cancellation.

---

## 13. CTA band

Single dark section just before the footer. Two-column (`2fr 1fr`) — copy on the left, action stack on the right.

- Heading clamp(48px, 6.4vw, 96px) with one italic accent word in `--gold-bright`.
- Below: paragraph at 20px / 78% parchment opacity.
- Below that: `.signature` — 30px Instrument Serif italic in 50% parchment, em-dash prefix. This is the "newspaper sign-off."
- Right column: vertical stack of pills, primary in `.pill.solid` (gold background), secondary in `.pill`, tiny mono microcopy at the bottom.

---

## 14. Footer (colophon)

The footer is structured like a newspaper colophon, not a typical SaaS footer.

- `<footer>` background `var(--paper)`, padding `60px 0 30px`.
- `.colophon` 4-column grid (`2fr 1fr 1fr 1fr`), separated from content above by `border-top: 3px double var(--rule)` (one of the only two double-rules on the page).
- First cell: `.brand` (Instrument Serif 46px), italic muted tagline below, then a row of `.stamp` certifications (LGPD, SOC 2 etc.).
- Other 3 cells: `<h5>` mono uppercase oxblood 11px, then `<ul>` of links 15px.
- Links hover: `text-decoration:underline; text-underline-offset: 3px; color: var(--accent)`.
- `.legal` strip at the very bottom: mono uppercase 10px in `--muted`, three text spans (copyright, typography credit, version).

---

## React composition

The canonical App.tsx wraps every major section in `<Reveal>` for the fade-up animation, except Header (sticky), Hero (above the fold), Marquee (decorative), CTA, and Footer:

```tsx
<>
  <ProgressBar progress={progress} />
  <Header stuck={stuck} theme={theme} onToggleTheme={toggle} />
  <Hero />
  <Marquee />
  <Reveal><ProblemStats /></Reveal>
  <Reveal><PullQuote /></Reveal>
  <Reveal><Features /></Reveal>
  <Reveal><Architecture /></Reveal>
  <Reveal><Testimonials /></Reveal>
  <Reveal><Pricing /></Reveal>
  <Reveal><HowItWorks /></Reveal>
  <Reveal><Metrics /></Reveal>
  <Reveal><FAQ /></Reveal>
  <CTA />
  <Footer />
</>
```

The `<Reveal>` wrapper is a `<div>` not a `<section>`, so the inner section's CSS still applies normally — the wrapper just handles the fade-up.
