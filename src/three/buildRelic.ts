import * as THREE from 'three';
import type { CharacterId } from '../data/characters';
import {
  createCarbonFiberTexture,
  createHexShieldTexture,
  createSiliconCircuitTexture,
} from './textures';

export interface ExplodeTarget {
  object: THREE.Object3D;
  basePos: THREE.Vector3;
  offset: THREE.Vector3;
}

export interface RelicRig {
  group: THREE.Group;
  explodeTargets: ExplodeTarget[];
  accentColor: number;
  animate: (dt: number, elapsed: number, burst: number) => void;
  dispose: () => void;
}

const _mat4 = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _pos = new THREE.Vector3();
const _scale = new THREE.Vector3(1, 1, 1);

function registerExplode(
  list: ExplodeTarget[],
  object: THREE.Object3D,
  offsetX: number,
  offsetY: number,
  offsetZ: number
) {
  list.push({
    object,
    basePos: object.position.clone(),
    offset: new THREE.Vector3(offsetX, offsetY, offsetZ),
  });
}

function makeGearShape(outerR: number, innerR: number, teeth: number): THREE.Shape {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.45;
    const a3 = a0 + step * 0.72;
    const p0x = Math.cos(a0) * innerR;
    const p0y = Math.sin(a0) * innerR;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);
    shape.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR * 0.62, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return shape;
}

function makeHexShape(radius: number): THREE.Shape {
  const s = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

function disposeGroup(group: THREE.Group, extraTextures: THREE.Texture[]) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  group.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      if (mesh.geometry) geometries.add(mesh.geometry);
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => materials.add(m));
      } else if (mesh.material) {
        materials.add(mesh.material);
      }
    }
  });

  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
  extraTextures.forEach((t) => t.dispose());
}

/**
 * 1. PYRO-AI: Tensor Core (Nested Gimbal Rings + Twin Cyber-Pythons + Neural Node Cloud)
 */
function buildPyroAiRelic(isSoftwareGl: boolean, maxAnisotropy: number): RelicRig {
  const group = new THREE.Group();
  const explodeTargets: ExplodeTarget[] = [];
  const carbonTex = createCarbonFiberTexture(maxAnisotropy);

  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xeab308,
    metalness: 0.94,
    roughness: 0.18,
    clearcoat: 0.7,
    anisotropy: 0.75,
  });

  const cobaltMat = new THREE.MeshPhysicalMaterial({
    color: 0x1d4ed8,
    map: carbonTex,
    metalness: 0.55,
    roughness: 0.34,
    clearcoat: 0.85,
  });

  const glassCoreMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    metalness: 0.05,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.85,
    transparent: true,
    opacity: isSoftwareGl ? 0.58 : 0.95,
    ior: 1.75,
    thickness: 1.4,
    attenuationColor: new THREE.Color(0x2563eb),
    clearcoat: 1,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.35,
  });

  const glowGoldMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xeab308,
    emissiveIntensity: 1.6,
    roughness: 0.25,
    metalness: 0.2,
  });

  // Inner crystalline neural core
  const innerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.46, 0), glassCoreMat);
  innerCore.castShadow = true;
  innerCore.renderOrder = 2;
  group.add(innerCore);

  const hotSeed = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), glowGoldMat);
  group.add(hotSeed);
  registerExplode(explodeTargets, hotSeed, 0, 0.5, 0);

  // Outer rotating gimbal rings
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.055, 20, 96), cobaltMat);
  ring1.castShadow = true;
  group.add(ring1);
  registerExplode(explodeTargets, ring1, 0, 0.35, 0.45);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.042, 20, 96), goldMat);
  ring2.rotation.x = Math.PI / 3;
  ring2.castShadow = true;
  group.add(ring2);
  registerExplode(explodeTargets, ring2, 0.45, -0.1, -0.3);

  const ring3 = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.035, 16, 108), cobaltMat);
  ring3.rotation.y = Math.PI / 4;
  ring3.rotation.x = -Math.PI / 5;
  group.add(ring3);
  registerExplode(explodeTargets, ring3, -0.5, 0.25, -0.3);

  // Twin Cyber-Python braided energy helices
  const createSnakeCurve = (phase: number) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const angle = t * Math.PI * 3.2 + phase;
      const rad = 1.48 + Math.sin(t * Math.PI * 2) * 0.14;
      pts.push(new THREE.Vector3(Math.cos(angle) * rad, (t - 0.5) * 1.9, Math.sin(angle) * rad));
    }
    return new THREE.CatmullRomCurve3(pts);
  };

  const pythonA = new THREE.Mesh(
    new THREE.TubeGeometry(createSnakeCurve(0), 64, 0.055, 12, false),
    cobaltMat
  );
  const pythonB = new THREE.Mesh(
    new THREE.TubeGeometry(createSnakeCurve(Math.PI), 64, 0.048, 12, false),
    goldMat
  );
  group.add(pythonA, pythonB);
  registerExplode(explodeTargets, pythonA, -0.85, 0.15, 0);
  registerExplode(explodeTargets, pythonB, 0.85, -0.15, 0);

  // Instanced orbiting neural tensor nodes (32 nodes)
  const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0x3b82f6,
    emissiveIntensity: 1.2,
    roughness: 0.2,
    metalness: 0.8,
  });
  const nodeCount = 32;
  const nodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
  nodes.frustumCulled = false;
  const nodeAngles = Array.from({ length: nodeCount }, (_, i) => ({
    theta: (i / nodeCount) * Math.PI * 2,
    phi: Math.sin(i * 1.7) * 0.9,
    radius: 1.55 + (i % 3) * 0.22,
    speed: 0.4 + (i % 4) * 0.18,
  }));
  group.add(nodes);

  group.position.y = 1.65;

  return {
    group,
    explodeTargets,
    accentColor: 0xeab308,
    animate: (dt, elapsed, burst) => {
      const spinMul = 1 + burst * 5.2;
      innerCore.rotation.y += dt * 0.65 * spinMul;
      innerCore.rotation.x += dt * 0.35 * spinMul;
      hotSeed.rotation.y -= dt * 1.4 * spinMul;
      hotSeed.scale.setScalar(1 + burst * 0.45 + Math.sin(elapsed * 3) * 0.05);

      ring1.rotation.z += dt * 0.9 * spinMul;
      ring1.rotation.x += dt * 0.35 * spinMul;
      ring2.rotation.y -= dt * 0.72 * spinMul;
      ring2.rotation.z += dt * 0.28 * spinMul;
      ring3.rotation.x += dt * 0.48 * spinMul;
      ring3.rotation.y += dt * 0.3 * spinMul;

      pythonA.rotation.y += dt * 0.3 * spinMul;
      pythonB.rotation.y += dt * 0.3 * spinMul;

      glowGoldMat.emissiveIntensity = 1.6 + burst * 2.4;
      innerCore.scale.setScalar(1 + burst * 0.18);

      nodeAngles.forEach((n, i) => {
        const a = n.theta + elapsed * n.speed * (1 + burst * 2.5);
        const r = n.radius * (1 - burst * 0.38);
        _pos.set(
          Math.cos(a) * r,
          Math.sin(n.phi + elapsed * 0.9) * (0.9 + burst * 0.5),
          Math.sin(a) * r
        );
        _quat.setFromEuler(new THREE.Euler(a, elapsed, 0));
        _scale.setScalar(0.85 + burst * 0.6);
        _mat4.compose(_pos, _quat, _scale);
        nodes.setMatrixAt(i, _mat4);
      });
      nodes.instanceMatrix.needsUpdate = true;
    },
    dispose: () => disposeGroup(group, [carbonTex]),
  };
}

/**
 * 2. RUST-TITAN: Borrow Checker Aegis (Hexagonal Gear Shield + Plasma Reactor + War Hammer)
 */
function buildRustTitanRelic(_isSoftwareGl: boolean, maxAnisotropy: number): RelicRig {
  const group = new THREE.Group();
  const explodeTargets: ExplodeTarget[] = [];
  const hexTex = createHexShieldTexture(maxAnisotropy);

  const copperMat = new THREE.MeshPhysicalMaterial({
    color: 0xd9622b,
    metalness: 0.88,
    roughness: 0.3,
    clearcoat: 0.3,
    anisotropy: 0.65,
  });

  const titaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0x33363d,
    metalness: 0.92,
    roughness: 0.38,
  });

  const hexFaceMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: hexTex,
    emissive: 0xd9561b,
    emissiveMap: hexTex,
    emissiveIntensity: 0.85,
    metalness: 0.5,
    roughness: 0.32,
  });

  const reactorMat = new THREE.MeshStandardMaterial({
    color: 0xfdba74,
    emissive: 0xf97316,
    emissiveIntensity: 2.0,
    roughness: 0.2,
    metalness: 0.2,
  });

  // Main hexagonal shield body
  const shieldGroup = new THREE.Group();
  shieldGroup.position.set(-0.35, 1.55, 0.15);

  const shieldBack = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeHexShape(1.08), {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 2,
    }),
    titaniumMat
  );
  shieldBack.position.z = -0.1;
  shieldBack.castShadow = true;
  shieldGroup.add(shieldBack);

  const shieldPlate = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeHexShape(0.88), {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 1,
    }),
    hexFaceMat
  );
  shieldPlate.position.z = 0.1;
  shieldGroup.add(shieldPlate);
  registerExplode(explodeTargets, shieldPlate, 0, 0, 0.55);

  // Industrial gear crown ring behind shield
  const gearMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(makeGearShape(1.22, 0.96, 14), {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 2,
    }),
    copperMat
  );
  gearMesh.position.z = -0.26;
  gearMesh.castShadow = true;
  shieldGroup.add(gearMesh);
  registerExplode(explodeTargets, gearMesh, 0, 0, -0.58);

  // Center reactor core
  const reactorRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.055, 16, 48), copperMat);
  reactorRing.position.z = 0.18;
  shieldGroup.add(reactorRing);
  registerExplode(explodeTargets, reactorRing, 0, 0, 0.85);

  const reactorOrb = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 32), reactorMat);
  reactorOrb.rotation.x = Math.PI / 2;
  reactorOrb.position.z = 0.18;
  shieldGroup.add(reactorOrb);
  registerExplode(explodeTargets, reactorOrb, 0, 0, 1.05);

  group.add(shieldGroup);

  // Zero-Cost War Hammer tilted alongside shield
  const hammerGroup = new THREE.Group();
  hammerGroup.position.set(1.18, 1.48, -0.1);
  hammerGroup.rotation.z = -0.32;
  hammerGroup.rotation.y = -0.25;

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 2.35, 16), titaniumMat);
  handle.castShadow = true;
  hammerGroup.add(handle);

  const headCore = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.48, 0.52), titaniumMat);
  headCore.position.y = 0.92;
  headCore.castShadow = true;
  hammerGroup.add(headCore);

  const headGlow = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.14, 0.56), reactorMat);
  headGlow.position.y = 0.92;
  hammerGroup.add(headGlow);

  const capL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.58, 0.62), copperMat);
  capL.position.set(-0.5, 0.92, 0);
  const capR = capL.clone();
  capR.position.x = 0.5;
  hammerGroup.add(capL, capR);

  group.add(hammerGroup);
  registerExplode(explodeTargets, hammerGroup, 0.85, 0.2, -0.25);

  // Shockwave ring on ground for ult burst
  const shockRing = new THREE.Mesh(
    new THREE.RingGeometry(0.65, 0.82, 6),
    new THREE.MeshBasicMaterial({
      color: 0xf97316,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    })
  );
  shockRing.rotation.x = -Math.PI / 2;
  shockRing.position.y = 0.06;
  group.add(shockRing);

  return {
    group,
    explodeTargets,
    accentColor: 0xe06d32,
    animate: (dt, elapsed, burst) => {
      gearMesh.rotation.z += dt * (0.28 + burst * 2.8);
      reactorMat.emissiveIntensity = 1.9 + Math.sin(elapsed * 3.5) * 0.35 + burst * 2.5;
      hexFaceMat.emissiveIntensity = 0.8 + burst * 1.4;

      // Subtle hammer slam recoil on burst
      hammerGroup.rotation.z = -0.32 - Math.sin(burst * Math.PI) * 0.58;
      hammerGroup.position.y = 1.48 + Math.sin(elapsed * 1.8) * 0.05 - Math.sin(burst * Math.PI) * 0.45;
      shieldGroup.position.y = 1.55 + Math.sin(elapsed * 1.6) * 0.04;

      const sMat = shockRing.material as THREE.MeshBasicMaterial;
      if (burst > 0.02) {
        const exp = 1 + (1 - burst) * 3.2;
        shockRing.scale.setScalar(exp);
        sMat.opacity = burst * 0.78;
      } else {
        sMat.opacity = 0;
      }
    },
    dispose: () => disposeGroup(group, [hexTex]),
  };
}

/**
 * 3. V8-SPECTRE: Dual Callback Blades + 8 Radial V8 Engine Piston Thrusters
 */
function buildV8SpectreRelic(_isSoftwareGl: boolean, maxAnisotropy: number): RelicRig {
  const group = new THREE.Group();
  const explodeTargets: ExplodeTarget[] = [];
  const carbonTex = createCarbonFiberTexture(maxAnisotropy);

  const carbonMat = new THREE.MeshPhysicalMaterial({
    color: 0x16181f,
    map: carbonTex,
    metalness: 0.45,
    roughness: 0.36,
    clearcoat: 0.75,
  });

  const yellowPlasmaMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf7df1e,
    emissiveIntensity: 1.75,
    roughness: 0.15,
    metalness: 0.3,
  });

  const blueAccentMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x0ea5e9,
    emissiveIntensity: 1.2,
    roughness: 0.25,
    metalness: 0.4,
  });

  const createBlade = () => {
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, -0.1);
    bladeShape.lineTo(1.55, -0.02);
    bladeShape.lineTo(1.92, 0.14);
    bladeShape.lineTo(1.38, 0.18);
    bladeShape.lineTo(0, 0.1);
    bladeShape.closePath();

    const bGroup = new THREE.Group();
    const edge = new THREE.Mesh(
      new THREE.ExtrudeGeometry(bladeShape, {
        depth: 0.032,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.012,
        bevelSegments: 2,
      }),
      yellowPlasmaMat
    );
    edge.position.z = -0.016;
    bGroup.add(edge);

    const spine = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.075), carbonMat);
    spine.position.set(0.55, 0.04, 0);
    bGroup.add(spine);

    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.56, 10), carbonMat);
    hilt.rotation.z = Math.PI / 2;
    hilt.position.x = -0.28;
    bGroup.add(hilt);

    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.36, 0.14), blueAccentMat);
    guard.position.x = -0.02;
    bGroup.add(guard);

    return bGroup;
  };

  const bladeA = createBlade();
  bladeA.position.set(-0.22, 1.52, 0.12);
  bladeA.rotation.z = 0.58;
  group.add(bladeA);
  registerExplode(explodeTargets, bladeA, -0.55, 0.35, 0.45);

  const bladeB = createBlade();
  bladeB.position.set(0.22, 1.52, -0.12);
  bladeB.rotation.z = Math.PI - 0.58;
  bladeB.rotation.y = Math.PI;
  group.add(bladeB);
  registerExplode(explodeTargets, bladeB, 0.55, -0.25, -0.45);

  // 8 V8 piston thruster fins arrayed radially behind the blades
  const pistonHub = new THREE.Group();
  pistonHub.position.set(0, 1.55, -0.45);

  const pistonGeo = new THREE.CylinderGeometry(0.09, 0.105, 0.38, 16);
  const pistonMesh = new THREE.InstancedMesh(pistonGeo, carbonMat, 8);
  const pistonCapGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.05, 16);
  const pistonCaps = new THREE.InstancedMesh(pistonCapGeo, yellowPlasmaMat, 8);
  pistonMesh.frustumCulled = false;
  pistonCaps.frustumCulled = false;

  pistonHub.add(pistonMesh, pistonCaps);
  group.add(pistonHub);
  registerExplode(explodeTargets, pistonHub, 0, 0.1, -0.75);

  // Async Event Loop ribbon torus
  const ribbonA = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.018, 12, 96), blueAccentMat);
  ribbonA.rotation.x = Math.PI / 2.25;
  ribbonA.position.y = 1.5;
  group.add(ribbonA);

  const ribbonB = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.014, 12, 96), yellowPlasmaMat);
  ribbonB.rotation.x = -Math.PI / 2.6;
  ribbonB.rotation.y = 0.5;
  ribbonB.position.y = 1.5;
  group.add(ribbonB);

  return {
    group,
    explodeTargets,
    accentColor: 0xf7df1e,
    animate: (dt, elapsed, burst) => {
      const speed = 1 + burst * 8.5;
      ribbonA.rotation.z += dt * 1.4 * speed;
      ribbonB.rotation.z -= dt * 2.1 * speed;
      pistonHub.rotation.z += dt * 0.4 * speed;

      bladeA.position.y = 1.52 + Math.sin(elapsed * 2.4) * 0.06;
      bladeB.position.y = 1.52 + Math.cos(elapsed * 2.4) * 0.06;
      if (burst > 0.05) {
        bladeA.rotation.z = 0.58 + elapsed * 0.12 * burst + Math.sin(burst * Math.PI) * 1.4;
        bladeB.rotation.z = Math.PI - 0.58 - Math.sin(burst * Math.PI) * 1.4;
      } else {
        bladeA.rotation.z = 0.58 + Math.sin(elapsed * 1.5) * 0.05;
        bladeB.rotation.z = Math.PI - 0.58 - Math.sin(elapsed * 1.5) * 0.05;
      }

      // Async firing order across 8 V8 pistons
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const side = i < 4 ? -1 : 1;
        const idx = i % 4;
        const fanAngle = side * (0.45 + idx * 0.24);
        const stroke = Math.sin(elapsed * (6 + burst * 18) + i * 0.9) * 0.1;
        const r = 0.72 + stroke;
        _pos.set(Math.sin(fanAngle) * r, (idx - 1.5) * 0.28, -0.05);
        _quat.setFromEuler(new THREE.Euler(0, 0, -fanAngle));
        _mat4.compose(_pos, _quat, _scale);
        pistonMesh.setMatrixAt(i, _mat4);

        _pos.set(Math.sin(fanAngle) * (r + 0.21), (idx - 1.5) * 0.28, -0.05);
        _mat4.compose(_pos, _quat, _scale);
        pistonCaps.setMatrixAt(i, _mat4);
        void ang;
      }
      pistonMesh.instanceMatrix.needsUpdate = true;
      pistonCaps.instanceMatrix.needsUpdate = true;
      yellowPlasmaMat.emissiveIntensity = 1.7 + burst * 2.2;
    },
    dispose: () => disposeGroup(group, [carbonTex]),
  };
}

/**
 * 4. FLUTTER-VALKYRIE: Impeller Lance + 6-Part Glass Prism Widget Wings + Halo
 */
function buildFlutterValkyrieRelic(isSoftwareGl: boolean, _maxAnisotropy: number): RelicRig {
  const group = new THREE.Group();
  const explodeTargets: ExplodeTarget[] = [];

  const ceramicMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    metalness: 0.25,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const cyanPrismMat = new THREE.MeshPhysicalMaterial({
    color: 0x22d3ee,
    metalness: 0.12,
    roughness: 0.06,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: true,
    opacity: isSoftwareGl ? 0.56 : 0.92,
    ior: 1.65,
    thickness: 0.9,
    attenuationColor: new THREE.Color(0x0284c7),
    emissive: 0x06b6d4,
    emissiveIntensity: 0.55,
    side: THREE.DoubleSide,
  });

  const deepBlueMat = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    metalness: 0.72,
    roughness: 0.2,
    clearcoat: 0.8,
  });

  // Impeller Lance centered vertically
  const lanceGroup = new THREE.Group();
  lanceGroup.position.set(0, 1.5, 0.2);

  const shaftPts = [
    new THREE.Vector2(0.015, -1.25),
    new THREE.Vector2(0.04, -0.6),
    new THREE.Vector2(0.045, 0.35),
    new THREE.Vector2(0.095, 0.55),
    new THREE.Vector2(0.032, 0.72),
  ];
  const shaft = new THREE.Mesh(new THREE.LatheGeometry(shaftPts, 24), ceramicMat);
  shaft.castShadow = true;
  lanceGroup.add(shaft);

  const prismCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), cyanPrismMat);
  prismCrystal.position.y = 1.06;
  prismCrystal.scale.set(0.85, 1.35, 0.85);
  prismCrystal.renderOrder = 2;
  lanceGroup.add(prismCrystal);
  registerExplode(explodeTargets, prismCrystal, 0, 0.55, 0);

  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.018, 12, 64), deepBlueMat);
  halo.position.y = 1.06;
  halo.rotation.x = Math.PI / 2.2;
  lanceGroup.add(halo);
  registerExplode(explodeTargets, halo, 0, 0.75, 0);

  group.add(lanceGroup);

  // 6 Layered geometric prism wings (3 left, 3 right)
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0);
  wingShape.lineTo(1.55, 0.42);
  wingShape.lineTo(1.92, 0.28);
  wingShape.lineTo(0.28, -0.2);
  wingShape.closePath();

  const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });

  const wings: { mesh: THREE.Group; side: number; index: number }[] = [];
  for (let side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const wGroup = new THREE.Group();
      const glassBlade = new THREE.Mesh(wingGeo, cyanPrismMat);
      glassBlade.renderOrder = 3;
      const trimBar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.07), ceramicMat);
      trimBar.position.set(0.65, 0.14, 0.02);
      trimBar.rotation.z = 0.24;
      wGroup.add(glassBlade, trimBar);

      wGroup.position.set(side * 0.28, 1.55 + (1 - i) * 0.24, -0.2);
      wGroup.scale.set(side * (1 - i * 0.1), 1 - i * 0.12, 1);
      wGroup.rotation.z = side * (0.28 - i * 0.38);
      group.add(wGroup);
      wings.push({ mesh: wGroup, side, index: i });
      registerExplode(explodeTargets, wGroup, side * (0.45 + i * 0.18), (1 - i) * 0.28, -0.35);
    }
  }

  return {
    group,
    explodeTargets,
    accentColor: 0x22d3ee,
    animate: (dt, elapsed, burst) => {
      prismCrystal.rotation.y += dt * (1.2 + burst * 5.0);
      halo.rotation.z += dt * (0.7 + burst * 3.8);
      lanceGroup.position.y = 1.5 + Math.sin(elapsed * 2.0) * 0.08 + burst * 0.25;
      cyanPrismMat.emissiveIntensity = 0.55 + burst * 1.9;

      wings.forEach(({ mesh, side, index }) => {
        const baseZ = side * (0.28 - index * 0.38);
        const flap = Math.sin(elapsed * 2.2 + index * 0.5) * 0.06;
        const flare = burst * side * 0.25;
        mesh.rotation.z = baseZ + flap + flare;
      });
    },
    dispose: () => disposeGroup(group, []),
  };
}

/**
 * 5. C-PRIME: Pointer Railgun + Silicon CPU Housing + Raw Memory Core Cell
 */
function buildCPrimeRelic(_isSoftwareGl: boolean, maxAnisotropy: number): RelicRig {
  const group = new THREE.Group();
  const explodeTargets: ExplodeTarget[] = [];
  const pcbTex = createSiliconCircuitTexture(maxAnisotropy);

  const silverMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbd5e1,
    metalness: 0.96,
    roughness: 0.2,
    anisotropy: 0.85,
  });

  const navySteelMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e3a8a,
    metalness: 0.72,
    roughness: 0.32,
  });

  const pcbMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: pcbTex,
    roughness: 0.35,
    metalness: 0.55,
  });

  const goldPinMat = new THREE.MeshStandardMaterial({
    color: 0xd4a543,
    metalness: 0.96,
    roughness: 0.22,
  });

  const railEnergyMat = new THREE.MeshStandardMaterial({
    color: 0x93c5fd,
    emissive: 0x3b82f6,
    emissiveIntensity: 1.75,
    roughness: 0.15,
    metalness: 0.2,
  });

  const gunGroup = new THREE.Group();
  gunGroup.position.set(0, 1.56, 0);
  gunGroup.rotation.y = -0.35;

  // Exposed Silicon CPU Receiver Housing
  const receiver = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.56, 0.42), pcbMat);
  receiver.position.x = -0.6;
  receiver.castShadow = true;
  gunGroup.add(receiver);

  // Twin electromagnetic rail barrels
  const railTop = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.11, 0.22), silverMat);
  railTop.position.set(0.72, 0.14, 0);
  railTop.castShadow = true;
  gunGroup.add(railTop);
  registerExplode(explodeTargets, railTop, 0, 0.42, 0);

  const railBottom = railTop.clone();
  railBottom.position.y = -0.14;
  gunGroup.add(railBottom);
  registerExplode(explodeTargets, railBottom, 0, -0.42, 0);

  // Glowing bare-metal beam core between rails
  const beamCore = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.055, 0.075), railEnergyMat);
  beamCore.position.set(0.72, 0, 0);
  gunGroup.add(beamCore);

  // 20 Golden CPU Micro-pins along the top/bottom rail seam
  const pinGeo = new THREE.BoxGeometry(0.04, 0.08, 0.28);
  const pins = new THREE.InstancedMesh(pinGeo, goldPinMat, 20);
  for (let i = 0; i < 20; i++) {
    const px = -0.1 + i * 0.085;
    _pos.set(px, i % 2 === 0 ? 0.22 : -0.22, 0);
    _quat.identity();
    _mat4.compose(_pos, _quat, _scale);
    pins.setMatrixAt(i, _mat4);
  }
  pins.instanceMatrix.needsUpdate = true;
  gunGroup.add(pins);

  // Magnetic coil rings
  for (let i = 0; i < 3; i++) {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.032, 14, 24), navySteelMat);
    coil.rotation.y = Math.PI / 2;
    coil.position.set(0.15 + i * 0.56, 0, 0);
    gunGroup.add(coil);
  }

  // Raw Memory Core Hexagonal Battery Cell
  const batteryGroup = new THREE.Group();
  batteryGroup.position.set(-1.38, -0.15, 0.15);
  const batHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.34, 6), silverMat);
  batHousing.rotation.x = Math.PI / 2;
  const batCore = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.38, 6), railEnergyMat);
  batCore.rotation.x = Math.PI / 2;
  batteryGroup.add(batHousing, batCore);
  gunGroup.add(batteryGroup);
  registerExplode(explodeTargets, batteryGroup, -0.58, -0.35, 0.35);

  group.add(gunGroup);

  // EMP shock sphere on Kernel Panic burst
  const empSphere = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.75, 2),
    new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0,
    })
  );
  empSphere.position.set(0.3, 1.56, 0);
  group.add(empSphere);

  return {
    group,
    explodeTargets,
    accentColor: 0x60a5fa,
    animate: (dt, elapsed, burst) => {
      gunGroup.position.y = 1.56 + Math.sin(elapsed * 1.7) * 0.04;
      railEnergyMat.emissiveIntensity = 1.65 + Math.sin(elapsed * 4) * 0.25 + burst * 3.0;
      beamCore.scale.y = 1 + burst * 2.1;

      const eMat = empSphere.material as THREE.MeshBasicMaterial;
      if (burst > 0.02) {
        empSphere.scale.setScalar(1 + (1 - burst) * 2.8);
        empSphere.rotation.y += dt * 3.2;
        eMat.opacity = burst * 0.55;
      } else {
        eMat.opacity = 0;
      }
    },
    dispose: () => disposeGroup(group, [pcbTex]),
  };
}

export function buildCharacterRelic(
  id: CharacterId,
  isSoftwareGl: boolean,
  maxAnisotropy: number
): RelicRig {
  switch (id) {
    case 'pyro-ai':
      return buildPyroAiRelic(isSoftwareGl, maxAnisotropy);
    case 'rust-titan':
      return buildRustTitanRelic(isSoftwareGl, maxAnisotropy);
    case 'v8-spectre':
      return buildV8SpectreRelic(isSoftwareGl, maxAnisotropy);
    case 'flutter-valkyrie':
      return buildFlutterValkyrieRelic(isSoftwareGl, maxAnisotropy);
    case 'c-prime':
      return buildCPrimeRelic(isSoftwareGl, maxAnisotropy);
  }
}
