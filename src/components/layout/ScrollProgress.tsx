"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import { CHAPTERS } from "@/content/site";

/** Desktop-only chapter indicator: current chapter + whole-journey progress. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(true);

  useGSAP(
    () => {
      gsap.to("[data-progress-fill]", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.4, refreshPriority: -10 },
      });
      CHAPTERS.forEach((c, i) => {
        const el = document.getElementById(c.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 50%",
          end: "bottom 50%",
          refreshPriority: -10,
          onToggle: (self) => {
            if (self.isActive) {
              setActive(i);
              setDark(el.dataset.theme === "dark");
            }
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 transition-colors duration-700 xl:flex ${
        dark ? "text-ivory" : "text-charcoal"
      }`}
    >
      <span className="label text-[0.625rem] tabular-nums opacity-70">{String(active).padStart(2, "0")}</span>
      <span className="relative block h-32 w-px bg-current/20">
        <span data-progress-fill className="absolute inset-0 origin-top scale-y-0 bg-current" />
      </span>
      <span className="label text-[0.625rem] opacity-70 [writing-mode:vertical-rl]">{CHAPTERS[active].label}</span>
    </div>
  );
}
