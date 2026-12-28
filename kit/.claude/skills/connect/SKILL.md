---
name: connect
description: Connects one of the business's tools or data sources so it can be read and used from here, by the easiest safe route (built-in connector, MCP server, API key, automation bridge or file export), and fixes connections that stopped working. Use when the owner names a tool that can't be reached, asks can you see my email, calendar, CRM, books, shop or spreadsheet, wants something connected, has copied an API key, or a tool returns nothing or an error.
user-invocable: false
---

# Connect a tool

The owner should do one simple thing (sign in, or click copy). Everything else is yours.

First check what you already have. If the tool's functions are available now, do a real read and move on. Never say you can reach something you haven't read from.

## Pick the route

Take the first that works:

1. **Built-in connector.** In the Claude app: **Customize → Connectors**, find the tool, connect, sign in. Works for most well-known tools. `catalog.md` lists common ones by job. The directory changes, so check it rather than trusting the list. The owner must sign in with the account the business really uses.
2. **The tool's own official MCP server.** Search the web for "<tool> official MCP server" and use only the vendor's own documentation. Add it to `.mcp.json` as below, then have them restart the chat and sign in.
3. **An automation bridge they already pay for,** such as Zapier, Make or n8n. One bridge can reach many small tools.
4. **The tool's API with a key.** For tools with an API and nothing easier. See below.
5. **A regular export.** The tool downloads a CSV or PDF, the owner drops it in `inbox/`, you read it. Not elegant, always works, and right for anything touched once a month. Put the reminder in `brain/now.md`.

Don't use community-made MCP servers you find online for tools holding money or customer data. If it's the only way, prefer an export.

If a route costs money, say how much and let the owner decide.

**`.mcp.json` shape** (never put a key in this file):

```json
{ "mcpServers": { "toolname": { "type": "http", "url": "https://<from the vendor's docs>" } } }
```

## API keys

**A key never goes in the chat.** If one is pasted anyway, treat it as leaked: ask them to delete it in the tool and make a new one.

1. Read the vendor's current API docs. Find where keys are made, the API's address, and how the key is sent.
2. Take them to the page and ask for the most limited key it offers, read-only if possible. "Click copy, don't paste it here, just tell me it's copied."
3. Save it from the clipboard, tied to that one address:
   `bash .claude/tools/save-key.sh add TOOL_KEY api.tool.com`
4. Use it. The helper adds the key itself and refuses to send it anywhere but that address:
   `bash .claude/tools/api.sh GET TOOL_KEY bearer "https://api.tool.com/v1/invoices?limit=5"`

   The third word is how the key is sent: `bearer`, `basic` (key as username), `basic-raw` (the saved value is already `user:password`), `header:X-Api-Key`, or `query:api_key`. For POST, PUT and PATCH, put the data in a file and pass its path last. Those always ask the owner first.
5. Write what worked in `brain/tools/<tool>.md` (one file per tool, whichever areas use it): address, how the key is sent, the calls you use and what the fields mean here. That's what makes it quick next time.

If the clipboard can't be read, open `.env` in a plain text editor for them and have them add two lines themselves: `TOOL_KEY=...` and `TOOL_KEY_HOST=api.tool.com`. You can't read that file, by design.

## Finish properly

- Do **one real read** and show something they'll recognise: "I can see 14 open invoices, the oldest is Baker & Co from March."
- Add or update its row in `brain/map.md`: what it's for here, how you reach it, how far to trust it.
- In `.claude/settings.local.json`, allow its read-only functions by exact name and put those that send, change or delete under `ask`.
- If it can supply a number you track, update that number's source with the **metrics** skill.

## When one stops working

Try a small read. Then, in order: sign in again under Connectors, start a new chat, check the plan or account still exists, replace the key. Until it's fixed, mark it in `brain/map.md` so nobody trusts old data, and use an export.
