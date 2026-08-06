import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils/cn';

/**
 * Grid — responsive column layout following the breakpoint table in
 * ARCHITECTURE.md §6.5 (4 → 6 → 8 → 12 columns).
 *
 * Use this rather than hand-writing `grid-cols-*` chains in a page, so column
 * behaviour stays consistent across every pod's work.
 */
const gridVariants = cva('grid', {
  variants: {
    cols: {
      1: 'grid-cols-1',
      2: 'grid-cols-1 sm:grid-cols-2',
      3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
      /** Domain cards, team faces — dense at large sizes. */
      auto: 'grid-cols-[repeat(auto-fill,minmax(15rem,1fr))]',
    },
    gap: {
      sm: 'gap-4',
      md: 'gap-6',
      lg: 'gap-8',
    },
  },
  defaultVariants: { cols: 3, gap: 'md' },
});

export interface GridProps extends ComponentProps<'div'>, VariantProps<typeof gridVariants> {}

export function Grid({ className, cols, gap, ...props }: GridProps) {
  return <div className={cn(gridVariants({ cols, gap }), className)} {...props} />;
}
