"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Final brand reveal: the stroke that opened the journey sweeps away to unveil the wordmark. */
export function FooterReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (document.documentElement.classList.contains("reduced-motion")) return;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 95%", end: "bottom bottom", scrub: 0.8 },
      });
      tl.fromTo("[data-mark]", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0).fromTo(
        "[data-mark-stroke]",
        { xPercent: -100 },
        { xPercent: 0, ease: "none" },
        0,
      );
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className="relative mt-[clamp(5rem,14vh,10rem)]">
      <div data-mark>{children}</div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-full overflow-hidden">
        <span data-mark-stroke className="absolute top-1/2 right-0 block h-[3px] w-[30%] -translate-y-1/2 bg-gradient-to-r from-transparent to-terracotta" />
      </div>
    </div>
  );
}
