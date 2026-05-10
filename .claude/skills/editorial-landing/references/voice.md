# Editorial Voice Guide

The Lexia AI page reads like a Sunday edition of a serious legal broadsheet, written for a 2026 reader. Carry that register into anything generated under this skill.

## Voice in three lines

- **Authoritative but not pompous.** It's a tribune, not a town crier.
- **Specific, never aspirational.** Numbers, dates, references — never "next-generation" or "world-class".
- **Brief sentences, long thoughts.** A paragraph is allowed to develop, but each sentence stays sharp.

## Section labels

Every major section gets a numbered label in mono uppercase oxblood:

```
§ 01 — O Estado da Arte
§ 02 — O Produto
§ 03 — A Engenharia
§ 04 — Para Quem
§ 05 — Tabela de Honorários
§ 06 — O Procedimento
§ 07 — Métricas de Sucesso
§ 08 — Perguntas Frequentes
§ 09 — Convite
```

The `§` glyph is the visual anchor of the design — it appears as bullet markers in pricing lists, FAQ summaries, and footer headers as well. Don't replace it with bullets, dashes, or icons.

Replace these labels with project-relevant equivalents but keep the structure: section number, em-dash, two-to-four-word title in title case, no period.

## Headings

Each section h2 takes the form: **{lead phrase} {italic-accent} {predicate}**.

Examples:
- "Pareceres em *minutos*, não em semanas."
- "Um milhão e *quatrocentos mil* advogados. E ainda assim, lento."
- "Construída para *auditoria*, não para magia."
- "Quatro *passos.* Quarenta e cinco segundos."
- "Comece *grátis.* Cresça quando o escritório crescer."
- "O que perguntam *antes* de assinar."

The italic accent is always one word (occasionally two). It carries the rhetorical weight of the line. In the CSS this becomes `<em>`.

## Kicker labels

Mono uppercase, used in hero, byline rows, and feature cards:

- "Edital nº 1 — 2026"
- "F-01 / Análise de Contratos"
- "Beta · Convite aberto"

The `·` middot is the standard separator. Avoid `|` or `/` except in feature codes like "F-01 /".

## Stamps

Hand-stamped certifications, beta tags, etc. — short uppercase phrases in `JetBrains Mono`, oxblood border, slight rotation:

- "Beta · Convite aberto"
- "LGPD-Compliant"
- "SOC 2 · em curso"
- "Mais escolhido" (pricing ribbon, gold)

Keep them under 4 words. They should look like rubber stamps left on a document.

## Bylines and signatures

Every page benefits from a signed presence:

- A byline near the hero with an avatar circle and a credential ("Conforme LGPD · Zero-retention nos modelos")
- A signature line at the end of the CTA: "*— A casa da inteligência jurídica brasileira.*" (Instrument Serif italic, 30px, faded)
- A colophon footer crediting the typography stack: "Composto em Instrument Serif · Newsreader · JetBrains Mono"

These are rituals of print culture. They sell the editorial frame more than any visual choice.

## Stat formatting

- Display numbers in `Instrument Serif`, italicized when they're the focal point of the stat.
- Use **comma decimals** in PT-BR contexts: `1,4M`, `R$ 12,4bi`. Never `1.4M` in Portuguese.
- Use Unicode minus `−` (U+2212) for negative percentages, not the hyphen-minus `-`. Example: `−70%`.
- Currency `R$` with non-breaking space: `R$&nbsp;0`.
- Approximate comparisons stay rough: "≤ 8s", "< 5%", "≥ 50". Match the voice — not "less than five percent".

## Pull-quote conventions

The pull-quote always:
1. Spans two lines via an explicit `<br />`.
2. Has at least one italicized word.
3. Is attributed below in the format: "*— {Source} · {Document or Year}*"

Example: "A Lexia *amplifica* o advogado.<br/>Não o substitui." attributed to "*— Princípio fundacional · Manifesto Lexia AI, 2026*".

This is the manifesto moment — write something the founder would actually say, not a tagline.

## CTA copy

Two pills in the hero, two in the CTA band:
- Primary: an action verb in infinitive ("Começar gratuitamente", "Solicitar demonstração", "Assinar Professional")
- Secondary: a softer alternative ("Agendar demonstração", "Falar com vendas")

Always followed by a microcopy line in mono with a constraint or detail: "Sem cartão · 3 análises grátis/mês".

## FAQ register

FAQs are written as if a customer asked them — never marketing-bait.
- Bad: "Why is Lexia AI the best legal AI?"
- Good: "A Lexia substitui o trabalho de um advogado?"

Each answer:
1. Opens with a direct yes/no/qualified answer.
2. Gives one paragraph of substance — references the regulation, the technical mechanism, the contractual term.
3. Avoids hedge phrases like "we believe", "we strive". State what the product does.

## Localization defaults

This skill defaults to **PT-BR** because the source project is Brazilian. If the user wants EN or other locales:
- Keep the typography stack and visual conventions identical.
- Translate copy faithfully. Don't recommend a different aesthetic just because the language changed.
- Adjust formatting: comma → period decimals, `R$` → `$` or `€`, `§` numbering stays universal.

## What to avoid

- "Game-changing", "revolutionary", "next-gen", "world-class"
- Emoji in copy (the design uses `§` instead — keep that)
- "Powered by AI" anywhere — instead, name the model or describe what it does
- Imperative chest-thumping in section labels (no "DISCOVER", "EXPLORE", "GET STARTED")
- Social proof that's vague ("trusted by leading firms"). If you can't name them, don't claim them.
