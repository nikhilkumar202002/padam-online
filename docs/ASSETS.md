# Asset manifest

| Path | Type | Notes |
|---|---|---|
| `public/brand/padam-logo.svg`, `src/components/ui/PadamLogo.tsx` | **Real** | Vectorised 1:1 from the supplied `Padam_Black.jpg` (potrace). Proportions unchanged; colour follows `currentColor` for light and dark variants. |
| `public/icon.svg` | Conceptual | Simple favicon: a "P" from the wordmark's geometry plus the brand stroke. Replace with an approved icon. |
| `public/og.jpg` | Conceptual | Hero artwork with the real logo on top. |
| `public/art/hero/*` | Conceptual | Generated in code (`tools/artgen`). Gestural pigments on a dark ground. |
| `public/art/roots/*` | Conceptual | Mural-palette study (deliberately non-figurative), pigment mounds, brushwork, colour field. |
| `public/art/intro/*` | Conceptual | Canvas, and a room whose back wall is that canvas (used for Canvas → Space). |
| `public/art/portfolio/*` | **Placeholder** | Conceptual renderings, one per portfolio category. **Not real Padam projects.** Labelled "Placeholder" in the UI. |
| `public/art/services/*` | Placeholder | Conceptual. |
| `public/art/community/*` | **Placeholder** | Stand-ins for photos of artists at work. Labelled "photo to come" in the UI. No people or names are invented. |
| `public/art/ventures/*` | Placeholder | Digital-grid and wood-grain studies. |
| `public/art/beyond/panorama.webp` | Conceptual | Moves from traditional to contemporary, left to right. |
| `public/art/textures/*` | Conceptual | Canvas grain and dark pigment ground. |

To swap in real photography, replace the file at the same path, or change the `image` / `src` values in `src/content/site.ts`.
The artwork generator lives in `tools/artgen/` (`python3 tools/artgen/compose.py public/art`).
