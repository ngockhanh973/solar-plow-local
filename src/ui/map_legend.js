import { ellipse } from '../art/ellipse.js';
import { text } from './typography.js';

export function mapLegend(ctx) {
  const items = [['Wreck','#43667a'],['Fissure','#f8ffff'],['Open wake','#67e8d2'],['Buoy','#ffcf6b']];
  items.forEach(([label,color],index)=>{
    const x=28+index*144;
    ellipse(ctx,x+7,80,6,6,color,'#28556d');
    text(ctx,label,x+19,86,17);
  });
}
