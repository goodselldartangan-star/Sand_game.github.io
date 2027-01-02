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

PR #4 ([Alpha 0.8: deeper excavation, sand slumping, and water infiltration](../pull/4)) remains open, draft, and unmerged at head `810d1f729c4260885352b3461502b91077053602`.

- Latest exact-head-associated CI: [run #53190512062](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53190512062) succeeded for the PR merge ref; the workflow checked out synthetic merge SHA `0b079fee5cfe308561f2e18c56f0680383119566`, not a standalone head-only checkout.
- Independent QA review is complete: **NEEDS CHANGES**. See [issue #6 QA report](../issues/6#issuecomment-8295881972).
- Main finding: water voxels can be highlighted as dig targets although Blood rejects them. Additional gaps concern connected/disconnected cavity tests, water footing semantics, and determinism/boundary/stability coverage.
- Corrective work is tracked in [issue #11](../issues/11). Keep PR #4 draft/unmerged until corrections are made, QA re-review passes, and the owner approves.

## Active workstreams

- [ ] [Issue #8 — research sprint](../issues/8): physics, optimization, public projects, datasets, and validation experiments.
- [ ] [Issue #10 — PERF-BASELINE-001](../issues/10): measure current `main` without changing behavior.
- [ ] [Issue #11 — PR #4 QA follow-up](../issues/11): correct water targeting and close the test/semantics gaps.
- [ ] [Issue #9 — GRAIN-PERF-001](../issues/9): local change-set pipeline; implementation remains blocked pending PR #4 corrections, QA re-review, and owner approval.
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

1. Complete the narrow PR #4 corrections in issue #11.
2. Obtain independent QA re-review on the corrected PR head.
3. Capture the reproducible performance baseline on current main in parallel.
4. After PR #4 QA re-review and owner approval, implement GRAIN-PERF-001 with unchanged physics rules.
5. Use the research sprint to inform the later avalanche/realism milestone.
