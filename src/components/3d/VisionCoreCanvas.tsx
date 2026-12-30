"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { StageLabel } from "@/components/layout/motion-controller";
import { useMotionSettings } from "@/components/layout/motion-controller";
import { buildIPhone18ProMax } from "./iphone-builder";
import {
  createPhoneScreenController,
  type PhoneScreenMode,
} from "./phone-screen-canvas";
import {
  buildDockPedestal,
  buildFloatingModules,
  createStudioMaterials,
  disposeObjectTree,
} from "./scene-builders";
import { createStudioSoftboxTexture } from "./studio-environment";

interface VisionCoreCanvasProps {
  activeProductIndex: number;
  lockedArchStep?: number | null;
  onFallbackChange?: (useStaticFallback: boolean) => void;
  onArchStepChange?: (stepIndex: number) => void;
  onAutoSlideChange?: (slideIndex: number) => void;
}

interface Milestones {
  s0: number;
  s1: number;
  s2a: number;
  s2b: number;
  s3: number;
  s4: number;
  s5: number;
}

const ARCH_INSPECT_YAW: readonly [number, number, number, number] = [0.46, 0.78, 1.12, 1.46];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 <= edge0) return x >= edge1 ? 1 : 0;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function easeOutBack(t: number): number {
  const c1 = 1.45;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function projectElementToWorld(
  el: HTMLElement | null,
  viewportW: number,
  viewportH: number,
  visibleW: number,
  visibleH: number,
  fallbackX: number,
  fallbackY: number
): { x: number; y: number } {
  if (!el || viewportW === 0 || viewportH === 0) {
    return { x: fallbackX, y: fallbackY };
  }
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) {
    return { x: fallbackX, y: fallbackY };
  }
  const cx = rect.left + rect.width * 0.5;
  const cy = rect.top + rect.height * 0.5;
  return {
    x: (cx / viewportW - 0.5) * visibleW,
    y: (0.5 - cy / viewportH) * visibleH,
  };
}

function computeScrollMilestones(): Milestones {
  const vh = Math.max(window.innerHeight, 1);
  const docH = document.documentElement.scrollHeight;
  const maxY = Math.max(docH - vh, 1);
  const sy = window.scrollY;

  const getAbsCenter = (selector: string, defaultRatio: number): number => {
    const el = document.querySelector(selector);
    if (!(el instanceof HTMLElement)) return maxY * defaultRatio;
    const rect = el.getBoundingClientRect();
    return rect.top + sy + rect.height * 0.5 - vh * 0.5;
  };

  const getStickySpan = (
    selector: string,
    defaultStartRatio: number,
    defaultEndRatio: number
  ): [number, number] => {
    const el = document.querySelector(selector);
    if (!(el instanceof HTMLElement)) {
      return [maxY * defaultStartRatio, maxY * defaultEndRatio];
    }
    const rect = el.getBoundingClientRect();
    const top = rect.top + sy;
    const pinStart = top - 64;
    const pinEnd = Math.max(pinStart + 180, top + rect.height - vh);
    return [pinStart, pinEnd];
  };

  const s0 = 0;
  const s1 = Math.max(120, getAbsCenter('[data-stage="bespoke"]', 0.18));
  const [raw2a, raw2b] = getStickySpan('[data-stage="architecture"]', 0.34, 0.56);
  const s2a = Math.max(s1 + 120, raw2a);
  const s2b = Math.max(s2a + 180, raw2b);
  const hasProcessAnchor = document.getElementById("process-phone-anchor") !== null;
  const s3 = Math.max(
    s2b + 120,
    getAbsCenter(hasProcessAnchor ? "#process-phone-anchor" : '[data-stage="process"]', 0.68)
  );
  const s4 = Math.max(s3 + 120, getAbsCenter('[data-stage="proof"]', 0.82));
  const s5 = Math.max(s4 + 120, maxY);

  return { s0, s1, s2a, s2b, s3, s4, s5 };
}

export function VisionCoreCanvas({
  activeProductIndex,
  lockedArchStep = null,
  onFallbackChange,
  onArchStepChange,
  onAutoSlideChange,
}: VisionCoreCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isPaused, setActiveStage } = useMotionSettings();
  const isPausedRef = useRef(isPaused);
  const activeProductRef = useRef(activeProductIndex);
  const lockedArchStepRef = useRef<number | null>(lockedArchStep);
  const onStageRef = useRef(setActiveStage);
  const onArchStepRef = useRef(onArchStepChange);
  const onAutoSlideRef = useRef(onAutoSlideChange);
  const userInteractionAtRef = useRef(0);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    if (activeProductRef.current !== activeProductIndex) {
      activeProductRef.current = activeProductIndex;
      userInteractionAtRef.current = performance.now();
    }
  }, [activeProductIndex]);

  useEffect(() => {
    lockedArchStepRef.current = lockedArchStep ?? null;
  }, [lockedArchStep]);

  useEffect(() => {
    onStageRef.current = setActiveStage;
  }, [setActiveStage]);

  useEffect(() => {
    onArchStepRef.current = onArchStepChange;
  }, [onArchStepChange]);

  useEffect(() => {
    onAutoSlideRef.current = onAutoSlideChange;
  }, [onAutoSlideChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onFallbackChange?.(true);
      return;
    }

    onFallbackChange?.(false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      60
    );
    camera.position.set(0, 0, 8.8);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const envTarget = createStudioSoftboxTexture(renderer);
    scene.environment = envTarget.texture;

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd8d8d0, 0.72);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(-4.8, 6.4, 5.8);
    const rimLight = new THREE.DirectionalLight(0xbfd8f8, 1.55);
    rimLight.position.set(5.4, 2.6, -4.0);
    scene.add(hemiLight, keyLight, rimLight);

    const materials = createStudioMaterials();
    const screenController = createPhoneScreenController();
    const phone = buildIPhone18ProMax(screenController.texture, materials);
    const modules = buildFloatingModules(materials);
    const pedestal = buildDockPedestal(materials);

    scene.add(phone.group);
    for (const item of modules) {
      scene.add(item.group);
    }
    scene.add(pedestal.group);

    let heroAnchor = document.getElementById("hero-name-anchor");
    let bespokeAnchor = document.getElementById("bespoke-corridor-anchor");
    let archAnchor = document.getElementById("architecture-stage-anchor");
    let processAnchor = document.getElementById("process-phone-anchor");
    let proofAnchor = document.getElementById("proof-orbit-anchor");
    let footerAnchor = document.getElementById("footer-dock-anchor");
    let sepReadout = document.getElementById("teardown-sep-readout");
    let scrollCue = document.getElementById("hero-scroll-cue");
    let dockReadout = document.getElementById("dock-status-readout");
    let milestones = computeScrollMilestones();

    const refreshLayout = () => {
      heroAnchor = document.getElementById("hero-name-anchor");
      bespokeAnchor = document.getElementById("bespoke-corridor-anchor");
      archAnchor = document.getElementById("architecture-stage-anchor");
      processAnchor = document.getElementById("process-phone-anchor");
      proofAnchor = document.getElementById("proof-orbit-anchor");
      footerAnchor = document.getElementById("footer-dock-anchor");
      sepReadout = document.getElementById("teardown-sep-readout");
      scrollCue = document.getElementById("hero-scroll-cue");
      dockReadout = document.getElementById("dock-status-readout");
      milestones = computeScrollMilestones();
    };

    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const handlePointerMove = (e: PointerEvent) => {
      if (!finePointerQuery.matches || isPausedRef.current) return;
      pointer.targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      refreshLayout();
    };
    window.addEventListener("resize", handleResize);

    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(refreshLayout);
    }

    let isHidden = document.hidden;
    let contextLost = false;
    let rafId = 0;
    const clock = new THREE.Clock();
    let idleTime = 0;
    let mountElapsed = 0;
    let lastStageLabel: StageLabel = "Início";
    let lastArchStep = -1;
    let lastAutoSlide = -1;
    let prevSy = window.scrollY;
    let smoothScrollVel = 0;
    let lastPrintedMm = -1;
    let lastCueOpacity = "";
    let lastDockedState = false;

    const cur = {
      x: 0,
      y: 2.0,
      z: 0,
      rotX: 0.08,
      rotY: -1.8,
      rotZ: -0.04,
      scale: 0.78,
      explode: 0,
      modulesSpread: 0,
      pedestalReveal: 0,
      dockSnap: 0,
      layerBoost0: 0,
      layerBoost1: 0,
      layerBoost2: 0,
      layerBoost3: 0,
    };

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden && !contextLost) {
        clock.getDelta();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      onFallbackChange?.(true);
    };
    const handleContextRestored = () => {
      contextLost = false;
      onFallbackChange?.(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", handleContextRestored);

    const renderFrame = () => {
      rafId = window.requestAnimationFrame(renderFrame);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (isHidden || contextLost) return;

      const paused = isPausedRef.current;
      if (!paused) {
        idleTime += dt;
        mountElapsed += dt;
      } else if (mountElapsed < 1.3) {
        mountElapsed = 1.3;
      }

      const viewportW = window.innerWidth;
      const viewportH = Math.max(window.innerHeight, 1);
      const isCompact = viewportW < 1024;
      const mobileTrim = isCompact ? 0.68 : 1;
      const visibleH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const visibleW = visibleH * (viewportW / viewportH);

      pointer.currentX += ((paused ? 0 : pointer.targetX) - pointer.currentX) * 0.08;
      pointer.currentY += ((paused ? 0 : pointer.targetY) - pointer.currentY) * 0.08;

      const sy = window.scrollY;
      const instVel = paused ? 0 : THREE.MathUtils.clamp((sy - prevSy) / Math.max(dt, 0.008), -2400, 2400);
      prevSy = sy;
      smoothScrollVel += (instVel - smoothScrollVel) * (paused ? 1 : 1 - Math.exp(-10 * dt));
      const scrollTiltX = (smoothScrollVel / 2400) * 0.055;

      const { s0, s1, s2a, s2b, s3, s4, s5 } = milestones;

      const t01 = smoothstep(s0, s1, sy);
      const t12 = smoothstep(s1, s2a, sy);
      const tArch = smoothstep(s2a, s2b, sy);
      const t23 = smoothstep(s2b, s3, sy);
      const t34 = smoothstep(s3, s4, sy);
      const t45 = smoothstep(s4, s5, sy);

      let nextStage: StageLabel = "Início";
      let screenMode: PhoneScreenMode = "hero";

      if (t45 > 0.3) {
        nextStage = "Base";
        screenMode = "dock";
      } else if (t34 > 0.4) {
        nextStage = "Sistemas";
        screenMode = "showcase";
      } else if (t23 > 0.42) {
        nextStage = "Processo";
        screenMode = "showcase";
      } else if (t12 > 0.45) {
        nextStage = "Arquitetura";
        screenMode = "teardown";
      } else if (t01 > 0.42) {
        nextStage = "Sob medida";
        screenMode = "hero";
      }

      if (nextStage !== lastStageLabel) {
        lastStageLabel = nextStage;
        onStageRef.current(nextStage);
      }

      const lockedStep = nextStage === "Arquitetura" ? lockedArchStepRef.current : null;
      const nextArchStep =
        lockedStep !== null ? lockedStep : Math.min(3, Math.floor(tArch * 3.99));

      if (nextArchStep !== lastArchStep) {
        lastArchStep = nextArchStep;
        onArchStepRef.current?.(nextArchStep);
      }

      let displaySlide = activeProductRef.current;
      if (
        nextStage === "Processo" &&
        !paused &&
        performance.now() - userInteractionAtRef.current > 6000
      ) {
        const autoSlide = Math.floor(idleTime / 2.8) % 6;
        if (autoSlide !== lastAutoSlide) {
          lastAutoSlide = autoSlide;
          onAutoSlideRef.current?.(autoSlide);
        }
        displaySlide = autoSlide;
      }

      screenController.render(screenMode, displaySlide, nextArchStep);
      screenController.tick(dt, paused);

      const heroPos = projectElementToWorld(heroAnchor, viewportW, viewportH, visibleW, visibleH, 0, 0.35);
      const bespokePos = projectElementToWorld(bespokeAnchor, viewportW, viewportH, visibleW, visibleH, 0, 0);
      const archPos = projectElementToWorld(archAnchor, viewportW, viewportH, visibleW, visibleH, 0, 0.05);
      const processPos = projectElementToWorld(
        processAnchor,
        viewportW,
        viewportH,
        visibleW,
        visibleH,
        isCompact ? 0 : -visibleW * 0.22,
        0.1
      );
      const proofPos = projectElementToWorld(
        proofAnchor,
        viewportW,
        viewportH,
        visibleW,
        visibleH,
        isCompact ? visibleW * 0.28 : visibleW * 0.34,
        visibleH * 0.3
      );
      const footerPos = projectElementToWorld(footerAnchor, viewportW, viewportH, visibleW, visibleH, 0, -0.2);

      const introProgress = clamp01(mountElapsed / 1.25);
      const introEase = easeOutBack(introProgress);
      const introDropY = (1 - introEase) * 2.0;
      const introSpin = (1 - clamp01(mountElapsed / 1.25)) * -1.9;

      const heroSafeScale = Math.min(0.82, Math.max(0.66, (viewportH - 320) / 600));
      const archSafeScale = Math.min(0.86, Math.max(0.62, (viewportH - 340) / 540));

      let targetX = heroPos.x;
      let targetY = heroPos.y + introDropY;
      let targetZ = 0;
      let targetScale = THREE.MathUtils.lerp(0.74, heroSafeScale, clamp01(mountElapsed / 1.1));
      let targetRotX = 0.08;
      let targetRotY = -0.28 + introSpin;
      let targetRotZ = -0.04;

      if (t01 > 0 && t12 <= 0) {
        targetX = THREE.MathUtils.lerp(heroPos.x, bespokePos.x, t01);
        targetY = THREE.MathUtils.lerp(heroPos.y + introDropY, bespokePos.y, t01);
        targetZ = Math.sin(t01 * Math.PI) * 0.35;
        targetScale = THREE.MathUtils.lerp(heroSafeScale, 0.82, t01);
        targetRotX = THREE.MathUtils.lerp(0.08, 0.12, t01);
        targetRotY = THREE.MathUtils.lerp(-0.28, Math.PI - 0.32, t01);
        targetRotZ = THREE.MathUtils.lerp(-0.04, 0.04, t01);
      } else if (t12 > 0 && t23 <= 0) {
        targetX = THREE.MathUtils.lerp(bespokePos.x, archPos.x, t12);
        targetY = THREE.MathUtils.lerp(bespokePos.y, archPos.y, t12);
        targetZ = THREE.MathUtils.lerp(0, 0.12, t12);
        targetScale = THREE.MathUtils.lerp(0.82, archSafeScale, t12);
        targetRotX = THREE.MathUtils.lerp(0.12, 0.08, t12);
        const teardownEntryRotY = THREE.MathUtils.lerp(Math.PI - 0.32, 1.15, t12);
        const scrollTeardownYaw = THREE.MathUtils.lerp(teardownEntryRotY, 0.48, tArch);
        targetRotY =
          lockedStep !== null
            ? (ARCH_INSPECT_YAW[lockedStep] ?? scrollTeardownYaw)
            : scrollTeardownYaw;
        targetRotZ = THREE.MathUtils.lerp(0.04, -0.05, t12);
      } else if (t23 > 0 && t34 <= 0) {
        const sweepArc = Math.sin(t23 * Math.PI);
        targetX = THREE.MathUtils.lerp(archPos.x, processPos.x, t23) + sweepArc * (isCompact ? 0.25 : 0.45);
        targetY = THREE.MathUtils.lerp(archPos.y, processPos.y, t23) + sweepArc * 0.22;
        targetZ = sweepArc * 0.55;
        targetScale = THREE.MathUtils.lerp(archSafeScale, 0.84, t23);
        targetRotX = THREE.MathUtils.lerp(0.08, 0.03, t23);
        targetRotY = THREE.MathUtils.lerp(0.48, -0.08, t23);
        targetRotZ = THREE.MathUtils.lerp(-0.05, 0, t23) - sweepArc * 0.2;
      } else if (t34 > 0 && t45 <= 0) {
        targetX = THREE.MathUtils.lerp(processPos.x, proofPos.x, t34);
        targetY = THREE.MathUtils.lerp(processPos.y, proofPos.y, t34);
        targetZ = THREE.MathUtils.lerp(0, -0.35, t34);
        targetScale = THREE.MathUtils.lerp(0.84, 0.3, t34);
        targetRotX = THREE.MathUtils.lerp(0.03, 0.08, t34);
        targetRotY = THREE.MathUtils.lerp(-0.08, -0.22, t34);
        targetRotZ = 0;
      } else if (t45 > 0) {
        const dockScale = 0.84 * mobileTrim;
        const pedestalBaseY = footerPos.y - 0.84 * dockScale;
        const dockRestY = pedestalBaseY + 0.03 * dockScale + 1.56 * dockScale;
        const dockApproach = smoothstep(0.45, 1.0, t45);
        const dropOffset = (1 - dockApproach) * 1.05;

        targetX = THREE.MathUtils.lerp(proofPos.x, footerPos.x, t45);
        targetY = THREE.MathUtils.lerp(proofPos.y, dockRestY + dropOffset, t45);
        targetZ = THREE.MathUtils.lerp(-0.35, 0.06, t45);
        targetScale = THREE.MathUtils.lerp(0.3, 0.84, t45);
        targetRotX = THREE.MathUtils.lerp(0.08, -0.06, t45);
        targetRotY = THREE.MathUtils.lerp(-0.22, 0.16, t45);
        targetRotZ = 0;
      }

      const targetExplode = smoothstep(0.28, 0.95, t12) * (1 - smoothstep(0.0, 0.55, t23));
      const targetSpread = smoothstep(0.18, 0.85, t01) * (1 - smoothstep(0.0, 0.38, t12));
      const targetPedestalReveal = smoothstep(0.12, 0.78, t45);
      const targetDockSnap = smoothstep(0.68, 1.0, t45);

      const damp = paused ? 1 : 1 - Math.exp(-8.5 * dt);
      cur.x += (targetX - cur.x) * damp;
      cur.y += (targetY - cur.y) * damp;
      cur.z += (targetZ - cur.z) * damp;
      cur.rotX += (targetRotX - cur.rotX) * damp;
      cur.rotY += (targetRotY - cur.rotY) * damp;
      cur.rotZ += (targetRotZ - cur.rotZ) * damp;
      cur.scale += (targetScale - cur.scale) * damp;
      cur.explode += (targetExplode - cur.explode) * damp;
      cur.modulesSpread += (targetSpread - cur.modulesSpread) * damp;
      cur.pedestalReveal += (targetPedestalReveal - cur.pedestalReveal) * damp;
      cur.dockSnap += (targetDockSnap - cur.dockSnap) * damp;

      const focusActive = lockedStep !== null && cur.explode > 0.25 ? 1 : 0;
      cur.layerBoost0 += ((focusActive && lockedStep === 0 ? 0.18 : 0) - cur.layerBoost0) * damp;
      cur.layerBoost1 += ((focusActive && lockedStep === 1 ? 0.16 : 0) - cur.layerBoost1) * damp;
      cur.layerBoost2 += ((focusActive && lockedStep === 2 ? -0.14 : 0) - cur.layerBoost2) * damp;
      cur.layerBoost3 += ((focusActive && lockedStep === 3 ? -0.18 : 0) - cur.layerBoost3) * damp;

      const idleBob = Math.sin(idleTime * 1.45) * 0.045 * (1 - cur.dockSnap * 0.92);
      const showcaseGentleTurn =
        nextStage === "Processo" || nextStage === "Início"
          ? Math.sin(idleTime * 0.65) * 0.08
          : 0;
      const finalScale = cur.scale * mobileTrim;

      phone.group.position.set(
        cur.x + pointer.currentX * 0.07 * (1 - cur.dockSnap * 0.8),
        cur.y + idleBob - pointer.currentY * 0.05 * (1 - cur.dockSnap * 0.8),
        cur.z
      );
      phone.group.scale.setScalar(finalScale);
      phone.group.rotation.set(
        cur.rotX + scrollTiltX + pointer.currentY * 0.09 * (1 - cur.dockSnap * 0.85),
        cur.rotY + showcaseGentleTurn + pointer.currentX * 0.12 * (1 - cur.dockSnap * 0.85),
        cur.rotZ
      );

      // Move directional key subtly with phone rotation so softbox chamfer glints track motion
      keyLight.position.x = -4.8 + Math.sin(cur.rotY) * 1.8;

      // 5-Layer iPhone 18 Pro Max unobstructed Z disassembly + interactive layer focus boost
      const e = cur.explode;
      phone.displayLayer.position.z = 0.064 + e * 1.22 + cur.layerBoost0;
      phone.frameLayer.position.z = 0 + e * 0.46 + cur.layerBoost1;
      phone.logicBoardLayer.position.z = -0.008 - e * 0.06 + cur.layerBoost2;
      phone.batteryLayer.position.z = -0.032 - e * 0.62 + cur.layerBoost3;
      phone.rearGlassLayer.position.z = -0.064 - e * 1.24 - cur.layerBoost3 * 0.5;

      const heroShadowOpacity = 0.54 * clamp01(introProgress) * (1 - t01);
      (phone.contactShadow.material as THREE.MeshBasicMaterial).opacity = heroShadowOpacity;

      // Direct DOM CAD telemetry updates (zero React re-renders per frame)
      if (sepReadout) {
        const nextMm = Math.round(e * 48);
        if (nextMm !== lastPrintedMm) {
          lastPrintedMm = nextMm;
          sepReadout.textContent = `Separação: ${nextMm} mm`;
        }
      }

      if (scrollCue) {
        const nextOp = Math.max(0, 1 - sy / 48).toFixed(2);
        if (nextOp !== lastCueOpacity) {
          lastCueOpacity = nextOp;
          scrollCue.style.opacity = nextOp;
        }
      }

      if (dockReadout) {
        const isDockedNow = cur.dockSnap > 0.9;
        if (isDockedNow !== lastDockedState) {
          lastDockedState = isDockedNow;
          dockReadout.setAttribute("data-docked", isDockedNow ? "true" : "false");
        }
      }

      // Floating 3D modules cleanly bounded in Act 2 corridor (zero contact with Act 3)
      const spreadScale = isCompact ? 0.52 : 0.84;
      const scrollLiftY = (smoothScrollVel / 2400) * 0.14;
      for (const mod of modules) {
        const modScale = cur.modulesSpread * (isCompact ? 0.52 : 0.78);
        mod.group.visible = modScale > 0.025;
        if (!mod.group.visible) continue;

        const bobY = Math.sin(idleTime * 1.2 + mod.phase) * 0.12 - scrollLiftY * (mod.phase * 0.25);
        const bobX = Math.cos(idleTime * 0.9 + mod.phase) * 0.08;
        mod.group.position.set(
          phone.group.position.x + (mod.offsetX * spreadScale + bobX) * cur.modulesSpread,
          phone.group.position.y + (mod.offsetY * spreadScale + bobY) * cur.modulesSpread,
          phone.group.position.z + mod.offsetZ * cur.modulesSpread
        );
        mod.group.scale.setScalar(modScale);
        mod.group.rotation.y = idleTime * mod.spinRate + mod.phase;
        mod.group.rotation.x = Math.sin(idleTime * 0.65 + mod.phase) * 0.2;
      }

      // 3D Saucer Pedestal in Footer Dock
      pedestal.group.visible = cur.pedestalReveal > 0.025;
      if (pedestal.group.visible) {
        const dockScale = 0.84 * mobileTrim;
        pedestal.group.position.set(footerPos.x, footerPos.y - 0.84 * dockScale, 0.06);
        pedestal.group.scale.setScalar(mobileTrim * (0.62 + cur.pedestalReveal * 0.24));
        pedestal.group.rotation.set(0.24, idleTime * 0.08, 0);
        (pedestal.shadow.material as THREE.MeshBasicMaterial).opacity = 0.6 * cur.pedestalReveal;
        (pedestal.lockGlowRing.material as THREE.MeshStandardMaterial).emissiveIntensity =
          cur.dockSnap * 1.8;
      }

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);

      screenController.dispose();
      disposeObjectTree(scene);
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onFallbackChange]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none select-none"
    />
  );
}
