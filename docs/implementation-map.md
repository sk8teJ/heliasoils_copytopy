# Implementation map

This map keeps the prototype tied to the research rather than treating it as a loose mood board. The linked research files are the source specification. Items marked “prototype boundary” remain open because the source research did not establish the necessary product, brand, or commerce decisions.

| Research | Implementation mapping |
|---|---|
| [01 — Site map](research/01-site-map.md) | The home hero, menu, collection, product teasers, story, FAQ, and bag dialog appear as semantic sections in `src/pages/index.astro`. This is the first static storefront slice, not a full Shopify replacement. |
| [02 — Design system](research/02-design-system.md) | `src/styles/global.css` uses white canvas, dark ink, muted mono copy, visible vertical lines, spacious asymmetric desktop columns, pill CTA, circular controls, and the five direction color pairs. |
| [03 — Typography](research/03-typography.md) | Oversized display headings use Manrope; service copy uses IBM Plex Mono. Both load with system fallbacks. These are the research’s suggested substitute candidates, not PierSans/Pitch; verify license and final brand choice before launch. |
| [04 — Asset inventory](research/04-assets-inventory.md) | Five original SVG bottle illustrations are in `public/`. They are prototype assets. Replace with the brand’s own transparent product photography and licensed imagery when supplied. |
| [05 — Motion spec](research/05-motion-spec.md) | `src/scripts/home.ts` implements the five-state loop, 6-second auto interval, 1.2-second title/product/CTA/indicator movement, .4-second outgoing and .8-second incoming description, 1-second wave-color change, .5 + .5-second wave frequency/speed ramps, .6 + .6-second product displacement, and a 1.435-second menu mask with staged reveals. No blocking loader is added. |
| [06 — Responsive behavior](research/06-responsive-behavior.md) | CSS switches at 767px; mobile centers the product above the copy and replaces the five desktop indicators with 44px arrow targets. Tablet keeps readable text and lets the composition reflow. The shader resizes with the viewport. |
| [07 — Technical findings](research/07-technical-findings.md) | Original stack findings are documented but not copied. The prototype uses Astro, GSAP, Three.js, native dialogs, inline SVG, static assets, and no server or commerce API. |
| [08 — Implementation architecture](research/08-implementation-architecture.md) | Content data and the controller are separated from HTML/CSS; semantic DOM remains readable without WebGL. The Three.js surface owns its resize, animation frame, visibility pause, and disposal lifecycle. |
| [09 — Implementation plan](research/09-implementation-plan.md) | This is the static visual/interaction prototype stage. Original assets, final brand identity, CMS, full routes, cart service, and checkout remain separate product decisions. |
| [10 — Acceptance checklist](research/10-acceptance-checklist.md) | Reduced-motion, semantic controls, keyboard direction changes, mobile swipe, responsive resize, and no-checkout boundary are represented in code. The viewport-by-viewport visual, real device, performance, and commerce checks remain unclaimed. |

## Prototype boundary

- “Field Notes”, product copy, blend metadata, and the five bottle illustrations are placeholders, not approved brand assets or product claims.
- The site has not been visually checked against the four research viewports because the user requested no local checks before the GitHub push.
- Real iOS/Android touch, Web Vitals, context-loss recovery, checkout, inventory, and payment are not verified or implemented.
- Final PierSans/Pitch font files and original Helias Oils images are not redistributed. The code uses the substitutes and original placeholder illustrations described above.

