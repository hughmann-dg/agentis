---
name: agentis-start
description: Start or resume an Agentis project, recover the last verified state and choose the next useful action.
---

# Start a session

1. Identify the requested outcome and the project directory. If ownership is
   unclear, consult the relevant project briefs or route the request through HQ.
2. Read the project's `AGENTS.md`, `BRIEF.md` and `MEMORY.md`. If any file is
   missing, say which context is unavailable. Keep unconfirmed requirements open.
3. Verify the latest recorded result against the actual working files. For
   shared references, use `agentis-retrieve` to inspect the cited version.
4. Compare the new request with the brief and prior decisions. Flag meaningful
   inconsistencies. Proceed with independent work while resolving blockers.
5. Choose the smallest useful next step and its acceptance check.

For a status request, return the current outcome, supporting path, open issue
and next action. For an execution request, perform the authorized work and
use `agentis-handoff` to capture durable changes.
