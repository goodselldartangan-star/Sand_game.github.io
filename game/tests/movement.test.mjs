import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateMovement } from '../src/movement.mjs';
const close = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, a + ' != ' + b);

test('W and S move forward and backward when facing the beach', () => {
  const f = calculateMovement(new Set(['w']), 0, 0.05), b = calculateMovement(new Set(['s']), 0, 0.05);
  close(f.dx, 0); close(f.dz, 0.26); close(f.distance, 0.26); close(b.dx, 0); close(b.dz, -0.26);
});
test('A and D strafe left and right', () => {
  const l = calculateMovement(new Set(['a']), 0, 0.05), r = calculateMovement(new Set(['d']), 0, 0.05);
  close(l.dx, -0.26); close(l.dz, 0); close(r.dx, 0.26); close(r.dz, 0);
});
test('movement follows the direction the camera faces', () => {
  const f = calculateMovement(new Set(['w']), Math.PI / 2, 0.05);
  close(f.dx, 0.26); close(f.dz, 0);
});
test('diagonal movement is normalized to prevent faster diagonal speed', () => {
  const straight = calculateMovement(new Set(['w']), 0, 0.04), diagonal = calculateMovement(new Set(['w','d']), 0, 0.04);
  close(diagonal.distance, straight.distance);
});
test('touch-stick input supports partial speed and idle input produces no movement', () => {
  const partial = calculateMovement(new Set(), 0, 0.1, { x: 0, y: -0.5 });
  close(partial.dz, 0.13); assert.equal(calculateMovement(new Set(), 0, 0.1).moving, false);
});

test('touch sprint matches desktop Shift sprint without changing the base movement rules', () => {
  const normal = calculateMovement(new Set(), 0, 0.05);
  const touch = calculateMovement(new Set(), 0, 0.05, { x: 0, y: 0 }, true);
  const keyboard = calculateMovement(new Set(['shift']), 0, 0.05);
  close(touch.distance, normal.distance * 1.55);
  close(touch.distance, keyboard.distance);
});
