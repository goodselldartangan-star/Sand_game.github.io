# Project Status — live Alpha 0.6 / candidate Alpha 0.8

**Live milestone:** Alpha 0.6 on `main` / GitHub Pages. **Current unmerged candidate:** Alpha 0.8 in draft PR #4; browser-playable website preview is the required next owner test and is blocked only on approval to merge preview infrastructure PR #13.  
**Repository:** `goodselldartangan-star/Sand_game.github.io`, default branch `main`.  
**Gameplay/simulation:** Blood 0.0.26 via WebAssembly.  
**3D renderer:** Three.js 0.188.0.  
**Live website:** https://goodselldartangan-star.github.io/Sand_game.github.io/  
**GPT governance:** coordination v1.1.0 — GitHub-canonical task assignments and short role+link startup messages.

## Implemented

- [x] First-person Three.js beach scene with sand bank, ocean, shoreline foam, sky, and animated water waves.
- [x] Blood-owned 128 × 40 × 240 `u8` voxel volume; one occupied cell equals one gameplay grain (0.045 m grid pitch, intentionally enlarged).
- [x] Individual crosshair targeting, exact Blood grain removal, shovel neighbour removal, and bounded local gravity/diagonal settling.
- [x] Bare-hands viewmodel at start; shovel appears in hands after purchase.
- [x] Starting capacity exactly one; full bag blocks further removal; Field Buyer pays one credit per grain.
- [x] First bag upgrade 1 → 5 for $1 and $5 shovel upgrade.
- [x] Buyer kiosk is in the opening desktop/portrait field of view but offset from the center grain target.
- [x] Mobile help hint no longer overlaps the bag/cash HUD; desktop keyboard/mouse and mobile touch controls remain available.
- [x] Save schema v6 preserves progression from prior schemas and regenerates terrain when grid dimensions/representation change.
- [x] GitHub Actions Blood/WASM pipeline plus desktop and portrait browser/WebGL smoke tests.
- [x] Editable GPT coordination files and research register in `coordination/`.

## Verified on main

Run [#52796286426](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52796286426) completed successfully:
- JavaScript syntax/tests passed.
- Blood 0.0.26 check/lint/tests passed.
- Blood module compiled to WebAssembly.
- Compiled-WASM integration tests passed against the real Blood artifact.
- Desktop and portrait Chromium/WebGL smoke tests passed, including shoreline/water, hands, buyer framing, mobile HUD layout, crosshair selection, and exact grain removal.
- GitHub Pages deployment succeeded.

## Alpha 0.8 candidate and owner playtest

PR #4 ([Alpha 0.8: deeper excavation, sand slumping, and water infiltration](../pull/4)) remains open, draft, and unmerged at head `42c5870e2789c35acd9790cfd735d54caff92f6e`.

- The candidate deepens the beach sand bed, adds a sloped transition to the ocean, widens bounded local settling, and adds ocean-connected water infiltration with separate sand/water accounting and rendering.
- PR #12's four corrective QA items are integrated and exact-head CI [#53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688) passed: JS, Blood, compiled-WASM integration, and Chromium WebGL smoke. Deployment skipped.
- [Issue #6](../issues/6) and [issue #11](../issues/11) are closed after the four corrective findings were resolved and re-reviewed.
- Owner agreed to defer sand-displaces-water behavior to separate [issue #16](../issues/16). It remains a required next physics milestone, not part of this Alpha 0.8 candidate.
- Full player-driven dig → water → buyer/sell journey, real touch gestures, landscape interaction, physical-device performance, and subjective gameplay feel are not established by CI. The owner playtest is the next acceptance step.
- [Draft PR #15](../pull/15) adds only the PR-local artifact workflow on top of PR #4. Its merge-ref CI [#53241486039](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039) passed. Artifact [18442861976](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976) was downloaded and inspected; it contains the game, source modules, and freshly built `sand_core.wasm`. Pages/deploy steps were skipped. The downloadable ZIP is available in the current ChatGPT conversation; GitHub artifact retention is 14 days.

## Current owner-requested work queue (2027-01-02)

- [IN PROGRESS — OWNER REVIEW] [Issue #17 — PREVIEW-HOST-001](../issues/17): draft PR #13 head `5bfb1a551e88815867c169a074339d0d78056043` implements immutable PR/SHA previews, persistent `preview-storage`, 14-day expiry, root preservation, and serialized Pages publishing. Prior CI run #53247051976 passed; updated exact-head run #53247841842 is pending. No preview published; owner approval is required before merge and first publication.
- [READY FOR SPECIALIST GPT] [Issue #18 — GPT-WORKFLOW-001](../issues/18): copy/paste handoff prompt posted. Human owner launches Workflow Specialist; no separate GPT can be spawned from the Technical Lead chat.
- [BLOCKED ON #17 APPROVAL] [Issue #19 — PLAYABLE-WEB-001](../issues/19): browser-playable Alpha 0.8 preview from PR #4 at exact tested SHA; no ZIP workaround.
- [SPECIALIST HANDOFF READY] [Issue #20 — GRAIN-003](../issues/20): prior art and Blood baseline inspected; Granular Simulation Specialist prompt posted. Deterministic fixture/test design is next. PR #4 remains untouched; sand-water displacement remains separate issue #16.

## Active workstreams

- [x] [Issue #7 — technical takeover](../issues/7) and [issue #8 — research sprint](../issues/8) are closed: architecture handoff, prior-art register, and validation plan delivered.
- [CI BASELINE COMPLETE / DEVICE EVIDENCE PENDING] [Issue #10 — PERF-BASELINE-001](../issues/10): PR #14 head `00da52951b0cfd125440bbbcf8e2c6c134a88281` completed 10 warm-ups + 100 fixed-seed digs in [run #53246199385](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53246199385). JS, Blood, WASM integration, desktop/portrait Chromium WebGL smoke, and benchmark passed. Headless Chromium/SwiftShader synchronous edit+save p50/p95 was 172.5/231.6 ms; full grain rebuild 44.5/85.3 ms; Base64 encoding 88.4/135.1 ms. RAF/edit-to-visible timings remain software-rendered CI observations, not physical-device FPS. Full report and limitations are on issue #10; keep it open for physical-device and representative long-session evidence.
- [x] [Issue #11 — PR #4 QA follow-up](../issues/11) closed: four corrective items complete. Owner-approved sequencing defers sand-water displacement to [issue #16](../issues/16), which remains open for the next physics milestone.
- [ ] [Issue #9 — GRAIN-PERF-001](../issues/9): preliminary exact-cell ChangeSet/ABI/overflow proposal documented; implementation remains blocked pending issue #10 benchmark evidence, owner playtest/decision on PR #4, and an approved implementation contract.
- [RESEARCH FIRST PASS DONE / IMPLEMENTATION BLOCKED] [Issue #16 — PHYSICS-WATER-001](../issues/16): owner-approved separate milestone for sand displacing water; start only after the Alpha 0.8 playtest and explicit sequencing.
- [ ] Owner desktop and physical Android acceptance remain outstanding.

## Not yet verified

- [ ] Physical desktop/laptop testing by the owner.
- [ ] Physical Android Chrome testing: actual device FPS, memory, temperature, touch latency, orientation, and multi-touch comfort.
- [ ] Real-world performance at long session length and lower-end devices.

## Prototype limits

- Grains are enlarged gameplay voxels, not real millimetre-scale particles.
- Settling is local and bounded, not a full granular/DEM simulation.
- The water surface has waves/foam, but no tide-level changes, wet-sand cohesion, or flooding interaction is implemented on main.
- The voxel volume is finite; chunked expanding beach and full underground/overhang excavation remain future work.
- Freely placeable buildings, contracts, automation, and larger-area progression are not yet implemented.

## Next priority

1. Obtain owner approval to merge preview infrastructure PR #13; then publish and verify a browser-playable Alpha 0.8 candidate from PR #4 and request subjective gameplay direction.
2. Finish [issue #10](../issues/10)'s measured 100-dig Alpha 0.6 baseline; do not mix PR #4 candidate timings into the mainline baseline.
3. After playtest, sequence [issue #16](../issues/16) sand-water displacement as its own research-first physics milestone.
4. Keep GRAIN-PERF-001 blocked until baseline evidence, PR #4 owner decision, and an approved implementation contract.
5. Keep all player-facing candidates unmerged until owner acceptance; do not deploy without approval.


## Pre-finalization testing workflow

Owner preference is to test player-facing changes before finalization when feedback or testing could affect the result. GPTs should run feasible automated tests and prepare reproducible preview artifacts themselves. Owner feedback is reserved for subjective gameplay/design judgment, physical-device testing, access limitations, and explicit owner decisions.

- Policy: `coordination/PROJECT_RULES.md` and `coordination/WORKFLOW.md`.
- General preview workflow: [draft PR #13](../pull/13), CI passed but its artifact is the Alpha 0.6 snapshot; owner approval remains required. One-off Alpha 0.8 candidate preview: [draft PR #15](../pull/15), CI [#53241486039](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039) passed and artifact [18442861976](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976) was inspected. It is local-only; Pages/deploy skipped.
- PR previews are downloadable local artifacts only; they must not deploy to or overwrite the live site.


## Owner-requested work queue (2027-01-02)

The owner asked the Technical Lead to continue four workstreams:
- [Issue #17 — PREVIEW-HOST-001](../issues/17): isolated website previews for PRs, separate from production Pages.
- [Issue #18 — GPT-WORKFLOW-001](../issues/18): a Workflow Specialist GPT studies SAND REMOVE's multi-GPT delegation and GitHub handoffs. Human owner launches temporary specialist sessions.
- [Issue #19 — PLAYABLE-WEB-001](../issues/19): browser-playable Alpha 0.8 owner test, dependent on #17.
- [Issue #20 — GRAIN-003](../issues/20): research-first granular avalanche/contact-support/heap-stability improvements in a separate candidate branch.

Live state at handoff: PR #4 draft Alpha 0.8 head 42c5870e2789c35acd9790cfd735d54caff92f6e; PR #13 draft artifact-only preview workflow; PR #14 draft test-only baseline head 00da52951b0cfd125440bbbcf8e2c6c134a88281, CI run [#53246199385](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53246199385) running its deterministic 100-dig benchmark after JS/Blood/WASM/browser checks passed; PR #15 draft ZIP preview. No merge/deploy authorized.


## Technical Lead checkpoint — 2027-01-02 04:52 UTC

- Added the restartable Technical Lead startup message: [coordination/STARTUP_MESSAGE_TECHNICAL_LEAD.md](../coordination/STARTUP_MESSAGE_TECHNICAL_LEAD.md).
- PR #13 is no longer draft: it is **Ready for review**, open, unmerged, and mergeable at exact head `14ce431006fa9bdb411126c4a1eae13307a1f383`. Exact-head CI [#53248084848](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53248084848) passed. The run validates PR build and artifact preparation only; no Pages publisher has run and no website preview exists yet. Owner approval is required before merge/first publication.
- Issue #18 Workflow Specialist and issue #20 Granular Simulation Specialist handoffs are prepared and posted. Both are waiting for the human owner to launch separate temporary GPT sessions; this coordinator cannot instantiate those GPTs. Their first tasks are research/analysis and fixture design only.
- Issue #19 remains blocked on owner-approved merge and end-to-end verification of PR #13.
- No gameplay code was changed, no gameplay PR merged, and no preview or production deployment was published in this checkpoint.
