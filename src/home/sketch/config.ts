import { TRAIL_LIFETIME, type Hue } from './world.ts';

export type PaletteId = 'classic' | 'mono' | 'prism';

export interface PaletteSpec {
  id: PaletteId;
  label: string;
  rgb: Record<Hue, string>;
  swatches: [string, string];
}

export interface VisualConfig {
  /** Time-scale multiplier for ring motion (0.25..2.5). */
  speed: number;
  /** Seconds each trail ring stays visible before fading out (1..9). */
  trailLifetime: number;
  palette: PaletteId;
  paused: boolean;
}

export const SPEED_MIN = 0.25;
export const SPEED_MAX = 2.5;
export const TRAIL_MIN = 1;
export const TRAIL_MAX = 9;

export const PALETTES: Record<PaletteId, PaletteSpec> = {
  classic: {
    id: 'classic',
    label: 'Classic',
    rgb: { orange: '196,130,8', blue: '25,139,198' },
    swatches: ['#c48208', '#198bc6'],
  },
  mono: {
    id: 'mono',
    label: 'Mono',
    rgb: { orange: '248,236,222', blue: '132,146,166' },
    swatches: ['#f8ecde', '#8492a6'],
  },
  prism: {
    id: 'prism',
    label: 'Prism',
    rgb: { orange: '181,151,216', blue: '32,178,170' },
    swatches: ['#b597d8', '#20b2aa'],
  },
};

export const PALETTE_LIST: readonly PaletteSpec[] = [PALETTES.classic, PALETTES.mono, PALETTES.prism];

export const DEFAULT_VISUAL_CONFIG: Readonly<VisualConfig> = {
  speed: 1,
  trailLifetime: TRAIL_LIFETIME,
  palette: 'classic',
  paused: false,
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function normalizeVisualConfig(
  patch: Partial<VisualConfig>,
  current: VisualConfig = DEFAULT_VISUAL_CONFIG,
): VisualConfig {
  const speed = patch.speed ?? current.speed;
  const trailLifetime = patch.trailLifetime ?? current.trailLifetime;
  const palette = patch.palette && patch.palette in PALETTES ? patch.palette : current.palette;
  const paused = patch.paused ?? current.paused;
  return {
    speed: clamp(Number.isFinite(speed) ? speed : DEFAULT_VISUAL_CONFIG.speed, SPEED_MIN, SPEED_MAX),
    trailLifetime: clamp(
      Number.isFinite(trailLifetime) ? trailLifetime : DEFAULT_VISUAL_CONFIG.trailLifetime,
      TRAIL_MIN,
      TRAIL_MAX,
    ),
    palette,
    paused,
  };
}
