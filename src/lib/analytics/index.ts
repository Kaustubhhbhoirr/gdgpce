/**
 * Provider-agnostic analytics.
 *
 * PRIVACY POSITION (ARCHITECTURE.md §13.2): cookieless, no personal data, no
 * cross-site tracking, no consent banner required. We are a student community;
 * setting a privacy standard is part of our credibility.
 *
 * The provider is deliberately not chosen yet — this wrapper is the seam. At
 * M7 we swap the body of `track()` for Vercel Analytics or Plausible and no
 * call site changes.
 *
 * Track FUNNELS, never individuals. The three numbers that matter
 * (ARCHITECTURE.md §4.1): hero → scroll, scroll → /join click, /join → submit.
 */

/** Closed set so typos fail typecheck instead of silently losing data. */
export type AnalyticsEvent =
  | 'join_cta_clicked'
  | 'event_register_clicked'
  | 'outbound_form_opened'
  | 'nav_item_clicked'
  | 'theme_toggled'
  | 'event_filter_applied';

type AnalyticsPayload = Record<string, string | number | boolean>;

export function track(event: AnalyticsEvent, payload: AnalyticsPayload = {}): void {
  if (typeof window === 'undefined') return;

  // TODO(M7, @gdgpce/platform): replace with the chosen provider.
  // Until then this is a no-op in production and a console trace in development,
  // so call sites can be written and reviewed now.
  if (process.env.NODE_ENV === 'development') {
    console.warn(`[analytics] ${event}`, payload);
  }
}
