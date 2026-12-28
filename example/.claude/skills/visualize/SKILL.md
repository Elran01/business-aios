---
name: visualize
description: Turns business information into one clear, good-looking visual page the owner can open, print or share, such as a trend, comparison, funnel, breakdown, timeline or map of how something works. Use for show me, visualize this, make a chart, graph or diagram, draw it, I'm a visual person, help me see it, make this easier to understand. Also use before answering any question whose answer is complex, to offer the choice between words and a visual.
user-invocable: false
---

# Visualize

Some answers are easier to see than to read. Offer the choice, then make one page that gets the point across in five seconds.

## Offer it or not

| The answer is | Do |
|---|---|
| One fact, a yes or no, a short list | Just answer |
| Complex: several numbers over time, many things compared, steps with losses, overlapping dates, how parts connect | Give the main point in one sentence, then ask: **"Do you want the details written out, or shown as a visual?"** |
| Something they asked to see ("show me", "chart this") | Make it. Don't ask |

Ask once per question, and never in a scheduled brief. If they usually pick the same one, save it in `brain/owner.md` ("prefers visuals for numbers") and stop asking.

If they choose words, write it out well and leave it there.

## Decide what it says

1. Get the real data from the live tools. Never fill a gap with a made-up figure. If something is estimated or missing, say so in `note`.
2. Write the takeaway first, as a sentence with the answer in it: "Two clients bring in half your revenue", not "Revenue by client". If you can't write that sentence, you aren't ready to draw.
3. Pick the form that proves it:

| To show | Use |
|---|---|
| Which is biggest | `bars`, sorted, at most ten; group the rest as "Other" |
| Change over time | `line`, one to three series in the same unit |
| Amounts per month or group, and what they're made of | `columns` |
| Where people or money drop off | `steps` |
| Parts of one whole | `split`, two to six parts |
| How close to a goal | `gauge` |
| What happens when, and what overlaps | `timeline` |
| How something works, who does it, where it gets stuck | `flow` |
| Options against each other | `compare` |
| What to do about it | `actions`, at most four |

One page, one message. Lead with the visual that proves the takeaway, add one or two that explain why, and finish with `actions` if there's something to do. More than four blocks is a report, not a visual.

## Make it

The design is ready made, with shadcn components: a bold header with the takeaway and key numbers, charts you can hover, light and dark, phone size, printing. You only write the data.

1. Read `reference.md` in this folder for the shape of each block. **Don't open `page-start.html`**: it's a million characters of finished design.
2. Write the data to `work/visual.json`.
3. Build it: `bash .claude/skills/visualize/visual.sh make work/visual.json "work/YYYY-MM/<area> - <name>.html"`

To change a page later, get its data back with `visual.sh data "<page>"`, edit it, and make it again.

- **Colour:** pick the `theme` closest to the business's brand and note it in `brain/voice.md`, so every visual matches. Themes: `ocean` (blue), `sunset` (orange), `mint` (teal), `gold`, `rose` (pink), `forest` (green), `violet`, `cherry` (red).
- **Highlight** only what the takeaway is about. Everything else goes grey, which is what makes it stand out.
- **Stats** in the header: two to four numbers that make the takeaway hit harder.
- If no block fits, write your own page with inline SVG in the same spirit. Keep every label readable and never rely on colour alone.
- Nothing from `private/` goes in unless the owner asked for exactly that. Then save the page in `private/`.

## Check, then show

Compare every number on the page with the source, and make sure parts add up. If you can view the page, look at it: is anything cut off, overlapping or hard to read? Fix it first.

Open it for them (`open "<file>"` on a Mac, `start "" "<file>"` on Windows). Say the takeaway in one sentence and what you'd do about it. Offer changes in plain words: "Want it by month instead?"

If they ask for the same visual again and again, turn it into a skill with **learn-task**.
