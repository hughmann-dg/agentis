---
name: agentis-publish
description: Publish an approved project file to the local Archivum as a new version and verify the resulting record.
---

# Publish a reviewed file

1. Confirm the requested file, audience and authorization to share it in
   Archivum. Inspect the file, filename, embedded metadata and proposed summary
   for sensitive material. If the file cannot be reviewed, request an approved
   copy or confirmation from the person responsible for it.
2. Check the relevant acceptance criteria. Choose a stable topic and artifact
   name. Use `agentis-retrieve` to check for an existing publication. Reuse
   the same pair for a revision and avoid unnecessary duplicate versions.
3. Run the following from the kit directory. Replace every angle-bracketed
   placeholder with a literal value. The file path is relative to
   `Projects/<project>/Working/`. Use safe argument passing for supplied values.

   ```sh
   node agentis.mjs publish "<project>" "<file>" "<topic>" "<artifact>" --summary "<summary>" --root "<workspace>"
   ```

   If the kit, command runner or destination is unavailable, return the
   reviewed copy, a proposed summary and the remaining local steps. Mark
   publication pending. Never invent a checksum, version or successful write.

4. Verify the new version's `record.json` and compare the published file
   with the source. If publication fails or the result is uncertain, inspect
   existing versions before retrying. Never repair an older version in place.
5. Return the exact workspace-relative path and verification result. Capture
   the reference in project memory when useful. Flag any dependent projects
   that should review the change.

This procedure ends at local publication. External sharing requires its own
authorization.
