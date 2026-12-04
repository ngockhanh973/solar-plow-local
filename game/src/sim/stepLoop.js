import { lerp } from '../core/math.js';
import { updateParticles } from './particles.js';

export function stepSimulation(state, dt, timeSec) {
  const sec = state.world.sectors[state.sectorId - 1];
  if (sec) {
    const tx = sec.wx + sec.w * 0.5;
    const ty = sec.wy + sec.h * 0.5;
    if (state.tugVisual.x === 0 && state.tugVisual.y === 0) {
      state.tugVisual.x = tx;
      state.tugVisual.y = ty;
    } else {
      state.tugVisual.x = lerp(state.tugVisual.x, tx, Math.min(1, dt * 10));
      state.tugVisual.y = lerp(state.tugVisual.y, ty, Math.min(1, dt * 10));
    }
    state.tugVisual.angle = lerp(state.tugVisual.angle, state.heading * 0.35, Math.min(1, dt * 8));
  }
  state.tugVisual.pulse = timeSec;
  if (state.dockToastTimer > 0) {
    state.dockToastTimer = Math.max(0, state.dockToastTimer - dt);
    if (state.dockToastTimer === 0) state.dockToast = null;
  }
  updateParticles(state, dt);
}
