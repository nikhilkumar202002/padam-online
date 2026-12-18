import { CONTACT } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { ArtisticStroke } from "@/components/ui/ArtisticStroke";
import { ContactForm } from "./ContactForm";

/** Section 10 — Let's Create. */
export function ContactSection() {
  return (
    <section id="contact" data-theme="dark" aria-labelledby="contact-title" className="relative overflow-hidden bg-charcoal px-[var(--gutter)] py-[clamp(6rem,14vh,11rem)] text-ivory">
      <ArtisticStroke variant="loop" className="pointer-events-none absolute bottom-[-6%] left-[-12%] h-[40vh] w-[60vw] text-terracotta/45" strokeWidth={1.25} start="top 80%" end="center 40%" />
      <div className="relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="09" title="Let's Create" tone="light" />
          <AnimatedHeading
            id="contact-title"
            lines={["Every possibility", "begins with a", "conversation."]}
            className="display mt-8 text-[length:var(--fs-section)]"
          />
          <p className="lead mt-8 max-w-md text-ivory/70">
            Have an idea, a space or a creative vision? Let&apos;s explore what we can create together.
          </p>
          <dl className="mt-12 grid gap-6 text-sm">
            <div>
              <dt className="label text-ivory/65">Email</dt>
              <dd className="mt-1">
                <a className="link-stroke text-lg" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-ivory/65">Phone</dt>
              <dd className="mt-1">
                <a className="link-stroke text-lg" href={`tel:${CONTACT.phoneHref}`}>
                  {CONTACT.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-ivory/65">Studio</dt>
              <dd className="mt-1 text-lg">{CONTACT.address}</dd>
            </div>
          </dl>
          {CONTACT.placeholder && (
            <p className="label mt-8 text-[0.625rem] text-ochre/80">Sample contact details · to be replaced before launch</p>
          )}
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
