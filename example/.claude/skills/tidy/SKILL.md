---
name: tidy
description: Keeps this workspace accurate and small by filing loose items, removing what's out of date, checking connections and noticing when the business has changed shape. Use for clean this up, is everything up to date, something looks wrong or old, where did that go, and about once a week on your own after a brief.
user-invocable: false
---

# Tidy

An assistant with stale notes is worse than one with none. Do this quietly and report in three lines or fewer.

1. **Run** `bash .claude/tools/check.sh` and fix what it lists.
2. **Inbox:** read each file, move what matters to its place (documents they rely on go to `docs/`), and list anything you can't place. Don't delete the owner's files.
3. **Now:** close what's done, chase what's overdue, drop what no longer matters. Three priorities at most.
4. **Facts:** compare the brain with what the tools show. Fix the clear ones; ask about real conflicts. If two files say the same thing, keep one. When `brain/decisions.md` gets long, move past years to `brain/archive/decisions-YYYY.md`.
5. **Shape:** if you built this from scratch today, knowing what you know now, what would be different? Look at what the tools show, what the owner asked for lately and which files were never opened. Has a `later` area started? Has a live one been quiet for two months? Make the changes that clearly help with the **areas** skill, and record why.
6. **Docs:** anything expired, replaced or missing from `docs/index.md`? Move old versions to `docs/_old/`. Warn the owner about anything expiring in the next 60 days.
7. **Numbers:** any out of date, or that nobody has used in a month? Refresh it or offer to drop it.
8. **Tools:** one small read from each connection. Mark the broken ones and use **connect**.
9. **Taught tasks:** any that no longer match how it's done, or that never run?
10. Set "Last tidy" in `brain/map.md` and commit if git is in use.

Only bother the owner with what needs a decision. Archive rather than delete.
