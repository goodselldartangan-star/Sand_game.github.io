import { sampleTerrain } from './terrain.mjs';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function hashCell(x, z) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(z | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) >>> 0;
}

export function drawWorld(ctx, w, h, world, buyer, terrain) {
  ctx.clearRect(0, 0, w, h);
  const horizon = h * 0.47 + world.pitch * h * 0.42 + (world.bob || 0);
  const focal = h * 0.72;
  const sky = ctx.createLinearGradient(0, 0, 0, horizon + 25);
  sky.addColorStop(0, '#70b8c0'); sky.addColorStop(0.68, '#b8c9b6'); sky.addColorStop(1, '#e5c99b');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  const sx = w * 0.78, sy = h * 0.19, sun = ctx.createRadialGradient(sx, sy, 2, sx, sy, Math.min(120, w * 0.16));
  sun.addColorStop(0, '#fff4d1'); sun.addColorStop(0.25, '#fff0c766'); sun.addColorStop(1, '#fff0c700');
  ctx.fillStyle = sun; ctx.fillRect(sx - 130, sy - 130, 260, 260);

  ctx.fillStyle = '#a8ae8e'; ctx.beginPath(); ctx.moveTo(0, horizon + 2);
  ctx.quadraticCurveTo(w * 0.18, horizon - 34, w * 0.34, horizon + 3);
  ctx.quadraticCurveTo(w * 0.54, horizon - 22, w * 0.71, horizon + 4);
  ctx.quadraticCurveTo(w * 0.86, horizon - 14, w, horizon + 1);
  ctx.lineTo(w, horizon + 45); ctx.lineTo(0, horizon + 45); ctx.closePath(); ctx.fill();

  const seaY = horizon + 20, sea = ctx.createLinearGradient(0, seaY, 0, seaY + h * 0.18);
  sea.addColorStop(0, '#5c9fa6'); sea.addColorStop(1, '#9fc3b7');
  ctx.fillStyle = sea; ctx.fillRect(0, seaY, w, h * 0.18);
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = 'rgba(232,240,218,' + (0.22 - i * 0.025) + ')';
    ctx.beginPath(); ctx.moveTo(0, seaY + 12 + i * 13); ctx.lineTo(w, seaY + 12 + i * 13); ctx.stroke();
  }

  const groundTop = seaY + h * 0.12;
  const ground = ctx.createLinearGradient(0, groundTop, 0, h);
  ground.addColorStop(0, '#c8a16c'); ground.addColorStop(0.4, '#d4b27d'); ground.addColorStop(1, '#e7c992');
  ctx.fillStyle = ground; ctx.fillRect(0, groundTop, w, h - groundTop);

  // Paint only edited heightfield cells. Untouched beach remains a flat, cheap base.
  if (terrain?.cells?.size) {
    const cellSize = terrain.cellSize || 0.5;
    const patches = [];
    for (const [key, elevation] of terrain.cells) {
      const parts = key.split(',');
      const x = Number(parts[0]) * cellSize, z = Number(parts[1]) * cellSize;
      const center = project(x + cellSize * 0.5, z + cellSize * 0.5);
      if (!center || center.y < groundTop - 24 || center.y > h + 40 || center.x < -60 || center.x > w + 60) continue;
      patches.push({ x, z, elevation, depth: center.depth });
    }
    patches.sort((a, b) => b.depth - a.depth);
    for (const patch of patches) {
      const points = [
        project(patch.x, patch.z), project(patch.x + cellSize, patch.z),
        project(patch.x + cellSize, patch.z + cellSize), project(patch.x, patch.z + cellSize),
      ];
      if (points.some(point => !point)) continue;
      ctx.beginPath(); ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
      ctx.closePath();
      const strength = clamp(Math.abs(patch.elevation) * 2.2, 0.06, 0.42);
      ctx.fillStyle = patch.elevation < 0
        ? 'rgba(77,52,34,' + strength + ')'
        : 'rgba(255,226,176,' + strength + ')';
      ctx.fill();
      if (patch.elevation < -0.045) {
        ctx.strokeStyle = 'rgba(72,48,31,' + clamp(strength * 0.75, 0.08, 0.3) + ')';
        ctx.lineWidth = 1; ctx.stroke();
      }
    }
  }

  // Project world-anchored details relative to the camera. The old renderer
  // used a short set of fixed-Z lines, which ran out after a few metres.
  function project(x, z) {
    const dx = x - world.x, dz = z - world.z;
    const c = Math.cos(world.yaw), s = Math.sin(world.yaw);
    const side = dx * c - dz * s, depth = dx * s + dz * c;
    if (depth < 0.8 || depth > 55) return null;
    const scale = focal / (depth + 0.55);
    const elevation = sampleTerrain(terrain, x, z);
    return { x: w * 0.5 + side * scale, y: horizon + scale * (1.62 - elevation), scale, depth, elevation };
  }

  // Repeating contour grooves scroll past as the player advances.
  const ridgeSpacing = 2.35;
  const firstRidge = Math.floor((world.z - 2) / ridgeSpacing) * ridgeSpacing;
  for (let row = 0; row < 22; row++) {
    const ridgeZ = firstRidge + row * ridgeSpacing;
    for (let layer = 0; layer < 2; layer++) {
      ctx.beginPath(); let drawing = false;
      for (let segment = 0; segment <= 30; segment++) {
        const lateral = -42 + segment * 2.8;
        const wave = Math.sin(lateral * 0.11 + ridgeZ * 0.17) * 0.22 + layer * 0.16;
        const p = project(world.x + lateral, ridgeZ + wave);
        if (!p || p.y < groundTop || p.x < -50 || p.x > w + 50) { drawing = false; continue; }
        if (!drawing) { ctx.moveTo(p.x, p.y); drawing = true; } else ctx.lineTo(p.x, p.y);
      }
      const depth = ridgeZ - world.z;
      const alpha = clamp(0.28 - Math.max(0, depth) * 0.0032, 0.10, 0.28);
      ctx.strokeStyle = layer === 0 ? 'rgba(126,86,47,' + alpha + ')' : 'rgba(247,221,177,' + (alpha * 0.78) + ')';
      ctx.lineWidth = layer === 0 ? 1.4 : 1.0;
      ctx.stroke();
    }
  }

  // World-anchored shell and pebble groups give the player close parallax cues.
  const spacing = 4.5;
  const minCellX = Math.floor((world.x - 38) / spacing), maxCellX = Math.ceil((world.x + 38) / spacing);
  const minCellZ = Math.floor((world.z - 38) / spacing), maxCellZ = Math.ceil((world.z + 42) / spacing);
  for (let cx = minCellX; cx <= maxCellX; cx++) {
    for (let cz = minCellZ; cz <= maxCellZ; cz++) {
      const seed = hashCell(cx, cz);
      if ((seed & 1) === 0) continue;
      const x = (cx + 0.12 + ((seed >>> 8) & 255) / 330) * spacing;
      const z = (cz + 0.12 + ((seed >>> 16) & 255) / 330) * spacing;
      const p = project(x, z);
      if (!p || p.y < groundTop || p.x < -30 || p.x > w + 30) continue;
      const size = clamp(p.scale * 0.026, 0.7, 5.2);
      const alpha = clamp(0.68 - p.depth * 0.009, 0.20, 0.62);
      const angle = ((seed >>> 4) & 255) / 255 * Math.PI;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(angle);
      ctx.fillStyle = 'rgba(119,83,49,' + (alpha * 0.55) + ')';
      ctx.beginPath(); ctx.ellipse(0, 0, size * 1.9, size * 0.62, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(245,218,171,' + alpha + ')';
      ctx.beginPath(); ctx.ellipse(-size * 0.25, -size * 0.22, size, size * 0.38, 0, 0, Math.PI * 2); ctx.fill();
      if ((seed % 11) === 0) {
        ctx.strokeStyle = 'rgba(112,126,83,' + (alpha * 0.9) + ')'; ctx.lineWidth = Math.max(0.6, size * 0.22);
        for (let blade = -1; blade <= 1; blade++) {
          ctx.beginPath(); ctx.moveTo(size * 1.5, 0); ctx.quadraticCurveTo(size * 2.2, blade * size, size * 2.8, blade * size * 1.35); ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  // Repeating beach boundary pennants act as distant reference points.
  const markerSpacing = 18, firstMarker = Math.floor((world.z - 4) / markerSpacing);
  for (let marker = firstMarker; marker < firstMarker + 5; marker++) {
    for (const side of [-5, 5]) {
      const markerX = Math.round(world.x / markerSpacing) * markerSpacing + side;
      const markerZ = marker * markerSpacing + 4;
      const p = project(markerX, markerZ);
      if (!p || p.y < groundTop || p.x < -30 || p.x > w + 30) continue;
      const markerScale = clamp(p.scale / 35, 0.42, 2.0);
      ctx.save(); ctx.translate(p.x, p.y); ctx.scale(markerScale, markerScale);
      ctx.strokeStyle = '#78583b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -24); ctx.stroke();
      ctx.fillStyle = side < 0 ? '#e5a85e' : '#78c9b7';
      ctx.beginPath(); ctx.moveTo(1, -23); ctx.lineTo(13, -19); ctx.lineTo(1, -14); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  for (const hole of world.holes || []) {
    const p = project(hole.x, hole.z); if (!p) continue;
    const r = clamp(hole.radius * p.scale * 0.48, 2, 105);
    ctx.fillStyle = 'rgba(103,75,47,0.38)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, r * 1.7, r * 0.57, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(244,216,164,0.78)'; ctx.lineWidth = Math.max(1, r * 0.09);
    ctx.beginPath(); ctx.ellipse(p.x, p.y - r * 0.08, r * 1.7, r * 0.57, 0, Math.PI, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2 + hole.seed;
      ctx.fillStyle = i % 2 ? '#f1d5a0aa' : '#9b754f99';
      ctx.beginPath(); ctx.arc(p.x + Math.cos(a) * r * 1.35, p.y + Math.sin(a) * r * 0.36, Math.max(1, r * 0.055), 0, Math.PI * 2); ctx.fill();
    }
  }

  const buyerPoint = project(buyer.x, buyer.z);
  if (buyerPoint) {
    const scale = clamp(buyerPoint.scale / 95, 0.32, 2.25);
    ctx.save(); ctx.translate(buyerPoint.x, buyerPoint.y); ctx.scale(scale, scale);
    ctx.fillStyle = '#294b50'; ctx.fillRect(-37, -80, 74, 77);
    ctx.fillStyle = '#70c1ba'; ctx.fillRect(-31, -74, 62, 38);
    ctx.fillStyle = '#d2e6d9'; ctx.fillRect(-22, -67, 44, 19);
    ctx.fillStyle = '#17343a'; ctx.fillRect(-32, -4, 64, 10);
    ctx.fillStyle = '#f0d49a'; ctx.fillRect(-12, -28, 24, 25);
    ctx.fillStyle = '#f9e7bc'; ctx.font = '900 10px system-ui'; ctx.textAlign = 'center'; ctx.fillText('BUYER', 0, -91);
    ctx.restore();
  }

  const vignette = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.22, w / 2, h / 2, Math.max(w, h) * 0.75);
  vignette.addColorStop(0, '#001d2200'); vignette.addColorStop(1, '#0420274d');
  ctx.fillStyle = vignette; ctx.fillRect(0, 0, w, h);
}
