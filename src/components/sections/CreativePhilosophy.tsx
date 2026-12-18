import { VALUES } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PhilosophyStage } from "./PhilosophyStage";

/** Section 06 — Our Creative Philosophy. Typography-led, dark, cinematic. */
export function CreativePhilosophy() {
  return (
    <section id="philosophy" data-theme="dark" aria-labelledby="philosophy-title" className="relative bg-charcoal text-ivory">
      <PhilosophyStage values={VALUES}>
        <SectionLabel index="05" title="Our Philosophy" tone="light" />
      </PhilosophyStage>
    </section>
  );
}
