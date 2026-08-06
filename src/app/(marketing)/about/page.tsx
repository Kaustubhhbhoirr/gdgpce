import { Section } from '@/components/layout/section';
import { CtaBand } from '@/components/patterns/cta-band';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'About',
  description:
    'Who we are, what we do, and how GDG on Campus at Pillai College of Engineering works.',
  path: '/about',
});

/**
 * About.
 *
 * PERSONAS SERVED: faculty and administration (is this legitimate?), Google
 * program representatives (is this chapter compliant and active?), and
 * students who want the story after they have already seen the proof
 * (ARCHITECTURE.md §1.6, §1.7).
 *
 * ⚠️  Must carry institutional framing: the official chapter name, the college
 * association stated clearly, and the faculty coordinator named
 * (FOUNDING-ARCHITECTURE.md Appendix B, question 4).
 */
export default function AboutPage() {
  return (
    <>
      <PageHeader
        overline="About us"
        title="A student developer community, run by students"
        description="GDG on Campus is a Google program. Our chapter at Pillai College of Engineering runs free, open technical events for anyone who wants to build things."
      />

      <Section spacing="md">
        <Placeholder
          title="Our story, mission, and GDG relationship"
          owner="@gdgpce/core-pages"
          milestone="M4"
        >
          Cover: how the chapter started, what we do each semester, how GDG on Campus relates to
          Google, our faculty coordinator, and how to get involved. Keep it to a 68-character
          measure and lead with people, not process.
        </Placeholder>
      </Section>

      <CtaBand />
    </>
  );
}
