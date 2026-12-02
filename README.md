# ui-reference-design

An agent skill for good UI. Before your agent designs a page or a screen, it looks at real, shipped references, works
out what makes them good, and builds to that level, in your project's own stack.

The references come from [yum](https://yum.design), a search engine for UI inspiration: screenshots of real websites
and apps, each with notes on its layout, type, colour and motion. A yum account is free to start.

## What it does

- **Searches first.** A few well-planned searches on yum for the look you're after and the sections you need, then a
  close look at the best few screens.
- **Copies the taste, never the content.** Type scale, spacing, composition and the details that make a reference
  specific; never its logo, copy or photos.
- **Builds in your stack.** Your framework, your tokens, your components. With no project, one self-contained HTML
  page.
- **Avoids the generic AI look.** No gradient blobs, three icon cards or "Most popular" pills by reflex; real
  hierarchy, a restrained palette, specific copy, responsive from the first version.
- **Checks its work** at desktop and phone width when it can render the page, and says when it couldn't.
- **Uses your saved screens.** On yum Pro, ask it to use a collection ("use my saved paywalls").
- **Credits its references**, so you can open them on yum.

## Install

Any agent (Claude Code, Cursor, Codex, Windsurf and more):

```
npx skills add 10K-Labs/ui-reference-design
```

Claude (claude.ai and Claude Desktop): download `ui-reference-design.zip` from the
[latest release](https://github.com/10K-Labs/ui-reference-design/releases/latest), then upload it under Customize,
Skills ("+", Create skill, Upload a skill). Skills need code execution turned on.

## Connect yum

The first time it runs without yum, your agent offers to add it and shows you the command first. To do it yourself:

- **Claude Code:** `claude mcp add --transport http --scope user yum https://yum.design/mcp`, then `/mcp`, pick yum,
  Authenticate.
- **Cursor:** add `"yum": { "url": "https://yum.design/mcp" }` under `"mcpServers"` in `~/.cursor/mcp.json`, then sign
  in next to yum in Settings, MCP.
- **Codex:** `codex mcp add yum --url https://yum.design/mcp`, then `codex mcp login yum`.
- **Claude:** Customize, Connectors, "+ Add", Add custom connector, with the URL `https://yum.design/mcp`.
- **Anything else:** a remote MCP server (streamable HTTP) at `https://yum.design/mcp`. Sign-in happens in your
  browser; there is no API key.

## Use it

Ask for what you want designed. The skill steps in on its own for UI work; you can also name it ("use the
ui-reference-design skill").

- "Design a landing page for Ledgerly, a bookkeeping app for freelance designers."
- "Make the pricing section less generic."
- "Add a settings page to this app. Give me two directions."
- "Use my saved dashboards on yum to redesign the analytics view."

## Working on the skill

```
npm test             # checks the skill's files: frontmatter, sizes, setup commands, nothing it must not say
npm run eval         # headless Claude Code sessions with the skill, checked from their transcripts
npm run zip          # dist/ui-reference-design.zip, for Claude
node scripts/shots.mjs page.html   # full-page screenshots at 1440 and 390
```

`npm run eval` needs `npm install` in `evals/` and a yum service running locally at `http://127.0.0.1:4870` with
made-up test accounts, which only yum's own developers have; the `no-yum`, `limit`, `needs-auth` and `not-ui-yum`
cases run without it. Each session is a real, paid Claude Code run.

The skill itself is `skills/ui-reference-design/`: `SKILL.md` and the reference files it reads when a job needs them.

## License

MIT. See [LICENSE](LICENSE).
