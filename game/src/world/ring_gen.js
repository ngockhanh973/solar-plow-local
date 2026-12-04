import { BANDS, SPOKES } from './bands.js';
export const RING = BANDS.flatMap((name, band) => Array.from({ length: SPOKES }, (_, spoke) => ({
  id: band * SPOKES + spoke + 1, band, spoke, name,
})));
