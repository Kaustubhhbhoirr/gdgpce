<div align="center">

# GDG on Campus — Pillai College of Engineering

**The official website of Google Developer Groups on Campus at Pillai College of Engineering.**

Workshops · Study jams · Hackathons — open to everyone, no experience required.

[![CI](https://github.com/The-4Script/gdgpce/actions/workflows/ci.yml/badge.svg)](https://github.com/The-4Script/gdgpce/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6)](https://www.typescriptlang.org)

[Contributing](CONTRIBUTING.md) · [Architecture](ARCHITECTURE.md) · [Code of Conduct](CODE_OF_CONDUCT.md)

</div>

---

## Status

**Milestones 1 and 2 are complete and verified.** The design tokens are frozen, and page work can
now begin in parallel across pods.

| Check                                              | Result                          |
| -------------------------------------------------- | ------------------------------- |
| `tsc --noEmit`                                     | ✅ clean                        |
| ESLint (incl. layer boundaries)                    | ✅ clean                        |
| Prettier                                           | ✅ clean                        |
| Unit tests                                         | ✅ **34 passing**               |
| Accessibility (axe-core, 18 routes × light + dark) | ✅ **56 passing, 0 violations** |
| Production build                                   | ✅ **25 routes**                |
| Homepage First Load JS                             | **106 kB** (budget 120 kB)      |

Nothing is left open in M1 or M2. **M3 is the next milestone** — see the [roadmap](#roadmap).

### Two things a human must do before M3

Neither is code, and both are inert until someone with org access does them:

1. **Create the GitHub teams** referenced by [`.github/CODEOWNERS`](.github/CODEOWNERS) —
   `@gdgpce/maintainers`, `design-system`, `events-pod`, `core-pages`, `community-pod`,
   `content-team`, `platform`, `architecture`. Until they exist, review routing does nothing.
2. **Protect `main`** — require a PR, green CI, and one approval; block force pushes.

See [Open questions](#open-questions) for the six decisions the committee still owes.

## Quick start

You need **Node 20.11+**. Nothing else — no database, no API keys, no Docker.

```bash
git clone https://github.com/The-4Script/gdgpce.git
```

```bash
cd gdgpce && npm install && cp .env.example .env.local && npm run dev
```

Open http://localhost:3000.

## Stack

| Layer      | Choice                                | Why                                                                                            |
| ---------- | ------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Framework  | Next.js 15, App Router                | File-based routing means adding a page creates a file — ten developers, zero routing conflicts |
| Language   | TypeScript, strict                    | The type system stands in for a senior reviewer who isn't always available                     |
| Styling    | Tailwind CSS v4 + CSS-variable tokens | Utility classes are locally scoped; nobody conflicts in a shared stylesheet                    |
| Primitives | Radix UI (headless)                   | Correct focus trapping and ARIA for free, with full visual control                             |
| Content    | TypeScript + Zod                      | Zero infra, versioned, reviewable in a PR — and a broken event fails the build, not the site   |
| Testing    | Vitest · Playwright · axe-core        | Accessibility is enforced in CI, not aspired to in a doc                                       |
| Hosting    | Vercel                                | Per-PR preview deploys                                                                         |

## Scripts

| Command            | Does                                                            |
| ------------------ | --------------------------------------------------------------- |
| `npm run dev`      | Start the dev server                                            |
| `npm run build`    | Production build                                                |
| `npm run verify`   | **Typecheck + lint + format + tests** — run this before pushing |
| `npm run test`     | Unit tests                                                      |
| `npm run test:e2e` | Playwright + accessibility sweep                                |
| `npm run lint:fix` | Auto-fix lint issues                                            |
| `npm run format`   | Auto-format                                                     |

The accessibility sweep needs a browser once per machine:

```bash
npx playwright install chromium
```

## Project structure

```
src/
├── app/          Routing only — thin files, no business logic
├── components/   Generic UI. Zero domain knowledge.
├── features/     Domain-specific. One folder per feature, one owning pod.
├── content/      Data. No code. Zod-validated at build time.
├── lib/          Utilities, SEO, analytics
├── config/       Site config, navigation, feature flags
└── styles/       Design tokens (frozen) + global CSS
```

Full explanation in [ARCHITECTURE.md](ARCHITECTURE.md).

## Contributing

**We genuinely want first-timers.** There is a
[20-minute walkthrough](docs/onboarding/first-pr.md) from clone to merged PR, and you do not need to
write any code to add an event or fix copy.

1. Find a [`good first issue`](https://github.com/The-4Script/gdgpce/labels/good%20first%20issue)
2. Comment to claim it
3. Read [CONTRIBUTING.md](CONTRIBUTING.md)

New to the App Router? Read the [ten-minute primer](docs/onboarding/app-router-primer.md) first —
the server/client boundary is the one concept that trips everyone up.

## Roadmap

| Milestone | Scope                                               | Status  |
| --------- | --------------------------------------------------- | ------- |
| M1        | Project setup — tooling, CI, templates, CODEOWNERS  | ✅ done |
| M2        | Boilerplate & design foundation (**tokens frozen**) | ✅ done |
| M3        | Shared component library                            | ⬜ next |
| M4        | Pages — fully parallel across pods                  | ⬜      |
| M5        | Motion & polish                                     | ⬜      |
| M6        | Backend — RSVP, auth                                | ⬜      |
| M7        | Deployment, monitoring, **committee handover**      | ⬜      |

### What exists today

- **25 routes**, every one from the sitemap, with placeholders naming the owning pod and milestone
- **Design tokens**, frozen — full light and dark themes, all AA-verified
- **Primitives**: Button, Card, Badge, Skeleton
- **Layout**: Container, Section, Grid, Stack, header, footer, mobile nav, theme toggle, skip link
- **Patterns**: PageHeader, SectionHeader, CtaBand, EmptyState, ErrorState, Placeholder
- **Content layer**: Zod-validated at build time — a malformed event fails the build, not the site
- **SEO**: per-route metadata, generated sitemap and robots, `Event` + `BreadcrumbList` JSON-LD,
  generated Open Graph images including one per event

### Deliberately deferred

| Item                   | Why                                                                                   | Lands |
| ---------------------- | ------------------------------------------------------------------------------------- | ----- |
| Storybook              | Heavy install for four primitives; would slow every contributor's first `npm install` | M3    |
| Motion library         | Polish before content is polish on top of nothing                                     | M5    |
| `next/image` usage     | No real photography exists yet; a placeholder image would only hurt LCP               | M4    |
| API routes, auth, RSVP | The site is static and free to host until it genuinely needs a server                 | M6    |

## Documentation

| Doc                                                                 | For                                             |
| ------------------------------------------------------------------- | ----------------------------------------------- |
| [Founding Architecture](docs/architecture/FOUNDING-ARCHITECTURE.md) | Every decision, its alternatives, and its risks |
| [ARCHITECTURE.md](ARCHITECTURE.md)                                  | The technical map                               |
| [CONTRIBUTING.md](CONTRIBUTING.md)                                  | How to work here                                |
| [First PR walkthrough](docs/onboarding/first-pr.md)                 | Never contributed before                        |
| [App Router primer](docs/onboarding/app-router-primer.md)           | Server vs client components                     |
| [Git guide](docs/onboarding/git-guide.md)                           | Rebase, conflicts, undo                         |
| [Design tokens](docs/design/tokens.md)                              | Colour, type, spacing reference                 |
| [Deploy runbook](docs/runbooks/deploy.md)                           | Deploying and rolling back                      |
| [Handover runbook](docs/runbooks/handover.md)                       | ⚠️ Read before the committee changes            |
| [ADRs](docs/architecture/adr/README.md)                             | Why we chose what we chose                      |

## Open questions

Six decisions the committee needs to make — see
[Appendix B](docs/architecture/FOUNDING-ARCHITECTURE.md#appendix-b--open-questions-for-the-committee):
domain name, GDG brand kit availability, registration platform, faculty coordinator, photo consent
policy, and committee term dates.

## License

[MIT](LICENSE).

Google Developer Groups on Campus is a Google program. Google and the Google logo are trademarks of
Google LLC. This site is built and maintained by students and is not an official Google product.
