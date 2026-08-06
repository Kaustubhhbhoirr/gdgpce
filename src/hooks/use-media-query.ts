'use client';

import { useEffect, useState } from 'react';

/**
 * Match a media query from React.
 *
 * ⚠️  PREFER CSS. Tailwind's responsive variants handle almost every layout
 * case with zero JavaScript and no hydration mismatch. Reach for this hook
 * only when behaviour — not styling — must differ by viewport (for example,
 * rendering a different component tree entirely).
 *
 * Returns `false` on the server and on the first client render, then settles
 * after mount. Never use the result to decide whether to render CONTENT that
 * matters for SEO — search engines will see the `false` branch.
 *
 * @example const isDesktop = useMediaQuery('(min-width: 64rem)');
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    setMatches(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
}

/**
 * Whether the visitor has asked for reduced motion.
 *
 * Every motion component MUST consult this in addition to the global CSS
 * override in globals.css (FOUNDING-ARCHITECTURE.md §6.8).
 */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
