# Café Epsilon

Learning notes for the AMC competitions and mathematical olympiads, published as a static website. A quiet corner to study in, like a café.

The notes are grouped into four areas: Geometry, Number Theory, Algebra and Combinatorics. Geometry has two topics: Area Method and Four Centers of a Triangle. Number Theory has four: Divisibility, Congruence, Fermat's Little Theorem and Euler's Theorem. Algebra and Combinatorics are coming soon.

Competition problems are cited and linked to the AoPS wiki, not reproduced (AMC problems © Mathematical Association of America).

See `docs/SPEC.md` for the specification and `docs/HANDOFF.md` for the current state.

Geometry diagrams are made with [Euclid Sketchpad](https://cartowong.github.io/euclid-sketchpad/) and drawn on the page by [euclid-sketchpad-js](https://github.com/cartowong/euclid-sketchpad/tree/main/euclid-sketchpad-js). Some of them are interactive: readers can drag the vertices. `docs/HANDOFF.md` ("Euclid Sketchpad diagrams") explains how to add one.

## Running the site

Needs Node.js 22.23.4 or later. Install the dependencies once:

```sh
npm install
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server at http://localhost:4321. Pages reload as you edit, and notes marked `draft: true` are shown. |
| `npm run build` | Builds the static website into `dist/`. Drafts are left out. |
| `npm run preview` | Serves the built `dist/` at http://localhost:4321, to check the site exactly as it will be deployed. Run `npm run build` first. |

Stop the dev or preview server with Ctrl+C. Note the `run`: plain `npm build` is not one of these commands.

When an AI agent such as Claude Code starts a server, Astro runs it in the background instead, so Ctrl+C can't reach it and it keeps running until it's stopped. While it runs, `npm run dev` or `npm run preview` prints its address and exits rather than starting a second one. To check for one or stop it:

| Command | What it does |
|---|---|
| `npx astro dev status` / `npx astro preview status` | Shows whether a background server is running, and its address. |
| `npx astro dev stop` / `npx astro preview stop` | Stops it. |

## Deploying

The site is deployed to GitHub Pages by `.github/workflows/deploy.yml`, which builds it and publishes `dist/` on every push to `main`. There is nothing to upload by hand. The site is live at https://cafeepsilon.org; `docs/HANDOFF.md` describes the Pages and DNS setup.
