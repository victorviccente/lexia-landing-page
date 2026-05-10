---
name: editorial-landing
description: Build editorial newspaper-style landing pages with the Lexia AI design language — oxblood/parchment/gold palette, Instrument Serif + Newsreader + JetBrains Mono typography, sticky masthead, scroll progress bar, count-up stats, IntersectionObserver fade-ups, light/dark mode. Use when the user asks for a "landing page editorial", "estilo jornal", "newspaper-style", "Lexia AI design", "design jurídico", "tom editorial", or wants to apply this specific aesthetic. Generates production-ready React + TypeScript components with full design system in plain CSS.
---

# Editorial Landing — Lexia AI Design Language

This skill packages the design system, typography, components, and copy voice from the Lexia AI landing page so future builds reproduce the same editorial newspaper aesthetic with high fidelity.

## When to invoke

Use this skill when the user asks for any of:
- A landing page in **editorial / newspaper / jornal jurídico** style
- Anything explicitly called "Lexia AI design", "Lexia style", or "tom editorial"
- A page with the same palette (oxblood, parchment, gold on deep ink) or typographic stack (Instrument Serif + Newsreader + JetBrains Mono)
- A landing page that needs: sticky masthead, scroll progress, count-up stats, paper-grain texture, drop-cap, § section markers, double-rule dividers, marquee
- React + TypeScript implementations of any of the above

If the user only wants a *piece* (e.g. only the sticky header, only the count-up hook), still load this skill — pull from `references/components.md` or `snippets/` and deliver the focused subset.

## How to apply it

**Step 1 — Confirm scope.** Before generating code, confirm:
1. Toolchain: Vite + React + TS (default), Next.js, or hand-off as standalone HTML.
2. Sections needed: hero, problem-stats, features, pricing, FAQ, CTA, etc. Don't dump the whole page if they only want two sections.
3. Light/dark mode: include or skip.
4. Copy domain: legaltech, fintech, devtools, etc. — the *layout* is reusable, the copy isn't.

**Step 2 — Read the reference files for any non-trivial work.**

- `references/design-system.md` — palette tokens (light + dark), typography scale, spacing rules, border/rule conventions, paper-grain SVG, motion guidelines.
- `references/components.md` — every component's structure: meta-bar, masthead, hero, specimen card, marquee, problem-stats, pull-quote, features grid, architecture grid, pricing grid, flow diagram, metrics grid, FAQ, CTA band, colophon footer.
- `references/voice.md` — editorial copy voice: § section markers, italicized accent words, kicker labels, bylines, pull-quote conventions, signature style.

For full sections (hero, pricing, features) you must read the relevant reference. Don't reconstruct from memory — the design relies on small details (drop-cap, badge positioning, ribbon offset, double-rule heights) that are easy to lose.

**Step 3 — Pull from snippets when the user wants the same code.**

- `snippets/global.css` — the complete design system CSS with light + dark tokens. Drop in unchanged for new projects; rename CSS variables only if the host codebase already uses them.
- `snippets/hooks.ts` — the four hooks (`useTheme`, `useScrollProgress`, `useInView`, `useCountUp`). Drop in unchanged.
- `snippets/components.tsx` — core reusable components (`Header`, `Reveal`, `Marquee`). The section-specific components (Hero, Pricing, etc.) are too domain-specific to ship as snippets — generate them from `references/components.md` with the user's copy.

**Step 4 — Stay faithful to the design language.**

Hard rules (don't drift):
- Headlines and display text use `Instrument Serif`, never bold weights — variation comes from italic and size.
- Body text uses `Newsreader` at 17px / line-height 1.55. Microcopy and labels use `JetBrains Mono` uppercase with 0.12–0.18em letter-spacing.
- Section labels are formatted `§ NN — Title` in mono uppercase oxblood.
- One italic accent word per heading (typically the verb or noun) in oxblood `--accent`.
- Section dividers are `1px solid var(--rule)`. Card grids have `border-top` + `border-left` on the container, then each cell adds `border-right` + `border-bottom` — this gives the newspaper-grid edge.
- Drop-caps in hero only, 84px Instrument Serif, oxblood, floated left.
- Stamps (LGPD, Beta, etc.) use `border:1.5px solid var(--accent)` in mono uppercase, rotated -2° to look hand-stamped.
- Paper grain: `body::before` with the embedded SVG noise filter, 0.5 opacity, `mix-blend-mode: multiply` (light) or `screen` (dark).

Soft conventions (lean toward, but adjust if the brand doesn't fit):
- Pricing: 5 plans in a horizontal grid, featured plan inverted (ink background), ribbon "Mais escolhido" or equivalent at top-right.
- Stats use very large display serif (88px+) with italic for the headline number, mono label below, paragraph below that.
- Features grid is 12-column with mixed `span6/span4/span8/span12` to create rhythm, not uniform tiles.
- FAQ uses native `<details>` with `§` symbol that rotates 45° on open.

**Step 5 — Don't invent ornament that breaks the editorial frame.**

The aesthetic is pre-internet typesetting brought into 2026. Avoid:
- Gradients (except the very subtle stat-hover overlay in the dark band)
- Rounded cards with shadows by default — corners are sharp; lift comes from translateY + a tight shadow on hover only
- Glassmorphism, neumorphism, neon
- Emoji in the layout (the chat says ⚖ but the page uses § instead — keep that)
- Bright primary colors — palette stays in oxblood, parchment, deep ink, plus gold for the dark sections only

## File map

```
.claude/skills/editorial-landing/
├── SKILL.md                       # this file
├── references/
│   ├── design-system.md            # tokens, typography, spacing, motion
│   ├── components.md               # every section's structure + class names
│   └── voice.md                    # copy/tone for editorial sections
└── snippets/
    ├── global.css                   # full design system CSS (light + dark)
    ├── hooks.ts                     # useTheme, useScrollProgress, useInView, useCountUp
    └── components.tsx               # Header, Reveal, Marquee
```

## Provenance

This skill is derived from the Lexia AI landing page implementation in this repo (`app/src/`), which itself was built from a Claude Design handoff for a Brazilian legaltech (`design-package/lexia-ai/`). The design medium of the original was prototype HTML/CSS — this skill encodes the resolved patterns so a coding agent doesn't have to re-derive them.
