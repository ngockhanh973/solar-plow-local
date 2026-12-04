import { linear } from './gradient.js';
import { random } from '../world/prng.js';

export function sky(ctx, seed) {
  ctx.fillStyle = linear(ctx, 0, 40, 1200, 420, [[0,'#273c60'],[.55,'#5c88a3'],[1,'#c3dcdf']]);
  ctx.fillRect(0, 0, 1280, 480);
  const rng = random(seed);
  for (let i = 0; i < 170; i++) {
    ctx.fillStyle = i % 9 ? '#fff8e6a0' : '#ffffff';
    const size = i % 11 ? 1 : 2;
    ctx.fillRect(rng() * 1280, 45 + rng() * 175, size, size);
  }
}
