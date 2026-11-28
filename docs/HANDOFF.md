# Café Epsilon — Handoff Document

**Date:** 2026-11-28
**Branch:** `main`

## Current State

- **Status:** Planning only. Docs are written (`README.md`, `docs/SPEC.md`); no code yet.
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
public/images/<area>/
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

- No GitHub remote yet. The author creates the GitHub repo (named `CafeEpsilon`, to match the base path) and turns on Pages.
