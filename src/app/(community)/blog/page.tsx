import { Section } from '@/components/layout/section';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Blog',
  description: 'Writeups, tutorials, and event recaps from the GDG on Campus PCE community.',
  path: '/blog',
});

/**
 * Blog — SHIPPING DARK behind `flags.blog`.
 *
 * ⚠️  The other classic GRAVEYARD ROUTE. Three posts in September and nothing
 * after is worse than no blog at all. Flip the flag only when there are 3+
 * posts AND a named person owns the publishing cadence.
 *
 * The `Post` schema and the /blog/[slug] route already exist, so this is a
 * fill-in, not a build-out.
 */
export default function BlogPage() {
  return (
    <>
      <PageHeader
        overline="Blog"
        title="Writeups from the community"
        description="Tutorials, event recaps, and things our members figured out the hard way."
      />

      <Section spacing="md">
        <Placeholder title="Blog index" owner="@gdgpce/content-team" milestone="M6">
          Post schema already exists in content/schemas.ts. Needs MDX rendering, an author byline
          resolved through the team data layer, reading time, and an RSS feed at /rss.xml.
        </Placeholder>
      </Section>
    </>
  );
}
