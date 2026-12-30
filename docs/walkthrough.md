# One guide, two projects

The fictional North Hall gallery wants to share an accessible route with visitors. The gallery team maintains the facts. The outreach team uses them in a newsletter. Try this in a disposable workspace to see how a correction travels between projects.

## 1. Set up the workspace

Ask a local assistant with access to the source kit and a fresh destination to create a demo workspace with two projects named `gallery` and `outreach`. The commands in this walkthrough show what the assistant can run from the kit folder. Use a fresh path for `../demo-space`. If it already contains files, choose another name throughout.

```sh
node agentis.mjs init --root ../demo-space
node agentis.mjs new gallery --root ../demo-space
node agentis.mjs new outreach --root ../demo-space
node agentis.mjs list --root ../demo-space
```

Look for both `gallery` and `outreach` in the list. Each has its own brief, instructions and memory. Both can refer to the same Archivum.

## 2. Draft and review

Open the gallery project. Use ordinary chat to describe the project, provide a draft and request a review.

> We maintain the North Hall visitor guide. Our directions must work without relying on color. Save this draft as guide.md in our working folder and suggest one change. “Use the east entrance for step-free access. Follow the blue signs to the lift beside the information desk.” Keep publication pending.

Check the assistant's suggestion. For this exercise, reply with the correction.

> Replace the second sentence with “The lift is beside the information desk.” For every future guide review, check the entrance and lift against the supplied facts and flag directions that rely on color. Leave the draft unpublished.

The assistant should record the durable rule and procedure, update the draft and verify the result. In a real venue, confirm the route with the people who maintain it before sharing.

## 3. Share the approved guide

After reviewing the fictional draft, ask the assistant to “Publish the approved visitor guide to local Archivum under exhibits, with the artifact name guide. Verify the published copy.”

```sh
node agentis.mjs publish gallery guide.md exhibits guide --summary "North Hall step-free entrance and lift" --root ../demo-space
node agentis.mjs search guide --root ../demo-space
node agentis.mjs check --root ../demo-space
```

Open `../demo-space/Archivum/exhibits/guide/v0001/`. It contains the reviewed `guide.md` and a `record.json` with the source project, summary and file checksum. Publishing here creates a local copy. It does not send a newsletter or post anything online.

## 4. Hand off to outreach

Open a fresh session with access to the outreach project and read access to the published guide. Try this prompt.

> Read the outreach instructions, brief and memory. Use Archivum/exhibits/guide/v0001/guide.md to draft a two-sentence visitor notice. Put the source path below the draft for review. Flag any missing details. Do not send it.

After reviewing the draft, tell the assistant what remains pending.

> The visitor notice is ready for final review. Check for a newer guide version before sending. Do not send anything now.

The assistant should record the handoff in outreach memory with the exact source path.

## 5. Publish a correction

Suppose the gallery confirms that the step-free entrance has moved. Tell the gallery assistant, “The confirmed step-free entrance has changed from east to west. Update the working guide and run our usual review.” Inspect the revision, then approve local publication under the same topic and name.

```sh
node agentis.mjs publish gallery guide.md exhibits guide --summary "North Hall step-free access moved to the west entrance" --root ../demo-space
node agentis.mjs search guide --root ../demo-space
node agentis.mjs check --root ../demo-space
```

Compare the two published copies. Version `v0001` still says east. Version `v0002` says west. The outreach draft still references the earlier version. Ask the assistant to update the draft, verify the new direction and record the new source path in the handoff. That last review is what keeps an old instruction out of the newsletter.
