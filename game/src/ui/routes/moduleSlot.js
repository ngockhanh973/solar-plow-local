import { drawTexturedPanel } from '../primitives/panel.js';

export function drawModuleSlot(ctx, slotItem, x, y, w, h, selected) {
  const mod = slotItem.module;
  drawTexturedPanel(ctx, x, y, w, h, {
    radius: 8,
    topColor: mod ? 'rgba(244,252,255,0.96)' : 'rgba(240,234,218,0.78)',
    bottomColor: mod ? 'rgba(208,234,244,0.94)' : 'rgba(222,214,196,0.76)',
    borderColor: selected ? '#d45a12' : (mod ? '#256c8a' : '#8a8272'),
    borderWidth: selected ? 2.5 : 1.6,
    gridAlpha: 0.05,
  });

  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#5c4b3a';
  ctx.font = '800 13px "Segoe UI", sans-serif';
  ctx.fillText(`SLOT 0${slotItem.index + 1}`, x + 10, y + 7);

  if (mod) {
    ctx.fillStyle = '#152534';
    ctx.font = '900 17px "Segoe UI", sans-serif';
    ctx.fillText(mod.short, x + 10, y + 23, w - 20);

    ctx.fillStyle = '#b04810';
    ctx.font = '800 14px "Segoe UI", sans-serif';
    ctx.fillText(mod.statText, x + 10, y + 43, w - 20);
  } else {
    ctx.fillStyle = '#62707a';
    ctx.font = '700 15px "Segoe UI", sans-serif';
    ctx.fillText('OPEN SALVAGE SLOT', x + 10, y + 28, w - 20);
  }
  ctx.restore();
}
