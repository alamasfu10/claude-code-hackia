# HackIA Madrid — Landing

Single-page landing to capture registrations for **HackIA Madrid**, an in-person
AI hackathon (Fri 25 Sep 2026, IFEMA Madrid — free, 60 seats). Built with
**Next.js (App Router) + React + TypeScript**, implementing the EBIS-branded
design exported from Claude Design.

The single conversion goal is registration, so the CTA is always reachable
(sticky header + hero + form). The registration form validates on the client and
shows a confirmation message — no data is sent anywhere.

## Stack

- Next.js 14 (App Router), React 18, TypeScript
- `next/font/google` for Montserrat (display), Work Sans (body) and JetBrains
  Mono (mono) — the free substitutes for EBIS's brand fonts
- No CSS framework: the EBIS design system lives as CSS custom properties in
  `app/globals.css`, consumed via inline styles and a few utility classes

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm run start   # production build
```

## Structure

```
app/
  layout.tsx          # fonts, metadata, <html lang="es">
  globals.css         # EBIS design tokens + base / responsive / CTA / field styles
  page.tsx            # composes the four sections
components/
  StickyHeader.tsx    # sticky CTA bar (logo + always-visible "Inscríbete")
  Hero.tsx            # 1 · hero (dark navy, glows, headline, pills, stats)
  QueEs.tsx           # 2 · "Qué es HackIA Madrid" + services checklist card
  InscripcionForm.tsx # 3 · registration form (client validation + confirmation)
  Footer.tsx          # 4 · footer
  Eyebrow / Stat / Checklist  # ported EBIS design-system primitives
  ScrollReveal.tsx    # IntersectionObserver reveal for [data-reveal] elements
public/
  ebis-logo.png       # EBIS Business Techschool wordmark
```

## Sections (in order)

1. **Hero** — headline "Construye con IA en 24 horas", date/place pills, primary
   CTA that scrolls to the form, and 24h / 60 / Gratis stats.
2. **Qué es HackIA Madrid** — what the event is, plus a "Lo que ponemos nosotros"
   checklist card.
3. **Reserva tu plaza** — form (nombre, email, perfil, nivel, equipo) with
   required-field + email validation and a success confirmation.
4. **Footer** — event line, contact, socials, copyright.

## Notes

- **Design tweaks omitted by design.** The Claude Design transcript shows
  exploratory controls (Accent / Ambiente / Forma / device preview). Those are
  design-tool scaffolding, not part of the shipped page — the polished default
  look is implemented here.
- Original design bundle is preserved under `project/` and `chats/`; see
  `DESIGN_HANDOFF.md`.
