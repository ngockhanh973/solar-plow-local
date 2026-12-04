import { sky } from './sky.js';
import { planet } from './planet.js';
import { iceField } from './ice_field.js';
let cachedSeed;
let layer;

export function terrain(ctx, seed) {
  if (cachedSeed !== seed) {
    layer = document.createElement('canvas');
    layer.width = 1280;
    layer.height = 480;
    const paint = layer.getContext('2d');
    sky(paint, seed);
    planet(paint);
    iceField(paint, seed);
    cachedSeed = seed;
  }
  ctx.drawImage(layer, 0, 0);
}
