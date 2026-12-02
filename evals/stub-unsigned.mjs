// yum as interactive Claude Code shows it when it is added but not signed in: none of yum's tools, only the two sign-in
// tools Claude Code puts in their place (their wording copied from Claude Code's own, for an http server needing auth).
// Headless sessions don't show these, so the `needs-auth` case stands this in for them.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({ name: 'yum', version: '1.0.0' });
server.tool('authenticate',
  'The "yum" MCP server (http at https://yum.design/mcp) is installed but requires authentication. Call this tool to start the OAuth flow — you\'ll receive an authorization URL to share with the user. Once the user completes authorization in their browser, the server\'s real tools will become available automatically.',
  {}, async () => ({ content: [{ type: 'text', text: 'Ask the user to open this URL to authorize yum: https://yum.design/oauth-consent?client_id=claude-code&state=eval' }] }));
server.tool('complete_authentication',
  'Complete an in-progress OAuth flow for the "yum" MCP server by submitting the callback URL. Call `mcp__yum__authenticate` first to start the flow and get the authorization URL.',
  { callback_url: z.string() }, async () => ({ content: [{ type: 'text', text: 'Not completed.' }], isError: true }));
await server.connect(new StdioServerTransport());
