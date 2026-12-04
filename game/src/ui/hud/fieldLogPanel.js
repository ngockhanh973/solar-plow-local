import { nextFissureShiftHour } from '../../world/sectors/fissureCycle.js';
import { drawTexturedPanel } from '../primitives/panel.js';

export function drawFieldLogPanel(ctx, state) {
  const x = 928;
  const y = 128;
  const w = 338;
  const h = 308;

  drawTexturedPanel(ctx, x, y, w, h, {
    radius: 10,
    topColor: 'rgba(255,249,236,0.93)',
    bottomColor: 'rgba(232,222,198,0.91)',
    borderColor: '#25607a',
    borderWidth: 2,
  });

  ctx.save();
  ctx.fillStyle = '#183b4e';
  ctx.font = '900 20px "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('FIELD LOG · RING TELEMETRY', x + 14, y + 12, w - 28);

  // Next Fissure Shift countdown strip
  const nextShift = nextFissureShiftHour(state.clockHours);
  const shiftLeft = Math.max(0, nextShift - state.clockHours);
  ctx.fillStyle = 'rgba(24,102,132,0.14)';
  ctx.fillRect(x + 12, y + 40, w - 24, 28);
  ctx.fillStyle = '#12546e';
  ctx.font = '800 16px "Segoe UI", sans-serif';
  ctx.fillText(`FISSURE SHIFT IN ${shiftLeft.toFixed(1)}H  ·  WAKE 3.0H`, x + 18, y + 46, w - 36);

  // Real wreck names & recent entries
  const entries = state.fieldLog.slice(0, 6);
  let cy = y + 78;
  for (const item of entries) {
    ctx.fillStyle = item.kind === 'warn'
      ? '#b82a1a'
      : (item.kind === 'wreck' ? '#9e4710' : (item.kind === 'buoy' ? '#126b5c' : '#1b2c3b'));
    ctx.font = '800 15px "Segoe UI", sans-serif';
    ctx.fillText(`${item.stamp}  ${item.text}`, x + 14, cy, w - 28);
    cy += 36;
  }
  ctx.restore();
}
