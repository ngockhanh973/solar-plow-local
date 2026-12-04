import { STAGE_W } from '../../config/constants.js';
import { drawTexturedPanel } from '../primitives/panel.js';

export function drawDockBanner(ctx, state) {
  if (!state.dockToast) return;
  drawTexturedPanel(ctx, 210, 62, STAGE_W - 420, 42, {
    radius: 9,
    topColor: 'rgba(232,252,246,0.96)',
    bottomColor: 'rgba(192,238,226,0.94)',
    borderColor: '#137566',
    borderWidth: 2.2,
  });

  ctx.save();
  ctx.fillStyle = '#0e483e';
  ctx.font = '900 19px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.dockToast, STAGE_W * 0.5, 83, STAGE_W - 450);
  ctx.restore();
}
