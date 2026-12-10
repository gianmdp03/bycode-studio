/**
 * Sistema único y liviano de Scroll Reveal (y trazado SVG) con IntersectionObserver.
 * - Si JS falla o prefers-reduced-motion está activo, todo queda visible por defecto.
 * - Cada elemento se revela una sola vez y ejecuta unobserve inmediatamente.
 * - Soporta re-inicialización limpia en navegaciones de Astro ClientRouter.
 */
let activeObserver: IntersectionObserver | null = null;

function markVisible(el: Element): void {
  el.classList.add('is-visible');
  if (el.hasAttribute('data-reveal')) {
    el.setAttribute('data-reveal', 'visible');
  }
}

export function initScrollReveals(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = null;
  }

  const nodes = Array.from(
    document.querySelectorAll<HTMLElement>('[data-reveal], [data-svg-draw]')
  );
  if (!nodes.length) {
    document.documentElement.classList.remove('js-reveal-ready');
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    document.documentElement.classList.remove('js-reveal-ready');
    for (const el of nodes) {
      markVisible(el);
    }
    return;
  }

  document.documentElement.classList.add('js-reveal-ready');

  const viewportH = window.innerHeight || 800;
  const pending: HTMLElement[] = [];

  for (const el of nodes) {
    if (el.classList.contains('is-visible')) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top < viewportH * 0.92 && rect.bottom > 0) {
      markVisible(el);
    } else {
      pending.push(el);
    }
  }

  if (!pending.length) return;

  activeObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          markVisible(entry.target);
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  for (const el of pending) {
    activeObserver.observe(el);
  }
}
