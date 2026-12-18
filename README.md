# Matcha Tonoki

Matcha Tonoki is a SvelteKit digital sanctuary for a luxury matcha brand rooted in Japan's Kofun era. The experience is intentionally not a storefront: it presents a museum-like landing page, procedural jade atmosphere, a single-degree product narrative with three presentations, and a Tonoki Club request route.

## Stack

- SvelteKit 2
- TypeScript
- Vite
- Vitest
- Three.js
- GSAP
- Vanilla CSS custom properties

## Local Commands

The local workspace path currently contains `##` and `*`, which can break Vite/Vitest config loading. Use the npm scripts; they automatically mirror the project into `/tmp/tonoki-matcha-dev-src` before running Vite tooling.

```sh
npm install
npm run check
npm test
npm run build
npm run dev -- --port 5174
```

## Homepages

| Page | Production URL |
| --- | --- |
| Interactive matcha homepage with the Flower Power backdrop | https://matchatonoki.com/ |
| A Cup Full of Worlds | https://matchatonoki.com/alts/alt1 |
| How Do You Take a Moment? | https://matchatonoki.com/alts/alt2 |

On the main homepage, scrolling disperses the photographed matcha into suspended particles. Scrolling back reassembles the mound. A light breeze moves the tea leaves, which also react to nearby mouse movement. Visitors who prefer reduced motion see the original photograph.

The previous homepage is preserved on the Git branch `backup/portada-2026-11-27` at `cf2cc3f`.

Both alternate homepages are prerendered and carry a `noindex` directive.

## Tube packaging

[The Vessel](https://matchatonoki.com/vessels/tube) uses the green illustrated tube in the original still-life composition, with the tube open, the lid beside it and four sachets in front. The WebP is `static/images/packaging/matchatonoki-tube-25-green.webp`. Its URL and alt text are shared by the homepage card and the detail view through `src/lib/data/vessels.ts`.

The still life is a digital mockup based on the original tube photograph (`static/images/packaging/matchatonoki-tube-25.webp`) and the print artwork (`tonoki-packagings/matcha 排版.pdf` beside the repository). Use the PDF for the exact label lettering.

## The Grower — Horiguchi Seicha

[The Grower](https://matchatonoki.com/grower) documents Horiguchi Seicha in Kagoshima (`31.5°N`) with curated aerial plates (`static/images/grower/`), a trimmed 7.6-second silent Smart IPM field film (`static/videos/grower/horiguchi-method.mp4`), a gold-and-ink 31.5°N southern-spring latitude diagram (`src/lib/components/GrowerLatitudeDiagram.svelte`), and a four-stage tencha-to-stone chain. Shared provenance metadata lives in `src/lib/data/grower.ts` so the homepage `#collection` provenance window morphs cleanly into `/grower` via View Transitions.

## SEO & AI Crawler Layer

All pure-content halls (`/`, `/grower`, `/lineage`, `/legacy`, and `/vessels/[slug]`) are statically prerendered for instant Edge CDN delivery, sharing `src/lib/components/SeoHead.svelte`, `1200×630` Open Graph plates (`static/images/og/`), and Schema.org `@graph` JSON-LD builders (`src/lib/data/seo.ts`). Search and AI crawler endpoints (`/robots.txt`, `/sitemap.xml`, `/llms.txt`, and `/llms-full.txt`) are generated at build time from `src/lib/data/crawlers.ts` so machine-readable provenance never drifts from the UI.

## Project Notes

Project context, implementation status, and agent handoff notes live in:

```txt
.agents/docs/
```

Current open work includes real Kofun media, production Haniwa/Sueki assets, private access model, certificate/provenance visuals, legal sign-off on `/legacy#privacy`, and accessibility QA.
