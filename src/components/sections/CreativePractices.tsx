import { PRACTICES } from "@/content/site";
import { ROUTES } from "@/content/routes";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArtisticStroke } from "@/components/ui/ArtisticStroke";
import { PracticeIndex } from "./PracticeIndex";

/** Section 05 — an editorial index of creative practices. */
export function CreativePractices() {
  return (
    <section id="practices" data-theme="light" aria-labelledby="practices-title" className="relative bg-canvas px-[var(--gutter)] py-[clamp(6rem,14vh,11rem)]">
      <ArtisticStroke variant="divider" className="absolute inset-x-0 top-10 h-10 w-full text-terracotta/70" start="top 95%" end="top 30%" />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionLabel index="04" title="Our Creative Practices" />
          <AnimatedHeading
            id="practices-title"
            lines={["Creativity without", "boundaries."]}
            className="display mt-8 text-[length:var(--fs-major)]"
            lineClasses={["", "pl-[1.2em]"]}
          />
        </div>
        <p className="lead self-end text-ink/75 lg:col-span-4 lg:col-start-9">
          From a single artistic detail to a complete spatial transformation, we explore different forms of creative
          expression.
        </p>
      </div>

      <PracticeIndex practices={PRACTICES} />

      <div className="mt-16 flex justify-end">
        <MagneticButton href={ROUTES.practices} variant="solid" cursor="Explore">
          Explore What We Do
        </MagneticButton>
      </div>
    </section>
  );
}
