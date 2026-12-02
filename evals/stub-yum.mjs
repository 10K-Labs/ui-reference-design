// A stand-in for yum on a day whose free searches are used: the same five tools, every search refused with yum's own
// words (src/mcp.ts, why()), the rest refused as yum refuses an id it never gave. For the `limit` case.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const SPENT = "Today's 20 free searches are used: the free plan has that many a day, shared between yum.design and its owner's agents. They start over at 2026-12-02T08:00:00.000Z. yum Pro has no daily limit: https://yum.design/settings/billing";
const refused = (text) => ({ content: [{ type: 'text', text }], isError: true });

const server = new McpServer({ name: 'yum', version: '1.0.0' });
server.tool('search_screens', 'Find real, shipped UI screens that match a description. Counts as a search.',
  { query: z.string(), kind: z.enum(['website', 'app']).optional(), device: z.enum(['desktop', 'phone']).optional(), limit: z.number().optional(), collection: z.string().optional() },
  async () => refused(SPENT));
server.tool('more_like_this', 'Find the screens closest to one you already have. Counts as a search.',
  { id: z.string(), limit: z.number().optional() }, async () => refused(SPENT));
server.tool('get_screen', 'Open one screen from a search: its picture and everything written about it.',
  { id: z.string() }, async () => refused('Not given.'));
server.tool('list_collections', "The collections your user keeps on yum. Part of yum Pro.", {}, async () => refused('Not given.'));
server.tool('get_collection', "List the screens in one of your user's collections. Part of yum Pro.",
  { collection: z.string(), limit: z.number().optional(), offset: z.number().optional() }, async () => refused('Not given.'));
await server.connect(new StdioServerTransport());
