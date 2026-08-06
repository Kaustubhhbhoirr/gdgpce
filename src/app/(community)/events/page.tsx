import { CalendarPlus } from 'lucide-react';
import Link from 'next/link';

import { Grid } from '@/components/layout/grid';
import { Section } from '@/components/layout/section';
import { CtaBand } from '@/components/patterns/cta-band';
import { EmptyState } from '@/components/patterns/empty-state';
import { PageHeader } from '@/components/patterns/page-header';
import { SectionHeader } from '@/components/patterns/section-header';
import { Button } from '@/components/ui/button';
import { EventCard } from '@/features/events/components/event-card';
import { EventFilters } from '@/features/events/components/event-filters';
import { isUpcoming } from '@/features/events/lib/event-status';
import { getFilteredEvents } from '@/features/events/lib/get-events';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Events',
  description:
    'Workshops, study jams, hackathons, and speaker sessions from GDG on Campus at Pillai College of Engineering.',
  path: '/events',
});

export const revalidate = 3600; // 1 hour — see lib/constants.ts

/**
 * Events index.
 *
 * ★ FILTER STATE LIVES IN URL SEARCH PARAMS, NOT useState
 *   (ARCHITECTURE.md §9.2). This is the single highest-value state decision on
 *   the project: `?domain=ai-ml` is shareable, bookmarkable, back-button
 *   correct, survives a refresh, and is visible to search engines.
 *
 *   "Send me the link to the AI events" must just work. Forever.
 */
export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string; mode?: string }>;
}) {
  const params = await searchParams;

  const mode =
    params.mode === 'in-person' || params.mode === 'online' || params.mode === 'hybrid'
      ? params.mode
      : undefined;

  const filtered = await getFilteredEvents({ domain: params.domain, mode });
  const upcoming = filtered.filter((event) => isUpcoming(event));
  const past = filtered.filter((event) => !isUpcoming(event));
  const hasFilters = Boolean(params.domain ?? mode);

  return (
    <>
      <PageHeader
        overline="Events"
        title="Everything we run"
        description="All our events are free. Most are beginner-friendly, and the ones that aren't say so."
      />

      <Section spacing="md">
        <EventFilters />

        {filtered.length === 0 ? (
          <EmptyState
            className="mt-10"
            icon={<CalendarPlus className="size-8" />}
            title={hasFilters ? 'No events match those filters' : 'Nothing scheduled just yet'}
            description={
              hasFilters
                ? 'Try clearing the filters to see everything we have run.'
                : "We're planning our next set of sessions. Join the community and you'll hear first."
            }
            action={
              <Button asChild>
                <Link href={hasFilters ? '/events' : '/join'}>
                  {hasFilters ? 'Clear filters' : 'Join the community'}
                </Link>
              </Button>
            }
          />
        ) : (
          <div className="mt-10 flex flex-col gap-16">
            {upcoming.length > 0 ? (
              <div>
                <SectionHeader as="h2" title="Upcoming" />
                <Grid cols={3} className="mt-8">
                  {upcoming.map((event) => (
                    <EventCard key={event.slug} event={event} />
                  ))}
                </Grid>
              </div>
            ) : null}

            {past.length > 0 ? (
              <div>
                <SectionHeader as="h2" title="Past events" />
                <Grid cols={3} className="mt-8">
                  {past.map((event) => (
                    <EventCard key={event.slug} event={event} />
                  ))}
                </Grid>
              </div>
            ) : null}
          </div>
        )}
      </Section>

      <CtaBand />
    </>
  );
}

// TODO(@gdgpce/events-pod, M6): add /events/archive/[year] once the event
// count passes ~50, and paginate this index.
