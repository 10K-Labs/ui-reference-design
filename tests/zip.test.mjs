// `npm run zip` makes the archive Claude users upload. It must hold the skill as it is now: every file of the skill
// folder, and nothing else (not a file the folder has since dropped, not a .DS_Store).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const ZIP = path.join(ROOT, 'dist/ui-reference-design.zip');
const SKILL = path.join(ROOT, 'skills/ui-reference-design');
const entries = () => execFileSync('zipinfo', ['-1', ZIP], { encoding: 'utf8' }).split('\n').filter((l) => l && !l.endsWith('/')).sort();

test('the zip holds exactly the skill folder, as it is now', () => {
  // A stale archive: an old build with a file the skill no longer has.
  const stale = fs.mkdtempSync(path.join(ROOT, 'dist-stale-'));
  try {
    fs.mkdirSync(path.join(stale, 'ui-reference-design'), { recursive: true });
    fs.writeFileSync(path.join(stale, 'ui-reference-design/dropped.md'), 'old');
    fs.mkdirSync(path.dirname(ZIP), { recursive: true });
    fs.rmSync(ZIP, { force: true });
    execFileSync('zip', ['-qr', ZIP, 'ui-reference-design'], { cwd: stale });
  } finally { fs.rmSync(stale, { recursive: true, force: true }); }
  execFileSync('npm', ['run', 'zip', '--silent'], { cwd: ROOT, stdio: 'ignore' });
  const want = [];
  const walk = (d) => { for (const e of fs.readdirSync(path.join(SKILL, d), { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name !== '.DS_Store') want.push(path.join('ui-reference-design', p)); } };
  walk('');
  assert.deepEqual(entries(), want.sort());
  for (const f of want) {
    const inZip = execFileSync('unzip', ['-p', ZIP, f], { encoding: 'utf8' });
    assert.equal(inZip, fs.readFileSync(path.join(SKILL, f.replace(/^ui-reference-design\//, '')), 'utf8'), `${f} matches the skill`);
  }
});
