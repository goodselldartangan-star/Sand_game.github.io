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

Latest point-in-time repository inventory: [REPOSITORY_AUDIT_2027-01-02.md](REPOSITORY_AUDIT_2027-01-02.md). Re-fetch live GitHub state before taking action.

## Session restart / continuity checkpoint

This repository must be sufficient to resume work in a completely fresh GPT session at any time. No active GPT, including the coordinating GPT, is a required source of context. Before resuming, a fresh GPT must:
1. Read this file, `PROJECT_RULES.md`, `WORKFLOW.md`, the assigned role file, `description/PROJECT_STATUS.md`, and `description/TASK_BOARD.md`.
2. Re-fetch the canonical task issue/PR and read its complete current discussion/comments; do not rely on copied chat history or stale summaries.
3. Verify the current branch, PR state, exact head/base SHAs, CI, and ownership before taking action.
4. Treat the latest owner decisions recorded on GitHub as authoritative. In particular, the water/player interaction decision for issue #11 is recorded in [the issue discussion](../issues/11#issuecomment-8296358620): sand is solid support; water is fluid, not ordinary footing or a dig target; sand displaces water; water fills reachable voids without overwriting sand; broader buoyancy/swimming/drag is deferred unless separately approved.
5. Continue only the next action listed below and update GitHub before handing off again.

**Current coordinating checkpoint (2027-01-02):** PR #12 was explicitly owner-authorized and merged into PR #4's branch at `42c5870e2789c35acd9790cfd735d54caff92f6e`. PR #4 remains draft/unmerged and is the Alpha 0.8 playtest candidate. Exact-head CI [#53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688) passed JS, Blood, compiled-WASM integration, and Chromium WebGL smoke; deploy skipped. The four original QA corrections are complete; issues #6 and #11 are closed. The owner agreed to defer sand-displaces-water behavior to separate [issue #16](../issues/16), which remains required and must be researched before implementation. Draft [PR #15](../pull/15) adds only a local preview artifact step on top of PR #4; CI [#53241486039](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039) passed, artifact [18442861976](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976) was downloaded/inspected, and deployment was skipped. The owner can play the ZIP from this conversation. Full player journey, actual touch gestures, physical-device behavior, and subjective feel remain owner acceptance items.

Alpha 0.6 performance baseline: draft [PR #14](../pull/14) is at head `ba13d993922a14a7f78472f59b17dca20adcbb3c`. Its timestamped Node-side polling passed desktop and portrait browser smoke in [run #53240702174](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53240702174). The current PR #14 run [#53241790744](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241790744) passed JS, Blood, WASM build/integration, and browser smoke, but the benchmark fixture exhausted its fixed camera target during sequential warm-up. The second run #53242416849 passed browser smoke but its long benchmark was cancelled when the harness was improved, not due to test failure. The current harness caches the fixed-seed volume/count, restores voxel bytes only between samples, and performs one measured renderer rebuild per dig; it emits progress every 10 samples. The corrected 100-dig CI baseline completed successfully on head `00da52951b0cfd125440bbbcf8e2c6c134a88281` in [#53246199385](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53246199385). The synchronous edit+save p50/p95 was 172.5/231.6 ms in headless Chromium/SwiftShader; full grain rebuild 44.5/85.3 ms; Base64 encoding 88.4/135.1 ms. RAF intervals and edit-to-visible were about 1.5 s under this software-rendered CI load and are not real-device FPS evidence. Full results and limitations are recorded on issue #10. Keep issue #10 open for physical-device/representative workload evidence. Keep baseline measurements on Alpha 0.6 main, separate from PR #4.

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
- **Diagnostic PR:** draft [PR #14](../pull/14), head `50867fa53f9259379e58403d7feae44bfd553c44`, adds test-only boot timeout diagnostics and screenshots for both timeout and explicit loading-error states. PR #14 now includes timestamped Node-side polling plus a test-only benchmark harness. Node-side polling passed desktop/portrait smoke in [#53240702174](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53240702174). Current head is `ba13d993922a14a7f78472f59b17dca20adcbb3c`; run [#53243980837](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53243980837) is in progress with fixed-seed caching and per-10-sample progress. CI run [#53238756588](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53238756588) failed only at the mobile browser smoke. Diagnostics captured after the 90-second wait show test API present, `snapshot.ready: true`, WebGL 2 active, 72,357 grain instances, 45 draw calls, 1,459,798 triangles, and no browser errors, while loading-detail text still says “Starting the Blood WebAssembly grain world.” This is inconclusive: likely readiness/wait scheduling or main-thread stall; no confirmed WebGL defect. Screenshot artifact [18441448593](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53238756588/artifacts/18441448593). Next refine timestamped readiness/overlay diagnostics and compare mobile/desktop workload before rerunning baseline.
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
- **Issue:** [#16 PHYSICS-WATER-001](../issues/16) — OPEN / RESEARCH FIRST PASS DONE; implementation blocked until owner playtest and explicit sequencing.
- **Owner decision:** keep sand-water displacement out of the Alpha 0.8 candidate; implement as a separate required milestone after owner playtest.
- **Research-first:** inspect studies, existing games/projects, algorithms and licenses before designing a custom rule; do not add an engine/dependency without a concrete need.
- **Boundary:** no implementation until the owner playtest and explicit sequencing.

## Implementation sequence

1. Owner playtests the local Alpha 0.8 candidate from PR #15 and gives gameplay-direction feedback; PR #4 remains draft/unmerged.
2. Finish issue #10's measured 100-dig Alpha 0.6 baseline on `main`; keep it separate from PR #4.
3. After playtest, owner sequences issue #16 sand-water displacement as a separate research-first physics milestone.
4. Keep GRAIN-PERF-001 blocked until baseline evidence, owner decision on PR #4, and an approved implementation contract.
5. Owner reviews and explicitly approves any merge/deploy; previews remain local-only.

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


## Owner-requested work queue — 2027-01-02

The owner explicitly requested four workstreams:
1. Preview infrastructure: [issue #17 PREVIEW-HOST-001](../issues/17). Build safe browser-playable PR previews; preserve the live production root.
2. Specialist workflow study: [issue #18 GPT-WORKFLOW-001](../issues/18). A temporary Workflow Specialist GPT studies project-specific delegation and handoff practices. The human owner launches the specialist session; do not claim GPT-to-GPT execution.
3. Playable owner test: [issue #19 PLAYABLE-WEB-001](../issues/19). Depends on #17; publish Alpha 0.8 PR #4 as a website preview, not a download.
4. Continue game: [issue #20 GRAIN-003](../issues/20). Research/test-design first; improve avalanche flow, contact support, and heap stability in a separate candidate branch. Keep PR #4 untouched; do not implement sand-displaces-water (issue #16) until separately sequenced.

### Current live state rechecked 2027-01-02
- PR #4: draft/open, head 42c5870e2789c35acd9790cfd735d54caff92f6e; Alpha 0.8 owner candidate; not merged.
- PR #13: draft/open, head aa0bea82384f2cf49bb498f223dc3a2431d1c13c; artifact-only general preview, not a website.
- PR #14: draft/open, head 00da52951b0cfd125440bbbcf8e2c6c134a88281; corrected 100-dig benchmark is in CI run [#53246199385](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53246199385). JS, Blood, WASM, and browser smoke passed; 100-dig benchmark still running at checkpoint. Do not treat as complete until report artifact is inspected.
- PR #15: draft/open, head dc8578092a4a03851eeeaf16eb45fbd2a1856794; downloadable Alpha 0.8 preview artifact previously passed, but does not meet website-preview preference.
- Existing Pages workflow deploys only on push to main. Keep production root isolated; PR workflows must not receive Pages write credentials for untrusted code.
- Do not merge PR #4, #13, #14, or #15; no production deploy is authorized by the new task requests.


### Latest coordination checkpoint — 2027-01-02
- Four owner-requested tasks are recorded as issues #17–#20 and in the task board.
- Preview architecture is being implemented in draft PR #13, branch `coordination/pr-preview-artifacts`, head `1967a703971f8bc308e22d736455688f215e9de2`. CI [#53247027579](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53247027579) is running. No preview was published. Owner approval is required to merge the infrastructure PR before the manual Pages publisher can be invoked.
- Workflow Specialist GPT copy/paste handoff is posted on issue #18. Human owner must launch the temporary GPT; the coordinating GPT cannot launch a separate custom GPT from this chat.
- Alpha 0.6 performance baseline completed on PR #14 head `00da52951b0cfd125440bbbcf8e2c6c134a88281`, run [#53246199385](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53246199385). Full measurements and CI/physical-device caveats are on issue #10. Keep issue open for physical device and representative long-session evidence.
- GRAIN-003 prior-art first pass was added to `coordination/RESEARCH_REGISTER.md` and issue #20. Next is deterministic 3D fixtures and baseline characterization; no production simulation change has been made.


### Technical Lead checkpoint — 2027-01-02 04:25 UTC

Governance v1.1.0 re-read: `coordination/PROJECT_RULES.md`, `coordination/WORKFLOW.md`, and `coordination/roles/technical-lead.md`. The Technical Lead owns architecture/integration/review/CI/project coordination; specialist GPTs are required for substantial workflow research and granular-simulation algorithm design. Human owner launches temporary GPT sessions; do not claim to spawn agents.

- Task board and project status now reflect the four owner-requested assignments (#17–#20).
- **#17 preview infrastructure:** PR #13 remains draft/open, branch `coordination/pr-preview-artifacts`, head `5bfb1a551e88815867c169a074339d0d78056043`. The previous PR build [#53247051976](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53247051976) passed JS, Blood, WASM, browser smoke, artifact preparation and upload; Pages deploy skipped. A multi-preview retention flaw was found and fixed before owner review: previews now persist on branch `preview-storage`, have 14-day metadata/expiry, and are copied into both preview and normal production snapshots. Storage branch initialized at `af3a537dc7da9bbc69e199418fbcea56aea1760f`. Updated exact-head run [#53247841842](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53247841842) is pending. No preview deployed. Owner approval required to merge PR #13 and run the first manual publisher.
- **#18 workflow specialist:** copy/paste startup handoff posted in issue #18. Owner must launch the separate Workflow Specialist GPT; it is research/recommendations only, no governance edits.
- **#19 playable owner test:** blocked on #17 approval/merge and a successful exact-head build of PR #4. Do not substitute ZIP downloads; user explicitly prefers a browser website.
- **#20 GRAIN-003:** baseline inspection recorded in issue #20. Alpha 0.8 branch `work/deep-sand-water-physics` at `42c5870e2789c35acd9790cfd735d54caff92f6e`; Blood core blob `779a7ba74b940347ba1b79bf4ce098b9b4c1e088`, tests blob `5d20b4e0b72312d8ac04e632a3281e81de281ae4`. Existing tests cover vertical fall, conservation, water barrier, diagonal parity, edge/corner determinism and termination. Granular Simulation Specialist prompt posted; first assignment is fixture design/characterization only. Do not alter PR #4 or combine issue #16.
- **#10 baseline:** CI baseline is complete on PR #14 head `00da52951b0cfd125440bbbcf8e2c6c134a88281`, run [#53246199385](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53246199385). Results and limitations are on issue #10. Keep open for physical-device/representative long-session evidence.
- No gameplay PR merged, no gameplay behavior changed, and no production deployment authorized in this checkpoint.


### Technical Lead restart checkpoint — 2027-01-02 04:52 UTC

- Canonical fresh-chat prompt: [STARTUP_MESSAGE_TECHNICAL_LEAD.md](STARTUP_MESSAGE_TECHNICAL_LEAD.md). It points to all governing files and requires live GitHub verification before action.
- PR #13 is marked Ready for review (not merged), exact head `14ce431006fa9bdb411126c4a1eae13307a1f383`, mergeable. Exact-head CI [#53248084848](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53248084848) passed YAML validation, JS, Blood, WASM, Chromium/WebGL, preview artifact/provenance. Pages deployment was correctly skipped. First website publication remains untested and owner approval gated.
- Issue #18 Workflow Specialist and #20 Granular Simulation Specialist startup prompts are posted. Human owner must launch these separate GPTs; do not claim they are running. Workflow GPT research only; simulation GPT first produces fixtures/test design and prior-art evidence, no implementation.
- Issue #19 remains blocked on approved merge and end-to-end verification of PR #13. PR #4 remains the Alpha 0.8 candidate and unmerged.
- Technical Lead startup message committed in `coordination/STARTUP_MESSAGE_TECHNICAL_LEAD.md` (commit `6a0d6e5da48c95ecebb95ae1348a1be174f6c137`).
- No gameplay source changes, no gameplay merges, and no preview/production deployment in this checkpoint.
