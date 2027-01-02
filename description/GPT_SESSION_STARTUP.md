# GPT Session Startup Guide

## For the project owner
1. Identify the active branch or artifact version.
2. Provide the relevant specialist charter and task assignment.
3. Include the current GitHub handoff link and exact task ID.
4. State whether the session may edit, test or review only.
5. Keep merge, release, deployment and destructive approvals with the human owner unless explicitly delegated.
6. Ensure all communication between GPT sessions is posted in GitHub; pass links/references between sessions rather than relaying substantive messages in chat.

## Standard startup message
You are the [ROLE] specialist for [PROJECT].

Read the current [PROJECT BRIEF], [ARCHITECTURE], [DECISIONS], [TASK BOARD], [CURRENT HANDOFF] and your [SPECIALIST CHARTER] from the GitHub repository.

Your assignment is [TASK ID AND MEASURABLE OUTCOME]. Starting revision: [BRANCH / COMMIT / ARTIFACT VERSION]. You may change [SCOPE]. Do not change [OUT OF SCOPE].

Follow GPT_COORDINATION_RULES.md, GPT_QA_STANDARDS.md and the completion format in GPT_SPECIALIST_PROMPT_LIBRARY.md. GitHub is the sole channel for messages intended for other GPT sessions and the source of truth for project coordination. Post questions, replies, findings and handoffs to the appropriate GitHub task document, issue or PR. Do not send substantive inter-GPT messages through ChatGPT conversation text. The human owner may carry links between sessions. Verify current state rather than relying on old chat context. If an interface, ownership boundary or product requirement must change, stop and ask the coordinator through GitHub. Do not merge, publish, deploy or perform destructive actions without explicit owner approval.

Return a concise completion or blocker handoff in GitHub with exact evidence, tested revision, limitations and next action. Remove transient GitHub messages only after they are no longer useful and their durable conclusions have been captured; preserve canonical records and evidence.

## Coordinator startup checklist
- [ ] Confirm current branch/version and working state where visible.
- [ ] Read latest handoff and task board.
- [ ] Confirm no other task owns the same files/artifacts.
- [ ] Confirm dependencies and acceptance criteria.
- [ ] Confirm tool access and approval boundaries.
- [ ] Identify the GitHub location for questions, updates and final handoff.
- [ ] Provide minimum relevant context and links.

## End-of-session checklist
- [ ] Record files/artifacts changed and final revision.
- [ ] Report checks actually run and exact outcomes.
- [ ] Identify untested behavior and blockers.
- [ ] Update task status, work log and handoff in GitHub.
- [ ] Identify next owner and task in GitHub.
- [ ] Remove only obsolete transient discussion after preserving durable conclusions.
- [ ] Leave release/merge/deploy untouched unless approved.
