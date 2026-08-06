import { Section } from '@/components/layout/section';
import { Placeholder } from '@/components/patterns/placeholder';

/**
 * Homepage section 7 — member voices.
 *
 * WHY IT EXISTS: peer proof beats institutional proof for an 18-year-old.
 * A sentence from a second-year who was nervous last year does more than any
 * amount of official copy (ARCHITECTURE.md §5.2 — in-group social proof).
 *
 * ⚠️  Real quotes from real named members, with photo and year. Invented
 * testimonials are a credibility bomb — one member noticing destroys trust in
 * everything else on the page.
 */
export function TestimonialsSection() {
  return (
    <Section spacing="md" surface="subtle">
      <Placeholder title="Member testimonials" owner="@gdgpce/core-pages" milestone="M4">
        2–3 short quotes with photo, name, and year. Must be real and attributed. Collect them at
        the end of a session while people are still enthusiastic.
      </Placeholder>
    </Section>
  );
}
