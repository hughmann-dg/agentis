#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { checkWorkspace, ensure, init, list, newProject, workspace } from './lib/workspace.mjs';
import { publish, records, search } from './lib/archivum.mjs';
import { upgrade } from './lib/upgrade.mjs';

const help = `Agentis · local workspace framework

Run from the kit directory. Supply --root <workspace> for each command.

  init                                          Create a separate workspace
  upgrade [--dry-run]                           Enable chat maintenance in an existing workspace
  new <project>                                 Create a project and client files
  list                                          List projects
  publish <project> <file> <topic> <artifact>   Add a version to local Archivum
          --summary "one line"                   File is relative to the project's Working folder
  search [query]                                Search publication metadata
  check                                         Verify workspace, skill copies and file hashes

Example: node agentis.mjs init --root ../my-workspace`;

function main() {
  const { values, positionals: [cmd, ...args] } = parseArgs({
    allowPositionals: true,
    options: { root: { type: 'string' }, summary: { type: 'string' }, 'dry-run': { type: 'boolean' }, help: { type: 'boolean', short: 'h' } },
  });
  if (values.help || cmd === 'help' || !cmd) return console.log(help);
  const arity = { init: 0, upgrade: 0, new: 1, list: 0, publish: 4, search: 1, check: 0 };
  ensure(Object.hasOwn(arity, cmd) && (args.length === arity[cmd] || (cmd === 'search' && !args.length)),
    'Unknown command or wrong argument count. See --help.');
  ensure(values.root?.trim(), 'Supply --root <workspace>. See --help.');
  ensure(cmd === 'publish' || values.summary === undefined, '--summary is for publish only.');
  ensure(cmd === 'upgrade' || !values['dry-run'], '--dry-run is for upgrade only.');
  if (cmd === 'init') return init(values.root);
  const root = workspace(values.root);
  switch (cmd) {
    case 'upgrade': return upgrade(root, values['dry-run']);
    case 'new': return newProject(root, args[0]);
    case 'list': return console.log(list(root).join('\n') || 'No projects yet.');
    case 'publish': return publish(root, args, values.summary);
    case 'search': return search(root, args[0]);
    case 'check': {
      const projects = checkWorkspace(root);
      let count = 0;
      for (const record of records(root, true)) count++;
      console.log('OK · ' + projects + ' project(s), ' + count + ' verified publication(s).');
      break;
    }
  }
}

try {
  main();
} catch (error) {
  console.error('Agentis: ' + error.message);
  process.exitCode = 1;
}
