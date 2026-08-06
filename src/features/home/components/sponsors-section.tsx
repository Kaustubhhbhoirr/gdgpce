import { Section } from '@/components/layout/section';
import { SectionHeader } from '@/components/patterns/section-header';
import { getSponsors } from '@/features/sponsors/lib/get-sponsors';

/**
 * Homepage section 9 — sponsors and collaborators.
 *
 * WHY IT EXISTS: institutional credibility, and it flatters existing partners
 * into staying. Authority transfer (ARCHITECTURE.md §5.2).
 *
 * Renders NOTHING when there are no sponsors. A logo wall with two placeholder
 * boxes is worse than no logo wall — it advertises that nobody backs us.
 *
 * TODO(@gdgpce/core-pages, M6): build LogoWall with next/image and greyscale
 * treatment; add the /sponsors page and flip flags.sponsors.
 */
export async function SponsorsSection() {
  const sponsors = await getSponsors();

  if (sponsors.length === 0) return null;

  return (
    <Section spacing="sm" surface="subtle">
      <SectionHeader as="h2" title="Supported by" align="center" />
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-10">
        {sponsors.map((sponsor) => (
          <li key={sponsor.slug} className="text-body-sm text-fg-subtle">
            {sponsor.name}
          </li>
        ))}
      </ul>
    </Section>
  );
}
