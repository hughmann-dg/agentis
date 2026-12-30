import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { checkWorkspace, init, newProject } from '../lib/workspace.mjs';
import { records, publish } from '../lib/archivum.mjs';

function space(t) {
  const root = mkdtempSync(join(tmpdir(), 'agentis-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  init(root);
  newProject(root, 'gallery');
  return root;
}

test('HQ and projects use one rulebook with matching client skills and empty memory sections', t => {
  const root = space(t);
  const read = path => readFileSync(path, 'utf8');
  const skills = readdirSync(join(root, 'Skills'));
  assert.equal(skills.length, 5);
  assert.ok(skills.includes('agentis-maintain'));
  for (const folder of ['HQ', 'Projects/gallery']) {
    const path = join(root, folder);
    assert.match(read(join(path, 'SKILLS.md')), /agentis-maintain/);
    for (const name of ['AGENTS.md', 'CLIENT.md']) {
      assert.match(read(join(path, name)), /SKILLS\.md/);
    }
    assert.equal(read(join(path, 'CLAUDE.md')).trim(), '@AGENTS.md');
    assert.match(read(join(path, 'CLIENT.md')), /AGENTS\.md and MEMORY\.md/);
    const memory = read(join(path, 'MEMORY.md')).replace(/<!--.*?-->/gs, '').replace(/^#.*$/gm, '');
    assert.equal(memory.trim(), '');
    for (const name of skills) {
      const body = read(join(root, 'Skills', name, 'SKILL.md'));
      assert.ok(body.startsWith('---\nname: ' + name + '\ndescription: '));
      for (const client of ['.claude', '.agents']) {
        assert.equal(read(join(path, client, 'skills', name, 'SKILL.md')), body);
      }
    }
  }
  assert.equal(checkWorkspace(root), 1);
  writeFileSync(join(root, 'HQ', '.agents', 'skills', skills[0], 'SKILL.md'), 'A local edit');
  assert.throws(() => checkWorkspace(root), /Skill differs/);
});

test('another project cannot silently take ownership of a published series', t => {
  const root = space(t);
  newProject(root, 'outreach');
  for (const project of ['gallery', 'outreach']) {
    writeFileSync(join(root, 'Projects', project, 'Working', 'guide.md'), project);
  }
  const share = project => publish(root, [project, 'guide.md', 'exhibits', 'guide'], 'Visitor guide');
  share('gallery');
  assert.throws(() => share('outreach'), /another project/);
  assert.equal(Array.from(records(root, true)).length, 1);
  const path = join(root, 'Archivum', 'exhibits', 'guide', 'v0001', 'record.json');
  const metadata = JSON.parse(readFileSync(path, 'utf8'));
  metadata.file = '../outside';
  writeFileSync(path, JSON.stringify(metadata));
  assert.throws(() => Array.from(records(root)), /portable/);
});
