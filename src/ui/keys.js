import { ROUTES } from '../world/route_catalog.js';
const keys = {
  ArrowLeft:['move','left'], a:['move','left'],
  ArrowRight:['move','right'], d:['move','right'],
  ArrowUp:['move','up'], w:['move','up'],
  ArrowDown:['move','down'], s:['move','down'],
  t:['map'], b:['anchor'], r:['overdrive'], h:['wait'], e:['dock'], f:['service'],
};

export function command(key,state) {
  if (state.mode==='menu') return key==='Enter' ? ['start'] : null;
  if (state.mode==='ledger') return key==='Enter' ? ['restart'] : null;
  if (state.mode==='map') {
    if (key==='Escape' || key.toLowerCase()==='t') return ['map'];
    if (/^[1-4]$/.test(key)) return ['route',ROUTES[Number(key)-1]];
    if (key.toLowerCase()==='q') return ['cycleModule'];
    if (key===' ') return ['module',state.selectedModule];
    return null;
  }
  return keys[key] ?? keys[key.toLowerCase()] ?? null;
}
