import { linear } from './gradient.js';
import { polygon } from './polygon.js';
import { line } from './line.js';

export function tugHull(ctx) {
  const edge = [[-100,-41],[-52,-62],[42,-54],[112,-31],[145,-5],[120,28],[61,60],[-43,66],[-108,39],[-119,1]];
  polygon(ctx, edge.map(([x,y]) => [x,y+11]), '#734331', '#4b3432', 3);
  polygon(ctx, edge, linear(ctx,0,-67,16,65,[[0,'#fff1ae'],[.23,'#f7bc60'],[.55,'#e38326'],[.78,'#b74d1f'],[1,'#fc9b3a']]), '#663f39', 2);
  polygon(ctx, [[-97,-37],[-52,-58],[42,-51],[87,-35],[12,-42],[-34,-26]], '#ffffbe91');
  polygon(ctx, [[-102,35],[-42,58],[53,53],[99,36],[16,39],[-41,47]], '#fac578b9');
  polygon(ctx, [[-107,-18],[-58,-27],[-35,-6],[-48,29],[-104,23],[-113,2]], '#7c3d33', '#f9c570', 3);
  for(let i=0;i<5;i++) line(ctx,[[-98+i*10,-11],[-100+i*10,14]],'#f0a54f',4);
  line(ctx, [[-85,-42],[-69,-49],[-50,-51]], '#fff9d9', 3);
  line(ctx, [[-81,43],[-51,54],[-30,55]], '#fff1a3', 3);
  ctx.fillStyle='#3a292b';
  ctx.font='bold 17px sans-serif';
  ctx.fillText('SP·07', -28, 47);
}
