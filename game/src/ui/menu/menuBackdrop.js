import { drawHeroTug } from '../../art/entities/tugAssembler.js';
import { drawFrozenSolarSatellite } from '../../art/entities/solarSatellite.js';

export function drawMenuHeroProps(ctx, timeSec) {
  drawFrozenSolarSatellite(ctx, 1085, 210, 1.0, false);
  drawHeroTug(ctx, 200, 260, -0.05, 1.15, timeSec, false);
}
