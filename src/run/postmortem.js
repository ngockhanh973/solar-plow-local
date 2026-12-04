import { missedAnchorHour } from "./failure_diagnostic.js";
import { CORE_POINTS } from './core_tow.js';

export function postmortem(state) {
  const loss = state.lost.find(entry=>entry.reason==='wake') ?? state.lost[0];
  if (!loss) return ['NO CORES LOST',state.status==='escaped'?'Refinery secured the tow.':'Eclipse cut off the refinery approach.'];
  if (loss.reason!=='wake') return ['LOST '+state.lost.length+' CRYO-CORE'+(state.lost.length===1?'':'S')+
    ' ('+state.lost.length*CORE_POINTS+' PTS)',loss.reason==='eclipse'?'Eclipse overtook the tow.':'Fuel ran out before docking.'];
  const forecast=loss.forecast;
  const warning=(forecast.expires-forecast.warned)/60;
  return [
    'LOST 1 CRYO-CORE ('+CORE_POINTS+' PTS)',
    'WAKE FROZE SECTOR '+loss.sector,
    'BUOY NOT ANCHORED BY HOUR '+missedAnchorHour(forecast),
    'FORECAST WARNED '+Number(warning.toFixed(1))+'H AHEAD',
    'LAST SAFE CHANCE: ANCHOR BUOY AT SECTOR '+forecast.safe,
  ];
}
