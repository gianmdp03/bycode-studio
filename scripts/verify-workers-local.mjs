import { spawn } from 'node:child_process';

const PORT = 8789;
const BASE_URL = `http://127.0.0.1:${PORT}`;

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url, { redirect: 'manual' });
      if (res.status > 0) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error('wrangler dev did not start within timeout');
}

const server = spawn(
  process.platform === 'win32' ? 'cmd.exe' : 'npx',
  process.platform === 'win32'
    ? ['/c', `npx wrangler dev --ip 127.0.0.1 --port ${PORT}`]
    : ['wrangler', 'dev', '--ip', '127.0.0.1', '--port', String(PORT)],
  { stdio: 'pipe' }
);

try {
  await waitForServer(BASE_URL);

  const checks = [
    { path: '/', expectStatus: 200, label: 'Landing principal (/)' },
    { path: '/demos/salud', expectStatus: 200, label: 'Demo Salud (/demos/salud)' },
    { path: '/demos/profesional', expectStatus: 200, label: 'Demo Profesional (/demos/profesional)' },
    { path: '/demos/gastronomia', expectStatus: 200, label: 'Demo Gastronomía (/demos/gastronomia)' },
    { path: '/demos/salud/', expectStatus: 307, label: 'Redirección drop-trailing-slash (/demos/salud/)' },
    { path: '/robots.txt', expectStatus: 200, label: 'robots.txt' },
    { path: '/sitemap-index.xml', expectStatus: 200, label: 'sitemap-index.xml' },
    { path: '/og/studio.png', expectStatus: 200, label: 'OG studio.png' },
    { path: '/ruta-que-no-existe-test', expectStatus: 404, label: 'Página 404 con HTTP 404' },
  ];

  let failed = false;
  for (const c of checks) {
    const res = await fetch(`${BASE_URL}${c.path}`, { redirect: 'manual' });
    const ok = res.status === c.expectStatus;
    const headersNote =
      c.path === '/'
        ? ` | X-Content-Type-Options=${res.headers.get('x-content-type-options')} | X-Frame-Options=${res.headers.get('x-frame-options')}`
        : c.expectStatus === 307
          ? ` | Location=${res.headers.get('location')}`
          : '';
    console.log(`${ok ? '[OK]' : '[FAIL]'} ${c.label}: HTTP ${res.status} (esperado ${c.expectStatus})${headersNote}`);
    if (!ok) failed = true;
  }

  if (failed) process.exit(1);
} finally {
  if (process.platform === 'win32' && server.pid) {
    spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    server.kill();
  }
}
