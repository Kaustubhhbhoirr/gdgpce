import { Grid } from '@/components/layout/grid';
import { Section } from '@/components/layout/section';
import { CtaBand } from '@/components/patterns/cta-band';
import { EmptyState } from '@/components/patterns/empty-state';
import { PageHeader } from '@/components/patterns/page-header';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getCurrentTeam } from '@/features/team/lib/get-team';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Team',
  description: 'The students organising GDG on Campus at Pillai College of Engineering.',
  path: '/team',
});

/**
 * Team.
 *
 * TODO(@gdgpce/community-pod, M4): add photos via next/image, group by domain,
 * and add the /team/alumni route. Alumni are institutional memory and give
 * graduating seniors a reason to care about the site — which is exactly the
 * lever that keeps a club project alive (ARCHITECTURE.md §2.2).
 */
export default async function TeamPage() {
  const team = await getCurrentTeam();

  return (
    <>
      <PageHeader
        overline="Team"
        title="Who runs GDG on Campus PCE"
        description="Organisers, technical leads, and volunteers for the current term."
      />

      <Section spacing="md">
        {team.length === 0 ? (
          <EmptyState
            title="Team page coming soon"
            description="We're putting together this year's committee. Check back shortly."
          />
        ) : (
          <Grid cols={4}>
            {team.map((person) => (
              <Card key={person.slug} elevation="flat">
                <CardHeader>
                  <CardTitle>{person.name}</CardTitle>
                  <CardDescription>
                    {person.role}
                    {person.pronouns ? ` · ${person.pronouns}` : ''}
                  </CardDescription>
                  {person.bio ? (
                    <p className="text-body-sm text-fg-muted mt-2">{person.bio}</p>
                  ) : null}
                </CardHeader>
              </Card>
            ))}
          </Grid>
        )}
      </Section>

      <CtaBand />
    </>
  );
}
