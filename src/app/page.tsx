import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArtisticPreloader } from "@/components/layout/ArtisticPreloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { RootsOfArt } from "@/components/sections/RootsOfArt";
import { BrandIntroduction } from "@/components/sections/BrandIntroduction";
import { SelectedProjects } from "@/components/sections/SelectedProjects";
import { CreativePractices } from "@/components/sections/CreativePractices";
import { CreativePhilosophy } from "@/components/sections/CreativePhilosophy";
import { CreativeCommunity } from "@/components/sections/CreativeCommunity";
import { CreativeVentures } from "@/components/sections/CreativeVentures";
import { BeyondBorders } from "@/components/sections/BeyondBorders";
import { ContactSection } from "@/components/sections/ContactSection";
import { BRAND, CONTACT } from "@/content/site";

/** "The Art of Becoming" — one continuous journey from a single stroke to a world of possibilities. */
export default function Home() {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    legalName: BRAND.legalName,
    slogan: BRAND.tagline.join(" "),
    description: BRAND.positioning,
    url: BRAND.siteUrl,
    logo: `${BRAND.siteUrl}/brand/padam-logo.svg`,
    address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
    // Contact details and social profiles are intentionally omitted until verified.
    ...(CONTACT.placeholder ? {} : { email: CONTACT.email, telephone: CONTACT.phone, sameAs: CONTACT.socials.map((s) => s.href) }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
      <ArtisticPreloader />
      <Header />
      <ScrollProgress />
      <CustomCursor />
      <main id="main" tabIndex={-1} className="outline-none">
        <CinematicHero />
        <RootsOfArt />
        <BrandIntroduction />
        <SelectedProjects />
        <CreativePractices />
        <CreativePhilosophy />
        <CreativeCommunity />
        <CreativeVentures />
        <BeyondBorders />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
