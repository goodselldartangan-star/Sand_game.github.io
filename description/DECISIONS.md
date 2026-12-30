# Decisions & Open Questions

## Accepted for Alpha 0.2

- Android browser remains the primary platform; desktop is a supported play and development target.
- Website game; GitHub Actions builds and publishes through GitHub Pages.
- Blood `0.0.26` is pinned in `game/blood/package.blood` and owns gameplay economy/inventory rules.
- Browser JavaScript is the host layer: rendering, camera, input, UI, save transport, and WASM bridge.
- Gameplay ABI uses a flat `@repr(C)` five-`u32` state record.
- Starting capacity is exactly one grain; first bare-hand scoop is exactly one grain.
- Full bag blocks collection; direct sale at physical Field Buyer for one credit per grain.
- First bag upgrade costs $1 and raises capacity to five.
- First tool upgrade is a $5 shovel, yielding up to two grains per scoop.
- Keyboard/mouse desktop controls: WASD/arrows, pointer-lock mouse-look, F dig, E buyer, Shift sprint; Esc releases pointer lock.
- Touch joystick, drag-look, and hold-to-dig remain supported.
- Gameplay quantity is exact; rendered grains and excavation marks remain representative.

## Open

- Verify the first real Blood build and GitHub Pages deployment.
- Which terrain representation wins: heightfield, sparse voxels, or hybrid?
- How much granular settling/collapse can mid-range Android sustain?
- Exact tide/wet-sand simulation and save schema migration policy.
- Tool progression after the first shovel, contracts, beach expansion, automation, prestige, and endgame.
