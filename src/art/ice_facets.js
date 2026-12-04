import { random } from '../world/prng.js';
import { polygon } from './polygon.js';

export function facets(ctx, seed) {
  const rng = random(seed);
  for (let i = 0; i < 1080; i++) {
    const x = rng() * 1410 - 60;
    const y = 135 + rng() * 360;
    const w = (5 + rng() * 48) * (.3 + (y - 135) / 310);
    const h = 3 + rng() * w * .38;
    polygon(ctx, [[x,y],[x+w*.8,y-h],[x+w,y+h*.2],[x-w*.2,y+h]], i % 3 ? '#faffff31' : '#497fac1a');
  }
}
