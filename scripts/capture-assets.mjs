import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const root = process.cwd();
const PORT = 4329;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const ARTIFACT_QA_DIR = path.join(root, 'qa-artifacts');

fs.mkdirSync(path.join(root, 'src/assets/studio'), { recursive: true });
fs.mkdirSync(path.join(root, 'public/og'), { recursive: true });
fs.mkdirSync(ARTIFACT_QA_DIR, { recursive: true });

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

function ogTemplateHtml({ bg, surface, ink, muted, accent, badge, title, subtitle, domain, fontCssUrl }) {
  return `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: "OgFont"; src: url("${fontCssUrl}") format("woff2"); font-weight: 400 700; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    width: 1200px;
    height: 630px;
    background: ${bg};
    color: ${ink};
    font-family: "OgFont", system-ui, sans-serif;
    display: flex;
    padding: 56px;
  }
  .frame {
    width: 100%;
    height: 100%;
    background: ${surface};
    border: 2px solid ${accent}44;
    border-radius: 20px;
    padding: 56px 64px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .badge {
    display: inline-block;
    background: ${accent};
    color: #ffffff;
    font-size: 20px;
    font-weight: 700;
    padding: 10px 22px;
    border-radius: 999px;
    letter-spacing: 0.01em;
  }
  .domain {
    font-size: 22px;
    font-weight: 600;
    color: ${muted};
  }
  h1 {
    margin: 0;
    font-size: 62px;
    line-height: 1.08;
    letter-spacing: -0.025em;
    max-width: 960px;
  }
  p {
    margin: 22px 0 0;
    font-size: 28px;
    line-height: 1.4;
    color: ${muted};
    max-width: 920px;
  }
  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 2px solid ${accent}2a;
    padding-top: 24px;
    font-size: 22px;
    color: ${muted};
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="top">
      <span class="badge">${badge}</span>
      <span class="domain">${domain}</span>
    </div>
    <div>
      <h1>${title}</h1>
      <p>${subtitle}</p>
    </div>
    <div class="footer">
      <span>Bycode Studio · Unidad comercial de Bycode Software</span>
      <span style="color:${accent};font-weight:700;">Argentina</span>
    </div>
  </div>
</body>
</html>`;
}

const server = spawn(
  process.platform === 'win32' ? 'cmd.exe' : 'npx',
  process.platform === 'win32'
    ? ['/c', `npx astro preview --host 127.0.0.1 --port ${PORT}`]
    : ['astro', 'preview', '--host', '127.0.0.1', '--port', String(PORT)],
  { stdio: 'pipe' }
);

try {
  await waitForServer(BASE_URL);
  const browser = await chromium.launch();

  // 1. Capture real demo previews (1280x800 crisp above-the-fold) for the Studio landing gallery
  const demos = [
    { id: 'salud', route: '/demos/salud' },
    { id: 'profesional', route: '/demos/profesional' },
    { id: 'gastronomia', route: '/demos/gastronomia' },
  ];

  const previewCtx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  });
  const previewPage = await previewCtx.newPage();

  for (const d of demos) {
    await previewPage.goto(`${BASE_URL}${d.route}`, { waitUntil: 'networkidle' });
    await previewPage.evaluate(() => document.fonts.ready);
    await previewPage.screenshot({
      path: path.join(root, `src/assets/studio/demo-${d.id}.png`),
      clip: { x: 0, y: 0, width: 1280, height: 800 },
    });
    console.log(`Captured real preview: src/assets/studio/demo-${d.id}.png`);
  }
  await previewCtx.close();

  // 2. Render crisp 1200x630 Open Graph PNGs for all 4 routes
  const ogConfigs = [
    {
      file: 'studio.png',
      bg: '#F5F4F0',
      surface: '#FFFFFF',
      ink: '#111315',
      muted: '#4A4F57',
      accent: '#1543E0',
      badge: 'Bycode Studio',
      title: 'Sitios web y software a medida que trabajan para tu negocio.',
      subtitle: 'Demos navegables reales, presupuestador interactivo y estándar de ingeniería de producto.',
      domain: 'studio.bycode.com.ar',
      fontCssUrl: `${BASE_URL}/fonts/studio/bricolage-grotesque-latin.woff2`,
    },
    {
      file: 'salud.png',
      bg: '#E4EEE9',
      surface: '#FFFFFF',
      ink: '#12312B',
      muted: '#3D5A53',
      accent: '#0D5C52',
      badge: 'Demo Sector Salud · Clínica Albor',
      title: 'Odontología integral y medicina preventiva en una experiencia serena.',
      subtitle: 'Demostración interactiva con especialidades, equipo ilustrativo y solicitud de turno guiada.',
      domain: 'studio.bycode.com.ar/demos/salud',
      fontCssUrl: `${BASE_URL}/fonts/salud/source-serif-4-latin.woff2`,
    },
    {
      file: 'profesional.png',
      bg: '#141312',
      surface: '#1D1B19',
      ink: '#F4F1EA',
      muted: '#B9B3A8',
      accent: '#C85A32',
      badge: 'Demo Servicios Profesionales · Estudio Surco',
      title: 'Arquitectura y diseño espacial en formato monografía editorial.',
      subtitle: 'Obras conceptuales con fichas técnicas interactivas, servicios y consulta contextual.',
      domain: 'studio.bycode.com.ar/demos/profesional',
      fontCssUrl: `${BASE_URL}/fonts/profesional/schibsted-grotesk-latin.woff2`,
    },
    {
      file: 'gastronomia.png',
      bg: '#F2E7D5',
      surface: '#FFFDF9',
      ink: '#231710',
      muted: '#5B463A',
      accent: '#9E3E14',
      badge: 'Demo Gastronomía · Tostadero Bruma',
      title: 'Café de especialidad y panadería con carta filtrable y reservas.',
      subtitle: 'Demostración de catálogo interactivo por categorías, consulta por producto y reserva de mesa.',
      domain: 'studio.bycode.com.ar/demos/gastronomia',
      fontCssUrl: `${BASE_URL}/fonts/gastronomia/bitter-latin.woff2`,
    },
  ];

  const ogCtx = await browser.newContext({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  const ogPage = await ogCtx.newPage();

  for (const cfg of ogConfigs) {
    await ogPage.setContent(ogTemplateHtml(cfg), { waitUntil: 'networkidle' });
    await ogPage.evaluate(() => document.fonts.ready);
    await ogPage.screenshot({
      path: path.join(root, 'public/og', cfg.file),
      type: 'png',
    });
    console.log(`Generated OG image: public/og/${cfg.file}`);
  }
  await ogCtx.close();

  await browser.close();
} finally {
  if (process.platform === 'win32' && server.pid) {
    spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    server.kill();
  }
}
