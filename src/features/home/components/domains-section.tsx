import { Grid } from '@/components/layout/grid';
import { Section } from '@/components/layout/section';
import { SectionHeader } from '@/components/patterns/section-header';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getDomains } from '@/features/domains/lib/get-domains';

/**
 * Homepage section 4 — what we do.
 *
 * WHY IT EXISTS: answers a first-year's second question ("what would I
 * actually learn?") and gives each technical lead an ownable surface.
 *
 * WHY IT SITS HERE: after credibility (stats), before the emotional sections.
 * Categorisation reduces cognitive load — Hick's Law.
 *
 * ⚠️  Technology logos belong HERE, never in the hero. High-placed framework
 * logos answer a question a first-year isn't asking yet and actively
 * intimidate them (ARCHITECTURE.md §5.3).
 */
export async function DomainsSection() {
  const domains = await getDomains();

  return (
    <Section spacing="md">
      <SectionHeader
        overline="What we do"
        title="Five things you can go deep on"
        description="Pick one, or try all of them. Every domain runs beginner sessions each semester."
      />

      <Grid cols={3} className="mt-10">
        {domains.map((domain) => (
          <Card key={domain.slug} elevation="flat">
            <CardHeader>
              {/* TODO(@gdgpce/design-system, M4): render domain.icon via a
                  Lucide icon map, and link each card to /domains/[slug]. */}
              <CardTitle>{domain.name}</CardTitle>
              <CardDescription>{domain.blurb}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
