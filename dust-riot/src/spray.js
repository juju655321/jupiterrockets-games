import * as T from 'three'
import {path,clamp} from './physics.js'
import {wetWheels,surface} from './wash.js'
import {swash} from './tide.js'

const {min,max,floor}=Math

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
 return (sim,p,dt,active,tracks)=>{
  if(!render&&active)render=allocate(scene)
  render?.(sim,p,dt,active,tracks)
 }
}


function allocate(scene){
 // A full pack cannot evict the driver's spray mid-flight. Keep each
 // kind contiguous, with the last quarter reserved for nearby rivals.
 const sizes=[192,192,640,2560],base=[0,192,384,1024],N=3584,next=new Uint32Array(8)
 let seed=729
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>0)/4294967296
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
    vec3 color=mix(vec3(.37,.61,.62),vec3(.94,.99,1.),seed);
    if(kind<.5){
     // World-space foam stays behind at the wheel's point of contact.
     vec2 axis=vec2(sin(flow.y),-cos(flow.y));
     p.xz+=vec2(flow.x,flow.z)*t*(1.-age*.44);
     p.xz+=axis*corner.y*(radius+t*.52)+vec2(-axis.y,axis.x)*corner.x*(.31+age*.93);
     corner=vec2(0.);
     color=mix(vec3(.38,.73,.70),vec3(.92,.99,.97),.42+.57*seed);
    }else if(kind<1.5){
     p+=flow.xyz*(1.-exp(-3.4*t))*.294;
     p.y+=t*.21;
     corner*=radius+t*1.14;
     fade*=smoothstep(0.,.08,t);
    }else{
     // Smaller drops decelerate faster in the slipstream. Narrow the
     // highlight near touchdown so flecks sink into the wake.
     float drag=mix(.84,2.65,seed);
     p.xz+=flow.xz*(1.-exp(-drag*t))/drag;
     p.y+=t*(flow.y-4.905*t);
     fade*=smoothstep(-.04,.085,p.y-spawn.y);
    }
    vec4 eye=viewMatrix*vec4(p,1.);
    if(kind>1.5){
     vec2 velocity=(mat3(viewMatrix)*(flow.xyz-vec3(0.,9.81*t,0.))).xy;
     vec2 axis=normalize(velocity+vec2(.0001));
     // Short shutter for droplets. Their aspect is bounded even at
     // nitrous speed, so highlights never become long white dashes.
     float width=radius;
     float span=radius*(1.35+.47*seed+age*.85);
     if(kind>2.5){
      width=max(radius,.0007*(-eye.z));
      span=width*(1.+min(.29,length(velocity)*.012));
      float glint=smoothstep(.78,.99,sin(seed*87.2+age*9.8));
      color=mix(vec3(.25,.48,.56),vec3(.88,.97,1.),seed)+vec3(.58,.54,.44)*glint;
      fade*=min(1.,radius/width)*(.68+.32*glint);
     }else{
      width*=.83+.82*age;
     }
     corner=axis*position.y*span+vec2(-axis.y,axis.x)*position.x*width;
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
     alpha*=(1.-smoothstep(.32,1.,radius))*(.72+.28*smoothstep(-.6,.8,q.y));
    }else{
     float age=typeAgeSeed.y;
     vec2 uv=q*vec2(.067,.108)+typeAgeSeed.z+vec2(.028,.054)*age;
     float n=texture2D(noiseMap,uv).r;
     float f=.44*n+.32*texture2D(noiseMap,uv*3.2+.11*n).r+.24*texture2D(noiseMap,uv*9.4).r;
     float rough=radius+(.5-f)*1.37;
     alpha*=1.-smoothstep(.035,1.,rough);
     if(kind<.5){
      // Patchy, spreading foam breaks up as the track gets older.
      alpha*=smoothstep(.29+age*.34,.69+age*.20,f+.07*radius);
     }else if(kind<1.5){
      alpha*=.22+.78*f;
     }else{
      // Holes tear out of thicker fragments before they hit the water.
      alpha*=smoothstep(.26+.22*age,.65+.11*age,f);
     }
    }
    gl_FragColor=vec4(tint.rgb,alpha);
    #include <colorspace_fragment>
   }`
 })
 material.forceSinglePass=true
 geo.instanceCount=N
 const mesh=new T.Mesh(geo,material)
 mesh.name='Tire spray and foam';mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=4;scene.add(mesh)
 let previous=null,until=-Infinity,changed=false
 let wet=new Uint8Array(40),current=new Uint8Array(40)
 function clear(){
  seed=729;flow.array.fill(0);wet.fill(0);next.fill(0);mesh.visible=false;until=-Infinity
 }
 function put(local,k,x,y,s,t,vx,vy,vz,life,r,alpha){
  const block=sizes[k]>>2
  const i=local?base[k]+next[k]++%(block*3):base[k]+block*3+next[k+4]++%block
  spawn.setXYZW(i,x,y,-s,t)
  flow.setXYZW(i,vx,vy,vz,life)
  style.setXYZW(i,k,r,alpha,random())
  changed=true;until=max(until,t+life)
 }
 return (sim,p,dt,active,tracks)=>{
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
   spawn.array[i+1]=surface(x,s,t,q,depth)+.032
   if(depth<-.2)flow.array[i+3]=0
   changed=true
  }
  if(elapsed>0){
   current.fill(0)
   for(const wheel of tracks??wetWheels(sim,p)){
    const {x,y,s,dx,ds,side,front,power,speed,local,i,k}=wheel
    const index=4*i+k,hit=!wet[index]
    current[index]=1
    const travel=speed*elapsed,density=local?1:.18
    const strength=clamp(power+(hit?.16:0),.05,1.25)
    const fan=strength*(front?1.15:.78)
    const count=min(100,floor(random()+density*((front?28:21)*travel*strength+(hit?21:0))))
    for(let j=0;j<count;j++){
     const age=hit?0:random()*elapsed
     const shard=random()<.19
     const angle=random(),fast=random()
     const lift=(1.1+4.8*angle)*fan*(shard?.83:1)
     const sideSpeed=(2.9+fast*6.5)*(1-.21*angle)*side*fan
     // The crest also sheds drops above the pressure ridge. These
     // retain more forward momentum than the spray from the tread.
     const crest=front&&random()<.45
     const carry=speed*(crest?.56+.35*random():front?.23+.37*random():.14+.24*random())
     const vx=carry*dx+sideSpeed*ds,vz=-carry*ds+sideSpeed*dx
     // Emit at the leading outer tread, sampling along the interval.
     const lip=crest?random():0
     const outward=side*(.07+.18*random()+lip*strength*.74)
     const forward=(crest?.63-.65*lip*lip:front?.27:-.12)+random()*.17-speed*age
     const u=x+ds*outward+dx*forward,v=s-dx*outward+ds*forward
     const scale=random()
     const r=shard?.068+scale*.114:.003+scale*scale*.012
     put(local,shard?2:3,u,y+.045+random()*.068+(crest?strength*(.22+.36*lip):0),v,t-age,
      vx,lift,vz,min(.39+random()*.34,.07+lift*.197),r,shard?.42+random()*.26:.55+random()*.39)
    }
    if(random()<travel*1.9*density||hit){
     const drift=side*fan*(2+3*random()),carry=speed*.16
     put(local,1,x,y+.08,s,t,drift*ds+dx*carry,1+fan*2.3,drift*dx-ds*carry,
      .57+random()*.32,.18+random()*.24,.18*strength)
    }
    if(!front&&(random()<travel*1.5*density||hit)){
     const drift=side*strength*(1.2+1.52*random())
     put(local,0,x,y+.032,s,t,ds*drift,Math.atan2(dx,ds),dx*drift,
      1.02,.87+random()*.49,.74*strength)
    }
   }
   const temp=wet;wet=current;current=temp
  }
  mesh.visible=t<until
  if(changed)spawn.needsUpdate=flow.needsUpdate=style.needsUpdate=true
 }
}
