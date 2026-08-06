import type { Event } from '@/content/schemas';

export type EventStatus = 'upcoming' | 'live' | 'past' | 'cancelled';

/**
 * Derive an event's status from its dates.
 *
 * ⚠️  Status is NEVER stored (ARCHITECTURE.md §3.3). A human-maintained
 * `isUpcoming: true` flag WILL go stale — that is a certainty, not a risk, and
 * a homepage advertising a four-month-old event destroys credibility faster
 * than a missing page.
 *
 * `now` is injectable so this is testable without mocking the clock.
 */
export function getEventStatus(event: Event, now: Date = new Date()): EventStatus {
  if (event.isCancelled) return 'cancelled';

  const start = new Date(event.startsAt).getTime();
  // Events without an explicit end are treated as lasting two hours.
  const end = event.endsAt ? new Date(event.endsAt).getTime() : start + 2 * 60 * 60 * 1000;
  const current = now.getTime();

  if (current < start) return 'upcoming';
  if (current <= end) return 'live';
  return 'past';
}

export function isUpcoming(event: Event, now?: Date): boolean {
  const status = getEventStatus(event, now);
  return status === 'upcoming' || status === 'live';
}

export function isPast(event: Event, now?: Date): boolean {
  return getEventStatus(event, now) === 'past';
}

/** Human label for badges. Kept here so every surface uses the same words. */
export function getStatusLabel(status: EventStatus): string {
  return { upcoming: 'Upcoming', live: 'Happening now', past: 'Past', cancelled: 'Cancelled' }[
    status
  ];
}
