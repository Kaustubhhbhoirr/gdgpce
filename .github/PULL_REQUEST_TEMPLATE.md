# What does this change?

<!-- One or two sentences. What did you build, and why? -->

Closes #<!-- issue number -->

## Which persona does this serve?

<!-- e.g. "First-year students landing cold on an event page."
     "Because it looks cool" is not a rationale — see FOUNDING-ARCHITECTURE.md §1. -->

## Screenshots or preview

<!-- REQUIRED for any visual change. Paste the Vercel preview link, or attach
     screenshots. Mobile AND desktop, light AND dark. -->

|                  | Light | Dark |
| ---------------- | ----- | ---- |
| Mobile (375px)   |       |      |
| Desktop (1440px) |       |      |

---

## Checklist

Tick these honestly. An unticked box is fine — an incorrectly ticked one wastes a reviewer's time.

### Accessibility

- [ ] Keyboard navigable, with a visible focus ring on every interactive element
- [ ] Semantic HTML — `<button>` for actions, `<a>` for navigation, no `<div onClick>`
- [ ] Images have meaningful `alt`, or `alt=""` if purely decorative
- [ ] Icon-only buttons have an accessible label
- [ ] Heading levels do not skip; exactly one `<h1>` on the page

### Responsive

- [ ] Tested at 375px, 768px, and 1440px
- [ ] Nothing overflows horizontally
- [ ] Touch targets are at least 44×44px

### Design system

- [ ] Light and dark mode both verified
- [ ] No hardcoded colours, spacing, radii, or durations — tokens only
- [ ] Section padding comes from `<Section>`, not hand-written on the page

### States

- [ ] Loading state handled
- [ ] **Empty state handled** — and it does not make the club look dormant
- [ ] Error state handled

### Quality

- [ ] `npm run verify` passes locally
- [ ] Images go through `next/image`, nothing over 500KB
- [ ] `'use client'` is on the smallest possible leaf (not on a page or layout)
- [ ] No new console errors or warnings
- [ ] Docs updated in this same PR if behaviour changed

## Anything reviewers should look at closely?

<!-- Uncertain about an approach? Say so. Reviewers would much rather hear it
     here than find it themselves. -->
