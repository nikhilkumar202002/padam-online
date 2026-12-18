"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { BRAND } from "@/content/site";
import { ROUTES } from "@/content/routes";
import { MagneticButton } from "@/components/ui/MagneticButton";

/**
 * Section 01. Five scenes:
 * 01 first stroke · 02 colour emerges · 03 art takes form ·
 * 04 the tagline · 05 scroll carries the artwork into the canvas below.
 */
export function CinematicHero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = document.documentElement;
      const reduced = root.classList.contains("reduced-motion");
      const stroke = ref.current!.querySelector<SVGPathElement>("[data-hero-stroke]")!;
      const len = stroke.getTotalLength();

      const intro = gsap.timeline({ paused: true, defaults: { ease: "power3.inOut" } });
      if (!reduced) {
        gsap.set(stroke, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
        intro
          // 01 — the first stroke
          .to(stroke, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" })
          // 02 — colour emerges from it
          .to(stroke, { strokeWidth: 60, opacity: 0.9, duration: 0.6 }, "-=0.25")
          .fromTo(
            "[data-pigment]",
            { scale: 0.2, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.1, stagger: 0.08, ease: "expo.out" },
            "<",
          )
          // 03 — art takes form
          .to("[data-hero-art]", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power4.inOut" }, "-=0.75")
          .fromTo("[data-hero-img]", { scale: 1.3 }, { scale: 1.06, duration: 1.8, ease: "expo.out" }, "<")
          .to(["[data-hero-stroke-svg]", "[data-pigment]"], { opacity: 0, duration: 0.6 }, "-=1.2")
          // 04 — the brand statement
          .fromTo(
            "[data-hero-line]",
            { yPercent: 110 },
            { yPercent: 0, duration: 1.1, stagger: 0.12, ease: "expo.out" },
            "-=0.9",
          )
          .to("[data-hero-fade]", { opacity: 1, duration: 0.9, stagger: 0.08, ease: "power2.out" }, "-=0.6");

        const play = () => intro.play();
        if (root.dataset.introDone === "1") play();
        else window.addEventListener("padam:intro", play, { once: true });
      }

      // 05 — enter the experience (scroll-linked, reversible)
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
      {/* Scene 03 artwork (conceptual, generated) */}
      <div data-hero-art className="absolute inset-0">
        <div data-hero-img className="absolute inset-0 will-change-transform">
          <Image
            src="/art/hero/hero-artwork.webp"
            alt="Gestural brushstrokes of terracotta, ochre, olive and lime white sweeping across a dark canvas"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div
        data-hero-shade
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgb(23_23_19/0.82)_0%,rgb(23_23_19/0.35)_55%,rgb(23_23_19/0.1)_100%),linear-gradient(0deg,rgb(23_23_19/0.75)_0%,transparent_45%)] opacity-100"
      />

      {/* Scenes 01–02: the stroke and the pigments it releases */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {[
          ["#a34f35", "-18%", "-8%", "38vmax"],
          ["#c4a064", "14%", "6%", "30vmax"],
          ["#62634b", "-2%", "18%", "34vmax"],
        ].map(([c, x, y, s], i) => (
          <span
            key={i}
            data-pigment
            className="absolute rounded-full opacity-0 mix-blend-screen blur-3xl"
            style={{ background: c, width: s, height: s, transform: `translate(${x}, ${y})`, left: "calc(50% - 15vmax)", top: "calc(50% - 15vmax)" }}
          />
        ))}
        <svg data-hero-stroke-svg viewBox="0 0 1200 300" className="absolute w-[110vw] max-w-none" fill="none">
          <path
            data-hero-stroke
            d="M-40 190 C 160 120, 330 230, 540 160 S 900 90, 1240 150"
            stroke="#a34f35"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0"
          />
        </svg>
      </div>

      {/* Copy */}
      <div
        data-hero-copy
        className="relative z-10 flex h-full flex-col justify-end px-[var(--gutter)] pt-[calc(var(--header-h)+2rem)] pb-[clamp(1.5rem,4vh,3rem)]"
      >
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <h1 id="hero-title" className="display text-[length:var(--fs-hero)] uppercase lg:col-span-8">
            <span className="sr-only">Padam Online — </span>
            {BRAND.tagline.map((word, i) => (
              <span key={word} className="line-mask">
                <span data-hero-line className={i === 1 ? "pl-[0.6em]" : i === 2 ? "pl-[0.25em]" : ""}>
                  {word}{" "}
                </span>
              </span>
            ))}
          </h1>
          <div className="space-y-7 lg:col-span-4 lg:pb-4">
            <p data-hero-fade className="display text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.1]">
              From the roots of art to the world of creative possibilities.
            </p>
            <p data-hero-fade className="max-w-sm text-ivory/70">
              {BRAND.positioning}
            </p>
            <div data-hero-fade className="flex flex-wrap gap-4">
              <MagneticButton href={ROUTES.world} variant="solid" tone="light" cursor="Explore">
                Explore Our World
              </MagneticButton>
              <MagneticButton href={ROUTES.work} variant="outline" tone="light" cursor="View">
                Discover Our Work
              </MagneticButton>
            </div>
          </div>
        </div>
        <div data-hero-fade className="mt-10 flex items-center justify-between border-t border-ivory/15 pt-5">
          <p className="label text-ivory/70">Rooted in Kerala, India.</p>
          <p className="label hidden items-center gap-3 text-ivory/60 sm:flex">
            Scroll to begin <ArrowDown size={14} strokeWidth={1.25} aria-hidden="true" />
          </p>
        </div>
      </div>

      {/* Scene 05: the warm canvas paints up over the hero, carrying us into Section 02 */}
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
