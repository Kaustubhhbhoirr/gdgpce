import { Section } from '@/components/layout/section';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Search',
  description: 'Search events, resources, and posts.',
  path: '/search',
  // Search result pages carry no unique content and should never be indexed.
  noIndex: true,
});

/**
 * Search — SHIPPING DARK behind `flags.search`.
 *
 * Our content is fully static, which makes this easy: Pagefind indexes the
 * built HTML at build time and needs no server, no API key, and no external
 * service (ARCHITECTURE.md §17.1).
 *
 * The query will live in a URL search param, like every other filter on the
 * site — so a search result page is shareable.
 */
export default function SearchPage() {
  return (
    <>
      <PageHeader title="Search" description="Find events, resources, and posts." />

      <Section spacing="md">
        <Placeholder title="Site search" owner="@gdgpce/platform" milestone="M7+">
          Use Pagefind: it indexes the static build output, so there is no infrastructure and no
          running cost. Query state goes in a search param, not useState.
        </Placeholder>
      </Section>
    </>
  );
}
