import { Construction } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

export interface PlaceholderProps {
  /** What will eventually live here. */
  title: string;
  /** The pod that owns it, e.g. "@gdgpce/events-pod". */
  owner: string;
  /** Milestone it lands in, e.g. "M4". */
  milestone: string;
  /** Optional extra guidance for whoever picks this up. */
  children?: React.ReactNode;
  className?: string;
}

/**
 * Placeholder — marks work that is scaffolded but not yet built.
 *
 * Every unbuilt section on the site renders one of these rather than an empty
 * div, so that:
 *   • the page composition and spacing are already correct and reviewable,
 *   • a contributor can see at a glance what is theirs to build,
 *   • nothing silently ships to production looking finished but empty.
 *
 * ⚠️  A Placeholder in a merged PR is fine. A Placeholder in PRODUCTION is a
 * bug — the route should be flag-gated instead (src/config/flags.ts).
 *
 * Grep for `<Placeholder` to find all remaining scaffolding.
 */
export function Placeholder({ title, owner, milestone, children, className }: PlaceholderProps) {
  return (
    <div
      className={cn(
        'border-border bg-surface-subtle rounded-lg border-2 border-dashed p-8 text-center',
        className,
      )}
    >
      <Construction className="text-fg-subtle mx-auto size-6" aria-hidden="true" />
      <p className="font-display text-heading-sm text-fg mt-3">{title}</p>
      <p className="text-body-sm text-fg-subtle mt-2">
        Owned by <span className="font-mono">{owner}</span> · Lands in{' '}
        <span className="font-medium">{milestone}</span>
      </p>
      {children ? (
        <div className="measure text-body-sm text-fg-subtle mx-auto mt-3">{children}</div>
      ) : null}
    </div>
  );
}
