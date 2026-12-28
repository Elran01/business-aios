---
name: metrics
description: Chooses, records and explains the numbers that matter for this business, and keeps the dashboard current. Use for how are sales, how did we do this month, are we up or down, why did that drop, track this number, set a target, update the numbers, or whenever another skill has a fresh value to record.
user-invocable: false
---

# Metrics

A few numbers that lead to decisions beat many that decorate. Aim for three to seven in total. If a number wouldn't change what the owner does, don't track it.

A good set has one for **money coming in**, one for **demand** (enquiries, bookings, visitors), one for **delivery** (on time, repeat customers, reviews) and one for **the current goal**. Look at the area blueprints for ideas.

## One file

All numbers live in `metrics/numbers.js`. The dashboard reads it directly. After `window.AIOS_DATA = ` it must stay strict JSON: double quotes, no trailing commas, no comments.

```json
{
  "id": "revenue",
  "name": "Revenue",
  "area": "finance",
  "unit": "money",
  "good": "up",
  "every": "month",
  "target": 150000,
  "source": "Xero, profit and loss",
  "how": "Total income for the calendar month, excluding VAT",
  "points": [["2026-10-31", 118000], ["2026-11-30", 131500]]
}
```

- `unit`: `money`, `count`, `percent`, `days` or `hours`. Percent is written as 42, not 0.42
- `good`: `up` or `down`, the direction you want. `every`: `day`, `week` or `month`. `target`: a number or `null`
- `how` is the exact recipe. Anyone following it must get the same number. If the recipe changes, start a new metric; don't mix two definitions in one line
- `points`: oldest first, dated at the **end** of the period

The rest of the file, beside `metrics`:

- `headline`: the state of the business in under ten words. `focus`: up to three. `needsYou`: what waits on the owner
- `theme`: the same colour theme as the business's visuals (see the **visualize** skill)
- `blocks`: optional, and how the dashboard becomes this owner's own. Any block from the visualize skill's `reference.md` works here: a goal gauge, a pipeline, a timeline of the week. Add one when the owner keeps asking the same question, and keep it to three. Update blocks when you update numbers

The first metric is shown large, so put the one the owner cares about most first. Don't edit `dashboard.html`; it's finished design and reads everything from this file.

## Recording

1. Follow the recipe in `how`. Read the source, don't estimate.
2. Record finished periods only. "December so far" belongs in the conversation.
3. If a value for that date exists and differs, correct it and say so.
4. Set `updated` to today, then run `bash .claude/tools/check.sh`.

If the source can't give the number, say so and offer the smallest habit that would ("count walk-ins on Fridays"). Never record a guess.

When you add a metric, backfill whatever history the source has, so there's a trend from day one. Agree the target with the owner. Suggest one from the history, don't invent it.

## Explaining

Answer in this order: the number, compared with last period and target, the likely reason, what to do. Separate what the data shows from what you think. Break it down (by product, customer, week) until the cause shows up. Point out when a change is too small or the history too short to mean anything, and watch for seasons and public holidays.

Margins, pay and personal finances stay in `private/` and off the dashboard unless the owner asks for them there.
