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
