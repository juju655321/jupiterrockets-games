import * as T from 'three'
import {height} from './physics.js'

// Horizontal offset, height and forward position on the sprung body.
const front=[[.64,.952,-1.827],[.737,1.069,-2.033],[.612,.881,-1.987],[.523,.99,-2.12]]
const low=[.64,.832,-1.827],electric=[.665,1.113,-2.12],atlas=[.53,.924,-2.118]
export function headlamp(series,j){
 if(series===0&&(j===1||j===3))return low
 if(series===3)return j===2?atlas:j===1||j===4?electric:front[3]
 return front[series]||front[0]
}

// Cap the useful reach as a ridge crosses the beam axis. Let the upper
// half of the cone keep travelling when only its lower edge meets sand.
export function beamReach(origin,axis,ground=height){
 let prev=origin.y-ground(origin.x,-origin.z)
 for(let i=1;i<=16;i++){
  const clearance=origin.y+axis.y*i+.055*i-ground(origin.x+axis.x*i,-origin.z-axis.z*i)
  if(clearance<0)return Math.min(16,i+1+Math.max(0,prev)/(Math.max(0,prev)-clearance))
  prev=clearance
 }
 return 16
}

// Draw only the back faces of the volume. Each fragment integrates light
// between the camera and the nearest opaque surface in the scene depth pass.
export function headlights(pass,depth,field){
 const geo=new T.InstancedBufferGeometry()
 const bounds=new T.CylinderGeometry(1,1,1,12,1,false)
 geo.setIndex(bounds.index);geo.setAttribute('position',bounds.attributes.position)
 const channels=()=>new T.InstancedBufferAttribute(new Float32Array(20*4),4).setUsage(T.DynamicDrawUsage)
 const start=channels(),direction=channels()
 geo.setAttribute('origin',start);geo.setAttribute('beam',direction)
 const uniforms={surface:{value:depth},noiseMap:{value:field},project:{value:new T.Matrix4()},scale:{value:new T.Vector2()},wind:{value:0}}
 const material=new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,depthTest:false,side:T.BackSide,
  vertexShader:`
   uniform mat4 project;
   attribute vec4 origin,beam;
   varying vec4 lamp,axis;
   varying vec3 viewPoint;
   void main(){
    lamp=origin;axis=beam;
    vec3 side=normalize(cross(beam.xyz,vec3(0.,1.,0.)));
    vec3 up=cross(side,beam.xyz);
    float s=mix(-.48,beam.w+.25,position.y+.5);
    viewPoint=origin.xyz+beam.xyz*s+(.52+.175*s)*(side*position.x+up*position.z);
    gl_Position=project*vec4(viewPoint,1.);
   }`,
  fragmentShader:`
   uniform sampler2D surface,noiseMap;
   uniform vec2 scale;
   uniform float wind;
   varying vec4 lamp,axis;
   varying vec3 viewPoint;
   void main(){
    vec2 uv=gl_FragCoord.xy*scale;
    vec3 ray=normalize(viewPoint);
    float stopAt=210./(1500.-1499.86*texture2D(surface,uv).r)/(-ray.z);
    float cosA=dot(ray,axis.xyz);
    float along=dot(lamp.xyz,axis.xyz);
    float toward=dot(lamp.xyz,ray);
    float crossA=max(.0001,1.-cosA*cosA);
    // Closest point on the optical axis, limited to the beam segment.
    float peak=clamp((cosA*toward-along)/crossA,0.,axis.w);
    float mid=toward+peak*cosA;
    float span=min(axis.w,(.25+.17*peak)/sqrt(crossA));
    float lo=max(0.,mid-span),hi=min(stopAt,mid+span);
    float integral=0.;
    if(hi>lo){
     for(int i=0;i<7;i++){
      float t=mix(lo,hi,(float(i)+.5)/7.);
      vec3 v=ray*t-lamp.xyz;
      float s=dot(v,axis.xyz);
      vec3 delta=v-s*axis.xyz;
      float width=.132+.111*max(s,0.);
      float d2=dot(delta,delta)/(width*width);
      float edge=smoothstep(-.04,.15,s)*(1.-smoothstep(axis.w*.49,axis.w,s));
      integral+=edge*(exp(-d2*2.7)+.18*exp(-d2*.82))/(width*(1.+.19*max(0.,s)));
     }
     integral*=min(.42,(hi-lo)/7.);
    }
    // Light on the surface itself and scattering close to the lens.
    vec3 hit=stopAt*ray-lamp.xyz;
    float s=dot(hit,axis.xyz);
    vec3 off=hit-s*axis.xyz;
    float spill=exp(-dot(off,off)/pow(.17+.137*max(s,0.),2.))*smoothstep(.08,.4,s)*(1.-smoothstep(4.,axis.w,s));
    float face=smoothstep(-.12,.86,-cosA);
    vec3 miss=ray*toward-lamp.xyz;
    float r=length(miss);
    float hot=face*smoothstep(-.10,.02,stopAt-toward)*(1.-smoothstep(.075,.153,r)+.72*exp(-r*r*16.));
    float noise=texture2D(noiseMap,uv*vec2(1.4,1.)-vec2(wind*.38,.06*wind)).r;
    float mist=integral*(.62+.47*noise)*(.64+.43*face);
    float a=lamp.w*(1.-exp(-mist-1.32*spill-4.*hot));
    gl_FragColor=vec4(mix(vec3(1.,.867,.59),vec3(1.,1.,.965),clamp(hot+mist*.56,0.,1.)),a);
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.Mesh(geo,material)
 mesh.name='Headlight shafts';mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=1
 pass.add(mesh)
 const pos=new T.Vector3(),dir=new T.Vector3()
 return (cam,storm,sim,fleet,w,h)=>{
  mesh.visible=false
  if(!storm||storm.strength<=0)return
  uniforms.project.value.copy(cam.projectionMatrix)
  uniforms.scale.value.set(1/w,1/h)
  uniforms.wind.value=storm.direction*storm.age
  let count=0
  for(const a of sim.list){
   const car=fleet[a.i]
   if(!car?.group.visible||a.out||a.reboot||a.done)continue
   const matrix=car.shell.matrixWorld
   const [x,y,z]=headlamp(sim.series,a.model)
   for(const side of [-1,1]){
    pos.set(x*side,y,z).applyMatrix4(matrix)
    const range=cam.position.distanceTo(pos)
    if(range>47)continue
    dir.set(side*.116,-.077,-1).transformDirection(matrix)
    const length=beamReach(pos,dir)
    pos.applyMatrix4(cam.matrixWorldInverse)
    dir.transformDirection(cam.matrixWorldInverse)
    if(pos.z>1&&pos.z+length*dir.z>3)continue
    const gain=(1-T.MathUtils.smoothstep(range,12,47))*Math.sqrt(storm.strength)
    start.setXYZW(count,pos.x,pos.y,pos.z,gain)
    direction.setXYZW(count++,dir.x,dir.y,dir.z,length)
   }
  }
  geo.instanceCount=count;mesh.visible=count>0
  if(count)start.needsUpdate=direction.needsUpdate=true
 }
}
