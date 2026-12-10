import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import {
  pricingConfig,
  type CurrencyCode,
  type FeatureId,
  type ProjectType,
  type TimelineId,
} from '@/config/pricing';
import { formatRange, isArsConversionAvailable } from '@/lib/currency';
import { calculateEstimate, isValidProjectType } from '@/lib/pricing';
import { parseProjectTypeParam } from '@/lib/validation';
import { buildEstimatorMessage, buildWhatsAppLink } from '@/lib/whatsapp';
import { copyMessageToClipboard } from '@/scripts/whatsapp-fallback';

const DEFAULT_PROJECT: ProjectType = 'business';
const DEFAULT_FEATURES: readonly FeatureId[] = ['whatsapp'];
const DEFAULT_TIMELINE: TimelineId = 'normal';

declare global {
  interface Window {
    __BYCODE_PRESELECT__?: string;
  }
}

export default function PriceEstimator() {
  const [projectType, setProjectType] = useState<ProjectType>(DEFAULT_PROJECT);
  const [selectedFeatures, setSelectedFeatures] = useState<FeatureId[]>([...DEFAULT_FEATURES]);
  const [timeline, setTimeline] = useState<TimelineId>(DEFAULT_TIMELINE);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  const arsAvailable = isArsConversionAvailable(pricingConfig.exchangeRate);

  useEffect(() => {
    setHydrated(true);
    const applyPreselect = (raw: string | null | undefined) => {
      if (!isValidProjectType(raw)) return;
      setProjectType(raw);
    };

    if (window.__BYCODE_PRESELECT__) {
      applyPreselect(window.__BYCODE_PRESELECT__);
    } else {
      const fromUrl = parseProjectTypeParam(window.location.search);
      if (fromUrl) {
        applyPreselect(fromUrl);
      }
    }

    const onSelectEvent = (evt: Event) => {
      const detail = (evt as CustomEvent<{ projectType?: string }>).detail;
      applyPreselect(detail?.projectType);
    };

    const onPopState = () => {
      const fromUrl = parseProjectTypeParam(window.location.search);
      if (fromUrl) {
        applyPreselect(fromUrl);
      }
    };

    window.addEventListener('bycode:select-project', onSelectEvent);
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('bycode:select-project', onSelectEvent);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const currentProjectConfig = useMemo(
    () =>
      pricingConfig.projectTypes.find((p) => p.id === projectType) ??
      pricingConfig.projectTypes[0],
    [projectType]
  );

  const estimate = useMemo(
    () =>
      calculateEstimate(
        {
          projectType,
          features: selectedFeatures,
          timeline,
          currency: arsAvailable ? currency : 'USD',
        },
        pricingConfig
      ),
    [projectType, selectedFeatures, timeline, currency, arsAvailable]
  );

  const [displayedRange, setDisplayedRange] = useState<string>(estimate.formattedRange);
  const displayedValuesRef = useRef<{ min: number; max: number; currency: CurrencyCode }>({
    min: estimate.min,
    max: estimate.max,
    currency: estimate.currency,
  });
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const prev = displayedValuesRef.current;
    const targetMin = estimate.min;
    const targetMax = estimate.max;
    const targetCurrency = estimate.currency;

    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      reducedMotion ||
      prev.currency !== targetCurrency ||
      (prev.min === targetMin && prev.max === targetMax)
    ) {
      displayedValuesRef.current = { min: targetMin, max: targetMax, currency: targetCurrency };
      setDisplayedRange(estimate.formattedRange);
      return;
    }

    const startMin = prev.min;
    const startMax = prev.max;
    const duration = 180;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      const curMin = Math.round(startMin + (targetMin - startMin) * eased);
      const curMax = Math.round(startMax + (targetMax - startMax) * eased);

      displayedValuesRef.current = { min: curMin, max: curMax, currency: targetCurrency };

      if (progress < 1) {
        setDisplayedRange(formatRange(curMin, Math.max(curMin, curMax), targetCurrency));
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        displayedValuesRef.current = { min: targetMin, max: targetMax, currency: targetCurrency };
        setDisplayedRange(estimate.formattedRange);
        rafIdRef.current = null;
      }
    };

    rafIdRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [estimate.min, estimate.max, estimate.currency, estimate.formattedRange]);

  const whatsappMessage = useMemo(() => buildEstimatorMessage(estimate), [estimate]);
  const whatsappLink = useMemo(() => buildWhatsAppLink(whatsappMessage), [whatsappMessage]);

  const toggleFeature = (id: FeatureId) => {
    setCopyStatus('idle');
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setProjectType(DEFAULT_PROJECT);
    setSelectedFeatures([...DEFAULT_FEATURES]);
    setTimeline(DEFAULT_TIMELINE);
    setCurrency('USD');
    setCopyStatus('idle');
  };

  const handleCopyMessage = async () => {
    const ok = await copyMessageToClipboard(whatsappMessage);
    setCopyStatus(ok ? 'copied' : 'error');
    if (ok) {
      window.setTimeout(() => setCopyStatus('idle'), 3200);
    }
  };

  return (
    <div
      class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
      data-testid="price-estimator"
      data-hydrated={hydrated ? 'true' : 'false'}
    >
      {/* Configurator controls */}
      <div class="space-y-8 lg:col-span-7">
        {/* 1. Tipo de proyecto */}
        <div
          role="group"
          aria-labelledby="estimator-step-1"
          class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7"
        >
          <h3
            id="estimator-step-1"
            class="font-display text-lg font-bold text-[var(--ink)] sm:text-xl"
          >
            1. ¿Qué tipo de proyecto necesitás?
          </h3>
          <p class="mt-1.5 text-sm text-[var(--ink-muted)]">
            Elegí la base que mejor describe tu necesidad actual.
          </p>

          <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {pricingConfig.projectTypes.map((pt) => {
              const checked = projectType === pt.id;
              return (
                <label
                  key={pt.id}
                  class={`estimator-option flex cursor-pointer flex-col justify-between rounded-lg border p-4 ${
                    checked
                      ? 'border-[var(--primary-ring)] bg-[var(--primary-soft)] ring-1 ring-[var(--primary-ring)]'
                      : 'border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div>
                    <div class="flex items-start justify-between gap-3">
                      <span class="font-display text-base font-bold text-[var(--ink)]">
                        {pt.label}
                      </span>
                      <input
                        type="radio"
                        name="projectType"
                        value={pt.id}
                        checked={checked}
                        onChange={() => {
                          setProjectType(pt.id);
                          setCopyStatus('idle');
                        }}
                        class="mt-1 h-4 w-4 shrink-0 accent-[var(--primary-btn)]"
                      />
                    </div>
                    <p class="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{pt.summary}</p>
                  </div>
                  <p class="mt-3 text-xs font-medium text-[var(--ink)] tabular-nums">
                    Base ilustrativa: USD {pt.minUsd.toLocaleString('es-AR')} –{' '}
                    {pt.maxUsd.toLocaleString('es-AR')}
                  </p>
                </label>
              );
            })}
          </div>
        </div>

        {/* 2. Funcionalidades adicionales */}
        <div
          role="group"
          aria-labelledby="estimator-step-2"
          class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7"
        >
          <h3
            id="estimator-step-2"
            class="font-display text-lg font-bold text-[var(--ink)] sm:text-xl"
          >
            2. ¿Qué funcionalidades te gustaría sumar?
          </h3>
          <p class="mt-1.5 text-sm text-[var(--ink-muted)]">
            Podés marcar todas las que necesites. Si algo ya viene incluido en tu proyecto, no se suma dos veces.
          </p>

          <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {pricingConfig.features.map((feat) => {
              const checked = selectedFeatures.includes(feat.id);
              const isIncluded =
                currentProjectConfig.includedFeatures.includes(feat.id) ||
                (feat.minUsd === 0 && feat.maxUsd === 0);

              return (
                <label
                  key={feat.id}
                  class={`estimator-option flex cursor-pointer flex-col justify-between rounded-lg border p-4 ${
                    checked
                      ? 'border-[var(--primary-ring)] bg-[var(--primary-soft)]'
                      : 'border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div>
                    <div class="flex items-start justify-between gap-3">
                      <span class="font-medium text-[var(--ink)]">{feat.label}</span>
                      <input
                        type="checkbox"
                        name="features"
                        value={feat.id}
                        checked={checked}
                        onChange={() => toggleFeature(feat.id)}
                        class="mt-1 h-4 w-4 shrink-0 accent-[var(--primary-btn)]"
                      />
                    </div>
                    <p class="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {feat.description}
                    </p>
                  </div>
                  <p class="mt-3 text-xs font-medium tabular-nums">
                    {isIncluded ? (
                      <span class="text-[var(--wa-text)]">Incluida sin cargo adicional</span>
                    ) : (
                      <span class="text-[var(--ink-muted)]">
                        + USD {feat.minUsd.toLocaleString('es-AR')} –{' '}
                        {feat.maxUsd.toLocaleString('es-AR')}
                      </span>
                    )}
                  </p>
                </label>
              );
            })}
          </div>
        </div>

        {/* 3. Plazo */}
        <div
          role="group"
          aria-labelledby="estimator-step-3"
          class="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7"
        >
          <h3
            id="estimator-step-3"
            class="font-display text-lg font-bold text-[var(--ink)] sm:text-xl"
          >
            3. Plazo deseado
          </h3>
          <p class="mt-1.5 text-sm text-[var(--ink-muted)]">
            La disponibilidad real y las fechas de entrega se confirman luego de conversar el alcance.
          </p>

          <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {pricingConfig.timelines.map((tl) => {
              const checked = timeline === tl.id;
              return (
                <label
                  key={tl.id}
                  class={`estimator-option flex cursor-pointer items-start justify-between gap-3 rounded-lg border p-4 ${
                    checked
                      ? 'border-[var(--primary-ring)] bg-[var(--primary-soft)] ring-1 ring-[var(--primary-ring)]'
                      : 'border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div>
                    <span class="block font-display text-base font-bold text-[var(--ink)]">
                      {tl.label}
                    </span>
                    <span class="mt-1 block text-sm text-[var(--ink-muted)]">{tl.description}</span>
                    {tl.multiplier > 1 && (
                      <span class="mt-2 inline-block text-xs font-semibold text-[var(--accent-warn)]">
                        Factor de prioridad ×{tl.multiplier.toFixed(2).replace('.', ',')}
                      </span>
                    )}
                  </div>
                  <input
                    type="radio"
                    name="timeline"
                    value={tl.id}
                    checked={checked}
                    onChange={() => {
                      setTimeline(tl.id);
                      setCopyStatus('idle');
                    }}
                    class="mt-1 h-4 w-4 shrink-0 accent-[var(--primary-btn)]"
                  />
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live summary panel */}
      <aside
        aria-label="Resumen del presupuesto orientativo"
        class="studio-dark rounded-xl border border-[var(--contrast-border)] bg-[var(--contrast-bg)] p-6 text-[var(--contrast-ink)] sm:p-8 lg:sticky lg:top-24 lg:col-span-5"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--contrast-border)] pb-4">
          <h3 class="font-display text-xl font-bold text-white">Tu referencia estimada</h3>
          {!estimate.isApproved && (
            <span class="inline-flex items-center rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 text-xs font-medium text-amber-200">
              Valores ilustrativos
            </span>
          )}
        </div>

        {arsAvailable && (
          <div class="mt-4 flex items-center justify-between gap-3">
            <span class="text-xs font-medium text-[var(--contrast-muted)]">Moneda</span>
            <div class="inline-flex rounded-lg border border-white/20 p-0.5" role="group" aria-label="Selector de moneda">
              {(['USD', 'ARS'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => setCurrency(code)}
                  class={`min-h-[34px] rounded-md px-3 text-xs font-semibold ${
                    currency === code
                      ? 'bg-[#F5F4F0] text-[#111315]'
                      : 'text-[#F5F4F0] hover:bg-white/10'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        )}

        <div class="mt-6">
          <p class="text-xs font-medium uppercase tracking-wider text-[var(--contrast-muted)]">
            Rango orientativo ({estimate.currency})
          </p>
          <span class="sr-only" aria-live="polite" aria-atomic="true">
            Rango orientativo: {estimate.formattedRange}
          </span>
          <p
            data-testid="estimator-range"
            aria-hidden="true"
            class="mt-2 font-display text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl"
          >
            {displayedRange}
          </p>
          {arsAvailable && currency === 'ARS' && pricingConfig.exchangeRate.referenceDate && (
            <p class="mt-1.5 text-xs text-[var(--contrast-muted)]">
              {pricingConfig.exchangeRate.disclaimer} Referencia:{' '}
              {pricingConfig.exchangeRate.referenceDate}.
            </p>
          )}
        </div>

        <dl class="mt-6 space-y-3 border-t border-[var(--contrast-border)] pt-5 text-sm">
          <div class="flex items-start justify-between gap-4">
            <dt class="text-[var(--contrast-muted)]">Proyecto</dt>
            <dd class="text-right font-medium text-white">{estimate.projectType.label}</dd>
          </div>
          <div class="flex items-start justify-between gap-4">
            <dt class="text-[var(--contrast-muted)]">Plazo</dt>
            <dd class="text-right font-medium text-white">{estimate.timeline.label}</dd>
          </div>
          <div class="border-t border-white/10 pt-3">
            <dt class="text-[var(--contrast-muted)]">Funcionalidades seleccionadas</dt>
            <dd class="mt-2">
              {estimate.selectedFeatures.length > 0 ? (
                <ul class="space-y-1.5 text-sm text-[var(--contrast-ink)]">
                  {estimate.selectedFeatures.map((item) => (
                    <li key={item.id} class="flex items-center justify-between gap-2">
                      <span>{item.label}</span>
                      <span class="shrink-0 text-xs text-[var(--contrast-muted)] tabular-nums">
                        {item.included
                          ? 'Incluida'
                          : `+ ${item.minAmount.toLocaleString('es-AR')}–${item.maxAmount.toLocaleString('es-AR')}`}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p class="text-sm text-[var(--contrast-muted)]">Sin funcionalidades adicionales.</p>
              )}
            </dd>
          </div>
        </dl>

        {estimate.notes.length > 0 && (
          <div class="mt-5 space-y-2 rounded-lg bg-white/5 p-3.5 text-xs leading-relaxed text-[#D8DCE4]">
            {estimate.notes.map((note, idx) => (
              <p key={idx} class="m-0">
                {note}
              </p>
            ))}
          </div>
        )}

        <div class="mt-6 space-y-3">
          {whatsappLink.configured && whatsappLink.url ? (
            <a
              href={whatsappLink.url}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="estimator-whatsapp-link"
              class="motion-btn flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--wa-bg)] px-5 py-3 text-center text-sm font-semibold text-white hover:bg-[var(--wa-hover)]"
            >
              Enviar este resumen por WhatsApp
            </a>
          ) : (
            <div class="space-y-2.5">
              <button
                type="button"
                onClick={handleCopyMessage}
                data-testid="estimator-copy-btn"
                class="motion-btn flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--primary-btn)] px-5 py-3 text-center text-sm font-semibold text-[var(--primary-btn-ink)] hover:bg-[var(--primary-btn-hover)]"
              >
                {copyStatus === 'copied'
                  ? 'Resumen copiado al portapapeles'
                  : 'Copiar resumen listo para WhatsApp'}
              </button>
              <p class="text-xs leading-relaxed text-[var(--contrast-muted)]" role="status" aria-live="polite">
                {copyStatus === 'copied'
                  ? 'Mensaje copiado. Una vez configurado el número comercial de WhatsApp en src/config/site.ts, este botón abrirá el chat directamente.'
                  : copyStatus === 'error'
                    ? 'No se pudo copiar automáticamente. Abrí la vista previa del mensaje abajo para copiarlo.'
                    : 'El número comercial de WhatsApp se configura antes de publicar: mientras tanto podés copiar el mensaje exacto ya armado.'}
              </p>
            </div>
          )}

          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              aria-expanded={showPreview}
              class="motion-btn inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#D8DCE4] no-underline hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              {showPreview ? 'Ocultar vista previa del mensaje' : 'Ver mensaje que se enviará'}
            </button>

            <button
              type="button"
              onClick={handleReset}
              data-testid="estimator-reset-btn"
              class="motion-btn inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#D8DCE4] no-underline hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              Reiniciar selección
            </button>
          </div>
        </div>

        {showPreview && (
          <div class="mt-4 rounded-lg border border-white/15 bg-black/40 p-3.5">
            <p class="mb-2 text-xs font-semibold text-[var(--contrast-muted)]">Vista previa del mensaje:</p>
            <pre
              data-testid="estimator-message-preview"
              class="m-0 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#F5F4F0]"
            >
              {whatsappMessage}
            </pre>
          </div>
        )}
      </aside>
    </div>
  );
}
