import * as THREE from 'three';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function grainHash(x, y, z) {
  let h = Math.imul(x + 1, 374761393) ^ Math.imul(y + 3, 668265263) ^ Math.imul(z + 7, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) >>> 0;
}

function addBuyerStation(scene, x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const dark = new THREE.MeshStandardMaterial({ color: 0x29474a, roughness: 0.88 });
  const teal = new THREE.MeshStandardMaterial({ color: 0x6eb8ad, roughness: 0.78 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xe8d7ad, roughness: 0.92 });
  const cabinet = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.72), dark);
  cabinet.position.set(0, 0.52, 0);
  group.add(cabinet);
  const front = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.38, 0.045), teal);
  front.position.set(0, 0.72, 0.39);
  group.add(front);
  const counter = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.09, 0.9), cream);
  counter.position.set(0, 1.04, 0);
  group.add(counter);
  const signPost = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.15, 0.11), dark);
  signPost.position.set(0, 1.52, -0.24);
  group.add(signPost);
  const sign = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.5, 0.12), teal);
  sign.position.set(0, 2.08, -0.24);
  group.add(sign);
  const signFace = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.32, 0.035), cream);
  signFace.position.set(0, 2.08, -0.17);
  group.add(signFace);
  const labelCanvas = document.createElement('canvas');
  labelCanvas.width = 512; labelCanvas.height = 128;
  const labelContext = labelCanvas.getContext('2d');
  labelContext.fillStyle = '#f4e5c4';
  labelContext.font = '900 78px system-ui';
  labelContext.textAlign = 'center';
  labelContext.textBaseline = 'middle';
  labelContext.fillText('FIELD BUYER', 256, 65);
  const labelTexture = new THREE.CanvasTexture(labelCanvas);
  labelTexture.colorSpace = THREE.SRGBColorSpace;
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 0.295),
    new THREE.MeshBasicMaterial({ map: labelTexture, transparent: true })
  );
  label.position.set(0, 2.08, -0.148);
  label.rotation.y = Math.PI;
  group.add(label);
  scene.add(group);
  return group;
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
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.25 : 1.6));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xa7cbd0);
  scene.fog = new THREE.Fog(0xa7cbd0, 24, 74);

  const camera = new THREE.PerspectiveCamera(70, 1, 0.025, 120);
  camera.rotation.order = 'YXZ';
  camera.position.set(0, 1.65, -1.8);

  scene.add(new THREE.HemisphereLight(0xe5f5f0, 0x98784e, 2.05));
  const sun = new THREE.DirectionalLight(0xffe0ad, 2.1);
  sun.position.set(-7, 13, -5);
  scene.add(sun);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 90),
    new THREE.MeshStandardMaterial({ color: 0xd5b77f, roughness: 1, metalness: 0 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0;
  ground.receiveShadow = false;
  scene.add(ground);

  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 60),
    new THREE.MeshStandardMaterial({ color: 0x5799a2, roughness: 0.36, metalness: 0.02 })
  );
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, -0.12, 38);
  scene.add(water);

  const duneGeometry = new THREE.IcosahedronGeometry(cellSize * 0.455, 0);
  const duneMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.96,
    metalness: 0,
  });
  let grainCapacity = 1;
  let grains = new THREE.InstancedMesh(duneGeometry, duneMaterial, grainCapacity);
  grains.count = 0;
  grains.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  grains.frustumCulled = false;
  scene.add(grains);

  const buyer = addBuyerStation(scene, 2.7, -0.65);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const direction = new THREE.Vector3();
  const sample = new THREE.Vector3();

  function resize(widthPx = innerWidth, heightPx = innerHeight) {
    const w = Math.max(1, widthPx), h = Math.max(1, heightPx);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const maxDpr = coarse ? 1.25 : 1.6;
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
    const count = Number.isInteger(expectedCount) ? expectedCount : cells.reduce((sum, cell) => sum + (cell ? 1 : 0), 0);
    if (count > grainCapacity) {
      scene.remove(grains);
      grains.dispose?.();
      grainCapacity = count;
      grains = new THREE.InstancedMesh(duneGeometry, duneMaterial, grainCapacity);
      grains.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      grains.frustumCulled = false;
      scene.add(grains);
    }

    let instance = 0;
    for (let index = 0; index < cells.length; index++) {
      if (cells[index] === 0) continue;
      const x = index % width;
      const layer = Math.floor(index / width);
      const z = layer % depth;
      const y = Math.floor(layer / depth);
      const pos = worldPosition(x, y, z);
      const hash = grainHash(x, y, z);
      const size = 0.78 + ((hash >>> 8) & 31) / 150;
      dummy.position.set(
        pos.x + ((((hash >>> 3) & 15) / 15) - 0.5) * cellSize * 0.12,
        pos.y,
        pos.z + ((((hash >>> 13) & 15) / 15) - 0.5) * cellSize * 0.12
      );
      dummy.rotation.set(
        ((hash & 255) / 255) * 0.65,
        (((hash >>> 16) & 255) / 255) * Math.PI * 2,
        (((hash >>> 24) & 127) / 127) * 0.65
      );
      dummy.scale.setScalar(size);
      dummy.updateMatrix();
      grains.setMatrixAt(instance, dummy.matrix);
      const hue = 0.095 + ((hash >>> 4) & 31) / 1900;
      const lightness = 0.58 + ((hash >>> 20) & 15) / 260;
      color.setHSL(hue, 0.56, lightness);
      grains.setColorAt(instance, color);
      instance++;
    }
    grains.count = instance;
    grains.instanceMatrix.needsUpdate = true;
    if (grains.instanceColor) grains.instanceColor.needsUpdate = true;
    grains.computeBoundingSphere();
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
    const step = cellSize * 0.38;
    for (let distance = 0.12; distance <= maxDistance; distance += step) {
      sample.copy(direction).multiplyScalar(distance).add(camera.position);
      const x = Math.floor(sample.x / cellSize + width * 0.5);
      const y = Math.floor(sample.y / cellSize);
      const z = Math.floor(sample.z / cellSize + depth * 0.5);
      if (x < 0 || x >= width || y < 0 || y >= height || z < 0 || z >= depth) continue;
      const index = (y * depth + z) * width + x;
      if (cells[index] !== 0) {
        // The grid cell is only a broad-phase hit. Confirm the camera ray
        // intersects the actual low-poly grain rendered at this cell.
        const hash = grainHash(x, y, z);
        const size = 0.78 + ((hash >>> 8) & 31) / 150;
        const pos = worldPosition(x, y, z);
        const centerX = pos.x + ((((hash >>> 3) & 15) / 15) - 0.5) * cellSize * 0.12;
        const centerY = pos.y;
        const centerZ = pos.z + ((((hash >>> 13) & 15) / 15) - 0.5) * cellSize * 0.12;
        const toX = centerX - camera.position.x;
        const toY = centerY - camera.position.y;
        const toZ = centerZ - camera.position.z;
        const along = toX * direction.x + toY * direction.y + toZ * direction.z;
        if (along <= 0 || along > maxDistance) continue;
        const perpendicularX = toX - direction.x * along;
        const perpendicularY = toY - direction.y * along;
        const perpendicularZ = toZ - direction.z * along;
        const radius = cellSize * 0.455 * size * 0.78;
        if (perpendicularX * perpendicularX + perpendicularY * perpendicularY + perpendicularZ * perpendicularZ <= radius * radius) {
          return { x, y, z, distance: Math.max(0, along - radius) };
        }
      }
    }
    return null;
  }

  function render() {
    renderer.render(scene, camera);
  }

  function getRenderStats() {
    const gl = renderer.getContext();
    return {
      backend: 'WebGL',
      version: gl.getParameter(gl.VERSION),
      grainInstances: grains.count,
      materialUsesMissingVertexColors: duneMaterial.vertexColors,
      firstGrainColor: grains.instanceColor
        ? Array.from(grains.instanceColor.array.slice(0, 3))
        : null,
      drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      canvasWidth: renderer.domElement.width,
      canvasHeight: renderer.domElement.height,
    };
  }

  function dispose() {
    renderer.dispose();
    duneGeometry.dispose();
    duneMaterial.dispose();
    ground.geometry.dispose();
    ground.material.dispose();
    water.geometry.dispose();
    water.material.dispose();
  }

  resize();
  buyer.userData.worldPosition = { x: 2.7, z: -0.65 };
  return {
    resize,
    render,
    setView,
    rebuildGrains,
    findDigTarget,
    dispose,
    get grainCount() { return grains.count; },
    getRenderStats,
    get camera() { return camera; },
  };
}
