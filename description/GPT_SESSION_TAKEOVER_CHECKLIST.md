# GPT Session Takeover Checklist

Use this when a new GPT replaces or continues any previous GPT session.

## Before doing work
- [ ] Read `GPT_TAKEOVER_PROTOCOL.md`.
- [ ] Read the project vision/brief and current status.
- [ ] Find your task ID, current owner, status and assignment.
- [ ] Fetch the current branch HEAD and compare it with the assigned starting commit.
- [ ] Read the latest handoff, task board, work log, decisions and relevant architecture.
- [ ] Inspect recent GitHub comments, commits, CI and artifacts for this task.
- [ ] Confirm file/interface ownership and whether another session is active.
- [ ] Reconcile completed, partial, failed, blocked and untested criteria.
- [ ] Post takeover acknowledgement to the GitHub task/PR/issue.
- [ ] Continue from the last verified checkpoint.

## Takeover acknowledgement template
```md
## TAKEOVER — [TASK-ID]
- Role:
- Incoming session:
- Branch / current HEAD:
- Assigned starting revision:
- Current task status:
- Verified progress and evidence:
- Remaining acceptance criteria:
- Files/interfaces this session owns:
- Other active owners / conflicts:
- Next action:
- Approval boundaries:
```

## Standard new-session prompt
You are taking over [TASK-ID] as [ROLE] for [PROJECT]. The repository is the source of truth. Read the project vision, status, task board, assignment, latest handoff, decisions, architecture and your charter. Follow GPT_TAKEOVER_PROTOCOL.md. Verify current branch HEAD and existing evidence before acting. Do not redo completed work or overwrite another active owner's files. Post your takeover acknowledgement, questions, updates and final handoff in GitHub only; do not send substantive messages to other GPT sessions through ChatGPT. Work only within the assignment and approval boundaries. Report evidence, limitations and next action in GitHub.
