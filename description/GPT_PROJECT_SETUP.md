# GPT Project Setup — Reusable Procedure

## Goal
Set up a new project so a GPT session can coordinate it, specialists can work safely, and any new GPT can take over using repository evidence alone.

## Phase 1 — Establish the project brain
Create or identify:
- `PROJECT_VISION.md` or `PROJECT_BRIEF.md`: user goals, success, non-goals and open decisions.
- `PROJECT_STATUS.md`: current verified state and limitations.
- `ARCHITECTURE.md`: components, interfaces and file ownership.
- `DECISIONS.md`: approved choices and rationale.
- `TASK_BOARD.md`: task IDs, one owner, status, dependencies and acceptance criteria.
- `WORK_LOG.md`: verified changes and exact revisions/evidence.
- `NEXT_GPT_HANDOFF.md`: immediate next actions.
- `GPT_TEAM_CHARTER.md`: role missions and ownership.
- `GPT_TAKEOVER_PROTOCOL.md`: new-session takeover procedure.
- `GPT_COORDINATION_RULES.md`: communication and conflict rules.
- `GPT_TASK_HANDOFF_TEMPLATE.md`: standard assignment/report.

Use existing files where possible; do not create duplicate competing sources of truth.

## Phase 2 — Define the vision
Record:
- One-sentence product vision and intended user experience.
- User/player fantasy and core pillars.
- Main loop and opening experience.
- Current implementation versus future direction.
- Platform priorities and technical constraints.
- Explicit non-goals and risks.
- Inspiration references with source links and evidence quality.
- Open decisions for the human owner.

Separate confirmed owner requirements from coordinator proposals. Mark unapproved proposals as drafts.

## Phase 3 — Map architecture and contracts
Identify major components, authoritative state, interfaces, data ownership, persistence, build/test pipeline and deployment path. Assign a single owner to each shared file/interface per task. Record migration and rollback considerations.

## Phase 4 — Choose the minimum useful GPT team
Score candidate workstreams using `GPT_ROLE_SELECTION_GUIDE.md`. Create a specialist charter only when the domain has recurring work, clear boundaries and distinct verification. A role is a reusable responsibility, not an autonomous process.

## Phase 5 — Prepare each task
Every assignment must include:
- Unique task ID and one owner.
- Outcome and measurable acceptance criteria.
- Exact starting branch/commit/version.
- Files/artifacts in scope and explicit exclusions.
- Dependencies and interface assumptions.
- Checks/evidence required.
- Approval boundaries.
- GitHub location for all GPT-to-GPT messages.

## Phase 6 — Operate and hand off
Follow `GPT_TAKEOVER_PROTOCOL.md`. All inter-GPT communication happens in GitHub. A new GPT acknowledges takeover in GitHub, verifies the current state, and resumes from the last evidence-backed checkpoint. Update canonical records after meaningful changes.

## Phase 7 — Validate the workflow
Pilot on several real tasks. Measure handoff completeness, first-pass acceptance, rework, ownership collisions, verification coverage and coordination overhead. Refine only from observed friction.

## Project setup acceptance
- [ ] Vision/brief is owner-reviewed or clearly marked draft.
- [ ] Current state and limitations are evidence-backed.
- [ ] Architecture and shared contracts are documented.
- [ ] Minimum useful roles have charters and boundaries.
- [ ] Task board has one accountable owner per active task.
- [ ] GitHub-only GPT communication is explicit.
- [ ] Takeover can be performed from repo evidence alone.
- [ ] Handoff, QA and approval gates are usable.
- [ ] A pilot task has tested the setup.
