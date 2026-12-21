# Padam — "The Art of Becoming"

Immersive, scroll-driven homepage for **PADAMONLINE UM PRIVATE LIMITED** (Padam Online), Kerala, India.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · GSAP 3 + ScrollTrigger + @gsap/react · Lenis · Lucide · pnpm.
**Fonts:** Italiana (display), Manrope (supporting), both self-hosted via `next/font/google`.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
```

## Environment
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Official domain. Enables the canonical URL and absolute URLs in metadata, sitemap and robots. |
| `NEXT_PUBLIC_ENQUIRY_WEBHOOK_URL` | HTTPS endpoint that receives contact-form JSON, sent from the browser (set it before `pnpm build`; the endpoint must allow CORS from your domain). **If it isn't set, the form honestly reports that it couldn't send.** It never fakes success. |
| `NEXT_PUBLIC_DOMAIN_DUDE_URL`, `NEXT_PUBLIC_TIMBER_CRAFTS_URL` | Verified venture websites. Until they're set, the CTAs say "website link coming soon". |

## Before launch: replace the placeholders
- `src/content/site.ts` → `CONTACT` (dummy email, phone and socials, `placeholder: true`), `PROJECTS`, `COMMUNITY_IMAGES`.
- Real photography: see `docs/ASSETS.md`.
- Privacy Policy and Terms links point to `#contact` until those pages exist.
- When the contact details are verified, set `CONTACT.placeholder = false`. Organisation JSON-LD then includes them automatically.

## Structure
```
src/app/            layout (fonts, metadata, boot script), page, sitemap, robots, actions/enquiry (server action)
src/content/        site.ts (all copy & data), routes.ts (CTA destinations, ready for future pages)
src/lib/            gsap.ts (plugin registration, motion tokens, media queries), enquiry-schema.ts
src/components/
  providers/        ReducedMotionProvider, SmoothScrollProvider (single Lenis instance on GSAP's ticker)
  layout/           Header, FullscreenMenu, ArtisticPreloader, ScrollProgress, CustomCursor, Footer, …
  ui/               PadamLogo, AnimatedHeading, MaskedImage, ArtisticStroke, SectionLabel, MagneticButton, FadeIn
  sections/         CinematicHero, RootsOfArt, BrandIntroduction (+CanvasToSpace), SelectedProjects (+ProjectGallery),
                    CreativePractices (+PracticeIndex), CreativePhilosophy (+PhilosophyStage), CreativeCommunity,
                    CreativeVentures, BeyondBorders, ContactSection (+ContactForm)
docs/               REFERENCE-ANALYSIS.md, ASSETS.md
tools/artgen/       procedural generator for the conceptual artwork
```
Static sections are Server Components. Motion lives in small client islands. Every GSAP setup uses
`useGSAP` / `gsap.matchMedia()`, so timelines and ScrollTriggers are reverted on unmount and on breakpoint change.

## Motion system
- Desktop (≥1024px, motion allowed): pinned Roots layers, Canvas → Space camera pull-back, horizontal Works gallery, pinned Values.
- Mobile and tablet below 1024px: no pins, natural scrolling, lighter parallax, and tap-to-expand practices.
- `prefers-reduced-motion`: no Lenis, no preloader, no pins or scrubbing; all content is visible.
- No JS: all content is visible (reveal start states only apply under `html.js`).

## Deploying the static export

`pnpm build` writes a static site to `out/`. Upload **everything inside `out/`**, including the `_next` folder (some FTP clients hide folders that start with `_`).

- **At the root of a domain** (e.g. `https://padam.example/`): just build and upload.
- **In a subfolder** (e.g. `https://example.com/padam/`): build with the folder name, then upload `out/` into that folder:

  ```bash
  NEXT_PUBLIC_BASE_PATH=/padam pnpm build
  ```

  Also set `NEXT_PUBLIC_SITE_URL` to the full address including the folder.
- Opening `out/index.html` straight from your disk (`file://`) won't load the styles. Preview with `npx serve out` instead.
