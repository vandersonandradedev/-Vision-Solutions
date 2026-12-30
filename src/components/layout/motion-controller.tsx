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
