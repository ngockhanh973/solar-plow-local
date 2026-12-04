import { OVERDRIVE_PCT } from '../../config/constants.js';
import { mixHex } from '../../core/color.js';
import { PALETTE } from '../../core/palette.js';
import { drawBadge } from '../primitives/badge.js';

export function drawOverdriveBadge(ctx, state) {
  if (!state.overdrive) return;
  drawBadge(ctx, 304, 62, 260, 34, `OVERDRIVE +${OVERDRIVE_PCT}%`, {
    bgTop: mixHex(PALETTE.plasmaGold, PALETTE.copperBright, 0.35),
    bgBottom: PALETTE.dangerRed,
    textColor: '#fffdf2',
    fontSize: 22,
    radius: 8,
  });
}
