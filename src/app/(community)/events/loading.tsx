import { Grid } from '@/components/layout/grid';
import { Section } from '@/components/layout/section';
import { Skeleton } from '@/components/ui/skeleton';

/**
 * Events index loading state.
 *
 * Card skeletons reserve the FINAL dimensions of an EventCard. A skeleton that
 * is a different size than the loaded content causes layout shift, which is
 * worse than no skeleton at all.
 */
export default function EventsLoading() {
  return (
    <Section spacing="md" aria-busy="true" aria-label="Loading events">
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-9 w-24" />
        ))}
      </div>

      <Grid cols={3} className="mt-10">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-64 w-full rounded-lg" />
        ))}
      </Grid>
    </Section>
  );
}
