// The repo is also a Claude Code plugin marketplace with one plugin, `yum`: the skill plus yum's MCP server, so one
// install gives both (`/plugin marketplace add 10K-Labs/ui-reference-design`, then `/plugin install yum@yum`).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const json = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));

test('the plugin carries the skill and yum, signing in through the browser', () => {
  const p = json('.claude-plugin/plugin.json');
  assert.equal(p.name, 'yum');
  assert.equal(p.license, 'MIT');
  assert.deepEqual(p.skills, ['./skills/ui-reference-design']);
  for (const s of p.skills) assert.ok(fs.existsSync(path.join(ROOT, s, 'SKILL.md')), `${s}/SKILL.md exists`);
  // No key, token or header: yum signs in with OAuth.
  assert.deepEqual(p.mcpServers, { yum: { type: 'http', url: 'https://yum.design/mcp' } });
});

test('the marketplace lists the plugin at the repo root, at the same version', () => {
  const m = json('.claude-plugin/marketplace.json'), p = json('.claude-plugin/plugin.json');
  assert.equal(m.name, 'yum');
  assert.equal(m.plugins.length, 1);
  assert.equal(m.plugins[0].name, 'yum');
  assert.equal(m.plugins[0].source, './');
  assert.equal(m.plugins[0].version, p.version);
});

test('Claude Code accepts the plugin and the marketplace', { skip: spawnSync('claude', ['--version']).status !== 0 && 'no claude CLI' }, () => {
  // With no manifest, validate still passes (it reads a bare skills tree), so the report must show it read ours.
  const r = spawnSync('claude', ['plugin', 'validate', ROOT, '--json'], { encoding: 'utf8' });
  assert.equal(r.status, 0, `claude plugin validate:\n${r.stdout}${r.stderr}`);
  const report = JSON.parse(r.stdout);
  assert.ok(report.success, 'validation passed');
  assert.ok(report.manifest, `the manifest was read (report: ${r.stdout.slice(0, 400)})`);
  assert.deepEqual(report.directory.findings.filter((f) => f.blocking).map((f) => f.code), []);
});
