import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import lighthouse from 'lighthouse';
import { chromium } from '@playwright/test';

const root = process.cwd();
const PORT = 4332;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const OUT_DIR = path.join(root, 'qa-artifacts');
fs.mkdirSync(OUT_DIR, { recursive: true });

const ROUTES = ['/', '/demos/salud', '/demos/profesional', '/demos/gastronomia'];
const RUNS_PER_ROUTE = 3;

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
  throw new Error('Preview server did not start in time');
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(2))
    : sorted[mid];
}

const server = spawn(
  process.platform === 'win32' ? 'cmd.exe' : 'npx',
  process.platform === 'win32'
    ? ['/c', `npx astro preview --host 127.0.0.1 --port ${PORT}`]
    : ['astro', 'preview', '--host', '127.0.0.1', '--port', String(PORT)],
  { stdio: 'pipe' }
);

const debugPort = 9222;
const browser = await chromium.launch({
  headless: true,
  args: [
    `--remote-debugging-port=${debugPort}`,
    '--no-sandbox',
    '--disable-gpu',
  ],
});

try {
  await waitForServer(BASE_URL);
  const results = [];

  for (const route of ROUTES) {
    const url = `${BASE_URL}${route}`;
    const runs = [];
    for (let i = 0; i < RUNS_PER_ROUTE; i++) {
      const runnerResult = await lighthouse(url, {
        port: debugPort,
        output: 'json',
        logLevel: 'error',
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
        formFactor: 'mobile',
        screenEmulation: {
          mobile: true,
          width: 412,
          height: 823,
          deviceScaleFactor: 1.75,
          disabled: false,
        },
      });

      const lhr = runnerResult.lhr;
      runs.push({
        performance: Math.round((lhr.categories.performance.score ?? 0) * 100),
        accessibility: Math.round((lhr.categories.accessibility.score ?? 0) * 100),
        bestPractices: Math.round((lhr.categories['best-practices'].score ?? 0) * 100),
        seo: Math.round((lhr.categories.seo.score ?? 0) * 100),
        lcpMs: Math.round(lhr.audits['largest-contentful-paint']?.numericValue ?? 0),
        cls: Number((lhr.audits['cumulative-layout-shift']?.numericValue ?? 0).toFixed(4)),
        tbtMs: Math.round(lhr.audits['total-blocking-time']?.numericValue ?? 0),
        fcpMs: Math.round(lhr.audits['first-contentful-paint']?.numericValue ?? 0),
        version: lhr.lighthouseVersion,
      });
    }

    const summary = {
      route,
      runs: RUNS_PER_ROUTE,
      lighthouseVersion: runs[0].version,
      performance: Math.round(median(runs.map((r) => r.performance))),
      accessibility: Math.round(median(runs.map((r) => r.accessibility))),
      bestPractices: Math.round(median(runs.map((r) => r.bestPractices))),
      seo: Math.round(median(runs.map((r) => r.seo))),
      lcpMs: Math.round(median(runs.map((r) => r.lcpMs))),
      cls: median(runs.map((r) => r.cls)),
      tbtMs: Math.round(median(runs.map((r) => r.tbtMs))),
      fcpMs: Math.round(median(runs.map((r) => r.fcpMs))),
      rawRuns: runs,
    };
    results.push(summary);
    console.log(
      `${route} -> Perf: ${summary.performance} | A11y: ${summary.accessibility} | BP: ${summary.bestPractices} | SEO: ${summary.seo} | LCP: ${summary.lcpMs}ms | CLS: ${summary.cls} | TBT: ${summary.tbtMs}ms`
    );
  }

  fs.writeFileSync(
    path.join(OUT_DIR, 'lighthouse-summary.json'),
    JSON.stringify(results, null, 2)
  );
} finally {
  await browser.close();
  if (process.platform === 'win32' && server.pid) {
    spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    server.kill();
  }
}
