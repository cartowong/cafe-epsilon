# Café Epsilon — Handoff Document

**Date:** 2026-12-30
**Branch:** `main`

## Current State

- **Source notes:** the TeX notes and their PDFs are in the sibling project `../CafeEpsilonNotes`, outside this repository. Paths such as `Geometry/01_AreaMethod/areaMethod.tex` below are relative to it.
- **Status:** The Astro site is scaffolded: the layout, the components, light and dark mode, and the theorem numbering and cross-reference plugin. **Divisibility** is converted (`src/content/notes/number-theory/01-divisibility.mdx`): numbering 1–39 follows the `.tex` source, and the figure is `public/images/number-theory/linear-diophantine.svg`. It still needs a side-by-side check against its PDF. **Congruence** is converted (`src/content/notes/number-theory/02-congruence.mdx`): numbering 1–21 follows the `.tex` source, and every "see the Divisibility note" is a `<Ref note="divisibility" …>` to the specific result. Practice problem 4 is 2017 AMC 10B #23 (also 12B #19), so it's an `AmcRef` citation; the other four practice problems are kept in full. It also still needs a side-by-side check against its PDF. **Fermat's Little Theorem** (`03-fermat-little-theorem.mdx`, numbers 1–14) and **Euler's Theorem** (`04-euler-theorem.mdx`, `firstNumber: 15`, numbers 15–30) are converted from `euler.tex`, split as in the SPEC. The PDF's seven practice problems are split by topic and renumbered on each page: 1, 4 and 7 go to Fermat; 2, 3, 5 and 6 go to Euler. The AMC 8, AMC 10A and AIME problems are `AmcRef` citations. Both pages still need a side-by-side check against `euler.pdf`. All four Number Theory notes are now on the site.
- **Geometry:** **Area Method** (`src/content/notes/geometry/01-area-method.mdx`, numbers 1–19, from `Geometry/01_AreaMethod/areaMethod.tex`) is the first note, with 14 Euclid Sketchpad diagrams. Only the one after Corollary 10 is interactive. All nine AMC, AHSME and AIME problems are `AmcRef` citations. The figures of 2006 AMC 10B #23 and 1985 AIME #6 are left out, and those two solutions are reworded so they don't restate the problem. Still to do: click its nine AoPS links in a browser.
- **Geometry:** **Four Centers of a Triangle** (`src/content/notes/geometry/02-four-centers.mdx`, numbers 1–32, from `Geometry/02_FourCenters/fourCenters.tex`) has 10 diagrams. All are interactive except the Notation one. Practice problems 1–5 are `AmcRef` citations; problem 6 is the author's own and is shown in full. Still to do: a side-by-side check against its PDF, and click its five AoPS links in a browser.
- **Images:** the asset list is `docs/ASSETS.md`, and the image prompts are `docs/ASSET_PROMPTS.md`. Done so far:
  - Logo mark (`src/assets/brand/logo-mark.svg` and `logo-mark-color.svg`)
  - Wordmark (`src/assets/brand/wordmark.svg` and `wordmark-dark.svg`): the colour mark, then "Café Epsilon" in EB Garamond Medium (SIL OFL), with the letters turned into outlined paths. The text baseline sits on the saucer line. viewBox ≈ 4.65:1.
  - SVG favicon (`public/favicon.svg`)
  - PNG icons in `public/`, rendered from the mark with headless Chrome:
    - `favicon.ico`: 16, 32 and 48 px, transparent, light colours only, since an ICO can't switch for dark mode
    - `apple-touch-icon.png` (180×180), `icon-192.png` and `icon-512.png`: cream background, 12% padding, no alpha
    - `icon-512-maskable.png`: the mark fits inside the central 60% circle
  - The 15 UI icons (`src/assets/icons/`)
  - Hero banners (`src/assets/brand/hero-{light,dark}.png` at 2400×800, `hero-mobile-{light,dark}.png` at 1216×896), shown on the home page. The title is HTML, placed over each image's empty area. Each theme has its own `<picture>`, with a mobile `<source>` for screens up to 40rem. Both are lazy-loaded, so only the visible one is downloaded; this was checked in the browser.
  - Area illustrations (`src/assets/areas/<slug>.png` and `<slug>-dark.png`, 1216×768, made in Draw Things), at the top of each home page card. As with the hero, both themes are rendered and CSS shows one; the edges fade into the card with a radial `mask-image`, so the paintings' own backgrounds don't show as a box. "Coming soon" cards show theirs greyed and faded.
  - Area icons (`src/assets/areas/<slug>.svg`, 48×48, 2 px strokes): a clock with coffee beans, a balance with a sugar cube marked *x*, three stacked cups, a drafting compass. Not used at the moment; the illustrations replaced them on the cards.
  - Social card (`public/og-image.png`, 1200×630): a crop of the light hero with the wordmark and "Notes for Math Olympiads" in Literata, rendered with headless Chrome. `Base.astro` sets the `og:*` and `twitter:card` tags on every page, with absolute URLs built from `site`.
  - 404 illustration (`src/assets/404.png` and `404-dark.png`, 832×640; prompts in `docs/ASSET_PROMPTS.md` §6.2 and §6.3): an empty cup with a "?" napkin, above the "This page has been drunk." heading. Both themes are rendered and CSS shows one, like the cards. The radial fade is tighter than the cards' (40%→75%), because the light painting's background is yellower than the column and the dark one's edges are darker.
  - Paper texture: made in CSS, not as an image. `--grain` in `global.css` is an inline SVG `feTurbulence` tile (256 px, seamless): espresso specks at about 4% in light mode, cream specks in dark mode. It sits over the linen weave on `body` only. The reading column and cards are a flat `--surface`; the half-transparent "Coming soon" cards let a little through.

  The mark, favicon and icons are hand-written SVGs in one style: 24×24, 1.5 px round strokes, `currentColor`. The wordmark's letter outlines were generated from the font with fontTools and HarfBuzz, which handles the kerning.
- **What's New:** a café-menu card under the area cards on the home page ("Congruence ……… 6 Dec 2026", then a sentence or two), chosen from three drafts on 2026-12-06. The entries are in `src/whats-new.ts`, newest first; add one at the top when a note is added or changed. The styles are the `.whats-new` block in `global.css`. All entries are shown; if the list grows long, show only the latest few and move the rest to a `/whats-new/` page.
- **Look:** the "Window Seat" design, chosen from three drafts: oat and linen, rounded panels, matcha (definitions) and honey (results). Fonts are Literata Variable (body, with optical sizes) and Nunito Variable (headings and interface), installed with `@fontsource-variable`. EB Garamond is no longer loaded; the wordmark doesn't need it, since its letters are outlines. All styling is in `src/styles/global.css`. The note column width is one variable, `--note-width` (50rem).
- **Build:** `npm install`, `npm run dev` (shows drafts), `npm run build` (output in `dist/`, drafts left out), `npm run preview`. Astro 7.

## Writing a Note

The file goes at `src/content/notes/<area>/NN-<slug>.mdx`; the URL is `/<area>/<slug>/`. The frontmatter has `title`, `area`, `order` and `summary`, plus two optional fields:
- `firstNumber` (default 1): where the shared theorem counter starts. Use it on the Euler page so its numbers match the PDF.
- `draft: true`: the note shows only in `npm run dev`.

MDX files need no imports for the components (a figure needs one; see below). The components are:
- `<Theorem kind="proposition" label="prop:closed" title="Name">…</Theorem>`. The kinds are definition, proposition, theorem, lemma, corollary, example, exercise and algorithm. All share one counter, in source order.
- `<Ref to="prop:closed" />` renders "Proposition 3" as a link. `<Ref to="ex:flt1" bare />` renders just "3", for the solution lists. `<Ref section="computing-divisors" />` links to a heading and renders its text; the section is the heading's id (lower case, spaces → hyphens, punctuation dropped). An unknown, duplicate or colliding label fails the build.
- **Links to another note** use `<Ref note="…">`, which takes `"divisibility"` for a note in the same area, or `"number-theory/divisibility"` for any note:
  - `<Ref note="divisibility" />` links to the page and renders its title.
  - `<Ref note="divisibility" to="prop:closed" />` renders "Proposition 3" with the number from that page. `bare` works too.
  - `<Ref note="divisibility" section="linear-diophantine-equations" />` links to the heading.
  - Children replace the link text: `See <Ref note="divisibility">the divisibility notes</Ref>.`

  The build fails on an unknown note, label or section, and when a published page links to a draft. Headings with math in them can't be linked by `section`, because their ids come from the rendered KaTeX.
- `<Proof>` (or `<Proof title="Proof sketch">`), which ends with ∎.
- `<Solution>`, which is collapsible and closed by default.
- `<AmcRef year={2022} contest="AMC 10A" problem={7} hint="…" />`, which links to the problem on the AoPS wiki.

Conventions from the Divisibility conversion:
- **Lettered lists** ((a), (b), …): wrap a normal Markdown numbered list in `<div class="alpha-list">`, with blank lines inside the div.
- **Tables:** Markdown tables, styled like booktabs.
- **Figures:** `<figure class="figure"><img src={siteUrl('images/<area>/<name>.svg')} … /><figcaption>…</figcaption></figure>`, with `import { url as siteUrl } from '../../../url';` at the top of the file. Don't call the import `url`, because MDX already exports a `url`. The image sits on a cream panel, so black-on-transparent figures also work in dark mode.
- **Euclid Sketchpad diagrams:** see "Euclid Sketchpad diagrams" below.
- **Math in a heading or a Theorem `title`:** use the italic Unicode letter (𝑝, U+1D45D) instead of `$p$`. A Theorem title is plain text, and math in a heading shows up three times in the table of contents.
- **"Answers"/"Solution." paragraphs** after an exercise or example go in `<Solution>`. Each practice problem gets its own `<Solution title="Problem N">`.
- **AMC problems:** the Theorem block holds only the `<AmcRef>`, plus a hint in my own words when the PDF has one. The hint doesn't repeat the problem's numbers.

### Euclid Sketchpad diagrams

Geometry diagrams are drawn in the browser by euclid-sketchpad-js, as static pictures or interactive ones. To add one:

1. Save the diagram from Euclid Sketchpad 3.x as `.json`, next to the TeX note (e.g. `Geometry/01_AreaMethod/diagrams/ceva.json`).
2. Copy it to `src/assets/diagrams/<area>/<note>/`. The site uses this copy, so copy it again after every change to the original. Don't copy diagrams that redraw a competition problem's figure.
3. Put it in the note. No import is needed:

   ```mdx
   <figure class="figure">
     <Diagram name="geometry/area-method/ceva" bounds="-154,-94,154,124" alt="Triangle ABC with D on BC, …" />
   </figure>
   ```

- **`name`:** the path under `src/assets/diagrams/`, without `.json`. An unknown name fails the build.
- **`bounds`:** the visible frame, `minX,minY,maxX,maxY` in diagram units (the coordinates in the `.json`). Take the smallest and largest coordinates of the visible points and add about 24 on each side. This is required because the library's automatic frame ignores labels and cuts them off.
- **`alt`:** a description for screen readers.
- **Size:** 1.2 px per diagram unit (`SCALE` in `Diagram.astro`), smaller on narrow screens. Labels, points and lines keep their pixel size.
- **`interactive`:** add this attribute to let readers drag the visible free points (`<Diagram interactive name=… />`). A line under the picture names those points ("Drag A, B or C.") and has a Reset button. Leave more room in `bounds`, because points can't be dragged out of the frame. Check obtuse and right triangles too, not just the saved position.
- **`-drag` files:** `four-centers/orthocenter-acute-drag.json`, `orthocenter-obtuse-drag.json` and `nine-point-circle-drag.json` exist only on the site. They look the same as the originals in `../CafeEpsilonNotes`, but have extra dashed segments (each vertex to H, each side to the foot on its extension), and the feet in the nine-point one are on the side *lines*. The originals lose lines and points when a drag makes the triangle obtuse. If an original changes, make the same change in its `-drag` file. In any `.json`, parents need smaller ids than their children.
- **Captions:** an optional `<figcaption>` after the `<Diagram>`.
- **Side by side:** put the figures in `<div class="figure-grid">`: two columns, or one on a phone. Don't write "left" or "top row" in the text.

How it works: `src/components/Diagram.astro` inlines the `.json` in a `<euclid-diagram>` element, reserves its space so the text doesn't jump, and loads the library only on pages with a diagram. The cream panel (`.diagram` in `global.css`) keeps the black lines readable in dark mode.

The library is a copy in `src/vendor/euclid-sketchpad-js/`, because it isn't on npm yet. The README there says how to update it.

### Plugins and macros

KaTeX macros are in `src/katex-macros.mjs`. `src/plugins/rehype-math-punctuation.mjs` runs after KaTeX and keeps inline math together with the punctuation touching it, so a line never starts with a stray "," or ".)". It moves that punctuation inside the formula's HTML (Chrome breaks after KaTeX's inline-block boxes whatever `white-space` says), with a hidden copy for screen readers. Numbering and references are handled by `src/plugins/remark-theorems.mjs` (with `note-index.mjs` for links between notes). Every internal URL goes through `url()` in `src/url.ts`, so a base path would be included if one is ever set. The site is served at the root of `cafeepsilon.org`, so there is none now.

## Architecture Notes

Planned layout (see `docs/SPEC.md` for the requirements):

```
astro.config.mjs              # remark-math + rehype-katex, KaTeX macros, site/base for GitHub Pages
src/areas.ts                  # the four areas; adding an area or topic needs no code changes
src/content.config.ts         # "notes" collection: title, area, order, summary
src/content/notes/<area>/NN-<slug>.mdx
src/components/               # Theorem, Proof, Solution (collapsible), AmcRef (AoPS link), Diagram
src/layouts/Base.astro        # header, area navigation, footer with the MAA copyright note
src/pages/index.astro, [area]/index.astro, [area]/[slug].astro
src/assets/diagrams/<area>/<note>/  # Euclid Sketchpad .json files, drawn by <Diagram>
src/vendor/euclid-sketchpad-js/     # the library that draws them (a copy)
public/images/<area>/         # other figures used in the notes
public/                       # favicon.svg, favicon.ico, apple-touch-icon.png, og-image.png
src/assets/                   # brand, areas, icons, textures; optimized by astro:assets (see docs/ASSETS.md)
.github/workflows/deploy.yml  # withastro/action → GitHub Pages
```

Implementation order:
1. ~~Scaffold Astro and the components.~~ Done.
2. ~~Convert the notes by hand, one at a time.~~ Done. Still to do: compare each page with its PDF.
3. ~~Split `euler.tex` into the Fermat and Euler pages.~~ Done.
4. ~~Replace every AMC/AIME problem statement with an `AmcRef` citation.~~ Done for every problem listed in the SPEC.
5. ~~Add the deploy workflow.~~ Done: `.github/workflows/deploy.yml`, deploying on every push to `main`.

Verification:
- `npm run build` finishes with no errors.
- The built HTML contains no `katex-error` classes and no leftover raw `\begin{` or `\ref{` text.
- Every AoPS link returns HTTP 200.
- Each page has been compared side by side with its PDF.
- Every mention of another note, section or chapter is a working link (see SPEC, "Note content model"). Search each page for "see", "notes", "section" and "chapter" to catch prose references that aren't links.

## Known Issues / Gaps

- **Image prompts:** never name an object you don't want in the picture, even as context. "A lamp just off the edge" drew a lamp, and "an illustration for a card" drew a card-shaped rectangle; negative prompts didn't stop either. `docs/ASSET_PROMPTS.md` §3.6 has the working dark prompts.
- **Domain:** `cafeepsilon.org`, registered at Cloudflare Registrar (DNS on Cloudflare). `public/CNAME` tells GitHub Pages to use it, and `site` in `astro.config.mjs` is `https://cafeepsilon.org`.
- **One KaTeX version:** `package.json` has `"overrides": { "katex": "$katex" }`. Without it, rehype-katex renders with its own KaTeX 0.16 while the page loads the 0.19 CSS, and overlaid symbols such as `\neq` come out as "/ =". If you upgrade KaTeX or rehype-katex, check that `npm ls katex` still shows a single version.
- **Astro 7's default Markdown processor ignores remark and rehype plugins.** `astro.config.mjs` therefore uses `unified()` from `@astrojs/markdown-remark`. Keep this in mind when upgrading Astro.
- **AoPS links not checked:** AoPS returns HTTP 403 to `curl`, so "every AoPS link returns 200" has to be checked in a browser.
- **Cross-note `<Ref>` in `npm run dev`:** a page doesn't re-render when the note it links to changes, so its numbers can be stale until the page is edited or the server restarts. Production builds are always correct. The index of notes is built by `src/plugins/note-index.mjs`, which numbers each file with the same code as the page itself.
- **AmcRef hints are plain text,** so they can't contain math. If a hint needs math, change the hint to children.
- **Dragging needs a mouse, touch or pen:** the library has no keyboard control for the points. The Reset button works from the keyboard.
- **Diagrams need JavaScript:** without it, the panel is empty. euclid-sketchpad-js has been checked in Chrome only.
- **Area blurbs** in `src/areas.ts` are placeholder wording.
- **Live at https://cafeepsilon.org** since 2026-11-29. The repo `github.com/cartowong/cafe-epsilon` is public, so everything committed is published. Commits use `6070356+cartowong@users.noreply.github.com`.
  - **Pages:** Source is "GitHub Actions", with custom domain `cafeepsilon.org` and Enforce HTTPS on. Every push to `main` deploys.
  - **Cloudflare DNS:** set to DNS only (grey cloud; the orange proxy blocks GitHub's certificate).
    - A records for `@`: 185.199.108.153, .109.153, .110.153 and .111.153.
    - AAAA records for `@`: 2606:50c0:8000::153 to 8003::153.
    - CNAME `www` → `cartowong.github.io`.
  - **If the HTTPS certificate is ever stuck** (no certificate an hour after DNS resolves), remove the custom domain in Settings → Pages and add it back. That triggered the certificate request at launch.
