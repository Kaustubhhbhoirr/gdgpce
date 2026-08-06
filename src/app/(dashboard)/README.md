# `(dashboard)` — reserved route group

**Status:** intentionally empty. Do not delete.

This route group is the pre-built seam for the authenticated areas on the roadmap:

- `/dashboard` — member dashboard (post-M7)
- `/admin` — admin console (post-M7)

## Why it exists now

Route groups add **zero URL segments**, so `(dashboard)/admin/page.tsx` serves `/admin`. Reserving
the group now means the future admin area gets an entirely different layout shell — different nav,
no marketing footer, auth-gated — **without** the URL becoming `/admin-app/admin/…` and without
restructuring anything that already exists.

See `docs/architecture/FOUNDING-ARCHITECTURE.md` §10.2 and §17.1.

## What lands here at M6/M7

1. `layout.tsx` — the authenticated shell (no marketing header/footer).
2. `middleware.ts` at the project root — protects this group by path prefix.
3. `admin/` and `dashboard/` route trees.

## Rule

Nothing in this group ships without an authentication check. `robots.ts` already disallows
`/admin/` and `/dashboard/`.
