"use client";

import { useRef, useState, type ReactNode } from "react";
import { useMotionSettings } from "@/components/layout/motion-controller";

export function MagneticCta({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { isPaused } = useMotionSettings();
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isPaused || !ref.current) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width * 0.5)) / (rect.width * 0.5)) * 5;
    const dy = ((e.clientY - (rect.top + rect.height * 0.5)) / (rect.height * 0.5)) * 5;
    setOffset({
      x: Math.max(-5, Math.min(5, dx)),
      y: Math.max(-5, Math.min(5, dy)),
    });
  };

  const resetOffset = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetOffset}
      style={{
        transform: isPaused
          ? undefined
          : `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
      }}
      className="magnetic-wrap"
    >
      {children}
    </div>
  );
}
