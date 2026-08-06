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

**Milestone 2 complete** — production boilerplate and design foundation. The design tokens are
frozen and page work can begin in parallel.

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

| Milestone | Scope                                               | Status |
| --------- | --------------------------------------------------- | ------ |
| M1        | Project setup — CI, branch protection, Vercel       | ✅     |
| M2        | Boilerplate & design foundation (**tokens freeze**) | ✅     |
| M3        | Shared component library                            | ◻      |
| M4        | Pages — fully parallel across pods                  | ◻      |
| M5        | Motion & polish                                     | ◻      |
| M6        | Backend — RSVP, auth                                | ◻      |
| M7        | Deployment, monitoring, **committee handover**      | ◻      |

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
| [Handover runbook](docs/runbooks/handover.md)                       | ⚠️ Read before the committee changes            |
| [ADRs](docs/architecture/adr/)                                      | Why we chose what we chose                      |

## Open questions

Six decisions the committee needs to make — see
[Appendix B](docs/architecture/FOUNDING-ARCHITECTURE.md#appendix-b--open-questions-for-the-committee):
domain name, GDG brand kit availability, registration platform, faculty coordinator, photo consent
policy, and committee term dates.

## License

[MIT](LICENSE).

Google Developer Groups on Campus is a Google program. Google and the Google logo are trademarks of
Google LLC. This site is built and maintained by students and is not an official Google product.
