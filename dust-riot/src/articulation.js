import * as T from 'three'
import {clamp,height} from './physics.js'
const {sin,cos,PI,min,max}=Math,V=T.Vector3,dir=new V(0,1,0)
function connect(o,a,b,v,fixed=false){
 o.position.copy(a);v.subVectors(b,a)
 if(!fixed)o.scale.y=v.length()
 o.quaternion.setFromUnitVectors(dir,v.normalize())
}
// Loaded ride height, maximum downstroke and bump stops in metres.
// Firmer high-speed damping arrests the extra stroke in upgraded kits.
const suspensionKits=[
 {ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},
 {ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},
 {ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}
]
export function makeSuspension(shell,tires,r){
 const pivot=new V(),hub=new V(),delta=new V()
 let heave=0,speed=0,nod=0,nodRate=0,lean=0,leanRate=0
 let previousS,previousV=0,previousVy=0,priorLand=0
 return (a,dt)=>{
  if(!dt&&previousS!==undefined)return
  const tune=suspensionKits[a.suspension]||suspensionKits[0]
  const reset=previousS===undefined||a.s<previousS-4||a.s>previousS+22
  if(reset){
   heave=speed=nod=nodRate=lean=leanRate=priorLand=0
   previousV=a.v;previousVy=a.vy
  }
  const time=clamp(dt,0,.075),sy=sin(a.yaw),cy=cos(a.yaw),sp=sin(a.pitch),cp=cos(a.pitch),sr=sin(a.roll),cr=cos(a.roll)
  const accel=clamp((a.v-previousV)/Math.max(.001,time),-29,23)
  const lift=clamp((a.vy-previousVy)/max(.001,time),-10,24)
  previousV=a.v;previousVy=a.vy;previousS=a.s
  // World offsets per metre of the car's local X and Y axes. Forward
  // course distance s is -worldZ. Project the radius down the sand normal
  // so a bank or slope moves the patch away from directly below the hub.
  const xx=cr*cy-sr*sp*sy,xs=-sr*sp*cy-cr*sy,xy=sr*cp
  const yx=-sr*cy-cr*sp*sy,ys=-cr*sp*cy+sr*sy,yy=cr*cp
  let front=0,rear=0,bank=0
  for(const t of tires){
   const x=t.d*.931,z=t.z
   t.baseX=a.x-z*cp*sy;t.baseS=a.s-z*cp*cy
   const X=t.baseX+x*xx+r*yx,S=t.baseS+x*xs+r*ys
   const gx=(height(X+.22,S)-height(X-.22,S))/.44
   const gs=(height(X,S+.22)-height(X,S-.22))/.44
   t.radiusY=r/Math.sqrt(1+gx*gx+gs*gs)
   t.baseX+=gx*t.radiusY;t.baseS+=gs*t.radiusY
   const floor=height(X+gx*t.radiusY,S+gs*t.radiusY)
   t.axisY=max(.55,yy-gx*yx-gs*ys)
   t.axisX=xy-gx*xx-gs*xs
   t.ground=(floor-a.y+t.radiusY+z*sp-x*xy-r*yy)/t.axisY
   t.bump=z<0?tune.front:tune.rear
   t.contact??={x:0,s:0,y:0,gap:0,load:0}
   // Small corrugations excite the chassis only. Keep the wheels and
   // effects on the actual mesh and let both axles cross the same ridges.
   const corrugation=clamp(a.v/14,0,1)*(.019*sin(S*.438+X*.63)+.012*sin(S*.882-X*1.27))
   const patch=t.ground+corrugation
   if(z<0)front+=patch*.5;else rear+=patch*.5
   bank+=patch*t.d*.25
  }
  const supported=clamp(1-a.air*9,0,1)
  const terrainTilt=clamp((front-rear)*.32,-.155,.155)*supported
  const noseTarget=terrainTilt+accel*.00164*supported
  // The root already rolls with steering. Follow the bank across the
  // axles, retaining speed-sensitive body roll under cornering load.
  const leanTarget=clamp(bank*.8+a.steer*clamp(a.v*.003,0,.103),-.16,.16)*supported
  const centreTarget=clamp((front+rear)*.47-lift*.00275,-.071,.105)*supported
  // Integrate the sprung shell independently of the authoritative race
  // body. A landing impulse is applied once, even in slow-motion replay.
  if(!reset&&a.land>priorLand+.06){
   speed-=a.land*(5.25+7*tune.ride)
   nodRate+=clamp(front-rear,-.3,.3)*a.land*3
  }
  priorLand=a.land
  const substeps=Math.max(1,Math.ceil(time*180)),h=time/substeps
  for(let i=0;i<substeps;i++){
   speed+=((centreTarget-heave)*tune.rate-speed*tune.damping)*h
   heave+=speed*h
   nodRate+=((noseTarget-nod)*205-nodRate*(14+tune.damping*.42))*h
   nod+=nodRate*h
   leanRate+=((leanTarget-lean)*146-leanRate*(10+tune.damping*.39))*h
   lean+=leanRate*h
  }
  // At maximum jounce the urethane stops transfer load to the frame.
  let frontStop=-.3,rearStop=-.3
  for(const t of tires){
   t.bias=t.d*.93*sin(lean)*cos(nod)-t.z*sin(nod)
   const limit=t.ground-t.bias-t.bump
   if(t.z<0)frontStop=max(frontStop,limit)
   else rearStop=max(rearStop,limit)
  }
  const stop=max(frontStop,rearStop)
  if(heave<stop){
   heave=Math.min(.33,stop)
   if(speed<0){
    // A nose-first impact pivots the shell over the loaded axle and
    // transfers some momentum to the rear instead of bouncing both ends.
    const transfer=clamp((rearStop-frontStop)/.14,-1,1)
    nodRate+=speed*transfer*.56/Math.abs(tires[0].z)
    speed*=.62*Math.abs(transfer)-.13
   }
  }
  shell.position.y=heave+tune.ride
  shell.rotation.set(nod,0,lean)
  shell.updateMatrix()
  for(const t of tires){
   const {w,d,z,lower,upper,spring,sleeve,blade}=t
   const centre=heave+t.bias
   // Correct for the arc traced by the fixed-length lower arm. On a
   // bank, moving the hub sideways changes the required stroke too.
   const estimate=clamp(t.ground-centre,-tune.drop,t.bump)-tune.ride
   const span=Math.sqrt(max(.18,.682**2+.068**2-(estimate-.068)**2))
   const correction=d*(span-.682)*t.axisX/t.axisY
   const demand=clamp(t.ground-centre-correction,-tune.drop,t.bump)
   if(reset){t.stroke=demand;t.rate=0;t.spin=0}
   const last=t.stroke
   // Unloaded wheels extend toward the droop stop. The road is a
   // one-sided constraint, never a spring that pulls the tyre downward.
   for(let i=0;i<substeps;i++){
    t.rate+=((-tune.drop-t.stroke)*404-t.rate*tune.shock)*h
    t.stroke+=h*t.rate
    if(t.stroke<=demand){
     t.stroke=demand
     t.rate=clamp((demand-last)/max(.001,time),-3,0)
     break
    }
   }
   const travel=t.stroke-tune.ride
   const x=d*(.931+Math.sqrt(max(.18,.682**2+.068**2-(travel-.068)**2))-.682)
   const y=r+centre+t.stroke
   const c=t.contact
   c.x=t.baseX+x*xx+y*yx
   c.s=t.baseS+x*xs+y*ys
   c.y=height(c.x,c.s)
   c.gap=max(0,a.y+x*xy+y*yy-z*sp-t.radiusY-c.y)
   const compression=(t.stroke-last)/max(.001,time)
   const force=1+t.stroke*2.6+compression*.124
   c.load=clamp(force,.03,2.15)*clamp(1-c.gap/.018,0,1)
   t.spin=(t.spin-d*a.v*time/r)%(2*PI)
   w.position.set(x,y,z)
   w.rotation.set(t.spin,(d<0?PI:0)+(z<0?-a.steer*.37:0),d*travel*.196,'ZYX')
   const link=(mesh,px,py,pz,ox,oy,oz,fixed=false)=>{
    pivot.set(d*px,py,pz).applyMatrix4(shell.matrix)
    hub.set(x-d*ox,y+oy,z+oz)
    connect(mesh,pivot,hub,delta,fixed)
   }
   link(lower,.159,.462,z,.09,-.054,0)
   link(upper,.291,.646,z,.128,.083,0)
   if(blade)link(blade,.555,.497,.417,.119,-.066,.048)
   const axle=z<0?-1:1,top=z<0?1.043:1.167
   link(spring,.596,top,z+axle*.136,.194,-.036,axle*.114)
   link(sleeve,.596,top,z+axle*.136,.194,-.036,axle*.114,true)
  }
 }
}
