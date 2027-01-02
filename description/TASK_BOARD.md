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
- [IN PROGRESS — CI BASELINE COMPLETE; DEVICE BASELINE PENDING] PERF-BASELINE-001 — [issue #10](../issues/10): PR #14 head `00da52951b0cfd125440bbbcf8e2c6c134a88281` completed the corrected 10-warm-up + 100 fixed-seed dig baseline in [run #53246199385](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53246199385). JS/Blood/WASM integration, desktop/portrait Chromium WebGL smoke, and benchmark passed. In headless Chromium/SwiftShader, synchronous edit+save p50/p95 was 172.5/231.6 ms; full grain rebuild 44.5/85.3 ms; Base64 save encoding 88.4/135.1 ms; edit-to-next-RAF 1421.6/1455.0 ms. RAF values are software-rendering CI observations, not real-device FPS. Full timing/environment and limits are recorded on issue #10; artifact [18445400392](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53246199385/artifacts/18445400392) contains screenshots. Keep issue open for physical-device and representative long-session baseline; do not start GRAIN-PERF-001 implementation until its owner/contract gates are satisfied.
- [x] PR4-QA-FIX-001 — [issue #11](../issues/11) CLOSED: four original corrective findings are implemented and exact-head CI is green. Owner agreed to defer sand-water displacement to [issue #16](../issues/16), a separate required physics milestone. PR #4 remains draft for owner playtest and separate merge approval.
- [BLOCKED / DESIGN PREP] GRAIN-PERF-001 — [issue #9](../issues/9): preliminary exact-cell ChangeSet/ABI/overflow proposal documented; implementation waits for the measured Alpha 0.6 baseline, owner playtest/decision on PR #4, and owner-approved implementation contract.
- [x] GPT-GOV-001 — [coordination files](../coordination/): GitHub-canonical handoff rule and minimal role+link startup prompt adopted in governance v1.1.0.

## P0 — testing workflow

- [CI PASS / OWNER PLAYTEST] ALPHA08-PREVIEW-001 — [draft PR #15](../pull/15): CI [#53241486039](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039) passed; artifact [18442861976](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976) was downloaded and inspected. It contains the PR #4 Alpha 0.8 candidate plus built WASM and local-run instructions. Pages upload/deploy skipped. Owner playtest pending.
- [CI PASS / OWNER REVIEW] GENERAL-PREVIEW-WORKFLOW — [draft PR #13](../pull/13): CI run #53237402899 passed and its artifact 18441046396 was inspected, but it represents Alpha 0.6. Keep separate from the one-off PR #15 Alpha 0.8 preview; owner approval is still required before merging PR #13.


## P0 — owner-requested next work (2027-01-02)

- [IN PROGRESS — INFRASTRUCTURE PR READY FOR OWNER REVIEW] PREVIEW-HOST-001 — [issue #17](../issues/17): [draft PR #13](../pull/13), head `5bfb1a551e88815867c169a074339d0d78056043`, adds immutable PR/SHA preview paths, dedicated `preview-storage` branch, 14-day expiry/pruning, production-root preservation, and a shared Pages concurrency lock. Prior exact-head build [#53247051976](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53247051976) passed; updated exact-head run [#53247841842](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53247841842) pending. No website preview published; merge and first publication await owner approval.
- [READY FOR SPECIALIST GPT] GPT-WORKFLOW-001 — [issue #18](../issues/18): copy/paste startup prompt posted; specialist study covers multi-GPT delegation, role map, handoffs, GitHub-native workflow, security, and proven practices. Human owner launches the specialist GPT; Technical Lead reviews recommendations.
- [BLOCKED ON #17 OWNER-APPROVED MERGE] PLAYABLE-WEB-001 — [issue #19](../issues/19): publish browser-playable Alpha 0.8 PR #4 preview at its exact tested SHA and request owner gameplay feedback. Existing PR #15 ZIP does not satisfy the browser-only preference.
- [IN PROGRESS — SPECIALIST HANDOFF READY] GRAIN-003 — [issue #20](../issues/20): prior-art first pass and current Blood/test baseline recorded; Granular Simulation Specialist GPT startup prompt posted. Next: deterministic fixture definitions and baseline characterization; no algorithm implementation until reviewed. Must not alter PR #4 in place or bundle issue #16.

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
