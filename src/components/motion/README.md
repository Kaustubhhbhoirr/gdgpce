# `components/motion/` — reserved

**Status:** intentionally empty until **Milestone 5**. Do not delete.

Motion is deliberately deferred. Milestones 1–4 ship a complete, fast, accessible site with **no
animation library at all** — because motion added before the content exists is polish on top of
nothing, and it is the easiest thing to get wrong.

## What lands here at M5

| Component               | Purpose                                                     |
| ----------------------- | ----------------------------------------------------------- |
| `reveal.tsx`            | Scroll-triggered entrance — 16px translate, 250ms, **once** |
| `stagger-group.tsx`     | Sequenced children reveal                                   |
| `count-up.tsx`          | Animated statistics for the homepage stats band             |
| `marquee.tsx`           | Continuous logo/photo scroll                                |
| `animated-gradient.tsx` | Hero background motif                                       |

## Non-negotiable rules (FOUNDING-ARCHITECTURE.md §6.8)

1. **`prefers-reduced-motion` is honoured.** Globally via CSS (already in `globals.css`) **and**
   per-component via a `useReducedMotion()` guard. Vestibular disorders are real — this is an
   accessibility requirement, not a preference.
2. **Animate only `transform` and `opacity`.** Animating `width`, `height`, `top`, or `box-shadow`
   forces layout and destroys scroll performance on the mid-range Android phones our audience uses.
3. **Scroll reveals fire once.** Elements that re-animate on every scroll pass are nauseating.
4. **Nothing important is animation-gated.** Content must be in the DOM and readable with JS
   disabled; motion only affects presentation.
5. **No page-load choreography.** It adds perceived latency to look impressive, and it is the most
   common self-inflicted performance wound on club websites.

Library: `motion` (Framer Motion). Every component here is a **client leaf** — never wrap a page or
layout in one.
