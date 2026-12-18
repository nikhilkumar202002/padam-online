"use client";

import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function BackToTop() {
  const { scrollTo } = useSmoothScroll();
  return (
    <button
      type="button"
      onClick={() => {
        scrollTo(0);
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      data-cursor="Up"
      className="label group inline-flex items-center gap-3 text-ivory/80 hover:text-ivory"
    >
      Back to top
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 transition-transform duration-700 ease-[var(--ease-art)] group-hover:-translate-y-1">
        <ArrowUp size={16} strokeWidth={1.25} aria-hidden="true" />
      </span>
    </button>
  );
}
