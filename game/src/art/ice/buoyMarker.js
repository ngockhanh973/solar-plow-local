import { drawBuoyPod } from '../entities/buoyPod.js';

export function drawBuoyMarker(ctx, sector, x, y, w, h, timeSec) {
  if (!sector.buoyed) return;
  drawBuoyPod(ctx, x + w * 0.8, y + h * 0.32, timeSec, sector.id);
}
