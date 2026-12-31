# Deployment — GitHub Pages

The prototype is published as a static site from the `gh-pages` branch of
`ho333ein-dev/mahoor-food-prototype`.

| | |
|---|---|
| Live URL | https://ho333ein-dev.github.io/mahoor-food-prototype/ |
| Repository | https://github.com/ho333ein-dev/mahoor-food-prototype |
| Source branch | `main` (React + Vite project) |
| Published branch | `gh-pages` (built static site, served at branch root) |
| Custom domain | None — the site stays on the `github.io` project path |

## Why the build uses a base path

The repository is a *project* site, so every URL lives under `/mahoor-food-prototype/`.
The source was made base-aware (no behaviour change at the root):

- `vite.config.js` — `base: process.env.SITE_BASE || '/'`
- `src/App.jsx` — `<BrowserRouter basename={ROUTER_BASE}>`
- `src/data/products.js` — product and division image paths get `import.meta.env.BASE_URL` prefixed
- `src/components/home/Hero.jsx`, `PrivateLabel.jsx` — atmosphere images use `import.meta.env.BASE_URL`
- `scripts/pages-postbuild.mjs` — copies `dist/index.html` to `dist/404.html` (SPA fallback for deep links) and writes `dist/.nojekyll`

## Rebuild and redeploy

```powershell
cd mahoor-prototype
$env:SITE_BASE = "/mahoor-food-prototype/"
npm ci
npm run build:pages          # writes dist/, dist/404.html, dist/.nojekyll
```

Then publish `dist/` to the `gh-pages` branch, e.g.:

```powershell
git subtree push --prefix dist origin gh-pages
```

or copy `dist/*` into a clean `gh-pages` worktree and push.

## Local preview (root base)

```powershell
npm run dev          # http://127.0.0.1:5173/
npm run build && npm run preview
```

Without `SITE_BASE` the build targets the root (`/`), which is what the local
preview and any future custom-domain deployment would use.

## Known behaviour of the static host

- Deep links such as `/mahoor-food-prototype/catalog/` are served through
  `404.html`; the page renders correctly but the HTTP status of the initial
  response is 404. Fine for an internal prototype (the site is `noindex`);
  a production build on Next.js should use real routes.
- GitHub Pages serves the branch root as-is; no server-side code runs.


---

## V2.3 — current deployment (mahoor-food-v2)

| | |
|---|---|
| Live preview | https://ho333ein-dev.github.io/mahoor-food-v2/ |
| Static deploy repo | https://github.com/ho333ein-dev/mahoor-food-v2 |
| Source repo / branch | https://github.com/ho333ein-dev/mahoor-food-prototype — `premium-redesign-v2` |

```powershell
cd mahoor-prototype
$env:SITE_BASE = "/mahoor-food-v2/"
npm ci
npm run build:pages   # vite build -> prerender (158 route shells) -> 404.html + .nojekyll
```

Then copy `dist/*` into a clean clone of `ho333ein-dev/mahoor-food-v2` and push to `main`.

### Preview protection
`index.html` keeps `<meta name="robots" content="noindex, nofollow">`, which is copied into
every prerendered route shell, and `public/robots.txt` keeps `Disallow: /`.
`public/sitemap.xml` is generated for `https://mahoorfood.com` only and is intended for the
production domain — remove the noindex tag and robots block in the same release that goes live
on that domain.

### What the prerender step does
`scripts/prerender.mjs` writes `dist/<route>/index.html` for every EN and AR route (home, 11
static pages, 5 divisions, 63 products x 2 languages) with that route's own `<title>`,
description, canonical, Open Graph/Twitter tags, hreflang alternates. React still hydrates the
same shell, so runtime behaviour is unchanged.

### RFQ in this preview
The RFQ list lives in `localStorage` (`mahoor_rfq_v2`) and the form stops at an on-screen review
step. It does not POST anywhere. The CSV download and "Copy shortlist" actions run entirely in
the browser and contain product names only. Production needs a real endpoint (see
`PRODUCTION_READINESS.md`).
