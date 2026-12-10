# AGENTS.md — Bycode Studio Workspace Guide

## Propósito del proyecto
Repositorio único (`bycode-studio-web`) de **Bycode Studio** (`https://studio.bycode.com.ar`), unidad comercial de **Bycode Software** (`https://bycode.com.ar`). Incluye el sitio comercial principal con presupuestador interactivo y tres demos completas e independientes (`/demos/salud`, `/demos/profesional`, `/demos/gastronomia`).

## Arquitectura y reglas clave
- **Generación estática pura (`output: 'static'`)** con Astro 7, Tailwind CSS v4 (`@tailwindcss/vite`), TypeScript 6 (compatible con `@astrojs/check`) y Preact únicamente para la isla del presupuestador (`client:visible`).
- **Rutas obligatorias (sin trailing slash):** `/`, `/demos/salud`, `/demos/profesional`, `/demos/gastronomia` y `404`.
- **Aislamiento de estilos y fuentes:** cada web carga únicamente sus propios tokens CSS y sus fuentes locales WOFF2.
- **Rendimiento:** animar exclusivamente `transform` y `opacity`; prohibido `transition: all` y scroll hijacking; respetar `prefers-reduced-motion`; contenido visible por defecto sin JS.
- **Veracidad estricta:** no inventar clientes, premios, testimonios reales, matrículas médicas, teléfonos ni condiciones comerciales no aprobadas.
- **Configuración comercial centralizada:** `src/config/site.ts` (WhatsApp, dominio, contacto) y `src/config/pricing.ts` (precios ilustrativos con bandera `isApproved`).

## Documentación persistente
- `PRODUCT.md`: verdad del producto (esquema Impeccable).
- `DESIGN.md`: sistemas de diseño definitivos implementados.
- `design-system/*/MASTER.md`: tokens y lineamientos por sitio (convención UI UX Pro Max).
- `docs/DESIGN_RESEARCH.md`: hallazgos de Inspo MCP, UI UX Pro Max e Impeccable.
- `docs/IMPLEMENTATION_PLAN.md`: plan maestro de fases.
- `docs/PROGRESS.md`: estado vivo de fases, gates y correcciones.
- `docs/TECHNICAL_DECISIONS.md` y `docs/DEPENDENCIES.md`: arquitectura, versiones y excepciones.
- `docs/ASSET_CREDITS.md`: procedencia y licencias de imágenes/fuentes.
- `docs/QA_REPORT.md`: resultados reales de pruebas y Lighthouse.
- `docs/DEPLOYMENT.md`: guía manual de publicación en Cloudflare Workers Static Assets.
