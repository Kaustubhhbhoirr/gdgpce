import { describe, expect, it } from 'vitest';

import type { Event } from '@/content/schemas';
import { getEventStatus, isPast, isUpcoming } from '@/features/events/lib/event-status';

function makeEvent(overrides: Partial<Event> = {}): Event {
  return {
    slug: 'test-event',
    title: 'Test Event',
    summary: 'A test event.',
    startsAt: '2026-06-01T10:00:00+05:30',
    endsAt: '2026-06-01T13:00:00+05:30',
    timezone: 'Asia/Kolkata',
    venue: { name: 'Lab 1', mode: 'in-person' },
    cover: '/images/events/placeholder.svg',
    coverAlt: 'cover',
    gallery: [],
    tags: [],
    domains: [],
    speakers: [],
    rsvpEnabled: false,
    isFree: true,
    isCancelled: false,
    resources: [],
    ...overrides,
  };
}

describe('getEventStatus', () => {
  it('reports upcoming before the start time', () => {
    const now = new Date('2026-05-30T00:00:00+05:30');
    expect(getEventStatus(makeEvent(), now)).toBe('upcoming');
  });

  it('reports live between start and end', () => {
    const now = new Date('2026-06-01T11:30:00+05:30');
    expect(getEventStatus(makeEvent(), now)).toBe('live');
  });

  it('reports past after the end time', () => {
    const now = new Date('2026-06-02T00:00:00+05:30');
    expect(getEventStatus(makeEvent(), now)).toBe('past');
  });

  it('treats cancellation as overriding the dates', () => {
    const now = new Date('2026-05-30T00:00:00+05:30');
    expect(getEventStatus(makeEvent({ isCancelled: true }), now)).toBe('cancelled');
  });

  it('assumes a two-hour duration when endsAt is absent', () => {
    const event = makeEvent({ endsAt: undefined });
    expect(getEventStatus(event, new Date('2026-06-01T11:00:00+05:30'))).toBe('live');
    expect(getEventStatus(event, new Date('2026-06-01T12:30:00+05:30'))).toBe('past');
  });

  it('handles the exact start and end boundaries', () => {
    const event = makeEvent();
    expect(getEventStatus(event, new Date('2026-06-01T10:00:00+05:30'))).toBe('live');
    expect(getEventStatus(event, new Date('2026-06-01T13:00:00+05:30'))).toBe('live');
    expect(getEventStatus(event, new Date('2026-06-01T13:00:01+05:30'))).toBe('past');
  });

  it('compares instants, not wall-clock strings, across time zones', () => {
    // 10:00 IST is 04:30 UTC. A UTC-expressed "now" just before that is still upcoming.
    const event = makeEvent();
    expect(getEventStatus(event, new Date('2026-06-01T04:29:00Z'))).toBe('upcoming');
    expect(getEventStatus(event, new Date('2026-06-01T04:31:00Z'))).toBe('live');
  });
});

describe('isUpcoming / isPast', () => {
  it('counts a live event as upcoming so it stays on the homepage', () => {
    const now = new Date('2026-06-01T11:30:00+05:30');
    expect(isUpcoming(makeEvent(), now)).toBe(true);
    expect(isPast(makeEvent(), now)).toBe(false);
  });

  it('excludes cancelled events from both', () => {
    const now = new Date('2026-05-30T00:00:00+05:30');
    const cancelled = makeEvent({ isCancelled: true });
    expect(isUpcoming(cancelled, now)).toBe(false);
    expect(isPast(cancelled, now)).toBe(false);
  });
});
