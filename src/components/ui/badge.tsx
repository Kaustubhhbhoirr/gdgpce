import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils/cn';

/**
 * Badge — status and category labels.
 *
 * ⚠️  Every variant below uses a DARKENED brand hue, not the raw brand colour.
 * The raw palette fails WCAG contrast as text (ARCHITECTURE.md §6.2):
 * gdg-yellow on white is ~1.8:1. Never add a variant that puts brand yellow
 * behind text.
 *
 * ⚠️  Status is never conveyed by colour ALONE — the text label carries the
 * meaning, colour only reinforces it. Required for colour-blind users.
 */
const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-label font-medium uppercase tracking-wider',
  {
    variants: {
      variant: {
        neutral: 'bg-ink-100 text-fg-muted',
        accent: 'bg-accent-subtle text-accent',
        success: 'bg-accent-subtle text-success',
        warning: 'bg-ink-100 text-warning',
        danger: 'bg-ink-100 text-danger',
        outline: 'border border-border text-fg-muted',
      },
    },
    defaultVariants: { variant: 'neutral' },
  },
);

export interface BadgeProps extends ComponentProps<'span'>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
