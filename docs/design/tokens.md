# Design tokens — quick reference

Full definitions: [`src/styles/tokens.css`](../../src/styles/tokens.css).
Reasoning: [FOUNDING-ARCHITECTURE.md §6](../architecture/FOUNDING-ARCHITECTURE.md).

> ⚠️ **Tokens are frozen after Milestone 2.** Changes need an ADR and two approvals from
> `@gdgpce/design-system`. A design system that changes weekly is not a system — it is a mood.

---

## The one rule that matters most

**The four Google brand colours cannot be used for text.**

| Colour               | On white | Verdict                                              |
| -------------------- | -------- | ---------------------------------------------------- |
| `gdg-yellow` #FBBC04 | ~1.8:1   | ❌ Never for text or as an element's only affordance |
| `gdg-red` #EA4335    | ~3.9:1   | ⚠️ Large text and icons only                         |
| `gdg-blue` #4285F4   | ~3.6:1   | ❌ Not body copy                                     |
| `gdg-green` #34A853  | ~3.1:1   | ⚠️ Large text and icons only                         |

WCAG AA requires **4.5:1** for body text and **3:1** for large text and UI boundaries.

So there are two palettes:

- **Brand** (`bg-gdg-blue`, etc.) — decoration, illustration, gradients, shapes. Never behind text.
- **Functional** (`text-fg`, `bg-accent`, etc.) — everything a user reads. All AA-compliant, in both
  themes.

**Use functional tokens.** Reach for a brand colour only for a decorative shape.

> ### Check contrast against _both_ light surfaces
>
> Our pages alternate between `--surface` (`#FFFFFF`) and `--surface-subtle` (`#F1F3F7`). A token
> that passes on white can still fail on the subtle surface — and the footer and every placeholder
> sit on the subtle one.
>
> This is not hypothetical: `--fg-subtle` originally shipped as `#6B7280`, documented as "4.8:1 on
> white ✓". On `#F1F3F7` it measured **4.35:1** — an AA failure across 45 elements. axe-core caught
> it; the token comment did not, because it only recorded the white figure.
>
> **Every foreground token must state both numbers.** See `src/styles/tokens.css`.

Target roughly **90% neutral, 10% colour** by area. Google's own products are overwhelmingly neutral
surfaces with restrained accents — four primary colours everywhere is the tell of an amateur GDG site.

---

## Colour

| Class                                       | Use                                                            |
| ------------------------------------------- | -------------------------------------------------------------- |
| `text-fg`                                   | Body text and headings                                         |
| `text-fg-muted`                             | Secondary text                                                 |
| `text-fg-subtle`                            | Metadata, captions                                             |
| `bg-surface`                                | Page background                                                |
| `bg-surface-subtle`                         | Alternating sections                                           |
| `bg-surface-raised`                         | Cards                                                          |
| `border-border`                             | Default borders                                                |
| `bg-accent` / `text-accent`                 | Links and primary actions                                      |
| `bg-accent-subtle`                          | Tinted highlight backgrounds                                   |
| `text-success` `text-warning` `text-danger` | Status — **always alongside a text label**, never colour alone |

Every token has a dark-mode counterpart. You do not write dark variants for these — they resolve
automatically.

## Type

| Class             | Use                                                            |
| ----------------- | -------------------------------------------------------------- |
| `text-display-lg` | Hero. **Once per page.**                                       |
| `text-display-sm` | Page titles                                                    |
| `text-heading-lg` | Section headings                                               |
| `text-heading-md` | Card titles                                                    |
| `text-heading-sm` | Subheadings                                                    |
| `text-body-lg`    | Lead paragraphs                                                |
| `text-body`       | Default — **never smaller on mobile** (triggers iOS auto-zoom) |
| `text-body-sm`    | Metadata                                                       |
| `text-label`      | Overlines, chips (uppercase)                                   |

Cap long-form text at 68 characters with the `measure` class.

## Spacing

4px base. Use `gap-*`, `p-*`, `m-*` on the standard scale.

**Never write section padding by hand.** `<Section spacing="md">` owns vertical rhythm. That single
rule is what keeps a site built by ten people from looking like ten sites.

## Radius

`rounded-sm` (6px, inputs) · `rounded-md` (10px, buttons) · `rounded-lg` (16px, cards) ·
`rounded-xl` (24px, panels) · `rounded-full`

Nesting: inner radius ≈ outer − padding, or corners look pinched.

## Elevation

`shadow-xs` → `shadow-xl`. Flat by default — elevation signals interactivity, not decoration.
Shadows are ink-tinted, never pure black. In dark mode the `Card` primitive swaps to a lighter
surface tint automatically; you do not handle this yourself.

## Motion

`duration-fast` (150ms) · `duration-base` (250ms) · `duration-slow` (400ms)
`ease-standard` · `ease-emphasized` · `ease-exit`

Animate **only `transform` and `opacity`**. Animating `width`, `height`, `top`, or `box-shadow`
forces layout and destroys scroll performance on the mid-range Android phones our audience uses.

`prefers-reduced-motion` is honoured globally in `globals.css` — but every motion component must
_also_ guard with `usePrefersReducedMotion()`.

## Breakpoints

`sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1536 · `3xl` 1920

Content caps at 1280px. Beyond that we centre and let the background bleed — we never stretch text
to 200 characters per line.

## The signature motif

```html
<div className="gdg-hairline h-[3px] w-full" />
```

A four-colour gradient hairline. Under the header, on section dividers, on card hover. Reads as GDG
instantly, costs nothing, never touches text contrast. **One motif used consistently beats four
colours used everywhere.**
