# Project Status — Alpha 0.2

**Milestone:** Blood gameplay runtime compiled and deployed; desktop/touch browser smoke-tested.  
**Repository:** `goodselldartangan-star/Sand_game.github.io`, default branch `main`.  
**Blood pin:** `0.0.26` in `game/blood/package.blood`.  
**Live website:** https://goodselldartangan-star.github.io/Sand_game.github.io/

## Implemented

- [x] Browser project split into HTML, CSS, host, renderer, Blood adapter, and tests.
- [x] Blood source owns inventory, collection yield, sale, cash, bag upgrades, shovel purchase, and state validation.
- [x] Compiled Blood gameplay core to WebAssembly and exercised that module through the browser adapter.
- [x] Stable 20-byte `@repr(C)` ABI: five `u32` fields (`grains`, `capacity`, `cash`, `removed`, `tool_level`).
- [x] Seven deterministic Blood gameplay tests: first scoop, full bag, sale, first upgrade, shovel, remaining space, and validation.
- [x] Desktop controls: WASD / arrow keys, mouse look with pointer lock, Esc release, drag-look fallback, hold F to dig, E to open buyer, Shift to sprint.
- [x] Touch controls retained: virtual movement pad, drag-look, hold DIG.
- [x] Alpha 0.1 save migration path.
- [x] $5 shovel upgrade, up to two grains per scoop, constrained by remaining capacity.
- [x] GitHub Actions workflow builds, tests, packages, and deploys the site through GitHub Pages.
- [x] Next-GPT handoff and project task board.

## Verified

- GitHub Actions run [#1](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52666239180) — successful end-to-end:
  - JavaScript syntax checks and adapter tests.
  - Blood `check`, `lint` (zero findings), and `test`.
  - Blood-to-WebAssembly `cdylib` build.
  - Real compiled-WASM integration test with `REQUIRE_BLOOD_WASM=1`.
  - GitHub Pages artifact creation and deployment.
- Downloaded the actual Pages artifact and confirmed it contains `game/wasm/sand_core.wasm` (3,273 bytes).
- Ran `REQUIRE_BLOOD_WASM=1 npm test` locally against that exact compiled module: **5 passed, 0 failed, 0 skipped**.
- Desktop Chromium real-WASM smoke test at 1440×900 passed: keyboard movement, first one-grain scoop, full-bag blocking, buyer, sale, capacity upgrade, shovel purchase, and two-grain scoop.
- Mobile Chromium emulation with real WASM at 390×844, DPR 2, touch enabled passed: touch HUD, movement pad, DIG interaction, one-grain start, and no horizontal overflow.

Automated browser emulation is not a physical-device test.

## Still needed from the owner

- [ ] Real computer acceptance test and control-feel feedback.
- [ ] Real Android Chrome test: touch, portrait/landscape, safe areas, frame rate, memory, and heat.
- [ ] Report any bugs, awkward controls, confusing UI, or gameplay pacing issues.

## Current gameplay loop

Start with bare hands and capacity exactly one. Collect one grain, return to the Field Buyer, dump for $1, upgrade capacity to five, earn $5, then buy the shovel for up to two grains per scoop.

## Next milestone

Collect owner feedback, then begin `TERRAIN-001`: compare heightfield, sparse-voxel, and hybrid terrain prototypes before committing to a full terrain model. The visible ground is still a lightweight canvas perspective scene with representative excavation marks, not granular physics.
