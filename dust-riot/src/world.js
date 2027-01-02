import {nightUniforms,nightLens,prepareNight} from './night-light.js'
import {headlights} from './headlights.js'
import {stormLamps} from './storm-lamps.js'
import {dustStorm} from './storm.js'
import {stormLens,stormMap} from './storm-lens.js'
import {wind} from './wind.js'
import {wetWheels} from './wash.js'
import {curl} from './curl.js'
import {camps} from './camps.js'
import {ambush} from './ambush.js'
import {ocean} from './ocean.js'
import {spray} from './spray.js'
import {swash} from './tide.js'
import {frameBudget} from './frame-budget.js'
import {combat} from './combat.js'
import {fires} from "./fires.js"
import {salvage} from './salvage.js'
import * as T from 'three'
import {vehicle} from './vehicle.js'
import {vents} from './vents.js'
import {remoteBot} from './remote-bot.js'
import {raceBot} from './racebot.js'
import {path,height,flat,clamp} from './physics.js'
const {PI,sin,cos,abs,random,max,min}=Math,V=T.Vector3
function texture(n,draw){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=n;draw(canvas.getContext('2d'),n)
 const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;return t
}
import {ground} from './terrain.js'
function sky(scene){
 const loaded={value:0}
 const photo=new T.TextureLoader().load('sky.webp',tex=>{
  loaded.value=1
  const c=document.createElement('canvas');c.width=1024;c.height=512
  const ctx=c.getContext('2d')
  ctx.drawImage(tex.image,0,0,1024,301)
  // Keep a crisp skyline on polished panels and put the strongest reflection on the sunward side.
  const disk=ctx.createRadialGradient(660,176,1,660,176,58)
  disk.addColorStop(0,'#fffdea');disk.addColorStop(.17,'#fff4d6cd');disk.addColorStop(1,'#fff4d600')
  ctx.fillStyle=disk;ctx.fillRect(600,116,120,120)
  const grad=ctx.createLinearGradient(0,251,0,407)
  grad.addColorStop(0,'#e2b184');grad.addColorStop(1,'#ae7855')
  ctx.fillStyle=grad;ctx.fillRect(0,252,1024,260)
  let env=new T.CanvasTexture(c);env.mapping=T.EquirectangularReflectionMapping
  env.colorSpace=T.SRGBColorSpace;scene.environmentIntensity=.24;scene.environment=env
 })
 photo.colorSpace=T.SRGBColorSpace;photo.wrapS=T.MirroredRepeatWrapping
 const mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{loaded,photo:{value:photo},beach:{value:0}},
 vertexShader:`varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 direction;uniform sampler2D photo;uniform float beach,loaded;
 void main(){
  vec3 d=normalize(direction);
  float az=atan(d.x,-d.z);
  vec2 uv=vec2(.5+az/3.141593,.151+asin(clamp(d.y,-1.,1.))*.94);
  vec3 clearSky=mix(vec3(.78,.69,.58),vec3(.17,.34,.56),smoothstep(.0,.52,d.y));
  vec3 sky=mix(clearSky,texture2D(photo,uv).rgb,loaded);
  sky=mix(sky,vec3(.052,.135,.215),smoothstep(.79,1.4,uv.y));
  sky=mix(vec3(.98,.61,.34),sky,smoothstep(-.085,.016,d.y));
  sky=mix(sky,mix(vec3(.68,.79,.82),vec3(.32,.56,.79),smoothstep(.0,.21,d.y)),
    beach*(1.-smoothstep(.07,.245,d.y)));
  float rad=length(d-normalize(vec3(42.,29.,-33.)));
  sky+=vec3(1.,.77,.45)*(.077/(rad+.037)+.85*(1.-smoothstep(.012,.015,rad)));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
 }`})
 const mesh=new T.Mesh(new T.SphereGeometry(1120,44,28),mat);mesh.renderOrder=-10;mesh.frustumCulled=false;scene.add(mesh)
 return mesh
}

// Keep the buggy and the braking line sharp. Only the margins streak at speed.
function lens(renderer){
 const depth=new T.DepthTexture(1,1,T.UnsignedIntType)
 const buffer=new T.WebGLRenderTarget(1,1,{depthTexture:depth,samples:0,colorSpace:T.SRGBColorSpace})
 const pass=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const uniforms={...nightUniforms(),bank:{value:new T.Vector4()},sandField:{value:stormMap()},fastLens:{value:false},frame:{value:buffer.texture},depthMap:{value:depth},px:{value:new T.Vector2()},focal:{value:0},motion:{value:0},seed:{value:0}}
 let mat=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms,
 vertexShader:`varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
 uniform vec2 px;
 uniform float focal;
 uniform bool fastLens;
 ${nightLens}
 ${stormLens}
 // Eye distance in metres, matching the chase camera's near and far planes.
 float eye(vec2 p){return 210./(1500.-1499.86*texture2D(depthMap,p).r);}
 float coverage(float h,float rad){
  return smoothstep(.035,.42,h/rad)*(1.-smoothstep(.63,1.42,abs(h)/rad));
 }
 float cavity(vec2 offset,float z,float radius){
  float a=z-eye(coord+offset), b=z-eye(coord-offset);
  // A flat incline gives equal and opposite offsets. Only concavities collect shade.
  float ca=coverage(a,radius), cb=coverage(b,radius);
  return (ca+cb)*mix(smoothstep(0.,radius*.25,a+b),.55,smoothstep(radius,radius*2.,max(abs(a),abs(b))));
 }
 void main(){
  vec2 d=coord-vec2(.5,.56);
  float r=dot(d,d);
  vec2 v=d*(motion*smoothstep(.065,.32,r)*smoothstep(.12,.58,1.-coord.y));
  vec3 c=texture2D(frame,coord).rgb;
  float z=eye(coord);
  if(!fastLens){
  if(z<44.){
   float rad=clamp(z*.034,.12,.8);
   vec2 q=px*clamp(focal*rad/z,2.,64.);
   float occ=cavity(q*vec2(.23,.03),z,rad)+cavity(q*vec2(-.04,.29),z,rad)
     +cavity(q*vec2(.34,.32),z,rad)+cavity(q*vec2(-.40,.38),z,rad)
     +cavity(q*vec2(.16,.74),z,rad)+cavity(q*vec2(-.81,.16),z,rad);
   c*=1.-min(.46,.088*occ)*(1.-smoothstep(19.,44.,z));
  }
  if(length(v)>.0002){
   c=(c*2.+texture2D(frame,coord-v*.25).rgb+texture2D(frame,coord-v*.5).rgb+
     texture2D(frame,coord-v*.75).rgb+texture2D(frame,coord-v).rgb)/6.;
  }else if(z<120.){
   vec3 center=texture2D(frame,coord).rgb;
   vec3 lo=(texture2D(frame,coord+vec2(px.x,0.)).rgb+texture2D(frame,coord-vec2(px.x,0.)).rgb+
     texture2D(frame,coord+vec2(0.,px.y)).rgb+texture2D(frame,coord-vec2(0.,px.y)).rgb)*.25;
   vec3 limit=.11*c+.001;
   c+=clamp((center-lo)*.35,-limit,limit);
  }
  float lum=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,vec3(lum),.034);
  c*=mix(vec3(.90,.967,1.035),vec3(1.04,1.023,.994),smoothstep(.01,.48,lum));
  c=c*(1.033-r*.34)+vec3(.001,.003,.005)*(1.-smoothstep(.0,.16,lum));
  }
  if(moonlit)c=nightLight(c,z);
  if(bank.w>0.)c=sandstorm(c,z);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy+seed,vec2(.06711,.005837))));
  gl_FragColor.rgb+=(noise-.5)*.008;
 }`})
 pass.add(new T.Mesh(new T.PlaneGeometry(2,2),mat))
 const lamps=stormLamps(pass,depth),beams=headlights(pass,depth,uniforms.sandField.value)
 return (scene,cam,motion,t,storm,subject,fast,sim,driver,fleet,markers)=>{
  uniforms.fastLens.value=fast
  const bank=uniforms.bank.value
  if(storm)bank.set(storm.age,storm.direction*cam.aspect,subject,storm.strength)
  else bank.w=0
  const {width,height}=renderer.domElement
  const samples=fast||width*height>3600000?0:min(2,renderer.capabilities?.maxSamples||0)
  if(buffer.samples!==samples){buffer.dispose();buffer.samples=samples}
  buffer.setSize(width,height)
  uniforms.px.value.set(1/width,1/height);uniforms.focal.value=.5*height*cam.projectionMatrix.elements[5]
  uniforms.motion.value=motion;uniforms.seed.value=t%13
  renderer.setRenderTarget(buffer);renderer.render(scene,cam)
  prepareNight(uniforms,cam,sim,markers)
  const lighting=sim.night?{direction:storm?.direction||1,age:sim.t,strength:.68+.32*(storm?.strength||0)}:storm
  beams(cam,lighting,sim,fleet,width,height)
  lamps(cam,lighting,sim,driver,fleet,width,height)
  renderer.setRenderTarget(null);renderer.render(pass,camera)
 }
}
import {trail} from "./roost.js"
export function world(node,renderer,workshop=null){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(63,1,.14,1500),skybox=sky(scene),terrain=ground(scene),items=salvage(scene),sand=trail(scene),burn=fires(scene)
 const gusts=workshop?null:wind(scene,sand.cloud),crowd=camps(scene),lob=ambush(scene),waves=ocean(scene),splash=spray(scene),sheets=curl(scene)
 scene.fog=new T.FogExp2(0xffd6a5,.00345)
 let sun=new T.DirectionalLight(0xffe8c7,3.2);scene.add(sun,sun.target,new T.HemisphereLight(0xe7f3ff,0xe1a878,1.25))
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135});sun.shadow.normalBias=.014;sun.shadow.bias=-.00011
 node.replaceChildren(renderer.domElement)
 let shadow=texture(64,c=>{let g=c.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.55,'#ffffffb0');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,64,64)})
 // One batched contact pass for the whole grid. The broad chassis shadow
 // alone can leave the outside wheels looking airborne when cornering.
 const patches=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),
  new T.MeshBasicMaterial({map:shadow,color:0x27140b,transparent:true,depthWrite:false,opacity:.74}),40)
 const patch=new T.Object3D()
 patches.frustumCulled=false
 patches.instanceMatrix.setUsage(T.DynamicDrawUsage)
 patches.renderOrder=-1
 scene.add(patches)
 const expose=lens(renderer),action=combat(scene)
 let fleet=[],kick=0,tilt=0,heading=0,scale=1
 const budget=frameBudget()
 const handheld=!!globalThis.matchMedia?.('(pointer: coarse)').matches
 const normalShadow=handheld?1024:2048
 sun.shadow.mapSize.setScalar(normalShadow)
 // Slot zero in the pool is always the local driver, including guests.
 const crews=[]
 let ultraMode=false,bay
 function reset(sim,idx=0,ultra=false){
  scale=1;budget.reset()
  if(ultra!==ultraMode){
   ultraMode=ultra
   sun.shadow.mapSize.setScalar(min(renderer.capabilities.maxTextureSize,ultra?4096:normalShadow))
   sun.shadow.map?.dispose();sun.shadow.map=null
  }
  for(const crew of crews){crew.bay.detach();crew.steam.detach()}
  for(let v of fleet){scene.remove(v.group,v.shade);v.shade.geometry.dispose();v.shade.material.dispose();v.dispose?.()}
  action.reset();sand.clear();heading=tilt=kick=0
  fleet=sim.list.map(a=>{
   let v=vehicle(a.model,a.i===idx,a.i===idx?a.shockColor:null,sim.series||0,!!workshop&&a.i===idx);v.shade=new T.Mesh(new T.PlaneGeometry(3.8,5.85,5,8).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x472116,map:shadow,depthWrite:false,transparent:true}))
   scene.add(v.group,v.shade);return v
  })
  if(sim.service){
   let next=1
   for(const a of sim.list){
    const job=sim.services?.[a.i]??(a.i===idx?sim.service:null)
    if(!job)continue
    const v=fleet[a.i],slot=a.i===idx?0:next++
    const crew=crews[slot]??={bay:raceBot(slot?remoteBot:undefined),steam:vents()}
    crew.bay.attach(v.group,sim.series,a.model)
    crew.steam.attach(v.group,sim.series,a.model)
    v.crew=crew
   }
   bay=crews[0].bay
  }
 }
 let aim=new V(),pt=new V()
 function draw(sim,p,dt,mode,orbit=null){
  const w=innerWidth,h=innerHeight
  const bound=min(3840/w,2160/h,(renderer.capabilities.maxTextureSize||4096)/max(w,h))
  let res=ultraMode||orbit?.capture?bound:min(max(1,devicePixelRatio),bound,handheld?Math.sqrt(1300000/(w*h)):Infinity)*scale
  if(renderer.domElement.width!==Math.floor(w*res)||renderer.domElement.height!==Math.floor(h*res)){renderer.setDrawingBufferSize(w,h,res)}
  const beach=!!sim.beach
  skybox.material.uniforms.beach.value=+beach
  scene.fog.color.setHex(beach?0xd4e6eb:0xffd6a5)
  terrain(p.s,p.x,beach,sim.t)
  if(!workshop){gusts(p.s,sim.t,beach);items(sim,p,dt);crowd(p.s,beach,sim);lob(sim,p,dt)}
  const markers=burn(sim,p,dt)
  const y=p.y,s=p.s,x=p.x
  sun.position.set(x+42,y+29,-s-33);sun.target.position.set(x,y,-s)
  action.step(sim,p,fleet,dt)
  patches.count=0
  for(let a of sim.list){
   let v=fleet[a.i];v.group.visible=v.shade.visible=!a.out&&abs(a.s-s)<290&&abs(a.x-x)<290&&(!a.done||a===p)
   if(a.reboot||a.out){v.group.visible=v.shade.visible=false;action.tumble(a,v,dt);continue}
   if(!v.group.visible)continue
   v.update(a,dt,sim.t)
   if(v.crew){
    const job=sim.services?.[a.i]??sim.service
    const near=a===p||((a.x-x)**2+(a.s-s)**2<42*42)
    v.crew.bay.update(job,a,near)
    v.crew.steam.update(job,a,a===p&&!orbit&&mode===0&&job.active)
   }
   let g=height(a.x,a.s)
   const attr=v.shade.geometry.attributes.position,sy=sin(a.yaw),cy=cos(a.yaw)
   for(let j=0;j<attr.count;j++){
    const dx=attr.getX(j),dz=attr.getZ(j)
    attr.setY(j,height(a.x+dx*cy-dz*sy,a.s-dx*sy-dz*cy)-g)
   }
   attr.needsUpdate=true
   v.shade.position.set(a.x,g+.048,-a.s);v.shade.rotation.y=-a.yaw;v.shade.material.opacity=.73/(1+max(0,a.y-g)*2.5)
   if(abs(a.s-s)<50)for(const t of v.tires){
    const c=t.contact
    if(!c||c.gap>.22)continue
    // Collapse the patch as the wheel unloads. The directional shadow
    // continues across the sand even when all four wheels are in flight.
    const size=Math.sqrt(1-c.gap/.22)*(.86+.14*min(c.load,1.6))
    patch.position.set(c.x,c.y+.035,-c.s)
    const pitch=Math.atan2(height(c.x,c.s+.38)-height(c.x,c.s-.38),.76)
    const roll=Math.atan2(height(c.x+.27,c.s)-height(c.x-.27,c.s),.54)
    patch.rotation.set(pitch,-a.yaw-(t.z<0?a.steer*.37:0),roll,'XZY')
    patch.scale.set(.69*size,1,.91*size)
    patch.updateMatrix()
    patches.setMatrixAt(patches.count++,patch.matrix)
   }
   if(abs(a.s-s)<130&&abs(a.x-x)<130&&(!beach||a.x-path(a.s)<swash(a.s,sim.t)))sand.emit(a,dt,abs(a.s-s)<24,v.tires,a===p)
  }
  const tracks=beach?wetWheels(sim,p,fleet):[]
  waves(p.s,sim.t,beach,tracks)
  sheets(tracks,sim.t)
  splash(sim,p,dt,beach,tracks)
  patches.instanceMatrix.needsUpdate=true
  sand.update(dt,h*res*.89)
  const damp=1-Math.exp(-dt*7)
  heading+=(p.yaw*.78+Math.atan2(p.vx,Math.max(p.v,4))*.13-heading)*(1-Math.exp(-dt*11))
  const fast=clamp((p.v-10)/55,0,1)
  kick+=(p.boost-kick)*damp
  const d=mode===1?13.1:mode===4?7.35+.49*fast+.4*kick:10.36+.48*fast+.29*kick,up=mode===1?6.07:mode===4?2.83+.25*fast:3.98+.32*fast
  const rumble=.091*action.shake+.049*p.hit+.034*p.land
  if(orbit&&!orbit.live){
   const angle=orbit.angle-p.yaw,dist=orbit.dist*Math.cos(orbit.elev)
   const cx=x+dist*sin(angle),cs=s-dist*cos(angle)
   cam.position.set(cx,max(y+1.05+orbit.dist*sin(orbit.elev),height(cx,cs)+.22),-cs)
   if(orbit.crew&&sim.services[p.i].active)aim.set(x+Math.sin(p.yaw)*1.24,y+1.27,-s-Math.cos(p.yaw)*1.24)
   else aim.set(x,y+1.03,-s)
  }else if(mode===2){
   cam.position.set(x+8.93,y+1.33,-s+3.2+2.8*sin(sim.t*1.12))
   cam.position.y=max(cam.position.y,height(cam.position.x,-cam.position.z)+.32)
   aim.set(x,y+1.03,-s+.55)
  }else if(mode===3){
   const t=clamp(sim.t/5.8,0,1)
   const side=12+sin(PI*t)*4
   cam.position.set(x-side,max(height(x-side,s+18-35*t)+1.5,y+1.45),-s-18+35*t)
   aim.set(x,y+1.02,-s-.47)
  }else{
   const cx=x-d*sin(heading),cs=s-d*cos(heading)
   // Keep the line from the chase camera to the body above dune crests.
   // Raising just the camera endpoint leaves the car hidden on a downslope.
   let camY=max(y+up+.16*kick,height(cx,cs)+1.34)
   for(let k=2;k<6;k++){
    const f=k/6,crest=height(x+f*(cx-x),s+f*(cs-s))
    camY=max(camY,y+1+(crest+.48-y-1)/f)
   }
   cam.position.set(cx,camY,-cs)
   const rise=height(x+sin(heading)*14,s+14*cos(heading))-height(x,s)
   tilt+=(clamp(rise*.52,-1.12,1.07)-tilt)*damp
   aim.set(x+sin(heading)*11,y+1.28+tilt-max(0,camY-y-up-.16*kick)*11/d,-s-11*cos(heading))
  }
  // Rotate around the sprung body while driving. Match chase position
  // and aim on entry and exit, including the selected follow distance.
  if(orbit?.live){
   const k=orbit.mix,angle=orbit.angle-heading-(p.yaw-heading)*k
   const radius=d+(orbit.dist*cos(orbit.elev)-d)*k
   const cx=x+radius*sin(angle),cs=s-radius*cos(angle)
   let cy=cam.position.y+(y+1.05+orbit.dist*sin(orbit.elev)-cam.position.y)*k
   for(let j=2;j<=6;j++){
    const f=j/6
    cy=max(cy,y+1+(height(x+f*(cx-x),s+f*(cs-s))+.4-y-1)/f)
   }
   cam.position.set(cx,cy,-cs)
   aim.lerp(pt.set(x,y+1.02,-s),k)
  }
  if(!orbit)action.follow(p,cam,aim)
  if(!orbit)cam.position.y+=rumble*(random()-.5)*4
  cam.fov=orbit&&!orbit.live?34:mode===3?23:mode===2?40:(mode===1?64:mode===4?54:58)+fast*8.5+kick*5.5
  if(orbit?.live)cam.fov+=(36-cam.fov)*orbit.mix
  if(!orbit&&mode===0&&sim.service?.active&&!p.out&&!p.done&&!p.reboot)bay.view(cam,aim,w/h,sim.service.elapsed)
  if(workshop){cam.aspect=w/h;workshop.view(cam,aim,fleet[0].group,dt)}
  cam.aspect=w/h;cam.updateProjectionMatrix();cam.lookAt(aim);if(!orbit&&!workshop)cam.rotateZ(-p.steer*.022);skybox.position.copy(cam.position)
  action.update(dt,cam)
  // On phones keep the full car geometry but skip the depth/lens pass
  // during normal races. Photos and explicit Ultra still use the full lens.
  const storm=!workshop&&dustStorm(sim)
  const lightPass=(!orbit||orbit.live)&&!ultraMode&&(handheld||scale<=.72)
  if(storm||sim.night||!lightPass){
   const distance=Math.hypot(cam.position.x-x,cam.position.y-y-.96,cam.position.z+s)
   expose(scene,cam,orbit||mode===2||mode===3?0:fast*fast*.009+kick*.024,sim.t,storm,distance,lightPass,sim,p,fleet,markers)
  }
  else renderer.render(scene,cam)
  if(!ultraMode&&(!orbit||orbit.live))scale=budget.sample(dt)
 }
 return {quality:true,canvas:renderer.domElement,reset,replay(){heading=tilt=kick=0;action.reset();sand.clear()},draw,project(a){pt.set(a.x,a.y+3,-a.s).project(cam);return pt.z<1&&pt.z>0?[(pt.x+1)*innerWidth/2,(1-pt.y)*innerHeight/2]:null}}
}
export function createWorld(node){
 let canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{antialias:false,alpha:false})
 if(!gl)return null
 return world(node,new T.WebGLRenderer({canvas,context:gl,antialias:false,alpha:false}))
}
