---
name: setup
description: First-time setup of this business operating system, or picking up a setup that stopped halfway. Takes a breakdown of the business in any form, connects and reads its tools, runs a mapping interview, proposes a folder structure that fits this business, builds it and proves it on real work. Use when brain/setup.md exists, or someone says set this up, get started, here's the business, continue the setup, or start over.
user-invocable: false
---

# Setup

Turn this empty folder into one that fits this business. The result should feel like it was made for them: nothing missing that they use, nothing present that they don't.

Read `brain/setup.md` first and resume at the first unticked step. Tick each step there as it's done, and keep loose facts and open questions in its notes so a new chat can carry on.

**How to run it**

- Often a consultant is at the keyboard rather than the owner. Ask once, early, who you're talking to and write it down. Speak about the owner in the third person if it's the consultant.
- One thing at a time. Say what's next and why in a sentence, then do it.
- Everything in the tools is **read-only** during setup. Send, change and delete nothing.
- Skipping is fine. A tool or answer that isn't available today goes in the notes, and setup carries on.

## 1. Hear about the business

Ask for a breakdown in any form: typed, dictated, a call transcript, documents in `inbox/`, a website link. If some of it is already in the chat or in `inbox/`, start from that and don't ask for it again. If there's a website or social profile, read it.

Then ask only what is missing from this list, in one short round:

1. What it sells, to whom, at what price, and how the money comes in
2. How a customer finds them, buys, gets served and comes back
3. Who works there and who owns what
4. Every tool in use, including WhatsApp, paper and "it's in my head"
5. What the owner wants from the next 3 to 12 months, as a number if they have one
6. What eats their week, and what keeps slipping
7. What they don't do now but plan to, and what they've decided against
8. Anything sensitive, and who else might see this folder

Save what you hear straight away in the notes. Say back the business in five sentences and get it corrected.

## 2. Connect the tools

Use the **connect** skill. The aim is **every tool and data source the business really uses**. List them all first, from the breakdown and by asking "what else do you open in a normal week?" Then go in this order: email and calendar, where customers and sales live, money, files, team chat, then the rest.

Take each to a clear end: connected, coming in by export, or not reachable with the reason. Invoices, receipts and sign-up emails often reveal tools nobody mentioned.

A tool counts as connected only after one real read has come back.

## 3. Look through the tools

For each connected tool, read enough to answer these. Recent and representative beats exhaustive.

- What is it really used for here, and is it current or abandoned?
- What are the main records, roughly how many, how are they named and staged?
- Which numbers can come from it reliably?
- What is stuck, overdue, unanswered or repeated by hand?
- Which parts of the business does it prove exist?

Save what you find in the notes as you go, one line per source: what it holds, what you learned, what surprised you. Read the material in `inbox/` the same way.

## 4. The mapping interview

Now you have three views of the business: what you were told, what the documents say and what the tools show. This interview joins them into one. Don't start it until you've read everything you can reach, and don't build until it's done.

**First, show your picture.** One screen: how a customer and the money move through the business, step by step, and for each step who does it, which tool holds it and what you couldn't see. Ask what's wrong with it. People correct a picture far better than they answer questions.

**Then ask, one topic at a time,** each with what you saw and your best guess:

1. **What doesn't match.** "You said four staff, payroll shows six." "The price list says 1,800, three invoices say 1,500." Which is right?
2. **What's missing.** Steps with no tool, no owner or no record. Where does it really happen? In someone's head, on paper, on WhatsApp?
3. **Which source wins** when two tools hold the same thing
4. **What it means here.** What counts as a customer, a sale, "done", "late"?
5. **What matters most.** Of the problems you found, which hurts? Which one would they pay to have gone?
6. **What's coming.** Plans, and what would have to happen first
7. **What's off limits.** Private data, tools you may look at but never touch, things never to automate

Skip what's already clear. Stop when you can answer these without guessing: how does money come in, what is each tool for, who does what, what's stuck, and what does the owner want?

If you're talking to a consultant, answer what they can and give them a short list of the rest to ask the owner. Mark those answers as open; never fill them in yourself.

## 5. Agree the shape

This is a first version, and it will keep changing as the business does. Build for today, not for every possibility.

Go through every file in `../areas/blueprints/` and place each area by evidence:

- **Live**: it happens now, and you can point to proof
- **Later**: they plan to or likely will. Write the sign that should wake it
- **No**: not part of this business, or they decided against it. Write why

Then look for what the blueprints don't cover: a clinic's compliance, a farm's seasons, a venue's events. Those can be the most important areas. Use `../areas/blueprints/_new-area.md`.

Keep it tight. Most small businesses have **three to six** live areas. Merge areas that one person does in one sitting. Use the business's own words for names: "jobs", not "projects", if that's what they say.

Show one screen and get a yes before you build:

> **Live:** each area, and the proof in a few words
> **Later:** each area, and what will wake it
> **Not doing:** one line
> **Numbers I'll track:** three to seven, with where each comes from
> **First things I can take off your plate:** three, from what you saw

## 6. Build it

Write from `templates.md` in this folder. Use real content only; leave out any heading you can't fill.

1. `brain/business.md`, `brain/owner.md`, `brain/now.md`, `brain/map.md`
2. `brain/people.md`, `brain/voice.md`, `brain/decisions.md`, only where there's content. Take the voice from things the owner actually wrote
3. `docs/index.md`: every document you came across that the business relies on, whether it's saved here or lives in their own storage. Move the ones from `inbox/` that belong in `docs/`
4. Each live area, following the **areas** skill
5. The numbers, through the **metrics** skill, with real starting values
6. Permissions: in `.claude/settings.local.json`, allow the read-only tools you used on each connection by their exact names, and put the tools that send, change or delete under `ask`. Explain it in one line: "so I don't bother you to look at things, but always ask before I touch them"
7. If git is available, `git init` and make a first commit. Confirm that `private/`, `inbox/` and `.env` aren't in it

Run `bash .claude/tools/check.sh` and fix what it reports.

## 7. Prove it on real work

- Run the **brief** skill on live data and open the dashboard.
- Do one of the three offered jobs for real, up to the point where it needs a yes.
- Ask the owner, "What did I get wrong?" Fix it in the files, not only in the chat.
- Test the memory: have them open a new chat and ask "what should I focus on this week?" It should answer well with no explanation.

## 8. Hand over

- Show `START-HERE.md`, and change its example sentences to ones this owner would really say.
- Offer a morning brief and a weekly review on a schedule. In the Claude desktop app you can create these when asked. They run only while the computer is awake and the app is open, so pick a time when it is. Respect the days the owner doesn't work.
- Give the consultant a short list: what's connected, what isn't and why, open questions, what to check in two weeks.
- Move open questions that still matter to `brain/now.md`, then delete `brain/setup.md`.
