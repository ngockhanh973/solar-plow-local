import { text } from './typography.js';
import { line } from '../art/line.js';
import { ellipse } from '../art/ellipse.js';

export function timeline(ctx,state) {
  const first = state.events.find(event=>event.type==='anchor');
  const miss = state.events.find(event=>event.type==='miss');
  const last = state.events.at(-1);
  const entries = [first,miss,last].filter((entry,index,array)=>entry && array.indexOf(entry)===index);
  line(ctx,[[63,310],[577,310]],'#678c9b',2);
  entries.forEach((event,index)=>{
    const x=62+index*195;
    ellipse(ctx,x,310,7,7,index===1?'#d17842':'#43aeba','#326477');
    text(ctx,'HOUR '+Math.ceil(event.minutes/60),x,345,21);
    text(ctx,event.text,x,375,19);
  });
}
