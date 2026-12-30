import assert from 'node:assert/strict';
import { test } from 'node:test';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import * as fs from 'node:fs';
import { init, newProject, checkWorkspace, read } from '../lib/workspace.mjs';
import { upgrade } from '../lib/upgrade.mjs';

function older(t) {
  const root = fs.mkdtempSync(join(tmpdir(), 'agentis upgrade '));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  init(root);
  newProject(root, 'gallery');
  const project = join(root, 'Projects', 'gallery');
  const hq = join(root, 'HQ');
  const bases = [join(root, 'Skills')];
  for (const part of [hq, project]) {
    fs.unlinkSync(join(part, 'SKILLS.md'));
    for (const client of ['.claude', '.agents']) bases.push(join(part, client, 'skills'));
  }
  for (const base of bases) fs.rmSync(join(base, 'agentis-maintain'), { recursive: true });
  const rules = '# Gallery rules\n\nAlways keep the original title.\n';
  fs.writeFileSync(join(project, 'AGENTS.md'), rules);
  fs.writeFileSync(join(project, 'BRIEF.md'), 'A weekly notice');
  fs.writeFileSync(join(project, 'Working', 'original.txt'), 'Keep this draft.');
  fs.writeFileSync(join(project, 'MEMORY.md'), 'Awaiting review');
  return {root, project, rules, bases};
}

function snapshot(root) {
  return fs.readdirSync(root, {recursive:true}).sort().map(name => {
    const p = join(root, name);
    return [name, fs.lstatSync(p).isFile() ? fs.readFileSync(p, 'base64') : 'dir'];
  });
}

test('upgrade previews changes, preserves user data, backs up changed rules and is idempotent', t => {
  const {root, project, rules, bases} = older(t);
  const before = snapshot(root);
  upgrade(root, true);
  assert.deepEqual(snapshot(root), before);
  assert.throws(() => newProject(root, 'outreach'), /upgrade/);
  assert.ok(!fs.existsSync(join(root, 'Projects', 'outreach')));
  upgrade(root);
  assert.equal(checkWorkspace(root), 1);
  const updated = read(join(project, 'AGENTS.md'));
  assert.ok(updated.startsWith(rules));
  assert.match(updated, /agentis-maintain/);
  assert.equal(read(join(project, 'BRIEF.md')), 'A weekly notice');
  assert.equal(read(join(project, 'Working', 'original.txt')), 'Keep this draft.');
  assert.equal(read(join(project, 'MEMORY.md')), 'Awaiting review');
  assert.match(read(join(project, 'SKILLS.md')), /agentis-maintain/);
  assert.ok(!fs.existsSync(join(root, 'HQ', 'BRIEF.md')));
  for (const base of bases) assert.match(read(join(base, 'agentis-maintain', 'SKILL.md')), /name: agentis-maintain/);
  const backup = fs.readdirSync(root).find(x => x.startsWith('.agentis-backup-'));
  assert.equal(read(join(root, backup, 'Projects', 'gallery', 'AGENTS.md')), rules);
  const after = snapshot(root);
  upgrade(root);
  assert.deepEqual(snapshot(root), after);
});

test('customized client skill stops upgrade before the first change', t => {
  const {project, root} = older(t);
  fs.writeFileSync(join(project, '.claude', 'skills', 'agentis-start', 'SKILL.md'), 'Custom workflow');
  const before = snapshot(root);
  assert.throws(() => upgrade(root), /Customized skill/);
  assert.deepEqual(snapshot(root), before);
});

test('a local procedure catalog survives an upgrade, including its own edits', t => {
  const {project, root} = older(t);
  fs.writeFileSync(join(project, 'SKILLS.md'), '# Repeat this review\n\nVerify the exhibit number.');
  upgrade(root);
  assert.equal(read(join(project, 'SKILLS.md')), '# Repeat this review\n\nVerify the exhibit number.');
});
