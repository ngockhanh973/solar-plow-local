import { STAGE_W } from '../../config/constants.js';
import { drawTexturedPanel } from '../primitives/panel.js';
import { drawBadge } from '../primitives/badge.js';
import { drawMenuHeroProps } from './menuBackdrop.js';
import { drawMenuHeader } from './menuHeader.js';
import { drawMenuKeyGrid } from './menuKeyGrid.js';

export function drawMenuScreen(ctx, timeSec) {
  drawMenuHeroProps(ctx, timeSec);

  drawTexturedPanel(ctx, 108, 66, STAGE_W - 216, 378, {
    radius: 16,
    topColor: 'rgba(255,244,212,0.84)',
    midColor: 'rgba(238,224,196,0.82)',
    bottomColor: 'rgba(188,226,242,0.84)',
    borderColor: '#b55618',
    borderWidth: 3,
    gridAlpha: 0.12,
  });

  drawMenuHeader(ctx);
  drawMenuKeyGrid(ctx);

  const pulse = 0.92 + 0.08 * Math.sin(timeSec * 4.5);
  ctx.save();
  ctx.globalAlpha = pulse;
  drawBadge(ctx, STAGE_W * 0.5 - 230, 380, 460, 48, 'PRESS ENTER TO LAUNCH EXPEDITION', {
    bgTop: '#e87822',
    bgBottom: '#b2420e',
    textColor: '#fffdf5',
    fontSize: 23,
    radius: 10,
  });
  ctx.restore();
}
