"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PadamLogo } from "@/components/ui/PadamLogo";

const announce = () => {
  document.documentElement.dataset.introDone = "1";
  window.dispatchEvent(new Event("padam:intro"));
};

/**
 * ~1.3s opening: a stroke appears on charcoal, swells, the wordmark is unmasked,
 * then the canvas opens into the hero. Shown once per tab session; skipped
 * for reduced motion. Hidden entirely when JS is unavailable (see CSS).
 */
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
      const path = el.querySelector<SVGPathElement>("[data-stroke]")!;
      const len = path.getTotalLength();
      const tl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: () => {
          el.style.display = "none";
          try {
            sessionStorage.setItem("padam-intro", "1");
          } catch {}
        },
      });
      tl.set(path, { strokeDasharray: len, strokeDashoffset: len })
        .to(path, { strokeDashoffset: 0, duration: 0.55, ease: "power2.inOut" })
        .to(path, { strokeWidth: 46, duration: 0.4, ease: "power2.inOut" }, "-=0.12")
        .fromTo(
          "[data-logo]",
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power4.inOut" },
          "-=0.35",
        )
        .to("[data-stroke-svg]", { opacity: 0, duration: 0.3 }, "-=0.15")
        .add(announce, "-=0.1")
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.65, ease: "power4.inOut" }, "-=0.15");
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className="preloader fixed inset-0 z-[100] hidden items-center justify-center bg-charcoal text-ivory"
      aria-hidden="true"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <svg data-stroke-svg viewBox="0 0 600 120" className="absolute w-[min(70vw,640px)]" fill="none">
        <path
          data-stroke
          d="M20 78 C 110 40, 190 96, 300 62 S 480 40, 580 58"
          stroke="#a34f35"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div data-logo className="relative w-[min(46vw,420px)]" style={{ clipPath: "inset(0% 100% 0% 0%)" }}>
        <PadamLogo decorative className="h-auto w-full" />
      </div>
    </div>
  );
}
