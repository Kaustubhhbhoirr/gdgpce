# ADR 0003 — No state management library

- **Status:** Accepted
- **Date:** 2026-08-06
- **Deciders:** Founding technical team

## Context

Someone on a team of ten will have learned Redux in a course and will propose it. This ADR exists so
that debate happens once, here, instead of in every pull request.

Here is the complete inventory of state this site actually has:

| State                  | Where it belongs       | Why                                                                         |
| ---------------------- | ---------------------- | --------------------------------------------------------------------------- |
| Events, team, FAQs     | Server Components      | Fetched at build time; never enters a client bundle                         |
| Event filters          | **URL search params**  | Shareable, bookmarkable, back-button correct, survives refresh, SEO-visible |
| Theme                  | Context + localStorage | Genuinely global, genuinely tiny                                            |
| Mobile nav open/closed | Local `useState`       | Nobody else needs it                                                        |
| Form input             | `useState`             | Local by definition                                                         |

Not one of these needs a store.

## Decision

**No global state management library.** State is chosen in this order, stopping at the first that
works:

```
server state → URL state → local state → context → store
```

A store may only be added by a PR that **names the specific piece of state** that URL, server, and
local state cannot handle.

### The load-bearing part

> **The URL is the state container for anything a user might share, bookmark, or navigate back to.**

Filters, search queries, pagination, and open tabs go in search params. This costs nothing and makes
"send me the link to the AI events" work correctly, forever. A `useState` filter is strictly worse
in every one of those dimensions.

## Alternatives considered

**Redux Toolkit.** Rejected: substantial boilerplate, a concept tax on every new contributor, and it
solves a problem we do not have. It would also actively make things worse by pulling
server-fetched content into the client bundle.

**Zustand.** ~1 KB, minimal boilerplate — a genuinely good library. Still rejected _for now_: there
is no cross-tree client state to put in it. Adding it "for later" means every contributor must learn
a pattern with no current use. It is the right choice **if** the post-M7 admin dashboard develops
real client state (multi-step forms, bulk selection, undo).

**TanStack Query now.** Purpose-built for server state — caching, deduplication, background
refetch. Premature: there is no server to query. This becomes the correct choice **at M6**, when a
real API exists. It handles _only_ dynamic data; static content stays server-rendered.

## Consequences

- Smaller bundles and one less concept for a first-year to learn.
- Filter state is verbose in the component that writes it (`EventFilters`). Acceptable at four
  filters; adopt `nuqs` if it grows past that — it keeps the URL-as-state model and removes the
  boilerplate.
- New contributors coming from a Redux tutorial need this ADR pointed at them. That is a
  documentation cost, not an architectural one.

## Revisit if

- **M6:** a real API lands → adopt TanStack Query for server state (not for static content).
- **Post-M7:** the admin dashboard develops genuine cross-tree client state → adopt Zustand.
- Filters grow past four → adopt `nuqs`, which is not a state library and does not supersede this.
