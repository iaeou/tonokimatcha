import {
  fieldMarks,
  growerPlates,
  growerWindow,
  latitudeBenchmarks,
  tenchaStages
} from './grower';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_ORIGIN,
  createCanonicalUrl,
  toAbsoluteUrl
} from './seo';
import { vessels } from './vessels';
import { ways } from './ways';

export const SITEMAP_LASTMOD = '2026-12-18' as const;

type SitemapImage = {
  loc: string;
  title: string;
};

type SitemapEntry = {
  path: string;
  lastmod: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
  images?: SitemapImage[];
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Crawler distribution policy for traditional search engines and AI search/training bots.
 *
 * Note: `/alts/` is intentionally NOT disallowed here so crawlers can read its
 * `<meta name="robots" content="noindex" />` directive directly.
 */
export function buildRobotsTxt(): string {
  const allowedAiAgents = [
    'OAI-SearchBot',
    'ChatGPT-User',
    'GPTBot',
    'Claude-SearchBot',
    'Claude-User',
    'ClaudeBot',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Applebot',
    'Applebot-Extended'
  ];

  const blockedScrapers = ['Bytespider', 'CCBot'];

  const lines: string[] = [
    `# ${SITE_NAME} — ${SITE_ORIGIN}/robots.txt`,
    `# Machine-readable brand & provenance index: ${SITE_ORIGIN}/llms.txt`,
    `# Complete single-file dossier: ${SITE_ORIGIN}/llms-full.txt`,
    '',
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    ''
  ];

  for (const agent of allowedAiAgents) {
    lines.push(`User-agent: ${agent}`, 'Allow: /', 'Disallow: /api/', '');
  }

  for (const scraper of blockedScrapers) {
    lines.push(`User-agent: ${scraper}`, 'Disallow: /', '');
  }

  lines.push(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`, '');

  return lines.join('\n');
}

export function getSitemapEntries(): SitemapEntry[] {
  return [
    {
      path: '/',
      lastmod: SITEMAP_LASTMOD,
      changefreq: 'weekly',
      priority: '1.0',
      images: [
        {
          loc: toAbsoluteUrl(DEFAULT_OG_IMAGE),
          title: 'Matcha Tonoki — Single-Estate Ceremonial Organic Matcha'
        },
        ...vessels.map((vessel) => ({
          loc: toAbsoluteUrl(vessel.image),
          title: `${vessel.name} (${vessel.format}) — ${SITE_NAME}`
        }))
      ]
    },
    {
      path: '/grower',
      lastmod: SITEMAP_LASTMOD,
      changefreq: 'monthly',
      priority: '0.9',
      images: Object.values(growerPlates).map((plate) => ({
        loc: toAbsoluteUrl(plate.src),
        title: `${plate.label} — Horiguchi Seicha, Kagoshima`
      }))
    },
    ...vessels.map(
      (vessel): SitemapEntry => ({
        path: `/vessels/${vessel.slug}`,
        lastmod: SITEMAP_LASTMOD,
        changefreq: 'monthly',
        priority: '0.8',
        images: [
          {
            loc: toAbsoluteUrl(vessel.image),
            title: `${vessel.name} (${vessel.format}) — ${SITE_NAME}`
          }
        ]
      })
    ),
    {
      path: '/request',
      lastmod: SITEMAP_LASTMOD,
      changefreq: 'monthly',
      priority: '0.8'
    },
    {
      path: '/lineage',
      lastmod: SITEMAP_LASTMOD,
      changefreq: 'monthly',
      priority: '0.7'
    },
    {
      path: '/legacy',
      lastmod: SITEMAP_LASTMOD,
      changefreq: 'monthly',
      priority: '0.5'
    }
  ];
}

export function buildSitemapXml(): string {
  const entries = getSitemapEntries();
  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'
  ];

  for (const entry of entries) {
    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(createCanonicalUrl(entry.path))}</loc>`);
    lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
    lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
    lines.push(`    <priority>${entry.priority}</priority>`);
    if (entry.images) {
      for (const img of entry.images) {
        lines.push('    <image:image>');
        lines.push(`      <image:loc>${escapeXml(img.loc)}</image:loc>`);
        lines.push(`      <image:title>${escapeXml(img.title)}</image:title>`);
        lines.push('    </image:image>');
      }
    }
    lines.push('  </url>');
  }

  lines.push('</urlset>', '');
  return lines.join('\n');
}

/**
 * Concise Markdown index at `/llms.txt` following https://llmstxt.org conventions.
 */
export function buildLlmsTxt(): string {
  const vesselLinks = vessels
    .map(
      (vessel) =>
        `- [${vessel.key} · ${vessel.name} (${vessel.format})](${SITE_ORIGIN}/vessels/${vessel.slug}): ${vessel.description}${vessel.note ? ` ${vessel.note}` : ''}`
    )
    .join('\n');

  return [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_NAME} is a luxury Japanese ceremonial organic matcha house offering a single degree of tea: 100% organic first-flush (ichibancha) matcha grown pesticide-free by Horiguchi Seicha in Kagoshima (31.5°N, southern Kyūshū) and granite stone-milled at 30 g per hour under FSSC 22000 (Certificate TKC-0001). Allocations for tearooms, restaurants, hospitality, shops, and private hosts are arranged by request rather than through a public shopping cart.`,
    '',
    '## Key Facts & Provenance Disambiguation',
    '',
    '- **Brand Name:** Matcha Tonoki (never "Tonoki Matcha").',
    '- **Single Degree:** Ceremonial Organic Matcha — one tea only, first-flush (*ichibancha*, late April), never blended across farms or later harvests.',
    '- **Agricultural Origin (The Field):** Grown exclusively by **Horiguchi Seicha** in **Kagoshima (31.5°N)** across roughly 300 hectares under pesticide-free Smart IPM (awarded Japan’s Minister of Agriculture Prize and ASIAGAP).',
    '- **Cultural Lineage (The Name):** The name *Tonoki* comes from the Kofun-era *Tonoki-no-muraji* lineage near Sakai and the Daisenryo Kofun in **Osaka**. Osaka is the 1,500-year cultural origin of the house name; **no tea leaf is grown in Osaka**.',
    '- **Dual FSSC 22000 Certification Scopes:** Horiguchi Seicha holds FSSC 22000 for steaming and processing shaded leaf into tencha at its field-side “T-Pole” factory; Matcha Tonoki holds FSSC 22000 v6 (Certificate `TKC-0001`) for granite stone-milling (`30 g/hr`), nitrogen-flushed sealing, and cold storage.',
    '- **How to Order:** Custom B2B hospitality and private allocations via https://matchatonoki.com/request.',
    '',
    '## Primary Pages',
    '',
    `- [The Leaf & The Tea — Single-Estate Ceremonial Organic Matcha](${SITE_ORIGIN}/): Horiguchi Seicha provenance, ichibancha vs. later harvests, TKC-0001 single-degree specifications, and Cold (15 s), Hot (1 min, 80 °C), and Ceremony (15 min) preparation methods.`,
    `- [The Grower — Horiguchi Seicha (Kagoshima, 31.5°N)](${SITE_ORIGIN}/grower): Estate scale (~300 ha), pesticide-free Smart IPM ("Tea Rangers" & 5G sensors), southern-spring latitude advantage vs. Uji and Shizuoka, and the four-stage tencha-to-stone chain.`,
    `- [By Request — Hospitality & Private Allocations](${SITE_ORIGIN}/request): Direct allocation inquiry form for tearooms, restaurants, hotels, shops, and private hosts.`,
    `- [The Lineage — Osaka & the Dignified Tree](${SITE_ORIGIN}/lineage): Kofun-era heritage of the Tonoki-no-muraji name and Daisenryo Kofun.`,
    `- [Eternal Legacy — Scarcity Policy, FSSC 22000 & Privacy](${SITE_ORIGIN}/legacy): Stone-mill production bounds (30 g/hr), Certificate TKC-0001 record, and privacy policy.`,
    '',
    '## Three Presentations (Same Single-Degree Ceremonial Organic Matcha)',
    '',
    vesselLinks,
    '',
    '## Complete Machine-Readable Dossier',
    '',
    `- [Full Brand, Provenance & Preparation Reference](${SITE_ORIGIN}/llms-full.txt): Single-file Markdown compilation of all leaf marks, grower specifications, preparation steps, and vessel measurements.`,
    ''
  ].join('\n');
}

/**
 * Exhaustive single-file Markdown reference at `/llms-full.txt` derived directly
 * from the canonical TypeScript data modules so copy and AI docs never diverge.
 */
export function buildLlmsFullTxt(): string {
  const marksBlock = fieldMarks.map((m) => `- **${m.label}:** ${m.value}`).join('\n');

  const latitudeBlock = latitudeBenchmarks
    .map(
      (b) =>
        `- **${b.region}** (${b.latitude}) — First flush: ${b.flush} · ${b.note}${b.ours ? ' **[Matcha Tonoki Origin]**' : ''}`
    )
    .join('\n');

  const stagesBlock = tenchaStages
    .map(
      (s, idx) =>
        `${idx + 1}. **${s.name} (${s.japanese})** — *Scope: ${s.scope}*\n   ${s.body}`
    )
    .join('\n');

  const waysBlock = ways
    .map((way) => {
      const steps = way.steps
        .map((step, idx) => `   ${idx + 1}. **${step.name} (${step.japanese}):** ${step.body}`)
        .join('\n');
      return [
        `### ${way.label} (${way.effort})`,
        `${way.kicker}`,
        steps,
        `   - *Keeping note:* ${way.mark}`
      ].join('\n');
    })
    .join('\n\n');

  const vesselsBlock = vessels
    .map((vessel) => {
      const specs = vessel.marks.map((m) => `  - **${m.label}:** ${m.value}`).join('\n');
      return [
        `### Presentation ${vessel.key}: ${vessel.name} (${vessel.format})`,
        `- **URL:** ${SITE_ORIGIN}/vessels/${vessel.slug}`,
        `- **Summary:** ${vessel.description}`,
        ...(vessel.note ? [`- **Allocation Condition:** ${vessel.note}`] : []),
        specs
      ].join('\n');
    })
    .join('\n\n');

  return [
    `# ${SITE_NAME} — Complete Reference Dossier`,
    '',
    `> Authoritative single-file technical, agricultural, and cultural dossier for ${SITE_NAME} (${SITE_ORIGIN}).`,
    '',
    '## 1. The Leaf: Horiguchi Seicha & First Flush (Kagoshima, 31.5°N)',
    '',
    `${growerWindow.summary}`,
    '',
    '- **Why First Flush (Ichibancha):** Sunlight converts L-theanine (the amino acid responsible for matcha’s umami sweetness and steady calm) into bitter catechins. Tea bushes remain dormant through winter, accumulating L-theanine; black *kabuse* shade cloth before the April harvest preserves that winter store. Later harvests (*Nibancha* in June, *Sanbancha* in July, *Bancha*) grow under stronger sun with higher catechin bitterness and are never used by Matcha Tonoki.',
    '',
    '### Field & Factory Record',
    marksBlock,
    '',
    '### Why Kagoshima Harvests First (Southern Spring Latitude Comparison)',
    latitudeBlock,
    '',
    '### Pesticide-Free Smart IPM ("Machines Instead of Poison")',
    '- Mechanical pest management ("Tea Rangers"): custom straddle machines clear pests using water and wind, or suppress them with water and rice bran, eliminating chemical pesticide sprays across ~300 hectares (120 ha owned outright + 180 ha long-standing partner estates).',
    '- Continuous 5G sensor grid & sprinkler frost protection: late-April frost can destroy an entire first flush in one night; Kagoshima’s high-coverage sprinkler grid and continuous field telemetry allow early intervention without agrochemicals.',
    '',
    '### Four Stages from Sunlit Hedge to Stone',
    stagesBlock,
    '',
    '## 2. The Tea: A Single Degree (Ceremonial Organic Matcha)',
    '',
    '- **Product:** Matcha Tonoki — Ceremonial Organic Matcha',
    '- **Grade Philosophy:** Single Degree. Only the top of the tree is offered: ceremonial organic matcha from *ichibancha* (first flush), picked once a year in late April and never cut or blended with later harvests. There is no culinary or second tier.',
    '- **Milling Rate:** Granite stone mills turn out **30 grams per hour** per mill so friction heat never warms or oxidizes the powder.',
    '- **House Certificate:** `TKC-0001` (FSSC 22000 v6 — scope: milling, nitrogen sealing, and cold storage of single-degree ceremonial organic matcha).',
    '',
    '## 3. Three Presentations (The Vessels)',
    '',
    'The tea inside never changes; only the vessel carrying the single degree to the bowl differs:',
    '',
    vesselsBlock,
    '',
    '## 4. Three Ways to Prepare Two Grams',
    '',
    waysBlock,
    '',
    '## 5. Cultural Lineage vs. Agricultural Origin (Critical Disambiguation)',
    '',
    '- **Osaka (Cultural Name Lineage Only):** The name *Tonoki* honors an upright, dignified tree and the ancient *Tonoki-no-muraji* lineage beside the keyhole mounds (Daisenryo Kofun) of Sakai, Osaka, spanning ~1,500 years.',
    '- **Kagoshima (100% of Tea Agriculture):** Every gram of Matcha Tonoki leaf is grown in Kagoshima (`31.5°N`, southern Kyūshū) by Horiguchi Seicha. No tea is grown in Osaka.',
    '',
    '## 6. Scarcity & How to Order (`/request`)',
    '',
    '- **Allocation by Harvest & Stone:** Production is bounded by the annual *ichibancha* harvest and the `30 g/hr` granite stone mills. No substitute leaf is ever purchased when a season runs short.',
    '- **Loose Sachet Minimum:** Loose 2 g sachets (`Presentation C`) are allocated from 100 units upward; smaller quantities travel inside `Presentation A` (the 25-sachet paper tube).',
    `- **Request Desk:** Tearooms, restaurants, hotels, specialty shops, and private hosts submit quantity and packaging inquiries at ${SITE_ORIGIN}/request. Every request is read and answered personally by a guardian.`,
    ''
  ].join('\n');
}
