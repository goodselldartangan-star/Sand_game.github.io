# Next GPT Handoff — Read This First

**Project:** SAND REMOVE  
**Repository:** https://github.com/goodselldartangan-star/Sand_game.github.io  
**Default branch:** `main`  
**Current source milestone:** Alpha 0.2  
**Gameplay language:** Blood `0.0.26` (pinned in `game/blood/package.blood`)  
**Live website:** https://goodselldartangan-star.github.io/Sand_game.github.io/

## Owner's requested order

1. Move gameplay to Blood.
2. Make the game computer-friendly.
3. Test-play it.
4. Use GitHub as the main workplace.
5. Make takeover straightforward.
6. Improve gameplay and tell the owner exactly what to do next and what feedback to report.

## Verified starting point

GitHub Actions run [#1](https://github.com/goodselldartangan-star/Sand_game.github.io/actions/runs/52666239180) completed successfully:
- Blood `0.0.26` compiler installed.
- `blood check`, `blood lint` (zero findings), and `blood test` passed.
- Blood module compiled to `wasm32-unknown-unknown` as `cdylib`.
- `REQUIRE_BLOOD_WASM=1 npm test` passed against the actual compiled module.
- Pages artifact prepared and successfully deployed.

The exact Pages artifact was downloaded and its `game/wasm/sand_core.wasm` (3,273 bytes) was confirmed. Locally, `REQUIRE_BLOOD_WASM=1 npm test` passed **5/5** against that binary. Desktop Chromium (1440×900) and touch emulation (390×844, DPR 2) both smoke-tested with this real WASM.

## Architecture

- `game/blood/sand_core.blood` — source of truth for inventory, collection, sale, money, bag upgrades, shovel purchase, and state validation.
- `game/blood/sand_core_tests.blood` — Blood gameplay rule tests.
- `game/src/blood-core.mjs` — JS/WASM bridge only; state layout is five little-endian `u32` values in this order: `grains`, `capacity`, `cash`, `removed`, `tool_level`.
- `game/src/main.mjs` — browser camera, keyboard/mouse/touch input, HUD/shop, local storage, and call dispatch to Blood.
- `game/src/renderer.mjs` — canvas rendering only.
- `game/tests/` — adapter and compiled-WASM integration tests.
- `.github/workflows/build-and-deploy.yml` — pinned Blood setup, checks, tests, WASM build, integration test, and Pages deployment.

## Gameplay now

1. Player starts with bare hands and capacity exactly one.
2. First DIG succeeds for exactly one grain; a full bag rejects more.
3. Walk to Field Buyer and press E / USE, then dump for $1 per grain.
4. First bag upgrade costs $1 and increases capacity to five.
5. Earn $5 and buy the shovel; it collects up to two grains per scoop, limited by remaining bag space.

## First action for the next GPT

Ask the owner to perform the real-device acceptance test described below, collect friction/bug feedback, and update `WORK_LOG.md`. Do not repeat compiler setup or the already green CI work unless code changes invalidate it.

## Owner play-test instructions

**Computer:** Open the live website. Click the game scene to capture the mouse; use WASD or arrow keys to walk. Mouse moves the view; Esc releases the mouse. Hold F or the DIG button to dig. Walk to the Field Buyer and press E or USE. Dump the first grain ($1), buy the capacity upgrade (1 → 5), then collect and sell five grains to earn enough for the $5 shovel. Try Shift while moving.

**Android:** Open the same URL in Chrome. Use the left virtual pad to walk, drag the scene to look, and hold DIG. Approach the buyer and press USE. Test portrait and landscape.

## Exact feedback to request from owner

- Device and browser (computer OS/browser, or Android phone model + Chrome version).
- Did the game load without a Blood WASM error?
- On computer: did mouse capture work, did Esc release it, did WASD move smoothly, did F hold-to-dig work, and did E open the buyer?
- On phone: did the joystick and look-drag work without scrolling/zooming? Were buttons easy to reach?
- Did first scoop add exactly one grain, did full bag block another, did sale pay, did bag upgrade become five, and did shovel collect two?
- Any lag, stutter, overheating, crash, stuck controls, or lost save? Include exact reproduction steps.
- What felt confusing, boring, or satisfying? What should the next tool or first contract do?

## Next development milestone

Start `TERRAIN-001`: compare heightfield, sparse-voxel, and hybrid terrain experiments in separate test sections. Benchmark frame time, chunk updates, mesh/collision rebuild, memory, and save size before choosing. Current canvas scene is only a placeholder for terrain visuals, not granular physics.

## Rules

- GitHub is the source of truth. Fetch the latest branch, tree, and files before writing.
- Do not duplicate Blood gameplay rules in JavaScript.
- Keep the ABI field order documented and covered by real-WASM integration tests.
- Distinguish browser automation from physical device testing.
- Update status, task board, work log, and this handoff after each meaningful milestone.
