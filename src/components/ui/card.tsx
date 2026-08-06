import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils/cn';

/**
 * Card — a surface primitive.
 *
 * Elevation communicates interactivity, not decoration (ARCHITECTURE.md §6.6).
 * In dark mode shadows barely read, so elevation is expressed with a lighter
 * surface tint instead — handled HERE so no contributor ever thinks about it.
 */
const cardVariants = cva(
  'rounded-lg bg-surface-raised transition-shadow duration-base ease-standard',
  {
    variants: {
      elevation: {
        flat: 'border border-border',
        raised: 'border border-border shadow-sm dark:bg-surface-subtle',
        floating: 'border border-border shadow-md dark:bg-surface-subtle',
      },
      interactive: {
        true: 'hover:shadow-lg focus-within:shadow-lg',
        false: '',
      },
    },
    defaultVariants: { elevation: 'raised', interactive: false },
  },
);

export interface CardProps extends ComponentProps<'div'>, VariantProps<typeof cardVariants> {}

export function Card({ className, elevation, interactive, ...props }: CardProps) {
  return <div className={cn(cardVariants({ elevation, interactive }), className)} {...props} />;
}

export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('flex flex-col gap-2 p-6', className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
  return <h3 className={cn('text-heading-md text-fg', className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p className={cn('text-body-sm text-fg-subtle', className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('px-6 pb-6', className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('border-border flex items-center gap-3 border-t p-6', className)}
      {...props}
    />
  );
}

export { cardVariants };
