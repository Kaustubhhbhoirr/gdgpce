import { z } from 'zod';

/**
 * CONTENT SCHEMAS — the real architecture. Pages are just projections of these.
 *
 * Rules (ARCHITECTURE.md §3.3):
 *  • Every schema is defined ONCE here; TypeScript types are INFERRED from it.
 *    One source of truth — the type can never drift from the validator.
 *  • A broken content file must fail the BUILD, not the page.
 *  • Fields marked `// M6+` are speculative and optional. They cost nothing
 *    until used, and their presence documents intent.
 *
 * ⚠️  Schema changes are breaking changes. They require a review from
 *     @gdgpce/architecture and a migration note in the pull request.
 */

const isoDate = z.iso.datetime({ offset: true });
const slug = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase kebab-case.');

/* -------------------------------------------------------------------------- */
/* Person — a SHARED entity, referenced by both Event.speakers and the team    */
/* page. Duplicating a person across pages is how you end up with three        */
/* different photos of the same human.                                         */
/* -------------------------------------------------------------------------- */

export const socialsSchema = z.object({
  linkedin: z.url().optional(),
  github: z.url().optional(),
  x: z.url().optional(),
  website: z.url().optional(),
  email: z.email().optional(),
});

export const personSchema = z.object({
  slug,
  name: z.string().min(1),
  /** Displayed when present. Getting a member's pronouns wrong on a public
   *  page is a real harm; the schema should make it easy to get right. */
  pronouns: z.string().optional(),
  role: z.string().min(1),
  /** Enables the alumni page and yearly rollover as a DATA operation. */
  term: z.string().regex(/^\d{4}-\d{2}$/, 'Term must look like "2025-26".'),
  domain: z.string().optional(),
  photo: z.string().min(1),
  bio: z.string().max(320).optional(),
  socials: socialsSchema.default({}),
  isCore: z.boolean().default(false),
  isAlumni: z.boolean().default(false),
});

/* -------------------------------------------------------------------------- */
/* Event — the highest-value entity on the site.                              */
/* -------------------------------------------------------------------------- */

export const venueSchema = z.object({
  name: z.string().min(1),
  address: z.string().optional(),
  mapUrl: z.url().optional(),
  mode: z.enum(['in-person', 'online', 'hybrid']),
});

export const eventSchema = z.object({
  slug,
  title: z.string().min(1).max(90),
  /** Used on cards, in search results, and in the OG description. */
  summary: z.string().min(1).max(200),
  /** Long-form body. Markdown/MDX lands in M4. */
  description: z.string().optional(),

  startsAt: isoDate,
  endsAt: isoDate.optional(),
  /** Explicit — "3 PM" without a zone is a bug waiting for its first
   *  international speaker. */
  timezone: z.string().default('Asia/Kolkata'),

  venue: venueSchema,

  /** Required. A missing cover silently breaks the OG card AND the events
   *  grid, so the build fails instead. */
  cover: z.string().min(1),
  coverAlt: z.string().min(1),
  gallery: z.array(z.string()).default([]),

  tags: z.array(z.string()).default([]),
  domains: z.array(z.string()).default([]),
  /** Person slugs, resolved by the data-access layer. */
  speakers: z.array(z.string()).default([]),

  registrationUrl: z.url().optional(),
  rsvpEnabled: z.boolean().default(false), // M6
  capacity: z.number().int().positive().optional(),
  isFree: z.boolean().default(true),

  /** ⚠️  NOT stored. `status` is DERIVED from dates by
   *  features/events/lib/event-status.ts. A hand-maintained flag WILL go
   *  stale — that is a certainty, not a risk. */
  isCancelled: z.boolean().default(false),

  /** What keeps an event URL valuable AFTER the event — this is what turns a
   *  disposable link into a permanent asset (ARCHITECTURE.md §4.2). */
  recordingUrl: z.url().optional(),
  resources: z.array(z.object({ label: z.string().min(1), url: z.url() })).default([]),
  attendeeCount: z.number().int().nonnegative().optional(),

  certificateTemplate: z.string().optional(), // M6+
});

/* -------------------------------------------------------------------------- */
/* Supporting entities                                                        */
/* -------------------------------------------------------------------------- */

export const faqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
  category: z.enum(['general', 'membership', 'events', 'contributing']).default('general'),
  order: z.number().int().nonnegative().default(0),
});

export const domainSchema = z.object({
  slug,
  name: z.string().min(1),
  blurb: z.string().min(1).max(200),
  /** Lucide icon name. See components/ui for the rendering contract. */
  icon: z.string().min(1),
  leads: z.array(z.string()).default([]),
  resources: z.array(z.object({ label: z.string().min(1), url: z.url() })).default([]),
});

export const sponsorSchema = z.object({
  slug,
  name: z.string().min(1),
  logo: z.string().min(1),
  tier: z.enum(['platinum', 'gold', 'silver', 'community']).default('community'),
  url: z.url().optional(),
  since: z.string().optional(),
});

export const postSchema = z.object({
  slug,
  title: z.string().min(1).max(120),
  excerpt: z.string().min(1).max(240),
  body: z.string().optional(),
  author: z.string().min(1),
  publishedAt: isoDate,
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
});

/* -------------------------------------------------------------------------- */
/* Inferred types — never hand-write these.                                   */
/* -------------------------------------------------------------------------- */

export type Person = z.infer<typeof personSchema>;
export type Venue = z.infer<typeof venueSchema>;
export type Event = z.infer<typeof eventSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type Domain = z.infer<typeof domainSchema>;
export type Sponsor = z.infer<typeof sponsorSchema>;
export type Post = z.infer<typeof postSchema>;

/**
 * Validate a content collection, failing the build with a readable message.
 *
 * Content errors must be actionable by someone who does not write TypeScript —
 * a designer adding an event should see exactly which field is wrong.
 */
export function parseCollection<T extends z.ZodTypeAny>(
  schema: T,
  items: unknown[],
  collectionName: string,
): Array<z.infer<T>> {
  return items.map((item, index) => {
    const result = schema.safeParse(item);
    if (!result.success) {
      const issues = result.error.issues
        .map((issue) => `    • ${issue.path.join('.') || '(root)'}: ${issue.message}`)
        .join('\n');
      throw new Error(
        `Invalid content in "${collectionName}" at index ${index}:\n${issues}\n` +
          `  Fix the file in src/content/${collectionName}/ and re-run the build.`,
      );
    }
    return result.data;
  });
}
