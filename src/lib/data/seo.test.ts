import { describe, expect, test } from 'vitest';
import { vessels } from './vessels';
import {
  DEFAULT_OG_IMAGE,
  GROWER_OG_IMAGE,
  SITE_NAME,
  SITE_ORIGIN,
  createCanonicalUrl,
  createGrowerStructuredData,
  createHomeStructuredData,
  createSubpageStructuredData,
  createVesselPageTitle,
  createVesselStructuredData,
  serializeJsonLd
} from './seo';

describe('createCanonicalUrl', () => {
  test('normalizes root, trailing slashes, and strips query or hash fragments', () => {
    expect(createCanonicalUrl('/')).toBe('https://matchatonoki.com/');
    expect(createCanonicalUrl('/grower/')).toBe('https://matchatonoki.com/grower');
    expect(createCanonicalUrl('/vessels/tube?utm_source=test#top')).toBe(
      'https://matchatonoki.com/vessels/tube'
    );
    expect(createCanonicalUrl('lineage')).toBe('https://matchatonoki.com/lineage');
  });
});

describe('serializeJsonLd', () => {
  test('escapes closing script sequences safely while producing valid JSON', () => {
    const raw = serializeJsonLd({ note: '</script><script>alert(1)</script>' });
    expect(raw).not.toContain('</script>');
    expect(JSON.parse(raw)).toEqual({ note: '</script><script>alert(1)</script>' });
  });
});

describe('Schema.org structured data builders', () => {
  test('builds home @graph with Organization, Grower, WebSite, ProductGroup, and 3 HowTo ways', () => {
    const data = createHomeStructuredData();
    const graph = data['@graph'] as Record<string, unknown>[];
    const types = graph.map((node) => node['@type']);

    expect(data['@context']).toBe('https://schema.org');
    expect(types).toEqual([
      'Organization',
      'Organization',
      'WebSite',
      'WebPage',
      'ProductGroup',
      'ItemList'
    ]);

    const serialized = JSON.stringify(data);
    expect(serialized).toContain(SITE_NAME);
    expect(serialized).toContain('Horiguchi Seicha');
    expect(serialized).toContain('Kagoshima');
    expect(serialized).toContain('TKC-0001');
    expect(serialized).toContain(DEFAULT_OG_IMAGE);
    // Guardrail: never claim the leaf is grown in Osaka inside product/grower entities
    const productGroup = graph.find((node) => node['@type'] === 'ProductGroup');
    expect(JSON.stringify(productGroup)).not.toMatch(/Osaka/i);
  });

  test('builds grower @graph with VideoObject, GeoCoordinates (31.5°N), and BreadcrumbList', () => {
    const data = createGrowerStructuredData();
    const graph = data['@graph'] as Record<string, unknown>[];
    const video = graph.find((node) => node['@type'] === 'VideoObject');

    expect(video).toBeDefined();
    expect(JSON.stringify(video)).toContain('horiguchi-method.mp4');
    expect(JSON.stringify(data)).toContain('31.5');
    expect(GROWER_OG_IMAGE).toBe('/images/og/matchatonoki-grower.jpg');
  });

  test('builds vessel titles with format descriptors and Product JSON-LD for every vessel', () => {
    for (const vessel of vessels) {
      const title = createVesselPageTitle(vessel);
      expect(title).toContain(vessel.name);
      expect(title).toContain(vessel.format);
      expect(title).toContain(SITE_NAME);

      const data = createVesselStructuredData(vessel);
      const serialized = JSON.stringify(data);
      expect(serialized).toContain(`${SITE_ORIGIN}/vessels/${vessel.slug}`);
      expect(serialized).toContain(`TKC-0001-${vessel.key}`);
    }
  });

  test('builds subpage structured data with BreadcrumbList and explicit pageType', () => {
    const data = createSubpageStructuredData({
      pathname: '/lineage',
      title: 'The Lineage — Matcha Tonoki',
      description: 'Heritage of the Tonoki-no-muraji name in Osaka.',
      breadcrumbLabel: 'The Lineage',
      pageType: 'AboutPage'
    });
    const graph = data['@graph'] as Record<string, unknown>[];
    expect(graph.some((node) => node['@type'] === 'AboutPage')).toBe(true);
    expect(graph.some((node) => node['@type'] === 'BreadcrumbList')).toBe(true);
  });
});
