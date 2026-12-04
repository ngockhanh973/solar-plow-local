import { bandForSector } from '../../world/bands/bandIndex.js';
import { formatSectorId } from '../../core/format.js';
import { drawBadge } from '../primitives/badge.js';

export function drawBandIndicator(ctx, state) {
  const band = bandForSector(state.sectorId);
  const label = `${formatSectorId(state.sectorId)} / 36 · ${band.shortName}`;
  drawBadge(ctx, 16, 62, 276, 30, label, {
    bgTop: '#234a62',
    bgBottom: '#163144',
    textColor: '#fff5d8',
    fontSize: 16,
    radius: 7,
  });
}
