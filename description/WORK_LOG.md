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


## 2027-01-02 — Alpha 0.8 playtest candidate and repository audit

- Owner agreed to defer sand-displaces-water behavior to the separate next physics milestone [issue #16](../issues/16).
- PR #4 remains draft/unmerged at `42c5870e2789c35acd9790cfd735d54caff92f6e`; its four corrective QA items passed exact-head CI [#53236871688](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53236871688).
- Created [PR #15](../pull/15) as a preview-only workflow on top of PR #4. CI [#53241486039](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039) passed, artifact [18442861976](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53241486039/artifacts/18442861976) was inspected, and Pages/deploy were skipped. Owner playtest pending.
- Closed completed issues #6, #7, #8, and #11; open issues are #9, #10, and #16.
- Added the reuse-before-reinventing rule and a repository-wide PR/issue/branch inventory in [REPOSITORY_AUDIT_2027-01-02.md](../coordination/REPOSITORY_AUDIT_2027-01-02.md).
- Alpha 0.6 performance baseline remains in progress under PR #14; latest run [#53243980837](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/53243980837) was running at this log update. No benchmark figures are claimed.
