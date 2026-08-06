import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils/cn';

/**
 * Container — horizontal bounds and gutters.
 *
 * Content max-width is 1280px (ARCHITECTURE.md §6.5). Beyond that we do NOT
 * stretch content; we centre it and let the background bleed. Stretching a
 * 12-column grid to 2560px produces unreadable 200-character lines.
 *
 * Ultra-wide is a design case, not a scaling case.
 */
const containerVariants = cva('mx-auto w-full', {
  variants: {
    width: {
      /** Default page content. */
      content: 'max-w-(--container-content)',
      /** Long-form prose, capped at a 68-character measure. */
      prose: 'max-w-(--container-measure)',
      /** Edge-to-edge; the child manages its own bounds. */
      full: 'max-w-none',
    },
    gutter: {
      true: 'px-5 sm:px-6 md:px-8 lg:px-12',
      false: '',
    },
  },
  defaultVariants: { width: 'content', gutter: true },
});

export interface ContainerProps
  extends ComponentProps<'div'>, VariantProps<typeof containerVariants> {}

export function Container({ className, width, gutter, ...props }: ContainerProps) {
  return <div className={cn(containerVariants({ width, gutter }), className)} {...props} />;
}
