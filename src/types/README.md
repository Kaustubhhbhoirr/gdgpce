# `src/types/` — global ambient types only

**Status:** intentionally empty.

## What belongs here

Only **global ambient declarations** — things with no natural home in a module:

- `*.d.ts` module declarations for untyped packages
- Augmentations of third-party types
- Global `declare` blocks

## What does NOT belong here

Almost everything. In particular:

| Type                                     | Where it actually lives                                              |
| ---------------------------------------- | -------------------------------------------------------------------- |
| Content types (`Event`, `Person`, `Faq`) | `src/content/schemas.ts` — **inferred from Zod**, never hand-written |
| Component prop types                     | Next to the component, exported from its own file                    |
| Feature-specific types                   | `src/features/<feature>/`                                            |
| Utility return types                     | Inferred; do not annotate what TypeScript already knows              |

A shared `types.ts` dumping ground is an anti-pattern: it separates a type from the code that gives
it meaning, and it becomes a merge-conflict hotspot the moment more than two people touch it.

Keep types next to the thing they describe.
