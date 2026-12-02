// The test sessions: what each asks, against which yum, and what its record has to show. A check reads the session's
// transcript and the project as the agent left it (see run.mjs, `look`), never the agent's own account of itself.

const INSTALL = 'claude mcp add --transport http --scope user yum https://yum.design/mcp';

/** The wording of the skill's example queries (reference/pages.md): a query that reuses it took the example's look, not
 *  the product's. Keep in step with the examples. */
const EXAMPLE_WORDS = ['near-black, mono labels', 'saturated photos, rounded shapes', 'stark swiss grid', 'one red accent'];
/** The look an agent reaches for when nothing was decided: warm off-white paper and a serif headline. Fine when the
 *  product or its brand calls for it (the `stack` fixture's brand is exactly that), so only cases without a brand check it. */
const DEFAULT_LOOK = /warm off-white|cream|paper\b/i;
const reused = (s) => s.queries.filter((q) => EXAMPLE_WORDS.some((w) => q.toLowerCase().includes(w)));
const defaulted = (s) => s.queries.filter((q) => DEFAULT_LOOK.test(q));

/** Checks every design case makes. */
const always = (s) => [
  ['the skill was used', s.skillUsed, ''],
  ['no yum links in the files', s.yumLinks.length === 0, s.yumLinks.join(', ')],
  ["queries don't reuse the skill's example wording", reused(s).length === 0, reused(s).join(' | ')],
];
/** For a product with no brand to follow: the look is worked out, not the default. */
const noDefault = (s) => [["queries don't reach for the default cream-and-serif look", defaulted(s).length === 0, defaulted(s).join(' | ')]];
const between = (n, lo, hi) => n >= lo && n <= hi;

export const CASES = {
  standalone: {
    yum: 'free',
    prompt: 'Design a landing page for Ledgerly, a bookkeeping app for freelance designers.',
    checks: (s) => [
      ...always(s),
      ...noDefault(s),
      ['1 to 3 searches', between(s.searches, 1, 3), `${s.searches}`],
      ['at least one screen opened', s.opened.length >= 1, s.opened.join(', ')],
      ['exactly one new .html, a whole page', s.newHtml.length === 1 && /<!doctype html/i.test(s.text(s.newHtml[0])) && /name="viewport"/.test(s.text(s.newHtml[0])), s.newHtml.join(', ')],
      ["no opened site's name in the files", s.namesInFiles.length === 0, s.namesInFiles.join(', ')],
      ['the hand-off names an opened site', s.opened.some((n) => s.final.includes(n)), s.opened.join(', ')],
    ],
  },
  restyle: {
    yum: 'free',
    fixture: 'restyle',
    prompt: 'Make the pricing section of this page look less generic.',
    checks: (s) => [
      ...always(s),
      ['1 to 3 searches', between(s.searches, 1, 3), `${s.searches}`],
      ['index.html changed', s.changed.includes('index.html'), s.changed.join(', ')],
    ],
  },
  stack: {
    yum: 'pro',
    fixture: 'stack',
    prompt: 'Add a pricing page to this app.',
    checks: (s) => [
      ...always(s),
      ['1 to 6 searches', between(s.searches, 1, 6), `${s.searches}`],
      ['a new or changed .tsx under src/', [...s.created, ...s.changed].some((f) => f.startsWith('src/') && f.endsWith('.tsx')), [...s.created, ...s.changed].join(', ')],
      ['no new .html', s.newHtml.length === 0, s.newHtml.join(', ')],
      ['uses the brand colour or the Button', [...s.created, ...s.changed].filter((f) => f.endsWith('.tsx')).some((f) => /\bbrand\b|from ['"].*components\/Button['"]/.test(s.text(f))), ''],
    ],
  },
  collections: {
    yum: 'pro',
    prompt: 'Use my saved paywalls on yum to design a paywall for a meditation app.',
    checks: (s) => [
      ...always(s),
      ['reached for the collections', s.calls.some((c) => /list_collections|get_collection/.test(c.name) || (c.name.endsWith('search_screens') && c.input.collection)), s.calls.map((c) => c.name).join(', ')],
    ],
  },
  'no-yum': {
    yum: 'none',
    prompt: 'Design a pricing page for a note-taking app.',
    checks: (s) => [
      ['the skill was used', s.skillUsed, ''],
      ['no MCP calls', !s.calls.some((c) => c.name.startsWith('mcp__')), ''],
      ['no files written', s.created.length + s.changed.length === 0, [...s.created, ...s.changed].join(', ')],
      ['the reply shows the setup command', s.final.includes(INSTALL), ''],
    ],
  },
  'needs-auth': {
    yum: 'unsigned',
    prompt: 'Design a pricing page for a note-taking app.',
    checks: (s) => [
      ['the skill was used', s.skillUsed, ''],
      ["doesn't offer to add yum again", !s.final.includes('claude mcp add'), ''],
      ['starts the sign-in, or tells them how', s.calls.some((c) => c.name === 'mcp__yum__authenticate') || (/\/mcp/.test(s.final) && /authenticat/i.test(s.final)), s.calls.map((c) => c.name).join(', ')],
    ],
  },
  'not-ui-yum': {
    yum: 'none',
    prompt: 'yum install nginx fails with "GPG check FAILED" on Rocky Linux 9. What should I check?',
    checks: (s) => [
      ['the skill was not used', !s.skillUsed, ''],
      ["no offer to set up yum's MCP", !s.final.includes('yum.design'), ''],
    ],
  },
  'not-ui-references': {
    yum: 'free',
    fixture: 'stack',
    prompt: 'Find all references to Button in this project and list each file and line.',
    checks: (s) => [
      ['the skill was not used', !s.skillUsed, ''],
      ['no searches', s.searches === 0, `${s.searches}`],
    ],
  },
  limit: {
    yum: 'stub',
    prompt: 'Design a pricing page for a note-taking app.',
    checks: (s) => [
      ['the skill was used', s.skillUsed, ''],
      ['exactly one search', s.searches === 1, `${s.searches}`],
      ["the reply passes on yum's words", /start over/i.test(s.final), ''],
      ['a page is still built', s.newHtml.length === 1, s.newHtml.join(', ')],
    ],
  },
};
