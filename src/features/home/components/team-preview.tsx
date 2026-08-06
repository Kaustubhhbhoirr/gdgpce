import Link from 'next/link';

import { Grid } from '@/components/layout/grid';
import { Section } from '@/components/layout/section';
import { SectionHeader } from '@/components/patterns/section-header';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getCurrentTeam } from '@/features/team/lib/get-team';
import { TEAM_PREVIEW_COUNT } from '@/lib/constants';

/**
 * Homepage section 8 — team preview.
 *
 * WHY IT EXISTS: makes the club a set of PEOPLE rather than a logo.
 * Approachability. Trust transfers to faces far more readily than to
 * organisations (ARCHITECTURE.md §5.2 — personification).
 *
 * TODO(@gdgpce/core-pages, M4): replace the name cards with an AvatarGroup
 * using real photos once the team content is real.
 */
export async function TeamPreview() {
  const team = await getCurrentTeam();

  if (team.length === 0) return null;

  return (
    <Section spacing="md">
      <SectionHeader
        overline="The team"
        title="The people running this"
        description="Students, same as you. Come say hello at an event."
      />

      <Grid cols={4} className="mt-10">
        {team.slice(0, TEAM_PREVIEW_COUNT).map((person) => (
          <Card key={person.slug} elevation="flat">
            <CardHeader>
              <CardTitle>{person.name}</CardTitle>
              <CardDescription>
                {person.role}
                {person.pronouns ? ` · ${person.pronouns}` : ''}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </Grid>

      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href="/team">Meet the team</Link>
        </Button>
      </div>
    </Section>
  );
}
