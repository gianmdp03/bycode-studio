# Design System — Demo Salud (`/demos/salud`) · Clínica Albor

## Dirección artística
**Luz de Consultorio Botánico-Clínico.** Calma, higiene visual, calidez humana y máxima legibilidad para pacientes. Paleta mineral verde-eucalipto sobre alabastro suave con acentos en arena cálida, alejada del celeste hospitalario genérico.

## Paleta (HEX verificados WCAG AA)
- `--salud-bg`: `#F4F7F5` (alabastro mineral)
- `--salud-surface`: `#FFFFFF`
- `--salud-surface-soft`: `#E4EEE9` (salvia muy suave)
- `--salud-ink`: `#12312B` (pino oscuro — contraste ~13.5:1)
- `--salud-ink-muted`: `#3D5A53` (contraste ~7.1:1)
- `--salud-border`: `#CCDCD5`
- `--salud-primary`: `#0D5C52` (eucalipto clínico — contraste ~7.8:1 con blanco)
- `--salud-primary-hover`: `#09463E`
- `--salud-accent`: `#8E5B24` (arena tostada para detalles editoriales — contraste ~5.1:1 sobre `#F4F7F5`)
- `--salud-accent-soft`: `#F6ECE0`

## Tipografía (local WOFF2, aislada en `/demos/salud`)
- **Display / Títulos:** `Source Serif 4` (500, 600), serena y confiable.
- **Cuerpo / UI:** `Lexend` (400, 500, 600), base `16px–17px`, diseñada para máxima legibilidad clínica.

## Composición y movimiento
- Ritmo amplio y aireado (`clamp(68px, 8vw, 116px)`), radios suaves (`16px` en contenedores, `10px` en inputs y botones).
- Transiciones suaves únicamente en `transform` y `opacity` (200ms). Respeto estricto a `prefers-reduced-motion`.
