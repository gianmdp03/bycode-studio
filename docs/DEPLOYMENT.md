# Guía Manual de Despliegue — Cloudflare Workers Static Assets

Esta guía está pensada para que el propietario realice manualmente la configuración comercial final y el despliegue en **Cloudflare Workers Static Assets** bajo el dominio `https://studio.bycode.com.ar`. No utiliza Cloudflare Pages ni requiere backend.

---

## 1. Requisitos previos
- Node.js `>= 22.23.4` (recomendado usar la versión indicada en `.node-version`).
- npm `>= 9.6.5`.
- Cuenta de Cloudflare con acceso a **Workers & Pages** y a la zona DNS de `bycode.com.ar`.

---

## 2. Configuración comercial antes de publicar

Antes de generar el build definitivo de producción, revisá y actualizá estos dos archivos:

### 2.1. Configurar WhatsApp definitivo (`src/config/site.ts`)
Editá `RAW_WHATSAPP_NUMBER` con el número comercial oficial en formato internacional **solo dígitos** (sin `+`, espacios ni guiones):

```ts
const RAW_WHATSAPP_NUMBER = '5491112345678';
```

Al guardar un número válido (10 a 15 dígitos), todos los CTAs de la landing, del presupuestador y de las demos activarán automáticamente los enlaces `https://wa.me/...` con mensajes contextualizados.

### 2.2. Aprobar precios y eventual conversión ARS (`src/config/pricing.ts`)
1. Revisá los importes base (`projectTypes`), adicionales (`features`) y multiplicadores (`timelines`).
2. Cuando los valores estén aprobados comercialmente, cambiá:
   ```ts
   isApproved: true,
   ```
3. *(Opcional)* Si deseás habilitar la vista orientativa en ARS, configurá `exchangeRate`:
   ```ts
   exchangeRate: {
     enabled: true,
     approved: true,
     usdToArs: 1200, // tipo de cambio de referencia elegido
     referenceDate: '2026-12-10',
     disclaimer: 'Conversión orientativa en pesos argentinos según tipo de cambio de referencia configurado.',
   }
   ```

---

## 3. Instalación, verificación y build estático

Ejecutá desde la raíz del repositorio:

```bash
npm ci
npm run check
npm run test
npm run build
npm run verify:production -- --strict
```

El resultado estático completo se genera en la carpeta:

```text
./dist
```

Verificá que `dist/` contenga:
- `index.html`, `404.html`
- `demos/salud.html`, `demos/profesional.html`, `demos/gastronomia.html`
- `_headers`, `robots.txt`, `sitemap-index.xml`, `sitemap-0.xml`
- `og/studio.png`, `og/salud.png`, `og/profesional.png`, `og/gastronomia.png`
- `fonts/` y `_astro/`

---

## 4. Publicación manual en Cloudflare Workers Static Assets

El proyecto ya incluye el archivo `wrangler.jsonc` oficial para Static Assets (sin Worker script ni bindings innecesarios):

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "bycode-studio",
  "compatibility_date": "2026-12-10",
  "assets": {
    "directory": "./dist",
    "html_handling": "drop-trailing-slash",
    "not_found_handling": "404-page"
  }
}
```

### Opción A — Despliegue manual con Wrangler CLI (recomendada)
1. Iniciá sesión manualmente con tu cuenta de Cloudflare:
   ```bash
   npx wrangler login
   ```
2. Probá localmente antes de publicar (opcional):
   ```bash
   npm run cf:preview
   ```
3. Publicá los archivos estáticos en Cloudflare Workers:
   ```bash
   npx wrangler deploy
   ```
   Wrangler creará (o actualizará) el Worker `bycode-studio` y subirá automáticamente el contenido de `./dist` junto con `public/_headers`.

### Opción B — Integración desde el Dashboard de Cloudflare (Git)
Cloudflare Workers permite conectar directamente el repositorio Git desde el panel web:
1. En el Cloudflare Dashboard ingresá a **Compute (Workers) → Workers & Pages → Create → Import a repository**.
2. Seleccioná el repositorio `bycode-studio-web`.
3. Configurá el build:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Variable de versión de Node:** asegurá Node `>= 22.23.4`.
4. Cloudflare leerá `wrangler.jsonc` y desplegará `./dist` como Workers Static Assets.

*(Nota: Cloudflare Workers Static Assets se despliega vía Wrangler CLI o conexión Git; a diferencia del antiguo flujo Direct Upload de Pages, Workers utiliza `wrangler deploy` o Builds conectados a Git).*

---

## 5. Configurar el dominio personalizado `studio.bycode.com.ar`
1. En el Dashboard de Cloudflare abrí el Worker `bycode-studio`.
2. Andá a **Settings → Domains & Routes → Add → Custom Domain**.
3. Ingresá `studio.bycode.com.ar` y confirmá. Cloudflare creará el registro DNS y emitirá automáticamente el certificado SSL/TLS (HTTPS).

---

## 6. Checklist posterior a la publicación
- [ ] Verificar HTTPS activo en `https://studio.bycode.com.ar`.
- [ ] Comprobar acceso directo y recarga en:
  - `https://studio.bycode.com.ar/`
  - `https://studio.bycode.com.ar/demos/salud`
  - `https://studio.bycode.com.ar/demos/profesional`
  - `https://studio.bycode.com.ar/demos/gastronomia`
- [ ] Comprobar redirección 307 de `/demos/salud/` → `/demos/salud`.
- [ ] Comprobar que `/ruta-inexistente` devuelva código HTTP **404** y muestre la página personalizada `404.html`.
- [ ] Verificar `https://studio.bycode.com.ar/robots.txt` y `https://studio.bycode.com.ar/sitemap-index.xml` (sin demos ni 404).
- [ ] Comprobar headers de seguridad (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- [ ] Probar compartir `https://studio.bycode.com.ar` en WhatsApp / Open Graph Debugger para confirmar imagen `og/studio.png` y título.
- [ ] Ejecutar una medición de PageSpeed Insights / Lighthouse sobre la URL pública en HTTPS.
