import { Section } from '@/components/layout/section';
import { Placeholder } from '@/components/patterns/placeholder';

/**
 * Homepage section 3 — stats band.
 *
 * WHY IT EXISTS: converts vague claims into credibility. Serves speakers
 * (Dr. Mehta) and sponsors as much as students — they need to know a real
 * audience shows up (ARCHITECTURE.md §1.4, §5.2).
 *
 * WHY IT SITS HERE: credibility gates interest. A sceptical visitor discounts
 * your curriculum until they believe you exist. Stats before domains.
 *
 * ⚠️  These numbers must be REAL. Inflated stats are the fastest way to lose a
 * sponsor who checks. Wire them to derived content where possible
 * (events run = events.length) rather than hand-maintaining them.
 *
 * TODO(@gdgpce/core-pages, M4): build StatGrid + CountUp (client leaf,
 * reduced-motion aware) and source real numbers from the content layer.
 */
export function StatsBand() {
  return (
    <Section spacing="md">
      <Placeholder title="Stats band" owner="@gdgpce/core-pages" milestone="M4">
        Four figures: members, events run, sessions delivered, projects shipped. Derive from the
        content layer where possible. Numbers must be real and verifiable.
      </Placeholder>
    </Section>
  );
}
