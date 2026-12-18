import { COMMUNITY_IMAGES } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { CommunityCollage } from "./CommunityCollage";
import { EnquiryLink } from "./EnquiryLink";

/** Section 07 — The People Behind Art. No names are invented. */
export function CreativeCommunity() {
  return (
    <section id="community" data-theme="light" aria-labelledby="community-title" className="relative overflow-hidden bg-canvas px-[var(--gutter)] py-[clamp(6rem,14vh,11rem)]">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionLabel index="06" title="The People Behind Art" />
          <AnimatedHeading
            id="community-title"
            lines={["Art grows", "when we create", "together."]}
            className="display mt-8 text-[length:var(--fs-section)]"
            lineClasses={["", "", "pl-[1.4em]"]}
          />
        </div>
        <div className="self-end lg:col-span-4 lg:col-start-9">
          <p className="lead text-ink/80">
            Padam brings together artists, creative thinkers and collaborators who share a passion for meaningful
            artistic expression. We believe diverse perspectives create richer experiences and open new possibilities
            for art.
          </p>
          <div className="mt-8">
            <EnquiryLink type="Artist Collaboration" cursor="Join">
              Collaborate With Us
            </EnquiryLink>
          </div>
        </div>
      </div>
      <CommunityCollage images={COMMUNITY_IMAGES} />
    </section>
  );
}
