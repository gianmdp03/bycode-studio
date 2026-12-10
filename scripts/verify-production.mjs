import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sitePath = path.join(root, 'src/config/site.ts');
const pricingPath = path.join(root, 'src/config/pricing.ts');
const distDir = path.join(root, 'dist');

const siteSource = fs.readFileSync(sitePath, 'utf8');
const pricingSource = fs.readFileSync(pricingPath, 'utf8');

const technicalFailures = [];
const commercialPending = [];

// 1. Check build artifacts
const requiredDistFiles = [
  'index.html',
  '404.html',
  'demos/salud.html',
  'demos/profesional.html',
  'demos/gastronomia.html',
  'robots.txt',
  '_headers',
  'sitemap-index.xml',
  'og/studio.png',
  'og/salud.png',
  'og/profesional.png',
  'og/gastronomia.png',
];

for (const rel of requiredDistFiles) {
  const full = path.join(distDir, rel);
  if (!fs.existsSync(full)) {
    technicalFailures.push(`Falta archivo de producción esperado en dist/: ${rel}`);
  }
}

// 2. Verify sitemap excludes demos and 404
const sitemapPath = path.join(distDir, 'sitemap-0.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  if (sitemapXml.includes('/demos/') || sitemapXml.includes('/404')) {
    technicalFailures.push('El sitemap incluye rutas de demos o 404 que deben estar excluidas.');
  }
} else {
  technicalFailures.push('No se encontró dist/sitemap-0.xml.');
}

// 3. Detect commercial configuration pending owner approval
const waMatch = siteSource.match(/const RAW_WHATSAPP_NUMBER\s*=\s*['"]([^'"]*)['"]/);
if (!waMatch || !/^\d{10,15}$/.test(waMatch[1])) {
  commercialPending.push(
    'Número comercial definitivo de WhatsApp pendiente en src/config/site.ts (RAW_WHATSAPP_NUMBER). Mientras tanto se usa el fallback de copia de mensaje.'
  );
}

const approvedMatch = pricingSource.match(/isApproved:\s*(true|false)/);
if (!approvedMatch || approvedMatch[1] !== 'true') {
  commercialPending.push(
    'Aprobación comercial de precios pendiente en src/config/pricing.ts (isApproved: false). La web muestra aviso explícito de valores ilustrativos.'
  );
}

const arsEnabled = /exchangeRate:\s*\{[\s\S]*?enabled:\s*true/.test(pricingSource);
const arsApproved = /exchangeRate:\s*\{[\s\S]*?approved:\s*true/.test(pricingSource);
if (arsEnabled && !arsApproved) {
  commercialPending.push(
    'Conversión USD/ARS habilitada pero sin aprobación en src/config/pricing.ts.'
  );
}

console.log('\n=== VERIFICACIÓN DE PRODUCCIÓN — BYCODE STUDIO ===\n');

if (technicalFailures.length === 0) {
  console.log('Estado técnico: OK (build estático, rutas, sitemap, headers y OG verificados).');
} else {
  console.error('Errores técnicos encontrados:');
  for (const err of technicalFailures) {
    console.error(`  [ERROR] ${err}`);
  }
}

if (commercialPending.length === 0) {
  console.log('Configuración comercial: COMPLETA Y APROBADA.');
} else {
  console.warn('\nDatos comerciales pendientes de aprobación del propietario:');
  for (const item of commercialPending) {
    console.warn(`  [PENDIENTE] ${item}`);
  }
  console.warn(
    '\nConsultá docs/DEPLOYMENT.md para completar estos datos antes de publicar en studio.bycode.com.ar.'
  );
}

if (technicalFailures.length > 0) {
  process.exit(1);
}
if (commercialPending.length > 0 && process.argv.includes('--strict')) {
  process.exit(2);
}
