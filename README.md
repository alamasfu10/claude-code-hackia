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
cp .env.example .env.local   # rellena las claves de Supabase
npm run dev                  # http://localhost:3000
```

```bash
npm run build && npm run start   # production build
```

## Base de datos (Supabase)

Los envíos del formulario se guardan en el proyecto Supabase **`hackia-madrid`**,
en la tabla `public.inscripciones`:

| columna      | tipo          | notas                                                        |
| ------------ | ------------- | ------------------------------------------------------------ |
| `id`         | `uuid`        | PK, `gen_random_uuid()`                                      |
| `created_at` | `timestamptz` | `now()`                                                      |
| `nombre`     | `text`        | 2–200 caracteres                                             |
| `email`      | `text`        | validado por formato                                         |
| `perfil`     | `text`        | `dev` · `diseno` · `negocio` · `estudiante` · `otro`         |
| `nivel`      | `text`        | `principiante` · `intermedio` · `avanzado`                   |
| `equipo`     | `text`        | `con-equipo` · `busco-equipo` · `indiferente`                |

**Seguridad (RLS activada):** el cliente usa la *publishable key* (pública por
diseño). La única policy permite **INSERT validados** desde el rol anónimo; no
hay policy de SELECT/UPDATE/DELETE, así que los datos **no son legibles
públicamente** — solo desde el panel de Supabase o el `service_role`. Las mismas
validaciones existen como `CHECK` de columna y dentro del `WITH CHECK` de la
policy.

Config del cliente en `lib/supabaseClient.ts`; variables en `.env.local`
(`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).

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
lib/
  supabaseClient.ts   # browser Supabase client (publishable key)
public/
  ebis-logo.png       # EBIS Business Techschool wordmark
```

## Sections (in order)

1. **Hero** — headline "Construye con IA en 24 horas", date/place pills, primary
   CTA that scrolls to the form, and 24h / 60 / Gratis stats.
2. **Qué es HackIA Madrid** — what the event is, plus a "Lo que ponemos nosotros"
   checklist card.
3. **Reserva tu plaza** — form (nombre, email, perfil, nivel, equipo) with
   required-field + email validation; on submit it inserts the row into Supabase
   and shows a success confirmation (with loading + error states).
4. **Footer** — event line, contact, socials, copyright.

## Notes

- **Design tweaks omitted by design.** The Claude Design transcript shows
  exploratory controls (Accent / Ambiente / Forma / device preview). Those are
  design-tool scaffolding, not part of the shipped page — the polished default
  look is implemented here.
- Original design bundle is preserved under `project/` and `chats/`; see
  `DESIGN_HANDOFF.md`.
