# Work Log

## Alpha 0.6 — beach composition / visual acceptance pass

- Inspected latest GitHub source and the actual Playwright screenshots, not only code.
- Found major opening-view mismatches: shore/ocean obscured, buyer outside/overlapping the view, missing first-person hands, and overly regular/large grains.
- Reshaped Blood world generation into a low, wind-shaped bank with deterministic surface variation.
- Created a proper beach/ocean split with animated water and shoreline foam; shortened ground plane so it no longer covers water.
- Added visible bare-hands viewmodel and a compact first-person shovel viewmodel.
- Added crosshair target ring/selection feedback and browser smoke assertion that a real occupied Blood voxel is selected and removed.
- Moved the buyer kiosk into the opening view, corrected sign texture, reduced the kiosk scale, and adjusted its placement for portrait.
- Moved the mobile help instructions below the inventory/cash HUD; added a Playwright bounding-box non-overlap assertion.
- Expanded terrain volume from 128 × 40 × 160 to 128 × 40 × 240 and bumped save schema to v6. Version 5 and earlier economy/progression are preserved while mismatched volume dimensions regenerate.
- Last visual test caught portrait kiosk clipping even though its centre point was visible. Tightened the buyer safe-margin projection threshold to 0.75 NDC and adjusted the kiosk to remain inside portrait framing; scale is now 0.34.
- GitHub Actions run [#52796286426](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52796286426) passed Blood tests, real-WASM integration, desktop + portrait WebGL smoke tests, and Pages deployment. Screenshot artifact from this run was inspected; kiosk is visible in portrait, sign readable, mobile help is below stats.
- Physical laptop and Android acceptance remain with the owner; Chromium emulation cannot validate phone thermal behaviour.

## Known next work

- Gather owner feedback on kiosk placement/size and control comfort.
- Profile lower-end Android performance before expanding grain counts.
- Work on stable local avalanches and tool-shaped excavation.
- Then implement tide/wet-sand interaction and chunked beach expansion.

## GPT project layout pilot — 2027-01-01

- Created `GPT_PROJECT_LAYOUT_SYSTEM.md`: reusable project intake, workstream scoring, specialist charters, task lifecycle, coordination/conflict rules, evidence gates and team sizing.
- Created `GPT_TEAM_CHARTER.md`: Sand Game roles for coordinator, Blood physics, 3D renderer, controls/mobile, QA/performance, and documentation/release, including ownership and interface contracts.
- Created `GPT_TASK_HANDOFF_TEMPLATE.md`: repeatable assignment, completion, escalation and new-session startup prompt.
- Added links to `description/README.md`.
- Changes are isolated on `work/gpt-project-layout-system`; draft PR #5 targets `work/deep-sand-water-physics`. No game source changed and no deployment was requested.
- This defines a manual specialist-session workflow; it does not create or start autonomous GPT agents.
- Next: review the charters with the owner, use one focused task as a pilot, then revise the layout based on actual coordination overhead. Keep physics CI validation separate.
