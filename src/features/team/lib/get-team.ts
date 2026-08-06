import type { Person } from '@/content/schemas';
import { team as currentTerm } from '@/content/team/2025-26';

/**
 * Data-access seam for people. See features/events/lib/get-events.ts for the
 * rationale — pages never read content directly.
 *
 * Yearly rollover: add `src/content/team/2026-27.ts`, import it here, and
 * append it to `allTerms`. No page changes.
 */
const allTerms: Person[] = [...currentTerm];

export async function getCurrentTeam(): Promise<Person[]> {
  return allTerms.filter((person) => !person.isAlumni);
}

export async function getCoreTeam(): Promise<Person[]> {
  return allTerms.filter((person) => person.isCore && !person.isAlumni);
}

export async function getAlumni(): Promise<Person[]> {
  return allTerms.filter((person) => person.isAlumni);
}

export async function getPersonBySlug(slug: string): Promise<Person | null> {
  return allTerms.find((person) => person.slug === slug) ?? null;
}

/** Resolve speaker slugs stored on an event into full Person records. */
export async function getPeopleBySlugs(slugs: string[]): Promise<Person[]> {
  return slugs
    .map((slug) => allTerms.find((person) => person.slug === slug))
    .filter((person): person is Person => person !== undefined);
}
