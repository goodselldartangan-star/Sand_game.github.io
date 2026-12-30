# Study: Individual Sand Grains / 3D Representation

## Alpha 0.4 prototype

The active sandbox is a fixed 96 × 48 × 96 u8 voxel volume in Blood WebAssembly memory. Each occupied byte corresponds to one individually addressable gameplay grain. The browser renders occupied cells through one Three.js InstancedMesh.

Blood generates the volume, removes the selected cell, optionally removes one adjacent cell with the shovel, and runs a small bounded local settle pass. The browser only ray-marches for the crosshair target and renders the state.

## Why this scale

The particles are enlarged gameplay grains so they can be distinguished and selected on phone screens. This is a discrete visual/gameplay model, not literal millimetre-scale beach sand or a full discrete-element method simulation.

## Next experiments

- Compare cell sizes and grid dimensions on mid-range Android.
- Add more convincing local avalanches and tool-shaped excavation.
- Measure instance rebuild time, WASM volume memory, ray-march cost, save size, and physical-device heat.
- Evaluate chunked sparse voxel regions before increasing the active world volume.