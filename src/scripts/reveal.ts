/**
 * Un único IntersectionObserver liviano para revelaciones opcionales.
 * - Si JS falla o prefers-reduced-motion está activo, todo queda visible por defecto.
 * - Cada elemento se revela una sola vez y ejecuta unobserve inmediatamente.
 */
export function initScrollReveals(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!nodes.length) return;

  document.documentElement.classList.add('js-reveal-ready');

  const viewportH = window.innerHeight || 800;
  const pending: HTMLElement[] = [];

  for (const el of nodes) {
    const rect = el.getBoundingClientRect();
    if (rect.top < viewportH * 0.92) {
      el.setAttribute('data-reveal', 'visible');
    } else {
      pending.push(el);
    }
  }

  if (!pending.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-reveal', 'visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
  );

  for (const el of pending) {
    observer.observe(el);
  }
}
