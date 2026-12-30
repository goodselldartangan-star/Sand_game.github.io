# Decisions & Open Questions — Alpha 0.5

## Accepted

- Blood 0.0.26 owns inventory/economy, voxel occupancy, grain removal, and local settling.
- Three.js 0.188.0 draws the first-person WebGL beach and instanced grains.
- Player starts with bare hands, bag capacity exactly one, and the Field Buyer outside initial interaction range.
- The held grain is visible after collection; a shovel appears in hand after purchase.
- The shovel removes the selected grain plus one touching neighbor if capacity allows.
- The initial 3D test beach is 144 × 64 × 216 cells at 4.5 cm per cell, bounded to a finite region.
- A local instance sync updates only the dig/settling region after each scoop.
- Existing Alpha 0.4 economy is retained by save migration; old smaller terrain regenerates.

## Open

- How should chunked world streaming work for unlimited beach expansion and deep excavation?
- What grain scale/resolution performs well on the owner's Android device?
- How much local sliding/avalanche behavior feels right?
- How should water level, tides, wet sand, cohesion and flooding affect grain motion?
- What tool shapes should the shovel, bucket and vacuum use?
- Which buried treasures and contracts belong in the first progression pass?
