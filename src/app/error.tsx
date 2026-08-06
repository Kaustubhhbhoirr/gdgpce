'use client';

import { useEffect } from 'react';

import { Section } from '@/components/layout/section';
import { ErrorState } from '@/components/patterns/error-state';
import { Button } from '@/components/ui/button';

/**
 * Route-level error boundary. Must be a Client Component (Next.js requirement).
 *
 * The raw error is logged, never shown — a stack trace is useless to a visitor
 * and leaks implementation detail.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // TODO(M7, @gdgpce/platform): forward to Sentry once error monitoring lands.
    console.error(error);
  }, [error]);

  return (
    <Section spacing="lg">
      <ErrorState
        action={
          <Button onClick={reset} size="lg">
            Try again
          </Button>
        }
      />
    </Section>
  );
}
