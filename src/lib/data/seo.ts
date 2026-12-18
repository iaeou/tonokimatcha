import { growerFilm, growerWindow } from './grower';
import { vessels, type Vessel } from './vessels';
import { ways } from './ways';

/**
 * Canonical SEO, Open Graph, and Schema.org (JSON-LD) builders for Matcha Tonoki.
 *
 * Keeps two house guardrails machine-explicit for search engines and AI scrapers:
 * 1. Osaka (Sakai / Daisenryo Kofun / Tonoki-no-muraji) is the 1,500-year lineage
 *    of the name; Kagoshima (31.5°N, Horiguchi Seicha) is the single estate where
 *    the organic first-flush (ichibancha) leaf is grown.
 * 2. Both Horiguchi Seicha and Matcha Tonoki hold FSSC 22000 for distinct scopes:
 *    theirs covers tencha leaf processing at “T-Pole”; ours covers granite
 *    stone-milling (30 g/hr), nitrogen sealing, and cold storage (TKC-0001).
 */

export const SITE_ORIGIN = 'https://matchatonoki.com' as const;
export const SITE_NAME = 'Matcha Tonoki' as const;
export const DEFAULT_OG_IMAGE = '/images/og/matchatonoki-home.jpg' as const;
export const DEFAULT_OG_IMAGE_ALT =
  'Stone-milled single-estate ceremonial organic matcha powder beside a tea bowl and bamboo scoop' as const;
export const GROWER_OG_IMAGE = '/images/og/matchatonoki-grower.jpg' as const;
export const OG_IMAGE_WIDTH = 1200 as const;
export const OG_IMAGE_HEIGHT = 630 as const;

export const ROBOTS_INDEX_DIRECTIVE =
  'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' as const;

export const INDEXABLE_STATIC_PATHS = [
  '/',
  '/grower',
  '/lineage',
  '/request',
  '/legacy'
] as const;

/** Normalize a route pathname into an absolute canonical URL on matchatonoki.com. */
export function createCanonicalUrl(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0]?.trim() || '/';
  const prefixed = clean.startsWith('/') ? clean : `/${clean}`;
  const normalized = prefixed.length > 1 ? prefixed.replace(/\/+$/, '') : '/';
  return `${SITE_ORIGIN}${normalized}`;
}

/** Resolve a root-relative or absolute asset path against SITE_ORIGIN. */
export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_ORIGIN}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

/**
 * Serialize JSON-LD safely for embedding inside `<script type="application/ld+json">`.
 * Escapes `<` so no string value can prematurely close the script tag.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function createVesselPageTitle(vessel: Vessel): string {
  return `${vessel.name} (${vessel.format}) · Ceremonial Organic Matcha — ${SITE_NAME}`;
}

const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
const PRODUCT_GROUP_ID = `${SITE_ORIGIN}/#single-degree`;
const GROWER_ORG_ID = `${SITE_ORIGIN}/grower#horiguchi-seicha`;

export function createOrganizationEntity() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: toAbsoluteUrl('/apple-touch-icon.png'),
      width: 180,
      height: 180
    },
    image: [toAbsoluteUrl(DEFAULT_OG_IMAGE), toAbsoluteUrl('/matchaTonoki-logo.svg')],
    description:
      'Japanese ceremonial organic matcha house named for the Kofun-era Tonoki-no-muraji lineage of Osaka, offering a single degree of organic first-flush (ichibancha) matcha grown pesticide-free by Horiguchi Seicha in Kagoshima (31.5°N) and granite stone-milled at 30 g per hour under FSSC 22000.',
    knowsAbout: [
      'Ceremonial organic matcha',
      'Ichibancha first-flush Japanese green tea',
      'Kagoshima single-estate tencha',
      'Granite stone-milled matcha',
      'FSSC 22000 food safety certification',
      'Kofun-era Tonoki-no-muraji cultural heritage'
    ],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'FSSC 22000 v6 Food Safety System Certification (Certificate TKC-0001)',
      credentialCategory: 'Food Safety Certification',
      description:
        'Scope: granite stone-milling (30 g/hr), nitrogen-flushed sealing, and cold storage of Matcha Tonoki single-degree ceremonial organic matcha.'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales and hospitality allocations',
      url: `${SITE_ORIGIN}/request`,
      availableLanguage: ['en', 'es', 'ja']
    }
  };
}

export function createGrowerOrganizationEntity() {
  return {
    '@type': 'Organization',
    '@id': GROWER_ORG_ID,
    name: growerWindow.name,
    url: `${SITE_ORIGIN}/grower`,
    sameAs: ['https://horiguchi-tea.sakura.ne.jp/en/'],
    description: growerWindow.summary,
    location: {
      '@type': 'Place',
      name: 'Kagoshima, Southern Kyūshū, Japan (31.5°N)',
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Kagoshima',
        addressCountry: 'JP'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 31.5,
        longitude: 130.55
      }
    },
    award:
      'Minister of Agriculture, Forestry and Fisheries (MAFF) Prize — Pesticide-free Smart IPM & Export',
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'FSSC 22000 (Horiguchi Seicha “T-Pole” Tencha & Finishing Factories)',
        credentialCategory: 'Food Safety Certification',
        description:
          'Scope: steaming, drying, and processing shaded Kagoshima first-flush leaf into pure tencha prior to Matcha Tonoki stone-milling.'
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'ASIAGAP Agricultural Certification',
        credentialCategory: 'Good Agricultural Practice'
      }
    ]
  };
}

function mapVesselProductEntity(vessel: Vessel) {
  const weightMatch = vessel.marks
    .find((m) => m.label === 'Contents')
    ?.value.match(/(\d+)\s*g\b/g);
  const netGrams = weightMatch ? Number(weightMatch[weightMatch.length - 1]?.replace(/\D+/g, '')) : undefined;

  return {
    '@type': 'Product',
    '@id': `${SITE_ORIGIN}/vessels/${vessel.slug}#product`,
    sku: `TKC-0001-${vessel.key}`,
    name: `${vessel.name} — ${vessel.format}`,
    description: vessel.note ? `${vessel.description} ${vessel.note}` : vessel.description,
    url: `${SITE_ORIGIN}/vessels/${vessel.slug}`,
    image: [toAbsoluteUrl(vessel.image), toAbsoluteUrl(vessel.ogImage)],
    brand: { '@id': ORGANIZATION_ID },
    manufacturer: { '@id': GROWER_ORG_ID },
    countryOfOrigin: 'JP',
    category: 'Ceremonial Organic Matcha',
    isVariantOf: { '@id': PRODUCT_GROUP_ID },
    ...(netGrams
      ? {
          weight: {
            '@type': 'QuantitativeValue',
            value: netGrams,
            unitCode: 'GRM'
          }
        }
      : {}),
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Presentation Key',
        value: vessel.key
      },
      {
        '@type': 'PropertyValue',
        name: 'Format',
        value: vessel.format
      },
      ...vessel.marks.map((mark) => ({
        '@type': 'PropertyValue',
        name: mark.label,
        value: mark.value
      })),
      {
        '@type': 'PropertyValue',
        name: 'Allocation Model',
        value: 'By request via https://matchatonoki.com/request'
      }
    ]
  };
}

const WAY_DURATIONS: Record<string, string> = {
  cold: 'PT15S',
  hot: 'PT1M',
  ceremony: 'PT15M'
};

export function createHomeStructuredData(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      createOrganizationEntity(),
      createGrowerOrganizationEntity(),
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_ORIGIN}/`,
        name: SITE_NAME,
        inLanguage: 'en',
        publisher: { '@id': ORGANIZATION_ID }
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_ORIGIN}/#webpage`,
        url: `${SITE_ORIGIN}/`,
        name: 'Matcha Tonoki — Single-Estate Ceremonial Organic Matcha from Kagoshima',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PRODUCT_GROUP_ID },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: toAbsoluteUrl(DEFAULT_OG_IMAGE),
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT
        },
        inLanguage: 'en'
      },
      {
        '@type': 'ProductGroup',
        '@id': PRODUCT_GROUP_ID,
        productGroupID: 'TKC-0001',
        name: 'Matcha Tonoki — Ceremonial Organic Matcha (Single Degree)',
        description:
          'One tea only: single-degree ceremonial organic matcha from ichibancha (late-April first flush) picked once a year by Horiguchi Seicha in Kagoshima (31.5°N), farmed pesticide-free under Smart IPM, steamed into tencha at the field-side T-Pole mill, and granite stone-milled at 30 g per hour under FSSC 22000 (Certificate TKC-0001).',
        url: `${SITE_ORIGIN}/#collection`,
        image: vessels.map((v) => toAbsoluteUrl(v.image)),
        brand: { '@id': ORGANIZATION_ID },
        manufacturer: { '@id': GROWER_ORG_ID },
        countryOfOrigin: 'JP',
        category: 'Ceremonial Organic Matcha',
        variesBy: ['https://schema.org/size'],
        additionalProperty: [
          {
            '@type': 'PropertyValue',
            name: 'Grower',
            value: 'Horiguchi Seicha (Kagoshima, 31.5°N, southern Kyūshū, Japan)'
          },
          {
            '@type': 'PropertyValue',
            name: 'Harvest',
            value: 'Ichibancha — organic first flush, once a year in late April'
          },
          {
            '@type': 'PropertyValue',
            name: 'Cultivation',
            value: 'Organic, kabuse shade-grown, pesticide-free Smart IPM'
          },
          {
            '@type': 'PropertyValue',
            name: 'Milling',
            value: 'Granite stone mill, 30 g per hour'
          },
          {
            '@type': 'PropertyValue',
            name: 'Certification',
            value: 'FSSC 22000 v6 — Certificate TKC-0001'
          }
        ],
        hasVariant: vessels.map(mapVesselProductEntity)
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_ORIGIN}/#preparation-ways`,
        name: 'Three Ways to Prepare Matcha Tonoki (2 g)',
        itemListElement: ways.map((way, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'HowTo',
            '@id': `${SITE_ORIGIN}/#way-${way.id}`,
            name: `${way.label} Matcha Preparation (${way.effort})`,
            description: way.kicker,
            totalTime: WAY_DURATIONS[way.id] ?? 'PT1M',
            supply: [
              {
                '@type': 'HowToSupply',
                name: '2 g Matcha Tonoki ceremonial organic matcha'
              }
            ],
            step: way.steps.map((step, stepIndex) => ({
              '@type': 'HowToStep',
              position: stepIndex + 1,
              name: `${step.name} (${step.japanese})`,
              text: step.body
            }))
          }
        }))
      }
    ]
  };
}

export function createBreadcrumbEntity(
  pathname: string,
  crumbs: { name: string; path: string }[]
) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${createCanonicalUrl(pathname)}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: createCanonicalUrl(crumb.path)
    }))
  };
}

export function createGrowerStructuredData(): Record<string, unknown> {
  const canonical = createCanonicalUrl('/grower');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      createOrganizationEntity(),
      createGrowerOrganizationEntity(),
      createBreadcrumbEntity('/grower', [
        { name: SITE_NAME, path: '/' },
        { name: 'The Grower — Horiguchi Seicha', path: '/grower' }
      ]),
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: 'The Grower: Horiguchi Seicha (Kagoshima, 31.5°N) — Matcha Tonoki',
        description:
          'Single-estate provenance record for Horiguchi Seicha in Kagoshima (31.5°N): roughly 300 hectares farmed without pesticides under MAFF Prize-winning Smart IPM, paired with the FSSC 22000 T-Pole tencha mill.',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': GROWER_ORG_ID },
        breadcrumb: { '@id': `${canonical}#breadcrumb` },
        inLanguage: 'en'
      },
      {
        '@type': 'VideoObject',
        '@id': `${canonical}#smart-ipm-film`,
        name: growerFilm.label,
        description: `${growerFilm.alt}. ${growerFilm.caption}`,
        thumbnailUrl: [toAbsoluteUrl(growerFilm.posterSrc)],
        contentUrl: toAbsoluteUrl(growerFilm.videoSrc),
        uploadDate: '2026-12-18',
        duration: 'PT8S',
        width: growerFilm.width,
        height: growerFilm.height,
        inLanguage: 'en'
      }
    ]
  };
}

export function createVesselStructuredData(vessel: Vessel): Record<string, unknown> {
  const pathname = `/vessels/${vessel.slug}`;
  const canonical = createCanonicalUrl(pathname);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      createOrganizationEntity(),
      createGrowerOrganizationEntity(),
      createBreadcrumbEntity(pathname, [
        { name: SITE_NAME, path: '/' },
        { name: `${vessel.name} (${vessel.format})`, path: pathname }
      ]),
      {
        '@type': 'ItemPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: createVesselPageTitle(vessel),
        description: vessel.description,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': `${canonical}#product` },
        breadcrumb: { '@id': `${canonical}#breadcrumb` },
        inLanguage: 'en'
      },
      mapVesselProductEntity(vessel)
    ]
  };
}

export function createSubpageStructuredData(options: {
  pathname: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage';
}): Record<string, unknown> {
  const canonical = createCanonicalUrl(options.pathname);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      createOrganizationEntity(),
      createBreadcrumbEntity(options.pathname, [
        { name: SITE_NAME, path: '/' },
        { name: options.breadcrumbLabel, path: options.pathname }
      ]),
      {
        '@type': options.pageType ?? 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: options.title,
        description: options.description,
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORGANIZATION_ID },
        breadcrumb: { '@id': `${canonical}#breadcrumb` },
        inLanguage: 'en'
      }
    ]
  };
}
