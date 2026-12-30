"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { Pause, Play } from "lucide-react";

export type StageLabel =
  | "Início"
  | "Sob medida"
  | "Arquitetura"
  | "Processo"
  | "Sistemas"
  | "Base";

interface MotionContextValue {
  isPaused: boolean;
  toggleMotion: () => void;
  activeStage: StageLabel;
  setActiveStage: (stage: StageLabel) => void;
}

const MotionContext = createContext<MotionContextValue | null>(null);

export function MotionProvider({ children }: { children: ReactNode }) {
  const [isPaused, setIsPaused] = useState(false);
  const [activeStage, setActiveStage] = useState<StageLabel>("Início");

  const toggleMotion = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-motion", isPaused ? "paused" : "full");
  }, [isPaused]);

  useEffect(() => {
    if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
      void navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => Promise.all(registrations.map((reg) => reg.unregister())))
        .catch(() => {});
    }
    if (typeof caches !== "undefined") {
      void caches
        .keys()
        .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
        .catch(() => {});
    }
  }, []);

  const value = useMemo<MotionContextValue>(
    () => ({
      isPaused,
      toggleMotion,
      activeStage,
      setActiveStage,
    }),
    [isPaused, toggleMotion, activeStage]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotionSettings(): MotionContextValue {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error("useMotionSettings deve ser utilizado dentro de MotionProvider.");
  }
  return ctx;
}

export function MotionHud() {
  const pathname = usePathname();
  const { isPaused, toggleMotion, activeStage } = useMotionSettings();
  const isHome = pathname === "/";

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-[#111114]/15 bg-[#F4F4F1]/90 px-3 py-1.5 backdrop-blur-md shadow-sm">
      {isHome && (
        <>
          <span
            aria-live="polite"
            className="font-technical pl-1 text-[11px] font-medium text-[#274060]"
          >
            {activeStage}
          </span>
          <span className="h-3.5 w-px bg-[#111114]/15" aria-hidden="true" />
        </>
      )}

      <button
        type="button"
        onClick={toggleMotion}
        aria-pressed={isPaused}
        className="pressable inline-flex items-center gap-1.5 rounded-full px-1.5 py-0.5 text-[11.5px] font-medium text-[#111114] hover:text-[#274060]"
      >
        {isPaused ? (
          <Play className="h-3 w-3" aria-hidden="true" />
        ) : (
          <Pause className="h-3 w-3" aria-hidden="true" />
        )}
        <span>{isPaused ? "Retomar animação" : "Pausar animação"}</span>
      </button>
    </div>
  );
}
