# Architecture

The technical map of this repository. For the reasoning, rejected alternatives, and risk analysis
behind every decision here, read the
**[Founding Architecture Document](docs/architecture/FOUNDING-ARCHITECTURE.md)** — this file is the
practical summary.

---

## 1. System overview

A **statically generated** Next.js site. Content lives in the repository as typed data, validated at
build time, and is rendered to HTML ahead of any request.

```
src/content/*.ts          typed content, validated by Zod
        ↓
features/*/lib/get-*.ts   ★ data-access seam (the only place that reads content)
        ↓
src/app/**/page.tsx       Server Components — fetch, set metadata, compose
        ↓
features/*/components     domain UI
        ↓
components/{ui,layout,patterns}   generic UI
        ↓
static HTML + minimal JS → CDN
```

Most pages ship **zero application JavaScript**. The only client components in the shell are
`MobileNav`, `ThemeToggle`, and `EventFilters`.

## 2. Stack

| Layer      | Choice                                            | Why (one line)                                                                              |
| ---------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Framework  | Next.js 15, App Router                            | File-based routing removes the shared-router merge conflict; SSG gives event pages real SEO |
| Language   | TypeScript, `strict` + `noUncheckedIndexedAccess` | The type system substitutes for a senior reviewer who isn't always available                |
| Styling    | Tailwind v4, CSS-variable tokens                  | Utility classes are locally scoped — ten devs cannot conflict in a shared stylesheet        |
| Primitives | Radix UI (headless)                               | Correct focus trapping and ARIA for free; we keep full visual control                       |
| Content    | TypeScript + Zod                                  | Zero infra, versioned, reviewable in a PR, swappable for a CMS later                        |
| Testing    | Vitest, Playwright, axe-core                      | Fast unit feedback plus real-browser accessibility enforcement                              |
| Hosting    | Vercel                                            | Per-PR preview deploys — the highest-leverage tool for reviewing ten students' visual work  |

There is **no `tailwind.config.ts`**. Tailwind v4 is configured CSS-first through `@theme` in
`src/styles/tokens.css`.

## 3. Folder structure

```
src/
├── app/                    ROUTING ONLY. No business logic. Thin files.
│   ├── (marketing)/        Home, About, Team, FAQ, Contact, Join, Domains, Sponsors
│   ├── (community)/        Events, Blog, Gallery, Resources, Search
│   ├── (legal)/            Privacy, Code of Conduct — narrow measure, no CTA
│   ├── (dashboard)/        RESERVED — auth-gated, post-M7
│   └── api/                RESERVED — route handlers, M6
├── components/             GENERIC. Zero domain knowledge. Design-system owned.
│   ├── ui/                 Primitives: Button, Card, Badge, Skeleton
│   ├── layout/             Container, Section, Grid, Stack, Header, Footer
│   ├── patterns/           Composed but domain-agnostic: CtaBand, EmptyState
│   ├── motion/             RESERVED — M5
│   └── providers/          ThemeProvider
├── features/               DOMAIN. One folder per feature. Pod-owned.
│   └── <name>/{components,lib}
├── content/                DATA. No code. Zod-validated.
├── lib/                    Cross-cutting: utils, seo, analytics, env
├── config/                 site.ts, navigation.ts, flags.ts
├── hooks/                  Shared client hooks
├── styles/                 tokens.css (FROZEN), globals.css
└── types/                  Global ambient types only
```

### The layering rule (enforced by ESLint, not by convention)

```
app → features → components → lib/config
```

`components/` may **never** import from `features/` or `content/`. `eslint-plugin-boundaries`
fails the build on a violation.

## 4. The data-access seam

**The single most important abstraction here.** Every page reads content through
`features/<domain>/lib/get-*.ts`:

```ts
// Today
const events = await getUpcomingEvents(); // reads src/content/events

// M6 — rewrite ONE file per feature
const events = await getUpcomingEvents(); // calls Firestore
```

**Not one page component changes.** Importing `@/content/events` from anywhere except this layer is
an ESLint error. `@/content/schemas` (types and Zod schemas) is exempt — types are a shared
contract, data is not.

## 5. Rendering and routing

| Route            | Rendering                          | Revalidate |
| ---------------- | ---------------------------------- | ---------- |
| `/`              | Static, ISR                        | 1h         |
| `/events`        | Dynamic (reads `searchParams`)     | —          |
| `/events/[slug]` | **SSG** via `generateStaticParams` | 1h         |
| Everything else  | Static                             | —          |

**Route groups** add zero URL segments. `(marketing)/about/page.tsx` serves `/about`. They exist to
give distinct layouts without polluting URLs, to map cleanly onto CODEOWNERS, and to pre-build the
seam for the auth-gated `(dashboard)` group.

Every dynamic route implements `generateStaticParams`, `generateMetadata`, `loading.tsx`,
`not-found.tsx`, and `opengraph-image.tsx`. All five, or the route is not done.

**Slugs are permanent.** A rename requires a redirect in `next.config.ts` in the same PR.

## 6. State

**There is no state management library, and there probably never will be.**

| State                       | Where                                        |
| --------------------------- | -------------------------------------------- |
| Content                     | Server Components — never reaches the client |
| Filters, search, pagination | **URL search params**                        |
| Theme                       | Context + localStorage                       |
| Everything else             | Local `useState`                             |

> The URL is the state container for anything a user might share, bookmark, or navigate back to.

Adding a state library requires a PR naming the specific state that URL, server, or local state
cannot handle. "It scales better" is not a justification.

## 7. Design tokens

All tokens live in `src/styles/tokens.css`. **They are frozen after Milestone 2** — changes need an
ADR and two approvals.

The critical constraint: **the four Google brand colours are not accessible as text.**
`#FBBC04` on white is ~1.8:1 against a 4.5:1 requirement. So there are two palettes — brand colours
for decoration only, and a functional palette (`--accent: #1A57D6`, 5.9:1) for anything readable.

Dark mode is a first-class requirement, supported by every token from the first component.

## 8. Performance

Budgets, measured on a **throttled mid-tier Android**, enforced in CI:

| Metric                | Budget    |
| --------------------- | --------- |
| LCP                   | < 2.0s    |
| CLS                   | < 0.1     |
| JS (home, gzipped)    | < 120 KB  |
| Lighthouse A11y / SEO | 100 / 100 |

Current homepage: **106 kB First Load JS.**

## 9. Extension points — "where do I plug in X?"

| Feature         | Where it plugs in                          | Refactor needed                         |
| --------------- | ------------------------------------------ | --------------------------------------- |
| Database / CMS  | `features/*/lib/get-*.ts`                  | **None** — rewrite one file per feature |
| RSVP            | `/events/[slug]/register` + `rsvpEnabled`  | None — fill in the route                |
| Authentication  | `(dashboard)` group + root `middleware.ts` | None                                    |
| Admin dashboard | `(dashboard)` route group                  | None                                    |
| Blog            | `Post` schema + `(community)/blog`         | None                                    |
| Gallery         | `Event.gallery[]` already in schema        | None                                    |
| Analytics       | `lib/analytics/` wrapper                   | Swap the provider                       |
| Search          | Static HTML is indexable                   | Add Pagefind — build-time, zero infra   |

Reserved folders carry a `README.md` explaining what lands there and when. Do not delete them.

## 10. Architecture Decision Records

`docs/architecture/adr/` — one file per significant decision: what we chose, what we rejected, and
what would change our mind. Write one before making a decision that future contributors might
otherwise re-litigate or silently reverse.
