import { linear } from '../art/gradient.js';
import { line } from '../art/line.js';
import { radial } from '../art/gradient.js';

export function backdrop(ctx) {
  ctx.fillStyle = linear(ctx,0,0,1180,480,[[0,'#f7dfb6'],[.38,'#ebeee0'],[1,'#93bfcb']]);
  ctx.fillRect(0,0,1280,480);
  ctx.fillStyle = radial(ctx,951,61,345,[[0,'#fffce5d0'],[1,'#fffce500']]);
  ctx.fillRect(600,0,680,440);
  for (let i=0;i<44;i++) {
    const y = i*13;
    line(ctx,[[0,y],[1280,y-135]],i%4?'#4d778518':'#ffffff56');
  }
}
