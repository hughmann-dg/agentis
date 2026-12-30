import * as fs from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { directory, ensure, entries, file, filename, read, slug, working, write } from './workspace.mjs';

function digest(path) {
  const hash = createHash('sha256');
  const buf = Buffer.alloc(128 * 1024);
  const fd = fs.openSync(file(path), 'r');
  try {
    let n;
    while ((n = fs.readSync(fd, buf)) > 0) hash.update(buf.subarray(0, n));
    return hash.digest('hex');
  } finally {
    fs.closeSync(fd);
  }
}

function validateSummary(s) {
  ensure(typeof s === 'string' && s.trim() && s.length <= 300 &&
    !/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/u.test(s),
    'Supply --summary with a single line of 1–300 characters.');
}

function versionName(n) {
  ensure(n <= 9999, 'This artifact has reached the 9999-version limit.');
  return 'v' + String(n).padStart(4, '0');
}

function versions(path) {
  const names = entries(path).filter(name => name !== '.DS_Store');
  for (const [i, name] of names.entries()) {
    ensure(name === versionName(i + 1), 'Unexpected entry or version gap at ' + path + '. Check for an interrupted publication.');
    directory(join(path, name));
  }
  return names;
}

function recordAt(parent, topic, artifact, version, verify) {
  const dir = directory(join(parent, version));
  const r = JSON.parse(read(join(dir, 'record.json')));
  ensure(r?.schema === 1 && typeof r.project === 'string' && r.topic === topic &&
    r.artifact === artifact && r.version === version && typeof r.published === 'string' &&
    new Date(r.published).toISOString() === r.published && typeof r.sha256 === 'string' &&
    /^[a-f0-9]{64}$/.test(r.sha256), 'Invalid record at ' + dir);
  slug(r.project);
  validateSummary(r.summary);
  const path = file(join(dir, filename(r.file)));
  ensure(entries(dir).filter(n => n !== '.DS_Store').length === 2, 'Unexpected extra file in ' + dir);
  if (verify) ensure(digest(path) === r.sha256, 'Checksum mismatch at ' + path);
  return r;
}

function reference(r) {
  return ['Archivum', r.topic, r.artifact, r.version, r.file].join('/');
}

export function publish(root, [project, source, topic, artifact], summary) {
  validateSummary(summary);
  slug(topic);
  slug(artifact);
  const parts = source.split(/[\\/]/).map(filename);
  const name = parts.pop();
  let folder = working(root, project);
  for (const part of parts) folder = directory(join(folder, part));
  const original = file(join(folder, name));
  const hash = digest(original);
  const archive = directory(join(root, 'Archivum'));
  const category = directory(join(archive, topic), true);
  const target = directory(join(category, artifact), true);
  const existing = versions(target);
  if (existing.length) {
    const last = recordAt(target, topic, artifact, existing.at(-1), true);
    ensure(last.project === project, 'This artifact belongs to another project. Choose a different artifact name.');
  }
  const version = versionName(existing.length + 1);
  const record = {
    schema: 1, project, topic, artifact, version, file: name, summary: summary.trim(),
    published: new Date().toISOString(), sha256: hash,
  };

  // Stage both files on the same volume. A competing writer cannot replace
  // an already published, nonempty version directory with rename.
  const staging = fs.mkdtempSync(join(target, '.pending-'));
  try {
    const copy = join(staging, name);
    fs.copyFileSync(original, copy, fs.constants.COPYFILE_EXCL);
    ensure(digest(copy) === hash, 'Source changed while copying. Review before retrying.');
    write(join(staging, 'record.json'), JSON.stringify(record, null, 2) + '\n');
    fs.renameSync(staging, join(target, version));
  } catch (error) {
    // Only clear files created in this invocation's private staging folder.
    for (const f of [name, 'record.json']) fs.rmSync(join(staging, f), { force: true });
    fs.rmdirSync(staging);
    throw error;
  }
  console.log(reference(record) + '\nSHA-256 ' + hash);
}

export function* records(root, verify = false) {
  const archive = directory(join(root, 'Archivum'));
  for (const topic of entries(archive)) {
    if (topic === 'README.md' || topic === '.DS_Store') continue;
    const category = directory(join(archive, slug(topic)));
    for (const artifact of entries(category)) {
      if (artifact === '.DS_Store') continue;
      const target = directory(join(category, slug(artifact)));
      const names = versions(target);
      ensure(names.length, 'No completed version at ' + target);
      for (const version of names.reverse()) {
        yield recordAt(target, topic, artifact, version, verify);
      }
    }
  }
}

export function search(root, query = '') {
  let count = 0;
  for (const r of records(root)) {
    const row = [reference(r), r.project, r.published, r.summary].join(' | ');
    if (row.toLowerCase().includes(query.toLowerCase())) {
      console.log(row);
      count++;
    }
  }
  if (!count) console.log('No matching records.');
}
