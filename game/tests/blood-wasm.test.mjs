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
