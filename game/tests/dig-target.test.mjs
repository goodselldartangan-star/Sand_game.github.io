import test from 'node:test';
import assert from 'node:assert/strict';
import { isDigTargetCell } from '../src/dig-target.mjs';

test('dig targeting accepts sand but rejects air and water', () => {
  assert.equal(isDigTargetCell(1), true, 'Sand remains selectable.');
  assert.equal(isDigTargetCell(0), false, 'Air is not selectable.');
  assert.equal(isDigTargetCell(2), false, 'Water is fluid, not a dig target.');
  assert.equal(isDigTargetCell(3), false, 'Unknown cell states are not selectable.');
});
