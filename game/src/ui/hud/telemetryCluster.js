import { drawTexturedPanel } from '../primitives/panel.js';
import { drawMeter } from '../primitives/meter.js';
import { drawCoreGlyph } from '../../art/entities/coreGlow.js';
import { PALETTE } from '../../core/palette.js';

export function drawTelemetryCluster(ctx, state) {
  drawTexturedPanel(ctx, 14, 344, 488, 92, {
    radius: 10,
    topColor: 'rgba(255,248,232,0.94)',
    bottomColor: 'rgba(232,218,188,0.92)',
    borderColor: '#9c5a22',
  });

  ctx.save();
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';

  // Big Fuel Readout
  ctx.fillStyle = '#6c3b14';
  ctx.font = '800 15px "Segoe UI", sans-serif';
  ctx.fillText('SLAG-FUEL', 28, 353);
  ctx.fillStyle = state.fuel <= 25 ? PALETTE.dangerRed : '#b84b14';
  ctx.font = '900 34px "Segoe UI", sans-serif';
  ctx.fillText(String(state.fuel), 28, 369);
  drawMeter(ctx, 28, 412, 108, 12, state.fuel / state.maxFuel, '#f6a234', '#c75214');

  // Big Buoys Readout
  ctx.fillStyle = '#1d566d';
  ctx.font = '800 15px "Segoe UI", sans-serif';
  ctx.fillText('BUOYS', 154, 353);
  ctx.fillStyle = '#125c75';
  ctx.font = '900 34px "Segoe UI", sans-serif';
  ctx.fillText(`${state.buoysLeft}/6`, 154, 369);
  ctx.fillStyle = '#2d4759';
  ctx.font = '700 13px "Segoe UI", sans-serif';
  ctx.fillText(`${state.buoysAnchored} ANCHORED`, 154, 411);

  // Big Cores Readout with Core Glyph
  ctx.fillStyle = '#1d566d';
  ctx.font = '800 15px "Segoe UI", sans-serif';
  ctx.fillText('CORES', 268, 353);
  drawCoreGlyph(ctx, 279, 389, 10);
  ctx.fillStyle = PALETTE.successTeal;
  ctx.font = '900 34px "Segoe UI", sans-serif';
  ctx.fillText(String(state.cores), 296, 369);
  ctx.fillStyle = '#2d4759';
  ctx.font = '700 13px "Segoe UI", sans-serif';
  const salvaged = state.world.wrecks.filter((w) => w.salvaged).length;
  ctx.fillText(`${salvaged}/18 WRECKS`, 268, 411);

  // Prow Heat Readout
  ctx.fillStyle = '#6c3b14';
  ctx.font = '800 15px "Segoe UI", sans-serif';
  ctx.fillText('PROW HEAT', 376, 353);
  ctx.fillStyle = state.prowHeat < 50 ? PALETTE.dangerRed : PALETTE.deepInk;
  ctx.font = '900 32px "Segoe UI", sans-serif';
  ctx.fillText(`${state.prowHeat}%`, 376, 370);
  drawMeter(ctx, 376, 412, 110, 12, state.prowHeat / 100, '#ffba3b', '#d94c1c');
  ctx.restore();
}
