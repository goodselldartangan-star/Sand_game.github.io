# Study: Terrain & Sand Representation

Compare approaches in separate, measurable test areas.

## Heightfield
Fast surface editing and simple storage. Cannot represent caves or overhangs.

## Sparse voxels
Supports volumetric tunnels and overhangs but costs more memory and meshing work.

## Hybrid (leading hypothesis)
Heightfield for the beach surface, sparse volumetric regions underground, and local sand simulation near active excavation.

## Local grain simulation
Use only a bounded region around the player / tools / machinery. Do not model every grain in the whole world as an independent object.

## Experiment criteria
Compare deformation quality, satisfying motion, average and worst-frame cost, memory, collision update cost, save/load, and device thermal behavior. Keep gameplay inventory exact and separate from representative visual grain counts.
