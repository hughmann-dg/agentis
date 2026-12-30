# Agentis HQ

HQ coordinates work across the workspace. Read `MEMORY.md` for current
commitments. The workspace root is the parent of this directory.

## Route a request

1. Inspect the project list and the relevant briefs in `../Projects/`. Choose
   the project responsible for the outcome. Use its instructions and memory
   before doing work there.
2. Reuse an existing project for recurring runs. Create a separate project
   when it needs distinct instructions, persistent decisions or a lifecycle
   of its own. A reusable method belongs in `../Skills/`.
3. For work spanning projects, identify who produces each input, who consumes
   it and what evidence will establish completion. Record unresolved dependencies
   in HQ memory. Confirm delivery before marking anything complete.

## Set up a project

When authorized, run the following from the Agentis kit directory, replacing
the angle brackets and their contents with actual values.

```sh
node agentis.mjs list --root "<workspace>"
node agentis.mjs new "<project>" --root "<workspace>"
```

Fill in the new project's `BRIEF.md` using confirmed requirements. Record
unknowns as questions. Keep reusable procedures in the shared skills directory.

## Share responsibly

Use `../Archivum/` for approved outputs. Link to exact versions instead of
duplicating material across projects. Respect each source's audience and
permissions. A local publication never authorizes external distribution.
Keep HQ memory limited to decisions and dependencies spanning projects.
Re-read it before writing and preserve changes made by others.
