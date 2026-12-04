import { coordsFromSectorId } from '../../core/grid.js';
import { bandForSector } from '../bands/bandIndex.js';
import { sectorWorldPos } from './sectorLayout.js';
import { ICE_STATE } from './sectorState.js';
import { createSectorDecor } from './bandDecor.js';

export function buildSector(id, rng) {
  const { col, row } = coordsFromSectorId(id);
  const band = bandForSector(id);
  const pos = sectorWorldPos(col, row);
  const shiftPhase = (id + col * 2 + row) % 3;
  const initialFissure = id === 5 || id === 2 || rng.next() < band.fissureRatio;

  return {
    id,
    col,
    row,
    bandId: band.id,
    bandName: band.name,
    wx: pos.wx,
    wy: pos.wy,
    w: pos.w,
    h: pos.h,
    state: id === 1 ? ICE_STATE.MELTED : (initialFissure ? ICE_STATE.FISSURE : ICE_STATE.THICK),
    meltedAt: id === 1 ? 0 : null,
    refreezeAt: id === 1 ? 3.0 : null,
    buoyed: false,
    shiftPhase,
    fissureForecast: false,
    visited: id === 1,
    wreckId: null,
    decor: createSectorDecor(rng, band.id),
  };
}
