export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'bycode-theme';

function getCurrentTheme(): ThemeMode {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function syncToggleButtons(theme: ThemeMode): void {
  const isDark = theme === 'dark';
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    btn.setAttribute(
      'aria-label',
      isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
    );
    const moon = btn.querySelector<SVGElement>('[data-theme-icon="moon"]');
    const sun = btn.querySelector<SVGElement>('[data-theme-icon="sun"]');
    const label = btn.querySelector<HTMLElement>('[data-theme-label]');

    if (moon) {
      moon.classList.toggle('hidden', isDark);
    }
    if (sun) {
      sun.classList.toggle('hidden', !isDark);
    }
    if (label) {
      label.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
    }
  });
}

export function applyTheme(theme: ThemeMode, persist = true): void {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors in restricted contexts
    }
  }
  syncToggleButtons(theme);
}

export function initThemeToggle(): void {
  if (typeof document === 'undefined') return;

  syncToggleButtons(getCurrentTheme());

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    if (btn.dataset.themeBound === 'true') return;
    btn.dataset.themeBound = 'true';
    btn.addEventListener('click', () => {
      const next: ThemeMode = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  });

  window.addEventListener('storage', (evt) => {
    if (evt.key === STORAGE_KEY && (evt.newValue === 'dark' || evt.newValue === 'light')) {
      applyTheme(evt.newValue, false);
    }
  });
}
