import { ArrowUpRight } from 'lucide-react';

import { Section } from '@/components/layout/section';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Join us',
  description:
    'Join GDG on Campus at Pillai College of Engineering. Free, open to all years, no experience needed.',
  path: '/join',
});

/**
 * ★ THE SITE'S PRIMARY CONVERSION DESTINATION ★
 *
 * Every CTA on the site funnels here (ARCHITECTURE.md §2.2). Without one
 * canonical join URL, every button points somewhere different and nothing is
 * measurable. This is the URL that goes on a poster and a QR code.
 *
 * Copy rules:
 *  • Remove objections, don't oversell. The three real objections are
 *    "I can't code", "it costs money", and "I'm not in the right year".
 *  • Low commitment. "Join the community", never "apply".
 *
 * TODO(@gdgpce/events-pod, M6): replace the outbound link with a native form
 * so the funnel stops going dark at the step we most need to measure.
 */
export default function JoinPage() {
  return (
    <>
      <PageHeader
        overline="Join us"
        title="Come build things with us"
        description="Free to join. Open to every year and every branch. Most of our members started with no experience at all."
      />

      <Section spacing="md">
        <div className="flex flex-col gap-10">
          <div className="measure flex flex-col gap-4">
            <h2 className="text-heading-md text-fg">What you get</h2>
            <ul className="text-body text-fg-muted flex flex-col gap-2">
              <li>Hands-on workshops and study jams every semester</li>
              <li>A group of people to build projects and prepare for placements with</li>
              <li>Speakers from industry, and a route into Google developer programs</li>
              <li>Somewhere to ask beginner questions without feeling stupid</li>
            </ul>
          </div>

          <div className="flex flex-col items-start gap-4">
            <Button asChild size="lg">
              <a href={siteConfig.gdgChapterUrl} target="_blank" rel="noopener noreferrer">
                Join on the GDG platform
                <ArrowUpRight aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>
            <p className="text-body-sm text-fg-subtle">
              You will need a Google account. It takes about a minute.
            </p>
          </div>

          <Placeholder title="Native membership form" owner="@gdgpce/events-pod" milestone="M6">
            Replaces the outbound link so we keep the funnel and its analytics. Requires a privacy
            policy to be live first — we will be collecting names and email addresses.
          </Placeholder>
        </div>
      </Section>
    </>
  );
}
