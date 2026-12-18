"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { gsap, useGSAP, MQ, ScrollTrigger } from "@/lib/gsap";
import type { Project } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

/**
 * Desktop: a pinned horizontal walk through the gallery, each work ~72vw wide,
 * images drifting inside their frames for depth. Mobile: a vertical sequence.
 * "View project" opens an accessible preview (project pages come later).
 */
export function ProjectGallery({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Project | null>(null);
  const { scrollTo, stop, start } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        st.current = tween.scrollTrigger ?? null;
        gsap.utils.toArray<HTMLElement>("[data-work-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8, scale: 1.12 },
            {
              xPercent: 8,
              scale: 1.02,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest("[data-work]"),
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>("[data-work-num]").forEach((n) => {
          gsap.fromTo(
            n,
            { yPercent: 30 },
            {
              yPercent: -5,
              ease: "none",
              scrollTrigger: { trigger: n.closest("[data-work]"), containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
        gsap.to("[data-works-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
        return () => {
          st.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const open = (p: Project) => {
    setActive(p);
    stop();
    dialog.current?.showModal();
  };
  const close = () => {
    dialog.current?.close();
  };

  const toFirstWork = () => {
    if (st.current) scrollTo(st.current.start + (st.current.end - st.current.start) * 0.16);
    else scrollTo("#work-01");
  };

  return (
    <div ref={ref} className="relative overflow-hidden lg:motion-safe:h-[100svh]">
      <div
        ref={track}
        className="flex flex-col gap-24 px-[var(--gutter)] py-[clamp(5rem,12vh,9rem)] lg:motion-safe:h-full lg:motion-safe:flex-row lg:motion-safe:items-center lg:motion-safe:gap-[6vw] lg:motion-safe:py-0 lg:motion-safe:pr-[12vw] lg:motion-safe:will-change-transform"
      >
        {/* intro panel */}
        <div className="shrink-0 lg:max-w-[38vw] lg:motion-safe:w-[38vw] lg:motion-safe:pt-[var(--header-h)]">
          <SectionLabel index="03" title="Selected Works" tone="light" />
          <AnimatedHeading
            id="works-title"
            lines={["Where imagination", "takes form."]}
            className="display mt-8 text-[length:var(--fs-section)]"
          />
          <p className="lead mt-8 max-w-sm text-ivory/70">
            A selection of artistic explorations across spaces, institutions, materials and creative disciplines.
          </p>
          <p className="label mt-6 max-w-sm text-[0.625rem] leading-relaxed text-ochre/90">
            Placeholder showcase · stock photography (Unsplash) stands in until project photography is supplied
          </p>
          <div className="mt-10">
            <MagneticButton onClick={toFirstWork} variant="outline" tone="light" cursor="Drag">
              Explore Our Portfolio
            </MagneticButton>
          </div>
        </div>

        {projects.map((p, i) => (
          <article
            key={p.slug}
            id={`work-${String(i + 1).padStart(2, "0")}`}
            data-work
            className={`relative shrink-0 lg:w-[72vw] ${i % 2 ? "lg:self-end lg:motion-safe:pb-[8vh]" : "lg:self-start lg:motion-safe:pt-[calc(var(--header-h)+5vh)]"}`}
            aria-labelledby={`work-title-${p.slug}`}
          >
            <span
              data-work-num
              aria-hidden="true"
              className="display pointer-events-none absolute -top-[0.4em] right-2 z-10 text-[clamp(5rem,11vw,12rem)] leading-none text-ivory/90 mix-blend-difference lg:-left-[0.15em]"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => open(p)}
              data-cursor="View"
              className="group relative block aspect-[4/3] w-full overflow-hidden text-left lg:aspect-[16/9] lg:h-[58vh] lg:w-auto lg:max-w-full"
              aria-label={`View project: ${p.title}`}
            >
              <span data-work-img className="absolute inset-[-6%] block">
                <Image src={p.image} alt={p.alt} fill sizes="(min-width:1024px) 72vw, 100vw" className="object-cover transition-[filter] duration-700 group-hover:brightness-[0.8]" />
              </span>
              <span className="label absolute right-5 bottom-5 flex translate-y-3 items-center gap-2 bg-ivory px-4 py-3 text-charcoal opacity-0 transition-all duration-500 ease-[var(--ease-art)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                View Project <ArrowUpRight size={14} strokeWidth={1.25} aria-hidden="true" />
              </span>
            </button>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 border-t border-ivory/15 pt-5">
              <h3 id={`work-title-${p.slug}`} className="display text-[clamp(1.8rem,3vw,3.25rem)] leading-none">
                {p.title}
              </h3>
              <p className="label text-ivory/60">
                {p.category}
                {p.location ? ` · ${p.location}` : ""} · <span className="text-ochre">Placeholder</span>
              </p>
            </div>
          </article>
        ))}
      </div>

      <div aria-hidden="true" className="absolute bottom-8 left-[var(--gutter)] hidden h-px w-40 bg-ivory/20 lg:motion-safe:block">
        <span data-works-progress className="absolute inset-0 origin-left scale-x-0 bg-ivory" />
      </div>

      <dialog
        ref={dialog}
        onClose={() => {
          start();
          setActive(null);
        }}
        onClick={(e) => e.target === dialog.current && close()}
        aria-labelledby="work-dialog-title"
        className="m-auto max-h-[92svh] w-[min(1100px,94vw)] bg-charcoal p-0 text-ivory backdrop:bg-charcoal/80"
        data-lenis-prevent
      >
        {active && (
          <div>
            <div className="relative aspect-[16/9]">
              <Image src={active.image} alt={active.alt} fill sizes="94vw" className="object-cover" />
            </div>
            <div className="flex flex-wrap items-start justify-between gap-6 p-6 md:p-10">
              <div>
                <p className="label text-ivory/60">{active.category}</p>
                <h3 id="work-dialog-title" className="display mt-3 text-[clamp(2rem,4vw,3.5rem)] leading-none">
                  {active.title}
                </h3>
                <p className="mt-5 max-w-lg text-ivory/70">
                  This is a placeholder showcase built from original conceptual artwork. The full project story,
                  photography and verified details will appear here once provided.
                </p>
              </div>
              <button type="button" onClick={close} className="label flex items-center gap-2 text-ivory/80 hover:text-ivory" autoFocus>
                Close <X size={16} strokeWidth={1.25} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
