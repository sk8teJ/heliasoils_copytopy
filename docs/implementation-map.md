# Implementation map

This map keeps the prototype tied to the research rather than treating it as a loose mood board. The linked research files are the source specification. Items marked “prototype boundary” remain open because the source research did not establish the necessary product, brand, or commerce decisions.

| Research | Implementation mapping |
|---|---|
| [01 — Site map](research/01-site-map.md) | The home hero, full-screen menu, separate Shop category panel, collection routes, individual product routes, About, Oil Facts, FAQ, contact, return policy, and bag drawer are implemented as static Astro pages and shared components. This remains a visual storefront prototype, not a full Shopify replacement. |
| [02 — Design system](research/02-design-system.md) | `src/styles/global.css` uses white canvas, dark ink, muted mono copy, visible vertical lines, spacious asymmetric desktop columns, pill CTA, circular controls, and the five direction color pairs. |
| [03 — Typography](research/03-typography.md) | Oversized display headings use Manrope; service copy uses IBM Plex Mono. Both load with system fallbacks. These are the research’s suggested substitute candidates, not PierSans/Pitch; verify license and final brand choice before launch. |
| [04 — Asset inventory](research/04-assets-inventory.md) | Original SVG product concepts and a menu still-life live in `public/`. They are prototype assets. Replace them with approved product photography and licensed imagery when supplied. |
| [05 — Motion spec](research/05-motion-spec.md) | `src/scripts/home.ts` implements the five-state loop and a continuously rendered organic wave; RAF is not throttled. `src/scripts/site.ts` morphs the route curtain through the original `wave.json` start, middle, and end shapes, with the original 0.167s layer offset and 1.468s cover. The same geometry reverses on entry before staged page content. The header background appears after scrolling; menu, Shop panel, bag drawer, accordions, and ingredient slider remain coordinated here. |
| [06 — Responsive behavior](research/06-responsive-behavior.md) | CSS switches at 767px; mobile centers the product above the copy and replaces the five desktop indicators with 44px arrow targets. Tablet keeps readable text and lets the composition reflow. The shader resizes with the viewport. |
| [07 — Technical findings](research/07-technical-findings.md) | Original stack findings are documented but not copied. The prototype uses Astro, GSAP, Three.js, native dialogs, inline SVG, static assets, and no server or commerce API. |
| [08 — Implementation architecture](research/08-implementation-architecture.md) | Content data and the controller are separated from HTML/CSS; semantic DOM remains readable without WebGL. The Three.js surface owns its resize, animation frame, visibility pause, and disposal lifecycle. |
| [09 — Implementation plan](research/09-implementation-plan.md) | The static visual and interaction prototype includes direct routes for informational pages, collections, and individual products. Original assets, final brand identity, CMS, persistent cart service, inventory, and checkout remain separate product decisions. |
| [10 — Acceptance checklist](research/10-acceptance-checklist.md) | Reduced-motion, semantic controls, keyboard direction changes, mobile swipe, responsive resize, and no-checkout boundary are represented in code. The viewport-by-viewport visual, real device, performance, and commerce checks remain unclaimed. |

## Prototype boundary

- “Field Notes”, product copy, blend metadata, and the five bottle illustrations are placeholders, not approved brand assets or product claims.
- The site has not been visually checked against the four research viewports because the user requested no local checks before the GitHub push.
- Real iOS/Android touch, Web Vitals, context-loss recovery, checkout, inventory, and payment are not verified or implemented.
- Final PierSans/Pitch font files and original Helias Oils images are not redistributed. The code uses the substitutes and original placeholder illustrations described above.

