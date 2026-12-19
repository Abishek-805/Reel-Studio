import {camAt, glassInnerRAtY, WORLD, type CamKey, type V3} from '../projects/023-raisins-v2/cues';
import {GlassAndLiquid} from '../projects/023-raisins-v2/GlassAndLiquid';
import {createRng, clamp} from '../projects/031-orange-balloon/cues';
import type {ComponentProps} from 'react';

export {GlassAndLiquid};
export type {CamKey, V3};
export type LiquidProps = ComponentProps<typeof GlassAndLiquid>;

/** Local coordinates, seconds. Use the same pose for the audit and rendered camera. */
export function cameraTrack(keys: CamKey[]) {
  if (keys.length < 2 || keys.some((k,i) => ![...k.p,...k.l,k.t,k.fov,k.ap].every(Number.isFinite)
    || k.fov <= 0 || k.fov >= 180 || (i > 0 && k.t <= keys[i-1].t))) {
    throw new RangeError('Expected ordered, finite camera keys');
  }
  return (t: number) => camAt(clamp(t, keys[0].t, keys[keys.length-1].t), keys);
}

/** Frame-independent fizz inside the 023 glass. Transform the whole group together. */
export function liquidAt({t,seed,count}:{t:number;seed:number;count:number}):LiquidProps {
  if (!Number.isFinite(t) || t < 0 || !Number.isSafeInteger(seed) || !Number.isSafeInteger(count) || count < 0) {
    throw new RangeError('Invalid liquid sample');
  }
  const random=createRng(seed);
  const freeBubbles: LiquidProps['freeBubbles']=Array.from({length:count},()=>{
    const r=0.008+0.018*random();
    const phase=(random()+t*(0.12+0.18*random()))%1;
    const y=WORLD.glassFloorY+r+phase*(WORLD.liquidTopY-WORLD.glassFloorY-2*r);
    const radius=(glassInnerRAtY(y)-2*r)*Math.sqrt(random());
    const angle=2*Math.PI*random()+0.025*Math.sin(t*4+phase);
    return {pos:[radius*Math.cos(angle),y,radius*Math.sin(angle)],r,alpha:clamp(Math.min(phase,1-phase)*12)};
  });
  return {t,freeBubbles,splashIntensity:0,splashCenter:[0,0],splashDrops:[]};
}

export interface Flight {from:V3;to:V3;release:number;contact:number;arc:number}
/** Pre-impact arc used by 031. Hide the mesh outside the flight interval. */
export function dropletAt(t:number,{from,to,release,contact,arc}:Flight):V3|null {
  if (![t,...from,...to,release,contact,arc].every(Number.isFinite) || contact<=release || arc<0) {
    throw new RangeError('Invalid flight');
  }
  if (t<release || t>contact) return null;
  if (t===contact) return [...to];
  const u=(t-release)/(contact-release);
  return [from[0]+u*(to[0]-from[0]),from[1]+u*(to[1]-from[1])+arc*Math.sin(Math.PI*u),from[2]+u*(to[2]-from[2])];
}
