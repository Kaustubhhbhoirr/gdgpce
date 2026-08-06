/**
 * Feature flags.
 *
 * THE RULE (ARCHITECTURE.md §2.3): a route does not ship to production until
 * it has real content. Empty pages are worse than absent pages — a `/blog`
 * with three stale posts broadcasts "this club is dead".
 *
 * So: build the route, ship it dark, and flip the flag when it is populated.
 * Flags control NAVIGATION VISIBILITY. The routes themselves remain reachable
 * by direct URL so contributors can develop against them.
 *
 * This file is append-only, one entry per line, to keep merge conflicts
 * auto-resolvable when several pods add flags in the same week.
 */
export const flags = {
  /** M4 — flip when at least 5 domains have real descriptions and named leads. */
  domains: false,
  /** M5 — flip when the gallery has photos from at least 3 real events. */
  gallery: false,
  /** M6 — flip when at least 3 posts are published. */
  blog: false,
  /** M6 — flip when the sponsorship deck exists at public/docs/. */
  sponsors: false,
  /** M6 — flip when the resource hub has curated material, not just links. */
  resources: false,
  /** M7+ — flip when Pagefind is wired into the build. */
  search: false,
  /** M6 — native RSVP. Until then, event pages link to an external form. */
  rsvp: false,
} as const;

export type FeatureFlag = keyof typeof flags;

/** Narrow helper so call sites read as intent rather than as config access. */
export function isEnabled(flag: FeatureFlag): boolean {
  return flags[flag];
}
