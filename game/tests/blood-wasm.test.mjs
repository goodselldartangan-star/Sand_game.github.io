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

test('compiled Blood WebAssembly exports the playable economy and inventory rules', { skip: !wasmBytes && 'Blood WASM not built locally; CI sets REQUIRE_BLOOD_WASM=1' }, async () => {
  const { instance } = await WebAssembly.instantiate(wasmBytes, {});
  const core = createBloodCore(instance.exports);
  const state = { grains: 0, capacity: 1, cash: 0, removed: 0, tool_level: 0 };
  core.initialize(state);
  assert.deepEqual(state, { grains: 0, capacity: 1, cash: 0, removed: 0, tool_level: 0 });
  assert.equal(core.collect(state), 1);
  assert.equal(core.collect(state), 0);
  assert.equal(core.sell(state), 1);
  assert.equal(core.upgradeCapacity(state), 5);
  state.cash = 5;
  assert.equal(core.buyShovel(state), 1);
  assert.equal(core.collect(state), 2);
  assert.equal(state.grains, 2);
  assert.equal(state.removed, 3);
});
