export function formatAmount(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError(`Importe inválido para formatear: ${String(amount)}`);
  }

  const formattedNumber = new Intl.NumberFormat('es-AR', {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(Math.round(amount));

  return `$ ${formattedNumber}`;
}

export function formatRange(min: number, max: number): string {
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

  return min === max ? `$ ${minStr}` : `$ ${minStr} – ${maxStr}`;
}
