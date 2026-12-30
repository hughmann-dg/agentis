// Build reproducible uncompressed ZIPs from kit files or a fresh demo workspace.
import {
  lstatSync, mkdirSync, readFileSync, writeFileSync, mkdtempSync, readdirSync, rmSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as zlib from 'node:zlib';
import { tmpdir } from 'node:os';

const skills = ['agentis-start', 'agentis-maintain', 'agentis-handoff', 'agentis-publish', 'agentis-retrieve'];
const source = fileURLToPath(new URL('../skills', import.meta.url));

function checksum(data) {
  if (zlib.crc32) return zlib.crc32(data);
  // Node 20 lacks zlib.crc32. ZIP uses reflected CRC-32 with polynomial 0xedb88320.
  let value = 0xffffffff;
  for (const byte of data) {
    value ^= byte;
    for (let bit = 0; bit < 8; bit++) {
      value = (value >>> 1) ^ ((value & 1) ? 0xedb88320 : 0);
    }
  }
  return (value ^ 0xffffffff) >>> 0;
}

function zipEntry(path, data, offset) {
  const name = Buffer.from(path);
  // ZIP32, fixed date 1980-01-01, no host paths, comments or extras.
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4); // version needed
  local.writeUInt16LE(0x800, 6); // UTF-8
  local.writeUInt16LE(0x21, 12); // DOS date
  local.writeUInt32LE(checksum(data), 14);
  local.writeUInt32LE(data.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(name.length, 26);

  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(20, 4); // version made by
  local.copy(central, 6, 4); // shared header fields
  central.writeUInt32LE(offset, 42);
  if (path.endsWith('/')) central.writeUInt32LE(16, 38);
  return [Buffer.concat([local, name, data]), Buffer.concat([central, name])];
}

function zip(files) {
  const body = [], index = [];
  let offset = 0;
  for (const [path, data] of files) {
    const [entry, record] = zipEntry(path, data, offset);
    body.push(entry);
    index.push(record);
    offset += entry.length;
  }
  const directory = Buffer.concat(index);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...body, directory, end]);
}

function requireDirectory(path) {
  // lstat does not follow a symlink or a Windows junction at this component.
  if (!lstatSync(path).isDirectory()) throw new Error(`Expected a real directory: ${path}`);
}

async function starter() {
  const { init, newProject } = await import('../lib/workspace.mjs');
  const root = mkdtempSync(join(tmpdir(), 'agentis-blank-'));
  try {
    init(root);
    newProject(root, 'first-project');
    const files = [];
    function add(dir, prefix) {
      files.push([prefix + '/', Buffer.alloc(0)]);
      for (const name of readdirSync(dir).sort()) {
        const path = join(dir, name);
        const info = lstatSync(path);
        if (info.isDirectory()) add(path, prefix + '/' + name);
        else if (info.isFile() && info.nlink === 1) files.push([prefix + '/' + name, readFileSync(path)]);
        else throw new Error('Unexpected starter entry.');
      }
    }
    add(root, 'Agentis-Workspace');
    // Include the guide only in the downloadable starter, outside the managed
    // project and archive directories. Existing workspaces stay unchanged.
    const docs = fileURLToPath(new URL('../docs', import.meta.url));
    requireDirectory(docs);
    const guide = join(docs, 'Agentis-Guide.pdf');
    const info = lstatSync(guide);
    if (!info.isFile() || info.nlink !== 1) throw new Error('Expected a regular guide PDF.');
    files.push(['Agentis-Workspace/Agentis-Guide.pdf', readFileSync(guide)]);
    return zip(files);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

async function pack(args) {
  const includeStarter = args[0] === '--with-starter';
  if (includeStarter) args.shift();
  if (args.length !== 1 || !args[0].trim()) {
    throw new Error('Usage: node scripts/pack-skills.mjs [--with-starter] <fresh-output-directory>');
  }
  const output = resolve(args[0]);
  for (let dir = dirname(output); dir !== dirname(dir); dir = dirname(dir)) {
    requireDirectory(dir);
  }
  requireDirectory(source);
  const archives = skills.map(name => {
    const dir = join(source, name);
    requireDirectory(dir);
    const path = join(dir, 'SKILL.md');
    const info = lstatSync(path);
    if (!info.isFile() || info.nlink !== 1 || !info.size || info.size > 1024 * 1024) {
      throw new Error(`Expected a nonempty regular file up to 1 MiB: ${path}`);
    }
    return [`${name}.zip`, zip([[`${name}/SKILL.md`, readFileSync(path)]])];
  });
  if (includeStarter) archives.push(['agentis-starter.zip', await starter()]);
  // Validate all inputs before creating the destination. Existing folders are refused.
  mkdirSync(output);
  for (const [filename, bytes] of archives) {
    writeFileSync(join(output, filename), bytes, { flag: 'wx' });
    console.log(filename);
  }
}

try {
  await pack(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
