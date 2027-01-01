import {hood,projectile} from './hardpoints.js'
import {weapon,tier} from './weapons.js'
// Fictional chassis hardpoints. The visual effects have no influence on damage.
// Shared geometry only, including the casing pool's instance template.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {height,clamp} from './physics.js'
const V=T.Vector3,steel=0x88857c,black=0x131517,gun=0x32353a,rim=0xc8bdab
const gold=0xd6953e,cream=0xffda7e
const rackX=.866,rackZ=-.756
const stock=[1.66,1.74,1.58,1.66]
const supports=new Map()
let cannon,brass,flash,flare,streak
function fixtures(kit,mat,series){
 if(!supports.has(series)){
  const m=kit(),y=stock[series]
  for(const d of [-1,1]){
   const x=d*rackX
   m.box(gun,x,y-.137,rackZ,.224,.068,.489)
   m.box(steel,x,y-.177,rackZ,.209,.024,.472)
   for(const side of [-1,1]){
    const z=rackZ+side*.16
    m.bar(gun,.036,[d*.615,1.014,z+.087*side],[x,y-.181,z],8)
    m.bar(black,.032,[d*.645,1.023,z-.13*side],[x,y-.195,z],8)
    m.bar(steel,.023,[d*.747,1.188,z],[x,y-.184,z],7)
    m.box(black,x,y-.093,z,.211,.045,.055)
    m.bar(rim,.018,[x+d*.109,y-.136,z],[x+d*.123,y-.136,z],6)
   }
  }
  const part=m.finish(mat);part.castShadow=true
  supports.set(series,part)
 }
 return supports.get(series).clone()
}
function templates(kit,mat){
 if(cannon)return
 const k=kit()
 // Recessed optic, stepped shroud, raised heat fins and scuffed collars.
 const tube=(c,r,a,b,n=12,r2=r)=>k.bar(c,r,[0,0,a],[0,0,b],n,r2)
 k.put(new RoundedBoxGeometry(.193,.184,.623,1,.023),gun,0,0,-.046)
 k.box(black,0,.088,-.059,.118,.043,.532)
 k.box(steel,0,.111,-.084,.07,.009,.452)
 k.box(black,0,.112,.098,.111,.083,.138)
 k.box(0xc21c0a,0,.122,.169,.073,.021,.012)
 k.box(black,0,.011,.268,.139,.12,.045)
 k.box(steel,0,.015,.292,.11,.087,.012)
 k.box(black,0,.013,.301,.073,.049,.008)
 k.box(gold,0,.009,.306,.05,.013,.005)
 k.box(steel,.1,0,-.026,.019,.104,.238)
 k.box(black,.112,.003,-.029,.01,.081,.19)
 k.box(gold,.117,-.024,-.026,.006,.013,.139)
 k.box(gun,-.125,.013,.005,.071,.138,.308)
 for(let i=0;i<6;i++){
  const z=i*.051-.123
  k.bar(gold,.018,[-.137,.093,z],[-.068,.093,z],6)
  k.box(black,-.117,.099,z,.023,.028,.027)
 }
 for(const s of [-1,1]){
  for(const z of [.187,-.252])k.bar(rim,.014,[s*.099,.025,z],[s*.108,.025,z],6)
  k.box(steel,s*.098,.063,-.052,.01,.013,.52)
  k.box(black,s*.084,-.064,-.099,.037,.051,.448)
 }
 tube(steel,.083,-.348,-.407)
 tube(black,.078,-.408,-.869)
 for(let i=0;i<8;i++)tube(i===0?steel:gun,.087,-.429-.054*i,-.46-.054*i,10)
 tube(steel,.087,-.866,-.93,10,.056)
 tube(gun,.044,-.928,-1.361)
 tube(rim,.049,-1.021,-1.059)
 tube(black,.066,-1.34,-1.539)
 tube(steel,.07,-1.337,-1.374)
 tube(gold,.071,-1.38,-1.397)
 tube(steel,.067,-1.536,-1.561)
 tube(0x030406,.049,-1.56,-1.565)
 for(let i=0;i<4;i++)k.box(black,0,0,-1.418-i*.033,.137,.045,.018)
 cannon=k.finish(mat);cannon.castShadow=true;cannon.name='Riot pod'
 const c=kit()
 // Hollow spent cases with a dark mouth, brass wall and bright rim.
 c.bar(gold,.024,[0,-.059,0],[0,.051,0],8)
 c.bar(cream,.026,[0,-.063,0],[0,-.055,0],8)
 c.bar(cream,.024,[0,.05,0],[0,.061,0],8,.018)
 c.bar(0x4b2c0f,.014,[0,.061,0],[0,.062,0],8)
 brass=c.finish(new T.MeshStandardMaterial({vertexColors:true,metalness:.47,roughness:.21,emissive:0x643100}))
 const f=kit()
 for(let i=0;i<10;i++){
  const a=2.4*i,r=.135+.21*(i%3)/2
  f.bar(i%2?0xff7216:0xffb435,.085,[0,0,-.08],[r*Math.cos(a),r*Math.sin(a),-.31-.13*(i%5)],5,.002)
 }
 f.bar(0xffe987,.12,[0,0,0],[0,0,-1.06],8,.002)
 f.bar(0xffffff,.12,[0,0,-.26],[0,0,-.005],8,.055)
 flash=f.finish(new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}))
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=64
 const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(32,32,0,32,32,32)
 for(const [t,color] of [[0,'#fffef3'],[.17,'#ffdd8edd'],[.46,'#ff8e344d'],[1,'#ff670000']])g.addColorStop(t,color)
 ctx.fillStyle=g;ctx.fillRect(0,0,64,64)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 flare=new T.Sprite(new T.SpriteMaterial({map,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}))
 const b=kit()
 b.bar(0xb03b06,.004,[0,-.5,0],[0,.5,0],6,.027)
 b.bar(0xffe6aa,.004,[0,-.37,0],[0,.5,0],6,.015)
 streak=b.finish(new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,side:T.DoubleSide}))
}
export function armament(group,shell,series,kit,mat,model){
 templates(kit,mat)
 const kind=weapon(model),rocket=kind==='rocket',heavy=kind==='heavy'
 const mount=kind!=='twin'?hood(kit,mat,series,model,rocket):null
 const missile=rocket?projectile(group,kit,mat,flare):null
 const muzzle=mount?.muzzle||1.566
 shell.add(mount?.base||fixtures(kit,mat,series))
 const arms=(mount?[1]:[-1,1]).map(d=>{
  const pivot=new T.Group(),gun=mount?.gun||cannon.clone(),spark=flash.clone(),glow=flare.clone()
  if(mount)pivot.position.set(0,mount.y,mount.z)
  else pivot.position.set(d*rackX,stock[series],rackZ)
  pivot.rotation.order='YXZ'
  gun.scale.x=d
  pivot.add(gun);shell.add(pivot)
  gun.add(spark,glow)
  spark.position.z=-muzzle;glow.position.z=-muzzle-.24
  spark.visible=glow.visible=false
  return {d,pivot,gun,spark,glow,age:5,gain:1}
 })
 const pool=Array.from({length:14},()=>({life:0,p:new V(),v:new V(),spin:0}))
 const chips=new T.InstancedMesh(brass.geometry,brass.material,pool.length)
 chips.name='Spent brass';chips.frustumCulled=false;chips.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const trace=streak.clone(),dummy=new T.Object3D(),up=new V(0,1,0)
 trace.visible=chips.visible=false
 group.add(chips,trace)
 let prev=0,idx=0,elapsed=1,dist=0
 const q=new T.Quaternion(),dir=new V(),local=new V(),end=new V(),start=new V(),delta=new V(),axis=new V()
 function update(a,dt,time){
  const round=a.round||0
  const shot=round>prev&&!a.out&&!a.reboot
  if(round<prev||a.reboot||a.out){
   elapsed=1
   for(const c of pool)c.life=0
   for(const g of arms)g.age=1
  }
  prev=round
  elapsed+=dt
  q.copy(group.quaternion).invert()
  if(missile){
   missile.update(a,time,q)
   mount.part.visible=!!a.ammo
  }
  if(shot){
   elapsed=0
   if(rocket)end.set(a.ex,a.ey,-a.es)
   else end.set(a.dx,1.91+a.dy,-a.beam).add(group.position)
   local.copy(end).sub(group.position).applyQuaternion(q).sub(shell.position).applyQuaternion(dummy.quaternion.copy(shell.quaternion).invert())
  }
  for(const g of arms){
   const {pivot,gun,d,glow,spark}=g
   g.age+=dt
   if(shot){
    const to=delta.copy(local).sub(pivot.position)
    const forward=Math.max(3,-to.z)
    pivot.rotation.y=clamp(-Math.atan2(to.x,forward),-.2,.2)
    pivot.rotation.x=clamp(Math.atan2(to.y,forward),-.107,.158)
   }else if(elapsed>.19){
    const damp=Math.exp(-dt*10)
    pivot.rotation.y*=damp;pivot.rotation.x*=damp
   }
   if(shot&&(mount||d===(round%2?1:-1))){
    g.age=0;g.gain=.73+Math.random()*.59
    spark.rotation.z=Math.random()*6.28
    if(!rocket){
     const c=pool[idx++%pool.length]
     c.life=1;c.spin=14+Math.random()*26
     c.p.set(heavy?.192:.15*d,.023,heavy?-.121:-.032).applyQuaternion(pivot.quaternion).add(pivot.position)
      .applyQuaternion(shell.quaternion).add(shell.position).applyQuaternion(group.quaternion).add(group.position)
     c.v.set(d*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(group.quaternion)
     c.v.x+=a.vx;c.v.z-=a.v*Math.cos(a.yaw);c.v.y+=a.vy
     start.set(0,0,-muzzle).applyQuaternion(pivot.quaternion).add(pivot.position)
      .applyQuaternion(shell.quaternion).add(shell.position).applyQuaternion(group.quaternion).add(group.position)
     dir.copy(end).sub(start);dist=dir.length();dir.normalize()
    }
   }
   if(heavy)mount.part.rotation.z+=dt*([0,23,40,57][tier(a)])*Math.exp(-g.age*3.5)
   gun.position.z=(rocket?.16:heavy?.117:.081)*Math.exp(-g.age*(rocket?9:26))
   const size=Math.max(0,1-g.age*(rocket?8:16))*g.gain*(rocket?1.7:heavy?1.36:1)
   spark.visible=glow.visible=size>0
   if(size>0){
    spark.scale.setScalar(size)
    glow.scale.setScalar(1.32*size)
   }
  }
  // The tracer advances for a few frames and stays on its original path
  // regardless of the steering or suspension motion after discharge.
  const t=clamp(elapsed/.078,0,1)
  trace.visible=t<1&&dist>.3
  if(trace.visible){
   const head=Math.min(dist,.5+t*dist)
   const tail=Math.max(0,head-Math.min(4.15,dist*.32))
   trace.position.copy(start).addScaledVector(dir,(head+tail)*.5).sub(group.position).applyQuaternion(q)
   trace.scale.set(1,head-tail,1)
   trace.quaternion.setFromUnitVectors(up,axis.copy(dir).applyQuaternion(q))
  }
  chips.count=0
  for(const c of pool)if(c.life>0){
   const h=shot&&c===pool[(idx-1)%pool.length]?0:dt
   c.life-=h
   c.p.addScaledVector(c.v,h)
   c.v.multiplyScalar(Math.exp(-.44*h));c.v.y-=9.81*h
   if(c.p.y<=height(c.p.x,-c.p.z)){c.life=0;continue}
   dummy.position.copy(c.p).sub(group.position).applyQuaternion(q)
   dummy.rotation.set(c.life*c.spin,c.life*17,c.life*9)
   dummy.scale.setScalar((heavy?1.35:1)*Math.min(1,Math.max(0,5*c.life)))
   dummy.updateMatrix()
   chips.setMatrixAt(chips.count++,dummy.matrix)
  }
  chips.visible=chips.count>0
  if(chips.visible)chips.instanceMatrix.needsUpdate=true
 }
 return {update,dispose(){chips.dispose();missile?.dispose()}}
}
