# 2026-12-18c — *The Leaf* Before *The Tea* & Site-Wide *Ceremonial Organic Matcha* Alignment

## Summary

Split the opening product narrative on `/` so **The Leaf** (`#leaf`) leads before **The Tea** (`#collection`), and unified the entire site — Hero, sections, vessels, subpages, footer, Schema.org `@graph`, and AI crawler dossiers — around the single canonical designation **`Ceremonial Organic Matcha`**.

## Key Changes

1. **Homepage Ordering (`src/routes/+page.svelte`, `src/lib/components/Navigation.svelte`, `src/lib/components/Hero.svelte`):**
   - **The Leaf (`#leaf` — *One Field, First Flush*, `samurai` figure):** Leads with Horiguchi Seicha's Kagoshima (`31.5°N`) provenance doorway (preserving the `grower-field` View Transition morph to `/grower`) and the *Why the first flush* harvest ladder.
   - **The Tea (`#collection` — *A Single Degree*, `oriental` figure):** Carries the single-degree **`Ceremonial Organic Matcha`** card, granite `30 g/hr` stone-milling note, two-column *Why Ceremonial / Why Organic* strip (`.degree-pillars`), and the 6-row `TKC-0001` certificate ledger. Existing `#collection` inbound links and Schema.org `ProductGroup` URL stay intact.
   - Updated desktop and mobile shoji navigation (`The Matcha` / `The House`) to link both **The Leaf** (`/#leaf`) and **The Tea** (`/#collection`), and pointed `/grower` and `/alts` leaf return links to `/#leaf`.

2. **Above-the-Fold Hero Treatment (`src/lib/components/Hero.svelte`, `src/lib/styles/main.css`):**
   - Applied both approved options together:
     - **Eyebrow + subtitle:** `Matcha Tonoki · Ceremonial Organic Matcha` and sharpened single-estate Kagoshima subtitle.
     - **Hairline provenance strip (`.hero__provenance`):** `Ceremonial Organic Matcha · First Flush (Ichibancha) · Kagoshima 31.5°N · TKC-0001` staggered with the subtitle and `Scroll to explore` cue (`href="#leaf"`).

3. **Canonical Phrasing Across Vessels, Subpages & Global Footer:**
   - Retired *"Premium"* from the single-degree title and eliminated all reversed *"organic ceremonial"* occurrences across `src/` (`0` remaining).
   - **Vessels (`src/lib/data/vessels.ts`, `src/routes/vessels/[slug]/+page.svelte`):** Added `Tea: Ceremonial organic matcha · first-flush ichibancha (TKC-0001)` to all three presentation ledgers and updated standalone vessel meta descriptions/titles.
   - **How To Use (`src/routes/+page.svelte`, `src/lib/data/ways.ts`):** Framed the lede and Cold kicker around why true ceremonial organic matcha needs only water.
   - **Global Footer (`src/lib/components/Footer.svelte`):** Added the persistent sub-caption `Single-Estate Ceremonial Organic Matcha · Kagoshima 31.5°N`.
   - **Subpages (`/grower`, `/lineage`, `/request`, `/legacy`):** Aligned lead copy, descriptions, and `TKC-0001` scope to **`Ceremonial Organic Matcha`**, preserving the Osaka vs. Kagoshima and dual FSSC 22000 scope guardrails.

4. **SEO, Schema.org & AI Crawler Dossiers (`src/lib/data/seo.ts`, `src/lib/data/crawlers.ts`):**
   - Unified `<title>`, meta descriptions, `ProductGroup`/`Product`, `HowToSupply`, `/llms.txt`, and `/llms-full.txt` on **`Ceremonial Organic Matcha`**, mirroring the new **The Leaf → The Tea** ordering.

## Verification

- `TONOKI_MIRROR_ROOT=/tmp/tonoki-mirror-$(id -u) NODE_ENV=development npm run check`: 0 errors (2 existing warnings in `CursorPointer.svelte`).
- `TONOKI_MIRROR_ROOT=/tmp/tonoki-mirror-$(id -u) NODE_ENV=development npm test`: all 23 test suites passed.
- `VERCEL=1 TONOKI_MIRROR_ROOT=/tmp/tonoki-mirror-$(id -u) NODE_ENV=development npm run build`: clean production build and static prerender.
