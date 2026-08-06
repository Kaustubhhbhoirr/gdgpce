import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { Container } from '@/components/layout/container';
import { cn } from '@/lib/utils/cn';

/**
 * Section — vertical rhythm between page sections.
 *
 * ★ SECTION PADDING IS SET ONCE, HERE — never re-typed per page
 * (ARCHITECTURE.md §6.4). That single rule is what keeps a site built by ten
 * people from looking like ten different sites.
 *
 * If you find yourself writing `py-24` in a page, you are doing it wrong.
 */
const sectionVariants = cva('w-full', {
  variants: {
    spacing: {
      none: '',
      sm: 'py-10 md:py-14',
      md: 'py-16 md:py-24 lg:py-32',
      lg: 'py-20 md:py-28 lg:py-40',
    },
    surface: {
      default: 'bg-surface',
      subtle: 'bg-surface-subtle',
      /** Inverted band — used sparingly, e.g. the final CTA. */
      inverse: 'bg-ink-950 text-fg-inverse dark:bg-surface-subtle dark:text-fg',
      none: '',
    },
  },
  defaultVariants: { spacing: 'md', surface: 'default' },
});

export interface SectionProps
  extends Omit<ComponentProps<'section'>, 'title'>, VariantProps<typeof sectionVariants> {
  /**
   * Full-bleed sections span the viewport while their CONTENT stays within
   * 1280px. Set false when the child needs to manage its own container.
   */
  contained?: boolean;
  /** Anchor target for in-page navigation. */
  id?: string;
  /** Labels the section for screen readers when it has no visible heading. */
  'aria-label'?: string;
}

export function Section({
  className,
  spacing,
  surface,
  contained = true,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn(sectionVariants({ spacing, surface }), className)} {...props}>
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
