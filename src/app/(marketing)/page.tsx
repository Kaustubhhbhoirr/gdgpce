import { CtaBand } from '@/components/patterns/cta-band';
import { CommunityMosaic } from '@/features/home/components/community-mosaic';
import { DomainsSection } from '@/features/home/components/domains-section';
import { Hero } from '@/features/home/components/hero';
import { NextEventSlot } from '@/features/home/components/next-event-slot';
import { PastEventsStrip } from '@/features/home/components/past-events-strip';
import { SponsorsSection } from '@/features/home/components/sponsors-section';
import { StatsBand } from '@/features/home/components/stats-band';
import { TeamPreview } from '@/features/home/components/team-preview';
import { TestimonialsSection } from '@/features/home/components/testimonials-section';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({ path: '/' });

/** ISR — the next-event slot must not go stale. */
export const revalidate = 3600; // 1 hour — see lib/constants.ts

/**
 * Homepage.
 *
 * SECTION ORDER IS DELIBERATE (ARCHITECTURE.md §5.2). Do not reorder without
 * reading that section — each position has a documented UX rationale:
 *
 *   1. Hero                — "what is this?"           (primacy, 3s window)
 *   2. NextEventSlot       — proof of life             (scarcity, concreteness)
 *   3. StatsBand           — credibility               (social proof)
 *   4. DomainsSection      — "what would I learn?"     (Hick's Law)
 *   5. CommunityMosaic     — "will I belong?"          (emotional core)
 *   6. PastEventsStrip     — cadence proof             (consistency heuristic)
 *   7. TestimonialsSection — peer proof                (in-group social proof)
 *   8. TeamPreview         — approachability           (personification)
 *   9. SponsorsSection     — institutional credibility (authority transfer)
 *  10. CtaBand             — the ask                   (peak–end rule)
 *
 * Two orderings people frequently "fix" and should not:
 *   • Events ABOVE About. Nobody cares who you are until they see you are
 *     active. Proof precedes narrative.
 *   • Faces BEFORE technology logos. Logos intimidate first-years and belong
 *     in the domains section.
 *
 * PERFORMANCE: sections 1–3 are the critical path. Sections 5–9 are below the
 * fold and lazy-load their imagery. This page is entirely server-rendered —
 * the only client JS on it comes from the header's two client leaves.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <NextEventSlot />
      <StatsBand />
      <DomainsSection />
      <CommunityMosaic />
      <PastEventsStrip />
      <TestimonialsSection />
      <TeamPreview />
      <SponsorsSection />
      <CtaBand />
    </>
  );
}
