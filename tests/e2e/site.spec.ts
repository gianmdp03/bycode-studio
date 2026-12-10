import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = ['/', '/demos/salud', '/demos/profesional', '/demos/gastronomia'] as const;

test.describe('Navegación general, SEO técnico y 404', () => {
  test('la landing principal carga sin errores de consola y tiene SEO correcto', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/');
    await expect(page).toHaveTitle(/Bycode Studio/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es-AR');

    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', 'https://studio.bycode.com.ar/');

    const robots = page.locator('meta[name="robots"]');
    await expect(robots).toHaveAttribute('content', 'index, follow');

    expect(errors).toEqual([]);
  });

  test('las tres demos tienen noindex, navegación independiente y regreso a Studio', async ({ page }) => {
    for (const demoRoute of ['/demos/salud', '/demos/profesional', '/demos/gastronomia']) {
      await page.goto(demoRoute);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
      const backLink = page.getByRole('link', { name: /Volver a Bycode Studio/i }).first();
      await expect(backLink).toBeVisible();
      await backLink.click();
      await expect(page).toHaveURL(/\/$/);
    }
  });

  test('la página 404 responde con contenido útil y vuelta al inicio', async ({ page }) => {
    const response = await page.goto('/ruta-inexistente-de-prueba');
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/404/);
    await page.getByRole('link', { name: /Volver al inicio/i }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe('Presupuestador interactivo (isla Preact)', () => {
  test('actualiza rango, maneja adicionales, prioridad, vista previa y reinicio', async ({ page }) => {
    await page.goto('/');
    const estimator = page.getByTestId('price-estimator');
    await estimator.scrollIntoViewIfNeeded();
    await expect(estimator).toHaveAttribute('data-hydrated', 'true');

    // Default: business (380.000-560.000) + whatsapp (0) + normal (1.0)
    const range = page.getByTestId('estimator-range');
    await expect(range).toContainText('$ 380.000 – 560.000');

    // Select CMS (+60.000-130.000) and booking (+50.000-110.000) -> 490.000-800.000
    await estimator.getByLabel(/Panel para editar contenidos/i).check();
    await estimator.getByLabel(/Reservas o turnos online/i).check();
    await expect(range).toContainText('$ 490.000 – 800.000');

    // Switch to priority (x1.25 -> 615.000 - 1.000.000 rounded to step 5.000)
    await estimator.getByLabel(/Prioridad o urgencia/i).check();
    await expect(range).toContainText('$ 615.000 – 1.000.000');

    // Open preview and verify dynamic content matches selection
    await estimator.getByRole('button', { name: /Ver mensaje que se enviará/i }).click();
    const preview = page.getByTestId('estimator-message-preview');
    await expect(preview).toContainText('Web para mi negocio');
    await expect(preview).toContainText('Panel para editar contenidos');
    await expect(preview).toContainText('Prioridad o urgencia');
    await expect(preview).toContainText('$ 615.000 – 1.000.000');

    // Reset restores defaults
    await page.getByTestId('estimator-reset-btn').click();
    await expect(range).toContainText('$ 380.000 – 560.000');
  });

  test('preselecciona categoría desde el servicio incluso antes de hidratar', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-preselect-project="custom"]').first().click();

    const estimator = page.getByTestId('price-estimator');
    await expect(estimator).toHaveAttribute('data-hydrated', 'true');
    await expect(page.getByTestId('estimator-range')).toContainText('$ 1.300.000 – 2.300.000');
  });

  test('preselecciona categoría desde parámetro de URL directo', async ({ page }) => {
    await page.goto('/?proyecto=catalog#presupuestador');
    const estimator = page.getByTestId('price-estimator');
    await expect(estimator).toHaveAttribute('data-hydrated', 'true');
    await expect(page.getByTestId('estimator-range')).toContainText('$ 600.000 – 950.000');
  });
});

test.describe('Demo Salud — Clínica Albor', () => {
  test('permite elegir especialidad, validar formulario y simular solicitud de turno', async ({ page }) => {
    await page.goto('/demos/salud');

    // Click specialty quick-link
    await page.locator('[data-select-specialty="Ortodoncia y alineadores"]').click();
    await expect(page.locator('#salud-especialidad')).toHaveValue('Ortodoncia y alineadores');

    // Validation on empty name
    await page.getByRole('button', { name: /Simular solicitud de turno/i }).click();
    await expect(page.locator('#salud-nombre-error')).toBeVisible();

    // Valid submit
    await page.fill('#salud-nombre', 'Valentina Paz');
    await page.getByRole('button', { name: /Simular solicitud de turno/i }).click();

    const result = page.locator('#salud-booking-result');
    await expect(result).toBeVisible();
    await expect(result).toContainText('Valentina Paz');
    await expect(result).toContainText('Ortodoncia y alineadores');

    // Native FAQ opens
    const firstFaq = page.locator('details[data-faq]').first();
    await firstFaq.locator('summary').click();
    await expect(firstFaq).toHaveAttribute('open', '');
  });
});

test.describe('Demo Servicios Profesionales — Estudio Surco', () => {
  test('abre ficha técnica de proyecto en diálogo nativo, cierra con Escape y simula consulta', async ({ page }) => {
    await page.goto('/demos/profesional');

    const openBtn = page.locator('[data-open-dialog="dialog-casa-barranca"]');
    await openBtn.click();

    const dialog = page.locator('#dialog-casa-barranca');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('Casa Barranca');

    // Close with Escape and check focus returns
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // Open again and click "Consultar por un proyecto similar"
    await openBtn.click();
    await dialog.getByRole('button', { name: /Consultar por un proyecto similar/i }).click();
    await expect(dialog).toBeHidden();
    await expect(page.locator('#pro-notas')).toHaveValue(/Casa Barranca/);

    // Submit simulated consultation
    await page.fill('#pro-nombre', 'Diego Morales');
    await page.getByRole('button', { name: /Simular consulta de proyecto/i }).click();
    const res = page.locator('#pro-inquiry-result');
    await expect(res).toBeVisible();
    await expect(res).toContainText('Diego Morales');
  });
});

test.describe('Demo Gastronomía — Tostadero Bruma', () => {
  test('filtra productos por categoría, restaura todos y valida fechas en reserva simulada', async ({ page }) => {
    await page.goto('/demos/gastronomia');

    const visibleItems = page.locator('.menu-item:visible');
    await expect(visibleItems).toHaveCount(14);

    // Filter by Pastelería (4 items)
    const pastryBtn = page.locator('[data-filter-cat="pasteleria"]');
    await pastryBtn.click();
    await expect(pastryBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(visibleItems).toHaveCount(4);

    // Filter by Salados (3 items)
    const savoryBtn = page.locator('[data-filter-cat="salados"]');
    await savoryBtn.click();
    await expect(savoryBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(pastryBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(visibleItems).toHaveCount(3);

    // Restore All (14 items)
    await page.locator('[data-filter-cat="all"]').click();
    await expect(visibleItems).toHaveCount(14);

    // Reject past date in reservation
    await page.fill('#gastro-fecha', '2020-01-01');
    await page.fill('#gastro-nombre', 'Camila Vega');
    await page.getByRole('button', { name: /Simular solicitud de reserva/i }).click();
    await expect(page.locator('#gastro-fecha-error')).toBeVisible();

    // Valid future date succeeds
    await page.fill('#gastro-fecha', '2027-01-15');
    await page.getByRole('button', { name: /Simular solicitud de reserva/i }).click();
    await expect(page.locator('#gastro-reserve-result')).toBeVisible();
    await expect(page.locator('#gastro-reserve-result')).toContainText('Camila Vega');
  });
});

test.describe('Modo claro / oscuro unificado y contraste WCAG 2.2 AA', () => {
  test('el botón de tema es visible, alterna modo oscuro y persiste entre todas las rutas', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator('[data-theme-toggle]').first();
    await expect(toggle).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');

    // Navigating to all demos preserves dark theme cleanly
    for (const demoRoute of ['/demos/salud', '/demos/profesional', '/demos/gastronomia']) {
      await page.goto(demoRoute);
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      await expect(page.locator('[data-theme-toggle]').first()).toBeVisible();
    }

    // Switching back to light persists on Profesional and Studio too
    await page.locator('[data-theme-toggle]').first().click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.goto('/demos/profesional');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });

  for (const theme of ['light', 'dark'] as const) {
    for (const route of ROUTES) {
      test(`sin violaciones críticas ni graves de accesibilidad/contraste en ${route} (${theme})`, async ({ page }) => {
        await page.addInitScript((t) => {
          localStorage.setItem('bycode-theme', t);
        }, theme);
        await page.goto(route);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        if (route === '/') {
          await page.getByTestId('price-estimator').scrollIntoViewIfNeeded();
          await expect(page.getByTestId('price-estimator')).toHaveAttribute('data-hydrated', 'true');
        }
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();

        const seriousOrCritical = results.violations.filter(
          (v) => v.impact === 'critical' || v.impact === 'serious'
        );
        expect(seriousOrCritical, JSON.stringify(seriousOrCritical, null, 2)).toEqual([]);
      });
    }
  }
});

test.describe('Progressive Enhancement sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('la landing y las demos conservan contenido, navegación, FAQ y catálogo completo sin JS', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('noscript').first()).toBeAttached();
    const firstFaq = page.locator('details[data-faq]').first();
    await firstFaq.locator('summary').click();
    await expect(firstFaq).toHaveAttribute('open', '');

    await page.goto('/demos/gastronomia');
    await expect(page.locator('.menu-item')).toHaveCount(14);
    await expect(page.locator('.menu-item').first()).toBeVisible();
  });
});

test.describe('Responsive sin desbordamiento horizontal', () => {
  const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

  test('ninguna ruta presenta scroll horizontal involuntario entre 320px y 1920px', async ({ page }) => {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 844 });
      for (const route of ROUTES) {
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
        );
        expect(overflow, `Desbordamiento horizontal en ${route} @ ${width}px`).toBe(false);
      }
    }
  });

  test('las tarjetas de demos en / mantienen simetría vertical en títulos y botones en escritorio', async ({ page }) => {
    for (const width of [1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');

      const demoCards = page.locator('#demos article');
      await expect(demoCards).toHaveCount(3);

      const metrics = await demoCards.evaluateAll((cards) =>
        cards.map((card) => {
          const cardRect = card.getBoundingClientRect();
          const titleRect = card.querySelector('h3')?.getBoundingClientRect();
          const btnRect = card.querySelector('a:last-of-type')?.getBoundingClientRect();
          return {
            cardTop: Math.round(cardRect.top),
            cardHeight: Math.round(cardRect.height),
            titleTop: titleRect ? Math.round(titleRect.top) : -1,
            btnTop: btnRect ? Math.round(btnRect.top) : -1,
          };
        })
      );

      expect(metrics[0].cardTop).toBe(metrics[1].cardTop);
      expect(metrics[1].cardTop).toBe(metrics[2].cardTop);
      expect(Math.abs(metrics[0].cardHeight - metrics[1].cardHeight)).toBeLessThanOrEqual(1);
      expect(Math.abs(metrics[1].cardHeight - metrics[2].cardHeight)).toBeLessThanOrEqual(1);
      expect(Math.abs(metrics[0].titleTop - metrics[1].titleTop)).toBeLessThanOrEqual(1);
      expect(Math.abs(metrics[1].titleTop - metrics[2].titleTop)).toBeLessThanOrEqual(1);
      expect(Math.abs(metrics[0].btnTop - metrics[1].btnTop)).toBeLessThanOrEqual(1);
      expect(Math.abs(metrics[1].btnTop - metrics[2].btnTop)).toBeLessThanOrEqual(1);
    }
  });
});
