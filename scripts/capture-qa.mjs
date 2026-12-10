import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const root = process.cwd();
const PORT = 4331;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const OUT_DIR = path.join(root, 'qa-artifacts');
fs.mkdirSync(OUT_DIR, { recursive: true });

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 350));
  }
  throw new Error('Server timeout');
}

const server = spawn(
  process.platform === 'win32' ? 'cmd.exe' : 'npx',
  process.platform === 'win32'
    ? ['/c', `npx astro preview --host 127.0.0.1 --port ${PORT}`]
    : ['astro', 'preview', '--host', '127.0.0.1', '--port', String(PORT)],
  { stdio: 'pipe' }
);

const routes = [
  { slug: 'studio', path: '/' },
  { slug: 'salud', path: '/demos/salud' },
  { slug: 'profesional', path: '/demos/profesional' },
  { slug: 'gastronomia', path: '/demos/gastronomia' },
];

try {
  await waitForServer(BASE_URL);
  const browser = await chromium.launch();

  for (const theme of ['light', 'dark']) {
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    await desktopCtx.addInitScript((t) => {
      localStorage.setItem('bycode-theme', t);
    }, theme);
    const dPage = await desktopCtx.newPage();

    for (const r of routes) {
      await dPage.goto(`${BASE_URL}${r.path}`, { waitUntil: 'networkidle' });
      await dPage.evaluate(() => document.fonts.ready);
      await dPage.screenshot({
        path: path.join(OUT_DIR, `${r.slug}-${theme}-desktop-fold.png`),
        clip: { x: 0, y: 0, width: 1440, height: 900 },
      });
      if (r.slug === 'studio' && theme === 'dark') {
        await dPage.locator('#presupuestador').scrollIntoViewIfNeeded();
        await dPage.waitForTimeout(300);
        await dPage.screenshot({
          path: path.join(OUT_DIR, `studio-dark-estimator.png`),
        });
      }
    }
    await desktopCtx.close();

    const mobileCtx = await browser.newContext({
      viewport: { width: 375, height: 812 },
      reducedMotion: 'reduce',
    });
    await mobileCtx.addInitScript((t) => {
      localStorage.setItem('bycode-theme', t);
    }, theme);
    const mPage = await mobileCtx.newPage();

    for (const r of routes) {
      await mPage.goto(`${BASE_URL}${r.path}`, { waitUntil: 'networkidle' });
      await mPage.evaluate(() => document.fonts.ready);
      await mPage.screenshot({
        path: path.join(OUT_DIR, `${r.slug}-${theme}-mobile-fold.png`),
        clip: { x: 0, y: 0, width: 375, height: 812 },
      });
    }
    await mobileCtx.close();
  }

  console.log('Captured all 16 light & dark desktop/mobile screenshots + dark estimator shot.');
  await browser.close();
} finally {
  if (process.platform === 'win32' && server.pid) {
    spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    server.kill();
  }
}
