import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { BeyondPanorama } from "./BeyondPanorama";
import { EnquiryLink } from "./EnquiryLink";

/** Section 09 — Global Possibilities. Ambition, stated without unverified claims. */
export function BeyondBorders() {
  return (
    <section id="beyond" data-theme="light" aria-labelledby="beyond-title" className="relative bg-canvas pb-[clamp(6rem,14vh,11rem)]">
      <BeyondPanorama />
      <div className="relative -mt-[12vh] grid gap-10 px-[var(--gutter)] lg:-mt-[22vh] lg:grid-cols-12">
        <div className="bg-canvas pt-10 pr-6 lg:col-span-6 lg:pt-14 lg:pr-14">
          <SectionLabel index="08" title="Global Possibilities" />
          <AnimatedHeading
            id="beyond-title"
            lines={["Rooted here.", "Open to the world."]}
            className="display mt-8 text-[length:var(--fs-section)]"
          />
        </div>
        <div className="space-y-6 self-end lg:col-span-4 lg:col-start-8 lg:pt-[26vh]">
          <p className="lead text-ink/85">
            With our roots in Kerala and a contemporary creative outlook, we welcome artistic commissions,
            institutional projects and creative collaborations across India and international markets.
          </p>
          <p className="text-ink/65">
            From cultural institutions and educational campuses to hospitality spaces, galleries and private
            commissions, we are open to exploring new possibilities through art.
          </p>
          <div className="pt-4">
            <EnquiryLink type="International Commission" variant="solid" cursor="Talk">
              Discuss an International Project
            </EnquiryLink>
          </div>
        </div>
      </div>
    </section>
  );
}
