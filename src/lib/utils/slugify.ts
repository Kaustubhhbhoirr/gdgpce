/**
 * Convert a title to a URL-safe slug.
 *
 * ⚠️  Slugs are PERMANENT (ARCHITECTURE.md §10.4). Use this to generate a
 * slug once, then commit the result. Never derive a live URL from a title at
 * request time — renaming the title would silently break every poster, QR
 * code, and Instagram story pointing at the old URL.
 */
export function slugify(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // strip combining diacritical marks
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
