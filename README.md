# Agentis

**A local-first workspace framework for Claude and ChatGPT.**

Start a task in one assistant and pick it up in another. Agentis keeps the brief, operating rules and latest decisions in readable files. When a second project needs a finished result, it can cite a reviewed copy in **Archivum** without taking the first project's drafts or conversation history with it.

**New to Agentis?** [Start here](docs/guide.md) to learn what Agentis does, when it helps and how to pick up work in a fresh chat. The [four-page printable guide](docs/Agentis-Guide.pdf) is also inside the starter ZIP.

[**Download the blank workspace**](downloads/agentis-starter.zip) · [Connect an assistant](docs/clients.md) · [Try the two-project walkthrough](docs/walkthrough.md) · [Command reference](docs/operations.md)

## Start without a terminal

1. Open [agentis-starter.zip](downloads/agentis-starter.zip), choose **Download raw file** on GitHub and extract it into a private location outside the source repository. Keep the hidden folders.
2. Open `Agentis-Workspace/Projects/first-project/`. Fill in `BRIEF.md` or use the prompt below. Keep the empty headings in `MEMORY.md` until you have a decision or next step to record.
3. Choose your client below. Give it access only to the material it needs.

| Client | First step |
| --- | --- |
| Claude Cowork or ChatGPT Work | Connect the project folder where supported. Paste the contents of its `CLIENT.md` into project instructions. |
| Claude Code | Start in the project. `CLAUDE.md` imports the shared `AGENTS.md`. Four skills are in `.claude/skills/`. |
| Codex | Start in the project. It contains `AGENTS.md` and four skills in `.agents/skills/`. |
| Chat without local files | Paste [the instructions](templates/CLIENT.md) and provide approved copies of the project files. Review and save returned edits yourself. |

**First prompt**

> Read AGENTS.md, BRIEF.md and MEMORY.md. Help me complete the brief. Ask only about the outcome, audience, constraints and acceptance checks you cannot infer. Show me the proposed brief before saving it. Keep publication pending.

When you finish, ask for an `agentis-handoff`. Open a fresh session in the other client and ask it to identify the next action from disk. [Verify the handoff](docs/clients.md#check-a-handoff) before relying on it.

## Where the work lives

| Folder | What belongs here | Example |
| --- | --- | --- |
| **HQ** | Routing, responsibilities and dependencies across projects | Which team owns the visitor guide? |
| **Projects** | A separate brief, rules, memory and working files for each responsibility | Gallery maintains the guide. Outreach drafts a newsletter. |
| **Skills** | Reusable procedures, copied into both clients' discovery folders | Find evidence, verify it and cite the version used. |
| **Archivum** | Reviewed files organized by topic, artifact and version | Outreach cites `exhibits/guide/v0002/guide.md`. |

A new reporting period usually belongs in an existing project. Create a new project when the responsibility, rules or decisions need an independent life. Use a separate workspace if the audience or access boundary changes.

## Add the local tools

Download the source with **Code → Download ZIP** and extract it separately, or clone this repository. Open a terminal in the kit folder. Use a supported [Node.js LTS](https://nodejs.org/en/download) release with Node 20.11 or newer. No package installation, model account or API key is needed to run the tools.

For a **new workspace** with a custom project name, run these commands.

```sh
node agentis.mjs init --root ../my-workspace
node agentis.mjs new gallery --root ../my-workspace
node agentis.mjs check --root ../my-workspace
```

If you extracted the starter, skip `init`. Use its actual path for `--root`. For example, if the two folders are siblings, run `node agentis.mjs check --root ../Agentis-Workspace`.

The CLI creates projects, lists them, publishes reviewed files locally, searches metadata and checks integrity. See [One guide, two projects](docs/walkthrough.md) to try a correction that leaves the earlier version intact.

## Individual skill downloads

For clients that accept uploaded skills, download one ZIP per procedure. Review [the source](skills/) first. These packages contain Markdown only.

| Skill | When to use it |
| --- | --- |
| [agentis-start.zip](downloads/agentis-start.zip) | Recover the current state and select the next check. |
| [agentis-retrieve.zip](downloads/agentis-retrieve.zip) | Find the right version and cite the supporting evidence. |
| [agentis-publish.zip](downloads/agentis-publish.zip) | Review a deliverable, publish locally with the CLI and verify the result. |
| [agentis-handoff.zip](downloads/agentis-handoff.zip) | Reconcile memory and leave a verifiable next step. |

## Boundaries

The framework runs locally. It does not run an AI model, change client permissions, synchronize conversations or upload your workspace. Each assistant has its own access and data policies. Cloud uploads are snapshots. **Keep live work out of this public repository**, including drafts, project memory and archives. Review [privacy and recovery](docs/operations.md#privacy-and-recovery) before sharing a workspace.

[MIT license](LICENSE) · [Contributing](CONTRIBUTING.md)
