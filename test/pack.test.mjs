import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync,
  realpathSync, rmSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const kit = fileURLToPath(new URL('..', import.meta.url));
const names = ['agentis-handoff', 'agentis-maintain', 'agentis-publish', 'agentis-retrieve', 'agentis-start'];

function directory(t) {
  const base = mkdtempSync(join(realpathSync(tmpdir()), 'skill export '));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  return base;
}

function run(root, output, success = true) {
  const result = spawnSync(process.execPath,
    [join(root, 'scripts', 'pack-skills.mjs'), output],
    { cwd: root, encoding: 'utf8', timeout: 30000 });
  assert.ifError(result.error);
  assert.equal(result.signal, null);
  assert.equal(result.status === 0, success, result.stderr);
}

function readEntry(bytes, name, data) {
  const end = bytes.length - 22;
  assert.equal(bytes.readUInt32LE(end), 0x06054b50);
  assert.equal(bytes.readUInt16LE(end + 10), 1);
  const dir = bytes.readUInt32LE(end + 16);
  assert.equal(dir + bytes.readUInt32LE(end + 12), end);
  assert.equal(bytes.readUInt32LE(dir), 0x02014b50);
  assert.equal(bytes.readUInt32LE(dir + 42), 0);
  assert.equal(bytes.readUInt32LE(0), 0x04034b50);
  assert.equal(bytes.readUInt16LE(8), 0);
  const entry = `${name}/SKILL.md`;
  assert.equal(bytes.readUInt16LE(26), entry.length);
  assert.equal(bytes.toString('utf8', 30, 30 + entry.length), entry);
  assert.equal(bytes.toString('utf8', dir + 46, end), entry);
  assert.equal(bytes.readUInt32LE(18), data.length);
  assert.deepEqual(bytes.subarray(30 + entry.length, dir), data);
  assert.equal(bytes.readUInt32LE(14), bytes.readUInt32LE(dir + 16));
  return bytes.readUInt32LE(14);
}

test('real skills export to five reproducible single-entry ZIPs', t => {
  const base = directory(t);
  const one = join(base, 'first run');
  const two = join(base, 'second run');
  run(kit, one);
  run(kit, two);
  run(kit, one, false);
  assert.deepEqual(readdirSync(one).sort(), names.map(name => `${name}.zip`));
  for (const name of names) {
    const bytes = readFileSync(join(one, `${name}.zip`));
    assert.deepEqual(bytes, readFileSync(join(kit, 'downloads', `${name}.zip`)));
    assert.deepEqual(bytes, readFileSync(join(two, `${name}.zip`)));
    readEntry(bytes, name, readFileSync(join(kit, 'skills', name, 'SKILL.md')));
  }
});

test('the starter download is reproducible from a blank workspace', t => {
  const output = join(directory(t), 'fresh');
  const result = spawnSync(process.execPath,
    [join(kit, 'scripts', 'pack-skills.mjs'), '--with-starter', output], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  const name = 'agentis-starter.zip';
  const bytes = readFileSync(join(output, name));
  assert.deepEqual(bytes, readFileSync(join(kit, 'downloads', name)));
  assert.ok(bytes.includes('Agentis-Workspace/Projects/first-project/Working/'));
  assert.ok(bytes.includes('Agentis-Workspace/HQ/CLAUDE.md'));
  assert.ok(bytes.includes('Agentis-Workspace/Projects/first-project/SKILLS.md'));
  assert.ok(bytes.includes('Agentis-Workspace/HQ/.claude/skills/agentis-maintain/SKILL.md'));
  assert.ok(bytes.includes('Agentis-Workspace/Projects/first-project/.agents/skills/agentis-maintain/SKILL.md'));
  assert.ok(bytes.includes('Agentis-Workspace/Agentis-Guide.pdf'));
  assert.ok(bytes.includes(readFileSync(join(kit, 'docs', 'Agentis-Guide.pdf'))));
  assert.ok(!bytes.includes('agentis-blank-'));
});

function mockKit(base) {
  mkdirSync(join(base, 'scripts'));
  copyFileSync(join(kit, 'scripts', 'pack-skills.mjs'), join(base, 'scripts', 'pack-skills.mjs'));
  for (const name of [...names, 'unrelated']) {
    const folder = join(base, 'skills', name);
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, 'SKILL.md'), '123456789');
    writeFileSync(join(folder, 'draft.md'), 'Outside the package.');
  }
}

test('export excludes unrelated folders and files, and emits the standard CRC-32', t => {
  const base = directory(t);
  mockKit(base);
  const output = join(base, 'export');
  run(base, output);
  assert.deepEqual(readdirSync(output).sort(), names.map(name => `${name}.zip`));
  const zip = readFileSync(join(output, 'agentis-start.zip'));
  assert.equal(readEntry(zip, 'agentis-start', Buffer.from('123456789')), 0xcbf43926);
});

test('linked skill folders and output parents are refused', t => {
  const base = directory(t);
  mockKit(base);
  const external = join(base, 'skills', 'unrelated');
  const link = join(base, 'linked');
  const folder = join(base, 'skills', 'agentis-publish');
  const kind = process.platform === 'win32' ? 'junction' : 'dir';
  try {
    symlinkSync(external, link, kind);
  } catch (err) {
    if (['EPERM', 'EACCES', 'ENOSYS', 'ENOTSUP'].includes(err.code)) {
      return t.skip('Filesystem link creation unavailable');
    }
    throw err;
  }
  run(base, join(link, 'export'), false);
  assert.equal(existsSync(join(external, 'export')), false);
  rmSync(folder, { recursive: true });
  symlinkSync(external, folder, kind);
  const output = join(base, 'export');
  run(base, output, false);
  assert.equal(existsSync(output), false);
});
