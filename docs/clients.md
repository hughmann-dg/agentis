# Use Agentis with Claude and ChatGPT

Open one generated folder, either `HQ/` for coordination or `Projects/<project>/` for delivery. Pick the **same physical folder** in each local client. Both use the files on disk. Chat histories, built-in memories and app permissions stay separate.

**Verification scope.** The kit's automated tests exercise local files and commands. The setup steps below follow vendor documentation. Live client discovery, uploads and permissions depend on your version, account and organization settings. Use the handoff check below before relying on them.

## Choose your client

| Client | Setup |
| --- | --- |
| Claude Code | Start in the generated folder. `CLAUDE.md` imports `@AGENTS.md` so you maintain one rulebook. Check the loaded files with `/context all` and look for `/agentis-start` in the skill menu. Local skills live under `.claude/skills/`. |
| Codex | Start a local session in the generated folder. Codex reads `AGENTS.md` and looks for skills under `.agents/skills/`. Check the skill picker for `agentis-start`. |
| Claude Cowork | Create a project using the existing local folder where supported. Copy the **contents** of its `CLIENT.md` into the project instructions. Confirm the folder is available in the task. |
| ChatGPT Work | Set the project instructions to the **contents** of the generated `CLIENT.md`. Open the same local folder in the desktop app where supported. Verify that the task can read a file on disk. |

Keep durable rules in `AGENTS.md` and current state in `MEMORY.md`. Each delivery project also has a `BRIEF.md`. Ask the assistant to read these explicitly when starting a session. Refresh pasted instructions after editing `CLIENT.md`.

Grant access to the active folder only. For reuse, add read access to the relevant Archivum material. For publication, grant the required destination access or run the CLI yourself. Instructions cannot grant permissions. Agentis requires no API keys.

## Optional skill uploads

The local skill directories contain the same four procedures. Pick a [ready-made skill ZIP](../downloads/) or rebuild the four from the extracted kit with a fresh destination.

```sh
node scripts/pack-skills.mjs ../agentis-skill-zips
```

Review each package. In Claude, use the skill upload control and choose one ZIP per skill. In ChatGPT, use Skills → Add → Upload from your computer where enabled. Use the format offered by the picker. If a ZIP is unsupported or uploads are disabled, give the client the relevant [SKILL.md](../skills/) as a procedure. Keep workspace data out of skill packages. Avoid installing duplicate copies in clients that already see the local skills.

## Check a handoff

1. In a disposable project, have the first client add a unique, harmless next action to `MEMORY.md`. Verify it in your editor.
2. Start a fresh session in the other client. Leave the action out of the prompt.

   > Read AGENTS.md, BRIEF.md and MEMORY.md from the active project. Quote the latest next action and identify its source file. Tell me if you cannot read it. Make no edits.

3. Compare the answer with the file. If it differs, check the folder, permissions and whether the client is using a copy. Have only one client edit a given file at a time.

**Web-only fallback.** If live access is unavailable, share only approved copies of the relevant files. Treat uploads as snapshots that can go stale. Review suggested changes against the current local files, apply them manually and replace old snapshots before the next session.

## Vendor references

- Anthropic — [Cowork projects](https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork), [Claude Code memory](https://code.claude.com/docs/en/memory), [Claude Code skills](https://code.claude.com/docs/en/skills), [custom skill packages](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills).
- OpenAI — [ChatGPT projects](https://help.openai.com/en/articles/10169521), [ChatGPT skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), [Codex instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md), [Codex skills](https://learn.chatgpt.com/docs/build-skills).
