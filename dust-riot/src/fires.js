import {nightMarkers} from './night.js'
import * as T from 'three'
import {path,width,height,LENGTH} from './physics.js'

// Rolled edges, two strengthening beads and a recessed bed of coals.
// Round the cores independently of the fire, so orbiting reveals the rims.
function steel(uniforms){
 const rings=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]]
 for(const h of [.36,.72])rings.push([.342,h-.047],[.368,h-.019],[.368,h+.009],[.342,h+.037])
 rings.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966])
 const g=new T.LatheGeometry(rings.map(r=>new T.Vector2(...r)),32)
 const mat=new T.ShaderMaterial({
  uniforms,
  vertexShader:`
   varying vec3 N,P; varying vec2 v; varying float seed;
   void main(){
    vec4 p=instanceMatrix*vec4(position,1.);
    N=mat3(instanceMatrix)*normal;
    P=p.xyz;
    seed=instanceMatrix[3].x;
    v=vec2(uv.x,position.y);
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`
   uniform sampler2D noiseMap;
   uniform float clock;
   varying vec3 N,P; varying vec2 v; varying float seed;
   void main(){
    vec2 uv=vec2(v.x*2.,v.y)+seed;
    vec3 G=texture2D(noiseMap,uv*.5).rgb;
    float f=G.x+.28*G.y+.16*G.z;
    float scorch=smoothstep(.65,1.03,v.y+.23*(G.x-.5));
    vec3 rust=mix(vec3(.063,.025,.011),vec3(.32,.098,.024),G.x);
    vec3 enamel=mix(vec3(.21,.027,.009),vec3(.054,.062,.07),step(.0,sin(seed*17.)));
    float band=1.-smoothstep(.092,.105,abs(v.y-.54));
    float stripe=smoothstep(.45,.51,fract(12.*v.x+v.y*2.86));
    enamel=mix(enamel,mix(vec3(.018,.014,.012),vec3(.74,.32,.046),stripe),band);
    vec3 albedo=mix(rust,enamel,smoothstep(.48,.62,f));
    vec3 n=normalize(N+(G.yzx-.5)*.21);
    vec3 L=normalize(vec3(42.,29.,-33.));
    float glint=pow(max(0.,dot(n,normalize(normalize(cameraPosition-P)+L))),20.);
    vec3 col=albedo*(.37+.94*max(dot(n,L),0.))+.51*glint;
    col*=mix(.55,1.37,G.y)*(.28+.72*smoothstep(-.11,.28,v.y))*(1.-.85*scorch);
    // Hot punctures just below the rim, and reflected fire in both beads.
    vec2 hole=vec2(fract(v.x*14.)-.5,(v.y-.902)*6.5);
    float glow=1.-smoothstep(.104,.17,length(hole));
    float light=.89+.14*sin(clock*17.+seed)+.11*sin(clock*25.+seed*17.);
    col+=vec3(1.,.191,.012)*light*(glow*2.1+pow(max(0.,n.y),3.)*.31+.19*pow(max(v.y,0.),6.));
    gl_FragColor=vec4(mix(col,vec3(.99,.68,.39),smoothstep(49.,210.,distance(cameraPosition,P))),1.);
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.InstancedMesh(g,mat,48)
 mesh.castShadow=true
 return mesh
}

// A single fixed-size stream draws turbulence, flames, smoke and hot cinders.
// Wind and buoyancy act in world space while the billboards face the camera.
function plume(uniforms){
 const g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
 const N=48*29
 g.setAttribute('source',new T.InstancedBufferAttribute(new Float32Array(N*4),4))
 g.setAttribute('kind',new T.InstancedBufferAttribute(new Float32Array(N),1))
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms,
  vertexShader:`
   attribute vec4 source;
   attribute float kind;
   uniform float clock;
   varying vec2 v;
   varying vec4 data;
   varying vec2 spin;
   void main(){
    vec3 p=source.xyz;
    float seed=source.w;
    float t=clock+seed;
    float age=0.;
    float theta=kind*43.14+seed;
    float r=fract(sin(theta)*231.12);
    vec2 size;
    v=uv;
    float turn=seed+kind*2.4+t*(r-.5)*1.73;
    spin=vec2(cos(turn),sin(turn));
    if(kind<0.){
     // The oldest smoke is highest and mostly dispersed.
     age=fract(t*.32-kind/12.);
     float drift=age*age;
     p+=vec3(drift*4.1+age*sin(theta+t*1.4)*.79,age*7.1+.62,age*cos(theta)*.74-drift*.68);
     size=vec2(1.42+age*(3.42+1.13*r));
    }else if(kind>0.){
     age=fract(t*(.9+r*.64)+r);
     p+=vec3(.98*age*age+sin(theta+age*3.4)*(.19+.47*age),age*(1.86+1.93*r),cos(theta+age*3.)*.41);
     size=vec2(.017+.023*r,.05+.081*r);
    }else{
     size=vec2(2.55,2.56+.33*sin(t*7.)+.22*sin(t*17.));
     p.y+=size.y*.42;
    }
    vec4 mv=viewMatrix*vec4(p,1.);
    data=vec4(kind,age,seed, smoothstep(1.5,4.7,-mv.z)*(1.-smoothstep(85.,156.,-mv.z)));
    if(data.w<.005){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec2 offset=position.xy*size;
    if(kind>0.)offset.x+=offset.y*(.48*age+.39*cos(theta+age*3.4));
    mv.xy+=offset;
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`
   uniform sampler2D noiseMap;
   uniform float clock;
   varying vec2 v;
   varying vec4 data;
   varying vec2 spin;
   void main(){
    float age=data.y;
    float t=clock+data.z;
    vec2 q=v-.5;
    if(data.x<0.){
     float radius=length(q);
     if(radius>.5)discard;
     vec2 u=mat2(spin,vec2(-spin.y,spin.x))*(q*(.76-.64*radius*radius)-vec2(0.,age*.15))+vec2(data.x*.23,data.z);
     vec2 curl=texture2D(noiseMap,u*.72+vec2(0.,t*.023)).ra-.5;
     vec4 f=texture2D(noiseMap,u+curl*vec2(.27,.12));
     float d=radius+.44*(f.x-.5)+.063*(f.y-.5)+.14*curl.x;
     float opacity=(1.-smoothstep(.37,.5,radius))*(1.-smoothstep(.17,.47,d))*(1.-age*age)*.62;
     float lit=clamp(.38+.7*q.y+.3*q.x+.89*(f.a-.5)+.41*(f.x-.5),0.,1.);
     vec3 smoke=mix(vec3(.011,.009,.008),vec3(.229,.197,.178),lit*lit+.19*age);
     smoke+=vec3(.51,.079,.004)*pow(1.-age,13.);
     gl_FragColor=vec4(smoke,opacity*data.w);
    }else if(data.x>0.){
     float glint=.73+.27*sin(t*28.+data.x*1.7);
     gl_FragColor=vec4(1.,.19+.56*glint,.065,(1.-age)*glint*data.w*(1.-smoothstep(.14,.50,length(q))));
    }else{
     float y=v.y-.047;
     vec2 p=vec2(q.x,y);
     vec2 flow=vec2(p.x*1.91,p.y*.80-t*.79);
     vec2 warp=texture2D(noiseMap,flow*.58+data.z).ra-.5;
     float curl=texture2D(noiseMap,flow*.89+warp*.142+vec2(.27,t*.21)).x-.5;
     vec4 fine=texture2D(noiseMap,flow*2.95+warp*.26);
     float detail=fine.x-.5+.27*(fine.a-.5);
     float x=p.x-y*(.077+.054*sin(t*4.))+(curl*.47+warp.x*.3)*(.24+y);
     float fire=1.-abs(x)*5.1-y*1.37+(curl*1.46+detail*.63+warp.x*1.09)*(.49+y);
     float under=smoothstep(-.025,.038,y);
     float intensity=smoothstep(-.029,.375,fire)*under*(1.-smoothstep(.74,.91,y));
     float halo=smoothstep(.0,.06,v.y)*.44*exp(-5.6*length(vec2(q.x*1.48,y-.12)))*(1.-smoothstep(.35,.49,abs(q.x)));
     vec3 color=mix(vec3(1.,.045,.001),vec3(1.,.45,.01),smoothstep(.05,.63,fire));
     color=mix(color,vec3(1.,.982,.57),smoothstep(.42,.86,fire));
     gl_FragColor=vec4(color,max(intensity,halo)*data.w*(1.-smoothstep(.41,.5,abs(q.x))));
    }
    if(gl_FragColor.a<.004)discard;
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.Mesh(g,mat);mesh.renderOrder=3
 return mesh
}

function noiseTexture(){
 let seed=2156
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 const n=256,grid=Float32Array.from({length:n*n},rand),pixels=new Uint8Array(n*n*4)
 function noise(x,y,k){
  x*=k/n;y*=k/n
  const a=x|0,b=y|0,i=(a+1)&(k-1),j=(b+1)&(k-1)
  let u=x-a,v=y-b
  u*=u*(3-2*u);v*=v*(3-2*v)
  return (grid[b*n+a]*(1-u)+grid[b*n+i]*u)*(1-v)+(grid[j*n+a]*(1-u)+grid[j*n+i]*u)*v
 }
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=(y*n+x)*4
  pixels[i]=255*(.51*noise(x,y,8)+.26*noise(x,y,16)+.14*noise(x,y,32)+.06*noise(x,y,64)+.03*noise(x,y,128))
  pixels[i+1]=255*noise(x,y,64);pixels[i+2]=255*rand()
  pixels[i+3]=255*(.7*noise(x,y,16)+.3*noise(x,y,32))
 }
 const map=new T.DataTexture(pixels,n,n)
 map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true
 return map
}

// Contact soot and warm indirect light, without a point light per barrel.
function spill(uniforms){
 const mat=new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
  vertexShader:`
   varying vec2 q;varying float seed;
   void main(){
    q=uv-.5;seed=instanceMatrix[3].x;
    gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   uniform float clock;varying vec2 q;varying float seed;
   void main(){
    float d=length(q);
    float soot=1.-smoothstep(.069,.205,d);
    float pool=(1.-smoothstep(.05,.49,d))*(.26+.045*sin(clock*17.+seed));
    gl_FragColor=vec4(mix(vec3(1.,.233,.021),vec3(.024,.01,.005),soot),pool+.59*soot);
    #include <colorspace_fragment>
   }`
 })
 return new T.InstancedMesh(new T.PlaneGeometry(4,4).rotateX(-Math.PI/2),mat,48)
}

export function fires(scene){
 const uniforms={clock:{value:0},noiseMap:{value:noiseTexture()}}
 const drums=steel(uniforms),fire=plume(uniforms),light=spill(uniforms)
 for(const m of [drums,fire,light]){m.frustumCulled=false;scene.add(m)}
 const camps=[],lights=[]
 let lastBeach,lastNight,previous=-Infinity
 function group(s,d,count){
  if(lastBeach&&d>0)return
  for(let i=0;i<count;i++){
   const z=s+(i===2?-.82:i===1?.91:0)
   const x=path(z)+d*(width(z)+.5+(i===1?.37:i===2?.72:0))
   const y=height(x,z),seed=3.85*Math.sin(x*17.3+z*.8)
   const drum=new T.Matrix4().makeRotationY(seed).setPosition(x,y,-z)
   const dx=height(x+.5,z)-height(x-.5,z),dz=height(x,z-.5)-height(x,z+.5)
   const spill=new T.Matrix4().set(1,0,0,x,dx,1,dz,y+.055,0,0,1,-z,0,0,0,1)
   camps.push({x,y,s:z,seed,drum,spill,power:lastNight&&i===0?(count>1?1.34:1):0})
  }
 }
 return (sim,p,dt)=>{
  if(lastBeach!==!!sim.beach||lastNight!==!!sim.night){
   lastNight=!!sim.night;lastBeach=!!sim.beach;previous=-Infinity;camps.length=0
   if(lastNight){
    for(const args of nightMarkers(LENGTH))group(...args)
   }else{
    for(const s of [6,28,43,57.5,102,125,173])group(s,-1,s===6||s===102?3:2)
    for(const s of [14.25,32,42,80,124,185])group(s,1,s===14.25?3:2)
    for(let s=298;s<LENGTH;s+=Math.round(145+55*Math.sin(s*8))){
     if(Math.abs(s-Math.round(s/1000)*1000)>25)group(s,s%2?1:-1,s%3===1?3:2)
    }
    for(let s=1000;s<=LENGTH;s+=1000)for(let d of [-1,1])group(s-4,d,2)
   }
   camps.sort((a,b)=>a.s-b.s)
  }
  if(dt>0)uniforms.clock.value+=dt
  if(Math.abs(p.s-previous)<8)return lights
  previous=p.s;lights.length=0
  let n=0,j=0
  const {source,kind}=fire.geometry.attributes
  for(const item of camps){
   const {x,y,s,seed,drum,spill}=item
   if(s<p.s-46)continue
   if(s>p.s+168)break
   if(item.power)lights.push(item)
   drums.setMatrixAt(n,drum);light.setMatrixAt(n,spill);n++
   for(let k=-12;k<=16;k++){
    source.setXYZW(j,x,y+.99,-s,seed)
    kind.setX(j++,k)
   }
  }
  drums.count=light.count=n
  drums.instanceMatrix.needsUpdate=light.instanceMatrix.needsUpdate=true
  fire.geometry.instanceCount=j
  source.needsUpdate=kind.needsUpdate=true
  return lights
 }
}

