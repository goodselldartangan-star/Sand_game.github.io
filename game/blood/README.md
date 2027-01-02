# Blood gameplay and grain-world module

package.blood pins Blood 0.0.26. sand_core.blood owns:

- Inventory, sale, cash, bag upgrades, shovel progression, and save-state validation.
- A caller-owned mutable byte-slice representing the 3D grain occupancy volume.
- Deterministic initial beach/dune volume generation.
- Exact grain removal at a ray-selected coordinate, plus one adjacent grain for the shovel.
- Local bounded gravity and diagonal sliding.
- Grain counts and surface-height queries used by the browser for render and player footing.

## WebAssembly ABI

The economy state remains the flat 20-byte repr(C) record of five u32 fields. The voxel volume is passed as mut [u8]; Blood's WebAssembly slice ABI is (ptr, len). The browser adapter allocates the volume in the module's exported linear memory and passes the slice pointer/length to Blood functions. Refresh JavaScript typed-array views after any memory.grow.

World exports:

- sand_world_init(ptr, len, width, height, depth, seed) -> u32
- sand_world_count(ptr, len) -> u32
- sand_world_dig(state_ptr, cells_ptr, cells_len, width, height, depth, x, y, z) -> u32
- sand_world_settle(cells_ptr, cells_len, width, height, depth, center_x, center_z, radius, passes) -> u32
- sand_world_surface_height(cells_ptr, cells_len, width, height, depth, x, z) -> u32

Keep the manifest ffi.symbols allowlist, JavaScript adapter, and compiled-WASM tests synchronized.

## Build

Run blood check, blood lint, blood test, then compile with blood build sand_core.main --target wasm32-unknown-unknown --emit cdylib -o ../wasm/sand_core.wasm.

## Water material — Alpha 0.8 candidate

The PR #4 candidate uses material states for air (0), sand (1), and water (2). Water infiltration fills sea-connected empty cells without overwriting sand; sand counts and sand inventory remain separate from water. The renderer targets sand only and does not treat water as solid player footing.

Current candidate limitation: the bounded settling rule still treats water as an unavailable destination. Owner-approved sand-displaces-water behavior is deferred to [issue #16](../../issues/16) as a separate required milestone after the Alpha 0.8 playtest. Do not describe displacement or full fluid dynamics as implemented.
