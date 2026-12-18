# Asset manifest

Photography under `public/art/` comes from [Unsplash](https://unsplash.com) ([Unsplash License](https://unsplash.com/license): free to use commercially; credit is appreciated, not required). Each file is cropped by Unsplash's image CDN to the size the layout expects. These are **stock stand-ins**: none of them shows Padam's own projects, people or studio. The Roots section uses photos of Kerala's Theyyam and Kathakali traditions to reflect the brand's heritage; they are not Padam's work. The portfolio and community sections say so in the UI.

| Path | Source | Photographer |
|---|---|---|
| `public/art/hero/hero-artwork.webp` | [photo-1566410824233-a8011929225c](https://images.unsplash.com/photo-1566410824233-a8011929225c) | Pawel Czerwinski |
| `public/art/hero/hero-artwork-sm.webp` | [photo-1566410824233-a8011929225c](https://images.unsplash.com/photo-1566410824233-a8011929225c) | Pawel Czerwinski |
| `public/art/roots/mural-study.webp` | [photo-1679304333721-e1a600bef1bc](https://images.unsplash.com/photo-1679304333721-e1a600bef1bc) | Dhanasree S Kumar |
| `public/art/roots/pigments.webp` | [photo-1543198926-22fea2a870dd](https://images.unsplash.com/photo-1543198926-22fea2a870dd) | Manyu Varma |
| `public/art/roots/brushwork.webp` | [photo-1786644849913-8107d8179364](https://images.unsplash.com/photo-1786644849913-8107d8179364) | Chethan Kanakamurthy |
| `public/art/roots/contemporary.webp` | [photo-1533208087231-c3618eab623c](https://images.unsplash.com/photo-1533208087231-c3618eab623c) | Steve A Johnson |
| `public/art/intro/canvas.webp` | [photo-1612538498613-35c5c8d675c4](https://images.unsplash.com/photo-1612538498613-35c5c8d675c4) | Annie Spratt |
| `public/art/intro/space.webp` | [photo-1735605917461-4c1b77a6616f](https://images.unsplash.com/photo-1735605917461-4c1b77a6616f) | Neon Wang |
| `public/art/portfolio/public-art.webp` | [photo-1540929819775-fcc7d4649250](https://images.unsplash.com/photo-1540929819775-fcc7d4649250) | Mike Von |
| `public/art/portfolio/institutional.webp` | [photo-1758448721149-aa0ce8e1b2c9](https://images.unsplash.com/photo-1758448721149-aa0ce8e1b2c9) | Aalo Lens |
| `public/art/portfolio/interiors.webp` | [photo-1685643096239-9b517edf150f](https://images.unsplash.com/photo-1685643096239-9b517edf150f) | ASR Design Studio |
| `public/art/portfolio/sculpture.webp` | [photo-1544213456-bc37cb97df74](https://images.unsplash.com/photo-1544213456-bc37cb97df74) | Elizabeth George |
| `public/art/portfolio/exhibitions.webp` | [photo-1563000215-e31a8ddcb2d0](https://images.unsplash.com/photo-1563000215-e31a8ddcb2d0) | Pauline Loroy |
| `public/art/services/murals.webp` | [photo-1556801587-bbbb66081240](https://images.unsplash.com/photo-1556801587-bbbb66081240) | Johnny Magrippis |
| `public/art/services/custom.webp` | [photo-1501084817091-a4f3d1d19e07](https://images.unsplash.com/photo-1501084817091-a4f3d1d19e07) | Matthieu Comoy |
| `public/art/community/mural-execution.webp` | [photo-1767640389102-a884ac0b114b](https://images.unsplash.com/photo-1767640389102-a884ac0b114b) | Yasin Onus |
| `public/art/community/palette.webp` | [photo-1658301720419-d1c963f7993b](https://images.unsplash.com/photo-1658301720419-d1c963f7993b) | Jennie Razumnaya |
| `public/art/community/materials.webp` | [photo-1780396107194-02617ded780d](https://images.unsplash.com/photo-1780396107194-02617ded780d) | Jo Thomas |
| `public/art/community/studio.webp` | [photo-1613746203812-717e6e5db3da](https://images.unsplash.com/photo-1613746203812-717e6e5db3da) | laura adai |
| `public/art/community/process.webp` | [photo-1708772002725-65e0b9bf6ba1](https://images.unsplash.com/photo-1708772002725-65e0b9bf6ba1) | Olga Deeva |
| `public/art/ventures/domain-dude.webp` | [photo-1660165458059-57cfb6cc87e5](https://images.unsplash.com/photo-1660165458059-57cfb6cc87e5) | and machines |
| `public/art/ventures/timber-crafts.webp` | [photo-1515446134809-993c501ca304](https://images.unsplash.com/photo-1515446134809-993c501ca304) | Joel & Jasmin Førestbird |
| `public/art/beyond/panorama.webp` | [photo-1632267071031-1cda764f851f](https://images.unsplash.com/photo-1632267071031-1cda764f851f) | Tim Mossholder |
| `public/art/textures/dark-pigment.webp` | [photo-1585314062604-1a357de8b000](https://images.unsplash.com/photo-1585314062604-1a357de8b000) | Annie Spratt |

## Other assets

| Path | Type | Notes |
|---|---|---|
| `public/brand/padam-logo.svg`, `src/components/ui/PadamLogo.tsx` | **Real** | Vectorised 1:1 from the supplied `Padam_Black.jpg` (potrace). Colour follows `currentColor`. |
| `public/icon.svg` | Conceptual | Simple favicon: a "P" from the wordmark's geometry. Replace with an approved icon. |
| `public/og.jpg` | Conceptual | Still the earlier generated hero artwork with the logo on top. Regenerate it from the new hero if needed. |
| `public/art/textures/canvas.webp` | Conceptual | Generated tileable canvas grain (`tools/artgen`). Kept because a photo would show seams when tiled. |

To swap in Padam's own photography, replace the file at the same path, or change the `image` / `src` values in `src/content/site.ts`.
