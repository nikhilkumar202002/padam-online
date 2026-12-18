"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "./ReducedMotionProvider";

type ScrollApi = {
  scrollTo: (target: string | number | HTMLElement, opts?: { immediate?: boolean; offset?: number }) => void;
  stop: () => void;
  start: () => void;
};

const ScrollContext = createContext<ScrollApi>({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

/** One Lenis instance for the whole site, driven by GSAP's ticker. */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;
    const instance = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      anchors: false,
      autoRaf: false,
    });
    lenisRef.current = instance;

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  // Refresh trigger positions once fonts settle (display type changes heights).
  // Recompute trigger positions once fonts and images have settled. Triggers
  // created ahead of the sections (e.g. the progress indicator) declare a low
  // refreshPriority so they are measured after the pins above them.
  useEffect(() => {
    const settle = () => ScrollTrigger.refresh();
    const id = requestAnimationFrame(settle);
    document.fonts?.ready.then(settle);
    window.addEventListener("load", settle);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("load", settle);
    };
  }, []);

  const api = useMemo<ScrollApi>(() => ({
    scrollTo: (target, opts) => {
      const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
      if (lenisRef.current && el !== null) {
        lenisRef.current.scrollTo(el as HTMLElement | number, {
          offset: opts?.offset ?? 0,
          immediate: opts?.immediate,
          duration: 1.6,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
        return;
      }
      if (typeof target === "number") window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
      else if (el instanceof HTMLElement) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    },
    stop: () => lenisRef.current?.stop(),
    start: () => lenisRef.current?.start(),
  }), [reduced]);

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}

export function useSmoothScroll() {
  return useContext(ScrollContext);
}
