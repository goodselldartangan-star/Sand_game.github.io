/** Convert keyboard/touch input into a camera-relative world-space movement step. */
export function calculateMovement(keys, yaw, deltaSeconds, stick = { x: 0, y: 0 }, touchSprint = false) {
  const forward = (keys.has('w') || keys.has('arrowup') ? 1 : 0)
    - (keys.has('s') || keys.has('arrowdown') ? 1 : 0) - stick.y;
  const strafe = (keys.has('d') || keys.has('arrowright') ? 1 : 0)
    - (keys.has('a') || keys.has('arrowleft') ? 1 : 0) + stick.x;
  const inputLength = Math.hypot(forward, strafe);
  if (inputLength < 0.0001 || deltaSeconds <= 0) return { dx: 0, dz: 0, distance: 0, moving: false };
  const normalization = inputLength > 1 ? 1 / inputLength : 1;
  const sprint = keys.has('shift') || touchSprint ? 1.55 : 1;
  const step = 5.2 * sprint * Math.min(deltaSeconds, 0.05) * normalization;
  const f = forward * step, s = strafe * step;
  const dx = Math.sin(yaw) * f + Math.cos(yaw) * s;
  const dz = Math.cos(yaw) * f - Math.sin(yaw) * s;
  return { dx, dz, distance: Math.hypot(dx, dz), moving: true };
}
