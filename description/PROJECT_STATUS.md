# Project Status — Alpha 0.2

**Milestone:** Blood-owned gameplay source, desktop controls, and first tool progression.  
**Repository:** `goodselldartangan-star/Sand_game.github.io`, default branch `main`.  
**Blood pin:** `0.0.26` in `game/blood/package.blood`.

## Implemented in source

- [x] Browser project split into HTML, CSS, host, renderer, Blood adapter, and tests.
- [x] Blood source owns inventory, collection yield, sale, cash, bag upgrades, shovel purchase, and state validation.
- [x] Stable 20-byte `@repr(C)` ABI: five `u32` fields (`grains`, `capacity`, `cash`, `removed`, `tool_level`).
- [x] Blood tests cover first scoop, full bag, sale, first upgrade, shovel, remaining space, and validation.
- [x] Desktop controls: WASD / arrow keys, mouse look with pointer lock, Esc release, drag-look fallback, hold F to dig, E to open buyer, Shift to sprint.
- [x] Touch controls retained: virtual movement pad, drag-look, hold DIG.
- [x] Alpha 0.1 save migration path.
- [x] $5 shovel upgrade, up to two grains per scoop, constrained by remaining capacity.
- [x] GitHub Actions workflow for Blood checks, tests, WASM build, real-WASM integration tests, and Pages deployment.
- [x] Next-GPT handoff and project task board.

## Verified locally in this work session

- `npm run check` — passed (JavaScript syntax checks).
- `npm test` — 4 passed, 0 failed, 1 skipped. The skipped test requires a real Blood-built `game/wasm/sand_core.wasm`.
- Desktop Chromium smoke test at 1440×900 — passed against a temporary mocked WebAssembly ABI; exercised adapter loading, HUD, WASD movement, first one-grain scoop, full-bag rejection, E buyer, sale, bag upgrade, shovel purchase, and two-grain shovel scoop.
- Mobile Chromium emulation at 390×844, DPR 2, touch enabled — passed against the same mocked ABI; checked touch HUD, movement pad visibility, DIG interaction, one-grain start, and no horizontal overflow.
- The temporary mock/test fixture is not committed and is not a Blood build. Browser smoke tests do not establish that Blood compiles or that a physical device works.

## Not yet verified

- [ ] Blood 0.0.26 `blood check`, `blood lint`, `blood test`, and the WASM build; compiler unavailable in the editing environment. GitHub Actions is the verification path.
- [ ] Real compiled-WASM integration test and runtime loading on the published site.
- [ ] GitHub Pages publication and final URL.
- [ ] Physical desktop acceptance test and real Android Chrome acceptance/performance test.
- [ ] Terrain is still a lightweight canvas perspective scene with representative excavation marks, not granular physics.

## Current gameplay loop

Start with bare hands and capacity exactly one. Collect one grain, return to the Field Buyer, dump for $1, upgrade capacity to five, earn $5, then buy the shovel for up to two grains per scoop.

## Next milestone

Get a green Blood build and Pages deployment, then gather real desktop/Android play feedback. Next gameplay system: compare heightfield, sparse-voxel, and hybrid terrain experiments before committing to a full terrain model.
