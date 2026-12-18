"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import type { Practice } from "@/content/site";

const GAP = 1200;
const LAYOUT = [
  { x: -11, y: -2, r: 9 },
  { x: 12, y: 3, r: -9 },
  { x: -13, y: 4, r: 10 },
  { x: 10, y: -3, r: -8 },
  { x: -10, y: 2, r: 9 },
  { x: 13, y: -1, r: -10 },
  { x: -1, y: 0, r: 0 },
];

export function PracticeCorridor({ practices }: { practices: Practice[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const last = practices.length - 1;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.desktop, () => {
        const root = ref.current!;
        const stage = root.querySelector<HTMLElement>("[data-stage]")!;
        const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", root);
        const captions = gsap.utils.toArray<HTMLElement>("[data-caption]", root);
        const ticks = gsap.utils.toArray<HTMLElement>("[data-tick]", root);
        const thread = root.querySelector<SVGPathElement>("[data-corridor-thread]")!;
        const len = thread.getTotalLength();
        gsap.set(thread, { strokeDasharray: len, strokeDashoffset: len });

        const lines = (el: HTMLElement) => el.querySelectorAll("[data-cap-line]");
        gsap.set(captions, { autoAlpha: 0 });
        gsap.set(captions[0], { autoAlpha: 1 });
        let current = 0;

        const swap = (next: number) => {
          if (next === current) return;
          const dir = next > current ? 1 : -1;
          const out = captions[current];
          const inn = captions[next];
          gsap.killTweensOf([out, inn, lines(out), lines(inn)]);
          gsap.to(lines(out), { yPercent: -110 * dir, duration: 0.45, ease: "power3.in", stagger: 0.03 });
          gsap.set(out, { autoAlpha: 0, delay: 0.45 });
          gsap.set(inn, { autoAlpha: 1 });
          gsap.fromTo(
            lines(inn),
            { yPercent: 110 * dir },
            { yPercent: 0, duration: 0.8, ease: "expo.out", stagger: 0.06, delay: 0.2 },
          );
          ticks.forEach((t, i) => t.classList.toggle("is-active", i === next));
          current = next;
        };

        const place = (progress: number) => {
          const cam = progress * last * GAP;
          panels.forEach((p, i) => {
            const z = cam - i * GAP;
            const l = LAYOUT[i % LAYOUT.length];
            const fadeIn = gsap.utils.clamp(0, 1, (z + 4.2 * GAP) / (1.4 * GAP));
            const fadeOut = gsap.utils.clamp(0, 1, 1 - z / (0.55 * GAP));
            const alpha = Math.min(fadeIn, fadeOut);
            gsap.set(p, {
              x: `${l.x}vw`,
              y: `${l.y}vh`,
              z,
              rotationY: l.r,
              autoAlpha: alpha,
              zIndex: Math.round(z + 10 * GAP),
            });
          });
          gsap.set(thread, { strokeDashoffset: len * (1 - progress) });
          swap(Math.round(progress * last));
        };
        place(0);

        gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: `+=${last * 70}%`,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            snap: { snapTo: 1 / last, duration: { min: 0.3, max: 0.8 }, delay: 0.12, ease: "power2.inOut" },
            onUpdate: (self) => place(self.progress),
          },
        });
      });

      mm.add(MQ.mobile, () => {
        gsap.utils.toArray<HTMLElement>("[data-card]", ref.current).forEach((card) => {
          const frame = card.querySelector("[data-card-frame]");
          const img = card.querySelector("[data-card-img]");
          gsap.fromTo(
            frame,
            { clipPath: "inset(18% 10% 18% 10%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: card, start: "top 92%", end: "top 35%", scrub: 0.6 } },
          );
          gsap.fromTo(
            img,
            { scale: 1.25, yPercent: -6 },
            { scale: 1, yPercent: 6, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative mt-16 lg:mt-24">
      <div
        data-stage
        className="relative -mx-[var(--gutter)] hidden h-[100svh] overflow-hidden lg:motion-safe:block"
      >
        <ol className="sr-only">
          {practices.map((p) => (
            <li key={p.n}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-terracotta/60"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            data-corridor-thread
            d="M-20 690 C 220 640 330 760 520 700 S 820 470 1000 520 S 1280 650 1460 380"
            stroke="currentColor"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div aria-hidden="true" className="absolute inset-y-0 left-[var(--gutter)] flex w-[30vw] flex-col justify-center">
          <div className="grid">
            {practices.map((p) => (
              <div key={p.n} data-caption className="[grid-area:1/1]">
                <span className="block overflow-hidden">
                  <span data-cap-line className="display block text-[clamp(5rem,9vw,9rem)] leading-[0.9] text-terracotta tabular-nums">
                    {p.n}
                  </span>
                </span>
                <span className="mt-6 block overflow-hidden">
                  <span data-cap-line className="display block text-[clamp(2rem,3vw,3.2rem)] leading-[1.02] text-charcoal">
                    {p.title}
                  </span>
                </span>
                <span className="mt-5 block max-w-[26rem] overflow-hidden">
                  <span data-cap-line className="block text-ink/75">
                    {p.text}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 flex items-center gap-2">
            {practices.map((p, i) => (
              <span
                key={p.n}
                data-tick
                className={`corridor-tick h-px w-8 bg-charcoal/20 transition-[background-color,width] duration-500 ${i === 0 ? "is-active" : ""}`}
              />
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="absolute inset-y-0 right-0 left-[34vw] [perspective:1000px] [perspective-origin:96%_14%]">
          <div className="absolute inset-0 [transform-style:preserve-3d]">
            {practices.map((p, i) => (
              <div
                key={p.n}
                data-panel
                className="absolute top-1/2 left-[42%] -mt-[16.25vw] -ml-[13vw] w-[26vw] bg-ivory p-[0.6vw] shadow-[0_30px_60px_-30px_rgb(23_23_19/0.35)] will-change-transform"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={p.image} alt="" fill sizes="26vw" className="object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ol className="grid gap-16 border-t border-line pt-12 md:grid-cols-2 md:gap-x-10 lg:motion-safe:hidden">
        {practices.map((p) => (
          <li key={p.n} data-card>
            <div data-card-frame className="relative aspect-[4/5] md:aspect-[4/3] overflow-hidden bg-ivory">
              <div data-card-img className="absolute inset-0">
                <Image src={p.image} alt={p.alt} fill sizes="(min-width:768px) 45vw, 90vw" className="object-cover" />
              </div>
            </div>
            <span className="label mt-6 block tabular-nums text-terracotta">{p.n} / 0{practices.length}</span>
            <h3 className="display mt-3 text-[clamp(1.9rem,6vw,2.8rem)] leading-[1.04]">{p.title}</h3>
            <p className="mt-3 text-ink/75">{p.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
