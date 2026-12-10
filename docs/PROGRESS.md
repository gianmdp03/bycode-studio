# Progreso de Ejecución — Bycode Studio

| Fase | Estado | Notas / Gate |
|---|---|---|
| Fase 0 — Investigación, setup y fundamentos | Completada | Versiones verificadas, Context7 consultado, Inspo + UI UX Pro Max + Impeccable aplicados, 4 sistemas de diseño y 8 fuentes WOFF2 locales configuradas. |
| Fase 1 — Sitio principal + Presupuestador | Completada | `/` completo con isla Preact `PriceEstimator` (`client:visible`), preselección desde servicios, fallback `<noscript>`, WhatsApp dinámico + copia y `404.astro`. |
| Fase 2 — Demo Salud (`/demos/salud`) | Completada | Clínica Albor: identidad botánico-clínica, 5 fotos editoriales, 6 especialidades, equipo ilustrativo, solicitud simulada sin datos sensibles y FAQ nativo. |
| Fase 3 — Demo Profesional (`/demos/profesional`) | Completada | Estudio Surco: monografía oscura/caliza (`Bodoni Moda` + `Schibsted Grotesk`), 4 obras conceptuales con `<dialog>` nativo accesible y consulta simulada. |
| Fase 4 — Demo Gastronomía (`/demos/gastronomia`) | Completada | Tostadero Bruma: carta de 14 productos en 4 categorías con filtros nativos TS (100% visible sin JS), consultas por producto y reserva simulada validada. |
| Fase 5 — Assets, capturas, inspección y refinamiento | Completada | Capturas reales de las 3 demos integradas en `/`, 4 OG PNG 1200×630 generados, inspección visual desktop/mobile y 0 hallazgos en `impeccable detect`. |
| Fase 6 — Testing automatizado | Completada | 11/11 unit tests (`node --test`), 30/30 E2E/Axe/No-JS/9-viewports (`playwright`), `verify:production` operativo. |
| Fase 7 — Auditoría de rendimiento y Lighthouse | Completada | Lighthouse Mobile mediana 3x: `100/100/100/100` en `/` y `100/100/100` (SEO 69 por `noindex` intencional) en las 3 demos. CLS `0`, LCP ≤ 1,3s. |
| Fase 8 — Cloudflare Workers y validación final | Completada | `wrangler.jsonc`, `public/_headers`, verificación local con `wrangler dev`, documentación completa y build final limpio en `dist/`. |
