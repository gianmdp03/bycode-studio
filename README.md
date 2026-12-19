# Bycode Studio

![Astro](https://img.shields.io/badge/Astro-7.5-BC52EE?style=flat-square&logo=astro&logoColor=white)
![Preact](https://img.shields.io/badge/Preact-11.3-673AB8?style=flat-square&logo=preact&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)

> Commercial **Astro 7** static website for **Bycode Studio** ([studio.bycode.com.ar](https://studio.bycode.com.ar)) — featuring an interactive price estimator and three independent, navigable industry demos inside one ultra-fast repository.

## Included Sites

| Route | Site | Description |
| :--- | :--- | :--- |
| `/` | **Bycode Studio** | Main commercial landing page + interactive `PriceEstimator` island |
| `/demos/salud` | **Clínica Albor** | Healthcare & clinic website demo |
| `/demos/profesional` | **Estudio Surco** | Professional services / architecture studio demo |
| `/demos/gastronomia` | **Tostadero Bruma** | Hospitality demo with filterable menu and reservations |
| `/404` | Custom 404 | Branded error page with proper HTTP 404 status |

## Tech Stack

- **Astro 7.5.0** (`output: 'static'`, `trailingSlash: 'never'`, `build.format: 'file'`)
- **Tailwind CSS 4.3.5** via `@tailwindcss/vite` (CSS-first configuration)
- **TypeScript 6.0.3** + `@astrojs/check`
- **Preact 11.3.0** used strictly for the deferred `PriceEstimator` island (`client:visible`)
- **@astrojs/sitemap** (indexes `/`, excludes `/demos/*` and `/404`)
- **Cloudflare Workers Static Assets** (`wrangler.jsonc` + `public/_headers`)
- **QA & Testing:** Node native test runner (`node --test`), Playwright, `@axe-core/playwright`, Lighthouse 13

## Getting Started

Requires **Node.js `>= 22.23.4`** (see `.node-version`).

```bash
npm ci
npm run dev
```

## Scripts & Quality Gates

```bash
npm run check              # Astro + TypeScript checks
npm run test               # Unit tests (pricing engine, currencies, validation, WhatsApp)
npm run build              # Static production build in ./dist
npm run preview            # Preview production build locally
npm run test:e2e           # Playwright E2E, accessibility (axe-core), no-JS & responsive (320px–1920px)
npm run validate           # Full gate: check + test + build + E2E
npm run audit:lighthouse   # Lighthouse mobile audit (3 runs per route, real median)
npm run verify:production  # Production config & placeholder checks
npm run cf:preview         # Local preview via Wrangler (port 8788)
```

## Documentation

- [`DESIGN.md`](DESIGN.md) — Visual and design system guidelines
- [`PRODUCT.md`](PRODUCT.md) — Product positioning and scope
- [`docs/DEPENDENCIES.md`](docs/DEPENDENCIES.md) — Dependency and runtime decisions
