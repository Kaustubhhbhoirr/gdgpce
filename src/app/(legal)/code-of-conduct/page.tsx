import { Section } from '@/components/layout/section';
import { PageHeader } from '@/components/patterns/page-header';
import { siteConfig } from '@/config/site';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Code of Conduct',
  description: 'The standard of behaviour expected in the GDG on Campus PCE community.',
  path: '/code-of-conduct',
});

/**
 * Public Code of Conduct.
 *
 * ⚠️  PUBLICLY REACHABLE BY DESIGN (ARCHITECTURE.md §2.2). Do not bury this in
 * the repository — someone deciding whether it is safe to attend an event must
 * be able to find it without cloning a git repo.
 *
 * ⚠️  It must be ACTIONABLE, not decorative. A Code of Conduct nobody can act
 * on is worse than none, because it implies a protection that does not exist.
 * The reporting contacts below must be real, monitored addresses.
 *
 * TODO(committee): name the enforcement contacts — the faculty coordinator
 * plus a student lead, ideally of a different gender than the coordinator, so
 * a reporter has a genuine choice (FOUNDING-ARCHITECTURE.md Appendix B, Q4).
 */
export default function CodeOfConductPage() {
  return (
    <>
      <PageHeader
        title="Code of Conduct"
        description="Everyone should be able to take part without harassment. This is what that means in practice."
      />

      <Section spacing="md">
        <div className="measure text-body text-fg-muted flex flex-col gap-8">
          <section className="flex flex-col gap-3">
            <h2 className="text-heading-md text-fg">Our standard</h2>
            <p>
              We expect everyone at our events and in our online spaces to be respectful and
              considerate. Ask questions freely — no question is too basic. Assume good faith. Give
              people room to learn in public without fear of being mocked.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-heading-md text-fg">Not acceptable</h2>
            <ul className="flex flex-col gap-2">
              <li>
                Harassment, intimidation, or discrimination based on gender, caste, religion,
                disability, sexual orientation, appearance, or year of study
              </li>
              <li>Unwelcome sexual attention or comments</li>
              <li>Deliberate misgendering, or use of someone&apos;s name they no longer use</li>
              <li>Publishing someone&apos;s private information without consent</li>
              <li>Sustained disruption of talks, workshops, or discussions</li>
              <li>Condescension towards beginners</li>
            </ul>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-heading-md text-fg">Reporting</h2>
            <p>
              If something happens to you, or you see it happen to someone else, tell us at{' '}
              <a
                href={`mailto:${siteConfig.contact.conductEmail}`}
                className="text-accent underline underline-offset-4"
              >
                {siteConfig.contact.conductEmail}
              </a>
              . Reports are handled confidentially. You can also speak to any organiser in person at
              an event.
            </p>
            <p>
              You will not be penalised for reporting in good faith, even if the person you are
              reporting is an organiser.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-heading-md text-fg">What happens next</h2>
            <p>
              We will acknowledge your report, look into it, and tell you the outcome. Depending on
              what happened, that could be a private conversation, a formal warning, removal from an
              event, or a ban from the community. Serious incidents are escalated to the college
              administration.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-heading-md text-fg">Scope</h2>
            <p>
              This applies at our events, in our online spaces, and in our GitHub repository —
              anywhere someone is representing or participating in GDG on Campus PCE.
            </p>
            <p className="text-body-sm text-fg-subtle">
              Adapted from the Contributor Covenant, version 2.1.
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}
