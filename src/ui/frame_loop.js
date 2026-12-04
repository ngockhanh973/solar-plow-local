export function frameLoop(canvas,draw) {
  let frame = 0;
  let skipped = false;
  function queue() {
    if (!frame && !document.hidden && !skipped) frame = requestAnimationFrame(tick);
  }
  function tick(time) {
    frame = 0;
    draw(time);
    queue();
  }
  function sync() {
    if ((skipped || document.hidden) && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    queue();
  }
  canvas.addEventListener('contentvisibilityautostatechange',event=>{
    skipped = event.skipped;
    sync();
  });
  document.addEventListener('visibilitychange',sync);
  queue();
}
