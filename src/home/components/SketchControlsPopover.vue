<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';
import {
  DEFAULT_VISUAL_CONFIG,
  PALETTE_LIST,
  SPEED_MAX,
  SPEED_MIN,
  TRAIL_MAX,
  TRAIL_MIN,
  type PaletteId,
  type VisualConfig,
} from '../sketch/config.ts';

const props = defineProps<{
  config: VisualConfig;
  gridVisible: boolean;
}>();

const emit = defineEmits<{
  'update:config': [patch: Partial<VisualConfig>];
  refresh: [];
  reset: [];
}>();

const open = ref(false);
const root = useTemplateRef<HTMLDivElement>('root');
const trigger = useTemplateRef<HTMLButtonElement>('trigger');

const speedPercent = computed(
  () => ((props.config.speed - SPEED_MIN) / (SPEED_MAX - SPEED_MIN)) * 100,
);
const trailPercent = computed(
  () => ((props.config.trailLifetime - TRAIL_MIN) / (TRAIL_MAX - TRAIL_MIN)) * 100,
);
const isDefault = computed(
  () =>
    props.config.speed === DEFAULT_VISUAL_CONFIG.speed &&
    props.config.trailLifetime === DEFAULT_VISUAL_CONFIG.trailLifetime &&
    props.config.palette === DEFAULT_VISUAL_CONFIG.palette &&
    props.config.paused === DEFAULT_VISUAL_CONFIG.paused,
);

function toggleOpen(): void {
  open.value = !open.value;
}

function close(): void {
  if (!open.value) return;
  open.value = false;
  trigger.value?.focus();
}

function onSpeedInput(event: Event): void {
  const value = Number((event.target as HTMLInputElement).value);
  emit('update:config', { speed: value });
}

function onTrailInput(event: Event): void {
  const value = Number((event.target as HTMLInputElement).value);
  emit('update:config', { trailLifetime: value });
}

function selectPalette(palette: PaletteId): void {
  emit('update:config', { palette });
}

function togglePause(): void {
  emit('update:config', { paused: !props.config.paused });
}

function onKeyDown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && open.value) {
    event.preventDefault();
    close();
  }
}

function onPointerDown(event: PointerEvent): void {
  if (!open.value) return;
  if (root.value && !root.value.contains(event.target as Node)) {
    open.value = false;
  }
}

onMounted(() => {
  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('pointerdown', onPointerDown);
});

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeyDown);
  document.removeEventListener('pointerdown', onPointerDown);
});
</script>

<template>
  <div v-show="gridVisible" ref="root" class="p5-widget">
    <section
      v-if="open"
      id="sketchConfigPanel"
      class="p5-popover"
      role="region"
      aria-label="Background sketch controls"
    >
      <header class="p5-popover__header">
        <span class="p5-popover__title">SKETCH // BG</span>
        <button
          type="button"
          class="p5-icon-btn"
          aria-label="Close sketch controls"
          @click="close"
        >
          <span aria-hidden="true">×</span>
        </button>
      </header>

      <div class="p5-popover__body">
        <label class="p5-slider" for="sketchSpeed">
          <span class="p5-slider__fill" :style="{ width: `${speedPercent}%` }" aria-hidden="true" />
          <span class="p5-slider__label">SPEED</span>
          <span class="p5-slider__value">{{ config.speed.toFixed(2) }}×</span>
          <input
            id="sketchSpeed"
            type="range"
            class="p5-slider__input"
            :min="SPEED_MIN"
            :max="SPEED_MAX"
            step="0.25"
            :value="config.speed"
            aria-label="Animation speed"
            @input="onSpeedInput"
          />
        </label>

        <label class="p5-slider" for="sketchTrail">
          <span class="p5-slider__fill" :style="{ width: `${trailPercent}%` }" aria-hidden="true" />
          <span class="p5-slider__label">TRAIL</span>
          <span class="p5-slider__value">{{ config.trailLifetime.toFixed(1) }}s</span>
          <input
            id="sketchTrail"
            type="range"
            class="p5-slider__input"
            :min="TRAIL_MIN"
            :max="TRAIL_MAX"
            step="0.5"
            :value="config.trailLifetime"
            aria-label="Trail persistence"
            @input="onTrailInput"
          />
        </label>

        <div class="p5-group">
          <span class="p5-group__label">PALETTE</span>
          <div class="p5-palette-grid" role="group" aria-label="Color palette">
            <button
              v-for="palette in PALETTE_LIST"
              :key="palette.id"
              type="button"
              class="p5-btn p5-btn--palette"
              :aria-pressed="config.palette === palette.id"
              @click="selectPalette(palette.id)"
            >
              <span class="p5-swatches" aria-hidden="true">
                <span class="p5-swatch" :style="{ backgroundColor: palette.swatches[0] }" />
                <span class="p5-swatch" :style="{ backgroundColor: palette.swatches[1] }" />
              </span>
              <span>{{ palette.label.toUpperCase() }}</span>
            </button>
          </div>
        </div>

        <div class="p5-actions" role="group" aria-label="Playback actions">
          <button
            type="button"
            class="p5-btn p5-btn--action"
            :class="{ 'p5-btn--paused': config.paused }"
            :aria-pressed="config.paused"
            @click="togglePause"
          >
            <svg
              v-if="config.paused"
              class="p5-glyph"
              viewBox="0 0 10 10"
              width="9"
              height="9"
              aria-hidden="true"
            >
              <polygon points="2,1 9,5 2,9" fill="currentColor" />
            </svg>
            <svg
              v-else
              class="p5-glyph"
              viewBox="0 0 10 10"
              width="9"
              height="9"
              aria-hidden="true"
            >
              <rect x="2" y="1" width="2.2" height="8" fill="currentColor" />
              <rect x="5.8" y="1" width="2.2" height="8" fill="currentColor" />
            </svg>
            <span>{{ config.paused ? 'RUN' : 'PAUSE' }}</span>
          </button>

          <button
            type="button"
            class="p5-btn p5-btn--action"
            aria-label="Reseed background animation"
            @click="emit('refresh')"
          >
            <span>RESEED</span>
          </button>

          <button
            type="button"
            class="p5-btn p5-btn--action"
            :disabled="isDefault"
            aria-label="Reset visual settings"
            @click="emit('reset')"
          >
            <span>RESET</span>
          </button>
        </div>
      </div>
    </section>

    <button
      id="sketchConfigTrigger"
      ref="trigger"
      type="button"
      class="p5-trigger"
      :aria-expanded="open"
      aria-controls="sketchConfigPanel"
      aria-label="Configure background visualization"
      @click="toggleOpen"
    >
      <span
        class="p5-trigger__dot"
        :class="{ 'p5-trigger__dot--paused': config.paused }"
        aria-hidden="true"
      />
      <svg class="p5-trigger__icon" viewBox="0 0 14 12" width="13" height="11" aria-hidden="true">
        <line x1="0" y1="2" x2="14" y2="2" stroke="currentColor" stroke-width="1.4" />
        <rect x="8" y="0.5" width="3" height="3" fill="currentColor" />
        <line x1="0" y1="6" x2="14" y2="6" stroke="currentColor" stroke-width="1.4" />
        <rect x="3" y="4.5" width="3" height="3" fill="currentColor" />
        <line x1="0" y1="10" x2="14" y2="10" stroke="currentColor" stroke-width="1.4" />
        <rect x="9" y="8.5" width="3" height="3" fill="currentColor" />
      </svg>
      <span>SKETCH</span>
    </button>
  </div>
</template>
