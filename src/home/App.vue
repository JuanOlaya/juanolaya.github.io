<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';
import BouncingBallsBackground from './components/BouncingBallsBackground.vue';
import HomeControls from './components/HomeControls.vue';
import ProfileCard from './components/ProfileCard.vue';
import ProjectGrid from './components/ProjectGrid.vue';
import ProjectPages from './components/ProjectPages.vue';
import SketchControlsPopover from './components/SketchControlsPopover.vue';
import SocialLinks from './components/SocialLinks.vue';
import { isGridToggleShortcut } from './shortcuts';
import {
  DEFAULT_VISUAL_CONFIG,
  normalizeVisualConfig,
  type VisualConfig,
} from './sketch/config.ts';

const gridVisible = ref(true);
const visualConfig = ref<VisualConfig>({ ...DEFAULT_VISUAL_CONFIG });
const background = useTemplateRef<InstanceType<typeof BouncingBallsBackground>>('background');

function updateVisualConfig(patch: Partial<VisualConfig>): void {
  visualConfig.value = normalizeVisualConfig(patch, visualConfig.value);
  background.value?.setConfig(visualConfig.value);
}

function resetVisualConfig(): void {
  visualConfig.value = { ...DEFAULT_VISUAL_CONFIG };
  background.value?.setConfig(visualConfig.value);
}

// Space hides the cards so the animation can be watched on its own.
function toggleGridOnSpace(event: KeyboardEvent): void {
  if (isGridToggleShortcut(event)) gridVisible.value = !gridVisible.value;
}

onMounted(() => document.addEventListener('keyup', toggleGridOnSpace));
onBeforeUnmount(() => document.removeEventListener('keyup', toggleGridOnSpace));
</script>

<template>
  <BouncingBallsBackground ref="background" />
  <div v-show="gridVisible" id="cardGrid" class="center">
    <div class="grid-container">
      <ProfileCard />
      <ProjectGrid />
      <SocialLinks />
    </div>
    <ProjectPages @attract="background?.setAttractor($event)" />
  </div>
  <SketchControlsPopover
    :config="visualConfig"
    :grid-visible="gridVisible"
    @update:config="updateVisualConfig"
    @refresh="background?.refresh()"
    @reset="resetVisualConfig"
  />
  <HomeControls
    :grid-visible="gridVisible"
    @show-grid="gridVisible = true"
    @refresh="background?.refresh()"
  />
</template>
