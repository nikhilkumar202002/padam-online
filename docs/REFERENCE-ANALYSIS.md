# Reference analysis (internal)

How it was done: four references were read as page text (100yearsmonet.com, stillform.homes, two26.studio,
laboiteaslides.fr). Two were opened in a real browser at desktop size (stillform.homes, kindhelps.com) to check
the libraries, fonts, canvas use and hero composition. The others (daddyyankee.com, shutabug.com,
sweet-tape.com, lofliballs.com, beboldr-studios.com) were **not** inspected in this pass. The principles below
for those sites come from general knowledge of the genre, not from looking at them, so treat them as such.
No layouts, assets, code or identity were copied.

| Reference | What was observed | Principle taken for Padam |
|---|---|---|
| 100yearsmonet.com | A WebGL-only experience: "walk on the water through seven paintings into the room of Water Lilies". Its HTML holds almost nothing, so it can't be crawled. | A journey *through* artworks into a room. In Padam this became the **canvas → wall → space** camera pull-back (Section 03). Done in plain DOM so the text stays crawlable and there's no WebGL cost. |
| stillform.homes | Next.js + Lenis, two canvases, a serif display face with a grotesk, scattered tilted image collage, a sparse warm palette, an interactive 3D tour. | **Scattered images assemble into order** (Community collage). Sparse editorial copy. One smooth-scroll instance. |
| kindhelps.com | An illustrated arch/door hero on textured paper layers, a serif display headline with an italic accent, tactile material textures. | **Material texture as atmosphere** (linen grain, pigment washes). A single large, centred artwork as the hero focus. |
| two26.studio | Webflow. Big uppercase display type broken across lines, video reel, marquee, selected works and services list. | Oversized display type with deliberate breaks (hero tagline indents). We **avoided** the marquee, testimonials and FAQ (generic). |
| laboiteaslides.fr | A conventional long landing page with stats, badges and testimonials. | Used as a counter-example: no stats, badges or testimonials, which also fits the rule against inventing achievements. |
| daddyyankee.com, shutabug.com, sweet-tape.com, lofliballs.com, beboldr-studios.com | Not inspected (general genre knowledge only) | Bold preloader-to-hero handoff, cursor labels, pinned horizontal galleries, playful object transforms. Used with restraint: a contextual cursor, a pinned horizontal gallery on desktop only, and a short (~1.3 s) preloader that runs once per session. |

## Combined principles applied
1. **One thread.** A single brushstroke recurs as the preloader stroke, the hero's first mark, the section-label rule, scroll-drawn dividers, the thread across *Roots*, the room outline in *Canvas → Space*, the line across the panorama, and the sweep that reveals the footer wordmark.
2. **The canvas paints over the dark.** The hero's lower edge is a painted canvas-coloured shape that rises as you scroll, so sections hand over to each other instead of stacking.
3. **Pins are short and purposeful.** Roots (~1.4 screens), Canvas → Space (~1.7), Works (horizontal), Values (~2.2). All pins are desktop-only. Mobile scrolls naturally.
4. **Text is never inside canvas or WebGL.** Every heading is real DOM, revealed through line masks.
5. **Reduced motion** keeps every layout readable and turns off pins and scrubbing.
