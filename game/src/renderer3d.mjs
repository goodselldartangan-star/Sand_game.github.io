import * as THREE from 'three';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function grainHash(x, y, z) {
  let h = Math.imul(x + 1, 374761393) ^ Math.imul(y + 3, 668265263) ^ Math.imul(z + 7, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return (h ^ (h >>> 16)) >>> 0;
}


function makeSandTexture(){
 const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');x.fillStyle='#d6bd8d';x.fillRect(0,0,512,512);let seed=9127;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<18000;i++){const px=rnd()*512,py=rnd()*512,r=.35+rnd()*1.1;x.fillStyle=rnd()>.47?'rgba(255,241,202,.19)':'rgba(112,83,48,.12)';x.beginPath();x.arc(px,py,r,0,Math.PI*2);x.fill();}
 for(let row=0;row<16;row++){const y=row*34+rnd()*18;x.strokeStyle='rgba(139,108,67,.055)';x.lineWidth=1+rnd()*1.2;x.beginPath();x.moveTo(0,y);for(let px=0;px<=512;px+=32)x.lineTo(px,y+Math.sin(px*.021+row)*2.5+rnd()*1.6);x.stroke();}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.RepeatWrapping;t.repeat.set(9,7);t.anisotropy=4;return t;
}
function makeSkyTexture(){
 const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,512);
 g.addColorStop(0,'#78b8c5');g.addColorStop(.48,'#a8c9c6');g.addColorStop(.78,'#e1d0ae');g.addColorStop(1,'#f0d7ad');x.fillStyle=g;x.fillRect(0,0,1024,512);x.fillStyle='rgba(255,250,232,.12)';
 for(let i=0;i<18;i++){const px=(i*173+71)%1024,py=130+(i*47)%170;x.beginPath();x.ellipse(px,py,54+(i%4)*18,7+(i%3)*3,-.08,0,Math.PI*2);x.fill();}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
function createFirstPersonHands(camera,cellSize){
 const rig=new THREE.Group();rig.position.set(.52,-.52,-.92);rig.scale.setScalar(.82);camera.add(rig);
 const skin=new THREE.MeshStandardMaterial({color:0xb77f58,roughness:.88}),light=new THREE.MeshStandardMaterial({color:0xc99068,roughness:.86}),wood=new THREE.MeshStandardMaterial({color:0x78502f,roughness:.92}),metal=new THREE.MeshStandardMaterial({color:0x7c8a8b,roughness:.72,metalness:.28});
 const hand=new THREE.Group();rig.add(hand);
 const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.066,.30,4,7),skin);arm.position.set(.01,-.15,.04);arm.rotation.set(-.2,0,-.2);hand.add(arm);
 const palm=new THREE.Mesh(new THREE.SphereGeometry(.105,10,8),light);palm.scale.set(1.08,.72,1.28);palm.position.set(-.008,.035,-.15);hand.add(palm);
 const lens=[.092,.112,.105,.084];for(let i=0;i<4;i++){const f=new THREE.Mesh(new THREE.CapsuleGeometry(.018,lens[i],3,5),light);f.position.set(-.078+i*.051,.065,-.245-lens[i]*.34);f.rotation.x=-.18;f.rotation.z=(1.5-i)*.055;hand.add(f);}
 const thumb=new THREE.Mesh(new THREE.CapsuleGeometry(.022,.082,3,5),skin);thumb.position.set(-.137,.02,-.16);thumb.rotation.set(-.2,.15,-.76);hand.add(thumb);
 const shovel=new THREE.Group();shovel.position.set(-.01,.06,-.11);shovel.visible=false;rig.add(shovel);
 const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.012,.017,.52,8),wood);shaft.position.set(.015,.13,-.23);shaft.rotation.set(.32,0,-.19);shovel.add(shaft);
 const grip=new THREE.Mesh(new THREE.CapsuleGeometry(.024,.10,3,6),wood);grip.position.set(-.025,-.12,-.05);grip.rotation.z=Math.PI/2;shovel.add(grip);
 const blade=new THREE.Mesh(new THREE.SphereGeometry(.105,9,5),metal);blade.scale.set(.70,.95,.17);blade.position.set(.04,.39,-.40);blade.rotation.set(.36,0,-.12);shovel.add(blade);
 const rim=new THREE.Mesh(new THREE.BoxGeometry(.13,.018,.035),metal);rim.position.set(.04,.30,-.40);rim.rotation.z=-.12;shovel.add(rim);
 const held=new THREE.Mesh(new THREE.IcosahedronGeometry(cellSize*.42,0),new THREE.MeshStandardMaterial({color:0xe6bf68,roughness:.78,emissive:0x593d0d,emissiveIntensity:.22}));held.position.set(-.005,.13,-.26);held.visible=false;hand.add(held);
 rig.traverse(o=>{if(!o.isMesh)return;o.renderOrder=1000;o.material.depthTest=false;o.material.depthWrite=false;});
 return {rig,hand,shovel,held,heldGrain:held,toolLevel:0,animation:1,setToolLevel(v){this.toolLevel=v?1:0;hand.visible=true;shovel.visible=this.toolLevel>0;},setHeldGrain(v){held.visible=!!v&&this.toolLevel===0;},playDig(){this.animation=0;},update(){this.animation=Math.min(1,this.animation+.14);const p=Math.sin(this.animation*Math.PI);rig.position.y=-.52-p*.10;rig.rotation.x=p*.22;rig.rotation.z=-p*.11;}};
}
function makeWaveLine(scene,z,phase,material){
 const points=[];for(let x=-44;x<=44;x+=1.5)points.push(new THREE.Vector3(x,.006,z+Math.sin(x*.12+phase)*.20+Math.sin(x*.035+phase*2)*.11));
 const curve=new THREE.CatmullRomCurve3(points),mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,72,.026,4,false),material);scene.add(mesh);return mesh;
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
  signFace.position.set(0, 2.08, -0.31);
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
  label.position.set(0, 2.08, -0.3375);
  label.rotation.y = Math.PI;
  group.add(label);
  group.userData.labelVisible = Boolean(labelTexture.image && labelTexture.image.width > 0);
  group.userData.label = label;
  group.userData.labelVisible = Boolean(labelTexture.image && labelTexture.image.width > 0);
  group.userData.label = label;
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


  const scene=new THREE.Scene();scene.background=new THREE.Color(0xa6cbd0);scene.fog=new THREE.Fog(0xa6cbd0,72,190);
  const skyTexture=makeSkyTexture(),skyDome=new THREE.Mesh(new THREE.SphereGeometry(205,32,20),new THREE.MeshBasicMaterial({map:skyTexture,side:THREE.BackSide,depthWrite:false,fog:false}));scene.add(skyDome);
  const camera=new THREE.PerspectiveCamera(70,1,.025,260);camera.rotation.order='YXZ';camera.position.set(0,1.65,-2.7);scene.add(camera);
  scene.add(new THREE.HemisphereLight(0xe5f5f0,0x98784e,1.45));const sun=new THREE.DirectionalLight(0xffe0ad,1.65);sun.position.set(-7,13,-5);scene.add(sun);
  const sandTexture=makeSandTexture(),beachMaterial=new THREE.MeshStandardMaterial({color:0xffffff,map:sandTexture,roughness:1,metalness:0});
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(90,38),beachMaterial);ground.rotation.x=-Math.PI/2;ground.position.set(0,-.012,-13);scene.add(ground);
  const wetSand=new THREE.Mesh(new THREE.PlaneGeometry(90,2.1),new THREE.MeshStandardMaterial({color:0xbca276,roughness:.93}));wetSand.rotation.x=-Math.PI/2;wetSand.position.set(0,-.004,5.1);scene.add(wetSand);
  const waterMaterial=new THREE.MeshStandardMaterial({color:0x4d929b,roughness:.25,metalness:.055}),water=new THREE.Mesh(new THREE.PlaneGeometry(180,160),waterMaterial);water.rotation.x=-Math.PI/2;water.position.set(0,-.018,86);scene.add(water);
  const foamMaterialA=new THREE.MeshBasicMaterial({color:0xd5e7d5,transparent:true,opacity:.62}),foamMaterialB=new THREE.MeshBasicMaterial({color:0xe9e6cc,transparent:true,opacity:.36});
  const foamLines=[makeWaveLine(scene,6.15,.2,foamMaterialA),makeWaveLine(scene,7.7,1.4,foamMaterialB),makeWaveLine(scene,9.5,2.8,foamMaterialB)],initialWaveZ=foamLines.map(line=>line.position.z);
  const grainRadius=cellSize*.34,duneGeometry=new THREE.IcosahedronGeometry(grainRadius,0),duneMaterial=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.98,metalness:0});
  let grainCapacity=1,grains=new THREE.InstancedMesh(duneGeometry,duneMaterial,grainCapacity),voxelToInstance=null,instanceToVoxel=null,lastSyncCells=0;
  const matrixScratch=new THREE.Matrix4(),colorScratch=new THREE.Color();grains.count=0;grains.instanceMatrix.setUsage(THREE.DynamicDrawUsage);grains.frustumCulled=false;scene.add(grains);
  const buyer=addBuyerStation(scene,-2.45,3.0),viewModel=createFirstPersonHands(camera,cellSize),dummy=new THREE.Object3D(),color=new THREE.Color(),direction=new THREE.Vector3(),sample=new THREE.Vector3();
  let waveClock=0,digMarker=null,digMarkerTime=0;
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


  function isSurfaceGrain(cells,index){
    if(cells[index]===0)return false;
    const x=index%width,layer=Math.floor(index/width),z=layer%depth,y=Math.floor(layer/depth),plane=width*depth;
    if(x===0||x===width-1||z===0||z===depth-1||y===height-1)return true;
    return cells[index-1]===0||cells[index+1]===0
      ||cells[index-width]===0||cells[index+width]===0
      ||cells[index-plane]===0||cells[index+plane]===0;
  }

  function ensureGrainCapacity(required){
    if(required<=grainCapacity)return;
    const next=Math.min(width*height*depth,Math.max(required,Math.ceil(required*1.12)));
    scene.remove(grains);grains.dispose?.();grainCapacity=next;
    grains=new THREE.InstancedMesh(duneGeometry,duneMaterial,grainCapacity);
    grains.instanceMatrix.setUsage(THREE.DynamicDrawUsage);grains.frustumCulled=false;scene.add(grains);
    instanceToVoxel=new Uint32Array(grainCapacity);
  }
  function setGrainInstance(instance,index){
    const x=index%width,layer=Math.floor(index/width),z=layer%depth,y=Math.floor(layer/depth),p=worldPosition(x,y,z),hash=grainHash(x,y,z),size=.70+((hash>>>8)&31)/125;
    dummy.position.set(p.x+((((hash>>>3)&31)/31)-.5)*cellSize*.30,p.y+(((hash>>>21)&7)/7)*cellSize*.055,p.z+((((hash>>>13)&31)/31)-.5)*cellSize*.30);
    dummy.rotation.set(((hash&255)/255)*.9,(((hash>>>16)&255)/255)*Math.PI*2,(((hash>>>24)&127)/127)*.9);
    dummy.scale.setScalar(size);dummy.updateMatrix();grains.setMatrixAt(instance,dummy.matrix);
    color.setHSL(.085+((hash>>>4)&63)/2600,.63+((hash>>>28)&7)/40,.43+((hash>>>20)&31)/260);grains.setColorAt(instance,color);
  }
  function rebuildGrains(cells){
    // Blood retains every occupied cell; only exposed grains reach the GPU.
    let visibleCount=0;
    for(let index=0;index<cells.length;index++)if(isSurfaceGrain(cells,index))visibleCount++;
    ensureGrainCapacity(Math.max(1,visibleCount));
    voxelToInstance=new Int32Array(cells.length);voxelToInstance.fill(-1);
    if(!instanceToVoxel||instanceToVoxel.length<grainCapacity)instanceToVoxel=new Uint32Array(grainCapacity);
    let instance=0;
    for(let index=0;index<cells.length;index++){
      if(!isSurfaceGrain(cells,index))continue;
      setGrainInstance(instance,index);voxelToInstance[index]=instance;instanceToVoxel[instance]=index;instance++;
    }
    grains.count=instance;grains.instanceMatrix.needsUpdate=true;if(grains.instanceColor)grains.instanceColor.needsUpdate=true;
    grains.computeBoundingSphere();lastSyncCells=cells.length;return instance;
  }
  function syncGrainRegion(cells,cx,cz,radius){
    if(!voxelToInstance||cells.length!==voxelToInstance.length)return rebuildGrains(cells);
    const x0=Math.max(0,cx-radius),z0=Math.max(0,cz-radius),x1=Math.min(width-1,cx+radius),z1=Math.min(depth-1,cz+radius);
    let visited=0;const removals=[],additions=[];
    // Snapshot local visibility changes before swap-deleting instance slots.
    for(let y=0;y<height;y++)for(let z=z0;z<=z1;z++){
      const row=(y*depth+z)*width;
      for(let x=x0;x<=x1;x++){
        const cell=row+x;visited++;
        const visible=isSurfaceGrain(cells,cell),instance=voxelToInstance[cell];
        if(!visible&&instance>=0)removals.push(cell);
        else if(visible&&instance<0)additions.push(cell);
      }
    }
    for(const cell of removals){
      const instance=voxelToInstance[cell];if(instance<0)continue;
      const last=grains.count-1,lastCell=instanceToVoxel[last];
      if(instance!==last){
        grains.getMatrixAt(last,matrixScratch);grains.setMatrixAt(instance,matrixScratch);
        grains.getColorAt(last,colorScratch);grains.setColorAt(instance,colorScratch);
        instanceToVoxel[instance]=lastCell;voxelToInstance[lastCell]=instance;
      }
      voxelToInstance[cell]=-1;instanceToVoxel[last]=0;grains.count=last;
    }
    for(const cell of additions){
      if(voxelToInstance[cell]>=0||!isSurfaceGrain(cells,cell))continue;
      const instance=grains.count;
      if(instance>=grainCapacity)return rebuildGrains(cells);
      setGrainInstance(instance,cell);voxelToInstance[cell]=instance;instanceToVoxel[instance]=cell;grains.count=instance+1;
    }
    grains.instanceMatrix.needsUpdate=true;if(grains.instanceColor)grains.instanceColor.needsUpdate=true;
    lastSyncCells=visited;
    return {count:grains.count,visited};
  }
  function setView(view) {
    camera.position.set(view.x, view.floorY + 1.65, view.z);
    camera.rotation.set(clamp(view.pitch, -1.05, 0.55), Math.PI + view.yaw, 0, 'YXZ');
    camera.updateMatrixWorld();
  }

  function findDigTarget(cells, maxDistance = 5.8) {
    camera.updateMatrixWorld();
    camera.getWorldDirection(direction);
    const step = cellSize * 0.34;
    for (let distance = 0.12; distance <= maxDistance; distance += step) {
      sample.copy(direction).multiplyScalar(distance).add(camera.position);
      const x = Math.floor(sample.x / cellSize + width * 0.5);
      const y = Math.floor(sample.y / cellSize);
      const z = Math.floor(sample.z / cellSize + depth * 0.5);
      if (x < 0 || x >= width || y < 0 || y >= height || z < 0 || z >= depth) continue;
      const index = (y * depth + z) * width + x;
      if (cells[index] !== 0 && isSurfaceGrain(cells,index)) {
        // The grid cell is only a broad-phase hit. Confirm the camera ray
        // intersects the actual low-poly grain rendered at this cell.
        const hash = grainHash(x, y, z);
        const size = 0.70 + ((hash >>> 8) & 31) / 125;
        const pos = worldPosition(x, y, z);
        const centerX = pos.x + ((((hash >>> 3) & 31) / 31) - 0.5) * cellSize * 0.30;
        const centerY = pos.y + (((hash >>> 21) & 7) / 7) * cellSize * 0.055;
        const centerZ = pos.z + ((((hash >>> 13) & 31) / 31) - 0.5) * cellSize * 0.30;
        const toX = centerX - camera.position.x;
        const toY = centerY - camera.position.y;
        const toZ = centerZ - camera.position.z;
        const along = toX * direction.x + toY * direction.y + toZ * direction.z;
        if (along <= 0 || along > maxDistance) continue;
        const perpendicularX = toX - direction.x * along;
        const perpendicularY = toY - direction.y * along;
        const perpendicularZ = toZ - direction.z * along;
        const radius = grainRadius * size * 0.78;
        if (perpendicularX * perpendicularX + perpendicularY * perpendicularY + perpendicularZ * perpendicularZ <= radius * radius) {
          return { x, y, z, distance: Math.max(0, along - radius) };
        }
      }
    }
    return null;
  }


  function playDigAnimation(){viewModel.playDig();}
  function showDigMarker(target){
    if(digMarker){scene.remove(digMarker);digMarker.geometry.dispose();digMarker.material.dispose();}
    const material=new THREE.MeshBasicMaterial({color:0xffe4a1,transparent:true,opacity:.95,depthWrite:false});digMarker=new THREE.Mesh(new THREE.TorusGeometry(cellSize*.55,cellSize*.055,5,18),material);
    const p=worldPosition(target.x,target.y,target.z);digMarker.position.set(p.x,p.y+cellSize*.18,p.z);digMarker.rotation.x=Math.PI/2;digMarker.renderOrder=999;scene.add(digMarker);digMarkerTime=.32;
  }
  function render(deltaSeconds=1/60){
    waveClock+=deltaSeconds;foamLines.forEach((line,i)=>{line.position.z=initialWaveZ[i]+Math.sin(waveClock*.75+i*1.4)*.22;});viewModel.update();
    if(digMarker){digMarkerTime-=deltaSeconds;digMarker.material.opacity=Math.max(0,digMarkerTime/.32);digMarker.scale.setScalar(1+(.32-Math.max(0,digMarkerTime))*1.5);if(digMarkerTime<=0){scene.remove(digMarker);digMarker.geometry.dispose();digMarker.material.dispose();digMarker=null;}}
    renderer.render(scene,camera);
  }
  function getRenderStats(){
    const gl=renderer.getContext();return {backend:'WebGL',version:gl.getParameter(gl.VERSION),grainInstances:grains.count,lastSyncCells,materialUsesMissingVertexColors:duneMaterial.vertexColors,firstGrainColor:grains.instanceColor?Array.from(grains.instanceColor.array.slice(0,3)):null,
      firstPersonHandVisible:viewModel.hand.visible,firstPersonShovelVisible:viewModel.shovel.visible,heldGrainVisible:viewModel.heldGrain.visible,heldGrainScale:viewModel.heldGrain.scale.x,viewModelScale:viewModel.rig.scale.x,oceanSurfaceVisible:water.parent===scene,shorelineVisible:foamLines.every(l=>l.parent===scene),beachTextureVisible:Boolean(ground.material.map),viewModelAttached:camera.children.includes(viewModel.rig),buyerLabelVisible:Boolean(buyer.userData.labelVisible),buyerPosition:{x:buyer.position.x,z:buyer.position.z},drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,canvasWidth:renderer.domElement.width,canvasHeight:renderer.domElement.height};
  }
  function dispose() {
    renderer.dispose();
    duneGeometry.dispose();
    duneMaterial.dispose();
    ground.geometry.dispose();
    ground.material.dispose(); sandTexture.dispose(); skyDome.geometry.dispose(); skyDome.material.dispose(); skyTexture.dispose();
    wetSand.geometry.dispose(); wetSand.material.dispose();
    foamLines.forEach(line => { scene.remove(line); line.geometry.dispose(); line.material.dispose(); }); foamMaterialA.dispose(); foamMaterialB.dispose();
    viewModel.rig.traverse(object => { if(object.isMesh){object.geometry.dispose();if(Array.isArray(object.material))object.material.forEach(m=>m.dispose());else object.material.dispose();} });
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
    syncGrainRegion,
    findDigTarget,
    playDigAnimation,
    showDigMarker,
    setToolLevel: level => viewModel.setToolLevel(level),
    setHeldGrain: visible => viewModel.setHeldGrain(visible),
    dispose,
    get grainCount() { return grains.count; },
    getRenderStats,
    get camera() { return camera; },
  };
}
