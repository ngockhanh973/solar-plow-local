import { random } from '../world/prng.js';
import { linear } from './gradient.js';

export function planetBands(ctx) {
  const rng = random(783);
  for (let i = 0; i < 200; i++) {
    const y = -52 + rng() * 192;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(350, y + 100, 770, y + 76, 1210, y - 67);
    ctx.lineWidth = 1 + rng() * 11;
    ctx.strokeStyle = linear(ctx, 0, y, 1100, y, [
      [0, i % 2 ? '#ffc59b27' : '#92595f37'],
      [.42, i % 2 ? '#fff1cc76' : '#ae63513c'],
      [1, '#fff9db18'],
    ]);
    ctx.stroke();
  }
}
