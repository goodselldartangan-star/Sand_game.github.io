# Decisions & Open Questions — Alpha 0.4

## Accepted

- Blood 0.0.26 remains pinned and owns gameplay rules and voxel simulation whenever practical.
- Three.js provides the real 3D WebGL scene and instanced rendering; it does not own grain occupancy or gameplay outcomes.
- Each occupied voxel is one removable gameplay grain. One hand scoop removes one; the shovel can remove one adjacent grain as a second unit.
- A small Blood-owned local settle pass moves unsupported grains downward or diagonally.
- Save schema v4 stores the world occupancy bytes plus the existing economy/player state.
- Earlier 2D saves retain currency/inventory/progression but start a newly generated 3D volume.
- Visible gameplay grains are intentionally enlarged for mobile targeting; not literal mm-scale particles.

## Open

- What particle count and grid resolution are safe on the owner's Android device?
- How many local settling passes feel satisfying without stutter?
- Should long-term terrain use a chunked sparse voxel structure rather than the current fixed local volume?
- How should water/tides and wet-sand cohesion affect grain movement?
- Tool-specific excavation shapes, bucket/funnel transfer, and contracts.