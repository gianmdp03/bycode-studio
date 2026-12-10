import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateEstimate } from '../../src/lib/pricing.ts';
import {
  buildDemoInquiryMessage,
  buildEstimatorMessage,
  buildWhatsAppLink,
  normalizeWhatsAppNumber,
} from '../../src/lib/whatsapp.ts';

describe('Helper de WhatsApp (src/lib/whatsapp.ts)', () => {
  it('normaliza números internacionales y rechaza formatos inválidos', () => {
    assert.equal(normalizeWhatsAppNumber('+54 9 11 5555-1234'), '5491155551234');
    assert.equal(normalizeWhatsAppNumber('(549) 351-1234567'), '5493511234567');
    assert.equal(normalizeWhatsAppNumber('12345'), null);
    assert.equal(normalizeWhatsAppNumber('000000000000'), null);
    assert.equal(normalizeWhatsAppNumber(''), null);
  });

  it('devuelve fallback seguro sin URL cuando falta el número configurado', () => {
    const res = buildWhatsAppLink('¡Hola, Bycode Studio!\nConsulta de prueba.', '');
    assert.equal(res.configured, false);
    assert.equal(res.url, null);
    assert.match(res.message, /¡Hola, Bycode Studio!/);
  });

  it('codifica acentos y saltos de línea una sola vez sin doble codificación', () => {
    const msg = '¡Hola, Bycode Studio!\n\nDiseño y programación a medida.';
    const res = buildWhatsAppLink(msg, '+54 9 11 4000-0000');
    assert.equal(res.configured, true);
    assert.ok(res.url?.startsWith('https://wa.me/5491140000000?text='));
    assert.ok(!res.url?.includes('%25'), 'No debe existir doble codificación (%25)');
    assert.ok(res.url?.includes('%0A'), 'Debe preservar saltos de línea codificados');

    const decoded = decodeURIComponent(res.url!.split('?text=')[1]);
    assert.equal(decoded, msg);
  });

  it('genera mensaje dinámico coherente a partir del estado del presupuestador', () => {
    const estimate = calculateEstimate({
      projectType: 'business',
      features: ['cms', 'booking'],
      timeline: 'normal',
    });
    const text = buildEstimatorMessage(estimate);
    assert.match(text, /Web para mi negocio/);
    assert.match(text, /Panel para editar contenidos/);
    assert.match(text, /Reservas o turnos online/);
    assert.match(text, /\$ 490\.000 – 800\.000/);

    const emptyFeaturesEstimate = calculateEstimate({
      projectType: 'landing',
      features: [],
      timeline: 'priority',
    });
    const textEmpty = buildEstimatorMessage(emptyFeaturesEstimate);
    assert.match(textEmpty, /Sin funcionalidades adicionales seleccionadas/);
    assert.match(textEmpty, /Prioridad o urgencia/);
  });

  it('identifica claramente que las consultas de demos provienen de una demostración', () => {
    const demoText = buildDemoInquiryMessage({
      demoName: 'Clínica Albor',
      sector: 'salud',
      detailLines: ['Especialidad de ejemplo: Odontología general'],
    });
    assert.match(demoText, /demo interactiva de Clínica Albor/i);
    assert.match(demoText, /proviene de una web de demostración/i);
  });
});
