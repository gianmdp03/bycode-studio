import type { CurrencyCode, ExchangeRateConfig } from '../config/pricing.ts';

export function isArsConversionAvailable(exchangeRate: ExchangeRateConfig): boolean {
  return (
    exchangeRate.enabled === true &&
    exchangeRate.approved === true &&
    typeof exchangeRate.usdToArs === 'number' &&
    Number.isFinite(exchangeRate.usdToArs) &&
    exchangeRate.usdToArs > 0
  );
}

export function formatAmount(amount: number, currency: CurrencyCode): string {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError(`Importe inválido para formatear: ${String(amount)}`);
  }

  const formattedNumber = new Intl.NumberFormat('es-AR', {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(Math.round(amount));

  return currency === 'USD' ? `USD ${formattedNumber}` : `ARS $ ${formattedNumber}`;
}

export function formatRange(min: number, max: number, currency: CurrencyCode): string {
  if (!Number.isFinite(min) || !Number.isFinite(max) || min < 0 || max < min) {
    throw new RangeError(`Rango inválido: [${String(min)}, ${String(max)}]`);
  }

  const minStr = new Intl.NumberFormat('es-AR', {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(Math.round(min));

  const maxStr = new Intl.NumberFormat('es-AR', {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(Math.round(max));

  if (currency === 'USD') {
    return min === max ? `USD ${minStr}` : `USD ${minStr} – ${maxStr}`;
  }
  return min === max ? `ARS $ ${minStr}` : `ARS $ ${minStr} – ${maxStr}`;
}
