import type { ReactNode } from 'react';

/**
 * Route group for legal and policy pages.
 *
 * Narrow measure, no CTA band — these pages exist to be read carefully, not to
 * convert (ARCHITECTURE.md §10.2).
 */
export default function LegalLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
