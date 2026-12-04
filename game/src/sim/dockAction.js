import { findDockableWreck } from './salvagePool.js';
import { installModuleInRack } from '../modules/moduleRack.js';
import { getModuleById } from '../modules/moduleRegistry.js';
import { computeRackModifiers } from '../modules/moduleStats.js';
import { pushFieldLog } from './fieldLog.js';
import { playTone } from './audioSynth.js';

export function executeDockSalvage(state) {
  if (state.screen !== 'playing') return false;
  const wreck = findDockableWreck(state);
  if (!wreck) {
    state.dockToast = 'NO UNSALVAGED WRECK IN RANGE — STEER TO A BEACON';
    state.dockToastTimer = 2.5;
    pushFieldLog(state, 'NO WRECK IN DOCKING RANGE', 'info');
    return false;
  }
  const mods = computeRackModifiers(state.rack);
  const bonusCore = (wreck.kind === 'cryo-vault' ? mods.vaultCoreBonus : 0) + (state.overdrive ? 1 : 0);
  const gainedCores = wreck.cores + bonusCore;

  wreck.salvaged = true;
  state.cores += gainedCores;
  state.fuel = Math.min(state.maxFuel + 24, state.fuel + wreck.fuelBonus);

  let modText = '';
  if (wreck.moduleId) {
    const res = installModuleInRack(state.rack, wreck.moduleId);
    const mod = getModuleById(wreck.moduleId);
    if (mod) {
      if (mod.effect?.instantFuel) state.fuel += mod.effect.instantFuel;
      modText = res.installed ? ` · MOUNTED ${mod.short}` : ` · ${mod.short} READY`;
    }
  }

  state.dockToast = `SALVAGED ${wreck.name.toUpperCase()}: +${gainedCores} CORES · +${wreck.fuelBonus} FUEL${modText}`;
  state.dockToastTimer = 4.0;
  playTone(740, 0.14);
  pushFieldLog(state, `DOCKED ${wreck.name.toUpperCase()} (+${gainedCores} CORES, +${wreck.fuelBonus}F)`, 'wreck');
  return true;
}
