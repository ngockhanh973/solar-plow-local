import { wakeDiagnostic } from "../run/failure_diagnostic.js";
import { flightScene } from '../art/flight_scene.js';
import { THRUST_GAIN } from '../run/overdrive.js';
import { WRECKS } from '../world/wreck_gen.js';
import { hud } from './hud.js';
import { fieldLog } from './field_log.js';
import { approachLabel } from './approach_label.js';
import { flightControls } from './flight_controls.js';
import { panel } from './panel.js';
import { text } from './typography.js';

export function flightView(view,state,time) {
  const {ctx}=view;
  flightScene(ctx,state,time);
  hud(ctx,state);
  if (!state.shot) {
    fieldLog(ctx,state);
    flightControls(view,state);
    approachLabel(ctx,state);
  }
  if (state.shot===1) {
    fieldLog(ctx,state);
    panel(ctx,927,385,321,53,'gold');
    text(ctx,WRECKS.get(8).name.toUpperCase(),1087,419,25,{align:'center'});
  }
  if (state.shot===3) {
    panel(ctx,25,396,1230,56,'gold');
    text(ctx,wakeDiagnostic(state.forecast),42,432,25);
    panel(ctx,519,111,412,57,'cyan');
    text(ctx,'OVERDRIVE   +'+THRUST_GAIN+'% THRUST',725,147,27,{align:'center'});
    text(ctx,'REFINERY 01',1120,167,25,{align:'center'});
  }
}
