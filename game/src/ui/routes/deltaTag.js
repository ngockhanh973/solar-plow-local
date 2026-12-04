import { drawBadge } from '../primitives/badge.js';

export function drawDeltaTag(ctx, x, y, w, text) {
  drawBadge(ctx, x, y, w, 28, text, {
    bgTop: '#1d6c87',
    bgBottom: '#13495e',
    textColor: '#f2fcff',
    fontSize: 16,
    radius: 6,
  });
}
