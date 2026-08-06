# ADR 0001 — Record architecture decisions

- **Status:** Accepted
- **Date:** 2026-08-06
- **Deciders:** Founding technical team

## Context

This project will be handed to a new committee roughly every year. Without a written record of
_why_ things are the way they are, each new group faces two bad options: re-litigate settled
decisions, or silently reverse them without understanding what breaks.

Code shows _what_. Git history shows _when_. Neither reliably shows _why_ — and _why_ is exactly
what a newcomer needs in order to change something safely.

## Decision

We record significant architectural decisions as short Markdown files in
`docs/architecture/adr/`, numbered sequentially and never deleted.

**Write an ADR when a decision:**

- is hard or expensive to reverse,
- constrains how other people work (folder structure, lint rules, tokens),
- has a plausible alternative someone will eventually propose,
- or would be surprising to a newcomer.

**Do not write one** for ordinary implementation choices. If a future contributor would not think
to question it, it does not need a record.

### Format

```markdown
# ADR NNNN — Title

- Status: Proposed | Accepted | Superseded by ADR-XXXX
- Date:
- Deciders:

## Context What forced a decision?

## Decision What we chose.

## Alternatives What we rejected, and why.

## Consequences What this makes easy, and what it makes hard.

## Revisit if The specific signal that should reopen this.
```

**"Revisit if" is the most valuable section.** A decision that is correct today may be wrong in two
years; naming the trigger in advance means someone will notice.

## Alternatives considered

**Wiki or Notion.** Rejected: it drifts from the code, needs a separate account handed over every
year, and is not reviewable in a pull request. ADRs live next to the code and change with it.

**Comments in the code.** Good for local _why_, but a decision spanning the whole repository has no
natural home in any single file.

**Nothing.** The default, and the reason most student projects become unmaintainable — the founding
team's reasoning leaves with them.

## Consequences

- Newcomers can read the reasoning without interrupting anyone.
- Decisions get slightly slower, which is usually correct for decisions worth an ADR.
- ADRs are **immutable**. Superseding one means writing a new ADR and marking the old one
  `Superseded by ADR-XXXX`. Never edit history.

## Revisit if

Nobody has written an ADR in a year while significant decisions are clearly being made — that means
the practice has quietly died and needs either reviving or honestly abandoning.
