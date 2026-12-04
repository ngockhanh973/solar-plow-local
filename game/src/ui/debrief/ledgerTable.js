import { formatMeters, formatScore } from '../../core/format.js';
import { drawTexturedPanel } from '../primitives/panel.js';

export function drawLedgerTable(ctx, ledger, x, y, w, h) {
  drawTexturedPanel(ctx, x, y, w, h, {
    radius: 11,
    topColor: 'rgba(255,245,216,0.94)',
    midColor: 'rgba(240,228,200,0.92)',
    bottomColor: 'rgba(202,228,240,0.93)',
    borderColor: '#9c5a22',
    borderWidth: 2.2,
  });

  const rows = [
    ['WRECKS SALVAGED', `${ledger.wrecksSalvaged} / ${ledger.totalWrecks}`, '#a84412'],
    ['ICE LANE MELTED', formatMeters(ledger.metersMelted), '#125c78'],
    ['CRYO-CORES RECOVERED', String(ledger.coresRecovered), '#126e5c'],
    ['THERMAL BUOYS ANCHORED', `${ledger.buoysAnchored} / ${ledger.totalBuoys}`, '#9c5614'],
    ['EXPEDITION SCORE', `${formatScore(ledger.score)} PTS`, '#152534'],
  ];

  ctx.save();
  ctx.textBaseline = 'middle';
  const rowH = (h - 24) / rows.length;
  rows.forEach(([label, value, valCol], i) => {
    const ry = y + 12 + i * rowH + rowH * 0.5;
    if (i > 0) {
      ctx.strokeStyle = 'rgba(34,62,84,0.16)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x + 18, y + 12 + i * rowH);
      ctx.lineTo(x + w - 18, y + 12 + i * rowH);
      ctx.stroke();
    }
    ctx.fillStyle = '#243a4d';
    ctx.font = '800 21px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(label, x + 22, ry);

    ctx.fillStyle = valCol;
    ctx.font = '900 26px "Segoe UI", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(value, x + w - 22, ry);
  });
  ctx.restore();
}
