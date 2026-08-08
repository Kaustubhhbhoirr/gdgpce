import { ArrowUpRight, CalendarDays, MapPin, Users } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Section } from '@/components/layout/section';
import { CtaBand } from '@/components/patterns/cta-band';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getEventStatus, getStatusLabel } from '@/features/events/lib/event-status';
import { getAllEventSlugs, getEventBySlug } from '@/features/events/lib/get-events';
import { breadcrumbJsonLd, eventJsonLd } from '@/lib/seo/json-ld';
import { buildMetadata } from '@/lib/seo/metadata';
import { formatDateRange, toDateTimeAttribute } from '@/lib/utils/format-date';

export const revalidate = 3600; // 1 hour — see lib/constants.ts

/**
 * ⚠️  Do not remove.
 *
 * Every event is known at build time, so any other slug is genuinely not a
 * page. With `dynamicParams` left at its default (`true`), Next.js renders
 * our `notFound()` result and CACHES IT WITH HTTP 200 — a soft 404. Google
 * would then index dead URLs as real pages, which is an SEO problem and
 * makes broken links invisible to us.
 *
 * `false` makes unknown slugs return a true 404.
 */
export const dynamicParams = false;

/** Every event is pre-rendered — this is our most important landing page. */
export async function generateStaticParams() {
  const slugs = await getAllEventSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) return buildMetadata({ title: 'Event not found', noIndex: true });

  return buildMetadata({
    title: event.title,
    description: event.summary,
    path: `/events/${event.slug}`,
    type: 'article',
    publishedTime: event.startsAt,
  });
}

/**
 * ★ EVENT DETAIL — THE SITE'S MOST IMPORTANT PAGE ★
 *
 * Roughly half of real traffic lands HERE first, from an Instagram link or a
 * poster QR code, and never sees the homepage (ARCHITECTURE.md §1.3, §4.1).
 *
 * Two consequences that are requirements, not nice-to-haves:
 *
 *  1. SELF-SUFFICIENT LANDING PAGE. It must independently answer what / when /
 *     where / cost / who-it's-for / how-to-register, AND independently sell the
 *     club. That is why <CtaBand /> is mandatory at the bottom — without it,
 *     a deep-linked visitor hits a dead end.
 *
 *  2. THE URL STAYS VALUABLE AFTER THE EVENT. Recording, slides, photos, and
 *     certificate link appear on this same URL once it is past. That is what
 *     turns a disposable link into a permanent asset — and why event pages are
 *     never deleted, only transitioned to `past` (ARCHITECTURE.md §4.2).
 *
 * Event JSON-LD is emitted here. It is what puts our workshops into Google's
 * event rich results — the highest-ROI SEO action available to us (§18.10).
 */
export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) notFound();

  const status = getEventStatus(event);
  const isOver = status === 'past';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            eventJsonLd({
              title: event.title,
              summary: event.summary,
              slug: event.slug,
              startsAt: event.startsAt,
              endsAt: event.endsAt,
              mode: event.venue.mode,
              venueName: event.venue.name,
              venueAddress: event.venue.address,
              cover: event.cover,
              isFree: event.isFree,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: 'Events', path: '/events' },
              { name: event.title, path: `/events/${event.slug}` },
            ]),
          ),
        }}
      />

      <PageHeader overline="Event" title={event.title} description={event.summary}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={isOver ? 'neutral' : 'accent'}>{getStatusLabel(status)}</Badge>
          <Badge variant="outline">{event.venue.mode}</Badge>
          {event.isFree ? <Badge variant="success">Free</Badge> : null}
        </div>
      </PageHeader>

      <Section spacing="md">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="flex-1">
            <h2 className="sr-only">About this event</h2>
            <div className="measure text-body text-fg-muted">
              {event.description ?? (
                <Placeholder title="Event description" owner="@gdgpce/content-team" milestone="M4">
                  Long-form event bodies move to MDX in M4.
                </Placeholder>
              )}
            </div>

            {isOver ? (
              <div className="mt-10">
                <h2 className="text-heading-md text-fg">Resources from this session</h2>
                {event.resources.length > 0 || event.recordingUrl ? (
                  <ul className="mt-4 flex flex-col gap-2">
                    {event.recordingUrl ? (
                      <li>
                        <a
                          className="text-accent underline underline-offset-4"
                          href={event.recordingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Watch the recording
                        </a>
                      </li>
                    ) : null}
                    {event.resources.map((resource) => (
                      <li key={resource.url}>
                        <a
                          className="text-accent underline underline-offset-4"
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {resource.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-body text-fg-subtle mt-3">
                    Slides and the recording will be posted here shortly.
                  </p>
                )}
              </div>
            ) : null}
          </div>

          {/* Details rail — everything a visitor needs to decide and act. */}
          <aside className="lg:w-80 lg:shrink-0">
            <h2 className="sr-only">Event details</h2>
            {/* Each <div> inside a <dl> may wrap ONLY <dt>/<dd>. The icons
                previously sat alongside them as extra children, which axe
                flags (definition-list / dlitem) and which breaks the
                term–description pairing for screen readers. Icons now sit
                inside the <dt> they label. */}
            <dl className="border-border bg-surface-subtle flex flex-col gap-5 rounded-lg border p-6">
              <div>
                <dt className="text-label text-fg-subtle flex items-center gap-2 tracking-wider uppercase">
                  <CalendarDays className="size-5 shrink-0" aria-hidden="true" />
                  When
                </dt>
                <dd className="text-body-sm text-fg mt-1">
                  <time dateTime={toDateTimeAttribute(event.startsAt)}>
                    {formatDateRange(event.startsAt, event.endsAt, event.timezone)}
                  </time>
                </dd>
              </div>

              <div>
                <dt className="text-label text-fg-subtle flex items-center gap-2 tracking-wider uppercase">
                  <MapPin className="size-5 shrink-0" aria-hidden="true" />
                  Where
                </dt>
                <dd className="text-body-sm text-fg mt-1">{event.venue.name}</dd>
                {event.venue.address ? (
                  <dd className="text-body-sm text-fg-subtle">{event.venue.address}</dd>
                ) : null}
              </div>

              {event.capacity ? (
                <div>
                  <dt className="text-label text-fg-subtle flex items-center gap-2 tracking-wider uppercase">
                    <Users className="size-5 shrink-0" aria-hidden="true" />
                    Capacity
                  </dt>
                  <dd className="text-body-sm text-fg mt-1">{event.capacity} seats</dd>
                </div>
              ) : null}
            </dl>

            {!isOver && event.registrationUrl ? (
              <Button asChild size="lg" className="mt-5 w-full">
                <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                  Register
                  <ArrowUpRight aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            ) : null}

            {/* TODO(@gdgpce/events-pod, M4): add an .ics download. It is about
                twenty lines and materially improves attendance. */}
          </aside>
        </div>
      </Section>

      {/* Mandatory. A deep-linked visitor must not hit a dead end. */}
      <CtaBand
        title="Like the sound of this?"
        description="We run sessions like this all through the year. Join the community and you'll hear about the next one."
      />
    </>
  );
}
