# Git, for this project

Enough Git to contribute safely. If you already know Git, read only the two ⚠️ sections.

## Daily loop

```bash
git checkout main && git pull --rebase
```

```bash
git checkout -b feat/events-filter-bar
```

```bash
git add -A && git commit -m "feat(events): add domain filter"
```

```bash
git push -u origin feat/events-filter-bar
```

Then open a PR on GitHub.

## ⚠️ Always rebase, never merge

```bash
git config pull.rebase true   # run this once, in this repo
```

We keep a linear history. `git pull` without rebase creates merge commits that make the history
unreadable and `git revert` unreliable.

**If `main` moved while you were working:**

```bash
git checkout main && git pull --rebase && git checkout your-branch && git rebase main
```

Rebase daily. Conflicts caught small and early are trivial; conflicts caught after a week are how
people lose work.

## ⚠️ Force-push: the one real danger

After a rebase, Git will ask you to force-push. Use **`--force-with-lease`**, never `--force`:

```bash
git push --force-with-lease
```

`--force-with-lease` refuses if someone else pushed to your branch since you last fetched.
`--force` overwrites their work silently and permanently.

**Never force-push to `main`.** Branch protection blocks it, but do not try.

## Resolving a conflict

```
<<<<<<< HEAD
their code (already on main)
=======
your code
>>>>>>> your-branch
```

1. Open the file and pick what the result should be — often _both_, merged sensibly.
2. Delete all three marker lines.
3. `git add <file>`
4. `git rebase --continue`

**If you get lost:** `git rebase --abort` puts everything back exactly as it was. Nothing is lost.
Use it freely.

## Commit messages

```
feat(events): add domain filter to events index
fix(header): correct mobile nav focus trap on safari
docs(contributing): add first-pr walkthrough
```

`type(scope): lowercase description`, under 100 characters.

Types: `feat` `fix` `docs` `style` `refactor` `perf` `test` `chore` `ci` `revert`

The hook rejects anything else. If it does, fix the message:

```bash
git commit --amend -m "feat(events): add domain filter"
```

## Undoing things

| Situation                        | Command                                                                      |
| -------------------------------- | ---------------------------------------------------------------------------- |
| Uncommitted changes to one file  | `git restore path/to/file`                                                   |
| Last commit, keep the changes    | `git reset --soft HEAD~1`                                                    |
| Last commit, discard the changes | `git reset --hard HEAD~1` ⚠️                                                 |
| Wrong commit message             | `git commit --amend`                                                         |
| Committed to `main` by mistake   | `git branch my-work && git reset --hard origin/main && git checkout my-work` |
| Rebase went wrong                | `git rebase --abort`                                                         |
| "I've completely lost the plot"  | `git reflog` — every state is recoverable for 90 days                        |

`git reflog` is the safety net. Almost nothing in Git is truly irreversible; ask before doing
anything drastic.

## Keeping PRs small

**Under ~400 changed lines.** Past that, reviewers skim instead of read, which is worse than no
review at all.

If yours is growing: open the first coherent chunk as its own PR, get it merged, then branch again.
Two 200-line PRs get better review — and merge faster — than one 400-line PR.

## Branch protection

`main` is protected:

- No direct pushes — everything goes through a PR
- No force pushes, ever
- Requires green CI and at least one approval
- Merges are **squashed**, so your branch becomes one clean commit

Your branch is deleted automatically on merge. That is normal.
