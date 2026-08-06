import { Section } from '@/components/layout/section';
import { Placeholder } from '@/components/patterns/placeholder';
import { SectionHeader } from '@/components/patterns/section-header';

/**
 * Homepage section 5 — community in action.
 *
 * WHY IT EXISTS: this is the EMOTIONAL CORE of the page. Our primary persona's
 * real question is "will I belong here?", not "what is the curriculum?"
 * Faces do work that no copy can (ARCHITECTURE.md §1.1, §5.2).
 *
 * WHY IT SITS HERE: after the rational case (stats, domains), before the ask.
 * Similarity attraction — people join communities where they see themselves.
 *
 * ⚠️  PERFORMANCE: this is the heaviest section on the page and the most
 * likely to be shipped as ten unoptimised 4MB DSLR JPEGs. Rules:
 *   • next/image only, AVIF/WebP, explicit width+height (CLS = 0)
 *   • loading="lazy" — this is below the fold
 *   • CI rejects any raw asset over 500KB in public/
 *
 * ⚠️  CONSENT: photo publishing requires a written consent policy
 * (FOUNDING-ARCHITECTURE.md Appendix B, question 5). Do not ship real
 * photographs of students until that exists.
 */
export function CommunityMosaic() {
  return (
    <Section spacing="md" surface="subtle">
      <SectionHeader
        overline="Community"
        title="This is what it actually looks like"
        description="Real sessions, real people, mostly on a Saturday morning."
      />
      <Placeholder
        title="Photo mosaic"
        owner="@gdgpce/content-motion"
        milestone="M4 (layout) · M5 (lightbox)"
        className="mt-8"
      >
        6–9 photos of real events. next/image with lazy loading and blur placeholders. Confirm the
        photo consent policy before publishing any identifiable student.
      </Placeholder>
    </Section>
  );
}
