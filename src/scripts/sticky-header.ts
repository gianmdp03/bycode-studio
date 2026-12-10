/**
 * Alterna la clase `.is-scrolled` en headers sticky mediante un centinela invisible
 * observado con IntersectionObserver (sin listeners de evento scroll).
 */
let headerObserver: IntersectionObserver | null = null;

export function initStickyHeaders(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  if (headerObserver) {
    headerObserver.disconnect();
    headerObserver = null;
  }

  const sentinel = document.querySelector<HTMLElement>('[data-scroll-sentinel]');
  const header = document.querySelector<HTMLElement>('[data-sticky-header]');

  if (!sentinel || !header) return;
  if (!('IntersectionObserver' in window)) return;

  headerObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      header.classList.toggle('is-scrolled', !entry.isIntersecting);
    },
    { threshold: 0 }
  );

  headerObserver.observe(sentinel);
}
