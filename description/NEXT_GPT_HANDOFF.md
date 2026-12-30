# Next GPT Handoff — Read This First

**Project:** SAND REMOVE  
**Repository:** https://github.com/goodselldartangan-star/Sand_game.github.io  
**Default branch:** `main`  
**Current source milestone:** Alpha 0.2  
**Gameplay language:** Blood `0.0.26` (pinned in `game/blood/package.blood`)

## Owner's requested order

1. Move gameplay to Blood.
2. Make the game computer-friendly.
3. Test-play it.
4. Use GitHub as the main workplace.
5. Make takeover straightforward.
6. Improve gameplay and tell the owner exactly what to do next and what feedback to report.

## Architecture

- `game/blood/sand_core.blood` — source of truth for inventory, collection, sale, money, bag upgrades, shovel purchase, and state validation.
- `game/blood/sand_core_tests.blood` — Blood gameplay rule tests.
- `game/src/blood-core.mjs` — JS/WASM bridge only; state layout is five little-endian `u32` values in this order: `grains`, `capacity`, `cash`, `removed`, `tool_level`.
- `game/src/main.mjs` — browser camera, keyboard/mouse/touch input, HUD/shop, local storage, and call dispatch to Blood.
- `game/src/renderer.mjs` — canvas rendering only.
- `game/tests/` — adapter and compiled-WASM integration tests.
- `.github/workflows/build-and-deploy.yml` — pinned Blood setup, JS checks, Blood checks/tests, WASM build, integration test, and GitHub Pages deployment.

## Gameplay now

1. Player starts with bare hands and capacity exactly one.
2. First DIG succeeds for exactly one grain; a full bag rejects more.
3. Walk to Field Buyer and press E / USE, then dump for $1 per grain.
4. First bag upgrade costs $1 and increases capacity to five.
5. Earn $5 and buy the shovel; it collects up to two grains per scoop, limited by remaining bag space.

## Critical verification caveat

Blood compiler could not be run in the editing environment. Do not claim `blood check`, `blood lint`, `blood test`, or real Blood-to-WASM build has passed until GitHub Actions confirms. The local browser smoke tests used a temporary mocked WebAssembly ABI only; the mock is not project source and is not proof of Blood compilation. CI's `blood-wasm.test.mjs` is expected to exercise the actual built module.

## First action for the next GPT

Open the latest GitHub Actions run for **Build and deploy SAND REMOVE**. Fix any Blood syntax, lint, test, WASM linker, or Pages deployment failures. Only after a green build should the game be described as Blood-powered at runtime. Then verify that the published page successfully fetches `game/wasm/sand_core.wasm`.

## Work order

1. Verify/repair Blood CI and Pages deployment.
2. Ask owner to desktop-test keyboard movement, mouse-look, Esc release, F dig, E buyer, sale, bag upgrade, and shovel.
3. Ask owner to test Android Chrome touch pad, look drag, hold DIG, portrait/landscape, and safe areas.
4. Log owner feedback and reproducible defects in `WORK_LOG.md`.
5. Start `TERRAIN-001`: compare heightfield, sparse-voxel, and hybrid terrain experiments before expanding gameplay simulation.

## Exact feedback to request from owner

- Device and browser (computer OS/browser, or Android phone model + Chrome version).
- Did the game load, or did it show a Blood WASM loading/build error?
- On computer: did mouse capture work, did Esc release it, did WASD move smoothly, did F hold-to-dig work, and did E open the buyer?
- On phone: did joystick and look-drag work without scrolling/zooming? Were buttons easy to reach?
- Did the first scoop add exactly one grain, did full bag block another, did sale pay, did bag upgrade become five, and did shovel collect two?
- Any lag, stutter, overheating, crash, stuck controls, or lost save? Include exact reproduction steps.
- What felt confusing, boring, or satisfying? What should the next tool or first contract do?

## Read before editing

Read `README.md`, `description/PROJECT_STATUS.md`, `description/TASK_BOARD.md`, `description/ARCHITECTURE.md`, `description/DECISIONS.md`, and `description/MULTI_GPT_WORKFLOW.md`.

## Rules

- GitHub is the source of truth. Fetch the latest branch, tree, and files before writing.
- Do not duplicate Blood gameplay rules in JavaScript.
- Keep the ABI field order documented and covered by real-WASM integration tests.
- Distinguish browser automation from physical device testing.
- Update status, task board, work log, and this handoff after each meaningful milestone.
