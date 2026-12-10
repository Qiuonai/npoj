# SJUMT Website — Sheikh Jamir Uddin Memorial Trust

Static multi-page website for SJUMT, a registered non-profit from Mymensingh,
Bangladesh (Reg. No. S-12372/2026). For humanity, for every future.

- 30 pages: home, about, 8 programme pages, impact, transparency, 7 stories,
  get involved, donate, FAQ, contact, privacy, terms, Bengali page, styled 404
- Pure static HTML/CSS/JS — no build step, no dependencies
- Shared stylesheet (`assets/style.css`) and script (`assets/main.js`)
- All images served as real files from `img/` (WebP)
- SEO: unique titles + meta descriptions, canonical URLs, Open Graph, NGO
  JSON-LD, `sitemap.xml`, `robots.txt`
- Donation UX: 3-step giving explainer, programme-designated giving, monthly
  standing-order guidance, proof-of-gift promise, mobile donate bar

## Deploy

**Vercel** — Import this repo at [vercel.com/new](https://vercel.com/new)
(framework preset: *Other*). Deploy. Clean directory URLs (`/about/`,
`/programs/girls-education/`) and the root `404.html` work automatically.

**GitHub Pages** — Settings → Pages → Deploy from a branch → `main` / `(root)`.
The included `.nojekyll` file makes GitHub serve the files as-is.

**cPanel / any Apache host** — extract into `public_html` and make sure the
first line of `.htaccess` reads `DirectoryIndex index.html`.

## Canonical domain

Canonical URLs and `og:image` point at `https://www.sjumt.org/` — the trust's
production domain.
