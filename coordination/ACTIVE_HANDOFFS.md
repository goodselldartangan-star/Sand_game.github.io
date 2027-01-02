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

**Current coordinating checkpoint (2027-01-02):** owner authorized merging [PR #12](../pull/12) into PR #4's branch. PR #12 was marked ready for review and successfully merged at `42c5870e2789c35acd9790cfd735d54caff92f6e`; [PR #4](../pull/4) now has this exact head on `work/deep-sand-water-physics`, remains draft/unmerged, and still targets `main` at `eb4266abaf6eb91c55997dfbca74daf17100b8c0`. Post-merge Actions run [#53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688) completed successfully: JS tests passed (post-WASM 14/14), Blood 23/23, compiled-WASM integration 14/14, Chromium WebGL smoke passed; screenshot artifact [18441290338](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688/artifacts/18441290338). Deployment was skipped. Immediate next action: inspect the merged corrective diff and complete the remaining player-journey QA against exact PR #4 head `42c5870e2789c35acd9790cfd735d54caff92f6e`. Do not merge PR #4 until the resulting-head QA gate is satisfied and the owner separately authorizes it. Simulation Architect research is delivered in [issue #8](../issues/8) and [RESEARCH_REGISTER.md](RESEARCH_REGISTER.md). Renderer/Performance Specialist completed source/CI inspection but did not complete a measured baseline: [issue #10](../issues/10) remains blocked because main run #133's browser smoke failed and no 100-dig timings were captured. Continue on the exact Alpha 0.6 game-code baseline without changing production behavior. GRAIN-PERF-001 remains blocked pending the PR #4 gate, measured baseline, and owner-approved implementation contract. Follow the pre-finalization testing policy: GPTs perform feasible automated testing and prepare preview artifacts; ask the owner only for subjective feedback, physical-device checks, or owner-only decisions.

## Pre-finalization preview workflow
- Owner requested that player-facing changes be testable before finalization, with GPTs doing all feasible automated testing themselves and requesting owner feedback only for subjective/device/owner-only checks.
- This policy is now recorded in `PROJECT_RULES.md` and `WORKFLOW.md`.
- Draft [PR #13](../pull/13) adds a downloadable, local-run static preview artifact to successful pull-request CI runs. It does not deploy or overwrite GitHub Pages. Await its CI/artifact verification and owner approval before merging.


## Active workstreams and order

### 1. PR #4 corrective QA — implementation and technical re-review recorded; owner gate pending
- **Original QA record:** [issue #6](../issues/6#issuecomment-8295881972), NEEDS CHANGES at `810d1f729c4260885352b3461502b91077053602`.
- **Corrective task:** [issue #11](../issues/11); implementation: [draft PR #12](../pull/12).
- **PR #12 base/head:** `810d1f729c4260885352b3461502b91077053602` → `7972c1002169a21563c51f727d0839492abf3123`.
- **CI:** [run #53234082706](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53234082706) completed successfully; JS 12/12, Blood 23/23, compiled-WASM 14/14, Chromium desktop/portrait smoke passed; Pages deploy skipped.
- **Technical QA:** PASS recorded in PR #12 review for all four issue #11 corrections. It is not owner approval and does not authorize merging.
- **Current gate:** PR #12 is open/draft and targets PR #4's branch; PR #4 is open/draft/unmerged. Owner must review/authorize PR #12 before merge. Re-verify PR #4 head and CI after any authorized integration, then owner decides PR #4 merge/hold.


### 2. Renderer / Performance — baseline on current main
- **Issue:** [#10 PERF-BASELINE-001](../issues/10)
- **Role:** Renderer / Performance Specialist
- **Base:** `main` at `a3212f54eb991d2120cf4ef94ff18a28ab9e97eb` (Alpha 0.6; coordination-documentation-only commits since the last game-code baseline), not PR #4.
- **Initial source map:** dig performs Blood dig/settle/water calls, then full `rebuildGrains(worldCells, worldCount)`, then save; water movement can trigger another full rebuild; save copies and Base64-encodes the complete volume and writes localStorage.
- **Next action:** prepare/launch (by owner) a Renderer / Performance Specialist handoff on issue #10; add reproducible test-only measurement for these stages and run at least 100 fixed-seed digs. Do not change game behavior.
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
- **Design checkpoint:** preliminary exact-cell ChangeSet/ABI/overflow proposal is recorded in [issue #9](../issues/9); no production implementation is authorized yet.
- **Next action:** validate the proposal against issue #10 benchmark evidence and the owner-approved post-PR-4 base; then obtain owner approval for the implementation contract and coordinate one owner per file/interface.
- **Boundary:** preserve existing physics rules during the performance milestone.

### 5. PR #4 corrective work
- **Issue:** [#11 QA follow-up](../issues/11)
- **Roles:** Renderer Specialist for target eligibility; Simulation Architect for cavity/determinism tests; owner/Technical Lead for water-footing rule; QA Engineer for independent re-review.
- **Status:** implementation is in draft PR #12 and technical QA PASS is recorded; owner review/merge authorization remains pending.
- **Boundary:** no broader physics work; do not merge PR #12 or PR #4 or deploy without owner approval.

## Implementation sequence

1. Owner reviews draft PR #12 and explicitly authorizes or declines its merge into PR #4's branch.
2. After any authorized integration, verify PR #4's exact new head/base and CI; confirm QA against that resulting head. Owner decides PR #4 merge/hold.
3. Renderer specialist captures baseline on current main (separate from PR #4) in parallel.
4. Technical Lead records the owner-approved base SHA and interface proposal for GRAIN-PERF-001.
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
