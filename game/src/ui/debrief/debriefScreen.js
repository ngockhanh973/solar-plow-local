import { STAGE_W } from '../../config/constants.js';
import { formatScore } from '../../core/format.js';
import { buildExpeditionLedger } from '../../sim/ledgerEngine.js';
import { drawBlueprintBackdrop } from './blueprintBackdrop.js';
import { drawLedgerTable } from './ledgerTable.js';
import { drawRankSeal } from './rankSeal.js';
import { drawDebriefTimeline } from './timelineBar.js';
import { drawPostmortemStrip } from './postmortemStrip.js';
import { drawBadge } from '../primitives/badge.js';

export function drawDebriefScreen(ctx, state) {
  const ledger = buildExpeditionLedger(state);
  drawBlueprintBackdrop(ctx);

  // Header strip
  ctx.save();
  ctx.fillStyle = '#162636';
  ctx.font = '900 32px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('EXPEDITION LEDGER · ECLIPSE POSTMORTEM', 24, 14);

  ctx.fillStyle = '#9c4212';
  ctx.font = '800 18px "Segoe UI", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(state.endReason || 'ECLIPSE TOTAL FREEZE AT T+14.0H', STAGE_W - 24, 22);
  ctx.restore();

  // Itemized Ledger + Rank Seal
  drawLedgerTable(ctx, ledger, 24, 58, 660, 240);
  drawRankSeal(ctx, 790, 146, ledger.rank, formatScore(ledger.score));

  // Salvaged wrecks roster & timeline on right
  drawDebriefTimeline(ctx, state, 896, 58, 360, 114);

  // Salvaged wrecks summary card
  ctx.save();
  ctx.fillStyle = '#17384c';
  ctx.font = '900 17px "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SALVAGED WRECKS & VAULTS:', 896, 194);
  ctx.fillStyle = '#253848';
  ctx.font = '800 16px "Segoe UI", sans-serif';
  const names = ledger.salvagedNames.length > 0
    ? ledger.salvagedNames.slice(0, 4)
    : ['Aurelia Array-02', 'Vault-09 (Pending)'];
  names.forEach((n, idx) => {
    ctx.fillText(`• ${n.toUpperCase()}`, 904, 220 + idx * 21, 348);
  });
  ctx.restore();

  // Mandatory exact postmortem diagnostic banner
  drawPostmortemStrip(ctx, ledger.diagnostic, 24, 310, STAGE_W - 48, 86);

  // Restart button bar
  drawBadge(ctx, STAGE_W * 0.5 - 240, 412, 480, 48, 'PRESS ENTER — LAUNCH NEW EXPEDITION', {
    bgTop: '#e0721e',
    bgBottom: '#a83c0c',
    textColor: '#fffdf4',
    fontSize: 22,
    radius: 10,
  });
}
