import { Grid } from '@/components/layout/grid';
import { Section } from '@/components/layout/section';
import { CtaBand } from '@/components/patterns/cta-band';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getDomains } from '@/features/domains/lib/get-domains';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Domains',
  description:
    'Web, Cloud, AI/ML, Android, and Design — what you can learn with GDG on Campus PCE.',
  path: '/domains',
});

/**
 * Domains.
 *
 * ⚠️  SHIPPING DARK. `flags.domains` is false, so this route is hidden from
 * navigation but still reachable by direct URL for development
 * (ARCHITECTURE.md §2.3). Flip the flag when every domain has a real blurb and
 * a named lead.
 *
 * TODO(@gdgpce/core-pages, M4): add /domains/[slug] detail pages, resources
 * per domain, and lead profiles.
 */
export default async function DomainsPage() {
  const domains = await getDomains();

  return (
    <>
      <PageHeader
        overline="What we do"
        title="Five domains you can go deep on"
        description="Each domain runs beginner sessions every semester and has a lead you can ask questions."
      />

      <Section spacing="md">
        <Grid cols={3}>
          {domains.map((domain) => (
            <Card key={domain.slug} elevation="flat">
              <CardHeader>
                <CardTitle>{domain.name}</CardTitle>
                <CardDescription>{domain.blurb}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </Grid>

        <Placeholder
          title="Domain detail pages and named leads"
          owner="@gdgpce/core-pages"
          milestone="M4"
          className="mt-10"
        >
          Blurbs above are placeholders. Replace with real copy from each domain lead, then set
          flags.domains to true so this appears in navigation.
        </Placeholder>
      </Section>

      <CtaBand />
    </>
  );
}
