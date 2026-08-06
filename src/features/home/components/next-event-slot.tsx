import { CalendarPlus } from 'lucide-react';
import Link from 'next/link';

import { Grid } from '@/components/layout/grid';
import { Section } from '@/components/layout/section';
import { EmptyState } from '@/components/patterns/empty-state';
import { SectionHeader } from '@/components/patterns/section-header';
import { Button } from '@/components/ui/button';
import { EventCard } from '@/features/events/components/event-card';
import { getNextEvent, getPastEvents } from '@/features/events/lib/get-events';

/**
 * ★ THE MOST IMPORTANT COMPONENT ON THE HOMEPAGE ★
 *
 * Homepage section 2. Placed immediately after the hero ON PURPOSE: a dated,
 * concrete upcoming event converts better than any amount of prose
 * (ARCHITECTURE.md §5.2 — scarcity + concreteness).
 *
 * THE EMPTY-STATE PROBLEM (ARCHITECTURE.md §5.4)
 * ----------------------------------------------
 * When there is no upcoming event — which is true for MONTHS at a time — this
 * slot must NOT render "No upcoming events". That sentence tells the visitor
 * the club is dormant, at the position of maximum attention.
 *
 * So it degrades through three states:
 *   1. Upcoming event exists      → Next Event card
 *   2. No upcoming, but past ones → "Recently at GDG PCE"
 *   3. Neither                    → "Something's coming" + notify CTA
 *
 * All three are required behaviour. Do not simplify this to a single branch.
 */
export async function NextEventSlot() {
  const nextEvent = await getNextEvent();

  // State 1 — we have something concrete and dated to show.
  if (nextEvent) {
    return (
      <Section spacing="md" surface="subtle">
        <SectionHeader
          overline="Next up"
          title="Our next event"
          description="Free to attend. No experience required."
        />
        <div className="mt-8 max-w-2xl">
          <EventCard event={nextEvent} />
        </div>
      </Section>
    );
  }

  const recent = await getPastEvents(2);

  // State 2 — nothing scheduled, but we can still prove recent activity.
  if (recent.length > 0) {
    return (
      <Section spacing="md" surface="subtle">
        <SectionHeader
          overline="Recently"
          title="Recently at GDG PCE"
          description="Nothing on the calendar right now — here's what we ran most recently."
        />
        <Grid cols={2} className="mt-8">
          {recent.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </Grid>
        <div className="mt-8">
          <Button asChild variant="outline">
            <Link href="/events">See all past events</Link>
          </Button>
        </div>
      </Section>
    );
  }

  // State 3 — genuinely nothing yet. Frame forward, never absent.
  return (
    <Section spacing="md" surface="subtle">
      <EmptyState
        icon={<CalendarPlus className="size-8" />}
        title="Something's coming"
        description="We're planning our next set of sessions. Join the community and you'll hear about it first."
        action={
          <Button asChild size="lg">
            <Link href="/join">Join the community</Link>
          </Button>
        }
      />
    </Section>
  );
}
