// Hood accessories share baked, vertex-painted parts across the fleet.
// The Atlas in the workshop is spawned without these mounts.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {ROCKET_TIME} from './weapons.js'
const steel=0x899098,iron=0x464647,soot=0x1b2028,black=0x090d10,light=0xded3b1
const brass=0xd59644,warning=0xff9e13,red=0xe23716
const {sin,cos,PI}=Math, TAU=PI*2
const bright=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
const cast=(mesh,name)=>{mesh.castShadow=true;mesh.name=name;return mesh}
const round=(k,c,x,y,z,w,h,l,r=.024)=>k.put(new RoundedBoxGeometry(w,h,l,1,r),c,x,y,z)
const tube=(k,c,r,a,b,x=0,y=0,r2=r,n=16)=>k.bar(c,r,[x,y,a],[x,y,b],n,r2)
const pieces=new Map()
function cached(key,make){
 if(!pieces.has(key))pieces.set(key,make())
 return pieces.get(key).clone()
}
function cradle(kit,mat,y,high,launcher){
 const k=kit(),base=y-high
 // Braced raised plate and ball race. Feet follow the changing hood profile.
 for(const d of [-1,1]){
  for(const sign of [-1,1]){
   const z=sign*.253,x=.253*d
   k.box(soot,x,base-.141,z,.093,.242,.101)
   k.box(steel,x,base-.051,z,.117,.044,.129)
   k.bar(light,.023,[x,base,z],[x,base+.027,z],6)
  }
  k.box(iron,d*.251,base-.024,0,.112,.055,.64)
  k.bar(iron,.028,[d*.251,base,-.249],[d*.117,base+.078,.131],10)
  k.bar(steel,.021,[d*.251,base,.249],[d*.12,base+.081,-.169],10)
 }
 round(k,soot,0,base-.011,0,.531,.072,.519)
 for(const [r,h,dy,c] of [[.219,.048,.037,steel],[.19,.048,.085,black],[.212,.023,.118,iron]]){
  k.bar(c,r,[0,base+dy-h/2,0],[0,base+dy+h/2,0],20)
 }
 for(let i=0;i<12;i++){
  const x=.181*sin(i*PI/6),z=.181*cos(i*PI/6)
  k.bar(steel,.014,[x,base+.13,z],[x,base+.145,z],6)
 }
 k.box(soot,0,base+.144,0,.38,.062,.195)
 for(const d of [-1,1]){
  const x=(launcher?.252:.172)*d
  k.bar(iron,.056,[d*.147,base+.155,0],[x,y,0],8)
  k.bar(soot,.086,[x*.96,y,0],[x+d*.045,y,0],12)
  k.bar(steel,.05,[x+d*.046,y,0],[x+d*.066,y,0],8)
 }
 return cast(k.finish(mat),'Hood cradle')
}
function receiver(kit,mat){
 const k=kit()
 round(k,iron,0,0,.01,.34,.308,.656,.047)
 round(k,soot,0,.013,.327,.299,.23,.074)
 k.box(black,0,.025,.369,.195,.105,.012)
 for(let i=0;i<3;i++)k.box(i===0?red:steel,0,i*.028-.004,.38,.15,.009,.013)
 for(const d of [-1,1]){
  k.box(steel,d*.16,.09,0,.026,.026,.562)
  for(const z of [-.237,.225])k.bar(light,.015,[.164*d,.041,z],[.182*d,.041,z],6)
 }
 k.box(black,0,.168,0,.221,.041,.54)
 for(let i=-5;i<=5;i++)k.box(iron,0,.195,i*.046,.208,.021,.024)
 round(k,soot,0,.226,.131,.121,.114,.192)
 tube(k,black,.047,.234,.241,0,.226)
 tube(k,red,.028,.241,.244,0,.226)
 // Exposed brass links sweeping down into the side box.
 round(k,soot,-.293,-.041,-.028,.224,.247,.445)
 k.box(steel,-.407,-.026,-.028,.016,.189,.329)
 k.box(black,-.417,-.026,-.028,.012,.139,.287)
 for(let i=0;i<4;i++)k.box(warning,-.425,-.026,.059-i*.059,.009,.109,.027,.38)
 for(let i=0;i<=8;i++){
  const t=i/8,x=-.11-.257*t,y=.125-.023*t+.061*sin(PI*t)
  tube(k,brass,.019,.105,-.072,x,y,.019,7)
  tube(k,light,.021,.103,.116,x,y,.021,7)
  tube(k,red,.019,-.072,-.128,x,y,.002,7)
  k.box(soot,x,y,.032,.034,.044,.029)
 }
 k.box(black,.169,.012,-.135,.028,.101,.174)
 k.box(brass,.186,.014,-.123,.009,.029,.118)
 tube(k,black,.179,-.286,-.419)
 tube(k,steel,.191,-.355,-.377)
 tube(k,iron,.175,-.41,-.523)
 return cast(k.finish(mat),'Heavy receiver')
}
function rotor(kit,mat){
 const k=kit()
 tube(k,black,.05,-.509,-1.31)
 for(let i=0;i<6;i++){
  const x=.098*sin(i*TAU/6),y=.098*cos(i*TAU/6)
  tube(k,steel,.035,-.494,-1.396,x,y,.035,10)
  tube(k,soot,.039,-1.309,-1.442,x,y,.039,10)
  tube(k,steel,.041,-1.428,-1.453,x,y,.041,10)
  tube(k,black,.028,-1.453,-1.456,x,y,.028,10)
 }
 for(const z of [-.542,-.926,-1.249]){
  tube(k,soot,.164,z+.046,z-.036)
  tube(k,z< -1?warning:iron,.17,z+.012,z-.019)
  tube(k,steel,.16,z-.036,z-.044)
 }
 return cast(k.finish(mat),'Rotating barrels')
}
function launcherShell(kit,mat){
 const k=kit()
 tube(k,soot,.252,.324,-.932)
 tube(k,iron,.26,.281,-.194)
 tube(k,black,.223,.324,.339)
 tube(k,steel,.189,.339,.348)
 tube(k,soot,.166,.348,.355)
 for(let i=0;i<5;i++)k.box(iron,0,(i-2)*.051,.362,.214,.022,.016)
 // A segmented ceramic jacket and steel reinforcement rings.
 for(let i=0;i<8;i++){
  const t=i*PI/4
  k.box(i%2===0?0x756b57:iron,-sin(t)*.247,cos(t)*.247,-.52,.185,.043,.571,0,0,t)
  for(const z of [-.291,-.741])k.bar(steel,.014,[-sin(t)*.261,cos(t)*.261,z],[-sin(t)*.282,cos(t)*.282,z],6)
 }
 for(const [z,c] of [[.241,steel],[.168,warning],[-.212,black],[-.83,black],[-.866,warning],[-.934,iron]]){
  tube(k,c,.279,z+.024,z-.024)
 }
 tube(k,steel,.258,-.955,-1.006)
 tube(k,black,.224,-1.006,-1.009)
 tube(k,iron,.193,-1.009,-1.011)
 tube(k,black,.169,-1.011,-1.014)
 for(const d of [-1,1]){
  k.box(soot,d*.267,0,-.486,.052,.139,.438)
  for(let i=0;i<4;i++)k.box(warning,d*.298,0,-.36-.084*i,.017,.103,.04,-.52)
  tube(k,steel,.027,.257,-.926,d*.208,.203,.027,8)
 }
 round(k,black,0,.279,.024,.173,.146,.253)
 tube(k,iron,.058,.151,.168,0,.282)
 tube(k,red,.039,.168,.171,0,.282)
 k.box(light,0,.275,-.537,.057,.018,.279)
 return cast(k.finish(mat),'Siege launcher')
}
export function hood(kit,mat,series,model,launcher){
 // Clearance sampled at each nose. The Atlas has a lower hood than
 // the two other Raid hardpoint carriers.
 const plate=[1.155,1.49,1.201,model===2?1.257:1.421][series]
 const high=launcher?.409:.348,y=plate+high,z=-1.29
 const base=cached('base'+plate+high,()=>cradle(kit,mat,y,high,launcher))
 base.position.z=z
 const gun=launcher?cached('launcher',()=>launcherShell(kit,mat)):cached('receiver',()=>receiver(kit,mat))
 const part=launcher?cached('nose',()=>{
  const k=kit()
  tube(k,red,.141,-1.014,-1.075,0,0,.108)
  tube(k,warning,.108,-1.075,-1.095,0,0,.093)
  tube(k,soot,.093,-1.095,-1.172,0,0,.026)
  return k.finish(mat)
 }):cached('rotor',()=>rotor(kit,mat))
 gun.add(part)
 return {base,gun,part,y,z,muzzle:launcher?1.018:1.458}
}

const front=new T.Vector3(0,0,-1)
export function projectile(group,kit,mat,flare){
 const missile=cached('missile',()=>{
  const k=kit()
  tube(k,iron,.136,1.09,.246)
  tube(k,warning,.141,.459,.366)
  tube(k,red,.137,.248,0,0,0,.012)
  for(let i=0;i<4;i++){
   const t=i*PI/2
   k.box(soot,-sin(t)*.145,cos(t)*.145,.927,.037,.228,.281,0,0,t)
  }
  const mesh=k.finish(mat)
  const jet=kit()
  tube(jet,0xff7320,.124,1.084,2.42,0,0,.012)
  tube(jet,0xffefae,.144,1.09,1.83,0,0,.032)
  mesh.add(jet.finish(bright))
  const glint=flare.clone();glint.position.z=1.26;glint.scale.setScalar(2.8);mesh.add(glint)
  return mesh
 })
 missile.name='Rocket flight'
 const data=new T.BufferGeometry(),positions=new Float32Array(38*3)
 data.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage))
 const smoke=new T.Points(data,new T.PointsMaterial({map:flare.material.map,color:0x998576,depthWrite:false,transparent:true,size:1.6}))
 smoke.frustumCulled=false;missile.visible=smoke.visible=false
 group.add(missile,smoke)
 const start=new T.Vector3(),delta=new T.Vector3(),v=new T.Vector3()
 return {dispose(){data.dispose();smoke.material.dispose()},update(a,time,inverse){
  const t=(time-a.rocketT)/ROCKET_TIME
  smoke.visible=!!a.round&&t>=0&&t<2
  missile.visible=smoke.visible&&t<1&&a.exploded!==a.round
  if(!smoke.visible)return
  start.set(a.rx,a.ry,-a.rs)
  delta.set(a.ex,a.ey,-a.es).sub(start)
  start.sub(group.position)
  if(missile.visible){
   missile.position.copy(start).addScaledVector(delta,t).applyQuaternion(inverse)
   missile.quaternion.setFromUnitVectors(front,v.copy(delta).normalize().applyQuaternion(inverse))
   missile.rotateZ(t*10)
  }
  smoke.material.opacity=.64*Math.min(1,2-t)
  smoke.material.size=1.17+t*.99
  const n=Math.floor(Math.min(1,t)*38)
  data.setDrawRange(0,n)
  for(let i=0;i<n;i++){
   const age=t-i/38
   v.copy(start).addScaledVector(delta,i/38)
   v.x+=age*.42*sin(i*5)
   v.y+=age*(.43+.3*cos(i*41))
   v.applyQuaternion(inverse).toArray(positions,i*3)
  }
  data.attributes.position.needsUpdate=true
 }}
}
