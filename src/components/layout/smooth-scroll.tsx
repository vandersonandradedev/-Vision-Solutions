"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionSettings } from "./motion-controller";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  const { isPaused } = useMotionSettings();

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.3,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleHashClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null;
      if (!link) return;

      const rawHref = link.getAttribute("href");
      if (!rawHref) return;
      const hashIndex = rawHref.indexOf("#");
      if (hashIndex === -1) return;

      const hash = rawHref.slice(hashIndex);
      if (window.location.pathname !== "/" && rawHref.startsWith("/#")) {
        return;
      }

      const destination = document.querySelector(hash);
      if (destination instanceof HTMLElement) {
        event.preventDefault();
        lenis.scrollTo(destination, { offset: -64 });
      }
    };

    document.addEventListener("click", handleHashClick);

    let fontsReadyCancelled = false;
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(() => {
        if (!fontsReadyCancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      fontsReadyCancelled = true;
      document.removeEventListener("click", handleHashClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [isPaused]);

  return null;
}
