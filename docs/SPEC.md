# Café Epsilon — Application Specification

## Purpose

A static website of learning notes for the AMC competitions and mathematical olympiads in general.

- **Site header:** "Café Epsilon", with the subtitle "Notes for Math Olympiads"
- **Look and feel:** like studying in a café: warm, calm and uncluttered
- **Areas:** Geometry, Number Theory, Algebra, Combinatorics, in this order on the home page and in the header (set in `src/areas.ts`). An area with no published notes shows "Coming soon". Number Theory had content at launch; Geometry opened with Area Method.

## Content

### Number Theory topics (in order)

| # | Topic | Source LaTeX note | URL |
|---|-------|-------------------|-----|
| 1 | Divisibility | `NumberTheory/01_Divisibility/divisibility.tex` (+ figure `resources/linearDiophantine.svg`) | `/number-theory/divisibility/` |
| 2 | Congruence | `NumberTheory/02_Congruence/congruence.tex` | `/number-theory/congruence/` |
| 3 | Fermat's Little Theorem | `NumberTheory/03_Euler/euler.tex`, first part | `/number-theory/fermat-little-theorem/` |
| 4 | Euler's Theorem | `NumberTheory/03_Euler/euler.tex`, second part | `/number-theory/euler-theorem/` |

The source notes live outside this repository, in the sibling project `../CafeEpsilonNotes`; the source paths in these tables are relative to it. The PDFs compiled from them are the reference for checking each converted page.

**Splitting `euler.tex`:**
- **Fermat's Little Theorem page:** Complete and Reduced Residue Systems, Multiplicative Order, Fermat's Little Theorem.
- **Euler's Theorem page:** Euler's Phi Function, Euler's Theorem, Application: Repeating Decimals, Last Two Digits and the CRT, Power Towers.
- **Practice problems and solutions:** each goes to the page whose material it uses.
- **References that cross the split:** become links between the two pages.

### Geometry topics (in order)

| # | Topic | Source LaTeX note | URL |
|---|-------|-------------------|-----|
| 1 | Area Method | `Geometry/01_AreaMethod/areaMethod.tex` (+ `diagrams/*.json`) | `/geometry/area-method/` |
| 2 | Four Centers of a Triangle | `Geometry/02_FourCenters/fourCenters.tex` (+ `diagrams/*.json`) | `/geometry/four-centers/` |

### Note content model

- Theorem-like blocks: definition, proposition, theorem, lemma, corollary, example, exercise, algorithm. They share one counter per page, so numbering matches the PDFs.
- Proofs end with ∎. Solutions are collapsible and closed by default.
- `\label`/`\ref` cross-references become anchor links.
- **Every reference to another note, section or chapter is a hyperlink.** This includes plain prose such as "See the divisibility notes" or "as in the section on linear Diophantine equations", not just `\ref`s. The link goes to the most specific target: the heading's anchor (`/number-theory/divisibility/#linear-diophantine-equations`) when a section is meant, the numbered block's anchor when a result is meant (e.g. "Proposition 3 of the divisibility notes"), and otherwise the page itself. A reference to a note that isn't on the site yet stays plain text until that note exists.
- LaTeX macros (`\bbZ`, `\bbN`, `\divides`, `\vp`, `\lcm`, `\ord`, …) become KaTeX macros, defined in one shared place.

### Copyright policy for competition problems

AMC/AIME problem statements are © Mathematical Association of America and are **not reproduced**.

- Each problem appears as a citation with the full contest name, e.g. "2022 AMC 10A, Problem 7". The citation links to the problem's AoPS wiki page, following the pattern `https://artofproblemsolving.com/wiki/index.php/2022_AMC_10A_Problems/Problem_7`.
- A citation may have a one-line hint in the author's own words.
- Solutions must not restate the problem setup in full.
- A problem's own figure is not redrawn either.
- Problems the author wrote are shown in full.
- The site footer says: "AMC problems © Mathematical Association of America; linked, not reproduced."

Known competition problems in the source notes:
- **Divisibility:** 2025 AMC 10A #17 (exercise); 2001 AMC 10 #12 (example); 2022 AMC 10A #7 (example); 2023 AMC 10A #12, 2019 AMC 10A #11, 2005 AMC 12B #21, 2020 AMC 10A #15 (practice).
- **Congruence:** 2017 AMC 10B #23 / AMC 12B #19 (practice problem 4).
- **Euler:** 2011 AMC 8 #22; 2008 AMC 10A #24 / AMC 12A #15; 1983 AIME #6 (practice).
- **Area Method:** 2005 AMC 10A #25, 2016 AMC 12A #12, 2006 AMC 10B #23 (exercises); 2004 AMC 10B #18, 2013 AMC 10B #16, 1980 AHSME #21, 2019 AMC 8 #24, 2018 AMC 10A #24, 1985 AIME #6 (practice).
- **Four Centers:** 2004 AMC 10B #22, 2020 AMC 10A #12, 2012 AMC 12A #18, 2019 AMC 10A #21, 2018 AMC 12B #13 (practice).

## Design

- **Look ("Window Seat"):** a bright Nordic café: oat and linen background, white rounded panels, soft shadows, a floating pill-shaped header. Light and dark mode.
- **Typography:** Literata (serif) for reading, Nunito (rounded sans) for headings and the interface. Note pages have a wide column, about 85 characters a line; other pages about 70.
- **Theorem-like blocks:** tinted rounded panels with a coloured left edge: matcha for definitions, honey for results, and a neutral stone shade for examples and exercises.
- **Note pages:** a sticky table of contents built from the headings, and previous/next links between topics.
- **Home page:** four area cards. **Area page:** the list of its topics.

## Technology

- **Site:** Astro static site with MDX content and KaTeX math (remark-math + rehype-katex).
- **Geometry diagrams:** Euclid Sketchpad `.json` files, inlined in the page and drawn in the browser as SVG by euclid-sketchpad-js (the `<euclid-diagram>` element). A diagram is a static picture unless it is marked `interactive`; then readers can drag its free points, and a Reset button puts them back. The script loads only on pages that have a diagram. Each diagram has a text description for screen readers. Other figures are SVG images.
- **Hosting:** GitHub Pages, deployed by GitHub Actions on every push to `main`, served at the custom domain `cafeepsilon.org` (root path, no base path).
