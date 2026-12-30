"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { VisionCoreCanvas } from "@/components/3d/VisionCoreCanvas";
import { useMotionSettings } from "@/components/layout/motion-controller";
import { MagneticCta } from "@/components/ui/magnetic-cta";
import {
  architectureGuarantees,
  bespokePillars,
  floatingModuleSpecs,
  processStages,
} from "@/data/bespoke";
import { saasProducts } from "@/data/saas-products";
import { contact } from "@/data/contact";
import { ProductProofShowcase } from "./product-proof-showcase";

gsap.registerPlugin(ScrollTrigger);

const ARCH_LAYER_LABELS = [
  "Interface OLED",
  "Chassi e API",
  "Placa Lógica",
  "MagSafe e Escala",
] as const;

export function HomeExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { isPaused } = useMotionSettings();
  const [useStaticFallback, setUseStaticFallback] = useState(false);
  const [archStepIndex, setArchStepIndex] = useState(0);
  const [lockedArchStep, setLockedArchStep] = useState<number | null>(null);
  const [activeProductIndex, setActiveProductIndex] = useState(0);

  // Release interactive layer lock automatically once the user scrolls freely
  useEffect(() => {
    if (lockedArchStep === null) return;
    const initialY = window.scrollY;
    const onScrollUnlock = () => {
      if (Math.abs(window.scrollY - initialY) > 12) {
        setLockedArchStep(null);
      }
    };
    window.addEventListener("scroll", onScrollUnlock, { passive: true });
    return () => window.removeEventListener("scroll", onScrollUnlock);
  }, [lockedArchStep]);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const ctx = gsap.context(() => {
      const progressBar = document.getElementById("scroll-progress-bar");
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.25,
            },
          }
        );
      }

      const heroLetters = gsap.utils.toArray<HTMLElement>("[data-hero-letter]");
      if (heroLetters.length > 0) {
        gsap.from(heroLetters, {
          yPercent: 108,
          opacity: 0,
          duration: 0.85,
          ease: "power4.out",
          stagger: { amount: 0.22, ease: "power2.out" },
          clearProps: "transform,opacity",
        });
      }

      const heroSupport = gsap.utils.toArray<HTMLElement>("[data-hero-support]");
      if (heroSupport.length > 0) {
        gsap.from(heroSupport, {
          y: 22,
          opacity: 0,
          duration: 0.72,
          delay: 0.16,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      const heroSection = document.querySelector('[data-stage="hero"]');
      const wordLeft = document.getElementById("hero-word-left");
      const wordRight = document.getElementById("hero-word-right");
      if (heroSection && wordLeft && wordRight) {
        gsap.to(wordLeft, {
          xPercent: -10,
          opacity: 0.22,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
        gsap.to(wordRight, {
          xPercent: 10,
          opacity: 0.22,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }

      const bespokeSection = document.querySelector('[data-stage="bespoke"]');
      const bespokeBgTop = document.getElementById("bespoke-bg-top");
      const bespokeBgBottom = document.getElementById("bespoke-bg-bottom");
      if (bespokeSection && bespokeBgTop && bespokeBgBottom) {
        gsap.fromTo(
          bespokeBgTop,
          { xPercent: -9 },
          {
            xPercent: 9,
            ease: "none",
            scrollTrigger: {
              trigger: bespokeSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.55,
            },
          }
        );
        gsap.fromTo(
          bespokeBgBottom,
          { xPercent: 9 },
          {
            xPercent: -9,
            ease: "none",
            scrollTrigger: {
              trigger: bespokeSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.55,
            },
          }
        );
      }

      const revealBlocks = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      for (const block of revealBlocks) {
        gsap.from(block, {
          y: 28,
          opacity: 0,
          duration: 0.68,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: block,
            start: "top 86%",
            once: true,
          },
        });
      }

      const processSection = document.querySelector('[data-stage="process"]');
      const progressLine = document.getElementById("process-progress-fill");
      const processCards = gsap.utils.toArray<HTMLElement>("[data-process-card]");

      if (progressLine && processSection) {
        gsap.fromTo(
          progressLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: processSection,
              start: "top 68%",
              end: "bottom 72%",
              scrub: 0.45,
            },
          }
        );
      }

      if (processCards.length > 0 && processSection) {
        gsap.from(processCards, {
          y: 34,
          scale: 0.96,
          opacity: 0,
          duration: 0.65,
          stagger: { amount: 0.28, ease: "power2.out" },
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: processSection,
            start: "top 62%",
            once: true,
          },
        });
      }

      const dockSection = document.querySelector('[data-stage="footer-dock"]');
      const dockLeft = document.getElementById("dock-bg-left");
      const dockRight = document.getElementById("dock-bg-right");
      if (dockSection && dockLeft && dockRight) {
        gsap.fromTo(
          dockLeft,
          { xPercent: -11 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: dockSection,
              start: "top bottom",
              end: "center center",
              scrub: 0.6,
            },
          }
        );
        gsap.fromTo(
          dockRight,
          { xPercent: 11 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: dockSection,
              start: "top bottom",
              end: "center center",
              scrub: 0.6,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [isPaused]);

  const highlightedProduct = saasProducts[activeProductIndex] ?? saasProducts[0];
  const displayArchIndex = lockedArchStep ?? archStepIndex;

  return (
    <div ref={rootRef} className="relative bg-[#F4F4F1] text-[#111114]">
      <div aria-hidden="true" className="studio-grain" />

      <div
        id="scroll-progress-bar"
        aria-hidden="true"
        className="fixed left-0 top-16 z-40 h-[2px] w-full origin-left scale-x-0 bg-[#274060] pointer-events-none"
      />

      <VisionCoreCanvas
        activeProductIndex={activeProductIndex}
        lockedArchStep={lockedArchStep}
        onFallbackChange={setUseStaticFallback}
        onArchStepChange={setArchStepIndex}
        onAutoSlideChange={setActiveProductIndex}
      />

      {/* ATO 1 — HERO: iPhone 18 Pro Max 3D pousa sobre o nome */}
      <section
        data-stage="hero"
        className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-x-clip px-5 pt-6 pb-10 sm:px-8 sm:pt-10 sm:pb-14"
      >
        <div className="mx-auto flex w-full max-w-editorial flex-1 flex-col justify-center">
          <div className="relative flex min-h-[320px] items-center justify-center py-8 sm:min-h-[400px] sm:py-12">
            <div
              aria-hidden="true"
              className="relative z-10 flex w-full select-none items-center justify-center font-display text-[clamp(4.8rem,22vw,20rem)] font-extrabold leading-[0.82] tracking-[-0.055em] text-[#111114]"
            >
              <span id="hero-word-left" className="inline-flex">
                {["V", "I", "S"].map((char, idx) => (
                  <span key={`l-${idx}`} className="inline-block overflow-hidden">
                    <span data-hero-letter className="inline-block">
                      {char}
                    </span>
                  </span>
                ))}
              </span>
              <span id="hero-word-right" className="inline-flex">
                {["I", "O", "N"].map((char, idx) => (
                  <span key={`r-${idx}`} className="inline-block overflow-hidden">
                    <span data-hero-letter className="inline-block">
                      {char}
                    </span>
                  </span>
                ))}
              </span>
            </div>

            <div
              id="hero-name-anchor"
              className="pointer-events-none absolute inset-0 m-auto flex h-64 w-40 items-center justify-center sm:h-72 sm:w-48"
            >
              {useStaticFallback && (
                <div className="flex h-44 w-24 items-center justify-center rounded-3xl border border-[#111114]/25 bg-[#274060] shadow-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/logo-icon.png"
                    alt="Vision Solutions"
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                </div>
              )}
            </div>

            <div
              id="hero-scroll-cue"
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 hidden sm:flex flex-col items-end gap-2 text-[11.5px] font-medium text-[#63636D]"
            >
              <span>Role para explorar</span>
              <span className="scroll-line-cue h-6 w-px bg-[#274060]/60" />
            </div>
          </div>
        </div>

        <div className="relative z-30 mx-auto grid w-full max-w-editorial grid-cols-1 items-end gap-8 pt-6 lg:grid-cols-12">
          <div data-hero-support className="space-y-5 lg:col-span-6">
            <h1 className="font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#111114] sm:text-[46px]">
              Software sob encomenda desenhado em volta da sua operação.
            </h1>
            <p className="max-w-xl text-[15.5px] leading-relaxed text-[#52525B] sm:text-[16.5px]">
              Projetamos e construímos sistemas proprietários do zero — ERPs internos, portais de aprovação, motores fiscais SEFAZ e aplicações móveis ou de balcão feitas para a rotina real da empresa.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticCta>
                <Link href="/contato" className="group btn-pill-primary px-6 py-3">
                  <span>Iniciar projeto</span>
                  <ArrowUpRight className="h-4 w-4 arrow-nudge" aria-hidden="true" />
                </Link>
              </MagneticCta>
              <a href="#sistemas" className="btn-pill-secondary px-5 py-3">
                Ver sistemas construídos
              </a>
            </div>
          </div>

          <div
            data-hero-support
            className="grid grid-cols-1 gap-6 border-t border-[#111114]/[0.11] pt-6 sm:grid-cols-2 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
          >
            <div className="space-y-1.5">
              <h2 className="text-[14px] font-semibold text-[#111114]">
                Código proprietário sem amarras
              </h2>
              <p className="text-[13.5px] leading-relaxed text-[#52525B]">
                Repositório limpo em TypeScript estrito, banco relacional isolado e documentação para evoluir com autonomia.
              </p>
            </div>
            <div className="space-y-1.5">
              <h2 className="text-[14px] font-semibold text-[#111114]">
                Seis sistemas verticais próprios
              </h2>
              <p className="text-[13.5px] leading-relaxed text-[#52525B]">
                Engenharia já validada em oficinas, clínicas, restaurantes, barbearias, varejo e transmissão direta à SEFAZ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ATO 2 — ATRAVESSA A PÁGINA COM CORREDOR CENTRAL AMPLO E 6 MÓDULOS NO AR */}
      <section
        id="sob-medida"
        data-stage="bespoke"
        className="relative overflow-x-clip border-t border-[#111114]/[0.11] px-5 py-24 sm:px-8 sm:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-12 z-10 mx-auto max-w-editorial px-5 select-none sm:px-8"
        >
          <div
            id="bespoke-bg-top"
            className="font-display text-[clamp(3.6rem,14vw,12rem)] font-extrabold leading-[0.86] tracking-[-0.05em] text-[#111114]/[0.07]"
          >
            SOFTWARE
          </div>
          <div
            id="bespoke-bg-bottom"
            className="mt-2 text-right font-display text-[clamp(3.6rem,14vw,12rem)] font-extrabold leading-[0.86] tracking-[-0.05em] text-[#111114]/[0.07]"
          >
            SOB MEDIDA
          </div>
        </div>

        <div className="relative z-30 mx-auto grid max-w-editorial grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div data-reveal className="space-y-6 lg:col-span-3">
            <div className="space-y-3">
              <h2 className="font-display text-[26px] font-semibold leading-[1.1] tracking-[-0.035em] text-[#111114] sm:text-[30px]">
                Quando planilha e sistema genérico viram gargalo todo dia.
              </h2>
              <p className="text-[14px] leading-relaxed text-[#52525B]">
                Em vez de adaptar sua equipe a telas engessadas, cada módulo nasce em torno da sua operação.
              </p>
            </div>

            <div className="divide-y divide-[#111114]/[0.11] border-t border-b border-[#111114]/[0.11]">
              {bespokePillars.map((pillar) => (
                <div key={pillar.title} className="py-3.5 space-y-1">
                  <h3 className="text-[14px] font-semibold text-[#111114]">{pillar.title}</h3>
                  <p className="text-[13px] leading-relaxed text-[#52525B]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex min-h-[320px] items-center justify-center lg:col-span-6 lg:min-h-[480px]">
            <div id="bespoke-corridor-anchor" className="h-56 w-48" />
          </div>

          <div data-reveal className="space-y-4 lg:col-span-3">
            <div className="rounded-2xl border border-[#111114]/[0.12] bg-white/88 p-4 sm:p-5 backdrop-blur-sm space-y-3">
              <div className="space-y-1 border-b border-[#111114]/[0.09] pb-2.5">
                <h3 className="font-display text-[16px] font-semibold tracking-[-0.02em] text-[#111114]">
                  Camadas que orbitam cada entrega
                </h3>
                <p className="text-[12.5px] text-[#52525B]">
                  Seis blocos acoplados conforme a rotina da empresa.
                </p>
              </div>
              <ul className="divide-y divide-[#111114]/[0.08]">
                {floatingModuleSpecs.map((item) => (
                  <li key={item.id} className="py-2 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[13px] font-medium text-[#111114]">{item.name}</span>
                      <span className="font-technical text-[10.5px] text-[#274060]">
                        {item.layer}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] leading-snug text-[#52525B]">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ATO 3 — PISTA DE DESMONTAGEM EM LARGURA TOTAL + INSPEÇÃO INTERATIVA E TELEMETRIA CAD */}
      <section
        id="arquitetura"
        data-stage="architecture"
        className="relative border-t border-[#111114]/[0.11] lg:min-h-[215vh]"
      >
        <div className="lg:sticky lg:top-16 flex min-h-[calc(100svh-4rem)] flex-col justify-between px-5 py-8 sm:px-8 sm:py-10">
          <div className="relative z-30 mx-auto flex w-full max-w-editorial flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="font-display text-[26px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#111114] sm:text-[36px]">
                Cada camada separada para inspeção, pensada para durar anos.
              </h2>
              <p className="text-[14.5px] leading-relaxed text-[#52525B]">
                Clique em qualquer bloco abaixo para girar e focar a camada correspondente sem obstáculos.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span
                id="teardown-sep-readout"
                className="font-technical rounded-full border border-[#111114]/15 bg-white/80 px-3.5 py-1.5 text-[11.5px] text-[#52525B]"
              >
                Separação: 0 mm
              </span>
              <span className="font-technical rounded-full border border-[#111114]/15 bg-white/90 px-3.5 py-1.5 text-[12px] font-medium text-[#274060]">
                {ARCH_LAYER_LABELS[displayArchIndex] ?? ARCH_LAYER_LABELS[0]}
              </span>
            </div>
          </div>

          <div
            id="architecture-cad-frame"
            className="relative mx-auto flex flex-1 min-h-[340px] sm:min-h-[420px] w-full max-w-editorial items-center justify-center"
          >
            {/* Discrete outer CAD alignment corners cleanly outside the centered phone zone */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 left-0 h-3 w-3 border-t border-l border-[#111114]/20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 right-0 h-3 w-3 border-t border-r border-[#111114]/20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-0 h-3 w-3 border-b border-l border-[#111114]/20"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-0 h-3 w-3 border-b border-r border-[#111114]/20"
            />

            <div
              id="architecture-stage-anchor"
              className="flex h-56 w-56 items-center justify-center"
            >
              {useStaticFallback && (
                <div className="rounded-xl border border-[#111114]/15 bg-white px-5 py-4 text-center shadow-sm">
                  <div className="font-technical text-[12px] text-[#274060]">
                    PostgreSQL RLS / Prisma
                  </div>
                  <div className="mt-1 text-[13px] font-medium text-[#111114]">
                    Camadas desacopladas de engenharia
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="relative z-30 mx-auto w-full max-w-editorial pt-4">
            <div
              role="group"
              aria-label="Selecionar camada desmontada para inspeção"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              {architectureGuarantees.map((item, idx) => {
                const isFocused = idx === displayArchIndex;
                const layerName = ARCH_LAYER_LABELS[idx] ?? ARCH_LAYER_LABELS[0];
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setLockedArchStep((prev) => (prev === idx ? null : idx))}
                    aria-pressed={isFocused}
                    className={`pressable text-left rounded-2xl border p-4 sm:p-5 transition-colors duration-200 ${
                      isFocused
                        ? "border-[#274060] bg-white text-[#111114] shadow-sm"
                        : "border-[#111114]/[0.1] bg-white/60 text-[#52525B] hover:border-[#111114]/30 hover:bg-white/85"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 pb-2">
                      <span
                        className={`font-technical text-[11px] font-medium ${
                          isFocused ? "text-[#274060]" : "text-[#63636D]"
                        }`}
                      >
                        {layerName}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isFocused ? "bg-[#274060]" : "bg-[#111114]/20"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-[15.5px] font-semibold tracking-[-0.02em] text-[#111114]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#52525B]">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ATO 4 — REMONTAGEM DO IPHONE EXIBINDO OS SOFTWARES + 4 ETAPAS */}
      <section
        id="processo"
        data-stage="process"
        className="relative border-t border-[#111114]/[0.11] px-5 pt-16 pb-24 sm:px-8 sm:pt-24 sm:pb-32"
      >
        <div className="mx-auto max-w-editorial space-y-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="relative flex flex-col items-center justify-center p-2 lg:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-10 rounded-full bg-[#EAEAE5]/75 blur-2xl"
              />
              <div
                id="process-phone-anchor"
                className="relative flex h-[400px] w-full items-center justify-center sm:h-[480px]"
              >
                {useStaticFallback && highlightedProduct && (
                  <div className="rounded-2xl border border-[#111114]/15 bg-[#274060] p-6 text-center text-[#F4F4F1] max-w-xs">
                    <div className="text-[12px] text-[#DBEAFE]">
                      {highlightedProduct.category}
                    </div>
                    <div className="mt-1 font-display text-[22px] font-semibold">
                      {highlightedProduct.name}
                    </div>
                    <p className="mt-2 text-[13px] text-[#E4E4E7]">
                      {highlightedProduct.oneLiner}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div data-reveal className="relative z-30 space-y-6 lg:col-span-6">
              <div className="space-y-3">
                <h2 className="font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#111114] sm:text-[42px]">
                  Quando tudo se monta, a tela mostra o que colocamos em operação.
                </h2>
                <p className="text-[15.5px] leading-relaxed text-[#52525B] max-w-2xl">
                  Selecione ou navegue pelos sistemas abaixo para alternar a tela do aparelho com transição suave e inspecionar o que entregamos.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveProductIndex(
                      (prev) => (prev - 1 + saasProducts.length) % saasProducts.length
                    )
                  }
                  aria-label="Software anterior"
                  className="pressable inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111114]/15 bg-white text-[#111114] hover:border-[#111114]/35"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <div
                  role="group"
                  aria-label="Selecionar software na tela do iPhone"
                  className="flex flex-wrap gap-2"
                >
                  {saasProducts.map((product, idx) => {
                    const selected = idx === activeProductIndex;
                    return (
                      <button
                        key={product.slug}
                        type="button"
                        onClick={() => setActiveProductIndex(idx)}
                        aria-pressed={selected}
                        className={`pressable rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-150 ${
                          selected
                            ? "bg-[#111114] text-[#F4F4F1]"
                            : "border border-[#111114]/15 bg-white text-[#52525B] hover:border-[#111114]/35 hover:text-[#111114]"
                        }`}
                      >
                        {product.name}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProductIndex((prev) => (prev + 1) % saasProducts.length)}
                  aria-label="Próximo software"
                  className="pressable inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111114]/15 bg-white text-[#111114] hover:border-[#111114]/35"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {highlightedProduct && (
                <div className="rounded-xl border border-[#111114]/[0.1] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-[12.5px] font-medium text-[#274060]">
                      {highlightedProduct.category}
                    </div>
                    <p className="text-[14px] text-[#52525B] leading-relaxed">
                      {highlightedProduct.oneLiner}
                    </p>
                  </div>
                  <Link
                    href={`/produtos/${highlightedProduct.slug}`}
                    className="btn-pill-secondary shrink-0 px-4 py-2 text-[13px]"
                  >
                    Ver ficha
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8 border-t border-[#111114]/[0.11] pt-12">
            <div className="relative z-30 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <h3 className="font-display text-[24px] font-semibold tracking-[-0.03em] text-[#111114] sm:text-[28px]">
                  Processo em quatro etapas verificáveis
                </h3>
                <p className="text-[14.5px] text-[#52525B]">
                  Da imersão inicial até a entrega em uso diário com acompanhamento técnico direto.
                </p>
              </div>
              <Link href="/servicos" className="btn-pill-secondary shrink-0 px-5 py-2.5">
                Ver escopo e serviços
              </Link>
            </div>

            <div className="relative h-px w-full bg-[#111114]/[0.12] overflow-hidden">
              <div
                id="process-progress-fill"
                className="h-full w-full origin-left bg-[#274060]"
              />
            </div>

            <div className="relative z-30 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {processStages.map((stage) => (
                <div
                  key={stage.step}
                  data-process-card
                  className="surface-card surface-card-interactive rounded-2xl p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111114]/15 bg-[#F4F4F1] font-technical text-[13px] font-semibold text-[#111114]">
                      {stage.step}
                    </span>
                    <h4 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-[#111114]">
                      {stage.title}
                    </h4>
                    <p className="text-[13.5px] font-medium text-[#274060]">{stage.summary}</p>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#52525B]">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ATO 5 — SISTEMAS CONSTRUÍDOS COMO PROVA REAL */}
      <section
        id="sistemas"
        data-stage="proof"
        className="relative border-t border-[#111114]/[0.11] bg-[#EAEAE5]/45 px-5 py-24 sm:px-8 sm:py-32"
      >
        <div className="mx-auto max-w-editorial space-y-10">
          <div className="relative z-30 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div data-reveal className="max-w-2xl space-y-3">
              <h2 className="font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#111114] sm:text-[42px]">
                Nossa engenharia já sustenta seis sistemas verticais.
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#52525B]">
                Além de projetos exclusivos sob encomenda, mantemos plataformas próprias que demonstram na prática nosso padrão de banco de dados, interface e integração fiscal.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div
                id="proof-orbit-anchor"
                className="pointer-events-none hidden h-20 w-24 sm:block"
              />
              <Link href="/produtos" className="group btn-pill-secondary px-5 py-2.5">
                <span>Catálogo completo</span>
                <ArrowUpRight className="h-4 w-4 arrow-nudge" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative z-30">
            <ProductProofShowcase
              selectedIndex={activeProductIndex}
              onSelectIndex={setActiveProductIndex}
            />
          </div>
        </div>
      </section>

      {/* ATO 6 — POUSO NA BASE 3D DO RODAPÉ */}
      <section
        id="rodape-dock"
        data-stage="footer-dock"
        className="relative overflow-x-clip border-t border-[#111114]/[0.11] px-5 pt-16 pb-10 sm:px-8 sm:pt-32 sm:pb-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-14 z-10 mx-auto flex max-w-editorial justify-center gap-4 px-5 text-center select-none sm:px-8"
        >
          <span
            id="dock-bg-left"
            className="font-display text-[clamp(2.8rem,12vw,10rem)] font-extrabold leading-[0.86] tracking-[-0.055em] text-[#111114]/[0.06]"
          >
            OPERAÇÃO
          </span>
          <span
            id="dock-bg-right"
            className="font-display text-[clamp(2.8rem,12vw,10rem)] font-extrabold leading-[0.86] tracking-[-0.055em] text-[#111114]/[0.06]"
          >
            REAL
          </span>
        </div>

        <div data-reveal className="relative z-30 mx-auto max-w-2xl text-center space-y-5">
          <h2 className="font-display text-[32px] font-semibold leading-[1.06] tracking-[-0.04em] text-[#111114] sm:text-[48px]">
            Conte qual gargalo trava sua empresa hoje.
          </h2>
          <p className="text-[15.5px] leading-relaxed text-[#52525B] sm:text-[16.5px]">
            Conversa técnica direta sobre regra de negócio, prazo, propriedade do código e custo real de construção.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <MagneticCta>
              <Link href="/contato" className="group btn-pill-primary px-6 py-3">
                <span>Agendar conversa técnica</span>
                <ArrowUpRight className="h-4 w-4 arrow-nudge" aria-hidden="true" />
              </Link>
            </MagneticCta>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-secondary px-5 py-3"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-6 flex max-w-xl flex-col items-center justify-center sm:mt-14">
          <div
            id="footer-dock-anchor"
            className="flex h-[270px] w-full items-center justify-center sm:h-[420px]"
          >
            {useStaticFallback && (
              <div className="flex h-44 w-44 flex-col items-center justify-center rounded-full border border-[#111114]/15 bg-[#EAEAE5] shadow-inner">
                <div className="flex h-28 w-16 items-center justify-center rounded-2xl border border-[#111114]/20 bg-[#274060] p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/logo-icon.png"
                    alt="Núcleo Vision assentado"
                    className="h-9 w-9 rounded-md object-cover"
                  />
                </div>
              </div>
            )}
          </div>
          <div className="relative z-30 flex flex-col items-center gap-2 text-center">
            <span
              id="dock-status-readout"
              data-docked="false"
              className="dock-status-pill font-technical rounded-full border border-[#111114]/15 bg-white/75 px-3 py-1 text-[11px] text-[#63636D]"
            >
              Base magnética Vision
            </span>
            <p className="text-[13px] text-[#63636D]">
              Da arquitetura desmontada à operação completa em suas mãos.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
