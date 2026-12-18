# 2026-12-18b — Full Technical SEO, Schema.org Graph & Novel AI Scraper (GEO/AEO) Overhaul

## Audit Diagnosis

A full audit of `matchatonoki.com` across traditional search (Google/Bing) and novel AI crawlers
(raw-HTML retrieval bots like `OAI-SearchBot`, `PerplexityBot`, and `Claude-SearchBot`, plus
headless-browser/ARIA scrapers like Firecrawl, Crawl4AI, and Playwright agents) uncovered seven
structural gaps:

1. **Missing homepage metadata:** `src/routes/+page.svelte` had no `<svelte:head>`, shipping `/`
   without a `<title>` or `<meta name="description">`.
2. **Missing `<h1>` on four standalone halls:** `Section.svelte` hardcoded `<h2>`, leaving
   `/grower`, `/lineage`, `/legacy`, and `/request` with zero `<h1>` elements (while opening a
   vessel modal over `/` introduced a duplicate `<h1>`).
3. **No crawler or LLM discovery endpoints:** `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and
   `/llms-full.txt` all returned 404.
4. **Zero canonicals, social cards, or Schema.org JSON-LD:** No `<link rel="canonical">`, Open
   Graph (`og:*`), Twitter cards, or `application/ld+json` entities existed anywhere on the site.
5. **Unnecessary serverless cold starts on static halls:** Only `/alts/+layout.ts` exported
   `prerender = true`; `/`, `/grower`, `/lineage`, `/legacy`, and `/vessels/[slug]` incurred
   serverless cold-start TTFB on every bot fetch.
6. **Headless-browser & ARIA fragmentation in `typographyReveal`:** Client hydration split headings
   into individual inline-block `.sumi-letter` spans without preserving an intact `aria-label` or
   `aria-hidden="true"`, and pre-hid below-the-fold headings at `opacity: 0` where unscrolled
   headless Playwright scrapers prune invisible nodes.
7. **Brand anchor invisibility in HTML-to-Markdown parsers:** `.navigation__brand` held four SVGs
   with `alt=""` and no inner text, rendering `[]()` in non-ARIA Markdown extractors while the full
   brand name *"Matcha Tonoki"* did not appear in homepage prose above the footer.

## Implementation

1. **Open Graph Preview Plates (`static/images/og/*.jpg`, `1200×630`)**:
   - Generated `matchatonoki-home.jpg`, `matchatonoki-grower.jpg`, `vessel-tube.jpg`,
     `vessel-pouch.jpg`, and `vessel-sachet.jpg` (framing the 3:4 portrait vessels cleanly on
     `#f4efe4` daylight paper).
   - Added `width: 1086`, `height: 1448`, and `ogImage` to `Vessel` in `src/lib/data/vessels.ts`.
2. **Canonical SEO & Schema.org `@graph` Builders (`src/lib/data/seo.ts` + `SeoHead.svelte`)**:
   - Wired `SeoHead.svelte` across `/`, `/grower`, `/lineage`, `/legacy`, `/request`,
     `/vessels/[slug]`, and `+error.svelte`.
   - Built rich Schema.org `@graph` JSON-LD covering `Organization` (`Matcha Tonoki` + `Horiguchi
     Seicha`), `WebSite`, `ProductGroup` + `Product` variants (`TKC-0001-A/B/C`), `HowTo`
     preparation ways (`PT15S`, `PT1M`, `PT15M`), `VideoObject` (`horiguchi-method.mp4`), and
     `BreadcrumbList`.
   - Enforced the house's two cardinal rules in machine-readable metadata and tests: Osaka is the
     name's 1,500-year Kofun lineage while Kagoshima (`31.5°N`) is the field; Horiguchi's FSSC
     22000 covers tencha leaf processing while Matcha Tonoki's `TKC-0001` covers `30 g/hr` stone
     milling, sealing, and cold storage.
3. **Heading Hierarchy, Prerendering & Markup Polish**:
   - Added `headingTag?: 'h1' | 'h2'` to `Section.svelte` (`headingTag="h1"` on the lead hall of
     `/grower`, `/lineage`, `/legacy`, and `/request`), switched modal `VesselDetail` headings to
     `<h2>`, promoted homepage `.grower-window__title` and `.harvests__title` to `<h3>` (and
     harvest items to `<h4>`), added `<span class="visually-hidden">Matcha Tonoki</span>` to
     `Navigation.svelte`, and added `lang="ja"` to `/grower` tencha stage kanji.
   - Enabled `export const prerender = true` on `/`, `/grower`, `/lineage`, `/legacy`, and
     `/vessels/[slug]` (with `entries()`).
4. **Prerendered Crawler & AI Dossier Endpoints (`src/lib/data/crawlers.ts`)**:
   - Added prerendered `+server.ts` routes for `/robots.txt`, `/sitemap.xml` (8 canonical URLs +
     `xmlns:image` metadata), `/llms.txt`, and `/llms-full.txt`.
5. **Headless AI Scraper Hardening, Error Hall & Edge Headers**:
   - Updated `typography-reveal.ts` and `focus-scrub.ts` to preserve `aria-label` on split
     headings, hide `.sumi-word` / `.reveal-word` from ARIA fragmentation, and bypass `opacity: 0`
     pre-hiding for `isAutomatedCrawler()` (WebDriver and search/AI crawler User-Agents).
   - Added `src/routes/+error.svelte` and configured security headers, `/api/(.*)` `X-Robots-Tag`,
     and root `Link` discovery headers in `vercel.json`.

## Verification

- `NODE_ENV=development npm run check`: 0 errors.
- `NODE_ENV=development npm test`: 23/23 test suites passed (178 passed, 1 skipped).
- `VERCEL=1 NODE_ENV=development npm run build`: clean static prerender of all 7 public HTML halls
  (verified `h1 = 1`, unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, and
  valid `application/ld+json` on each) plus static `robots.txt`, `sitemap.xml`, `llms.txt`, and
  `llms-full.txt`.
