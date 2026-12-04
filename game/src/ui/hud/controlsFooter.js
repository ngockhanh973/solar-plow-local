import { STAGE_H, STAGE_W } from '../../config/constants.js';
import { drawTexturedPanel } from '../primitives/panel.js';

export function drawControlsFooter(ctx) {
  drawTexturedPanel(ctx, 14, STAGE_H - 36, STAGE_W - 28, 30, {
    radius: 7,
    topColor: 'rgba(252,244,226,0.90)',
    bottomColor: 'rgba(232,220,194,0.88)',
    borderColor: '#7a5838',
    borderWidth: 1.5,
  });

  ctx.save();
  ctx.fillStyle = '#182838';
  ctx.font = '800 16px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    'ARROWS STEER/MELT   ·   T ROUTES + RACK   ·   B ANCHOR BUOY   ·   R OVERDRIVE +200%   ·   H WAIT +0.5H   ·   E DOCK   ·   ESC MENU',
    STAGE_W * 0.5,
    STAGE_H - 21,
    STAGE_W - 44,
  );
  ctx.restore();
}
