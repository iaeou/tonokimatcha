import { describe, expect, it } from 'vitest';
import {
  fieldMarks,
  growerFilm,
  growerPlates,
  growerWindow,
  latitudeBenchmarks,
  tenchaStages
} from './grower';

describe('grower documentary data', () => {
  it('shares the valley plate between the homepage window and /grower so the morph matches', () => {
    expect(growerWindow.plate).toBe(growerPlates.valley);
    expect(growerWindow.plate.src).toBe('/images/grower/horiguchi-valley-1600.webp');
  });

  it('gives every visual plate and film non-empty alt text, srcset/poster, and dimensions', () => {
    for (const plate of Object.values(growerPlates)) {
      expect(plate.src).toMatch(/^\/images\/grower\/.+\.webp$/);
      expect(plate.srcset.length).toBeGreaterThan(10);
      expect(plate.alt.trim().length).toBeGreaterThan(15);
      expect(plate.caption.trim().length).toBeGreaterThan(20);
      expect(plate.width).toBeGreaterThan(0);
      expect(plate.height).toBeGreaterThan(0);
    }

    expect(growerFilm.videoSrc).toBe('/videos/grower/horiguchi-method.mp4');
    expect(growerFilm.posterSrc).toBe('/images/grower/horiguchi-method-poster.webp');
    expect(growerFilm.alt.trim().length).toBeGreaterThan(15);
  });

  it('marks only Kagoshima as ours in the latitude benchmarks and never claims Osaka as a field', () => {
    const ours = latitudeBenchmarks.filter((b) => b.ours);
    expect(ours).toHaveLength(1);
    expect(ours[0]?.id).toBe('kagoshima');

    const serialized = JSON.stringify({
      growerWindow,
      growerPlates,
      latitudeBenchmarks,
      tenchaStages,
      fieldMarks
    });
    expect(serialized).not.toMatch(/Osaka/i);
  });

  it('keeps Horiguchi tencha processing distinct from Matcha Tonoki stone-milling', () => {
    expect(tenchaStages).toHaveLength(4);
    expect(tenchaStages[2]?.scope).toContain('Horiguchi');
    expect(tenchaStages[3]?.scope).toContain('Matcha Tonoki');
  });
});
