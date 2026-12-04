import { buildLiveDiagnosticAlert } from '../../sim/diagnosticEngine.js';
import { drawTexturedPanel } from '../primitives/panel.js';

export function drawDiagnosticToast(ctx, state) {
  const show = state.shotMode === 3
    || state.freezeEvents.length > 0
    || state.activeWarnings.length > 0;
  if (!show) return;

  const text = buildLiveDiagnosticAlert(state);
  drawTexturedPanel(ctx, 514, 344, 404, 92, {
    radius: 10,
    topColor: 'rgba(255,238,224,0.95)',
    midColor: 'rgba(252,222,204,0.94)',
    bottomColor: 'rgba(244,198,178,0.94)',
    borderColor: '#c4321e',
    borderWidth: 2.5,
  });

  ctx.save();
  ctx.fillStyle = '#b42616';
  ctx.font = '900 16px "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('RING WAKE DIAGNOSTIC', 528, 354);

  ctx.fillStyle = '#1a222c';
  ctx.font = '800 17px "Segoe UI", sans-serif';
  const mid = text.indexOf(' — ');
  if (mid > 0) {
    ctx.fillText(text.slice(0, mid), 528, 378, 378);
    ctx.fillText(text.slice(mid + 3), 528, 404, 378);
  } else {
    ctx.fillText(text, 528, 382, 378);
  }
  ctx.restore();
}
