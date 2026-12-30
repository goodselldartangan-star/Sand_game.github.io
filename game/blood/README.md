# Blood gameplay and grain-world module

Blood 0.0.26 owns economy and the bounded 3D voxel world. Its exports create the active beach section, count occupied grains, remove a crosshair-targeted grain (plus one touching neighbor with the shovel), and settle grains locally under gravity/diagonal-slide rules.

The active test region is 144 × 64 × 216 bytes (1,990,656 cells). Each occupied cell is one gameplay macro-grain. Only surface-exposed grains are rendered; hidden interior cells remain in Blood and appear when excavation exposes them. The low base layer makes every column within the current bounded region diggable; two overlapping rises create a large dune and lower shoulder.

The 4.5 cm cell spacing is a prototype scale, not literal beach-sand grain size. The world is finite; chunking and streaming are not implemented yet.

The economy state and voxel volume remain in Blood WebAssembly memory. The browser passes a 20-byte economy record and a mutable byte slice for world operations. Keep `package.blood`'s FFI allowlist and `src/blood-core.mjs` synchronized with Blood exports.

Run `blood check`, `blood lint`, `blood test`, then build with `blood build sand_core.main --target wasm32-unknown-unknown --emit cdylib -o ../wasm/sand_core.wasm`.
