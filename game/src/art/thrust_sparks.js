import { engineFlare } from './engine_flare.js';

export function thrustSparks(ctx,time,boost) {
  const pulse=1+Math.sin(time/71)*.07;
  engineFlare(ctx,-121,-39,(boost?260:110)*pulse,boost?23:13);
  engineFlare(ctx,-122,47,(boost?231:91)*pulse,boost?19:11);
}
