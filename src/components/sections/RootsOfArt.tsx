import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { RootsComposition } from "./RootsComposition";

/** Section 02 — Roots of Art. Text is server-rendered; the layered visual is a client island. */
export function RootsOfArt() {
  return (
    <section id="origins" data-theme="light" aria-labelledby="origins-title" className="relative bg-canvas">
      <RootsComposition>
        <div className="flex h-full flex-col justify-center">
          <SectionLabel index="01" title="Our Origins" />
          <AnimatedHeading
            id="origins-title"
            lines={["Rooted in culture.", "Inspired by", "imagination."]}
            className="display mt-8 text-[length:var(--fs-section)]"
            lineClasses={["", "", "pl-[0.8em]"]}
          />
          <FadeIn className="mt-10 max-w-md">
            <p className="lead text-ink/80">
              Born in Kerala, Padam draws inspiration from a rich artistic heritage and the endless possibilities of
              contemporary expression. We bring together culture, craftsmanship and imagination to create art that
              belongs beyond the canvas.
            </p>
          </FadeIn>
        </div>
      </RootsComposition>
    </section>
  );
}
