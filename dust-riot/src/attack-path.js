import {roads} from './roadside.js'
import {path,width,height,clamp} from './physics.js'
export function throwPath(sim,event){
 const c=roads[+!!sim.beach].ambushes[event.id]
 const ax=path(c.s)+c.d*(width(c.s)+1.95+.45*Math.sin(c.seed)),ay=height(ax,c.s)+1.92
 const age=sim.t-event.at,u=clamp(age/1.35,0,1)
 const tx=event.x,ty=height(tx,event.s)+.06,tz=-event.s
 return {age,u,x:ax+(tx-ax)*u,y:ay+(ty-ay)*u+19*u*(1-u),z:-c.s+(tz+c.s)*u,tx,ty,tz}
}
