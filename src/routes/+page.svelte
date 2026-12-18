<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { goto, pushState } from '$app/navigation';
  import { page } from '$app/state';
  import Ceremony from '$lib/components/Ceremony.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Section from '$lib/components/Section.svelte';
  import SeoHead from '$lib/components/SeoHead.svelte';
  import VesselDetail from '$lib/components/VesselDetail.svelte';
  import { startTypedViewTransition } from '$lib/animations/view-transitions';
  import { growerWindow } from '$lib/data/grower';
  import { createHomeStructuredData, createVesselPageTitle } from '$lib/data/seo';
  import { vessels, type Vessel } from '$lib/data/vessels';

  const HOME_TITLE = 'Matcha Tonoki — Single-Estate Ceremonial Organic Matcha from Kagoshima';
  const HOME_DESCRIPTION =
    'One tea only: single-degree ceremonial organic matcha — first-flush (ichibancha) leaf grown pesticide-free by Horiguchi Seicha in Kagoshima (31.5°N) and granite stone-milled at 30 g per hour under FSSC 22000.';
  const homeJsonLd = createHomeStructuredData();

  const leafOrigin =
    'Ceremonial organic matcha is decided in the field before a stone ever touches it. Ours comes from one grower — Horiguchi Seicha, in Kagoshima at 31.5°N — where spring opens weeks early and three hundred hectares are farmed without chemical pesticides.';

  const tea = {
    name: 'Ceremonial Organic Matcha',
    degree: 'Single Degree',
    description:
      'One tea only, and it is the top of the tree: ceremonial organic matcha from ichibancha, the first flush, picked once a year and never cut with a later harvest. There is no second tier beneath it because we do not sell one.',
    milling:
      'Steamed into pure tencha beside the rows, the leaf is granite stone-milled at thirty grams an hour — slow enough that friction never warms the powder — and sealed at once under a single certificate.',
    pillars: [
      {
        label: 'Why Ceremonial',
        body: 'Late-April kabuse-shaded ichibancha, stripped of stems and veins into pure tencha and stone-milled at 30 g/hr — sweet enough for water alone.'
      },
      {
        label: 'Why Organic',
        body: 'Cultivated without synthetic pesticides under mechanical Smart IPM (“Tea Rangers”: water, wind, and rice bran) across Horiguchi’s Kagoshima estate.'
      }
    ],
    marks: [
      { label: 'Classification', value: 'Ceremonial Organic Matcha — Single Degree' },
      { label: 'Grower', value: 'Horiguchi Seicha · Kagoshima (31.5°N)' },
      { label: 'Harvest', value: 'Ichibancha — first flush, once a year' },
      { label: 'Cultivation', value: 'Organic, kabuse shade-grown, Smart IPM' },
      { label: 'Milling', value: 'Granite stone, 30 g per hour' },
      { label: 'Certificate', value: 'TKC-0001 · FSSC 22000' }
    ]
  };

  /**
   * Why the first flush is the expensive one. Sunlight turns theanine — the
   * amino acid behind matcha's sweetness and its calm — into catechins, which
   * are what taste bitter. A tea bush spends the winter dormant, storing
   * theanine; the first cut takes that stored sweetness away with it, and every
   * later cut grows under a stronger sun on a plant that has less left to give.
   */
  const harvests = [
    {
      name: 'Ichibancha',
      when: 'First flush · late April',
      note: 'The winter’s store, cut once. Highest in theanine, lowest in bitterness — the only harvest with enough stored sweetness for pure ceremonial organic matcha, and the only harvest we buy.',
      ours: true
    },
    {
      name: 'Nibancha',
      when: 'Second flush · June',
      note: 'The regrowth, under a stronger sun. More catechin, less theanine — brisker, sharper, and cheaper.',
      ours: false
    },
    {
      name: 'Sanbancha',
      when: 'Third flush · July',
      note: 'Thinner again. Usually bound for blends, bottled tea and everyday grades.',
      ours: false
    },
    {
      name: 'Bancha',
      when: 'Late leaf and stem',
      note: 'What is left when the season is spent. An honest daily tea — but not a ceremonial one.',
      ours: false
    }
  ];

  /**
   * Two halls left this page for rooms of their own. Anchors cannot be
   * redirected by the server, so the links printed in older pages — and in
   * anyone's bookmarks — are caught here on arrival and forwarded.
   */
  const MOVED_ANCHORS: Record<string, string> = {
    '#lineage': '/lineage',
    '#guardian': '/request'
  };

  onMount(() => {
    const moved = MOVED_ANCHORS[window.location.hash];
    if (moved) goto(moved, { replaceState: true });
  });

  const openVessel = $derived(page.state.vessel);

  /**
   * Opening a vessel is a change of state, not of place: the card's image
   * morphs into the detail panel while the landing page stays underneath.
   * The URL still changes, so the vessel remains linkable and the browser's
   * back gesture closes it. Without JavaScript the same link simply loads
   * `/vessels/<slug>` as its own hall.
   */
  /**
   * Where the visitor was standing when the vessel was opened. Smooth scrolling
   * runs the page from its own loop, so the browser's restoration on the way
   * back lands at the top instead of the grid — the shelf is put back by hand.
   */
  let scrollBeforeOpen = 0;

  function open(event: MouseEvent, vessel: Vessel) {
    // Let modified clicks (new tab, download, middle button) behave natively.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }

    event.preventDefault();
    scrollBeforeOpen = window.scrollY;

    startTypedViewTransition({
      types: ['vessel'],
      // The vessel is already in hand — no need to fetch the hall's data.
      update: () => pushState(`/vessels/${vessel.slug}`, { vessel })
    });
  }

  /** Resolves once the history entry has actually been popped. */
  function stepBack() {
    return new Promise<void>((resolve) => {
      window.addEventListener('popstate', () => resolve(), { once: true });
      history.back();
    });
  }

  function close() {
    const target = scrollBeforeOpen;
    scrollBeforeOpen = 0;

    startTypedViewTransition({
      types: ['vessel'],
      update: async () => {
        await stepBack();
        // Inside the callback, so the incoming snapshot already has the grid
        // back under the panel. Restore it afterwards and the photograph would
        // morph towards a card that is not on screen yet — which is exactly
        // what made closing feel like a cut.
        if (target) window.scrollTo({ top: target, behavior: 'instant' });
        await tick();
      }
    });
  }

  // The browser's own back gesture closes the vessel without passing through
  // close(), so the reading position is put back here instead.
  $effect(() => {
    if (openVessel || !scrollBeforeOpen) return;

    const target = scrollBeforeOpen;
    scrollBeforeOpen = 0;
    requestAnimationFrame(() => window.scrollTo({ top: target, behavior: 'instant' }));
  });
</script>

<SeoHead
  title={openVessel ? createVesselPageTitle(openVessel) : HOME_TITLE}
  description={openVessel ? openVessel.description : HOME_DESCRIPTION}
  pathname="/"
  jsonLd={homeJsonLd}
/>

<Hero />

<!--
  All that is left here, and all a first-time visitor needs, in the order they
  need it: where the leaf grows and why only the first flush is cut, what the
  finished single-degree tea is, how you make it, and how it is sold. The
  heritage moved to /lineage — it is why the house exists, not why anyone would
  buy the tea.
-->
<Section
  id="leaf"
  className="leaf-section"
  eyebrow="The Leaf"
  title="One Field, First Flush"
  figure="samurai"
>
  <p class="leaf-lede">{leafOrigin}</p>

  <article class="grower-window" aria-labelledby="grower-window-title">
    <figure class="grower-window__media">
      <img
        src={growerWindow.plate.src}
        srcset={growerWindow.plate.srcset}
        sizes="(min-width: 900px) 32rem, (min-width: 760px) 46vw, 92vw"
        width={growerWindow.plate.width}
        height={growerWindow.plate.height}
        alt={growerWindow.plate.alt}
        loading="lazy"
        decoding="async"
      />
    </figure>

    <div class="grower-window__body">
      <p class="grower-window__eyebrow">{growerWindow.eyebrow}</p>
      <h3 id="grower-window-title" class="grower-window__title">{growerWindow.name}</h3>
      <p class="grower-window__summary">{growerWindow.summary}</p>

      <dl class="grower-window__pillars">
        {#each growerWindow.pillars as pillar (pillar.label)}
          <div>
            <dt>{pillar.label}</dt>
            <dd>{pillar.value}</dd>
          </div>
        {/each}
      </dl>

      <a class="text-link grower-window__open" href="/grower">
        Meet the grower
        <span class="vessel-card__open-mark" aria-hidden="true">→</span>
        <span class="visually-hidden">: {growerWindow.name} in Kagoshima</span>
      </a>
    </div>
  </article>

  <div class="harvests">
    <h3 class="harvests__title">Why the first flush</h3>
    <p class="harvests__lede">
      Sunlight turns theanine — the amino acid behind matcha's sweetness and its steady calm — into
      the catechins that taste bitter. A bush spends the winter dormant, storing theanine up. The
      first cut takes that store away with it; every later cut grows under a stronger sun on a plant
      with less left to give.
    </p>
    <ol class="harvests__list">
      {#each harvests as harvest (harvest.name)}
        <li class="harvest" class:harvest--ours={harvest.ours}>
          <p class="harvest__when">{harvest.when}</p>
          <h4>
            {harvest.name}
            {#if harvest.ours}<span class="harvest__flag">Ours</span>{/if}
          </h4>
          <p class="harvest__note">{harvest.note}</p>
        </li>
      {/each}
    </ol>
  </div>
</Section>

<Section
  id="collection"
  className="tea-section"
  eyebrow="The Tea"
  title="A Single Degree"
  figure="oriental"
>
  <article class="leaf-panel">
    <p class="leaf-panel__type">{tea.degree}</p>
    <h3>{tea.name}</h3>
    <p class="leaf-panel__lede">{tea.description}</p>
    <p class="leaf-panel__origin">{tea.milling}</p>
    <div class="degree-pillars">
      {#each tea.pillars as pillar (pillar.label)}
        <div class="degree-pillar">
          <h4 class="degree-pillar__label">{pillar.label}</h4>
          <p class="degree-pillar__body">{pillar.body}</p>
        </div>
      {/each}
    </div>
    <dl class="certificate">
      {#each tea.marks as mark (mark.label)}
        <div>
          <dt>{mark.label}</dt>
          <dd>{mark.value}</dd>
        </div>
      {/each}
    </dl>
  </article>
</Section>

<!-- className widens only this hall's body: three columns inside the 42rem
     reading measure are 200px each, which is a column of one word. -->
<!-- Not `wa`: that is the figure holding the backdrop across this stretch, and
     the same drawing twice on one screen reads as a mistake. -->
<Section id="ceremony" className="ways-section" eyebrow="How To Use" title="Three Ways" figure="samurai">
  <p class="vessels-lede">
    True ceremonial organic matcha does not need milk, sugar, or fuss to hide bitterness. Two grams,
    cold water, and fifteen seconds in a bottle will do it — and the long way is here too, for when
    the half hour is the point.
  </p>
  <Ceremony />
</Section>

<!-- The one filmed hall, for now. Its right side is the most open on the page —
     the copy stops at x=967 of 1496 — so the drawing can move without moving
     under anyone's reading. -->
<Section id="vessels" eyebrow="The Vessels" title="Three Presentations" figure="oriental" filmed>
  <p class="vessels-lede">
    The ceremonial organic matcha inside never changes. Only the vessel that carries it to the bowl.
  </p>
  <div class="collection-grid">
    {#each vessels as vessel (vessel.slug)}
      <!-- The whole card is the target, but only the action line is focusable:
           its ::after is stretched across the card, so there is one link, one
           focus ring, and a real URL in the context menu. -->
      <article class="vessel-card" data-vessel={vessel.slug}>
        <figure class="vessel-card__media">
          <img
            src={vessel.image}
            width={vessel.width}
            height={vessel.height}
            alt={vessel.alt}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <p class="vessel-card__type"><span aria-hidden="true">{vessel.key}</span> {vessel.format}</p>
        <h3>{vessel.name}</h3>
        <p>{vessel.description}</p>
        {#if vessel.note}
          <p class="vessel-card__note">{vessel.note}</p>
        {/if}
        <a
          class="text-link vessel-card__open"
          href={`/vessels/${vessel.slug}`}
          onclick={(event) => open(event, vessel)}
        >
          Open the vessel
          <span class="vessel-card__open-mark" aria-hidden="true">→</span>
          <span class="visually-hidden">: {vessel.name}</span>
        </a>
      </article>
    {/each}
  </div>
</Section>

{#if openVessel}
  <!-- The opened vessel sits over the hall it came from. Escape and the
       browser's back gesture both close it, since the state is a history entry. -->
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <div
    class="vessel-overlay"
    role="dialog"
    aria-modal="true"
    aria-label={openVessel.name}
    tabindex="-1"
    onclick={(event) => {
      // Only the ground around the vessel closes it — clicks that landed on
      // the panel itself belong to the panel. The keyboard has Escape and the
      // photograph is a real button, so no keyboard handler is missing here.
      if (event.target === event.currentTarget) close();
    }}
  >
    <VesselDetail vessel={openVessel} onclose={close} />
  </div>
{/if}

<svelte:window
  onkeydown={(event) => {
    if (event.key === 'Escape' && openVessel) close();
  }}
/>

<!--
  The landing page used to end in The Guardian, a full hall whose only content
  was a link to /request. The hall is gone; the ask is not. A band, not a room:
  the request deserves a door here, not a second telling of what is behind it.
-->
<aside class="closing-cue" id="request" aria-label="Order Tonoki">
  <p>
    Tearooms, restaurants, shops and private hosts order Matcha Tonoki’s ceremonial organic matcha
    in their own quantities and their own packaging.
  </p>
  <a class="text-link" href="/request">Start a request</a>
</aside>
