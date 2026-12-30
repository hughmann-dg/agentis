# What is Agentis, and why use it?

[Printable guide (PDF)](Agentis-Guide.pdf) · [Blank workspace](../downloads/agentis-starter.zip) · [Assistant setup](clients.md)

**Tell the assistant what you want, correct it when necessary and return later.** In a connected project with write access, the assistant uses Agentis to maintain the project files as you work. You can use one assistant or move between Claude and ChatGPT. You never have to write or organize the Markdown yourself.

Imagine you write a visitor notice every week. Last week you removed a direction that relied on the color of a sign. This week a new chat puts it back. You could find the old conversation and explain the change again. With Agentis you can say, “For all future notices, give directions without relying on color.” The assistant saves that rule beside the work. The next session can read it before drafting.

Agentis is a **workspace framework**. That means it provides a way to organize work, along with templates and optional tools. You supply the assistant and decide what it may read, change and share. The files remain readable in a text editor even if you switch tools.

## When is it worth the setup?

| If you often… | Agentis gives you… |
| --- | --- |
| Repeat the same instructions | A rulebook the assistant updates from your corrections. |
| Lose track of what was agreed | A short decision record with the reason and next action. |
| Change assistants or return after a break | A way to verify the current state from the actual files. |
| Reuse someone else's work | A way to cite a reviewed version and check whether a later one exists. |

For a one-off question, a regular chat is usually enough. Start using Agentis when you have something worth carrying into the next session. You can start with a single project and leave the rest alone.

## How the pieces fit

A **project** is an ongoing responsibility, such as maintaining visitor information. A **skill** is a procedure you can repeat, such as checking a source. One **task** might be to revise this week's notice. The **output** is the notice itself.

| Question | Where to look | Example |
| --- | --- | --- |
| What are we trying to achieve? | `BRIEF.md` | Visitors can find a step-free route. |
| What stays true across tasks? | `AGENTS.md` | Give directions that work without color cues. |
| What changed, and what happens next? | `MEMORY.md` | The draft is ready for a check at the east entrance. |
| What are we editing? | `Working/` | The current notice and its source notes. |
| What checks do we repeat here? | `SKILLS.md` | Before review, check the word count and both locations. |
| What procedures come with Agentis? | `Skills/` | Maintain project files and hand off work to another session. |
| What can another project rely on? | `Archivum/` | A reviewed version of the notice. |
| Who coordinates multiple projects? | `HQ/` | Track whether the newsletter team has received the correction. |

The first five entries live in the project. The last three belong to the workspace. `SKILLS.md` is the project's catalog of reusable procedures. It can hold the steps in plain text. A native skill uses a separate `SKILL.md` in a skill folder. The assistant can prepare a native copy when needed and supported. Writing an entry in the catalog alone does not install a skill in another client.

## Try your first handoff

This exercise uses fictional information. You need one assistant and two conversations. The starter includes the procedures. You can skip the terminal and separate skill downloads.

### 1. Open a private workspace

Download [agentis-starter.zip](../downloads/agentis-starter.zip) using **Download raw file** on GitHub. Extract it outside the source repository and keep the hidden folders. Open `Agentis-Workspace/Projects/first-project/` with your assistant. Allow it to read and write this folder.

- **ChatGPT Work or Claude Cowork** — Connect the folder where supported. If needed, give the assistant `CLIENT.md` and ask it to follow the included instructions. See [client setup](clients.md) for the one-time options.
- **Codex or Claude Code** — Start a local session in the project folder. Codex uses `AGENTS.md`. Claude Code's `CLAUDE.md` imports the same rules.
- **Chat with uploads only** — Provide approved snapshots and `CLIENT.md`. Ask for complete replacement downloads if available. Uploading files does not grant permission to edit the originals. For automatic local updates, move to a client with authorized write access.

Already using an earlier starter? [Upgrade the existing workspace](clients.md#upgrade-an-existing-workspace) before trying this exercise.

### 2. Give the assistant a small job

> We write weekly visitor notices for North Hall. Always give directions without relying on color. Draft up to 30 words using only these facts. The east entrance is step-free. The lift is beside the information desk. Save the draft as notice.md and wait for review.

The assistant should capture the purpose, facts and publication limit in the brief, save the standing rule about color and create `Working/notice.md`. An acceptable draft would read “Use the east entrance for step-free access. The lift is beside the information desk.”

### 3. Correct the project in chat

> Correction for future notices — the limit is 25 words. Before each review, check the word count and verify both locations against the supplied facts. Keep a pending action for Thursday to ask the front desk to verify the route before approval. Do not schedule anything or contact anyone.

A good response tells you what was saved and what is still pending. The assistant should replace the active limit, keep the rule about color, record the reusable review procedure and leave the verification as an open action. A pending action is a project note. It does not create a calendar reminder or send a message.

You can control what persists without naming any files.

| Say this | Expected effect |
| --- | --- |
| “For this draft only, use a title.” | Change this draft. Leave the standing format alone. |
| “From now on, use a title.” | Save the standing rule for future work. |
| “What if we used 20 words?” | Discuss the option. Keep the existing 25-word limit. |
| “Read only. Check our policy.” | Report the result without editing any file, including memory. |
| “Keep the 25-word limit.” | If that is already the current rule, leave the files unchanged. |

### 4. Test a fresh conversation

Start a new chat in the same project, optionally with another assistant. For an upload-only client, provide current, approved snapshots. Leave the answer out of your prompt.

> Read only. What is the current word limit, what checks do we repeat, and what still needs to happen before approval? Cite the saved sources. Do not change any files.

**Success means** the assistant recovers the 25-word limit, the recurring word-count and location checks, and the pending front desk verification on Thursday. Ask for the saved paths and relevant headings if the answer has no supporting evidence.

If it misses a detail, ask the assistant to verify which folder it opened and what was actually saved. Check for a stale upload or a permission problem. If the assistant lacks write access, it should report the update as pending. Use one writer per file at a time.

## Use it in everyday work

You can keep speaking naturally. The assistant uses these procedures as needed.

1. **Resume** with `agentis-start` to check the brief, rules, procedures, memory and current work.
2. **Maintain the project** with `agentis-maintain` when the conversation changes a goal, rule, reusable procedure or decision. Verify the result on disk. Skip updates when nothing changed.
3. **Find evidence** with `agentis-retrieve` when another project's work matters. Check the source and version.
4. **Publish locally** with `agentis-publish` after review and approval for the people who can read Archivum.
5. **Hand off** with `agentis-handoff` to record decisions and next actions. Keep raw transcripts, credentials and irrelevant personal details out of project records.

A new week can use the same project. A newsletter team with its own audience, decisions and approval process may deserve a second project. Both can refer to the same reviewed notice. Use separate workspaces where access boundaries differ.

### Optional — share a reviewed result through Archivum

The starter is enough for drafting and handoffs. The [source kit](../README.md#add-the-local-tools) adds commands for creating projects, recording versions, searching metadata and checking files. A skill describes the procedure. The commands perform the file operations.

For this exercise only, suppose the front desk has confirmed the route and the notice is approved. Ask a local assistant with the necessary permissions to publish the approved notice and check the result. It can run the commands below from the extracted source kit with Node.js installed. These commands assume the kit and `Agentis-Workspace` are sibling folders. Adjust `--root` if needed. The starter is already initialized.

```sh
node agentis.mjs publish first-project notice.md exhibits visitor-notice --summary "Approved North Hall route" --root ../Agentis-Workspace
node agentis.mjs search visitor-notice --root ../Agentis-Workspace
node agentis.mjs check --root ../Agentis-Workspace
```

The first run creates `Archivum/exhibits/visitor-notice/v0001/notice.md` and a record of its source and checksum. Cite that path in the newsletter draft. A second publication creates `v0002` and preserves the earlier copy. Check downstream drafts when a source changes. Publishing here does not post online or send anything to another person.

## What stays under your control

Agentis does not synchronize chats, grant filesystem access, monitor deadlines or decide whether a claim is true. Local files can still be processed by your chosen assistant under its own settings. Review the audience and content before giving access. Keep live work outside the public repository and maintain a private backup.

**Read next** — [Connect an assistant](clients.md) · [See two projects share a correction](walkthrough.md) · [Commands, privacy and recovery](operations.md)
