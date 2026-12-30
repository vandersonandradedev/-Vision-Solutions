import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { StudioMaterials } from "./scene-builders";

export interface IPhoneRig {
  group: THREE.Group;
  displayLayer: THREE.Group;
  frameLayer: THREE.Group;
  logicBoardLayer: THREE.Group;
  batteryLayer: THREE.Group;
  rearGlassLayer: THREE.Group;
  contactShadow: THREE.Mesh;
}

const PHONE_W = 1.52;
const PHONE_H = 3.12;
const PHONE_R = 0.25;

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const radius = Math.min(r, hw * 0.9, hh * 0.9);
  const shape = new THREE.Shape();

  shape.moveTo(-hw + radius, -hh);
  shape.lineTo(hw - radius, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + radius);
  shape.lineTo(hw, hh - radius);
  shape.quadraticCurveTo(hw, hh, hw - radius, hh);
  shape.lineTo(-hw + radius, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - radius);
  shape.lineTo(-hw, -hh + radius);
  shape.quadraticCurveTo(-hw, -hh, -hw + radius, -hh);
  return shape;
}

function createNormalizedRoundedPlane(w: number, h: number, r: number): THREE.ShapeGeometry {
  const shape = createRoundedRectShape(w, h, r);
  const geo = new THREE.ShapeGeometry(shape, 20);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;

  if (pos && uv) {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      uv.setXY(i, (x + w * 0.5) / w, (y + h * 0.5) / h);
    }
    uv.needsUpdate = true;
  }

  return geo;
}

function createVisionChevronShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.1, 0.12);
  s.lineTo(-0.045, 0.12);
  s.lineTo(0, -0.02);
  s.lineTo(0.045, 0.12);
  s.lineTo(0.1, 0.12);
  s.lineTo(0.024, -0.12);
  s.lineTo(-0.024, -0.12);
  s.closePath();
  return s;
}

function createMicroLithographyTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#11141C";
    ctx.fillRect(0, 0, w, h);

    // Fine gold/copper horizontal bus traces
    ctx.strokeStyle = "rgba(180, 142, 84, 0.42)";
    ctx.lineWidth = 2;
    for (let y = 32; y < h - 32; y += 16) {
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(w - 28, y);
      ctx.stroke();
    }

    // Crisp silver vertical signal channels
    ctx.strokeStyle = "rgba(147, 197, 253, 0.25)";
    ctx.lineWidth = 1.5;
    for (let x = 44; x < w - 44; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 40);
      ctx.lineTo(x, h - 40);
      ctx.stroke();
    }

    // BGA micro-capacitor pads grid
    for (let py = 80; py < h - 80; py += 64) {
      for (let px = 60; px < w - 60; px += 46) {
        ctx.fillStyle = "#2A3040";
        ctx.fillRect(px, py, 22, 12);
        ctx.fillStyle = "#B89763";
        ctx.fillRect(px, py, 5, 12);
        ctx.fillRect(px + 17, py, 5, 12);
      }
    }

    ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
    ctx.font = "600 18px ui-monospace, monospace";
    ctx.fillText("VISION PCB REV 4.2", 42, 56);
    ctx.fillText("HIGH-DENSITY BGA", 42, h - 42);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createBatteryStencilTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#1A1D24";
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, size - 48, size - 48);

    ctx.fillStyle = "#94A3B8";
    ctx.font = "700 26px system-ui, -apple-system, sans-serif";
    ctx.fillText("VISION POWER CELL", 52, 92);

    ctx.fillStyle = "#E2E8F0";
    ctx.font = "600 34px ui-monospace, monospace";
    ctx.fillText("5200 mAh", 52, 150);

    ctx.fillStyle = "#64748B";
    ctx.font = "500 20px ui-monospace, monospace";
    ctx.fillText("3.89V  LI-ION POLYMER", 52, 196);
    ctx.fillText("ISOLATED THERMAL PACK", 52, 232);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createScreenSpecularTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, "rgba(255, 255, 255, 0)");
    grad.addColorStop(0.38, "rgba(255, 255, 255, 0.08)");
    grad.addColorStop(0.5, "rgba(255, 255, 255, 0.16)");
    grad.addColorStop(0.62, "rgba(255, 255, 255, 0.03)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createLShapedBoardShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.08, -0.42);
  s.lineTo(0.6, -0.42);
  s.lineTo(0.6, 0.6);
  s.lineTo(0.24, 0.6);
  s.lineTo(0.24, 1.18);
  s.lineTo(-0.18, 1.18);
  s.lineTo(-0.18, 0.24);
  s.lineTo(-0.08, 0.24);
  s.closePath();
  return s;
}

function createLShapedBatteryShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.62, -1.24);
  s.lineTo(0.6, -1.24);
  s.lineTo(0.6, -0.56);
  s.lineTo(0.1, -0.56);
  s.lineTo(0.1, 0.56);
  s.lineTo(-0.62, 0.56);
  s.closePath();
  return s;
}

function buildDisplayLayer(
  screenMaterial: THREE.MeshStandardMaterial,
  materials: StudioMaterials
): THREE.Group {
  const layer = new THREE.Group();

  const bezelMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#0B0C10"),
    metalness: 0.25,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const frontGlass = new THREE.Mesh(
    new THREE.ExtrudeGeometry(
      createRoundedRectShape(PHONE_W - 0.03, PHONE_H - 0.03, PHONE_R - 0.015),
      {
        depth: 0.014,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.008,
        bevelSegments: 3,
        curveSegments: 16,
      }
    ),
    bezelMat
  );

  const oledPanel = new THREE.Mesh(
    createNormalizedRoundedPlane(PHONE_W - 0.09, PHONE_H - 0.1, PHONE_R - 0.04),
    screenMaterial
  );
  oledPanel.position.z = 0.023;

  const glassSheenMat = new THREE.MeshBasicMaterial({
    map: createScreenSpecularTexture(),
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  });
  const glassSheen = new THREE.Mesh(
    createNormalizedRoundedPlane(PHONE_W - 0.09, PHONE_H - 0.1, PHONE_R - 0.04),
    glassSheenMat
  );
  glassSheen.position.z = 0.025;

  const islandShape = createRoundedRectShape(0.38, 0.1, 0.05);
  const dynamicIsland = new THREE.Mesh(new THREE.ShapeGeometry(islandShape, 12), bezelMat);
  dynamicIsland.position.set(0, 1.34, 0.027);

  const selfieLens = new THREE.Mesh(
    new THREE.CircleGeometry(0.022, 18),
    materials.lensGlassDark
  );
  selfieLens.position.set(0.11, 1.34, 0.028);

  layer.add(frontGlass, oledPanel, glassSheen, dynamicIsland, selfieLens);
  layer.position.z = 0.064;
  return layer;
}

function buildFrameLayer(materials: StudioMaterials): THREE.Group {
  const layer = new THREE.Group();

  const outerShape = createRoundedRectShape(PHONE_W, PHONE_H, PHONE_R);
  const innerHole = createRoundedRectShape(PHONE_W - 0.15, PHONE_H - 0.15, PHONE_R - 0.05);
  outerShape.holes.push(innerHole);

  const frameGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.098,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 4,
    curveSegments: 20,
  });
  frameGeo.translate(0, 0, -0.049);

  const unibodyMesh = new THREE.Mesh(frameGeo, materials.phoneBodySteel);
  layer.add(unibodyMesh);

  const bandPositionsY = [1.18, -1.18];
  const halfX = PHONE_W * 0.5 + 0.004;
  for (const by of bandPositionsY) {
    const bandL = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.048, 0.1), materials.antennaBand);
    bandL.position.set(-halfX, by, 0);
    const bandR = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.048, 0.1), materials.antennaBand);
    bandR.position.set(halfX, by, 0);
    layer.add(bandL, bandR);
  }

  const addButton = (x: number, y: number, h: number) => {
    const btn = new THREE.Mesh(
      new THREE.BoxGeometry(0.026, h, 0.046),
      materials.phoneBodySteel
    );
    btn.position.set(x, y, 0);
    layer.add(btn);
  };

  addButton(-PHONE_W * 0.5 - 0.012, 0.9, 0.12);
  addButton(-PHONE_W * 0.5 - 0.012, 0.64, 0.2);
  addButton(-PHONE_W * 0.5 - 0.012, 0.38, 0.2);
  addButton(PHONE_W * 0.5 + 0.012, 0.58, 0.32);
  addButton(PHONE_W * 0.5 + 0.01, -0.45, 0.24);

  const usbc = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.02, 0.044),
    materials.anodizedObsidian
  );
  usbc.position.set(0, -PHONE_H * 0.5 - 0.004, 0);
  layer.add(usbc);

  return layer;
}

function buildLogicBoardLayer(materials: StudioMaterials): THREE.Group {
  const layer = new THREE.Group();
  const pcbTex = createMicroLithographyTexture();
  const pcbMat = new THREE.MeshStandardMaterial({
    map: pcbTex,
    roughness: 0.36,
    metalness: 0.42,
  });

  const lBoardGeo = new THREE.ExtrudeGeometry(createLShapedBoardShape(), {
    depth: 0.026,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  lBoardGeo.translate(0, 0, -0.013);
  const boardMesh = new THREE.Mesh(lBoardGeo, pcbMat);

  // Twin EMI RF shield cages + ribbon connectors
  const emiUpper = new THREE.Mesh(
    new RoundedBoxGeometry(0.32, 0.44, 0.036, 3, 0.014),
    materials.satinTitanium
  );
  emiUpper.position.set(0.03, 0.84, 0);

  const emiLower = new THREE.Mesh(
    new RoundedBoxGeometry(0.52, 0.36, 0.034, 3, 0.014),
    materials.satinTitanium
  );
  emiLower.position.set(0.26, -0.18, 0);

  // Central VISION A20 Silicon die
  const chipFrame = new THREE.Mesh(
    new RoundedBoxGeometry(0.32, 0.32, 0.042, 3, 0.018),
    materials.anodizedObsidian
  );
  chipFrame.position.set(0.28, 0.3, 0);

  const chipCore = new THREE.Mesh(
    new RoundedBoxGeometry(0.22, 0.22, 0.048, 2, 0.01),
    materials.sapphireCore
  );
  chipCore.position.set(0.28, 0.3, 0);

  const flexConnectorA = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.05, 0.038),
    materials.anodizedObsidian
  );
  flexConnectorA.position.set(0.46, 0.06, 0.006);

  layer.add(boardMesh, emiUpper, emiLower, chipFrame, chipCore, flexConnectorA);
  layer.position.z = -0.008;
  return layer;
}

function buildBatteryLayer(materials: StudioMaterials): THREE.Group {
  const layer = new THREE.Group();

  const lBatteryGeo = new THREE.ExtrudeGeometry(createLShapedBatteryShape(), {
    depth: 0.034,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 3,
  });
  lBatteryGeo.translate(0, 0, -0.017);
  const batteryBody = new THREE.Mesh(lBatteryGeo, materials.anodizedObsidian);

  const stencilMat = new THREE.MeshStandardMaterial({
    map: createBatteryStencilTexture(),
    roughness: 0.42,
    metalness: 0.25,
  });
  const labelPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.62), stencilMat);
  labelPlate.position.set(-0.26, -0.2, 0.023);

  const labelPlateBack = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.62), stencilMat);
  labelPlateBack.rotation.y = Math.PI;
  labelPlateBack.position.set(-0.26, -0.2, -0.023);

  // MagSafe coil + 18 individual radial beveled magnet segments
  const inductionCoil = new THREE.Mesh(
    new THREE.TorusGeometry(0.34, 0.022, 14, 56),
    materials.phoneBodySteel
  );
  inductionCoil.position.set(0, -0.1, -0.026);
  inductionCoil.scale.set(1, 1, 0.24);

  const segmentGeo = new RoundedBoxGeometry(0.068, 0.032, 0.012, 2, 0.006);
  const magnetCount = 18;
  const magnetRadius = 0.42;

  for (let i = 0; i < magnetCount; i++) {
    const angle = (i / magnetCount) * Math.PI * 2;
    const seg = new THREE.Mesh(segmentGeo, materials.satinTitanium);
    seg.position.set(
      Math.cos(angle) * magnetRadius,
      -0.1 + Math.sin(angle) * magnetRadius,
      -0.028
    );
    seg.rotation.z = angle + Math.PI * 0.5;
    layer.add(seg);
  }

  const alignMagnet = new THREE.Mesh(
    new RoundedBoxGeometry(0.055, 0.24, 0.012, 2, 0.006),
    materials.satinTitanium
  );
  alignMagnet.position.set(0, -0.68, -0.028);

  layer.add(batteryBody, labelPlate, labelPlateBack, inductionCoil, alignMagnet);
  layer.position.z = -0.032;
  return layer;
}

function buildFullWidthCameraPlateau(materials: StudioMaterials): THREE.Group {
  const plateau = new THREE.Group();

  const plateauSeam = new THREE.Mesh(
    new THREE.ExtrudeGeometry(createRoundedRectShape(1.4, 0.76, 0.195), {
      depth: 0.008,
      bevelEnabled: false,
      curveSegments: 16,
    }),
    materials.antennaBand
  );
  plateauSeam.position.z = -0.008;

  const plateauGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(1.38, 0.74, 0.19), {
    depth: 0.062,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 5,
    curveSegments: 18,
  });
  plateauGeo.translate(0, 0, -0.062);

  const plateauMesh = new THREE.Mesh(plateauGeo, materials.phoneBodySteel);
  plateau.add(plateauSeam, plateauMesh);

  const lensRingGeo = new THREE.CylinderGeometry(0.148, 0.154, 0.044, 40);
  const lensBarrelGeo = new THREE.CylinderGeometry(0.122, 0.122, 0.048, 36);
  const lensIrisRingGeo = new THREE.TorusGeometry(0.088, 0.008, 12, 32);
  const lensGlassGeo = new THREE.SphereGeometry(0.095, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.42);

  const lensPositions: ReadonlyArray<readonly [number, number]> = [
    [0.41, 0.165],
    [0.41, -0.165],
    [0.1, 0.0],
  ];

  for (const [lx, ly] of lensPositions) {
    const housing = new THREE.Group();

    const ring = new THREE.Mesh(lensRingGeo, materials.phoneBodySteel);
    ring.rotation.x = Math.PI / 2;

    const barrel = new THREE.Mesh(lensBarrelGeo, materials.anodizedObsidian);
    barrel.rotation.x = Math.PI / 2;

    const iris = new THREE.Mesh(lensIrisRingGeo, materials.satinTitanium);
    iris.position.z = -0.025;

    const glass = new THREE.Mesh(lensGlassGeo, materials.lensGlassDark);
    glass.rotation.x = -Math.PI / 2;
    glass.position.z = -0.012;

    housing.add(ring, barrel, iris, glass);
    housing.position.set(lx, ly, -0.072);
    plateau.add(housing);
  }

  const flashRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.016, 28),
    materials.phoneBodySteel
  );
  flashRing.rotation.x = Math.PI / 2;
  flashRing.position.set(-0.49, 0.165, -0.068);

  const flashCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.056, 0.018, 28),
    materials.pearlCeramic
  );
  flashCore.rotation.x = Math.PI / 2;
  flashCore.position.set(-0.49, 0.165, -0.07);

  const micPinhole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.016, 0.018, 16),
    materials.antennaBand
  );
  micPinhole.rotation.x = Math.PI / 2;
  micPinhole.position.set(-0.49, 0.0, -0.069);

  const lidarRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.016, 28),
    materials.phoneBodySteel
  );
  lidarRim.rotation.x = Math.PI / 2;
  lidarRim.position.set(-0.49, -0.165, -0.068);

  const lidarSensor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.056, 0.018, 28),
    materials.lensGlassDark
  );
  lidarSensor.rotation.x = Math.PI / 2;
  lidarSensor.position.set(-0.49, -0.165, -0.07);

  plateau.add(flashRing, flashCore, micPinhole, lidarRim, lidarSensor);
  plateau.position.set(0, 1.03, -0.016);
  return plateau;
}

function buildRearGlassLayer(materials: StudioMaterials): THREE.Group {
  const layer = new THREE.Group();

  const unibodyBack = new THREE.Mesh(
    new THREE.ExtrudeGeometry(
      createRoundedRectShape(PHONE_W - 0.03, PHONE_H - 0.03, PHONE_R - 0.015),
      {
        depth: 0.016,
        bevelEnabled: true,
        bevelThickness: 0.006,
        bevelSize: 0.006,
        bevelSegments: 3,
        curveSegments: 16,
      }
    ),
    materials.phoneBodySteel
  );
  unibodyBack.position.z = -0.016;

  const seamGroove = new THREE.Mesh(
    new THREE.ExtrudeGeometry(createRoundedRectShape(1.335, 1.955, 0.165), {
      depth: 0.004,
      bevelEnabled: false,
      curveSegments: 14,
    }),
    materials.antennaBand
  );
  seamGroove.position.set(0, -0.45, -0.02);

  const frostedPanel = new THREE.Mesh(
    new THREE.ExtrudeGeometry(createRoundedRectShape(1.32, 1.94, 0.16), {
      depth: 0.008,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 2,
      curveSegments: 14,
    }),
    materials.phoneBackGlass
  );
  frostedPanel.position.set(0, -0.45, -0.024);

  const chevron = new THREE.Mesh(
    new THREE.ExtrudeGeometry(createVisionChevronShape(), {
      depth: 0.004,
      bevelEnabled: false,
    }),
    materials.antennaBand
  );
  chevron.position.set(0, -0.44, -0.029);

  const cameraPlateau = buildFullWidthCameraPlateau(materials);

  layer.add(unibodyBack, seamGroove, frostedPanel, chevron, cameraPlateau);
  layer.position.z = -0.064;
  return layer;
}

export function buildIPhone18ProMax(
  screenTexture: THREE.CanvasTexture,
  materials: StudioMaterials
): IPhoneRig {
  const group = new THREE.Group();

  const screenMaterial = new THREE.MeshStandardMaterial({
    map: screenTexture,
    emissiveMap: screenTexture,
    emissive: new THREE.Color("#ffffff"),
    emissiveIntensity: 0.92,
    roughness: 0.16,
    metalness: 0.04,
  });

  const displayLayer = buildDisplayLayer(screenMaterial, materials);
  const frameLayer = buildFrameLayer(materials);
  const logicBoardLayer = buildLogicBoardLayer(materials);
  const batteryLayer = buildBatteryLayer(materials);
  const rearGlassLayer = buildRearGlassLayer(materials);

  const shadowMat = new THREE.MeshBasicMaterial({
    map: materials.shadowTexture,
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
  });
  const contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), shadowMat);
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = -1.7;

  group.add(
    rearGlassLayer,
    batteryLayer,
    logicBoardLayer,
    frameLayer,
    displayLayer,
    contactShadow
  );

  return {
    group,
    displayLayer,
    frameLayer,
    logicBoardLayer,
    batteryLayer,
    rearGlassLayer,
    contactShadow,
  };
}
