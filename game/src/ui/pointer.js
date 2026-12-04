export function hitTest(canvas,targets,event) {
  const rectangle = canvas.getBoundingClientRect();
  const x=(event.clientX-rectangle.left)*canvas.width/rectangle.width;
  const y=(event.clientY-rectangle.top)*canvas.height/rectangle.height;
  return targets.findLast(hit=>x>=hit.x && y>=hit.y && x<hit.x+hit.w && y<hit.y+hit.h);
}
