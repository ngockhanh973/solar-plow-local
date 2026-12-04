import { drawTexturedPanel } from '../primitives/panel.js';

export function drawPostmortemStrip(ctx, diagnosticLine, x, y, w, h) {
  drawTexturedPanel(ctx, x, y, w, h, {
    radius: 10,
    topColor: 'rgba(196,46,26,0.96)',
    midColor: 'rgba(176,36,22,0.96)',
    bottomColor: 'rgba(142,26,18,0.96)',
    borderColor: '#ffe4a8',
    borderWidth: 2.6,
    gridAlpha: 0.14,
  });

  ctx.save();
  ctx.fillStyle = '#ffe59e';
  ctx.font = '900 15px "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('POSTMORTEM FAILURE DIAGNOSTIC', x + 16, y + 8);

  // Split neatly into 2 large crisp lines if needed for 384x240 readability
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 20px "Segoe UI", sans-serif';
  const splitIdx = diagnosticLine.indexOf(' — LAST SAFE CHANCE:');
  if (splitIdx > 0) {
    ctx.fillText(diagnosticLine.slice(0, splitIdx), x + 16, y + 29, w - 32);
    ctx.fillStyle = '#fff2be';
    ctx.fillText(diagnosticLine.slice(splitIdx + 3), x + 16, y + 54, w - 32);
  } else {
    ctx.fillText(diagnosticLine, x + 16, y + 34, w - 32);
  }
  ctx.restore();
}
