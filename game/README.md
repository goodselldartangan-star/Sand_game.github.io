# SAND REMOVE — Alpha 0.2

A first-person-style sand-removal incremental browser game. The browser handles rendering, input, and presentation; **Blood owns the gameplay rules** through a WebAssembly module.

## Play locally

The game requires the Blood WebAssembly build at `wasm/sand_core.wasm`.

```sh
cd game
python3 -m http.server 8000
```

Open `http://localhost:8000/`. If the WASM file has not been built, the loading screen explains that the pinned Blood build is required.

## Computer controls

- **W / A / S / D** or **arrow keys** — move.
- **Mouse** — look around. Click the beach to capture the mouse; press **Esc** to release it. Drag look is available when pointer lock is unavailable.
- **Hold F** or **hold DIG** — collect sand repeatedly while capacity remains.
- **E** or **USE BUYER** — open the Field Buyer when close.
- **Shift** — move faster.

## Touch controls

Use the left movement pad to walk, drag the beach to look, and hold DIG to collect. Approach the buyer station and use the on-screen button to open it.

## Gameplay loop

1. Start with bare hands and exactly one grain of bag capacity.
2. The first successful scoop collects exactly one grain. Full bags reject further collection.
3. Return to the Field Buyer and dump the bag for one credit per grain.
4. The first bag upgrade costs one credit and increases capacity to five.
5. After earning five credits, buy a shovel. It collects up to two grains per scoop, limited by remaining bag space.

Gameplay state is saved in the current browser profile. Alpha 0.2 migrates Alpha 0.1 saves when possible.

## Blood build

Blood is pinned in `blood/package.blood` to **0.0.26**. The ABI state layout is five little-endian `u32` fields in this order: `grains`, `capacity`, `cash`, `removed`, `tool_level` (20 bytes total). Keep this in sync with `src/blood-core.mjs`.

From this directory:

```sh
cd blood
blood check
blood lint
blood test
blood build sand_core.main --target wasm32-unknown-unknown --emit cdylib -o ../wasm/sand_core.wasm
```

The GitHub Actions workflow performs these checks and builds the WASM file. The WASM artifact is generated output; the authoritative source is `blood/*.blood`.

## Tests

```sh
npm test
```

`blood-core-adapter.test.mjs` tests the JS-to-WASM ABI adapter with a test double. `blood-wasm.test.mjs` exercises the real Blood-produced module when it exists; CI requires that module and fails if it is missing.

## Current limitations

- The visible terrain is still a lightweight 2D canvas perspective scene; craters and grain flecks are representative cues, not full sand physics.
- No real Android device performance test has been completed.
- Browser-level desktop and mobile smoke tests are useful, but they do not replace a real-device test.
