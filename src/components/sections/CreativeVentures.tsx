import { ArrowUpRight } from "lucide-react";
import { VENTURES } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MaskedImage } from "@/components/ui/MaskedImage";

/**
 * Section 08 — Our Creative Ecosystem. Two independent personalities,
 * deliberately kept smaller than Padam's own story.
 */
export function CreativeVentures() {
  return (
    <section id="ventures" data-theme="light" aria-labelledby="ventures-title" className="relative bg-ivory px-[var(--gutter)] py-[clamp(6rem,14vh,11rem)]">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionLabel index="07" title="Our Creative Ecosystem" />
          <AnimatedHeading
            id="ventures-title"
            lines={["Different expressions.", "One creative spirit."]}
            className="display mt-8 text-[length:var(--fs-section)]"
          />
        </div>
        <p className="lead self-end text-ink/75 lg:col-span-4 lg:col-start-9">
          Our creative vision extends beyond artistic spaces through independent ventures that explore digital
          innovation and craftsmanship.
        </p>
      </div>

      <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-8 lg:mt-24 lg:gap-14">
        {VENTURES.map((v, i) => {
          const dark = v.key === "domain-dude";
          return (
            <article
              key={v.key}
              aria-labelledby={`venture-${v.key}`}
              className={`group ${i === 1 ? "md:mt-[18vh]" : ""}`}
            >
              <MaskedImage
                src={v.image}
                alt={v.alt}
                sizes="(min-width:768px) 45vw, 100vw"
                className="aspect-[5/4]"
                from={dark ? "left" : "bottom"}
                parallax={0.06}
              />
              <div className={`mt-6 grid gap-4 border-t pt-6 ${dark ? "border-charcoal/30" : "border-terracotta/40"}`}>
                <p className={`label ${dark ? "text-charcoal/70" : "text-terracotta"}`}>{v.kicker}</p>
                <h3 id={`venture-${v.key}`} className={dark ? "text-[clamp(1.6rem,2.4vw,2.4rem)] font-light tracking-tight" : "display text-[clamp(2rem,3vw,3rem)] leading-none"}>
                  {v.name}
                </h3>
                <p className="max-w-md text-ink/75">{v.text}</p>
                {v.href ? (
                  <a href={v.href} target="_blank" rel="noopener noreferrer" data-cursor="Visit" className="label link-stroke mt-2 w-fit">
                    {v.cta} <ArrowUpRight size={14} strokeWidth={1.25} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <p className="label mt-2 text-charcoal/70">
                    {v.cta} · <span className="normal-case tracking-normal">website link coming soon</span>
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
