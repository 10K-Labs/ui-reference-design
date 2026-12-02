// Checks the skill folder against what the platforms require of a skill (Claude.ai's 200-character description, the
// Agent Skills frontmatter) and against the copy the design fixes: yum's address and each agent's setup command, which
// an agent copies as written, and the names of tools that do not exist here, which would send an agent looking for
// them. How agents behave with the skill is tested by the sessions in evals/.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const DIR = new URL('../skills/ui-reference-design/', import.meta.url).pathname;
const read = (f) => fs.readFileSync(path.join(DIR, f), 'utf8');
const exists = (f) => fs.existsSync(path.join(DIR, f));
/** Every file in the skill folder, as paths relative to it. */
const files = () => {
  const out = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(path.join(DIR, d), { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p); else out.push(p);
    }
  };
  if (fs.existsSync(DIR)) walk('');
  return out;
};
const REFERENCES = ['app-screens', 'craft', 'motion', 'pages', 'setup'];

test('frontmatter', () => {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(read('SKILL.md'));
  assert.ok(m, 'SKILL.md opens with a --- frontmatter block');
  const fields = Object.fromEntries(m[1].split('\n').map((l) => {
    const i = l.indexOf(':');
    return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
  }));
  assert.deepEqual(Object.keys(fields).sort(), ['description', 'name']);
  assert.equal(fields.name, 'ui-reference-design');
  const d = fields.description;
  assert.ok(d.length >= 80 && d.length <= 200, `description is ${d.length} characters; 80 to 200 wanted`);
  assert.doesNotMatch(d, /[<>]/);
});

test('size', () => {
  const lines = (f) => read(f).split('\n').length;
  assert.ok(exists('SKILL.md'), 'SKILL.md exists');
  assert.ok(lines('SKILL.md') <= 150, `SKILL.md has ${lines('SKILL.md')} lines; 150 at most`);
  for (const r of REFERENCES) if (exists(`reference/${r}.md`)) {
    assert.ok(lines(`reference/${r}.md`) <= 400, `reference/${r}.md has ${lines(`reference/${r}.md`)} lines; 400 at most`);
  }
});

test('text only', () => {
  const all = files();
  assert.ok(all.length > 0, 'the skill folder has files');
  assert.deepEqual(all.filter((f) => !f.endsWith('.md')), []);
});

test('links', () => {
  const linked = [...new Set([...read('SKILL.md').matchAll(/reference\/([a-z-]+)\.md/g)].map((m) => m[1]))].sort();
  const present = fs.readdirSync(path.join(DIR, 'reference')).map((f) => f.replace(/\.md$/, '')).sort();
  assert.deepEqual(linked, REFERENCES);
  assert.deepEqual(present, REFERENCES);
});

test('tools', () => {
  const s = read('SKILL.md');
  for (const t of ['search_screens', 'get_screen', 'more_like_this', 'list_collections', 'get_collection', 'plan: "free"', 'at most 3 searches', 'at most 6']) {
    assert.ok(s.includes(t), `SKILL.md mentions ${t}`);
  }
});

test('banned', () => {
  const BANNED = [/search_references/, /get_references/, /screenshot_design/, /design_variants/, /start_exploration/,
    /create_design/, /edit_design/, /update_design/, /wait_for_designs/, /get_reference_motion/, /find_photos/, /generate_image/,
    /view_canvas/, /data-aid/, /Also from/, /\b20 (free )?searches\b/, /\b20 a day\b/, /Bearer/];
  const all = files();
  assert.ok(all.length > 0, 'the skill folder has files');
  for (const f of all) for (const b of BANNED) assert.doesNotMatch(read(f), b, `${f} has ${b}`);
});

test('setup', () => {
  const s = read('reference/setup.md');
  for (const t of [
    'https://yum.design/mcp',
    'claude mcp add --transport http --scope user yum https://yum.design/mcp',
    'claude mcp list',
    '`/mcp`, pick yum',
    'already exists',
    '~/.cursor/mcp.json',
    '"yum": { "url": "https://yum.design/mcp" }',
    'codex mcp add yum --url https://yum.design/mcp',
    'codex mcp login yum',
    '~/.codeium/windsurf/mcp_config.json',
    '"yum": { "serverUrl": "https://yum.design/mcp" }',
    'Add custom connector',
  ]) assert.ok(s.includes(t), `setup.md has ${t}`);
});

