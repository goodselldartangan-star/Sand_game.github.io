# Project Status — Alpha 0.6

**Milestone:** Beach scene and buyer composition visually checked on desktop and portrait; Blood/WebAssembly pipeline deployed.  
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

## PR #4 QA gate

PR #4 ([Alpha 0.8: deeper excavation, sand slumping, and water infiltration](../pull/4)) remains open, draft, and unmerged at head `42c5870e2789c35acd9790cfd735d54caff92f6e` after the owner-authorized PR #12 integration.

- Latest exact-head-associated CI: [run #53190512062](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53190512062) succeeded for the PR merge ref; the workflow checked out synthetic merge SHA `0b079fee5cfe308561f2e18c56f0680383119566`, not a standalone head-only checkout.
- Independent QA review is complete: **NEEDS CHANGES**. See [issue #6 QA report](../issues/6#issuecomment-8295881972).
- Main finding: water voxels can be highlighted as dig targets although Blood rejects them. Additional gaps concern connected/disconnected cavity tests, water footing semantics, and determinism/boundary/stability coverage.
- Corrective work [PR #12](../pull/12) was merged into `work/deep-sand-water-physics` by explicit owner authorization at `42c5870e2789c35acd9790cfd735d54caff92f6e`.
- Pre-merge CI [run #53234082706](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53234082706) passed: JS 12/12, Blood 23/23, compiled-WASM integration 14/14, and Chromium desktop/portrait WebGL smoke. Deployment was skipped.
- PR #4 now points at the merge commit. Post-merge PR CI [run #53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688) completed successfully: JS 14/14 on post-WASM rerun, Blood 23/23, compiled-WASM integration 14/14, Chromium WebGL smoke passed. Screenshot artifact [18441290338](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688/artifacts/18441290338). Deployment skipped.
- The four original corrective findings have matching code/test coverage on the updated head. Follow-up review found an additional unresolved owner-rule gap: settling only moves sand into air and does not displace water, contrary to issue #11's stated interaction rule. The smoke is not a player-driven dig → water → buyer/sell journey and does not test actual touch gestures. See [PR #4 QA note](../pull/4#issuecomment-8297256490). PR #4 remains draft/unmerged pending resolution and separate owner acceptance.

## Active workstreams

- [x] [Issue #8 — research sprint](../issues/8): Simulation Architect delivered research register and validation plan.
- [BLOCKED] [Issue #10 — PERF-BASELINE-001](../issues/10): measurements remain outstanding; main Alpha 0.6 browser smoke run #53235993474 timed out during mobile boot after desktop passed. Draft [PR #14](../pull/14), head `50867fa53f9259379e58403d7feae44bfd553c44`, adds timeout and explicit-error diagnostic capture/screenshots; CI run #53238756588 failed only at mobile browser smoke. Diagnostics after timeout show snapshot.ready true, WebGL 2, 72,357 grains, 45 draw calls, 1,459,798 triangles, no browser errors, but stale loading text remains. Inconclusive readiness/scheduling/main-thread issue; screenshot artifact 18441448593 uploaded. Refine timestamped diagnostics before rerunning the 100-dig benchmark.
- [IN PROGRESS / FOLLOW-UP REQUIRED] [Issue #11 — PR #4 QA follow-up](../issues/11): PR #12 merged by owner authorization; exact-head CI is green. Sand-displaces-water remains unresolved and full player-journey/touch acceptance is outstanding.
- [ ] [Issue #9 — GRAIN-PERF-001](../issues/9): preliminary exact-cell ChangeSet/ABI/overflow proposal documented; implementation remains blocked pending owner approval/integration of PR #12, final QA confirmation on the resulting PR #4 head, benchmark evidence, and an approved implementation contract.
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

1. Resolve the explicit sand-displaces-water rule and add regression coverage or obtain owner-approved deferral; continue PR #4 player-journey/touch QA. Keep PR #4 draft/unmerged.
2. Owner reviews PR #13. If approved/merged, verify that the next PR #4 CI run creates an artifact for the exact Alpha 0.8 head.
3. Validate PR #14's diagnostic harness, then resolve the Alpha 0.6 mobile smoke timeout and complete the 100-dig baseline without production behavior changes.
4. Only after PR #4's final QA/owner decision and measured baseline, seek approval for GRAIN-PERF-001 implementation.
5. For future player-facing changes, keep test candidates unmerged, automate feasible checks, and request owner feedback only where human judgment or physical hardware is needed.


## Pre-finalization testing workflow

Owner preference is to test player-facing changes before finalization when feedback or testing could affect the result. GPTs should run feasible automated tests and prepare reproducible preview artifacts themselves. Owner feedback is reserved for subjective gameplay/design judgment, physical-device testing, access limitations, and explicit owner decisions.

- Policy: `coordination/PROJECT_RULES.md` and `coordination/WORKFLOW.md`.
- Preview artifact workflow: [PR #13](../pull/13), draft; CI passed and artifact [18441046396](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53237402899/artifacts/18441046396) was downloaded/inspected. It represents PR #13's Alpha 0.6 snapshot, not PR #4. Owner approval is still required before merge.
- PR previews are downloadable local artifacts only; they must not deploy to or overwrite the live site.
