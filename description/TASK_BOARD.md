# Task Board

Use OPEN, IN PROGRESS, BLOCKED, or DONE. Record owner and evidence when changing status.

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

## GPT team pilot — QA-PILOT-001

- [x] **QA-PILOT-001 — DONE / VERIFIED** — QA/Performance Specialist independently validated branch `work/deep-sand-water-physics`, tested commit `810d1f729c4260885352b3461502b91077053602`, base `eb4266abaf6eb91c55997dfbca74daf17100b8c0`, PR #4. JavaScript checks passed; JS tests 12/12; Blood 0.0.26 check passed; Blood lint 0 findings; Blood tests 18/18; WASM compilation and real compiled-WASM integration passed; desktop Chromium/WebGL 2 and mobile-emulated Chromium/WebGL 2 passed. Screenshot artifact `18421816932` inspected. Successful physics validation run [#53190512062](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53190512062); latest overall completed validation [#53191835846](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53191835846). No files changed by QA; PR #4 remains open/unmerged; no deployment initiated.
- [ ] **QA-PILOT-002 — NEXT** — End-to-end excavation, water infiltration/flooding, and mobile interaction acceptance. Capture reproducible scenario, screenshots/video, browser console, and any failures. Include physical Android device testing if available. No merge/deploy.

## P0 — owner acceptance

- [ ] PLAY-OWNER-001 — owner play-test desktop camera, grain aim, dig, pointer lock, buyer, sale, upgrades.
- [ ] ANDROID-OWNER-001 — owner test on physical Android Chrome: touch, portrait/landscape, safe areas, FPS, memory, heat.

## P1 — core simulation/gameplay improvements

- [ ] GRAIN-003 — improve avalanche flow, contact support, heap stability, and tool-shaped excavation; profile before raising grain count.
- [ ] PERF-001 — profile frame time, draw calls, voxel updates, save/load, memory, and thermal behaviour on lower-end phones.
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
