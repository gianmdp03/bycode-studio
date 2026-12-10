import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { pricingConfig, type PricingConfig } from '../../src/config/pricing.ts';
import { formatAmount, formatRange, isArsConversionAvailable } from '../../src/lib/currency.ts';
import { calculateEstimate, roundToStep, validatePricingConfig } from '../../src/lib/pricing.ts';
import {
  parseProjectTypeParam,
  validateFutureOrTodayDate,
  validatePartySize,
  validatePersonName,
} from '../../src/lib/validation.ts';

describe('Motor de precios (src/lib/pricing.ts)', () => {
  it('calcula correctamente todos los tipos de proyecto sin adicionales pagos', () => {
    const landing = calculateEstimate({ projectType: 'landing', features: [], timeline: 'normal' });
    assert.equal(landing.min, 250);
    assert.equal(landing.max, 450);
    assert.equal(landing.formattedRange, 'USD 250 – 450');

    const business = calculateEstimate({ projectType: 'business', features: [], timeline: 'normal' });
    assert.equal(business.min, 450);
    assert.equal(business.max, 850);

    const catalog = calculateEstimate({ projectType: 'catalog', features: [], timeline: 'normal' });
    assert.equal(catalog.min, 700);
    assert.equal(catalog.max, 1400);

    const custom = calculateEstimate({ projectType: 'custom', features: [], timeline: 'normal' });
    assert.equal(custom.min, 1500);
    assert.equal(custom.max, 3500);
    assert.equal(custom.isHighComplexity, true);
  });

  it('no cobra dos veces una funcionalidad incluida (WhatsApp) y deduplica repetidos', () => {
    const res = calculateEstimate({
      projectType: 'business',
      features: ['whatsapp', 'whatsapp', 'cms', 'booking', 'cms'],
      timeline: 'normal',
    });
    // Base business: 450–850; cms: +200–450; booking: +150–350; whatsapp: +0–0
    assert.equal(res.min, 800);
    assert.equal(res.max, 1650);
    assert.equal(res.selectedFeatures.length, 3);
    assert.equal(res.selectedFeatures.find((f) => f.id === 'whatsapp')?.included, true);
  });

  it('aplica multiplicador de prioridad 1.25 y redondea a múltiplos de USD 25', () => {
    const res = calculateEstimate({
      projectType: 'landing',
      features: ['payments'],
      timeline: 'priority',
    });
    // (250 + 180) * 1.25 = 537.5 -> rounded to step 25 = 550
    // (450 + 350) * 1.25 = 1000 -> rounded to step 25 = 1000
    assert.equal(res.min, 550);
    assert.equal(res.max, 1000);
    assert.equal(roundToStep(537.5, 25), 550);
    assert.equal(roundToStep(512.4, 25), 500);
  });

  it('ignora moneda ARS cuando la tasa no está aprobada y la aplica cuando sí lo está', () => {
    assert.equal(isArsConversionAvailable(pricingConfig.exchangeRate), false);
    const fallbackUsd = calculateEstimate({
      projectType: 'landing',
      features: [],
      timeline: 'normal',
      currency: 'ARS',
    });
    assert.equal(fallbackUsd.currency, 'USD');

    const withArs: PricingConfig = {
      ...pricingConfig,
      exchangeRate: {
        enabled: true,
        approved: true,
        usdToArs: 1200,
        referenceDate: '2026-12-10',
        disclaimer: 'Referencia de prueba',
      },
    };
    const arsResult = calculateEstimate(
      { projectType: 'landing', features: [], timeline: 'normal', currency: 'ARS' },
      withArs
    );
    assert.equal(arsResult.currency, 'ARS');
    assert.equal(arsResult.min, 300000);
    assert.equal(arsResult.max, 540000);
    assert.match(arsResult.formattedRange, /^ARS \$ 300\.000 – 540\.000$/);
  });

  it('rechaza configuraciones inválidas, importes negativos e IDs desconocidos', () => {
    assert.throws(() =>
      calculateEstimate({
        // @ts-expect-error prueba de validación en runtime
        projectType: 'inexistente',
        features: [],
        timeline: 'normal',
      })
    );

    assert.throws(() =>
      calculateEstimate({
        projectType: 'landing',
        // @ts-expect-error prueba de validación en runtime
        features: ['feature_falsa'],
        timeline: 'normal',
      })
    );

    const invalidNegative: PricingConfig = {
      ...pricingConfig,
      projectTypes: [
        {
          ...pricingConfig.projectTypes[0],
          minUsd: -10,
        },
      ],
    };
    assert.throws(() => validatePricingConfig(invalidNegative));

    const invalidInverted: PricingConfig = {
      ...pricingConfig,
      projectTypes: [
        {
          ...pricingConfig.projectTypes[0],
          minUsd: 900,
          maxUsd: 400,
        },
      ],
    };
    assert.throws(() => validatePricingConfig(invalidInverted));

    assert.throws(() => formatAmount(-5, 'USD'));
    assert.throws(() => formatRange(500, 100, 'USD'));
  });
});

describe('Validaciones auxiliares (src/lib/validation.ts)', () => {
  it('valida nombres, fechas futuras y cantidad de comensales', () => {
    assert.equal(validatePersonName('A').valid, false);
    assert.equal(validatePersonName('Sofía Gómez').valid, true);

    const refToday = new Date(2026, 11, 10); // 2026-12-10
    assert.equal(validateFutureOrTodayDate('2026-12-09', refToday).valid, false);
    assert.equal(validateFutureOrTodayDate('2026-12-10', refToday).valid, true);
    assert.equal(validateFutureOrTodayDate('2026-12-15', refToday).valid, true);
    assert.equal(validateFutureOrTodayDate('2026-02-31', refToday).valid, false);

    assert.equal(validatePartySize(0).valid, false);
    assert.equal(validatePartySize(4).valid, true);
    assert.equal(validatePartySize(15).valid, false);

    assert.equal(parseProjectTypeParam('?proyecto=catalog'), 'catalog');
    assert.equal(parseProjectTypeParam('?proyecto=invalid'), null);
  });
});
