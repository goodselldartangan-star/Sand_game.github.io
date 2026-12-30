import { loadBloodCore } from './blood-core.mjs';
import { drawWorld } from './renderer.mjs';
import { calculateMovement } from './movement.mjs';
import { createTerrain, deformTerrain, settleTerrain, restoreTerrain, serializeTerrain } from './terrain.mjs';

const $ = (s) => document.querySelector(s);
const canvas = $('#game');
const ctx = canvas.getContext('2d', { alpha: false });
const buyer = { x: 4, z: 9 };
const world = { x: 0, z: 0, yaw: 0, pitch: 0, bob: 0, walked: 0, walkPhase: 0, holes: [] };
const state = { grains: 0, capacity: 1, cash: 0, removed: 0, tool_level: 0 };
const terrain = createTerrain();
const keys = new Set();
let core, ready = false, shopOpen = false, locked = false;
let vw = innerWidth, vh = innerHeight, dpr = Math.min(devicePixelRatio || 1, 1.75);
let drag = null, stick = { x: 0, y: 0 }, padPointer = null, sprintPointer = null, sprintTouch = false, digPointer = null;
let digTimer = null, noticeTimer = 0, lastSave = 0, lastFrame = performance.now();

function resize() {
  const viewport = window.visualViewport;
  vw = Math.max(1, Math.round(viewport?.width || innerWidth));
  vh = Math.max(1, Math.round(viewport?.height || innerHeight));
  const maxDpr = matchMedia('(pointer: coarse)').matches ? 1.35 : 1.75;
  dpr = Math.min(devicePixelRatio || 1, maxDpr);
  canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
  canvas.style.width = vw + 'px'; canvas.style.height = vh + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resize, { passive: true });
window.visualViewport?.addEventListener('resize', resize, { passive: true });
addEventListener('orientationchange', () => { resize(); setTimeout(resize, 180); }, { passive: true });
resize();
const nearBuyer = () => Math.hypot(world.x - buyer.x, world.z - buyer.z) < 3.25;
let lastDistanceDisplay = -1;
function updateDistanceDisplay(force = false) {
  const tenths = Math.floor(world.walked * 10);
  if (force || tenths !== lastDistanceDisplay) {
    $('#zone').textContent = 'SUNLIT BEACH · ' + (world.walked || 0).toFixed(1) + 'm';
    lastDistanceDisplay = tenths;
  }
}
const notice = (message) => {
  $('#notice').textContent = message; $('#notice').classList.add('show');
  clearTimeout(noticeTimer); noticeTimer = setTimeout(() => $('#notice').classList.remove('show'), 1500);
};
function save() {
  if (!ready) return;
  const data = { version: 3, economy: { ...state }, world: { x: world.x, z: world.z, yaw: world.yaw, pitch: world.pitch, walked: world.walked }, holes: world.holes.slice(-100), terrain: serializeTerrain(terrain) };
  try { localStorage.setItem('sand-remove-save', JSON.stringify(data)); } catch { /* Storage may be unavailable. */ }
}
function loadSave() {
  try {
    const data = JSON.parse(localStorage.getItem('sand-remove-save') || 'null');
    if (!data) return false;
    if ((data.version === 3 || data.version === 2) && data.economy) {
      Object.assign(state, data.economy); Object.assign(world, data.world || {});
      world.walked = Math.max(0, Number(world.walked) || 0);
      world.holes = Array.isArray(data.holes) ? data.holes.slice(-100).map((h, i) => ({ x: +h.x || 0, z: +h.z || 0, radius: +(h.radius ?? h.r) || .55, seed: +(h.seed ?? h.t) || i * .71 })) : [];
      restoreTerrain(terrain, data.version === 3 ? data.terrain : []);
    } else if (data.v === 1) {
      state.grains = Math.max(0, data.grains | 0); state.capacity = Math.max(1, data.capacity | 0);
      state.cash = Math.max(0, data.cash | 0); state.removed = Math.max(0, data.removed | 0);
      world.x = +data.x || 0; world.z = +data.z || 0; world.walked = 0;
      world.holes = Array.isArray(data.holes) ? data.holes.slice(-100).map((h, i) => ({ x: +h.x || 0, z: +h.z || 0, radius: +(h.r) || .55, seed: +(h.t) || i * .71 })) : [];
      restoreTerrain(terrain, []);
    } else return false;
    return true;
  } catch { return false; }
}
function updateUI() {
  $('#bag').textContent = state.grains + ' / ' + state.capacity + ' grains';
  $('#cash').textContent = '$' + state.cash;
  $('#total').textContent = state.removed.toLocaleString() + ' grains';
  $('#tool').textContent = state.tool_level ? 'SHOVEL · 2 / SCOOP' : 'BARE HANDS';
  $('#fill').style.width = Math.min(100, 100 * state.grains / Math.max(1, state.capacity)) + '%';
  $('#machine-bag').textContent = state.grains + (state.grains === 1 ? ' grain' : ' grains');
  $('#sell').textContent = 'DUMP BAG · $' + state.grains;
  const cost = core.upgradeCost(state.capacity), next = core.nextCapacity(state.capacity);
  $('#upgrade').innerHTML = 'BAG UPGRADE · $' + cost + '<small>Capacity → ' + next + ' grains</small>';
  $('#upgrade').disabled = state.cash < cost || next === state.capacity;
  $('#shovel').innerHTML = state.tool_level ? 'SHOVEL OWNED <small>Two grains per scoop</small>' : 'BUY SHOVEL · $5<small>Up to 2 grains per scoop</small>';
  $('#shovel').disabled = !!state.tool_level || state.cash < 5;
  $('#dig').disabled = !ready || state.grains >= state.capacity;
  $('#dig').innerHTML = state.tool_level ? 'DIG <small>Up to 2 grains / scoop</small>' : 'DIG <small>1 grain / scoop</small>';
  $('#use').hidden = !nearBuyer();
  updateDistanceDisplay(true);
  if (!shopOpen) $('#hint').textContent = nearBuyer() ? 'Field Buyer in range. Press E or USE to open the station.' : state.grains >= state.capacity ? 'Bag full. Return to the Field Buyer and dump your sand.' : 'Aim at the beach and hold DIG (or press F). Walk with WASD. Distance is shown above.';
  if (shopOpen) $('#shop-note').textContent = state.grains ? 'Dump your bag to earn credits for upgrades.' : 'Walk back to the beach and keep digging.';
}
function dig() {
  if (!ready || shopOpen) return;
  const amount = core.collect(state);
  if (!amount) { notice('Bag full — visit the Field Buyer.'); updateUI(); return; }
  const digX = world.x + Math.sin(world.yaw) * 1.9;
  const digZ = world.z + Math.cos(world.yaw) * 1.9;
  deformTerrain(terrain, digX, digZ, amount);
  settleTerrain(terrain, 1);
  world.holes.push({ x: digX, z: digZ, radius: .55 + amount * .09, seed: state.removed * .71 });
  if (world.holes.length > 100) world.holes.shift();
  save(); updateUI(); notice(amount === 1 ? 'One grain collected.' : amount + ' grains collected with the shovel.');
}
function startDig() { if (digTimer !== null) return; dig(); digTimer = setInterval(dig, 560); }
function stopDig() { digPointer = null; if (digTimer !== null) clearInterval(digTimer); digTimer = null; }
function openShop() {
  if (!ready || !nearBuyer()) { notice('Move closer to the Field Buyer.'); return; }
  if (document.pointerLockElement === canvas) document.exitPointerLock();
  stopDig(); stopSprint(); shopOpen = true; $('#shop').hidden = false; $('#shop').setAttribute('aria-hidden', 'false'); updateUI(); $('#close').focus();
}
function closeShop() { shopOpen = false; $('#shop').hidden = true; $('#shop').setAttribute('aria-hidden', 'true'); updateUI(); canvas.focus({ preventScroll: true }); }
function sell() {
  const amount = core.sell(state); if (!amount) { notice('Your bag is empty.'); return; }
  save(); updateUI(); closeShop(); notice('Sold ' + amount + ' grain' + (amount === 1 ? '' : 's') + ' for $' + amount + '.');
}
function upgradeBag() { const before = state.capacity, after = core.upgradeCapacity(state); if (!after) return; save(); updateUI(); notice('Bag upgraded: ' + before + ' → ' + after + ' grains.'); }
function buyShovel() { if (!core.buyShovel(state)) return; save(); updateUI(); notice('Shovel purchased — up to two grains per scoop.'); }
$('#dig').addEventListener('pointerdown', (e) => {
  if ((e.button !== undefined && e.button !== 0) || digPointer !== null) return;
  e.preventDefault(); digPointer = e.pointerId; startDig();
});
function finishDigPointer(e) {
  if (digPointer === null || (e && e.pointerId !== digPointer)) return;
  digPointer = null; stopDig();
}
addEventListener('pointerup', finishDigPointer);
addEventListener('pointercancel', finishDigPointer);
$('#use').addEventListener('click', openShop); $('#sell').addEventListener('click', sell);
$('#upgrade').addEventListener('click', upgradeBag); $('#shovel').addEventListener('click', buyShovel); $('#close').addEventListener('click', closeShop);
$('#shop').addEventListener('click', (e) => { if (e.target === $('#shop')) closeShop(); });

const coarse = matchMedia('(pointer: coarse)').matches;
canvas.tabIndex = 0;
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && !coarse && document.pointerLockElement !== canvas && canvas.requestPointerLock) { canvas.requestPointerLock(); return; }
  drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; canvas.setPointerCapture?.(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (!drag || drag.id !== e.pointerId || document.pointerLockElement === canvas) return;
  world.yaw += (e.clientX - drag.x) * .0048; world.pitch = Math.max(-1.45, Math.min(1.45, world.pitch + (e.clientY - drag.y) * .0032));
  drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
});
canvas.addEventListener('pointerup', () => { drag = null; }); canvas.addEventListener('pointercancel', () => { drag = null; });
canvas.addEventListener('click', () => { if (document.pointerLockElement !== canvas) canvas.focus({ preventScroll: true }); });
document.addEventListener('pointerlockchange', () => { locked = document.pointerLockElement === canvas; $('#desktop-help').classList.toggle('capturing', locked); });
document.addEventListener('mousemove', (e) => { if (locked) { world.yaw += e.movementX * .0048; world.pitch = Math.max(-1.45, Math.min(1.45, world.pitch + e.movementY * .0032)); } });
const pad = $('#pad'), knob = $('#stick'), sprintButton = $('#sprint');
function moveStick(e) {
  const r = pad.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
  const m = Math.hypot(x, y), k = Math.min(1, 34 / (m || 1));
  stick = { x: x * k / 34, y: y * k / 34 };
  knob.style.transform = 'translate(' + x * k + 'px,' + y * k + 'px)';
}
function resetStick(e) {
  if (e && e.pointerId !== padPointer) return;
  padPointer = null; stick = { x: 0, y: 0 }; knob.style.transform = '';
}
pad.addEventListener('pointerdown', (e) => {
  if (padPointer !== null) return;
  e.preventDefault(); padPointer = e.pointerId; pad.setPointerCapture(e.pointerId); moveStick(e);
});
pad.addEventListener('pointermove', (e) => { if (e.pointerId === padPointer) moveStick(e); });
pad.addEventListener('pointerup', resetStick);
pad.addEventListener('pointercancel', resetStick);
pad.addEventListener('lostpointercapture', resetStick);

function updateSprintButton() {
  sprintButton.classList.toggle('active', sprintTouch);
  sprintButton.setAttribute('aria-pressed', String(sprintTouch));
}
function stopSprint(e) {
  if (e && e.pointerId !== sprintPointer) return;
  sprintPointer = null; sprintTouch = false; updateSprintButton();
}
sprintButton.addEventListener('pointerdown', (e) => {
  if (sprintPointer !== null) return;
  e.preventDefault(); sprintPointer = e.pointerId; sprintTouch = true;
  sprintButton.setPointerCapture(e.pointerId); updateSprintButton();
});
sprintButton.addEventListener('pointerup', stopSprint);
sprintButton.addEventListener('pointercancel', stopSprint);
sprintButton.addEventListener('lostpointercapture', stopSprint);
function typing(e) { const t = e.target?.tagName?.toLowerCase(); return ['input', 'textarea', 'select'].includes(t) || e.target?.isContentEditable; }
addEventListener('keydown', (e) => {
  if (typing(e)) return; const k = e.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
  if (k === 'escape') { if (shopOpen) closeShop(); return; }
  if (k === 'f' && !e.repeat) startDig(); if (k === 'e' && !e.repeat) openShop(); keys.add(k);
});
addEventListener('keyup', (e) => { const k = e.key.toLowerCase(); keys.delete(k); if (k === 'f') stopDig(); });
addEventListener('blur', () => { keys.clear(); stopDig(); resetStick(); stopSprint(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { keys.clear(); stopDig(); resetStick(); stopSprint(); } });
function movePlayer(deltaSeconds) {
  if (shopOpen) { world.bob *= 0.8; return; }
  const step = calculateMovement(keys, world.yaw, deltaSeconds, stick, sprintTouch);
  if (step.moving) {
    world.x += step.dx; world.z += step.dz; world.walked += step.distance;
    world.walkPhase += step.distance * 8.5;
    world.bob = Math.sin(world.walkPhase) * 2.2;
  } else world.bob *= 0.82;
}
function frame(now) {
  const dt = Math.min(.05, Math.max(0, (now - lastFrame) / 1000)); lastFrame = now;
  if (ready) movePlayer(dt);
  drawWorld(ctx, vw, vh, world, buyer, terrain);
  updateDistanceDisplay();
  if (ready && now - lastSave > 5000) { save(); lastSave = now; }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
async function boot() {
  try {
    core = await loadBloodCore(); const restored = loadSave(); if (!restored) core.initialize(state); core.validate(state);
    ready = true; $('#loading').classList.add('hidden'); updateUI(); save(); notice('Blood gameplay core ready. Welcome to the beach.');
  } catch (error) {
    console.error(error); $('#loading-detail').textContent = error.message + ' Waiting for the pinned Blood build from GitHub Actions.'; $('#loading-detail').classList.add('error');
  }
}
if (new URLSearchParams(location.search).has('test')) window.__SAND_REMOVE_TEST__ = {
  getSnapshot: () => ({ ready, economy: { ...state }, world: { ...world, holes: world.holes.length }, terrain: serializeTerrain(terrain), nearBuyer: nearBuyer(), shopOpen }),
  performDig: dig, openShop, sellBag: sell, buyCapacity: upgradeBag, buyShovel,
  teleportToBuyer: () => { world.x = buyer.x; world.z = buyer.z; updateUI(); },
};
boot();
