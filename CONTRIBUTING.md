# Contributing

Use a fresh clone and disposable, fictional fixtures. Run `node --test` from the kit root. The suite uses only Node built-ins. Tests that need links may skip on restricted filesystems.

Keep public templates empty of working data. Never submit a real workspace, credentials, chat transcript, screenshot of private material or raw test log with machine paths. Inspect the entire staged diff before opening a pull request.

For template, skill or printable guide changes, regenerate the downloads in a fresh location. The starter includes the PDF from `docs/`. Check that it still reflects the steps in `docs/guide.md`.

```sh
node scripts/pack-skills.mjs --with-starter ../fresh-packages
```

Review the generated entries and compare them with the source. Replace only the corresponding ZIPs under `downloads/` and rerun the tests. The release tests compare the checked-in files byte for byte with new builds. The starter comes from an empty temporary workspace. Never build downloads by compressing an existing workspace.

Describe the behavior change, how you verified it and whether existing workspaces need a migration. Use a minimal synthetic example to report bugs. Please keep sensitive vulnerability details out of public issues.
