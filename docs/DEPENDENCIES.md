# Dependencias y Compatibilidad — Bycode Studio

Fecha de verificación: **10 de diciembre de 2026**.

## Entorno de ejecución verificado
- **Node.js en máquina de desarrollo:** `v26.15.0`
- **Requisito mínimo (`engines.node` / `.node-version`):** `>=22.23.4` (requisito oficial de `astro@7.5.0`)
- **npm:** `12.2.3` (`engines.npm >=9.6.5`)

## Dependencias de producción (`dependencies`)

| Paquete | Versión instalada | Rol |
|---|---:|---|
| `astro` | `7.5.0` | Framework de generación estática (`output: 'static'`) y optimización de assets (`astro:assets`) |
| `tailwindcss` | `4.3.5` | Framework CSS-first con tokens aislados por ruta |
| `@tailwindcss/vite` | `4.3.5` | Integración oficial de Tailwind CSS v4 en Vite (reemplaza al obsoleto `@astrojs/tailwind`) |
| `@astrojs/preact` | `6.1.7` | Integración oficial de Preact para la isla interactiva `PriceEstimator` (`client:visible`) |
| `preact` | `11.3.0` | Runtime liviano únicamente para la isla del presupuestador |
| `@astrojs/sitemap` | `3.7.7` | Generación automática de `sitemap-index.xml` / `sitemap-0.xml` excluyendo demos y 404 |

## Dependencias de desarrollo (`devDependencies`)

| Paquete | Versión instalada | Rol |
|---|---:|---|
| `@astrojs/check` | `0.9.12` | Comprobación estática de tipos en archivos `.astro` y `.ts` |
| `typescript` | `6.0.3` | Compilador TypeScript (ver excepción documentada abajo) |
| `@playwright/test` | `1.65.2` | Pruebas E2E, sin JS, responsive y capturas reales |
| `@axe-core/playwright` | `4.14.1` | Auditoría automatizada WCAG 2.2 AA |
| `lighthouse` | `13.8.0` | Auditorías reales de Performance, Accessibility, Best Practices y SEO |
| `wrangler` | `4.173.0` | Validación local y soporte para despliegue manual en Cloudflare Workers Static Assets |

## Excepciones de compatibilidad documentadas

1. **TypeScript `6.0.3` en lugar de `7.0.2`:**
   - `npm view typescript@latest version` devolvió `7.0.2`.
   - Sin embargo, `npm view @astrojs/check@latest peerDependencies` exige `{ typescript: '^5.0.0 || ^6.0.0' }`.
   - Para mantener `astro check` 100% operativo y evitar `--force`, `--legacy-peer-deps` u overrides injustificados, se instaló la última versión estable compatible (`typescript@6.0.3`).
2. **Scripts postinstall en npm 12 (`allowScripts`):**
   - npm 12 bloqueó inicialmente los scripts postinstall de `esbuild@0.28.2` y `workerd@1.20261208.1`; se aprobaron explícitamente con `npm install-scripts approve esbuild workerd` para habilitar Vite/Astro y Wrangler local.
3. **Unit testing sin dependencias extra:**
   - Se utiliza el test runner nativo de Node.js (`node --test tests/unit/*.test.ts`) aprovechando soporte nativo de TypeScript en Node 22+/26, evitando agregar dependencias innecesarias.
