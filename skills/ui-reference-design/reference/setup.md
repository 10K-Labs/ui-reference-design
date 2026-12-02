# Connecting yum

yum is a search engine for UI inspiration: screenshots of real, shipped websites and apps, each with written notes on
its layout, type, colour and motion. This skill reads it through yum's MCP server:

```
https://yum.design/mcp
```

It uses the streamable HTTP transport and signs in with OAuth, in the person's browser. Never add an API key, a token
or a header to its entry.

## Ask first

Adding yum changes the person's agent setup, often for every project. So ask before you change anything, in one line,
showing what you would run or write. For example:

> yum isn't connected here. Shall I add it? I'd run: `claude mcp add --transport http --scope user yum https://yum.design/mcp`

On a yes, do the steps for your agent below. Without a yes, change nothing: give them the steps to do themselves, or
design without references if they ask you to.

In every case:

- Keep every MCP server that is already set up.
- If yum is already there (a command says it already exists, or the file has a `"yum"` entry), leave it as it is. It
  most likely needs signing in, not adding again.
- After adding it, check that it is listed. It shows as not signed in until the person signs in. That is expected,
  not a failure.
- End by telling the person exactly what is left for them to do. Signing in is always theirs.

## Claude Code

1. Run:
   ```
   claude mcp add --transport http --scope user yum https://yum.design/mcp
   ```
   `--scope user` adds yum to all their projects, not just this one.
2. Run `claude mcp list` and check that yum is in it.
3. Tell them: restart Claude Code, run `/mcp`, pick yum, choose Authenticate, and approve it in the browser tab that
   opens.

Already added but not signed in: tell them to run `/mcp`, pick yum and choose Authenticate.

## Cursor

1. Open `~/.cursor/mcp.json`. If it is not there, create it with an empty `"mcpServers"` object.
2. Add this entry under `"mcpServers"`:
   ```
   "yum": { "url": "https://yum.design/mcp" }
   ```
3. Read the file back and check that it is valid JSON.
4. Tell them: open Cursor Settings, go to MCP, and sign in next to yum (it may say Connect or Needs authentication),
   then approve it in the browser tab that opens.

## Codex

1. Run:
   ```
   codex mcp add yum --url https://yum.design/mcp
   ```
2. Run `codex mcp list` and check that yum is in it.
3. Run `codex mcp login yum`. It opens a tab in their browser. If no tab opens, run `codex mcp login yum --no-browser`
   and give them the link it prints. If you cannot run it, tell them to run it in a terminal.
4. Tell them: approve yum in the browser tab, then start a new Codex session so its tools load.

## Windsurf

1. Find Windsurf's MCP config file, the one "Open MCP config file" in its MCP settings opens:
   `~/.codeium/windsurf/mcp_config.json`, or on newer installs `~/.config/devin/mcp_config.json`. If neither is
   there, create the first with an empty `"mcpServers"` object.
2. Add this entry under `"mcpServers"`:
   ```
   "yum": { "serverUrl": "https://yum.design/mcp" }
   ```
3. Read the file back and check that it is valid JSON.
4. Tell them: open Windsurf's MCP settings, refresh the servers, and approve yum in the browser tab that opens.

## Claude (claude.ai, Claude Desktop)

You cannot add a connector from a chat. Give the person these steps:

1. Open Customize, then Connectors.
2. Click "+ Add", then `Add custom connector`.
3. Name it yum, and enter the URL `https://yum.design/mcp`. Leave the sign-in settings as Claude detects them.
4. Click Add, then sign in to yum and approve it when asked.
5. In a chat, turn yum on from the "+" button, then Connectors.

A free Claude plan allows one custom connector. On a Team or Enterprise plan, an owner adds it under Organization
settings, Connectors; then each person connects to it under Customize, Connectors.

## Any other agent

Add a remote MCP server named yum, the way this client adds one (a command, or its MCP settings file), at
`https://yum.design/mcp`, with the streamable HTTP transport. Keep every server already set up. Check that yum is
listed. Then tell the person what is left for them to sign in.

## Accounts

- A yum account is free. The person makes one when they first sign in.
- The free plan has a set number of searches a day, shared between yum.design and their agents. yum's answers say how
  many are used and when they start over.
- yum Pro has no daily limit, shows every match of a search, and adds collections: screens and whole sites the person
  saves on yum.design, which their agent can read.
