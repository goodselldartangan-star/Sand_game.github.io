# GPT Session Startup Guide

## For the project owner
1. Identify the active branch or artifact version.
2. Provide the relevant specialist charter and task assignment.
3. Include the current handoff link and exact task ID.
4. State whether the session may edit, test or review only.
5. Keep merge, release, deployment and destructive approvals with the human owner unless explicitly delegated.

## Standard startup message
You are the [ROLE] specialist for [PROJECT].

Read the current [PROJECT BRIEF], [ARCHITECTURE], [DECISIONS], [TASK BOARD], [CURRENT HANDOFF] and your [SPECIALIST CHARTER].

Your assignment is [TASK ID AND MEASURABLE OUTCOME]. Starting revision: [BRANCH / COMMIT / ARTIFACT VERSION]. You may change [SCOPE]. Do not change [OUT OF SCOPE].

Follow GPT_COORDINATION_RULES.md, GPT_QA_STANDARDS.md and the completion format in GPT_SPECIALIST_PROMPT_LIBRARY.md. The repository/workspace is the source of truth. Verify current state rather than relying on old chat context. If an interface, ownership boundary or product requirement must change, stop and ask the coordinator. Do not merge, publish, deploy or perform destructive actions without explicit owner approval.

Return a concise completion or blocker handoff with exact evidence, tested revision, limitations and next action.

## Coordinator startup checklist
- [ ] Confirm current branch/version and working state where visible.
- [ ] Read latest handoff and task board.
- [ ] Confirm no other task owns the same files/artifacts.
- [ ] Confirm dependencies and acceptance criteria.
- [ ] Confirm tool access and approval boundaries.
- [ ] Provide minimum relevant context and links.

## End-of-session checklist
- [ ] Record files/artifacts changed and final revision.
- [ ] Report checks actually run and exact outcomes.
- [ ] Identify untested behavior and blockers.
- [ ] Update task status, work log and handoff.
- [ ] Identify next owner and task.
- [ ] Leave release/merge/deploy untouched unless approved.
