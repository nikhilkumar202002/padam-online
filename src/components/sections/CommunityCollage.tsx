"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

type Img = { src: string; alt: string; caption: string; w: number; h: number };

// Final editorial composition (desktop), as % of the collage box.
const SLOTS = [
  "lg:left-[0%] lg:top-[10%] lg:w-[40%]",
  "lg:left-[44%] lg:top-[0%] lg:w-[22%]",
  "lg:left-[70%] lg:top-[16%] lg:w-[30%]",
  "lg:left-[30%] lg:top-[50%] lg:w-[20%]",
  "lg:left-[54%] lg:top-[58%] lg:w-[28%]",
];
// Where each image starts, scattered (x%, y%, rotation).
const SCATTER: [number, number, number][] = [
  [-30, 40, -6],
  [10, -60, 5],
  [40, 30, 7],
  [-60, 70, -4],
  [30, 80, 4],
];

/** Images begin scattered and gradually assemble into one collective composition. */
export function CommunityCollage({ images }: { images: readonly Img[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-piece]");
        items.forEach((el, i) => {
          const [x, y, r] = SCATTER[i % SCATTER.length];
          gsap.fromTo(
            el,
            { xPercent: x, yPercent: y, rotate: r, opacity: 0.2, scale: 0.86 },
            {
              xPercent: 0,
              yPercent: 0,
              rotate: 0,
              opacity: 1,
              scale: 1,
              ease: "power2.out",
              scrollTrigger: { trigger: ref.current, start: "top 95%", end: "center 55%", scrub: 1 + i * 0.15 },
            },
          );
        });
        gsap.fromTo(
          "[data-collage-stroke]",
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 60%", scrub: 1 } },
        );
      });
      mm.add(MQ.mobile, () => {
        gsap.utils.toArray<HTMLElement>("[data-piece]").forEach((el, i) => {
          gsap.fromTo(
            el,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, delay: (i % 2) * 0.08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative mt-16 lg:mt-24">
      <div className="grid grid-cols-2 gap-4 lg:relative lg:block lg:aspect-[16/9]">
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full text-terracotta lg:block" viewBox="0 0 100 56" preserveAspectRatio="none" fill="none">
          <path data-collage-stroke pathLength={1} strokeDasharray="1" strokeDashoffset="1" d="M2 40 C 18 20, 30 50, 46 30 S 70 8, 84 26 S 96 46, 99 34" stroke="currentColor" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
        </svg>
        {images.map((img, i) => (
          <figure key={img.src} data-piece className={`${i === 0 ? "col-span-2" : ""} lg:absolute ${SLOTS[i]}`}>
            <div className="relative overflow-hidden" style={{ aspectRatio: `${img.w} / ${img.h}` }}>
              <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 40vw, 50vw" className="object-cover" />
            </div>
            <figcaption className="label mt-2 text-[0.625rem] text-charcoal/70">
              {img.caption} · <span className="text-terracotta">photo to come</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
