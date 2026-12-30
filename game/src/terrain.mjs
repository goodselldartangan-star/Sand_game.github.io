export const TERRAIN_CELL_SIZE = 0.5;
const MAX_CELLS = 6000;
const TALUS = 0.085;
const cellKey = (x, z) => String(x) + ',' + String(z);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/** A sparse heightfield: untouched beach cells remain at height zero. */
export function createTerrain(serialized = []) {
  const terrain = { cellSize: TERRAIN_CELL_SIZE, cells: new Map() };
  restoreTerrain(terrain, serialized);
  return terrain;
}

export function restoreTerrain(terrain, serialized = []) {
  terrain.cells.clear();
  for (const entry of Array.isArray(serialized) ? serialized : []) {
    if (!Array.isArray(entry) || entry.length < 3) continue;
    const x = Number(entry[0]), z = Number(entry[1]), height = Number(entry[2]);
    if (!Number.isInteger(x) || !Number.isInteger(z) || !Number.isFinite(height)) continue;
    if (Math.abs(height) >= 0.002) terrain.cells.set(cellKey(x, z), clamp(height, -2, 2));
    if (terrain.cells.size >= MAX_CELLS) break;
  }
  return terrain;
}

export function sampleTerrain(terrain, x, z) {
  if (!terrain?.cells || !Number.isFinite(x) || !Number.isFinite(z)) return 0;
  const size = terrain.cellSize || TERRAIN_CELL_SIZE;
  const gx = x / size, gz = z / size;
  const x0 = Math.floor(gx), z0 = Math.floor(gz);
  const tx = gx - x0, tz = gz - z0;
  const at = (ix, iz) => terrain.cells.get(cellKey(ix, iz)) || 0;
  const a = at(x0, z0), b = at(x0 + 1, z0);
  const c = at(x0, z0 + 1), d = at(x0 + 1, z0 + 1);
  const near = a + (b - a) * tx;
  const far = c + (d - c) * tx;
  return near + (far - near) * tz;
}

/** Remove a small bowl of sand and leave a lower, softer berm around its lip. */
export function deformTerrain(terrain, x, z, grains = 1) {
  if (!terrain?.cells || !Number.isFinite(x) || !Number.isFinite(z)) return 0;
  const size = terrain.cellSize || TERRAIN_CELL_SIZE;
  const radius = 0.92;
  const depth = 0.12 + (clamp(Math.floor(Number(grains) || 1), 1, 2) - 1) * 0.055;
  const minX = Math.floor((x - radius * 1.8) / size);
  const maxX = Math.ceil((x + radius * 1.8) / size);
  const minZ = Math.floor((z - radius * 1.8) / size);
  const maxZ = Math.ceil((z + radius * 1.8) / size);

  for (let ix = minX; ix <= maxX; ix++) {
    for (let iz = minZ; iz <= maxZ; iz++) {
      const dx = ix * size - x;
      const dz = iz * size - z;
      const r = Math.hypot(dx, dz) / radius;
      let delta = 0;
      if (r <= 1) delta = -depth * Math.pow(1 - r * r, 2);
      else if (r <= 1.8) delta = depth * 0.2 * Math.sin(Math.PI * (r - 1) / 0.8);
      if (Math.abs(delta) < 0.002) continue;
      const key = cellKey(ix, iz);
      const next = clamp((terrain.cells.get(key) || 0) + delta, -2, 2);
      if (Math.abs(next) < 0.002) terrain.cells.delete(key);
      else terrain.cells.set(key, next);
    }
  }

  while (terrain.cells.size > MAX_CELLS) {
    const oldest = terrain.cells.keys().next().value;
    terrain.cells.delete(oldest);
  }
  return -sampleTerrain(terrain, x, z);
}

/** A conservative, bounded talus pass: steep local edges slowly slump downhill. */
export function settleTerrain(terrain, iterations = 1) {
  if (!terrain?.cells?.size) return;
  const passes = clamp(Math.floor(iterations) || 1, 1, 4);
  const offsets = [[1, 0], [0, 1]];
  for (let pass = 0; pass < passes; pass++) {
    const candidates = new Set();
    for (const key of terrain.cells.keys()) {
      const parts = key.split(',');
      const ix = Number(parts[0]), iz = Number(parts[1]);
      candidates.add(cellKey(ix, iz));
      for (const [ox, oz] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) candidates.add(cellKey(ix + ox, iz + oz));
    }
    const delta = new Map();
    const read = (key) => (terrain.cells.get(key) || 0) + (delta.get(key) || 0);
    const add = (key, amount) => delta.set(key, (delta.get(key) || 0) + amount);
    for (const key of candidates) {
      const parts = key.split(',');
      const ix = Number(parts[0]), iz = Number(parts[1]);
      for (const [ox, oz] of offsets) {
        const neighbor = cellKey(ix + ox, iz + oz);
        if (!candidates.has(neighbor)) continue;
        const difference = read(key) - read(neighbor);
        if (Math.abs(difference) <= TALUS) continue;
        const flow = Math.min((Math.abs(difference) - TALUS) * 0.035, 0.012);
        if (difference > 0) { add(key, -flow); add(neighbor, flow); }
        else { add(key, flow); add(neighbor, -flow); }
      }
    }
    for (const [key, change] of delta) {
      const next = clamp((terrain.cells.get(key) || 0) + change, -2, 2);
      if (Math.abs(next) < 0.002) terrain.cells.delete(key);
      else terrain.cells.set(key, next);
    }
  }
}

export function serializeTerrain(terrain) {
  if (!terrain?.cells) return [];
  return [...terrain.cells.entries()]
    .filter(([, height]) => Math.abs(height) >= 0.002)
    .map(([key, height]) => {
      const parts = key.split(',');
      return [Number(parts[0]), Number(parts[1]), Number(height.toFixed(4))];
    });
}
