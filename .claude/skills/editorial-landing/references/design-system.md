# Design System — Tokens, Typography, Spacing, Motion

## Color tokens

Palette is intentionally narrow: **oxblood, parchment, deep ink, gold**. No accent variations beyond these.

### Light theme (default — "parchment edition")

```css
--ink: #15110D;            /* deep ink — body text, dark backgrounds */
--ink-2: #1F1B16;          /* slightly lifted ink for body copy */
--paper: #F2ECDF;          /* parchment — page background */
--paper-2: #E8E0CE;        /* one shade darker — cards, alt sections */
--paper-3: #DCD2BC;        /* deepest paper — pull-quote corners, step numbers */
--rule: #2A241D;           /* division rules between cells */
--rule-soft: rgba(21,17,13,0.18);  /* secondary dividers */
--accent: #7A1F1F;         /* OXBLOOD — primary accent */
--accent-ink: #4A0F0F;     /* hover state for oxblood */
--gold: #A88746;           /* warm gold — used sparingly */
--gold-bright: #E0A050;    /* gold for dark sections */
--muted: #6B5F4E;          /* meta text */
```

### Dark theme ("ink edition")

The dark theme inverts paper and ink, and promotes gold to the primary accent (oxblood reads poorly on near-black).

```css
--ink: #F2ECDF;
--ink-2: #DCD2BC;
--paper: #0E0B08;          /* near-black, warm */
--paper-2: #15110D;
--paper-3: #1F1B16;
--rule: rgba(242,236,223,0.4);
--rule-soft: rgba(242,236,223,0.16);
--accent: #E0A050;         /* gold becomes primary */
--accent-ink: #BF7F2A;
--gold: #E0A050;
--gold-bright: #F2C572;
--muted: rgba(242,236,223,0.6);
```

Switch via `[data-theme="dark"]` on `<html>`. Persist in localStorage; respect `prefers-color-scheme` on first load.

## Typography

Three families, each with a defined role. Don't substitute or add a fourth.

| Family | Variable | Role | Notes |
|---|---|---|---|
| `Instrument Serif` | `--display` | Headlines, display, pull-quotes, stats, plan names | Always weight 400; size and italic do the work. |
| `Newsreader` | `--serif` | Body text, deck, lede, testimonials body | Variable weight 300–700, but stay 300–400 for body, 600 for callouts. |
| `JetBrains Mono` | `--mono` | Microtype: section labels, badges, ribbons, dates, CTAs, kickers | Always uppercase, letter-spacing 0.12–0.20em, sizes 9–11px. |

Body baseline: `font-size:17px`, `line-height:1.55`.

Heading scale (clamp values let it scale with viewport):
- Hero headline: `clamp(54px, 7.6vw, 124px)` / line-height `0.92` / letter-spacing `-0.018em`
- Section h2: `clamp(40px, 5.4vw, 76px)` / line-height `1` / letter-spacing `-0.015em`
- Pull-quote: `clamp(40px, 5vw, 72px)` / line-height `1.06`
- CTA h2: `clamp(48px, 6.4vw, 96px)` / line-height `1`
- Feature h3: `34px` / line-height `1.05`
- Pricing h4: `32px`
- Step h4 (in flow): `24px`
- FAQ summary: `22px`
- Marquee item: `22px` italic

Italic usage:
- One italicized accent word per major heading, in `--accent` color.
- Pull-quotes always have at least one italic clause.
- Plan names like "Enterprise" can be fully italicized to mark them as bespoke.

## Spacing & layout

- Page container: `.wrap { max-width: 1360px; margin: 0 auto; padding: 0 40px; }` (22px on mobile)
- Section vertical rhythm: `padding: 90px 0` for normal sections, `120px 0` for pull-quote and CTA band
- Section header grid: `grid-template-columns: 1fr 2fr; gap: 40px;` — label/h2 on left, lede on right
- Hero: `7fr 5fr` grid, `gap: 56px`
- Features grid: 12-column, mix `span4/span6/span8/span12` to vary cell sizes — this is what makes it feel like editorial layout, not a SaaS template
- Card grids (pricing/flow/quotes/faq): container has `border-top` + `border-left`, each cell adds `border-right` + `border-bottom`. Result: shared 1px rules between cells with no double borders.
- Pricing min-height: `540px`. Step min-height: `280px`. Feature min-height: `340px`.

## Borders & rules

- `1px solid var(--rule)` for all major dividers.
- `3px double var(--rule)` for the colophon-style divider above the footer and the subhead under the masthead — only used twice on the page.
- `1px solid var(--rule-soft)` for nested dividers (inside cards, between timeline steps).
- Avoid `border-radius` except: pills (999px), avatars (50%), pip dots (50%), stamps (2px). Cards stay sharp.

## Paper grain (texture)

Critical detail. Adds tactility that turns a flat layout into something that looks printed.

```css
body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  opacity: 0.5;            /* 0.35 in dark mode */
  mix-blend-mode: multiply; /* screen in dark mode */
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .08  0 0 0 0 .07  0 0 0 0 .05  0 0 0 .12 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
}
```

Sections need `position: relative; z-index: 2` so they layer above the grain.

## Motion

Three motion idioms only. Don't invent more.

1. **Fade-up on enter**: `opacity 0→1, translateY(28px→0)`, `0.7s cubic-bezier(0.2, 0.8, 0.2, 1)`. Triggered by IntersectionObserver, with `unobserve()` after first fire so it only plays once.

2. **Count-up for stats**: `easeOutCubic` over 1.4–1.6s. Triggered when element enters viewport. Respect `prefers-reduced-motion` — set value immediately and skip animation.

3. **Hover lift on cards**: `translateY(-4px)` + `box-shadow: 0 18px 40px -22px rgba(21,17,13,0.35)`, transition `0.3–0.4s cubic-bezier(0.2, 0.8, 0.2, 1)`. Only on Pricing cards and the Hero specimen card.

Plus a few micro-touches:
- Pulse on the green status dot (`SISTEMAS OPERANDO`)
- Slide-fill on pill button hover (an inner `::before` translates from below)
- Section header underline (1px line) animating from 0 to 100% width on nav-link hover
- Bar chart in F-03: `scaleY(0→1)` rise with staggered `animation-delay`

Always wrap in `@media (prefers-reduced-motion: reduce)`:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}
```

## Sticky header behavior

Three states tied to scroll position:

| Scroll Y | State | Visual |
|---|---|---|
| 0–80px | resting | Full meta-bar + masthead + subhead visible. Brand at 54px. |
| > 80px | stuck | meta-bar and subhead hidden. Masthead collapses. Brand shrinks to 28px. Adds `backdrop-filter: blur(12px)` + `border-bottom: 1px solid var(--rule)`. Background goes to `color-mix(in srgb, var(--paper) 92%, transparent)`. |

Plus the scroll progress bar: `position:fixed`, `height:2px`, `top:0`, `transform: scaleX(progress)` where `progress = scrollY / (scrollHeight - clientHeight)`. Clamp to [0, 1].
