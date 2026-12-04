import { remaining,clock } from '../run/eclipse_clock.js';

export function announce(element,state) {
  element.textContent = state.mode==='menu' ? 'Solar Plow. Press Enter to launch.' :
    state.mode==='ledger' ? 'Expedition ended: '+state.status :
    'Sector '+state.sector+'. Fuel '+state.fuel+'. Eclipse '+clock(remaining(state))+'. '+state.message;
}
