<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import VesselDetail from '$lib/components/VesselDetail.svelte';
  import { createVesselPageTitle, createVesselStructuredData } from '$lib/data/seo';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();

  let pageTitle = $derived(createVesselPageTitle(data.vessel));
  let pageDescription = $derived(
    `Matcha Tonoki single-degree ceremonial organic matcha (${data.vessel.format}): ${data.vessel.description}`
  );
  let jsonLd = $derived(createVesselStructuredData(data.vessel));
</script>

<SeoHead
  title={pageTitle}
  description={pageDescription}
  pathname={`/vessels/${data.vessel.slug}`}
  ogImage={data.vessel.ogImage}
  ogImageAlt={data.vessel.alt}
  ogType="product"
  {jsonLd}
/>

<section class="section vessel-hall">
  <VesselDetail vessel={data.vessel} />
</section>
