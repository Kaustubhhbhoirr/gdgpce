# GDG on Campus — Pillai College of Engineering

## Founding Architecture Document

|                |                                        |
| -------------- | -------------------------------------- |
| **Status**     | Approved — baseline for initial commit |
| **Version**    | 1.0                                    |
| **Date**       | 2026-08-06                             |
| **Owner**      | Core Technical Team, GDG on Campus PCE |
| **Audience**   | All contributors, present and future   |
| **Supersedes** | —                                      |

---

## 0. Preface — What this document is, and what it is not

This is not a feature list. It is a **set of constraints chosen deliberately**, so that between six and ten student developers can work on the same repository, at the same time, without stepping on each other — and so that a maintainer three committees from now can open this repo and understand why it looks the way it does.

Every section ends with a **Critical Review** block: possible problems, risks, future improvements, best practices. Read those. They are the most valuable part of the document, because they are where the failure modes live.

### 0.1 The actual problem we are solving

The naive framing is "build a website for our club." That framing produces a beautiful homepage, three half-finished pages, and a repo that dies when the final-year students graduate. It happens to almost every college club website.

The real framing is:

> **Build an institution that outlives its founders, and make its first artifact a website.**

That reframing changes almost every decision below. It is why we care about `CODEOWNERS` more than about parallax scrolling, why content lives in Git rather than in one person's Notion, and why the repository must be owned by a GitHub _organization_ and never by a personal account.

### 0.2 Three non-negotiable design constraints

1. **Merge-conflict surface must approach zero.** With ten concurrent contributors, any file that everybody must edit is a bottleneck and a source of pain. We architect to eliminate shared-edit files, not to manage conflicts in them.
2. **A first-year student must be able to make a meaningful contribution in week one.** If the architecture is only navigable by the two strongest developers, we have built a bus-factor-of-two project regardless of how elegant it is.
3. **Nothing we build now may require a rewrite when the backend arrives.** Auth, RSVP, and an admin dashboard are coming. They must slot into seams we leave open today.

### 0.3 Locked technical decisions

| Layer      | Decision                                                        | One-line rationale                                                                                                                                                                       |
| ---------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework  | **Next.js 15, App Router, TypeScript (strict)**                 | File-based routing eliminates the shared-router merge conflict; SSG/ISR gives us SEO that a client-rendered SPA cannot; API routes are the seam for the future backend.                  |
| Language   | **TypeScript, `strict: true`, no `any`**                        | The type system is our substitute for the senior code reviewer who isn't always available.                                                                                               |
| Styling    | **Tailwind CSS v4 + CSS custom-property design tokens**         | Ten devs writing CSS in shared stylesheets is a guaranteed conflict; utility classes are locally scoped by construction. Tokens keep the design coherent anyway.                         |
| Primitives | **Radix UI (headless) + our own styling**                       | We get WAI-ARIA-correct dialogs, menus, and tabs for free; we keep total visual control. No MUI/Chakra — they fight the Google design language and teach students a vendor, not a craft. |
| Content    | **Content-as-code: MDX + TypeScript objects, validated by Zod** | Zero infra, versioned, reviewable in a PR, and swappable for a CMS later behind a data-access layer.                                                                                     |
| Animation  | **Motion (Framer Motion) — leaf components only**               | Declarative, accessible, and easy to gate behind `prefers-reduced-motion`.                                                                                                               |
| Testing    | **Vitest (unit) + Playwright (E2E) + axe-core (a11y)**          | Fast feedback, real-browser confidence, automated accessibility enforcement.                                                                                                             |
| Hosting    | **Vercel**                                                      | Free at our scale; **per-PR preview deployments** are the single highest-leverage tool for reviewing ten students' visual work.                                                          |
| CI         | **GitHub Actions**                                              | Typecheck, lint, test, build, Lighthouse budget, on every PR.                                                                                                                            |

### 0.4 Decisions we deliberately rejected

| Rejected                             | Why                                                                                                                                                                                                                                                                            |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Vite + React SPA                     | Client-rendered event pages rank badly in Google. Our #1 growth channel is a student searching "GDG Pillai workshop". Also: `routes.tsx` becomes a ten-way merge conflict.                                                                                                     |
| Astro                                | Genuinely excellent for this content shape, and it would win on raw Lighthouse. Rejected because the authenticated admin dashboard on the roadmap is awkward in Astro, and the student talent pool for React is 10× larger — contributor supply is a real architectural input. |
| Firebase from day one                | Blocks ten developers behind one Firebase project and one person's credentials, and adds secret management to week one. Deferred to Milestone 6, behind an interface.                                                                                                          |
| A headless CMS at launch             | An external free-tier account that must be handed to a new committee every year is a liability. Revisit only when non-technical editors actually demand it.                                                                                                                    |
| Redux / Zustand / Jotai at launch    | See §9. There is currently no cross-tree client state worth a library. Adding one now is cargo cult.                                                                                                                                                                           |
| Barrel files (`index.ts` re-exports) | They are merge-conflict magnets, they defeat tree-shaking, and they create import cycles. **Banned.** See §11.3.                                                                                                                                                               |
| A `develop` branch / GitFlow         | GitFlow exists to manage versioned release trains. We deploy continuously. A long-lived `develop` would just be a second `main` that drifts.                                                                                                                                   |

---

## 1. User Personas

Architecture without a user is decoration. These eight personas drive the sitemap, the homepage order, and the performance budget.

### 1.1 Riya — First-year student (the primary persona)

- **Context:** Two weeks into college. Heard "GDG" in a corridor. Opens the site on a **mid-range Android phone over campus Wi-Fi**.
- **Real question:** _"Will I belong here, or is this only for people who already know how to code?"_
- **Expects:** Faces of people like her. Plain-language explanation. An obvious, low-commitment first step.
- **Design implication:** Photos of humans appear **before** any technology logos. The primary CTA is "Join the community" (low commitment), not "Apply to the core team" (high commitment). Our performance budget is written for **her phone**, not for our laptops.

### 1.2 Aditya — Existing member

- **Real question:** _"What's happening next, and is there anything I need to do?"_
- **Expects:** Upcoming events, deadlines, resources from past sessions.
- **Implication:** Upcoming events must be reachable in **one click from anywhere** and must never be stale. A visibly outdated "next event" destroys credibility faster than a missing page.

### 1.3 Sneha — Event attendee (arrives from an Instagram link)

- **Context:** Lands **directly on an event detail page**. Never sees the homepage.
- **Implication (critical):** _Every event page must be a self-sufficient landing page_ — it must independently answer what/when/where/cost/who-for/how-to-register, and must independently sell the club. Deep-link entry is the norm, not the exception. This also mandates per-event Open Graph images.

### 1.4 Dr. Mehta — Invited speaker

- **Real question:** _"Is this a serious organization? Will anyone show up?"_
- **Expects:** Evidence — attendance numbers, photos of full rooms, past speaker names, a real contact channel.
- **Implication:** A stats band and a past-events gallery are credibility infrastructure, not vanity.

### 1.5 Sponsor / recruiting partner

- **Real question:** _"What is my return, and who do I talk to?"_
- **Expects:** Reach numbers, audience demographics, past sponsors, a downloadable one-pager, a named contact.
- **Implication:** A `/sponsors` page and a `sponsorship-deck.pdf` asset. Deferring the page is fine; deferring the _route_ is not.

### 1.6 College faculty / administration

- **Real question:** _"Is this legitimate and does it reflect well on the institution?"_
- **Expects:** Official college association stated clearly, faculty coordinator named, professional tone, no broken pages.
- **Implication:** An About page carrying institutional framing. Zero tolerance for lorem ipsum in production.

### 1.7 Google / GDG program representative

- **Real question:** _"Is this chapter compliant and active?"_
- **Expects:** Correct chapter naming ("GDG on Campus Pillai College of Engineering"), correct brand usage, a visible activity cadence, a link to the official GDG community platform.
- **Implication:** Brand compliance is a hard requirement. See §8.2 on the legal constraint around Google's typefaces.

### 1.8 Prospective contributor (the persona everyone forgets)

- **Real question:** _"Can I put this on my résumé, and how do I start?"_
- **Expects:** A public repo link, a real `CONTRIBUTING.md`, and `good-first-issue` labels.
- **Implication:** The site links to its own source. This is a recruiting funnel for the tech team and the single cheapest way to keep the project alive after we graduate.

> ### Critical Review — Personas
>
> **Possible problems.** Personas invented in a meeting are fiction. We have not talked to a single first-year student.
> **Risks.** Optimizing for Riya at the expense of Aditya produces a beautiful brochure that existing members never open.
> **Future improvements.** Run five 10-minute hallway interviews with actual first-years in the first month and revise this section. Instrument the site (§13) and replace assumptions with funnel data by Milestone 7.
> **Best practices.** Every non-obvious UI decision in a PR description should name the persona it serves. "Because it looks cool" is not a rationale; "because Sneha lands here cold" is.

---

## 2. Sitemap

### 2.1 Complete sitemap

```
/                                   Home
├── /about                          About  ─ story, mission, GDG relationship, faculty
├── /team                           Team   ─ current committee
│   └── /team/alumni                Alumni / past committees        [M4+]
├── /events                         Events index (upcoming + past, filterable)
│   ├── /events/[slug]              Event detail  ★ primary landing page
│   └── /events/[slug]/register     Registration / RSVP
├── /faq                            FAQs
├── /contact                        Contact
│
│   ── Recommended additions ──
├── /join                           Join the community ★ single conversion destination
├── /domains                        What we do (Web, Cloud, AI/ML, Android, Design)   [M4]
├── /gallery                        Photo gallery                                     [M5]
├── /blog                           Blog / writeups index                             [M6]
│   └── /blog/[slug]                Blog post
├── /sponsors                       Sponsor us — reach, deck, contact                 [M6]
├── /resources                      Curated learning paths + past session material    [M6]
│
│   ── Utility / infrastructure ──
├── /search                                                                           [M7+]
├── /privacy                        Privacy policy  (required once we collect RSVPs)
├── /code-of-conduct                Public community CoC  ★ non-negotiable
├── /sitemap.xml                    Generated
├── /robots.txt                     Generated
├── /rss.xml                        Events + blog feed                                [M6]
└── /404, /500                      Designed error states, not defaults

── Future, behind auth ──
/dashboard                          Member dashboard        [Post-M7]
/admin                              Admin console           [Post-M7]
```

### 2.2 Additions I am recommending, and why

- **`/join`** — Your brief listed "Registration/RSVP" but not a membership funnel. Without a single canonical join destination, every CTA on the site points somewhere different and nothing is measurable. This is the site's **primary conversion goal**; it deserves a URL you can put on a poster and a QR code.
- **`/code-of-conduct`** — GDG is a Google-affiliated community program. A publicly reachable CoC is both an expectation and a genuine safety mechanism. Do not bury it in the repo.
- **`/privacy`** — The moment RSVP collects a name and email, this becomes a legal requirement, not a nicety. Build the route now; it costs nothing.
- **`/domains`** — Answers Riya's second question ("what would I actually learn?") and gives each technical lead a page they own. Cheap, high-value.
- **`/team/alumni`** — Institutional memory. It also makes graduating seniors care about the site, which is exactly the emotional lever that keeps a club project alive.
- **`/resources`** — Converts one-off workshops into a durable asset. The highest long-term-value page on this list and the most commonly skipped.

### 2.3 Depth rule

**No page is more than three clicks from the homepage.** Any proposal that adds a fourth level must first justify why it isn't a filter or a tab on an existing page.

> ### Critical Review — Sitemap
>
> **Possible problems.** Thirteen public routes for a club that runs perhaps eight events a year is a genuine over-build risk. Empty pages are worse than absent pages.
> **Risks.** `/blog` and `/gallery` are the classic graveyard routes — launched with three items, never updated, and by March they broadcast "this club is dead."
> **Rule I am imposing.** _A route does not ship to production until it has real content._ Build the route, gate it behind a feature flag (`src/config/flags.ts`), and enable it only when populated. This is why flags are in the boilerplate from day one.
> **Future improvements.** Add `/events/[slug]/certificate` and `/verify/[id]` when certificates land; keep `/verify` at the root, since verification links are shared publicly by attendees and must be short.
> **Best practices.** URLs are a public API. `/events/gemini-workshop-2026` must still resolve in 2030. Never renumber, never reuse a slug, and add a redirect map before you rename anything.

---

## 3. Information Architecture & Navigation

### 3.1 Primary navigation (max 6 items — Hick's Law)

```
[GDG on Campus · PCE]   Events   About   Team   Resources   FAQ      ( Join → )
```

- **Events first.** It is the highest-intent destination and the reason most visitors arrive.
- **"Join" is a visually distinct button, not a nav link.** One unmistakable primary action per viewport. Every other CTA on the site funnels here.
- **`/contact` lives in the footer, not the header.** People who need it look for it there; giving it header real estate costs a slot that Events or Resources deserves more.
- **Mobile:** a full-screen sheet, not a cramped dropdown. Thumb-reachable, large targets, `Join` pinned at the bottom where the thumb rests.

### 3.2 Footer — four columns

| Explore                      | Community                                             | Connect                                                  | Legal                                            |
| ---------------------------- | ----------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------ |
| Events, Team, About, Gallery | Join, Code of Conduct, Contribute (GitHub), Resources | Instagram, LinkedIn, X, YouTube, Discord/WhatsApp, Email | Privacy, Code of Conduct, Google/GDG attribution |

The footer is where Sneha ends up after reading an event page. Treat it as a second homepage, not as legal exhaust.

### 3.3 Content model (the durable core)

These schemas are the real architecture. Pages are just projections of them. Every schema is defined once in Zod and the TypeScript type is _inferred_ from it — a single source of truth, validated at build time.

```ts
Event      { slug, title, summary, description(MDX), startsAt, endsAt, timezone,
             venue{ name, address, mapUrl, mode: 'in-person'|'online'|'hybrid' },
             cover, gallery[], tags[], domains[], speakers[]→Person,
             registrationUrl | rsvpEnabled, capacity, status: 'upcoming'|'live'|'past'|'cancelled',
             resources[], recordingUrl, certificateTemplate?, seo{} }

Person     { slug, name, pronouns?, role, term: '2025-26', domain,
             photo, bio, socials{}, isCore, isAlumni }

Faq        { question, answer(MDX), category, order }

Domain     { slug, name, blurb, icon, leads[]→Person, resources[] }

Sponsor    { slug, name, logo, tier, url, since }

Post       { slug, title, excerpt, body(MDX), author→Person, publishedAt, tags[], readingTime }
```

**Design notes, and why they matter later:**

- **`status` is derived from dates, never hand-set.** A human-maintained `isUpcoming: true` flag _will_ go stale — that is a certainty, not a risk. Compute it.
- **`timezone` is explicit.** Speakers dial in from other zones; "3 PM" without a zone is a bug waiting for its first international guest.
- **`Person` is a shared entity, referenced by both `Event.speakers` and `Team`.** Duplicating a person's data across pages is how you end up with three different photos of the same human.
- **`term`** enables the alumni page and yearly committee rollover as a data operation, not a code change.
- **`pronouns` is optional and displayed when present.** Getting a member's pronouns wrong on a public page is a real harm; the schema should make it easy to get right.

> ### Critical Review — Information Architecture
>
> **Possible problems.** The schema is ambitious for Milestone 1. Fields like `certificateTemplate` are speculative.
> **Risk of over-modeling.** Every unused field is a field a contributor must think about. Mitigation: mark speculative fields `.optional()` in Zod and comment them `// M6+`. They cost nothing until used, and their presence documents intent.
> **Real risk.** A missing `cover` image breaks the OG card and the events grid silently. Mitigation: Zod requires `cover`; CI fails the build on a schema violation. **A broken content file must fail the build, not the page.**
> **Future improvements.** Add `Event.series` when recurring formats (e.g. "Cloud Study Jams") emerge. Add `Person.availableForMentorship` when a mentorship program starts.
> **Best practices.** Schema changes are breaking changes. They require a CODEOWNERS review from the architecture owner and a migration note in the PR.

---

## 4. User Flows

### 4.1 Primary flow — Discovery → Member (the flow that matters most)

```
Instagram / poster QR / Google search
        ↓
Landing (Home  OR  /events/[slug]  ← deep link, ~50% of real traffic)
        ↓
Scan hero: "who are these people, is this for me?"       [~3 s to decide]
        ↓
Next Event card — concrete, dated, real                  [proof of activity]
        ↓
Faces + past-event photos                                [social proof]
        ↓
/join
        ↓
External form / WhatsApp / GDG platform  ──→  confirmation + "add to calendar"
```

**Instrumented drop-off points:** hero → scroll (are we losing them in 3 seconds?), scroll → `/join` click, `/join` → submit. These three numbers tell you more than any redesign opinion.

### 4.2 Event registration flow

```
/events  →  filter (upcoming / domain / mode)  →  /events/[slug]
        →  [Register]
             ├─ M1–M5: external form (Google Form / GDG platform), new tab, tracked
             └─ M6+:  /events/[slug]/register  → in-app RSVP → confirmation → .ics + email
        →  Add to calendar  →  reminder  →  attend
        →  post-event: recording + slides appear on the same URL  ★
```

**The `★` step is the highest-leverage design decision on this page.** The event URL must remain valuable _after_ the event: recording, slides, photos, certificate link. That is what turns a disposable link into a permanent asset — and it is why event pages are never deleted, only transitioned to `past`.

### 4.3 Contributor flow (a first-class user flow, not an afterthought)

```
Site footer "Contribute" → GitHub repo → README → CONTRIBUTING.md
   → good-first-issue → comment to claim → fork/branch → PR
   → automated CI (typecheck, lint, test, a11y, Lighthouse)
   → Vercel preview URL auto-posted on the PR
   → CODEOWNERS review → squash merge → auto-deploy
```

If this flow has friction, the project dies when the current committee graduates. Treat `CONTRIBUTING.md` as production UI.

> ### Critical Review — User Flows
>
> **Possible problems.** The registration flow hands off to an external form for five milestones. Every handoff leaks users and destroys our analytics continuity.
> **Risks.** Deep-linked visitors (Sneha) may never see the homepage — so if the event page doesn't sell the club, it's a dead end. Mitigation: every event page ends with a "More from GDG PCE" band and a join CTA. This is mandatory, not optional.
> **Future improvements.** Native RSVP at M6 recovers the funnel. Add `.ics` download at M4 — it is roughly twenty lines of code and materially improves attendance.
> **Best practices.** Track outbound clicks to external forms from day one; otherwise the funnel goes dark at exactly the step you most need to measure.

---

## 5. UX Strategy & Homepage Design

### 5.1 Strategic positioning

Most college club sites make one of two mistakes: they are a **poster** (beautiful, static, no information) or a **noticeboard** (informative, ugly, ignored). We are building a **living front door**: it proves the community is active _right now_, and it makes joining the obvious next action.

The homepage answers three questions in strict order:

1. **What is this?** (2 seconds)
2. **Is it real and active?** (10 seconds)
3. **How do I get in?** (30 seconds)

### 5.2 Homepage section order — with psychological rationale

| #   | Section                                                                                                    | Why it exists                                                                                                                                                     | Action it drives           | Psychology                                               |
| --- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | -------------------------------------------------------- |
| 1   | **Hero** — chapter name, one-sentence value proposition, `Join` + `See events`, subtle Google-color motion | Answers "what is this" instantly. One sentence, no jargon.                                                                                                        | Scroll or Join             | _Primacy effect_; 3-second orientation window            |
| 2   | **Next Event card** (or "Recent highlights" if none upcoming)                                              | The single strongest proof of life. Placed immediately after the hero **on purpose** — a dated, concrete upcoming event converts better than any amount of prose. | Event detail → register    | _Scarcity + concreteness_; specificity beats persuasion  |
| 3   | **Stats band** — members, events held, sessions, projects                                                  | Converts vague claims into credibility. Serves speakers and sponsors as much as students.                                                                         | Build trust; enable scroll | _Social proof_; numbers as authority signal              |
| 4   | **What we do** — 4–5 domain cards                                                                          | Answers "what would I actually learn?" Gives each technical lead an ownable surface.                                                                              | → `/domains`               | _Categorization_ reduces cognitive load (Hick's Law)     |
| 5   | **Community in action** — photo mosaic of real events, real faces                                          | The emotional core. Riya's real question is belonging, not curriculum. Faces do the work no copy can.                                                             | Emotional buy-in           | _Similarity attraction_; mirror-neuron response to faces |
| 6   | **Past events strip** — 3–4 recent, horizontally scrollable                                                | Cadence proof: this club ships regularly.                                                                                                                         | → `/events`                | _Consistency heuristic_                                  |
| 7   | **Voices** — 2–3 short member testimonials with photo + year                                               | Peer proof beats institutional proof for an 18-year-old.                                                                                                          | Reduce objection           | _Social proof, in-group variant_                         |
| 8   | **Team preview** — 6–8 faces, "Meet the team →"                                                            | Makes the club a set of people rather than a logo. Approachability.                                                                                               | → `/team`                  | _Personification_; trust transfers to faces              |
| 9   | **Sponsors / collaborators**                                                                               | Institutional credibility. Also flatters existing partners into staying.                                                                                          | Trust; sponsor inquiries   | _Authority transfer_                                     |
| 10  | **Final CTA band** — "Ready to build with us?"                                                             | The peak-end rule: the last thing seen is disproportionately remembered. This must be the strongest CTA on the page.                                              | `/join`                    | _Peak–end rule_; _Zeigarnik_ (open loop closes here)     |
| 11  | **Footer**                                                                                                 | Navigation safety net + secondary paths (contribute, contact, socials).                                                                                           | Explore                    | Recovery surface                                         |

### 5.3 Order decisions I am explicitly defending

- **Events above "About us."** A club site that opens with three paragraphs of history is a club that gets no signups. Nobody cares who you are until they see you are active. Proof precedes narrative.
- **Faces before technology logos.** The instinct is to display Flutter/TensorFlow/Cloud logos high on the page. That answers a question a first-year isn't asking yet and actively intimidates them. Logos belong in `/domains`.
- **Stats before domains.** Credibility gates interest. A skeptical visitor discounts your curriculum until they believe you exist.
- **Only one primary CTA style on the page.** Multiple competing primary buttons produce paralysis. `Join` is primary everywhere; everything else is secondary or a link.

### 5.4 The empty-state problem (the section most sites get wrong)

When there is no upcoming event — which will be true for months at a time — section 2 must **not** render "No upcoming events." That sentence tells the visitor the club is dormant, at the exact position of maximum attention.

Instead, the slot gracefully degrades:

1. Upcoming event exists → **Next Event card** with countdown.
2. No upcoming event, recent past event exists → **"Recently at GDG PCE"** with photos + recap link.
3. Neither → **"Something's coming"** with a notify/join CTA.

This branching logic lives in one component (`features/home/components/next-event-slot.tsx`) and is a required behaviour in its acceptance criteria. Design the empty state before the happy path; the empty state is what visitors see most of the year.

> ### Critical Review — UX Strategy
>
> **Possible problems.** Eleven sections is a long page. On a mid-range Android over campus Wi-Fi, that is a real performance risk.
> **Mitigation.** Sections 1–3 are server-rendered and part of the critical path. Sections 5–9 lazy-load below the fold with `next/dynamic` and `loading="lazy"` images. LCP budget: **< 2.0 s on 4G/mid-tier Android** — not on your laptop.
> **Risks.** The photo mosaic is the heaviest section and the most likely to be shipped as ten unoptimized 4 MB JPEGs from someone's DSLR. Mitigation: images go through `next/image` with AVIF/WebP; CI fails on any raw asset over 500 KB committed to `public/`.
> **Real risk — stale content.** A homepage advertising an event from four months ago is worse than no homepage. Mitigation: derived `status` (§3.3) + a scheduled monthly GitHub Action that opens an issue if no event has been added in 60 days.
> **Future improvements.** Personalize section 2 for returning visitors ("You RSVP'd — see you Friday") once auth exists. A/B test hero copy once traffic justifies it (it likely never will; don't A/B test at 200 visitors/month).
> **Best practices.** Design the empty, loading, and error state of every section _in the same PR as the happy path_. A section without these three is not done.

---

## 6. Design System

### 6.1 Philosophy

We must feel unmistakably like a Google developer community **without cosplaying as Google**. The tell of an amateur GDG site is slapping four primary colors on everything. Google's own products are overwhelmingly neutral surfaces with _restrained_ color accents. We follow that discipline.

**Rule: the four brand colors are accents, never the canvas.** Target roughly 90% neutral, 10% color by area.

### 6.2 Color

#### Brand colors (identity — use sparingly)

| Token          | Hex       | Use                                 |
| -------------- | --------- | ----------------------------------- |
| `--gdg-blue`   | `#4285F4` | Primary accent, links, focus rings  |
| `--gdg-red`    | `#EA4335` | Accent, destructive states          |
| `--gdg-yellow` | `#FBBC04` | Accent, highlights **(never text)** |
| `--gdg-green`  | `#34A853` | Accent, success states              |

> **Critical accessibility constraint — read this before using yellow.**
> `#FBBC04` on white measures approximately **1.8:1** contrast. WCAG AA requires 4.5:1 for body text and 3:1 for large text and UI boundaries. **Yellow may never be used for text or for an interactive element's only affordance.** Google's own brand yellow is a shape-and-fill color. Red at `#EA4335` on white is ≈ 3.9:1 — acceptable for large text and icons, **not** for body copy. Blue `#4285F4` is ≈ 3.6:1 on white — also not body-copy safe.
>
> Therefore we define **functional** tokens with accessible tonal ramps, separate from the brand palette. Contributors use functional tokens; brand colors appear only through approved accent utilities.

#### Functional palette

```css
/* Ink (neutral, slightly blue-tinted — warmer than pure grey, matches Google surfaces) */
--ink-950: #0b0f19; /* headings, dark surface base */
--ink-900: #131826;
--ink-700: #333b4d; /* body text on light — 11.2:1 on white ✓ */
--ink-500: #6b7280; /* secondary text  — 4.8:1 on white ✓ */
--ink-300: #d2d7e0; /* borders */
--ink-100: #f1f3f7; /* subtle surface */
--ink-000: #ffffff;

/* Interactive — a darkened blue that passes AA as text */
--accent: #1a57d6; /* 5.9:1 on white ✓ — links & primary buttons        */
--accent-hover: #1447b0;
--accent-subtle: #e8f0fe; /* tinted backgrounds                                */
--accent-brand: #4285f4; /* decorative only: gradients, illustration, shapes  */

/* Semantic */
--success: #1e7e34;
--warning: #a16207;
--danger: #c5221f;
--info: #1a57d6;
/* Note: these are the *darkened* variants of the brand hues — same family, AA-compliant. */

/* Focus — never remove, never make subtle */
--focus-ring: #1a57d6; /* 3px, 2px offset, visible on every interactive element */
```

**Dark mode is a first-class requirement, not a stretch goal.** Every token has a dark counterpart under `[data-theme="dark"]`. Retrofitting dark mode after 40 components exist is a multi-week rewrite; supporting it from the first component is nearly free. Dark surfaces use `--ink-950`, never pure `#000` (pure black causes halation against light text on OLED).

#### The signature element

To keep our own identity, we use a **four-color hairline** — a 3px gradient rule that sweeps blue → red → yellow → green — as the recurring motif: under the header, on section dividers, and on card hover. It reads as GDG instantly, costs nothing, and never touches text contrast. One motif used consistently beats four colors used everywhere.

### 6.3 Typography

**A necessary honesty note:** _Google Sans_ and _Product Sans_ are **proprietary and not publicly licensed.** Many GDG chapter sites use them illegitimately. If your chapter receives the licensed webfont through the official GDG brand kit, use it. Otherwise — and this is the default assumption here — we use a legally clean stack that reads as the same design family.

```
Display / Headings : "Google Sans Display" (if licensed) → Inter Tight → system-ui
Body / UI          : Inter (variable)                    → system-ui
Code               : JetBrains Mono                      → ui-monospace
```

Loaded via `next/font` — self-hosted, zero layout shift, no render-blocking request to Google Fonts, no third-party privacy exposure.

#### Type scale (1.250 Major Third, fluid via `clamp()`)

| Token        | Mobile → Desktop | Weight | Line height | Use                                                   |
| ------------ | ---------------- | ------ | ----------- | ----------------------------------------------------- |
| `display-lg` | 40 → 68px        | 700    | 1.05        | Hero only, once per page                              |
| `display-sm` | 32 → 48px        | 700    | 1.1         | Page titles                                           |
| `heading-lg` | 26 → 34px        | 600    | 1.2         | Section headings                                      |
| `heading-md` | 20 → 24px        | 600    | 1.3         | Card titles                                           |
| `heading-sm` | 17 → 19px        | 600    | 1.4         | Subheadings                                           |
| `body-lg`    | 17 → 18px        | 400    | 1.65        | Lead paragraphs                                       |
| `body`       | 16px             | 400    | 1.65        | Default — **never below 16px on mobile**              |
| `body-sm`    | 14px             | 400    | 1.55        | Metadata, captions                                    |
| `label`      | 13px             | 500    | 1.4         | Tags, chips, overlines (uppercase, `0.04em` tracking) |

**Rules:**

- Body text never drops below 16px — smaller text triggers iOS auto-zoom on input focus and fails older readers.
- Measure (line length) capped at **68 characters** (`max-w-[68ch]`) for long-form. Full-width paragraphs on a 27″ monitor are unreadable.
- Exactly one `display-lg` per page. Hierarchy comes from restraint.
- Headings are `600`, not `700`, except display. Google's UI is quietly weighted; heavy weights everywhere read as shouting.

### 6.4 Spacing — 4px base, 8px rhythm

```
space: 0, 1(4px), 2(8), 3(12), 4(16), 5(20), 6(24), 8(32), 10(40), 12(48),
       16(64), 20(80), 24(96), 32(128)
```

Vertical rhythm between page sections: `py-16` mobile → `py-24` tablet → `py-32` desktop. **Section padding is set once, in a `<Section>` layout component** — never re-typed per page. That single rule is what keeps a ten-person site from looking like ten different sites.

### 6.5 Grid & layout

| Breakpoint          | Width     | Columns | Gutter | Margin |
| ------------------- | --------- | ------- | ------ | ------ |
| `xs` mobile         | 0–639     | 4       | 16px   | 20px   |
| `sm` large phone    | 640–767   | 6       | 20px   | 24px   |
| `md` tablet         | 768–1023  | 8       | 24px   | 32px   |
| `lg` laptop         | 1024–1279 | 12      | 24px   | 48px   |
| `xl` desktop        | 1280–1535 | 12      | 32px   | auto   |
| `2xl` large desktop | 1536–1919 | 12      | 32px   | auto   |
| `3xl` ultra-wide    | 1920+     | 12      | 32px   | auto   |

- **Content max-width: 1280px.** Beyond that we do not stretch content; we center it and let the background bleed. Stretching a 12-column grid to 2560px produces unreadable 200-character lines.
- **Exception:** full-bleed sections (hero background, photo mosaic) span the viewport while their _content_ stays within 1280px.
- **Ultra-wide is a design case, not a scaling case.** At `3xl` we may increase whitespace and image size, never text measure.

### 6.6 Elevation & shadows

Flat by default. Elevation communicates interactivity, not decoration. Shadows are **tinted with the ink hue** (`11 15 25`), never pure black — pure-black shadows look dirty on colored surfaces.

```css
--shadow-xs: 0 1px 2px rgb(11 15 25 / 0.06);
--shadow-sm: 0 1px 3px rgb(11 15 25 / 0.08), 0 1px 2px rgb(11 15 25 / 0.04);
--shadow-md: 0 4px 12px rgb(11 15 25 / 0.08), 0 2px 4px rgb(11 15 25 / 0.04);
--shadow-lg: 0 12px 32px rgb(11 15 25 / 0.1), 0 4px 8px rgb(11 15 25 / 0.04);
--shadow-xl: 0 24px 64px rgb(11 15 25 / 0.12);
```

In dark mode, shadows barely read; elevation is expressed with a lighter surface tint instead. This is handled inside the `Card`/`Surface` primitives so contributors never think about it.

### 6.7 Border radius

```
none 0 · sm 6px (chips, inputs) · md 10px (buttons, small cards)
lg 16px (cards) · xl 24px (feature panels) · full 9999px (avatars, pills)
```

Google's current design language is generously rounded. Nesting rule: an inner radius should be roughly `outer − padding`, otherwise corners look pinched.

### 6.8 Motion

```
duration: instant 0ms · fast 150ms · base 250ms · slow 400ms · deliberate 600ms
easing:
  --ease-standard:  cubic-bezier(0.2, 0, 0, 1)     /* default: enter and move    */
  --ease-emphasized: cubic-bezier(0.05, 0.7, 0.1, 1) /* hero, large surfaces     */
  --ease-exit:      cubic-bezier(0.3, 0, 1, 1)     /* leaving elements           */
```

**Rules:**

1. **`prefers-reduced-motion` is honoured globally**, via a root CSS override _and_ a `useReducedMotion` guard in every Motion component. Vestibular disorders are real; this is an accessibility requirement, not a preference.
2. **Animate only `transform` and `opacity`.** Animating `width`, `height`, `top`, or `box-shadow` forces layout/paint and destroys scroll performance on the mid-range phones our audience uses.
3. **Scroll-reveal is subtle:** 16px translate, 250ms, once, never re-triggering. Elements that re-animate on every scroll pass are nauseating.
4. **Nothing important is animation-gated.** Content is in the DOM and readable even if JS fails; animation only affects presentation.
5. **No page-load spinner-and-reveal choreography.** It adds perceived latency to look impressive. It is the most common self-inflicted performance wound on club websites.

### 6.9 Iconography

**Lucide React.** Consistent 24px grid, 1.5px stroke, tree-shakeable, MIT licensed. Material Symbols is the more on-brand choice but ships a heavier variable font and a clumsier React API. Consistency of one set matters more than brand fidelity of the set.

Rules: 24px default, `1.5` stroke, `currentColor` fill, `aria-hidden="true"` when decorative, and a `<span className="sr-only">` label when an icon is the only content of a button.

### 6.10 Component inventory (v1)

**Primitives (`components/ui/`)** — Button, IconButton, Link, Card, Badge, Chip, Avatar, AvatarGroup, Input, Textarea, Select, Checkbox, Radio, Switch, Dialog, Sheet, Popover, Tooltip, Tabs, Accordion, Skeleton, Spinner, Toast, Separator, ScrollArea, AspectRatio, Table, Pagination, Breadcrumb.

**Layout (`components/layout/`)** — Container, Section, Grid, Stack, SiteHeader, SiteFooter, MobileNav, ThemeToggle, SkipLink.

**Patterns (`components/patterns/`)** — PageHeader, SectionHeader, CtaBand, StatGrid, EmptyState, ErrorState, ImageMosaic, LogoWall, TestimonialCard, SocialLinks, ShareButtons.

**Motion (`components/motion/`)** — Reveal, StaggerGroup, Marquee, CountUp, AnimatedGradient.

Every primitive ships with: all interaction states (default/hover/active/focus-visible/disabled/loading), keyboard support, dark mode, RTL-safe logical properties (`ms-`/`me-` not `ml-`/`mr-`), and a Storybook story.

### 6.11 Accessibility — the non-negotiable baseline

**Target: WCAG 2.2 Level AA.** Enforced in CI, not aspired to in a doc.

- Contrast ≥ 4.5:1 body, ≥ 3:1 large text and UI boundaries. **Automated check in CI.**
- Every interactive element is keyboard-reachable with a visible `:focus-visible` ring. **Never `outline: none` without a replacement** — this is grounds for PR rejection.
- Semantic HTML first: `<button>` for actions, `<a>` for navigation. A `<div onClick>` is a bug.
- One `<h1>` per page; heading levels never skip.
- All images carry meaningful `alt`, or `alt=""` if decorative. "image1.png" as alt text fails review.
- Forms: every input has a `<label>`; errors are announced via `aria-live` and are never conveyed by color alone.
- Skip-to-content link as the first focusable element.
- Touch targets ≥ 44×44px.
- Dialogs trap focus, close on `Esc`, and restore focus to the trigger — this is why we use Radix rather than hand-rolling.
- Video content has captions. If we post recordings without captions, we have excluded deaf students from our community.
- `@axe-core/playwright` runs on every route in CI; **new violations fail the build.**

> ### Critical Review — Design System
>
> **Possible problems.** A 30-component library is a lot for students to build before any page exists. There is a real risk of spending the whole semester on buttons.
> **Mitigation.** Milestone 3 ships a _minimum viable set_ — Button, Card, Container, Section, Badge, Input, Dialog, Skeleton — and nothing else. The rest are built on demand, by the feature pod that needs them, promoted into `ui/` only on second use. **Rule of three: extract to shared on the third usage, not the first.**
> **Risks.** (a) _Token drift_ — a contributor hardcodes `#4285F4`. Mitigation: an ESLint rule banning hex literals in `.tsx`, plus Tailwind configured so only token classes exist. (b) _Dark mode rot_ — nobody tests it. Mitigation: Playwright screenshots both themes on every PR. (c) _The yellow trap_ — someone will eventually put yellow text on white. Mitigation: the automated contrast check, and this document.
> **Future improvements.** Publish tokens as a `@gdgpce/tokens` package if a second chapter property (hackathon microsite) appears. Add Figma variable sync. Consider a visual regression tool (Chromatic) once the component count exceeds ~25.
> **Best practices.** Tokens are frozen at the end of Milestone 2 and change only by explicit RFC. A design system that changes weekly is not a system — it is a mood. Nothing blocks ten developers more effectively than a base color that keeps moving.

---

## 7. Project Structure

### 7.1 Folder structure

```
gdgpce/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                    Typecheck · lint · test · build — every PR
│   │   ├── lighthouse.yml            Performance budget enforcement on preview URL
│   │   ├── a11y.yml                  axe-core across all routes
│   │   └── stale-content.yml         Monthly: opens an issue if events go stale
│   ├── ISSUE_TEMPLATE/               bug.yml · feature.yml · content.yml · design.yml
│   ├── PULL_REQUEST_TEMPLATE.md      Checklist: a11y, responsive, dark mode, screenshots
│   ├── CODEOWNERS                    ★ the mechanism that makes 10 devs safe
│   └── dependabot.yml
│
├── docs/
│   ├── architecture/                 This document + ADRs
│   │   └── adr/0001-*.md             Architecture Decision Records
│   ├── design/                       Token reference, Figma links, brand rules
│   ├── onboarding/                   "Your first PR in 20 minutes"
│   └── runbooks/                     Deploy, rollback, domain, committee handover
│
├── public/
│   ├── images/{events,team,brand,og}/
│   ├── docs/sponsorship-deck.pdf
│   ├── fonts/                        Self-hosted, subset
│   └── favicon.ico · manifest.webmanifest
│
├── src/
│   ├── app/                          ROUTING ONLY — no business logic lives here
│   │   ├── (marketing)/              Route group: public marketing pages
│   │   │   ├── page.tsx              /
│   │   │   ├── about/page.tsx
│   │   │   ├── team/page.tsx
│   │   │   ├── faq/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   └── join/page.tsx
│   │   ├── (community)/              Route group: content-driven pages
│   │   │   ├── events/
│   │   │   │   ├── page.tsx          /events
│   │   │   │   ├── loading.tsx
│   │   │   │   └── [slug]/
│   │   │   │       ├── page.tsx      /events/[slug]
│   │   │   │       ├── opengraph-image.tsx   ← per-event social card
│   │   │   │       └── register/page.tsx
│   │   │   ├── blog/                 [M6]
│   │   │   └── gallery/              [M5]
│   │   ├── (legal)/                  privacy · code-of-conduct
│   │   ├── (dashboard)/              [Post-M7] auth-gated — folder reserved now
│   │   ├── api/                      [M6] route handlers
│   │   ├── layout.tsx                Root shell: fonts, providers, header, footer
│   │   ├── error.tsx · not-found.tsx · global-error.tsx
│   │   ├── sitemap.ts · robots.ts    Generated from content
│   │   └── opengraph-image.tsx       Default social card
│   │
│   ├── components/                   GENERIC. Zero domain knowledge. DS pod owns.
│   │   ├── ui/                       Primitives (button, card, dialog, …)
│   │   ├── layout/                   Container, Section, Header, Footer, MobileNav
│   │   ├── patterns/                 Composed but domain-agnostic (CtaBand, StatGrid)
│   │   └── motion/                   Reveal, Stagger, Marquee, CountUp
│   │
│   ├── features/                     DOMAIN. One folder per feature. Pods own these.
│   │   ├── home/
│   │   │   └── components/hero.tsx · next-event-slot.tsx · stats-band.tsx …
│   │   ├── events/
│   │   │   ├── components/event-card.tsx · event-filters.tsx · event-hero.tsx
│   │   │   ├── lib/get-events.ts     ★ data-access seam — swap MDX→API here
│   │   │   ├── lib/event-status.ts
│   │   │   └── schema.ts             Zod source of truth
│   │   ├── team/ · faq/ · contact/ · gallery/[M5] · rsvp/[M6]
│   │
│   ├── content/                      CONTENT AS DATA — non-devs edit here safely
│   │   ├── events/*.mdx
│   │   ├── team/2025-26.ts
│   │   ├── faq/general.ts
│   │   ├── sponsors/index.ts
│   │   └── schemas.ts                Shared Zod schemas
│   │
│   ├── lib/                          Cross-cutting, framework-adjacent
│   │   ├── content/                  MDX loading, validation, caching
│   │   ├── seo/metadata.ts · json-ld.ts
│   │   ├── analytics/                Provider-agnostic event tracking
│   │   ├── utils/cn.ts · format-date.ts · slugify.ts
│   │   └── constants.ts
│   │
│   ├── config/                       Single source of truth for site-level config
│   │   ├── site.ts                   Name, URL, socials, contact, default SEO
│   │   ├── navigation.ts             Header + footer links  (append-only)
│   │   └── flags.ts                  Feature flags — ship routes dark
│   │
│   ├── hooks/                        use-media-query · use-scroll-lock · use-theme
│   ├── styles/
│   │   ├── globals.css
│   │   └── tokens.css                ★ ALL design tokens. Frozen after M2.
│   └── types/                        Global ambient types only
│
├── tests/
│   ├── e2e/                          Playwright
│   └── a11y/                         axe-core sweeps
│
├── .env.example                      Documented; real .env never committed
├── CONTRIBUTING.md · CODE_OF_CONDUCT.md · LICENSE · README.md · SECURITY.md
└── next.config.ts · tailwind.config.ts · tsconfig.json · eslint.config.mjs
```

### 7.2 The single most important structural rule

```
components/  →  generic, reusable, zero domain knowledge   →  owned by Design System pod
features/    →  domain-specific, page-facing               →  owned by feature pods
app/         →  routing and composition only               →  thin by design
content/     →  data, no code                              →  owned by content team
```

**Why this specific split makes ten concurrent developers work:**

- Feature pods work inside `features/<their-feature>/` and touch **nothing** another pod owns. Two pods can ship in the same hour with zero overlap.
- `components/ui/` is a small, review-gated surface. Changes there require a CODEOWNERS approval because they affect everyone. Everywhere else, review is fast.
- `app/` files are thin — typically fetch data, set metadata, compose feature components. Thin files rarely conflict.
- Content contributors never open a `.tsx` file. A design-focused member can add an event without touching React at all — this dramatically widens who can contribute.

**Anti-pattern this structure kills:** the `src/components/` mega-folder with 80 flat files, where every developer edits the same directory, nobody knows what is reusable, and every rename is a 40-file diff.

### 7.3 Naming conventions

| Thing              | Convention                          | Example                                 |
| ------------------ | ----------------------------------- | --------------------------------------- |
| Files & folders    | `kebab-case`                        | `event-card.tsx`, `next-event-slot.tsx` |
| React components   | `PascalCase`                        | `export function EventCard()`           |
| Hooks              | `use-*.ts` / `useThing`             | `use-media-query.ts`                    |
| Types & interfaces | `PascalCase`, no `I` prefix         | `type Event`, not `IEvent`              |
| Constants          | `SCREAMING_SNAKE_CASE`              | `MAX_EVENTS_PER_PAGE`                   |
| Booleans           | `is/has/should/can` prefix          | `isUpcoming`, `hasRecording`            |
| Event handlers     | `handle*` (internal) / `on*` (prop) | `handleSubmit`, `onSelect`              |
| Zod schemas        | `*Schema`                           | `eventSchema`                           |
| Test files         | `*.test.ts` / `*.spec.ts`           | `event-status.test.ts`                  |

**Why kebab-case files?** macOS and Windows are case-insensitive; Linux CI is not. `EventCard.tsx` vs `eventCard.tsx` produces builds that pass locally and fail in CI — a genuinely painful class of bug for a student team. Kebab-case sidesteps it entirely.

### 7.4 Import conventions

```ts
// 1. React / Next
import { Suspense } from 'react';
import Image from 'next/image';
// 2. External packages
import { motion } from 'motion/react';
// 3. Internal — absolute, @/ alias, ordered by layer
import { Button } from '@/components/ui/button';
import { Section } from '@/components/layout/section';
import { getUpcomingEvents } from '@/features/events/lib/get-events';
import { cn } from '@/lib/utils/cn';
import { siteConfig } from '@/config/site';
// 4. Relative — only within the same feature folder
import { EventCardSkeleton } from './event-card-skeleton';
// 5. Types last
import type { Event } from '@/features/events/schema';
```

Enforced automatically by `eslint-plugin-import` + `prettier-plugin-organize-imports`. **Nobody argues about import order in review, ever** — the machine decides.

**Rules:**

- **Absolute `@/` for anything crossing a folder boundary.** `../../../lib/utils` breaks on every file move and is unreadable in a diff.
- **Relative only within a feature.** Signals cohesion and makes the folder portable.
- **No barrel files.** No `index.ts` re-exports. They are (a) a merge conflict on every new component, (b) a tree-shaking hazard that inflates the bundle, and (c) a source of circular imports that produce baffling runtime errors. Import from the actual file path.
- **Layer rule (enforced by `eslint-plugin-boundaries`):** `components/` may **never** import from `features/` or `content/`. Dependencies point one way only. A violation of this is what turns a component library into spaghetti.

> ### Critical Review — Project Structure
>
> **Possible problems.** The `components/` vs `features/` boundary requires judgment, and juniors will guess wrong.
> **Mitigation.** A concrete heuristic in `CONTRIBUTING.md`: _"Would a completely different website use this component unchanged? If yes → `components/`. If it mentions 'event', 'team', or 'sponsor' → `features/`."_ Plus the rule of three.
> **Risks.** (a) `lib/utils/` becomes a junk drawer — mitigate by requiring one file per utility and a test. (b) Over-abstraction: someone builds a `<GenericSection>` with 14 props. Duplication is cheaper than the wrong abstraction; say so in review. (c) `features/` folders drift in internal structure — mitigate with a `plop`/`hygen` generator so `npm run gen:feature` scaffolds the canonical shape.
> **Future improvements.** If the repo passes ~300 files, consider a monorepo (Turborepo) with `apps/web` + `packages/ui`. **Do not start there** — monorepo tooling on day one is complexity with no payoff at this size, and it will confuse every new contributor.
> **Best practices.** The folder structure is documented in `ARCHITECTURE.md` and enforced by lint. Structure that is only documented is structure that decays.

---

## 8. Component Architecture

### 8.1 The four categories

**1. Primitives — `components/ui/`**
Atomic, unopinionated, zero domain knowledge, no data fetching, fully controlled by props.
_Rule:_ if it knows the word "event", it does not belong here.

**2. Layout — `components/layout/`**
Spatial structure and the persistent shell: `Container`, `Section`, `Grid`, `Stack`, `SiteHeader`, `SiteFooter`.
_Rule:_ layout components own spacing so pages never hand-set `padding`. This is what makes ten developers' pages look like one site.

**3. Feature — `features/<domain>/components/`**
Domain-aware, composed from primitives, may receive server-fetched data as props.
_Rule:_ a feature component may import from `components/` but **never** from another feature. Cross-feature reuse means the piece should be promoted to `patterns/`.

**4. Utility — `components/motion/`, providers, `hooks/`**
Behavioural wrappers with no visual identity of their own: `Reveal`, `ThemeProvider`, `AnalyticsProvider`, `SkipLink`.

### 8.2 Composition contract

```tsx
// Every primitive follows this shape.
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md font-medium ' +
    'transition-colors duration-fast ' +
    'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-focus focus-visible:ring-offset-2 ' +
    'disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-accent text-white hover:bg-accent-hover',
        secondary: 'bg-ink-100 text-ink-900 hover:bg-ink-300/60',
        outline: 'border border-ink-300 hover:bg-ink-100',
        ghost: 'hover:bg-ink-100',
      },
      size: { sm: 'h-9 px-3 text-sm', md: 'h-11 px-5', lg: 'h-12 px-7 text-lg' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean; // Radix Slot — render as <a> without duplicating styles
}
```

**Five rules every component obeys:**

1. **Extend the native element's props.** `React.ComponentProps<'button'>`. Never trap the consumer — they will need `aria-label`, `data-*`, or `onKeyDown` eventually.
2. **`className` is always accepted and merged last** via `cn()` (clsx + tailwind-merge). Consumers must be able to make local adjustments without forking the component.
3. **Variants over booleans.** `variant="danger"` scales; `isDanger + isPrimary + isGhost` produces invalid combinations and unmaintainable conditionals.
4. **`asChild` via Radix Slot** for polymorphism, instead of an `as` prop. Keeps types honest.
5. **Server Component by default.** `'use client'` is added only at the leaf that actually needs interactivity — never on a page or layout. Pushing `'use client'` up the tree silently converts the entire subtree to client rendering and is the #1 Next.js performance mistake.

### 8.3 Reuse strategy — the rule of three

1. **First use:** write it inside the feature. Local.
2. **Second use:** copy it. Duplication is fine and is cheaper than a bad abstraction.
3. **Third use:** _now_ extract it to `components/patterns/` or `components/ui/`, with a Storybook story and a CODEOWNERS review.

Premature abstraction is the most common architectural failure in student projects — a `<UniversalCard>` with 22 props that nobody can use correctly. Wait for the third instance; by then you actually know the shape of the abstraction.

### 8.4 Component tree (Home)

```
RootLayout                                        (server)
├── ThemeProvider                                 (client, context only)
├── SkipLink
├── SiteHeader                                    (server shell)
│   ├── Logo
│   ├── DesktopNav ← config/navigation.ts
│   ├── MobileNav                                 (client — Radix Sheet)
│   ├── ThemeToggle                               (client)
│   └── Button[Join] (primary)
├── main
│   └── HomePage                                  (server — fetches all content)
│       ├── Hero                                  (server)
│       │   ├── AnimatedGradient                  (client, reduced-motion aware)
│       │   └── Button ×2
│       ├── NextEventSlot                         (server — 3-way empty-state branch)
│       │   └── EventCard | RecentHighlights | ComingSoonCard
│       ├── StatsBand → StatGrid → CountUp        (client leaf only)
│       ├── DomainsSection → Grid → DomainCard ×5
│       ├── CommunityMosaic → ImageMosaic         (lazy, below fold)
│       ├── PastEventsStrip → ScrollArea → EventCard ×4
│       ├── TestimonialsSection → TestimonialCard ×3
│       ├── TeamPreview → AvatarGroup + Button
│       ├── SponsorsSection → LogoWall
│       └── CtaBand                               (peak-end)
└── SiteFooter
    ├── FooterNav ×4  ← config/navigation.ts
    ├── SocialLinks
    └── GoogleAttribution
```

Note how few client components exist: `MobileNav`, `ThemeToggle`, `AnimatedGradient`, `CountUp`. Everything else is server-rendered HTML. **That is the performance strategy, expressed as a component tree.**

> ### Critical Review — Component Architecture
>
> **Possible problems.** The server/client boundary is the hardest concept for students new to the App Router, and mistakes here are invisible until you inspect the bundle.
> **Mitigation.** A dedicated page in `docs/onboarding/` with the single rule _"`use client` goes on the smallest possible leaf"_, plus `@next/bundle-analyzer` wired into CI so an accidental 200 KB client bundle is caught in review, not in production.
> **Risks.** (a) Prop drilling through 4 levels — if it happens, the component boundaries are wrong; refactor rather than adding context. (b) Everyone builds their own button because the shared one lacked one variant — mitigate by making DS pod requests a fast, high-priority lane. A blocked contributor will always work around you. (c) Storybook rot.
> **Future improvements.** Add visual regression on the component library once past ~25 components. Consider extracting `packages/ui` only if a second property appears.
> **Best practices.** Every shared component ships with a story, all interaction states, dark mode, and a keyboard pass. "Works on my screen" is not done.

---

## 9. State Management

### 9.1 Verdict: no state management library. Not now, and possibly never.

This is a content site. Reaching for Redux/Zustand here is cargo cult engineering. Here is the honest inventory of every piece of state this site actually has:

| State                              | Where it lives                        | Why                                                                                                                                                                                |
| ---------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Event/team/FAQ data                | **Server Components**                 | Fetched at build time. Never enters a client bundle. Zero client state.                                                                                                            |
| Event filters (domain, mode, year) | **URL search params**                 | `?domain=ai&mode=online`. Shareable, bookmarkable, back-button-correct, survives refresh, and SEO-visible. A `useState` filter is strictly worse in every one of those dimensions. |
| Theme (light/dark)                 | **React Context + `localStorage`**    | Genuinely global, genuinely tiny.                                                                                                                                                  |
| Mobile nav open/closed             | **Local `useState`** in `MobileNav`   | Nobody else needs it.                                                                                                                                                              |
| Form input                         | **`useState` / React Hook Form**      | Local by definition.                                                                                                                                                               |
| Toasts                             | **Context (via the Toast primitive)** | Small, well-bounded.                                                                                                                                                               |

**Not one of these needs a store.** A global store here would add a dependency, a mental model, a boilerplate tax on every contributor, and would actively make things worse by pulling server-fetched data into the client bundle.

### 9.2 The strong opinion worth defending

> **The URL is the state container for anything a user might share, bookmark, or navigate back to.**

Filters, search queries, pagination, and open tabs belong in search params. This is the single highest-value state decision on the project. It costs nothing, and it makes "send me the link to the AI events" work correctly forever.

### 9.3 When we _will_ add state — the trigger conditions

| Milestone | Trigger                                                                                       | Tool                                     | Why that tool                                                                                                                               |
| --------- | --------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| M6        | Real API with server data, caching, revalidation                                              | **TanStack Query**                       | Purpose-built for _server_ state: caching, dedup, background refetch, optimistic updates. Redux would require hand-rolling all of it badly. |
| M6        | Auth session                                                                                  | **Auth.js (NextAuth) session context**   | Session is not app state; the auth library owns it.                                                                                         |
| Post-M7   | Admin dashboard with genuine cross-tree client state (multi-step forms, bulk selection, undo) | **Zustand** _only if the need is proven_ | ~1 KB, no boilerplate, no providers. Redux Toolkit is over-engineered for a club site.                                                      |

**Written rule:** _no state library is added without a PR that names the specific state that cannot be handled by URL, server, or local state._ "It'll scale better" is not a justification; it is how projects acquire 200 KB of unused abstraction.

> ### Critical Review — State Management
>
> **Possible problems.** A contributor who learned Redux in a course will propose it. Point them here. This section exists to end that debate once rather than in every PR.
> **Risks.** Server/client state confusion at M6 — pulling static content into TanStack Query "for consistency" would be a regression. Static content stays server-rendered; TanStack Query handles _only_ dynamic data.
> **Future improvements.** URL state gets verbose past ~4 filters; adopt `nuqs` (type-safe search-param hooks) if that happens — it keeps the URL-as-state model while removing the boilerplate.
> **Best practices.** Prefer, in order: **server state → URL state → local state → context → store.** Stop at the first one that works. Most teams start at the last and never recover.

---

## 10. Routing

### 10.1 Routing map

| Route                                 | Rendering                          | Revalidate | Notes                                                               |
| ------------------------------------- | ---------------------------------- | ---------- | ------------------------------------------------------------------- |
| `/`                                   | Static (ISR)                       | 1 h        | Next-event slot must stay fresh                                     |
| `/about`, `/faq`, `/contact`, `/join` | Static                             | —          | Rebuild on content change                                           |
| `/team`                               | Static                             | —          |                                                                     |
| `/events`                             | Static (ISR)                       | 1 h        | Filters via search params, client-side                              |
| `/events/[slug]`                      | **SSG** via `generateStaticParams` | 1 h        | Every event pre-rendered. Fastest possible for our #1 landing page. |
| `/events/[slug]/register`             | Static → Dynamic at M6             | —          |                                                                     |
| `/gallery`                            | Static                             | —          |                                                                     |
| `/blog/[slug]`                        | SSG                                | —          | M6                                                                  |
| `/api/*`                              | Dynamic                            | —          | M6                                                                  |
| `/dashboard/*`                        | Dynamic, auth-gated                | —          | Post-M7                                                             |

### 10.2 Route groups — the mechanism that makes routing scale

```
app/
├── (marketing)/     → shares a layout: standard header + footer
├── (community)/     → shares a layout: adds breadcrumbs + content-page chrome
├── (legal)/         → shares a layout: narrow measure, no CTA band
├── (dashboard)/     → [future] auth-gated layout, different nav, middleware-protected
└── api/
```

Route groups add **zero** URL segments — `(marketing)/about/page.tsx` serves `/about`. What they buy us:

1. **Distinct layouts without URL pollution.** The future admin area gets an entirely different shell without becoming `/admin-app/admin/…`.
2. **Clean ownership boundaries.** A pod owns a route group; CODEOWNERS maps directly onto it.
3. **A pre-built seam for auth.** `middleware.ts` protects `(dashboard)` by path. The seam exists today, unused.

### 10.3 Why file-based routing is the correct choice for ten developers

This is the reason Next.js beats Vite here, and it deserves stating plainly. With React Router, every new page edits the same `routes.tsx`. Ten developers adding ten pages in one week produces ten conflicts in one file — and merge-conflict resolution in a route table is exactly where a student accidentally deletes someone else's route.

With file-based routing, adding a page means **creating a new file**. Git never conflicts on file creation. This one property removes an entire category of collaboration pain.

### 10.4 Rules

- **Slugs are permanent.** Once `/events/gemini-workshop-2026` is public it never changes. Renames require a `next.config.ts` redirect. URLs shared on Instagram outlive our refactors.
- **Slugs are human-readable and dated where ambiguous** — `flutter-forward-2026`, not `event-17`.
- **Every dynamic route implements `generateStaticParams`, `generateMetadata`, `loading.tsx`, `not-found.tsx`, and `opengraph-image.tsx`.** All five, or the route is not done.
- **No route ships without metadata.** A page with the default OG card looks broken when shared on WhatsApp, which is how our audience actually shares links.

> ### Critical Review — Routing
>
> **Possible problems.** Route groups confuse newcomers — "why doesn't `(marketing)` appear in the URL?" Document it prominently in `ARCHITECTURE.md`.
> **Risks.** (a) ISR + content-in-Git means content changes need a rebuild; a Vercel deploy hook on push to `main` handles it, but the team must understand that editing an MDX file requires a merge, not just a save. (b) Slug collisions across years — mitigate by requiring a year suffix for recurring event names. (c) Someone marks a page `dynamic = 'force-dynamic'` to fix a caching confusion and silently destroys performance — flag this pattern in review.
> **Future improvements.** Add `/events/archive/[year]` when the event count exceeds ~50. Add i18n via `[locale]` route segments only if there is a real Marathi/Hindi audience need — do not build it speculatively.
> **Best practices.** Add a redirect entry _in the same PR_ as any URL change. Never break a link that exists in the wild.

---

## 11. Coding Standards

### 11.1 TypeScript

```jsonc
{
  "strict": true,
  "noUncheckedIndexedAccess": true, // array[0] is T | undefined — catches real bugs
  "noUnusedLocals": true,
  "noUnusedParameters": true,
  "noImplicitReturns": true,
  "verbatimModuleSyntax": true,
}
```

- **`any` is banned** (ESLint error). Use `unknown` + narrowing.
- **No non-null assertion `!`** except in tests. It is a lie to the compiler.
- **Infer types from Zod schemas** — `type Event = z.infer<typeof eventSchema>`. One source of truth; the type can never drift from the validator.
- **Validate all external data at the boundary.** Content files, API responses, env vars (`env.ts` with a Zod schema that fails the build on a missing variable — never `process.env.FOO!`).

### 11.2 React

- Function components only.
- **Named exports only.** Default exports rename freely across files, break refactoring tools, and produce inconsistent import names. _(Exception: Next.js requires default exports for `page.tsx`, `layout.tsx`, `error.tsx` — those are framework-mandated.)_
- Props typed with an explicit `interface`, extending the native element.
- No inline arrow functions in JSX props inside lists (re-render churn on long event grids).
- `key` is a stable ID, **never an array index**.
- Early returns over nested ternaries.
- One component per file. If a file exceeds ~200 lines, it is doing too much.

### 11.3 Hard bans (PR-blocking)

| Banned                                         | Reason                                                                           |
| ---------------------------------------------- | -------------------------------------------------------------------------------- |
| Barrel files (`index.ts` re-exports)           | Merge conflicts on every addition, defeats tree-shaking, causes circular imports |
| Hardcoded colors / spacing in `.tsx`           | Destroys the token system and dark mode                                          |
| `outline: none` without a focus replacement    | Breaks keyboard accessibility                                                    |
| `<div onClick>` for actions                    | Not keyboard-reachable, not screen-reader announced                              |
| `dangerouslySetInnerHTML` on unsanitized input | XSS                                                                              |
| Committed secrets / `.env`                     | Security                                                                         |
| `@ts-ignore`                                   | Use `@ts-expect-error` with a written justification                              |
| `console.log` in committed code                | Use the logger, or remove it                                                     |
| Unoptimized `<img>`                            | Use `next/image`. Enforced by `@next/next/no-img-element`.                       |
| Raw assets > 500 KB in `public/`               | Enforced by CI file-size check                                                   |

### 11.4 Commit convention — Conventional Commits

```
<type>(<scope>): <subject>

feat(events): add domain filter to events index
fix(header): correct mobile nav focus trap on Safari
docs(contributing): add first-PR walkthrough
style(tokens): darken accent blue to pass AA contrast
refactor(event-card): extract date formatting to lib
perf(home): lazy-load community mosaic below fold
test(event-status): cover timezone boundary cases
chore(deps): bump next to 15.2.1
```

Types: `feat · fix · docs · style · refactor · perf · test · chore · ci · revert`
Scopes: `home · events · team · faq · contact · ui · layout · motion · content · seo · a11y · ci · deps`

Enforced by **commitlint + husky**. This is not bureaucracy: it generates the changelog automatically, makes `git log` readable, and — most importantly for a student team — teaches a habit that every professional repo expects.

### 11.5 Automated quality gates

| Tool                                              | Enforces                                                        |
| ------------------------------------------------- | --------------------------------------------------------------- |
| ESLint (flat config) + `eslint-plugin-boundaries` | Layer rules, import order, React/a11y rules, hard bans          |
| Prettier + `prettier-plugin-tailwindcss`          | Formatting and class ordering — **zero style debate in review** |
| `eslint-plugin-jsx-a11y`                          | Static accessibility issues                                     |
| Husky + lint-staged                               | Pre-commit: format + lint changed files only (fast)             |
| commitlint                                        | Commit message shape                                            |
| `tsc --noEmit`                                    | Types, in CI                                                    |
| Vitest                                            | Unit tests on `lib/` and `features/*/lib/`                      |
| Playwright + axe-core                             | E2E and a11y across all routes                                  |
| Lighthouse CI                                     | Performance budget on the preview URL                           |

**Principle: automate every rule that can be automated.** Human review time is the scarcest resource on a student team; spend it on architecture and UX, never on "add a trailing comma."

> ### Critical Review — Coding Standards
>
> **Possible problems.** This is a lot of tooling for beginners. A pre-commit hook that fails cryptically will make a first-year give up and never open a second PR.
> **Mitigation.** `lint-staged` auto-fixes rather than rejecting wherever possible. Every CI failure message links to the relevant `CONTRIBUTING.md` section. Onboarding includes a "your first PR will fail lint, here's how to fix it in 30 seconds" walkthrough — normalize it rather than letting it feel like failure.
> **Risks.** Rules become theatre if reviewers wave them through under deadline. Mitigation: make them **blocking** in CI so no human judgment is involved.
> **Future improvements.** Consider Biome to replace ESLint + Prettier (10–20× faster) once it stabilizes further. Add `knip` for dead-code detection at ~M5.
> **Best practices.** Standards are enforced by machines, taught by documentation, and modelled by maintainers in their own PRs. If a maintainer bypasses a rule, the rule is dead.

---

## 12. Git Workflow

### 12.1 Branching — trunk-based with short-lived feature branches

```
main  ──●───●───●───●───●───●──▶  always deployable, always deployed
         \     /     \     /
          ●───●       ●───●        feature branches: < 3 days, < 400 lines
```

- **`main` is protected and always production.** Every merge auto-deploys to Vercel.
- **No `develop` branch.** GitFlow solves versioned release trains. We deploy continuously; a `develop` branch would just be a second `main` that drifts and creates painful periodic mega-merges.
- **Feature branches live under 3 days.** Long-lived branches are where merge hell is born. If work is bigger than 3 days, it should be split — and if it can't be split, that's a signal the task was scoped wrong.

### 12.2 Branch naming

```
<type>/<scope>-<short-description>

feat/events-filter-bar
fix/header-mobile-focus-trap
docs/contributing-guide
chore/ci-lighthouse-budget
content/event-flutter-forward-2026
```

### 12.3 Pull requests

**Rules:**

1. **PRs stay under ~400 changed lines.** Review quality collapses past that — reviewers switch from reading to skimming, which is worse than no review.
2. **Draft PR on day one of the work.** Early visibility prevents two people building the same thing.
3. **Every PR must include:** what changed and why, linked issue, screenshots _or the Vercel preview link_ for any visual change, mobile + desktop evidence, and light + dark evidence.
4. **The PR template checklist is mandatory:**
   - [ ] Keyboard navigable; visible focus states
   - [ ] Tested at 375px, 768px, 1440px
   - [ ] Light and dark mode verified
   - [ ] No hardcoded colors or spacing
   - [ ] Loading / empty / error states handled
   - [ ] Images optimized via `next/image`
   - [ ] No new console errors or warnings
   - [ ] Lighthouse ≥ 90 on the preview

### 12.4 Review policy

| Change type                                                                | Approvals | Reviewer                            |
| -------------------------------------------------------------------------- | --------- | ----------------------------------- |
| Content only (`content/**`)                                                | 1         | Any maintainer                      |
| Feature work (`features/**`)                                               | 1         | Pod lead                            |
| Shared components (`components/**`)                                        | 1         | Design System owner (CODEOWNERS)    |
| Tokens / config / CI (`styles/tokens.css`, `.github/**`, `next.config.ts`) | 2         | Architecture owner + one maintainer |
| Dependencies                                                               | 1         | Platform owner                      |

**`CODEOWNERS` is the mechanism that makes this real** — GitHub auto-requests the right reviewer, so nobody has to remember the policy.

```
# .github/CODEOWNERS
*                           @gdgpce/maintainers
/src/components/ui/         @gdgpce/design-system
/src/styles/                @gdgpce/design-system
/src/features/events/       @gdgpce/events-pod
/src/features/team/         @gdgpce/community-pod
/src/content/               @gdgpce/content-team
/.github/                   @gdgpce/platform
/next.config.ts             @gdgpce/platform
/docs/architecture/         @gdgpce/architecture
```

**Review culture (this matters more than the rules):**

- Review within **24 hours**. A stale PR queue is the fastest way to kill volunteer momentum.
- Distinguish **blocking** ("this breaks keyboard nav") from **non-blocking nit** ("consider renaming"). Prefix nits with `nit:`.
- Approve with minor comments rather than blocking on taste. Perfectionism in review drives contributors away, and a volunteer who feels blocked once often never returns.
- Every review teaches something. Explain _why_, link to docs. This is a student chapter — review is the primary teaching surface.

### 12.5 Merge policy

- **Squash and merge only.** One feature = one commit on `main`. Keeps history readable and makes `git revert` trivial.
- **Linear history; no merge commits.**
- **Required to merge:** green CI, successful preview deploy, required approvals, branch up to date with `main`.
- **Branch auto-deleted on merge.**
- **Rollback:** revert the commit → auto-redeploy. Vercel instant rollback for emergencies. Documented in `docs/runbooks/rollback.md`.

### 12.6 Preventing conflicts between ten developers

| Mechanism                                            | Effect                                                         |
| ---------------------------------------------------- | -------------------------------------------------------------- |
| File-based routing                                   | New pages are new files — Git never conflicts on creation      |
| Feature-folder ownership                             | Two pods physically cannot touch the same files                |
| No barrel files                                      | No shared `index.ts` that every addition must edit             |
| Tokens frozen after M2                               | The one truly shared file stops changing                       |
| Append-only registries (`navigation.ts`, `flags.ts`) | One entry per line → Git resolves most conflicts automatically |
| Small, short-lived PRs                               | Less drift, easier rebase                                      |
| Daily rebase onto `main`                             | Conflicts surface small and early, not large and late          |
| Issue-claim protocol                                 | Comment to claim; maintainers assign — prevents duplicate work |

> ### Critical Review — Git Workflow
>
> **Possible problems.** Students are unfamiliar with rebase, and force-pushing over a teammate's work is the classic disaster.
> **Mitigation.** `docs/onboarding/git-guide.md` with exact commands. Force-push to `main` disabled at the branch-protection level. Teach `git pull --rebase` as the default, and configure it in the repo.
> **Risks.** (a) Review bottleneck — if two maintainers own everything, the queue stalls and contributors disengage. Mitigation: at least 3 people in `@maintainers`, and a rotating "review duty" of the day. (b) The 400-line rule gets ignored during exam-week crunches; hold it anyway. (c) A giant unreviewable PR appears from an enthusiastic contributor — respond with gratitude _and_ a request to split; never merge it unread.
> **Future improvements.** Add `semantic-release` for automated changelogs once cadence justifies it. Add a merge queue if concurrency ever causes CI thrash (unlikely at this size).
> **Best practices.** Protect `main` from day one. Never commit directly to `main`, including maintainers — especially maintainers. The moment a maintainer bypasses the process, the process is over.

---

## 13. Performance, SEO & Observability

### 13.1 Performance budget (enforced in CI — the preview deploy fails if breached)

| Metric                                 | Budget              | Measured on                    |
| -------------------------------------- | ------------------- | ------------------------------ |
| LCP                                    | < 2.0 s             | Mid-tier Android, 4G throttled |
| INP                                    | < 200 ms            | "                              |
| CLS                                    | < 0.1               | "                              |
| TTFB                                   | < 400 ms            | "                              |
| JS shipped (home, gzipped)             | **< 120 KB**        | "                              |
| Lighthouse Performance                 | ≥ 90                | "                              |
| Lighthouse A11y / SEO / Best Practices | **100 / 100 / 100** | "                              |

**These are measured on a throttled mid-tier Android, not on a MacBook.** Riya is our LCP target, and the difference between those two devices is roughly 4×. A budget measured on a developer laptop is not a budget.

### 13.2 Strategy

**Rendering.** Server Components by default; static generation for everything; ISR only where freshness matters. Most pages ship **zero** application JavaScript.

**Code splitting.** Route-level automatically; component-level via `next/dynamic` for below-fold or heavy components (image mosaic, gallery lightbox, map embed). `@next/bundle-analyzer` in CI; a PR that adds > 20 KB to the client bundle must justify it in the description.

**Images.** `next/image` everywhere, AVIF then WebP, explicit `width`/`height` to reserve space (CLS = 0), `priority` on the hero only, `loading="lazy"` on everything below the fold, `sizes` set correctly, and a blur placeholder. CI rejects any raw asset over 500 KB.

**Fonts.** `next/font` self-hosted, subset to Latin, `font-display: swap`, variable fonts to avoid multiple weight files, preloaded. Zero layout shift, no third-party request.

**Third-party scripts.** Default answer: **no.** Every embed (YouTube, Maps, Instagram) is a performance and privacy tax. YouTube uses a lite facade that loads the real player only on click. Maps is a static image linking out. Analytics is cookieless.

**SEO.**

- `generateMetadata` on every route; unique title + description; canonical URLs.
- **JSON-LD structured data**: `Organization` sitewide, **`Event` on every event page** (this is what puts our workshops in Google's event rich results — the single highest-ROI SEO action available to us), `BreadcrumbList`, `FAQPage` on `/faq`, `Article` on blog posts.
- Generated `sitemap.xml` and `robots.txt` from content — never hand-maintained.
- Per-event OG images generated at build via `next/og`. Links shared to WhatsApp and Instagram render with a real card, not a grey box.
- Semantic HTML and a correct heading outline (which also serves accessibility — the two goals converge).

**Analytics — privacy-first.** Vercel Analytics or Plausible: cookieless, no consent banner needed, no personal data. Track: page views, `/join` clicks, event-page → register clicks, outbound form clicks, nav usage. **Do not** track individuals. We are a student community; setting a privacy standard is part of our credibility.

> ### Critical Review — Performance & SEO
>
> **Possible problems.** Photo-heavy sections fight the performance budget. Someone will want a 4K hero video.
> **Mitigation.** The budget is CI-enforced, so this is a conversation with a machine rather than an argument between people. Hero video: banned unless it is under 1 MB, muted, `poster`-backed, and disabled on mobile and on reduced-motion.
> **Risks.** (a) Third-party embeds creeping in one at a time until the site is slow and nobody knows which one did it — mitigate with a documented approval requirement for any new third-party script. (b) SEO neglect: without JSON-LD on events we lose free Google traffic, which is our best acquisition channel. Make it a required field in the event-page definition of done.
> **Future improvements.** Add RUM once traffic justifies it. Add a service worker for offline event pages (genuinely useful — campus Wi-Fi is unreliable and attendees check venue details on arrival).
> **Best practices.** Measure on real devices. Keep a `docs/runbooks/performance.md` with the last audit. Performance is a feature that decays silently — budget it, or lose it.

---

## 14. Documentation Structure

### 14.1 `README.md` — the shop window (target: contributor running locally in 5 minutes)

1. Banner + one-line description + live URL + status badges
2. Screenshot / preview GIF
3. About GDG on Campus PCE
4. Tech stack table (with the _why_ for each)
5. **Quick start** — prerequisites, clone, install, `.env`, run (copy-pasteable)
6. Project structure (top level only, linking to `ARCHITECTURE.md`)
7. Available scripts
8. Contributing — a short paragraph linking to `CONTRIBUTING.md`
9. Roadmap (linked to the project board)
10. Contributors (all-contributors bot — recognition is retention)
11. License · Contact · Google/GDG attribution and trademark note

### 14.2 `CONTRIBUTING.md` — the operating manual (the most load-bearing doc in the repo)

1. Welcome + code of conduct link
2. Ways to contribute (code, content, design, docs, testing) — _not everyone writes React_
3. Development setup, in detail, with common errors and their fixes
4. **Your first contribution** — good-first-issue walkthrough, start to merge
5. The issue-claim protocol
6. Branch naming and commit conventions
7. **Where does my code go?** — the `components/` vs `features/` decision tree
8. Coding standards summary (linking to the full list)
9. Component checklist (a11y, responsive, dark mode, states)
10. PR process, review expectations, response times
11. How to add content without writing code — **screenshot-led, for designers and organizers**
12. Getting help — who to ask, which channel, expected response time

### 14.3 `CODE_OF_CONDUCT.md`

Contributor Covenant 2.1, adapted: scope covers the repo _and_ club events and online spaces; named enforcement contacts (the faculty coordinator plus a student lead of a different gender than the coordinator where possible, so reporters have a real choice); a clear reporting process with confidentiality; a documented enforcement ladder. **This must be genuinely actionable, not decorative.** A CoC nobody can act on is worse than none, because it implies a protection that doesn't exist.

### 14.4 `ARCHITECTURE.md` — the technical map

1. System overview + rendering model
2. Tech stack decisions with rationale (condensed from this document)
3. Folder structure, every folder explained
4. Component architecture and the layering rules
5. Data flow: content → validation → page
6. Routing model and route groups
7. Design token system
8. Performance strategy and budgets
9. Extension points — **"where do I plug in a backend / auth / CMS?"**
10. Architecture Decision Records index (`docs/architecture/adr/`)

### 14.5 Supporting docs

`SECURITY.md` · `docs/onboarding/` (first PR, git guide, App Router primer) · `docs/runbooks/` (deploy, rollback, domain, **committee handover**) · `docs/design/` (tokens, brand rules, Figma) · `docs/architecture/adr/` (one file per significant decision).

**ADRs matter more than they look.** A one-page "why we chose X, what we rejected, what would change our mind" is what stops the next committee from re-litigating settled decisions or, worse, silently reversing them.

> ### Critical Review — Documentation
>
> **Possible problems.** Documentation rots faster than code, and nobody notices until a new contributor is blocked.
> **Mitigation.** Docs live next to code and are updated **in the same PR** as the change — a PR-template checkbox. A quarterly docs review is assigned to a named person, not to "the team."
> **Risks.** The handover runbook is the highest-stakes doc and the one most likely to be skipped. Every year, a committee graduates and takes credentials with them. Mitigation: make committee handover a Milestone 7 deliverable with a hard deadline before final-year exams, and audit it annually.
> **Future improvements.** Record a 10-minute architecture walkthrough video — students watch video far more reliably than they read markdown. Add a `docs/faq-for-contributors.md` built from real questions asked in the group chat.
> **Best practices.** Write docs for the person who joins next semester and knows nothing. Prefer copy-pasteable commands over prose. Every doc names an owner.

---

## 15. Development Roadmap

Milestones are **gated**: a milestone is not "done" until its exit criteria pass. The gates are the point — they are what prevent ten people from building pages on top of a design system that is still moving.

### Milestone 1 — Project Setup _(Week 1 · 2 devs)_

Repo under a **GitHub organization** (never a personal account), Next.js + TS scaffold, Tailwind + tokens skeleton, ESLint/Prettier/husky/commitlint, folder structure with `.gitkeep` placeholders, branch protection, CODEOWNERS, issue/PR templates, CI pipeline, Vercel connected with preview deploys, `README` + `CONTRIBUTING` v1.
**Exit:** any developer clones and runs in under 5 minutes; a trivial PR runs full CI and produces a preview URL.

### Milestone 2 — Boilerplate & Design Foundation _(Week 2 · 3 devs)_

Complete token system (light + dark), typography scale, `next/font`, root layout, `Container`/`Section`/`Grid`, `SiteHeader`/`SiteFooter`/`MobileNav`, theme toggle, SEO utilities, `error`/`not-found`/`loading` shells, Storybook, Zod content schemas, sample content, `sitemap.ts`/`robots.ts`.
**Exit:** **tokens are frozen.** Header and footer work at every breakpoint in both themes. A blank page inherits correct layout and typography with zero extra code.
**This is the most important gate in the project. Do not let page work start before it passes.**

### Milestone 3 — Shared Components _(Week 3–4 · 3–4 devs)_

The minimum viable primitive set (Button, Card, Badge, Chip, Avatar, Input, Dialog, Sheet, Tabs, Accordion, Skeleton, Toast), patterns (`PageHeader`, `SectionHeader`, `CtaBand`, `StatGrid`, `EmptyState`, `ErrorState`), motion utilities, Storybook stories, a11y sweep.
**Exit:** every component has all states, dark mode, keyboard support, and a story. Zero axe violations.

### Milestone 4 — Pages _(Week 5–7 · 6–8 devs, fully parallel)_

Home (all sections + the three-way empty state), Events index with URL-param filters, Event detail with JSON-LD and per-event OG image, Team, About, FAQ, Contact, Join, legal pages, 404/500. Real content for at least 5 past and 1 upcoming event.
**Exit:** every page complete on mobile/tablet/desktop/ultra-wide, both themes, all states, real content, Lighthouse ≥ 90.
**This is the milestone the whole architecture exists to make parallel.**

### Milestone 5 — Motion & Polish _(Week 8 · 2–3 devs)_

Scroll reveals, page transitions, micro-interactions, `CountUp`, gallery with lightbox, loading skeletons everywhere, reduced-motion audit, cross-browser and real-device pass.
**Exit:** motion adds clarity, not latency. Reduced-motion fully honoured. No layout shift.

### Milestone 6 — Backend Integration _(Week 9–11 · 3–4 devs)_

Firebase/Firestore behind the existing `features/*/lib/` data-access layer, native RSVP with capacity and waitlist, Auth.js for member login, contact form with spam protection, newsletter capture, transactional email + `.ics`, admin content operations, rate limiting, security rules.
**Exit:** RSVP works end to end; auth is secure; **no page component was rewritten** — only the data-access layer changed. _That outcome is the proof this architecture was correct._

### Milestone 7 — Deployment & Handover _(Week 12 · 2 devs)_

Custom domain + HTTPS, analytics, error monitoring (Sentry), Lighthouse CI budgets, security headers + CSP, backups, uptime monitoring, all runbooks, **committee handover documentation and credential transfer**, launch announcement.
**Exit:** production live, monitored, documented, and owned by named people with a written succession plan.

### Post-M7 backlog

Admin dashboard · certificates with public verification · blog · resource hub · full-text search (Pagefind — static, zero infra) · notifications · sponsor portal · member dashboard · i18n.

> ### Critical Review — Roadmap
>
> **Possible problems.** Twelve weeks assumes consistent student availability. Exams, placements, and festivals will destroy at least two weeks.
> **Mitigation.** Plan for ~60% capacity. Milestones 1–4 are the true MVP; **5–7 can slip without the site being unlaunchable.** Ship after M4 if needed — a live site with real content beats a perfect unlaunched one, every time.
> **Risks.** (a) **Milestone 3 expands infinitely** — students love building components. Hard-cap it at two weeks; anything not built becomes on-demand work in M4. (b) M6 is the highest-risk milestone: security rules, auth, and PII. Do not let a first-year write Firestore security rules unreviewed. (c) The bus factor: if one person holds all Vercel/Firebase/domain credentials and graduates, the site dies. Fix this in M1, not M7 — use an org account and a shared password manager from day one.
> **Future improvements.** Run 2-week sprints with a demo at the end. Demos create accountability that deadlines alone do not.
> **Best practices.** Ship M1–M2 fast and merge them before anyone starts a page. A frozen foundation is what makes M4 parallel; an unfrozen one is what makes M4 a merge disaster.

---

## 16. Team Allocation Strategy

### 16.1 Pods (assuming 8 developers)

| Pod                   | Size | Owns                                             | Deliverables                                 |
| --------------------- | ---- | ------------------------------------------------ | -------------------------------------------- |
| **Platform / DevOps** | 1    | `.github/`, config, CI/CD, Vercel, deps          | M1, M7; unblocks everyone else               |
| **Design System**     | 2    | `components/ui`, `components/layout`, `styles/`  | M2, M3; becomes an internal service after M3 |
| **Core Pages**        | 2    | `features/home`, `features/team`, About, Contact | M4                                           |
| **Events**            | 2    | `features/events`, event detail, filters, RSVP   | M4, M6 — the highest-value surface           |
| **Content & Motion**  | 1    | `content/`, `components/motion`, gallery, copy   | M4, M5                                       |

With **6 developers:** merge Content into Core Pages; the Platform owner also joins Design System.
With **10:** add a QA/A11y pod (1) and a second Events developer for M6 backend.

### 16.2 Roles beyond code

- **Architecture owner (1)** — the tiebreaker on structural decisions, reviews all token/config changes, maintains ADRs. Without a named tiebreaker, design-by-committee stalls the project.
- **Design lead (1)** — owns Figma and visual consistency; has final say on visual decisions.
- **Content lead (1)** — owns copy, photos, and event data accuracy. Often the best role for a non-programmer who wants to contribute meaningfully.
- **Review duty (rotating)** — one person per week guarantees a 24-hour review turnaround.

### 16.3 The sequencing constraint (the most important scheduling fact in this document)

```
Week 1     Platform ████
Week 2     Design System ████████         ← EVERYONE ELSE IS BLOCKED
Week 3–4   Design System ████████  |  Content pod writes copy & sources photos
                                   |  Page pods build in Storybook against real primitives
Week 5–7   ALL PODS IN PARALLEL ████████████████
```

**Weeks 1–2 are a genuine bottleneck.** Do not pretend otherwise, and do not have six people idle. Non-blocked work available during weeks 1–2: writing all page copy, collecting and optimizing event photos, building the Figma design file, drafting content MDX files, writing `CONTRIBUTING.md`, and — importantly — **learning the App Router**. Assign it explicitly.

### 16.4 Practices

- **Async-first.** Written PR discussion over meetings. Students have irreconcilable timetables.
- **One 30-minute weekly sync**, agenda posted in advance, decisions written into ADRs. Never a status round-robin — that information belongs on the project board.
- **Pair juniors with seniors on their first two PRs.** The highest-return investment available; it converts a nervous first-year into a self-sufficient contributor in two weeks.
- **Public credit.** All-contributors bot, names on the site, LinkedIn recommendations for consistent contributors. This is a volunteer project; recognition _is_ the compensation, and treating it casually is the most common reason student projects lose people.

> ### Critical Review — Team Allocation
>
> **Possible problems.** Student availability is unpredictable; someone will disappear for three weeks without warning.
> **Mitigation.** No single-person dependencies on the critical path. Every pod has at least 2 people or a documented backup. Work in the open so anyone can pick up a stalled task.
> **Risks.** (a) The strongest developer does 70% of the work — feels efficient, guarantees the project dies on graduation. Mitigation: explicitly assign that person to review and mentor, not to implement. (b) Design System pod becomes a bottleneck at M4 — mitigate with a fast-lane label for component requests and permission to build locally and promote later. (c) Skill mismatch: assigning Firebase security rules to a first-year is unfair to them and unsafe for users.
> **Future improvements.** Formal mentorship pairing each semester. Maintain a `good-first-issue` backlog of 10+ items at all times — an empty backlog turns an enthusiastic newcomer away permanently.
> **Best practices.** Ownership beats assignment. A pod that _owns_ a surface takes care of it; a person handed a ticket does the minimum.

---

## 17. Future Scalability

### 17.1 The seams left open today

Each future feature has a specific, deliberate insertion point that already exists in the M1 boilerplate:

| Future feature              | Seam that already exists                                                         | Refactor required                       |
| --------------------------- | -------------------------------------------------------------------------------- | --------------------------------------- |
| **CMS or database backend** | `features/*/lib/get-*.ts` — pages never touch storage directly                   | **None.** Rewrite one file per feature. |
| **RSVP**                    | `/events/[slug]/register` route + `rsvpEnabled` schema field                     | None — fill in the route.               |
| **Authentication**          | `(dashboard)` route group + `middleware.ts` + `AuthProvider` slot in root layout | None.                                   |
| **Admin dashboard**         | `(dashboard)` route group with its own layout                                    | None.                                   |
| **Blog**                    | `content/posts/` + `Post` schema + `(community)/blog`                            | None.                                   |
| **Gallery**                 | `Event.gallery[]` already in the schema                                          | None.                                   |
| **Certificates**            | `Event.certificateTemplate` + `/verify/[id]`                                     | Add a route.                            |
| **Newsletter**              | Footer capture component + `lib/analytics` pattern                               | None.                                   |
| **Analytics**               | `lib/analytics/` provider-agnostic wrapper                                       | Swap the provider.                      |
| **Sponsor portal**          | `Sponsor` schema + `/sponsors`                                                   | Add auth.                               |
| **Search**                  | Static content is fully indexable                                                | Add Pagefind — build-time, zero infra.  |
| **Notifications**           | PWA manifest already present                                                     | Add a service worker.                   |
| **i18n**                    | Route groups tolerate a `[locale]` segment                                       | Moderate; deliberately deferred.        |

**The load-bearing idea:** every page reads data through `features/<domain>/lib/get-*.ts`. Today those functions read MDX from disk. Tomorrow they call Firestore. **Not one page component changes.** That single indirection is the highest-value architectural decision in this document, and it costs one extra file per feature today.

### 17.2 Scale limits and when they bite

| Dimension       | Current headroom                     | Breaks at                       | Then do this                            |
| --------------- | ------------------------------------ | ------------------------------- | --------------------------------------- |
| Events          | Hundreds (build-time)                | ~500 events (slow builds)       | Move to on-demand ISR                   |
| Traffic         | Effectively unlimited (static + CDN) | —                               | —                                       |
| Contributors    | ~15 concurrent                       | ~20 (review bottleneck)         | More CODEOWNERS, merge queue            |
| Content editors | Devs + anyone comfortable with a PR  | Non-technical editors demand it | Headless CMS behind the same data layer |
| Build time      | < 2 min                              | > 10 min                        | Turborepo remote caching                |

### 17.3 Anti-scalability decisions we are making on purpose

Some deliberately "unscalable" choices, because premature scaling is its own failure mode:

- **No monorepo.** One app; a monorepo is complexity with zero payoff at this size and would confuse every new contributor.
- **No microservices.** Absurd at this scale.
- **No custom CMS.** Building one is a two-semester project that would consume the whole club.
- **No GraphQL.** No client-side data fetching to justify it.
- **No Docker for local dev.** `npm install && npm run dev` must be the entire setup. Every extra step loses contributors.

**Principle: build for 10× the current scale, not 1000×.** Ten times is prudent; a thousand times is procrastination dressed as engineering.

> ### Critical Review — Scalability
>
> **Possible problems.** The data-access seam only holds if contributors actually use it. One page that reads MDX directly breaks the abstraction and nobody notices until M6.
> **Mitigation.** ESLint `no-restricted-imports` blocks importing from `content/` anywhere except `features/*/lib/`. **Enforce the seam with lint, not with hope.**
> **Risks.** (a) Reserved-but-empty folders confuse newcomers — every one carries a `README.md` explaining what it is for and when it activates. (b) Speculative schema fields become clutter — review and prune annually. (c) The seam gets bypassed under M6 deadline pressure, which is exactly when it matters most.
> **Future improvements.** Write the ADR for the backend decision _before_ M6 starts, not during it.
> **Best practices.** Leave seams, not implementations. An empty folder with a README costs nothing; a half-built abstraction costs a rewrite.

---

## 18. Professional Recommendations

The fifteen things I would tell the founding team if I could only say fifteen things.

1. **Own the repo as a GitHub organization, never a personal account.** This is the single most common way college club projects die: the founder graduates, the repo goes with them. Do it in the first hour. The same applies to the domain, the Vercel project, and every credential — organization accounts and a shared password manager, from day one.

2. **Freeze the design tokens at the end of Milestone 2 and mean it.** Nothing blocks ten developers more effectively than a base color that keeps moving. Changes after M2 require an RFC.

3. **Ship Milestone 4 and launch.** A live site with real content and no animations beats a perfect unlaunched site infinitely. Motion and polish are M5 for a reason. Perfectionism has killed more student projects than incompetence.

4. **Content is harder than code, and you have not budgeted for it.** Every team underestimates this. Real photos, real copy, real bios, real event write-ups — start collecting in week 1, in parallel with M1. Lorem ipsum in a preview deploy is fine; lorem ipsum in production is a broken promise to your users.

5. **Optimize for the contributor experience, not for the architecture diagram.** If a first-year cannot make a meaningful PR in week one, the architecture has failed regardless of how elegant it is. Measure this: time from "wants to contribute" to "first merged PR." If it exceeds a week, fix the docs, not the code.

6. **Accessibility is not a phase.** Retrofitting it costs 5–10× more than building it in. Every component ships accessible or does not ship. Your community includes people who use screen readers and keyboards; building otherwise is a statement about who is welcome.

7. **Do not use Google Sans unless your chapter is licensed for it.** It is proprietary. Many chapter sites use it illegitimately. Use Inter Tight and be professional about it — and put the reason in an ADR so nobody re-litigates it.

8. **Use the four brand colors as accents, never as the canvas.** The tell of an amateur GDG site is four primary colors everywhere. Google's own products are overwhelmingly neutral. Restraint reads as professional.

9. **Design the empty state before the happy path.** "No upcoming events" is what your homepage shows for most of the year. That state deserves more design attention than the one you will demo.

10. **JSON-LD `Event` structured data on every event page.** It is thirty lines and it puts your workshops in Google's event rich results. It is the single highest-ROI hour of work in this entire document.

11. **Enforce every rule you can with a machine.** Human review time is your scarcest resource. Spend it on architecture and UX, never on formatting. Any rule enforced only by a document is a rule that dies within a semester.

12. **Keep PRs under 400 lines and review within 24 hours.** These two numbers determine whether volunteers stay engaged. A PR sitting unreviewed for a week is how you lose a contributor permanently.

13. **Write the handover runbook before you need it.** Credentials, domain registrar, Vercel, Firebase, analytics, social accounts, the "who to call" list. Make it a Milestone 7 deliverable with a real deadline, and audit it every year during committee transition.

14. **Instrument from day one, and let data settle arguments.** Three numbers — hero scroll rate, `/join` click rate, event-page register rate — will resolve more design debates than any amount of opinion. Without them, the loudest person wins.

15. **This document is a living artifact, not a monument.** When reality disagrees with it, reality is right — update the document, write an ADR, and move on. An architecture document that is never revised is one that is never read.

---

## Appendix A — Final Deliverables Index

| #   | Deliverable                  | Section |
| --- | ---------------------------- | ------- |
| 1   | Complete Website Sitemap     | §2      |
| 2   | User Flow                    | §4      |
| 3   | Information Architecture     | §3      |
| 4   | UX Strategy                  | §5      |
| 5   | Folder Structure             | §7      |
| 6   | Component Tree               | §8.4    |
| 7   | Routing Map                  | §10     |
| 8   | Design System                | §6      |
| 9   | Git Workflow                 | §12     |
| 10  | Coding Standards             | §11     |
| 11  | Documentation Structure      | §14     |
| 12  | Development Roadmap          | §15     |
| 13  | Team Allocation Strategy     | §16     |
| 14  | Future Scalability Plan      | §17     |
| 15  | Professional Recommendations | §18     |

## Appendix B — Open Questions for the Committee

These require decisions from the chapter, not from engineering:

1. **Domain name** — `gdgpce.dev`? `gdgpce.tech`? Purchase under the organization, never a personal card.
2. **Is the official GDG brand kit (including licensed webfonts) available to this chapter?** Determines the typography stack in §6.3.
3. **Registration platform** — the official GDG community platform, or self-hosted RSVP at M6? Affects §4.2.
4. **Faculty coordinator name and contact** for the About page and the Code of Conduct enforcement contacts.
5. **Photo consent** — is there a written policy for publishing student photographs? Required before the gallery ships.
6. **Committee term dates** — drives the `term` field and the annual rollover process.

---

_Prepared as the founding architecture for GDG on Campus — Pillai College of Engineering._
_Amend it freely; just write down why._
