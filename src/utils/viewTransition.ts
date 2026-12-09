import type { NavigateFunction } from 'react-router-dom';

type DocumentWithTransition = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

export function navigateWithViewTransition(
  navigate: NavigateFunction,
  to: string,
  triggerImg?: HTMLElement | null
) {
  const doc = document as DocumentWithTransition;
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!doc.startViewTransition || prefersReduced) {
    navigate(to);
    return;
  }

  if (triggerImg) {
    triggerImg.style.viewTransitionName = 'product-hero-media';
  }

  const transition = doc.startViewTransition(() => {
    navigate(to);
  });

  transition.finished.finally(() => {
    if (triggerImg) {
      triggerImg.style.viewTransitionName = '';
    }
  });
}
