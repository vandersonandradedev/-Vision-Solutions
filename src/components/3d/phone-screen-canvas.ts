import * as THREE from "three";
import { saasProducts } from "@/data/saas-products";

export type PhoneScreenMode = "hero" | "teardown" | "showcase" | "dock";

export interface PhoneScreenController {
  texture: THREE.CanvasTexture;
  render: (mode: PhoneScreenMode, slideIndex: number, archStep: number) => void;
  tick: (dt: number, instant?: boolean) => void;
  dispose: () => void;
}

const SCREEN_W = 768;
const SCREEN_H = 1584;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function drawStatusChrome(ctx: CanvasRenderingContext2D): void {
  ctx.fillStyle = "#E4E6EE";
  ctx.font = "600 26px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("09:41", 56, 72);

  const barX = SCREEN_W - 148;
  for (let i = 0; i < 4; i++) {
    const h = 8 + i * 4;
    ctx.fillStyle = i < 3 ? "#E4E6EE" : "#71717A";
    drawRoundedRect(ctx, barX + i * 10, 68 - h, 6, h, 2);
    ctx.fill();
  }

  ctx.strokeStyle = "#A1A1AA";
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, SCREEN_W - 96, 48, 44, 22, 6);
  ctx.stroke();
  ctx.fillStyle = "#E4E6EE";
  drawRoundedRect(ctx, SCREEN_W - 92, 52, 32, 14, 3);
  ctx.fill();
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  const imgRatio = img.naturalWidth / Math.max(img.naturalHeight, 1);
  const boxRatio = w / h;
  let drawW = w;
  let drawH = h;
  let drawX = x;
  const drawY = y;

  if (imgRatio > boxRatio) {
    drawW = h * imgRatio;
    drawX = x - (drawW - w) * 0.5;
  } else {
    drawH = w / imgRatio;
  }
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
}

function drawHeroScreen(ctx: CanvasRenderingContext2D): void {
  const bg = ctx.createLinearGradient(0, 0, SCREEN_W, SCREEN_H);
  bg.addColorStop(0, "#0B0D14");
  bg.addColorStop(0.55, "#111623");
  bg.addColorStop(1, "#0B0D13");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  const glow = ctx.createRadialGradient(SCREEN_W * 0.85, 220, 20, SCREEN_W * 0.85, 220, 420);
  glow.addColorStop(0, "rgba(59, 130, 246, 0.28)");
  glow.addColorStop(1, "rgba(59, 130, 246, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  drawStatusChrome(ctx);

  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  drawRoundedRect(ctx, 48, 148, 220, 44, 22);
  ctx.fill();
  ctx.fillStyle = "#93C5FD";
  ctx.font = "600 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("Vision Studio", 74, 178);

  ctx.fillStyle = "#F4F4F1";
  ctx.font = "700 66px system-ui, -apple-system, sans-serif";
  ctx.fillText("Software Sob", 48, 290);
  ctx.fillText("Encomenda", 48, 368);

  ctx.fillStyle = "#9CA3AF";
  ctx.font = "400 29px system-ui, -apple-system, sans-serif";
  const subLines = wrapTextLines(
    ctx,
    "Projetamos e construímos ERPs internos, portais, integrações SEFAZ e apps completos para sua operação.",
    SCREEN_W - 96,
    3
  );
  subLines.forEach((line, idx) => {
    ctx.fillText(line, 48, 434 + idx * 42);
  });

  const capabilities = [
    { title: "ERPs Exclusivos", desc: "Oficinas, varejo e gestão por unidade" },
    { title: "Motor SEFAZ A1", desc: "NF-e 55 e NFC-e 65 via mTLS direto" },
    { title: "PDV e Balcão", desc: "Operação rápida web e Electron" },
    { title: "Portais e Filas", desc: "Aprovação no celular e workers Redis" },
  ];

  const cardW = (SCREEN_W - 116) * 0.5;
  const cardH = 230;
  capabilities.forEach((cap, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = 48 + col * (cardW + 20);
    const cy = 620 + row * (cardH + 20);

    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    drawRoundedRect(ctx, cx, cy, cardW, cardH, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#60A5FA";
    drawRoundedRect(ctx, cx + 26, cy + 28, 36, 8, 4);
    ctx.fill();

    ctx.fillStyle = "#F4F4F1";
    ctx.font = "600 28px system-ui, -apple-system, sans-serif";
    ctx.fillText(cap.title, cx + 26, cy + 88);

    ctx.fillStyle = "#A1A1AA";
    ctx.font = "400 22px system-ui, -apple-system, sans-serif";
    const lines = wrapTextLines(ctx, cap.desc, cardW - 52, 2);
    lines.forEach((line, lIdx) => {
      ctx.fillText(line, cx + 26, cy + 138 + lIdx * 32);
    });
  });

  ctx.fillStyle = "rgba(39, 64, 96, 0.45)";
  drawRoundedRect(ctx, 48, 1180, SCREEN_W - 96, 200, 26);
  ctx.fill();
  ctx.strokeStyle = "rgba(147, 197, 253, 0.25)";
  ctx.stroke();

  ctx.fillStyle = "#F4F4F1";
  ctx.font = "600 28px system-ui, -apple-system, sans-serif";
  ctx.fillText("Seis sistemas próprios comprovados", 78, 1244);

  ctx.fillStyle = "#CBD5E1";
  ctx.font = "400 23px ui-monospace, monospace";
  ctx.fillText("TypeScript  /  PostgreSQL RLS  /  BullMQ", 78, 1296);

  ctx.fillStyle = "#93C5FD";
  ctx.font = "600 24px system-ui, -apple-system, sans-serif";
  ctx.fillText("Role a página para explorar", 78, 1344);
}

function drawTeardownScreen(ctx: CanvasRenderingContext2D, archStep: number): void {
  ctx.fillStyle = "#08101E";
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  ctx.strokeStyle = "rgba(59, 130, 246, 0.14)";
  ctx.lineWidth = 1.5;
  for (let gx = 48; gx < SCREEN_W; gx += 72) {
    ctx.beginPath();
    ctx.moveTo(gx, 110);
    ctx.lineTo(gx, SCREEN_H - 90);
    ctx.stroke();
  }
  for (let gy = 140; gy < SCREEN_H - 90; gy += 72) {
    ctx.beginPath();
    ctx.moveTo(48, gy);
    ctx.lineTo(SCREEN_W - 48, gy);
    ctx.stroke();
  }

  drawStatusChrome(ctx);

  const layers = [
    { name: "Interface OLED", tech: "Next.js 15, React 19 e Electron" },
    { name: "Chassi e API", tech: "NestJS, Fastify, Zod e RBAC" },
    { name: "Placa Lógica", tech: "PostgreSQL RLS, Prisma e SEFAZ A1" },
    { name: "MagSafe e Escala", tech: "Redis, BullMQ, MinIO S3 e Docker" },
  ];
  const current = layers[archStep] ?? layers[0]!;

  ctx.fillStyle = "rgba(37, 99, 235, 0.25)";
  drawRoundedRect(ctx, 48, 148, 280, 44, 22);
  ctx.fill();
  ctx.fillStyle = "#93C5FD";
  ctx.font = "600 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("Camada em inspeção", 72, 178);

  ctx.fillStyle = "#F4F4F1";
  ctx.font = "700 62px system-ui, -apple-system, sans-serif";
  ctx.fillText(current.name, 48, 282);

  ctx.fillStyle = "#93C5FD";
  ctx.font = "500 26px ui-monospace, monospace";
  ctx.fillText(current.tech, 48, 336);

  layers.forEach((layer, idx) => {
    const active = idx === archStep;
    const ry = 460 + idx * 210;
    ctx.fillStyle = active ? "rgba(37, 99, 235, 0.24)" : "rgba(255, 255, 255, 0.04)";
    drawRoundedRect(ctx, 48, ry, SCREEN_W - 96, 170, 26);
    ctx.fill();
    ctx.strokeStyle = active ? "#60A5FA" : "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = active ? 3 : 1.5;
    ctx.stroke();

    ctx.fillStyle = active ? "#F4F4F1" : "#9CA3AF";
    ctx.font = "600 32px system-ui, -apple-system, sans-serif";
    ctx.fillText(layer.name, 80, ry + 70);

    ctx.fillStyle = active ? "#BFDBFE" : "#71717A";
    ctx.font = "400 24px ui-monospace, monospace";
    ctx.fillText(layer.tech, 80, ry + 118);
  });
}

function drawCustomMiniPreview(
  ctx: CanvasRenderingContext2D,
  slug: string,
  loadedImages: Record<string, HTMLImageElement | undefined>,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, 26);
  ctx.clip();

  if (slug === "emittee") {
    ctx.fillStyle = "#12131A";
    ctx.fillRect(x, y, w, h);

    const logo = loadedImages["/images/emittee-logo.jpg"];
    if (logo && logo.complete && logo.naturalWidth > 0) {
      ctx.save();
      drawRoundedRect(ctx, x + 28, y + 26, 54, 54, 12);
      ctx.clip();
      ctx.drawImage(logo, x + 28, y + 26, 54, 54);
      ctx.restore();
    }

    ctx.fillStyle = "#F4F4F1";
    ctx.font = "700 28px system-ui, -apple-system, sans-serif";
    ctx.fillText("SEFAZ Direto mTLS A1", x + 100, y + 58);

    ctx.fillStyle = "#93C5FD";
    ctx.font = "500 21px ui-monospace, monospace";
    ctx.fillText("XMLDSig SHA1 / AES-256-GCM", x + 100, y + 90);

    const docs = [
      { id: "NF-e 55 #000.418", code: "cStat 100 Autorizada", ok: true },
      { id: "NFC-e 65 #001.904", code: "cStat 100 Autorizada", ok: true },
      { id: "NF-e 55 #000.417", code: "Preflight CFOP Gate", ok: false },
    ];
    docs.forEach((doc, idx) => {
      const ry = y + 130 + idx * 82;
      ctx.fillStyle = "#1A1C26";
      drawRoundedRect(ctx, x + 28, ry, w - 56, 66, 14);
      ctx.fill();

      ctx.fillStyle = "#F4F4F1";
      ctx.font = "600 22px ui-monospace, monospace";
      ctx.fillText(doc.id, x + 48, ry + 41);

      ctx.fillStyle = doc.ok ? "#34D399" : "#FBBF24";
      ctx.textAlign = "right";
      ctx.fillText(doc.code, x + w - 48, ry + 41);
      ctx.textAlign = "left";
    });
  } else {
    ctx.fillStyle = "#12131A";
    ctx.fillRect(x, y, w, h);

    const logo = loadedImages["/images/syndent-logo.png"];
    if (logo && logo.complete && logo.naturalWidth > 0) {
      ctx.save();
      drawRoundedRect(ctx, x + 28, y + 26, 54, 54, 12);
      ctx.clip();
      ctx.drawImage(logo, x + 28, y + 26, 54, 54);
      ctx.restore();
    }

    ctx.fillStyle = "#F4F4F1";
    ctx.font = "700 28px system-ui, -apple-system, sans-serif";
    ctx.fillText("Odontograma FDI Interativo", x + 100, y + 58);

    ctx.fillStyle = "#93C5FD";
    ctx.font = "500 21px ui-monospace, monospace";
    ctx.fillText("Prontuário S3 / Agenda Fastify", x + 100, y + 90);

    const upper = ["18", "17", "16", "15", "14", "13", "12", "11", "21", "22", "23", "24"];
    const cellW = (w - 80) / upper.length;
    upper.forEach((tooth, i) => {
      const tx = x + 28 + i * (cellW + 2);
      const highlighted = tooth === "11" || tooth === "24";
      ctx.fillStyle = highlighted ? "#274060" : "#1D202B";
      drawRoundedRect(ctx, tx, y + 140, cellW - 2, 58, 8);
      ctx.fill();
      ctx.fillStyle = "#F4F4F1";
      ctx.font = "600 18px ui-monospace, monospace";
      ctx.fillText(tooth, tx + 8, y + 176);
    });

    const lower = ["48", "47", "46", "45", "44", "43", "42", "41", "31", "32", "33", "34"];
    lower.forEach((tooth, i) => {
      const tx = x + 28 + i * (cellW + 2);
      const highlighted = tooth === "46" || tooth === "36";
      ctx.fillStyle = highlighted ? "#2563EB" : "#1D202B";
      drawRoundedRect(ctx, tx, y + 214, cellW - 2, 58, 8);
      ctx.fill();
      ctx.fillStyle = "#F4F4F1";
      ctx.font = "600 18px ui-monospace, monospace";
      ctx.fillText(tooth, tx + 8, y + 250);
    });

    ctx.fillStyle = "#A1A1AA";
    ctx.font = "400 22px system-ui, -apple-system, sans-serif";
    ctx.fillText("Dente 46: Tratamento endodôntico", x + 28, y + 324);
  }

  ctx.restore();
}

function drawShowcaseScreen(
  ctx: CanvasRenderingContext2D,
  slideIndex: number,
  loadedImages: Record<string, HTMLImageElement | undefined>
): void {
  const safeIndex =
    ((slideIndex % saasProducts.length) + saasProducts.length) % saasProducts.length;
  const product = saasProducts[safeIndex] ?? saasProducts[0];
  if (!product) return;

  ctx.fillStyle = "#0B0D14";
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  drawStatusChrome(ctx);

  ctx.fillStyle = "#93C5FD";
  ctx.font = "600 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("Softwares que construímos", 48, 152);

  ctx.fillStyle = "#9CA3AF";
  ctx.font = "600 22px ui-monospace, monospace";
  ctx.textAlign = "right";
  ctx.fillText(`${safeIndex + 1} / ${saasProducts.length}`, SCREEN_W - 48, 152);
  ctx.textAlign = "left";

  ctx.fillStyle = "#F4F4F1";
  ctx.font = "700 62px system-ui, -apple-system, sans-serif";
  ctx.fillText(product.name, 48, 224);

  ctx.fillStyle = "#9CA3AF";
  ctx.font = "500 26px system-ui, -apple-system, sans-serif";
  ctx.fillText(product.category, 48, 268);

  const imgX = 48;
  const imgY = 304;
  const imgW = SCREEN_W - 96;
  const imgH = 400;

  ctx.fillStyle = "#161922";
  drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 26);
  ctx.fill();

  if (product.image) {
    const loaded = loadedImages[product.image];
    if (loaded && loaded.complete && loaded.naturalWidth > 0) {
      ctx.save();
      drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 26);
      ctx.clip();
      drawImageCover(ctx, loaded, imgX, imgY, imgW, imgH);
      ctx.restore();
    }
  } else {
    drawCustomMiniPreview(ctx, product.slug, loadedImages, imgX, imgY, imgW, imgH);
  }

  ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 26);
  ctx.stroke();

  ctx.fillStyle = "#E4E4E7";
  ctx.font = "400 28px system-ui, -apple-system, sans-serif";
  const summaryLines = wrapTextLines(ctx, product.oneLiner, SCREEN_W - 96, 3);
  summaryLines.forEach((line, i) => {
    ctx.fillText(line, 48, 766 + i * 40);
  });

  ctx.fillStyle = "#9CA3AF";
  ctx.font = "600 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("Módulos entregues", 48, 920);

  product.modules.slice(0, 4).forEach((mod, idx) => {
    const my = 948 + idx * 78;
    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    drawRoundedRect(ctx, 48, my, SCREEN_W - 96, 62, 16);
    ctx.fill();

    ctx.fillStyle = "#60A5FA";
    drawRoundedRect(ctx, 68, my + 24, 14, 14, 4);
    ctx.fill();

    ctx.fillStyle = "#F4F4F1";
    ctx.font = "500 25px system-ui, -apple-system, sans-serif";
    ctx.fillText(mod, 98, my + 40);
  });

  let chipX = 48;
  product.stack.slice(0, 4).forEach((tech) => {
    ctx.font = "500 22px ui-monospace, monospace";
    const tw = ctx.measureText(tech).width + 36;
    if (chipX + tw > SCREEN_W - 48) return;
    ctx.fillStyle = "rgba(39, 64, 96, 0.5)";
    drawRoundedRect(ctx, chipX, 1300, tw, 48, 12);
    ctx.fill();
    ctx.fillStyle = "#DBEAFE";
    ctx.fillText(tech, chipX + 18, 1332);
    chipX += tw + 14;
  });

  const totalDots = saasProducts.length;
  const startDotX = SCREEN_W * 0.5 - ((totalDots - 1) * 44) * 0.5;
  for (let i = 0; i < totalDots; i++) {
    const active = i === safeIndex;
    const dx = startDotX + i * 44;
    ctx.fillStyle = active ? "#60A5FA" : "rgba(255, 255, 255, 0.22)";
    drawRoundedRect(ctx, dx - (active ? 16 : 6), 1440, active ? 32 : 12, 12, 6);
    ctx.fill();
  }
}

function drawDockScreen(ctx: CanvasRenderingContext2D): void {
  const bg = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  bg.addColorStop(0, "#0E131F");
  bg.addColorStop(1, "#090B11");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  drawStatusChrome(ctx);

  const glow = ctx.createRadialGradient(SCREEN_W * 0.5, 640, 20, SCREEN_W * 0.5, 640, 420);
  glow.addColorStop(0, "rgba(37, 99, 235, 0.34)");
  glow.addColorStop(1, "rgba(37, 99, 235, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  ctx.textAlign = "center";
  ctx.fillStyle = "#93C5FD";
  ctx.font = "600 26px system-ui, -apple-system, sans-serif";
  ctx.fillText("Vision Solutions", SCREEN_W * 0.5, 480);

  ctx.fillStyle = "#F4F4F1";
  ctx.font = "700 68px system-ui, -apple-system, sans-serif";
  ctx.fillText("Seu Próximo", SCREEN_W * 0.5, 600);
  ctx.fillText("Sistema", SCREEN_W * 0.5, 680);

  ctx.fillStyle = "#A1A1AA";
  ctx.font = "400 28px system-ui, -apple-system, sans-serif";
  ctx.fillText("Projetado em volta", SCREEN_W * 0.5, 760);
  ctx.fillText("da sua operação real.", SCREEN_W * 0.5, 804);

  ctx.fillStyle = "#F4F4F1";
  drawRoundedRect(ctx, SCREEN_W * 0.5 - 190, 920, 380, 92, 46);
  ctx.fill();
  ctx.fillStyle = "#111114";
  ctx.font = "600 30px system-ui, -apple-system, sans-serif";
  ctx.fillText("Iniciar projeto", SCREEN_W * 0.5, 976);

  ctx.textAlign = "left";
}

function drawScreenTarget(
  targetCtx: CanvasRenderingContext2D,
  mode: PhoneScreenMode,
  slideIndex: number,
  archStep: number,
  loadedImages: Record<string, HTMLImageElement | undefined>
): void {
  if (mode === "hero") drawHeroScreen(targetCtx);
  else if (mode === "teardown") drawTeardownScreen(targetCtx, archStep);
  else if (mode === "showcase") drawShowcaseScreen(targetCtx, slideIndex, loadedImages);
  else drawDockScreen(targetCtx);
}

export function createPhoneScreenController(): PhoneScreenController {
  const outputCanvas = document.createElement("canvas");
  outputCanvas.width = SCREEN_W;
  outputCanvas.height = SCREEN_H;
  const outputCtx = outputCanvas.getContext("2d");

  const currCanvas = document.createElement("canvas");
  currCanvas.width = SCREEN_W;
  currCanvas.height = SCREEN_H;
  const currCtx = currCanvas.getContext("2d");

  const prevCanvas = document.createElement("canvas");
  prevCanvas.width = SCREEN_W;
  prevCanvas.height = SCREEN_H;
  const prevCtx = prevCanvas.getContext("2d");

  const texture = new THREE.CanvasTexture(outputCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const loadedImages: Record<string, HTMLImageElement | undefined> = {};
  let currentKey = "";
  let animProgress = 1;
  let slideDir = 1;
  let lastState: { mode: PhoneScreenMode; slideIndex: number; archStep: number } = {
    mode: "hero",
    slideIndex: 0,
    archStep: 0,
  };
  let disposed = false;

  const preloadUrls = saasProducts
    .map((p) => p.image ?? p.logo)
    .filter((u): u is string => Boolean(u));

  for (const url of preloadUrls) {
    const img = new window.Image();
    img.onload = () => {
      if (disposed || !currCtx || !outputCtx) return;
      loadedImages[url] = img;
      if (lastState.mode === "showcase") {
        drawScreenTarget(currCtx, lastState.mode, lastState.slideIndex, lastState.archStep, loadedImages);
        outputCtx.drawImage(currCanvas, 0, 0);
        texture.needsUpdate = true;
      }
    };
    img.src = url;
  }

  if (currCtx && outputCtx) {
    drawScreenTarget(currCtx, "hero", 0, 0, loadedImages);
    outputCtx.drawImage(currCanvas, 0, 0);
    texture.needsUpdate = true;
    currentKey = "hero:0:0";
  }

  return {
    texture,
    render(mode, slideIndex, archStep) {
      if (disposed || !currCtx || !prevCtx || !outputCtx) return;
      const key = `${mode}:${slideIndex}:${archStep}`;
      if (key === currentKey) return;

      const total = saasProducts.length;
      const forwardDist = (slideIndex - lastState.slideIndex + total) % total;
      slideDir =
        mode === "showcase" && lastState.mode === "showcase"
          ? forwardDist <= total * 0.5
            ? 1
            : -1
          : 1;

      prevCtx.drawImage(outputCanvas, 0, 0);
      drawScreenTarget(currCtx, mode, slideIndex, archStep, loadedImages);

      lastState = { mode, slideIndex, archStep };
      currentKey = key;
      animProgress = 0;
    },
    tick(dt, instant = false) {
      if (disposed || !outputCtx || animProgress >= 1) return;

      animProgress = instant ? 1 : Math.min(1, animProgress + dt / 0.26);
      const eased = 1 - Math.pow(1 - animProgress, 3);

      outputCtx.fillStyle = "#0B0D14";
      outputCtx.fillRect(0, 0, SCREEN_W, SCREEN_H);

      if (animProgress < 1) {
        outputCtx.save();
        outputCtx.globalAlpha = Math.max(0, 1 - eased);
        outputCtx.drawImage(prevCanvas, -slideDir * eased * 180, 0);
        outputCtx.restore();

        outputCtx.save();
        outputCtx.globalAlpha = Math.min(1, eased * 1.18);
        outputCtx.drawImage(currCanvas, slideDir * (1 - eased) * 240, 0);
        outputCtx.restore();
      } else {
        outputCtx.drawImage(currCanvas, 0, 0);
      }

      texture.needsUpdate = true;
    },
    dispose() {
      disposed = true;
      texture.dispose();
    },
  };
}
