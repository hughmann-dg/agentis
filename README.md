# Agentis

**A local-first workspace framework for Claude and ChatGPT.**

**Describe the work in chat.** In a connected, writable project, your assistant follows Agentis instructions to maintain the brief, rules, memory and reusable procedures. You can change a rule in plain language and pick up the work in a fresh session. A second project can cite a reviewed result in **Archivum**.

**New to Agentis?** [Start here](docs/guide.md) to learn what Agentis does, when it helps and how to pick up work in a fresh chat. The [four-page printable guide](docs/Agentis-Guide.pdf) is also inside the starter ZIP.

[**Download the blank workspace**](downloads/agentis-starter.zip) · [Connect an assistant](docs/clients.md) · [Try the two-project walkthrough](docs/walkthrough.md) · [Command reference](docs/operations.md)

## Start without a terminal

1. Open [agentis-starter.zip](downloads/agentis-starter.zip), choose **Download raw file** on GitHub and extract it into a private location outside the source repository. Keep the hidden folders.
2. Connect `Agentis-Workspace/Projects/first-project/` to your assistant. Allow it to read and write that project. Keep the kit and unrelated projects private.
3. Tell it what you need in ordinary language. The assistant handles the Markdown.

| Client | First step |
| --- | --- |
| Claude Cowork or ChatGPT Work | Open the local folder where supported. If needed, attach `CLIENT.md` and ask the assistant to follow it. |
| Claude Code | Start in the project. `CLAUDE.md` imports the shared `AGENTS.md`. Five skills are in `.claude/skills/`. |
| Codex | Start in the project. It contains `AGENTS.md` and five skills in `.agents/skills/`. |
| Chat with uploads only | Supply approved snapshots and [the client instructions](templates/CLIENT.md). Ask for complete replacement files as downloads. Local changes stay pending until those files are saved. |

**Try this first chat**

> We write weekly visitor notices for North Hall. Always give directions without relying on color. Draft up to 30 words using only these facts. The east entrance is step-free. The lift is beside the information desk. Save the draft as notice.md and wait for review.

**Change the project by talking to it**

> Correction for future notices — the limit is 25 words. Before each review, check the word count and verify both locations against the supplied facts. Keep a pending action for Thursday to ask the front desk to verify the route before approval. Do not schedule anything or contact anyone.

The assistant should update the relevant project files, verify the saved changes and tell you what changed. Use “for this draft only” for a temporary exception. Say “read only” for a review with no writes. A repeated instruction that changes nothing needs no rewrite.

**Check a fresh conversation in the same folder**

> Read only. What is the current word limit, what checks do we repeat, and what still needs to happen before approval? Cite the saved sources. Do not change any files.

Expect 25 words, the recurring checks and Thursday's front desk verification. [Check the handoff](docs/clients.md#check-a-handoff) if any detail is missing.

**Already have an earlier workspace?** Back it up. Ask a local assistant with access to the new source kit and your workspace to run `node agentis.mjs upgrade --root <workspace>` from the kit, using the actual workspace path, then run `check`. [See client setup](docs/clients.md) for the first session after upgrading.

## Where the work lives

| Folder | What belongs here | Example |
| --- | --- | --- |
| **HQ** | Routing, responsibilities and dependencies across projects | Which team owns the visitor guide? |
| **Projects** | A brief, rules, memory, a project skill catalog and drafts | Gallery maintains the guide. Outreach drafts a newsletter. |
| **Skills** | Bundled procedures for both clients. Each project has its own `SKILLS.md`. | Find evidence, verify it and cite the version used. |
| **Archivum** | Reviewed files organized by topic, artifact and version | Outreach cites `exhibits/guide/v0002/guide.md`. |

A new reporting period usually belongs in an existing project. Create a new project when the responsibility, rules or decisions need an independent life. Use a separate workspace if the audience or access boundary changes.

## Add the local tools

Download the source with **Code → Download ZIP** and extract it separately, or clone this repository. A local assistant with shell access can run the following commands for you from the kit folder. Use a supported [Node.js LTS](https://nodejs.org/en/download) release with Node 20.11 or newer. No package installation, model account or API key is needed to run the tools.

For a **new workspace** with a custom project name, run these commands.

```sh
node agentis.mjs init --root ../my-workspace
node agentis.mjs new gallery --root ../my-workspace
node agentis.mjs check --root ../my-workspace
```

If you extracted the starter, skip `init`. Use its actual path for `--root`. For example, if the two folders are siblings, run `node agentis.mjs check --root ../Agentis-Workspace`.

The CLI creates and lists projects, upgrades workspaces, publishes reviewed files locally, searches metadata and checks integrity. See [One guide, two projects](docs/walkthrough.md) to try a correction that leaves the earlier version intact.

## Individual skill downloads

For clients that accept uploaded skills, download one ZIP per procedure. Review [the source](skills/) first. These packages contain Markdown only.

| Skill | When to use it |
| --- | --- |
| [agentis-maintain.zip](downloads/agentis-maintain.zip) | Turn confirmed chat decisions into verified project updates. |
| [agentis-start.zip](downloads/agentis-start.zip) | Recover the current state and select the next check. |
| [agentis-retrieve.zip](downloads/agentis-retrieve.zip) | Find the right version and cite the supporting evidence. |
| [agentis-publish.zip](downloads/agentis-publish.zip) | Review a deliverable, publish locally with the CLI and verify the result. |
| [agentis-handoff.zip](downloads/agentis-handoff.zip) | Reconcile memory and leave a verifiable next step. |

## Boundaries

The framework runs locally. It does not run an AI model, change client permissions, synchronize conversations or upload your workspace. Each assistant has its own access and data policies. Cloud uploads are snapshots. **Keep live work out of this public repository**, including drafts, project memory and archives. Review [privacy and recovery](docs/operations.md#privacy-and-recovery) before sharing a workspace.

[MIT license](LICENSE) · [Contributing](CONTRIBUTING.md)
