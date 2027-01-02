import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { createBloodCore } from '../src/blood-core.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const wasmPath = resolve(here, '../wasm/sand_core.wasm');
let wasmBytes;
try {
  wasmBytes = await readFile(wasmPath);
} catch (error) {
  if (process.env.REQUIRE_BLOOD_WASM === '1') throw new Error(`Required Blood output is missing: ${wasmPath}`, { cause: error });
}

test('compiled Blood WebAssembly owns economy rules and the individual 3D grain volume', { skip: !wasmBytes && 'Blood WASM not built locally; CI sets REQUIRE_BLOOD_WASM=1' }, async () => {
  const { instance } = await WebAssembly.instantiate(wasmBytes, {});
  const core = createBloodCore(instance.exports);

  const economy = { grains: 0, capacity: 1, cash: 0, removed: 0, tool_level: 0 };
  core.initialize(economy);
  assert.deepEqual(economy, { grains: 0, capacity: 1, cash: 0, removed: 0, tool_level: 0 });
  assert.equal(core.collect(economy), 1);
  assert.equal(core.collect(economy), 0);
  assert.equal(core.sell(economy), 1);
  assert.equal(core.upgradeCapacity(economy), 5);
  economy.cash = 5;
  assert.equal(core.buyShovel(economy), 1);
  assert.equal(core.collect(economy), 2);
  assert.equal(economy.grains, 2);
  assert.equal(economy.removed, 3);

  // Reinitialize the shared ABI record for the independent world test.
  const worldState = { grains: 0, capacity: 1, cash: 0, removed: 0, tool_level: 0 };
  core.initialize(worldState);
  const initialGrains = core.worldInit(8, 8, 8, 17);
  assert.ok(initialGrains > 64);
  assert.equal(core.worldCount(), initialGrains);
  assert.ok(core.surfaceHeight(4, 5) > 1);

  // A hand scoop removes exactly the voxel selected by the ray.
  assert.equal(core.worldDig(worldState, 0, 0, 0), 1);
  assert.equal(worldState.grains, 1);
  assert.equal(core.worldCount(), initialGrains - 1);

  // Upgrade fixture: the shovel action removes one adjacent grain as well.
  worldState.capacity = 5;
  worldState.tool_level = 1;
  assert.equal(core.worldDig(worldState, 1, 0, 0), 2);
  assert.equal(worldState.grains, 3);
  assert.equal(worldState.removed, 3);
  assert.equal(core.worldCount(), initialGrains - 3);

  const waterBefore = core.worldCount();
  core.worldWaterStep(5, 0);
  assert.equal(core.worldCount(), waterBefore, 'Water transport must conserve individual sand grains.');

  const snapshot = core.copyWorld();
  const expectedCount = core.worldCount();
  assert.equal(core.worldLoad(snapshot, 8, 8, 8), expectedCount);
});


test('compiled Blood preserves connected-water, sand-footing, and deterministic edge invariants', {
  skip: !wasmBytes && 'Blood WASM not built locally; CI sets REQUIRE_BLOOD_WASM=1',
}, async () => {
  const [{ instance: firstInstance }, { instance: secondInstance }] = await Promise.all([
    WebAssembly.instantiate(wasmBytes, {}),
    WebAssembly.instantiate(wasmBytes, {}),
  ]);
  const first = createBloodCore(firstInstance.exports);
  const second = createBloodCore(secondInstance.exports);
  const index = (x, y, z) => (y * 8 + z) * 8 + x;

  // The only path to the sea is a four-cell corridor; the separate cavity
  // is sealed by sand on every side.
  const cavity = new Uint8Array(8 * 8 * 8).fill(1);
  for (let z = 2; z < 6; z++) cavity[index(3, 2, z)] = 0;
  cavity[index(5, 2, 2)] = 0;
  first.worldLoad(cavity, 8, 8, 8);
  second.worldLoad(cavity, 8, 8, 8);
  const sandBefore = first.worldCount();
  let moved = 1;
  let rounds = 0;
  while (moved > 0 && rounds < 12) {
    moved = first.worldWaterStep(6, rounds);
    second.worldWaterStep(6, rounds);
    rounds++;
  }
  assert.ok(rounds < 12, 'Water relaxation must reach a stable volume within the bound.');
  const flooded = first.copyWorld();
  const repeatedFlood = second.copyWorld();
  assert.deepEqual(flooded, repeatedFlood, 'Identical water inputs must produce identical complete volumes.');
  for (let z = 2; z < 6; z++) assert.equal(flooded[index(3, 2, z)], 2);
  assert.equal(flooded[index(5, 2, 2)], 0, 'A disconnected cavity must remain dry.');
  assert.equal(first.worldCount(), sandBefore, 'Water must conserve the sand count.');
  for (let i = 0; i < flooded.length; i++) {
    const connected = i === index(3, 2, 2) || i === index(3, 2, 3)
      || i === index(3, 2, 4) || i === index(3, 2, 5);
    const isolated = i === index(5, 2, 2);
    if (!connected && !isolated) assert.equal(flooded[i], 1, 'Water must never overwrite a sand cell.');
  }

  const footing = new Uint8Array(8 * 8 * 8);
  footing[index(2, 1, 2)] = 1;
  footing[index(2, 2, 2)] = 2;
  footing[index(2, 5, 2)] = 2;
  footing[index(5, 3, 5)] = 2;
  first.worldLoad(footing, 8, 8, 8);
  assert.equal(first.surfaceHeight(2, 2), 2, 'Footing height must stop at the highest sand cell.');
  assert.equal(first.surfaceHeight(5, 5), 0, 'Water alone must not support player footing.');

  const edge = new Uint8Array(7 * 7 * 7);
  const edgeIndex = (x, y, z) => (y * 7 + z) * 7 + x;
  for (const [x, z] of [[0, 0], [6, 6], [0, 6], [6, 0]]) edge[edgeIndex(x, 6, z)] = 1;
  first.worldLoad(edge, 7, 7, 7);
  second.worldLoad(edge, 7, 7, 7);
  const edgeCount = first.worldCount();
  first.worldSettle(0, 0, 6, 8);
  second.worldSettle(0, 0, 6, 8);
  assert.deepEqual(first.copyWorld(), second.copyWorld(),
    'Identical edge/corner settling inputs must produce identical complete volumes.');
  assert.equal(first.worldCount(), edgeCount);
  moved = 1;
  rounds = 0;
  while (moved > 0 && rounds < 24) {
    moved = first.worldSettle(0, 0, 6, 2);
    rounds++;
  }
  assert.ok(rounds < 24, 'Repeated edge relaxation must terminate within the bound.');
  assert.equal(moved, 0);
  assert.equal(first.worldCount(), edgeCount, 'Repeated relaxation must conserve sand.');
});
