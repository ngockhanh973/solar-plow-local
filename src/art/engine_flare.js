import { linear } from './gradient.js';
import { polygon } from './polygon.js';

export function engineFlare(ctx, x, y, length, spread) {
  polygon(ctx, [[x,y-spread],[x-54,y-spread*.7],[x-length,y+8],[x-57,y+spread],[x,y+spread]],
    linear(ctx,x-length,y,x,y,[[0,'#1d97e700'],[.35,'#35b1dbb8'],[.77,'#70f6f1'],[1,'#ffffea']]));
  polygon(ctx, [[x,y-spread*.4],[x-length*.66,y+2],[x,y+spread*.4]], '#ffffffd9');
}
