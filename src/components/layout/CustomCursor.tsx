"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Fine-pointer only. Native cursor stays everywhere except on elements that
 * declare data-cursor, where a small pigment disc carries a contextual label.
 */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const enabled = useSyncExternalStore(
    () => () => {},
    () =>
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !document.documentElement.classList.contains("reduced-motion"),
    () => false,
  );

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-custom-cursor");
    const el = ref.current!;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      if (t) {
        setLabel(t.dataset.cursor || "View");
        gsap.to(el, { scale: 1, opacity: 1, duration: 0.45, ease: "expo.out" });
      } else {
        gsap.to(el, { scale: 0, opacity: 0, duration: 0.35, ease: "power2.out" });
      }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return <div ref={ref} hidden />;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[95] -mt-9 -ml-9 flex h-18 w-18 scale-0 items-center justify-center rounded-full bg-terracotta text-ivory opacity-0 mix-blend-normal"
    >
      <span className="label text-[0.625rem] tracking-[0.2em]">{label}</span>
    </div>
  );
}
