import type { ReactNode } from 'react';

import { cn } from '@/lib/utils/cn';

export interface EmptyStateProps {
  title: string;
  description?: string;
  /** A way forward. An empty state without an action is a dead end. */
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}

/**
 * Empty state.
 *
 * ★ DESIGN THE EMPTY STATE BEFORE THE HAPPY PATH (ARCHITECTURE.md §5.4, §18.9).
 * "No upcoming events" is what our homepage shows for most of the year — it
 * deserves more design attention than the state you will demo.
 *
 * Rules:
 *   • Never dead-end. Always offer an action.
 *   • Never imply the community is dormant. Frame forward, not absent.
 */
export function EmptyState({ title, description, action, icon, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'border-border bg-surface-subtle flex flex-col items-center gap-4 rounded-lg border px-6 py-14 text-center',
        className,
      )}
    >
      {icon ? (
        <div className="text-fg-subtle" aria-hidden="true">
          {icon}
        </div>
      ) : null}
      <div className="flex flex-col gap-2">
        <p className="font-display text-heading-md text-fg">{title}</p>
        {description ? <p className="measure text-body text-fg-muted">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
