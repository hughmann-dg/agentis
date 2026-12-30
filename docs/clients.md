# Use Agentis with Claude and ChatGPT

Open one generated folder, either `HQ/` for coordination or `Projects/<project>/` for delivery. Pick the **same physical folder** in each local client. Both use the files on disk. Chat histories, built-in memories and app permissions stay separate.

**Verification scope.** The kit's automated tests exercise local files and commands. The setup steps below follow vendor documentation. Live client discovery, uploads and permissions depend on your version, account and organization settings. Use the handoff check below before relying on them.

## Choose your client

| Client | Setup |
| --- | --- |
| Claude Code | Start in the generated folder. `CLAUDE.md` imports `@AGENTS.md` so both clients can use one rulebook. Check the loaded files with `/context all` and look for `/agentis-start` in the skill menu. Local skills live under `.claude/skills/`. |
| Codex | Start a local session in the generated folder. Codex reads `AGENTS.md` and looks for skills under `.agents/skills/`. Check the skill picker for `agentis-start`. |
| Claude Cowork | Create a project using the existing local folder where supported. Use the included `CLIENT.md` for project instructions. Confirm the task can read and update the folder. |
| ChatGPT Work | Open the local folder in the desktop app where supported. Use the included `CLIENT.md` for project instructions. Verify that the task can read and update the folder. |

For a one-time setup where the client needs an explicit instruction, attach or connect the supplied `CLIENT.md` and tell it “Follow the Agentis instructions in CLIENT.md for this project.” If the settings accept only text, the supplied file is ready to paste unchanged. A single chat instruction may need repeating in a fresh session.

**Describe the work in ordinary language.** In a writable project, the assistant maintains `AGENTS.md`, `BRIEF.md`, `SKILLS.md` and `MEMORY.md` as needed. It should report the changes it verified. One-off exceptions stay local to the task. Read-only requests leave even memory untouched. If nothing changed, it should skip rewriting the files.

Grant access to the active folder only. For reuse, add read access to the relevant Archivum material. For publication, allow the necessary destination access and local command execution. Instructions cannot grant permissions. Agentis requires no API keys.

## Upgrade an existing workspace

Back up the workspace, including hidden files. Extract the latest source kit separately. Give an assistant temporary access to the kit and the workspace you want to upgrade. Try this request.

> From the new kit, upgrade my existing Agentis workspace. Preserve my project content and report any conflicts. Check the result and tell me which project folders were updated.

The assistant can run the following commands from the new kit using the actual workspace path.

```sh
node agentis.mjs upgrade --dry-run --root "<workspace>"
node agentis.mjs upgrade --root "<workspace>"
node agentis.mjs check --root "<workspace>"
```

For one project without the CLI, attach the [maintenance procedure](../skills/agentis-maintain/SKILL.md) to a local session and say “Enable chat maintenance for this project only. Preserve my work and verify the changes.” See [upgrade scope and conflict handling](operations.md#upgrading-an-existing-workspace).

Open a fresh session after the upgrade. If your client stores a separate copy of the project instructions, reconnect the updated `CLIENT.md` or use its supplied text. For an earlier uploaded skill, check which version the client is using. Try the [handoff test](#check-a-handoff).

## Optional skill uploads

The local skill directories contain the same five procedures. Pick a [ready-made skill ZIP](../downloads/) or rebuild all five from the extracted kit with a fresh destination.

```sh
node scripts/pack-skills.mjs ../agentis-skill-zips
```

Review each package. In Claude, use the skill upload control and choose one ZIP per skill. In ChatGPT, use Skills → Add → Upload from your computer where enabled. Use the format offered by the picker. If a ZIP is unsupported or uploads are disabled, give the client the relevant [SKILL.md](../skills/) as a procedure. Keep workspace data out of skill packages. Avoid installing duplicate copies in clients that already see the local skills.

## Check a handoff

1. In a disposable project, tell the assistant “For future drafts, always include a short title. Our next action is to check the east entrance on Thursday. Keep that as an open item. Do not schedule anything.” Ask it to verify the saved changes.
2. Start a fresh session in the same folder with either client. Leave the action out of the prompt.

   > Read only. What is the rule for future drafts and what remains pending? Quote the relevant saved lines and identify their source files. Make no edits.

3. Compare the answer with the file. If it differs, check the folder, permissions and whether the client is using a copy. Have only one client edit a given file at a time.

**Web-only fallback.** If live access is unavailable, share only approved copies of the relevant files. Treat uploads as snapshots that can go stale. Ask for complete replacement downloads where supported. Before accepting them, make sure the originals have not changed since upload. For conflicts, give the assistant the latest versions to reconcile. Local changes remain pending until the replacement files are saved. If downloads are unavailable, use a writable local client.

## Vendor references

- Anthropic — [Cowork projects](https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork), [Claude Code memory](https://code.claude.com/docs/en/memory), [Claude Code skills](https://code.claude.com/docs/en/skills), [custom skill packages](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills).
- OpenAI — [ChatGPT projects](https://help.openai.com/en/articles/10169521), [ChatGPT skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), [Codex instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md), [Codex skills](https://learn.chatgpt.com/docs/build-skills).
