import { linear } from './gradient.js';
import { polygon } from './polygon.js';
import { line } from './line.js';

export function nacelle(ctx, y) {
  const hull = linear(ctx, 0, y-15, 0, y+20, [[0,'#fff0a2'],[.27,'#f6ad46'],[.62,'#b95723'],[1,'#5e3027']]);
  polygon(ctx, [[-124,y-13],[-90,y-22],[17,y-20],[43,y-5],[36,y+13],[-100,y+17],[-128,y+8]], hull, '#673b39', 2);
  polygon(ctx, [[-126,y-13],[-99,y-11],[-99,y+15],[-128,y+8]], '#294c59', '#d08b59', 2);
  for (let i = 0; i < 5; i++) line(ctx, [[-86 + i*15,y-12],[-89+i*15,y+4]], '#773c34', 3);
  line(ctx,[[-91,y-18],[16,y-16],[33,y-7]],'#ffe3a2',2);
}
