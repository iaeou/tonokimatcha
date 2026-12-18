<script lang="ts">
  import {
    DEFAULT_OG_IMAGE,
    DEFAULT_OG_IMAGE_ALT,
    OG_IMAGE_HEIGHT,
    OG_IMAGE_WIDTH,
    ROBOTS_INDEX_DIRECTIVE,
    SITE_NAME,
    SITE_ORIGIN,
    createCanonicalUrl,
    serializeJsonLd,
    toAbsoluteUrl
  } from '$lib/data/seo';

  interface Props {
    title: string;
    description: string;
    pathname: string;
    ogImage?: string;
    ogImageAlt?: string;
    ogType?: 'website' | 'article' | 'product';
    noindex?: boolean;
    jsonLd?: Record<string, unknown>;
  }

  let {
    title,
    description,
    pathname,
    ogImage = DEFAULT_OG_IMAGE,
    ogImageAlt = DEFAULT_OG_IMAGE_ALT,
    ogType = 'website',
    noindex = false,
    jsonLd
  }: Props = $props();

  let canonicalUrl = $derived(createCanonicalUrl(pathname));
  let absoluteOgImage = $derived(toAbsoluteUrl(ogImage));
  let robotsDirective = $derived(noindex ? 'noindex, nofollow' : ROBOTS_INDEX_DIRECTIVE);
  let jsonLdScript = $derived(
    jsonLd
      ? `<script type="application/ld+json">${serializeJsonLd(jsonLd)}</` + 'script>'
      : ''
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta name="robots" content={robotsDirective} />

  {#if !noindex}
    <link rel="canonical" href={canonicalUrl} />
    <link
      rel="alternate"
      type="text/plain"
      href={`${SITE_ORIGIN}/llms.txt`}
      title="Matcha Tonoki — LLM Context Summary"
    />
  {/if}

  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:locale" content="en_US" />
  <meta property="og:type" content={ogType} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:image" content={absoluteOgImage} />
  <meta property="og:image:secure_url" content={absoluteOgImage} />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content={String(OG_IMAGE_WIDTH)} />
  <meta property="og:image:height" content={String(OG_IMAGE_HEIGHT)} />
  <meta property="og:image:alt" content={ogImageAlt} />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={absoluteOgImage} />
  <meta name="twitter:image:alt" content={ogImageAlt} />

  {#if jsonLdScript}
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html jsonLdScript}
  {/if}
</svelte:head>
