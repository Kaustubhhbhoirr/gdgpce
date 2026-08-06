# Committee handover runbook

> **This is the most important document in the repository.**
>
> Every year a committee graduates and takes credentials with them. That — not a bug, not a design
> flaw — is what kills college club websites. The site stops being deployable, nobody can renew the
> domain, and eighteen months of work goes offline.
>
> **Owner:** outgoing technical lead. **Deadline:** before final-year exams, no exceptions.

## The rule

**Nothing critical may be owned by a personal account.** Not the repository, not the domain, not the
hosting, not the analytics, not the social media. If a single person leaving can take the site down,
the handover has failed regardless of how complete the checklist looks.

---

## Asset register

Fill this in and keep it current. It is the actual deliverable.

| Asset                | Owner account         | Where credentials live | Renewal date | Handed over |
| -------------------- | --------------------- | ---------------------- | ------------ | ----------- |
| GitHub organisation  | `The-4Script` (org)   | Password manager       | —            | ☐           |
| Domain registrar     | _TBD_                 | Password manager       | _TBD_        | ☐           |
| Vercel project       | Org account           | Password manager       | —            | ☐           |
| Analytics            | _TBD_                 | Password manager       | —            | ☐           |
| Email (`gdg@…`)      | College IT            | College IT             | —            | ☐           |
| Conduct email        | _TBD_                 | Password manager       | —            | ☐           |
| Instagram            | Shared                | Password manager       | —            | ☐           |
| LinkedIn page        | Shared                | Password manager       | —            | ☐           |
| Figma                | Org account           | Password manager       | —            | ☐           |
| GDG chapter platform | Google, via organiser | Google                 | Annual       | ☐           |

**Credentials live in one shared password manager** (Bitwarden or 1Password free tier). Never in
WhatsApp, never in a Google Doc, never in someone's notes app.

---

## Handover checklist

### 1. Access (do this first — it is the part that actually matters)

- [ ] New committee added to the GitHub organisation with correct team membership
- [ ] New technical lead has **Owner** on the organisation
- [ ] `CODEOWNERS` updated with new team members
- [ ] New leads added to Vercel, analytics, and the domain registrar
- [ ] Password manager vault shared with the new committee
- [ ] **Two-factor authentication verified on every new maintainer account**
- [ ] Graduating members **removed** from all of the above

> That last line is the one people skip. A graduated member retaining production access is the most
> likely security incident this project will ever have. See `SECURITY.md`.

### 2. Content rollover

- [ ] Create `src/content/team/<new-term>.ts` for the incoming committee
- [ ] Set `isAlumni: true` on the outgoing term
- [ ] Register the new term file in `src/features/team/lib/get-team.ts`
- [ ] Update `siteConfig.contact` if the coordinator or email changed
- [ ] Update the Code of Conduct enforcement contacts
- [ ] Verify `/team` and `/team/alumni` render correctly

### 3. Knowledge transfer

- [ ] New technical lead has deployed a change to production themselves, unaided
- [ ] New lead has walked through a rollback on a preview deploy
- [ ] Architecture walkthrough completed — [FOUNDING-ARCHITECTURE.md](../architecture/FOUNDING-ARCHITECTURE.md)
- [ ] Open issues triaged; anything stale is closed
- [ ] `good first issue` backlog stocked with **at least 10 items**

> An empty `good first issue` backlog turns an enthusiastic newcomer away permanently. Restocking it
> is a handover task, not a nice-to-have.

### 4. Verify

- [ ] Production site loads
- [ ] A test PR from a _new_ committee member gets a preview deploy and can be merged
- [ ] Domain renewal reminder set with someone who will still be here
- [ ] Outgoing lead is available for questions for one month after handover

---

## Annual audit

Even without a handover, once a year:

- [ ] Who has organisation access? Remove anyone no longer active.
- [ ] Is every credential in the password manager, and does it still work?
- [ ] Is the domain renewal date known, and is the payment method still valid?
- [ ] Does the asset register above match reality?
- [ ] Are the Code of Conduct contacts still real people who still read that inbox?

---

## If the handover was not done

If you are reading this because you inherited a site nobody can deploy:

1. **GitHub** — ask the org owner to add you. If nobody has Owner, GitHub Support can help with
   documented institutional backing from the college.
2. **Vercel** — you can redeploy from a fork to a new Vercel project in about ten minutes. The site
   is static; nothing is lost but the URL.
3. **Domain** — the hardest one. If it lapsed, it may be gone. Register a new one, redirect what you
   can, and accept the lost search ranking.
4. **Then do this handover properly**, so the next committee does not repeat it.

The code is recoverable. The accounts are what you actually lose.
