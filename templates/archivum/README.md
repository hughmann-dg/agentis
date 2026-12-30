# Archivum

Archivum stores reviewed outputs for reuse across projects in this workspace.
Anyone with access to the directory may be able to read both the files and
their metadata. Keep confidential material outside that audience's reach.

## How records are arranged

Each publication creates a version under `<topic>/<artifact>/v0001/`,
then `v0002/` and so on. The directory contains the original file and
`record.json`. Keep them together. Choose stable topic and artifact names
so a correction can be published under the same pair.

## Find and use a record

Read `../Skills/agentis-retrieve/SKILL.md`. Search metadata, check the record
and inspect the actual file. Cite its full workspace-relative path including
the version. A higher version number alone does not establish relevance to a
particular time period or purpose.

## Add or correct a record

Ask the assistant to follow `../Skills/agentis-publish/SKILL.md`. Review the file and summary for
the intended audience. Publish a corrected version without editing previous
versions in place. Alert affected projects when a correction changes a decision.
If private information appears in a record, restrict access through the workspace
owner and follow the applicable incident process. A new version leaves earlier
copies in place.
