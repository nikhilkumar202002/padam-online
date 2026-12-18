"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/**
 * A wide artwork that moves, as you scroll, from a mural-like traditional
 * texture (left) to contemporary gesture (right). One continuous line
 * crosses the whole composition.
 */
export function BeyondPanorama() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        gsap.fromTo(
          "[data-pano]",
          { xPercent: 0 },
          {
            xPercent: ctx.conditions?.desktop ? -28 : -40,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 },
          },
        );
        gsap.fromTo(
          "[data-pano-line]",
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 35%", scrub: 1 } },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative h-[70svh] overflow-hidden lg:h-[100svh]">
      <div data-pano className="absolute inset-y-0 left-0 w-[260%] will-change-transform sm:w-[200%] lg:w-[140%]">
        <Image
          src="/art/beyond/panorama.webp"
          alt="Painted wall mural of a rising sun over mountains and rolling fields"
          fill
          sizes="(min-width:1024px) 140vw, 260vw"
          className="object-cover"
        />
      </div>
      <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-ivory" fill="none">
        <path data-pano-line pathLength={1} strokeDasharray="1" strokeDashoffset="1" d="M-2 28 C 14 10, 26 36, 42 22 S 70 4, 82 20 S 96 30, 102 14" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
