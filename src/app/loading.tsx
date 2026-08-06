import { Section } from '@/components/layout/section';
import { Skeleton } from '@/components/ui/skeleton';

/** Default route loading state. Dimensions mirror PageHeader to avoid layout shift. */
export default function Loading() {
  return (
    <Section spacing="md" aria-busy="true" aria-label="Loading page">
      <div className="flex flex-col gap-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-12 w-2/3" />
        <Skeleton className="h-6 w-full max-w-xl" />
      </div>
    </Section>
  );
}
