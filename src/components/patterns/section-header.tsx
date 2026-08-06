import { cn } from '@/lib/utils/cn';

export interface SectionHeaderProps {
  /** Small uppercase label above the title. Optional. */
  overline?: string;
  title: string;
  description?: string;
  /**
   * Heading level. Sections on a page are h2 by default; never skip levels
   * (ARCHITECTURE.md §6.11).
   */
  as?: 'h2' | 'h3';
  align?: 'start' | 'center';
  className?: string;
}

/** Consistent heading block for page sections. */
export function SectionHeader({
  overline,
  title,
  description,
  as: Heading = 'h2',
  align = 'start',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {overline ? (
        <p className="text-label text-accent tracking-wider uppercase">{overline}</p>
      ) : null}
      <Heading className="text-heading-lg text-fg">{title}</Heading>
      {description ? (
        <p className={cn('measure text-body-lg text-fg-muted', align === 'center' && 'mx-auto')}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
