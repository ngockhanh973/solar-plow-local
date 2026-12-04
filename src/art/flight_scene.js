import { terrain } from './terrain_cache.js';
import { wakeRibbon } from './wake_ribbon.js';
import { tug } from './tug.js';
import { flightPose } from './flight_pose.js';
import { satellite } from './satellite.js';
import { dockStructure } from './dock_structure.js';
import { towCores } from './tow_cores.js';
import { eclipseShadow } from './eclipse_shadow.js';
import { buoySprite } from './buoy_sprite.js';
import { isOpen } from '../run/wake_decay.js';
import { remaining } from '../run/eclipse_clock.js';
import { neighbor } from '../world/sector_neighbors.js';
import { WRECKS } from '../world/wreck_gen.js';

export function flightScene(ctx, state, time) {
  const climax = state.shot === 3 || remaining(state) <= 60;
  const {x,y,scale,rotation}=flightPose(state,climax,time);
  const ahead = neighbor(state.sector, 'right');
  terrain(ctx, state.seed);
  wakeRibbon(ctx,x,y,state.shot === 1 || isOpen(state,state.previous),time);
  if (state.shot === 1 || WRECKS.has(ahead) || !climax) satellite(ctx,946,235);
  if (climax || state.sector === 1 || ahead === 1) dockStructure(ctx,1119,277);
  if (state.anchors.has(state.previous) || state.anchors.has(state.sector)) buoySprite(ctx,333,306);
  eclipseShadow(ctx, 1 - remaining(state) / 132);
  towCores(ctx,x,y,state.cores.length);
  tug(ctx,x,y,scale,rotation,state.overdrive,time);
}
