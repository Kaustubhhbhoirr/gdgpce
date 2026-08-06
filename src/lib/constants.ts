/** Cross-cutting constants. Anything domain-specific belongs in its feature. */

/**
 * ISR window for content-driven pages is 3600s (ARCHITECTURE.md §10.1).
 *
 * ⚠️  It is NOT exported as a constant. Next.js statically analyses the
 * `revalidate` route export and cannot resolve an imported identifier — it
 * fails the build with "Unknown identifier". Write the literal `3600` in each
 * page, with a comment pointing here.
 */

/** Events per page on the index before pagination kicks in. */
export const EVENTS_PER_PAGE = 12;

/** Faces shown in the homepage team preview before "Meet the team →". */
export const TEAM_PREVIEW_COUNT = 8;

/** Recent events shown in the homepage strip. */
export const PAST_EVENTS_PREVIEW_COUNT = 4;

/** Default Open Graph image dimensions (Facebook/WhatsApp/LinkedIn standard). */
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;
