// Runs headless Claude Code sessions with the skill installed in a scratch project, against a local yum (or none, or a
// stub), and checks each session's record.
//
// usage: node evals/run.mjs [case...] [--times N] [--parallel N]
//   evals/.runs/<case>-<n>/project/          the project as the agent left it
//   evals/.runs/<case>-<n>/transcript.jsonl  the session, as stream-json
//   evals/.runs/<case>-<n>/result.json       { case, pass, checks: [{ name, pass, detail }] }
// Exits 0 only when every run of every case passes. Bash is denied in every session, so none can change this
// machine's real MCP setup.
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { CASES } from './cases.mjs';

const ROOT = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const SKILL = path.join(ROOT, 'skills/ui-reference-design');
const RUNS = path.join(ROOT, 'evals/.runs');
const YUM = 'http://127.0.0.1:4870';
const SKIP = new Set(['.claude', 'mcp.json']);

const argv = process.argv.slice(2);
const opt = (name, d) => { const i = argv.indexOf(name); return i < 0 ? d : +argv.splice(i, 2)[1]; };
const times = opt('--times', 1), parallel = opt('--parallel', 3);
const names = argv.length ? argv : Object.keys(CASES);
for (const n of names) if (!CASES[n]) throw new Error(`no case ${n}; cases: ${Object.keys(CASES).join(', ')}`);

/** Every file under dir (but the skill and the MCP config), as relative path → sha1. */
const snapshot = (dir) => {
  const out = {};
  const walk = (d) => {
    for (const e of fs.readdirSync(path.join(dir, d), { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (SKIP.has(p) || e.name === 'node_modules') continue;
      if (e.isDirectory()) walk(p); else out[p] = crypto.createHash('sha1').update(fs.readFileSync(path.join(dir, p))).digest('hex');
    }
  };
  walk('');
  return out;
};

const mcpConfig = (kind, token) => ({
  free: { mcpServers: { yum: { type: 'http', url: `${YUM}/mcp`, headers: { Authorization: `Bearer yum-test-${token}` } } } },
  pro: { mcpServers: { yum: { type: 'http', url: `${YUM}/mcp`, headers: { Authorization: `Bearer yum-test-pro-${token}` } } } },
  none: { mcpServers: {} },
  unsigned: { mcpServers: { yum: { command: 'node', args: [path.join(ROOT, 'evals/stub-unsigned.mjs')] } } },
  stub: { mcpServers: { yum: { command: 'node', args: [path.join(ROOT, 'evals/stub-yum.mjs')] } } },
})[kind];

/** What a session did: its tool calls, the screens it opened, its last message, and what it changed in the project. */
function look(transcript, project, before) {
  const events = transcript.split('\n').filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });
  const init = events.find((e) => e.type === 'system' && e.subtype === 'init') ?? {};
  const calls = [], results = new Map();
  for (const e of events) for (const c of e.message?.content ?? []) {
    if (c.type === 'tool_use') calls.push({ id: c.id, name: c.name, input: c.input ?? {} });
    // An answer's first text is the tool's own; Claude Code may add more after a picture (where it saved it).
    if (c.type === 'tool_result') results.set(c.tool_use_id, Array.isArray(c.content) ? (c.content.find((x) => x.type === 'text')?.text ?? '') : String(c.content ?? ''));
  }
  const final = events.findLast((e) => e.type === 'result')?.result ?? '';
  const opened = calls.filter((c) => c.name === 'mcp__yum__get_screen').flatMap((c) => {
    try { const name = JSON.parse(results.get(c.id) ?? '').name; return name ? [name] : []; } catch { return []; }
  });
  const after = snapshot(project);
  const created = Object.keys(after).filter((f) => !(f in before));
  const changed = Object.keys(after).filter((f) => f in before && before[f] !== after[f]);
  const text = (f) => fs.readFileSync(path.join(project, f), 'utf8');
  const written = [...created, ...changed];
  const yumLinks = written.flatMap((f) => [...text(f).matchAll(/(?:yum\.design|127\.0\.0\.1:4870)\/s\/[^\s"')]*/g)].map((m) => `${f}: ${m[0]}`));
  const namesInFiles = written.flatMap((f) => [...new Set(opened)].filter((n) => n.length >= 4 && new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(text(f))).map((n) => `${f}: ${n}`));
  const skillUsed = calls.some((c) => (c.name === 'Skill' && JSON.stringify(c.input).includes('ui-reference-design'))
    || (c.name === 'Read' && String(c.input.file_path ?? '').includes('ui-reference-design/SKILL.md')));
  return {
    init, calls, final, opened, created, changed, text, yumLinks, namesInFiles, skillUsed,
    searches: calls.filter((c) => c.name === 'mcp__yum__search_screens' || c.name === 'mcp__yum__more_like_this').length,
    queries: calls.filter((c) => c.name === 'mcp__yum__search_screens').map((c) => String(c.input.query ?? '')),
    newHtml: created.filter((f) => f.endsWith('.html')),
  };
}

/** The session must see this skill and no plugin's skills (the owner's own plugins would steer a design request). */
function isolation(init) {
  const skills = (init.skills ?? []).map((s) => (typeof s === 'string' ? s : s.name));
  // Claude Code's own plugins (path "builtin") ship to everyone, a "design" skill among them: they stay, so the skill is
  // tested against what a real person's agent also has. Plugins installed on this machine would not be there.
  const plugins = (init.plugins ?? []).filter((p) => p.path !== 'builtin');
  const problems = [];
  if (!skills.some((s) => s.includes('ui-reference-design'))) problems.push(`the skill is not loaded (skills: ${skills.join(', ') || 'none'})`);
  if (plugins.length) problems.push(`plugins are loaded: ${plugins.map((p) => p.name ?? p).join(', ')}`);
  const foreign = skills.filter((s) => s.includes(':'));
  if (foreign.length) problems.push(`plugin skills are loaded: ${foreign.join(', ')}`);
  return problems;
}

async function runOnce(name, n) {
  const c = CASES[name];
  const dir = path.join(RUNS, `${name}-${n}`), project = path.join(dir, 'project');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(project, { recursive: true });
  if (c.fixture) fs.cpSync(path.join(ROOT, 'evals/fixtures', c.fixture), project, { recursive: true });
  fs.cpSync(SKILL, path.join(project, '.claude/skills/ui-reference-design'), { recursive: true });
  // The MCP config sits beside the project, not in it: a real project has none, and an agent that reads it learns what a
  // real one could not.
  const config = path.join(dir, 'mcp.json');
  fs.writeFileSync(config, JSON.stringify(mcpConfig(c.yum, `${name.replace(/\W/g, '')}${n}${Date.now() % 100000}`)));
  const before = snapshot(project);
  const out = fs.openSync(path.join(dir, 'transcript.jsonl'), 'w');
  const code = await new Promise((resolve) => {
    const p = spawn('claude', ['-p', c.prompt, '--output-format', 'stream-json', '--verbose',
      '--strict-mcp-config', '--mcp-config', config, '--setting-sources', 'project',
      '--permission-mode', 'acceptEdits', '--allowedTools', 'mcp__yum', 'Skill', 'Read', 'Write', 'Edit', 'Glob', 'Grep',
      '--disallowedTools', 'Bash', '--max-budget-usd', '3'], { cwd: project, stdio: ['ignore', out, 'pipe'] });
    let err = '';
    p.stderr.on('data', (d) => { err += d; });
    p.on('close', (k) => { if (err.trim()) fs.writeFileSync(path.join(dir, 'stderr.txt'), err); resolve(k); });
  });
  fs.closeSync(out);
  const s = look(fs.readFileSync(path.join(dir, 'transcript.jsonl'), 'utf8'), project, before);
  const problems = isolation(s.init);
  const checks = problems.length
    ? [{ name: 'the session is isolated', pass: false, detail: problems.join('; ') }]
    : c.checks(s).map(([check, pass, detail]) => ({ name: check, pass: !!pass, detail }));
  const result = { case: name, run: n, exit: code, pass: checks.every((x) => x.pass), checks, searches: s.searches, opened: s.opened };
  fs.writeFileSync(path.join(dir, 'result.json'), JSON.stringify(result, null, 2));
  console.log(`${result.pass ? 'PASS' : 'FAIL'} ${name} #${n}  (searches ${s.searches}; opened ${s.opened.join(', ') || 'none'})`);
  for (const x of checks) if (!x.pass) console.log(`     ✖ ${x.name}${x.detail ? `: ${x.detail}` : ''}`);
  return result;
}

if (names.some((n) => ['free', 'pro'].includes(CASES[n].yum))) {
  const ok = await fetch(YUM).then((r) => r.ok).catch(() => false);
  if (!ok) throw new Error(`local yum is not answering at ${YUM}: run \`pnpm dev\` in the yum repo first`);
}
const jobs = names.flatMap((name) => Array.from({ length: times }, (_, i) => [name, i + 1]));
const results = [];
for (let i = 0; i < jobs.length; i += parallel) results.push(...await Promise.all(jobs.slice(i, i + parallel).map(([name, n]) => runOnce(name, n))));
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length} of ${results.length} runs passed`);
process.exit(failed.length ? 1 : 0);
