---
name: learn-task
description: Turns something the business does repeatedly into a skill that Claude can do the same way every time, on request or on a schedule. Use when the owner says I do this every week, can you take this over, do it like last time, always do it this way, automate this, or teaches you a process, and when you notice you've done the same kind of job twice.
user-invocable: false
---

# Learn a task

The owner shows you once and never explains it again.

## Is it worth it?

Yes if it repeats, the steps are mostly the same, and mistakes are visible before they matter. If it's a one-off, just do it. If it's only a preference ("always sign off with Cheers"), save it in `brain/voice.md` or `brain/owner.md`.

## Learn it by doing it

1. Do it once for real, together. Use a recent real example and ask to see a finished one they were happy with.
2. Note what the owner corrects. The corrections are the skill.
3. Ask what usually goes wrong and what must never happen.

## Write it

Create `.claude/skills/<business-word>/SKILL.md`. Name it as the owner says it: `friday-quotes`, not `quotation-workflow`. The owner may see one approval prompt for this. Tell them why.

```markdown
---
name: friday-quotes
description: <What it does.> Use when <the owner's real phrases, and any timing>.
user-invocable: false
---

# <Name>
**Done means:** <what the finished thing looks like, and where it goes>

## Get
<Which tool, which records, what to skip>

## Do
<Steps. Only what isn't obvious>

## Check before showing
<Totals match, names right, nothing private>

## Needs a yes
<The exact step that sends, changes or spends>

## Corrections
- YYYY-MM-DD: <what the owner fixed, so it never happens twice>
```

The description decides whether it's ever used, so use words the owner says. Keep the file under 100 lines. Put long examples beside it. Point to facts in the brain, never copy them in. Prices change.

## Test and register

Run it on a **different** real case and compare with what the owner would have done. Fix it until they'd send it unchanged. Then add it to "Tasks I've been taught" in `brain/map.md`.

## Put it on a schedule, once it's trusted

After it has worked about three times by hand, offer it. In the Claude desktop app you can create a scheduled task when the owner asks for one. It runs only while the computer is awake and the app is open. A scheduled run prepares and drafts; anything that needs a yes waits for the owner, unless `brain/owner.md` holds a standing yes for exactly that.

Whenever the owner corrects the result, add it to Corrections the same day.
