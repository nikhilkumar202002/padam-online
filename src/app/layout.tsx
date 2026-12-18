import type { Metadata, Viewport } from "next";
import { Italiana, Manrope } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/content/site";
import { ReducedMotionProvider } from "@/components/providers/ReducedMotionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const italiana = Italiana({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-italiana",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const title = "Padam Online | Art-Led Spaces, Murals & Creative Installations";
const description =
  "Padam is a Kerala-based creative arts company specialising in art-led spatial design, murals, sculptures, installations and artistic collaborations.";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title,
  description,
  applicationName: BRAND.name,
  keywords: [
    "Art-led spatial design",
    "Artistic interior and exterior projects",
    "Wall murals in Kerala",
    "Large-scale mural projects",
    "Institutional art projects",
    "Public art installations",
    "Sculpture commissions",
    "Customized artworks",
    "Contemporary art services",
    "Artist collaborations",
    "Creative art installations",
    "International art commissions",
  ],
  // Canonical is only emitted once the official domain is configured.
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title,
    description,
    locale: "en_IN",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Padam — Artistic. Aesthetic. Authentic." }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#171713",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before paint: marks JS as available (so reveal start-states apply only
 * when animations will actually run), honours reduced motion, and skips the
 * preloader after the first visit in this tab session.
 */
const bootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('reduced-motion');if(sessionStorage.getItem('padam-intro'))d.classList.add('intro-seen');}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${italiana.variable} ${manrope.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <ReducedMotionProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ReducedMotionProvider>
      </body>
    </html>
  );
}
