# Plan de Implementación — Bycode Studio

## Fases de ejecución autónoma

- **Fase 0 — Investigación, setup y fundamentos:**
  Verificación de versiones (Node, npm, Astro 7, Tailwind CSS 4, TypeScript 6 por peerDep de `@astrojs/check`, Preact 11, Playwright, Wrangler), consulta técnica en Context7, investigación visual en Inspo MCP + UI UX Pro Max + Impeccable, definición de los 4 sistemas de diseño, descarga local de fuentes WOFF2 y creación de `src/config/site.ts`, `src/config/pricing.ts`, `src/lib/pricing.ts`, `src/lib/currency.ts`, `src/lib/whatsapp.ts` y `src/lib/validation.ts`.
- **Fase 1 — Sitio principal Bycode Studio (`/`) + Presupuestador interactivo:**
  Arquitectura editorial en Astro estático, propuesta de valor, servicios con preselección directa del presupuestador, autoridad técnica verificada (Bycode Software, DoctorChart, Pointly), galería de demos (actualizada con capturas reales en Fase 5), isla Preact `PriceEstimator` (`client:visible`) + fallback `<noscript>`, proceso, FAQ nativo `<details>`, contacto WhatsApp contextual y `404.astro`.
- **Fase 2 — Demo Salud (`/demos/salud` — Clínica Albor):**
  Identidad botánico-clínica independiente, especialidades, equipo ilustrativo, instalaciones, solicitud de turno simulada (sin datos médicos sensibles), horarios/ubicación ilustrativos, FAQ y barra discreta de demo.
- **Fase 3 — Demo Servicios Profesionales (`/demos/profesional` — Estudio Surco):**
  Identidad oscura/caliza de arquitectura, 4 proyectos conceptuales explorables en `<dialog>` nativo accesible, servicios, filosofía y formulario de consulta contextual simulada.
- **Fase 4 — Demo Gastronomía (`/demos/gastronomia` — Tostadero Bruma):**
  Identidad artesanal de café y masa madre, carta de 14 productos tipados con filtros nativos en TypeScript (sin framework JS, accesible sin JS), consulta contextual por producto y reserva simulada con validación de fecha.
- **Fase 5 — Generación de assets definitivos, capturas reales, inspección visual y refinamiento:**
  Generación de fotografías e imágenes Open Graph (1200×630) mediante `image-generator` y optimización con `astro:assets`; captura real de las 3 demos para la landing principal; inspección visual en 9 resoluciones (320px a 1920px) + crítica y refinamiento con Impeccable (`detect`, `shot`).
- **Fase 6 — Testing automatizado:**
  Unit tests con `node --test` (precios, moneda, validación, WhatsApp), E2E + Axe accessibility + pruebas sin JS con Playwright, y script `verify:production`.
- **Fase 7 — Auditoría de rendimiento y optimización:**
  Mediciones reales de Lighthouse sobre `dist/` (3 corridas por ruta, mediana), análisis de bundles JS/CSS/fuentes/imágenes y trazas de fluidez de scroll vía CDP/Playwright.
- **Fase 8 — Cloudflare Workers Static Assets y entrega final:**
  Configuración `wrangler.jsonc` y `public/_headers`, validación local con Wrangler, documentación definitiva (`README.md`, `DESIGN.md`, `docs/QA_REPORT.md`, `docs/DEPLOYMENT.md`, `docs/ASSET_CREDITS.md`), validación limpia (`npm ci`, `check`, `test`, `build`, `test:e2e`, `validate`).
