# Design System — Demo Gastronomía y Comercio (`/demos/gastronomia`) · Tostadero Bruma

## Dirección artística
**Tostadero Artesanal & Panadería Viva.** Cálida, luminosa y apetitosa. Evoca papel de panadería, café recién tostado, caramelo horneado y notas botánicas, poniendo las fotografías y la carta navegable en primer plano.

## Paleta (HEX verificados WCAG AA)
- `--gastro-bg`: `#FBF5EC` (pergamino de avena cálido)
- `--gastro-surface`: `#FFFDF9` (crema luminosa)
- `--gastro-surface-warm`: `#F2E7D5` (masa horneada suave)
- `--gastro-ink`: `#231710` (espresso profundo — contraste ~15.8:1)
- `--gastro-ink-muted`: `#5B463A` (cacao suave — contraste ~7.9:1)
- `--gastro-border`: `#DFD0BA`
- `--gastro-primary`: `#9E3E14` (caramelo tostado — contraste ~6.4:1 con blanco)
- `--gastro-primary-hover`: `#7E300E`
- `--gastro-secondary`: `#2E4A33` (hoja pistacho / salvia oscura — contraste ~9.5:1 con blanco)
- `--gastro-dark-bg`: `#231710` (banda de tostadero y footer)
- `--gastro-dark-ink`: `#FBF5EC`
- `--gastro-dark-muted`: `#D4C3B0`

## Tipografía (local WOFF2, aislada en `/demos/gastronomia`)
- **Display / Títulos:** `Bitter` (600, 700), slab-serif cálida, editorial y artesanal.
- **Cuerpo / Carta y precios:** `Karla` (400, 500, 600), ágil y clara con `tabular-nums` en importes.

## Composición y movimiento
- Filtros de carta interactivos con botones semánticos (`aria-pressed`), cero salto de scroll y catálogo completo accesible sin JavaScript.
- Formulario de reserva simulada con validación de fecha mínima y confirmación inmediata.
- Radios táctiles (`12px` en platos, `9999px` en filtros), animaciones solo en `transform` y `opacity`.
