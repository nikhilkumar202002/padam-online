"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { NAV, CONTACT, BRAND } from "@/content/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

type Props = { open: boolean; onClose: () => void; returnFocusTo: React.RefObject<HTMLButtonElement | null> };

export function FullscreenMenu({ open, onClose, returnFocusTo }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const { scrollTo, stop, start } = useSmoothScroll();

  useGSAP(
    () => {
      const reduced = document.documentElement.classList.contains("reduced-motion");
      tl.current = gsap
        .timeline({
          paused: true,
          defaults: { ease: "power4.inOut" },
          onReverseComplete: () => gsap.set(ref.current, { visibility: "hidden" }),
        })
        .set(ref.current, { visibility: "visible" })
        .fromTo(ref.current, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: reduced ? 0.01 : 0.9 })
        .fromTo("[data-menu-bg]", { scale: 1.2 }, { scale: 1, duration: reduced ? 0.01 : 1.4, ease: "expo.out" }, "<0.2")
        .fromTo(
          "[data-menu-item]",
          { yPercent: 110 },
          { yPercent: 0, duration: reduced ? 0.01 : 1, ease: "expo.out", stagger: 0.07 },
          "<0.15",
        )
        .fromTo("[data-menu-meta]", { opacity: 0 }, { opacity: 1, duration: 0.6 }, "<0.3");
    },
    { scope: ref },
  );

  useEffect(() => {
    const el = ref.current!;
    if (open) {
      stop();
      tl.current?.timeScale(1).play();
      const first = el.querySelector<HTMLElement>("a,button");
      setTimeout(() => first?.focus(), 50);
    } else if (tl.current && tl.current.progress() > 0) {
      start();
      tl.current.timeScale(1.6).reverse();
      returnFocusTo.current?.focus();
    }
  }, [open, stop, start, returnFocusTo]);

  // Escape + focus trap
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Tab") {
        const nodes = ref.current!.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const go = (href: string) => {
    onClose();
    setTimeout(() => scrollTo(href), 450);
  };

  return (
    <div
      ref={ref}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      className="fixed inset-0 z-[70] overflow-hidden bg-charcoal text-ivory"
      style={{ visibility: "hidden", clipPath: "inset(0% 0% 100% 0%)" }}
      data-lenis-prevent
    >
      <div className="absolute inset-0 opacity-45" aria-hidden="true">
        <div data-menu-bg className="absolute inset-0">
          <Image src="/art/hero/hero-artwork.webp" alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/30" />
      </div>

      <div className="relative flex h-full flex-col px-[var(--gutter)] pt-[calc(var(--header-h)+1rem)] pb-8">
        <button
          type="button"
          onClick={onClose}
          className="label absolute top-6 right-[var(--gutter)] flex items-center gap-3 text-ivory/80 hover:text-ivory"
          data-cursor="Close"
        >
          Close <X size={18} strokeWidth={1.25} aria-hidden="true" />
        </button>

        <nav aria-label="Primary" className="my-auto">
          <ol className="space-y-1 md:space-y-0">
            {NAV.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <a
                  href={item.href}
                  data-menu-item
                  data-cursor="Go"
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.href);
                  }}
                  className="group flex items-baseline gap-5 py-1 md:gap-8"
                >
                  <span className="label w-8 text-ivory/65 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-[clamp(2.4rem,7.2vw,6.5rem)] leading-[1.02] transition-[color,transform] duration-700 ease-[var(--ease-art)] group-hover:translate-x-3 group-hover:text-ochre group-focus-visible:text-ochre">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div data-menu-meta className="grid gap-6 border-t border-ivory/15 pt-6 text-sm text-ivory/70 md:grid-cols-3">
          <p>{BRAND.tagline.join(" ")}</p>
          <p>
            <a className="link-stroke" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </p>
          <p className="md:text-right">{BRAND.location}</p>
        </div>
      </div>
    </div>
  );
}
