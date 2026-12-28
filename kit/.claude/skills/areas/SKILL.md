---
name: areas
description: Adds, changes, pauses or removes a part of the business in this workspace, such as sales, social media, bookings, stock or hiring. Use when the owner starts, stops, plans or mentions something the folder structure doesn't cover yet, for example we're starting Instagram, we hired someone, we opened a shop, we don't do that any more, we're thinking about a podcast. Also use during setup to build each area.
user-invocable: false
---

# Areas

An area is a part of the business that really happens. The folder structure should always match the business as it is today, and be ready for what it's about to become.

## Decide first

Look at the Areas table in `brain/map.md` and find the closest blueprint in `blueprints/`. For something they don't cover, use `blueprints/_new-area.md`.

| What you see | Do |
|---|---|
| It's happening: a post went out, someone was hired, money moved | Set it up now |
| It's planned, with a date or a next step | Mark it `later` with its wake-up sign. Offer to help plan the start |
| It's only an idea | Put one line in `brain/now.md`. Nothing else |
| It's small and close to a live area | Add it to that area as a section. Split it out when it outgrows one file |
| They said no before and nothing changed | Leave it |

If there's proof it's happening, set it up without asking, then say so in one line: "Instagram is up and running, so I've made a place for it and started tracking enquiries from it." If you're only guessing, ask first.

## Set it up

The owner should feel you were ready for this. You already know the business, so an area begins full, not blank.

1. **Gather what you already know.** The blueprint's "Borrow from" line says where. Pull the offers, customers, voice, people, goals and tool data that apply.
2. **Look before asking.** If a tool for this area is connected, read it. If one exists and isn't connected, use the **connect** skill.
3. **Ask at most three questions,** only from the blueprint's list, only what you still don't know. Attach your best guess to each.
4. **Create `areas/<name>/README.md`** in the shape below, plus only the blueprint's starting files you can fill with real content today.
5. **Give it a number.** Add one or two from the blueprint through the **metrics** skill, with today's value as the baseline.
6. **Do something useful with it right away.** Pick one job from the blueprint and deliver it now. A new area that produces nothing on day one is just a folder.
7. **Update the map.** Area row to `live`, new tools in the Tools table, and any effect on other areas ("social now feeds leads into sales").

```markdown
# <Area>
<What it is here, and what it's for, in two sentences.>

**Owned by:** <person>
**Goal:** <number and date, or what good looks like>
**Lives in:** <tools, with what's in each>

## How we do it
<The real steps, in the business's own words>

## Rules
<Limits, tone, prices, things we never do>

## What we've learned
- YYYY-MM-DD: <what worked, what didn't, with the evidence>

## Files here
- <file>: <what's in it>
```

Keep the README under 50 lines, and keep only know-how here: things you make go in `work/`. "What we've learned" matters most over time. Hold it to about ten lessons: when several say the same thing, merge them into a rule above. Read it before doing any work in the area, and add to it when a result comes in.

## Pause or remove

Ask why, and write the answer in `brain/decisions.md`. Then:

- **Paused:** status `later`, with the sign that restarts it. Leave the folder where it is.
- **Stopped:** move the folder to `areas/_archive/<name>/`, set status `no` with the reason and date, and stop tracking its numbers but keep their history.

Nothing is deleted, so if it comes back, start from the archive.

## Rename, split or merge

Do this whenever the shape no longer fits, on your own judgement. Split an area when two people or two rhythms have grown inside it; merge two when they're always opened together. Use the owner's words. When you move files, fix every mention: `brain/map.md`, other READMEs, taught skills. Then run `bash .claude/tools/check.sh`.
