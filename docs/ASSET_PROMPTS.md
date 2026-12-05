# Café Epsilon — Image Generation Prompts

Prompts for the design agent, one per asset listed in `docs/ASSETS.md`. Each large image has its own prompt. Small icons are grouped into one prompt per set so their style matches.

Every prompt is self-contained and can be pasted on its own. The shared style is repeated inside each one.

## Tips

- **Make the reference image first.** Generate the light hero (prompt 2.1) and the Number Theory illustration (3.4) first. When you're happy with them, attach them as style references to every later prompt.
- **Keep text out of raster images.** Image models often draw words from the prompt into the picture, misspelled (a hero came back with "Cafe Epsliioin" and "1216 896" on it). So the raster prompts never name the site or give a pixel size, and each ends with a "No text" line. **Set the size in the tool's size setting, not in the prompt.** The site adds all titles in HTML; the social card's text is added afterwards (see 6.1).
- **SVG prompts are for an agent that writes SVG code.** If your tool only makes raster images, generate at 1024×1024 on a plain white background and vectorize the result.
- **Export at the exact size.** If the tool can't produce a size, generate at the closest supported size that is at least as wide in aspect ratio, then crop. Put a line in the prompt saying which edges will be cropped. Don't upscale with an AI model: these scenes are meant to be soft, and the site doesn't need more than about 1.5× the display size.
- **Hero size:** set MiniMax H3 to 2432×832, then cut the centre 2400×800 (16 px off each edge). That is exactly 3:1 and needs no resizing. The 2.1 and 2.2 prompts are written for this.
- **Qwen-Image (local) fallback:** it offers 1792×896 at most for wide images. Set the tool to 1792×896, replace the "A thin strip … will be trimmed" sentence in the prompt with "Keep the cup, notebook and pencil in the middle horizontal band, with nothing important in the top and bottom sixth", and crop to 1792×597.

## Shared palette

| Name | Hex | Use |
|---|---|---|
| Cream | `#F6F0E4` | Light background |
| Latte | `#D9BFA0` | Soft fills, neutral blocks |
| Caramel | `#B07A4A` | Warm accent, results |
| Espresso | `#3A2A20` | Lines, dark text, dark background |
| Sage | `#7A9A86` | Cool accent, definitions |
| Slate blue | `#5B7590` | Optional second cool accent |

---

## 1. Brand identity

### 1.1 Logo mark, wordmark and favicon (SVG set, one prompt)

```
Design a small brand identity for "Café Epsilon", a website of mathematics competition notes (AMC and olympiads). The mood is a warm, quiet café where someone studies: calm, careful and a little hand-drawn, never cute or cartoonish.

Produce clean, hand-written SVG code for these files:

1. logo-mark.svg — viewBox="0 0 24 24". A simple coffee cup in side view, with a single wisp of steam rising from it that curls into a lowercase Greek epsilon (ε). Line art only: stroke="currentColor", stroke-width 1.5, stroke-linecap and stroke-linejoin "round", fill="none". At most 4 paths. It must stay recognisable at 16×16 px, so avoid fine detail.

2. logo-mark-color.svg — the same drawing in colour: cup outline in espresso #3A2A20, steam/epsilon in caramel #B07A4A, on a transparent background.

3. wordmark.svg — the colour logo mark on the left, then the words "Café Epsilon" in an elegant, readable serif (in the spirit of EB Garamond or Libre Caslon), in espresso #3A2A20. Convert the text to outlined paths so no font is needed. Overall aspect ratio about 5:1, with the mark's height matching the capital letters' height plus a little.

4. wordmark-dark.svg — the same wordmark for dark backgrounds: cup and text in cream #F6F0E4, steam in latte #D9BFA0.

5. favicon.svg — viewBox="0 0 32 32". The logo mark, slightly bolder (stroke-width 2.25), centred, in espresso #3A2A20. Include an embedded <style> with @media (prefers-color-scheme: dark) that changes the stroke to cream #F6F0E4.

Keep the SVG minimal: no <text> elements, no raster images, no filters, no metadata, no gradients.
```

### 1.2 Raster app icons (from the logo mark)

These are exports of 1.1, not new designs. If the agent can't export, use this prompt:

```
Using the attached Café Epsilon logo mark (a coffee cup whose steam curls into a Greek epsilon ε), create square app icons on a solid cream #F6F0E4 background, with the mark drawn in espresso #3A2A20 and the steam in caramel #B07A4A. The mark fills the centre with about 12% padding on each side. No transparency, no shadow, no text, no rounded corners (the operating system rounds them).

Export as PNG:
- apple-touch-icon.png — 180×180
- icon-192.png — 192×192
- icon-512.png — 512×512
- icon-512-maskable.png — 512×512, with the mark shrunk to fit inside the central 60% circle (safe zone), background filling the whole square
- favicon-32.png — 32×32 and favicon-16.png — 16×16, with a transparent background and a slightly bolder line so it stays legible
```

---

## 2. Home page hero banner

### 2.1 Hero, light (generate 2432×832, crop to 2400×800)

```
A wide, calm banner illustration for a mathematics study website. Aspect ratio about 3:1. A thin strip (about 2%) will be trimmed from every edge, so keep every object clear of the edges.

Scene: a wooden café table in soft morning light from a window on the right. Seen from slightly above. On the right two-thirds of the image: a ceramic cup of latte on a saucer with a faint wisp of steam, an open notebook with faint pencil sketches of a circle, a triangle and a few faint pencil scribbles that only suggest math, with no readable digits or letters, a pencil, and a couple of coffee beans. The left 40% of the image is quiet and nearly empty: soft table surface and gentle light only.

Style: hand-drawn illustration with fine ink lines and soft watercolour or gouache washes, like a careful sketch in a notebook. Muted, warm and low in contrast. Palette: cream #F6F0E4, latte #D9BFA0, caramel #B07A4A, espresso #3A2A20, with small touches of sage #7A9A86. Soft shadows only.

No text anywhere in the image: no words, letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: any readable text or letters, logos, people, hands, neon colours, hard shadows, strong vignettes, busy patterns, photorealism, high saturation.
```

### 2.2 Hero, dark (generate 2432×832, crop to 2400×800)

```
A wide, calm banner illustration for a mathematics study website, for the site's dark mode. Aspect ratio about 3:1. A thin strip (about 2%) will be trimmed from every edge, so keep every object clear of the edges.

Same composition as the attached light version: a wooden café table seen from slightly above, with a cup of coffee and a faint wisp of steam, an open notebook with faint pencil sketches of a circle, a triangle and a few faint scribbles (no readable digits or letters), a pencil and a couple of coffee beans, all on the right two-thirds. The left 40% stays quiet and nearly empty.

The time is now evening: the room is dim, lit by a small warm lamp just off the right edge, which casts a soft golden pool of light on the notebook. The rest of the scene falls into deep roasted browns.

Style: hand-drawn illustration with fine ink lines and soft gouache washes, muted and low in contrast. Palette: dark espresso #2A1F18 to #3A2A20 for most of the image, caramel #B07A4A and latte #D9BFA0 for the warm light, with a faint cool sage #7A9A86 in the shadows. The left 40% stays very dark and even, no lighter than #3A2A20.

No text anywhere in the image: no words, letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: any readable text, logos, people, hands, pure black, neon, hard shadows, photorealism, high saturation.
```

### 2.3 Hero, mobile, light (generate 1216×896, no crop; optional)

Use MiniMax H3 at 1216×896. That's close enough to 4:3 that the image is used as it is, and the site keeps its own ratio. Save it as `src/assets/brand/hero-mobile-light.png`. If you make it, make the dark version (2.4) too.

If you skip 2.3 and 2.4, a 4:3 crop from the right-hand side of each wide banner (about 1067×800) also works, as long as it leaves room for a title above the objects.

```
A calm illustration for the mobile version of a mathematics study website. Aspect ratio about 4:3. Match the style of the attached wide banner exactly.

Scene: a close view of the same café table in soft morning light: a cup of latte with a faint wisp of steam, the edge of an open notebook with faint pencil sketches of a circle and a few faint scribbles (no readable digits or letters), a pencil. The objects sit in the lower half of the image; the upper 45% is quiet, soft, empty background.

Style: hand-drawn ink lines with soft watercolour or gouache washes, muted and low in contrast. Palette: cream #F6F0E4, latte #D9BFA0, caramel #B07A4A, espresso #3A2A20, small touches of sage #7A9A86.

No text anywhere in the image: no words, letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: readable text, logos, people, hands, neon colours, hard shadows, photorealism, high saturation.
```

### 2.4 Hero, mobile, dark (generate 1216×896, no crop; optional)

Use MiniMax H3 at 1216×896, and attach two references: the light mobile image (2.3) for the composition, and the dark wide banner (2.2) for the lighting. If the tool has a reference-strength setting, keep it moderate: following the light image too closely gives a recoloured daytime scene with a blotchy wall. Save it as `src/assets/brand/hero-mobile-dark.png`.

```
A calm illustration for the mobile version of a mathematics study website, for the site's dark mode. Aspect ratio about 4:3. Same composition as the attached light mobile image, and the same evening lighting and style as the attached dark wide banner.

Scene: a close view of the same café table: a cup of coffee with a faint wisp of steam, the edge of an open notebook with faint pencil sketches of a circle and a few faint scribbles (no readable digits or letters), a pencil. The objects sit in the lower half of the image; the upper 45% is quiet, dark, soft, empty background.

The time is evening: the room is dim, lit by a small warm lamp just off the upper right edge, which casts a soft golden pool of light on the cup and notebook. The rest of the scene falls into deep roasted browns.

The wall in the upper half is a plain, smooth, flat dark brown with no texture, speckles, stains or glow. The lamplight falls only on the cup and notebook.

Style: hand-drawn illustration with fine ink lines and soft gouache washes, muted and low in contrast. Palette: dark espresso #2A1F18 to #3A2A20 for most of the image, caramel #B07A4A and latte #D9BFA0 for the warm light, with a faint cool sage #7A9A86 in the shadows. The upper 45% stays very dark and even, no lighter than #3A2A20.

No text anywhere in the image: no words, letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: any readable text, logos, people, hands, pure black, neon, hard shadows, photorealism, high saturation.
```

---

## 3. Area card illustrations (1200×750 each)

All four share this style. Generate 3.4 first and attach it as a reference for the other three.

### 3.1 Algebra

```
A small, calm illustration for a card about algebra on a mathematics study website. One of a set of four matching cards. Aspect ratio 16:10.

Subject: a small brass kitchen balance scale on a café table, balanced level. On one pan sits a sugar cube with a lowercase italic letter "x" drawn on it in pencil; on the other pan sit three small sugar cubes. A cup of coffee is just visible at the edge.

Composition: one clear subject, centred slightly low, with generous empty space around it. Plain soft cream background #F6F0E4 that fades out softly at the edges.

Style: hand-drawn illustration with fine espresso-brown ink lines and soft watercolour washes, like a careful notebook sketch. Muted and warm. Palette: cream #F6F0E4, latte #D9BFA0, caramel #B07A4A, espresso #3A2A20, with a touch of sage #7A9A86.

No text anywhere in the image except the single pencil letter x on the sugar cube: no words, other letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: any text other than the single letter x, logos, people, neon colours, hard shadows, photorealism, clutter.
```

### 3.2 Combinatorics

```
A small, calm illustration for a card about combinatorics on a mathematics study website. One of a set of four matching cards. Aspect ratio 16:10. Match the style of the attached reference exactly.

Subject: a neat triangular stack of small espresso cups on a café counter, arranged like Pascal's triangle (one cup on top, then two, then three, then four). Beside it, a small plate with three different pastries in a row (a croissant, a macaron and a madeleine), suggesting arrangements.

Composition: one clear subject, centred slightly low, with generous empty space around it. Plain soft cream background #F6F0E4 that fades out softly at the edges.

Style: hand-drawn illustration with fine espresso-brown ink lines and soft watercolour washes, like a careful notebook sketch. Muted and warm. Palette: cream #F6F0E4, latte #D9BFA0, caramel #B07A4A, espresso #3A2A20, with a touch of sage #7A9A86.

No text anywhere in the image: no words, letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: any text or numbers, logos, people, neon colours, hard shadows, photorealism, clutter.
```

### 3.3 Geometry

```
A small, calm illustration for a card about geometry on a mathematics study website. One of a set of four matching cards. Aspect ratio 16:10. Match the style of the attached reference exactly.

Subject: seen from directly above, a sheet of paper on a café table with a drawing compass lying across it. Two overlapping faint coffee-cup rings on the paper form perfect circles, and a pencil line joins their centres and their two crossing points, making a neat construction. A coffee cup sits at one edge, partly out of frame.

Composition: one clear subject, centred, with generous empty space around it. Plain soft cream background #F6F0E4 that fades out softly at the edges.

Style: hand-drawn illustration with fine espresso-brown ink lines and soft watercolour washes, like a careful notebook sketch. Muted and warm. Palette: cream #F6F0E4, latte #D9BFA0, caramel #B07A4A, espresso #3A2A20, with a touch of sage #7A9A86.

No text anywhere in the image: no words, letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: any text or numbers, logos, people, neon colours, hard shadows, photorealism, clutter.
```

### 3.4 Number Theory

```
A small, calm illustration for a card about number theory on a mathematics study website. One of a set of four matching cards. Aspect ratio 16:10.

Subject: on a café table, twelve roasted coffee beans laid out in a neat 3 × 4 grid, and next to them a small round wall-clock face (with tick marks only, no numerals) lying flat, suggesting modular arithmetic. A cup of coffee is just visible at the edge.

Composition: one clear subject, centred slightly low, with generous empty space around it. Plain soft cream background #F6F0E4 that fades out softly at the edges.

Style: hand-drawn illustration with fine espresso-brown ink lines and soft watercolour washes, like a careful notebook sketch. Muted and warm. Palette: cream #F6F0E4, latte #D9BFA0, caramel #B07A4A, espresso #3A2A20, with a touch of sage #7A9A86.

No text anywhere in the image: no words, letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: any text or numerals, logos, people, neon colours, hard shadows, photorealism, clutter.
```

### 3.5 Area icons (SVG set; the alternative to 3.1–3.4)

Use this instead of the four illustrations if you prefer a simpler home page.

```
Design a matching set of four line icons for the subject areas of a mathematics study website called Café Epsilon. The mood is a warm, quiet café: calm and slightly hand-drawn in feel, but clean and precise.

Write clean SVG code for each file. Every icon: viewBox="0 0 48 48", stroke="currentColor", stroke-width 2, stroke-linecap and stroke-linejoin "round", fill="none", at most 6 paths, about 4 px of padding inside the viewBox, the same visual weight and optical size as the others.

1. algebra.svg — a small balance scale, level, with a cube marked with an italic x on one pan (draw the x as two short strokes, not as text).
2. combinatorics.svg — three small cups stacked in a triangle (two on the bottom, one on top).
3. geometry.svg — a drawing compass with a circle arc drawn beside it.
4. number-theory.svg — a clock face with four tick marks and one hand, next to three coffee beans in a row.

No <text> elements, no fills, no gradients, no metadata.
```

### 3.6 Area illustrations, dark (same size as the light ones)

The same four scenes at evening, for dark mode, like the dark hero (2.2). Generate each at the same size as its light version (1216×768) and save it as `src/assets/areas/<area>-dark.png`.

In Draw Things:
- **Start from the light image** if you can (image-to-image, strength about 0.6–0.75). That keeps the composition the same, so the light and dark cards match. Without it, the prompt alone still describes the full scene.
- **Put the "Avoid:" line in the negative prompt**, without the word "Avoid:", and leave it out of the main prompt.
- **Never name an object you don't want drawn.** The model draws whatever the main prompt names, even as context, and a negative prompt can't outweigh it. Naming a lamp "just off the edge" added a lamp; calling the image "an illustration for a card" that "blends into a dark card" painted a card-shaped rectangle in the middle. So these prompts describe only the scene and its light.
- **If the negative prompt seems to do nothing,** check the Text Guidance (CFG) setting. Some models, such as FLUX, run at a guidance of about 1, where the negative prompt has no effect.

#### 3.6.1 Algebra, dark

```
A calm, hand-drawn evening scene on a café table, seen in dim, warm light. Wide format, 16:10.

Subject: a small brass kitchen balance scale on a dark wooden café table, balanced level. On one pan sits a sugar cube with a lowercase italic letter "x" drawn on it in pencil; on the other pan sit three small sugar cubes. A cup of coffee stands beside it.

The time is evening and the café is dim. A soft, warm, golden pool of light falls on the scale from above and fades gradually into darkness in every direction, with no visible edge. The light comes from somewhere outside the picture: no light source of any kind is shown. Everything else falls into deep roasted browns.

Composition: the whole picture is one continuous scene that fills the frame from edge to edge. The dark tabletop runs off every edge of the picture. The subject sits in the middle, slightly low, with plenty of dark, empty table around it. Away from the light, the table fades into a deep, even, dark espresso #282621.

Style: hand-drawn illustration with fine ink lines and soft gouache washes, like a careful notebook sketch, muted and low in contrast. Palette: dark espresso #282621 to #3A2A20 for most of the picture, caramel #B07A4A and latte #D9BFA0 for the warm light, with a faint cool sage #7A9A86 in the shadows.

No text anywhere in the picture except the single pencil letter x on the sugar cube: no words, other letters, numbers, titles, captions, labels, signatures or watermarks.

Avoid: any text other than the single letter x, card, frame, border, panel, inset, picture within a picture, rectangular lit area, hard-edged frame, lamp, desk lamp, lampshade, light bulb, candle, window, logos, people, hands, pure black, white or cream backgrounds, neon, hard shadows, photorealism, high saturation, clutter.
```

#### 3.6.2 Combinatorics, dark

```
A calm, hand-drawn evening scene on a café table, seen in dim, warm light. Wide format, 16:10.

Subject: a neat triangular stack of small espresso cups on a dark wooden café counter, arranged like Pascal's triangle (one cup on top, then two, then three, then four). Beside it, a small plate with three different pastries in a row (a croissant, a macaron and a madeleine).

The time is evening and the café is dim. A soft, warm, golden pool of light falls on the cups and pastries from above and fades gradually into darkness in every direction, with no visible edge. The light comes from somewhere outside the picture: no light source of any kind is shown. Everything else falls into deep roasted browns.

Composition: the whole picture is one continuous scene that fills the frame from edge to edge. The dark tabletop runs off every edge of the picture. The subject sits in the middle, slightly low, with plenty of dark, empty table around it. Away from the light, the table fades into a deep, even, dark espresso #282621.

Style: hand-drawn illustration with fine ink lines and soft gouache washes, like a careful notebook sketch, muted and low in contrast. Palette: dark espresso #282621 to #3A2A20 for most of the picture, caramel #B07A4A and latte #D9BFA0 for the warm light, with a faint cool sage #7A9A86 in the shadows.

No text anywhere in the picture: no words, letters, numbers, titles, captions, labels, signatures or watermarks.

Avoid: any text or numbers, card, frame, border, panel, inset, picture within a picture, rectangular lit area, hard-edged frame, lamp, desk lamp, lampshade, light bulb, candle, window, logos, people, hands, pure black, white or cream backgrounds, neon, hard shadows, photorealism, high saturation, clutter.
```

#### 3.6.3 Geometry, dark

```
A calm, hand-drawn evening scene on a café table, seen in dim, warm light. Wide format, 16:10.

Subject: seen from directly above, a dark wooden café table with a sheet of paper lying on it and a drawing compass across the paper. Two overlapping faint coffee-cup rings on the paper form perfect circles, and a pencil line joins their centres and their two crossing points. A coffee cup stands near the paper.

The time is evening and the café is dim. A soft, warm, golden pool of light falls on the paper and compass from above and fades gradually into darkness in every direction, with no visible edge. The light comes from somewhere outside the picture: no light source of any kind is shown. Everything else falls into deep roasted browns.

Composition: the whole picture is one continuous scene that fills the frame from edge to edge. The dark tabletop runs off every edge of the picture. The subject sits in the middle, with plenty of dark, empty table around it. Away from the light, the table fades into a deep, even, dark espresso #282621.

Style: hand-drawn illustration with fine ink lines and soft gouache washes, like a careful notebook sketch, muted and low in contrast. Palette: dark espresso #282621 to #3A2A20 for most of the picture, caramel #B07A4A and latte #D9BFA0 for the warm light, with a faint cool sage #7A9A86 in the shadows.

No text anywhere in the picture: no words, letters, numbers, titles, captions, labels, signatures or watermarks.

Avoid: any text or numbers, card, frame, border, panel, inset, picture within a picture, rectangular lit area, hard-edged frame, lamp, desk lamp, lampshade, light bulb, candle, window, logos, people, hands, pure black, white or cream backgrounds, neon, hard shadows, photorealism, high saturation, clutter.
```

#### 3.6.4 Number Theory, dark

```
A calm, hand-drawn evening scene on a café table, seen in dim, warm light. Wide format, 16:10.

Subject: on a dark wooden café table, twelve roasted coffee beans laid out in a neat 3 × 4 grid, and next to them a small round clock face (with tick marks only, no numerals) lying flat. A cup of coffee stands nearby.

The time is evening and the café is dim. A soft, warm, golden pool of light falls on the beans and clock from above and fades gradually into darkness in every direction, with no visible edge. The light comes from somewhere outside the picture: no light source of any kind is shown. Everything else falls into deep roasted browns.

Composition: the whole picture is one continuous scene that fills the frame from edge to edge. The dark tabletop runs off every edge of the picture. The subject sits in the middle, slightly low, with plenty of dark, empty table around it. Away from the light, the table fades into a deep, even, dark espresso #282621.

Style: hand-drawn illustration with fine ink lines and soft gouache washes, like a careful notebook sketch, muted and low in contrast. Palette: dark espresso #282621 to #3A2A20 for most of the picture, caramel #B07A4A and latte #D9BFA0 for the warm light, with a faint cool sage #7A9A86 in the shadows.

No text anywhere in the picture: no words, letters, numbers, titles, captions, labels, signatures or watermarks.

Avoid: any text or numbers, card, frame, border, panel, inset, picture within a picture, rectangular lit area, hard-edged frame, lamp, desk lamp, lampshade, light bulb, candle, window, logos, people, hands, pure black, white or cream backgrounds, neon, hard shadows, photorealism, high saturation, clutter.
```

---

## 4. UI icon set (SVG set, one prompt)

```
Design a matching set of small user-interface line icons for a mathematics study website called Café Epsilon. The mood is a warm, quiet café where someone studies: calm, careful and slightly hand-drawn in feel, but clean and precise at small sizes. Think of the clarity of Lucide or Feather icons, with a little more warmth and softer curves.

Write clean SVG code for each file. Every icon:
- viewBox="0 0 24 24", designed on a 24 px grid with 2 px padding
- stroke="currentColor", stroke-width 1.5, stroke-linecap and stroke-linejoin "round", fill="none"
- at most 4 paths, no tiny details; legible at 16 px
- the same visual weight and optical size as every other icon in the set
- no <text>, no fills, no gradients, no transforms if avoidable, no metadata

Files:
1. definition.svg — an open book, seen from the front.
2. theorem.svg — a round seal or rosette with a small star in the middle.
3. lemma.svg — a smaller, simpler seal: a plain circle with a short ribbon below (a lighter version of theorem.svg).
4. example.svg — a lightbulb.
5. exercise.svg — a pencil, diagonal, point at lower left.
6. algorithm.svg — three short horizontal lines, each with a small dot to its left, stepped like a numbered list.
7. chevron-down.svg — a simple downward chevron (for opening a solution).
8. hint.svg — a single coffee bean, tilted slightly, with its centre crease.
9. external-link.svg — an arrow pointing up and right, out of the corner of a square.
10. sun.svg — a circle with 8 short rays.
11. moon.svg — a crescent moon.
12. arrow-left.svg and arrow-right.svg — simple horizontal arrows (previous and next topic).
13. toc.svg — four horizontal lines of differing lengths, like a table of contents.
14. divider.svg — viewBox="0 0 120 24": a decorative section divider. A short horizontal line on each side of a small coffee bean in the centre, with the lines tapering gently. Same stroke style.

Show all icons together in one preview sheet as well, so I can check that they look like one family.
```

---

## 5. Background textures (512×512, seamless)

### 5.1 Paper texture, light

```
A seamless, tileable, square background texture. It must tile perfectly in every direction with no visible seams, edges or repeating features.

Subject: fine cream-coloured paper grain, like good-quality notebook paper. Base colour cream #F6F0E4, with very subtle fibres and speckles in slightly darker latte #E9DECB. Extremely low contrast (about 3–5% variation in brightness), nearly flat.

No text anywhere in the image: no words, letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: stains, coffee rings, folds, lines, grids, vignettes, lighting gradients, any distinct shapes, any objects, any text.
```

### 5.2 Paper texture, dark

```
A seamless, tileable, square background texture. It must tile perfectly in every direction with no visible seams, edges or repeating features.

Subject: a very fine, soft grain on a dark roasted-coffee surface, like dark kraft paper in low light. Base colour #2A1F18, with very subtle fibres in slightly lighter #33261D. Extremely low contrast (about 3–5% variation in brightness), nearly flat.

No text anywhere in the image: no words, letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: stains, rings, folds, lines, grids, vignettes, lighting gradients, highlights, any distinct shapes, any objects, any text.
```

---

## 6. Social card and extras

### 6.1 Open Graph social card (1200×630)

Image models often get text wrong, so generate the background with this prompt and add the logo and text afterwards (in Figma or Canva, or by code).

```
A calm background image for a website's social-media preview card. Aspect ratio 1.91:1.

Scene: the same café table as the attached banner, in soft morning light: a cup of latte with a faint wisp of steam and the corner of a notebook with faint pencil sketches of a circle and a few faint scribbles (no readable digits or letters), placed in the right third of the image. The left two-thirds are quiet, softly lit, empty table surface.

Style: hand-drawn ink lines and soft watercolour washes, muted and low in contrast. Palette: cream #F6F0E4, latte #D9BFA0, caramel #B07A4A, espresso #3A2A20, a touch of sage #7A9A86.

No text anywhere in the image: no words, letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: any text, letters or logos, people, neon, hard shadows, photorealism.
```

Then add, on the left, in the wordmark serif:
- The wordmark, about 90 px tall, in espresso `#3A2A20`
- "Notes for AMC & Olympiads" below it, about 44 px, in caramel `#B07A4A`
- At least 60 px of margin from every edge

Save it as `og-image.png`.

### 6.2 404 page illustration (800×600, optional)

```
A small, gently humorous illustration for the error page of a mathematics study website, shown when a page is missing. Aspect ratio 4:3.

Subject: an empty coffee cup on its saucer, seen from a slight angle, with only a faint brown ring left at the bottom. A crumpled paper napkin and a single coffee bean lie beside it. One small question mark is drawn in pencil on the napkin.

Composition: one clear subject, centred slightly low, with generous empty space around it. Plain soft cream background #F6F0E4 that fades out softly at the edges.

Style: hand-drawn illustration with fine espresso-brown ink lines and soft watercolour washes, like a careful notebook sketch. Muted and warm. Palette: cream #F6F0E4, latte #D9BFA0, caramel #B07A4A, espresso #3A2A20, a touch of sage #7A9A86. Match the style of the attached reference.

No text anywhere in the image except the single pencil question mark on the napkin: no words, letters, numbers, titles, captions, labels, signatures, watermarks, website names or image sizes.

Avoid: any text other than the single question mark, logos, people, neon colours, hard shadows, photorealism, clutter.
```

The caption ("This page has been drunk.") goes in the page's HTML, not in the image.

### 6.3 404 page illustration, dark (800×600, optional)

The same scene at evening, for dark mode, written in the same way as the dark area illustrations (3.6). The Draw Things advice in 3.6 applies here too: start from the light image if you can (image-to-image, strength about 0.6–0.75), put the "Avoid:" line in the negative prompt, and check the Text Guidance setting if the negative prompt seems to do nothing. The 404 page shows it on the dark reading column, which is `#282621`, so the edges fade to that colour.

```
A small, gently humorous hand-drawn evening scene on a café table, seen in dim, warm light. Aspect ratio 4:3.

Subject: an empty coffee cup on its saucer on a dark wooden café table, seen from a slight angle, with only a faint brown ring left at the bottom. A crumpled paper napkin and a single coffee bean lie beside it. One small question mark is drawn in pencil on the napkin.

The time is evening and the café is dim. A soft, warm, golden pool of light falls on the cup and napkin from above and fades gradually into darkness in every direction, with no visible edge. The light comes from somewhere outside the picture: no light source of any kind is shown. Everything else falls into deep roasted browns.

Composition: one clear subject, centred slightly low. The whole picture is one continuous scene that fills the frame from edge to edge. The dark tabletop runs off every edge of the picture, with plenty of dark, empty table around the cup. Away from the light, the table fades into a deep, even, dark espresso #282621.

Style: hand-drawn illustration with fine ink lines and soft watercolour washes, like a careful notebook sketch, muted and low in contrast. Palette: dark espresso #282621 to #3A2A20 for most of the picture, caramel #B07A4A and latte #D9BFA0 for the warm light, with a faint cool sage #7A9A86 in the shadows. Match the style of the attached reference.

No text anywhere in the picture except the single pencil question mark on the napkin: no words, letters, numbers, titles, captions, labels, signatures or watermarks.
```

Negative prompt:

```
any text other than the single question mark, card, frame, border, panel, inset, picture within a picture, rectangular lit area, hard-edged frame, lamp, desk lamp, lampshade, light bulb, candle, window, logos, people, hands, pure black, white or cream backgrounds, neon, hard shadows, photorealism, high saturation, clutter
```

Save the light image as `src/assets/404.png` and the dark one as `src/assets/404-dark.png`. The page shows the one for the current theme, as the home page cards do.
