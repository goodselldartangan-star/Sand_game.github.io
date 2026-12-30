# Decisions & Open Questions — Alpha 0.6

## Accepted

- Blood 0.0.26 owns inventory/economy and authoritative voxel grain state/simulation.
- Three.js renders the beach and instanced grains; it does not own authoritative grain creation/removal.
- The current world uses 128 × 40 × 240 cells at 0.045 m/cell. This is enlarged gameplay scale, not literal real sand size.
- A bare-hands scoop removes exactly one grain; the shovel can remove one adjacent grain as a second unit.
- A full bag blocks further collection until sold at the Field Buyer.
- The first capacity upgrade is $1 (capacity 1 → 5); the shovel costs $5.
- Opening scene should show ocean/shoreline, sand bank, first-person hands, and a small buyer kiosk visible off the central grain target.
- Desktop and mobile controls remain first-class; mobile help must not overlap inventory/cash.

## Open

- What grain count, grid pitch, settling neighbourhood, and quality settings are safe on the owner's Android hardware?
- Improve granular avalanches, pile support, and excavation shapes without high mobile cost.
- Add actual tide-level changes, wet-sand cohesion, and hole flooding.
- Decide how the beach expands through chunked voxel storage and save streaming.
- Tunnels/overhangs, player collision, freely placeable facilities, contracts, machines, and prestige progression.
