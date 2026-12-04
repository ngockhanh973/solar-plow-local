import { linear } from './gradient.js';
import { polygon } from './polygon.js';
import { line } from './line.js';

export function canopy(ctx) {
  polygon(ctx, [[-13,-37],[41,-40],[78,-23],[88,3],[66,23],[12,26],[-20,7]], '#4c4639', '#ffd38a', 4);
  polygon(ctx, [[-8,-28],[39,-32],[67,-18],[77,1],[60,13],[16,17],[-10,4]],
    linear(ctx, 0,-35,30,20,[[0,'#c7fff8'],[.28,'#6bb9c9'],[.6,'#286576'],[1,'#183c56']]),'#332e36',2);
  line(ctx, [[18,-30],[27,16]], '#edb571', 3);
  line(ctx, [[-5,-19],[45,-24],[62,-16]], '#f5ffefa8', 2);
}
