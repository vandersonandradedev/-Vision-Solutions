"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Columns2, X } from "lucide-react";

interface MesaGoScreenView {
  id: "geral" | "inventario" | "mesas" | "entregas";
  label: string;
  caption: string;
  src: string;
  transform: string;
}

const DEFAULT_MESAGO_VIEW: MesaGoScreenView = {
  id: "geral",
  label: "Visão geral",
  caption: "Painel operacional MesaGo",
  src: "/images/mesago-preview.jpg",
  transform: "scale(1) translate3d(0%, 0%, 0)",
};

const MESAGO_VIEWS: readonly MesaGoScreenView[] = [
  DEFAULT_MESAGO_VIEW,
  {
    id: "inventario",
    label: "Inventário",
    caption: "Inventário e alertas de estoque",
    src: "/images/mesago-preview.jpg",
    transform: "scale(1.85) translate3d(15%, 4%, 0)",
  },
  {
    id: "mesas",
    label: "Mesas",
    caption: "Reservas e mapa de mesas",
    src: "/images/mesago-preview.jpg",
    transform: "scale(1.9) translate3d(-1%, 3%, 0)",
  },
  {
    id: "entregas",
    label: "Entregas",
    caption: "Análise de entregas e rotas",
    src: "/images/mesago-preview.jpg",
    transform: "scale(1.85) translate3d(-16%, 3%, 0)",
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
  const [isOpen, setIsOpen] = useState(false);
  const [activeViewId, setActiveViewId] =
    useState<MesaGoScreenView["id"]>("geral");

  const activeView =
    MESAGO_VIEWS.find((view) => view.id === activeViewId) ?? DEFAULT_MESAGO_VIEW;

  const handleClose = () => {
    setIsOpen(false);
    setActiveViewId("geral");
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setActiveViewId("geral");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <div
      data-open={isOpen ? "true" : "false"}
      className={`mesago-split-root relative w-full overflow-hidden rounded-xl border border-[#111114]/15 bg-[#111114] select-none ${
        compact
          ? "min-h-[240px] sm:min-h-0 sm:aspect-[16/8]"
          : "min-h-[270px] sm:min-h-0 sm:aspect-[16/8]"
      }`}
    >
      {/* Camada 1: Imagem do sistema sob as folhas */}
      <div
        data-open={isOpen ? "true" : "false"}
        aria-hidden={!isOpen}
        className="mesago-split-stage absolute inset-0 overflow-hidden bg-[#111114]"
      >
        <div
          className="mesago-screen-focus relative h-full w-full"
          style={{ transform: activeView.transform }}
        >
          <Image
            src={activeView.src}
            alt={`MesaGo: ${activeView.caption}`}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 760px"
            className="object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#111114]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111114]/85 to-transparent"
        />
      </div>

      {/* Camada 2: Controles ativos quando o card está aberto */}
      <div
        data-open={isOpen ? "true" : "false"}
        aria-hidden={!isOpen}
        className="mesago-split-controls pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-3 sm:p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="mesago-split-interactive inline-flex items-center rounded-full border border-white/15 bg-[#111114]/80 px-3 py-1 text-[11.5px] font-medium text-[#F4F4F1] backdrop-blur-md">
            {activeView.caption}
          </span>

          <button
            type="button"
            onClick={handleClose}
            tabIndex={isOpen ? 0 : -1}
            aria-label="Fechar prévia do sistema MesaGo"
            className="mesago-split-interactive pressable inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#111114]/85 px-3 py-1 text-[11.5px] font-medium text-[#F4F4F1] backdrop-blur-md hover:bg-[#111114]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fechar</span>
          </button>
        </div>

        <div
          role="group"
          aria-label="Selecionar visão do MesaGo"
          className="mesago-split-interactive flex flex-wrap items-center gap-1.5"
        >
          {MESAGO_VIEWS.map((view) => {
            const active = view.id === activeView.id;
            return (
              <button
                key={view.id}
                type="button"
                onClick={() => setActiveViewId(view.id)}
                tabIndex={isOpen ? 0 : -1}
                aria-pressed={active}
                className={`pressable rounded-full border px-3 py-1 text-[11.5px] font-medium backdrop-blur-md transition-colors duration-150 ${
                  active
                    ? "border-white/25 bg-[#274060] text-[#F4F4F1]"
                    : "border-white/15 bg-[#111114]/80 text-[#D4D4DC] hover:text-white"
                }`}
              >
                {view.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Camada 3: Duas folhas que se dividem ao abrir */}
      <div
        aria-hidden="true"
        className="mesago-split-leaf-left absolute inset-y-0 left-0 z-10 flex w-1/2 flex-col justify-between border-r border-white/[0.12] bg-[#151820] p-4 sm:p-6"
      >
        <span className="font-technical text-[10.5px] font-medium text-[#9FB8D8]">
          MesaGo
        </span>
        <div className="space-y-1.5 pr-2">
          <div className="font-display text-[16px] font-semibold leading-tight tracking-[-0.03em] text-[#F4F4F1] sm:text-[21px]">
            Gestão para restaurantes
          </div>
          <p className="hidden text-[12px] leading-snug text-[#A1A1AA] sm:block">
            Cardápio QR, PDV, cozinha KDS e entregas
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mesago-split-leaf-right absolute inset-y-0 right-0 z-10 flex w-1/2 flex-col items-end justify-between overflow-hidden border-l border-white/[0.08] bg-[#1B1F2A] p-4 text-right sm:p-6"
      >
        <Image
          src="/images/mesago-preview.jpg"
          alt=""
          fill
          sizes="(max-width: 1024px) 50vw, 380px"
          className="pointer-events-none object-cover object-right opacity-[0.14]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#14171F]/80 via-[#181C26]/85 to-[#1B1F2A]/95" />

        <span className="font-technical relative z-10 text-[10.5px] text-[#C4C4CC]">
          Multi-tenant RLS
        </span>
        <div className="relative z-10 pl-2">
          <div className="font-technical text-[11px] text-[#E4E4E9]">
            Neon Postgres e Redis
          </div>
          <p className="mt-1 hidden text-[12px] text-[#9A9AA6] sm:block">
            4 visões do sistema
          </p>
        </div>
      </div>

      {/* Camada 4: Gatilho de abertura sobre a fenda central */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-label="Abrir card do MesaGo e exibir imagem do sistema"
        tabIndex={isOpen ? -1 : 0}
        data-open={isOpen ? "true" : "false"}
        className="mesago-split-trigger absolute inset-0 z-20 flex cursor-pointer items-center justify-center focus-visible:outline-none"
      >
        <span className="mesago-split-pill pressable inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#F4F4F1] px-4 py-2 text-[12.5px] font-semibold tracking-[-0.01em] text-[#111114] shadow-lg">
          <Columns2 className="h-3.5 w-3.5 text-[#274060]" aria-hidden="true" />
          <span>Abrir sistema</span>
        </span>
      </button>
    </div>
  );
}
