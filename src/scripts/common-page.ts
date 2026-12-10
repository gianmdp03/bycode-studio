import { initSmoothAccordions } from '@/scripts/accordion';
import { initScrollReveals } from '@/scripts/reveal';
import { initStickyHeaders } from '@/scripts/sticky-header';
import { initThemeToggle } from '@/scripts/theme';
import { bindCopyMessageButtons } from '@/scripts/whatsapp-fallback';

let bound = false;

function runCommonInit(): void {
  initThemeToggle();
  initScrollReveals();
  initStickyHeaders();
  initSmoothAccordions();
  bindCopyMessageButtons();
}

export function initCommonPageLifecycle(): void {
  if (typeof document === 'undefined') return;
  if (bound) return;
  bound = true;

  document.addEventListener('astro:page-load', runCommonInit);
}
