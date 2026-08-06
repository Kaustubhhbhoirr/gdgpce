# Contributing

Welcome. This project is built and maintained by students, and it is genuinely open to newcomers —
including people who have never opened a pull request before.

**If you can make a meaningful contribution in your first week, this guide has done its job. If you
can't, that's a bug in this document — tell us.**

Everyone here agrees to the [Code of Conduct](CODE_OF_CONDUCT.md).

---

## Ways to contribute

Not everyone writes React, and the project needs all of these:

| You want to…                    | Start here                                                                                              |
| ------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Write code                      | Issues labelled [`good first issue`](https://github.com/The-4Script/gdgpce/labels/good%20first%20issue) |
| Add an event, bio, or FAQ       | ["Adding content without writing code"](#adding-content-without-writing-code) — no React needed         |
| Improve the design              | Open a [Design issue](.github/ISSUE_TEMPLATE/design.yml)                                                |
| Fix typos or improve these docs | Genuinely valuable, genuinely appreciated                                                               |
| Test the site                   | Try it on your phone, with a keyboard only, in dark mode. Report what breaks.                           |
| Take photos at events           | Talk to the content team — good photography is the hardest asset to source                              |

---

## Setup

You need **Node 20.11 or newer** and npm.

```bash
git clone https://github.com/The-4Script/gdgpce.git
```

```bash
cd gdgpce && npm install && cp .env.example .env.local && npm run dev
```

Open http://localhost:3000. That's it — no database, no API keys, no Docker.

### If something goes wrong

| Problem                               | Fix                                                                                 |
| ------------------------------------- | ----------------------------------------------------------------------------------- |
| `Unsupported engine`                  | Your Node is too old. Install Node 22 (`nvm install 22`).                           |
| Styles look completely unstyled       | Stop the dev server, delete `.next`, run `npm run dev` again.                       |
| `Invalid environment variables`       | You skipped `cp .env.example .env.local`.                                           |
| Type errors in files you didn't touch | `npm ci` — your `node_modules` has drifted from the lockfile.                       |
| Pre-commit hook fails                 | Read the message; it usually auto-fixed the problem. `git add -A` and commit again. |

---

## Your first contribution

1. **Find an issue** labelled `good first issue`.
2. **Comment to claim it** — say "I'd like to take this". A maintainer will assign it to you. This
   prevents two people building the same thing.
3. **Branch:**
   ```bash
   git checkout main && git pull --rebase && git checkout -b feat/events-filter-bar
   ```
4. **Build it.** Open a _draft_ PR on day one, even if it's unfinished — early visibility prevents
   duplicated work and lets people help before you're deep in a wrong approach.
5. **Check your work:**
   ```bash
   npm run verify
   ```
6. **Push and open the PR.** Fill in the template. Attach screenshots for anything visual.
7. **Your CI will probably fail the first time.** That is completely normal and happens to
   everyone, including maintainers. Read the error, fix, push again.

---

## Where does my code go?

This is the question people get wrong most often. The heuristic:

> **Would a completely different website use this component, unchanged?**
> **Yes** → `src/components/` **No** → `src/features/`
>
> If it mentions "event", "team", or "sponsor", it is a feature.

| Folder                     | What lives there                                         | Who owns it             |
| -------------------------- | -------------------------------------------------------- | ----------------------- |
| `src/app/`                 | Routing and composition **only**. Thin files.            | Feature pods            |
| `src/components/ui/`       | Primitives — Button, Card, Badge. Zero domain knowledge. | `@gdgpce/design-system` |
| `src/components/layout/`   | Container, Section, Header, Footer                       | `@gdgpce/design-system` |
| `src/components/patterns/` | Composed but domain-agnostic — CtaBand, EmptyState       | `@gdgpce/design-system` |
| `src/features/<name>/`     | Everything domain-specific                               | The owning pod          |
| `src/content/`             | Data. No code.                                           | `@gdgpce/content-team`  |
| `src/lib/`                 | Cross-cutting utilities                                  | `@gdgpce/platform`      |
| `src/config/`              | Site config, navigation, feature flags                   | `@gdgpce/platform`      |

### The rule of three

1. **First use** — write it inside your feature. Local.
2. **Second use** — copy it. Duplication is fine, and cheaper than a bad abstraction.
3. **Third use** — _now_ extract it to `components/`.

Premature abstraction is the most common architectural failure in student projects. A
`<UniversalCard>` with 22 props helps nobody. Wait until you actually know the shape.

---

## Conventions

### Branches

```
feat/events-filter-bar
fix/header-mobile-focus-trap
docs/contributing-guide
content/event-flutter-forward-2026
```

### Commits — [Conventional Commits](https://www.conventionalcommits.org/)

```
feat(events): add domain filter to events index
fix(header): correct mobile nav focus trap on safari
docs(contributing): add first-pr walkthrough
```

Types: `feat` `fix` `docs` `style` `refactor` `perf` `test` `chore` `ci` `revert`
The commit hook enforces this. It is not bureaucracy — it generates the changelog and makes
`git log` readable.

### Files

- Files and folders: `kebab-case.tsx` — **not** `PascalCase.tsx`. Windows and macOS are
  case-insensitive; Linux CI is not. This one rule prevents a whole class of "works locally, fails
  in CI" bugs.
- Components: `PascalCase`. Hooks: `use-thing.ts`. Types: `PascalCase`, no `I` prefix.
- **Named exports only** (except Next.js route files, which require default exports).

### Imports

```ts
import { Button } from '@/components/ui/button'; // ✅ crossing a boundary
import { EventCardSkeleton } from './event-card-skeleton'; // ✅ same feature
import { Button } from '../../../components/ui/button'; // ❌ never
```

**No barrel files.** Do not create `index.ts` files that re-export. They cause a merge conflict on
every new component, defeat tree-shaking, and create circular imports. Import from the real path.

---

## Adding content without writing code

You do not need to understand React to add an event.

1. Open `src/content/events/index.ts` on GitHub and click the pencil icon.
2. Copy an existing entry and change the values.
3. **Never add a `status` field** — it is calculated from the dates automatically.
4. Dates must include the timezone offset: `'2026-09-12T10:00:00+05:30'`.
5. The `slug` becomes the URL and is **permanent** — it will end up on posters and QR codes.
6. Commit to a new branch and open a PR.

If a field is wrong, the build fails with a message telling you exactly which field and why. That
is intentional and it is on your side — it means a broken event can never reach the live site.

Same process for `src/content/team/`, `src/content/faq/`, and `src/content/domains/`.

---

## Component checklist

Before requesting review, every component should have:

- [ ] All states: default, hover, active, `:focus-visible`, disabled, loading
- [ ] Keyboard operable, with a visible focus ring
- [ ] Light **and** dark mode
- [ ] Tested at 375px, 768px, 1440px
- [ ] `className` accepted and merged last via `cn()`
- [ ] Native element props extended — never trap the consumer
- [ ] No hardcoded colours, spacing, or durations
- [ ] `'use client'` only if genuinely needed, and only on the smallest leaf

---

## Pull requests

**Keep them under ~400 changed lines.** Past that, reviewers switch from reading to skimming, which
is worse than no review. If your work is bigger, split it.

**Reviews happen within 24 hours.** If yours has been sitting longer, ping in the group — that is a
failure on our side, not rudeness on yours.

Reviewers distinguish blocking comments from preferences. A comment prefixed `nit:` means "I'd do
it differently, but merge anyway."

**To merge you need:** green CI, a working preview deploy, and one approval (two for tokens, config,
or CI). Merges are squashed, so your branch becomes one clean commit on `main`, which deploys
immediately.

---

## Getting help

- **Stuck on a task?** Comment on the issue. Genuinely — that is what it is for.
- **Not sure if something is a bug?** Open a Discussion.
- **Something about the Code of Conduct?** Email the address in [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

Asking early is a strength, not a weakness. A question that takes a maintainer two minutes can save
you an afternoon.

---

## Further reading

- [Founding Architecture](docs/architecture/FOUNDING-ARCHITECTURE.md) — every decision and its reasoning
- [ARCHITECTURE.md](ARCHITECTURE.md) — the technical map
- [Architecture Decision Records](docs/architecture/adr/) — why we chose what we chose
