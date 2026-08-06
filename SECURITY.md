# Security Policy

## Reporting a vulnerability

**Do not open a public issue for a security problem.**

Report it privately using [GitHub Security Advisories](https://github.com/The-4Script/gdgpce/security/advisories/new),
or email **gdg@mes.ac.in** with `SECURITY` in the subject line.

Please include: what you found, how to reproduce it, and what an attacker could do with it.

**What to expect:** acknowledgement within 72 hours, an assessment within a week, and credit in the
fix (unless you would rather stay anonymous). We are a student project — we will not be fast, but we
will be honest with you about timelines.

We will not pursue any action against someone who reports a vulnerability in good faith and does not
access or modify data beyond what is needed to demonstrate the issue.

## Current attack surface

The site is **fully static** as of Milestone 2. There is no database, no authentication, no user
input, and no server-side processing. The realistic risk today is limited to dependency
vulnerabilities and repository access.

This changes at **Milestone 6**, when RSVP, authentication, and API routes land. This document must
be revisited before that work merges.

## Rules for contributors

1. **Never commit secrets.** `.env` and `.env.local` are gitignored. If you commit a secret,
   rotating it is mandatory — deleting the commit is not sufficient, because it is already in the
   push history and in every clone.
2. **All secrets go through `src/lib/env.ts`,** validated by Zod. Never `process.env.FOO!` inline.
3. **Validate every external input with Zod at the boundary.** This includes content files, which
   is why a malformed event fails the build.
4. **`dangerouslySetInnerHTML` is banned** except for JSON-LD generated from our own build-time
   content (`src/lib/seo/json-ld.ts`). Never on anything a user could influence.
5. **Rate-limit any endpoint that writes** (M6 onward). A public unrate-limited POST will be abused.
6. **Never log personal data.** Names and email addresses do not belong in application logs.

## Repository and account security

These are the controls that actually matter for a student project, where the highest realistic risk
is a compromised or abandoned account:

- [ ] The repository is owned by a GitHub **organisation**, never a personal account
- [ ] `main` is protected: no direct pushes, no force pushes, required reviews
- [ ] Every maintainer has **two-factor authentication** enabled
- [ ] Deployment, domain, and analytics credentials live in a **shared password manager**, not in
      one person's notes
- [ ] Access is **reviewed and revoked** during the annual committee handover — see
      `docs/runbooks/handover.md`

> The most likely security incident this project will ever have is a graduated member's account
> still holding production access. Treat the handover runbook as a security control.

## Dependencies

Dependabot opens weekly PRs (`.github/dependabot.yml`). Security updates take priority over feature
work. Major version bumps require a human decision, not an automatic merge.
