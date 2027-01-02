import * as T from 'three'
import {kit} from './vehicle.js'
import {objects,ridges,height,path,width,slope,clamp} from './physics.js'

const {sin,cos,PI,abs,max,min}=Math
const supplies={nitro:0x00ecff,repair:0x4eff85,shield:0x4794ff,fury:0xff6921,bomb:0xff9c16,emp:0xb767ff,smoke:0xd6e2ec}
const supplyTint={4:supplies.nitro,5:supplies.repair,6:supplies.shield,7:supplies.fury,
 11:supplies.bomb,12:supplies.emp,13:supplies.smoke}
const ink=0x1a2023,rubber=0x23201f,tread=0x312c29,steel=0x8f8d83,alloy=0x4c4843,rust=0x864429,yellow=0xffba14
function paint(draw,w=256,h=w){
 const c=document.createElement('canvas');c.width=w;c.height=h
 draw(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
function wear(){
 const patina=paint((c,n)=>{
  let seed=18,r=()=>((seed=seed*16807%2147483647)/2147483647)
  c.fillStyle='#f4f1e8';c.fillRect(0,0,n,n)
  for(let i=0;i<1300;i++){
   let x=r()*n,y=r()*n
   c.fillStyle=i%2?'#52332063':'#ffefc48c'
   c.fillRect(x,y,1+r()**6*25,.8+r()*2)
   if(i%6===0){
    c.fillStyle='#5a311825';c.beginPath();c.arc(x,y,2+r()*15,0,PI*2);c.fill()
   }
  }
 })
 patina.wrapS=patina.wrapT=T.RepeatWrapping
 return new T.MeshStandardMaterial({map:patina,metalness:.24,roughness:.66,vertexColors:true})
}
function model(kind,material){
 const k=kit(),{box,bar,put}=k
 function stripe(x,y,z,w){
  box(ink,x,y,z,w,.22,.046)
  for(let i=0;i<5;i++)box(yellow,x+w*(i-2)*.188,y,z+.027,w*.091,.236,.013,0,0,-.48)
 }
 function ring(x,y,z,r,gauge,col,rx=0,ry=0){
  put(new T.TorusGeometry(r,gauge,6,24),col,x,y,z,rx,ry)
 }
 if(kind==='tires'){
  // Two laid-flat tires with a third leaning across them.
  for(let i=0;i<3;i++){
   const x=i===2?.07:i===0?-.52:.53,y=i===2?.83:.23,z=i===2?.04:-.11
   const tilt=i===2?.57:PI*.5
   ring(x,y,z,.374,.156,rubber,tilt)
   for(let m=0;m<20;m++){
    const a=2*PI*m/20,dx=cos(a)*.52,dy=sin(a)*.52
    const rot=new T.Quaternion().setFromEuler(new T.Euler(tilt,0,a))
    put(new T.BoxGeometry(.057,.111,.225),tread,x+dx,y+dy*cos(tilt),z+dy*sin(tilt),rot)
   }
   ring(x,y-.102*sin(tilt),z+.102*cos(tilt),.295,.019,alloy,tilt)
  }
  stripe(0,.29,.473,1.86)
  for(let d of [-1,1])box(rust,.76*d,.18,.44,.052,.54,.048)
 }else if(kind==='barrel'){
  for(let i=0;i<2;i++){
   const x=i===0?-.48:.46,z=i===0?-.17:.09,h=i===0?1.23:1.07
   bar(i===0?0xbc371c:0xd54411,.419,[x,0,z],[x,h,z],24)
   for(let y of [.04,h*.31,h*.68,h-.02])ring(x,y,z,.42,.023,alloy,PI*.5)
   bar(0xffdf9d,.422,[x,h*.38,z],[x,h*.61,z],24)
   bar(ink,.083,[x+.21,h,z],[x+.21,h+.036,z],10)
   box(ink,x,.49*h,z+.428,.212,.212,.02,0,0,PI*.25)
   box(yellow,x,.49*h,z+.442,.162,.162,.015,0,0,PI*.25)
   box(ink,x,.51*h,z+.455,.042,.11,.012)
   box(ink,x,.423*h,z+.455,.04,.034,.012)
   for(let m=0;m<12;m++)box(m%2?rust:alloy,x+.36*sin(m*.21),h*.21+.024*m,z+.415*cos(m*.21),.016,.09,.023)
  }
  stripe(.46,.87,.54,.73)
 }else if(kind==='wreck'){
  box(rust,0,.46,0,1.48,.71,1.02,.04,0,.03)
  box(ink,0,.19,.04,1.78,.23,1.13)
  box(alloy,0,.77,0,1.61,.18,1.12)
  for(let d of [-1,1]){
   box(ink,.52*d,.92,0,.56,.29,1.11,0,0,-.34*d)
   for(let j=0;j<4;j++){
    const z=j*.25-.39
    bar(steel,.074,[.57*d,1.03,z],[.96*d,.69,z],8)
    bar(alloy,.077,[.96*d,.69,z],[.92*d,.41,z],8)
    bar(ink,.053,[.34*d,.78,z],[.34*d,1.18,z],8)
    bar(rust,.109,[.34*d,1.18,z],[.34*d,1.21,z],8)
   }
   for(let m=0;m<6;m++)box(m%2?steel:ink,.52*d,.75+m*.045,.578,.49,.027,.14,0,0,-.34*d)
  }
  for(let [x,y,r] of [[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]]){
   bar(0x211f1d,r,[x,y,.51],[x,y,.646],16)
   ring(x,y,.655,r-.021,.018,steel)
   bar(steel,r*.32,[x,y,.66],[x,y,.705],8)
  }
  bar(rust,.146,[-.9,.2,-.49],[.87,.38,-.72])
  stripe(0,.17,.662,1.69)
 }else if(kind==='jump'){
  box(alloy,0,2,0,.08,4.28,.083)
  box(ink,0,.27,0,.18,.61,.18)
  box(yellow,0,.55,0,.19,.102,.19)
  box(steel,0,4.17,0,1.23,.045,.075)
 }else{
  const col=supplies[kind]
  const arsenal=kind==='smoke'||kind==='emp'||kind==='bomb'
  box(ink,0,.54,0,1.48,.94,1.11)
  if(arsenal){
   // Reinforced charcoal case, bright corner insets and top carrying bail.
   box(0x354353,0,.574,0,1.46,.612,1.192)
   for(const d of [-1,1]){
    bar(steel,.027,[.352*d,1.09,0],[.352*d,1.24,0])
    for(let i=0;i<3;i++)box(col,.66*d,.429+i*.093,.627,.134,.05,.025,0,0,d*.25)
    for(const y of [.253,.848])box(col,0,y,.614*d,1.068,.039,.026)
   }
   bar(ink,.04,[-.37,1.237,0],[.37,1.237,0])
  }
  box(col,0,.58,0,1.55,.71,1.165)
  box(alloy,0,1.06,0,1.55,.124,1.14)
  for(const d of [-1,1]){
   box(ink,0,.55,.586*d,.94,.538,.042)
   box(ink,.767*d,.548,0,.09,.56,.68)
   for(const u of [-1,1]){
    box(ink,.65*d,.556,.5*u,.242,1.11,.24)
    box(steel,.65*d,.873,.607*u,.146,.21,.054)
    bar(steel,.039,[d*.637,.238,.6*u],[d*.637,.238,.646*u],6)
   }
   for(let i=-2;i<=2;i++)box(steel,.627*d,1.15,i*.17,.165,.068,.112)
   box(ink,0,.545+.484*d,0,1.625,.128,1.235)
  }
 }
 const geo=k.finish(material).geometry,pts=geo.attributes.position
 const uv=new Float32Array(pts.count*2)
 for(let i=0;i<pts.count;i++){
  uv[2*i]=pts.getX(i)+pts.getZ(i)*.43
  uv[2*i+1]=pts.getY(i)+pts.getZ(i)*.69
 }
 geo.setAttribute('uv',new T.BufferAttribute(uv,2));return geo
}

// Die-cut pictograms double as the in-world navigation markers.
function symbol(kind){
 const col='#'+(supplies[kind]??yellow).toString(16).padStart(6,'0')
 return paint(c=>{
  function shape(points,tint){
   c.fillStyle=tint;c.beginPath()
   points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
   c.closePath();c.fill()
  }
  if(kind==='jump'){
   c.fillStyle='#141b21';c.fillRect(1,1,254,510)
   c.fillStyle=col;c.fillRect(8,8,240,496)
   for(let y of [42,185])shape([[23,y+67],[128,y],[233,y+67],[233,y+137],[128,y+77],[23,y+137]],'#0d1218')
   c.fillStyle='#10191f';c.textAlign='center';c.font='94px Head, sans-serif';c.fillText('JUMP',128,452,210)
   return
  }
  if(kind==='danger'){
   shape([[128,8],[253,230],[3,230]],'#161510')
   shape([[128,28],[236,220],[20,220]],col)
   shape([[113,90],[143,90],[138,163],[118,163]],'#181719')
   c.fillStyle='#181719';c.fillRect(116,178,24,24)
   return
  }
  for(let [r,t] of [[122,'#071019'],[116,col],[98,'#071019']]){
   c.fillStyle=t;c.beginPath();c.arc(128,128,r,0,2*PI);c.fill()
  }
  const white='#fffdf5'
  if(kind==='nitro')shape([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],white)
  if(kind==='repair'){
   c.fillStyle=white;c.fillRect(107,58,42,140);c.fillRect(58,107,140,42)
  }
  if(kind==='shield'){
   shape([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],white)
   shape([[128,76],[166,93],[159,144],[145,168],[128,182]],col)
  }
  if(kind==='bomb'){
   // Short fuse, burst and diagonally striped casing.
   const circle=(x,y,r,tint)=>{c.fillStyle=tint;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}
   shape([[128,88],[148,69],[174,97],[154,117]],white)
   circle(114,146,52,white)
   circle(114,146,36,col)
   shape([[77,151],[132,106],[148,126],[93,170]],white)
   shape([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],col)
  }
  if(kind==='emp'){
   c.lineWidth=17
   for(const d of [-1,1])for(const r of [53,78]){
    const a=d<0?PI:0
    c.beginPath();c.arc(128,128,r,a-.69,a+.69);c.strokeStyle=r===53?col:white;c.stroke()
   }
   shape([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],white)
  }
  if(kind==='smoke'){
   c.fillStyle=white
   for(const [x,y,r] of [[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]]){
    c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()
   }
   shape([[57,163],[183,163],[167,176],[76,176]],col)
   shape([[106,184],[169,184],[150,196],[91,196]],white)
  }
  if(kind==='fury'){
   for(const x of [100,156])shape([[x,58],[x+17,83],[x+17,130],[x+25,145],[x+25,163],[x-25,163],[x-25,145],[x-17,130],[x-17,83]],white)
   c.fillStyle=col;c.fillRect(90,170,20,25);c.fillRect(146,170,20,25)
  }
 },256,kind==='jump'?512:256)
}

function batch(scene,geo,mat,cast=false){
 const mesh=new T.InstancedMesh(geo,mat,64)
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.count=0;mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=cast
 mesh.visible=false;scene.add(mesh)
 return mesh
}

function bursts(scene){
 const N=210,verts=new Float32Array(N*6),tint=new Float32Array(N*6),live=[],seen=new Map()
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(verts,3));g.setAttribute('color',new T.BufferAttribute(tint,3))
 const sparks=new T.LineSegments(g,new T.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 sparks.frustumCulled=false;sparks.renderOrder=6;scene.add(sparks)
 let previous
 return (sim,p,dt)=>{
  if(sim!==previous){previous=sim;live.length=0;seen.clear()}
  for(const a of sim.list){
   const prev=seen.get(a.i)||[0,0]
   const flash=a.flash||0,hit=a.hit||0
   if(!sim.test&&abs(a.s-p.s)<70&&(flash>prev[0]+.15||hit>prev[1]+.08)){
    const color=flash>prev[0]&&supplyTint[a.event]||0xff8a24
    for(let i=0;i<42&&live.length<N;i++){
     const d=i%2?1:-1,r=Math.random
     live.push({x:a.x+d*.92,y:a.y+.47+r()*.8,z:-a.s-.53,dx:d*(1+r()*10)+a.vx,dy:1+r()*9,dz:-a.v*(.32+r()*.81)+r()*6,life:.2+r()*.4,c:new T.Color(i%4?color:0xfffce0)})
    }
   }
   seen.set(a.i,[flash,hit])
  }
  let used=0
  for(let i=0;i<live.length;i++){
   const a=live[i];a.life-=dt;a.dy-=dt*20
   if(a.life<=0)continue
   live[used]=a
   let len=.006+.009*min(1,a.life*5)
   a.x+=a.dx*dt;a.y+=a.dy*dt;a.z+=a.dz*dt
   let f=min(1,a.life*5)
   verts.set([a.x,a.y,a.z,a.x-a.dx*len,a.y-a.dy*len,a.z-a.dz*len],used*6)
   tint.set([a.c.r*f*3,a.c.g*f*3,a.c.b*f*3,a.c.r*f*.1,a.c.g*f*.1,a.c.b*f*.1],used*6)
   used++
  }
  live.length=used;
  sparks.visible=!!live.length;g.setDrawRange(0,live.length*2);g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true
 }
}

export function salvage(scene){
 const body={},badges={},batches=[],weather=wear(),plane=new T.PlaneGeometry(1,1)
 const make=(geo,m,cast=false)=>{
  const mesh=batch(scene,geo,m,cast);batches.push(mesh);return mesh
 }
 for(const kind of ['tires','barrel','wreck','jump',...Object.keys(supplies)]){
  body[kind]=make(model(kind,weather),weather,true)
 }
 for(const kind of ['jump','danger',...Object.keys(supplies)]){
  badges[kind]=make(plane,new T.MeshBasicMaterial({map:symbol(kind),alphaTest:.37,side:T.DoubleSide}))
 }
 const beamTex=paint((c,n)=>{
  const g=c.createLinearGradient(0,0,n,0)
  for(const [x,a] of [[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])g.addColorStop(x,'rgba(255,255,255,'+a+')')
  c.fillStyle=g;c.fillRect(0,0,n,n)
  c.globalCompositeOperation='destination-in'
  let h=c.createLinearGradient(0,0,0,n);h.addColorStop(0,'#fff0');h.addColorStop(1,'#ffff');c.fillStyle=h;c.fillRect(0,0,n,n)
 })
 const haloTex=paint((c,n)=>{
  const g=c.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2)
  g.addColorStop(0,'#fff');g.addColorStop(.39,'#ffffff6b');g.addColorStop(.65,'#ffffff21');g.addColorStop(1,'#ffffff00')
  c.fillStyle=g;c.fillRect(0,0,n,n)
 })
 function flare(tex,alpha){
  return make(plane,new T.MeshBasicMaterial({map:tex,transparent:true,opacity:alpha,blending:T.AdditiveBlending,depthWrite:false}))
 }
 const halo=flare(haloTex,.85),light=flare(beamTex,.91)
 const shadow=make(plane,new T.MeshBasicMaterial({map:haloTex,color:0x261103,transparent:true,opacity:.95,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}))
 const temp=new T.Object3D(),color=new T.Color(),burst=bursts(scene)
 function put(mesh,x,y,z,yaw,w=1,h=1,pitch=0,roll=0,tint){
  temp.position.set(x,y,z);temp.rotation.set(pitch,yaw,roll,'YXZ');temp.scale.set(w,h,1);temp.updateMatrix()
  if(tint!==undefined)mesh.setColorAt(mesh.count,color.setHex(tint))
  mesh.setMatrixAt(mesh.count++,temp.matrix)
 }
 return (sim,p,dt)=>{
  for(const m of batches)m.count=0
  burst(sim,p,dt)
  if(!sim.test){
   for(let i=p.cursor||0;i<objects.length;i++){
    const {x,s,kind}=objects[i],dist=s-p.s
    if(dist>196)break
    if(dist<0||kind==='barrel'&&sim.spent.includes(i))continue
    const y=height(x,s),yaw=-Math.atan(slope(s)),col=supplies[kind],z=-s
    const dx=cos(yaw),ds=sin(yaw)
    const pitch=Math.atan(height(x-ds*.5,s+dx*.5)-height(x+ds*.5,s-dx*.5))
    const roll=Math.atan(height(x+dx*.5,s+ds*.5)-height(x-dx*.5,s-ds*.5))
    put(body[kind],x,y,z,yaw,1,1,pitch,roll)
    put(shadow,x,y+.048,z,yaw,3.65,2.72,-PI*.5+pitch,roll)
    const face=Math.atan2(p.x-x,dist+9)
    const far=clamp((dist-30)/95,0,1),near=clamp(dist/9,.035,1)
    if(col){
     const pulse=1+.09*sin(sim.t*6.3+i),level=2.61+far*1.16
     const scale=(1.44+far*1.5)*near
     put(light,x,y+1.05+3.6*near,z,face,1.62*pulse*near,7.2*near,0,0,col)
     put(halo,x,y+level,z,face,scale*2.9*pulse,scale*2.9*pulse,0,0,col)
     put(badges[kind],x+.15*sin(face),y+level,z+.15*cos(face),face,scale,scale)
     put(halo,x,y+.075,z,yaw,4.5,4,-PI*.5+pitch,roll,col)
     put(badges[kind],x+.654*sin(yaw),y+.547,z+.654*cos(yaw),yaw,.522,.522)
    }else{
     const size=(.92+1.32*far)*near
     put(badges.danger,x,y+1.98+far*.78,z,face,size,size)
    }
   }
   if(!sim.beach)for(const [r,,halfWidth] of ridges){
    const s=r-halfWidth*.57
    if(s<p.s-12||s>p.s+212)continue
    for(const d of [-1,1]){
     const x=path(s)+d*(width(s)+.38),y=height(x,s),yaw=-Math.atan(slope(s-27))-.18*d
     put(body.jump,x,y,-s,yaw)
     put(badges.jump,x+.068*sin(yaw),y+2.82,-s+.068*cos(yaw),yaw,1.32,2.64)
    }
   }
  }
  for(const m of batches){
   m.visible=m.count>0
   if(!m.visible)continue
   m.instanceMatrix.needsUpdate=true
   if(m.instanceColor)m.instanceColor.needsUpdate=true
  }
 }
}
