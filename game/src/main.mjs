import { loadBloodCore } from './blood-core.mjs';
import { calculateMovement } from './movement.mjs';
import { create3DWorld } from './renderer3d.mjs';
import { WORLD_CONFIG } from './world-config.mjs';

const $ = (selector) => document.querySelector(selector);
const canvas = $('#game');
const buyer = { ...WORLD_CONFIG.buyer };
const world = { ...WORLD_CONFIG.spawn, yaw: 0, pitch: -0.2, floorY: 0, walked: 0 };
const state = { grains: 0, capacity: 1, cash: 0, removed: 0, tool_level: 0 };
const keys = new Set();

let core = null;
let scene3d = null;
let ready = false;
let shopOpen = false;
let locked = false;
let drag = null;
let stick = { x: 0, y: 0 };
let padPointer = null;
let sprintPointer = null;
let sprintTouch = false;
let digPointer = null;
let digTimer = null;
let noticeTimer = 0;
let lastSave = 0;
let lastFrame = performance.now();
let vw = innerWidth;
let vh = innerHeight;
let volumeSave = null;
let volumeDirty = true;
let benchmarkInitialWorld = null;
let benchmarkInitialGrainCount = null;

function resize() {
  const viewport = window.visualViewport;
  vw = Math.max(1, Math.round(viewport?.width || innerWidth));
  vh = Math.max(1, Math.round(viewport?.height || innerHeight));
  scene3d?.resize(vw, vh);
}
addEventListener('resize', resize, { passive: true });
window.visualViewport?.addEventListener('resize', resize, { passive: true });
addEventListener('orientationchange', () => { resize(); setTimeout(resize, 180); }, { passive: true });

const nearBuyer = () => Math.hypot(world.x - buyer.x, world.z - buyer.z) < 2.1;
const cellCount = WORLD_CONFIG.width * WORLD_CONFIG.height * WORLD_CONFIG.depth;
let lastDistanceDisplay = -1;
let lastAimUpdate = 0;
let lastWaterStep = 0;
let waterPhase = 0;
let currentAimTarget = null;

function updateDistanceDisplay(force = false) {
  const tenths = Math.floor(world.walked * 10);
  if (force || tenths !== lastDistanceDisplay) {
    $('#zone').textContent = '3D BEACH · ' + world.walked.toFixed(1) + 'm';
    lastDistanceDisplay = tenths;
  }
}

function notice(message) {
  $('#notice').textContent = message;
  $('#notice').classList.add('show');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => $('#notice').classList.remove('show'), 1600);
}

function bytesToBase64(bytes) {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

function base64ToBytes(encoded, expectedLength) {
  if (typeof encoded !== 'string') throw new Error('Saved sand volume is missing.');
  const binary = atob(encoded);
  if (binary.length !== expectedLength) throw new Error('Saved sand volume size does not match this game build.');
  const bytes = new Uint8Array(expectedLength);
  for (let i = 0; i < expectedLength; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function restorePlayer(savedWorld = {}) {
  world.x = Number.isFinite(Number(savedWorld.x)) ? Number(savedWorld.x) : WORLD_CONFIG.spawn.x;
  world.z = Number.isFinite(Number(savedWorld.z)) ? Number(savedWorld.z) : WORLD_CONFIG.spawn.z;
  world.yaw = Number.isFinite(Number(savedWorld.yaw)) ? Number(savedWorld.yaw) : 0;
  world.pitch = Number.isFinite(Number(savedWorld.pitch)) ? Number(savedWorld.pitch) : -0.52;
  world.walked = Math.max(0, Number(savedWorld.walked) || 0);
  world.floorY = 0;
}

function loadSave() {
  try {
    const data = JSON.parse(localStorage.getItem('sand-remove-save') || 'null');
    if (!data) return false;

    if (data.version === 5 && data.economy) {
      Object.assign(state, data.economy);
      restorePlayer(data.world);
      core.worldLoad(base64ToBytes(data.volume, cellCount), WORLD_CONFIG.width, WORLD_CONFIG.height, WORLD_CONFIG.depth);
      volumeSave = data.volume;
      volumeDirty = false;
      return true;
    }

    // Preserve progression from older terrain revisions. Voxel volumes
    // with different dimensions are regenerated rather than resampled,
    // because their cell coordinates do not map one-to-one.
    if ((data.version === 4 || data.version === 3 || data.version === 2) && data.economy) {
      Object.assign(state, data.economy);
      restorePlayer({ ...WORLD_CONFIG.spawn, yaw: 0, pitch: -0.2, walked: 0 });
      volumeDirty = true;
      return 'legacy';
    }

    if (data.v === 1) {
      state.grains = Math.max(0, data.grains | 0);
      state.capacity = Math.max(1, data.capacity | 0);
      state.cash = Math.max(0, data.cash | 0);
      state.removed = Math.max(0, data.removed | 0);
      restorePlayer({ ...WORLD_CONFIG.spawn, yaw: 0, pitch: -0.2, walked: 0 });
      volumeDirty = true;
      return 'legacy';
    }
    return false;
  } catch {
    return false;
  }
}

function save() {
  if (!ready) return;
  if (volumeDirty) {
    volumeSave = bytesToBase64(core.copyWorld());
    volumeDirty = false;
  }
  const data = {
    version: 5,
    economy: { ...state },
    world: { x: world.x, z: world.z, yaw: world.yaw, pitch: world.pitch, walked: world.walked },
    volume: volumeSave,
  };
  try { localStorage.setItem('sand-remove-save', JSON.stringify(data)); } catch { /* Storage may be unavailable. */ }
}

function updateUI() {
  scene3d?.setToolLevel(state.tool_level);
  $('#bag').textContent = state.grains + ' / ' + state.capacity + ' grains';
  $('#cash').textContent = '$' + state.cash;
  $('#total').textContent = state.removed.toLocaleString() + ' grains';
  $('#tool').textContent = state.tool_level ? 'SHOVEL · 2 / SCOOP' : 'BARE HANDS';
  $('#fill').style.width = Math.min(100, 100 * state.grains / Math.max(1, state.capacity)) + '%';
  $('#machine-bag').textContent = state.grains + (state.grains === 1 ? ' grain' : ' grains');
  $('#sell').textContent = 'DUMP BAG · $' + state.grains;
  const cost = core.upgradeCost(state.capacity);
  const next = core.nextCapacity(state.capacity);
  $('#upgrade').innerHTML = 'BAG UPGRADE · $' + cost + '<small>Capacity → ' + next + ' grains</small>';
  $('#upgrade').disabled = state.cash < cost || next === state.capacity;
  $('#shovel').innerHTML = state.tool_level ? 'SHOVEL OWNED <small>Two grains per scoop</small>' : 'BUY SHOVEL · $5<small>Remove up to 2 grains per scoop</small>';
  $('#shovel').disabled = !!state.tool_level || state.cash < 5;
  $('#dig').disabled = !ready || state.grains >= state.capacity;
  $('#dig').innerHTML = state.tool_level ? 'DIG <small>Up to 2 grains / scoop</small>' : 'DIG <small>1 grain / scoop</small>';
  $('#use').hidden = !nearBuyer();
  updateDistanceDisplay(true);
  if (!shopOpen) {
    $('#hint').textContent = nearBuyer()
      ? 'Field Buyer in range. Press E or USE to open the station.'
      : state.grains >= state.capacity
        ? 'Bag full. Return to the Field Buyer and dump your sand.'
        : 'Aim the crosshair at individual grains and hold DIG. WASD or the touch pad moves.';
  }
  if (shopOpen) $('#shop-note').textContent = state.grains
    ? 'Dump your bag to earn credits for upgrades.'
    : 'Return to the sand pile and keep digging.';
}

function dig() {
  if (!ready || shopOpen) return;
  if (state.grains >= state.capacity) {
    notice('Bag full — visit the Field Buyer.');
    updateUI();
    return;
  }
  const target = scene3d.findDigTarget(core.worldCells());
  scene3d.setAimTarget(target);
  if (!target) {
    notice('Aim at a visible sand grain.');
    return;
  }
  const amount = core.worldDig(state, target.x, target.y, target.z);
  if (!amount) {
    notice('No removable grain at that point.');
    return;
  }
  core.worldSettle(target.x, target.z, 6, 2);
  const shoreCell = Math.floor(WORLD_CONFIG.shorelineZ / WORLD_CONFIG.cellSize + WORLD_CONFIG.depth * 0.5);
  core.worldWaterStep(shoreCell, waterPhase++);
  scene3d.playDig();
  volumeDirty = true;
  scene3d.rebuildGrains(core.worldCells(), core.worldCount());
  save();
  updateUI();
  notice(amount === 1 ? 'One grain removed.' : amount + ' individual grains removed.');
}

function startDig() {
  if (digTimer !== null) return;
  dig();
  digTimer = setInterval(dig, 520);
}

function stopDig() {
  digPointer = null;
  if (digTimer !== null) clearInterval(digTimer);
  digTimer = null;
}

function openShop() {
  if (!ready || !nearBuyer()) {
    notice('Move closer to the Field Buyer.');
    return;
  }
  if (document.pointerLockElement === canvas) document.exitPointerLock();
  stopDig();
  stopSprint();
  shopOpen = true;
  $('#shop').hidden = false;
  $('#shop').setAttribute('aria-hidden', 'false');
  updateUI();
  $('#close').focus();
}

function closeShop() {
  shopOpen = false;
  $('#shop').hidden = true;
  $('#shop').setAttribute('aria-hidden', 'true');
  updateUI();
  canvas.focus({ preventScroll: true });
}

function sell() {
  const amount = core.sell(state);
  if (!amount) { notice('Your bag is empty.'); return; }
  save();
  updateUI();
  closeShop();
  notice('Sold ' + amount + ' grain' + (amount === 1 ? '' : 's') + ' for $' + amount + '.');
}

function upgradeBag() {
  const before = state.capacity;
  const after = core.upgradeCapacity(state);
  if (!after) return;
  save();
  updateUI();
  notice('Bag upgraded: ' + before + ' → ' + after + ' grains.');
}

function buyShovel() {
  if (!core.buyShovel(state)) return;
  save();
  updateUI();
  notice('Shovel purchased — it can remove up to two touching grains.');
}

$('#dig').addEventListener('pointerdown', (event) => {
  if ((event.button !== undefined && event.button !== 0) || digPointer !== null) return;
  event.preventDefault();
  digPointer = event.pointerId;
  startDig();
});
function finishDigPointer(event) {
  if (digPointer === null || (event && event.pointerId !== digPointer)) return;
  digPointer = null;
  stopDig();
}
addEventListener('pointerup', finishDigPointer);
addEventListener('pointercancel', finishDigPointer);
$('#use').addEventListener('click', openShop);
$('#sell').addEventListener('click', sell);
$('#upgrade').addEventListener('click', upgradeBag);
$('#shovel').addEventListener('click', buyShovel);
$('#close').addEventListener('click', closeShop);
$('#shop').addEventListener('click', (event) => { if (event.target === $('#shop')) closeShop(); });

const coarse = matchMedia('(pointer: coarse)').matches;
canvas.tabIndex = 0;
canvas.addEventListener('contextmenu', (event) => event.preventDefault());
canvas.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse' && !coarse && document.pointerLockElement !== canvas && canvas.requestPointerLock) {
    canvas.requestPointerLock();
    return;
  }
  drag = { x: event.clientX, y: event.clientY, id: event.pointerId };
  canvas.setPointerCapture?.(event.pointerId);
});
canvas.addEventListener('pointermove', (event) => {
  if (!drag || drag.id !== event.pointerId || document.pointerLockElement === canvas) return;
  world.yaw += (event.clientX - drag.x) * 0.0038;
  world.pitch = Math.max(-1.05, Math.min(0.55, world.pitch - (event.clientY - drag.y) * 0.0028));
  drag = { x: event.clientX, y: event.clientY, id: event.pointerId };
});
canvas.addEventListener('pointerup', () => { drag = null; });
canvas.addEventListener('pointercancel', () => { drag = null; });
canvas.addEventListener('click', () => { if (document.pointerLockElement !== canvas) canvas.focus({ preventScroll: true }); });
document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === canvas;
  $('#desktop-help').classList.toggle('capturing', locked);
});
document.addEventListener('mousemove', (event) => {
  if (!locked) return;
  world.yaw += event.movementX * 0.0038;
  world.pitch = Math.max(-1.05, Math.min(0.55, world.pitch - event.movementY * 0.0028));
});

const pad = $('#pad');
const knob = $('#stick');
const sprintButton = $('#sprint');
function moveStick(event) {
  const rect = pad.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  const magnitude = Math.hypot(x, y);
  const scale = Math.min(1, 34 / (magnitude || 1));
  stick = { x: x * scale / 34, y: y * scale / 34 };
  knob.style.transform = 'translate(' + x * scale + 'px,' + y * scale + 'px)';
}
function resetStick(event) {
  if (event && event.pointerId !== padPointer) return;
  padPointer = null;
  stick = { x: 0, y: 0 };
  knob.style.transform = '';
}
pad.addEventListener('pointerdown', (event) => {
  if (padPointer !== null) return;
  event.preventDefault();
  padPointer = event.pointerId;
  pad.setPointerCapture(event.pointerId);
  moveStick(event);
});
pad.addEventListener('pointermove', (event) => { if (event.pointerId === padPointer) moveStick(event); });
pad.addEventListener('pointerup', resetStick);
pad.addEventListener('pointercancel', resetStick);
pad.addEventListener('lostpointercapture', resetStick);

function updateSprintButton() {
  sprintButton.classList.toggle('active', sprintTouch);
  sprintButton.setAttribute('aria-pressed', String(sprintTouch));
}
function stopSprint(event) {
  if (event && event.pointerId !== sprintPointer) return;
  sprintPointer = null;
  sprintTouch = false;
  updateSprintButton();
}
sprintButton.addEventListener('pointerdown', (event) => {
  if (sprintPointer !== null) return;
  event.preventDefault();
  sprintPointer = event.pointerId;
  sprintTouch = true;
  sprintButton.setPointerCapture(event.pointerId);
  updateSprintButton();
});
sprintButton.addEventListener('pointerup', stopSprint);
sprintButton.addEventListener('pointercancel', stopSprint);
sprintButton.addEventListener('lostpointercapture', stopSprint);

function typing(event) {
  const tag = event.target?.tagName?.toLowerCase();
  return ['input', 'textarea', 'select'].includes(tag) || event.target?.isContentEditable;
}
addEventListener('keydown', (event) => {
  if (typing(event)) return;
  const key = event.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
  if (key === 'escape') { if (shopOpen) closeShop(); return; }
  if (key === 'f' && !event.repeat) startDig();
  if (key === 'e' && !event.repeat) openShop();
  keys.add(key);
});
addEventListener('keyup', (event) => {
  const key = event.key.toLowerCase();
  keys.delete(key);
  if (key === 'f') stopDig();
});
addEventListener('blur', () => {
  keys.clear(); stopDig(); resetStick(); stopSprint();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { keys.clear(); stopDig(); resetStick(); stopSprint(); }
});

function movementCells() {
  const x = Math.floor(world.x / WORLD_CONFIG.cellSize + WORLD_CONFIG.width * 0.5);
  const z = Math.floor(world.z / WORLD_CONFIG.cellSize + WORLD_CONFIG.depth * 0.5);
  return {
    x: Math.max(0, Math.min(WORLD_CONFIG.width - 1, x)),
    z: Math.max(0, Math.min(WORLD_CONFIG.depth - 1, z)),
  };
}

function aimAtStarterGrain() {
  const playerCell = movementCells();
  world.floorY = core.surfaceHeight(playerCell.x, playerCell.z) * WORLD_CONFIG.cellSize;

  // Aim at the top particle near the front shoulder of the dune. This makes
  // the first frame immediately show a grain under the crosshair.
  const targetCell = {
    x: Math.floor(WORLD_CONFIG.width * 0.5) + WORLD_CONFIG.starterTarget.xOffset,
    z: Math.floor(WORLD_CONFIG.depth * 0.5) + WORLD_CONFIG.starterTarget.zOffset,
  };
  const targetHeight = core.surfaceHeight(targetCell.x, targetCell.z);
  if (!targetHeight) return false;

  const target = {
    x: (targetCell.x - WORLD_CONFIG.width * 0.5 + 0.5) * WORLD_CONFIG.cellSize,
    y: (targetHeight - 0.5) * WORLD_CONFIG.cellSize,
    z: (targetCell.z - WORLD_CONFIG.depth * 0.5 + 0.5) * WORLD_CONFIG.cellSize,
  };
  const eyeY = world.floorY + 1.65;
  const dx = target.x - world.x;
  const dy = target.y - eyeY;
  const dz = target.z - world.z;
  world.yaw = Math.atan2(dx, dz);
  world.pitch = Math.atan2(dy, Math.hypot(dx, dz));
  return true;
}

function movePlayer(deltaSeconds) {
  if (shopOpen) return;
  const step = calculateMovement(keys, world.yaw, deltaSeconds, stick, sprintTouch);
  if (step.moving) {
    const halfWidth = WORLD_CONFIG.width * WORLD_CONFIG.cellSize * 0.5;
    const halfDepth = WORLD_CONFIG.depth * WORLD_CONFIG.cellSize * 0.5;
    const nextX = Math.max(-halfWidth + WORLD_CONFIG.cellSize, Math.min(halfWidth - WORLD_CONFIG.cellSize, world.x + step.dx));
    const nextZ = Math.max(-halfDepth + WORLD_CONFIG.cellSize, Math.min(halfDepth - WORLD_CONFIG.cellSize, world.z + step.dz));
    world.walked += Math.hypot(nextX - world.x, nextZ - world.z);
    world.x = nextX;
    world.z = nextZ;
  }
  const cell = movementCells();
  const floorCells = core.surfaceHeight(cell.x, cell.z);
  const targetFloor = floorCells * WORLD_CONFIG.cellSize;
  world.floorY += (targetFloor - world.floorY) * Math.min(1, deltaSeconds * 12);
  scene3d.setView(world);
}

function frame(now) {
  const deltaSeconds = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;
  if (ready) {
    movePlayer(deltaSeconds);
    if (now - lastAimUpdate >= 90) {
      currentAimTarget = shopOpen ? null : scene3d.findDigTarget(core.worldCells());
      scene3d.setAimTarget(currentAimTarget);
      $('#crosshair').classList.toggle('targeted', !!currentAimTarget);
      if (!shopOpen && !nearBuyer() && state.grains < state.capacity) {
        $('#hint').textContent = currentAimTarget
          ? 'Grain in sight · hold DIG or F to remove exactly one.'
          : 'Aim at an individual grain. Move closer to the bank and hold DIG.';
      }
      lastAimUpdate = now;
    }
    if (now - lastWaterStep > 420) {
      const shoreCell = Math.floor(WORLD_CONFIG.shorelineZ / WORLD_CONFIG.cellSize + WORLD_CONFIG.depth * 0.5);
      const moved = core.worldWaterStep(shoreCell, waterPhase++);
      if (moved) {
        volumeDirty = true;
        scene3d.rebuildGrains(core.worldCells(), core.worldCount());
      }
      lastWaterStep = now;
    }
    scene3d.render(now * 0.001);
  }
  updateDistanceDisplay();
  if (ready && now - lastSave > 5000) {
    save();
    lastSave = now;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

async function boot() {
  try {
    core = await loadBloodCore();
    const restored = loadSave();
    if (!restored) core.initialize(state);
    if (restored !== true) {
      core.worldInit(WORLD_CONFIG.width, WORLD_CONFIG.height, WORLD_CONFIG.depth, WORLD_CONFIG.seed);
      volumeDirty = true;
    }
    core.validate(state);
    const buyerCell = {
      x: Math.floor(buyer.x / WORLD_CONFIG.cellSize + WORLD_CONFIG.width * 0.5),
      z: Math.floor(buyer.z / WORLD_CONFIG.cellSize + WORLD_CONFIG.depth * 0.5),
    };
    const buyerY = core.surfaceHeight(buyerCell.x, buyerCell.z) * WORLD_CONFIG.cellSize;
    scene3d = create3DWorld(canvas, { ...WORLD_CONFIG, buyerY });
    scene3d.setToolLevel(state.tool_level);
    scene3d.rebuildGrains(core.worldCells(), core.worldCount());
    resize();
    if (restored === true) {
      const cell = movementCells();
      world.floorY = core.surfaceHeight(cell.x, cell.z) * WORLD_CONFIG.cellSize;
    } else {
      aimAtStarterGrain();
    }
    scene3d.setView(world);
    ready = true;
    $('#loading').classList.add('hidden');
    updateUI();
    save();
    notice('3D sand field ready. Every visible grain is individually removable.');
  } catch (error) {
    console.error(error);
    $('#loading-detail').textContent = error.message;
    $('#loading-detail').classList.add('error');
  }
}

if (new URLSearchParams(location.search).has('test')) window.__SAND_REMOVE_TEST__ = {
  getSnapshot: () => ({
    ready,
    economy: { ...state },
    world: { x: world.x, y: world.floorY, z: world.z, yaw: world.yaw, pitch: world.pitch },
    grainCount: ready ? core.worldCount() : 0,
    render: ready ? scene3d.getRenderStats() : null,
    shopOpen,
  }),
  performDig: dig,
  getAimTarget: () => ready ? scene3d.findDigTarget(core.worldCells()) : null,
  getRenderSnapshot: () => ready ? scene3d.getRenderStats() : null,
  openShop,
  sellBag: sell,
  buyCapacity: upgradeBag,
  buyShovel,
  aimAtFirstGrain: () => {
    world.x = WORLD_CONFIG.spawn.x;
    world.z = WORLD_CONFIG.spawn.z;
    world.walked = 0;
    aimAtStarterGrain();
    scene3d?.setView(world);
    currentAimTarget = scene3d?.findDigTarget(core.worldCells()) || null;
    scene3d?.setAimTarget(currentAimTarget);
  },
  teleportToBuyer: () => {
    world.x = buyer.x - 0.35;
    world.z = buyer.z - 0.25;
    const cell = movementCells();
    world.floorY = core.surfaceHeight(cell.x, cell.z) * WORLD_CONFIG.cellSize;
    scene3d?.setView(world);
    updateUI();
  },
  // Test-only deterministic baseline harness. This API exists only on ?test=1.
  resetBenchmarkWorld: () => {
    if (!ready) throw new Error('Game is not ready.');
    core.initialize(state);
    state.capacity = 1000;
    if (benchmarkInitialWorld === null) {
      core.worldInit(WORLD_CONFIG.width, WORLD_CONFIG.height, WORLD_CONFIG.depth, WORLD_CONFIG.seed);
      benchmarkInitialWorld = core.copyWorld();
      benchmarkInitialGrainCount = core.worldCount();
    } else {
      // Restore authoritative voxel bytes only. The next measured dig rebuilds
      // the renderer once, inside the measured operation, before the next RAF.
      core.worldCells().set(benchmarkInitialWorld);
    }
    core.validate(state);
    waterPhase = 0;
    volumeSave = null;
    volumeDirty = true;
    world.walked = 0;
    aimAtStarterGrain();
    scene3d.setView(world);
    return {
      seed: WORLD_CONFIG.seed,
      width: WORLD_CONFIG.width,
      height: WORLD_CONFIG.height,
      depth: WORLD_CONFIG.depth,
      initialGrains: benchmarkInitialGrainCount,
    };
  },
  benchmarkDig: () => {
    if (!ready) throw new Error('Game is not ready.');
    const timings = {};
    let started = performance.now();
    aimAtStarterGrain();
    const target = scene3d.findDigTarget(core.worldCells());
    timings.targetSelectionMs = performance.now() - started;
    if (!target) throw new Error('Benchmark could not find a target grain.');
    started = performance.now();
    const amount = core.worldDig(state, target.x, target.y, target.z);
    timings.bloodDigMs = performance.now() - started;
    if (!amount) throw new Error('Benchmark target was not removable.');
    started = performance.now();
    const moved = core.worldSettle(target.x, target.z, 6, 2);
    timings.settleMs = performance.now() - started;
    started = performance.now();
    const waterMoved = core.worldWaterStep(
      Math.floor(WORLD_CONFIG.shorelineZ / WORLD_CONFIG.cellSize + WORLD_CONFIG.depth * 0.5),
      waterPhase++,
    );
    timings.waterStepMs = performance.now() - started;
    started = performance.now();
    const count = core.worldCount();
    timings.worldCountMs = performance.now() - started;
    scene3d.playDig();
    volumeDirty = true;
    started = performance.now();
    scene3d.rebuildGrains(core.worldCells(), count);
    timings.fullGrainRebuildMs = performance.now() - started;
    started = performance.now();
    const copied = core.copyWorld();
    timings.worldCopyMs = performance.now() - started;
    started = performance.now();
    volumeSave = bytesToBase64(copied);
    volumeDirty = false;
    timings.base64Ms = performance.now() - started;
    const data = {
      version: 5,
      economy: { ...state },
      world: { x: world.x, z: world.z, yaw: world.yaw, pitch: world.pitch, walked: world.walked },
      volume: volumeSave,
    };
    started = performance.now();
    const serialized = JSON.stringify(data);
    timings.jsonSerializeMs = performance.now() - started;
    started = performance.now();
    try { localStorage.setItem('sand-remove-save', serialized); } catch { /* Match normal save's storage handling. */ }
    timings.localStorageMs = performance.now() - started;
    started = performance.now();
    updateUI();
    timings.uiUpdateMs = performance.now() - started;
    timings.synchronousTotalMs = Object.values(timings).reduce((sum, value) => sum + value, 0);
    return {
      timings,
      target,
      amount,
      moved,
      waterMoved,
      grainCount: count,
      render: scene3d.getRenderStats(),
      memoryUsedJSHeapSize: performance.memory?.usedJSHeapSize ?? null,
    };
  },
};

boot();
