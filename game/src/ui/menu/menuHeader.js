import { STAGE_W } from '../../config/constants.js';
import { drawTextStroke } from '../../core/typography.js';

export function drawMenuHeader(ctx) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  ctx.font = '900 54px "Segoe UI", system-ui, sans-serif';
  drawTextStroke(ctx, 'SOLAR PLOW', STAGE_W * 0.5, 76, '#c85314', '#fff9ea', 7);

  ctx.fillStyle = '#17384c';
  ctx.font = '800 18px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('MELT LANES, DON\'T CHART THEM  ·  36 SECTORS  ·  18 WRECKS  ·  6 BUOYS', STAGE_W * 0.5, 136);

  // Mandatory LARGE one-sentence objective right on the Menu!
  ctx.font = '900 27px "Segoe UI", system-ui, sans-serif';
  drawTextStroke(
    ctx,
    'MELT A LANE TO VAULT-09 BEFORE THE ECLIPSE — 14:00 LEFT',
    STAGE_W * 0.5,
    166,
    '#152330',
    '#fff6dc',
    4,
  );
  ctx.restore();
}
