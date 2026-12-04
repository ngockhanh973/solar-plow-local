import { random } from '../world/prng.js';
import { polygon } from './polygon.js';
import { linear } from './gradient.js';

export function floes(ctx, seed) {
  const rng = random(seed + 19);
  for (let row = 0; row < 9; row++) {
    for (let col = -1; col < 16; col++) {
      const x = col * 101 + rng() * 45 - row * 12;
      const y = 141 + row * row * 5 + rng() * (10 + row * 3);
      const w = 22 + rng() * 96;
      const h = (5 + rng() * 13) * (.65 + row / 8);
      const edge = [[x-w*.42,y],[x-w*.2,y-h*.7],[x+w*.36,y-h],[x+w*.63,y-h*.25],[x+w*.42,y+h*.55],[x-w*.09,y+h*.65]];
      polygon(ctx, edge.map(([px, py]) => [px+4,py+5+row*.7]), '#477da73c');
      polygon(ctx, edge, linear(ctx,x,y-h,x+8,y+h,[[0,'#ffffff'],[.52,'#d8eff7'],[1,'#80b5d5']]), '#ecfaff', .8);
      polygon(ctx, [edge[0],edge[1],edge[2],[x+w*.1,y-h*.12]], '#ffffffa2');
    }
  }
}
