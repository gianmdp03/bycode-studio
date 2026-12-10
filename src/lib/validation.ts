export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function sanitizeText(value: string, maxLength = 240): string {
  return value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function validatePersonName(name: string): ValidationResult {
  const clean = sanitizeText(name, 80);
  if (clean.length < 2) {
    return { valid: false, error: 'Ingresá tu nombre (al menos 2 caracteres).' };
  }
  return { valid: true };
}

export function validateFutureOrTodayDate(
  isoDate: string,
  referenceToday?: Date
): ValidationResult {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return { valid: false, error: 'Elegí una fecha válida.' };
  }

  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  const selected = new Date(year, month - 1, day);
  if (
    Number.isNaN(selected.getTime()) ||
    selected.getFullYear() !== year ||
    selected.getMonth() !== month - 1 ||
    selected.getDate() !== day
  ) {
    return { valid: false, error: 'La fecha ingresada no es válida.' };
  }

  const now = referenceToday ?? new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (selected.getTime() < todayMidnight.getTime()) {
    return { valid: false, error: 'Elegí una fecha de hoy en adelante.' };
  }

  return { valid: true };
}

export function validatePartySize(value: number, min = 1, max = 12): ValidationResult {
  if (!Number.isInteger(value) || value < min || value > max) {
    return {
      valid: false,
      error: `Indicá entre ${min} y ${max} personas.`,
    };
  }
  return { valid: true };
}

export function parseProjectTypeParam(search: string): 'landing' | 'business' | 'catalog' | 'custom' | null {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('proyecto') ?? params.get('tipo');
    if (raw === 'landing' || raw === 'business' || raw === 'catalog' || raw === 'custom') {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}
