import { drawTexturedPanel } from '../primitives/panel.js';
import { drawDeltaTag } from './deltaTag.js';

export function drawRouteComparisonCard(ctx, dilemma, x, y, w, h, isRowFocused, selectedOpt) {
  drawTexturedPanel(ctx, x, y, w, h, {
    radius: 11,
    topColor: isRowFocused ? 'rgba(255,244,208,0.92)' : 'rgba(246,236,210,0.88)',
    midColor: 'rgba(234,224,202,0.88)',
    bottomColor: 'rgba(196,226,240,0.90)',
    borderColor: isRowFocused ? '#c85414' : '#6c8899',
    borderWidth: isRowFocused ? 3 : 2,
  });

  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#172534';
  ctx.font = '900 22px "Segoe UI", sans-serif';
  ctx.fillText(`${dilemma.targetName} — DIRECT ROUTE COMPARISON`, x + 16, y + 12, 490);

  drawDeltaTag(ctx, x + w - 258, y + 10, 244, dilemma.deltaSummary);

  const optW = (w - 44) * 0.5;
  const optY = y + 48;
  const optH = h - 62;

  dilemma.options.forEach((opt, idx) => {
    const ox = x + 16 + idx * (optW + 12);
    const active = isRowFocused && selectedOpt === idx;
    drawTexturedPanel(ctx, ox, optY, optW, optH, {
      radius: 8,
      topColor: active ? 'rgba(255,244,204,0.98)' : 'rgba(238,246,250,0.92)',
      bottomColor: active ? 'rgba(246,216,148,0.95)' : 'rgba(210,232,242,0.90)',
      borderColor: active ? '#d45a12' : '#4a7a94',
      borderWidth: active ? 2.6 : 1.6,
      gridAlpha: 0.05,
    });

    ctx.fillStyle = idx === 0 ? '#125a75' : '#a83c10';
    ctx.font = '900 18px "Segoe UI", sans-serif';
    ctx.fillText(`[${idx + 1}] ${opt.label}`, ox + 12, optY + 10, optW - 24);

    ctx.fillStyle = '#142230';
    ctx.font = '900 25px "Segoe UI", sans-serif';
    ctx.fillText(opt.summary, ox + 12, optY + 38, optW - 24);

    ctx.fillStyle = '#2d495c';
    ctx.font = '800 16px "Segoe UI", sans-serif';
    ctx.fillText(opt.tag, ox + 12, optY + 76, optW - 24);
  });

  ctx.restore();
}
