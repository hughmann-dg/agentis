# What is Agentis, and why use it?

[Printable guide (PDF)](Agentis-Guide.pdf) · [Blank workspace](../downloads/agentis-starter.zip) · [Assistant setup](clients.md)

**Agentis helps you pick up a piece of work in a fresh conversation.** It gives you a folder for the work, a short record of decisions and a few repeatable procedures for your assistant. You can use it with one assistant or move between Claude and ChatGPT.

Imagine you write a visitor notice every week. Last week you removed a direction that relied on the color of a sign. This week a new chat puts it back. You could find the old conversation and explain the change again. With Agentis, you write the rule once in the project instructions, keep the current notice in the working folder and ask the next session to read both.

Agentis is a **workspace framework**. That means it provides a way to organize work, along with templates and optional tools. You supply the assistant and decide what it may read, change and share. The files remain readable in a text editor even if you switch tools.

## When is it worth the setup?

| If you often… | Agentis gives you… |
| --- | --- |
| Repeat the same instructions | A project rulebook you can edit in one place. |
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
| How do we repeat a job? | `Skills/` | Follow the handoff procedure at the end of a session. |
| What can another project rely on? | `Archivum/` | A reviewed version of the notice. |
| Who coordinates multiple projects? | `HQ/` | Track whether the newsletter team has received the correction. |

The first four entries live inside a project. The last three belong to the workspace. HQ is a folder with coordination instructions and memory. It takes an assistant or a person to act on them.

## Try your first handoff

This exercise uses fictional information. You need one assistant, two conversations and an ordinary text editor. You can skip the terminal, additional skill downloads and the second assistant.

### 1. Open a private workspace

Download [agentis-starter.zip](../downloads/agentis-starter.zip) using **Download raw file** on GitHub. Extract it outside the source repository and keep the hidden folders. Open `Agentis-Workspace/Projects/first-project/`. Files ending in `.md` are plain text with simple formatting. Keep the filenames and headings.

- **ChatGPT Work or Claude Cowork** — Connect the project folder where supported. Paste the contents of `CLIENT.md` into that project's instructions.
- **Codex or Claude Code** — Start a local session in the project folder. Codex uses `AGENTS.md`. Claude Code's `CLAUDE.md` imports the same rules. Local skill copies are included.
- **Chat with uploads only** — Paste `CLIENT.md` as instructions and supply approved copies of the files the step calls for. Save changes yourself and supply fresh copies for the next session. Uploaded files can become stale.

See the [client guide](clients.md) if a file or skill is unavailable. A folder path in a prompt cannot grant permission.

### 2. Give the assistant a small job

In `BRIEF.md`, add these lines under the matching headings. Leave the other headings in place.

| Heading | Example text |
| --- | --- |
| Purpose | Help visitors find the step-free route at fictional North Hall. |
| Deliverables and acceptance criteria | Write a notice of at most 30 words. Include the entrance and lift location. |
| Sources and constraints | The east entrance is step-free. The lift is beside the information desk. Use only these facts. |
| Publication | Draft only. Wait for review. |

Under **Project-specific rules** in `AGENTS.md`, add “Give directions that work without color cues.” Save both files. Then start your first conversation.

> Read AGENTS.md, BRIEF.md and MEMORY.md. Draft the notice in Working/notice.md. Check it against the brief. If you cannot save the file, give me the text to save. Do not publish it.

Open `Working/notice.md` in your editor. If necessary, create it from the response. Check the word count and both facts. An acceptable draft would read “Use the east entrance for step-free access. The lift is beside the information desk.”

### 3. Save the decision that matters

Give the assistant a detail that appears nowhere in the draft. Try this prompt.

> Keep the notice as a draft. Record this next action in MEMORY.md — ask the front desk to verify the route on Thursday before approval. Record the draft path and what you checked. Preserve unrelated notes. Show me the proposed changes if you cannot write them.

Open `MEMORY.md` and verify that the update is on disk. Apply the proposed edit yourself if needed. A useful handoff can be as short as these three entries.

- **Current state** — Draft in `Working/notice.md`. Both locations checked against the brief.
- **Decision** — Hold publication until the route is confirmed.
- **Next action** — Ask the front desk to verify the route on Thursday.

### 4. Test a fresh conversation

Start a new chat in the same project, optionally with another assistant. If you use uploads, provide the updated project files and draft. Leave the answer out of your prompt.

> Read the project instructions, brief, memory and current draft. What is still pending, who needs to do what, and when? Cite the file and heading that support your answer. Do not change anything.

**Success means** the assistant identifies the front desk, Thursday and the pending route check, and cites `MEMORY.md` under **Next action**. Check the cited text yourself. A plausible answer without the source is insufficient.

If it misses the detail, check whether the first session saved the file, whether the second opened the same folder and whether an old upload is still attached. Resolve conflicting edits before continuing. Use one writer per file at a time.

## Use it in everyday work

1. **Start** with `agentis-start`. Read the brief, rules and memory. Check that the referenced draft still exists.
2. **Find evidence** with `agentis-retrieve` when you depend on another project's work. Read the actual source and note its version.
3. **Do the work** in `Working/`. Review it against the brief and resolve open questions.
4. **Publish locally** with `agentis-publish` only when the output is approved for the people who can read Archivum.
5. **Hand off** with `agentis-handoff`. Save the few decisions and next steps another session will need. Leave out chat transcripts, credentials and irrelevant personal details.

A new week can use the same project. A newsletter team with its own audience, decisions and approval process may deserve a second project. Both can refer to the same reviewed notice. Use separate workspaces where access boundaries differ.

### Optional — share a reviewed result through Archivum

The starter is enough for drafting and handoffs. The [source kit](../README.md#add-the-local-tools) adds commands for creating projects, recording versions, searching metadata and checking files. A skill describes the procedure. The commands perform the file operations.

For this exercise only, suppose the front desk has confirmed the route and the notice is approved. Open a terminal in the extracted source kit with Node.js installed. These commands assume the kit and `Agentis-Workspace` are sibling folders. Adjust `--root` if needed. The starter is already initialized.

```sh
node agentis.mjs publish first-project notice.md exhibits visitor-notice --summary "Approved North Hall route" --root ../Agentis-Workspace
node agentis.mjs search visitor-notice --root ../Agentis-Workspace
node agentis.mjs check --root ../Agentis-Workspace
```

The first run creates `Archivum/exhibits/visitor-notice/v0001/notice.md` and a record of its source and checksum. Cite that path in the newsletter draft. A second publication creates `v0002` and preserves the earlier copy. Check downstream drafts when a source changes. Publishing here does not post online or send anything to another person.

## What stays under your control

Agentis does not synchronize chats, grant filesystem access, monitor deadlines or decide whether a claim is true. Local files can still be processed by your chosen assistant under its own settings. Review the audience and content before giving access. Keep live work outside the public repository and maintain a private backup.

**Read next** — [Connect an assistant](clients.md) · [See two projects share a correction](walkthrough.md) · [Commands, privacy and recovery](operations.md)
