# Reporte de Calidad, Pruebas y Rendimiento — Bycode Studio

Fecha de ejecución: **10 de diciembre de 2026**  
Entorno: Windows · Node.js `v26.15.0` · npm `12.2.3` · Chromium headless (Playwright `1.65.2`) · Lighthouse `13.8.0` sobre build estático de producción (`npm run build` + `npm run preview`).

---

## 1. Lighthouse Mobile (mediana de 3 mediciones reales por ruta)

Perfil: Mobile emulado (`412×823`, `deviceScaleFactor: 1.75`, throttling estándar de Lighthouse 13.8.0).

| Ruta | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | FCP |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | **100** | **100** | **100** | **100** | 907 ms | 0.0000 | 0 ms | 817 ms |
| `/demos/salud` | **100** | **100** | **100** | **69*** | 761 ms | 0.0000 | 8 ms | 759 ms |
| `/demos/profesional` | **100** | **100** | **100** | **69*** | 1.285 ms | 0.0000 | 34 ms | 1.072 ms |
| `/demos/gastronomia` | **100** | **100** | **100** | **69*** | 1.293 ms | 0.0000 | 0 ms | 1.071 ms |

*\*Nota SEO en demos:* el puntaje de 69 en las tres demos responde exclusivamente a la etiqueta obligatoria `<meta name="robots" content="noindex, follow">`, mantenida de forma intencional para no indexar negocios ficticios. Todos los demás criterios SEO (título, descripción, enlaces rastreables, fuentes legibles, tap targets) aprueban al 100%.

*Nota sobre Core Web Vitals:* LCP, CLS y TBT corresponden a mediciones de laboratorio sobre `dist/`. El INP real de campo solo puede medirse tras la publicación en producción con tráfico real; en laboratorio, TBT se mantiene entre `0 ms` y `34 ms`.

---

## 2. Presupuestos de recursos y análisis de bundles (`dist/_astro/`)

| Ruta | JS inicial (gzip) | Isla diferida (gzip) | CSS (gzip) | Fuentes transferidas | Transferencia inicial móvil | Preact cargado al inicio |
|---|---:|---:|---:|---:|---:|---|
| `/` | **1,55 KB** | **17,62 KB** (`client:visible`) | **9,70 KB** | **73,0 KB** | **190,7 KB** | No (diferido) |
| `/demos/salud` | **3,42 KB** | 0 KB | **9,62 KB** | **88,5 KB** | **189,8 KB** | No |
| `/demos/profesional` | **3,71 KB** | 0 KB | **9,71 KB** | **60,0 KB** | **188,8 KB** | No |
| `/demos/gastronomia` | **3,86 KB** | 0 KB | **9,56 KB** | **57,1 KB** | **179,7 KB** | No |

Todos los presupuestos técnicos del brief se cumplen con amplio margen:
- JS inicial landing: `1,55 KB` gzip (objetivo ≤ 20 KB).
- Isla Preact presupuestador: `17,62 KB` gzip (objetivo ≤ 45 KB).
- JS inicial de cada demo: `3,42–3,86 KB` gzip (objetivo ≤ 15 KB).
- CSS por ruta: `9,56–9,71 KB` gzip (objetivo ≤ 45 KB).
- Fuentes por ruta: `57,1–88,5 KB` (objetivo ≤ 130 KB), 100% autoalojadas WOFF2 y aisladas por ruta.
- Imagen LCP mobile: `15,0–35,7 KB` en AVIF (objetivo ≤ 180 KB).
- Transferencia inicial mobile: `179,7–190,7 KB` (objetivo ≤ 500 KB).

---

## 3. Fluidez de scroll (muestreo rAF en viewport móvil `390×844`)

| Ruta | Frames muestreados | Promedio por frame | Frames > 33,4 ms |
|---|---:|---:|---:|
| `/` | 33 | 16,67 ms | 0 |
| `/demos/salud` | 33 | 16,66 ms | 0 |
| `/demos/profesional` | 32 | 16,67 ms | 0 |
| `/demos/gastronomia` | 34 | 16,67 ms | 0 |

Scroll 100% nativo, sin scroll hijacking, animaciones restringidas a `transform` y `opacity`, con soporte completo a `prefers-reduced-motion`.

---

## 4. Pruebas automatizadas ejecutadas

- **TypeScript & Astro (`npm run check`):** 0 errores, 0 advertencias (31 archivos analizados).
- **Unit tests (`npm run test` — Node native test runner):** **11/11 aprobados** (`tests/unit/pricing.test.ts`, `tests/unit/whatsapp.test.ts`):
  - Cálculo base para las 4 categorías, deduplicación y no doble cobro de WhatsApp incluido, multiplicador prioridad `×1,25`, redondeo a múltiplos de USD 25, conversión ARS condicional, rechazo de configuraciones inválidas/negativas, normalización y codificación única de WhatsApp con acentos/saltos de línea, validación de fechas pasadas y comensales.
- **E2E, Modo Claro/Oscuro, Accesibilidad, Sin JS y Responsive (`npm run test:e2e` — Playwright Chromium Desktop + Pixel 7 Mobile):** **40/40 aprobados**:
  - Navegación, canonical, `lang="es-AR"`, `noindex` en demos, regreso a Studio y página `404` con HTTP 404.
  - Selector de tema visible en escritorio y móvil, alternancia sin FOUC y persistencia sincronizada (`bycode-theme`) entre `/`, `/demos/salud`, `/demos/profesional` y `/demos/gastronomia`.
  - Presupuestador: cambios de categoría/adicionales/prioridad, vista previa dinámica, reinicio, preselección desde servicios previa a hidratación y desde `?proyecto=`.
  - Clínica Albor: selección rápida de especialidad, validación, solicitud simulada y FAQ nativo.
  - Estudio Surco: apertura de ficha técnica en `<dialog>` nativo, cierre con `Escape`, consulta prellenada y validación.
  - Tostadero Bruma: filtrado de 14 productos por categoría (`aria-pressed`), restauración total, rechazo de fechas pasadas y reserva simulada.
  - **Axe-core WCAG 2.2 AA (`@axe-core/playwright`):** **0 violaciones críticas ni graves** en las cuatro rutas tanto en **modo claro** como en **modo oscuro** (16 auditorías combinadas desktop + móvil).
  - **Sin JavaScript (`javaScriptEnabled: false`):** contenido visible, `<noscript>` en presupuestador, FAQ nativo operable y catálogo gastronómico completo de 14 ítems accesible.
  - **Responsive (`320`, `375`, `390`, `430`, `768`, `1024`, `1280`, `1440`, `1920` px):** **0 desbordamientos horizontales** en las 4 rutas.
- **Impeccable Detector (`impeccable detect --json`):** **0 hallazgos (`[]`)** tras reemplazar `Instrument Serif` por `Bodoni Moda` en `/demos/profesional`.
- **Cloudflare Workers Static Assets local (`wrangler dev` via `scripts/verify-workers-local.mjs`):**
  - HTTP 200 en `/`, `/demos/salud`, `/demos/profesional`, `/demos/gastronomia`, `/robots.txt`, `/sitemap-index.xml`, `/og/studio.png`.
  - Redirección `307` de `/demos/salud/` → `/demos/salud` (`html_handling: "drop-trailing-slash"`).
  - HTTP `404` real en rutas inexistentes sirviendo `404.html` (`not_found_handling: "404-page"`).
  - Headers de seguridad activos (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`).

---

## 5. Problemas encontrados y correcciones aplicadas
1. **`typescript@7.0.2` vs `@astrojs/check@0.9.12`:** se fijó `typescript@6.0.3` para mantener compatibilidad oficial sin `--force` ni `--legacy-peer-deps`.
2. **Importaciones relativas en `node --test`:** se agregaron extensiones `.ts` en `src/lib/*.ts` para permitir ejecución directa nativa con Node 26.
3. **Advertencia `overused-font` de Impeccable en `/demos/profesional`:** se sustituyó `Instrument Serif` por `Bodoni Moda` autoalojada (`14,2 KB`), logrando `0` hallazgos.
4. **Equilibrio del primer viewport:** se ajustaron escalas de H1, relación `aspect-[4/3]` en heroes de Salud/Gastronomía y la grilla de 3 demos en la placa del hero de Bycode Studio tras inspeccionar capturas reales.
5. **Cuota de generación de imágenes (`HTTP 429`):** tras generar 13 fotografías editoriales dedicadas, se diseñaron dos láminas técnicas vectoriales arquitectónicas (`public/arch/project-dique.svg`, `project-serrano.svg`) para completar los 4 casos de Estudio Surco y una carta editorial sin repetición de fotos en Tostadero Bruma.
6. **Señal real de hidratación en `PriceEstimator.tsx`:** durante la validación limpia final se detectó que `data-hydrated="true"` se emitía en SSR antes de adjuntar listeners de Preact; se corrigió mediante estado `hydrated` actualizado en `useEffect`, eliminando cualquier carrera de hidratación diferida (`client:visible`).

---

## 6. Limitaciones reales documentadas
- Las pruebas automatizadas E2E se ejecutaron sobre **Chromium (Desktop Chrome y emulación móvil Pixel 7)**. Firefox y WebKit no estaban instalados localmente en este entorno de Windows y no se declara haberlos ejecutado.
- La conformidad WCAG 2.2 AA fue validada con `axe-core`, Lighthouse (100/100 en las 4 rutas) y revisión de teclado/foco/contraste, sin sustituir una auditoría manual con lectores de pantalla reales en dispositivos físicos.
- Datos comerciales pendientes de aprobación del propietario (detectados automáticamente por `npm run verify:production`): `RAW_WHATSAPP_NUMBER` en `src/config/site.ts` e `isApproved: true` en `src/config/pricing.ts`.
