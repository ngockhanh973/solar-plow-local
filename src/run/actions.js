import { move } from './move.js';
import { anchor } from './buoy_anchor.js';
import { dock, service } from './refinery.js';
import { advanceClock } from './advance_clock.js';
import { forecast } from './forecast.js';
import { toggleModule } from './module_rack.js';
import { takeRoute } from './take_route.js';
import { checkStranded } from './strand_check.js';
import { cycleModule } from '../ui/rack_selection.js';

export function perform(state, action, value) {
  if (state.status !== 'active') return;
  switch (action) {
    case 'move': state.message = move(state, value); break;
    case 'anchor': state.message = anchor(state); break;
    case 'dock': state.message = dock(state); break;
    case 'service': state.message = service(state); break;
    case 'overdrive': state.overdrive = !state.overdrive; break;
    case 'wait': advanceClock(state, value ?? 30); forecast(state); break;
    case 'module': toggleModule(state, value); break;
    case 'cycleModule': cycleModule(state); break;
    case 'route': state.message = takeRoute(state, value); break;
    case 'map': state.mode = state.mode === 'map' ? 'flight' : 'map'; break;
    case 'start': state.mode = 'flight'; break;
  }
  checkStranded(state);
}
