# One guide, two projects

The fictional North Hall gallery wants to share an accessible route with visitors. The gallery team maintains the facts. The outreach team uses them in a newsletter. Try this in a disposable workspace to see how a correction travels between projects.

## 1. Set up the workspace

Open a terminal in the extracted kit, alongside `agentis.mjs`. Keep that directory open for every command below. Use a fresh path for `../demo-space`. If it already contains files, choose another name throughout.

```sh
node agentis.mjs init --root ../demo-space
node agentis.mjs new gallery --root ../demo-space
node agentis.mjs new outreach --root ../demo-space
node agentis.mjs list --root ../demo-space
```

Look for both `gallery` and `outreach` in the list. Each has its own brief, instructions and memory. Both can refer to the same Archivum.

## 2. Draft and review

In your editor, create `../demo-space/Projects/gallery/Working/guide.md` and save this sample text.

```markdown
# North Hall visitor guide

Use the east entrance for step-free access.
Follow the blue signs to the lift beside the information desk.
```

Try this prompt with an assistant that has access to the gallery project.

> Read AGENTS.md, MEMORY.md and BRIEF.md. Review Working/guide.md for directions that depend on color alone. Suggest one edit using only the supplied facts. Leave the file unchanged.

As the reviewer, decide whether to accept the suggestion. For this exercise, replace the second sentence with “The lift is beside the information desk.” In a real venue, verify the route with the people who maintain it before sharing.

## 3. Share the approved guide

```sh
node agentis.mjs publish gallery guide.md exhibits guide --summary "North Hall step-free entrance and lift" --root ../demo-space
node agentis.mjs search guide --root ../demo-space
node agentis.mjs check --root ../demo-space
```

Open `../demo-space/Archivum/exhibits/guide/v0001/`. It contains the reviewed `guide.md` and a `record.json` with the source project, summary and file checksum. Publishing here creates a local copy. It does not send a newsletter or post anything online.

## 4. Hand off to outreach

Open a fresh session with access to the outreach project and read access to the published guide. Try this prompt.

> Read the outreach instructions, brief and memory. Use Archivum/exhibits/guide/v0001/guide.md to draft a two-sentence visitor notice. Put the source path below the draft for review. Flag any missing details. Do not send it.

Record a short handoff in `Projects/outreach/MEMORY.md` after reviewing the draft.

> Visitor notice drafted from Archivum/exhibits/guide/v0001/guide.md. Awaiting final review. Check for a newer version before sending.

## 5. Publish a correction

Suppose the gallery confirms that the step-free entrance has moved. Change “east” to “west” in the gallery's **Working** copy. Review it, then run the following commands.

```sh
node agentis.mjs publish gallery guide.md exhibits guide --summary "North Hall step-free access moved to the west entrance" --root ../demo-space
node agentis.mjs search guide --root ../demo-space
node agentis.mjs check --root ../demo-space
```

Compare the two published copies. Version `v0001` still says east. Version `v0002` says west. The outreach draft still references the earlier version. Ask the assistant to update the draft, verify the new direction and record the new source path in the handoff. That last review is what keeps an old instruction out of the newsletter.
