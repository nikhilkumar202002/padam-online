"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * The recurring brand stroke. One hand-drawn path family, drawn with scroll.
 * Variants re-shape it as an underline, a divider, an architectural outline
 * or a long thread crossing a composition.
 */
export const STROKES = {
  thread:
    "M-20 120 C 180 40, 320 210, 520 130 S 860 20, 1060 120 S 1380 230, 1620 90",
  underline: "M4 14 C 60 4, 120 22, 190 10 S 300 6, 356 14",
  divider: "M0 30 C 240 6, 420 52, 720 26 S 1200 8, 1440 30",
  arch: "M80 600 L 80 260 C 80 120, 200 40, 360 40 C 520 40, 640 120, 640 260 L 640 600",
  loop: "M40 260 C 120 80, 380 60, 460 200 S 380 420, 260 360 S 240 140, 520 120 S 860 260, 980 180",
} as const;

type Props = {
  variant?: keyof typeof STROKES;
  viewBox?: string;
  className?: string;
  strokeWidth?: number;
  color?: string;
  /** "scrub" ties drawing to scroll, "enter" draws once when visible. */
  mode?: "scrub" | "enter";
  start?: string;
  end?: string;
  trigger?: string;
};

const VIEWBOX: Record<keyof typeof STROKES, string> = {
  thread: "0 0 1600 260",
  underline: "0 0 360 24",
  divider: "0 0 1440 60",
  arch: "0 0 720 640",
  loop: "0 0 1020 440",
};

export function ArtisticStroke({
  variant = "thread",
  viewBox,
  className = "",
  strokeWidth = 1.5,
  color = "currentColor",
  mode = "scrub",
  start = "top 85%",
  end = "bottom 30%",
  trigger,
}: Props) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const path = ref.current?.querySelector("path");
      if (!path) return;
      if (document.documentElement.classList.contains("reduced-motion")) return;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      const st = {
        trigger: trigger ? document.querySelector(trigger) : ref.current,
        start,
        end,
      };
      if (mode === "scrub") {
        gsap.to(path, { strokeDashoffset: 0, ease: "none", scrollTrigger: { ...st, scrub: 0.8 } });
      } else {
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.inOut",
          scrollTrigger: { ...st, once: true },
        });
      }
    },
    { scope: ref },
  );

  return (
    <svg
      ref={ref}
      viewBox={viewBox ?? VIEWBOX[variant]}
      className={className}
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d={STROKES[variant]}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
