# Study: Individual Sand Grains / 3D Beach

## Alpha 0.5 test section

The active sandbox is a 144 × 64 × 216 u8 voxel volume (1,990,656 bytes) in Blood WASM memory. Each occupied byte is one removable gameplay macro-grain. The default 4.5 cm spacing creates a 6.48 m × 9.72 m × 2.88 m destructible section.

Blood fills a continuous low base plus overlapping rises to create a diggable beach section and an irregular dune/shoulder. It owns world generation, inventory, selected-grain removal, adjacent shovel removal and local settling.

Three.js draws occupied cells in an InstancedMesh. The renderer keeps voxel/instance mappings and updates only a bounded excavation neighborhood after a scoop instead of rebuilding the whole volume.

## Scale caveat

These are enlarged gameplay grains for mobile targeting, not literal 1–2 mm physical sand. The surrounding decorative beach plane is not part of the destructible voxel section.

## Next studies

- Chunked sparse voxel streaming for expanding beach sections and deeper excavation.
- Mobile-safe cell scale, chunk size, mesh generation and collision costs.
- More convincing heap support, avalanches and tool-shaped excavation.
- Wet-sand cohesion, tide levels, waves and flooding behavior.
- Measure FPS, memory, save size, instance update time and device thermal performance.
