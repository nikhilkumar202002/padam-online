"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

type Value = { word: string; text: string; tone: string };

const STATEMENT = "Art is a way of seeing the world.";

/**
 * Word-by-word scroll reveal of the statement, then the three values are
 * introduced one at a time on a pinned stage whose ground shifts tone per
 * value while the pigment texture drifts beneath.
 */
export function PhilosophyStage({ values, children }: { values: readonly Value[]; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        const desk = ctx.conditions?.desktop;
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: "[data-statement]", start: "top 80%", end: "bottom 45%", scrub: 0.6 },
          },
        );
        gsap.fromTo(
          "[data-texture]",
          { yPercent: -6, scale: 1.1 },
          { yPercent: 6, scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
        );

        if (desk) {
          const stage = ref.current!.querySelector<HTMLElement>("[data-values]")!;
          const items = gsap.utils.toArray<HTMLElement>("[data-value]");
          gsap.set(items, { autoAlpha: 0 });
          gsap.set(items[0], { autoAlpha: 1 });
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: stage, start: "top top", end: "+=220%", pin: true, scrub: 0.8, anticipatePin: 1 },
          });
          items.forEach((item, i) => {
            const word = item.querySelector("[data-value-word]");
            const text = item.querySelector("[data-value-text]");
            const at = i * 1.2;
            tl.to(stage, { backgroundColor: values[i].tone, duration: 0.5 }, at);
            if (i > 0) tl.to(item, { autoAlpha: 1, duration: 0.01 }, at);
            tl.fromTo(word, { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: "power2.out" }, at)
              .fromTo(text, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4 }, at + 0.25)
              .to(`[data-value-index="${i}"]`, { color: "#c4a064", duration: 0.2 }, at);
            if (i < items.length - 1) {
              tl.to(word, { yPercent: -100, duration: 0.45, ease: "power2.in" }, at + 0.95)
                .to(text, { opacity: 0, duration: 0.3 }, at + 0.95)
                .to(item, { autoAlpha: 0, duration: 0.01 }, at + 1.2)
                .to(`[data-value-index="${i}"]`, { color: "rgb(250 248 243 / 0.35)", duration: 0.2 }, at + 1.1);
            }
          });
        }
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 opacity-70">
        <div data-texture className="absolute inset-[-8%]">
          <Image src="/art/textures/dark-pigment.webp" alt="" fill sizes="100vw" className="object-cover" />
        </div>
      </div>

      <div className="relative px-[var(--gutter)] pt-[clamp(6rem,16vh,12rem)] pb-[clamp(4rem,10vh,8rem)]">
        {children}
        <h2 id="philosophy-title" data-statement className="display mt-10 max-w-[14ch] text-[length:var(--fs-major)]">
          {STATEMENT.split(" ").map((w, i) => (
            <span key={i}>
              <span data-word className="inline-block">
                {w}
              </span>{" "}
            </span>
          ))}
        </h2>
        <div className="mt-14 grid gap-8 text-ivory/75 md:grid-cols-2 lg:mt-20 lg:ml-[33%] lg:max-w-3xl">
          <p className="lead">
            We believe art has the ability to transform more than spaces. It can influence how we feel, how we connect
            and how we experience the world around us.
          </p>
          <p className="lead">
            At Padam, every creation begins with curiosity, grows through collaboration and takes shape through
            thoughtful artistic expression.
          </p>
        </div>
      </div>

      {/* values */}
      <div data-values className="relative lg:motion-safe:h-[100svh]">
        <ol aria-hidden="true" className="absolute top-1/2 left-[var(--gutter)] hidden -translate-y-1/2 space-y-3 lg:motion-safe:block">
          {values.map((v, i) => (
            <li key={v.word} data-value-index={i} className="label tabular-nums text-ivory/35">
              {String(i + 1).padStart(2, "0")}
            </li>
          ))}
        </ol>
        <ul className="space-y-20 px-[var(--gutter)] pb-[clamp(6rem,14vh,10rem)] lg:pl-[calc(var(--gutter)+4rem)] lg:motion-safe:space-y-0 lg:motion-safe:pb-0 lg:motion-safe:pl-[var(--gutter)]">
          {values.map((v) => (
            <li
              key={v.word}
              data-value
              className="lg:motion-safe:absolute lg:motion-safe:inset-0 lg:motion-safe:flex lg:motion-safe:flex-col lg:motion-safe:items-center lg:motion-safe:justify-center lg:motion-safe:text-center"
            >
              <span className="block overflow-hidden">
                <span data-value-word className="display block text-[clamp(3.4rem,13vw,13rem)] leading-[0.95] uppercase">
                  {v.word}
                </span>
              </span>
              <p data-value-text className="lead mt-6 max-w-md text-ivory/75 lg:motion-safe:mx-auto">
                {v.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
