# Work Log

## Alpha 0.2 — Blood migration and computer support

- Confirmed repository rename to `goodselldartangan-star/Sand_game.github.io`; inspected existing `main` tree before changes.
- Replaced the monolithic Alpha 0.1 page with modular HTML, CSS, browser host, renderer, Blood adapter, and tests.
- Moved gameplay authority into Blood: exact inventory, dig yield, full-bag rejection, sale, cash, capacity upgrade, shovel purchase, and state validation.
- Pinned Blood `0.0.26`, documented the 20-byte five-`u32` ABI, and added Blood rule tests.
- Added desktop keyboard/mouse controls: WASD/arrows, pointer lock, Esc release, mouse-drag fallback, hold F to dig, E to use buyer, and Shift sprint. Retained touch controls.
- Added first gameplay tool upgrade: $5 shovel, up to two grains per scoop (remaining bag space respected).
- Added Alpha 0.1 save migration, GitHub Actions checks/build/real-WASM tests, Pages artifact/deployment, and next-GPT handoff.
- `npm run check`: passed.
- `npm test`: 4 passed, 0 failed, 1 skipped because no real Blood-built WASM binary was available locally.
- Desktop Chromium smoke: passed at 1440×900 against a temporary mocked WASM ABI. Checked WASD movement, one-grain start, full bag, buyer, sale, capacity-five upgrade, shovel purchase, and two-grain scoop.
- Mobile Chromium emulation: passed at 390×844 (DPR 2, touch enabled) against the same mock ABI. Checked mobile HUD/pad, DIG interaction, one-grain start, and horizontal overflow.
- The temporary mock ABI was used only for browser-host smoke testing and is not committed. Blood compiler was unavailable in the editing environment; Blood checks/build and real-WASM integration remain unverified until GitHub Actions runs green.
