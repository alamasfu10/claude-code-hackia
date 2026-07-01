# EBIS Design System

Brand & slide design system for **EBIS Business Techschool** (ebiseducation.com) — a
Spanish online tech & business school best known for its master's programs in
Generative AI, Data, Blockchain and Quantum computing. This system is optimized for
building **branded slide decks** for EBIS courses, plus the reusable primitives and
foundations behind them.

## Sources used
- `uploads/Tema 9 - Día 1 - Intro a Vibe-Coding.pptx` — official EBIS course deck. Theme
  palette (navy `#01415B`, teal `#3298B3`, mint `#6ACBB8`) and slide structure were
  extracted from it. Media lives in `uploads/media/` (mostly third-party content logos;
  the brand logo is `image4.png`).
- `uploads/Diapositivas_Tema1_Introducción_a_la_IA_Dia1-comprimido.pdf` (→ `uploads/tema1.pdf`) —
  EBIS "Intro a la IA" deck. Used to confirm slide types (section dividers, content
  bullets, agenda "Contenidos", exercise prompts) and footer/label conventions.
- https://www.ebiseducation.com/ and
  https://www.ebiseducation.com/master-en-inteligencia-artificial-generativa — brand copy,
  tone, program structure and proof points.

## Brand snapshot
EBIS is confident, modern and benefit-driven. Decks are taught live by industry
practitioners (ex-Google, Microsoft, IBM…), so the voice is expert-but-approachable and
always in Spanish, addressing the student as **"tú"**.

---

## CONTENT FUNDAMENTALS
- **Language:** Spanish (España). Always.
- **Person / address:** Second person informal **"tú"** ("aprenderás", "tu primera app",
  "trae tus dudas"). Warm, direct, motivating.
- **Tone:** Aspirational and practical. Sells outcomes ("de la idea a tu primera app",
  "domina todo su potencial"), not features. Confident, never hype-y or jokey.
- **Casing:** Section/eyebrow labels and proof headers in **UPPERCASE** ("CON TITULACIÓN
  UNIVERSITARIA", "HERRAMIENTAS MÁS UTILIZADAS"). Slide titles in sentence case.
- **Signature device:** the **✓ checkmark** prefixes feature/benefit lists everywhere
  ("✓ Online ✓ Tutor personal ✓ Networking y Empleo"). The **★ rating** ("★4,9/5") appears
  in marketing. Use ✓ liberally in decks; reserve ★ for ratings.
- **Numbers as proof:** "+1000 alumnos", "4,9/5", program durations. Specific, credible.
- **Emoji:** none in editorial/slide content. The ✓ and ★ are treated as brand glyphs, not
  emoji. Don't introduce 🎉-style emoji.
- **Examples of voice:**
  - "La inteligencia artificial generativa va mucho más allá de ChatGPT."
  - "Transformarás ideas en productos digitales funcionales de forma rápida e intuitiva."
  - "Vibe coding con Claude para crear software sin programar."

## VISUAL FOUNDATIONS
- **Color:** A tight, cool triad — **navy `#01415B`** (primary, dark surfaces, the
  wordmark), **teal `#3298B3`** (primary accent / CTAs / the logo square), **mint `#6ACBB8`**
  (secondary accent, used on dark backgrounds). Neutrals are cool grays (`#D3DFE1` mist,
  `#F4F8F9` paper). No warm colors; no purple/violet gradients.
- **Backgrounds:** Two modes only — **light** (paper/white, for content) and **dark**
  (navy gradient `--grad-navy`, for title / section / closing). Dark slides get a single
  soft radial teal/mint **glow** in a corner for depth — no busy textures, no photos behind
  text, no repeating patterns.
- **Type:** `Montserrat` (display/headings, 700–800, tight tracking) pairs with
  `Work Sans` (body/UI). `JetBrains Mono` for code and the footer URL. Big confident
  headings; generous size jumps. (Substitution — see Caveats.)
- **Eyebrows:** wide-tracked (`.14em`) uppercase labels with a short leading tick bar,
  teal on light / mint on dark. The recurring structural motif.
- **Spacing:** 4px base unit. Slides use a 56–80px gutter; content breathes.
- **Corner radii:** modest — cards `16px`, controls/pills fully rounded (`999px`). Never
  sharp 0, never huge blobby radii.
- **Shadows:** soft and navy-tinted (`rgba(1,65,91,.08–.16)`), low elevation. Cards float
  gently; no hard or colored drop shadows, no neumorphism.
- **Borders:** hairline `1px` cool-gray on light cards; dark cards use no border.
- **Accent bar:** a 10px teal→mint gradient bar on the left edge of content slides; a 5px
  version as a card top-accent.
- **Motion:** brisk and confident — `cubic-bezier(.4,0,.2,1)`, 130–420ms. Fades and small
  rises; **no bounce, no infinite loops** on content.
- **Hover:** primary buttons darken / lift slightly; **press** nudges down 1px. Ghost/links
  shift to teal.
- **Transparency & blur:** sparing. Used only for the corner glows and subtle pill borders
  on dark (`rgba(255,255,255,.25)`). No glassmorphism.
- **Imagery vibe:** when photos are used they're cool-toned, modern workplace/tech. Logos of
  partner brands/tools appear at small sizes on light chips. Decks are mostly typographic.

## ICONOGRAPHY
- EBIS decks and the website are **largely typographic** — the dominant "icon" is the
  brand **✓ checkmark** (rendered as a Unicode glyph inside teal/mint circles, see the
  `Checklist` component and `Badge check`). The **★** glyph is used for ratings.
- The source decks embed **third-party product/company logos as PNGs** (Claude, ChatGPT,
  Google, Microsoft, YouTube, Criteo, partner banks…) rather than a unified icon set.
  These are content, not brand assets, and live in `uploads/media/` — pull specific ones in
  only when a slide actually references that tool.
- There is **no proprietary EBIS icon font or SVG sprite**. If you need UI glyphs
  (arrows, chevrons, etc.), use **Lucide** (CDN, `stroke-width:2`) as the nearest match to
  the clean, modern line style — FLAG this as a substitution. Keep icons monoline, navy or
  teal, never multicolor except real partner logos.
- No decorative/emoji icons in editorial content.

## Index / manifest
**Root**
- `styles.css` — single entry point (only `@import`s). Consumers link this.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `fonts.css`.
- `assets/` — `logo-ebis.png` (navy, for light), `logo-ebis-white.png` (negative, for navy).
- `readme.md`, `SKILL.md`.

**Components** (`components/core/`) — React primitives, namespace
`window.EBISDesignSystem_dfe407`:
- `Button` · `Badge` · `Card` · `Eyebrow` · `Checklist` · `Stat`

**Slides** (`slides/`) — `@dsCard`-tagged 1280×720 specimen slides + shared `_frame.css`:
- `01-title` · `02-agenda` · `03-section` · `04-content` · `05-comparison` ·
  `06-exercise` · `07-closing`

**Templates** (`templates/ebis-deck/`) — `EbisDeck.dc.html`, a ready-to-edit branded deck
(title / content / closing) consumers can copy.

**Guidelines** (`guidelines/`) — foundation specimen cards (colors, type, spacing, brand).

## Caveats
- **Fonts are substitutions.** The source deck uses Arial and a custom geometric wordmark;
  the website fonts weren't extractable. Montserrat + Work Sans + JetBrains Mono (Google
  Fonts) are nearest free matches. Swap in licensed brand fonts if you have them.
- The brand logo was recovered from the PPTX (`image4.png`); the white/negative version was
  generated by recoloring it. Replace with official vector logos if available.
