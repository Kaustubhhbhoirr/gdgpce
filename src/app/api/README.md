# `api/` — reserved for route handlers

**Status:** intentionally empty. Do not delete.

Nothing here until **Milestone 6**. The site is fully static today, which is why it is fast and
free to host — adding an API route before we need one gives up static rendering for nothing.

## What lands here at M6

| Route                             | Purpose                                      |
| --------------------------------- | -------------------------------------------- |
| `api/rsvp/route.ts`               | Native event RSVP with capacity and waitlist |
| `api/contact/route.ts`            | Contact form submission with spam protection |
| `api/newsletter/route.ts`         | Newsletter subscription                      |
| `api/auth/[...nextauth]/route.ts` | Auth.js handler                              |

## Rules for anything added here

1. **Validate every input with Zod at the boundary.** Never trust a request body.
2. **Rate-limit anything that writes.** A public POST endpoint without a rate limit will be abused.
3. **Never log personal data.** See `docs/architecture/FOUNDING-ARCHITECTURE.md` §13.2.
4. **Secrets come from `src/lib/env.ts`,** never `process.env.FOO!` inline.
5. **A privacy policy must be live** before any endpoint stores a name or email address.

Security rules and auth flows require a review from `@gdgpce/platform` — do not merge these on a
single junior approval.
