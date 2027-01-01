import * as T from 'three'
import {kit} from './vehicle.js'
import {height,clamp} from './physics.js'
const {sin,cos,PI,max,min}=Math,TAU=2*PI

function charge(scene){
 const k=kit(),ink=0x262226,amber=0xff8b0b,steel=0x968a7a
 k.put(new T.SphereGeometry(.249,16,12),ink,0,0,0)
 for(const d of [-1,1]){
  k.bar(steel,.145,[0,.184*d,0],[0,.225*d,0],12)
  k.bar(ink,.103,[0,.223*d,0],[0,.26*d,0],10)
  k.bar(0xffcb21,.066,[0,.26*d,0],[0,.285*d,0],10)
  k.put(new T.TorusGeometry(.198,.023,6,16),amber,0,d*.155,0,PI/2)
  for(let j=0;j<10;j++){
   const a=j*TAU/10
   k.box(j%2?amber:0xc8500c,.235*sin(a),.069*d,.235*cos(a),.126,.113,.039,0,a,0)
  }
 }
 k.put(new T.TorusGeometry(.248,.012,6,16),0xffeb80,0,0,0,PI/2)
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.36,metalness:.32})
 const mesh=new T.InstancedMesh(k.finish(material).geometry,material,10)
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.count=0;mesh.frustumCulled=false;mesh.castShadow=true
 scene.add(mesh)
 return mesh
}

// One view-facing strip per segment. The bright filament, colored shell and
// softer falloff share the same projected width and depth test.
function streaks(scene){
 const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2))
 const capacity=2600
 const attr=name=>{
  const buf=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4)
  buf.setUsage(T.DynamicDrawUsage);geo.setAttribute(name,buf)
  return buf
 }
 const a=attr('startRad'),b=attr('endAlpha'),tint=attr('tint')
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`
   attribute vec4 startRad,endAlpha,tint;
   varying vec2 coord;
   varying vec4 colorBand;
   void main(){
    vec3 a=(viewMatrix*vec4(startRad.xyz,1.)).xyz;
    vec3 b=(viewMatrix*vec4(endAlpha.xyz,1.)).xyz;
    vec3 axis=b-a;
    float lengthAB=max(.0001,length(axis));
    axis/=lengthAB;
    vec3 mid=.5*(a+b);
    vec3 lateral=cross(mid,axis);
    lateral/=max(.00001,length(lateral));
    float w=startRad.w;
    vec3 p=mid+axis*position.x*(lengthAB*.5+w*.33)+lateral*position.y*w;
    colorBand=vec4(tint.rgb,endAlpha.a*smoothstep(.38,1.46,-p.z));
    coord=vec2(position.x,position.y);
    gl_Position=projectionMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec2 coord;
   varying vec4 colorBand;
   void main(){
    float r=abs(coord.y);
    float core=1.-smoothstep(.045,.19,r);
    float fall=pow(1.-min(r,1.),2.);
    float alpha=colorBand.a*min(1.,1.98*fall)*(1.-smoothstep(.83,1.,abs(coord.x)));
    gl_FragColor=vec4(mix(colorBand.rgb,vec3(1.,.95,.94),core*.86),alpha);
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.Mesh(geo,mat)
 mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=7
 scene.add(mesh)
 let count=0
 function segment(x,y,z,u,v,w,r,alpha,col){
  if(count>=capacity||alpha<.01)return
  a.setXYZW(count,x,y,z,r)
  b.setXYZW(count,u,v,w,alpha)
  tint.setXYZW(count++,col.r,col.g,col.b,1)
 }
 function flush(){
  mesh.visible=count>0;geo.instanceCount=count
  if(count)for(const buf of [a,b,tint]){
   buf.clearUpdateRanges();buf.addUpdateRange(0,count*4);buf.needsUpdate=true
  }
  count=0
 }
 return {segment,flush}
}

export function ordnance(scene){
 const bombs=charge(scene),dummy=new T.Object3D(),{segment,flush}=streaks(scene)
 const orange=new T.Color(0xff6908),gold=new T.Color(0xffbd27)
 const violet=new T.Color(0x8421ff),lilac=new T.Color(0xb665ff)
 function bomb(a,k){
  const dx=a.tx-a.ox,dy=a.ty-a.oy,ds=a.ts-a.os
  const x=a.ox+k*dx,y=a.oy+k*dy+20*k*(1-k),z=-a.os-k*ds
  dummy.position.set(x,y,z)
  dummy.rotation.set(13*k,7*k+a.i,9*k)
  dummy.updateMatrix()
  bombs.setMatrixAt(bombs.count++,dummy.matrix)
  // Short ember trail reconstructed analytically, including after a late
  // snapshot or pause. It never projects past the release point.
  let px=x,py=y,pz=z
  for(let i=1;i<=15;i++){
   const q=k-i*.009
   if(q<0)break
   const u=a.ox+q*dx,v=a.oy+q*dy+20*q*(1-q),w=-a.os-q*ds
   segment(px,py,pz,u,v,w,.25-.009*i,1-i/16,i<5?gold:orange)
   if(i%2===0){
    const angle=q*54+a.i
    segment(u,v,w,u+sin(angle)*.2,v+.22*cos(angle),w+.27,.048,1-i/16,gold)
   }
   px=u;py=v;pz=w
  }
  // Small broken aiming circle conforms to the sand beneath the arc.
  const r=1.24+2*(1-k)
  for(let n=0;n<=36;n++){
   const t=TAU*(n/36+k*.19),u=a.tx+r*sin(t),w=-a.ts+r*cos(t)
   const v=height(u,-w)+.13
   if(n%9>0)segment(px,py,pz,u,v,w,.12,.66+.24*sin(k*35),orange)
   px=u;py=v;pz=w
  }
 }
 function wave(a,k){
  const r=25*(1-(1-k)**2),fade=1-k*k
  let px,py,pz
  for(let n=0;n<=88;n++){
   const t=TAU*n/88
   const x=a.ox+r*sin(t),z=-a.os+r*cos(t)
   const y=height(x,-z)+.43+.21*cos(23*t+k*39)+.12*sin(33*t-k*27)
   if(n){
    segment(px,py,pz,x,y,z,.44,fade,violet)
    segment(px,py+.18,pz,x,y+.18,z,1.79,fade*.21,lilac)
   }
   px=x;py=y;pz=z
  }
 }
 function arc(a,t,power){
  // Flicker is indexed by simulation time so a frozen photo stays frozen.
  const seed=Math.floor(t*21)+a.i*107
  for(let j=0;j<3;j++){
   let px,py,pz
   for(let n=0;n<=10;n++){
    const q=seed*19+n*9+j*8,r=1.37+.21*cos(q*5.54)
    const h=n/10*2.74+j*TAU/3+seed
    const x=a.x+sin(h)*r,z=-a.s+cos(h)*r*1.46
    const y=a.y+1.27+.69*sin(q*4.31)
    if(n)segment(px,py,pz,x,y,z,.116,power,j===2?lilac:violet)
    px=x;py=y;pz=z
   }
  }
 }
 function reset(){bombs.visible=false;bombs.count=0;flush()}
 function update(sim,dt,camera){
  bombs.count=0
  for(const a of sim.list){
   if(a.jam>0&&!a.out&&!a.reboot)arc(a,sim.t,min(1,a.jam*4))
   if(!a.used)continue
   const age=sim.t-a.useT
   if(!(age>=0&&age<.8))continue
   if(a.used===1&&bombs.count<10)bomb(a,clamp(age/.8,0,1))
   if(a.used===2&&age<.6)wave(a,age/.6)
  }
  bombs.visible=bombs.count>0
  if(bombs.visible)bombs.instanceMatrix.needsUpdate=true
  flush()
 }
 reset()
 return {update,reset}
}
