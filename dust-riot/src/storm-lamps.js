import {rallyMount} from './rail.js'
import * as T from 'three'

// Centres of the two rear lenses in each sprung shell's local coordinates.
const anchors=[[.72,1.17,1.775],[.737,1.077,1.993],[.851,1.063,1.954],[.63,1.075,1.952]]
const ev=[.69,1.258,2.055],atlas=[.68,1.012,1.961]
export function lampAnchor(series,model){
 if(series===3){
  if(model===1||model===4)return ev
  if(model===2)return atlas
 }
 return anchors[series]||anchors[0]
}

// Draw all the hot cores and scattered red light in one transparent batch
// over the dust pass. Check both the source and each halo pixel for blockers.
export function stormLamps(pass,depth){
 const g=new T.InstancedBufferGeometry(),plane=new T.PlaneGeometry(2,2)
 g.setIndex(plane.index);g.setAttribute('position',plane.attributes.position)
 const centers=new T.InstancedBufferAttribute(new Float32Array(40*4),4).setUsage(T.DynamicDrawUsage)
 const shapes=new T.InstancedBufferAttribute(new Float32Array(40*4),4).setUsage(T.DynamicDrawUsage)
 g.setAttribute('lamp',centers);g.setAttribute('styleData',shapes)
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,depthTest:false,
  uniforms:{surface:{value:depth}},
  vertexShader:`
   attribute vec4 lamp,styleData;
   varying vec2 local;
   varying vec4 source,style;
   void main(){
    source=lamp;style=styleData;
    local=position.xy;
    gl_Position=vec4(lamp.xy+local*style.xy,0.,1.);
   }`,
  fragmentShader:`
   uniform sampler2D surface;
   varying vec2 local;
   varying vec4 source,style;
   float eyeDepth(vec2 ndc){
    return 210./(1500.-1499.86*texture2D(surface,ndc*.5+.5).r);
   }
   void main(){
    float visibility=smoothstep(-.24,-.06,eyeDepth(source.xy)-source.z);
    visibility*=smoothstep(-.62,-.10,eyeDepth(source.xy+local*style.xy)-source.z);
    float r=length(local);
    float lampDist=length(local*vec2(1.,style.z));
    float core=1.-smoothstep(.070,.136,lampDist);
    float heat=1.-smoothstep(.005,.068,lampDist);
    float bloom=.72*exp(-r*r*14.)+.29*exp(-r*r*3.9);
    float glint=.22*exp(-abs(local.y)*37.-abs(local.x)*3.);
    float alpha=clamp((bloom+glint)*style.w+core,0.,1.)*source.w*visibility;
    vec3 red=mix(vec3(.94,.0007,.0003),vec3(1.,.008,.002),core);
    vec3 bulb=red+heat*vec3(0.,.23,.091);
    if(style.z<0.)bulb=mix(vec3(1.,.26,.018),vec3(1.,.92,.64),core);
    gl_FragColor=vec4(bulb,alpha);
    #include <colorspace_fragment>
   }`
 })
 const lights=new T.Mesh(g,material)
 lights.frustumCulled=false;lights.name='Storm tail lamps';lights.visible=false
 pass.add(lights)
 const pos=new T.Vector3(),eye=new T.Vector3(),inverse=new T.Matrix4()
 return (cam,storm,sim,subject,fleet,w,h)=>{
  lights.visible=false
  if(!storm||storm.strength<=0)return
  let n=0
  const focal=.5*h*cam.projectionMatrix.elements[5]
  for(const a of sim.list){
   const car=fleet[a.i]
   if((a===subject&&!sim.night)||!car?.group.visible||a.out||a.reboot||a.done)continue
   const shell=car.shell
   eye.copy(cam.position).applyMatrix4(inverse.copy(shell.matrixWorld).invert())
   if(sim.night&&eye.z< -2.35){
    const face=T.MathUtils.smoothstep(-eye.z/eye.length(),.33,.84)
    if(!face)continue
    const [h0,z0]=rallyMount(sim.series,a.model)
    for(const x of [-.366,-.122,.122,.366]){
     pos.set(x,h0+(Math.abs(x)<.2?.033:0),z0-.034).applyMatrix4(shell.matrixWorld).applyMatrix4(cam.matrixWorldInverse)
     const d=-pos.z
     if(d<.5||d>42)continue
     pos.applyMatrix4(cam.projectionMatrix)
     if(Math.abs(pos.x)>1||Math.abs(pos.y)>1)continue
     const radius=.58*focal/d
     centers.setXYZW(n,pos.x,pos.y,d,face*(1-T.MathUtils.smoothstep(d,18,42)))
     shapes.setXYZW(n++,2*radius/w,2*radius/h,-1,.38)
    }
    continue
   }
   const facing=T.MathUtils.smoothstep(eye.z/Math.max(.01,eye.length()),.21,.76)
   if(facing<=0||eye.z<2.1)continue
   const [x,y,z]=lampAnchor(sim.series,a.model)
   for(const side of [-1,1]){
    pos.set(side*x,y,z).applyMatrix4(shell.matrixWorld).applyMatrix4(cam.matrixWorldInverse)
    const distance=-pos.z
    if(distance<1||distance>66)continue
    pos.applyMatrix4(cam.projectionMatrix)
    if(Math.abs(pos.x)>1||Math.abs(pos.y)>1)continue
    const gain=(a===subject?.80:1)*facing*(1-T.MathUtils.smoothstep(distance,26,66))*Math.min(1,storm.strength*1.35)
    const radius=Math.max(10,(a===subject?.63:.98)*focal/distance)
    centers.setXYZW(n,pos.x,pos.y,distance,gain)
    shapes.setXYZW(n++,2*radius/w,2*radius/h,sim.series===1?.78:1.06,.53+.47*storm.strength)
   }
  }
  g.instanceCount=n
  lights.visible=n>0
  if(n)centers.needsUpdate=shapes.needsUpdate=true
 }
}
