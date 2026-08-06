import Link from 'next/link';

import { Section } from '@/components/layout/section';
import { Button } from '@/components/ui/button';

/**
 * Event-specific 404.
 *
 * This fires when an old poster or Instagram link points at a slug that no
 * longer resolves. Send them to the events index rather than the generic 404 —
 * they came here wanting an event, so give them events.
 *
 * If you ever rename a slug, add a redirect in next.config.ts in the SAME PR
 * so this page never fires for a legitimate link.
 */
export default function EventNotFound() {
  return (
    <Section spacing="lg">
      <div className="flex flex-col items-center gap-6 text-center">
        <p className="text-label text-accent tracking-wider uppercase">Event not found</p>
        <h1 className="text-display-sm text-fg">This event isn&apos;t here</h1>
        <p className="measure text-body-lg text-fg-muted">
          It may have been renamed or removed. Everything we&apos;ve run is on the events page.
        </p>
        <Button asChild size="lg">
          <Link href="/events">See all events</Link>
        </Button>
      </div>
    </Section>
  );
}
