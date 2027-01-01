import * as THREE from 'three';

/**
 * Converts latitude/longitude (degrees) to a 3D point on a sphere of radius R.
 */
function latLonToVec3(latDeg, lonDeg, radius) {
  const phi = (90 - latDeg) * (Math.PI / 180);
  const theta = (lonDeg + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

/**
 * Lightweight analytical continental mask (no external image texture needed)
 * so the dotted globe immediately reads as Earth while staying zero-KB & CORS-free.
 */
function isApproxLand(lat, lon) {
  // Eurasia (Europe + Middle East + Asia)
  if (lat >= 34 && lat <= 68 && lon >= -10 && lon <= 145) return true;
  if (lat >= 12 && lat <= 36 && lon >= 34 && lon <= 122) return true;
  // Africa
  if (lat >= -34 && lat <= 34 && lon >= -17 && lon <= 50 && !(lat < 4 && lon < 9)) return true;
  // North America
  if (lat >= 18 && lat <= 68 && lon >= -135 && lon <= -58) return true;
  // South America
  if (lat >= -50 && lat <= 12 && lon >= -80 && lon <= -36) return true;
  // Australia
  if (lat >= -39 && lat <= -13 && lon >= 114 && lon <= 152) return true;
  return false;
}

/**
 * Initializes the lightweight, silky-smooth 3D ASCO Networked Globe
 * matching the glowing gold/blue orbital aesthetic of the brand mockups.
 */
export function initHeroGlobe(canvas) {
  if (!canvas) return null;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0.25, 6.2);

  const root = new THREE.Group();
  root.rotation.x = 0.28;
  root.rotation.y = -2.25; // Center nicely over Middle East / Iran / Europe
  scene.add(root);

  const R = 1.95;

  // Theme-aware colors
  const isLightMode = () => document.documentElement.classList.contains('theme-light');

  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x061022,
    transparent: true,
    opacity: 0.78,
  });
  const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 36, 36), coreMat);
  root.add(coreMesh);

  // Subtle wireframe latitude/longitude tech grid
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.06,
  });
  const wireMesh = new THREE.Mesh(new THREE.SphereGeometry(R * 0.996, 20, 14), wireMat);
  root.add(wireMesh);

  // Procedural Fibonacci dotted globe (land brighter than ocean)
  const landPositions = [];
  const oceanPositions = [];
  const totalPoints = 1550;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < totalPoints; i++) {
    const y = 1 - (i / (totalPoints - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    const lat = Math.asin(y) * (180 / Math.PI);
    const lon = Math.atan2(z, -x) * (180 / Math.PI);

    if (isApproxLand(lat, lon)) {
      landPositions.push(x * R, y * R, z * R);
    } else if (i % 3 === 0) {
      oceanPositions.push(x * R, y * R, z * R);
    }
  }

  const landGeo = new THREE.BufferGeometry();
  landGeo.setAttribute('position', new THREE.Float32BufferAttribute(landPositions, 3));
  const landMat = new THREE.PointsMaterial({
    color: 0xe5b85c,
    size: 0.052,
    transparent: true,
    opacity: 0.92,
    sizeAttenuation: true,
  });
  root.add(new THREE.Points(landGeo, landMat));

  const oceanGeo = new THREE.BufferGeometry();
  oceanGeo.setAttribute('position', new THREE.Float32BufferAttribute(oceanPositions, 3));
  const oceanMat = new THREE.PointsMaterial({
    color: 0x38bdf8,
    size: 0.028,
    transparent: true,
    opacity: 0.28,
    sizeAttenuation: true,
  });
  root.add(new THREE.Points(oceanGeo, oceanMat));

  // Global automotive hub nodes (Tehran highlighted!)
  const hubs = [
    { lat: 35.69, lon: 51.39, main: true },  // Tehran (ASCO HQ)
    { lat: 25.20, lon: 55.27 },              // Dubai
    { lat: 41.01, lon: 28.97 },              // Istanbul
    { lat: 48.85, lon: 2.35 },               // Paris
    { lat: 52.52, lon: 13.40 },              // Berlin
    { lat: 39.90, lon: 116.40 },             // Beijing
    { lat: 31.23, lon: 121.47 },             // Shanghai
    { lat: 35.68, lon: 139.69 },             // Tokyo
    { lat: 19.07, lon: 72.87 },              // Mumbai
    { lat: -26.20, lon: 28.04 },             // Johannesburg
    { lat: 40.71, lon: -74.00 },             // New York
    { lat: -23.55, lon: -46.63 },            // Sao Paulo
  ];

  const hubMeshes = [];
  const hubMatMain = new THREE.MeshBasicMaterial({ color: 0xf5d896 });
  const hubMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
  const pulseRings = [];

  hubs.forEach((h) => {
    const pos = latLonToVec3(h.lat, h.lon, R * 1.015);
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(h.main ? 0.07 : 0.042, 12, 12),
      h.main ? hubMatMain : hubMat
    );
    dot.position.copy(pos);
    root.add(dot);
    hubMeshes.push(dot);

    if (h.main) {
      const pRing = new THREE.Mesh(
        new THREE.RingGeometry(0.1, 0.14, 32),
        new THREE.MeshBasicMaterial({ color: 0xe5b85c, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
      );
      pRing.position.copy(pos);
      pRing.lookAt(pos.clone().multiplyScalar(2));
      root.add(pRing);
      pulseRings.push(pRing);
    }
  });

  // Great-circle trade connection arcs radiating from Tehran
  const tehranPos = latLonToVec3(hubs[0].lat, hubs[0].lon, R * 1.015);
  const arcMaterials = [];
  const travelers = [];

  hubs.slice(1).forEach((h, idx) => {
    const end = latLonToVec3(h.lat, h.lon, R * 1.015);
    const dist = tehranPos.distanceTo(end);
    const mid = tehranPos.clone().add(end).multiplyScalar(0.5);
    mid.normalize().multiplyScalar(R + dist * 0.28 + 0.12);

    const curve = new THREE.QuadraticBezierCurve3(tehranPos, mid, end);
    const pts = curve.getPoints(36);
    const arcGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const arcMat = new THREE.LineBasicMaterial({
      color: idx % 2 === 0 ? 0xe5b85c : 0x38bdf8,
      transparent: true,
      opacity: 0.55,
    });
    arcMaterials.push(arcMat);
    root.add(new THREE.Line(arcGeo, arcMat));

    // Tiny traveling light pulse on each arc
    const spark = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 8, 8),
      new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? 0xfef08a : 0xbae6fd })
    );
    root.add(spark);
    travelers.push({ spark, curve, speed: 0.18 + (idx % 4) * 0.055, offset: idx * 0.17 });
  });

  // Sweeping luminous outer orbital ribbons (matching the hero mockups)
  const orbitGroup = new THREE.Group();
  const orbit1Mat = new THREE.MeshBasicMaterial({
    color: 0xe5b85c,
    transparent: true,
    opacity: 0.42,
  });
  const orbit1 = new THREE.Mesh(new THREE.TorusGeometry(R * 1.24, 0.011, 8, 96), orbit1Mat);
  orbit1.rotation.x = Math.PI * 0.41;
  orbit1.rotation.y = 0.35;
  orbitGroup.add(orbit1);

  const orbit2Mat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.32,
  });
  const orbit2 = new THREE.Mesh(new THREE.TorusGeometry(R * 1.33, 0.008, 8, 96), orbit2Mat);
  orbit2.rotation.x = Math.PI * 0.56;
  orbit2.rotation.y = -0.45;
  orbitGroup.add(orbit2);

  scene.add(orbitGroup);

  // Sync palette dynamically with Dark / Light mode
  function syncThemeColors() {
    const light = isLightMode();
    if (light) {
      coreMat.color.setHex(0xe8eff8);
      coreMat.opacity = 0.72;
      wireMat.color.setHex(0x0a3d91);
      wireMat.opacity = 0.1;
      landMat.color.setHex(0x0a3d91);
      landMat.opacity = 0.85;
      oceanMat.color.setHex(0x008f5a);
      oceanMat.opacity = 0.25;
      hubMatMain.color.setHex(0x008f5a);
      hubMat.color.setHex(0x0a3d91);
      orbit1Mat.color.setHex(0x008f5a);
      orbit1Mat.opacity = 0.38;
      orbit2Mat.color.setHex(0x0a3d91);
      orbit2Mat.opacity = 0.28;
      arcMaterials.forEach((m, i) => m.color.setHex(i % 2 === 0 ? 0x008f5a : 0x0a3d91));
    } else {
      coreMat.color.setHex(0x061022);
      coreMat.opacity = 0.8;
      wireMat.color.setHex(0x38bdf8);
      wireMat.opacity = 0.07;
      landMat.color.setHex(0xe5b85c);
      landMat.opacity = 0.94;
      oceanMat.color.setHex(0x38bdf8);
      oceanMat.opacity = 0.28;
      hubMatMain.color.setHex(0xf5d896);
      hubMat.color.setHex(0x7dd3fc);
      orbit1Mat.color.setHex(0xe5b85c);
      orbit1Mat.opacity = 0.45;
      orbit2Mat.color.setHex(0x38bdf8);
      orbit2Mat.opacity = 0.32;
      arcMaterials.forEach((m, i) => m.color.setHex(i % 2 === 0 ? 0xe5b85c : 0x38bdf8));
    }
  }

  const themeObserver = new MutationObserver(syncThemeColors);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  syncThemeColors();

  // Gentle pointer parallax
  let targetTiltX = 0;
  let targetTiltY = 0;
  const onPointerMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetTiltX = ny * 0.24;
    targetTiltY = nx * 0.28;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  // Resize handler
  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (w === 0 || h === 0) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // Pause rendering when scrolled offscreen for ultra-low CPU/GPU usage
  let isVisible = true;
  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 }
  );
  io.observe(canvas);

  const clock = new THREE.Clock();
  let animId = null;

  function animate() {
    animId = requestAnimationFrame(animate);
    if (!isVisible || document.hidden) return;

    const t = clock.getElapsedTime();
    root.rotation.y += 0.0028;
    root.rotation.x += (0.28 + targetTiltX - root.rotation.x) * 0.04;
    orbitGroup.rotation.z = Math.sin(t * 0.3) * 0.08 + targetTiltY * 0.12;
    orbit1.rotation.z = t * 0.14;
    orbit2.rotation.z = -t * 0.11;

    // Pulse beacon on Tehran hub
    pulseRings.forEach((ring) => {
      const s = 1 + ((t * 0.9) % 1) * 1.45;
      ring.scale.set(s, s, 1);
      ring.material.opacity = Math.max(0, 0.85 * (1 - ((t * 0.9) % 1)));
    });

    // Move traveling light sparks along trade curves
    travelers.forEach((tr) => {
      const u = (t * tr.speed + tr.offset) % 1;
      tr.spark.position.copy(tr.curve.getPoint(u));
    });

    renderer.render(scene, camera);
  }

  animate();

  return {
    destroy() {
      if (animId) cancelAnimationFrame(animId);
      io.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
      renderer.dispose();
    },
  };
}
