"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Bike,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  Maximize2,
  Minimize2,
  PackageCheck,
  UtensilsCrossed,
  X,
  type LucideIcon,
} from "lucide-react";
import { useMotionSettings } from "@/components/layout/motion-controller";

gsap.registerPlugin(Flip, ScrollTrigger);

interface MesaGoCardItem {
  id: "painel" | "inventario" | "mesas" | "entregas";
  label: string;
  subtitle: string;
  tag: string;
  description: string;
  highlights: readonly string[];
  imageSrc: string;
  imagePosition: string;
  imageScale: number;
  floatVariant: "a" | "b" | "c" | "d";
  icon: LucideIcon;
}

const DEFAULT_MESAGO_CARD: MesaGoCardItem = {
  id: "painel",
  label: "Painel MesaGo",
  subtitle: "Visão unificada da operação",
  tag: "Visão geral",
  description: "Controle consolidado por unidade com isolamento RLS no PostgreSQL.",
  highlights: [
    "Painel multi-unidade em tempo real",
    "Isolamento por filial com PostgreSQL RLS",
    "Fechamento separado por forma de pagamento",
  ],
  imageSrc: "/images/mesago-preview.jpg",
  imagePosition: "50% 50%",
  imageScale: 1,
  floatVariant: "a",
  icon: UtensilsCrossed,
};

const MESAGO_CARDS: readonly MesaGoCardItem[] = [
  DEFAULT_MESAGO_CARD,
  {
    id: "inventario",
    label: "Inventário e Estoque",
    subtitle: "Insumos e CMV em tempo real",
    tag: "Estoque",
    description: "Alertas visuais de reposição e baixa automática por ficha técnica.",
    highlights: [
      "Alerta de estoque baixo por insumo",
      "Cálculo contínuo de CMV",
      "Histórico de entradas e perdas",
    ],
    imageSrc: "/images/mesago-preview.jpg",
    imagePosition: "22% 48%",
    imageScale: 1.72,
    floatVariant: "b",
    icon: PackageCheck,
  },
  {
    id: "mesas",
    label: "Mesas e Reservas",
    subtitle: "Salão, comandas e Cardápio QR",
    tag: "Salão",
    description:
      "Mapa visual de mesas ocupadas, reservas do dia e pedidos via QR Code.",
    highlights: [
      "Cardápio digital com QR por mesa",
      "Mapa de reservas e status em tempo real",
      "PDV de balcão e divisão de conta",
    ],
    imageSrc: "/images/mesago-preview.jpg",
    imagePosition: "50% 48%",
    imageScale: 1.78,
    floatVariant: "c",
    icon: LayoutGrid,
  },
  {
    id: "entregas",
    label: "Cozinha KDS e Entregas",
    subtitle: "Preparo, rotas e WhatsApp",
    tag: "Expedição",
    description:
      "Monitor KDS com tempo de preparo, central de motoboys e alertas no WhatsApp.",
    highlights: [
      "Monitor KDS com alertas por tempo",
      "Taxa automática por bairro e fila de motoboys",
      "Atualizações automáticas via WhatsApp",
    ],
    imageSrc: "/images/mesago-preview.jpg",
    imagePosition: "78% 48%",
    imageScale: 1.72,
    floatVariant: "d",
    icon: Bike,
  },
];

interface MesaGoSplitCardProps {
  compact?: boolean;
  priority?: boolean;
}

export function MesaGoSplitCard({
  compact = false,
  priority = false,
}: MesaGoSplitCardProps) {
  const { isPaused } = useMotionSettings();
  const [isOpen, setIsOpen] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [selectedCardId, setSelectedCardId] =
    useState<MesaGoCardItem["id"] | null>(null);
  const [isModuleZoomed, setIsModuleZoomed] = useState(false);
  const [mounted, setMounted] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const prevHeightRef = useRef<number | null>(null);
  const flipTlRef = useRef<gsap.core.Timeline | null>(null);
  const heightTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleOpen = (nextOpen: boolean) => {
    if (nextOpen === isOpen) return;
    if (!nextOpen) {
      setSelectedCardId(null);
      setIsModuleZoomed(false);
    }

    const stageEl = stageRef.current;
    if (stageEl && !isPaused) {
      const slots = stageEl.querySelectorAll<HTMLElement>("[data-mesago-slot]");
      flipTlRef.current?.kill();
      flipTlRef.current = null;
      heightTweenRef.current?.kill();
      heightTweenRef.current = null;
      gsap.killTweensOf(stageEl);
      gsap.killTweensOf(slots);

      prevHeightRef.current = stageEl.offsetHeight;
      flipStateRef.current = Flip.getState(slots);

      gsap.set(stageEl, { clearProps: "height" });
      gsap.set(slots, {
        clearProps: "position,left,top,width,height,zIndex,transform",
      });

      setIsFlipping(true);
    }

    setIsOpen(nextOpen);
  };

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    const prevHeight = prevHeightRef.current;
    const stageEl = stageRef.current;
    flipStateRef.current = null;
    prevHeightRef.current = null;

    if (!state || !stageEl || isPaused) {
      setIsFlipping(false);
      return;
    }

    const nextHeight = stageEl.offsetHeight;
    if (prevHeight !== null && Math.abs(nextHeight - prevHeight) > 2) {
      heightTweenRef.current = gsap.fromTo(
        stageEl,
        { height: prevHeight },
        {
          height: nextHeight,
          duration: isOpen ? 0.56 : 0.42,
          ease: isOpen ? "power3.out" : "power3.inOut",
          clearProps: "height",
        }
      );
    }

    flipTlRef.current = Flip.from(state, {
      duration: isOpen ? 0.64 : 0.44,
      ease: isOpen ? "power3.out" : "power3.inOut",
      stagger: isOpen ? { amount: 0.14, from: "start" } : 0.03,
      scale: true,
      absolute: true,
      clearProps: "transform",
      onComplete: () => {
        flipTlRef.current = null;
        setIsFlipping(false);
        ScrollTrigger.refresh();
        window.dispatchEvent(new Event("resize"));
      },
    });
  }, [isOpen, isPaused]);

  useEffect(() => {
    const stageEl = stageRef.current;
    return () => {
      flipTlRef.current?.kill();
      heightTweenRef.current?.kill();
      if (stageEl) {
        gsap.killTweensOf(stageEl);
        gsap.killTweensOf(stageEl.querySelectorAll("[data-mesago-slot]"));
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen && selectedCardId === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (selectedCardId !== null) {
        setSelectedCardId(null);
        setIsModuleZoomed(false);
        return;
      }
      toggleOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const selectedIndex =
    selectedCardId !== null
      ? MESAGO_CARDS.findIndex((card) => card.id === selectedCardId)
      : -1;
  const selectedCard =
    selectedIndex >= 0 ? (MESAGO_CARDS[selectedIndex] ?? DEFAULT_MESAGO_CARD) : null;

  const navigateModal = (delta: number) => {
    if (selectedIndex < 0) return;
    const nextIdx =
      (selectedIndex + delta + MESAGO_CARDS.length) % MESAGO_CARDS.length;
    const nextCard = MESAGO_CARDS[nextIdx] ?? DEFAULT_MESAGO_CARD;
    setSelectedCardId(nextCard.id);
    setIsModuleZoomed(nextCard.id !== "painel");
  };

  const openModal = (card: MesaGoCardItem) => {
    setSelectedCardId(card.id);
    setIsModuleZoomed(false);
  };

  return (
    <>
      <div
        data-open={isOpen ? "true" : "false"}
        data-flipping={isFlipping ? "true" : "false"}
        className="mesago-deck-root mesago-studio-grid relative w-full overflow-hidden rounded-2xl border border-[#111114]/[0.1] bg-[#EAEAE5]/75 p-4 sm:p-6 select-none"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-4">
          <div className="flex items-center gap-2.5 text-[12px]">
            <span className="font-technical font-semibold text-[#274060]">
              MesaGo
            </span>
            <span className="text-[#52525B]">
              {isOpen ? "4 cards do sistema" : "Toque para dividir os cards"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggleOpen(!isOpen)}
            aria-expanded={isOpen}
            className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#111114]/15 bg-white/90 px-3.5 py-1.5 text-[12px] font-medium text-[#111114] shadow-sm hover:border-[#274060]/40 hover:text-[#274060]"
          >
            {isOpen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reunir cards</span>
              </>
            ) : (
              <>
                <Layers className="h-3.5 w-3.5 text-[#274060]" aria-hidden="true" />
                <span>Dividir cards</span>
              </>
            )}
          </button>
        </div>

        <div
          ref={stageRef}
          className={
            isOpen
              ? `relative grid grid-cols-1 gap-4 pt-1 pb-1 sm:grid-cols-2 sm:gap-5 ${
                  compact ? "" : "lg:grid-cols-4"
                }`
              : "relative mx-auto flex min-h-[265px] w-full items-center justify-center py-4 sm:min-h-[295px]"
          }
        >
          {MESAGO_CARDS.map((card, index) => {
            const Icon = card.icon;
            const isStackedPeek = !isOpen && index > 0;

            return (
              <div
                key={card.id}
                data-mesago-slot={card.id}
                data-stack-index={index}
                className={
                  isOpen
                    ? "relative w-full"
                    : `absolute w-[min(100%,300px)] ${
                        compact ? "sm:w-[340px]" : "sm:w-[390px]"
                      } ${isStackedPeek ? "pointer-events-none" : ""}`
                }
              >
                <button
                  type="button"
                  onClick={() => {
                    if (!isOpen) {
                      toggleOpen(true);
                      return;
                    }
                    openModal(card);
                  }}
                  tabIndex={isStackedPeek ? -1 : 0}
                  aria-hidden={isStackedPeek || undefined}
                  aria-label={
                    isOpen
                      ? `Inspecionar card ${card.label} do MesaGo`
                      : "Dividir card do MesaGo em 4 cards flutuantes"
                  }
                  data-floating={isOpen && !isFlipping ? "true" : "false"}
                  data-float-variant={card.floatVariant}
                  className="mesago-floating-card group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#111114]/[0.12] bg-white text-left"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#111114]/[0.08] bg-[#12151C]">
                    <Image
                      src={card.imageSrc}
                      alt={`MesaGo: ${card.label}`}
                      fill
                      priority={priority && index === 0}
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 340px"
                      className="object-cover"
                      style={{
                        objectPosition: card.imagePosition,
                        transform: `scale(${card.imageScale})`,
                        transformOrigin: card.imagePosition,
                      }}
                    />

                    <span className="font-technical absolute top-2.5 left-2.5 rounded-full border border-white/15 bg-[#111114]/75 px-2.5 py-0.5 text-[10.5px] font-medium text-[#F4F4F1] backdrop-blur-sm">
                      {card.tag}
                    </span>

                    {isOpen && (
                      <span
                        aria-hidden="true"
                        className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#111114]/75 text-[#F4F4F1] backdrop-blur-sm transition-colors duration-150 group-hover:bg-[#274060]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-1.5 bg-white p-3.5 sm:p-4">
                    <div className="flex items-center gap-2">
                      <Icon
                        className="h-3.5 w-3.5 shrink-0 text-[#274060]"
                        aria-hidden="true"
                      />
                      <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-[#111114]">
                        {card.label}
                      </span>
                    </div>

                    {isOpen ? (
                      <p className="text-[12.5px] leading-snug text-[#52525B]">
                        {card.description}
                      </p>
                    ) : (
                      <div className="flex items-center justify-between gap-2 text-[12px]">
                        <span className="truncate text-[#52525B]">
                          {card.subtitle}
                        </span>
                        <span className="font-technical shrink-0 text-[11px] font-medium text-[#274060]">
                          4 módulos
                        </span>
                      </div>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {mounted &&
        selectedCard &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="mesago-modal-title"
            onClick={() => {
              setSelectedCardId(null);
              setIsModuleZoomed(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111114]/55 p-4 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="panel-swap-enter relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#111114]/15 bg-[#F4F4F1] shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111114]/[0.1] bg-white px-4 py-3.5 sm:px-6">
                <div className="min-w-0 space-y-0.5">
                  <h3
                    id="mesago-modal-title"
                    className="font-display text-[18px] font-semibold tracking-[-0.025em] text-[#111114] truncate"
                  >
                    {selectedCard.label}
                  </h3>
                  <p className="text-[13px] text-[#52525B] truncate">
                    {selectedCard.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {selectedCard.id !== "painel" && (
                    <button
                      type="button"
                      onClick={() => setIsModuleZoomed((prev) => !prev)}
                      className="pressable rounded-full border border-[#111114]/15 bg-[#F4F4F1] px-3 py-1.5 text-[12px] font-medium text-[#111114] hover:border-[#274060]/40 hover:text-[#274060]"
                    >
                      {isModuleZoomed ? "Tela completa" : "Foco no módulo"}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => navigateModal(-1)}
                    aria-label="Card anterior"
                    className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111114]/15 bg-white text-[#111114] hover:border-[#111114]/35"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateModal(1)}
                    aria-label="Próximo card"
                    className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111114]/15 bg-white text-[#111114] hover:border-[#111114]/35"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCardId(null);
                      setIsModuleZoomed(false);
                    }}
                    aria-label="Fechar detalhes do card"
                    className="pressable inline-flex h-8 items-center gap-1 rounded-full bg-[#111114] px-3 text-[12px] font-medium text-[#F4F4F1]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Fechar</span>
                  </button>
                </div>
              </div>

              <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#111114]">
                <Image
                  src={selectedCard.imageSrc}
                  alt={`Visualização completa: ${selectedCard.label}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 768px"
                  className="object-cover transition-transform duration-300"
                  style={{
                    objectPosition: isModuleZoomed
                      ? selectedCard.imagePosition
                      : "50% 50%",
                    transform: isModuleZoomed
                      ? `scale(${selectedCard.imageScale})`
                      : "scale(1)",
                    transformOrigin: isModuleZoomed
                      ? selectedCard.imagePosition
                      : "50% 50%",
                  }}
                />
              </div>

              <div className="space-y-3 bg-white px-4 py-4 sm:px-6 sm:py-5">
                <p className="text-[14px] leading-relaxed text-[#52525B]">
                  {selectedCard.description}
                </p>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {selectedCard.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-[#111114]/[0.09] bg-[#F4F4F1] px-3 py-2 text-[12.5px] font-medium text-[#111114]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
