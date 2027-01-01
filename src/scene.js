import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

/**
 * Generates high-resolution (1024x1024) serpentine louver-fin & flat-tube textures
 * matching the real ARMCO/ASCO radiator & condenser photography.
 */
function createRealisticCoreTextures({
  orientation = 'vertical',
  bg = '#1e293b',
  finLight = '#e2e8f0',
  finShadow = '#64748b',
  tubeColor = '#f8fafc',
  tubeCount = 46,
  finWaveCount = 150,
} = {}) {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  const b = document.createElement('canvas');
  b.width = size;
  b.height = size;
  const bctx = b.getContext('2d');

  const r = document.createElement('canvas');
  r.width = size;
  r.height = size;
  const rctx = r.getContext('2d');

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#202020';
  bctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#c8c8c8';
  rctx.fillRect(0, 0, size, size);

  if (orientation === 'vertical') {
    // Radiator style: dense vertical tubes + corrugated horizontal fins
    const colW = size / tubeCount;
    const rowH = size / finWaveCount;

    for (let row = 0; row < finWaveCount; row++) {
      const y = row * rowH;
      const isPeak = row % 2 === 0;
      ctx.fillStyle = isPeak ? finLight : finShadow;
      ctx.fillRect(0, y, size, Math.max(1.5, rowH * 0.65));

      bctx.fillStyle = isPeak ? '#b5b5b5' : '#3a3a3a';
      bctx.fillRect(0, y, size, Math.max(1.5, rowH * 0.65));
    }

    for (let col = 0; col < tubeCount; col++) {
      const x = col * colW;
      const tw = Math.max(2.2, colW * 0.32);

      // Subtle dark seam beside each tube for 3D depth
      ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
      ctx.fillRect(x - 1.2, 0, tw + 2.4, size);

      const grad = ctx.createLinearGradient(x, 0, x + tw, 0);
      grad.addColorStop(0, '#94a3b8');
      grad.addColorStop(0.45, tubeColor);
      grad.addColorStop(1, '#cbd5e1');
      ctx.fillStyle = grad;
      ctx.fillRect(x, 0, tw, size);

      bctx.fillStyle = '#ffffff';
      bctx.fillRect(x, 0, tw, size);
      rctx.fillStyle = '#484848';
      rctx.fillRect(x, 0, tw, size);
    }
  } else {
    // Condenser / Intercooler / Heater style: horizontal flat tubes + vertical serpentine fins
    const rowH = size / tubeCount;
    const colW = size / finWaveCount;

    for (let col = 0; col < finWaveCount; col++) {
      const x = col * colW;
      const isPeak = col % 2 === 0;
      ctx.fillStyle = isPeak ? finLight : finShadow;
      ctx.fillRect(x, 0, Math.max(1.5, colW * 0.62), size);

      bctx.fillStyle = isPeak ? '#b8b8b8' : '#303030';
      bctx.fillRect(x, 0, Math.max(1.5, colW * 0.62), size);
    }

    for (let row = 0; row < tubeCount; row++) {
      const y = row * rowH;
      const th = Math.max(3, rowH * 0.38);

      ctx.fillStyle = 'rgba(10, 18, 32, 0.52)';
      ctx.fillRect(0, y - 1.5, size, th + 3);

      const grad = ctx.createLinearGradient(0, y, 0, y + th);
      grad.addColorStop(0, '#94a3b8');
      grad.addColorStop(0.4, tubeColor);
      grad.addColorStop(1, '#64748b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, y, size, th);

      bctx.fillStyle = '#ffffff';
      bctx.fillRect(0, y, size, th);
      rctx.fillStyle = '#454545';
      rctx.fillRect(0, y, size, th);
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(r);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap, roughnessMap };
}

/**
 * When served over http/https (e.g. GitHub Pages or local dev server),
 * crops the actual metallic fin-and-tube core directly from the real ASCO product JPG
 * and applies it onto the 3D material. Safely skips on file:// to prevent CORS taint errors.
 */
function enhanceWithRealProductPhoto(imageUrl, cropFrac, material) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') return;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    try {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');
      const sx = img.width * cropFrac.x;
      const sy = img.height * cropFrac.y;
      const sw = img.width * cropFrac.w;
      const sh = img.height * cropFrac.h;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 512, 512);
      const tex = new THREE.CanvasTexture(c);
      tex.anisotropy = 8;
      tex.colorSpace = THREE.SRGBColorSpace;
      material.map = tex;
      material.needsUpdate = true;
    } catch {}
  };
  img.src = imageUrl;
}

/**
 * Generates an authentic PA66-GF30 molded glass-filled nylon texture for tanks & fan shroud.
 */
function createMoldedNylonTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#181e29';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const v = 18 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgb(${v},${v + 3},${v + 8})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

/**
 * Generates a subtle brushed aluminum texture for headers, drier, and end-plates.
 */
function createBrushedMetalTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d1d5db';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    const v = 195 + Math.floor(Math.random() * 42);
    ctx.fillStyle = `rgb(${v},${v + 3},${v + 7})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Generates an embossed ASCO OEM specification label plate for the radiator tank.
 */
function createAscoOemPlateTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 112;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#071225';
  ctx.fillRect(0, 0, 512, 112);

  ctx.strokeStyle = '#e5b85c';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 104);

  // 3 slanted signature stripes
  ctx.fillStyle = '#c7753e';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    const ox = 28 + i * 16;
    ctx.moveTo(ox, 86);
    ctx.lineTo(ox + 10, 86);
    ctx.lineTo(ox + 26, 26);
    ctx.lineTo(ox + 16, 26);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 40px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('ASCO', 84, 48);

  ctx.fillStyle = '#e5b85c';
  ctx.font = 'bold 17px monospace';
  ctx.fillText('OEM THERMAL • PRESSURE TESTED', 84, 82);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a crisp HTML/SVG overlay container on top of the Three.js canvas
 * for real ASCO product photography callout cards.
 */
function createPhotoCalloutOverlay(canvasParent, calloutSpecs) {
  const layer = document.createElement('div');
  layer.className = 'absolute inset-0 pointer-events-none overflow-hidden z-[5]';

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'absolute inset-0 w-full h-full pointer-events-none');
  layer.appendChild(svg);

  const items = calloutSpecs.map((spec) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('stroke', spec.strokeColor);
    line.setAttribute('stroke-width', '1.6');
    line.setAttribute('stroke-dasharray', '4 3');
    line.setAttribute('stroke-linecap', 'round');
    svg.appendChild(line);

    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('r', '4');
    dot.setAttribute('fill', spec.strokeColor);
    dot.setAttribute('stroke', '#020617');
    dot.setAttribute('stroke-width', '1.5');
    svg.appendChild(dot);

    const card = document.createElement('div');
    card.title = `${spec.title} (${spec.code})`;
    card.className =
      'absolute top-0 left-0 w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] rounded-2xl bg-white/95 p-1 shadow-lg shadow-black/40 border-2 transition-opacity duration-150 will-change-transform flex items-center justify-center overflow-hidden';
    card.style.borderColor = spec.strokeColor;
    card.style.transform = 'translate(-9999px, -9999px)';
    card.innerHTML = `<img src="${spec.imageUrl}" alt="${spec.title}" class="w-full h-full object-contain rounded-xl" />`;
    layer.appendChild(card);

    return { ...spec, card, line, dot };
  });

  canvasParent.appendChild(layer);
  return { layer, items };
}

/**
 * Helper: builds an authentic curved scimitar-blade electric cooling fan rotor
 * matching the real fan assembly in armco-1.jpg.
 */
function createRealisticSweptFanRotor(radius, blades, matBlade, matHub, matAccent) {
  const rotor = new THREE.Group();

  // Central electric motor cap with cooling vents
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.28, radius * 0.3, 0.12, 28),
    matHub
  );
  hub.rotation.x = Math.PI / 2;
  rotor.add(hub);

  const motorRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.2, 0.015, 8, 24),
    matAccent
  );
  motorRing.position.z = -0.06;
  rotor.add(motorRing);

  // Dynamic outer shroud balance ring attached to blade tips
  const tipRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.94, 0.024, 10, 40),
    matBlade
  );
  rotor.add(tipRing);

  // Curved scimitar blade ExtrudeGeometry
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(radius * 0.26, -0.04);
  bladeShape.quadraticCurveTo(radius * 0.58, -0.13, radius * 0.92, -0.03);
  bladeShape.lineTo(radius * 0.92, 0.09);
  bladeShape.quadraticCurveTo(radius * 0.56, 0.03, radius * 0.26, 0.06);
  bladeShape.closePath();

  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
    depth: 0.018,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.005,
    bevelThickness: 0.005,
  });

  for (let i = 0; i < blades; i++) {
    const ang = (i / blades) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.rotation.z = ang;
    const blade = new THREE.Mesh(bladeGeo, matBlade);
    blade.rotation.x = 0.44;
    blade.position.z = -0.01;
    pivot.add(blade);
    rotor.add(pivot);
  }

  return rotor;
}

/**
 * Helper: builds a crimped aluminum header strip with characteristic serrated teeth
 * along the tank seam (matching armco-18.jpg).
 */
function createCrimpedHeaderPlate(width, depth, teethCount, matAlu) {
  const group = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(width, 0.055, depth), matAlu);
  group.add(basePlate);

  const toothGeo = new THREE.BoxGeometry(0.055, 0.06, 0.024);
  const step = (width - 0.14) / teethCount;
  for (let i = 0; i < teethCount; i++) {
    const x = -(width - 0.14) / 2 + i * step;
    const tFront = new THREE.Mesh(toothGeo, matAlu);
    tFront.position.set(x, 0.02, depth / 2 + 0.006);
    group.add(tFront);

    const tBack = new THREE.Mesh(toothGeo, matAlu);
    tBack.position.set(x, 0.02, -(depth / 2 + 0.006));
    group.add(tBack);
  }
  return group;
}

/**
 * Initializes the photorealistic Three.js scroll-driven ASCO Car Radiator
 * & Automotive Cooling System Assembly, faithfully modeled after the real product photos.
 */
export function initAssemblyScene({ canvas, onProgressChange }) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;

  const scene = new THREE.Scene();

  // Studio PBR Environment Reflections (essential for realistic aluminum sheen)
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.95;

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(4.8, 2.35, 6.75);
  camera.lookAt(0, 0.05, 0);

  // Studio Three-Point + ASCO Gold/Steel Rim Lighting
  const hemiLight = new THREE.HemisphereLight(0xf1f5f9, 0x0b1528, 1.35);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.65);
  keyLight.position.set(6, 10, 8);
  scene.add(keyLight);

  const blueRimLight = new THREE.DirectionalLight(0x38bdf8, 1.9);
  blueRimLight.position.set(-7, 4, -6);
  scene.add(blueRimLight);

  const goldFillLight = new THREE.PointLight(0xe5b85c, 2.6, 22);
  goldFillLight.position.set(4.5, -2.5, 4.5);
  scene.add(goldFillLight);

  const assemblyRoot = new THREE.Group();
  scene.add(assemblyRoot);

  // High-resolution procedural textures modeled directly from product photos
  const brushedTex = createBrushedMetalTexture();
  const nylonTex = createMoldedNylonTexture();

  const radTex = createRealisticCoreTextures({
    orientation: 'vertical',
    bg: '#1e293b',
    finLight: '#e2e8f0',
    finShadow: '#64748b',
    tubeColor: '#ffffff',
    tubeCount: 44,
    finWaveCount: 150,
  });

  const condTex = createRealisticCoreTextures({
    orientation: 'horizontal',
    bg: '#0f172a',
    finLight: '#cbd5e1',
    finShadow: '#334155',
    tubeColor: '#f1f5f9',
    tubeCount: 38,
    finWaveCount: 130,
  });

  const icTex = createRealisticCoreTextures({
    orientation: 'horizontal',
    bg: '#0b1220',
    finLight: '#94a3b8',
    finShadow: '#1e293b',
    tubeColor: '#f8fafc',
    tubeCount: 9,
    finWaveCount: 95,
  });

  const heaterTex = createRealisticCoreTextures({
    orientation: 'horizontal',
    bg: '#111827',
    finLight: '#cbd5e1',
    finShadow: '#334155',
    tubeColor: '#f8fafc',
    tubeCount: 22,
    finWaveCount: 95,
  });

  // Realistic PBR Materials
  const matRadCore = new THREE.MeshStandardMaterial({
    color: 0xeaf0f6,
    map: radTex.map,
    bumpMap: radTex.bumpMap,
    bumpScale: 0.04,
    roughnessMap: radTex.roughnessMap,
    metalness: 0.88,
    roughness: 0.32,
  });
  const matCondCore = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    map: condTex.map,
    bumpMap: condTex.bumpMap,
    bumpScale: 0.032,
    roughnessMap: condTex.roughnessMap,
    metalness: 0.9,
    roughness: 0.28,
  });
  const matICCore = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    map: icTex.map,
    bumpMap: icTex.bumpMap,
    bumpScale: 0.048,
    roughnessMap: icTex.roughnessMap,
    metalness: 0.92,
    roughness: 0.24,
  });
  const matHeaterCore = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    map: heaterTex.map,
    bumpMap: heaterTex.bumpMap,
    bumpScale: 0.035,
    metalness: 0.88,
    roughness: 0.3,
  });

  // Apply real photographed fin-and-tube textures when running on http/https
  enhanceWithRealProductPhoto('./assets/products/armco/armco-18.jpg', { x: 0.2, y: 0.32, w: 0.6, h: 0.4 }, matRadCore);
  enhanceWithRealProductPhoto('./assets/products/armco/armco-34.jpg', { x: 0.18, y: 0.25, w: 0.64, h: 0.42 }, matCondCore);
  enhanceWithRealProductPhoto('./assets/products/armco/armco-39.jpg', { x: 0.24, y: 0.44, w: 0.52, h: 0.1 }, matICCore);
  enhanceWithRealProductPhoto('./assets/products/armco/armco-45.jpg', { x: 0.2, y: 0.32, w: 0.48, h: 0.32 }, matHeaterCore);
  const matBrushedAlu = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    map: brushedTex,
    metalness: 0.92,
    roughness: 0.22,
  });
  const matNylonPA66 = new THREE.MeshStandardMaterial({
    color: 0x181e29,
    map: nylonTex,
    bumpMap: nylonTex,
    bumpScale: 0.012,
    metalness: 0.14,
    roughness: 0.52,
  });
  const matRubberPad = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.06,
    roughness: 0.88,
  });
  const matNavyAccent = new THREE.MeshStandardMaterial({
    color: 0x162844,
    metalness: 0.7,
    roughness: 0.28,
  });
  const matGoldAccent = new THREE.MeshStandardMaterial({
    color: 0xe5b85c,
    metalness: 0.86,
    roughness: 0.24,
  });
  const matBrass = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.88,
    roughness: 0.22,
  });
  const matDarkBore = new THREE.MeshStandardMaterial({
    color: 0x020617,
    metalness: 0.2,
    roughness: 0.9,
  });

  // Floor Hologram Rings
  const ring1 = new THREE.Mesh(
    new THREE.RingGeometry(2.35, 2.41, 72),
    new THREE.MeshBasicMaterial({ color: 0xe5b85c, side: THREE.DoubleSide, transparent: true, opacity: 0.4 })
  );
  ring1.rotation.x = -Math.PI / 2;
  ring1.position.y = -1.78;
  assemblyRoot.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.RingGeometry(2.9, 2.94, 72),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.28 })
  );
  ring2.rotation.x = -Math.PI / 2;
  ring2.position.y = -1.79;
  assemblyRoot.add(ring2);

  // ==========================================================
  // 1. ALUMINUM RADIATOR CORE (modeled after armco-18.jpg)
  // ==========================================================
  const coreGroup = new THREE.Group();
  const mainCore = new THREE.Mesh(new THREE.BoxGeometry(3.16, 1.82, 0.24), matRadCore);
  coreGroup.add(mainCore);

  // Brushed aluminum side channel plates
  [-1.61, 1.61].forEach((x) => {
    const sideChannel = new THREE.Mesh(new THREE.BoxGeometry(0.065, 1.86, 0.28), matBrushedAlu);
    sideChannel.position.set(x, 0, 0);
    coreGroup.add(sideChannel);
  });

  // Characteristic serrated aluminum crimp headers (top & bottom)
  const topHeader = createCrimpedHeaderPlate(3.28, 0.3, 34, matBrushedAlu);
  topHeader.position.y = 0.935;
  coreGroup.add(topHeader);

  const botHeader = createCrimpedHeaderPlate(3.28, 0.3, 34, matBrushedAlu);
  botHeader.rotation.x = Math.PI;
  botHeader.position.y = -0.935;
  coreGroup.add(botHeader);

  assemblyRoot.add(coreGroup);

  // ==========================================================
  // 2. MOLDED PA66 RADIATOR TANKS, PINS, RUBBER FEET & NECKS (armco-18.jpg)
  // ==========================================================
  const tanksGroup = new THREE.Group();

  // Rounded Upper Tank Body (box + smooth curved cylinder top)
  const topTankBase = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.22, 0.34), matNylonPA66);
  topTankBase.position.set(0, 1.07, 0);
  tanksGroup.add(topTankBase);

  const topTankDome = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 3.3, 20), matNylonPA66);
  topTankDome.rotation.z = Math.PI / 2;
  topTankDome.position.set(0, 1.15, 0);
  tanksGroup.add(topTankDome);

  // Molded reinforcement ribs across upper tank
  for (let i = -5; i <= 5; i++) {
    if (Math.abs(i + 1) < 1) continue; // clear space for center hose neck
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.26, 0.37), matNylonPA66);
    rib.position.set(i * 0.28, 1.11, 0);
    tanksGroup.add(rib);
  }

  // Two vertical locating pins on top tank (exact feature from armco-18.jpg!)
  [-0.98, 0.98].forEach((x) => {
    const pinCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.08, 14), matNylonPA66);
    pinCollar.position.set(x, 1.29, 0);
    tanksGroup.add(pinCollar);

    const pinTip = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.16, 12), matNylonPA66);
    pinTip.position.set(x, 1.4, 0);
    tanksGroup.add(pinTip);
  });

  // Small overflow vent nipple on right end of top tank
  const ventNipple = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.18, 12), matNylonPA66);
  ventNipple.rotation.z = Math.PI / 2;
  ventNipple.position.set(1.72, 1.18, 0);
  tanksGroup.add(ventNipple);

  // Upper Coolant Inlet Neck (positioned left-of-center just like armco-18.jpg)
  const topInlet = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.34, 22), matNylonPA66);
  topInlet.rotation.x = Math.PI / 2.2;
  topInlet.position.set(-0.42, 1.16, 0.22);
  tanksGroup.add(topInlet);

  const topInletBore = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.36, 18), matDarkBore);
  topInletBore.rotation.x = Math.PI / 2.2;
  topInletBore.position.set(-0.42, 1.16, 0.22);
  tanksGroup.add(topInletBore);

  const topInletBead = new THREE.Mesh(new THREE.TorusGeometry(0.122, 0.018, 10, 22), matNylonPA66);
  topInletBead.position.set(-0.42, 1.18, 0.37);
  tanksGroup.add(topInletBead);

  // ASCO OEM Specification Plate on front face of upper tank
  const matBadge = new THREE.MeshStandardMaterial({
    map: createAscoOemPlateTexture(),
    metalness: 0.35,
    roughness: 0.28,
  });
  const badgePlate = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.22, 0.03), matBadge);
  badgePlate.position.set(0.42, 1.1, 0.18);
  tanksGroup.add(badgePlate);

  // Lower Tank Body
  const botTankBase = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.22, 0.34), matNylonPA66);
  botTankBase.position.set(0, -1.07, 0);
  tanksGroup.add(botTankBase);

  const botTankDome = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 3.3, 20), matNylonPA66);
  botTankDome.rotation.z = Math.PI / 2;
  botTankDome.position.set(0, -1.15, 0);
  tanksGroup.add(botTankDome);

  // Lower rubber isolator feet blocks (exact match to armco-18.jpg!)
  [-1.02, 1.02].forEach((x) => {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.15, 0.2), matRubberPad);
    foot.position.set(x, -1.32, 0);
    tanksGroup.add(foot);
  });

  // Lower Coolant Outlet Neck + Sensor Boss
  const botOutlet = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.36, 22), matNylonPA66);
  botOutlet.rotation.x = Math.PI / 4;
  botOutlet.position.set(-0.62, -1.26, 0.12);
  tanksGroup.add(botOutlet);

  const botOutletBore = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.38, 18), matDarkBore);
  botOutletBore.rotation.x = Math.PI / 4;
  botOutletBore.position.set(-0.62, -1.26, 0.12);
  tanksGroup.add(botOutletBore);

  const drainSensor = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.14, 14), matBrass);
  drainSensor.position.set(-0.18, -1.32, 0.04);
  tanksGroup.add(drainSensor);

  assemblyRoot.add(tanksGroup);

  // ==========================================================
  // 3. DUAL SWEPT-BLADE COOLING FAN SHROUD (modeled after armco-1.jpg)
  // ==========================================================
  const fanGroup = new THREE.Group();

  // Molded outer frame shroud
  const shroudTop = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.18, 0.18), matNylonPA66);
  shroudTop.position.set(0, 0.84, 0);
  fanGroup.add(shroudTop);

  const shroudBot = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.18, 0.18), matNylonPA66);
  shroudBot.position.set(0, -0.84, 0);
  fanGroup.add(shroudBot);

  [-1.56, 1.56].forEach((x) => {
    const sideStile = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.84, 0.22), matNylonPA66);
    sideStile.position.set(x, 0, 0);
    fanGroup.add(sideStile);
  });

  // Upper shroud panel with center air-gap cutout (exact detail from armco-1.jpg)
  [-0.86, 0.86].forEach((x) => {
    const upperBaffle = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.54, 0.06), matNylonPA66);
    upperBaffle.position.set(x, 0.52, 0.03);
    fanGroup.add(upperBaffle);
  });

  // Twin circular fan barrels + spider-web guard ribs + 7-blade swept rotors
  const fanRotors = [];
  [-0.76, 0.76].forEach((x, idx) => {
    const yCenter = -0.1;

    // Outer barrel ring
    const barrel = new THREE.Mesh(
      new THREE.TorusGeometry(0.69, 0.042, 12, 40),
      matNylonPA66
    );
    barrel.position.set(x, yCenter, 0);
    fanGroup.add(barrel);

    // 4 Diagonal protective spider-web guard ribs in front of blades
    for (let r = 0; r < 4; r++) {
      const ang = (r / 4) * Math.PI * 2 + 0.35;
      const strut = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.032, 0.032), matNylonPA66);
      strut.position.set(x, yCenter, -0.09);
      strut.rotation.z = ang;
      fanGroup.add(strut);
    }

    // Swept 7-blade rotor
    const rotor = createRealisticSweptFanRotor(0.64, 7, matNylonPA66, matBrushedAlu, matGoldAccent);
    rotor.position.set(x, yCenter, 0.01);
    fanGroup.add(rotor);
    fanRotors.push(rotor);

    // Motor rear housing
    const motorCap = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.14, 24), matNylonPA66);
    motorCap.rotation.x = Math.PI / 2;
    motorCap.position.set(x, yCenter, -0.08);
    fanGroup.add(motorCap);

    // Gold/Blue motor wire accents
    const wireDot = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 10), idx === 0 ? matGoldAccent : matNavyAccent);
    wireDot.rotation.x = Math.PI / 2;
    wireDot.position.set(x, yCenter, -0.08);
    fanGroup.add(wireDot);
  });

  // Curved wiring harness connecting both fan motors to upper-left connector (exact match to armco-1.jpg!)
  const harnessCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.18, 0.62, -0.1),
    new THREE.Vector3(-0.92, 0.35, -0.11),
    new THREE.Vector3(-0.76, -0.04, -0.12),
    new THREE.Vector3(0.02, 0.45, -0.11),
    new THREE.Vector3(0.76, -0.04, -0.12),
  ]);
  const harnessMesh = new THREE.Mesh(
    new THREE.TubeGeometry(harnessCurve, 32, 0.022, 8, false),
    matRubberPad
  );
  fanGroup.add(harnessMesh);

  // Electrical plug socket on top-left
  const plugSocket = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 0.09), matNylonPA66);
  plugSocket.position.set(-1.18, 0.66, -0.08);
  fanGroup.add(plugSocket);

  assemblyRoot.add(fanGroup);

  // ==========================================================
  // 4. MICROCHANNEL A/C CONDENSER + DRIER + BENT LINE (modeled after armco-34.jpg)
  // ==========================================================
  const condenserGroup = new THREE.Group();

  const condCore = new THREE.Mesh(new THREE.BoxGeometry(2.86, 1.54, 0.11), matCondCore);
  condenserGroup.add(condCore);

  // Vertical extruded aluminum side header manifolds
  [-1.47, 1.47].forEach((x) => {
    const manifold = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 1.62, 20), matBrushedAlu);
    manifold.position.set(x, 0, 0);
    condenserGroup.add(manifold);
  });

  // Right-side cylindrical Receiver-Drier with twin mounting straps
  const drier = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 1.18, 24), matBrushedAlu);
  drier.position.set(1.68, -0.08, 0.02);
  condenserGroup.add(drier);

  const drierCap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.07, 24), matNavyAccent);
  drierCap.position.set(1.68, 0.52, 0.02);
  condenserGroup.add(drierCap);

  [-0.45, 0.32].forEach((y) => {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.075, 0.14), matBrushedAlu);
    strap.position.set(1.56, y, 0.02);
    condenserGroup.add(strap);
  });

  // Left-side curved refrigerant line & block fitting (exact match to armco-34.jpg!)
  const refLineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.47, -0.68, 0),
    new THREE.Vector3(-1.72, -0.68, 0.02),
    new THREE.Vector3(-1.72, 0.18, 0.02),
    new THREE.Vector3(-1.82, 0.32, 0.04),
  ]);
  const refLine = new THREE.Mesh(
    new THREE.TubeGeometry(refLineCurve, 28, 0.028, 10, false),
    matBrushedAlu
  );
  condenserGroup.add(refLine);

  const blockFitting = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.12), matBrushedAlu);
  blockFitting.position.set(-1.78, 0.35, 0.04);
  condenserGroup.add(blockFitting);

  // Mounting brackets on sides
  [-0.45, 0.55].forEach((y, i) => {
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.06), matBrushedAlu);
    br.position.set(i === 0 ? -1.58 : 1.58, y, 0);
    condenserGroup.add(br);
  });

  assemblyRoot.add(condenserGroup);

  // ==========================================================
  // 5. TURBO INTERCOOLER WITH BOLT EARS (modeled after armco-39.jpg)
  // ==========================================================
  const intercoolerGroup = new THREE.Group();

  const icCore = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.44, 0.28), matICCore);
  intercoolerGroup.add(icCore);

  // Top & Bottom aluminum frame plates
  [-0.23, 0.23].forEach((y) => {
    const icPlate = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.04, 0.3), matBrushedAlu);
    icPlate.position.y = y;
    intercoolerGroup.add(icPlate);
  });

  // Left & Right tapered black PA66 end tanks with mounting bolt ears & angled boost ports
  [-1.34, 1.34].forEach((x) => {
    const dir = x > 0 ? 1 : -1;
    const endTank = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.48, 0.3), matNylonPA66);
    endTank.position.set(x, 0, 0);
    intercoolerGroup.add(endTank);

    // Top & bottom mounting bolt ears (exact detail from armco-39.jpg!)
    [-0.31, 0.31].forEach((ey) => {
      const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 16), matNylonPA66);
      ear.rotation.x = Math.PI / 2;
      ear.position.set(x + dir * 0.03, ey, 0);
      intercoolerGroup.add(ear);

      const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.07, 12), matDarkBore);
      hole.rotation.x = Math.PI / 2;
      hole.position.set(x + dir * 0.03, ey, 0);
      intercoolerGroup.add(hole);
    });

    // Angled boost pipe neck
    const boostNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.125, 0.34, 20), matNylonPA66);
    boostNeck.rotation.z = dir * (Math.PI / 2.3);
    boostNeck.position.set(x + dir * 0.25, dir < 0 ? -0.05 : 0.02, 0);
    intercoolerGroup.add(boostNeck);

    const boostBore = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.36, 16), matDarkBore);
    boostBore.rotation.z = dir * (Math.PI / 2.3);
    boostBore.position.copy(boostNeck.position);
    intercoolerGroup.add(boostBore);
  });

  assemblyRoot.add(intercoolerGroup);

  // ==========================================================
  // 6. HEATER CORE WITH TWIN BENT S-PIPES (modeled after armco-45.jpg)
  // ==========================================================
  const heaterGroup = new THREE.Group();

  const hCore = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.62, 0.16), matHeaterCore);
  heaterGroup.add(hCore);

  // Left & Right brushed aluminum end headers
  [-0.49, 0.49].forEach((x) => {
    const hCap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.66, 0.19), matBrushedAlu);
    hCap.position.set(x, 0, 0);
    heaterGroup.add(hCap);
  });

  // Top & Bottom aluminum frame rails
  [-0.32, 0.32].forEach((y) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.04, 0.18), matBrushedAlu);
    rail.position.set(0, y, 0);
    heaterGroup.add(rail);
  });

  // Twin authentic S-bent coolant tubes exiting the right header (armco-45.jpg!)
  [
    [
      new THREE.Vector3(0.52, 0.18, 0.02),
      new THREE.Vector3(0.7, 0.18, 0.02),
      new THREE.Vector3(0.76, 0.07, 0.02),
      new THREE.Vector3(0.92, 0.07, 0.02),
    ],
    [
      new THREE.Vector3(0.52, -0.14, -0.02),
      new THREE.Vector3(0.7, -0.14, -0.02),
      new THREE.Vector3(0.76, -0.04, -0.02),
      new THREE.Vector3(0.9, -0.04, -0.02),
    ],
  ].forEach((pts) => {
    const curve = new THREE.CatmullRomCurve3(pts);
    const pipe = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.036, 12, false), matBrushedAlu);
    heaterGroup.add(pipe);

    const endTip = pts[pts.length - 1];
    const flare = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.012, 8, 16), matBrushedAlu);
    flare.rotation.y = Math.PI / 2;
    flare.position.copy(endTip);
    heaterGroup.add(flare);
  });

  assemblyRoot.add(heaterGroup);

  // ==========================================================
  // 7. REAL ASCO PRODUCT PHOTO FLOATING CALLOUTS
  // ==========================================================
  const calloutSpecs = [
    { key: 'core', target: coreGroup, imageUrl: './assets/products/armco/armco-18.jpg', title: 'رادیاتور آب ۲۰۶', code: 'ASC-AL-118', strokeColor: '#e5b85c', posX: 0.02, posY: 0.44 },
    { key: 'condenser', target: condenserGroup, imageUrl: './assets/products/armco/armco-34.jpg', title: 'کندانسور ۲۰۶', code: 'ASC-CN-134', strokeColor: '#38bdf8', posX: 0.98, posY: 0.40 },
    { key: 'fan', target: fanGroup, imageUrl: './assets/products/armco/armco-1.jpg', title: 'مجموعه فن رادیاتور', code: 'ASC-AL-101', strokeColor: '#e5b85c', posX: 0.16, posY: 0.06 },
    { key: 'tanks', target: tanksGroup, imageUrl: './assets/products/armco/armco-17.jpg', title: 'رادیاتور ۲۰۶ ترافیکی', code: 'ASC-AL-117', strokeColor: '#38bdf8', posX: 0.80, posY: 0.06 },
    { key: 'intercooler', target: intercoolerGroup, imageUrl: './assets/products/armco/armco-39.jpg', title: 'اینترکولر دنا', code: 'ASC-IC-139', strokeColor: '#e5b85c', posX: 0.18, posY: 0.94 },
    { key: 'heater', target: heaterGroup, imageUrl: './assets/products/armco/armco-45.jpg', title: 'رادیاتور بخاری ۴۰۵', code: 'ASC-HT-145', strokeColor: '#38bdf8', posX: 0.82, posY: 0.92 },
  ];

  const overlay = canvas.parentElement
    ? createPhotoCalloutOverlay(canvas.parentElement, calloutSpecs)
    : { layer: null, items: [] };
  const tmpWorldPos = new THREE.Vector3();
  const tmpProjPos = new THREE.Vector3();
  let showPhotoCards = true;

  // ==========================================================
  // EXPLODED -> ASSEMBLED KEYFRAMES
  // ==========================================================
  const parts = [
    {
      key: 'core',
      group: coreGroup,
      explodedPos: new THREE.Vector3(0, 0.12, 0),
      assembledPos: new THREE.Vector3(0, 0.25, 0),
      explodedRot: new THREE.Euler(0.03, -0.06, 0),
      assembledRot: new THREE.Euler(0, 0, 0),
      range: [0.0, 0.42],
    },
    {
      key: 'tanks',
      group: tanksGroup,
      explodedPos: new THREE.Vector3(0, 0.85, 0),
      assembledPos: new THREE.Vector3(0, 0.25, 0),
      explodedRot: new THREE.Euler(0, 0.05, 0),
      assembledRot: new THREE.Euler(0, 0, 0),
      range: [0.08, 0.56],
    },
    {
      key: 'fan',
      group: fanGroup,
      explodedPos: new THREE.Vector3(0, 0.2, -2.05),
      assembledPos: new THREE.Vector3(0, 0.25, -0.25),
      explodedRot: new THREE.Euler(0, -0.1, 0),
      assembledRot: new THREE.Euler(0, 0, 0),
      range: [0.22, 0.72],
    },
    {
      key: 'condenser',
      group: condenserGroup,
      explodedPos: new THREE.Vector3(0, 0.2, 2.0),
      assembledPos: new THREE.Vector3(0, 0.25, 0.32),
      explodedRot: new THREE.Euler(0, 0.08, 0),
      assembledRot: new THREE.Euler(0, 0, 0),
      range: [0.34, 0.84],
    },
    {
      key: 'intercooler',
      group: intercoolerGroup,
      explodedPos: new THREE.Vector3(0, -1.72, 0.85),
      assembledPos: new THREE.Vector3(0, -1.16, 0.42),
      explodedRot: new THREE.Euler(0.08, 0, 0),
      assembledRot: new THREE.Euler(0, 0, 0),
      range: [0.42, 0.9],
    },
    {
      key: 'heater',
      group: heaterGroup,
      explodedPos: new THREE.Vector3(2.85, -0.45, -0.65),
      assembledPos: new THREE.Vector3(2.1, -0.45, -0.16),
      explodedRot: new THREE.Euler(0, -0.35, 0.08),
      assembledRot: new THREE.Euler(0, 0, 0),
      range: [0.48, 0.96],
    },
  ];

  let targetProgress = 0;
  let currentProgress = 0;
  let highlightedKey = null;

  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let userRotY = -0.36;
  let userRotX = 0.08;

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    prevX = e.clientX;
    prevY = e.clientY;
    userRotY += dx * 0.008;
    userRotX = Math.max(-0.45, Math.min(0.55, userRotX + dy * 0.006));
  });

  const stopDrag = () => {
    isDragging = false;
  };
  canvas.addEventListener('pointerup', stopDrag);
  canvas.addEventListener('pointercancel', stopDrag);

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const width = parent.clientWidth;
    const height = parent.clientHeight;
    if (width === 0 || height === 0) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  resize();
  window.addEventListener('resize', resize);

  const clock = new THREE.Clock();
  let animId = null;
  let isPaused = false;

  function animate() {
    animId = requestAnimationFrame(animate);
    if (isPaused) return;
    const elapsed = clock.getElapsedTime();

    currentProgress += (targetProgress - currentProgress) * 0.085;
    if (Math.abs(targetProgress - currentProgress) < 0.0005) {
      currentProgress = targetProgress;
    }

    if (onProgressChange) {
      onProgressChange(currentProgress);
    }

    if (!isDragging) {
      userRotY += 0.002;
    }
    assemblyRoot.rotation.y += (userRotY - assemblyRoot.rotation.y) * 0.08;
    assemblyRoot.rotation.x += (userRotX - assemblyRoot.rotation.x) * 0.08;

    parts.forEach((p, idx) => {
      const [start, end] = p.range;
      const localT = clamp01((currentProgress - start) / (end - start));
      const eased = easeInOutCubic(localT);

      p.group.position.lerpVectors(p.explodedPos, p.assembledPos, eased);

      const floatAmp = (1 - eased) * 0.055;
      p.group.position.y += Math.sin(elapsed * 1.6 + idx * 1.1) * floatAmp;

      p.group.rotation.x = THREE.MathUtils.lerp(p.explodedRot.x, p.assembledRot.x, eased);
      p.group.rotation.y = THREE.MathUtils.lerp(p.explodedRot.y, p.assembledRot.y, eased);
      p.group.rotation.z = THREE.MathUtils.lerp(p.explodedRot.z, p.assembledRot.z, eased);

      const targetScale = highlightedKey === p.key ? 1.06 : 1.0;
      p.group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
    });

    // Spin curved cooling fans gently in exploded view, fast when assembled!
    const fanSpeed = 0.015 + clamp01((currentProgress - 0.7) / 0.3) * 0.16;
    fanRotors[0].rotation.z -= fanSpeed;
    fanRotors[1].rotation.z += fanSpeed;

    // Update real-photo HTML callout cards + SVG leader lines
    const calloutAlpha = showPhotoCards ? clamp01(1 - (currentProgress - 0.58) / 0.25) : 0;
    const vw = canvas.parentElement ? canvas.parentElement.clientWidth : 0;
    const vh = canvas.parentElement ? canvas.parentElement.clientHeight : 0;

    if (overlay.layer) {
      overlay.layer.style.display = calloutAlpha > 0.02 && vw > 0 && vh > 0 ? 'block' : 'none';
    }

    if (calloutAlpha > 0.02 && vw > 0 && vh > 0) {
      assemblyRoot.updateMatrixWorld(true);
      const isMobile = vw < 520;
      const cardSize = isMobile ? 56 : 68;
      const padX = isMobile ? 10 : 18;
      const padTop = isMobile ? 52 : 58;
      const padBottom = isMobile ? 48 : 56;
      const usableW = Math.max(80, vw - padX * 2 - cardSize);
      const usableH = Math.max(80, vh - padTop - padBottom - cardSize);

      overlay.items.forEach((c) => {
        c.target.getWorldPosition(tmpWorldPos);
        tmpProjPos.copy(tmpWorldPos).project(camera);

        const targetX = (tmpProjPos.x * 0.5 + 0.5) * vw;
        const targetY = (-tmpProjPos.y * 0.5 + 0.5) * vh;

        const cardX = padX + c.posX * usableW;
        const cardY = padTop + c.posY * usableH;

        const lineStartX = cardX + cardSize * 0.5;
        const lineStartY = cardY + cardSize * 0.5;

        const isFocused = highlightedKey === c.key;
        const opacity = calloutAlpha * (isFocused || !highlightedKey ? 0.96 : 0.4);
        const scale = isFocused ? 1.12 : 1.0;

        c.card.style.opacity = opacity.toFixed(3);
        c.card.style.transform = `translate3d(${cardX.toFixed(1)}px, ${cardY.toFixed(1)}px, 0) scale(${scale})`;

        c.line.setAttribute('x1', lineStartX.toFixed(1));
        c.line.setAttribute('y1', lineStartY.toFixed(1));
        c.line.setAttribute('x2', targetX.toFixed(1));
        c.line.setAttribute('y2', targetY.toFixed(1));
        c.line.setAttribute('opacity', (opacity * 0.78).toFixed(3));

        c.dot.setAttribute('cx', targetX.toFixed(1));
        c.dot.setAttribute('cy', targetY.toFixed(1));
        c.dot.setAttribute('opacity', opacity.toFixed(3));
      });
    }

    renderer.render(scene, camera);
  }

  animate();

  return {
    setProgress(val) {
      targetProgress = clamp01(val);
    },
    setHighlight(key) {
      highlightedKey = key;
    },
    setShowPhotoCards(visible) {
      showPhotoCards = Boolean(visible);
    },
    setPaused(paused) {
      isPaused = Boolean(paused);
    },
    destroy() {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      if (overlay.layer && overlay.layer.parentElement) {
        overlay.layer.parentElement.removeChild(overlay.layer);
      }
      envTex.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    },
  };
}
