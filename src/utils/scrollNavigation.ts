export function scrollToSection(href: string): void {
  if (!href.startsWith('#')) {
    return;
  }

  const targetId = href.slice(1);
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  if (targetId === 'home') {
    window.scrollTo({ top: 0, behavior });
  } else {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior, block: 'start' });
    }
  }

  if (typeof window !== 'undefined' && window.history?.replaceState) {
    window.history.replaceState(null, '', href);
  }
}
