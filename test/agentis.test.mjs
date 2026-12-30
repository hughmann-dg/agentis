import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync,
  rmSync, statSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../agentis.mjs', import.meta.url));

function fixture(t) {
  const base = mkdtempSync(join(tmpdir(), 'agentis test '));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const root = join(base, 'Library Studio');
  const project = join(root, 'Projects', 'gallery');
  const working = join(project, 'Working');
  const archive = join(root, 'Archivum', 'exhibits', 'guide');

  function run(success, ...args) {
    const result = spawnSync(process.execPath, [cli, ...args], {
      cwd: base, encoding: 'utf8', timeout: 30000,
    });
    assert.ifError(result.error);
    assert.equal(result.signal, null);
    assert.equal(result.status === 0, success,
      `${args.join(' ')} returned ${result.status}\n${result.stdout}\n${result.stderr}`);
    return result.stdout;
  }

  const ok = (...args) => run(true, ...args, '--root', root);
  const fail = (...args) => run(false, ...args, '--root', root);
  const setup = () => {
    ok('init');
    ok('new', 'gallery');
  };
  return { base, root, project, working, archive, run, ok, fail, setup };
}

test('init requires an explicit, separate workspace and preserves existing files', t => {
  const { base, root, run, fail } = fixture(t);
  run(false, 'init');
  assert.deepEqual(readdirSync(base), []);
  run(false, 'init', '--root', dirname(cli));
  mkdirSync(root);
  const original = join(root, 'notes.md');
  writeFileSync(original, 'Keep this.');
  fail('init');
  assert.deepEqual(readdirSync(root), ['notes.md']);
  assert.equal(readFileSync(original, 'utf8'), 'Keep this.');
});

test('new renders a project once and leaves edited memory intact', t => {
  const { root, project, working, ok, fail, setup } = fixture(t);
  setup();
  for (const path of [
    'HQ/AGENTS.md', 'HQ/MEMORY.md', 'Archivum/README.md',
    'Skills/agentis-handoff/SKILL.md', 'Projects/gallery/BRIEF.md',
    'Projects/gallery/AGENTS.md', 'Projects/gallery/MEMORY.md',
  ]) {
    const body = readFileSync(join(root, path), 'utf8');
    assert.ok(body.trim(), path);
    assert.doesNotMatch(body, /{{name}}/);
  }
  assert.ok(statSync(working).isDirectory());
  const memory = join(project, 'MEMORY.md');
  writeFileSync(memory, 'Keep the guide accessible.');
  fail('new', 'gallery');
  fail('init');
  assert.equal(readFileSync(memory, 'utf8'), 'Keep the guide accessible.');
  ok('new', 'studio-two');
  const listing = ok('list');
  assert.match(listing, /gallery/);
  assert.match(listing, /studio-two/);
  ok('check');
});

test('publish preserves bytes, creates successive records and supports discovery', t => {
  const { working, archive, ok, fail, setup } = fixture(t);
  setup();
  const filename = 'Visitor Guide.pdf';
  const source = join(working, filename);
  const bytes = Buffer.from([0x25, 0x50, 0x44, 0x46, 0x00, 0xff, 0x0a]);
  writeFileSync(source, bytes);
  const summary = 'Accessible walking route';
  for (const version of ['v0001', 'v0002']) {
    ok('publish', 'gallery', filename, 'exhibits', 'guide', '--summary', summary);
    const dest = join(archive, version);
    const record = JSON.parse(readFileSync(join(dest, 'record.json'), 'utf8'));
    assert.equal(record.project, 'gallery');
    assert.equal(record.summary, summary);
    assert.equal(record.sha256, createHash('sha256').update(bytes).digest('hex'));
    assert.deepEqual(readFileSync(join(dest, filename)), bytes);
    assert.deepEqual(readFileSync(source), bytes);
  }
  writeFileSync(source, 'New draft');
  assert.deepEqual(readFileSync(join(archive, 'v0001', filename)), bytes);
  assert.match(ok('search'), /Accessible walking route/);
  assert.match(ok('search', 'WaLkInG'), /Accessible walking route/);
  ok('check');
  writeFileSync(join(archive, 'v0001', filename), 'Altered version');
  fail('check');
});

test('unportable slugs, missing sources and paths outside Working are refused', t => {
  const { root, project, working, archive, ok, fail, setup } = fixture(t);
  setup();
  for (const name of ['../outside', 'aux', 'com1', 'Two', 'a/b', 'end-', '1st']) {
    fail('new', name);
  }
  assert.equal(existsSync(join(root, 'outside')), false);
  writeFileSync(join(working, 'note.md'), 'Draft');
  for (const file of ['missing.md', '../MEMORY.md', join(project, 'BRIEF.md')]) {
    fail('publish', 'gallery', file, 'exhibits', 'guide', '--summary', 'Test');
  }
  fail('publish', 'gallery', 'note.md', '../outside', 'guide', '--summary', 'Test');
  fail('publish', 'gallery', 'note.md', 'exhibits', '../outside', '--summary', 'Test');
  assert.equal(existsSync(archive), false);
  assert.equal(existsSync(join(root, 'outside')), false);
  assert.equal(existsSync(join(root, 'Archivum', 'outside')), false);
  ok('check');
});

test('publishing rejects linked directories leading outside the project', t => {
  const { base, working, archive, fail, setup } = fixture(t);
  setup();
  const outside = join(base, 'unrelated');
  mkdirSync(outside);
  writeFileSync(join(outside, 'draft.md'), 'Outside');
  try {
    symlinkSync(outside, join(working, 'link'), process.platform === 'win32' ? 'junction' : 'dir');
  } catch (err) {
    if (['EPERM', 'EACCES', 'ENOSYS', 'ENOTSUP'].includes(err.code)) {
      return t.skip('Filesystem link creation unavailable');
    }
    throw err;
  }
  fail('publish', 'gallery', 'link/draft.md', 'exhibits', 'guide', '--summary', 'Test');
  assert.equal(existsSync(archive), false);
});
