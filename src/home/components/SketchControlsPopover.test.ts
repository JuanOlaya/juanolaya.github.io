import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { DEFAULT_VISUAL_CONFIG, type VisualConfig } from '../sketch/config.ts';
import SketchControlsPopover from './SketchControlsPopover.vue';

function render(gridVisible: boolean, config: VisualConfig = DEFAULT_VISUAL_CONFIG): Promise<string> {
  return renderToString(
    createSSRApp({
      render: () => h(SketchControlsPopover, { config, gridVisible }),
    }),
  );
}

describe('SketchControlsPopover', () => {
  it('renders a collapsed Processing-style trigger while the profile grid is visible', async () => {
    const html = await render(true);

    expect(html).toContain('id="sketchConfigTrigger"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('SKETCH');
    expect(html).not.toContain('id="sketchConfigPanel"');
  });

  it('hides the widget when the profile grid is hidden so HomeControls owns the corner', async () => {
    const html = await render(false);

    expect(html).toContain('display:none');
  });

  it('marks the trigger status indicator as paused when animation is paused', async () => {
    const html = await render(true, { ...DEFAULT_VISUAL_CONFIG, paused: true });

    expect(html).toContain('p5-trigger__dot--paused');
  });
});
