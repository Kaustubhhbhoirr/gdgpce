# GDG on Campus — Pillai College of Engineering

Official website for **GDG on Campus – Pillai College of Engineering**.

> **Status:** Pre-development. The architecture is locked; the boilerplate is next.

## Start here

**[📐 Founding Architecture Document](docs/architecture/FOUNDING-ARCHITECTURE.md)**

Every contributor should read it before opening their first PR. It covers the sitemap, information
architecture, UX strategy, design system, folder structure, component architecture, routing, Git
workflow, coding standards, roadmap, team allocation, and the scalability plan — along with the
reasoning and the rejected alternatives behind each decision.

## Locked stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript (strict) |
| Styling | Tailwind CSS v4 + CSS custom-property design tokens |
| Primitives | Radix UI (headless) + in-house styling |
| Content | Content-as-code — MDX + TypeScript, validated by Zod |
| Animation | Motion (Framer Motion), leaf components only |
| Testing | Vitest · Playwright · axe-core |
| Hosting | Vercel (per-PR preview deployments) |
| CI | GitHub Actions |

## Roadmap

| Milestone | Scope |
|---|---|
| M1 | Project setup — repo, CI, branch protection, Vercel |
| M2 | Boilerplate & design foundation (**tokens freeze here**) |
| M3 | Shared component library |
| M4 | Pages (fully parallel across pods) |
| M5 | Motion & polish |
| M6 | Backend integration — RSVP, auth |
| M7 | Deployment, monitoring & committee handover |

## Contributing

Contribution guides (`CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `ARCHITECTURE.md`) land with
Milestone 1. Until then, open an issue to discuss anything you'd like to work on.

## Open questions

See [Appendix B](docs/architecture/FOUNDING-ARCHITECTURE.md#appendix-b--open-questions-for-the-committee)
— six decisions the committee needs to make before Milestone 1 completes.
