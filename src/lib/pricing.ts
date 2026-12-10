import {
  pricingConfig,
  type CurrencyCode,
  type FeatureConfig,
  type FeatureId,
  type PricingConfig,
  type ProjectType,
  type ProjectTypeConfig,
  type TimelineConfig,
  type TimelineId,
} from '../config/pricing.ts';
import { formatRange, isArsConversionAvailable } from './currency.ts';

export interface EstimateInput {
  projectType: ProjectType;
  features: readonly FeatureId[];
  timeline: TimelineId;
  currency?: CurrencyCode;
}

export interface EstimateBreakdownItem {
  id: FeatureId;
  label: string;
  included: boolean;
  minAmount: number;
  maxAmount: number;
}

export interface EstimateResult {
  projectType: ProjectTypeConfig;
  timeline: TimelineConfig;
  currency: CurrencyCode;
  min: number;
  max: number;
  formattedRange: string;
  baseMin: number;
  baseMax: number;
  selectedFeatures: readonly EstimateBreakdownItem[];
  isApproved: boolean;
  isHighComplexity: boolean;
  notes: readonly string[];
}

export function roundToStep(value: number, step: number): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`Valor no válido para redondeo: ${String(value)}`);
  }
  if (!Number.isFinite(step) || step <= 0) {
    throw new RangeError(`Paso de redondeo inválido: ${String(step)}`);
  }
  return Math.round(value / step) * step;
}

export function validatePricingConfig(config: PricingConfig): void {
  if (!Number.isFinite(config.roundingStepUsd) || config.roundingStepUsd <= 0) {
    throw new Error('roundingStepUsd debe ser un número finito mayor a 0.');
  }
  if (!Number.isFinite(config.roundingStepArs) || config.roundingStepArs <= 0) {
    throw new Error('roundingStepArs debe ser un número finito mayor a 0.');
  }
  if (!config.projectTypes.length) {
    throw new Error('Debe existir al menos un tipo de proyecto configurado.');
  }

  const projectIds = new Set<string>();
  for (const pt of config.projectTypes) {
    if (projectIds.has(pt.id)) {
      throw new Error(`Tipo de proyecto duplicado: ${pt.id}`);
    }
    projectIds.add(pt.id);
    if (!Number.isFinite(pt.minUsd) || !Number.isFinite(pt.maxUsd) || pt.minUsd < 0 || pt.maxUsd < pt.minUsd) {
      throw new Error(`Rango USD inválido en tipo de proyecto: ${pt.id}`);
    }
  }

  const featureIds = new Set<string>();
  for (const feat of config.features) {
    if (featureIds.has(feat.id)) {
      throw new Error(`Funcionalidad duplicada: ${feat.id}`);
    }
    featureIds.add(feat.id);
    if (!Number.isFinite(feat.minUsd) || !Number.isFinite(feat.maxUsd) || feat.minUsd < 0 || feat.maxUsd < feat.minUsd) {
      throw new Error(`Rango USD inválido en funcionalidad: ${feat.id}`);
    }
  }

  const timelineIds = new Set<string>();
  for (const tl of config.timelines) {
    if (timelineIds.has(tl.id)) {
      throw new Error(`Plazo duplicado: ${tl.id}`);
    }
    timelineIds.add(tl.id);
    if (!Number.isFinite(tl.multiplier) || tl.multiplier <= 0) {
      throw new Error(`Multiplicador inválido en plazo: ${tl.id}`);
    }
  }
}

export function calculateEstimate(
  input: EstimateInput,
  config: PricingConfig = pricingConfig
): EstimateResult {
  validatePricingConfig(config);

  const project = config.projectTypes.find((p) => p.id === input.projectType);
  if (!project) {
    throw new Error(`Tipo de proyecto desconocido: ${String(input.projectType)}`);
  }

  const timeline = config.timelines.find((t) => t.id === input.timeline);
  if (!timeline) {
    throw new Error(`Plazo desconocido: ${String(input.timeline)}`);
  }

  const requestedCurrency: CurrencyCode = input.currency ?? 'USD';
  const useArs = requestedCurrency === 'ARS' && isArsConversionAvailable(config.exchangeRate);
  const currency: CurrencyCode = useArs ? 'ARS' : 'USD';
  const rate = useArs && config.exchangeRate.usdToArs ? config.exchangeRate.usdToArs : 1;
  const step = currency === 'ARS' ? config.roundingStepArs : config.roundingStepUsd;

  // Dedup selected features while validating each ID
  const uniqueFeatureIds: FeatureId[] = [];
  const seen = new Set<FeatureId>();
  for (const rawId of input.features) {
    const exists = config.features.find((f) => f.id === rawId);
    if (!exists) {
      throw new Error(`Funcionalidad desconocida: ${String(rawId)}`);
    }
    if (!seen.has(rawId)) {
      seen.add(rawId);
      uniqueFeatureIds.push(rawId);
    }
  }

  let additionsMinUsd = 0;
  let additionsMaxUsd = 0;
  const notes: string[] = [];
  const breakdown: EstimateBreakdownItem[] = [];

  for (const featId of uniqueFeatureIds) {
    const feat: FeatureConfig | undefined = config.features.find((f) => f.id === featId);
    if (!feat) continue;
    const isIncluded = project.includedFeatures.includes(feat.id);

    const featMinUsd = isIncluded ? 0 : feat.minUsd;
    const featMaxUsd = isIncluded ? 0 : feat.maxUsd;

    additionsMinUsd += featMinUsd;
    additionsMaxUsd += featMaxUsd;

    breakdown.push({
      id: feat.id,
      label: feat.label,
      included: isIncluded || (feat.minUsd === 0 && feat.maxUsd === 0),
      minAmount: roundToStep(featMinUsd * rate, step),
      maxAmount: roundToStep(featMaxUsd * rate, step),
    });

    if (feat.complexityNote) {
      notes.push(feat.complexityNote);
    }
  }

  const rawMin = (project.minUsd + additionsMinUsd) * timeline.multiplier * rate;
  const rawMax = (project.maxUsd + additionsMaxUsd) * timeline.multiplier * rate;

  const min = roundToStep(rawMin, step);
  const max = Math.max(min, roundToStep(rawMax, step));

  const paidFeatureCount = breakdown.filter((b) => !b.included).length;
  const isHighComplexity = Boolean(project.isOpenScope) || paidFeatureCount >= 3 || (project.id === 'catalog' && seen.has('auth') && seen.has('payments'));

  if (isHighComplexity) {
    notes.unshift(
      'Por el nivel de alcance elegido, este rango funciona como referencia inicial y se ajusta con precisión luego del diagnóstico.'
    );
  }

  if (timeline.id === 'priority') {
    notes.push(
      'La prioridad de agenda y las fechas estimadas se confirman luego de revisar el alcance concreto del proyecto.'
    );
  }

  if (!config.isApproved) {
    notes.push(config.approvalStatusNote);
  }

  return {
    projectType: project,
    timeline,
    currency,
    min,
    max,
    formattedRange: formatRange(min, max, currency),
    baseMin: roundToStep(project.minUsd * rate, step),
    baseMax: roundToStep(project.maxUsd * rate, step),
    selectedFeatures: breakdown,
    isApproved: config.isApproved,
    isHighComplexity,
    notes,
  };
}

export function isValidProjectType(value: unknown): value is ProjectType {
  return value === 'landing' || value === 'business' || value === 'catalog' || value === 'custom';
}
