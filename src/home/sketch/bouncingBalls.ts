import type p5 from 'p5';
import {
  DEFAULT_VISUAL_CONFIG,
  PALETTES,
  normalizeVisualConfig,
  type VisualConfig,
} from './config.ts';
import { pulseLevel } from './motion.ts';
import type { Rect } from './orbit.ts';
import { fadeBucket, ringAlpha, type Trail } from './trail.ts';
import {
  ORBIT_TRAIL_LIFETIME,
  advanceWorld,
  createWorld,
  setOrbitTarget,
  type Hue,
  type World,
} from './world.ts';

const BACKGROUND_GRAY = 40;
const ORBIT_ALPHA = 0.2;
// Rings are stroked in this many opacity steps: a handful of canvas calls per trail instead of one per ring.
const FADE_STEPS = 8;
const MAX_PIXEL_DENSITY = 2;
// A frame longer than this (tab switch, debugger) is treated as this long, so nothing teleports.
const MAX_STEP_SECONDS = 0.05;
// Reduced motion shows the trails a few seconds of motion would have left, then stays still.
const SETTLE_SECONDS = 4;
const SETTLE_STEP = 1 / 60;
const PULSE_PERIOD = 9;
const PULSE_DURATION = 0.8;
const PULSE_ALPHA = 0.22;

export interface BouncingBalls {
  sketch: (p: p5) => void;
  /** Clears the trails and starts again from new random positions. */
  refresh: () => void;
  /** Sends two rings to circle `rect` (a hovered card); `null` lets them go. Ignored under reduced motion. */
  setAttractor: (rect: Rect | null) => void;
  /** Stops the loop while the tab is hidden, so a background tab costs nothing. */
  setHidden: (hidden: boolean) => void;
  /** Applies live visual configuration changes (speed, trail lifetime, palette, pause). */
  setConfig: (patch: Partial<VisualConfig>) => void;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface TrailStyle {
  rgb: string;
  peak: number;
  lifetime: number;
}

function strokeTrail(ctx: CanvasRenderingContext2D, trail: Trail, now: number, style: TrailStyle): void {
  const { rgb, peak, lifetime } = style;
  let index = 0;
  // The trail is oldest first, so walking it from the faintest step down gives one contiguous run per step.
  for (let step = FADE_STEPS - 1; step >= 0 && index < trail.length; step--) {
    ctx.beginPath();
    while (index < trail.length && fadeBucket(now - trail[index].bornAt, lifetime, FADE_STEPS) >= step) {
      const { x, y, radius } = trail[index++];
      ctx.moveTo(x + radius, y);
      ctx.arc(x, y, radius, 0, Math.PI * 2);
    }
    const age = (lifetime * (step + 0.5)) / FADE_STEPS;
    ctx.strokeStyle = `rgba(${rgb},${ringAlpha(age, lifetime, peak)})`;
    ctx.stroke();
  }
}

function fillPulses(ctx: CanvasRenderingContext2D, world: World, rgb: Record<Hue, string>): void {
  world.particles.slice(0, 2).forEach((lead, i) => {
    const level = pulseLevel(world.time, PULSE_PERIOD, PULSE_DURATION, i * (PULSE_PERIOD / 2));
    if (level === 0) return;
    ctx.fillStyle = `rgba(${rgb[lead.hue]},${PULSE_ALPHA * level})`;
    ctx.beginPath();
    ctx.arc(lead.position.x, lead.position.y, lead.radius, 0, Math.PI * 2);
    ctx.fill();
  });
}

function render(p: p5, world: World, config: VisualConfig): void {
  p.background(BACKGROUND_GRAY);
  const ctx = p.drawingContext as CanvasRenderingContext2D;
  ctx.lineWidth = 1;
  const { time, orbit } = world;
  const { rgb } = PALETTES[config.palette];
  for (const { trail, hue, alpha } of world.particles) {
    strokeTrail(ctx, trail, time, { rgb: rgb[hue], peak: alpha, lifetime: config.trailLifetime });
  }
  fillPulses(ctx, world, rgb);
  if (!orbit) return;
  const orbitStyle = { peak: ORBIT_ALPHA, lifetime: ORBIT_TRAIL_LIFETIME };
  strokeTrail(ctx, orbit.orangeTrail, time, { ...orbitStyle, rgb: rgb.orange });
  strokeTrail(ctx, orbit.blueTrail, time, { ...orbitStyle, rgb: rgb.blue });
}

function settle(world: World, noise: (x: number, y: number) => number, trailLifetime: number): void {
  for (let t = 0; t < SETTLE_SECONDS; t += SETTLE_STEP) {
    advanceWorld(world, SETTLE_STEP, noise, trailLifetime);
  }
}

/**
 * Background of the home page: translucent rings drift on noise-bent paths, leaving trails that fade
 * after a few seconds. Instance mode keeps p5 state out of `window`.
 */
export function createBouncingBalls(): BouncingBalls {
  let p: p5 | undefined;
  let world: World | undefined;
  let config: VisualConfig = { ...DEFAULT_VISUAL_CONFIG };
  let tabHidden = false;
  const reduced = prefersReducedMotion();
  const noise = (x: number, y: number) => p?.noise(x, y) ?? 0.5;
  const random = (min: number, max: number) => p?.random(min, max) ?? min;
  const bounds = () => ({ width: p?.width ?? 0, height: p?.height ?? 0 });

  const syncLoop = () => {
    if (!p) return;
    if (reduced || tabHidden || config.paused) p.noLoop();
    else p.loop();
  };

  const start = () => {
    world = createWorld(bounds(), random);
    if (reduced) settle(world, noise, config.trailLifetime);
  };
  const sketch = (instance: p5) => {
    p = instance;
    instance.setup = () => {
      instance.createCanvas(instance.windowWidth, instance.windowHeight);
      instance.pixelDensity(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_DENSITY));
      start();
      syncLoop();
    };
    instance.windowResized = () => {
      instance.resizeCanvas(instance.windowWidth, instance.windowHeight);
      if (world) world.bounds = bounds();
      if (reduced || config.paused) instance.redraw();
    };
    instance.draw = () => {
      if (!world) return;
      if (!reduced && !config.paused) {
        const dt = Math.min(instance.deltaTime / 1000, MAX_STEP_SECONDS) * config.speed;
        advanceWorld(world, dt, noise, config.trailLifetime);
      }
      render(instance, world, config);
    };
  };
  const refresh = () => {
    if (!p) return;
    start();
    if (reduced || config.paused) p.redraw();
  };
  const setAttractor = (rect: Rect | null) => {
    if (world && !reduced) setOrbitTarget(world, rect);
  };
  const setHidden = (hidden: boolean) => {
    tabHidden = hidden;
    syncLoop();
  };
  const setConfig = (patch: Partial<VisualConfig>) => {
    config = normalizeVisualConfig(patch, config);
    syncLoop();
    if (p && (reduced || config.paused)) p.redraw();
  };
  return { sketch, refresh, setAttractor, setHidden, setConfig };
}
