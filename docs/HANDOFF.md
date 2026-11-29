# Café Epsilon — Handoff Document

**Date:** 2026-11-28
**Branch:** `main`

## Current State

- **Status:** Planning only. Docs are written (`README.md`, `docs/SPEC.md`); no code yet.
- **Images:** the asset list is `docs/ASSETS.md`, and the image prompts are `docs/ASSET_PROMPTS.md`. Done so far:
  - Logo mark (`src/assets/brand/logo-mark.svg` and `logo-mark-color.svg`)
  - Wordmark (`src/assets/brand/wordmark.svg` and `wordmark-dark.svg`): the colour mark, then "Café Epsilon" in EB Garamond Medium (SIL OFL), with the letters turned into outlined paths. The text baseline sits on the saucer line. viewBox ≈ 4.65:1.
  - SVG favicon (`public/favicon.svg`)
  - PNG icons in `public/`, rendered from the mark with headless Chrome:
    - `favicon.ico`: 16, 32 and 48 px, transparent, light colours only, since an ICO can't switch for dark mode
    - `apple-touch-icon.png` (180×180), `icon-192.png` and `icon-512.png`: cream background, 12% padding, no alpha
    - `icon-512-maskable.png`: the mark fits inside the central 60% circle
  - The 15 UI icons (`src/assets/icons/`)

  The mark, favicon and icons are hand-written SVGs in one style: 24×24, 1.5 px round strokes, `currentColor`. The wordmark's letter outlines were generated from the font with fontTools and HarfBuzz, which handles the kerning.
- **Build:** Not yet implemented. Planned: `npm install`, `npm run dev`, `npm run build` (Astro).

## Architecture Notes

Planned layout (see `docs/SPEC.md` for the requirements):

```
astro.config.mjs              # remark-math + rehype-katex, KaTeX macros, site/base for GitHub Pages
src/areas.ts                  # the four areas; adding an area or topic needs no code changes
src/content.config.ts         # "notes" collection: title, area, order, summary
src/content/notes/<area>/NN-<slug>.mdx
src/components/               # Theorem, Proof, Solution (collapsible), AmcRef (AoPS link)
src/layouts/Base.astro        # header, area navigation, footer with the MAA copyright note
src/pages/index.astro, [area]/index.astro, [area]/[slug].astro
public/images/<area>/         # figures used in the notes
public/                       # favicon.svg, favicon.ico, apple-touch-icon.png, og-image.png
src/assets/                   # brand, areas, icons, textures; optimized by astro:assets (see docs/ASSETS.md)
.github/workflows/deploy.yml  # withastro/action → GitHub Pages
```

Implementation order:
1. Scaffold Astro and the components.
2. Convert the notes by hand, one at a time, comparing each page with its PDF.
3. Split `euler.tex` into the Fermat and Euler pages.
4. Replace every AMC/AIME problem statement with an `AmcRef` citation.
5. Add the deploy workflow.

Verification:
- `npm run build` finishes with no errors.
- The built HTML contains no `katex-error` classes and no leftover raw `\begin{` or `\ref{` text.
- Every AoPS link returns HTTP 200.
- Each page has been compared side by side with its PDF.

## Known Issues / Gaps

- Still to make:
  - **SVG, written by Claude:** the area icons.
  - **Painted images:** the hero banners, area illustrations, social card and 404 image, all planned for the author's local Qwen-Image model.

  None of these block starting the site.
- In the hint and divider icons, the coffee bean needs a clearly S-shaped crease. With a straight crease it reads as ∅ (the empty set).
- No GitHub remote yet. The author creates the GitHub repo (named `CafeEpsilon`, to match the base path) and turns on Pages.
