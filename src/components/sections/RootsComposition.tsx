"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import { MaskedImage } from "@/components/ui/MaskedImage";
import Image from "next/image";

const LAYERS = [
  {
    src: "/art/roots/mural-study.webp",
    alt: "Study in a mural palette: outlined leaf forms in red, ochre and green on lime-washed ground",
    caption: "Traditional pigments · mural study",
    cls: "left-[4%] top-[4%] w-[46%] aspect-[4/5]",
  },
  {
    src: "/art/roots/pigments.webp",
    alt: "Mounds of natural powder pigment — terracotta, ochre, green, black and red — on stone",
    caption: "Natural earth pigments",
    cls: "right-[2%] top-[12%] w-[44%] aspect-[4/3]",
  },
  {
    src: "/art/roots/brushwork.webp",
    alt: "Close view of layered hand-painted brushstrokes on canvas",
    caption: "Brushwork, macro",
    cls: "left-[26%] bottom-[2%] w-[34%] aspect-[7/9]",
  },
  {
    src: "/art/roots/contemporary.webp",
    alt: "Contemporary colour-field painting crossed by one dark brushstroke",
    caption: "Contemporary expression",
    cls: "right-[6%] bottom-[6%] w-[36%] aspect-[4/3]",
  },
];

/**
 * Desktop: the composition pins briefly while its layers are painted in, a
 * thread is drawn across, and the traditional study gives way to the
 * contemporary piece. Mobile: a natural, unpinned vertical sequence.
 */
export function RootsComposition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-layer]");
        const thread = ref.current!.querySelector<SVGPathElement>("[data-thread]")!;
        const len = thread.getTotalLength();
        gsap.set(thread, { strokeDasharray: len, strokeDashoffset: len });
        gsap.set(layers, { clipPath: "polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)" });
        gsap.set("[data-layer-img]", { scale: 1.18 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
          },
        });
        layers.forEach((layer, i) => {
          tl.to(layer, { clipPath: "polygon(0% 100%, 0% -25%, 135% -25%, 100% 100%)", duration: 1 }, i * 0.55).to(
            layer.querySelector("[data-layer-img]"),
            { scale: 1, duration: 1.4 },
            i * 0.55,
          );
        });
        tl.to(thread, { strokeDashoffset: 0, duration: 2.4 }, 0.2)
          // traditional → contemporary: the mural study recedes as the contemporary piece arrives
          .to(layers[0], { yPercent: -6, opacity: 0.55, duration: 1 }, 1.8)
          .to("[data-layer-caption]", { opacity: 1, duration: 0.4, stagger: 0.5 }, 0.5);
        // subtle depth
        layers.forEach((layer, i) => tl.to(layer, { y: -40 * (i % 2 ? 1 : 0.5), duration: 2.6 }, 0));
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative px-[var(--gutter)] py-[clamp(5rem,12vh,9rem)] lg:min-h-[100svh] lg:py-0">
      <div className="grid gap-14 lg:h-[100svh] lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 lg:pt-[var(--header-h)]">{children}</div>

        {/* desktop layered composition */}
        <div className="relative hidden h-[78vh] lg:col-span-7 lg:block" aria-label="Layers of artistic heritage">
          <svg aria-hidden="true" viewBox="0 0 1000 800" preserveAspectRatio="none" className="absolute inset-0 z-20 h-full w-full text-terracotta" fill="none">
            <path
              data-thread
              d="M-20 520 C 120 380, 260 640, 420 470 S 660 160, 800 330 S 980 520, 1040 260"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {LAYERS.map((l) => (
            <figure key={l.src} data-layer className={`absolute overflow-hidden ${l.cls}`}>
              <div data-layer-img className="absolute inset-0">
                <Image src={l.src} alt={l.alt} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
              </div>
              <figcaption data-layer-caption className="label absolute bottom-3 left-3 bg-canvas/90 px-2 py-1 text-[0.625rem] text-charcoal/80 lg:opacity-0">
                {l.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* mobile / tablet sequence */}
        <div className="grid grid-cols-6 gap-4 lg:hidden">
          {LAYERS.map((l, i) => (
            <figure key={l.src} className={i % 3 === 0 ? "col-span-6" : "col-span-3"}>
              <MaskedImage
                src={l.src}
                alt={l.alt}
                sizes="(min-width:768px) 60vw, 90vw"
                className={i % 3 === 0 ? "aspect-[4/3]" : "aspect-[4/5]"}
                from={i % 2 ? "left" : "brush"}
              />
              <figcaption className="label mt-2 text-[0.625rem] text-charcoal/70">{l.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
