import { flightView } from './flight_view.js';
import { menuView } from './menu_view.js';
import { mapView } from './map_view.js';
import { ledgerView } from './ledger_view.js';
const views = { flight:flightView,menu:menuView,map:mapView,ledger:ledgerView };

export function render(view,state,time) {
  view.hit.length=0;
  views[state.mode](view,state,time);
}
