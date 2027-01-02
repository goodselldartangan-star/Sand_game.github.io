# AI Development Work Log

Persistent handoff notes for future contributors and assistant sessions. Update this file after meaningful implementation or test milestones.

## 2027-01-01 — Deep sand and water pass

- Working branch: `work/deep-sand-water-physics`; draft PR: #4 (not merged or deployed).
- Scope: deeper terrain, excavation/slumping, water cells and ocean-connected infiltration, water rendering, browser smoke coverage.
- CI run `53185074594`: JS host/tests, Blood checks/tests, Blood-to-WASM compilation, and WASM integration passed. At last check, Playwright/Chromium installation was in progress; browser rendering and Pages artifact steps were not yet verified.
- Renderer fixes in commit `eec907abbe0a465e5dc06cfe60e116808574237c`:
  - Initialize damp-sand render stats to zero instead of reading a block-scoped variable before initialization (which could prevent renderer startup).
  - Count water cells before filling the InstancedMesh and allocate enough capacity once. The old in-loop growth recreated the mesh and discarded matrices already written in that rebuild.
- Next: verify the new CI run; fix any Playwright/WebGL failures; only then consider merging. Keep PR draft until browser verification is green.
- Known simulation limitations: water table is fixed, infiltration is local relaxation rather than a pressure solver, and sand settling is a grid-based approximation rather than a full granular/angle-of-repose model.

- Follow-up commit `eec907abbe0a465e5dc06cfe60e116808574237c` triggered PR workflow run `53186004794`; it was pending when checked. Run `53185074594` had completed Chromium installation only after the initial snapshot; recheck both runs before claiming browser verification.

## 2027-01-01 — Browser failure diagnosis and shovel/water correctness

- CI run `53186041153` completed with failure after the desktop Chromium/WebGL assertions passed. The failure was the second (mobile viewport) boot wait at `game/tests/browser-smoke.mjs:121`, which timed out after 90 seconds. Chromium installation itself succeeded.
- Updated the mobile smoke test to wait for either readiness or the explicit loading error and include captured page errors in the assertion, so the next run should reveal the real mobile boot failure instead of a generic timeout.
- Fixed a material-state bug in `dig_world_grain`: shovel neighbour selection previously treated any non-air cell as removable, which allowed adjacent water (`2`) to be removed and counted as collected sand. It now removes only sand (`1`).
- Added a Blood regression test that places water next to a shovel target and verifies the water remains, inventory increments by one, and sand count becomes zero.
- Commits: `bd9ee16` (shovel only removes sand), `577d6d4` (Blood regression test), `aac24fa` (mobile boot diagnostics).
- Current run `53186567864` was queued for `577d6d4`; newer commit `aac24fa` should trigger another workflow. Verify latest SHA/run and review the new mobile error before changing simulation further.
- PR #4 remains draft; do not merge/deploy until desktop and mobile browser smoke tests both pass.

- Additional browser-test hardening in `ff38b91`: close the desktop page after its dig assertions/screenshots and release its WebGL context before opening the mobile viewport. This avoids holding two large voxel scenes/GPU contexts simultaneously and may resolve mobile boot starvation. Mobile failure diagnostics remain in place.


## 2027-01-01 — Browser verification and second physics pass

- PR #4 head before this pass: `a22d3ba45e9db2fdec4cdbc91cd36d3092749481`.
- CI run `53186691862` completed successfully. All steps passed, including Blood checks/tests, WASM build/integration, Chromium WebGL software-rendering setup, desktop and mobile browser smoke tests, individual grain removal, and screenshot upload.
- New Blood physics commit `60d3d6079ee5b6131ef68a18600edf1c26e276bf`:
  - Alternates diagonal slide preference on successive settling passes to reduce systematic one-sided drift.
  - Adds a voxel-buffer length guard to water_step so malformed/truncated volumes return safely instead of indexing beyond the buffer.
- Blood regression tests added in `ed3849b50c9fcb93e04007614c33b37ef0391363`:
  - Settling conserves sand and does not move/overwrite water.
  - Water step rejects truncated volume buffers safely.
- These new commits have not yet been validated by CI at the time of this note. Check the newest PR run and resolve Blood compiler/test failures before adding further simulation complexity.
- Still missing: slope/angle-of-repose tuning, true avalanche behavior, fluid pressure, erosion/deposition, and physical-device performance tests.


## 2027-01-01 — Browser gate passed; granular relaxation follow-up

- Verified PR workflow run `53186691862` for head `a22d3ba45e9db2fdec4cdbc91cd36d3092749481`: overall success.
- All required jobs passed: JavaScript host/tests, Blood check/lint/tests, Blood-to-WASM compile, WASM integration, Playwright install, Chromium install with software WebGL, actual 3D rendering + individual grain removal, and screenshot upload. Desktop and mobile smoke tests passed.
- Browser screenshot artifact: `3d-browser-smoke-screenshots` (artifact ID `18420930965`).
- Follow-up simulation change:
  - Commit `148e3956bd26f9991b1fbc3dc5aa7dc791f07d72`: alternate diagonal preference based on pass and cell coordinates during local sand settling, reducing systematic left/right and front/back slumping bias.
  - Commit `11b6e590592ff1d119a9c8778de0ffae5c6e0d01`: add Blood tests for positive-X and negative-X diagonal preference.
- Next: wait for and inspect CI for the new Blood change. Then move to better avalanche/slope stability and water flow/erosion; preserve the currently passing browser test as a regression gate.
- Important: CI success above applies to head `a22d3ba45e9db2fdec4cdbc91cd36d3092749481`, not the two newer commits. Do not describe the newest changes as tested until the new run succeeds.

## 2027-01-01 — Second physics pass: directional bias

- Latest successful browser baseline: PR workflow run `53186691862` on head `a22d3ba45e9db2fdec4cdbc91cd36d3092749481`. Both job `test-and-build` and deploy gate completed successfully; deploy was correctly skipped for this draft PR.
- Playwright verified WebGL 2 rendering, 262,225 Blood grains matched 262,225 Three.js instances, removed one targeted voxel, and produced desktop before/after plus mobile screenshots. Artifact: `3d-browser-smoke-screenshots` (run #53186691862).
- New Blood physics changes:
  - Sand relaxation alternates X/Z traversal direction each pass, reducing a deterministic grid scan bias while retaining bounded local settling.
  - Water infiltration alternates X/Y/Z traversal direction using its existing phase parameter, reducing persistent grid-corner bias.
  - Added Blood regression coverage for water infiltration under both phase parities and conservation of sand grains.
- CI run `53187349356` was queued for the latest physics commits at the time of this log entry. Confirm Blood tests, WASM build/integration, desktop+mobile WebGL smoke, and screenshot artifact before treating this pass as validated.
- Still not simulated: pressure/viscosity, fluid velocity, erosion/deposition, capillary moisture, and true angle-of-repose dynamics. The current alternating scan is a bias reduction, not a fluid solver or full granular solver.

- Latest observed head: `d449afd2c2a63b3e1712591b01c86de73dfc91eb`. PR run `53187386849` is active; Blood compiler and Node setup passed and WebAssembly linker installation was in progress at last check. Earlier runs for intermediate commits were cancelled by GitHub's newer-commit concurrency handling; do not treat those as test failures. Check run `53187386849` (and any newer run) for the final result.

- CI run `53187458835` caught a Blood type-check issue in the new alternating water scan: loop offsets are `u64`, while voxel coordinates are `u32`. Converted X/Y/Z offsets explicitly with `.to_u32()` in follow-up commit `ac2b0b2`. Recheck the latest run; the previous run's JS tests passed, but Blood lint/test stopped before WASM/browser steps.

- CI run `53187570150` failed in Blood check at `sand_core.blood:349`: compiler identified `yi` as already `u32`; the prior `.to_u32()` conversion was invalid. Removed all redundant conversions in follow-up commit `6ff40eff5ef116b220db741f64d17bd2e1340fda`. Await and inspect the workflow for that commit; do not claim the alternating-water change is validated until Blood, WASM, and browser steps pass.


## 2027-01-01 — Water traversal compile fix and project ownership proposal

- Investigated failed run `53189441074`. Blood check still found a `u64`/ `u32` mismatch at the water traversal offset. Earlier attempted replacement targeted a `for` loop, but the actual implementation used explicitly typed `u32` while counters; the source did not change as intended.
- Corrected the actual `water_step` loop in commit `647e5278dc380581ef33f178f1407fc068a2e261`: use a `u32` pass counter and reverse mapped X/Y/Z coordinates on alternating phase/pass parity. This avoids mixed-width range offsets and preserves bounded deterministic passes.
- New CI run `53190490326` is queued for commit `647e5278...`. Do not claim this pass is validated until Blood check/lint/tests, WASM build/integration, Playwright WebGL, and desktop/mobile checks all pass.
- Next physics work after green CI: verify settling traversal types and behavior; add a stable-slope / avalanche regression test before changing the solver further. Avoid adding uncompiled algorithmic complexity.
- Project organization idea requested: use explicit specialist GPT/workstream ownership for each project domain (e.g. Blood physics, 3D renderer, controls/mobile, QA/performance, docs/release), with one coordinator maintaining interfaces, integration, priorities, and a shared source-of-truth log. Do not split ownership without defining file boundaries, contracts, test responsibilities, and conflict/escalation rules. After this sand pass is validated, design a reusable GPT project-layout system with templates and handoff protocols.
