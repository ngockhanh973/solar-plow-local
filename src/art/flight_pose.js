export function flightPose(state,climax,time) {
  const drift=state.shot?0:Math.sin(time/350)*2.5;
  return {
    x:climax?769:548,
    y:(climax?279:300)+drift,
    scale:climax?.84:state.shot===1?1.43:1.18,
    rotation:state.shot?-.16:-.16+Math.sin(time/330)*.016,
  };
}
