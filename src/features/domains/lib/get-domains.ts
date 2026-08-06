import { domains as allDomains } from '@/content/domains';
import type { Domain } from '@/content/schemas';

/** Data-access seam for technical domains. See features/events/lib/get-events.ts. */

export async function getDomains(): Promise<Domain[]> {
  return [...allDomains];
}

export async function getDomainBySlug(slug: string): Promise<Domain | null> {
  return allDomains.find((domain) => domain.slug === slug) ?? null;
}
