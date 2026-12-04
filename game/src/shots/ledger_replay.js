import { expedition } from '../run/expedition_state.js';
import { perform } from '../run/actions.js';
import { ECLIPSE } from '../run/eclipse_clock.js';

export function ledgerReplay(seed) {
  const state = expedition(seed);
  const act = (action,value) => perform(state,action,value);
  const right = () => act('move','right');
  const waitUntil = time => { if (state.minutes < time) act('wait',time-state.minutes); };
  act('start');
  for (let i=0;i<5;i++) right();
  waitUntil(165);
  act('anchor');
  for (let i=0;i<5;i++) right();
  // Enter sector 12 at hour 6 so its lane closes at hour 9.
  act('module','coil');
  waitUntil(330);
  right();
  act('move','left');
  waitUntil(420);
  act('wait',540-state.minutes);
  right();
  right();
  act('overdrive');
  for (const direction of ['up','up','right','right','down','down','left','left'])
    act('move',direction);
  act('service');
  right();
  waitUntil(ECLIPSE);
  return state;
}
