import { Section } from '@/components/layout/section';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { SocialLinks } from '@/components/patterns/social-links';
import { siteConfig } from '@/config/site';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Contact',
  description: 'Get in touch with GDG on Campus at Pillai College of Engineering.',
  path: '/contact',
});

/**
 * Contact.
 *
 * PERSONAS SERVED: speakers, sponsors, faculty, and collaborators — all of
 * whom need a real, human channel and a named person, not a form that goes
 * nowhere (ARCHITECTURE.md §1.4, §1.5).
 *
 * The email is shown as plain text and mailto until the form lands. A broken
 * contact form is worse than no form.
 */
export default function ContactPage() {
  return (
    <>
      <PageHeader
        overline="Contact"
        title="Talk to us"
        description="Speaking, sponsorship, collaboration, or just a question — we read everything."
      />

      <Section spacing="md">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <h2 className="text-heading-md text-fg">Email</h2>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="text-body-lg text-accent hover:text-accent-hover underline underline-offset-4"
            >
              {siteConfig.contact.email}
            </a>
            <p className="measure text-body-sm text-fg-subtle">
              For Code of Conduct reports, write to{' '}
              <a
                href={`mailto:${siteConfig.contact.conductEmail}`}
                className="text-accent underline underline-offset-4"
              >
                {siteConfig.contact.conductEmail}
              </a>{' '}
              instead — those are handled confidentially.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-heading-md text-fg">Social</h2>
            <SocialLinks />
          </div>

          <Placeholder title="Contact form" owner="@gdgpce/events-pod" milestone="M6">
            Needs a backend and spam protection, so it lands with the rest of the M6 integration
            work. Until then the mailto link above is the honest option.
          </Placeholder>
        </div>
      </Section>
    </>
  );
}
