import { VAULT_09_SECTOR, HESPERIA_SECTOR } from '../config/constants.js';
import { findWreckById } from '../wrecks/wreckRegistry.js';
import { hoursUntilEclipse } from './eclipseEngine.js';

export function getActiveObjective(state) {
  const vault = findWreckById(state.world.wrecks, 'w09');
  const hesperia = findWreckById(state.world.wrecks, 'w10');
  const left = hoursUntilEclipse(state);

  if (left <= 2.2) {
    return {
      text: 'ECLIPSE SWEEPING IN — BURN OVERDRIVE & EXTRACT CORES',
      targetSector: vault && !vault.salvaged ? VAULT_09_SECTOR : HESPERIA_SECTOR,
    };
  }
  if (vault && !vault.salvaged) {
    if (state.sectorId === VAULT_09_SECTOR) {
      return { text: 'AT VAULT-09 — PRESS E TO DOCK & SALVAGE CRYO-CORES', targetSector: VAULT_09_SECTOR };
    }
    return { text: 'MELT A LANE TO VAULT-09 (SEC 18) BEFORE ECLIPSE', targetSector: VAULT_09_SECTOR };
  }
  if (hesperia && !hesperia.salvaged) {
    return { text: 'CUT TO HESPERIA PROBE SHELF (SEC 22) OR ANCHOR BUOYS', targetSector: HESPERIA_SECTOR };
  }
  return { text: 'HARVEST OUTER DIAMOND CRYO-VAULTS BEFORE T+14:00', targetSector: 32 };
}
