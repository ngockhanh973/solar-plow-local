import { ICE_STATE } from '../world/sectors/sectorState.js';
import { updateCamera } from '../art/camera.js';

export function setupShot2RouteWindow(state) {
  state.screen = 'routes';
  state.shotMode = 2;
  state.sectorId = 10;
  state.fuel = 86;
  state.clockHours = 3.8;
  state.prowHeat = 88;
  state.buoysLeft = 4;
  state.buoysAnchored = 2;
  state.cores = 2;
  state.firstMoveDone = true;
  state.routeCursor = 0;
  state.routeOptionCursor = [0, 1];
  state.rack.slots = ['m01', 'm02', 'm03', 'm05', null, null];
  state.rack.selectedSlot = 2;

  for (const id of [1, 5, 9, 10]) {
    const s = state.world.sectors[id - 1];
    s.state = id === 9 ? ICE_STATE.BUOYED : ICE_STATE.MELTED;
    s.buoyed = id === 9;
    s.meltedAt = 2.0;
    s.refreezeAt = s.buoyed ? null : 5.0;
  }
  updateCamera(state, 1, true);
}
