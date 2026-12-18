"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 1 });
}

/** Motion tokens (seconds / ratios). Tuned after visual testing. */
export const MOTION = {
  reveal: 1.05,
  imageReveal: 1.35,
  stagger: 0.085,
  scrub: 0.9,
  parallax: 0.1,
  scaleFrom: 1.12,
  ease: "expo.out",
  easeArt: "power4.inOut",
} as const;

/** Breakpoint conditions shared by gsap.matchMedia() calls. */
export const MQ = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;

export { gsap, ScrollTrigger, useGSAP };
