import * as fs from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const kit = fs.realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const marker = '.agentis.json';
const skills = ['start', 'maintain', 'handoff', 'publish', 'retrieve'];
const projectFiles = ['AGENTS.md', 'MEMORY.md', 'BRIEF.md'];

export function ensure(ok, message) {
  if (!ok) throw new Error(message);
}

const reserved = /^(con|aux|prn|nul|conin\$|conout\$|com[0-9¹²³]|lpt[0-9¹²³])(?: *\.|$)/i;

export function slug(value) {
  ensure(/^[a-z][a-z0-9-]{0,62}$/.test(value) && !value.endsWith('-') && !reserved.test(value),
    'Use a non-reserved name of 1–63 lowercase letters, digits or hyphens. Start with a letter and end with a letter or digit.');
  return value;
}

export function filename(value) {
  ensure(typeof value === 'string' && value.length > 0 && value === value.trim() &&
    !/^[.-]|[.]$|[<>:"/\\|?*\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/u.test(value) &&
    !reserved.test(value) && !/^record\.json$/i.test(value), 'Use a portable, visible filename other than record.json.');
  return value;
}

// Every component below the workspace is checked separately before descending.
export function directory(path, create = false) {
  if (create) {
    try { fs.mkdirSync(path); } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
  }
  ensure(fs.lstatSync(path).isDirectory(), 'Expected a directory without links at ' + path);
  return path;
}

export function file(path) {
  const st = fs.lstatSync(path);
  ensure(st.isFile() && st.nlink === 1, 'Expected an ordinary unlinked file at ' + path);
  return path;
}

export const read = path => fs.readFileSync(file(path), 'utf8');
export const write = (path, text) => fs.writeFileSync(path, text, { flag: 'wx' });
export const entries = path => fs.readdirSync(directory(path)).sort();

function outsideKit(path) {
  const rel = relative(kit, path);
  ensure(isAbsolute(rel) || rel === '..' || rel.startsWith('..' + sep),
    'Keep your workspace outside the Agentis kit. Try --root ../my-workspace.');
}

export function skillFiles() {
  return skills.map(name => join('agentis-' + name, 'SKILL.md'));
}

function clientFiles(root, dest, verify = false) {
  for (const name of ['CLAUDE.md', 'CLIENT.md', 'SKILLS.md']) {
    const target = join(dest, name);
    if (verify) ensure(read(target).trim(), 'Empty client instructions at ' + target);
    else copyText(join('templates', name), target);
  }
  const source = directory(join(root, 'Skills'));
  for (const client of ['.agents', '.claude']) {
    const local = directory(join(dest, client), !verify);
    const base = directory(join(local, 'skills'), !verify);
    for (const path of skillFiles()) {
      directory(join(source, dirname(path)));
      directory(join(base, dirname(path)), !verify);
      const body = read(join(source, path));
      const target = join(base, path);
      if (verify) ensure(body === read(target), 'Skill differs from workspace Skills. Review ' + target);
      else write(target, body);
    }
  }
}

function copyText(source, target, name = '') {
  write(target, read(join(kit, source)).replaceAll('{{name}}', name));
}

export function init(input) {
  const path = resolve(input);
  // Resolve the parent first so an alias cannot place private data in the kit.
  const parent = dirname(path);
  ensure(fs.existsSync(parent), 'Create the parent directory before running init.');
  outsideKit(join(fs.realpathSync(parent), relative(parent, path)));
  directory(path, true);
  const root = fs.realpathSync(path);
  outsideKit(root);
  ensure(entries(root).length === 0, 'Choose a new or empty workspace. Existing files were left intact.');
  for (const dir of ['HQ', 'Skills', 'Projects', 'Archivum']) fs.mkdirSync(join(root, dir));
  for (const name of ['AGENTS.md', 'MEMORY.md']) {
    copyText(join('templates', 'hq', name), join(root, 'HQ', name));
  }
  copyText('templates/archivum/README.md', join(root, 'Archivum', 'README.md'));
  for (const path of skillFiles()) {
    const target = join(root, 'Skills', path);
    fs.mkdirSync(dirname(target));
    copyText(join('skills', path), target);
  }
  clientFiles(root, join(root, 'HQ'));
  write(join(root, '.gitignore'), '# Private Agentis workspace\n*\n');
  write(join(root, marker), '{"format":"agentis","schema":1}\n');
  console.log('Workspace ready at ' + root + '\nNext: create a project with new <project> --root "' + root + '"');
}

export function workspace(input) {
  const root = fs.realpathSync(directory(resolve(input)));
  outsideKit(root);
  const info = JSON.parse(read(join(root, marker)));
  ensure(info?.format === 'agentis' && info.schema === 1, 'Expected an Agentis schema 1 workspace.');
  return root;
}

export function newProject(root, name) {
  const projects = directory(join(root, 'Projects'));
  const path = join(projects, slug(name));
  ensure(!fs.existsSync(path), 'Project already exists. Open it or choose another name.');
  const shared = directory(join(root, 'Skills'));
  for (const skill of skillFiles()) {
    const folder = join(shared, dirname(skill));
    ensure(fs.existsSync(folder), 'Missing bundled skill. Run upgrade --root on this workspace before creating a project.');
    directory(folder);
    file(join(shared, skill));
  }
  fs.mkdirSync(path);
  fs.mkdirSync(join(path, 'Working'));
  for (const f of projectFiles) copyText(join('templates', 'project', f), join(path, f), name);
  clientFiles(root, path);
  console.log('Open ' + path + ' in your assistant and describe the project in chat.');
}

export function list(root) {
  const projects = join(root, 'Projects');
  return entries(projects).filter(name => !name.startsWith('.')).map(name => {
    directory(join(projects, slug(name)));
    return name;
  });
}

export function working(root, project) {
  const projects = directory(join(root, 'Projects'));
  const path = directory(join(projects, slug(project)));
  return directory(join(path, 'Working'));
}

export function checkWorkspace(root) {
  function document(path) {
    ensure(read(path).trim(), 'Empty document at ' + path);
  }
  const hq = directory(join(root, 'HQ'));
  document(join(hq, 'AGENTS.md'));
  document(join(hq, 'MEMORY.md'));
  clientFiles(root, hq, true);
  const skillsPath = directory(join(root, 'Skills'));
  for (const path of skillFiles()) {
    directory(join(skillsPath, dirname(path)));
    document(join(skillsPath, path));
  }
  document(join(directory(join(root, 'Archivum')), 'README.md'));
  const projects = list(root);
  for (const project of projects) {
    const path = dirname(working(root, project));
    clientFiles(root, path, true);
    for (const f of projectFiles) document(join(path, f));
  }
  return projects.length;
}
