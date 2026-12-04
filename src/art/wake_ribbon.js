import { linear } from './gradient.js';
import { random } from '../world/prng.js';
import { polygon } from './polygon.js';
import { ellipse } from './ellipse.js';

export function wakeRibbon(ctx, endX, endY, open, time) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-40, 445);
  ctx.bezierCurveTo(175, 410, 279, endY + 104, endX, endY + 43);
  ctx.lineTo(endX + 24, endY - 49);
  ctx.bezierCurveTo(282, endY + 10, 180, 316, -40, 340);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = linear(ctx, 0, 360, endX, endY, open
    ? [[0,'#77bacb'],[.48,'#178d9e'],[.8,'#50d8cc'],[1,'#f6ffe6']]
    : [[0,'#a6becd'],[.65,'#8bb7ce'],[1,'#dff8fb']]);
  ctx.fillRect(0, 147, 1280, 333);
  const rng = random(919);
  for (let i = 0; i < 135; i++) {
    const x = rng() * (endX + 40);
    const y = rng() * 300 + 180;
    ellipse(ctx, x, y, 4 + rng() * 26, 1.4 + rng() * 2, i % 3 ? '#c0fff66c' : '#e8ffffa0');
    if (!open) polygon(ctx, [[x,y],[x+48,y-12],[x+30,y+4]], '#e7f8ffbb');
  }
  ctx.restore();
  if (!open) return;
  for (let i = 0; i < 19; i++) {
    const phase = (i / 19 + time / 3100) % 1;
    ellipse(ctx, endX - phase * 253, endY + phase * 43 + Math.sin(i * 7) * 23, 3 + phase * 8, 1.1, '#f3fff8c5');
  }
}
