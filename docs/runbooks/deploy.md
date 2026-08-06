# Deploy and rollback runbook

## How deployment works

There is no deploy button. **Merging to `main` deploys to production**, automatically, in about two
minutes.

```
PR opened      → Vercel builds a preview at a unique URL, posted on the PR
PR merged      → Vercel builds and promotes to production
```

Every PR gets a preview URL. That is the single highest-leverage review tool we have — reviewing ten
students' visual work from a diff is not realistic; reviewing it from a live URL is.

## First-time Vercel setup (M1, once)

1. Create the project under the **organisation** Vercel account, never a personal one.
2. Import `The-4Script/gdgpce`. Framework preset: Next.js. Defaults are correct.
3. Environment variables → add `NEXT_PUBLIC_SITE_URL` = the production URL, for the Production
   environment only.
4. Confirm "Automatic deployments from Git" and preview deployments are both on.
5. Merge a trivial PR and confirm both a preview and a production deploy appear.

## Rollback

### Fast — under a minute, use this in an emergency

Vercel dashboard → Deployments → find the last good one → **⋯ → Promote to Production**.

The previous build is still there, already compiled. It comes back instantly.

### Correct — do this after the fast rollback

The dashboard rollback does not change the code, so the next merge reintroduces the bug.

```bash
git checkout main && git pull --rebase
```

```bash
git revert <bad-commit-sha>
```

```bash
git push
```

`git revert` creates a new commit undoing the change. Because we squash-merge, one feature is one
commit, which makes this reliably clean.

> Order matters: **promote the good build first, fix the repository second.** Do not debug a live
> broken site.

## Checking a deploy

```bash
curl -sI https://<url> | head -1        # expect: HTTP/2 200
```

Then look at: the homepage, one event page, and the site in dark mode on a phone.

## When a build fails

The same checks run in CI on the PR, so a `main` build failure usually means something merged that
should not have. Read the Vercel build log first.

| Symptom                                  | Cause                                                               |
| ---------------------------------------- | ------------------------------------------------------------------- |
| `Invalid content in "events" at index N` | A content file violates the Zod schema. The error names the field.  |
| `Unknown identifier at revalidate`       | `export const revalidate` must be a literal number.                 |
| Type error                               | Someone bypassed CI. Fix forward or revert.                         |
| Out of memory                            | Rare at this size. Check for an accidentally committed large asset. |

## Custom domain (M7)

1. Buy the domain on the **organisation** payment method, and record it in
   [`handover.md`](handover.md).
2. Vercel → Project → Settings → Domains → add it.
3. Add the DNS records Vercel shows. Propagation takes minutes to hours.
4. Verify HTTPS is active — Vercel provisions the certificate automatically.
5. Update `NEXT_PUBLIC_SITE_URL` to the real domain and redeploy, so canonical URLs, the sitemap,
   and OG images all point at the right place.
6. **Set a renewal reminder** with someone who will still be at the college next year.

## Monitoring (M7)

- [ ] Uptime check on the homepage
- [ ] Sentry for runtime errors
- [ ] Lighthouse CI budgets (already configured in `.github/workflows/lighthouse.yml`)
- [ ] Alerts go to a **shared** address, not one person's phone
