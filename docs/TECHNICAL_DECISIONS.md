# Decisiones Técnicas — Bycode Studio

## 1. Generación estática y enrutamiento canónico sin trailing slash
- `astro.config.mjs` configura `output: 'static'`, `trailingSlash: 'never'` y `build: { format: 'file' }`.
- Esto genera exactamente `dist/index.html`, `dist/404.html`, `dist/demos/salud.html`, `dist/demos/profesional.html` y `dist/demos/gastronomia.html`.
- Se alinea de forma nativa con `wrangler.jsonc`:
  - `assets.html_handling: "drop-trailing-slash"` (redirige `/demos/salud/` a `/demos/salud` con 307 y sirve la ruta limpia).
  - `assets.not_found_handling: "404-page"` (sirve `dist/404.html` con estado HTTP 404).

## 2. Arquitectura de islas y presupuesto de JavaScript
- Todas las páginas y secciones de contenido son HTML estático renderizado en build por Astro.
- Únicamente el presupuestador interactivo (`src/components/islands/PriceEstimator.tsx`) utiliza Preact con `client:visible`, evitando cargar Preact en las tres demos y difiriendo la hidratación hasta que el usuario llega al configurador.
- La preselección desde los servicios (`data-preselect-project`) utiliza un puente liviano (`window.__BYCODE_PRESELECT__` + `?proyecto=` + `CustomEvent('bycode:select-project')`) que funciona incluso antes de hidratar la isla.
- Las FAQ usan `<details>` / `<summary>` nativo, los proyectos de Estudio Surco usan `<dialog>` nativo accesible y los filtros de Tostadero Bruma usan TypeScript nativo sin framework.

## 3. Aislamiento total de estilos y tipografías
- Cada web importa su propio archivo CSS de Tailwind v4 (`src/styles/studio.css`, `salud.css`, `profesional.css`, `gastronomia.css`) con sus tokens `@theme` y `@font-face` dedicados.
- Cada layout precarga únicamente los 2 archivos WOFF2 variables (`latin`) correspondientes a su ruta. Ninguna ruta descarga fuentes o estilos de las otras webs.

## 4. Optimización de imágenes
- Las fotografías locales y las capturas reales de las demos se procesan con `astro:assets` (`<Picture formats={['avif', 'webp']} />`) con dimensiones explícitas, `srcset`/`sizes`, `loading="eager"` + `fetchpriority="high"` únicamente en el recurso LCP del hero y `loading="lazy"` debajo del primer viewport.

## 5. Animaciones y scroll
- Scroll 100% nativo (sin Lenis, Locomotive ni listeners de scroll continuos).
- Transiciones y reveals restringidos estrictamente a `transform` y `opacity`.
- Un único `IntersectionObserver` opcional que ejecuta `unobserve` tras la primera aparición, mantiene el contenido visible si JS falla y respeta `prefers-reduced-motion: reduce`.

## 6. WhatsApp y configuración comercial centralizada
- `src/config/site.ts` y `src/config/pricing.ts` concentran número de WhatsApp, precios ilustrativos, bandera `isApproved` y eventual conversión USD/ARS.
- Si no hay número válido configurado, los botones muestran un fallback accesible de copia del mensaje con `aria-live="polite"`, evitando enlaces rotos o números inventados.
- El selector de moneda USD/ARS solo se renderiza si `exchangeRate.enabled && exchangeRate.approved && usdToArs > 0`.

## 7. Preparación para internacionalización futura (i18n)
- Todos los textos comerciales y de demos viven en módulos tipados bajo `src/content/es/` (`studio.ts`, `salud.ts`, `profesional.ts`, `gastronomia.ts`), listos para duplicar bajo `src/content/en/` cuando se incorpore la versión en inglés. No se muestra selector de idioma inactivo.

## 8. Seguridad en sitio estático
- `public/_headers` define `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictiva y caché inmutable para `/fonts/*` y `/_astro/*`.
- Sin trackers, cookies innecesarias, backend ni recolección de datos sensibles.
