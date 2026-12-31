import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

/**
 * Generates a realistic radiator louver-fin & flat-tube texture (color + bump).
 */
function createRadiatorFinTextures({ base = '#cbd5e1', finDark = '#475569', tube = '#e2e8f0', cols = 28, rows = 80 } = {}) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  const b = document.createElement('canvas');
  b.width = 512;
  b.height = 512;
  const bctx = b.getContext('2d');

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 512, 512);

  // Horizontal louvered fins
  const rowH = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    ctx.fillStyle = r % 2 === 0 ? finDark : base;
    ctx.globalAlpha = r % 2 === 0 ? 0.55 : 0.9;
    ctx.fillRect(0, y, 512, Math.max(1, rowH * 0.55));
    ctx.globalAlpha = 1;

    bctx.fillStyle = r % 2 === 0 ? '#2b2b2b' : '#d6d6d6';
    bctx.fillRect(0, y, 512, Math.max(1, rowH * 0.55));
  }

  // Vertical flat cooling tubes
  const colW = 512 / cols;
  for (let col = 0; col < cols; col++) {
    const x = col * colW;
    ctx.fillStyle = tube;
    ctx.fillRect(x, 0, Math.max(2, colW * 0.3), 512);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
    ctx.fillRect(x + Math.max(2, colW * 0.3), 0, 1.2, 512);

    bctx.fillStyle = '#ffffff';
    bctx.fillRect(x, 0, Math.max(2, colW * 0.3), 512);
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

/**
 * Generates an aluminum ASCO brand badge for the upper radiator tank.
 */
function createArmcoTankBadgeTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 96;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#071225';
  ctx.fillRect(0, 0, 512, 96);

  ctx.strokeStyle = '#e5b85c';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 88);

  ctx.fillStyle = '#e5b85c';
  ctx.font = 'bold 38px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ASCO  •  COOLING SYS', 256, 48);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a subtle brushed aluminum texture for tanks, brackets, and pipes.
 */
function createBrushedMetalTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    const v = 185 + Math.floor(Math.random() * 45);
    ctx.fillStyle = `rgb(${v},${v + 4},${v + 10})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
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
 * Helper: builds a realistic electric cooling fan blade rotor.
 */
function createCoolingFanRotor(radius, blades, matBlade, matHub, matRing) {
  const rotor = new THREE.Group();

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.28, radius * 0.3, 0.14, 24),
    matHub
  );
  hub.rotation.x = Math.PI / 2;
  rotor.add(hub);

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.96, 0.032, 10, 36),
    matRing
  );
  rotor.add(outerRing);

  const bladeGeo = new THREE.BoxGeometry(radius * 0.68, radius * 0.19, 0.025);
  for (let i = 0; i < blades; i++) {
    const ang = (i / blades) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.rotation.z = ang;
    const blade = new THREE.Mesh(bladeGeo, matBlade);
    blade.position.set(radius * 0.6, 0, 0);
    blade.rotation.x = 0.42; // aerodynamic pitch
    pivot.add(blade);
    rotor.add(pivot);
  }

  return rotor;
}

/**
 * Initializes the interactive Three.js scroll-driven ASCO Car Radiator
 * & Automotive Thermal Cooling System assembly scene.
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
  renderer.toneMappingExposure = 1.22;

  const scene = new THREE.Scene();

  // Studio PBR Environment Reflections
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.9;

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(4.9, 2.5, 6.7);
  camera.lookAt(0, 0.05, 0);

  // Studio Three-Point + Corporate Accent Lighting
  const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.3);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
  keyLight.position.set(6, 10, 8);
  scene.add(keyLight);

  const blueRimLight = new THREE.DirectionalLight(0x38bdf8, 2.0);
  blueRimLight.position.set(-7, 4, -6);
  scene.add(blueRimLight);

  const greenFillLight = new THREE.PointLight(0xe5b85c, 2.8, 22);
  greenFillLight.position.set(4.5, -2.5, 4.5);
  scene.add(greenFillLight);

  const assemblyRoot = new THREE.Group();
  scene.add(assemblyRoot);

  // Procedural Textures & PBR Materials
  const brushedTex = createBrushedMetalTexture();
  const radFinTex = createRadiatorFinTextures({ base: '#cbd5e1', finDark: '#334155', tube: '#f1f5f9', cols: 26, rows: 72 });
  const condFinTex = createRadiatorFinTextures({ base: '#dbeafe', finDark: '#475569', tube: '#f8fafc', cols: 34, rows: 88 });
  const icFinTex = createRadiatorFinTextures({ base: '#e2e8f0', finDark: '#1e293b', tube: '#ffffff', cols: 16, rows: 36 });
  const heaterFinTex = createRadiatorFinTextures({ base: '#cbd5e1', finDark: '#334155', tube: '#f8fafc', cols: 14, rows: 42 });

  const matAluCore = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    map: radFinTex.map,
    bumpMap: radFinTex.bumpMap,
    bumpScale: 0.035,
    metalness: 0.88,
    roughness: 0.28,
  });
  const matCondCore = new THREE.MeshStandardMaterial({
    color: 0xbfdbfe,
    map: condFinTex.map,
    bumpMap: condFinTex.bumpMap,
    bumpScale: 0.025,
    metalness: 0.9,
    roughness: 0.24,
  });
  const matICCore = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    map: icFinTex.map,
    bumpMap: icFinTex.bumpMap,
    bumpScale: 0.04,
    metalness: 0.92,
    roughness: 0.22,
  });
  const matHeaterCore = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    map: heaterFinTex.map,
    bumpMap: heaterFinTex.bumpMap,
    bumpScale: 0.03,
    metalness: 0.88,
    roughness: 0.26,
  });
  const matMachinedAlu = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    map: brushedTex,
    metalness: 0.92,
    roughness: 0.2,
  });
  const matPlasticTank = new THREE.MeshStandardMaterial({
    color: 0x111827,
    metalness: 0.14,
    roughness: 0.56,
  });
  const matShroud = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.2,
    roughness: 0.5,
  });
  const matCorporateBlue = new THREE.MeshStandardMaterial({
    color: 0x162844,
    metalness: 0.72,
    roughness: 0.28,
  });
  const matCorporateGreen = new THREE.MeshStandardMaterial({
    color: 0xe5b85c,
    metalness: 0.85,
    roughness: 0.24,
  });
  const matBrass = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.88,
    roughness: 0.22,
  });
  const matDarkBore = new THREE.MeshStandardMaterial({
    color: 0x020617,
    metalness: 0.3,
    roughness: 0.8,
  });

  // Floor Hologram Rings
  const ring1 = new THREE.Mesh(
    new THREE.RingGeometry(2.35, 2.41, 72),
    new THREE.MeshBasicMaterial({ color: 0xe5b85c, side: THREE.DoubleSide, transparent: true, opacity: 0.42 })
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
  // 1. ALUMINUM RADIATOR CORE (هسته رادیاتور آلومینیومی)
  // ==========================================================
  const coreGroup = new THREE.Group();
  const mainCore = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.82, 0.28), matAluCore);
  coreGroup.add(mainCore);

  // Left & Right aluminum side frames
  [-1.63, 1.63].forEach((x) => {
    const sidePlate = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.88, 0.32), matMachinedAlu);
    sidePlate.position.set(x, 0, 0);
    coreGroup.add(sidePlate);

    // Side mounting tabs
    [-0.65, 0.65].forEach((y) => {
      const tab = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.08), matCorporateBlue);
      tab.position.set(x > 0 ? x + 0.08 : x - 0.08, y, 0);
      coreGroup.add(tab);
    });
  });

  // Top & Bottom crimped header plates
  [-0.93, 0.93].forEach((y) => {
    const header = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.07, 0.34), matMachinedAlu);
    header.position.set(0, y, 0);
    coreGroup.add(header);
  });

  assemblyRoot.add(coreGroup);

  // ==========================================================
  // 2. UPPER & LOWER RADIATOR TANKS + CAP + NECKS (مخزن‌ها)
  // ==========================================================
  const tanksGroup = new THREE.Group();

  // Upper Tank
  const topTank = new THREE.Mesh(new THREE.BoxGeometry(3.36, 0.34, 0.4), matPlasticTank);
  topTank.position.set(0, 1.12, 0);
  tanksGroup.add(topTank);

  // Upper tank molded stiffening ribs
  for (let i = -5; i <= 5; i++) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 0.44), matShroud);
    rib.position.set(i * 0.28, 1.12, 0);
    tanksGroup.add(rib);
  }

  // ASCO brand badge plate on upper tank
  const matBadge = new THREE.MeshStandardMaterial({
    map: createArmcoTankBadgeTexture(),
    metalness: 0.35,
    roughness: 0.25,
  });
  const badgePlate = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.22, 0.04), matBadge);
  badgePlate.position.set(0, 1.12, 0.22);
  tanksGroup.add(badgePlate);

  // Radiator Pressure Cap + Filler Neck
  const fillerNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.18, 24), matMachinedAlu);
  fillerNeck.position.set(1.18, 1.36, 0);
  tanksGroup.add(fillerNeck);

  const pressureCap = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.08, 24), matCorporateGreen);
  pressureCap.position.set(1.18, 1.46, 0);
  tanksGroup.add(pressureCap);

  const capGrip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.12), matMachinedAlu);
  capGrip.position.set(1.18, 1.49, 0);
  tanksGroup.add(capGrip);

  // Upper Coolant Inlet Hose Neck
  const topInlet = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.44, 20), matPlasticTank);
  topInlet.rotation.x = Math.PI / 2;
  topInlet.position.set(-1.12, 1.14, -0.34);
  tanksGroup.add(topInlet);

  const topInletBead = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.02, 10, 20), matMachinedAlu);
  topInletBead.position.set(-1.12, 1.14, -0.52);
  tanksGroup.add(topInletBead);

  // Lower Tank
  const botTank = new THREE.Mesh(new THREE.BoxGeometry(3.36, 0.34, 0.4), matPlasticTank);
  botTank.position.set(0, -1.12, 0);
  tanksGroup.add(botTank);

  // Lower mounting pins
  [-1.25, 1.25].forEach((x) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 14), matMachinedAlu);
    pin.position.set(x, -1.36, 0);
    tanksGroup.add(pin);
  });

  // Lower Coolant Outlet Neck
  const botOutlet = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.46, 20), matPlasticTank);
  botOutlet.rotation.x = Math.PI / 2;
  botOutlet.position.set(1.08, -1.14, -0.35);
  tanksGroup.add(botOutlet);

  const botOutletBead = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.02, 10, 20), matMachinedAlu);
  botOutletBead.position.set(1.08, -1.14, -0.54);
  tanksGroup.add(botOutletBead);

  // Brass Drain Plug
  const drainPlug = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.14, 6), matBrass);
  drainPlug.rotation.x = Math.PI / 2;
  drainPlug.position.set(-1.25, -1.14, -0.24);
  tanksGroup.add(drainPlug);

  assemblyRoot.add(tanksGroup);

  // ==========================================================
  // 3. DUAL ELECTRIC COOLING FAN SHROUD (مجموعه فن دوگانه)
  // ==========================================================
  const fanGroup = new THREE.Group();

  const shroudFrame = new THREE.Mesh(new THREE.BoxGeometry(3.18, 1.78, 0.18), matShroud);
  fanGroup.add(shroudFrame);

  // Twin fan housings + spinning rotors
  const fanRotors = [];
  [-0.78, 0.78].forEach((x) => {
    const well = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.22, 32), matDarkBore);
    well.rotation.x = Math.PI / 2;
    well.position.set(x, 0, -0.02);
    fanGroup.add(well);

    const guardRing = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.045, 10, 36), matCorporateBlue);
    guardRing.position.set(x, 0, -0.14);
    fanGroup.add(guardRing);

    const rotor = createCoolingFanRotor(0.63, 7, matPlasticTank, matMachinedAlu, matCorporateGreen);
    rotor.position.set(x, 0, -0.12);
    fanGroup.add(rotor);
    fanRotors.push(rotor);

    // Motor housing on back
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.22, 20), matMachinedAlu);
    motor.rotation.x = Math.PI / 2;
    motor.position.set(x, 0, -0.22);
    fanGroup.add(motor);
  });

  // Top & Bottom shroud clips
  [-0.9, 0, 0.9].forEach((x) => {
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.24), matCorporateBlue);
    clip.position.set(x, 0.91, 0.04);
    fanGroup.add(clip);
  });

  assemblyRoot.add(fanGroup);

  // ==========================================================
  // 4. FRONT A/C CONDENSER + RECEIVER DRIER (کندانسور کولر)
  // ==========================================================
  const condenserGroup = new THREE.Group();

  const condCore = new THREE.Mesh(new THREE.BoxGeometry(2.85, 1.5, 0.14), matCondCore);
  condenserGroup.add(condCore);

  // Vertical side manifold tubes
  [-1.47, 1.47].forEach((x) => {
    const manifold = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.58, 18), matMachinedAlu);
    manifold.position.set(x, 0, 0);
    condenserGroup.add(manifold);
  });

  // Receiver-Drier cylinder attached to right manifold
  const drier = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.15, 22), matMachinedAlu);
  drier.position.set(1.68, -0.08, 0.04);
  condenserGroup.add(drier);

  const drierCap = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.08, 22), matCorporateBlue);
  drierCap.position.set(1.68, 0.5, 0.04);
  condenserGroup.add(drierCap);

  // Refrigerant line ports on left manifold
  [0.42, -0.42].forEach((y) => {
    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.22, 16), matBrass);
    port.rotation.z = Math.PI / 2;
    port.position.set(-1.6, y, 0.04);
    condenserGroup.add(port);
  });

  assemblyRoot.add(condenserGroup);

  // ==========================================================
  // 5. TURBO INTERCOOLER (اینترکولر توربو)
  // ==========================================================
  const intercoolerGroup = new THREE.Group();

  const icCore = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.62, 0.32), matICCore);
  intercoolerGroup.add(icCore);

  // Left & Right Cast Aluminum End Tanks + Boost Pipe Necks
  [-1.28, 1.28].forEach((x) => {
    const endTank = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.66, 0.36), matMachinedAlu);
    endTank.position.set(x, 0, 0);
    intercoolerGroup.add(endTank);

    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.42, 20), matMachinedAlu);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(x > 0 ? x + 0.32 : x - 0.32, 0, 0);
    intercoolerGroup.add(pipe);

    const coupler = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.12, 20), matCorporateBlue);
    coupler.rotation.z = Math.PI / 2;
    coupler.position.set(x > 0 ? x + 0.46 : x - 0.46, 0, 0);
    intercoolerGroup.add(coupler);
  });

  assemblyRoot.add(intercoolerGroup);

  // ==========================================================
  // 6. COMPACT HEATER CORE (رادیاتور بخاری)
  // ==========================================================
  const heaterGroup = new THREE.Group();

  const hCore = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.64, 0.18), matHeaterCore);
  heaterGroup.add(hCore);

  [-0.35, 0.35].forEach((y) => {
    const hTank = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.12, 0.22), matPlasticTank);
    hTank.position.set(0, y, 0);
    heaterGroup.add(hTank);
  });

  // Twin heater coolant pipes
  [-0.18, 0.18].forEach((z) => {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.56, 14), matBrass);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(0.68, 0.34, z * 0.4);
    heaterGroup.add(tube);
  });

  assemblyRoot.add(heaterGroup);

  // ==========================================================
  // 7. REAL ASCO PRODUCT PHOTO FLOATING CALLOUTS
  // ==========================================================
  const calloutSpecs = [
    { key: 'core', target: coreGroup, imageUrl: './assets/products/armco/armco-18.jpg', title: 'رادیاتور آب ۲۰۶', code: 'ASC-AL-118', strokeColor: '#e5b85c', posX: 0.02, posY: 0.44 },
    { key: 'condenser', target: condenserGroup, imageUrl: './assets/products/armco/armco-34.jpg', title: 'کندانسور ۲۰۶', code: 'ASC-CN-134', strokeColor: '#38bdf8', posX: 0.98, posY: 0.40 },
    { key: 'fan', target: fanGroup, imageUrl: './assets/products/armco/armco-1.jpg', title: 'مجموعه فن رادیاتور', code: 'ASC-AL-101', strokeColor: '#e5b85c', posX: 0.16, posY: 0.06 },
    { key: 'tanks', target: tanksGroup, imageUrl: './assets/products/armco/armco-30.jpg', title: 'رادیاتور مسی-برنجی', code: 'ASC-CB-130', strokeColor: '#38bdf8', posX: 0.80, posY: 0.06 },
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
      explodedPos: new THREE.Vector3(0, 0.1, 0),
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
      explodedPos: new THREE.Vector3(0, 0.18, -2.05),
      assembledPos: new THREE.Vector3(0, 0.25, -0.26),
      explodedRot: new THREE.Euler(0, -0.1, 0),
      assembledRot: new THREE.Euler(0, 0, 0),
      range: [0.22, 0.72],
    },
    {
      key: 'condenser',
      group: condenserGroup,
      explodedPos: new THREE.Vector3(0, 0.2, 2.0),
      assembledPos: new THREE.Vector3(0, 0.25, 0.34),
      explodedRot: new THREE.Euler(0, 0.08, 0),
      assembledRot: new THREE.Euler(0, 0, 0),
      range: [0.34, 0.84],
    },
    {
      key: 'intercooler',
      group: intercoolerGroup,
      explodedPos: new THREE.Vector3(0, -1.75, 0.85),
      assembledPos: new THREE.Vector3(0, -1.16, 0.48),
      explodedRot: new THREE.Euler(0.08, 0, 0),
      assembledRot: new THREE.Euler(0, 0, 0),
      range: [0.42, 0.9],
    },
    {
      key: 'heater',
      group: heaterGroup,
      explodedPos: new THREE.Vector3(2.85, -0.45, -0.65),
      assembledPos: new THREE.Vector3(2.1, -0.45, -0.18),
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

    // Spin cooling fans gently in exploded view, fast when assembled!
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
