import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ROUTES } from "@/content/routes";
import { CanvasToSpace } from "./CanvasToSpace";

/** Section 03 — About Padam: the canvas becomes a wall, the wall becomes a space. */
export function BrandIntroduction() {
  return (
    <section id="about" data-theme="light" aria-labelledby="about-title" className="relative bg-ivory">
      <CanvasToSpace>
        <SectionLabel index="02" title="About Padam" />
        <AnimatedHeading
          id="about-title"
          lines={["Art is not confined", "to a canvas."]}
          className="display mt-8 text-[length:var(--fs-major)]"
        />
        <p className="lead mt-10 max-w-md text-ink/80">
          At Padam, we explore the relationship between art, space and human experience. Through murals,
          installations, sculptures and creative collaborations, we transform environments into places that tell
          stories, inspire imagination and connect people with art.
        </p>
        <div className="mt-10">
          <MagneticButton href={ROUTES.about} variant="outline" cursor="Discover">
            Discover Padam
          </MagneticButton>
        </div>
      </CanvasToSpace>
    </section>
  );
}
