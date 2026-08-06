import { Section } from '@/components/layout/section';
import { CtaBand } from '@/components/patterns/cta-band';
import { PageHeader } from '@/components/patterns/page-header';
import { getFaqs } from '@/features/faq/lib/get-faqs';
import { faqJsonLd } from '@/lib/seo/json-ld';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'FAQs',
  description: 'Common questions about joining GDG on Campus PCE, our events, and contributing.',
  path: '/faq',
});

/**
 * FAQs.
 *
 * Uses native <details>/<summary> rather than a JS accordion: keyboard
 * accessible, screen-reader correct, and works with zero JavaScript. An
 * Accordion primitive would be strictly worse here.
 *
 * FAQPage JSON-LD is emitted so these can appear directly in Google results.
 */
export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            faqJsonLd(faqs.map((faq) => ({ question: faq.question, answer: faq.answer }))),
          ),
        }}
      />

      <PageHeader
        overline="FAQs"
        title="Questions people actually ask"
        description="If yours isn't here, get in touch — we'll add it."
      />

      <Section spacing="md">
        <div className="measure flex flex-col gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border-border bg-surface-raised rounded-lg border px-5 py-4"
            >
              <summary className="font-display text-heading-sm text-fg cursor-pointer list-none marker:content-none">
                {faq.question}
              </summary>
              <p className="text-body text-fg-muted mt-3">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
