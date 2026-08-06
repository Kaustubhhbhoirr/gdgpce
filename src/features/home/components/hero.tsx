import Link from 'next/link';

import { Section } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { primaryCta } from '@/config/navigation';

/**
 * Hero — homepage section 1.
 *
 * WHY IT EXISTS: answers "what is this?" inside the ~3-second orientation
 * window (ARCHITECTURE.md §5.2). Primacy effect.
 *
 * ACTION IT DRIVES: scroll, or Join.
 *
 * Rules honoured here:
 *  • Exactly one `display-lg` per page — this is it.
 *  • Value proposition is ONE sentence, no jargon. A first-year must
 *    understand it without knowing what "GDG" stands for.
 *  • Primary CTA is "Join us" (low commitment), not "Apply to core team".
 *  • Server-rendered and part of the critical path. LCP budget < 2.0s on a
 *    throttled mid-tier Android — so no hero video, no heavy imagery.
 *
 * TODO(@gdgpce/design-system, M5): add the AnimatedGradient client leaf behind
 * a reduced-motion guard. Content must remain readable without it.
 */
export function Hero() {
  return (
    <Section spacing="lg" className="relative overflow-hidden">
      <div className="flex flex-col items-start gap-8">
        <p className="text-label text-accent tracking-wider uppercase">
          Google Developer Groups on Campus
        </p>

        <h1 className="text-display-lg text-fg max-w-4xl">
          The student developer community at{' '}
          <span className="text-accent">Pillai College of Engineering</span>
        </h1>

        <p className="measure text-body-lg text-fg-muted">
          We run workshops, study jams, and hackathons across web, cloud, AI, Android, and design.
          Everyone is welcome — most of us started knowing nothing.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={primaryCta.href}>{primaryCta.label}</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/events">See upcoming events</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
