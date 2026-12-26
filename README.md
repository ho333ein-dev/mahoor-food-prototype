# Mahoor Food — Phase 2 prototype (source export)

Unpublished, front-end-only prototype of the proposed Mahoor Food export website: React 18 + Vite 5, plain CSS built from `DESIGN.md` tokens, no backend, no database, no CMS.

> Nothing here talks to `mahoorfood.com`. The RFQ form never sends, e-mails or stores data; the RFQ list lives in the browser's `localStorage` under `mahoor_rfq_v1`.

## Run locally (plain npm — no Accio tooling required)

```bash
npm ci            # installs the exact dependency tree from package-lock.json
npm run dev       # Vite dev server (default http://localhost:5173)
npm run build     # production bundle -> dist/
npm run preview   # serves the production bundle locally
```

Node 18.18+ or 20+ is expected by Vite 5.

## Deploying the built `dist/`

`dist/` is a static bundle (index.html + hashed JS/CSS + `assets/` images + `fonts/`). It needs any static host that can serve an SPA fallback:

- rewrite unknown paths to `/index.html` (so `/catalog/…`, `/product/…`, `/rfq/`, `/ar/` resolve on a cold load);
- keep real files (`.js`, `.css`, `.png`, `.webp`, `.woff2`) served as files, not rewritten.

Netlify `_redirects`: `/*  /index.html  200` · Vercel `rewrites` → `{ "source": "/(.*)", "destination": "/index.html" }` · nginx: `try_files $uri $uri/ /index.html;`.

Plain servers without a fallback (e.g. `python -m http.server`) return the root page but 404 on deep links — the routes depend on the rewrite.

## Routes

| Route | Page |
|---|---|
| `/` | Homepage (English, LTR) |
| `/catalog/` | Full catalogue, 63 items, division filter + search |
| `/catalog/fisheries-caviar/` | Division landing (also `dried-fruits-nuts`, `saffron-speciality`, `canned-processed-foods`, `juices-nectars`) |
| `/product/beluga-caviar-red-caviar/` | Product detail (any catalogue slug resolves) |
| `/rfq/` | Request for quotation — validation preview only, nothing is sent |
| `/ar/` | Arabic homepage, `dir="rtl"` |

## Where things live

```
index.html                  document shell (noindex, title, theme colour)
src/
  main.jsx                  entry: fonts.css, styles.css, styles-home.css, styles-pages.css, App
  App.jsx                   BrowserRouter routes + shell
  styles.css                tokens, base, buttons, chips, cards, header, drawer, footer, RTL, reduced motion
  styles-home.css           hero, fact bar, divisions, featured, services, private label, quality, story, RFQ band
  styles-pages.css          catalog controls, division header, product detail, RFQ form, 404
  data/products.js          63 items + 5 divisions (generated from work/prototype_products.json)
  data/copy.js              EN/AR homepage copy
  data/divisionCopy.js      one-line division descriptions (EN/AR)
  context/RfqContext.jsx    localStorage-backed RFQ selection
  components/…              header, footer, home sections, product card, RFQ pill, reveal, internal chip
  pages/…                   Home, Catalog, Division, Product, Rfq, NotFound
public/
  assets/images/products/   46 client product photographs (43 photographed items)
  assets/images/atmosphere/ 9 AI concept images (hero, divisions, OEM, slate texture)
  fonts/                    15 self-hosted WOFF2 files (Cormorant Garamond, Plus Jakarta Sans,
                            JetBrains Mono, Amiri, IBM Plex Sans Arabic)
DESIGN.md                   design tokens + 8-section rationale (source of truth for styling)
ASSETS.md                   image manifest, sourcing and alt-text register
SETUP.md, .env.example      original builder scaffold notes — not used by this prototype
```

## Content rules used in this prototype

- Unverified specifications, packaging and origin statements (Grade, Size, Origin, Processing, Shelf life, Storage, Net weight, Carton, Private label) render as the internal chip `NEEDS CLIENT CONFIRMATION` — never as facts.
- No prices, MOQ, certificates, export destinations, response-time promises, client names or legal details appear anywhere.
- Product imagery is the client's own photography; the 20 catalogue-only items use a typographic monogram tile and a `Catalogue item` chip.
- Atmosphere images are AI concept artwork, captioned as illustrative; none depicts a facility, certificate or branded package.

## Known limits of this export

- Static content only: no CMS, no admin panel, no database, no server-side form handling. Editing copy or products means editing `src/data/*.js` and rebuilding.
- No analytics, consent tooling, sitemap, hreflang links or structured data — deliberately out of scope for a prototype.
- Copy for `/ar/` is a prototype translation and is not client-reviewed.
- Production target (separate build): Next.js + TypeScript + Payload CMS + PostgreSQL, as set out in `MAHOOR_TECHNICAL_ARCHITECTURE.md`.
