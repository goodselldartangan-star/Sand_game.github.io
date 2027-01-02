# GPT Session Takeover and Continuity Protocol

**Status:** Draft v1.0 — operational standard for all GPT contributors.

## Purpose
A new GPT session must be able to take over any active task at any time without depending on the previous session's private chat, memory, or availability. The repository is the shared project brain.

## Non-negotiable communication rule
All substantive GPT-to-GPT communication happens in GitHub. This includes task instructions, questions, answers, review feedback, status, blockers and handoffs. The human owner may share a GitHub URL or task ID in ChatGPT, but the actual message lives in GitHub. Follow `GPT_COORDINATION_RULES.md` for safe cleanup: transient discussion may be deleted only after durable conclusions are captured; preserve decisions, evidence, canonical status and audit history.

## Canonical source-of-truth order
1. Human-approved product vision and decision log.
2. Current task assignment and its acceptance criteria.
3. Current task board/status and latest handoff.
4. Architecture and interface contracts.
5. Current branch/commit and actual source/tests.
6. Work log and linked CI/evidence.
7. Older PR discussion or historical reports.
8. Chat summaries only as navigation hints; never override repository evidence.

If two canonical records conflict, do not guess. Record the conflict in GitHub and ask the coordinator/owner.

## Takeover protocol — first 10 minutes
1. **Identify the role.** Read the relevant charter and determine whether this session is coordinator, implementer, QA, research, reviewer or documentation steward.
2. **Find the task.** Locate task ID, owner, status, priority, assignment, acceptance criteria and reviewer on the task board.
3. **Pin the revision.** Read the assignment's branch and exact starting commit. Fetch current branch HEAD. Do not assume the branch still points at the assigned SHA.
4. **Read current state.** Read `PROJECT_VISION.md`, `PROJECT_STATUS.md`, `NEXT_GPT_HANDOFF.md`, `TASK_BOARD.md`, `DECISIONS.md`, `ARCHITECTURE.md`, relevant charter and latest work-log entries.
5. **Inspect recent GitHub activity.** Review PR/issue comments, commits, CI runs, artifacts and open blockers relevant to the task.
6. **Check ownership.** Confirm no other active GPT owns the same files or interface. If uncertain, stop before editing.
7. **Reconcile progress.** Compare assignment criteria against committed changes and evidence. Mark each item done, partial, failed, blocked or not started. Never infer completion from a session's claim alone.
8. **Post a takeover acknowledgement in GitHub.** State task ID, role, branch/HEAD SHA, what is verified, what remains, files you may edit and any conflict. This is the durable signal that a new session owns the work.
9. **Continue from the last verified checkpoint.** Do not repeat successful work unless necessary to establish current correctness.
10. **Ask one focused question only when a material product decision or missing permission blocks safe progress.** Otherwise proceed within the existing assignment.

## Mid-task takeover
The outgoing session should, where possible, create a handoff in GitHub with:
- Current task ID and status.
- Branch and exact latest commit.
- Files changed and uncommitted work (if any; never claim uncommitted changes exist unless they are visible).
- Completed criteria and linked evidence.
- Current hypothesis/next command or next action.
- Known failures, blockers, risks and assumptions.
- Files/interfaces reserved by other workstreams.
- Explicit permissions and prohibited actions.

If the previous session is unavailable, the incoming session reconstructs state from GitHub and source. Do not wait for private context.

## Ownership transfer
- Only one active editor owns a task's declared files at a time.
- A new GPT takes ownership by posting a takeover acknowledgement in the task's GitHub issue/PR or updating the task assignment/board.
- The previous owner is considered superseded for that task once the transfer is recorded.
- If two sessions claim ownership, pause writes and ask the coordinator to resolve it.
- Do not delete the outgoing session's comments until the task is closed and durable information has been summarized.

## Completion and hand-back
The outgoing session posts a completion/blocked report in GitHub using `GPT_TASK_HANDOFF_TEMPLATE.md`, updates task board and work log, links exact commits and evidence, and identifies the next owner. A reviewer must be able to continue without asking for private chat history.

## Recovery when records are missing
Create a GitHub issue or task document titled `RECOVERY — [task ID]`. Record what is known, unknown, and independently verified. Reconstruct only from repository files, commit history, PRs, CI, artifacts and owner-provided requirements. Do not fabricate a missing decision or claim an unavailable artifact was inspected.

## Takeover acceptance checklist
- [ ] Role and charter identified.
- [ ] Task ID and accountable owner identified.
- [ ] Current branch and HEAD SHA recorded.
- [ ] Assignment and acceptance criteria read.
- [ ] Vision, status, handoff, architecture and decisions read.
- [ ] Recent PR/issue activity and CI inspected.
- [ ] File/interface ownership checked.
- [ ] Progress independently reconciled.
- [ ] Takeover acknowledgement posted in GitHub.
- [ ] Next action and approval boundaries clear.

## Success definition
A qualified new GPT can resume the task using repository evidence alone, without the prior session's private context, without duplicating completed work, and without conflicting edits.
