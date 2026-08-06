# ADR 0002 — Use Inter Tight / Inter instead of Google Sans

- **Status:** Accepted
- **Date:** 2026-08-06
- **Deciders:** Founding technical team

## Context

A GDG chapter site is expected to look like part of the Google developer community. The obvious way
to achieve that is to use Google's own typefaces — **Google Sans** and **Product Sans**.

Both are **proprietary and not publicly licensed.** Many GDG chapter sites use them anyway, usually
by hotlinking a font file found somewhere. That is a licensing violation, and it is a poor look for
a chapter that publicly represents Google.

## Decision

Use a legally clean stack that reads as the same design family:

```
Display / headings : Inter Tight
Body / UI          : Inter
Code               : JetBrains Mono
```

All self-hosted via `next/font` — zero layout shift, no render-blocking third-party request, and no
privacy exposure for visitors.

**If** this chapter receives Google Sans through the official GDG brand kit with a licence covering
web use, add it as the first entry in `--font-display` in `src/styles/tokens.css` and supersede this
ADR. The fallback chain means nothing else has to change.

## Alternatives considered

**Google Sans without a licence.** Rejected — it is a licensing violation, and using it while
representing Google is worse than using it while not.

**Poppins or Montserrat.** Geometric sans faces sometimes suggested as substitutes. Rejected: both
have noticeably wider letterforms and a rounder, more decorative character than Google's UI
typography. Inter Tight is closer to the actual target and is designed for interface use.

**System font stack only.** Fastest possible option, zero download. Rejected: the site would look
materially different on Windows, macOS, and Android, which undermines a design system built for
consistency across ten contributors.

## Consequences

- We are legally clean, which matters for a chapter carrying Google's name.
- The site is very slightly "off-brand" to someone who knows Google Sans intimately. In practice no
  visitor notices; the four-colour motif and layout carry the brand association.
- Self-hosting costs about 150 KB of font payload, within the performance budget.

## Revisit if

The chapter receives an official GDG brand kit including a web-licensed Google Sans. Confirm the
licence covers web embedding before changing anything — a desktop-only licence does not.
