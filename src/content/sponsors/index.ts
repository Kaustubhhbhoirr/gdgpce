import type { z } from 'zod';

import { parseCollection, sponsorSchema } from '@/content/schemas';

/**
 * Sponsors and collaborators.
 *
 * Intentionally EMPTY. The homepage sponsors section renders nothing when this
 * list is empty rather than showing placeholder logos — a fake logo wall is
 * worse than no logo wall.
 *
 * @owner @gdgpce/content-team
 * @milestone M6 — populate alongside the /sponsors page, then flip flags.sponsors.
 */
const rawSponsors: Array<z.input<typeof sponsorSchema>> = [];

export const sponsors = parseCollection(sponsorSchema, rawSponsors, 'sponsors');
