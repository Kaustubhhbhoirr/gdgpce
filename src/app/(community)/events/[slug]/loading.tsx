import { Section } from '@/components/layout/section';
import { Skeleton } from '@/components/ui/skeleton';

export default function EventDetailLoading() {
  return (
    <Section spacing="md" aria-busy="true" aria-label="Loading event">
      <div className="flex flex-col gap-4">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-6 w-full max-w-xl" />
      </div>

      <div className="mt-12 flex flex-col gap-10 lg:flex-row lg:gap-16">
        <div className="flex flex-1 flex-col gap-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <Skeleton className="h-56 w-full rounded-lg lg:w-80" />
      </div>
    </Section>
  );
}
