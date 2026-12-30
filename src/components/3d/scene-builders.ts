import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export interface StudioMaterials {
  satinTitanium: THREE.MeshPhysicalMaterial;
  pearlCeramic: THREE.MeshPhysicalMaterial;
  anodizedObsidian: THREE.MeshPhysicalMaterial;
  phoneBodySteel: THREE.MeshPhysicalMaterial;
  phoneBackGlass: THREE.MeshPhysicalMaterial;
  lensGlassDark: THREE.MeshPhysicalMaterial;
  antennaBand: THREE.MeshStandardMaterial;
  sapphireCore: THREE.MeshPhysicalMaterial;
  opticalCapsule: THREE.MeshPhysicalMaterial;
  uiScreen: THREE.MeshStandardMaterial;
  dockSaucer: THREE.MeshPhysicalMaterial;
  dockRing: THREE.MeshPhysicalMaterial;
  dockGlowRing: THREE.MeshStandardMaterial;
  shadowTexture: THREE.CanvasTexture;
}

export interface FloatingModuleItem {
  id: string;
  group: THREE.Group;
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  phase: number;
  spinRate: number;
}

export interface DockPedestalRig {
  group: THREE.Group;
  lockGlowRing: THREE.Mesh;
  shadow: THREE.Mesh;
}

function createRadialShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const center = size / 2;
    const gradient = ctx.createRadialGradient(center, center, 10, center, center, center);
    gradient.addColorStop(0, "rgba(17, 17, 22, 0.36)");
    gradient.addColorStop(0.42, "rgba(17, 17, 22, 0.16)");
    gradient.addColorStop(0.75, "rgba(17, 17, 22, 0.04)");
    gradient.addColorStop(1, "rgba(17, 17, 22, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#888888";
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 2) {
      const shade = 118 + Math.round(Math.sin(y * 0.43) * 18 + Math.cos(y * 1.37) * 12);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

function createUiScreenTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 340;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#11131A";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#191C26";
    ctx.fillRect(0, 0, width, 42);

    ctx.fillStyle = "#2E3546";
    ctx.fillRect(18, 15, 76, 12);
    ctx.fillStyle = "#3B82F6";
    ctx.fillRect(width - 90, 13, 72, 16);

    ctx.fillStyle = "#161922";
    ctx.fillRect(0, 42, 118, height - 42);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i === 1 ? "#274060" : "#252936";
      ctx.fillRect(16, 62 + i * 28, 86, 14);
    }

    for (let col = 0; col < 3; col++) {
      const x = 136 + col * 120;
      ctx.fillStyle = "#1A1E29";
      ctx.fillRect(x, 60, 108, 64);
      ctx.fillStyle = col === 0 ? "#60A5FA" : "#34D399";
      ctx.fillRect(x + 12, 76, 38, 8);
      ctx.fillStyle = "#D4D8E2";
      ctx.fillRect(x + 12, 94, 72, 12);
    }

    ctx.fillStyle = "#171A23";
    ctx.fillRect(136, 142, 348, 174);
    for (let row = 0; row < 5; row++) {
      const ry = 160 + row * 30;
      ctx.fillStyle = "#262B38";
      ctx.fillRect(152, ry, 180, 10);
      ctx.fillStyle = row === 2 ? "#FBBF24" : "#34D399";
      ctx.fillRect(390, ry, 72, 10);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createStudioMaterials(): StudioMaterials {
  const brushed = createBrushedMetalTexture();
  const uiTex = createUiScreenTexture();

  return {
    satinTitanium: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#E5E8EE"),
      metalness: 0.9,
      roughness: 0.2,
      clearcoat: 0.35,
      clearcoatRoughness: 0.2,
      bumpMap: brushed,
      bumpScale: 0.008,
    }),
    pearlCeramic: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#F7F6F1"),
      metalness: 0.08,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    }),
    anodizedObsidian: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#181A20"),
      metalness: 0.76,
      roughness: 0.26,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
    }),
    phoneBodySteel: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#274060"),
      metalness: 0.86,
      roughness: 0.23,
      clearcoat: 0.42,
      clearcoatRoughness: 0.2,
      bumpMap: brushed,
      bumpScale: 0.007,
    }),
    phoneBackGlass: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#36557A"),
      metalness: 0.2,
      roughness: 0.34,
      clearcoat: 0.55,
      clearcoatRoughness: 0.24,
    }),
    lensGlassDark: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1D2129"),
      metalness: 0.16,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
    }),
    antennaBand: new THREE.MeshStandardMaterial({
      color: new THREE.Color("#111114"),
      metalness: 0.12,
      roughness: 0.65,
    }),
    sapphireCore: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#2563EB"),
      emissive: new THREE.Color("#1D4ED8"),
      emissiveIntensity: 1.05,
      metalness: 0.32,
      roughness: 0.08,
      clearcoat: 1.0,
    }),
    opticalCapsule: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#DCE7F6"),
      metalness: 0.08,
      roughness: 0.06,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.3,
    }),
    uiScreen: new THREE.MeshStandardMaterial({
      map: uiTex,
      roughness: 0.24,
      metalness: 0.15,
      emissive: new THREE.Color("#1E293B"),
      emissiveMap: uiTex,
      emissiveIntensity: 0.55,
    }),
    dockSaucer: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#DFDFD8"),
      metalness: 0.08,
      roughness: 0.4,
      clearcoat: 0.2,
      clearcoatRoughness: 0.3,
    }),
    dockRing: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#C6CBD4"),
      metalness: 0.88,
      roughness: 0.2,
      bumpMap: brushed,
      bumpScale: 0.006,
    }),
    dockGlowRing: new THREE.MeshStandardMaterial({
      color: new THREE.Color("#3B82F6"),
      emissive: new THREE.Color("#2563EB"),
      emissiveIntensity: 0,
      metalness: 0.2,
      roughness: 0.25,
    }),
    shadowTexture: createRadialShadowTexture(),
  };
}

export function buildFloatingModules(materials: StudioMaterials): FloatingModuleItem[] {
  const databaseGroup = new THREE.Group();
  for (let i = -1; i <= 1; i++) {
    const platter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.07, 36),
      i === 0 ? materials.satinTitanium : materials.phoneBodySteel
    );
    platter.position.y = i * 0.12;
    databaseGroup.add(platter);
  }
  const dbSpindle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.1, 0.42, 24),
    materials.sapphireCore
  );
  databaseGroup.add(dbSpindle);

  const apiGroup = new THREE.Group();
  const apiOuter = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.05, 16, 48),
    materials.phoneBodySteel
  );
  const apiInner = new THREE.Mesh(
    new THREE.TorusGeometry(0.21, 0.036, 14, 36),
    materials.anodizedObsidian
  );
  apiInner.rotation.y = Math.PI / 2;
  const apiNode = new THREE.Mesh(
    new RoundedBoxGeometry(0.18, 0.18, 0.18, 3, 0.04),
    materials.sapphireCore
  );
  apiGroup.add(apiOuter, apiInner, apiNode);

  const fiscalGroup = new THREE.Group();
  const fiscalVault = new THREE.Mesh(
    new RoundedBoxGeometry(0.42, 0.5, 0.28, 4, 0.055),
    materials.anodizedObsidian
  );
  const fiscalStrap = new THREE.Mesh(
    new RoundedBoxGeometry(0.46, 0.16, 0.31, 3, 0.03),
    materials.phoneBodySteel
  );
  fiscalStrap.position.y = 0.07;
  const fiscalSeal = new THREE.Mesh(
    new RoundedBoxGeometry(0.2, 0.07, 0.34, 2, 0.015),
    materials.sapphireCore
  );
  fiscalSeal.position.y = 0.07;
  fiscalGroup.add(fiscalVault, fiscalStrap, fiscalSeal);

  const uiGroup = new THREE.Group();
  const uiChassis = new THREE.Mesh(
    new RoundedBoxGeometry(0.76, 0.52, 0.06, 4, 0.035),
    materials.satinTitanium
  );
  const uiPanel = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.44), materials.uiScreen);
  uiPanel.position.z = 0.033;
  const uiBack = new THREE.Mesh(
    new RoundedBoxGeometry(0.64, 0.42, 0.038, 3, 0.02),
    materials.phoneBodySteel
  );
  uiBack.position.z = -0.02;
  uiGroup.add(uiChassis, uiPanel, uiBack);

  const queueGroup = new THREE.Group();
  const capGeo = new THREE.CapsuleGeometry(0.09, 0.28, 10, 20);
  const q1 = new THREE.Mesh(capGeo, materials.anodizedObsidian);
  q1.position.set(-0.18, 0.06, 0);
  const q2 = new THREE.Mesh(capGeo, materials.phoneBodySteel);
  q2.position.set(0, -0.04, 0.05);
  const q3 = new THREE.Mesh(capGeo, materials.pearlCeramic);
  q3.position.set(0.18, 0.04, -0.04);
  queueGroup.add(q1, q2, q3);

  const infraGroup = new THREE.Group();
  const infraCube = new THREE.Mesh(
    new RoundedBoxGeometry(0.42, 0.42, 0.42, 4, 0.065),
    materials.pearlCeramic
  );
  const infraBand = new THREE.Mesh(
    new RoundedBoxGeometry(0.46, 0.13, 0.46, 3, 0.03),
    materials.phoneBodySteel
  );
  const infraPin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.48, 24),
    materials.satinTitanium
  );
  infraGroup.add(infraCube, infraBand, infraPin);

  const items: FloatingModuleItem[] = [
    { id: "database", group: databaseGroup, offsetX: -1.62, offsetY: 1.02, offsetZ: -0.22, phase: 0.2, spinRate: 0.45 },
    { id: "api", group: apiGroup, offsetX: 1.66, offsetY: 0.96, offsetZ: 0.18, phase: 1.3, spinRate: -0.5 },
    { id: "fiscal", group: fiscalGroup, offsetX: -1.68, offsetY: -0.95, offsetZ: 0.3, phase: 2.4, spinRate: 0.36 },
    { id: "interface", group: uiGroup, offsetX: 1.56, offsetY: -0.96, offsetZ: 0.36, phase: 3.5, spinRate: -0.32 },
    { id: "queues", group: queueGroup, offsetX: -0.1, offsetY: 1.35, offsetZ: -0.48, phase: 4.7, spinRate: 0.42 },
    { id: "infra", group: infraGroup, offsetX: 0.14, offsetY: -1.32, offsetZ: -0.36, phase: 5.8, spinRate: -0.38 },
  ];

  for (const item of items) {
    item.group.scale.setScalar(0.001);
  }

  return items;
}

export function buildDockPedestal(materials: StudioMaterials): DockPedestalRig {
  const group = new THREE.Group();

  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.95, 0.0),
    new THREE.Vector2(1.12, 0.14),
    new THREE.Vector2(2.1, 0.28),
    new THREE.Vector2(2.3, 0.31),
    new THREE.Vector2(2.34, 0.2),
    new THREE.Vector2(2.16, -0.06),
    new THREE.Vector2(1.38, -0.18),
    new THREE.Vector2(0.0, -0.18),
  ];

  const saucerMesh = new THREE.Mesh(
    new THREE.LatheGeometry(profile, 72),
    materials.dockSaucer
  );

  const wellPad = new THREE.Mesh(
    new THREE.CylinderGeometry(0.94, 0.94, 0.03, 56),
    materials.anodizedObsidian
  );
  wellPad.position.y = 0.015;

  const lockGlowRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.02, 0.026, 18, 64),
    materials.dockGlowRing
  );
  lockGlowRing.rotation.x = Math.PI / 2;
  lockGlowRing.position.y = 0.145;

  const innerTrim = new THREE.Mesh(
    new THREE.TorusGeometry(1.14, 0.02, 16, 64),
    materials.dockRing
  );
  innerTrim.rotation.x = Math.PI / 2;
  innerTrim.position.y = 0.15;

  const outerRim = new THREE.Mesh(
    new THREE.TorusGeometry(2.26, 0.018, 14, 72),
    materials.dockRing
  );
  outerRim.rotation.x = Math.PI / 2;
  outerRim.position.y = 0.305;

  const shadowMat = new THREE.MeshBasicMaterial({
    map: materials.shadowTexture,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
  });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.6), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.2;

  group.add(saucerMesh, wellPad, lockGlowRing, innerTrim, outerRim, shadow);
  return { group, lockGlowRing, shadow };
}

export function disposeObjectTree(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of mats) {
        if (mat && typeof mat.dispose === "function") {
          if ("map" in mat && mat.map instanceof THREE.Texture) {
            mat.map.dispose();
          }
          if ("bumpMap" in mat && mat.bumpMap instanceof THREE.Texture) {
            mat.bumpMap.dispose();
          }
          if ("emissiveMap" in mat && mat.emissiveMap instanceof THREE.Texture) {
            mat.emissiveMap.dispose();
          }
          mat.dispose();
        }
      }
    }
  });
}
