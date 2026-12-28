import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js';

const sceneRoot = document.querySelector('#scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030813);
scene.fog = new THREE.FogExp2(0x030813, 0.00042);
const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 12000);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
sceneRoot.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0x9ccaff, 0x172033, 1.35));
const sun = new THREE.DirectionalLight(0xffe4c0, 3.1);
sun.position.set(-500, 900, 400);
scene.add(sun);
const fill = new THREE.PointLight(0x347dff, 1800, 2400);
fill.position.set(500, 100, -700); scene.add(fill);

// Starfield
const starGeo = new THREE.BufferGeometry(), starPositions = [];
for (let i = 0; i < 4200; i++) {
  const v = new THREE.Vector3().randomDirection().multiplyScalar(3600 + Math.random() * 5000);
  starPositions.push(v.x, v.y, v.z);
}
starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xc8e5ff, size: 2.1, sizeAttenuation: true }));
scene.add(stars);

// Earth: layered sphere, procedural cloud shell and luminous atmosphere
const earthGroup = new THREE.Group(); scene.add(earthGroup);
const earthMat = new THREE.MeshStandardMaterial({ color: 0x1b5d9a, roughness: .82, metalness: .02 });
const earth = new THREE.Mesh(new THREE.SphereGeometry(100, 96, 64), earthMat); earthGroup.add(earth);
const landMat = new THREE.MeshStandardMaterial({ color: 0x3b7952, roughness: 1 });
for (let i = 0; i < 30; i++) {
  const patch = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), landMat);
  const d = new THREE.Vector3().randomDirection();
  patch.position.copy(d.multiplyScalar(99.9));
  patch.scale.set(THREE.MathUtils.randFloat(8, 22), THREE.MathUtils.randFloat(3, 8), THREE.MathUtils.randFloat(7, 18));
  patch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().normalize());
  earthGroup.add(patch);
}
const cloudMat = new THREE.MeshStandardMaterial({ color: 0xe7f4ff, transparent: true, opacity: .13, roughness: 1, depthWrite: false });
const clouds = new THREE.Mesh(new THREE.SphereGeometry(101.3, 64, 48), cloudMat); earthGroup.add(clouds);
const atmo = new THREE.Mesh(new THREE.SphereGeometry(103.4, 64, 48), new THREE.MeshBasicMaterial({ color: 0x258cff, transparent: true, opacity: .09, side: THREE.BackSide }));
earthGroup.add(atmo);
earthGroup.position.set(0, 0, 0);

// Launch platform and tower
const metal = new THREE.MeshStandardMaterial({ color: 0x687989, metalness: .78, roughness: .32 });
const darkMetal = new THREE.MeshStandardMaterial({ color: 0x182433, metalness: .65, roughness: .4 });
const pad = new THREE.Mesh(new THREE.CylinderGeometry(12, 14, 2.2, 48), darkMetal);
pad.position.set(0, 102, 0); scene.add(pad);
const tower = new THREE.Group(); scene.add(tower);
const towerBase = new THREE.Mesh(new THREE.BoxGeometry(3, 32, 3), metal);
towerBase.position.set(10, 118, 0); tower.add(towerBase);
for (let y = 105; y < 133; y += 7) {
  const arm = new THREE.Mesh(new THREE.BoxGeometry(9, 1.1, 2), darkMetal);
  arm.position.set(5.5, y, 0); tower.add(arm);
}

// Rocket model
const rocket = new THREE.Group(); scene.add(rocket);
const white = new THREE.MeshStandardMaterial({ color: 0xe6edf4, metalness: .35, roughness: .3 });
const black = new THREE.MeshStandardMaterial({ color: 0x202a35, metalness: .72, roughness: .25 });
const silver = new THREE.MeshStandardMaterial({ color: 0x9caebb, metalness: .85, roughness: .22 });
const body = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 31, 32), white); body.position.y = 17; rocket.add(body);
const interstage = new THREE.Mesh(new THREE.CylinderGeometry(2.42, 2.42, 2.4, 32), black); interstage.position.y = 33; rocket.add(interstage);
const nose = new THREE.Mesh(new THREE.ConeGeometry(2.4, 7, 32), silver); nose.position.y = 37.7; rocket.add(nose);
const engineSection = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.6, 3.4, 32), black); engineSection.position.y = 1.3; rocket.add(engineSection);
for (let i = 0; i < 4; i++) {
  const a = i * Math.PI / 2;
  const fin = new THREE.Mesh(new THREE.BoxGeometry(.55, 5.8, 4.6), black);
  fin.position.set(Math.sin(a) * 2.2, 4.3, Math.cos(a) * 2.2); fin.rotation.y = a; rocket.add(fin);
}
for (let i = 0; i < 9; i++) {
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.19, .24, 1.8, 12), silver);
  const a = i * Math.PI * 2 / 9;
  pipe.position.set(Math.sin(a) * 1.45, -.8, Math.cos(a) * 1.45); rocket.add(pipe);
}
const windowMat = new THREE.MeshStandardMaterial({ color: 0x5edfff, emissive: 0x123c55, metalness: .8, roughness: .1 });
const windowMesh = new THREE.Mesh(new THREE.SphereGeometry(.62, 24, 16), windowMat);
windowMesh.position.set(0, 27, 2.25); windowMesh.scale.set(1, 1.1, .35); rocket.add(windowMesh);

// Exhaust flame and particles
const flameMat = new THREE.MeshBasicMaterial({ color: 0xff8a25, transparent: true, opacity: .9 });
const flameCoreMat = new THREE.MeshBasicMaterial({ color: 0xeafaff, transparent: true, opacity: .85 });
const flame = new THREE.Mesh(new THREE.ConeGeometry(2.1, 22, 24), flameMat);
flame.rotation.x = Math.PI; flame.position.y = -12; rocket.add(flame);
const flameCore = new THREE.Mesh(new THREE.ConeGeometry(.9, 13, 20), flameCoreMat);
flameCore.rotation.x = Math.PI; flameCore.position.y = -7.5; rocket.add(flameCore);
flame.visible = flameCore.visible = false;
const particleCount = 420;
const particleGeo = new THREE.BufferGeometry(), particleData = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) particleData[i * 3 + 1] = -10000;
particleGeo.setAttribute('position', new THREE.BufferAttribute(particleData, 3));
const particleMat = new THREE.PointsMaterial({ color: 0xffa65b, size: 2.8, transparent: true, opacity: .65, depthWrite: false });
const exhaustParticles = new THREE.Points(particleGeo, particleMat); scene.add(exhaustParticles);
const particleVel = Array.from({ length: particleCount }, () => new THREE.Vector3());

const state = { altitude: 0, verticalSpeed: 0, horizontalSpeed: 0, fuel: 18000, maxFuel: 18000, throttle: 0, engine: false, y: 108, vy: 0, vx: 0, elapsed: 0, orbit: false };
rocket.position.set(0, state.y, 0);
let cameraYaw = .4, cameraPitch = .16, cameraDistance = 180, dragging = false, lastX = 0, lastY = 0;
const gravity = h => 9.81 * Math.pow(100 / Math.max(100, 100 + h), 2);
const $ = id => document.getElementById(id);
const throttleInput = $('throttle');
function setThrottle(v) { state.throttle = THREE.MathUtils.clamp(v, 0, 100); throttleInput.value = state.throttle; $('throttle-value').textContent = Math.round(state.throttle) + '%'; }
function setEngine(on) {
  state.engine = !!on && state.fuel > 0;
  $('engine').innerHTML = state.engine ? 'SHUT DOWN ENGINE <span>Ⅱ</span>' : 'IGNITE ENGINE <span>↗</span>';
  $('engine-status').textContent = state.engine ? 'RUNNING' : (state.fuel <= 0 ? 'FUEL DEPLETED' : 'STANDBY');
  $('engine-status').className = state.engine ? 'good' : 'warn';
  flame.visible = flameCore.visible = state.engine;
}
function reset() {
  Object.assign(state, { altitude: 0, verticalSpeed: 0, horizontalSpeed: 0, fuel: state.maxFuel, throttle: 0, engine: false, y: 108, vy: 0, vx: 0, elapsed: 0, orbit: false });
  setThrottle(0); setEngine(false); rocket.position.set(0, state.y, 0); rocket.rotation.set(0, 0, 0);
  $('mission-state').textContent = 'MISSION READY'; $('mission-state').style.color = 'var(--cyan)';
}
$('engine').addEventListener('click', () => setEngine(!state.engine));
$('plus').addEventListener('click', () => setThrottle(state.throttle + 10));
$('minus').addEventListener('click', () => setThrottle(state.throttle - 10));
$('reset').addEventListener('click', reset);
throttleInput.addEventListener('input', e => setThrottle(+e.target.value));
renderer.domElement.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; lastY = e.clientY; renderer.domElement.setPointerCapture(e.pointerId); });
renderer.domElement.addEventListener('pointermove', e => { if (!dragging) return; cameraYaw -= (e.clientX - lastX) * .005; cameraPitch = THREE.MathUtils.clamp(cameraPitch + (e.clientY - lastY) * .004, -.35, 1.05); lastX = e.clientX; lastY = e.clientY; });
renderer.domElement.addEventListener('pointerup', () => dragging = false);
renderer.domElement.addEventListener('wheel', e => { cameraDistance = THREE.MathUtils.clamp(cameraDistance + e.deltaY * .08, 75, 480); }, { passive: true });
addEventListener('keydown', e => { if (e.code === 'Space') { e.preventDefault(); setEngine(!state.engine); } if (e.key.toLowerCase() === 'w') setThrottle(state.throttle + 3); if (e.key.toLowerCase() === 's') setThrottle(state.throttle - 3); if (e.key.toLowerCase() === 'r') reset(); });

function updateParticles(dt) {
  const pos = particleGeo.attributes.position.array;
  for (let i = 0; i < particleCount; i++) {
    const j = i * 3;
    if (pos[j + 1] < -1000 || Math.random() < .035) {
      const a = Math.random() * Math.PI * 2, r = Math.random() * 1.3;
      pos[j] = rocket.position.x + Math.cos(a) * r;
      pos[j + 1] = rocket.position.y + 1 - Math.random() * 2;
      pos[j + 2] = rocket.position.z + Math.sin(a) * r;
      particleVel[i].set(Math.cos(a) * (1 + Math.random() * 4), -12 - Math.random() * 28, Math.sin(a) * (1 + Math.random() * 4));
    } else {
      pos[j] += particleVel[i].x * dt; pos[j + 1] += particleVel[i].y * dt; pos[j + 2] += particleVel[i].z * dt;
      pos[j + 1] -= 13 * dt;
    }
  }
  particleGeo.attributes.position.needsUpdate = true;
}
let previous = performance.now(), fpsFrames = 0, fpsTime = 0;
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - previous) / 1000, .04); previous = now;
  state.elapsed += dt;
  earth.rotation.y += dt * .012; clouds.rotation.y += dt * .017;
  if (state.engine && state.fuel > 0) {
    const thrust = 850000 * state.throttle / 100;
    const mass = 42000 + state.fuel;
    const acceleration = thrust / mass;
    state.vy += (acceleration - gravity(state.altitude)) * dt;
    state.fuel = Math.max(0, state.fuel - (state.throttle / 100) * 125 * dt);
    if (state.fuel <= 0) setEngine(false);
    flame.scale.setScalar(.75 + state.throttle / 100 * .7 + Math.sin(now * .025) * .05);
    flameCore.scale.setScalar(.65 + state.throttle / 100 * .6);
  } else state.vy -= gravity(state.altitude) * dt;
  // A gentle pitch program makes the first test flight turn toward the horizon.
  if (state.altitude > 4) {
    const pitchOver = THREE.MathUtils.smoothstep(state.altitude, 4, 75) * .82;
    rocket.rotation.z = -pitchOver;
    state.vx += Math.sin(pitchOver) * Math.max(0, state.vy) * .018 * dt;
  }
  state.y += state.vy * dt;
  if (state.y < 108) { state.y = 108; state.vy = 0; state.vx *= .96; }
  state.altitude = Math.max(0, state.y - 108);
  state.horizontalSpeed = Math.abs(state.vx);
  state.verticalSpeed = state.vy;
  rocket.position.set(state.vx * .12, state.y, 0);
  updateParticles(dt);
  flame.visible = flameCore.visible = state.engine;
  $('altitude').innerHTML = state.altitude.toFixed(1) + ' <i>km*</i>';
  $('velocity').innerHTML = Math.hypot(state.vy, state.vx * 100).toFixed(0) + ' <i>m/s</i>';
  $('vertical').innerHTML = state.vy.toFixed(1) + ' <i>m/s</i>';
  $('fuel').innerHTML = Math.round(state.fuel).toLocaleString('en-US') + ' <i>kg</i>';
  $('thrust').innerHTML = Math.round(state.engine ? 850 * state.throttle / 100 : 0).toLocaleString('en-US') + ' <i>kN</i>';
  $('fuelbar').style.width = (state.fuel / state.maxFuel * 100) + '%';
  if (state.altitude >= 120 && Math.hypot(state.vy, state.vx * 100) >= 7500) {
    state.orbit = true; $('mission-state').textContent = 'OBJECTIVE ACHIEVED'; $('mission-state').style.color = '#6dffbd';
  } else if (state.altitude > 120) $('mission-state').textContent = 'ALTITUDE TARGET REACHED · BUILD SPEED';
  else if (state.engine) $('mission-state').textContent = 'ASCENT IN PROGRESS';
  else if (state.altitude > 0) $('mission-state').textContent = 'COASTING · ENGINE CUTOFF';
  const target = rocket.position.clone().add(new THREE.Vector3(0, 18, 0));
  const cp = new THREE.Vector3(Math.sin(cameraYaw) * Math.cos(cameraPitch), Math.sin(cameraPitch), Math.cos(cameraYaw) * Math.cos(cameraPitch)).multiplyScalar(cameraDistance).add(target);
  camera.position.lerp(cp, 1 - Math.exp(-dt * 3.2)); camera.lookAt(target);
  fpsFrames++; fpsTime += dt; if (fpsTime > .5) { $('fps').textContent = Math.round(fpsFrames / fpsTime) + ' FPS'; fpsFrames = 0; fpsTime = 0; }
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8)); });
