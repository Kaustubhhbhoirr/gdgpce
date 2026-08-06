import { Section } from '@/components/layout/section';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { siteConfig } from '@/config/site';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Privacy',
  description: 'How GDG on Campus PCE handles your data.',
  path: '/privacy',
});

/**
 * Privacy policy.
 *
 * ⚠️  THIS BECOMES A LEGAL REQUIREMENT, NOT A NICETY, the moment RSVP collects
 * a name and an email (ARCHITECTURE.md §2.2). It must be complete and accurate
 * BEFORE the M6 registration work ships.
 *
 * Our current position is genuinely simple, and that is worth stating plainly:
 * the site is static, analytics are cookieless, and we collect nothing.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy"
        description="Short version: this site collects nothing about you today."
      />

      <Section spacing="md">
        <div className="measure text-body text-fg-muted flex flex-col gap-6">
          <p>
            This website is static. It sets no cookies, runs no advertising trackers, and does not
            ask you to sign in. Fonts are self-hosted, so loading a page does not tell any third
            party that you visited us.
          </p>
          <p>
            If we add analytics, they will be cookieless and aggregate-only — page counts, not
            people. We will not build profiles of visitors.
          </p>
          <p>
            Event registration currently happens on the official GDG community platform, which has
            its own privacy policy. Anything you enter there is governed by Google&apos;s terms, not
            ours.
          </p>
          <p>
            Questions, or want something removed? Write to{' '}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="text-accent underline underline-offset-4"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>

          <Placeholder title="Full privacy policy" owner="@gdgpce/platform" milestone="M6">
            Must be complete and legally reviewed BEFORE native RSVP collects any personal data.
            Cover: what we collect, why, retention period, who it is shared with, and how to request
            deletion.
          </Placeholder>
        </div>
      </Section>
    </>
  );
}
