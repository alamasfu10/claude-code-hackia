# Landing page HackIA Madrid

_Started 2026-06-29 18:35 UTC_

---

## User

Rol

Actúa como diseñador y desarrollador frontend especializado en landing pages

de eventos con alta conversión.

Objetivo

Crear una landing de una sola página para captar inscripciones al hackathon

presencial de IA "HackIA Madrid". El ÚNICO objetivo de conversión es que el

visitante se inscriba, así que la CTA debe estar siempre accesible (hero +

formulario, y opcionalmente una barra fija).

El evento

- Nombre: HackIA Madrid

- Qué es: hackathon presencial de IA, [una jornada / un fin de semana intensivo]

- Fecha y horario: [...]

- Sede: [...], Madrid

- Formato: [equipos de X personas, presencial, mentores, espacio + café...]

- Audiencia: [desarrolladores, estudiantes, diseñadores y curiosos de la IA].

  Adapta el copy y el tono a este público.

- Precio y aforo: [gratis / X€ · plazas limitadas a N]

- Organiza: [tu nombre / entidad]

Estructura (SOLO estas 4 secciones, en este orden)

1. Hero

- Titular: "HackIA Madrid — Construye con IA en [24/48] horas"

- Subtítulo: "El hackathon presencial donde ideas, código e inteligencia

  artificial se convierten en proyectos reales. [Fecha] · [Sede], Madrid."

- Fecha y lugar visibles

- CTA principal: "[Inscríbete gratis / Reserva tu plaza]" que hace scroll

  al formulario

2. Qué es HackIA Madrid

Texto:

"HackIA Madrid es un hackathon presencial dedicado a la inteligencia

artificial. Durante [una jornada / un fin de semana intensivo] reunimos a

[desarrolladores, estudiantes, diseñadores y curiosos de la IA] para formar

equipos, prototipar y presentar un proyecto funcional ante el resto de

participantes.

No necesitas ser experto: necesitas ganas de construir. Pondremos a tu

disposición [espacio, conexión, café y mentores] para que lo único de lo que

te preocupes sea de crear. Vengas solo o con equipo, aquí encontrarás con

quién hacerlo."

3. Formulario de inscripción

- Título: "Reserva tu plaza"

- Apoyo: "Las plazas son limitadas [a N participantes]. Completa el formulario

  y te confirmamos por email."

- Campos: Nombre · Email · [Perfil: dev / diseño / negocio / estudiante / otro]

  · [Nivel con IA: principiante / intermedio / avanzado] · [¿Vienes con equipo

  o buscas uno?]

- Validación de email obligatoria

- Botón: "Quiero participar"

- Mensaje de confirmación al enviar: "¡Listo! Hemos recibido tu inscripción.

  Te enviaremos los detalles a tu correo. Nos vemos en HackIA Madrid 🚀"

4. Footer

"HackIA Madrid · [Fecha] · [Sede], Madrid

Organiza: [tu nombre / entidad]

Contacto: [email] · [redes]

© 2026 HackIA Madrid"

Estilo visual

[Define paleta y mood: p. ej. "oscuro tech con acentos neón" o "limpio,

energético y con mucho color"]. Tipografía moderna y legible. Responsive y

mobile-first. Jerarquía visual clara, mucho contraste en las CTA,

microinteracciones sutiles (hover en botones, aparición suave al hacer scroll).

Requisitos técnicos

[ELIGE: un solo archivo HTML + CSS + JS autocontenido / proyecto en Lovable /

componente React]. Carga rápida, accesible (contraste y etiquetas correctas),

copy en español. El formulario debe [solo validar y mostrar confirmación en

cliente / enviar los datos a (Make, Google Sheets, email...)].

## Assistant

Antes de diseñar, necesito cerrar los datos del evento y el enfoque visual. Una ronda de preguntas:

_[tool: questions_v2]_

## User

Questions answered:
- duracion: Una jornada (24h)
- fecha: 25 de Septiembre - 09:00-21:00
- sede: IFEMA
- precio: Gratis · plazas limitadas
- aforo: 60
- organiza: EBIS
- mood: Decide tú
- variaciones: Una propuesta sólida y pulida
- barra_fija: Sí, barra fija con botón siempre visible
- form_destino: Solo validar y mostrar confirmación (cliente)

## Assistant

_[tool: list_files]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: list_files]_

_[tool: read_file]_

_[tool: copy_files]_

_[tool: view_image]_

Tengo todo. Construyo la landing como un único Design Component con la marca EBIS (hero oscuro navy + glow mint, secciones claras, footer navy), barra fija con CTA, y formulario con validación cliente + confirmación.

_[tool: update_todos]_

_[tool: dc_write]_

_[tool: show_html]_

_[tool: show_html]_

_[tool: save_screenshot]_

_[tool: save_screenshot]_

_[tool: get_webview_logs]_

_[tool: eval_js]_

Content is actually rendering (the eyebrow, h1, stats all exist) — the blank capture is an html-to-image artifact from the CSS entrance animations restarting in the clone. I'll make the hero static (it's above the fold and should paint instantly) and keep scroll-reveal only on the lower sections.

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: save_screenshot]_

Hero renders cleanly now. Let me check the rest of the page.

_[tool: multi_screenshot]_

multi_screenshot ignores scroll (it re-renders from top). Let me use real pixel captures at scroll positions.

_[tool: save_screenshot]_

_[tool: eval_js]_

_[tool: eval_js]_

Found it: the root `overflow-x:hidden` forces `overflow-y:auto`, making that div the scroll container — so `window.scrollTo` (and the CTA's scroll-to-form) silently fails. Switching to `overflow-x:clip` keeps the document as the scroller.

_[tool: dc_html_str_replace]_

_[tool: eval_js]_

_[tool: eval_js]_

The sections already clip their own glows, so the root doesn't need an overflow rule at all — and removing it lets the document scroll natively.

_[tool: dc_html_str_replace]_

Let me re-read the current file before adding props.

_[tool: read_file]_

I'll add three expressive controls applied via JS (CSS-var overrides + DOM tweaks) so the static inline styles keep painting instantly: **accent palette**, **ambiente** (atmosphere of the dark sections), and **forma** (corner-radius personality). First, hooks in the markup.

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: view_image]_

The drawing matches the current view; the comment points at the footer logo. Removing it, then finishing the tweaks work I'd started.

_[tool: dc_html_str_replace]_

Now the tweak props and the theming logic.

_[tool: dc_set_props]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: save_screenshot]_

_[tool: eval_js]_

_[tool: show_html]_

_[tool: eval_js]_

Theming engine is live (overlays created, vars set, logo removed). Let me preview an alternate accent + grid to confirm it looks good.

_[tool: eval_js]_

_[tool: save_screenshot]_

The accent shift + tech grid render cleanly. Everything's wired. Handing off for verification.

_[tool: update_todos]_

Quité el logo del footer y añadí un panel de Tweaks con tres controles expresivos (sección "Estilo"):

- **Accent** — paleta de color (4 opciones frías de marca) que recolorea CTAs, número del hero, eyebrows, stats, glows y barras de acento a la vez.
- **Ambiente** — atmósfera de las secciones oscuras: *Glow suave*, *Aurora intensa* (glows grandes) o *Rejilla tech* (malla luminosa de fondo).
- **Forma** — personalidad de las esquinas en toda la UI: *Redondeada*, *Editorial recta* o *Burbuja* (tarjetas, campos y botones).

Se aplican vía variables CSS + JS, así que el diseño pinta al instante con los valores por defecto y los tweaks lo reconfiguran en vivo.

_[tool: ready_for_verification]_

Listo. La landing de HackIA Madrid está completa con las 4 secciones, barra fija con CTA, formulario validado con confirmación, footer sin logo, y el panel de Tweaks con los tres controles expresivos (Accent, Ambiente, Forma).

## User

Añade un tweak para ver las versiones de desktop, tablet y movil

## Assistant

Let me re-read the current file before editing (you may have made direct edits).

_[tool: read_file]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_html_str_replace]_

_[tool: dc_set_props]_

_[tool: read_file]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

The device frame must not set `overflow:hidden` or `border-radius` on the root — that would break the sticky header (sticky needs a non-clipping ancestor) and clip full-bleed sections. A centered column with border + shadow is the right frame.

_[tool: dc_js_str_replace]_

_[tool: dc_js_str_replace]_

Let me preview the mobile frame by replicating what the tweak does.

_[tool: show_html]_

_[tool: eval_js]_

_[tool: save_screenshot]_

The mobile frame renders convincingly — centered phone-width column, reflowed type, sticky header. The real tweak also hides the date span on narrow widths. Handing off.

_[tool: ready_for_verification]_

Añadí el tweak **Vista previa** (sección propia en el panel de Tweaks) con tres opciones:

- **Escritorio** — ancho completo (por defecto).
- **Tablet** — columna centrada de 834 px con marco.
- **Móvil** — columna de 390 px con marco.

Al cambiar, la página se enmarca al ancho del dispositivo y la maquetación reacciona como en ese tamaño: las rejillas pasan a una columna, se oculta el dato de fecha del header y los titulares se reescalan a tamaños propios de cada viewport. Convive con los controles de Estilo (Accent, Ambiente, Forma).

## User

Save as standalone HTML: HackIA Madrid.dc.html

## Assistant

Let me check for code-referenced resources and the asset references.

_[tool: grep]_

All resources are HTML attributes (bundler handles those). I only need the thumbnail template. Let me add it.

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: super_inline_html]_

_[tool: show_html]_

_[tool: get_webview_logs]_

_[tool: show_html]_

Standalone bundle renders correctly and works offline. Delivering.

_[tool: present_fs_item_for_download]_

Listo — **HackIA Madrid Landing.html**, un único archivo autocontenido (708 KB) que funciona sin conexión. Todo va incrustado: fuentes, estilos, logo y el runtime. Descárgalo desde la tarjeta de arriba.

