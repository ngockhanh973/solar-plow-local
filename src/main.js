import { expedition } from './run/expedition_state.js';
import { perform } from './run/actions.js';
import { score } from './run/score.js';
import { shotState } from './shots/shot_state.js';
import { render } from './ui/render_2d.js';
import { bindInput } from './ui/input.js';
import { savedBest,saveBest } from './ui/record_store.js';
import { announce } from './ui/announce.js';
import { frameLoop } from './ui/frame_loop.js';

const canvas=document.querySelector('#game');
const status=document.querySelector('#status');
const view={ctx:canvas.getContext('2d',{alpha:false}),hit:[]};
const params=new URLSearchParams(location.search);
const seed=Number(params.get('seed')) >>> 0 || 41;
const shot=Number(params.get('shot'));
let state=[1,2,3,4].includes(shot) ? shotState(shot,seed) : expedition(seed);
if (!state.shot) state.previousBest=savedBest();

function dispatch(action,value) {
  if (state.shot) return;
  if (action==='restart') {
    state=expedition(seed);
    state.previousBest=savedBest();
  } else {
    const active=state.status==='active';
    perform(state,action,value);
    if (active && state.best && state.mode==='ledger') saveBest(score(state));
  }
  render(view,state,performance.now());
  announce(status,state);
}

function animate(time) {
  if (state.mode==='menu' || state.mode==='flight') render(view,state,time);
}

render(view,state,0);
announce(status,state);
if (!state.shot) {
  bindInput(canvas,view,()=>state,dispatch);
  frameLoop(canvas,animate);
}
