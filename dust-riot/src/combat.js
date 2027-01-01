import {weapon} from './weapons.js'
import * as T from 'three'
import {height,objects,grids,clamp} from './physics.js'
import {ordnance} from './ordnance.js'
import {blasts} from './blasts.js'
import {ejections} from './ejection.js'

// Race packets carry counters, not particles. Events are consumed once,
// including when photo mode repaints the same simulation time repeatedly.
export function combat(scene){
 const fx=blasts(scene),crew=ejections(scene),items=ordnance(scene)
 const lamp=new T.PointLight(0xffac4e,0,16,1.7)
 scene.add(lamp)
 let active,states=[],drums=0,shock=0
 const flip=new T.Quaternion(),pivot=new T.Vector3()
 function reset(){
  states=[];drums=0;shock=0;lamp.intensity=0
  fx.reset();crew.reset();items.reset()
 }
 function light(x,y,s,d,energy){
  const force=energy/(1+.05*d)
  if(force>lamp.intensity){lamp.position.set(x,y,-s);lamp.intensity=force}
  shock=Math.max(shock,Math.min(1,force/310)/(1+d*.06))
 }
 function step(sim,p,fleet,dt){
  active=sim
  lamp.intensity*=Math.exp(-dt*6)
  shock*=Math.exp(-dt*6.5)
  for(;drums<sim.spent.length;drums++){
   const o=objects[sim.spent[drums]],d=Math.hypot(o.x-p.x,o.s-p.s)
   if(d>112)continue
   const y=height(o.x,o.s)+.74
   fx.burst(o.x,y,o.s,0,'drum',o.id+207,0xdd3913)
   light(o.x,y+1.1,o.s,d,224)
  }
  for(const a of sim.list){
   const q=states[a.i]??={round:0,wreck:0,hit:0}
   const v=fleet[a.i],d=Math.hypot(a.x-p.x,a.s-p.s)
   const tint=grids[sim.series||0][a.model].color
   if(a.det&&(q.det||0)<a.det&&Math.hypot(a.tx-p.x,a.ts-p.s)<115){
    fx.burst(a.tx,a.ty,a.ts,0,'wreck',a.i*3041+a.det,0xe99326)
    light(a.tx,a.ty+1.56,a.ts,Math.hypot(a.tx-p.x,a.ts-p.s),346)
   }
   q.det=a.det
   if(a.exploded>(q.exploded||0)){
    const reach=Math.hypot(a.ex-p.x,a.es-p.s)
    if(reach<120){
     fx.burst(a.ex,a.ey,a.es,0,'wreck',a.i*137+a.exploded,0xff7a17)
     light(a.ex,a.ey+1.4,a.es,reach,330)
    }
   }
   q.exploded=a.exploded
   if(a.fogT>=0&&a.fogT!==q.fog&&d<110&&sim.t-a.fogT<4)
    fx.burst(a.fx,height(a.fx,a.fs)+.75,a.fs,0,'smoke',a.i*471+a.use,0x343637)
   q.fog=a.fogT
   if(q.round<a.round&&d<100&&weapon(a.model)==='rocket'){
    light(a.rx,a.ry,a.rs,d,39)
   }else if(q.round<a.round&&d<100){
    const b=a.target>=0?sim.list[a.target]:null
    if(b){
     const x=b.x+Math.sin(a.round*14)*.56,z=b.s-1.82
     fx.burst(x,b.y+1.07+.23*Math.sin(a.round*2),z,b.v,'hit',a.round,tint)
    }else if(a.target===-1){
     const x=a.x+a.dx,s=a.s+a.beam,g=height(x,s)
     if(a.y+1.91+a.dy<g+.25)fx.burst(x,g+.08,s,0,'sand',a.round,tint)
    }
    if(d<18)light(a.x+(a.round%2?1:-1)*.86,a.y+1.73,a.s+2.3,d,7)
   }
   if(q.wreck<a.wreck&&d<160&&(a.reboot||a.out)){
    const seed=113*a.i+244*a.wreck+Math.round(a.s*3)
    v.update(a,0,sim.t)
    const sign=seed&1?1:-1
    q.toss={x:a.x,y:a.y,s:a.s,age:0,v:a.launchV*Math.cos(a.yaw),vx:a.launchX,sign,base:v.group.quaternion.clone()}
    fx.burst(a.x,a.y+1,a.s,a.launchV,'wreck',seed,tint)
    crew.launch(a.x,a.y,a.s,a.launchV,a.launchX,seed,tint)
    light(a.x,a.y+1.85,a.s,d,462)
   }else if(a.hit>q.hit+.22&&d<80&&!a.out&&!a.reboot&&a.event!==3){
    fx.burst(a.x,a.y+.7,a.s+1.17,a.v,'crash',a.i+Math.floor(sim.t*16),tint)
   }
   q.hit=a.hit;q.wreck=a.wreck;q.round=a.round
   if(!a.out&&!a.reboot)q.toss=null
  }
 }
 function tumble(a,v,dt){
  const k=states[a.i].toss
  if(!k||k.age>=3.5)return false
  const t=k.age=Math.min(3.5,k.age+dt)
  // Rotation about the cabin, with forward momentum, a primary arc
  // and a shorter secondary bounce. The settling angle rests on the roof.
  const f=(1-Math.exp(-t*1.78))*.39
  const x=k.x+f*(k.vx-9*k.sign),s=k.s+f*k.v
  const g=height(x,s)
  const lift=t<1.16?7.6*t*(1.16-t):t<1.66?5.7*(t-1.16)*(1.66-t):0
  const roll=Math.PI*Math.min(1,t/.99)+.32*Math.sin((t-.99)*12)*Math.exp(-3*Math.abs(t-.99))
  const y=g+Math.max(0,k.y-g)*(1-clamp(t*2,0,1))+lift+.92+.27*Math.abs(Math.sin(roll))
  flip.setFromEuler(v.group.rotation.set(-.46*Math.sin(Math.min(t/1.45,1)*Math.PI),-k.sign*f*2,k.sign*roll,'YXZ'))
  v.group.quaternion.copy(k.base).multiply(flip)
  pivot.set(0,.92,0).applyQuaternion(v.group.quaternion)
  v.group.position.set(x,y,-s).sub(pivot)
  v.group.visible=v.shade.visible=true
  v.shade.position.set(x,g+.06,-s);v.shade.material.opacity=.63/(1+lift)
  if(t>=1.16&&!k.contact){k.contact=true;fx.burst(x,g+.42,s,0,'crash',a.i,0x796d57)}
  k.cx=x;k.cy=y;k.cs=s
  return true
 }
 function follow(p,cam,aim){
  const k=states[p.i]?.toss
  if(!k)return false
  const t=k.age
  // Swing past the smoke so the wreck and the ejected pilot are visible.
  const arc=clamp(t*1.6,0,1)
  const x=k.cx+k.sign*(6.5+arc*8.5),s=k.cs-12.8+arc*17+Math.min(t,1.9)*2.6
  cam.position.set(x,Math.max(height(x,s)+1.4,k.cy+3.4),-s)
  aim.set(k.cx+k.sign*Math.min(t*5,3.5),k.cy+.94,-k.cs-1.4)
  return true
 }
 function update(dt,cam){items.update(active,dt,cam);fx.update(dt,cam);crew.update(dt)}
 return {reset,step,tumble,follow,update,get shake(){return shock}}
}
