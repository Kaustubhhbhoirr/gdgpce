import type { Sponsor } from '@/content/schemas';
import { sponsors as allSponsors } from '@/content/sponsors';

/** Data-access seam for sponsors. See features/events/lib/get-events.ts. */

export async function getSponsors(): Promise<Sponsor[]> {
  const order: Record<Sponsor['tier'], number> = {
    platinum: 0,
    gold: 1,
    silver: 2,
    community: 3,
  };
  return [...allSponsors].sort((a, b) => order[a.tier] - order[b.tier]);
}
