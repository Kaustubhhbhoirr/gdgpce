import type { z } from 'zod';

import { parseCollection, personSchema } from '@/content/schemas';

/**
 * ⚠️  SAMPLE CONTENT — NOT REAL PEOPLE. Replace before launch.
 *
 * @owner @gdgpce/content-team
 * @milestone M4
 *
 * Yearly rollover is a DATA operation, not a code change: add a new
 * `2026-27.ts`, set `isAlumni: true` on the outgoing term, and register the
 * file in features/team/lib/get-team.ts.
 *
 * `pronouns` is optional but strongly encouraged — ask each member rather
 * than guessing, and never infer them from a name.
 */
const rawTeam: Array<z.input<typeof personSchema>> = [
  {
    slug: 'sample-organizer',
    name: 'SAMPLE — Organizer Name',
    role: 'Organizer',
    term: '2025-26',
    photo: '/images/team/placeholder.svg',
    bio: 'TODO(@gdgpce/content-team): replace with a real bio, max 320 characters.',
    isCore: true,
  },
  {
    slug: 'sample-tech-lead',
    name: 'SAMPLE — Tech Lead Name',
    role: 'Technical Lead',
    term: '2025-26',
    domain: 'web',
    photo: '/images/team/placeholder.svg',
    isCore: true,
  },
];

export const team = parseCollection(personSchema, rawTeam, 'team');
