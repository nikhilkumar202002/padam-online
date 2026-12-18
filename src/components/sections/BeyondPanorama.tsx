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
        gsap.fromTo("[data-pano-label-a]", { opacity: 1 }, { opacity: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 40%", end: "center 30%", scrub: true } });
        gsap.fromTo("[data-pano-label-b]", { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 30%", end: "center 20%", scrub: true } });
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
          alt="Panoramic artwork moving from outlined mural-style leaf forms in earth pigments into loose contemporary brushwork, crossed by one dark line"
          fill
          sizes="(min-width:1024px) 140vw, 260vw"
          className="object-cover"
        />
      </div>
      <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-ivory" fill="none">
        <path data-pano-line pathLength={1} strokeDasharray="1" strokeDashoffset="1" d="M-2 28 C 14 10, 26 36, 42 22 S 70 4, 82 20 S 96 30, 102 14" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="label absolute top-[calc(var(--header-h)+1rem)] right-[var(--gutter)] bg-canvas/85 px-3 py-2 text-charcoal/70">
        <span data-pano-label-a>Traditional textures</span>
        <span data-pano-label-b className="absolute inset-0 px-3 py-2 opacity-0">
          Contemporary forms
        </span>
      </p>
    </div>
  );
}
