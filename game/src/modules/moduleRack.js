import { RACK_SLOTS } from '../config/constants.js';
import { getModuleById } from './moduleRegistry.js';

export function createModuleRack(initialIds = ['m01', 'm02']) {
  const slots = new Array(RACK_SLOTS).fill(null);
  initialIds.slice(0, RACK_SLOTS).forEach((id, idx) => {
    slots[idx] = id;
  });
  return { slots, selectedSlot: 0 };
}

export function installModuleInRack(rack, moduleId) {
  if (rack.slots.includes(moduleId)) return { installed: false, slotIndex: rack.slots.indexOf(moduleId) };
  const emptyIdx = rack.slots.indexOf(null);
  if (emptyIdx >= 0) {
    rack.slots[emptyIdx] = moduleId;
    return { installed: true, slotIndex: emptyIdx };
  }
  const replaceIdx = rack.selectedSlot > 0 ? rack.selectedSlot : RACK_SLOTS - 1;
  rack.slots[replaceIdx] = moduleId;
  return { installed: true, slotIndex: replaceIdx, replaced: true };
}

export function listRackModules(rack) {
  return rack.slots.map((id, index) => ({
    index,
    module: id ? getModuleById(id) : null,
  }));
}
