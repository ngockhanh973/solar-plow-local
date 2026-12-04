import { getModuleById } from './moduleRegistry.js';

export function computeRackModifiers(rack) {
  const mods = {
    thickFuelDelta: 0,
    fissureHoursDelta: 0,
    heatRecover: 0,
    refreezeBonus: 0,
    overdriveHeatSave: 0,
    amberFuelDelta: 0,
    cobaltFuelDelta: 0,
    diamondHoursDelta: 0,
    vaultCoreBonus: 0,
    forecastBonus: 0,
  };
  for (const id of rack.slots) {
    if (!id) continue;
    const mod = getModuleById(id);
    if (!mod || !mod.effect) continue;
    for (const [key, val] of Object.entries(mod.effect)) {
      if (key in mods) mods[key] += val;
    }
  }
  return mods;
}
