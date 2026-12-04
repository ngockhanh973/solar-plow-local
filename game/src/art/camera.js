import { clamp, lerp } from '../core/math.js';

export function updateCamera(state, dt, instant = false) {
  const sec = state.world.sectors[state.sectorId - 1];
  const focusX = sec ? sec.wx + sec.w * 0.5 : 180;
  const targetCamX = clamp(focusX - 380, -34, 420);
  if (instant) {
    state.camera.x = targetCamX;
  } else {
    state.camera.x = lerp(state.camera.x, targetCamX, Math.min(1, dt * 6));
  }
}

export function createProjector(state) {
  const ox = 46 - state.camera.x;
  const oy = 148;
  return {
    toScreen(wx, wy) {
      return { x: wx + ox, y: wy + oy };
    },
  };
}
