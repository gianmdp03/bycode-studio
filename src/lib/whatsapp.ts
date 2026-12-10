import { siteConfig } from '../config/site.ts';
import type { EstimateResult } from './pricing.ts';

export interface WhatsAppLinkResult {
  configured: boolean;
  url: string | null;
  message: string;
}

/**
 * Normaliza un número telefónico eliminando espacios, guiones, paréntesis y prefijo "+".
 * Devuelve solo dígitos si cumple formato internacional válido (10 a 15 dígitos), o null.
 */
export function normalizeWhatsAppNumber(raw: string | null | undefined): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length < 10 || digits.length > 15) return null;
  if (/^0+$/.test(digits)) return null;
  return digits;
}

/**
 * Construye una URL oficial `https://wa.me/NUMERO?text=MENSAJE` evitando doble codificación.
 * Si el número no es válido o no está configurado, devuelve `url: null` junto al mensaje listo para copiar.
 */
export function buildWhatsAppLink(
  message: string,
  phoneOverride?: string
): WhatsAppLinkResult {
  const cleanMessage = message.replace(/\r\n/g, '\n').trim();
  const normalized = normalizeWhatsAppNumber(
    phoneOverride !== undefined ? phoneOverride : siteConfig.whatsappNumber
  );

  if (!normalized) {
    return {
      configured: false,
      url: null,
      message: cleanMessage,
    };
  }

  const encoded = encodeURIComponent(cleanMessage);
  return {
    configured: true,
    url: `https://wa.me/${normalized}?text=${encoded}`,
    message: cleanMessage,
  };
}

export function buildGeneralInquiryMessage(contextLabel?: string): string {
  const originLine = contextLabel
    ? `Te escribo desde la sección "${contextLabel}" de studio.bycode.com.ar.`
    : 'Estuve recorriendo studio.bycode.com.ar.';

  return [
    '¡Hola, Bycode Studio!',
    '',
    originLine,
    'Me gustaría conversar sobre un proyecto web o sistema a medida para mi negocio.',
    '',
    '¿Podemos coordinar una breve charla para revisar el alcance?',
    '¡Gracias!',
  ].join('\n');
}

export function buildServiceInquiryMessage(serviceName: string): string {
  return [
    '¡Hola, Bycode Studio!',
    '',
    `Me interesa consultar por el servicio "${serviceName}".`,
    'Quisiera contarles un poco sobre mi negocio para evaluar opciones y recibir una propuesta.',
    '',
    '¡Gracias!',
  ].join('\n');
}

export function buildEstimatorMessage(estimate: EstimateResult): string {
  const featureLines =
    estimate.selectedFeatures.length > 0
      ? estimate.selectedFeatures.map((f) =>
          f.included ? `- ${f.label} (incluida)` : `- ${f.label}`
        )
      : ['- Sin funcionalidades adicionales seleccionadas'];

  return [
    '¡Hola, Bycode Studio!',
    '',
    'Estuve explorando su web y me interesa desarrollar un proyecto.',
    '',
    'Tipo de proyecto:',
    estimate.projectType.label,
    '',
    'Funcionalidades:',
    ...featureLines,
    '',
    'Plazo deseado:',
    estimate.timeline.label,
    '',
    `Rango orientativo (${estimate.currency}):`,
    estimate.formattedRange,
    '',
    'Me gustaría conversar para definir el alcance y recibir un presupuesto definitivo.',
    '',
    '¡Gracias!',
  ].join('\n');
}

export function buildDemoInquiryMessage(params: {
  demoName: string;
  sector: string;
  detailLines?: readonly string[];
}): string {
  const details =
    params.detailLines && params.detailLines.length > 0
      ? ['', ...params.detailLines]
      : [];

  return [
    '¡Hola, Bycode Studio!',
    '',
    `Estuve probando la demo interactiva de ${params.demoName} (sector ${params.sector}) en studio.bycode.com.ar.`,
    ...details,
    '',
    'Nota: esta consulta proviene de una web de demostración. Me interesa conversar por una solución similar para mi negocio.',
    '',
    '¡Gracias!',
  ].join('\n');
}
