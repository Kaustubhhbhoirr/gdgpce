import Link from 'next/link';

import { Grid } from '@/components/layout/grid';
import { Section } from '@/components/layout/section';
import { SectionHeader } from '@/components/patterns/section-header';
import { Button } from '@/components/ui/button';
import { EventCard } from '@/features/events/components/event-card';
import { getPastEvents } from '@/features/events/lib/get-events';
import { PAST_EVENTS_PREVIEW_COUNT } from '@/lib/constants';

/**
 * Homepage section 6 — past events strip.
 *
 * WHY IT EXISTS: cadence proof. One event is an accident; a regular rhythm is
 * a community. Consistency heuristic (ARCHITECTURE.md §5.2).
 *
 * Renders NOTHING when there are no past events — an empty "past events"
 * heading is worse than no section at all.
 *
 * TODO(@gdgpce/events-pod, M5): convert to a horizontally scrollable
 * ScrollArea on mobile per the architecture's component tree.
 */
export async function PastEventsStrip() {
  const events = await getPastEvents(PAST_EVENTS_PREVIEW_COUNT);

  if (events.length === 0) return null;

  return (
    <Section spacing="md">
      <SectionHeader overline="Track record" title="What we've run recently" />

      <Grid cols={3} className="mt-10">
        {events.map((event) => (
          <EventCard key={event.slug} event={event} />
        ))}
      </Grid>

      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href="/events">See all events</Link>
        </Button>
      </div>
    </Section>
  );
}
