"use client";

import { useRef, type ElementType } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  lines: readonly string[];
  className?: string;
  /** Plays on the custom "padam:intro" event instead of on scroll. */
  playOnIntro?: boolean;
  delay?: number;
  start?: string;
  /** Per-line extra classes (e.g. indents). Serializable for Server Components. */
  lineClasses?: readonly string[];
  id?: string;
};

/**
 * Display heading revealed line by line through overflow masks.
 * The text is real, selectable, crawlable DOM; without JS it simply shows.
 */
export function AnimatedHeading({
  as: Tag = "h2",
  lines,
  className = "",
  playOnIntro = false,
  delay = 0,
  start = "top 82%",
  lineClasses,
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (document.documentElement.classList.contains("reduced-motion")) return;
      const spans = el.querySelectorAll<HTMLElement>(".line-mask > span");
      const tween = gsap.to(spans, {
        yPercent: 0,
        y: 0,
        duration: MOTION.reveal * 1.15,
        ease: MOTION.ease,
        stagger: MOTION.stagger * 1.4,
        delay,
        paused: true,
      });
      gsap.set(spans, { yPercent: 105, y: 0 });

      if (playOnIntro) {
        const play = () => tween.play();
        if (document.documentElement.dataset.introDone === "1") play();
        else window.addEventListener("padam:intro", play, { once: true });
        return () => window.removeEventListener("padam:intro", play);
      }
      gsap.timeline({
        scrollTrigger: { trigger: el, start, once: true, onEnter: () => tween.play() },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className} data-reveal="lines">
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span className={lineClasses?.[i]}>
            {line}
            {i < lines.length - 1 ? " " : null}
          </span>
        </span>
      ))}
    </Tag>
  );
}
