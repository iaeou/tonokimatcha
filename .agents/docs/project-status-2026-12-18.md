# 2026-12-18 — Visual Documentary Layer for Horiguchi Seicha (`#collection` & `/grower`)

## Summary

Elevated Horiguchi Seicha's presence and agricultural significance across both the landing page
(`#collection`) and `/grower`, turning `/grower` from a prose-only page into a three-hall visual
documentary grounded in Horiguchi's own Kagoshima aerial photography, silent Smart IPM field film,
and museum-grade gold-and-ink diagrams.

## Media Pipeline (`tonoki-imgvids/tonoki-grower/` → `static/`)

- **Responsive WebP photography** (`static/images/grower/`):
  - `horiguchi-valley-{960,1600}.webp` (from `TG01.png`) — rolling Kagoshima rows toward the wooded
    valley and red arch bridge.
  - `horiguchi-estate-{800,1400}.webp` (from `TG26.jpg`) — contiguous forest-bordered plots showing
    the ~300 ha scale under one standard.
  - `horiguchi-rows-{720,1200}.webp` (from `TG02.jpg`) — top-down hedge geometry showing
    frost-protection sprinkler heads along the rows.
  - `horiguchi-mill-{768,1280}.webp` (extracted at `t=8.95s` from the grower MP4, cropped
    `1264×711` and scaled cleanly to `1280×720` to remove the 2px stabilization border) — aerial
    view of the `HORIGUCHI SEICHA` complex standing flush against the living tea rows.
- **Trimmed silent Smart IPM film** (`static/videos/grower/horiguchi-method.mp4` +
  `static/images/grower/horiguchi-method-poster.webp`):
  - Cut cleanly from `00:00` to `00:07.62` (`libx264 -crf 25 -preset slow -pix_fmt yuv420p -an
    -movflags +faststart`), capturing the ladybug lifting off an unsprayed spring leaf, sweeping
    Kagoshima rows, and Horiguchi's red straddle machines ("Tea Rangers") working in formation.
  - Deliberately trimmed out the cross-dissolve into factory (`07.69s`) and the `09.44s–11.17s`
    brewed-sencha glass-cup shot so nothing contradicts Matcha Tonoki's single-degree ceremonial
    matcha narrative.

## Architecture & Components

1. **`src/lib/data/grower.ts` + `src/lib/data/grower.test.ts`**:
   - Centralizes `growerPlates`, `growerFilm`, `growerWindow`, `latitudeBenchmarks`,
     `tenchaStages`, and `fieldMarks`.
   - Unit tests guard shared reference identity for the homepage-to-`/grower` morph, non-empty
     accessible `alt`/captions/dimensions, the Osaka-never-a-field rule, and explicit scope
     separation between Horiguchi's leaf processing and Matcha Tonoki's stone-milling.
2. **Homepage Provenance Doorway (`src/routes/+page.svelte` — `#collection`)**:
   - Added `.grower-window` between `.leaf-panel` and `.harvests`, pairing the Kagoshima valley
     aerial with three authority pillars (`31.5°N`, `≈300 ha · MAFF Prize · pesticide-free`,
     `“T-Pole” tencha factory · FSSC 22000`) and a permanent `MEET THE GROWER →` full-card action.
   - Scoped `view-transition-name: grower-field` strictly to `forward`/`backward` navigation in
     `src/lib/styles/main.css` so opening `/grower` morphs the valley photograph smoothly without
     ever puncturing the `theme` circle-blur reveal.
3. **`src/lib/components/GrowerLatitudeDiagram.svelte`**:
   - Theme-adaptive SVG map of southwest Honshū, Shikoku, and Kyūshū comparing **Kagoshima
     (`31.5° N` · Mid–late April)** against **Uji (`34.9° N` · Early–mid May)** and **Shizuoka
     (`35.0° N` · May)**.
4. **`src/lib/components/GrowerFieldFilm.svelte`**:
   - `IntersectionObserver`-driven silent video plate that attaches/plays near the viewport,
     pauses off-screen, stays still on `horiguchi-method-poster.webp` under
     `prefers-reduced-motion: reduce`, fades in smoothly once frames paint, and exposes a keyboard-
     and screen-reader-accessible `Play film` / `Pause film` button.
5. **`src/routes/grower/+page.svelte`**:
   - `#field`: Valley & estate diptych, MAFF Minister's Prize context, and `GrowerLatitudeDiagram`.
   - `#method`: `GrowerFieldFilm` + sprinkler orthophoto diptych, and expanded 2-column Field
     certificate ledger (including MAFF Minister's Prize & ASIAGAP).
   - `#mill`: Field-side `HORIGUCHI SEICHA` complex plate and 4-stage *From sunlit hedge to stone*
     chain (`Shade 被覆 → Steam 蒸製 → Tencha 碾茶 → Stone 石臼`).

## Verification

- `NODE_ENV=development npm run check`: 0 errors.
- `NODE_ENV=development npm test`: 21/21 test suites passed.
- `VERCEL=1 NODE_ENV=development npm run build`: clean production bundle.
