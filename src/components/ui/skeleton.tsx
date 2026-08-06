import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils/cn';

/**
 * Skeleton — loading placeholder.
 *
 * Reserve the FINAL dimensions of the content it stands in for. A skeleton
 * that is a different size than the loaded content causes layout shift, which
 * is worse than no skeleton at all (CLS budget: < 0.1).
 *
 * `aria-hidden` because the loading state is announced by the surrounding
 * region's `aria-busy`, not by each individual shape.
 */
export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      aria-hidden="true"
      className={cn('bg-ink-100 animate-pulse rounded-md', className)}
      {...props}
    />
  );
}
