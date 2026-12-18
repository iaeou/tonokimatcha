<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import Section from '$lib/components/Section.svelte';
  import SeoHead from '$lib/components/SeoHead.svelte';

  let isNotFound = $derived(page.status === 404);
  let title = $derived(
    isNotFound ? 'No Such Hall — Matcha Tonoki' : 'Something Went Quiet — Matcha Tonoki'
  );
  let heading = $derived(isNotFound ? 'No such hall.' : 'The house could not answer.');
</script>

<SeoHead
  {title}
  description="This room does not exist in Matcha Tonoki."
  pathname={page.url.pathname}
  noindex
/>

<Section
  id="error-hall"
  className="heritage-section"
  eyebrow={`Error ${page.status}`}
  title={heading}
  headingTag="h1"
  figure="wa"
>
  <div class="narrative-grid">
    {#if isNotFound}
      <p>
        There is no room at this address, or it has moved elsewhere in the house. The tea, the
        grower, the lineage and the request desk remain open from the threshold.
      </p>
    {:else}
      <p>
        Something failed while opening this room. Wait a moment and try again, or step back to the
        threshold.
      </p>
    {/if}
    <p>
      <a class="text-link" href={resolve('/')}>Return to Matcha Tonoki</a>
    </p>
  </div>
</Section>
