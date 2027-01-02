import * as THREE from 'three';
import { isDigTargetCell } from './dig-target.mjs';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function grainHash(x, y, z) {
  let h = Math.imul(x + 1, 374761393) ^ Math.imul(y + 3, 668265263) ^ Math.imul(z + 7, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) >>> 0;
}

function createSkyTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, '#6ca8b6');
  gradient.addColorStop(0.36, '#a9c7c3');
  gradient.addColorStop(0.52, '#e6d9b9');
  gradient.addColorStop(1, '#d9c69f');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const sunX = canvas.width * 0.74;
  const sunY = canvas.height * 0.35;
  const glow = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, 150);
  glow.addColorStop(0, 'rgba(255,244,208,0.95)');
  glow.addColorStop(0.2, 'rgba(255,234,190,0.35)');
  glow.addColorStop(1, 'rgba(255,234,190,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 160, sunY - 160, 320, 320);

  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createSandTexture(renderer) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#d8bf91';
  ctx.fillRect(0, 0, 512, 512);

  let seed = 912731;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < 9500; i++) {
    const x = random() * 512;
    const y = random() * 512;
    const size = 0.35 + random() * 1.15;
    const warm = random();
    ctx.fillStyle = warm > 0.56
      ? 'rgba(255,244,215,' + (0.08 + random() * 0.16) + ')'
      : 'rgba(112,82,47,' + (0.035 + random() * 0.10) + ')';
    ctx.fillRect(x, y, size, size);
  }

  ctx.strokeStyle = 'rgba(255,245,220,0.09)';
  ctx.lineWidth = 1;
  for (let y = 28; y < 512; y += 46) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(150, y - 5, 330, y + 7, 512, y + 1);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(24, 24);
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  texture.needsUpdate = true;
  return texture;
}

function addBuyerStation(scene, x, z, baseY, facingYaw) {
  const group = new THREE.Group();
  group.position.set(x, baseY, z);
  group.rotation.y = facingYaw;
  group.scale.setScalar(0.34);

  const wood = new THREE.MeshStandardMaterial({ color: 0x9b7048, roughness: 0.92 });
  const woodLight = new THREE.MeshStandardMaterial({ color: 0xc0925f, roughness: 0.88 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x29474a, roughness: 0.88 });
  const teal = new THREE.MeshStandardMaterial({ color: 0x6eb8ad, roughness: 0.78 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xe8d7ad, roughness: 0.92 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x879b93, metalness: 0.42, roughness: 0.42 });

  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.11, 1.7), wood);
  deck.position.y = 0.055;
  group.add(deck);
  for (let i = 0; i < 4; i++) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.012, 1.58), woodLight);
    plank.position.set(-0.79 + i * 0.52, 0.117, 0);
    group.add(plank);
  }

  const cabinet = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.88, 0.74), dark);
  cabinet.position.set(0, 0.61, 0.02);
  group.add(cabinet);

  const frontPanel = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.39, 0.045), teal);
  frontPanel.position.set(0, 0.72, -0.37);
  group.add(frontPanel);

  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.075, 0.035), dark);
  slot.position.set(0, 0.69, -0.402);
  group.add(slot);

  const tray = new THREE.Mesh(new THREE.BoxGeometry(1.23, 0.10, 0.62), cream);
  tray.position.set(0, 1.08, -0.12);
  group.add(tray);

  const hopper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.37, 0.34, 10, 1, true),
    metal
  );
  hopper.position.set(0, 1.31, 0.06);
  group.add(hopper);

  const hopperRim = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.025, 6, 18), cream);
  hopperRim.rotation.x = Math.PI / 2;
  hopperRim.position.set(0, 1.48, 0.06);
  group.add(hopperRim);

  const post = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.72, 0.10), dark);
  post.position.set(0, 1.82, 0.24);
  group.add(post);

  const sign = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.48, 0.12), teal);
  sign.position.set(0, 2.22, 0.24);
  group.add(sign);

  const signFace = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.32, 0.035), cream);
  signFace.position.set(0, 2.22, 0.17);
  group.add(signFace);

  const labelCanvas = document.createElement('canvas');
  labelCanvas.width = 768;
  labelCanvas.height = 192;
  const labelContext = labelCanvas.getContext('2d');
    labelContext.fillStyle = '#29474a';
  labelContext.font = '900 112px Arial, sans-serif';
  labelContext.textAlign = 'center';
  labelContext.textBaseline = 'middle';
  labelContext.fillText('FIELD BUYER', 384, 98);
  const labelTexture = new THREE.CanvasTexture(labelCanvas);
  labelTexture.colorSpace = THREE.SRGBColorSpace;
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(1.32, 0.30),
    new THREE.MeshBasicMaterial({ map: labelTexture, transparent: true })
  );
  label.position.set(0, 2.22, 0.148);
  label.rotation.y = Math.PI;
  group.add(label);

  scene.add(group);
  return group;
}

function addBeachDetails(scene) {
  const wood = new THREE.MeshStandardMaterial({ color: 0x806347, roughness: 1 });
  const shell = new THREE.MeshStandardMaterial({ color: 0xe7d3ad, roughness: 0.82 });
  const grass = new THREE.MeshStandardMaterial({ color: 0x7b9270, roughness: 1, side: THREE.DoubleSide });

  const logGeometry = new THREE.CylinderGeometry(0.035, 0.055, 0.82, 7);
  const logs = [
    { x: -2.48, z: 1.85, y: 0.10, rz: 1.35, ry: 0.18 },
    { x: 2.45, z: 2.05, y: 0.10, rz: 1.16, ry: -0.35 },
  ];
  for (const item of logs) {
    const log = new THREE.Mesh(logGeometry, wood);
    log.position.set(item.x, item.y, item.z);
    log.rotation.set(0.10, item.ry, item.rz);
    scene.add(log);
  }

  const shellGeometry = new THREE.SphereGeometry(0.10, 8, 5);
  const shells = [
    [-2.2, 0.08, -1.1, 0.70],
    [-2.45, 0.075, 0.1, 1.25],
    [2.55, 0.08, 1.0, 0.2],
  ];
  for (const [x, y, z, rz] of shells) {
    const item = new THREE.Mesh(shellGeometry, shell);
    item.position.set(x, y, z);
    item.scale.set(0.72, 0.42, 1.1);
    item.rotation.z = rz;
    scene.add(item);
  }

  for (const x of [-2.55, -2.2, 2.35, 2.6]) {
    const tuft = new THREE.Group();
    tuft.position.set(x, 0.06, 2.35);
    for (let blade = 0; blade < 4; blade++) {
      const mesh = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.42 + blade * 0.025, 4), grass);
      mesh.position.set((blade - 1.5) * 0.065, 0.19 + blade * 0.018, (blade % 2) * 0.035);
      mesh.rotation.z = (blade - 1.5) * 0.20;
      tuft.add(mesh);
    }
    scene.add(tuft);
  }
}

function addFirstPersonHands(camera) {
  const root = new THREE.Group();
  const sleeve = new THREE.MeshStandardMaterial({ color: 0x456965, roughness: 0.9 });
  const sleeveTrim = new THREE.MeshStandardMaterial({ color: 0xd2b58b, roughness: 0.95 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xc58c66, roughness: 0.82 });
  const fingerGeometry = new THREE.CapsuleGeometry(0.027, 0.075, 3, 6);

  function makeHand(side) {
    const group = new THREE.Group();
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.31, 3, 7), sleeve);
    arm.position.set(side * 0.31, -0.45, -0.48);
    arm.rotation.z = -side * 0.46;
    arm.rotation.x = -0.18;
    group.add(arm);

    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.088, 0.07, 8), sleeveTrim);
    cuff.position.set(side * 0.35, -0.38, -0.66);
    cuff.rotation.z = -side * 0.46;
    group.add(cuff);

    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.105, 9, 7), skin);
    palm.position.set(side * 0.37, -0.35, -0.79);
    palm.scale.set(0.92, 0.86, 1.12);
    group.add(palm);

    for (let finger = 0; finger < 4; finger++) {
      const f = new THREE.Mesh(fingerGeometry, skin);
      f.position.set(side * 0.37 + (finger - 1.5) * 0.047, -0.31, -0.875);
      f.rotation.x = -0.25;
      group.add(f);
    }

    const thumb = new THREE.Mesh(fingerGeometry, skin);
    thumb.position.set(side * 0.37 - side * 0.105, -0.38, -0.82);
    thumb.rotation.z = -side * 0.85;
    group.add(thumb);
    return group;
  }

  const leftHand = makeHand(-1);
  const rightHand = makeHand(1);
  root.add(leftHand, rightHand);

  const tool = new THREE.Group();
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.021, 0.028, 0.72, 8),
    new THREE.MeshStandardMaterial({ color: 0x9a6c43, roughness: 0.9 })
  );
  handle.position.set(0.37, -0.37, -0.74);
  handle.rotation.set(0.32, 0.18, -0.30);
  tool.add(handle);

  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.24, 0.035),
    new THREE.MeshStandardMaterial({ color: 0x8c9b98, metalness: 0.52, roughness: 0.46 })
  );
  blade.position.set(0.50, -0.68, -0.89);
  blade.rotation.set(0.24, 0.12, -0.24);
  tool.add(blade);
  root.add(tool);
  tool.visible = false;

  root.scale.setScalar(0.78);
  root.renderOrder = 10;
  camera.add(root);

  let digPulse = 0;
  function setToolLevel(level) {
    const hasShovel = level > 0;
    rightHand.visible = !hasShovel;
    tool.visible = hasShovel;
  }
  function playDig() { digPulse = 1; }
  function update(timeSeconds) {
    if (digPulse > 0.015) digPulse *= 0.78;
    else digPulse = 0;
    root.position.set(0, -Math.sin(digPulse * Math.PI) * 0.075, 0);
    root.rotation.x = -digPulse * 0.10;
    root.rotation.z = Math.sin(timeSeconds * 1.7) * 0.008;
  }
  return { root, setToolLevel, playDig, update };
}

export function create3DWorld(canvas, config) {
  const { width, height, depth, cellSize } = config;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !coarse,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.2 : 1.5));

  const scene = new THREE.Scene();
  const skyTexture = createSkyTexture();
  scene.background = skyTexture;
  scene.fog = new THREE.Fog(0xd4d2ba, 34, 88);

  const camera = new THREE.PerspectiveCamera(70, 1, 0.025, 140);
  camera.rotation.order = 'YXZ';
  camera.position.set(config.spawn.x, 1.65, config.spawn.z);
  scene.add(camera);

  scene.add(new THREE.HemisphereLight(0xe5f5f0, 0x91744f, 1.35));
  const sun = new THREE.DirectionalLight(0xffe2b8, 1.65);
  sun.position.set(-8, 14, -5);
  scene.add(sun);

  const groundTexture = createSandTexture(renderer);
  const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0xf0dfb7,
    map: groundTexture,
    roughness: 1,
    metalness: 0,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(100, 80), groundMaterial);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -0.025, config.shorelineZ - 40);
  ground.receiveShadow = true;
  scene.add(ground);

  const wetSand = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 0.72),
    new THREE.MeshStandardMaterial({ color: 0xb99e76, roughness: 0.92 })
  );
  wetSand.rotation.x = -Math.PI / 2;
  wetSand.position.set(0, -0.002, config.shorelineZ - 0.35);
  scene.add(wetSand);

  const waterGeometry = new THREE.PlaneGeometry(100, 70, 84, 56);
  const waterMaterial = new THREE.MeshStandardMaterial({
    color: 0x4d9ca5,
    roughness: 0.28,
    metalness: 0.035,
  });
  const water = new THREE.Mesh(waterGeometry, waterMaterial);
  water.rotation.x = -Math.PI / 2;
  const waterLevelY = 7 * cellSize;
  water.position.set(0, waterLevelY, config.shorelineZ + 35);
  scene.add(water);
  const waterBase = waterGeometry.attributes.position.array.slice();

  function makeFoamStrip(z, opacity, depthValue) {
    const foam = new THREE.Mesh(
      new THREE.PlaneGeometry(100, depthValue, 100, 2),
      new THREE.MeshBasicMaterial({
        color: 0xf5edda,
        transparent: true,
        opacity,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    foam.rotation.x = -Math.PI / 2;
    foam.position.set(0, waterLevelY + 0.006, z);
    scene.add(foam);
    return foam;
  }
  const shoreFoam = makeFoamStrip(config.shorelineZ + 0.02, 0.66, 0.34);
  const outerFoam = makeFoamStrip(config.shorelineZ + 0.72, 0.22, 0.16);

  const grainGeometry = new THREE.IcosahedronGeometry(cellSize * 0.22, 0);
  const waterGeometryCells = new THREE.BoxGeometry(cellSize * 0.98, cellSize * 0.98, cellSize * 0.98);
  const waterMaterialCells = new THREE.MeshStandardMaterial({ color: 0x398fa0, roughness: 0.22, metalness: 0.02, transparent: true, opacity: 0.78 });
  let waterCapacity = 1;
  let waterCells = new THREE.InstancedMesh(waterGeometryCells, waterMaterialCells, waterCapacity);
  waterCells.count = 0;
  waterCells.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  waterCells.frustumCulled = false;
  scene.add(waterCells);
  const grainMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.96,
    metalness: 0,
  });
  let grainCapacity = 1;
  let grains = new THREE.InstancedMesh(grainGeometry, grainMaterial, grainCapacity);
  grains.count = 0;
  grains.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  grains.frustumCulled = false;
  scene.add(grains);

  const buyerFacing = Math.atan2(
    -(config.spawn.x - config.buyer.x),
    -(config.spawn.z - config.buyer.z)
  );
  const buyer = addBuyerStation(
    scene,
    config.buyer.x,
    config.buyer.z,
    config.buyerY || cellSize,
    buyerFacing
  );
  addBeachDetails(scene);

  const hands = addFirstPersonHands(camera);
  const selectionMarker = new THREE.Mesh(
    new THREE.TorusGeometry(cellSize * 0.56, cellSize * 0.045, 5, 18),
    new THREE.MeshBasicMaterial({ color: 0xffd47d, transparent: true, opacity: 0.96 })
  );
  selectionMarker.rotation.x = Math.PI / 2;
  selectionMarker.visible = false;
  scene.add(selectionMarker);

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const direction = new THREE.Vector3();
  const sample = new THREE.Vector3();
  const buyerProjection = new THREE.Vector3();
  let wetSandGrainInstances = 0;
  let wetSandSampleLightness = null;
  let wetSandReferenceLightness = null;

  function resize(widthPx = innerWidth, heightPx = innerHeight) {
    const w = Math.max(1, widthPx), h = Math.max(1, heightPx);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const maxDpr = coarse ? 1.2 : 1.5;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, maxDpr));
    renderer.setSize(w, h, false);
  }

  function worldPosition(ix, iy, iz) {
    return {
      x: (ix - width * 0.5 + 0.5) * cellSize,
      y: (iy + 0.5) * cellSize,
      z: (iz - depth * 0.5 + 0.5) * cellSize,
    };
  }

  function rebuildGrains(cells, expectedCount) {
    const count = Number.isInteger(expectedCount)
      ? expectedCount
      : cells.reduce((sum, cell) => sum + (cell ? 1 : 0), 0);
    if (count > grainCapacity) {
      scene.remove(grains);
      grains.dispose?.();
      grainCapacity = count;
      grains = new THREE.InstancedMesh(grainGeometry, grainMaterial, grainCapacity);
      grains.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      grains.frustumCulled = false;
      scene.add(grains);
    }

    let instance = 0;
    let dampGrainCount = 0;
    const waterInstanceCount = cells.reduce((sum, cell) => sum + (cell === 2 ? 1 : 0), 0);
    if (waterInstanceCount > waterCapacity) {
      scene.remove(waterCells);
      waterCells.dispose?.();
      waterCapacity = waterInstanceCount;
      waterCells = new THREE.InstancedMesh(waterGeometryCells, waterMaterialCells, waterCapacity);
      waterCells.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      waterCells.frustumCulled = false;
      scene.add(waterCells);
    }
    let waterInstance = 0;
    let dampSampleLightness = null;
    let dampReferenceLightness = null;
    for (let index = 0; index < cells.length; index++) {
      if (cells[index] === 0) continue;
      const x = index % width;
      const layer = Math.floor(index / width);
      const z = layer % depth;
      const y = Math.floor(layer / depth);
      const pos = worldPosition(x, y, z);
      if (cells[index] === 2) {
        dummy.position.set(pos.x, pos.y, pos.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        waterCells.setMatrixAt(waterInstance++, dummy.matrix);
        continue;
      }
      if (cells[index] !== 1) continue;
      const hash = grainHash(x, y, z);
      const size = 0.76 + ((hash >>> 8) & 63) / 190;
      const jitterX = ((((hash >>> 3) & 255) / 255) - 0.5) * cellSize * 0.46;
      const jitterY = ((((hash >>> 11) & 31) / 31) - 0.5) * cellSize * 0.09;
      const jitterZ = ((((hash >>> 18) & 255) / 255) - 0.5) * cellSize * 0.46;
      dummy.position.set(pos.x + jitterX, pos.y + jitterY, pos.z + jitterZ);
      dummy.rotation.set(
        ((hash & 255) / 255) * 0.72,
        (((hash >>> 16) & 255) / 255) * Math.PI * 2,
        (((hash >>> 24) & 127) / 127) * 0.72
      );
      dummy.scale.set(size * 1.08, size * 0.82, size);
      dummy.updateMatrix();
      grains.setMatrixAt(instance, dummy.matrix);

      const hue = 0.083 + ((hash >>> 4) & 63) / 2200;
      const dryLightness = 0.44 + ((hash >>> 20) & 31) / 190;
      const wetness = y >= 4 && y <= 8
        ? Math.max(0, Math.min(1, 1 - Math.abs(pos.z - config.shorelineZ) / 1.6))
        : 0;
      const lightness = Math.max(0.25, dryLightness - wetness * 0.12);
      color.setHSL(hue - wetness * 0.004, 0.62 - wetness * 0.16, lightness);
      if (wetness > 0.15) dampGrainCount++;
      if (wetness > 0.75 && dampSampleLightness === null) {
        dampSampleLightness = lightness;
        dampReferenceLightness = dryLightness;
      }
      grains.setColorAt(instance, color);
      instance++;
    }
    grains.count = instance;
    waterCells.count = waterInstanceCount;
    waterCells.instanceMatrix.needsUpdate = true;
    waterCells.computeBoundingSphere();
    grains.instanceMatrix.needsUpdate = true;
    if (grains.instanceColor) grains.instanceColor.needsUpdate = true;
    grains.computeBoundingSphere();
    wetSandGrainInstances = dampGrainCount;
    wetSandSampleLightness = dampSampleLightness;
    wetSandReferenceLightness = dampReferenceLightness;
    return instance;
  }

  function setView(view) {
    camera.position.set(view.x, view.floorY + 1.65, view.z);
    camera.rotation.set(clamp(view.pitch, -1.05, 0.55), Math.PI + view.yaw, 0, 'YXZ');
    camera.updateMatrixWorld();
  }

  function findDigTarget(cells, maxDistance = 5.8) {
    camera.updateMatrixWorld();
    camera.getWorldDirection(direction);
    const step = cellSize * 0.20;
    for (let distance = 0.12; distance <= maxDistance; distance += step) {
      sample.copy(direction).multiplyScalar(distance).add(camera.position);
      const x = Math.floor(sample.x / cellSize + width * 0.5);
      const y = Math.floor(sample.y / cellSize);
      const z = Math.floor(sample.z / cellSize + depth * 0.5);
      if (x < 0 || x >= width || y < 0 || y >= height || z < 0 || z >= depth) continue;
      const index = (y * depth + z) * width + x;
      if (!isDigTargetCell(cells[index])) continue;

      const hash = grainHash(x, y, z);
      const size = 0.76 + ((hash >>> 8) & 63) / 190;
      const pos = worldPosition(x, y, z);
      const centerX = pos.x + ((((hash >>> 3) & 255) / 255) - 0.5) * cellSize * 0.46;
      const centerY = pos.y + ((((hash >>> 11) & 31) / 31) - 0.5) * cellSize * 0.09;
      const centerZ = pos.z + ((((hash >>> 18) & 255) / 255) - 0.5) * cellSize * 0.46;
      const toX = centerX - camera.position.x;
      const toY = centerY - camera.position.y;
      const toZ = centerZ - camera.position.z;
      const along = toX * direction.x + toY * direction.y + toZ * direction.z;
      if (along <= 0 || along > maxDistance) continue;
      const perpendicularX = toX - direction.x * along;
      const perpendicularY = toY - direction.y * along;
      const perpendicularZ = toZ - direction.z * along;
      const radius = cellSize * 0.22 * size * 0.90;
      if (perpendicularX * perpendicularX + perpendicularY * perpendicularY + perpendicularZ * perpendicularZ <= radius * radius) {
        return { x, y, z, distance: Math.max(0, along - radius) };
      }
    }
    return null;
  }

  function setAimTarget(target) {
    if (!target) {
      selectionMarker.visible = false;
      return;
    }
    const pos = worldPosition(target.x, target.y, target.z);
    selectionMarker.position.set(pos.x, pos.y + cellSize * 0.52, pos.z);
    selectionMarker.visible = true;
  }

  function updateWater(timeSeconds) {
    const positions = waterGeometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const baseX = waterBase[i * 3];
      const baseY = waterBase[i * 3 + 1];
      const waveA = Math.sin(baseX * 0.34 + timeSeconds * 1.08) * 0.014;
      const waveB = Math.cos(baseY * 0.42 - timeSeconds * 0.76) * 0.010;
      const ripple = Math.sin((baseX + baseY) * 0.18 + timeSeconds * 0.52) * 0.006;
      positions.setZ(i, waveA + waveB + ripple);
    }
    positions.needsUpdate = true;
    waterGeometry.computeVertexNormals();

    const foamScale = 1 + Math.sin(timeSeconds * 0.55) * 0.035;
    shoreFoam.scale.x = foamScale;
    outerFoam.material.opacity = 0.16 + (Math.sin(timeSeconds * 0.9) + 1) * 0.055;
  }

  function isBuyerInView() {
    buyerProjection.set(config.buyer.x, (config.buyerY || cellSize) + 1.4, config.buyer.z).project(camera);
    return buyerProjection.z > -1 && buyerProjection.z < 1
      && Math.abs(buyerProjection.x) < 0.75
      && Math.abs(buyerProjection.y) < 1.15;
  }

  function render(timeSeconds = performance.now() * 0.001) {
    updateWater(timeSeconds);
    hands.update(timeSeconds);
    renderer.render(scene, camera);
  }

  function getRenderStats() {
    const gl = renderer.getContext();
    return {
      backend: 'WebGL',
      version: gl.getParameter(gl.VERSION),
      grainInstances: grains.count,
      waterCellInstances: waterCells.count,
      wetSandGrainInstances,
      wetSandSampleLightness,
      wetSandReferenceLightness,
      materialUsesMissingVertexColors: grainMaterial.vertexColors,
      firstGrainColor: grains.instanceColor ? Array.from(grains.instanceColor.array.slice(0, 3)) : null,
      drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      canvasWidth: renderer.domElement.width,
      canvasHeight: renderer.domElement.height,
      shorelinePresent: !!shoreFoam && !!water,
      buyerVisibleFromCamera: isBuyerInView(),
      handsVisible: hands.root.visible,
      targetMarkerVisible: selectionMarker.visible,
    };
  }

  function dispose() {
    renderer.dispose();
    grainGeometry.dispose();
    grainMaterial.dispose();
    ground.geometry.dispose();
    ground.material.dispose();
    groundTexture.dispose();
    waterGeometry.dispose();
    waterMaterial.dispose();
    waterGeometryCells.dispose();
    waterMaterialCells.dispose();
    waterCells.dispose();
    wetSand.geometry.dispose();
    wetSand.material.dispose();
    shoreFoam.geometry.dispose();
    shoreFoam.material.dispose();
    outerFoam.geometry.dispose();
    outerFoam.material.dispose();
    skyTexture.dispose();
  }

  resize();
  return {
    resize,
    render,
    setView,
    rebuildGrains,
    findDigTarget,
    setAimTarget,
    setToolLevel: hands.setToolLevel,
    playDig: hands.playDig,
    dispose,
    get grainCount() { return grains.count; },
    getRenderStats,
    get camera() { return camera; },
  };
}
