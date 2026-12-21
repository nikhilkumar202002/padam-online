"use client";

import { asset } from "@/lib/asset";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { BRAND } from "@/content/site";
import { HeroMotion } from "./HeroMotion";

export function CinematicHero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = document.documentElement;
      const reduced = root.classList.contains("reduced-motion");

      const intro = gsap.timeline({ paused: true, defaults: { ease: "power3.inOut" } });
      if (!reduced) {
        intro
          .fromTo("[data-hero-img]", { scale: 1.12 }, { scale: 1.06, duration: 1.8, ease: "expo.out" })
          .fromTo(
            "[data-hero-line]",
            { yPercent: 110 },
            { yPercent: 0, duration: 1.1, stagger: 0.12, ease: "expo.out" },
            "<0.1",
          )
          .to("[data-hero-fade]", { opacity: 1, duration: 0.9, stagger: 0.08, ease: "power2.out" }, "-=0.6");

        const play = () => intro.play();
        if (root.dataset.introDone === "1") play();
        else window.addEventListener("padam:intro", play, { once: true });
      }

      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        const desk = ctx.conditions?.desktop;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: 0.9 },
        });
        tl.to("[data-hero-img]", { scale: desk ? 1.28 : 1.15, yPercent: desk ? 8 : 4, ease: "none" }, 0)
          .to("[data-hero-copy]", { yPercent: desk ? -35 : -15, opacity: 0, ease: "none" }, 0)
          .to("[data-hero-shade]", { opacity: 0.85, ease: "none" }, 0)
          .fromTo("[data-hero-edge]", { yPercent: 100 }, { yPercent: 0, ease: "none" }, 0.15);
      });

      return () => {
        mm.revert();
        intro.kill();
      };
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="top"
      data-theme="dark"
      aria-labelledby="hero-title"
      className="relative h-[100vh] min-h-[620px] overflow-hidden bg-charcoal text-ivory supports-[height:100svh]:h-[100svh]"
    >
      <div data-hero-art className="absolute inset-0">
        <div data-hero-img className="absolute inset-0 will-change-transform">
          <Image
            src="/art/hero/hero-artwork.webp"
            alt="Dark abstract painting with swirls of violet, blue and pink pigment"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <HeroMotion src={asset("/art/hero/hero-artwork.webp")} />
        </div>
      </div>
      <div
        data-hero-shade
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgb(23_23_19/0.7)_0%,transparent_50%)] opacity-100"
      />


      <div
        data-hero-copy
        className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-[var(--gutter)] pt-[calc(var(--header-h)+2rem)] pb-[clamp(1.5rem,4vh,3rem)]"
      >
        <h1 id="hero-title" className="display text-[length:var(--fs-hero)] uppercase">
          <span className="sr-only">Padam Online — {BRAND.positioning} </span>
          {BRAND.tagline.map((word, i) => (
            <span key={word} className="line-mask">
              <span data-hero-line className={i === 1 ? "pl-[0.6em]" : i === 2 ? "pl-[0.25em]" : ""}>
                {word}{" "}
              </span>
            </span>
          ))}
        </h1>
        <div data-hero-fade className="mt-10 flex items-center justify-between border-t border-ivory/15 pt-5">
          <p className="label text-ivory/70">Rooted in Kerala, India.</p>
        </div>
      </div>

      <svg
        data-hero-edge
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[-1px] z-20 h-[22vh] w-full translate-y-full text-canvas"
      >
        <path
          fill="currentColor"
          d="M0 220 L0 120 C 90 96, 150 140, 240 118 C 330 96, 380 60, 480 82 C 590 106, 640 150, 760 124 C 860 102, 900 52, 1010 66 C 1120 80, 1170 132, 1270 112 C 1350 96, 1400 72, 1440 78 L1440 220 Z"
        />
      </svg>
    </section>
  );
}
