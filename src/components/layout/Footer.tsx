import { BRAND, CONTACT, NAV, VENTURES } from "@/content/site";
import { PadamLogo } from "@/components/ui/PadamLogo";
import { BackToTop } from "./BackToTop";
import { CurrentYear } from "./CurrentYear";
import { FooterReveal } from "./FooterReveal";

export function Footer() {
  return (
    <footer data-theme="dark" className="relative overflow-hidden border-t border-ivory/10 bg-charcoal px-[var(--gutter)] pt-[clamp(5rem,12vh,9rem)] pb-8 text-ivory">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="display text-[clamp(2.2rem,4.2vw,4.25rem)] leading-[1.02]">
            From the roots of art to the world of creative possibilities.
          </p>
          <p className="label mt-8 text-ochre">{BRAND.tagline.join(" ")}</p>
        </div>

        <nav aria-label="Footer" className="text-sm lg:col-span-2 lg:col-start-7">
          <p className="label mb-5 text-ivory/65">Explore</p>
          <ul className="space-y-2.5">
            {NAV.map((n) => (
              <li key={n.href}>
                <a className="link-stroke text-ivory/80 hover:text-ivory" href={n.href}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm lg:col-span-2">
          <p className="label mb-5 text-ivory/65">Ventures</p>
          <ul className="space-y-2.5 text-ivory/80">
            {VENTURES.map((v) => (
              <li key={v.key}>
                {v.href ? (
                  <a className="link-stroke" href={v.href} target="_blank" rel="noopener noreferrer">
                    {v.name}
                  </a>
                ) : (
                  v.name
                )}
              </li>
            ))}
          </ul>
          <p className="label mt-10 mb-5 text-ivory/65">Follow</p>
          <ul className="space-y-2.5 text-ivory/80">
            {CONTACT.socials.map((s) => (
              <li key={s.label}>
                <a className="link-stroke" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <address className="text-sm not-italic lg:col-span-2">
          <p className="label mb-5 text-ivory/65">Contact</p>
          <p className="space-y-2.5 text-ivory/80">
            <a className="link-stroke block w-fit" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            <a className="link-stroke block w-fit" href={`tel:${CONTACT.phoneHref}`}>
              {CONTACT.phone}
            </a>
            <span className="block">{BRAND.location}</span>
          </p>
        </address>
      </div>

      <FooterReveal>
        <PadamLogo className="h-auto w-full text-ivory" title="Padam" />
      </FooterReveal>

      <div className="mt-10 flex flex-col gap-6 border-t border-ivory/10 pt-6 text-xs text-ivory/55 md:flex-row md:items-center md:justify-between">
        <p>
          © <CurrentYear /> {BRAND.legalName} · {BRAND.location}
        </p>
        <p className="flex gap-6">
          {/* Legal pages are not written yet; these open the contact section instead of a broken route. */}
          <a className="link-stroke" href="#contact" title="Privacy Policy — available on request until published">
            Privacy Policy
          </a>
          <a className="link-stroke" href="#contact" title="Terms & Conditions — available on request until published">
            Terms &amp; Conditions
          </a>
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
