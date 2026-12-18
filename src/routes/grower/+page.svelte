<script lang="ts">
  import GrowerFieldFilm from '$lib/components/GrowerFieldFilm.svelte';
  import GrowerLatitudeDiagram from '$lib/components/GrowerLatitudeDiagram.svelte';
  import Section from '$lib/components/Section.svelte';
  import SeoHead from '$lib/components/SeoHead.svelte';
  import { fieldMarks, growerFilm, growerPlates, tenchaStages } from '$lib/data/grower';
  import { GROWER_OG_IMAGE, createGrowerStructuredData } from '$lib/data/seo';

  const growerJsonLd = createGrowerStructuredData();
</script>

<SeoHead
  title="The Grower: Horiguchi Seicha (Kagoshima, 31.5°N) — Matcha Tonoki"
  description="Matcha Tonoki’s ceremonial organic matcha comes from one grower: Horiguchi Seicha, in Kagoshima at 31.5°N, where roughly 300 hectares are farmed without pesticides under an award-winning Smart IPM regime."
  pathname="/grower"
  ogImage={GROWER_OG_IMAGE}
  ogImageAlt={growerPlates.valley.alt}
  jsonLd={growerJsonLd}
/>

<Section
  id="field"
  className="heritage-section grower-section"
  eyebrow="The Grower"
  title="Horiguchi Seicha"
  headingTag="h1"
  figure="oriental"
>
  <div class="narrative-grid grower-prose">
    <p>
      One ceremonial organic matcha means one grower. Matcha Tonoki does not blend across farms or
      seasons, so the whole of what we sell rests on a single estate in Kagoshima, at the southern
      end of Kyūshū.
    </p>
    <p>
      Kagoshima sits far enough south that its season opens weeks before the rest of Japan. Warmth
      arrives early, the ground is gently rolling rather than terraced, and water is abundant — the
      farm runs one of the country’s highest rates of sprinkler frost protection, because a single
      cold night in April can take the first flush away entirely.
    </p>
    <p>
      Horiguchi has been growing tea in Kagoshima for around seventy-five years, beginning after the
      war with black tea. Today they oversee roughly three hundred hectares — a hundred and twenty
      of their own and a hundred and eighty belonging to affiliated farmers they have grown
      alongside for decades — earning Japan’s Minister of Agriculture Prize for proving pesticide-free
      Smart IPM can hold at true agricultural scale.
    </p>
  </div>

  <div class="grower-diptych">
    <figure class="grower-plate grower-plate--primary">
      <div class="grower-plate__head">
        <span class="grower-plate__label">{growerPlates.valley.label}</span>
        <span class="grower-plate__meta">Kagoshima · 31.5° N</span>
      </div>
      <div class="grower-plate__media">
        <img
          src={growerPlates.valley.src}
          srcset={growerPlates.valley.srcset}
          sizes="(min-width: 900px) 38rem, (min-width: 760px) 56vw, 92vw"
          width={growerPlates.valley.width}
          height={growerPlates.valley.height}
          alt={growerPlates.valley.alt}
          decoding="async"
        />
      </div>
      <figcaption class="grower-plate__caption">{growerPlates.valley.caption}</figcaption>
    </figure>

    <figure class="grower-plate">
      <div class="grower-plate__head">
        <span class="grower-plate__label">{growerPlates.estate.label}</span>
        <span class="grower-plate__meta">≈ 300 ha Integrated</span>
      </div>
      <div class="grower-plate__media">
        <img
          src={growerPlates.estate.src}
          srcset={growerPlates.estate.srcset}
          sizes="(min-width: 900px) 24rem, (min-width: 760px) 38vw, 92vw"
          width={growerPlates.estate.width}
          height={growerPlates.estate.height}
          alt={growerPlates.estate.alt}
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption class="grower-plate__caption">{growerPlates.estate.caption}</figcaption>
    </figure>
  </div>

  <GrowerLatitudeDiagram />
</Section>

<Section
  id="method"
  className="grower-section"
  eyebrow="The Method"
  title="Machines Instead of Poison"
  figure="samurai"
>
  <div class="narrative-grid grower-prose">
    <p>
      The house belief is that good tea comes from a healthy environment, and they have farmed that
      way since long before it was fashionable. Rather than spraying, they built machines: one that
      blows pests off the leaf with water and wind, another that suppresses them with water and rice
      bran. The farm calls them the Tea Rangers, which is more charming than the results are —
      integrated pest management is slow, mechanical, and unglamorous work.
    </p>
    <p>
      Field sensors on a 5G network now read the rows continuously, so harvest timing, pests and
      frost are judged from measurements rather than from a walk through the field. The point is not
      novelty. It is that a farm which does not reach for pesticides needs to see trouble earlier
      than one that does.
    </p>
  </div>

  <div class="grower-diptych grower-diptych--method">
    <GrowerFieldFilm film={growerFilm} />

    <figure class="grower-plate grower-plate--square">
      <div class="grower-plate__head">
        <span class="grower-plate__label">{growerPlates.rows.label}</span>
        <span class="grower-plate__meta">Sprinkler & 5G Grid</span>
      </div>
      <div class="grower-plate__media grower-plate__media--rows">
        <img
          src={growerPlates.rows.src}
          srcset={growerPlates.rows.srcset}
          sizes="(min-width: 900px) 22rem, (min-width: 760px) 36vw, 92vw"
          width={growerPlates.rows.width}
          height={growerPlates.rows.height}
          alt={growerPlates.rows.alt}
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption class="grower-plate__caption">{growerPlates.rows.caption}</figcaption>
    </figure>
  </div>

  <article class="legacy-seal grower-seal">
    <p class="legacy-seal__standard">The Field</p>
    <dl class="certificate grower-certificate">
      {#each fieldMarks as mark (mark.label)}
        <div>
          <dt>{mark.label}</dt>
          <dd>{mark.value}</dd>
        </div>
      {/each}
    </dl>
  </article>
</Section>

<Section
  id="mill"
  className="grower-section"
  eyebrow="The Mill"
  title="Tencha Before Matcha"
  figure="wa"
>
  <div class="narrative-grid grower-prose">
    <p>
      Matcha is not a kind of leaf; it is a kind of handling. Shaded leaf is steamed and dried
      without rolling, and what comes out is tencha — flat, brittle, still recognisably a leaf. Only
      after the stems and veins are cut away does the stone take it.
    </p>
    <p>
      Horiguchi built a mill for that step alone, and the tencha and finishing factories are
      certified to FSSC 22000. This is the same standard named on our own record, and it is worth
      saying plainly which is which: theirs covers how the leaf is made, ours covers how it is
      milled, sealed and kept.
    </p>
    <p>
      From there the tencha becomes our single-degree ceremonial organic matcha: granite
      stone-milled at thirty grams an hour, sealed, and sent out under one certificate. Nothing is
      added and nothing is blended in.
    </p>
  </div>

  <figure class="grower-plate grower-plate--wide">
    <div class="grower-plate__head">
      <span class="grower-plate__label">{growerPlates.mill.label}</span>
      <span class="grower-plate__meta">“T-Pole” · FSSC 22000</span>
    </div>
    <div class="grower-plate__media">
      <img
        src={growerPlates.mill.src}
        srcset={growerPlates.mill.srcset}
        sizes="(min-width: 900px) 56rem, 92vw"
        width={growerPlates.mill.width}
        height={growerPlates.mill.height}
        alt={growerPlates.mill.alt}
        loading="lazy"
        decoding="async"
      />
    </div>
    <figcaption class="grower-plate__caption">{growerPlates.mill.caption}</figcaption>
  </figure>

  <div class="tencha-chain" aria-labelledby="tencha-chain-title">
    <h3 id="tencha-chain-title" class="tencha-chain__title">From sunlit hedge to stone</h3>
    <ol class="tencha-chain__list">
      {#each tenchaStages as stage (stage.id)}
        <li class={['tencha-stage', stage.id === 'stone' && 'tencha-stage--tonoki']}>
          <div class="tencha-stage__top">
            <span class="tencha-stage__numeral" aria-hidden="true">{stage.numeral}</span>
            <span class="tencha-stage__scope">{stage.scope}</span>
          </div>
          <h4 class="tencha-stage__name">
            {stage.name}
            <span class="way__japanese" lang="ja">{stage.japanese}</span>
          </h4>
          <p class="tencha-stage__body">{stage.body}</p>
        </li>
      {/each}
    </ol>
  </div>

  <div class="guardian-panel grower-links">
    <a
      class="text-link"
      href="https://horiguchi-tea.sakura.ne.jp/en/"
      target="_blank"
      rel="noopener noreferrer"
    >
      Visit Horiguchi Seicha
      <span aria-hidden="true">↗</span>
      <span class="visually-hidden">(opens in a new tab)</span>
    </a>
    <a class="text-link" href="/#leaf">Back to the leaf</a>
  </div>
</Section>
