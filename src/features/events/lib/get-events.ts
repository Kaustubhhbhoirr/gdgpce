import { events as allEvents } from '@/content/events';
import type { Event } from '@/content/schemas';
import { getEventStatus, isPast, isUpcoming } from '@/features/events/lib/event-status';

/**
 * ★ THE DATA-ACCESS SEAM ★
 *
 * This is the highest-value architectural decision in the codebase
 * (ARCHITECTURE.md §17.1). Every page reads events THROUGH these functions and
 * never touches storage directly.
 *
 *   Today:    reads typed content from src/content/events
 *   M6:       calls Firestore
 *   Not one page component changes.
 *
 * ⚠️  ESLint enforces this: importing from `@/content/*` is banned everywhere
 * except this layer. Enforce the seam with lint, not with hope.
 *
 * These are async even though the current implementation is synchronous —
 * so that swapping in a real datasource at M6 does not change a single
 * call site's signature.
 */

export async function getAllEvents(): Promise<Event[]> {
  return [...allEvents].sort(
    (a, b) => new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime(),
  );
}

/** Upcoming and live events, soonest first. */
export async function getUpcomingEvents(limit?: number): Promise<Event[]> {
  const upcoming = allEvents
    .filter((event) => isUpcoming(event))
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
  return limit ? upcoming.slice(0, limit) : upcoming;
}

/** Past events, most recent first. */
export async function getPastEvents(limit?: number): Promise<Event[]> {
  const past = allEvents
    .filter((event) => isPast(event))
    .sort((a, b) => new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime());
  return limit ? past.slice(0, limit) : past;
}

/**
 * The single next event, or null.
 *
 * `null` is a FIRST-CLASS result, not an error. It is true for months at a
 * time, and the homepage must degrade gracefully rather than announcing
 * "No upcoming events" at the point of maximum attention
 * (ARCHITECTURE.md §5.4).
 */
export async function getNextEvent(): Promise<Event | null> {
  const [next] = await getUpcomingEvents(1);
  return next ?? null;
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
  return allEvents.find((event) => event.slug === slug) ?? null;
}

/** Drives `generateStaticParams` — every event is pre-rendered. */
export async function getAllEventSlugs(): Promise<string[]> {
  return allEvents.map((event) => event.slug);
}

export interface EventFilters {
  domain?: string;
  mode?: Event['venue']['mode'];
  status?: 'upcoming' | 'past';
}

/**
 * Filter events.
 *
 * Filter state lives in URL SEARCH PARAMS, never in useState
 * (ARCHITECTURE.md §9.2) — so "send me the link to the AI events" works.
 */
export async function getFilteredEvents(filters: EventFilters): Promise<Event[]> {
  const events = await getAllEvents();

  return events.filter((event) => {
    if (filters.domain && !event.domains.includes(filters.domain)) return false;
    if (filters.mode && event.venue.mode !== filters.mode) return false;
    if (filters.status) {
      const status = getEventStatus(event);
      if (filters.status === 'upcoming' && status === 'past') return false;
      if (filters.status === 'past' && status !== 'past') return false;
    }
    return true;
  });
}
