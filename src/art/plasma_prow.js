import { linear, radial } from './gradient.js';
import { polygon } from './polygon.js';
import { line } from './line.js';

export function plasmaProw(ctx) {
  ctx.fillStyle = radial(ctx, 144, -3, 79, [[0,'#edfff9a8'],[.54,'#34e4dc37'],[1,'#4bfff100']]);
  ctx.fillRect(62,-83,161,160);
  polygon(ctx, [[81,-37],[116,-37],[167,-2],[130,39],[88,42],[113,9]],
    linear(ctx,90,-40,130,42,[[0,'#fff0bd'],[.35,'#d0ae73'],[.5,'#fef4d8'],[1,'#7d694b']]), '#754638', 2);
  line(ctx, [[116,-33],[162,-2],[128,35]], '#2bd7c5', 7);
  line(ctx, [[119,-33],[164,-2],[130,35]], '#f5fff1', 2);
  for (let i=0;i<5;i++) {
    const x = 170 + i * 7;
    line(ctx, [[x,-15-i*5],[x+13,-22-i*5]], '#e2fff8', 2);
    line(ctx, [[x,14+i*5],[x+8,20+i*6]], '#e2fff8', 2);
  }
}
