# Design System — Demo Servicios Profesionales (`/demos/profesional`) · Estudio Surco

## Dirección artística
**Monografía Arquitectónica (Hormigón, Caliza y Terracota).** Sobriedad espacial, tipografía editorial monumental y protagonismo absoluto de la fotografía de obra. Contrasta dramáticamente con el resto del proyecto mediante bloques profundos de carbón mineral alternados con bandas de piedra caliza.

## Paleta (HEX verificados WCAG AA)
- `--pro-bg`: `#141312` (hormigón / carbón profundo)
- `--pro-surface`: `#1D1B19` (superficie arquitectónica oscura)
- `--pro-ink`: `#F4F1EA` (marfil piedra — contraste ~16.5:1 sobre `#141312`)
- `--pro-ink-muted`: `#B9B3A8` (contraste ~8.9:1 sobre `#141312`)
- `--pro-border`: `#322F2B` (filete sutil oscuro)
- `--pro-light-bg`: `#EBE7DF` (caliza cruda para bandas de respiro)
- `--pro-light-surface`: `#F7F5F0`
- `--pro-light-ink`: `#161513` (contraste ~15.4:1 sobre `#EBE7DF`)
- `--pro-light-muted`: `#4E4A44` (contraste ~7.2:1 sobre `#EBE7DF`)
- `--pro-light-border`: `#CFC9BE`
- `--pro-accent`: `#E27952` (terracota luminosa sobre oscuro — contraste ~6.3:1)
- `--pro-accent-on-light`: `#A8431F` (terracota profunda sobre caliza/blanco — contraste ~5.7:1)

## Tipografía (local WOFF2, aislada en `/demos/profesional`)
- **Display / Títulos:** `Bodoni Moda` (400) a escala monumental para obras y filosofía (seleccionada tras auditoría de Impeccable para reemplazar `Instrument Serif` y evitar saturación tipográfica).
- **Cuerpo / Fichas técnicas:** `Schibsted Grotesk` (400, 500, 600), precisión geométrica para especificaciones y navegación.

## Composición y movimiento
- Radios mínimos y arquitectónicos (`2px`–`4px`), divisores de 1px, fotografía de gran formato.
- Exploración de proyectos mediante `<dialog>` nativo accesible con foco gestionado y cierre con Escape.
- Transiciones contenidas (`transform` y `opacity`, 240ms), sin efectos superfluos.
