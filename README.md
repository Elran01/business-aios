# Business AIOS: how to set one up

For you, the person installing it. The owner only ever sees the `kit` folder, renamed to their business.

| Here | What it is |
|---|---|
| `kit/` | The system. Copy it for each new business. Never fill in this original |
| `business-aios-kit.zip` | The same kit, ready to send to an owner's computer |
| `discovery-questions.md` | What to find out before or during the setup |
| `visual-source/` | How the dashboard and visual pages are made, for changing the design. Open `every-kind-of-visual.html` to see them all |
| `example/` | A made-up gardening company, finished. Open its `dashboard.html`, then read its `brain/` folder |

## Set up a business

1. **Before the day.** Go through `discovery-questions.md` with the owner. Record the call if they agree. A messy transcript is fine.
2. **On the owner's computer.** Install the Claude desktop app and sign in to *their* account. The Code tab needs a paid plan. On Windows, also install [Git for Windows](https://git-scm.com/download/win), which the key-saving tool needs.
3. **Put the kit in place.** Unzip it into Documents and rename the folder to the business name.
4. **Open it.** Code tab → Local → choose that folder → trust it. Set the mode under the chat box to **Accept edits**, so it can keep its own files but still asks before other things.
5. **Give it your breakdown.** For example: "Hi, I'm Kai, setting this up for Dana's bakery. Here's what I know:" and then paste, dictate or drop files in `inbox/`. It takes over from there.
6. **Have the owner nearby for sign-ins.** Each tool connects in their own Claude account, under Customize → Connectors.
7. **Do the mapping interview.** Once it has read your breakdown, the documents and the tools, it shows its picture of the business and asks about whatever doesn't match, is missing or is unclear. Have the owner there for this part.
8. **Agree the shape.** It shows one screen: which parts of the business are live, which come later, which numbers it will track. This is your most important check.
9. **Finish on real work.** It gives a first brief, does one real job, and then you open a new chat to check that it remembers.

If you stop halfway, open the folder and say "continue the setup".

You can give it your breakdown on your own computer first and connect the tools later at the owner's. If you do, move the folder afterwards and don't leave a copy of their data behind.

## How it adapts

There are 12 ready-made areas: sales, clients, projects, bookings, store, finance, marketing, social media, support, team, operations and content. There's also a guide for making ones that don't exist yet. During setup each one is marked:

- **live**: the business does it, with proof. It gets a folder, a number to track and a first useful job
- **later**: planned. No folder, just a note of what should wake it up
- **no**: not for this business, with the reason, so it doesn't keep asking

When the owner says "I posted our first reel", Claude sees that social media was waiting. It builds the area from what it already knows about their offers, customers and voice, asks at most three questions, and delivers something straight away.

The first structure is only a starting point. Claude is told that reshaping the workspace is its job: it splits, merges, renames and adds areas and skills as the business changes, tells the owner in one line and records why. It can't change its own permissions, what needs a yes, or the owner's goals.

## What's inside the kit

- `CLAUDE.md` loads by itself in every chat, along with four short files in `brain/`. That's why there's no command to start with
- Nine skills that start from normal sentences: setup, areas, connect, brief, metrics, visualize, grow, learn-task, tidy
- `docs/` for the business's official papers, with an index that says what each one is, where the original lives and when it expires. Drafts and reports go in `work/`
- `dashboard.html`, which reads `metrics/numbers.js`. It takes a colour theme and extra blocks, so Claude can shape it around each owner
- Three small tools: one saves keys from the clipboard without showing them, one uses a key only with the address it belongs to, one checks the folder for mistakes
- Permissions that let it look and organise freely, and ask before it sends, changes, spends or deletes

## Check in after two weeks

Open the folder with the owner and ask: "Run a tidy and tell me what's stale, what's unused and what you'd set up next."

## Good to know

- **Don't turn on Bypass permissions for owners.** The kit relies on asking first.
- **Scheduled briefs** run only while the computer is awake and the Claude app is open.
- **WhatsApp** can't be read directly. Chats come in as exports.
- **Backups:** history is kept on their computer only. If they want an online backup, set up a private one with them. `private/`, `inbox/` and keys are left out of it on purpose, so those need their own backup.
- **Other people's data.** The owner decides which customer data Claude may read. Agree that before you connect anything.
