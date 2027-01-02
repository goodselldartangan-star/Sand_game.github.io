# Task Board

Use OPEN, IN PROGRESS, BLOCKED, or DONE. Record owner and evidence when changing status. GPT workstreams follow governance v1.1.0 in `coordination/`.

## Complete — Alpha 0.2–0.5 foundation

- [x] Blood 0.0.26 authoritative inventory/economy and WASM integration.
- [x] Desktop controls: WASD/arrows, mouse-look/pointer lock, Esc, F dig, E buyer, Shift sprint.
- [x] Mobile controls: joystick, drag-look, hold DIG, hold SPRINT, independent touch pointers.
- [x] Three.js 3D renderer and instanced grain particles.
- [x] Blood-owned voxel occupancy, exact grain selection/removal, shovel neighbour removal, local settling.
- [x] Save migration retaining economy/progression as world representation changes.

## Complete — Alpha 0.6 beach composition and visual verification

- [x] BEACH-001 — opening beach bank, ocean, shoreline foam, sky, and animated water.
- [x] VIEWMODEL-001 — visible bare hands at start; tool viewmodel changes after shovel purchase.
- [x] BUYER-001 — kiosk visible but offset from crosshair; compact enough for desktop and portrait view.
- [x] HUD-001 — mobile control hint moved below bag/cash HUD; browser geometry test prevents overlap.
- [x] WORLD-001 — larger 128 × 40 × 240 Blood grain volume and v6 save migration.
- [x] PLAY-WEBGL-001 — real Blood-WASM WebGL smoke tests, desktop and portrait viewports.
- [x] DEPLOY-001 — successful Pages deployment on current main.

## P0 — owner acceptance

- [ ] PLAY-OWNER-001 — owner play-test desktop camera, grain aim, dig, pointer lock, buyer, sale, upgrades.
- [ ] ANDROID-OWNER-001 — owner test on physical Android Chrome: touch, portrait/landscape, safe areas, FPS, memory, heat.

## P0 — current handoffs

- [x] QA-PILOT-001 — [issue #6](../issues/6) CLOSED: the original NEEDS CHANGES findings at `810d1f7` were corrected in PR #12, merged by owner authorization, and re-reviewed on PR #4 head `42c5870e2789c35acd9790cfd735d54caff92f6e`; exact-head CI [#53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688) passed. Four corrective items are complete; later sand-water displacement is separately tracked in issue #16.
- [x] RESEARCH-001 — [issue #8](../issues/8) CLOSED: Simulation Architect research register and validation plan delivered on `main`; no engine/dependency adopted. [Issue #7](../issues/7) technical takeover investigation is also complete and closed.
- [IN PROGRESS] PERF-BASELINE-001 — [issue #10](../issues/10): timestamped Node-side boot polling passed Alpha 0.6 desktop/portrait smoke in [run #53240702174](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53240702174). Draft [PR #14](../pull/14), head `ba13d993922a14a7f78472f59b17dca20adcbb3c`, adds a test-only deterministic benchmark (10 warm-ups + 100 fixed-seed digs) and component/frame/save timings. CI [#53241790744](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241790744) passed JS/Blood/WASM/browser smoke but the benchmark fixture exhausted its fixed camera target during sequential warm-up. The second run #53242416849 passed browser smoke but its long benchmark was cancelled when the harness was improved, not due to test failure. The current harness caches the fixed-seed volume/count, restores voxel bytes only between samples, and performs one measured renderer rebuild per dig; it emits progress every 10 samples. Rerun [#53243980837](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53243980837) is in progress. No timing result claimed yet.
- [x] PR4-QA-FIX-001 — [issue #11](../issues/11) CLOSED: four original corrective findings are implemented and exact-head CI is green. Owner agreed to defer sand-water displacement to [issue #16](../issues/16), a separate required physics milestone. PR #4 remains draft for owner playtest and separate merge approval.
- [BLOCKED / DESIGN PREP] GRAIN-PERF-001 — [issue #9](../issues/9): preliminary exact-cell ChangeSet/ABI/overflow proposal documented; implementation waits for the measured Alpha 0.6 baseline, owner playtest/decision on PR #4, and owner-approved implementation contract.
- [x] GPT-GOV-001 — [coordination files](../coordination/): GitHub-canonical handoff rule and minimal role+link startup prompt adopted in governance v1.1.0.

## P0 — testing workflow

- [CI PASS / OWNER PLAYTEST] ALPHA08-PREVIEW-001 — [draft PR #15](../pull/15): CI [#53241486039](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039) passed; artifact [18442861976](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976) was downloaded and inspected. It contains the PR #4 Alpha 0.8 candidate plus built WASM and local-run instructions. Pages upload/deploy skipped. Owner playtest pending.
- [CI PASS / OWNER REVIEW] GENERAL-PREVIEW-WORKFLOW — [draft PR #13](../pull/13): CI run #53237402899 passed and its artifact 18441046396 was inspected, but it represents Alpha 0.6. Keep separate from the one-off PR #15 Alpha 0.8 preview; owner approval is still required before merging PR #13.


## P0 — owner-requested next work (2027-01-02)

- [IN PROGRESS] PREVIEW-HOST-001 — [issue #17](../issues/17): isolated browser-playable GitHub Pages previews with immutable PR/commit paths, exact SHA provenance, race-safe publishing/cleanup, and no production-root mutation.
- [READY FOR SPECIALIST GPT] GPT-WORKFLOW-001 — [issue #18](../issues/18): specialist study of multi-GPT delegation, role map, handoffs, GitHub-native workflow, security, and proven practices. Human owner launches the specialist GPT; Technical Lead reviews recommendations.
- [BLOCKED ON #17] PLAYABLE-WEB-001 — [issue #19](../issues/19): publish a browser-playable Alpha 0.8 PR #4 preview and request owner gameplay feedback. Existing PR #15 ZIP does not satisfy the browser-only preference.
- [IN PROGRESS — RESEARCH/TEST DESIGN] GRAIN-003 — [issue #20](../issues/20): improve avalanche flow, contact support, and heap stability in a separate candidate branch/PR after prior-art research and deterministic fixtures. Must not alter PR #4 in place or bundle issue #16.

## P1 — core simulation/gameplay improvements

- [ ] GRAIN-003 — improve avalanche flow, contact support, heap stability, and tool-shaped excavation; profile before raising grain count.
- [RESEARCH FIRST PASS DONE / IMPLEMENTATION BLOCKED] PHYSICS-WATER-001 — [issue #16](../issues/16): implement deterministic sand-displaces-water behavior after Alpha 0.8 owner playtest; research existing games/studies/algorithms first; no dependency or broad solver rewrite by default.
- [ ] PERF-001 — profile frame time, draw calls, voxel updates, save/load, memory, and thermal behaviour on lower-end phones. Initial profiling is tracked by PERF-BASELINE-001.
- [ ] TIDE-001 — changing waterline/tide level, wet sand, hole flooding, and shoreline interaction.
- [ ] WORLD-CHUNK-001 — chunked terrain expansion and save streaming beyond current finite volume.
- [ ] UNDERGROUND-001 — tunnels/overhangs with sensible collapse and player collision.
- [ ] GAME-002 — first contract/challenge with Blood-owned reward logic.

## Repository review queue

- [OWNER TRIAGE] [PR #2](../pull/2) is an older Alpha 0.5 proposal targeting `main`; it is still open and not mergeable. Do not merge blindly; decide whether it is superseded by the current mainline.
- [OWNER REVIEW] [PR #5](../pull/5) is the GPT project-layout documentation proposal targeting the PR #4 branch; it remains draft and is separate from the live coordination docs now on `main`.
- [OWNER REVIEW] [PR #13](../pull/13) is the general preview-artifact workflow; [PR #15](../pull/15) is the temporary Alpha 0.8 artifact path.
- [IN PROGRESS] [PR #14](../pull/14) contains test-only Alpha 0.6 boot diagnostics and the 100-dig benchmark harness.
- [OWNER PLAYTEST] [PR #4](../pull/4) is the Alpha 0.8 game candidate; keep draft/unmerged until feedback and explicit owner decision.

## P2 — expansion

- [ ] BUILD-001 — freely placeable facilities/foundations interacting with removable terrain.
- [ ] AREA-001 — new beach areas unlocked by money and removed-sand milestones.
- [ ] AUTO-001 — helper machinery and owned operations.
- [ ] PRESTIGE-001 — define rebirth/permanent bonuses and long-term progression.

## Task template

- ID / title:
- Owner:
- Status:
- Files to edit:
- Acceptance criteria:
- Tests / evidence:
- Handoff notes:
