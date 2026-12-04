import { STAGE_W } from '../../config/constants.js';
import { formatClockLeft } from '../../core/format.js';
import { getActiveObjective } from '../../sim/objectiveEngine.js';
import { hoursUntilEclipse } from '../../sim/eclipseEngine.js';
import { drawTexturedPanel } from '../primitives/panel.js';
import { drawMeter } from '../primitives/meter.js';

export function drawTopObjectiveBar(ctx, state) {
  const obj = getActiveObjective(state);
  const left = hoursUntilEclipse(state);
  const urgent = left <= 3.0;

  drawTexturedPanel(ctx, 14, 8, STAGE_W - 28, 46, {
    radius: 9,
    topColor: 'rgba(255,248,230,0.92)',
    bottomColor: 'rgba(235,222,194,0.88)',
    borderColor: urgent ? '#c93824' : '#9c5a22',
    borderWidth: 2.2,
    gridAlpha: 0.06,
  });

  ctx.save();
  // Objective tag
  ctx.fillStyle = '#b84b14';
  ctx.font = '900 18px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('GOAL:', 28, 31);

  ctx.fillStyle = '#162432';
  ctx.font = '800 20px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(obj.text, 92, 31, 690);

  // Eclipse Countdown Clock (ALWAYS visible)
  const clockX = 815;
  ctx.fillStyle = urgent ? '#c93824' : '#16384c';
  ctx.font = '900 23px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(`ECLIPSE ${formatClockLeft(left)} LEFT`, clockX, 31, 270);

  drawMeter(
    ctx,
    1088,
    21,
    162,
    20,
    left / state.eclipseHours,
    urgent ? '#e85234' : '#f5a532',
    urgent ? '#a82214' : '#1b8ca8',
  );
  ctx.restore();
}
