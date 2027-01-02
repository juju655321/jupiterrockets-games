import * as T from 'three'
import {path,height,clamp} from './physics.js'
import {swash,waterY} from './tide.js'

const {sin,cos,min,max,abs,floor,random}=Math

// A tiny seamless noise atlas for the aerated edges of breaking sheets.
function bubbles(){
 const side=64,data=new Uint8Array(side*side)
 let n=245
 for(let i=0;i<data.length;i++)data[i]=(n=(Math.imul(n,1664525)+1013904223)>>>0)>>>24
 const texture=new T.DataTexture(data,side,side,T.RedFormat)
 texture.wrapS=texture.wrapT=T.RepeatWrapping
 texture.generateMipmaps=true;texture.magFilter=T.LinearFilter
 texture.minFilter=T.LinearMipmapLinearFilter;texture.needsUpdate=true
 return texture
}

// One batch, with reserved slots for surface foam, hanging mist, curling
// splash fans, and glints. Droplets cannot evict longer-lived wake stamps.
export function spray(scene){
 let render
 return (sim,p,dt,active)=>{
  if(!render&&active)render=allocate(scene)
  render?.(sim,p,dt,active)
 }
}

// Match the nearshore branch of ocean.js so the wake crests with the water.
const smooth=x=>(x=clamp(x,0,1),x*x*(3-2*x))
function surface(x,s,t,q,dist){
 const u=.382*q+1.87*t+.064*s+1.05*sin(.094*s-.36*t)
 const v=.64*q+2.46*t-.145*s+.5*sin(.053*s+.4*t)
 const h=.182*x+.053*s+1.32*t
 const swell=.29*(sin(u)+.32*sin(2*u-1.35))+.128*sin(v)+.23*sin(h)
 const base=waterY(s,t)
 return base+(-.38-base)*smooth((dist-.1)/25.9)+.054+
   smooth((dist-.05)/11.95)*max(swell,-dist*.041)
}

function allocate(scene){
 const sizes=[192,192,384,1280],base=[0,192,384,768],N=2048,next=[0,0,0,0]
 const geo=new T.InstancedBufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
 geo.setIndex([0,1,2,0,2,3])
 function attribute(name){
  const a=new T.InstancedBufferAttribute(new Float32Array(N*4),4).setUsage(T.DynamicDrawUsage)
  geo.setAttribute(name,a);return a
 }
 const spawn=attribute('spawn'),flow=attribute('flow'),style=attribute('style')
 const uniforms={clock:{value:0},noiseMap:{value:bubbles()}}
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,uniforms,
  vertexShader:`
   attribute vec4 spawn,flow,style;
   uniform float clock;
   varying vec4 tint;
   varying vec2 q;
   varying vec3 typeAgeSeed;
   void main(){
    float t=clock-spawn.w,kind=style.x,seed=style.w;
    if(t<0.||t>=flow.w||style.z<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    float age=t/flow.w;
    vec3 p=spawn.xyz;
    vec2 corner=position.xy;
    float radius=style.y;
    float fade=(1.-age)*(1.+.6*age);
    vec3 color=mix(vec3(.37,.65,.72),vec3(.98,1.,.98),seed);
    if(kind<.5){
     // World-space foam stays behind at the wheel's point of contact.
     vec2 axis=vec2(sin(flow.y),-cos(flow.y));
     p.xz+=vec2(flow.x,flow.z)*t*(1.-age*.44);
     p.xz+=axis*corner.y*(radius+t*.52)+vec2(-axis.y,axis.x)*corner.x*(.42+t*.88);
     corner=vec2(0.);
    }else if(kind<1.5){
     p+=flow.xyz*(1.-exp(-3.4*t))*.294;
     p.y+=t*.34;
     corner*=radius+t*1.52;
     fade*=.58;
    }else{
     p+=flow.xyz*t;
     p.y-=4.905*t*t;
     fade*=smoothstep(-.06,.13,p.y-spawn.y);
    }
    vec4 eye=viewMatrix*vec4(p,1.);
    if(kind>1.5){
     vec2 velocity=(mat3(viewMatrix)*(flow.xyz-vec3(0.,9.81*t,0.))).xy;
     vec2 axis=normalize(velocity+vec2(.0001));
     float span=kind>2.5?radius+min(.1,length(velocity)*.005):radius*(1.8+age);
     corner=axis*position.y*span+vec2(-axis.y,axis.x)*position.x*radius*(kind>2.5?1.:.85+age);
     if(kind>2.5)color*=1.2+1.3*seed;
    }
    eye.xy+=corner;
    fade*=smoothstep(1.3,4.6,-eye.z)*(1.-smoothstep(40.,84.,-eye.z));
    tint=vec4(color,style.z*fade);
    q=position.xy;typeAgeSeed=vec3(kind,age,seed);
    gl_Position=projectionMatrix*eye;
   }`,
  fragmentShader:`
   uniform sampler2D noiseMap;
   varying vec4 tint;
   varying vec2 q;
   varying vec3 typeAgeSeed;
   void main(){
    float radius=dot(q,q),kind=typeAgeSeed.x;
    if(radius>1.||tint.a<.007)discard;
    float alpha=tint.a;
    if(kind>2.5){
     alpha*=1.-smoothstep(.12,1.,radius);
    }else{
     vec2 uv=q*.091+typeAgeSeed.z+vec2(.01,.06)*typeAgeSeed.y;
     float f=texture2D(noiseMap,uv).r*.49+texture2D(noiseMap,uv*3.8).r*.32+texture2D(noiseMap,uv*11.4).r*.19;
     float rough=radius+(.5-f)*1.12;
     alpha*=1.-smoothstep(.08,1.,rough);
     if(kind<.5)alpha*=.13+.87*smoothstep(.18,.6,f+radius*.27-.14);
     if(kind>1.5)alpha*=.38+.62*smoothstep(.24,.61,f);
    }
    gl_FragColor=vec4(tint.rgb,alpha);
    #include <colorspace_fragment>
   }`
 })
 material.forceSinglePass=true
 geo.instanceCount=N
 const mesh=new T.Mesh(geo,material)
 mesh.name='Tire spray and foam';mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=6;scene.add(mesh)
 let previous=null,until=-Infinity,changed=false
 const wet=new Uint8Array(40)
 function clear(){
  flow.array.fill(0);wet.fill(0);next.fill(0);mesh.visible=false;until=-Infinity
 }
 function put(k,x,y,s,t,vx,vy,vz,life,r,alpha){
  const i=base[k]+next[k]++%sizes[k]
  spawn.setXYZW(i,x,y,-s,t)
  flow.setXYZW(i,vx,vy,vz,life)
  style.setXYZW(i,k,r,alpha,random())
  changed=true;until=max(until,t+life)
 }
 return (sim,p,dt,active)=>{
  const t=sim.t
  if(!active||t<0){
   if(previous!==null)clear()
   previous=null;return
  }
  if(previous!==null&&(t<previous||t-previous>.45))clear()
  const elapsed=min(.1,max(0,previous===null?dt:t-previous))
  previous=t;uniforms.clock.value=t;changed=false
  // Surface stamps move vertically with the tide and dissolve on retreat.
  if(t<until)for(let j=0;j<sizes[0];j++){
   const i=j*4
   if(flow.array[i+3]<=0||t-spawn.array[i+3]>=flow.array[i+3])continue
   const age=t-spawn.array[i+3],drift=age*(1-.44*age/flow.array[i+3])
   const s=-spawn.array[i+2]-flow.array[i+2]*drift,x=spawn.array[i]+flow.array[i]*drift
   const q=x-path(s),depth=q-swash(s,t)
   spawn.array[i+1]=surface(x,s,t,q,depth)
   if(depth<-.2)flow.array[i+3]=0
   changed=true
  }
  if(elapsed>0)for(const a of sim.list){
   const local=a.i===p.i,slot=a.i*4
   if(a.out||a.done||a.reboot||a.v<1.4||a.air>0||a.y-height(a.x,a.s)>.18||
      !local&&(abs(p.s-a.s)>72||abs(p.x-a.x)>56)){
    wet.fill(0,slot,slot+4);continue
   }
   const sy=sin(a.yaw),cy=cos(a.yaw),speed=clamp(a.v/42,.07,1.3)
   const travel=a.v*elapsed
   for(let k=0;k<4;k++){
    const d=k<2?-1:1,front=k%2===0,z=front?1.32:-1.32
    const x=a.x+.93*d*cy+z*sy,s=a.s-.93*d*sy+z*cy
    const q=x-path(s),reach=q-swash(s,t),index=slot+k
    if(reach<=0){wet[index]=0;continue}
    const hit=!wet[index]
    wet[index]=1
    const power=(.35+.65*speed)*(.28+.72*clamp(reach*.27,0,1))*(hit?1.56:1)
    const y=surface(x,s,t,q,reach)
    const density=local?1:.29
    const fan=front?1.13:.87
    const count=min(44,floor(random()+density*((9+speed*7)*travel*power+(hit?17:0))))
    for(let i=0;i<count;i++){
     const f=random(),age=hit?0:f*elapsed
     const lateral=(2.1+random()*5.7)*power*fan*d
     const carry=a.v*(front?.32:.17)+random()*2
     const vx=carry*sy+lateral*cy,vz=-carry*cy+lateral*sy
     const vy=(1.7+random()*5.8)*power
     const kind=random()<.23?2:3
     put(kind,x-a.vx*age+(random()-.5)*.28,y,s-a.v*cy*age,t-age,
      vx,vy,vz,min(.83,vy*.2),kind===2?.16+random()*.21:.013+random()*.029,kind===2?.68:.91)
    }
    if(random()<travel*.77*density||hit)put(1,x,y+.13,s,t,d*power*3+sy*3,1.5+power*3,-cy*3,.74,.33,.34*power)
    if(!front&&(random()<travel*density||hit))put(0,x,y,s,t,cy*d*power*1.8,a.yaw,sy*d*power*1.8,1.05,min(2.7,.86+travel*.48),.71)
   }
  }
  mesh.visible=t<until
  if(changed)spawn.needsUpdate=flow.needsUpdate=style.needsUpdate=true
 }
}
