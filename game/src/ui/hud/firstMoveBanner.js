import { getFirstMoveHint } from '../../sim/firstMoveHint.js';
import { drawTexturedPanel } from '../primitives/panel.js';

export function drawFirstMoveBanner(ctx, state) {
  const hint = getFirstMoveHint(state);
  if (!hint) return;

  drawTexturedPanel(ctx, 514, 344, 404, 92, {
    radius: 10,
    topColor: 'rgba(255,244,200,0.96)',
    midColor: 'rgba(252,230,168,0.95)',
    bottomColor: 'rgba(246,208,128,0.94)',
    borderColor: '#cc5c10',
    borderWidth: 2.5,
  });

  ctx.save();
  ctx.fillStyle = '#9c3c08';
  ctx.font = '900 16px "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('NEXT RECOMMENDED ACTION', 528, 354);

  ctx.fillStyle = '#162432';
  ctx.font = '900 20px "Segoe UI", sans-serif';
  ctx.fillText(hint.text, 528, 378, 378);

  ctx.fillStyle = '#244b60';
  ctx.font = '700 15px "Segoe UI", sans-serif';
  ctx.fillText('PRESS T FOR ROUTE COMPARE · B FOR BUOY', 528, 408, 378);
  ctx.restore();
}
