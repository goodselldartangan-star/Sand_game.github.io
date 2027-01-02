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

**Current coordinating checkpoint (2027-01-02):** PR #12 was explicitly owner-authorized and merged into PR #4's branch at `42c5870e2789c35acd9790cfd735d54caff92f6e`. PR #4 remains draft/unmerged and is the Alpha 0.8 playtest candidate. Exact-head CI [#53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688) passed JS, Blood, compiled-WASM integration, and Chromium WebGL smoke; deploy skipped. The four original QA corrections are complete; issues #6 and #11 are closed. The owner agreed to defer sand-displaces-water behavior to separate [issue #16](../issues/16), which remains required and must be researched before implementation. Draft [PR #15](../pull/15) adds only a local preview artifact step on top of PR #4; CI [#53241486039](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039) passed, artifact [18442861976](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976) was downloaded/inspected, and deployment was skipped. The owner can play the ZIP from this conversation. Full player journey, actual touch gestures, physical-device behavior, and subjective feel remain owner acceptance items.

Alpha 0.6 performance baseline: draft [PR #14](../pull/14) is at head `c12f2c2aa4b1290d1e37826d2e4ec44cfee481a2`. Its timestamped Node-side polling passed desktop and portrait browser smoke in [run #53240702174](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53240702174). The current PR #14 run [#53241790744](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241790744) passed JS, Blood, WASM build/integration, and browser smoke, but the benchmark fixture exhausted its fixed camera target during sequential warm-up. The harness now resets the fixed-seed world before each sample; rerun [#53242416849](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53242416849) is in progress. No benchmark results are claimed until its JSON artifact is inspected. Keep baseline measurements on Alpha 0.6 main, separate from PR #4.

Simulation Architect research [issue #8](../issues/8) and architecture investigation [issue #7](../issues/7) are complete/closed. GRAIN-PERF-001 [issue #9](../issues/9) remains blocked pending benchmark evidence, owner playtest/decision on PR #4, and an approved implementation contract. The general preview workflow [PR #13](../pull/13) remains draft for owner review; its artifact is Alpha 0.6, not PR #4.

Open PR inventory requiring careful owner review: PR #2 is an older Alpha 0.5 proposal and not mergeable; PR #4 is the current Alpha 0.8 candidate; PR #5 is a draft GPT project-layout documentation proposal targeting the old PR #4 head; PR #13 is the general preview workflow; PR #14 is test-only diagnostics/benchmark; PR #15 is the temporary Alpha 0.8 preview workflow. Do not merge or close these solely to tidy the board.

## Pre-finalization preview workflow
- Owner requested that player-facing changes be testable before finalization, with GPTs doing all feasible automated testing themselves and requesting owner feedback only for subjective/device/owner-only checks.
- This policy is now recorded in `PROJECT_RULES.md` and `WORKFLOW.md`.
- Draft [PR #13](../pull/13) is the general reusable PR preview workflow; CI [#53237402899](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53237402899) passed and artifact [18441046396](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53237402899/artifacts/18441046396) was inspected, but it is Alpha 0.6. Draft [PR #15](../pull/15) provides the current Alpha 0.8 candidate artifact; CI [#53241486039](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039) passed and artifact [18442861976](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976) was downloaded and inspected. Both are local-only; deploy skipped.


## Active workstreams and order

### 1. PR #4 corrective QA — four original findings complete; owner playtest pending
- **Original QA record:** [issue #6](../issues/6#issuecomment-8295881972), NEEDS CHANGES at `810d1f729c4260885352b3461502b91077053602`.
- **Corrective task:** [issue #11](../issues/11); implementation: [draft PR #12](../pull/12).
- **PR #12 base/head:** `810d1f729c4260885352b3461502b91077053602` → `7972c1002169a21563c51f727d0839492abf3123`.
- **CI:** [run #53234082706](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53234082706) completed successfully; JS 12/12, Blood 23/23, compiled-WASM 14/14, Chromium desktop/portrait smoke passed; Pages deploy skipped.
- **Technical QA:** PASS recorded in PR #12 review for all four issue #11 corrections. It is not owner approval and does not authorize merging.
- **Current gate:** PR #12 is merged by explicit owner authorization. PR #4 is open/draft/unmerged at `42c5870e2789c35acd9790cfd735d54caff92f6e`; exact-head CI [#53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688) passed. The four original corrections are complete. Owner approved deferring sand-water displacement to separate issue #16. Current next acceptance is owner playtest of the downloadable Alpha 0.8 candidate; merge still requires a separate explicit owner decision.


### 2. Renderer / Performance — baseline on current main
- **Issue:** [#10 PERF-BASELINE-001](../issues/10)
- **Role:** Renderer / Performance Specialist
- **Base:** `main` at `a3212f54eb991d2120cf4ef94ff18a28ab9e97eb` (Alpha 0.6; coordination-documentation-only commits since the last game-code baseline), not PR #4.
- **Initial source map:** dig performs Blood dig/settle/water calls, then full `rebuildGrains(worldCells, worldCount)`, then save; water movement can trigger another full rebuild; save copies and Base64-encodes the complete volume and writes localStorage.
- **Current blocker:** exact Alpha 0.6 main run [#53235993474](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53235993474) timed out on the mobile boot wait after desktop smoke passed; the old harness did not capture enough state to identify the cause.
- **Diagnostic PR:** draft [PR #14](../pull/14), head `50867fa53f9259379e58403d7feae44bfd553c44`, adds test-only boot timeout diagnostics and screenshots for both timeout and explicit loading-error states. A further timestamped polling refinement is now on PR #14 head `ddd8787cbeb2987421f8c47264fd9907863a5b4d`: Node-side 1-second polling avoids dependence on requestAnimationFrame, records test-API/snapshot/ready/loading-overlay milestones and poll durations, and requires both readiness and overlay removal. Validation run [#53240702174](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53240702174) was in progress at the latest checkpoint. CI run [#53238756588](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53238756588) failed only at the mobile browser smoke. Diagnostics captured after the 90-second wait show test API present, `snapshot.ready: true`, WebGL 2 active, 72,357 grain instances, 45 draw calls, 1,459,798 triangles, and no browser errors, while loading-detail text still says “Starting the Blood WebAssembly grain world.” This is inconclusive: likely readiness/wait scheduling or main-thread stall; no confirmed WebGL defect. Screenshot artifact [18441448593](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53238756588/artifacts/18441448593). Next refine timestamped readiness/overlay diagnostics and compare mobile/desktop workload before rerunning baseline.
- **Next action:** validate PR #14 CI; use diagnostics to isolate any remaining mobile boot failure; then add a reproducible test-only benchmark and run at least 100 fixed-seed digs. Do not change game behavior.
- **Deliverable:** timings and device/browser environment, not guesses.

### 3. Simulation Architect — research and test design
- **Issue:** [#8 research sprint](../issues/8) — CLOSED / complete.
- **Role:** Simulation Architect
- **Deliverable:** research register includes CA, DEM, MPM/hybrid references, source/license notes, fit/limitations, and validation scenarios. No production solver edits or dependencies adopted.

### 4. Technical Lead / Integration — GRAIN-PERF-001 preparation
- **Issue:** [#9 GRAIN-PERF-001](../issues/9)
- **Role:** Technical Lead (coordinate with Simulation and Renderer specialists)
- **Dependency:** implementation remains blocked pending PR #4 fixes, QA re-review, and owner approval. Design/interface preparation may proceed without changing production behavior.
- **Design checkpoint:** preliminary exact-cell ChangeSet/ABI/overflow proposal is recorded in [issue #9](../issues/9); no production implementation is authorized yet.
- **Next action:** validate the proposal against issue #10 benchmark evidence and the owner-approved post-PR-4 base; then obtain owner approval for the implementation contract and coordinate one owner per file/interface.
- **Boundary:** preserve existing physics rules during the performance milestone.

### 5. Sand-water displacement — next focused physics milestone
- **Issue:** [#16 PHYSICS-WATER-001](../issues/16) — OPEN / READY, not started.
- **Owner decision:** keep sand-water displacement out of the Alpha 0.8 candidate; implement as a separate required milestone after owner playtest.
- **Research-first:** inspect studies, existing games/projects, algorithms and licenses before designing a custom rule; do not add an engine/dependency without a concrete need.
- **Boundary:** no implementation until the owner playtest and explicit sequencing.

## Implementation sequence

1. Resolve the sand-displaces-water rule in issue #11 (narrow correction or explicit owner-approved deferral) and complete player-journey/touch QA planning for PR #4.
2. Owner reviews PR #13 preview-artifact workflow; after approval/merge, verify a subsequent PR #4 run publishes the actual PR #4 candidate artifact.
3. Validate PR #14's Alpha 0.6 mobile diagnostics, then complete issue #10's 100-dig baseline on main, separate from PR #4.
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
