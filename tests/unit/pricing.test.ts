import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { pricingConfig, type PricingConfig } from '../../src/config/pricing.ts';
import { formatAmount, formatRange } from '../../src/lib/currency.ts';
import { calculateEstimate, roundToStep, validatePricingConfig } from '../../src/lib/pricing.ts';
import {
  parseProjectTypeParam,
  validateFutureOrTodayDate,
  validatePartySize,
  validatePersonName,
} from '../../src/lib/validation.ts';

describe('Motor de precios (src/lib/pricing.ts)', () => {
  it('calcula correctamente todos los tipos de proyecto en ARS sin adicionales pagos', () => {
    const landing = calculateEstimate({ projectType: 'landing', features: [], timeline: 'normal' });
    assert.equal(landing.currency, 'ARS');
    assert.equal(landing.min, 220000);
    assert.equal(landing.max, 320000);
    assert.equal(landing.formattedRange, '$ 220.000 – 320.000');

    const business = calculateEstimate({ projectType: 'business', features: [], timeline: 'normal' });
    assert.equal(business.min, 380000);
    assert.equal(business.max, 560000);

    const catalog = calculateEstimate({ projectType: 'catalog', features: [], timeline: 'normal' });
    assert.equal(catalog.min, 600000);
    assert.equal(catalog.max, 950000);

    const custom = calculateEstimate({ projectType: 'custom', features: [], timeline: 'normal' });
    assert.equal(custom.min, 1300000);
    assert.equal(custom.max, 2300000);
    assert.equal(custom.isHighComplexity, true);
  });

  it('no cobra dos veces una funcionalidad incluida (WhatsApp) y deduplica repetidos', () => {
    const res = calculateEstimate({
      projectType: 'business',
      features: ['whatsapp', 'whatsapp', 'cms', 'booking', 'cms'],
      timeline: 'normal',
    });
    // Base business: 380.000–560.000; cms: +60.000–130.000; booking: +50.000–110.000; whatsapp: +0–0
    assert.equal(res.min, 490000);
    assert.equal(res.max, 800000);
    assert.equal(res.selectedFeatures.length, 3);
    assert.equal(res.selectedFeatures.find((f) => f.id === 'whatsapp')?.included, true);
  });

  it('aplica multiplicador de prioridad 1.25 y redondea a múltiplos de ARS 5.000', () => {
    const res = calculateEstimate({
      projectType: 'landing',
      features: ['payments'],
      timeline: 'priority',
    });
    // (220.000 + 60.000) * 1.25 = 350.000
    // (320.000 + 120.000) * 1.25 = 550.000
    assert.equal(res.min, 350000);
    assert.equal(res.max, 550000);
    assert.equal(roundToStep(612500, 5000), 615000);
    assert.equal(roundToStep(612400, 5000), 610000);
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
          minArs: -10,
        },
      ],
    };
    assert.throws(() => validatePricingConfig(invalidNegative));

    const invalidInverted: PricingConfig = {
      ...pricingConfig,
      projectTypes: [
        {
          ...pricingConfig.projectTypes[0],
          minArs: 900000,
          maxArs: 400000,
        },
      ],
    };
    assert.throws(() => validatePricingConfig(invalidInverted));

    assert.throws(() => formatAmount(-5));
    assert.throws(() => formatRange(500000, 100000));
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
