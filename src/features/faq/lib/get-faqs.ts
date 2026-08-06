import { faqs as allFaqs } from '@/content/faq/general';
import type { Faq } from '@/content/schemas';

/** Data-access seam for FAQs. See features/events/lib/get-events.ts. */

export async function getFaqs(): Promise<Faq[]> {
  return [...allFaqs].sort((a, b) => a.order - b.order);
}

export async function getFaqsByCategory(): Promise<Map<Faq['category'], Faq[]>> {
  const sorted = await getFaqs();
  const grouped = new Map<Faq['category'], Faq[]>();

  for (const faq of sorted) {
    const bucket = grouped.get(faq.category) ?? [];
    bucket.push(faq);
    grouped.set(faq.category, bucket);
  }

  return grouped;
}
