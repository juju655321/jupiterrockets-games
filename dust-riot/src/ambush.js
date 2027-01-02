import * as T from 'three'
import {height} from './physics.js'
import {throwPath} from './attack-path.js'

const {cos,sin,PI,max,min}=Math
const duration=1.35,radius=2.6

// The ring follows the actual ground slope, including the crest of a jump.
function target(group){
 const geo=new T.PlaneGeometry(2*radius,2*radius,14,14)
 const pos=geo.attributes.position
 geo.rotateX(-PI/2)
 const clock={value:0}
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
  uniforms:{age:clock},
  vertexShader:`
   varying vec2 q;
   void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,
  fragmentShader:`
   uniform float age;
   varying vec2 q;
   void main(){
    float d=length(q);
    if(d>1.)discard;
    float pulse=.5+.5*cos(19.*age);
    float rim=smoothstep(.87,.925,d);
    float fizz=sin(q.x*27.+q.y*19.)*.06+sin(q.y*36.+sin(q.x*15.))*.07;
    if(age<1.35){
     float ticks=step(.39,fract(atan(q.y,q.x)*2.546+age*.43));
     float countdown=1.-smoothstep(.021,.056,abs(d-(1.-age/1.35)));
     float light=max(countdown,rim*ticks);
     gl_FragColor=vec4(mix(vec3(1.,.031,.002),vec3(1.,.73,.095),light),max(.16+.19*pulse,max(rim,countdown)));
    }else{
     float burn=age-1.35;
     float edge=d+fizz;
     float flame=smoothstep(.34,.71,edge)*(.67+.33*sin(22.*burn+q.x*13.));
     gl_FragColor=vec4(mix(vec3(.055,.016,.004),vec3(1.,.17,.002),flame),
       (1.-smoothstep(.72,1.,edge))*(1.-smoothstep(2.5,3.,burn))*.82);
    }
    #include <colorspace_fragment>
   }`
 })
 const marker=new T.Mesh(geo,mat)
 marker.renderOrder=2;group.add(marker)
 let lastX,lastZ,lastY
 return {marker,update({tx,ty,tz,age}){
  marker.visible=true
  if(tx!==lastX||tz!==lastZ||ty!==lastY){
   marker.position.set(tx,ty,tz)
   for(let i=0;i<pos.count;i++)pos.setY(i,height(tx+pos.getX(i),-tz-pos.getZ(i))-ty+.09)
   pos.needsUpdate=true;geo.computeBoundingSphere()
   lastX=tx;lastZ=tz;lastY=ty
  }
  clock.value=age
 }}
}

function bottle(group){
 const profile=[[0,-.29],[.116,-.29],[.139,-.254],[.139,-.186],[.139,.016],[.139,.072],[.055,.135],[.055,.283],[.067,.3],[.034,.321],[.028,.416],[0,.42]]
 const geo=new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),12)
 const colors=[]
 for(let i=0;i<geo.attributes.position.count;i++){
  const v=i%profile.length
  const c=new T.Color(v>=9?0xffaa34:v===4||v===3?0xffc459:v===8?0xd59143:0x31523a)
  colors.push(c.r,c.g,c.b)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const obj=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.21,metalness:.26}))
 group.add(obj);return obj
}

function plumes(group){
 const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2))
 const attr=name=>{
  const a=new T.InstancedBufferAttribute(new Float32Array(4*192),4).setUsage(T.DynamicDrawUsage)
  geo.setAttribute(name,a);return a
 }
 const xyz=attr('place'),fx=attr('fx')
 const bytes=new Uint8Array(128*128)
 let state=12
 for(let i=0;i<bytes.length;i++)bytes[i]=(state=(Math.imul(state,1664525)+1013904223)>>>0)>>>24
 const tex=new T.DataTexture(bytes,128,128,T.RedFormat)
 tex.generateMipmaps=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true
 const mat=new T.ShaderMaterial({
  uniforms:{tile:{value:tex}},transparent:true,depthWrite:false,
  vertexShader:`
   attribute vec4 place,fx;
   varying vec2 q;
   varying vec4 data;
   void main(){
    vec4 eye=viewMatrix*vec4(place.xyz,1.);
    q=position.xy;data=fx;
    data.w*=smoothstep(.65,2.6,-eye.z);
    eye.xy+=place.w*q*vec2(1.,fx.x>1.5?1.67:1.);
    gl_Position=projectionMatrix*eye;
   }`,
  fragmentShader:`
   uniform sampler2D tile;
   varying vec2 q;
   varying vec4 data;
   void main(){
    if(dot(q,q)>1.)discard;
    vec2 p=q*vec2(.029,.017)+vec2(data.y,data.y-data.z*.085);
    float curl=texture2D(tile,p).r-.5;
    float rough=texture2D(tile,p*3.7+curl*.011).r-.5;
    float noise=.47*curl+.26*rough+.115*(texture2D(tile,p*11.).r-.5);
    float r=length(q);
    if(data.x<.5){
     float shade=.44+.22*q.y+.3*noise;
     gl_FragColor=vec4(mix(vec3(.008,.007,.009),vec3(.27,.196,.143),shade*shade),
       data.w*(1.-smoothstep(.21,.91,r+noise)));
    }else{
     float edge=r+noise;
     if(data.x>1.5)edge+=.30*q.y+abs(q.x)*.32+curl*q.y*.2;
     vec3 color=mix(vec3(1.,.055,.001),vec3(1.,.55,.019),1.-smoothstep(.08,.72,edge));
     color=mix(color,vec3(1.,.99,.71),1.-smoothstep(.07,.42,edge));
     gl_FragColor=vec4(color,data.w*max(.28*(1.-r),1.-smoothstep(.33,.85,edge))*(1.-smoothstep(.75,1.,r)));
    }
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.Mesh(geo,mat)
 mesh.renderOrder=5;mesh.frustumCulled=false;group.add(mesh)
 let count=0
 return {add(x,y,z,r,kind,seed,time,alpha){
  if(count>=192||alpha<=0)return
  xyz.setXYZW(count,x,y,z,r);fx.setXYZW(count++,kind,seed,time,alpha)
 },flush(){
  mesh.visible=count>0;geo.instanceCount=count
  if(count)xyz.needsUpdate=fx.needsUpdate=true
  count=0
 }}
}

// Seek directly from host time so a late snapshot starts midway through
// the same throw or burning pool rather than replaying the release.
export function ambush(scene){
 const group=new T.Group(),slots=[]
 group.name='Roadside ambush';group.visible=false;scene.add(group)
 let effects
 return (sim,p,dt)=>{
  group.visible=false
  if(!sim.throws?.length)return
  let n=0
  for(const event of sim.throws){
   if(n>=3||event.s-p.s>150||event.s-p.s< -34)continue
   const arc=throwPath(sim,event)
   if(arc.age<0||arc.age>=duration+3)continue
   group.visible=true
   effects??=plumes(group)
   const slot=slots[n]??={ring:target(group),object:bottle(group)}
   n++;slot.ring.update(arc)
   const {x,y,z,tx,ty,tz,age}=arc,fire=age-duration
   const obj=slot.object
   obj.visible=fire<0
   if(fire<0){
    obj.position.set(x,y,z);obj.rotation.set(age*5.2,event.id*.52,age*6.17)
    // Place the brightest wick at the neck of the spinning bottle.
    const wick=obj.localToWorld(new T.Vector3(0,.403,0))
    for(let i=11;i>0;i--){
     const delay=i*.028
     if(delay>age)continue
     const last=throwPath(sim,{...event,at:event.at+delay})
     effects.add(last.x,last.y+delay*1.47,last.z,.13+.034*i,0,i*.22,age,.53*(1-i/12))
     effects.add(last.x,last.y+delay,last.z,.39-i*.021,1,i*.11,age,1-i/12)
    }
    effects.add(wick.x,wick.y+.124,wick.z,.39,2,event.id,age,1)
    effects.add(x,y,z,.89,1,.13,age,.24)
   }else{
    const strength=min(1,(3-fire)*2.4)
    for(let i=0;i<12;i++){
     const h=(fire*.69+i/12)%1
     if(h>fire*.69)continue
     effects.add(tx+h*h*2.1+sin(43*i)*.75,ty+.51+5.6*h,tz+cos(11*i)*.72,1.12+h*1.39,0,i*.37,fire,.75*(1-h)*strength)
    }
    for(let i=0;i<15;i++){
     const a=i*2.4,r=Math.sqrt(i/15)*2.33
     const u=tx+r*sin(a),v=tz+r*cos(a)
     const f=(1.31-r*.22+.16*sin(i+18*fire)+.13*sin(i*13+7*fire))*strength
     effects.add(u,height(u,-v)+f*.58,v,f,2,i*.31,fire,.99)
    }
    for(let i=0;i<20;i++){
     const h=(fire+i*.05)%1,a=i*2.4
     if(h>fire)continue
     effects.add(tx+sin(a)*(1+h)+h,ty+.37+h*2.79,tz+cos(a)*(1+h),.043,1,i,fire,(1-h)*strength)
    }
    if(fire<.32)effects.add(tx,ty+.68,tz,1.62+fire*6,1,0,fire,1-fire/.32)
   }
  }
  for(let i=n;i<slots.length;i++)slots[i].ring.marker.visible=slots[i].object.visible=false
  effects?.flush()
 }
}
