import type { ReactNode } from 'react';

import { cn } from '@/lib/utils/cn';

export interface ErrorStateProps {
  title?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

/**
 * Error state.
 *
 * Never expose a stack trace or raw error message to a visitor — it is
 * useless to them and leaks implementation detail. Log the detail, show a
 * calm message and a way out.
 */
export function ErrorState({
  title = 'Something went wrong',
  description = 'This page failed to load. Try again, and if it keeps happening, let us know.',
  action,
  className,
}: ErrorStateProps) {
  return (
    <div
      // Announced to screen readers as soon as it appears.
      role="alert"
      className={cn(
        'border-border bg-surface-subtle flex flex-col items-center gap-4 rounded-lg border px-6 py-14 text-center',
        className,
      )}
    >
      <div className="flex flex-col gap-2">
        <p className="font-display text-heading-md text-fg">{title}</p>
        <p className="measure text-body text-fg-muted">{description}</p>
      </div>
      {action}
    </div>
  );
}
