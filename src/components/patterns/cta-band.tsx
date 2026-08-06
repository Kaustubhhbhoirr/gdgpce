import Link from 'next/link';

import { Section } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { primaryCta } from '@/config/navigation';

export interface CtaBandProps {
  title?: string;
  description?: string;
}

/**
 * The closing call to action.
 *
 * PEAK–END RULE (ARCHITECTURE.md §5.2, section 11): the last thing a visitor
 * sees is disproportionately what they remember. This must be the strongest
 * CTA on the page.
 *
 * Appears at the end of the homepage AND at the end of every event page —
 * roughly half our real traffic lands cold on an event page and never sees the
 * homepage, so an event page that does not sell the club is a dead end
 * (ARCHITECTURE.md §4.4).
 */
export function CtaBand({
  title = 'Ready to build with us?',
  description = 'Everyone is welcome — no experience needed. Come to one event and see what you think.',
}: CtaBandProps) {
  return (
    <Section surface="inverse" spacing="md">
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="flex flex-col gap-3">
          <h2 className="text-display-sm">{title}</h2>
          <p className="measure text-body-lg mx-auto opacity-90">{description}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" variant="secondary">
            <Link href={primaryCta.href}>{primaryCta.label}</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-current text-current hover:bg-white/10"
          >
            <Link href="/events">Browse events</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
