import { INNER_AMBER_BAND } from './innerAmber.js';
import { MID_COBALT_BAND } from './midCobalt.js';
import { OUTER_DIAMOND_BAND } from './outerDiamond.js';

export const RING_BANDS = [INNER_AMBER_BAND, MID_COBALT_BAND, OUTER_DIAMOND_BAND];

export function bandForSector(sectorId) {
  if (sectorId <= 12) return INNER_AMBER_BAND;
  if (sectorId <= 24) return MID_COBALT_BAND;
  return OUTER_DIAMOND_BAND;
}
