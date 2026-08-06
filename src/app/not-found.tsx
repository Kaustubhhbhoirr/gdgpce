import Link from 'next/link';

import { Section } from '@/components/layout/section';
import { Button } from '@/components/ui/button';

/**
 * 404 — a DESIGNED error state, not the framework default
 * (ARCHITECTURE.md §2.1). A visitor who hits a dead link is exactly the
 * visitor most likely to leave; give them somewhere to go.
 */
export default function NotFound() {
  return (
    <Section spacing="lg">
      <div className="flex flex-col items-center gap-6 text-center">
        <p className="text-label text-accent tracking-wider uppercase">404</p>
        <h1 className="text-display-sm text-fg">We couldn&apos;t find that page</h1>
        <p className="measure text-body-lg text-fg-muted">
          The link may be old, or the page may have moved. Our events are all still here.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/events">Browse events</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">Go home</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
