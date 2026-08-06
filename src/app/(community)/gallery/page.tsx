import { Section } from '@/components/layout/section';
import { PageHeader } from '@/components/patterns/page-header';
import { Placeholder } from '@/components/patterns/placeholder';
import { buildMetadata } from '@/lib/seo/metadata';

export const metadata = buildMetadata({
  title: 'Gallery',
  description: 'Photos from GDG on Campus PCE events.',
  path: '/gallery',
});

/**
 * Gallery — SHIPPING DARK behind `flags.gallery`.
 *
 * ⚠️  This is one of the two classic GRAVEYARD ROUTES (ARCHITECTURE.md §2.3):
 * launched with three photos, never updated, and by March it broadcasts "this
 * club is dead". Do not flip the flag until it has photos from at least three
 * real events AND someone owns keeping it current.
 *
 * ⚠️  Requires a written photo consent policy before publishing identifiable
 * students (FOUNDING-ARCHITECTURE.md Appendix B, question 5).
 */
export default function GalleryPage() {
  return (
    <>
      <PageHeader overline="Gallery" title="Photos from our events" />

      <Section spacing="md">
        <Placeholder
          title="Photo gallery with lightbox"
          owner="@gdgpce/content-motion"
          milestone="M5"
        >
          Sources images from Event.gallery, which is already in the schema. Needs next/image with
          blur placeholders, a keyboard-navigable lightbox, and the photo consent policy signed off.
          Flip flags.gallery only when it has content from 3+ real events.
        </Placeholder>
      </Section>
    </>
  );
}
