import { describe, expect, it } from 'vitest';
import {
  DEFAULT_VISUAL_CONFIG,
  SPEED_MAX,
  SPEED_MIN,
  TRAIL_MAX,
  TRAIL_MIN,
  normalizeVisualConfig,
} from './config.ts';

describe('normalizeVisualConfig', () => {
  it('clamps speed and trail lifetime to their supported ranges', () => {
    expect(normalizeVisualConfig({ speed: 10, trailLifetime: 99 })).toEqual({
      ...DEFAULT_VISUAL_CONFIG,
      speed: SPEED_MAX,
      trailLifetime: TRAIL_MAX,
    });
    expect(normalizeVisualConfig({ speed: 0, trailLifetime: -5 })).toEqual({
      ...DEFAULT_VISUAL_CONFIG,
      speed: SPEED_MIN,
      trailLifetime: TRAIL_MIN,
    });
  });

  it('merges partial patches onto the current config and ignores unknown palettes', () => {
    const current = normalizeVisualConfig({ palette: 'prism', paused: true });
    const next = normalizeVisualConfig({ speed: 1.5, palette: 'unknown' as never }, current);

    expect(next).toEqual({
      ...DEFAULT_VISUAL_CONFIG,
      speed: 1.5,
      palette: 'prism',
      paused: true,
    });
  });
});
