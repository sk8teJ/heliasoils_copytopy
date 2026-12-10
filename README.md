# Field Notes — botanical oil storefront prototype

Static storefront prototype built from the Helias Oils research package in [`docs/research`](docs/research). The visual direction, responsive behavior, content model, and motion timings are traceable to those documents. “Field Notes” and the five bottle illustrations are original placeholders for this prototype; replace them with approved brand assets and product copy before a public launch.

## Stack

- Astro 5, static output
- TypeScript for the hero controller
- GSAP for the timed UI transitions
- Three.js shader plane for the continuously moving wave
- Manrope and IBM Plex Mono as the licensed Cyrillic-capable font substitutes recommended in the research

## Run and build

```bash
npm install
npm run dev
npm run build
```

Astro writes the static site to `dist/`.

## Cloudflare Pages

1. In Cloudflare, create a Pages project and connect `sk8teJ/heliasoils_copytopy`.
2. Select the `main` branch.
3. Use the Astro preset, or enter build command `npm run build` and build output directory `dist`.
4. Set `NODE_VERSION` to `22` if the build environment does not pick it up from `.nvmrc`.
5. Save and deploy. Later pushes to `main` will trigger a new Pages deployment.

No Cloudflare account settings or deployment have been changed by this repository push.

## What is implemented

- Five synchronized hero directions: Sleep, Passion, Calm, Energy, and CBD.
- Desktop editorial grid, oversized headings, monospace descriptions, pale product field, color themes, and bottle cutouts.
- Mobile reflow with centered product, below-product copy, and previous/next controls.
- Discrete wheel, keyboard, touch-swipe, direction-button, and autoplay controls.
- Full-screen menu, informational bag drawer, collection grid, story section, and accessible native FAQ disclosures.
- Separate Shop category navigation, individual product pages, collection pages, About, Oil Facts, FAQ, contact, and return-policy routes.
- Staged wave transitions between internal pages, animated menu and Shop details, ingredient controls, and expanding product information.
- Reduced-motion mode disables the animated wave and autoplay.

The shopping bag is a visual placeholder; products, inventory, cart persistence, payment, and checkout are not connected. Product details and botanical copy are mock content. The original source website’s proprietary fonts, photos, code, and brand assets are not included.

## Research traceability

See [`docs/implementation-map.md`](docs/implementation-map.md) for a section-by-section map from the ten research documents to the implementation and remaining acceptance checks. The research is copied unchanged into [`docs/research`](docs/research).

