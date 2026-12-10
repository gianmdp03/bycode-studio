# Bycode Studio (`bycode-studio-web`)

Sitio comercial oficial de **Bycode Studio** (`https://studio.bycode.com.ar`), unidad comercial de **Bycode Software** (`https://bycode.com.ar`), construido en un único repositorio estático con **cuatro webs completas e independientes**:

- `/` — Sitio comercial principal de **Bycode Studio** + presupuestador interactivo.
- `/demos/salud` — **Clínica Albor** (demo navegable del sector salud y consultorios).
- `/demos/profesional` — **Estudio Surco** (demo navegable de servicios profesionales / arquitectura).
- `/demos/gastronomia` — **Tostadero Bruma** (demo navegable de gastronomía con carta filtrable y reservas).
- `/404` — Página de error personalizada con código HTTP 404.

---

## Stack y versiones

- **Astro** `7.5.0` (`output: 'static'`, `trailingSlash: 'never'`, `build.format: 'file'`)
- **Tailwind CSS** `4.3.5` mediante `@tailwindcss/vite` `4.3.5` (configuración CSS-first)
- **TypeScript** `6.0.3` + `@astrojs/check` `0.9.12` (ver `docs/DEPENDENCIES.md`)
- **Preact** `11.3.0` + `@astrojs/preact` `6.1.7` únicamente en la isla diferida `PriceEstimator` (`client:visible`)
- **@astrojs/sitemap** `3.7.7` (indexa `/`, excluye `/demos/*` y `/404`)
- **Cloudflare Workers Static Assets** (`wrangler.jsonc` + `public/_headers`)
- **Testing & QA:** Node native test runner (`node --test`), Playwright `1.65.2`, `@axe-core/playwright` `4.14.1`, Lighthouse `13.8.0`

## Requisitos

- Node.js `>= 22.23.4` (ver `.node-version`)
- npm `>= 9.6.5`

## Instalación y comandos

```bash
# Instalación reproducible
npm ci

# Servidor de desarrollo
npm run dev

# Comprobación de tipos Astro + TypeScript
npm run check

# Unit tests (motor de precios, monedas, validaciones, WhatsApp)
npm run test

# Build estático definitivo en ./dist
npm run build

# Previsualización local del build de producción
npm run preview

# Pruebas E2E, accesibilidad (axe-core), sin JS y responsive (320px–1920px)
npm run test:e2e

# Validación completa (check + unit tests + build + E2E)
npm run validate

# Auditoría Lighthouse Mobile (3 corridas por ruta, mediana real)
npm run audit:lighthouse

# Verificación de producción y detección de datos comerciales pendientes
npm run verify:production

# Previsualización local con Cloudflare Workers Static Assets
npm run cf:preview
```

## Estructura principal

```text
src/
├── assets/          # Fotografías locales y capturas reales optimizadas por astro:assets
├── components/
│   ├── common/      # SeoHead.astro, DemoBanner.astro
│   ├── islands/     # PriceEstimator.tsx (única isla Preact, client:visible)
│   └── studio/      # StudioHeader.astro, StudioFooter.astro
├── config/
│   ├── site.ts      # Dominio, WhatsApp, SEO base, configuración i18n
│   ├── pricing.ts   # Precios, adicionales, multiplicadores, bandera isApproved, USD/ARS
│   ├── products.ts  # DoctorChart y Pointly (datos verificados)
│   └── demos.ts     # Metadatos de las tres demos
├── content/es/      # Textos tipados en español argentino (studio, salud, profesional, gastronomia)
├── layouts/         # 4 layouts aislados (StudioLayout, SaludLayout, ProfesionalLayout, GastronomiaLayout)
├── lib/             # pricing.ts, currency.ts, whatsapp.ts, validation.ts
├── pages/           # index.astro, 404.astro, demos/{salud,profesional,gastronomia}.astro
├── scripts/         # reveal.ts, whatsapp-fallback.ts
└── styles/          # 4 hojas CSS Tailwind v4 independientes con fuentes WOFF2 locales aisladas
```

## Mantenimiento comercial rápido

- **Cambiar número de WhatsApp:** editá `RAW_WHATSAPP_NUMBER` en `src/config/site.ts`. Si queda vacío, los botones activan automáticamente el fallback de copia del mensaje.
- **Editar o aprobar precios:** modificá `src/config/pricing.ts` y cambiá `isApproved: true` una vez aprobados comercialmente. Opcionalmente habilitá `exchangeRate` (`enabled: true`, `approved: true`, `usdToArs`, `referenceDate`) para activar el selector USD/ARS.
- **Editar textos comerciales o productos gastronómicos:** editá los módulos tipados bajo `src/content/es/`.
- **Imágenes:** colocá nuevas fotos en `src/assets/` e importalas mediante `<Picture>` de `astro:assets`. Consultá `docs/ASSET_CREDITS.md`.
- **Sistemas de diseño:** documentados en `DESIGN.md` y `design-system/*/MASTER.md`.
- **Incorporación futura de inglés:** la arquitectura de `src/content/es/` y `siteConfig.i18n` permite agregar `src/content/en/` y rutas `/en` sin refactorizar la lógica comercial.

## Publicación manual

El repositorio **no publica automáticamente**. Seguí la guía paso a paso en [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) para completar la configuración comercial y desplegar `./dist` manualmente en Cloudflare Workers Static Assets (`studio.bycode.com.ar`).
