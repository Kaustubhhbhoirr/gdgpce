import { Grid } from '@/components/layout/grid';
import { Section } from '@/components/layout/section';
import { EmptyState } from '@/components/patterns/empty-state';
import { PageHeader } from '@/components/patterns/page-header';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getAlumni } from '@/features/team/lib/get-team';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Alumni',
  description: 'Past committees of GDG on Campus at Pillai College of Engineering.',
  path: '/team/alumni',
});

/**
 * Alumni.
 *
 * WHY THIS EXISTS: institutional memory, and it makes graduating seniors care
 * about the site — which is exactly the emotional lever that keeps a student
 * project alive after its founders leave (ARCHITECTURE.md §2.2).
 *
 * Populated by a DATA operation, not a code change: set `isAlumni: true` on the
 * outgoing term's content file during the yearly rollover.
 */
export default async function AlumniPage() {
  const alumni = await getAlumni();

  return (
    <>
      <PageHeader
        overline="Alumni"
        title="Everyone who built this before us"
        description="Past organisers, leads, and volunteers."
      />

      <Section spacing="md">
        {alumni.length === 0 ? (
          <EmptyState
            title="No alumni listed yet"
            description="This fills up at the end of the first committee term."
          />
        ) : (
          <Grid cols={4}>
            {alumni.map((person) => (
              <Card key={person.slug} elevation="flat">
                <CardHeader>
                  <CardTitle>{person.name}</CardTitle>
                  <CardDescription>
                    {person.role} · {person.term}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </Grid>
        )}
      </Section>
    </>
  );
}
