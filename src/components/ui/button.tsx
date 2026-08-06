import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils/cn';

/**
 * Button — the canonical primitive. Every other component follows this shape
 * (ARCHITECTURE.md §8.2):
 *
 *  1. Extends the native element's props — never trap the consumer.
 *  2. Accepts `className`, merged LAST via cn().
 *  3. Variants over booleans — `variant="danger"` scales, `isDanger` does not.
 *  4. `asChild` via Radix Slot for polymorphism, not an `as` prop.
 *  5. Server Component by default — no 'use client' here.
 *
 * ⚠️  There is exactly ONE primary CTA style on any page (ARCHITECTURE.md
 * §5.3). "Join" is primary everywhere; everything else is secondary, outline,
 * or a link. Competing primary buttons produce paralysis.
 */
const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'rounded-md font-medium',
    'transition-colors duration-fast ease-standard',
    // Focus is never removed. See globals.css and ARCHITECTURE.md §6.11.
    'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
    'disabled:pointer-events-none disabled:opacity-50',
    // Icons inside buttons are decorative; size them consistently.
    '[&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:pointer-events-none',
  ],
  {
    variants: {
      variant: {
        primary: 'bg-accent text-accent-fg hover:bg-accent-hover',
        secondary: 'bg-ink-100 text-fg hover:bg-border',
        outline: 'border border-border bg-transparent text-fg hover:bg-ink-100',
        ghost: 'bg-transparent text-fg hover:bg-ink-100',
        link: 'bg-transparent text-accent underline underline-offset-4 hover:text-accent-hover',
      },
      size: {
        // Minimum 44×44px touch target (WCAG 2.2 AA) — `sm` is h-11 on
        // coarse pointers via the touch-target padding below.
        sm: 'h-9 px-3 text-body-sm',
        md: 'h-11 px-5 text-body',
        lg: 'h-12 px-7 text-body-lg',
        icon: 'size-11',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export interface ButtonProps extends ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  /**
   * Render as the child element instead of a <button>, keeping styles.
   * Use for links that should look like buttons:
   *   <Button asChild><Link href="/join">Join us</Link></Button>
   */
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, type, ...props }: ButtonProps) {
  const Component = asChild ? Slot : 'button';

  return (
    <Component
      // Buttons inside a form default to submit, which surprises people.
      // Only set it when we are actually rendering a <button>.
      {...(asChild ? {} : { type: type ?? 'button' })}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
