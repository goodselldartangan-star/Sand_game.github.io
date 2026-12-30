import test from 'node:test';
import assert from 'node:assert/strict';
import { createTerrain, deformTerrain, sampleTerrain, settleTerrain, serializeTerrain } from '../src/terrain.mjs';

function sumHeight(terrain) { return [...terrain.cells.values()].reduce((sum, value) => sum + value, 0); }

test('digging creates a real depression and a raised berm in the heightfield', () => {
  const terrain = createTerrain();
  const depth = deformTerrain(terrain, 0, 0, 1);
  assert.ok(depth > 0.05);
  assert.ok(sampleTerrain(terrain, 0, 0) < -0.05);
  assert.ok([...terrain.cells.values()].some(height => height > 0.005));
  assert.equal(sampleTerrain(terrain, 8, 8), 0);
});

test('shovel excavation is deeper than a hand scoop and repeated scoops accumulate', () => {
  const hand = createTerrain(), shovel = createTerrain();
  deformTerrain(hand, 0, 0, 1);
  deformTerrain(shovel, 0, 0, 2);
  assert.ok(sampleTerrain(shovel, 0, 0) < sampleTerrain(hand, 0, 0));
  deformTerrain(hand, 0, 0, 1);
  assert.ok(sampleTerrain(hand, 0, 0) < -0.15);
});

test('terrain settling conserves height volume while reducing steep local edges', () => {
  const terrain = createTerrain();
  deformTerrain(terrain, 0, 0, 2);
  const before = sumHeight(terrain);
  const beforeMax = Math.max(...terrain.cells.values());
  settleTerrain(terrain, 2);
  const after = sumHeight(terrain);
  const afterMax = Math.max(...terrain.cells.values());
  assert.ok(Math.abs(after - before) < 1e-8);
  assert.ok(afterMax <= beforeMax);
});

test('terrain snapshots round-trip and ignore malformed entries', () => {
  const terrain = createTerrain();
  deformTerrain(terrain, 3, -4, 2);
  const snapshot = serializeTerrain(terrain);
  const restored = createTerrain([...snapshot, ['bad', 1, 2], [1, 2, Infinity]]);
  assert.equal(serializeTerrain(restored).length, snapshot.length);
  assert.ok(Math.abs(sampleTerrain(restored, 3, -4) - sampleTerrain(terrain, 3, -4)) < 1e-4);
});
