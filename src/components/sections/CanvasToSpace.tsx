"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

/**
 * The framed painting on the right is in fact a close crop of the back wall
 * of a space. Scrolling widens the frame to the full viewport while the camera
 * pulls back, so the canvas literally becomes the wall of a room.
 */
export function CanvasToSpace({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const frame = "inset(16% 5% 14% 50%)";
        gsap.set("[data-c2s-media]", { clipPath: frame });
        gsap.set("[data-c2s-img]", { scale: 2.45, xPercent: 22, transformOrigin: "50% 44%" });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "+=170%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });
        tl.to("[data-c2s-copy]", { xPercent: -18, opacity: 0, duration: 0.9 }, 0.15)
          .to("[data-c2s-media]", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" }, 0.2)
          .to("[data-c2s-img]", { scale: 1, xPercent: 0, duration: 1.6, ease: "power2.inOut" }, 0.25)
          .fromTo("[data-c2s-caption]", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, 1.4)
          .fromTo("[data-c2s-outline]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9 }, 1.1);
      });
      mm.add(MQ.mobile, () => {
        gsap.fromTo(
          "[data-c2s-img]",
          { scale: 2.2, transformOrigin: "50% 44%" },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-c2s-media]", start: "top 80%", end: "bottom 30%", scrub: 0.8 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative overflow-hidden lg:h-[100svh]">
      <div
        data-c2s-copy
        className="relative z-10 px-[var(--gutter)] pt-[clamp(5rem,12vh,9rem)] lg:flex lg:h-full lg:w-1/2 lg:flex-col lg:justify-center lg:pt-[var(--header-h)]"
      >
        {children}
      </div>

      <div
        data-c2s-media
        className="relative mx-[var(--gutter)] mt-14 mb-[clamp(4rem,10vh,8rem)] aspect-[4/5] overflow-hidden sm:aspect-[16/11] lg:absolute lg:inset-0 lg:m-0 lg:aspect-auto lg:motion-reduce:[clip-path:inset(16%_5%_14%_50%)]"
      >
        <div data-c2s-img className="absolute inset-0 will-change-transform">
          <Image
            src="/art/intro/space.webp"
            alt="Conceptual space: a gestural painting fills the back wall of a gallery-like room with a single bench"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full text-ivory/70 lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          {/* architectural outline of the room, drawn once the space is revealed */}
          <path
            data-c2s-outline
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
            d="M0 0 L30 20 L70 20 L100 0 M30 20 L30 68 L70 68 L70 20 M0 100 L30 68 M100 100 L70 68"
            stroke="currentColor"
            strokeWidth="0.6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <p data-c2s-caption className="label absolute bottom-6 left-[var(--gutter)] text-ivory opacity-100 lg:opacity-0">
          Canvas → Wall → Space · conceptual visual
        </p>
      </div>
    </div>
  );
}
