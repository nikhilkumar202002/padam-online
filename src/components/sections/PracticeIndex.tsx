"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { gsap } from "@/lib/gsap";
import type { Practice } from "@/content/site";

/**
 * Desktop: hovering or focusing a row swaps the sticky preview through a
 * mask wipe and drifts it toward the pointer inside fixed bounds.
 * Touch / small screens: rows are disclosure buttons with inline previews.
 */
export function PracticeIndex({ practices }: { practices: Practice[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  const show = (i: number) => {
    if (i === active) return;
    setActive(i);
    const reduced = document.documentElement.classList.contains("reduced-motion");
    const el = ref.current?.querySelector<HTMLElement>(`[data-preview="${i}"]`);
    if (!el) return;
    gsap.set(ref.current!.querySelectorAll("[data-preview]"), { zIndex: 0 });
    gsap.set(el, { zIndex: 2 });
    gsap.fromTo(
      el,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: reduced ? 0 : 0.9, ease: "power4.inOut" },
    );
    gsap.fromTo(el.querySelector("img"), { scale: 1.15 }, { scale: 1, duration: reduced ? 0 : 1.2, ease: "expo.out" });
  };

  const drift = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const box = ref.current!.querySelector<HTMLElement>("[data-preview-box]");
    const list = ref.current!.querySelector<HTMLElement>("[data-list]")!.getBoundingClientRect();
    const t = (e.clientY - list.top) / list.height - 0.5;
    gsap.to(box, { y: t * 120, rotate: t * 2, duration: 1.1, ease: "power3.out" });
  };

  return (
    <div ref={ref} className="relative mt-16 lg:mt-24 lg:grid lg:grid-cols-12 lg:gap-10">
      <ol data-list className="border-t border-line lg:col-span-7" onPointerMove={drift}>
        {practices.map((p, i) => {
          const isOpen = open === i;
          return (
            <li key={p.n} className="border-b border-line">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`practice-${p.n}`}
                onMouseEnter={() => show(i)}
                onFocus={() => show(i)}
                onClick={() => {
                  show(i);
                  setOpen(isOpen ? null : i);
                }}
                data-cursor="Discover"
                className="group grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 text-left lg:grid-cols-[4.5rem_1fr] lg:py-7"
              >
                <span className={`label tabular-nums transition-colors duration-500 ${active === i ? "text-terracotta" : "text-charcoal/70"}`}>
                  {p.n}
                </span>
                <span
                  className={`display text-[clamp(1.75rem,3.3vw,3.4rem)] leading-[1.02] transition-[transform,color] duration-700 ease-[var(--ease-art)] lg:group-hover:translate-x-4 ${
                    active === i ? "lg:text-charcoal" : "lg:text-charcoal/55"
                  }`}
                >
                  {p.title}
                </span>
                <Plus
                  aria-hidden="true"
                  size={20}
                  strokeWidth={1.25}
                  className={`self-center transition-transform duration-500 lg:hidden ${isOpen ? "rotate-45" : ""}`}
                />
              </button>
              {/* desktop: always-visible short description under the active row */}
              <p
                className={`hidden overflow-hidden pl-[5.5rem] text-ink/70 transition-[max-height,opacity,padding] duration-700 ease-[var(--ease-art)] lg:block ${
                  active === i ? "max-h-24 pb-7 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {p.text}
              </p>
              {/* mobile disclosure */}
              <div id={`practice-${p.n}`} hidden={!isOpen} className="pb-7 lg:hidden">
                <p className="text-ink/75">{p.text}</p>
                <div className="relative mt-5 aspect-[4/3] overflow-hidden">
                  <Image src={p.image} alt={p.alt} fill sizes="90vw" className="object-cover" />
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-[18vh]">
          <div data-preview-box className="relative aspect-[4/5] w-full overflow-hidden">
            {practices.map((p, i) => (
              <div
                key={p.n}
                data-preview={i}
                className="absolute inset-0"
                style={{ zIndex: i === 0 ? 2 : 0 }}
                aria-hidden={active !== i}
              >
                <Image src={p.image} alt={active === i ? p.alt : ""} fill sizes="35vw" className="object-cover" />
              </div>
            ))}
          </div>
          <p className="label mt-4 flex justify-between text-charcoal/70">
            <span className="tabular-nums text-terracotta">{practices[active].n} / 07</span>
            <span>Conceptual visual</span>
          </p>
        </div>
      </div>
    </div>
  );
}
