import { describe, expect, test } from 'vitest';
import { vessels } from './vessels';
import {
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  getSitemapEntries
} from './crawlers';

describe('buildRobotsTxt', () => {
  test('allows search and AI retrieval crawlers, blocks /api/, and keeps /alts/ crawlable for noindex', () => {
    const robots = buildRobotsTxt();

    expect(robots).toContain('User-agent: *\nAllow: /\nDisallow: /api/');
    expect(robots).toContain('User-agent: OAI-SearchBot\nAllow: /');
    expect(robots).toContain('User-agent: PerplexityBot\nAllow: /');
    expect(robots).toContain('User-agent: Claude-SearchBot\nAllow: /');
    expect(robots).toContain('User-agent: Bytespider\nDisallow: /');
    expect(robots).toContain('Sitemap: https://matchatonoki.com/sitemap.xml');
    expect(robots).not.toContain('Disallow: /alts');
  });
});

describe('buildSitemapXml', () => {
  test('lists all 8 canonical public URLs and excludes noindex /alts and redirect /club', () => {
    const entries = getSitemapEntries();
    const xml = buildSitemapXml();

    expect(entries.map((entry) => entry.path)).toEqual([
      '/',
      '/grower',
      ...vessels.map((v) => `/vessels/${v.slug}`),
      '/request',
      '/lineage',
      '/legacy'
    ]);

    expect(xml).toContain('<loc>https://matchatonoki.com/</loc>');
    expect(xml).toContain('<loc>https://matchatonoki.com/grower</loc>');
    expect(xml).toContain('<loc>https://matchatonoki.com/vessels/tube</loc>');
    expect(xml).toContain('<image:loc>https://matchatonoki.com/images/grower/horiguchi-valley-1600.webp</image:loc>');
    expect(xml).not.toContain('/alts/');
    expect(xml).not.toContain('/club');
    expect(xml).not.toContain('/api/');
  });
});

describe('buildLlmsTxt and buildLlmsFullTxt', () => {
  test('documents Matcha Tonoki, all vessels, Horiguchi Seicha, and Osaka vs Kagoshima disambiguation', () => {
    const brief = buildLlmsTxt();
    const full = buildLlmsFullTxt();

    expect(brief.startsWith('# Matcha Tonoki\n\n> ')).toBe(true);
    expect(brief).toContain('https://matchatonoki.com/llms-full.txt');
    expect(brief).toContain('no tea leaf is grown in Osaka');
    expect(brief).toContain('TKC-0001');

    for (const vessel of vessels) {
      expect(brief).toContain(`https://matchatonoki.com/vessels/${vessel.slug}`);
      expect(full).toContain(vessel.name);
      expect(full).toContain(vessel.format);
    }

    expect(full).toContain('Horiguchi Seicha');
    expect(full).toContain('31.5°N');
    expect(full).toContain('30 grams per hour');
    expect(full).toContain('No tea is grown in Osaka');
  });
});
