import type { z } from 'zod';

import { eventSchema, parseCollection } from '@/content/schemas';

/**
 * ⚠️  SAMPLE CONTENT — NOT REAL EVENTS.
 *
 * These exist so every page renders and the schema is exercised at build time.
 * DELETE THEM before launch and replace with real events.
 *
 * @owner @gdgpce/content-team
 * @milestone M4 — real content; M4 also migrates long-form bodies to MDX.
 *
 * ── Adding an event (no React required) ───────────────────────────────────
 *  1. Copy an entry below and edit the fields.
 *  2. `slug` is PERMANENT once published — it ends up on posters and QR codes.
 *  3. `startsAt` / `endsAt` must be ISO 8601 WITH an offset (+05:30 for IST).
 *  4. Do NOT add a "status" field. It is derived from the dates.
 *  5. Run `npm run build` — a schema error tells you exactly what to fix.
 */
const rawEvents: Array<z.input<typeof eventSchema>> = [
  {
    slug: 'sample-upcoming-workshop',
    title: 'SAMPLE — Build with Gemini: Hands-on Workshop',
    summary:
      'Placeholder event so the homepage "next event" slot renders. Replace with a real event.',
    description:
      'TODO(@gdgpce/content-team): replace with the real event description. ' +
      'Long-form bodies move to MDX in Milestone 4.',
    startsAt: '2026-09-12T10:00:00+05:30',
    endsAt: '2026-09-12T13:00:00+05:30',
    timezone: 'Asia/Kolkata',
    venue: {
      name: 'Seminar Hall, Pillai College of Engineering',
      address: 'New Panvel, Navi Mumbai',
      mode: 'in-person',
    },
    cover: '/images/events/placeholder.svg',
    coverAlt: 'Placeholder cover image for a sample event',
    tags: ['workshop', 'beginner-friendly'],
    domains: ['ai-ml'],
    registrationUrl: 'https://gdg.community.dev/',
    isFree: true,
  },
  {
    slug: 'sample-past-study-jam',
    title: 'SAMPLE — Cloud Study Jam',
    summary: 'Placeholder past event so the events archive and homepage strip render.',
    startsAt: '2026-03-14T14:00:00+05:30',
    endsAt: '2026-03-14T17:00:00+05:30',
    venue: {
      name: 'Computer Lab 3, Pillai College of Engineering',
      mode: 'in-person',
    },
    cover: '/images/events/placeholder.svg',
    coverAlt: 'Placeholder cover image for a sample past event',
    tags: ['study-jam'],
    domains: ['cloud'],
    attendeeCount: 0,
  },
];

/** Validated at module load — a malformed event fails the BUILD, not the page. */
export const events = parseCollection(eventSchema, rawEvents, 'events');
