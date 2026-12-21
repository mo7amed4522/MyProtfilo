# Khaled Mohamed — Portfolio

Personal site for **Khaled Mohamed**, Senior Software Engineer in Dubai.
Backend (Go, Node.js), mobile (Flutter) and ERP (Odoo) work, presented as a
single static page.

**Live:** https://mo7amed4522.github.io/MyProtfilo/

## Stack

- Vue 3 + TypeScript, built with Vite
- Tailwind CSS with a small design-token layer for the editorial theme
- No UI framework, no runtime analytics, no backend
- Deployed to GitHub Pages through GitHub Actions

## Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Editing content

All copy lives in [`src/data/portfolio.ts`](src/data/portfolio.ts): profile,
metrics, roles, projects, stack, education and languages. Components only
render that data, so updating a role or a project URL never means touching
markup.

The portrait and the four banners live in `src/assets/` and are imported
through the data file, so Vite hashes them and respects `BASE_URL` on Pages.
Replace `photo.jpeg` with the same portrait and the hero and header avatar
update together; drop in `banner_1…4.jpeg` to change the carousel.

The downloadable résumé is [`public/khaled-mohamed-cv.pdf`](public/khaled-mohamed-cv.pdf) —
replace that file to update the "Download CV" buttons.

## Design notes

- Paper background in light mode, near-black in dark mode, one accent colour
  with a matching `--accent-contrast` for text sitting on the accent; theme
  follows the OS until the visitor toggles it, then persists in
  `localStorage` and cross-fades instead of snapping.
- Every colour comes from CSS tokens (`--bg`, `--surface`, `--ink`, `--muted`,
  `--line`, `--accent`). Muted text and the accent are kept at or above WCAG
  AA in both themes.
- Inter for UI, Instrument Serif for accents, JetBrains Mono for metadata.
- Motion: a one-per-session welcome curtain that types itself out, letter-by-
  letter headline, a typewriter role line, a site-wide animated aurora with
  drifting color fields and subtle particles, an orbiting portrait frame, a
  reading-progress hairline and an autoplaying banner carousel.
- Sections reveal once on scroll. Every animation above is disabled or
  reduced under `prefers-reduced-motion`, and the carousel has a pause
  control so it never fights the visitor.
- Content is derived from `kh_cv.pdf`; no invented employers, dates or metrics.

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`. The workflow builds
with `BASE_URL=/<repo-name>/` so asset paths resolve on GitHub Pages, then
publishes `dist/` as the Pages artifact. Pages is configured to use
"GitHub Actions" as its source.

For any other static host, run `npm run build` and upload `dist/`.
