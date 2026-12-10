# Design System — Bycode Studio (`/`)

## Dirección artística
**Taller de Ingeniería Editorial (Architectural Blueprint & Precision Software).** Luminosidad limpia en papel técnico cálido combinada con bloques de grafito sólido y azul cobalto de plano técnico. Proyecta criterio de diseño y solvencia de un equipo que construye SaaS en producción, sin caer en clichés oscuros/neón ni plantillas genéricas.

## Paleta (HEX verificados WCAG AA)
- `--studio-bg`: `#F5F4F0` (papel técnico cálido)
- `--studio-surface`: `#FFFFFF` (superficie elevada / configurador)
- `--studio-surface-muted`: `#EAE8E1` (bandas secundarias / badges)
- `--studio-ink`: `#111315` (grafito profundo — contraste ~17:1 sobre `#F5F4F0`)
- `--studio-ink-muted`: `#4A4F57` (texto secundario — contraste ~7.5:1 sobre `#F5F4F0`)
- `--studio-border`: `#D4D1C8` (filetes técnicos 1px)
- `--studio-primary`: `#1543E0` (azul cobalto plano — contraste ~6.2:1 con blanco)
- `--studio-primary-hover`: `#0F34B8`
- `--studio-primary-soft`: `#E7EDFF`
- `--studio-dark-bg`: `#111315` (banda de autoridad SaaS & footer)
- `--studio-dark-surface`: `#1A1D21`
- `--studio-dark-ink`: `#F5F4F0`
- `--studio-dark-muted`: `#B4B8C0` (contraste ~8.5:1 sobre `#111315`)
- `--studio-accent`: `#C2410C` (marcador puntual de estado / urgencia — contraste ~5.1:1 sobre blanco)
- `--studio-whatsapp`: `#126B3F` (acción directa WhatsApp con contraste >= 6.4:1 con blanco)

## Tipografía (local WOFF2, aislada en `/`)
- **Display / Títulos:** `Bricolage Grotesque` (600, 700), tracking `-0.025em` a `-0.03em`, `text-wrap: balance`.
- **Cuerpo / UI:** `Onest` (400, 500, 600), base `16px`, line-height `1.6`, medida `62–72ch`.
- **Datos y precios:** `font-variant-numeric: tabular-nums` en Onest.

## Espaciado, composición y ritmo
- Columna principal `max-w-[1240px]`, `padding-inline: clamp(20px, 4vw, 48px)`.
- Separación vertical de secciones consistente: `padding-block: clamp(72px, 9vw, 128px)`.
- Más espacio sobre cada encabezado que debajo.
- Radios precisos: `12px` en paneles principales, `8px` en controles y botones, `9999px` solo en píldoras compactas de estado.

## Movimiento
- Exclusivamente `transform` y `opacity`.
- Curva principal: `cubic-bezier(0.22, 1, 0.36, 1)` (180–320ms).
- Un único `IntersectionObserver` opcional y liviano con contenido visible por defecto; `prefers-reduced-motion: reduce` desactiva desplazamientos.
