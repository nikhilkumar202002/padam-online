"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION, MQ } from "@/lib/gsap";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  /** Reveal direction of the clip mask. */
  from?: "bottom" | "top" | "left" | "right" | "brush";
  parallax?: number;
  priority?: boolean;
  width?: number;
  height?: number;
  fill?: boolean;
};

const CLIP: Record<string, string> = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
  // an organic, slanted "brush" wipe expressed as a polygon
  brush: "polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)",
};
const OPEN: Record<string, string> = {
  bottom: "inset(0% 0% 0% 0%)",
  top: "inset(0% 0% 0% 0%)",
  left: "inset(0% 0% 0% 0%)",
  right: "inset(0% 0% 0% 0%)",
  brush: "polygon(0% 100%, 0% -20%, 130% -20%, 100% 100%)",
};

/**
 * Image revealed through a mask, with a gentle settle in scale and an
 * optional scroll parallax. Uses next/image for responsive, lazy delivery.
 */
export function MaskedImage({
  src,
  alt,
  sizes,
  className = "",
  imgClassName = "",
  from = "bottom",
  parallax = 0,
  priority = false,
  width,
  height,
  fill = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        const wrap = ref.current!;
        const img = wrap.querySelector("img");
        gsap.fromTo(
          wrap,
          { clipPath: CLIP[from] },
          {
            clipPath: OPEN[from],
            duration: MOTION.imageReveal,
            ease: MOTION.easeArt,
            scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
          },
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: MOTION.scaleFrom },
            {
              scale: 1,
              duration: MOTION.imageReveal + 0.4,
              ease: "power2.out",
              scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
            },
          );
          const p = ctx.conditions?.desktop ? parallax : parallax * 0.4;
          if (p) {
            gsap.fromTo(
              img.parentElement,
              { yPercent: -p * 100 },
              {
                yPercent: p * 100,
                ease: "none",
                scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          }
        }
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div className={parallax ? "absolute inset-[-12%_0]" : "absolute inset-0"}>
        {fill ? (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
        ) : (
          <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} className={imgClassName} />
        )}
      </div>
    </div>
  );
}
