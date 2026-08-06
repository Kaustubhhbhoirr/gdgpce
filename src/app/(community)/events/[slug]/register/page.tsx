import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Section } from '@/components/layout/section';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { Button } from '@/components/ui/button';
import { getAllEventSlugs, getEventBySlug } from '@/features/events/lib/get-events';
import { buildMetadata } from '@/lib/seo/metadata';

/** See the note in ../page.tsx — prevents a cached HTTP 200 soft 404. */
export const dynamicParams = false;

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

  return buildMetadata({
    title: event ? `Register · ${event.title}` : 'Register',
    path: `/events/${slug}/register`,
    // Registration pages carry no unique content worth indexing and would
    // compete with the event page itself in search results.
    noIndex: true,
  });
}

/**
 * Native RSVP — reserved route.
 *
 * The ROUTE exists now; the FEATURE lands in M6 (ARCHITECTURE.md §17.1). This
 * is the seam: when RSVP is built, this file fills in and nothing else moves.
 *
 * Until then the event page links directly to the external form, and this page
 * redirects the visitor onward rather than dead-ending them.
 *
 * ⚠️  A privacy policy must be live BEFORE this collects a name or email
 * (ARCHITECTURE.md §2.2). That is a legal requirement, not a nicety.
 */
export default async function RegisterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) notFound();

  return (
    <>
      <PageHeader overline="Registration" title={`Register for ${event.title}`} />

      <Section spacing="md">
        <div className="flex flex-col items-start gap-6">
          {event.registrationUrl ? (
            <>
              <p className="measure text-body-lg text-fg-muted">
                Registration for this event is handled on our GDG chapter page.
              </p>
              <Button asChild size="lg">
                <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                  Continue to registration
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            </>
          ) : (
            <p className="measure text-body-lg text-fg-muted">
              Registration isn&apos;t open for this event yet.
            </p>
          )}

          <Button asChild variant="outline">
            <Link href={`/events/${event.slug}`}>Back to event details</Link>
          </Button>

          <Placeholder
            title="Native RSVP with capacity and waitlist"
            owner="@gdgpce/events-pod"
            milestone="M6"
            className="w-full"
          >
            Requires the backend, a privacy policy, and transactional email. Recovers the funnel
            analytics we currently lose at the outbound handoff.
          </Placeholder>
        </div>
      </Section>
    </>
  );
}
