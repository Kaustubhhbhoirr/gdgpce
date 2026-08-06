import { Section } from '@/components/layout/section';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Resources',
  description: 'Curated learning paths and material from past GDG on Campus PCE sessions.',
  path: '/resources',
});

/**
 * Resources — SHIPPING DARK behind `flags.resources`.
 *
 * This is the HIGHEST LONG-TERM-VALUE page on the site and the one most
 * commonly skipped (ARCHITECTURE.md §2.2). It converts one-off workshops into
 * a durable asset that keeps serving students who could not attend.
 *
 * TODO(@gdgpce/content-team, M6): curated learning paths per domain, plus
 * slides and recordings aggregated from Event.resources — which the schema
 * already carries, so this is mostly an aggregation view.
 */
export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        overline="Resources"
        title="Everything from our past sessions"
        description="Slides, recordings, and the learning paths we actually recommend."
      />

      <Section spacing="md">
        <Placeholder title="Resource hub" owner="@gdgpce/content-team" milestone="M6">
          Aggregate Event.resources and Event.recordingUrl across all past events, grouped by
          domain, plus a curated starting path for each domain. Most of the data already exists in
          the content layer.
        </Placeholder>
      </Section>
    </>
  );
}
