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

  // Clear any existing hero media view-transition-name (e.g., navigating PDP -> related PDP)
  const existingHeroes = Array.from(
    document.querySelectorAll<HTMLElement>('[data-vt-hero="true"]')
  );
  for (const el of existingHeroes) {
    if (el !== triggerImg) {
      el.style.viewTransitionName = 'none';
    }
  }

  if (triggerImg) {
    triggerImg.style.viewTransitionName = 'product-hero-media';
  }

  try {
    const transition = doc.startViewTransition(() => {
      navigate(to);
    });

    transition.finished
      .catch(() => {
        // Ignore aborted transitions when user clicks rapidly
      })
      .finally(() => {
        if (triggerImg) {
          triggerImg.style.viewTransitionName = '';
        }
        for (const el of existingHeroes) {
          if (el !== triggerImg && el.isConnected) {
            el.style.viewTransitionName = '';
          }
        }
      });
  } catch {
    if (triggerImg) {
      triggerImg.style.viewTransitionName = '';
    }
    navigate(to);
  }
}
