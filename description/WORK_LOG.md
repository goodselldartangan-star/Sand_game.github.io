# Work Log

## Alpha 0.2 — Blood migration, computer support, and deployment

- Confirmed the renamed repository at `goodselldartangan-star/Sand_game.github.io`; GitHub `main` is the project source of truth.
- Replaced the monolithic page with modular HTML, CSS, browser host, renderer, Blood adapter, and tests.
- Moved gameplay authority into Blood: exact inventory, dig yield, full-bag rejection, sale, cash, capacity upgrade, shovel purchase, and state validation.
- Pinned Blood `0.0.26`, documented the 20-byte five-`u32` ABI, and added seven Blood gameplay tests.
- Added desktop keyboard/mouse controls: WASD/arrows, pointer lock, Esc release, mouse-drag fallback, hold F to dig, E to use buyer, and Shift sprint. Retained touch controls.
- Added first gameplay tool upgrade: $5 shovel, up to two grains per scoop (remaining bag space respected).
- Added Alpha 0.1 save migration, GitHub Actions checks/build/real-WASM tests, Pages deployment, and next-GPT handoff.
- First CI attempt: Blood check passed, lint requested explicit `Copy` derivation and production use of constructor. Fixed both.
- Second CI attempt: Blood check and lint passed; Blood test runner required the explicit FFI export-symbol list. Added the package manifest `ffi` allowlist.
- Successful GitHub Actions run #1 (commit `680039cbcffcae430cbd9a76702c138e5298288a`): JavaScript checks, Blood check/lint/tests, real WASM build, real-WASM integration test, Pages artifact, and deploy all passed.
- Downloaded exact Pages artifact; confirmed `game/wasm/sand_core.wasm` exists and is 3,273 bytes.
- Extracted that actual Blood binary and ran `REQUIRE_BLOOD_WASM=1 npm test`: 5 passed, 0 failed, 0 skipped.
- Desktop Chromium test at 1440×900 with the real Blood module: PASS for WASM initialization, movement, one-grain first scoop, full-bag rejection, Field Buyer, sale, capacity-five upgrade, shovel purchase, and two-grain shovel scoop.
- Touch Chromium emulation at 390×844, DPR 2 with the real Blood module: PASS for touch HUD/pad, DIG interaction, one-grain start, and no horizontal overflow.
- GitHub Pages deployment reported success at https://goodselldartangan-star.github.io/Sand_game.github.io/.
- Physical computer and Android phone acceptance testing remains with the owner; browser emulation is not a substitute for real devices.
