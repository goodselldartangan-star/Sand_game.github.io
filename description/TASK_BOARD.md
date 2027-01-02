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

- [x] QA-PILOT-001 — [issue #6](../issues/6): independent review completed at PR #4 head `810d1f729c4260885352b3461502b91077053602`; verdict **NEEDS CHANGES**. See [QA findings](../issues/6#issuecomment-8295881972) and corrective [issue #11](../issues/11). PR #4 remains draft/unmerged.
- [x] RESEARCH-001 — [issue #8](../issues/8): Simulation Architect research register and validation plan delivered and verified on `main`.
- [BLOCKED / INCOMPLETE] PERF-BASELINE-001 — [issue #10](../issues/10): no measured 100-dig baseline yet. Main run #53235993474 timed out on the mobile boot wait after desktop passed. Draft [PR #14](../pull/14), head `50867fa53f9259379e58403d7feae44bfd553c44`, adds test-only timeout and explicit-error diagnostics/screenshots; CI run #53238756588 failed only at mobile browser smoke; post-timeout diagnostics show the game snapshot ready with WebGL 2, 72,357 grains, 45 draw calls, 1,459,798 triangles, no browser errors, but loading overlay text still says starting. Inconclusive readiness/scheduling/main-thread issue. Screenshot artifact 18441448593 uploaded. Refine timestamped readiness/overlay diagnostics, rerun, then benchmark.
- [IN PROGRESS / FOLLOW-UP REQUIRED] PR4-QA-FIX-001 — [issue #11](../issues/11): [PR #12](../pull/12) merged by owner authorization at `42c5870e2789c35acd9790cfd735d54caff92f6e`; exact-head PR #4 CI [run #53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688) is green. Four original findings have code/tests, but sand-settling still treats water as an immovable barrier despite the owner requirement that sand displace water. Player-journey/touch acceptance also remains.
- [BLOCKED / DESIGN PREP] GRAIN-PERF-001 — [issue #9](../issues/9): preliminary exact-cell ChangeSet/ABI/overflow proposal documented; implementation waits for PR #4 final QA/owner merge decision, measured performance baseline, and owner-approved implementation contract.
- [x] GPT-GOV-001 — [coordination files](../coordination/): GitHub-canonical handoff rule and minimal role+link startup prompt adopted in governance v1.1.0.

## P0 — testing workflow

- [CI PASS / OWNER REVIEW] PREVIEW-ARTIFACT-001 — [PR #13](../pull/13): CI run #53237402899 passed and artifact 18441046396 was downloaded/inspected (static site, JS, CSS, WASM, README). This artifact is PR #13's Alpha 0.6 snapshot, not PR #4. Draft pending owner approval; deploy skipped.

## P1 — core simulation/gameplay improvements

- [ ] GRAIN-003 — improve avalanche flow, contact support, heap stability, and tool-shaped excavation; profile before raising grain count.
- [ ] PERF-001 — profile frame time, draw calls, voxel updates, save/load, memory, and thermal behaviour on lower-end phones. Initial profiling is tracked by PERF-BASELINE-001.
- [ ] TIDE-001 — changing waterline/tide level, wet sand, hole flooding, and shoreline interaction.
- [ ] WORLD-CHUNK-001 — chunked terrain expansion and save streaming beyond current finite volume.
- [ ] UNDERGROUND-001 — tunnels/overhangs with sensible collapse and player collision.
- [ ] GAME-002 — first contract/challenge with Blood-owned reward logic.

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
