# Active GPT Handoffs

Governance version: **1.1.0**  
Owner: project owner (final authority)  
Coordination channel: GitHub issues and pull requests. Do not attempt GPT-to-GPT communication through ChatGPT conversations.

## Startup contract

Every specialist session receives only a short role-and-link prompt. The canonical linked GitHub issue/PR contains the full assignment. Before acting, read:
1. [Project rules](PROJECT_RULES.md)
2. [Workflow](WORKFLOW.md)
3. The assigned [role definition](roles/)
4. The canonical task issue/PR and all repository guidance it links
5. Current [project status](../description/PROJECT_STATUS.md) and [task board](../description/TASK_BOARD.md)

Use only one owner per file/interface at a time. State governance version and exact base/head SHA in each handoff.

## Session restart / continuity checkpoint

This repository must be sufficient to resume work in a completely fresh GPT session at any time. No active GPT, including the coordinating GPT, is a required source of context. Before resuming, a fresh GPT must:
1. Read this file, `PROJECT_RULES.md`, `WORKFLOW.md`, the assigned role file, `description/PROJECT_STATUS.md`, and `description/TASK_BOARD.md`.
2. Re-fetch the canonical task issue/PR and read its complete current discussion/comments; do not rely on copied chat history or stale summaries.
3. Verify the current branch, PR state, exact head/base SHAs, CI, and ownership before taking action.
4. Treat the latest owner decisions recorded on GitHub as authoritative. In particular, the water/player interaction decision for issue #11 is recorded in [the issue discussion](../issues/11#issuecomment-8296358620): sand is solid support; water is fluid, not ordinary footing or a dig target; sand displaces water; water fills reachable voids without overwriting sand; broader buoyancy/swimming/drag is deferred unless separately approved.
5. Continue only the next action listed below and update GitHub before handing off again.

**Current coordinating checkpoint (2027-01-01):** the immediate next action is to assign a PR #4 Corrective Engineer to [issue #11](../issues/11). Issue #11 is open and unassigned. Keep PR #4 draft/unmerged. The corrective scope is limited to the issue's four findings; do not begin GRAIN-PERF-001 or broaden the physics model. After implementation, request independent QA re-review and wait for owner approval. The human owner launches GPT sessions; any GPT may prepare a concise role+canonical-link startup prompt, but must not assume it can launch another session.

## Active workstreams and order

### 1. PR #4 QA — completed review, changes required
- **QA record:** [issue #6](../issues/6#issuecomment-8295881972)
- **PR:** [#4 Alpha 0.8 deeper excavation / slumping / water](../pull/4)
- **Reviewed head:** `810d1f729c4260885352b3461502b91077053602`
- **Verdict:** **NEEDS CHANGES**. QA review is complete; acceptance is not granted.
- **Findings:** water state 2 can be highlighted as a dig target even though Blood rejects it; connected/disconnected cavity coverage is missing; water footing semantics need a decision and test; determinism/boundary/stability coverage needs strengthening.
- **Follow-up task:** [issue #11 — PR #4 QA follow-up](../issues/11).
- **Gate:** keep PR #4 draft/unmerged. Owner approval is required after fixes and QA re-review.

### 2. Renderer / Performance — baseline on current main
- **Issue:** [#10 PERF-BASELINE-001](../issues/10)
- **Role:** Renderer / Performance Specialist
- **Base:** current `main` Alpha 0.6, not PR #4.
- **Initial source map:** dig performs Blood dig/settle/water calls, then full `rebuildGrains(worldCells, worldCount)`, then save; water movement can trigger another full rebuild; save copies and Base64-encodes the complete volume and writes localStorage.
- **Next action:** add reproducible test-only measurement for these stages and run at least 100 fixed-seed digs. Do not change game behavior.
- **Deliverable:** timings and device/browser environment, not guesses.

### 3. Simulation Architect — research and test design
- **Issue:** [#8 research sprint](../issues/8)
- **Role:** Simulation Architect
- **Next action:** compare current CA, improved local CA, DEM, MPM, and hybrid approaches; inspect source versions/licenses; propose falsifiable tests and recommend what is feasible at our scale.
- **Boundary:** no production solver edits and no changes to PR #4.

### 4. Technical Lead / Integration — GRAIN-PERF-001 preparation
- **Issue:** [#9 GRAIN-PERF-001](../issues/9)
- **Role:** Technical Lead (coordinate with Simulation and Renderer specialists)
- **Dependency:** implementation remains blocked pending PR #4 fixes, QA re-review, and owner approval. Design/interface preparation may proceed without changing production behavior.
- **Next action:** define exact Blood-to-JS change-set contract, ABI/versioning and overflow semantics; coordinate single file owners.
- **Boundary:** preserve existing physics rules during the performance milestone.

### 5. PR #4 corrective work
- **Issue:** [#11 QA follow-up](../issues/11)
- **Roles:** Renderer Specialist for target eligibility; Simulation Architect for cavity/determinism tests; owner/Technical Lead for water-footing rule; QA Engineer for independent re-review.
- **Status:** open; no implementation owner assigned yet.
- **Boundary:** narrow corrective work only. Do not start GRAIN-PERF-001 or merge/deploy PR #4.

## Implementation sequence

1. Complete issue #11 corrections on PR #4 and obtain independent QA re-review.
2. Renderer specialist captures baseline on current main (and separately records PR #4 if requested).
3. Owner decides PR #4 merge/hold after QA re-review.
4. Technical Lead records the approved base SHA and interface proposal for GRAIN-PERF-001.
5. Simulation specialist implements exact changed-cell reporting and deterministic tests; Renderer specialist implements selective chunk updates after interface agreement.
6. QA independently validates conservation, determinism, changed-set completeness, chunk seams, visual equivalence, and benchmark evidence.
7. Owner reviews and approves merge/deploy.

## Handoff format

Every completed workstream must report:
- Issue/PR and role; governance version.
- Exact base and head commit SHA.
- What was inspected and changed.
- Files changed.
- Commands/tests actually run and environment.
- Results with artifacts/links.
- What was not tested.
- Risks and unresolved questions.
- Next concrete owner/role/action.

## Assignment reality

Temporary GPT sessions are launched by the owner. Startup messages are short pointers to the canonical GitHub task; all substantive instructions, context, progress, findings, and deliverables remain in GitHub.
