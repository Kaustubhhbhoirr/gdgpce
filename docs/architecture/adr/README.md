# Architecture Decision Records

Short, immutable records of decisions that were **hard to reverse**, **constrain how other people
work**, or **have a plausible alternative someone will eventually propose**.

They exist so that each new committee does not have to re-litigate settled decisions — or worse,
silently reverse them without understanding what breaks. See
[ADR 0001](0001-record-architecture-decisions.md) for the format and when to write one.

## Index

| #                                             | Decision                                                     | Status   |
| --------------------------------------------- | ------------------------------------------------------------ | -------- |
| [0001](0001-record-architecture-decisions.md) | Record architecture decisions                                | Accepted |
| [0002](0002-typography-avoids-google-sans.md) | Use Inter Tight / Inter instead of Google Sans (proprietary) | Accepted |
| [0003](0003-no-state-management-library.md)   | No state management library — URL is the state container     | Accepted |

## Rules

1. **Never edit an accepted ADR.** To change a decision, write a new one and mark the old
   `Superseded by ADR-XXXX`.
2. **Never delete one.** A rejected path is as useful to a newcomer as the chosen one.
3. Number sequentially. Keep it to one page.
4. The **"Revisit if"** section is the most valuable part — name the signal that should reopen the
   decision, so someone notices when it arrives.

## Decisions that still need an ADR

Write these before the milestone they belong to, not during it:

- [ ] **Backend choice** (Firestore vs alternatives) — write this _before_ M6 starts
- [ ] **Analytics provider** — before M7
- [ ] **Registration platform** — official GDG platform vs native RSVP
- [ ] **Domain name and registrar** — see FOUNDING-ARCHITECTURE.md Appendix B
