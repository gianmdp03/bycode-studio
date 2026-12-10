/**
 * Mejora progresiva para acordeones `<details data-faq>` con patrón CSS Grid
 * (`grid-template-rows: 0fr -> 1fr` + `opacity`) manteniendo funcionamiento 100% nativo
 * sin JS y apertura/cierre instantáneos con `prefers-reduced-motion: reduce`.
 */
export function initSmoothAccordions(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const items = Array.from(document.querySelectorAll<HTMLDetailsElement>('details[data-faq]'));
  if (!items.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    document.documentElement.classList.remove('js-faq-ready');
    return;
  }

  document.documentElement.classList.add('js-faq-ready');

  items.forEach((details) => {
    const summary = details.querySelector<HTMLElement>('summary');
    const panel = details.querySelector<HTMLElement>('.faq-panel');
    if (!summary || !panel) return;

    details.dataset.expanded = details.open ? 'true' : 'false';

    if (details.dataset.faqBound === 'true') return;
    details.dataset.faqBound = 'true';

    let closeTimeout: number | null = null;

    const clearCloseTimer = () => {
      if (closeTimeout !== null) {
        window.clearTimeout(closeTimeout);
        closeTimeout = null;
      }
    };

    const finishClose = () => {
      clearCloseTimer();
      if (details.dataset.closing === 'true') {
        details.open = false;
        delete details.dataset.closing;
      }
    };

    panel.addEventListener('transitionend', (ev) => {
      if (ev.target === panel && ev.propertyName === 'grid-template-rows') {
        finishClose();
      }
    });

    summary.addEventListener('click', (event) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      event.preventDefault();

      const isClosedOrClosing = !details.open || details.dataset.closing === 'true';

      if (isClosedOrClosing) {
        clearCloseTimer();
        delete details.dataset.closing;
        if (!details.open) {
          details.dataset.expanded = 'false';
          details.open = true;
          // Force initial 0fr frame before expanding to 1fr
          void panel.offsetHeight;
        }
        details.dataset.expanded = 'true';
      } else {
        clearCloseTimer();
        details.dataset.closing = 'true';
        details.dataset.expanded = 'false';
        closeTimeout = window.setTimeout(finishClose, 320);
      }
    });
  });
}
