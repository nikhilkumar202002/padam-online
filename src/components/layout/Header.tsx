"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PadamLogo } from "@/components/ui/PadamLogo";
import { FullscreenMenu } from "./FullscreenMenu";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

/**
 * Transparent over the hero, adapts ink to the section underneath
 * (sections declare data-theme="dark|light"), tucks away on scroll down and
 * returns with a quiet canvas backdrop on scroll up.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const probe = document.elementsFromPoint(window.innerWidth / 2, 36);
      const sec = probe.map((n) => n.closest<HTMLElement>("[data-theme]")).find(Boolean);
      setTheme((sec?.dataset.theme as "dark" | "light") ?? "light");
      const delta = y - last;
      if (Math.abs(delta) > 6) setHidden(delta > 0 && y > window.innerHeight * 0.6);
      setSolid(y > window.innerHeight * 0.9);
      last = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const close = useCallback(() => setOpen(false), []);
  const ink = theme === "dark" ? "text-ivory" : "text-charcoal";
  const backdrop = solid
    ? theme === "dark"
      ? "bg-charcoal/80 backdrop-blur-[2px]"
      : "bg-canvas/85 backdrop-blur-[2px]"
    : "bg-transparent";

  return (
    <>
      <a
        href="#main"
        className="label fixed top-3 left-3 z-[90] -translate-y-24 bg-ivory px-4 py-3 text-charcoal focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-[transform,background-color,color] duration-700 ease-[var(--ease-art)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${open ? "text-ivory" : ink} ${open ? "bg-transparent" : backdrop}`}
      >
        <div className="flex h-[var(--header-h)] items-center justify-between px-[var(--gutter)]">
          <a
            href="#top"
            aria-label="Padam — back to the beginning"
            data-cursor="Home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo(0);
            }}
            className="block w-[104px] md:w-[128px]"
          >
            <PadamLogo decorative className="h-auto w-full" />
          </a>
          <div className="flex items-center gap-8">
            <a
              href="#contact"
              data-cursor="Talk"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact");
              }}
              className="label link-stroke hidden md:inline-flex"
            >
              Start a Conversation
            </a>
            <button
              ref={trigger}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              data-cursor={open ? "Close" : "Menu"}
              className={`label flex items-center gap-3 ${open ? "invisible" : ""}`}
            >
              Menu
              <span aria-hidden="true" className="flex w-7 flex-col gap-[5px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-2/3 self-end bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>
      <FullscreenMenu open={open} onClose={close} returnFocusTo={trigger} />
    </>
  );
}
