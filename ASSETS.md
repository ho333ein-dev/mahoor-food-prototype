# ASSETS.md — Image & Font Manifest (Mahoor Food prototype)

All runtime media is local under `public/assets/` and referenced with root-absolute paths (`/assets/...`, `/fonts/...`).
No external image or font URL is referenced by the application.

## 1. Atmosphere / editorial imagery (AI concept artwork)

Source: Design Expert asset pack (`prototype_assets/`), copied to `public/assets/images/atmosphere/`.
Classification: AI-generated **visual concepts** — not photographs of Mahoor facilities, products, packaging or certificates.
They are used only as atmosphere and are captioned as illustrative where they sit beside a claim.

| File | Intended slot | Status |
|---|---|---|
| `hero_desktop.webp` | Homepage hero background, desktop ≥ 768px | used |
| `hero_mobile.webp` | Homepage hero background, phone | used |
| `division_fisheries_caviar.webp` | Division card — Fisheries & Caviar; division page header | used |
| `division_dried_fruits_nuts.webp` | Division card — Dried Fruits & Nuts | used |
| `division_saffron_speciality.webp` | Division card — Saffron & Speciality | used |
| `division_canned_processed_foods.webp` | Division card — Canned & Processed Foods | used |
| `division_juices_nectars.webp` | Division card — Juices & Nectars | used |
| `oem_private_label.webp` | Private label / OEM editorial split (marked illustrative) | used |
| `texture_paper_slate.webp` | Quality register band background (CSS `url()`) | used |

Generated count for this build: **0** (atmosphere pack supplied by Design Expert; product imagery is the client's own).

## 2. Product photography (client-provided, real)

Source: `work/prototype_products.json` → image URLs on `mahoorfood.com`, downloaded once on 2026-12-26 to
`public/assets/images/products/<slug>-<nn>.<ext>` (46 files, 43 products). These are the client's own product
photographs; they are the only product imagery used. Catalogue-only items (20) have no photo and render a
monogram tile with the "Catalogue item" chip.

## 3. Fonts (self-hosted, SIL Open Font License)

`public/fonts/*.woff2`, declared in `src/fonts.css` with `font-display: swap`:

| Family | Role | Files |
|---|---|---|
| Cormorant Garamond | EN display serif | 500, 600, 500 italic (latin) |
| Plus Jakarta Sans | EN UI / body | 400, 500, 600 (latin) |
| JetBrains Mono | eyebrows, chips, specs | 400, 500 (latin) |
| Amiri | AR display serif | 400, 700 (arabic + latin) |
| IBM Plex Sans Arabic | AR UI / body | 400, 500, 600 (arabic) |

Total ≈ 0.6 MB. No `fonts.googleapis.com` / `fonts.gstatic.com` request at runtime.

## 4. Placeholders

`public/assets/images/placeholder.svg` (scaffold default) — not referenced.
Catalogue-only monograms are rendered in CSS/typography, not as image files.
