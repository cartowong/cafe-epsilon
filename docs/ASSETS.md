# Café Epsilon — Image Assets

The images, icons and other visual assets the site needs, with their sizes and formats. They are made by a separate design agent before the site is built. The look follows `docs/SPEC.md`: warm, calm and uncluttered, with light and dark mode.

Keep the set small. A café study site looks better with a few well-made images than with many.

## How to deliver the files

- **Photos and illustrations:** large PNG masters (or high-quality JPG for photos), stored in `src/assets/`. Astro's `<Image>`/`<Picture>` makes the WebP/AVIF versions at each size, so don't hand-make WebP files.
- **Icons, logo and ornaments:** SVG. Most image AIs only make raster images, so either use an agent that writes SVG code, or make a 1024×1024 PNG and vectorize it. Icons use `stroke="currentColor"` so they change colour in dark mode by themselves.
- **Dark mode:** anything with a background colour needs a light and a dark version. Single-colour SVG icons don't.

## 1. Brand identity (required)

| Asset | Size | Format | Notes |
|---|---|---|---|
| Logo mark | 24×24 viewBox, scalable | SVG | Idea: a coffee cup whose steam curls into an **ε**. Must still read at 16 px. |
| Wordmark | about 5:1 ratio | SVG | "Café Epsilon" in a serif, with the mark on the left. Text turned into outlines so it doesn't depend on a font. |
| Favicon | scalable | SVG | Just the mark. May include a `prefers-color-scheme` media query. |
| Favicon fallback | 32×32 (plus 16×16) | ICO or PNG | For older browsers. |
| Apple touch icon | 180×180 | PNG | Solid background with no transparency, about 10% padding. |
| PWA / Android icons | 192×192 and 512×512 | PNG | Optional; add a 512 "maskable" version with a large safe area. |

## 2. Header banner on the home page (recommended)

| Asset | Size | Format | Notes |
|---|---|---|---|
| Hero banner, light | 2400×800 (3:1) | PNG master (or JPG for a photo) | Shown about 1200 px wide, so this covers 2× screens. Generated at 2432×832 (MiniMax H3) and centre-cropped. A smaller 3:1 master, down to about 1792×597, is also fine for this soft scene; don't upscale. |
| Hero banner, dark | Same as light | PNG/JPG | The same scene at evening: lamp-lit, deeper browns. |
| Mobile hero, light and dark (optional) | 1216×896 (about 4:3) | PNG/JPG | Only needed if the wide crop loses its subject on phones. Generated at this size with MiniMax H3 and used uncropped. Without it, a 4:3 crop from the right side of the wide hero (about 1067×800) also works. |

Brief: a café table seen from above or at a slight angle, with a cup, a notebook showing faint geometry or number scribbles, a pencil and soft window light. Leave a **calm, empty area on the left 40%** for the "Café Epsilon / Notes for AMC & Olympiads" title. Keep it low in contrast and slightly muted, so the title stays readable. Only the home page uses it; note pages keep a small text header.

## 3. Area cards (four cards on the home page)

| Asset | Size | Format | Notes |
|---|---|---|---|
| Area illustration × 4 | 1200×750 (16:10) | PNG, or SVG if flat | One each for Algebra, Combinatorics, Geometry and Number Theory. Shown about 400–600 px wide. |
| *or* area icon × 4 | 48×48 viewBox | SVG | A cheaper option, and it suits the "uncluttered" goal better. |

Motif ideas that fit the café theme:

- **Algebra:** a balance scale, or *x* on a sugar cube.
- **Combinatorics:** a stack of cups or pastries in a pattern.
- **Geometry:** a compass, or circles from cup rings.
- **Number Theory:** coffee beans in groups showing divisibility, or a clock face for modular arithmetic.

No separate "Coming soon" images are needed. A CSS greyscale filter with lower opacity does the job.

## 4. UI icon set (one consistent style)

Spec for all of them: **24×24 viewBox, 1.5 px stroke, round caps and joins, no fill, `currentColor`**, slightly hand-drawn in feel but clean.

| Icon | Used for |
|---|---|
| Definition (open book) | Definition blocks |
| Theorem / proposition (star or seal) | Result blocks |
| Lemma / corollary (small seal, or a variant) | Result blocks |
| Example (lightbulb) | Example blocks |
| Exercise (pencil) | Exercise blocks |
| Algorithm (numbered steps) | Algorithm blocks |
| Solution toggle (chevron) | Opening and closing solutions |
| Hint (coffee bean or small lamp) | One-line hints on AMC citations |
| External link (arrow out of box) | AoPS links |
| Sun / moon | Light/dark toggle |
| Previous / next (arrows) | Links between topics |
| Table of contents (list) | The sticky TOC on mobile |

## 5. Background and texture (optional, use lightly)

| Asset | Size | Format | Notes |
|---|---|---|---|
| Paper texture, light | 512×512, **seamless tile** | PNG master → WebP | Cream paper grain at very low contrast (about 3–5%). Under 50 KB. |
| Paper texture, dark | 512×512, seamless | PNG → WebP | A dark roast tone with faint grain. |

**Done in code** instead of with an image model: an SVG `feTurbulence` noise filter, inlined as the `--grain` data URI in `src/styles/global.css`. It tiles with no seams, is about 1 KB, and each theme sets its own colour. No PNG files are needed.

Use it only on the page background, never behind the 70-character text column. That column is a flat colour, because heavy backgrounds behind math text make it harder to read.

## 6. Social sharing and small extras

| Asset | Size | Format | Notes |
|---|---|---|---|
| Open Graph / social card | 1200×630 | PNG or JPG | The logo, title and subtitle on a crop of the hero. This is the preview shown when the link is shared. |
| Section divider ornament | about 120×24 | SVG | A small flourish such as a bean, ε or dots, placed between major sections. |
| 404 illustration (optional) | 800×600 | PNG/SVG | An empty cup with "This page has been drunk." |

## Style brief for the designer

Give this with every request so the images look like one set:

> Warm, quiet café; morning light; hand-drawn but precise, like a careful notebook sketch. Palette: cream `#F6F0E4`, latte `#D9BFA0`, caramel `#B07A4A`, espresso `#3A2A20`, with one cool accent such as sage `#7A9A86` or slate blue `#5B7590`. No neon, no hard shadows, no busy patterns, no text in the image unless asked. It must still look good when muted.

The coloured left borders on the theorem blocks come from the same palette: sage for definitions, caramel for results and latte-grey for examples and exercises. That way the icons and the blocks match.

## Where the files go

```
public/favicon.svg, favicon.ico, apple-touch-icon.png, og-image.png
src/assets/brand/      logo-mark.svg, wordmark.svg, hero-light.png, hero-dark.png, hero-mobile-light.png, hero-mobile-dark.png
src/assets/areas/      algebra.png, algebra-dark.png, … (light and dark per area), plus the area icons algebra.svg, …
src/assets/icons/      definition.svg, theorem.svg, … (or inline them as Astro components)
src/assets/textures/   paper-light.png, paper-dark.png
```

## What to make first

1. The logo mark and favicon set (section 1).
2. The UI icon set (section 4).
3. The rest (hero, area images, textures, social card) is polish and can come later.

The site looks finished with just the first two and a good colour palette.
