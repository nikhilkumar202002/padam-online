"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PadamLogo } from "@/components/ui/PadamLogo";

const PANELS = 5;

const announce = () => {
  document.documentElement.dataset.introDone = "1";
  window.dispatchEvent(new Event("padam:intro"));
};

export function ArtisticPreloader() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = document.documentElement;
      const el = ref.current!;
      if (root.classList.contains("intro-seen") || root.classList.contains("reduced-motion")) {
        el.style.display = "none";
        announce();
        return;
      }

      const paths = gsap.utils.toArray<SVGPathElement>("[data-mark] path");
      paths.forEach((p) => {
        const len = p.getTotalLength();
        p.setAttribute("vector-effect", "non-scaling-stroke");
        gsap.set(p, { fill: "rgba(23,23,19,0)", stroke: "#171713", strokeWidth: 1.6, strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: () => {
          el.style.display = "none";
          try {
            sessionStorage.setItem("padam-intro", "1");
          } catch {}
        },
      });

      tl.to(paths, { strokeDashoffset: 0, duration: 0.6, stagger: 0.05, ease: "power2.inOut" })
        .to(paths, { fill: "rgba(23,23,19,1)", strokeWidth: 0, duration: 0.25, ease: "power1.out" }, "-=0.1")
        .fromTo("[data-pigment]", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "expo.out" }, "-=0.35")
        .fromTo("[data-caption]", { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: "expo.out" }, "<0.05")
        .add(announce, "+=0.05")
        .to("[data-content]", { yPercent: -40, opacity: 0, duration: 0.6, ease: "power3.in" }, "<")
        .to(
          "[data-panel]",
          { yPercent: -100, duration: 0.75, ease: "power4.inOut", stagger: { each: 0.06, from: "center" } },
          "<0.1",
        );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="preloader fixed inset-0 z-[100] hidden text-charcoal" aria-hidden="true">
      <div className="absolute inset-0 flex">
        {Array.from({ length: PANELS }, (_, i) => (
          <span
            key={i}
            data-panel
            className="-mr-px h-full flex-1 bg-canvas"
            style={{ borderRight: i < PANELS - 1 ? "1px solid rgb(23 23 19 / 0.07)" : undefined }}
          />
        ))}
      </div>
      <div data-content className="absolute inset-0 flex flex-col items-center justify-center">
        <div data-mark className="w-[min(58vw,460px)]">
          <PadamLogo decorative className="h-auto w-full" />
        </div>
        <span data-pigment className="mt-8 block h-[2px] w-24 origin-left bg-terracotta" />
        <span className="mt-4 block overflow-hidden">
          <span data-caption className="label block text-charcoal/70">
            Rooted in Kerala, India
          </span>
        </span>
      </div>
    </div>
  );
}
