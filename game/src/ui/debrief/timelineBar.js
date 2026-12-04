import { ECLIPSE_HOURS } from '../../config/constants.js';
import { drawTexturedPanel } from '../primitives/panel.js';

export function drawDebriefTimeline(ctx, state, x, y, w, h) {
  drawTexturedPanel(ctx, x, y, w, h, {
    radius: 10,
    topColor: 'rgba(255,246,220,0.94)',
    midColor: 'rgba(232,228,208,0.92)',
    bottomColor: 'rgba(198,226,238,0.92)',
    borderColor: '#25607a',
  });

  ctx.save();
  ctx.fillStyle = '#17384c';
  ctx.font = '900 16px "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('THERMAL TIMELINE (0H → 14H ECLIPSE)', x + 16, y + 20, w - 32);

  const barX = x + 18;
  const barY = y + 54;
  const barW = w - 36;
  const barH = 22;

  const g = ctx.createLinearGradient(barX, barY, barX + barW, barY);
  g.addColorStop(0, '#f4b854');
  g.addColorStop(0.65, '#46a8cc');
  g.addColorStop(1, '#364b6e');
  ctx.fillStyle = g;
  ctx.fillRect(barX, barY, barW, barH);
  ctx.strokeStyle = '#1b3142';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(barX, barY, barW, barH);

  // Mark freeze event cleanly without overlapping right label
  const freezeEv = state.freezeEvents[state.freezeEvents.length - 1];
  const freezeHour = freezeEv ? freezeEv.freezeHour : 9;
  const fx = barX + (Math.min(ECLIPSE_HOURS, freezeHour) / ECLIPSE_HOURS) * barW;
  ctx.fillStyle = '#c9321c';
  ctx.beginPath();
  ctx.moveTo(fx, barY - 2);
  ctx.lineTo(fx - 7, barY - 12);
  ctx.lineTo(fx + 7, barY - 12);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#b42616';
  ctx.font = '800 13px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`HR ${freezeHour} FREEZE`, fx, barY - 15);

  ctx.fillStyle = '#172534';
  ctx.font = '800 14px "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('T+0H LAUNCH', barX, barY + 39);
  ctx.textAlign = 'right';
  ctx.fillText('T+14H ECLIPSE', barX + barW, barY + 39);
  ctx.restore();
}
