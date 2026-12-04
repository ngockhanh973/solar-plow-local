import { listRackModules } from '../../modules/moduleRack.js';
import { drawTexturedPanel } from '../primitives/panel.js';
import { drawModuleSlot } from './moduleSlot.js';

export function drawModuleRackPanel(ctx, state, x, y, w, h) {
  drawTexturedPanel(ctx, x, y, w, h, {
    radius: 11,
    topColor: 'rgba(255,244,214,0.92)',
    midColor: 'rgba(228,236,240,0.90)',
    bottomColor: 'rgba(182,222,238,0.92)',
    borderColor: '#1f5e78',
    borderWidth: 2.4,
  });

  ctx.save();
  ctx.fillStyle = '#14384c';
  ctx.font = '900 21px "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('MODULE RACK (6 SLOTS)', x + 16, y + 12);

  ctx.fillStyle = '#8c4414';
  ctx.font = '800 14px "Segoe UI", sans-serif';
  ctx.fillText('12 HULL / THERMAL MODULES AVAILABLE', x + 16, y + 38);
  ctx.restore();

  const items = listRackModules(state.rack);
  const slotW = (w - 38) * 0.5;
  const slotH = 68;
  for (let i = 0; i < items.length; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const sx = x + 14 + col * (slotW + 10);
    const sy = y + 64 + row * (slotH + 10);
    drawModuleSlot(ctx, items[i], sx, sy, slotW, slotH, state.rack.selectedSlot === i);
  }

  ctx.save();
  ctx.fillStyle = '#213a4c';
  ctx.font = '800 15px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`FUEL: ${state.fuel}  ·  PROW HEAT: ${state.prowHeat}%  ·  BUOYS: ${state.buoysLeft}/6`, x + w * 0.5, y + h - 22);
  ctx.restore();
}
