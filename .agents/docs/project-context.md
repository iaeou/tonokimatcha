# Matcha Tonoki Digital Sanctuary

Matcha Tonoki (brand order settled 2026-08-27 — never "Tonoki Matcha") is a high-end SvelteKit digital museum for a luxury matcha brand rooted in Japan's Kofun era. The experience should prioritize restraint, negative space, ceremonial language, and invitation-only access rather than commerce.

## Technical Direction

- Framework: SvelteKit.
- Graphics: Three.js/WebGL, progressively enhanced.
- Animation: GSAP and ScrollTrigger for high-end transitions.
- Styling: Vanilla CSS with custom properties. No Tailwind or Bootstrap.
- Performance: mobile-first, 60 FPS target, optimized static media.

## Content Architecture

- The Threshold / Hero (`/`): opens with `Matcha Tonoki · Ceremonial Organic Matcha`, a single-estate Kagoshima subtitle, and the hairline `.hero__provenance` strip (`Ceremonial Organic Matcha · First Flush (Ichibancha) · Kagoshima 31.5°N · TKC-0001`) leading to `#leaf`.
- **Section order on the home page (updated 2026-12-18): The Leaf (`#leaf`) → The Tea (`#collection`) → How To Use (`#ceremony`) → The Vessels (`#vessels`).** Where the leaf grows and why only the first flush is cut, what the finished single-degree tea is, how you make it, and how it is carried. Heritage lives at `/lineage`. Anchors (`#leaf`, `#collection`, `#ceremony`, `#vessels`) are preserved across navigation and inbound links.
- The Leaf (`#leaf`): sourcing and harvest origin first — organic ichibancha from **Horiguchi Seicha** in Kagoshima (`31.5°N`), paired with the **`.grower-window` provenance card** (`src/lib/data/grower.ts` → `growerWindow`, showing the Kagoshima valley aerial, three authority pillars — `31.5°N`, `≈300 ha · MAFF Prize · pesticide-free`, `“T-Pole” tencha factory · FSSC 22000` — and a `MEET THE GROWER →` full-card target whose photograph morphs into `/grower` via `view-transition-name: grower-field`). Carries the **harvest ladder** (ichibancha vs nibancha / sanbancha / bancha) explaining the mechanism — sunlight converts theanine into bitter catechins, a dormant winter bush stores theanine, the first cut takes that store. The harvests we do not sell are described plainly, never disparaged.
- The Tea (`#collection`): a single degree, **Ceremonial Organic Matcha** (canonical three-word designation across all halls, vessels, footer, and SEO/LLM dossiers; see `project-status-2026-12-18c.md`). No product ladder — one tea, highest grade only, granite stone-milled at 30 g/hr and sealed under FSSC 22000 (`TKC-0001`), paired with a two-column *Why Ceremonial* / *Why Organic* definition strip (`.degree-pillars`). Both `.leaf-section .section__body` and `.tea-section .section__body` opt out of the 42rem wrapper while `.leaf-lede` (`42rem`), `.grower-window` (`58rem`), `.harvests__lede` (`42rem`), and `.leaf-panel` (`44rem`) hold their own caps.
- How To Use (`#ceremony`): three ways to prepare the same 2 g, **all open at once, no selector** — Cold (sachet into a 15-75cl bottle, shake ~15 s, keeps a day in the fridge), Hot (mix in cup near 80 °C with cutlery or chasen), Ceremony (the long way). Each leads with an effort line so the cost is comparable at a glance; that comparison is the section's argument and is lost the moment it goes behind a tab. Data in `src/lib/data/ways.ts`. `.ways-section .section__body { max-width: none }` gives the three columns room while the lede keeps its own 34rem cap; do not widen a prose measure to fix a grid. Three across from `62rem`, stacked below (two columns and an orphan lose the comparison). Timings confirmed by Jaume (2026-09-12).
- The Vessels (`#vessels`): three presentations, shelved **tube (A) → 30 g pouch (B) → loose 2 g sachet (C)**. The letter follows the shelf position, not the product — reordering `vessels.ts` reletters the site, and a test pins that.
- The Lineage: heritage narrative around Tonoki-no-muraji, the Dignified Tree, Haniwa, Sueki, and Daisenryo Kofun. The heritage in The Lineage is the *name's* — Osaka, Sakai, the Kofun — while the field is Kagoshima's. **Nothing on the site may say the leaf grows in Osaka**: the hero subtitle claimed "the shaded fields of Osaka" until 2026-08-27 and had to be corrected. Osaka is the lineage and the drawn skyline; Kagoshima is the field. Keep them apart. **Since 2026-09-09c the drawn skyline appears on `/lineage` only** — full-bleed behind `#lineage` (The Dignified Tree) via the `backdrop` snippet prop on `Section` and `use:backdropParallax`, anchored `center bottom` so the copy reads against open sky, with the same two intersected masks the hero uses and a 0.09 peak. That hall gave up its own `figure=` for it: one drawing per hall.
- The Grower (`/grower`): visual documentary hall for Horiguchi Seicha in Kagoshima (`31.5°N`), backed by `src/lib/data/grower.ts` (unit-tested in `grower.test.ts`):
  - `#field`: rolling valley & 300-ha estate aerial diptych (`static/images/grower/horiguchi-valley-{960,1600}.webp`, `horiguchi-estate-{800,1400}.webp`), MAFF Minister's Prize (農林水産大臣賞) context for Smart IPM at scale, and `GrowerLatitudeDiagram.svelte` — a gold-and-ink SVG map comparing **Kagoshima (31.5°N · Mid–late April)** against **Uji (34.9°N · May)** and **Shizuoka (35.0°N · May)**.
  - `#method`: `GrowerFieldFilm.svelte` (`static/videos/grower/horiguchi-method.mp4`, 7.62s silent H.264 trimmed from `tonoki-imgvids/tonoki-grower/` to exclude the sencha teacup tail; `IntersectionObserver`-driven, pauses off-screen, respects `prefers-reduced-motion` with `horiguchi-method-poster.webp`, accessible Play/Pause control) paired with the overhead frost-sprinkler orthophoto (`horiguchi-rows-{720,1200}.webp`) and the expanded 2-column Field certificate ledger (including MAFF Minister's Prize & ASIAGAP).
  - `#mill`: edge-cleaned aerial plate of the `HORIGUCHI SEICHA` complex (`horiguchi-mill-{768,1280}.webp`) standing right beside the rows, plus the 4-stage *From sunlit hedge to stone* chain (`Shade 被覆 → Steam 蒸製 → Tencha 碾茶 → Stone 石臼`). **Both they and we hold FSSC 22000, for different scopes** — theirs covers how the tencha leaf is made, ours covers milling (`30 g/hr`), sealing and keeping (`TKC-0001`). Do not conflate them.
- The Guardian: custom request, Tonoki Club, and B2B ambassador flow.
- Eternal Legacy: legal, certifications, scarcity policy, and closing sign-off. Lives at `/legacy` with `#scarcity`, `#certification`, and `#privacy`; the privacy copy is explicitly provisional pending legal review.

## Homepage artwork update (2026-11-26)

The main hero overlays Yoshi’s transparent Flower Power artwork from `static/images/matchatonoki-flower-power.webp` on the matcha photograph. The `.hero__figure::before` rule in `src/lib/styles/main.css` centers the artwork with `cover` sizing and keeps it fixed at 24% opacity throughout the homepage, including the footer. The photograph fades independently. The two test homepages remain accessible directly at `/alts/alt1` and `/alts/alt2`.

## Interactive tea photograph (2026-11-27)

`Hero.svelte` renders the original responsive picture on first paint and loads `src/lib/three/tea-scene.ts` on mount. The scene samples the active photograph for grain colour and position. Scroll controls how much powder detaches over the first 0.65 viewport heights. Detached grains continue drifting while scroll is stationary. The foliage uses a separate flexible mesh and responds to nearby mouse movement. Reduced motion or an unavailable WebGL context leaves the photograph visible.

The masks in the shader follow the specific crops of `home-header2.webp` and `home-header2-m.webp`. When replacing either asset, check the crest, the bamboo scoop and the edge of the bowl at rest and halfway through dispersal. Resize across 767 px in both directions to check texture replacement. The figure starts entering at 0.40 viewport heights and finishes at 0.60.

The static version is preserved at `backup/portada-2026-11-27` (`cf2cc3f`). To restore its behaviour on main while keeping later repository history, revert the implementation commit with `git revert 322d379`, test the result, then publish it through the normal release process.

## Current Implementation Snapshot

Last reviewed: 2026-09-09.

The project is now a working SvelteKit baseline with:

- Global layout rendering a fixed Three.js scene behind the page content.
- The threshold changes hands on scroll (2026-08-27; three stages 2026-09-09, back to **two** the same day): the cup photograph withdraws over the first viewport height, and then the `wa` figure takes the wall for a brief beat and withdraws as the first hall's *copy* arrives (`finalHallTop` = the first `.section__inner`, `--hero-figure-opacity`, `.hero__standing-figure`). **That stage must stay short.** It was first hung on `#lineage`, which kept it alive across most of the landing page; because the relay vetoes the halls' own figures while it holds the wall, three of the five landing halls then never showed a figure at all.
  - **Osaka is no longer in the relay** (2026-09-09c, Jaume's call: "en la home no tiene que aparecer"). The drawn city was the middle stage; it now lives on `/lineage` as the wall behind The Dignified Tree (see the Lineage entry below). The figure simply inherited the curve the city used to rise on — `figureEntryViewports` 0.2 + `figureRiseViewports` 0.35, the old `drawingEntry/drawingRise` renamed — so the scroll's rhythm is unchanged. `BackdropOpacities` has two keys, not three, and `BackdropGeometry` no longer takes `closingHallTop`. **There is a test that fails if a third key ever reappears**; that is the guardrail, not a comment.
  - The standing figure and the hall watermarks speak the same language, so they are deliberately kept apart in **scale and position**: the backdrop one is half again as tall and bleeds off the right edge, at 0.5 of the drawing ink. At equal size in the same corner they read as one drawing failing to make up its mind — that is what the first attempt looked like.
  - It carries two intersected masks, because the Ways hall runs a third column right up to it. Geometry in `src/lib/animations/hero-backdrop.ts` (`HERO_BACKDROP_TUNING`, `createBackdropOpacities`, unit-tested); `Hero.svelte` writes `--hero-image-opacity`, `--hero-figure-opacity` and `--hero-interlude`. The drawing reads as ink, not as a second photograph: `mix-blend-mode: multiply` in light, `invert(1)` + `screen` in dark, knob `--hero-ink` (0.46). It sits *above* the hero veil — under it, the veil's left-side gradient erased half of it.
- Keeping a drawing readable *and* legible under copy (2026-08-27, Jaume's call: it must live between the halls, not behind their sentences) took three moving parts, and none of them works alone. Written for the skyline, still true of the standing figure that replaced it in the relay — and re-derived from scratch on `/lineage`:
  - **Timing.** `createInterludeInk()` measures the live rects of every `.section__inner` against a reading band (`readingBandTop/Bottom`) and dims the drawing to `inkBehindCopy` while copy crosses it, back to full in the gaps. It takes the *deepest* single intrusion, never the sum — two blocks half-covering the band must not read as one full cover and blink it out. `Hero.svelte` writes the result to `--hero-interlude`.
  - **Lifespan.** Withdrawal no longer starts the instant the hall appears at the bottom edge; the hall must first claim `withdrawalEntryViewports` (1, retuned from 0.55) of the screen, then takes `withdrawalViewports` (0.18, from 0.35) to finish. Leaving at first sight killed the city while The Lineage was still being read, so it never reached the empty stretch below that hall — measured against the real page, the peak ink moved from 0.13 to 0.36 and now lands exactly in that gap.
  - **Horizontal weight.** Two intersected masks: one fades the drawing out towards the top of the frame (headlines), one holds it back over the left column the copy occupies and at full strength out to the right, where the densest part sits. Timing alone could not fix this — when The Leaf enters, the outgoing copy and the incoming headline share the screen with a gap, and there is no scroll position clear of both.
  - The trade is inherent and worth stating: on desktop a hall's copy is ~750px of an ~873px viewport, so a full-screen gap never exists. The knobs are `--hero-ink` (gaps) and `inkBehindCopy` (behind copy); raising the second buys presence at the cost of legibility.
  - **The relay's timing is a function of the hero being exactly one viewport tall** — `#collection` starts at 1.0vh, so the relay has about one screen of scroll to live in. Retuned on 2026-09-09 after Osaka went invisible (while it was still in the relay): the old 0.55 entry + 0.95 rise meant the rise had barely begun when the withdrawal started at the same scroll position, and the raw value never passed 0.04. Now 0.2 + 0.35 (full while the hero is still on screen), withdrawal held off until the hall's top passes the top edge, then 0.18 to hand over. `inkBehindCopy` went 0.16 → 0.45 in the same pass: legibility is the *horizontal* mask's job, and dimming hard vertically as well left nothing to see. **If the hero's height or the first hall's position changes, re-check these four numbers** — there is a throwaway simulation pattern in the git history (a test that prints ink per 100px of scroll against the page's real measurements) worth rebuilding rather than eyeballing.
- Navigation lockup (2026-08-25): the header is Jaume's drawn logo, not set type. Master artwork is `static/matchaTonoki-logo.svg` (934×705, 36 outlined paths; wordmark + kanji share fill `#241813`, the stone uses its own greens plus outline `#070605`). Four derived files: `matchaTonoki-logo-nav.svg` / `…-nav-dark.svg` (kanji dropped, stone scaled to the two-line height and moved to the **left** of the words) and `matchaTonoki-kanji.svg` / `…-kanji-dark.svg` (the character on its own, standing to the right of the lockup). Ink is `#241813` on light, `#f4efe4` on dark; everything else is identical between a pair. Both variants of both marks are in the DOM and CSS hides one set per `data-theme` via `.navigation__brand--light/--dark` — `<img src>` cannot be switched from CSS, and fetching on first toggle would blink the brand out mid theme-reveal. Everything sits at `2.25rem`, what the old two-line wordmark occupied; at that height the kanji's crown meets Matcha's cap and its foot meets Tonoki's baseline. Regenerate all four from the master; never hand-edit a variant.
- Mobile navigation (2026-09-10): under 760px the six header links live behind a **shoji** — `.nav-shoji`, a screen that sweeps in from the right — grouped **The Tea** (the three landing-page anchors) and **The House** (`/grower`, `/lineage`, `/request`), so the two kinds of link stop reading alike. Three things are load-bearing and easy to undo by accident. (a) The panel is declared as a **sibling before `<header>`** and sits at `z-index: 9` under the header's 10, which is what keeps the brand, the theme circle and the handle lit across the sweep; as a child of the header it would paint over the brand. (b) Scroll is held by **both** `pauseSmoothScroll()` and `:root.is-menu-open { overflow: hidden }` on html and body — Lenis alone does not stop a finger. (c) Closing lives on each `<a>`, not on the `<nav>`: a container `onclick` is two svelte-check a11y warnings. Escape returns focus to the handle, `afterNavigate` covers history, a `matchMedia` closes the panel when the viewport widens past the breakpoint, and the closed panel is `inert`. The handle (`.nav-handle`) is the theme toggle's stone with **two** strokes that fold into a cross. Stagger delays come off an inline `--i` per item; `prefers-reduced-motion` flattens durations and drops the delays. See `project-status-2026-09-10.md`.
- **The packaging no longer matches the header** (2026-08-25). `packaging-branding-2026-08-24.py` composited the *previous* lockup — faceted low-poly `magatama-mark.svg` plus Cormorant Garamond type — onto the tube and both pouches. The header now carries the illustrated rounded stone and outlined geometric lettering. `magatama-mark.svg` is still live for that script. Closing the gap is a separate pass; see `project-status-2026-08-25.md`. Related and open: the WebGL hero bead is still the faceted stone, so two drawings of the same object appear on one page.
- Brand order is settled (2026-08-26, commit `5ad86c6`): **Matcha Tonoki**, following the domain and the drawn logo. The footer, page titles, meta description, hero subtitle and README were moved over. Deliberately left alone: `package.json` (`name: "tonoki-matcha"`) and the repo `iaeou/tonokimatcha` — identifiers, not copy. *Tonoki* alone stays wherever it means the lineage rather than the product: the dignified tree, the Tonoki-no-muraji, the Tonoki Club.
- Navigation, footer, landing content, the order desk at `/request` (`/club` is a 308 redirect), the grower at `/grower`, the heritage at `/lineage`, the Eternal Legacy hall at `/legacy`, and a hall per presentation at `/vessels/[slug]`.
- Vessel data lives in `src/lib/data/vessels.ts` (`Vessel`, `vessels`, `findVessel`) so the landing card and its detail panel cannot drift apart. Slugs are both the URL and the `view-transition-name`, so a collision would break deep links *and* abort the morph — there is a test guarding uniqueness.
- Vessel cards carry a permanent action line, `OPEN THE VESSEL →` (Jaume's call, 2026-07-26: hover does not exist on touch, so the invitation must be visible at rest). The whole card is the target via an `::after` stretched from that link, which needs `z-index: 1` to sit above the photograph's hover `scale()`. Opened, the photograph is a `<button>` that closes the vessel.
- Single-product model (2026-07-25): the landing page carries `#collection` ("The Leaf / A Single Degree", one `.leaf-panel` for Tonoki Ceremonial, cert `TKC-0001`) and `#vessels` ("The Vessels / Three Presentations", `.vessel-card` grid for the 2 g sachet, 25-sachet tube, and 30 g pouch, kanji 器). Quality and packaging are deliberately separate sections — collapsing them back into one grid reintroduces the "three degrees" misreading. The `#collection` anchor is retained for inbound links. Packaging photos in `static/images/packaging/` are unbranded supplier samples pending real photography.
- Vanilla CSS theme system with **light as the default** (Jaume's call on 2026-07-25: the sanctuary opens in daylight paper). Only an explicit toggle press is persisted, under `localStorage['tonoki-theme-choice']`, and an inline `app.html` script applies it before first paint (no FOUC). Store in `src/lib/stores/theme.ts` (`DEFAULT_THEME`, `STORAGE_KEY`). The legacy `tonoki-theme` key auto-persisted resolved defaults, pinning returning visitors to a stale theme, so `initialize()` deletes it on load. Never persist a theme the visitor did not choose — otherwise future default changes can never reach anyone who already visited.
- Fluid typography tokens and Google webfont stacks with system fallbacks in `src/lib/styles/typography.css`.
- The hero bead is the **illustrated Magatama** (2026-08-25), the same character as the header icon: a bevelled ink slab with the logo artwork painted on both faces, built by `createMagatamaIconGeometry()` from `magatama-icon-data.ts` (baked from `static/matchaTonoki-logo.svg`). The ink outline is not a layer — the paint is inset and the slab showing through *is* the line, so its weight is the distance between colour and silhouette, not a knob. The colour grows 0.033 before being clipped so its edge lands exactly on the bevel start (0.045): keep them apart and you get two concentric lines with a crease between them. That growth must stay under the artwork's ~0.078 inset — flooding past it leaks green into the tail curl and stem, which are solid ink. Front paint has the ink subtracted (independent simplification otherwise shows paint as bright hairlines under the ink); back paint is not punched, or the reverse grows a face. Ink is `#2e7043`, and `icon.envMapIntensity` is 0.25 because the jade key at 2.2 lifts low-albedo ink to grey. Selected by `MAGATAMA_TUNING.icon.enabled`; the faceted stone and smooth jade bead remain selectable behind it. See `project-status-2026-08-25b.md` and `-25c.md`.
- Procedural Magatama geometry with a stout-comma bezier silhouette, circular suspension hole, and centralized tuning in `src/lib/three/magatama-tuning.ts`. The current material uses translucent mid-hisui jade (`color: 0x2e6b3e`, `opacity: 0.3`, `roughness: 0.2`, `transmission: 0.5`, `thickness: 0.3`, `ior: 1.61`, `clearcoat: 0.9`) and renders at restrained museum proportions via reduced scene scales (~45% viewport height on desktop).
- Procedural HDRI environment (`RoomEnvironment` baked through `PMREMGenerator` into `scene.environment`, no external `.hdr` asset) so the Magatama's `transmission`/`clearcoat` refract real lighting. Intensity and Y-rotation tunable under `MAGATAMA_TUNING.environment`.
- Postprocessing chain via pmndrs `postprocessing`: `EffectComposer` (`frameBufferType: HalfFloatType`, canvas transparency preserved) with a `RenderPass` and one `EffectPass` combining `BloomEffect` (luminance threshold above the cream stage so only jade highlights glow) and a premultiplied `NoiseEffect` film grain that leaves transparent pixels untouched. All knobs under `MAGATAMA_TUNING.postprocessing`; pure creators (`createEnvironmentSettings`, `createBloomOptions`, `createGrainOptions`) in `scene-config.ts` are unit-tested.
- GPU particle system using custom vortex shaders for earth-to-jade lineage transition.
- GSAP hero reveal, Magatama floating animation, ambient pointer rotation, drag-only multi-axis Magatama rotation, and ScrollTrigger links.
- Lenis smooth scrolling via `src/lib/animations/smooth-scroll.ts`: lazily imported, GSAP ticker drives `lenis.raf`, `ScrollTrigger.update` on scroll, `anchors: true` for in-page cues, native touch scrolling preserved (`syncTouch: false`), fully disabled under `prefers-reduced-motion`. Tuning lives in `createSmoothScrollOptions()`. The live instance is registered (`setActiveScroll`) so overlays can hold the hall still through `pauseSmoothScroll` / `resumeSmoothScroll`; both are no-ops when smooth scroll never started. **Pausing Lenis is not a scroll lock on a phone** — `syncTouch: false` leaves touch scrolling to the browser, so a caller must lock the document as well (see the mobile menu below).
- View Transitions are centralised in `src/lib/animations/view-transitions.ts`. Every transition is *typed* (`theme`, `forward`, `backward`, `vessel`, `ceremony`) and the type is mirrored onto `documentElement.dataset.viewTransition`, because `:active-view-transition-type()` is newer than the API itself and would silently drop the styling in browsers that can still run the transition. All CSS keys off `:root[data-view-transition='…']`.
  - Theme swap (`theme`): a blurred circle grows from the toggle, an SVG radial-gradient mask animated by `circle-blur-reveal`. Size and position animate together so the circle stays centred on the press; origin comes from `--reveal-x` / `--reveal-y` via `setRevealOrigin()`.
  - Navigation (`forward` / `backward`): direction is derived from path depth, with a browser back gesture always reading as backward. Header, brand, toggle, footer, the certification seal (`legacy-seal`), and the Horiguchi valley photograph (`grower-field`, morphing between `.grower-window__media` on `/` and `.grower-plate--primary .grower-plate__media` on `/grower`) take `view-transition-name` **only during navigation** — naming them permanently carves them out of the root snapshot and punches a hole in the theme circle. The WebGL stage is excluded from the snapshot (`view-transition-name: none`) so the Magatama keeps rendering instead of freezing as a flat image.
  - Vessels (`vessel`): opening a vessel is shallow routing (`pushState` + `page.state.vessel`) so the URL stays linkable and the back gesture closes it; the card's photograph and the panel's share a per-slug name and morph. `/vessels/[slug]` also exists as a real hall for direct visits and no-JS. A card yields its name whenever a detail is on screen — one name may only be claimed once per snapshot, or the whole transition aborts.
  - Ceremony (`ceremony`): the movements swap with the same circle-blur mask, grown from the numeral (or the way) pressed. Switching way resets `index` to 0 — step four exists only in the long way. The state change is flushed with `await tick()` inside the transition callback, otherwise Svelte's async DOM update lands after the snapshot.
  - Closing a vessel restores the reading position **inside** the transition callback, after awaiting the `popstate` — smooth scrolling means the browser's own restoration lands at the top. Restoring afterwards leaves the incoming snapshot captured at the top of the page, the destination card off screen, and the closing morph with nowhere to travel; that is what makes closing feel like a cut. The browser's back gesture never passes through `close()`, so an effect covers that path.
  - Everything degrades to an instant update where the API is missing or `prefers-reduced-motion: reduce` is set.
- Focused Vitest coverage for theme logic, hero animation options, Three.js config, Magatama geometry, particle attributes, navigation direction, transition-type mirroring, and vessel data integrity.
- Branded webfont pairing — Cormorant Garamond for English ceremonial display, Noto Serif JP as the mincho heritage fallback, and Zen Kaku Gothic New + Inter for body/UI text — loaded via Google Fonts with `preconnect` and `display=swap`.
- Vite manualChunks splits `three` and `gsap` into their own async chunks so the initial page shell loads independently of WebGL.
- Typography reveal via `src/lib/animations/typography-reveal.ts` (`typographyReveal` Svelte action). The live mode is `sumi`: per-letter blur/opacity/scale reveal (ink crystallising on washi), used on the hero h1/eyebrow and all Section h2s/eyebrows; h2s also draw a `kintsugi` gold seam (deterministic SVG `pathLength` dashoffset). Legacy `rise`/`breath` modes remain in the module but are unused, pending deletion after Jaume's sign-off. IntersectionObserver-triggered once, reduced-motion-safe, synchronous pre-hide.
- Drawn figures behind each Section headline via `figure-drift.ts` — scrubbed 0 → 5% opacity → 0 with a downward drift across the hall, same motion the ghost kanji had. **They replaced those kanji on 2026-09-09** (Jaume's call): one character per hall was a private language, and eleven of them read as decoration rather than as the house. Three of Jaume's drawings now do the work — `oriental`, `samurai`, `wa` in `static/images/figures/` (native ≈700px + a 480 variant, trimmed of their paper margin), catalogued in `src/lib/data/figures.ts`, chosen per hall with `<Section figure="…">`.
  - Three figures for eleven halls means they repeat. The assignment is deliberate, not cyclic — samurai guards lineage and provenance, oriental holds the leaf and the objects, wa carries ceremony and welcome — and **no two neighbouring halls on a page share one**. Check that when adding a hall. `#ceremony` is samurai rather than the obvious wa precisely because wa holds the backdrop across that stretch.
  - **Only one drawing is ever on screen.** The halls read `--backdrop-presence` (written on the root by `Hero.svelte`; it was `max(drawing, figure)` while Osaka was in the relay, and is just the figure now) through `.section__figure-holder`, whose opacity is `1 - presence`. GSAP owns the image's own opacity for the parallax, so the veto needs its own element — the two cannot share a property. Hero removes the custom property on destroy: left behind on a client-side navigation it would hold the other routes' figures down for a page that has no backdrop at all.
  - **A figure is whole whenever it is on screen** (2026-09-10, Jaume's call). It was drawn on by a wiping mask edge from the crown and lifted off the same way; caught mid-sweep it read as a half-loaded image rather than as ink. The wipe and the horizontal mask that thinned its shoulder are both gone. It now arrives and leaves by moving and by an even fade over `fadeShare` (0.16) of the scrub at each end, holding full ink for the two thirds between. Protecting the copy is position's job now, not a mask's — hence the deeper right-edge bleed.
  - **The files carry real alpha, and nothing blends.** `mix-blend-mode: multiply` went with the masks: only ~55% of each scan was pure white, and the 250–254 paper around it multiplied into the cream and drew a faint rectangle around every figure — invisible while the horizontal mask hid the edge, obvious the moment it was removed. `static/images/figures/*.webp` are now ink-on-transparent (alpha = inverted luminance, colour flat black, lossless because alpha is stored losslessly either way). Dark theme is `filter: invert(1)` alone. **Do not reintroduce a blend mode here** — regenerate the alpha instead.
  - **One hall's figure is a film** (2026-09-10, trial of one). `#vessels` carries a gently animated loop of the same drawing; every other hall keeps its still. The film is a property of the *hall*, opted into with `<Section filmed>` — `oriental` stands in four halls, and filming the drawing rather than the room silently put two videos on the landing page.
    - **The alpha is derived on the GPU, not shipped.** Measured on the source: the same frames as VP9 *with* an alpha channel came to 3.2 MB against 366 kB opaque, and the size did not move between crf 46 and 56 — the alpha plane is the whole cost. Safari would then need a second HEVC-with-alpha encode, which only Apple's encoder makes. So `figure-film.ts` plays an ordinary opaque H.264 (654 kB, hardware-decoded everywhere) and a one-line fragment shader turns ink darkness into alpha — the same rule the still `.webp` files were built on.
    - **The encode must land empty paper on exactly 255.** The source scan was only 0.2% pure white with a warm cast in one corner; a curve (`0/0 0.72/0.86 0.88/1 1/1`) fixes that, verified by sampling a paper-only patch across all 192 frames (min 255, 0% impure). At 250 the derived alpha would be 0.02 and the whole video rectangle would show as a veil — the exact bug the stills were rebuilt to remove.
    - **The loop is made, not found.** The source does not loop: the seam between its last and first frame measured 23.4 on a 0-255 scale against 5.4 for an ordinary frame step. Ping-pong (`split` → `reverse` → `concat`) makes it seamless at the cost of doubling the duration.
    - Full recipe: `scale=480:-2,fps=18,curves=all='0/0 0.72/0.86 0.88/1 1/1'` then ping-pong, `libx264 -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart`. The poster is frame 0 of the finished loop, luma→alpha, saved lossless as `{id}-film.webp`.
    - It only fetches and decodes within `25%` of the viewport, and `prefers-reduced-motion` skips the video entirely — the still underneath is already the whole drawing.
  - They **parallax**: 250% of the figure's own height, symmetric about the anchor, scrubbed to scroll and measured at a 0.75 ratio — the page travels 1833 px while the figure travels 1373 px on screen. The kanji managed 24% and a first pass at 92% still read as a nudge. Spilling past the hall's bounds is harmless because the wipe has closed at both ends.
  - **The anchor is the hall's middle** (`top: 50%`, with the matching −50% carried in `anchorYPercent` because GSAP owns the transform), and this is load-bearing. The scrub runs `top bottom` → `bottom top`, so the ink peaks when the hall's middle crosses the screen's middle; anchoring anywhere else puts the peak where nobody is looking. Inherited from the kanji, the figures hung at `top: 4%` — fine when a hall was one screen tall, wrong now that they are two. Measured on the page: at full ink the figure's top sat **361 px above the viewport**, 36% of it on screen, showing its feet. After the fix it measures 62–75% on screen at peak in every landing hall. **If the halls change height, re-measure this** rather than trusting the percentage.
  - The drawing **hangs off the right edge** (`right: clamp(-5rem, -3vw, -1rem)`, width up to 30rem) behind a horizontal mask that holds its left shoulder at 30%. That is what buys the ink: copy reaches x=1322 in the Ways hall on a 1496 px screen and the figure used to start at 990, so four fifths of it sat behind a column of text and it could not be raised above 0.05 — present but not seen. Now it is 0.11.
  - Peak opacity dropped from the kanji's 0.07 to 0.05: these drawings cover roughly a quarter of their box in ink where a character covered a fraction of it, so the same number would stain the copy.
  - Ink, not photograph, exactly as the Osaka skyline: `mix-blend-mode: multiply` in light, `invert(1)` + `screen` in dark. Decorative, so `alt=""` and `aria-hidden`.
- Reading-band focus via `focus-scrub.ts` on section bodies: paragraph-like elements scrub opacity 0.24 → 1 between `top 92%` and `top 58%`, 1:1 with scroll.
- Scroll-reactive scene: the camera dollies along `createCameraPath()` (damped offsets, `animation.cameraDolly`), and scroll velocity briefly boosts bloom/grain/particle size (`MAGATAMA_TUNING.velocity`).
- Kofun constellation: while scrolling The Lineage, the lineage particles migrate into the Daisenryō keyhole silhouette (`createKofunConstellationPositions`, `aKofun` attribute, counter-rotated via `uKofunCancelY` to face the visitor), peaking mid-section and dissolving on exit. Tuning under `particles.kofun`.
- Pointer wind: the particle cloud parts around the cursor (gaussian falloff in `vortex.vert`, `particles.wind` tuning), gentler while the constellation holds.
- Sonic Magatama: dragging the bead strikes quiet jade-bell tones — `src/lib/audio/jade-bell.ts`, Tone.js FMSynth → -16 dB → 5.5 s reverb, D-minor pentatonic picked by pointer height, strikes gated by drag distance + time. Tone.js loads lazily on the first grab (gesture unlocks the AudioContext). Timbre knobs in `JADE_BELL_TUNING`.
- Ceremonial cursor trail: `CursorTrail.svelte` fixed-canvas overlay + pure logic in `cursor-trail.ts` — gold ink motes dissolve behind fine pointers; disabled for touch and reduced motion.
- The latest visual reference is `.agents/docs/magatama-reference-geometry-2026-05-26.jpg`; older transient WebGL screenshots were removed to keep the agent docs focused.

## The Request Form (2026-09-15)

`/request` posts to a real server action. Supabase (`public.requests`) is the
record and an optional Resend email is the doorbell; the insert throws, the
email never does. Required: name, email, request. Optional: phone, business.

- Server-only code lives in `src/lib/server/` — `request-form.ts` (pure
  validation, tested) and `request-inbox.ts` (Supabase + Resend). Shared
  field limits are in `src/lib/data/request-fields.ts`, because a component
  may not import from `$lib/server`.
- Env (all set in Vercel for Production, Preview and Development):
  `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`,
  `REQUEST_NOTIFY_TO`, `REQUEST_NOTIFY_FROM`; `SUPABASE_REQUESTS_TABLE` is
  optional. Never prefixed `PUBLIC_`. See `.env.example`.
- Mail: notifications go to `request@matchatonoki.com` (Cloudflare Email
  Routing → Jaume's Gmail) and are sent from `request@send.matchatonoki.com`
  (Resend, eu-west-1). The sending domain is a **subdomain on purpose** —
  Email Routing owns the root's MX and SPF, and verifying the root in Resend
  would collide with it.
- RLS is on with no policies: only the service-role key writes. Do not add an
  anon insert policy.
- Table DDL: `.agents/docs/request-form-supabase-2026-09-15.sql`. Detail and
  the verification log: `project-status-2026-09-15b.md`.

## Supabase Inactivity Keepalive (2026-10-07, upgraded 2026-12-17)

Supabase Free Tier flags projects with low user database activity over 7 days and
pauses them. Because Supabase is only written to when someone submits `/request`,
quiet periods triggered Supabase's weekly warning email ("scheduled to be paused").
An audit on 2026-12-17 (verified directly in Supabase `edge_logs` via the Supabase
MCP plugin on org `The Most Important` / `yvmzrafvooixbjqiiylf`) proved that the
initial `0 5 * * *` cron was firing once daily (`05:37 UTC`), keeping the project
from hard-pausing across 10+ weeks, yet still tripped weekly low-activity warning
emails because 1 `SELECT id LIMIT 1` per 24 hours (7 minimal reads/week, `0` writes)
fell below Supabase's weekly *"sufficient user database activity"* threshold.

- **Self-cleaning Read/Write Transaction Cycle** (`src/lib/server/supabase-keepalive.ts`):
  Each heartbeat executes 4 operations against Supabase:
  1. `POST /rest/v1/${TABLE}?on_conflict=id` (`UPSERT` of deterministic transient
     probe UUID `00000000-0000-4000-8000-000000000001` with `source = 'supabase-keepalive'`
     and `status = 'archived'`) — writes real WAL + index tuples and acts as a write-path canary.
  2. `GET /rest/v1/${TABLE}?select=id,source,created_at&limit=5` (`Prefer: count=exact`)
     — guaranteed to scan and return `>= 1` real Postgres tuple (`tup_returned >= 1`).
  3. `DELETE /rest/v1/${TABLE}?id=eq.<PROBE_ID>&source=eq.supabase-keepalive` inside
     `finally` — second write transaction while leaving `public.requests` completely
     free of synthetic rows at rest.
  4. `GET /auth/v1/settings` — best-effort GoTrue Auth service heartbeat via Kong.
- **Endpoint**: `src/routes/api/cron/keepalive/[[slot]]/+server.ts` serves both
  `/api/cron/keepalive` and `/api/cron/keepalive/<slot>` with `Cache-Control: no-store`.
- **4x Daily Staggered Vercel Cron (28 cycles / 112 Supabase operations per week)**:
  - **Vercel Cron** (`vercel.json`): 4 staggered daily cron entries (`dawn` 02:00,
    `morning` 08:00, `afternoon` 14:00, `night` 20:00 UTC) — each runs once/day to
    comply with Vercel Hobby limits while guaranteeing 6-hourly database writes & reads.
  - **Optional Secondary External Scheduler**: Ready-to-use GitHub Actions workflow
    template lives at `scripts/github-workflow-supabase-keepalive.yml` (local Git HTTPS
    OAuth token lacks GitHub's `workflow` scope to push `.github/workflows/` directly;
    can be dropped into `.github/workflows/supabase-keepalive.yml` in the GitHub UI, or
    any external ping monitor can poll `https://matchatonoki.com/api/cron/keepalive/external`).
- **Security**: If `CRON_SECRET` is set in Vercel (and optionally GitHub Actions
  secrets), the route verifies `Authorization: Bearer ${CRON_SECRET}`.
- **Live Production Verification**: Confirmed in Supabase `edge_logs` and
  `pg_stat_user_tables` on 2026-12-17 that Vercel automatically executed the scheduled
  `afternoon` (`14:47 UTC`) and `night` (`20:52 UTC`) crons (`POST 201` → `GET 200` →
  `DELETE 204` → `GET /auth/v1/settings 200`), leaving `leftover_probes = 0` and all
  real `public.requests` rows intact.
- Detail and implementation logs: `project-status-2026-10-07.md`, `project-status-2026-12-17.md`.

## SEO, Structured Data & AI Crawler Layer (2026-12-18)

Traditional search optimization and Generative Engine Optimization (GEO / novel AI crawlers & headless browser scrapers) are centralized so machine-readable metadata never drifts from the house copy:

- **Shared Head & Open Graph (`src/lib/components/SeoHead.svelte` + `src/lib/data/seo.ts`)**:
  - Emits unique `<title>`, `<meta name="description">`, `robots` snippet allowances (`max-snippet:-1, max-image-preview:large, max-video-preview:-1`), self-referencing `<link rel="canonical">`, `<link rel="alternate" type="text/plain" href="https://matchatonoki.com/llms.txt">`, Open Graph (`1200×630` `.jpg` plates in `static/images/og/`), Twitter/X `summary_large_image` cards, and safely serialized `application/ld+json`.
  - Schema.org `@graph` entities cover `Organization` (`Matcha Tonoki`, FSSC 22000 `TKC-0001`), `Organization` (`Horiguchi Seicha`, `31.5°N` Kagoshima `GeoCoordinates`, MAFF Prize, T-Pole FSSC 22000 & ASIAGAP), `WebSite`, `ProductGroup` + `Product` variants for all three vessels (omitting synthetic storefront prices to respect the by-request allocation model), `ItemList` of `HowTo` preparation ways, `VideoObject` for `horiguchi-method.mp4`, and `BreadcrumbList`.
- **Static Edge Prerendering**:
  - `/`, `/grower`, `/lineage`, `/legacy`, and `/vessels/[slug]` (`entries()` from `vessels.ts`) export `prerender = true` so human visitors, Googlebot, and tight-timeout AI retrieval bots receive `<25 ms` CDN HTML instead of cold-starting a serverless function. Only `/request` (form action) and `/api/cron/keepalive/[[slot]]` stay dynamic.
- **Semantic Heading & ARIA Hardening**:
  - `Section.svelte` accepts `headingTag?: 'h1' | 'h2'` (default `'h2'`), giving `/grower`, `/lineage`, `/legacy`, and `/request` a single semantic `<h1>` styled identically via `.section__inner > h1, .section__inner > h2`. `VesselDetail.svelte` renders `<h2>` when opened as a shallow-routed modal over `/` and `<h1>` on standalone `/vessels/[slug]`.
  - `Navigation.svelte` includes `<span class="visually-hidden">Matcha Tonoki</span>` inside `.navigation__brand` so DOM-to-Markdown scrapers extract the brand anchor rather than an empty link.
  - `typography-reveal.ts` preserves an intact `aria-label` on split headings, marks `.sumi-word` / `.reveal-word` with `aria-hidden="true"` to prevent character-by-character ARIA fragmentation, and skips `opacity: 0` pre-hiding (alongside `focus-scrub.ts`) when `isAutomatedCrawler()` detects WebDriver or headless/search/AI bot User-Agents.
- **Prerendered Crawler & LLM Endpoints (`src/lib/data/crawlers.ts`)**:
  - `/robots.txt`: welcomes search and AI retrieval/training bots (`OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `Claude-SearchBot`, `Claude-User`, `ClaudeBot`, `PerplexityBot`, `Perplexity-User`, `Google-Extended`, `Applebot`, `Applebot-Extended`), blocks `/api/` and noisy scrapers (`Bytespider`, `CCBot`), and leaves `/alts/` crawlable so its `noindex` meta tag is honored.
  - `/sitemap.xml`: lists all 8 canonical public URLs with Google Image sitemap (`xmlns:image`) entries, excluding `/alts/*`, `/club`, and `/api/*`.
  - `/llms.txt` and `/llms-full.txt`: dynamically compiled from `vessels.ts`, `grower.ts`, and `ways.ts` with explicit guardrails separating Osaka's 1,500-year *Tonoki-no-muraji* name lineage from Kagoshima's `31.5°N` Horiguchi Seicha tea fields, and distinguishing both FSSC 22000 scopes.
- **Error Hall & Edge Headers**:
  - `src/routes/+error.svelte` renders a `noindex` museum-voiced error room.
  - `vercel.json` sets security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Strict-Transport-Security`), `X-Robots-Tag: noindex, nofollow, noarchive` on `/api/(.*)`, and an HTTP `Link` header on `/` advertising `/llms.txt` and `/sitemap.xml`.
- Detail log: `project-status-2026-12-18b.md`.

## Known Local Development Note

Only ever run **one** dev server on port 5173. Two at once serve the HTML from one instance and the client modules from the other; the bundle then fails to load and every effect dies together — cursor, GSAP, Lenis, transitions — with nothing wrong in the source. If the site suddenly looks inert, check `lsof -ti:5173` before suspecting the code, and start with `--strictPort` so a collision is loud rather than silent.

The workspace path contains `##`:

`/Users/jasubal/WORKS/##ILLA/tonokimatcha/*tonokimatcha.com`

`npm run check` works from the real project path. Vitest, Vite build, preview, and local dev server runs must execute from a clean mirror path because Vite can mis-resolve `#` in URLs.

The npm scripts now automate that mirror through `scripts/run-clean-path.mjs`, so these commands are safe from the real project path:

```sh
npm test
npm run build
npm run dev
```

The mirror defaults to `/tmp/tonoki-matcha-dev-src`, and it keeps ending up owned by a **different uid** than the shell running the script — `rsync: change_dir failed: Permission denied` before anything else happens. It is not a code problem: point the mirror somewhere writable, e.g. `TONOKI_MIRROR_ROOT=$HOME/tonoki-mirror`. Also note that from a Cowork mount `git` leaves a `.git/index.lock` it cannot unlink unless file deletion has been granted for the folder, and a stale lock blocks the next commit.

**`NODE_ENV=production` is set in this shell environment, and it breaks all three commands.** npm derives `omit=dev` from it and skips every devDependency — `@sveltejs/adapter-auto`, `vitest`, `svelte-check`, `three`, `gsap` — so the mirror installs 9 packages instead of 200 and the tooling fails with "Cannot find package". There is no `.npmrc` involved; it is purely the environment variable, and it masquerades as a broken lockfile or a corrupt `node_modules`. Until the environment is changed, prefix every command:

```sh
NODE_ENV=development npm run check
NODE_ENV=development npm test
NODE_ENV=development npm run build
```

If the mirror was already populated by a bad run, `rm -rf /tmp/tonoki-matcha-dev-src` before retrying.

The runner syncs the source tree to `/tmp/tonoki-matcha-dev-src`, installs dependencies there with `npm ci` when `package.json` or `package-lock.json` changes, and then runs the requested local binary from the mirror. Extra arguments still work, for example `npm test -- src/lib/stores/theme.test.ts` or `npm run dev -- --port 5174`.
