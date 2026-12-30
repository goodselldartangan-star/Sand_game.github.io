const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export function drawWorld(ctx, w, h, world, buyer) {
  ctx.clearRect(0, 0, w, h);
  const horizon = h * .47 + world.pitch * h * .42;
  const sky = ctx.createLinearGradient(0, 0, 0, horizon + 25);
  sky.addColorStop(0, '#70b8c0'); sky.addColorStop(.68, '#b8c9b6'); sky.addColorStop(1, '#e5c99b');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  const sx = w * .78, sy = h * .19, sun = ctx.createRadialGradient(sx, sy, 2, sx, sy, Math.min(120, w * .16));
  sun.addColorStop(0, '#fff4d1'); sun.addColorStop(.25, '#fff0c766'); sun.addColorStop(1, '#fff0c700');
  ctx.fillStyle = sun; ctx.fillRect(sx - 130, sy - 130, 260, 260);
  ctx.fillStyle = '#a8ae8e'; ctx.beginPath(); ctx.moveTo(0, horizon + 2);
  ctx.quadraticCurveTo(w * .18, horizon - 34, w * .34, horizon + 3);
  ctx.quadraticCurveTo(w * .54, horizon - 22, w * .71, horizon + 4);
  ctx.quadraticCurveTo(w * .86, horizon - 14, w, horizon + 1); ctx.lineTo(w, horizon + 45); ctx.lineTo(0, horizon + 45); ctx.closePath(); ctx.fill();
  const seaY = horizon + 20, sea = ctx.createLinearGradient(0, seaY, 0, seaY + h * .18);
  sea.addColorStop(0, '#5c9fa6'); sea.addColorStop(1, '#9fc3b7'); ctx.fillStyle = sea; ctx.fillRect(0, seaY, w, h * .18);
  for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(232,240,218,' + (.22 - i * .025) + ')'; ctx.beginPath(); ctx.moveTo(0, seaY + 12 + i * 13); ctx.lineTo(w, seaY + 12 + i * 13); ctx.stroke(); }
  const ground = ctx.createLinearGradient(0, seaY + h * .12, 0, h);
  ground.addColorStop(0, '#c8a16c'); ground.addColorStop(.4, '#d4b27d'); ground.addColorStop(1, '#e7c992'); ctx.fillStyle = ground; ctx.fillRect(0, seaY + h * .12, w, h);
  function project(x, z) {
    const dx = x - world.x, dz = z - world.z, c = Math.cos(world.yaw), s = Math.sin(world.yaw);
    const rx = dx * c - dz * s, rz = dx * s + dz * c; if (rz < .28) return null;
    const scale = h * .66 / (rz + 1.15); return { x: w * .5 + rx * scale, y: horizon + 62 * scale, scale };
  }
  for (let row = 0; row < 16; row++) { const z = 2.2 + row * 1.15, a = project(-22, z), b = project(22, z); if (!a || !b) continue; ctx.strokeStyle = 'rgba(119,82,45,' + (.13 - row * .005) + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
  for (const hole of world.holes) {
    const p = project(hole.x, hole.z); if (!p) continue; const r = clamp(hole.radius * p.scale * .48, 2, 105);
    ctx.fillStyle = 'rgba(103,75,47,.38)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, r * 1.7, r * .57, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(244,216,164,.78)'; ctx.lineWidth = Math.max(1, r * .09); ctx.beginPath(); ctx.ellipse(p.x, p.y - r * .08, r * 1.7, r * .57, 0, Math.PI, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + hole.seed; ctx.fillStyle = i % 2 ? '#f1d5a0aa' : '#9b754f99'; ctx.beginPath(); ctx.arc(p.x + Math.cos(a) * r * 1.35, p.y + Math.sin(a) * r * .36, Math.max(1, r * .055), 0, Math.PI * 2); ctx.fill(); }
  }
  const b = project(buyer.x, buyer.z);
  if (b) { const s = clamp(b.scale / 95, .32, 2.25); ctx.save(); ctx.translate(b.x, b.y); ctx.scale(s, s); ctx.fillStyle = '#294b50'; ctx.fillRect(-37, -80, 74, 77); ctx.fillStyle = '#70c1ba'; ctx.fillRect(-31, -74, 62, 38); ctx.fillStyle = '#d2e6d9'; ctx.fillRect(-22, -67, 44, 19); ctx.fillStyle = '#17343a'; ctx.fillRect(-32, -4, 64, 10); ctx.fillStyle = '#f0d49a'; ctx.fillRect(-12, -28, 24, 25); ctx.fillStyle = '#f9e7bc'; ctx.font = '900 10px system-ui'; ctx.textAlign = 'center'; ctx.fillText('BUYER', 0, -91); ctx.restore(); }
  const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .22, w / 2, h / 2, Math.max(w, h) * .75);
  v.addColorStop(0, '#001d2200'); v.addColorStop(1, '#0420274d'); ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
}
