# Your first pull request, in about 20 minutes

This walks through a real change from clone to merge. Follow it literally the first time.

## 1. Get it running (5 minutes)

```bash
git clone https://github.com/The-4Script/gdgpce.git
```

```bash
cd gdgpce && npm install && cp .env.example .env.local && npm run dev
```

Open http://localhost:3000. If you see the site, you are set up. There is no database, no API key,
and no Docker — if a step asks you for one, something is wrong; ask in the group.

## 2. Claim an issue (2 minutes)

Go to [`good first issue`](https://github.com/The-4Script/gdgpce/labels/good%20first%20issue) and
comment: _"I'd like to take this."_ A maintainer assigns it to you.

**Do not skip this.** It is the only thing preventing two people from building the same component
on the same evening.

## 3. Branch (1 minute)

```bash
git checkout main && git pull --rebase && git checkout -b fix/faq-spacing
```

Name it `<type>/<area>-<what>`: `feat/`, `fix/`, `docs/`, `chore/`, or `content/`.

## 4. Make the change

Two rules that cover most first PRs:

**No hardcoded values.** Use tokens.

```tsx
<div className="mt-[13px] text-[#4285F4]">   {/* ❌ */}
<div className="mt-3 text-accent">           {/* ✅ */}
```

**Never add `'use client'` to a page.** Push it down to the smallest component that actually needs
interactivity. Adding it to a page silently converts the entire tree below it to client rendering.

## 5. Check your work (2 minutes)

```bash
npm run verify
```

This runs typecheck, lint, format check, and tests — the same things CI runs. Running it locally
saves you a round trip.

Then look at the change yourself:

- Resize the browser to 375px wide. Does anything overflow?
- Toggle dark mode. Still readable?
- Put your mouse away and press `Tab` repeatedly. Can you reach everything? Can you see where you
  are?

## 6. Commit

```bash
git add -A && git commit -m "fix(faq): correct spacing between accordion items"
```

Format is `type(scope): lowercase description`. The commit hook enforces it — if it rejects your
message, read what it says and try again. Everyone hits this at least once.

## 7. Push and open the PR

```bash
git push -u origin fix/faq-spacing
```

Open the PR on GitHub and fill in the template. **Attach screenshots for anything visual** — mobile
and desktop, light and dark. This is the single biggest thing you can do to get reviewed quickly.

## 8. CI will probably fail. That's normal.

It happens to maintainers too. Read the failure, fix it, push again — the PR updates automatically.

Common ones:

| Failure                      | Fix                                                                      |
| ---------------------------- | ------------------------------------------------------------------------ |
| `format:check` failed        | `npm run format`                                                         |
| Lint: import order           | `npm run lint:fix`                                                       |
| Lint: "Named exports only"   | Change `export default function X` to `export function X`                |
| Lint: "import is restricted" | You imported content directly. Use a `features/*/lib/get-*.ts` function. |
| Type error on an array index | `noUncheckedIndexedAccess` — `array[0]` can be `undefined`. Handle it.   |

## 9. Review

A reviewer responds within 24 hours. If it has been longer, ping in the group — that is our failure,
not your impatience.

Comments starting with `nit:` are preferences, not blockers. Everything else, address or push back
on — "I did it this way because…" is a completely legitimate response, and reviewers are sometimes
wrong.

## 10. Merge

Once approved with green CI, a maintainer squashes and merges. Your change is live on the production
site within about two minutes.

That's it. You have contributed to an open-source project. Put it on your CV — it counts.

---

**Stuck at any step?** Comment on the issue. Asking early is a strength; nobody here thinks less of
someone for asking how something works.
