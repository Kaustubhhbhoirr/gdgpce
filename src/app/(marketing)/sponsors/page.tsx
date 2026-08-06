import { Section } from '@/components/layout/section';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { siteConfig } from '@/config/site';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Sponsor us',
  description: 'Partner with GDG on Campus at Pillai College of Engineering.',
  path: '/sponsors',
});

/**
 * Sponsors — SHIPPING DARK behind `flags.sponsors`.
 *
 * PERSONA SERVED: a sponsor or recruiting partner asking exactly two
 * questions — "what is my return?" and "who do I talk to?"
 * (ARCHITECTURE.md §1.5). Answer both above the fold. No preamble.
 *
 * TODO(@gdgpce/core-pages, M6): real reach numbers, audience breakdown, past
 * sponsors, and a downloadable one-pager at public/docs/sponsorship-deck.pdf.
 */
export default function SponsorsPage() {
  return (
    <>
      <PageHeader
        overline="Partnerships"
        title="Sponsor GDG on Campus PCE"
        description="Reach engineering students who are actively building, hiring-ready, and easy to meet in person."
      />

      <Section spacing="md">
        <div className="flex flex-col gap-8">
          <p className="measure text-body-lg text-fg-muted">
            To discuss sponsorship, write to{' '}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="text-accent underline underline-offset-4"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>

          <Placeholder title="Sponsorship page" owner="@gdgpce/core-pages" milestone="M6">
            Needs: real reach and attendance numbers, audience demographics, event formats
            available, past sponsors, and a downloadable deck. Numbers must be verifiable — a
            sponsor who checks and finds them inflated is gone permanently.
          </Placeholder>
        </div>
      </Section>
    </>
  );
}
