# Data for a visual page

Strict JSON: double quotes, no trailing commas, no comments. Dates are `YYYY-MM-DD`.

```json
{
  "title": "Greenline Gardens, July to November",
  "takeaway": "Most quotes are lost to silence, not to a no",
  "summary": "29 quotes went out and 15 never got an answer.",
  "theme": "forest",
  "currency": "R",
  "stats": [
    {"label": "quotes with no answer", "value": 15},
    {"label": "revenue", "value": 196800, "unit": "money", "change": -4, "versus": "October"}
  ],
  "note": "WhatsApp quotes aren't included.",
  "source": "Gmail label Quotes and Xero, read 27 December 2026",
  "blocks": []
}
```

**The page:** only `takeaway` and `blocks` are required. Keep the takeaway under about ten words. In `stats`, `change` is a percentage (or set `changeUnit`), and `"good": "down"` means lower is better.

**Any block:** `title`, `note`, and `size`: `half` or `full`. Leave `size` out and it sorts itself. `unit` is `money`, `percent` (42 means 42%), `count`, `days` or `hours`. `"highlight": true` marks what matters.

```json
{"type": "bars", "title": "Revenue by client", "unit": "money", "items": [
  {"label": "Baker & Co", "value": 84000, "highlight": true, "note": "up from 60,000"},
  {"label": "Other (14)", "value": 31000}]}

{"type": "line", "title": "Revenue by month", "unit": "money", "target": 210000,
 "series": [{"name": "Revenue", "points": [["2026-06-30", 142000], ["2026-07-31", 128500], ["2026-08-31", 151200]]}],
 "marks": [{"date": "2026-07-31", "label": "Van broke down"}]}

{"type": "columns", "title": "Jobs by type", "unit": "count", "labels": ["Sep", "Oct", "Nov"],
 "series": [{"name": "Makeovers", "values": [6, 6, 5]}, {"name": "Planting", "values": [4, 3, 4]}]}

{"type": "steps", "title": "From enquiry to paid job", "unit": "count", "items": [
  {"label": "Enquiries", "value": 60}, {"label": "Quotes sent", "value": 22, "highlight": true, "note": "slow replies"}]}

{"type": "split", "title": "Where revenue comes from", "unit": "money", "items": [
  {"label": "Makeovers", "value": 128000}, {"label": "Upkeep", "value": 68800}]}

{"type": "gauge", "title": "Upkeep goal", "unit": "count", "value": 41, "target": 60, "by": "2027-06-30"}

{"type": "timeline", "title": "Next six weeks", "today": "2026-12-27", "items": [
  {"label": "Crew on leave", "start": "2026-12-20", "end": "2027-01-10"},
  {"label": "Hill Street job", "start": "2027-01-06", "end": "2027-01-22", "highlight": true, "note": "starts before the crew is back"}]}

{"type": "flow", "title": "How a job runs", "items": [
  {"label": "Site visit", "who": "Sam", "where": "Calendar", "icon": "calendar"},
  {"label": "Order plants", "who": "Themba", "where": "phone", "icon": "stock", "highlight": true, "note": "Waits 5 days"}]}

{"type": "compare", "title": "Two booking tools", "columns": ["Tool A", "Tool B"], "best": 1, "rows": [
  {"label": "Cost a month", "cells": ["R300", "R180"]}]}

{"type": "actions", "title": "What I'd do", "items": [
  {"label": "Message the 9 people nobody followed up", "note": "Drafts are ready"}]}

{"type": "text", "text": "One short paragraph, when the visual needs it."}
```

**Limits**
- `line`: up to 3 series, at least 2 points each. `columns`: up to 6 series, stacked. Set `"stacked": false` for side by side. With one series, `"highlight": "Nov"` colours one column.
- `split`: 2 to 6 positive parts. `steps`: values never grow from one step to the next.
- `best` is the column number, starting at 0.
- `icon`: mail, phone, calendar, person, money, delivery, document, chat, shop, work, star, wait, done, problem, search, stock. Without one, the step shows its number.
