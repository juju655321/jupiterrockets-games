import * as T from 'three'
import {height,flat,path,width,clamp} from './physics.js'

const {min,max,abs,sin,cos,hypot,random}=Math

// Bake a turbulent density field and its optical slope once. Rotating the
// sampling coordinates also rotates the derivative, keeping the sun fixed.
function densityTexture(){
 const n=256,data=new Uint8Array(n*n*4),grid=new Float32Array(n*n)
 let seed=42
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 const noise=Float32Array.from({length:n*n},rand)
 function field(x,y){
  const a=Math.floor(x),b=Math.floor(y)
  let u=x-a,v=y-b
  u=u*u*(3-2*u);v=v*v*(3-2*v)
  const i=a&255,j=(a+1)&255,l=(b&255)*256,m=((b+1)&255)*256
  return (noise[l+i]*(1-u)+noise[l+j]*u)*(1-v)+(noise[m+i]*(1-u)+noise[m+j]*u)*v
 }
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const x=(i-128)/128,y=(j-128)/128
  let f=0,a=.77,u=2*x+field(x*3,y*3)*.62,v=2*y+field(y*3,x*3)*.62
  for(let k=0;k<6;k++){
   f+=a*(field(u+23,v+16)-.5);a*=.57
   const q=u;u=u*1.61-v*1.23;v=q*1.23+v*1.61
  }
  const r2=x*x+y*y,b=max(0,1-r2)
  grid[j*n+i]=clamp((b+f*.92-.19)*b*1.16,0,1)
 }
 for(let j=1;j<n-1;j++)for(let i=1;i<n-1;i++){
  const a=j*n+i,k=a*4
  data[k]=clamp(128+(grid[a-1]-grid[a+1])*860,0,255)
  data[k+1]=clamp(128+(grid[a-n]-grid[a+n])*860,0,255)
  data[k+2]=rand()*255
  data[k+3]=grid[a]*255
 }
 const tex=new T.DataTexture(data,n,n)
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter
 tex.generateMipmaps=true;tex.needsUpdate=true
 return tex
}

// Fixed-capacity particle streams. All flight, expansion, rotation and
// dissipation use elapsed time on the GPU, independent of frame frequency.
function particles(scene,uniforms,heavy){
 const N=heavy?9000:1900
 const g=heavy?new T.BufferGeometry():new T.InstancedBufferGeometry()
 const Attr=heavy?T.BufferAttribute:T.InstancedBufferAttribute
 const origin=new Attr(new Float32Array(N*4),4).setUsage(T.DynamicDrawUsage)
 const launch=new Attr(new Float32Array(N*4),4).setUsage(T.DynamicDrawUsage)
 const state=new Attr(new Float32Array(N*4),4).setUsage(T.DynamicDrawUsage)
 g.setAttribute('spawn',origin);g.setAttribute('launch',launch);g.setAttribute('state',state)
 if(heavy){
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3))
  g.setDrawRange(0,0)
 }else{
  g.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3))
  g.setIndex([0,1,2,0,2,3]);g.instanceCount=0
 }
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms,
  vertexShader:`
   attribute vec4 spawn,launch,state;
   uniform vec3 sun,pace;
   uniform float clock,px;
   varying vec4 pigment;
   varying vec2 uvP,illum;
   void main(){
    float age=clock-spawn.w,life=age/launch.w;
    if(age<0.||life>=1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    float r=state.x;
    vec3 p=spawn.xyz;
    float dense=state.w;
    ${heavy?`
    p+=launch.xyz*age;p.y-=4.905*age*age;
    vec4 mv=viewMatrix*vec4(p,1.);
    // Project the ballistic velocity relative to the chase camera. Short
    // streaks fan out naturally under perspective, even driving straight.
    vec3 vel=mat3(viewMatrix)*(launch.xyz-pace-vec3(0.,9.81*age,0.));
    float scale=px/max(.25,-mv.z);
    vec2 travel=(vel.xy+mv.xy*vel.z/max(.25,-mv.z))*vec2(1.,-1.);
    float size=scale*state.y;
    float smear=min(size*2.25,length(travel)*scale*.0024);
    gl_PointSize=clamp(size+smear,1.,18.);
    uvP=normalize(travel+vec2(.0001));
    illum=vec2(max(1.,gl_PointSize/max(1.1,size)),r);
    float a=(1.-life*life)*smoothstep(.12,1.15,size)*smoothstep(1.6,4.6,-mv.z);
    float glint=smoothstep(.85,.99,r)*(.6+.4*cos(age*61.+r*110.));
    vec3 tint=mix(vec3(.13,.047,.013),vec3(.95,.58,.28),r*r);
    pigment=vec4(tint+vec3(.87,.59,.42)*glint,a*state.z);
    `:`
    // Light fines rapidly shed their forward speed. Ejected clumps retain
    // more momentum and return to the road on a low parabolic trajectory.
    float drift=(1.-exp(-age*3.6))*.278;
    p+=launch.xyz*mix(drift,age*.84,dense);
    p.y+=mix(age*(.74+r*.74),-4.905*age*age,dense);
    p.x+=age*age*(.38+.46*r)*(1.-dense);
    vec4 mv=viewMatrix*vec4(p,1.);
    float w=state.y+age*mix(3.24,1.63,dense);
    vec2 shape=position.xy*vec2(1.06,.75+r*.34);
    mv.xy+=w*shape;
    float th=6.283*r+age*(r-.5)*2.22;
    float s=sin(th),c=cos(th);
    mat2 spin=mat2(c,s,-s,c);
    uvP=spin*position.xy+.5;
    vec3 light=mat3(viewMatrix)*sun;
    illum=spin*light.xy;
    float glow=pow(max(0.,dot(normalize(p-cameraPosition),sun)),4.);
    float fade=smoothstep(1.2,5.15,-mv.z)*(1.-smoothstep(90.,166.,-mv.z));
    float rise=smoothstep(.0,.36,life);
    vec3 dark=vec3(.226,.096,.033);
    vec3 amber=vec3(.765,.413,.177);
    vec3 pale=vec3(.99,.705,.436);
    vec3 base=mix(mix(amber,pale,.27+.62*rise),mix(dark,amber,r),dense);
    float shade=.85+.25*r+.18*glow+.12*shape.y;
    float a=state.z*fade*(1.-life)*(1.-life*.64);
    pigment=vec4(base*shade,a);
    `}
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`
   varying vec4 pigment;
   varying vec2 uvP,illum;
   uniform sampler2D cloud;
   void main(){
   ${heavy?`
    vec2 q=gl_PointCoord-.5;
    vec2 local=vec2(dot(q,uvP),dot(q,vec2(-uvP.y,uvP.x))*illum.x);
    float d=length(local)+abs(local.x+local.y)*.14;
    if(d>.55)discard;
    float shade=1.-q.y*.81+q.x*.54;
    gl_FragColor=vec4(pigment.rgb*shade,pigment.a*(1.-smoothstep(.34,.55,d)));
   `:`
    vec4 field=texture2D(cloud,uvP);
    float alpha=field.a*pigment.a;
    if(alpha<.004)discard;
    vec2 norm=field.rg-.502;
    float lit=1.+dot(illum,norm)*.69+(field.b-.5)*.09;
    gl_FragColor=vec4(pigment.rgb*lit,alpha);
   `}
   #include <colorspace_fragment>
   }`
 })
 const mesh=heavy?new T.Points(g,mat):new T.Mesh(g,mat)
 mesh.frustumCulled=false;mesh.renderOrder=heavy?5:4;scene.add(mesh)
 let count=0,dirty=0
 return {
  add(x,y,s,vx,vy,vz,life,size,opacity,dense,age){
   const i=count++%N
   origin.setXYZW(i,x,y,-s,uniforms.clock.value-age)
   launch.setXYZW(i,vx,vy,vz,life)
   state.setXYZW(i,heavy?random()**.68:random(),size,opacity,dense)
   dirty++
  },
  update(){
   if(!dirty)return
   const n=min(N,count)
   if(heavy)g.setDrawRange(0,n);else g.instanceCount=n
   // Upload whole fixed-size streams for portability across WebGL drivers
   // with inconsistent source offsets on partial buffer uploads.
   for(const attr of [origin,launch,state])attr.needsUpdate=true
   dirty=0
  },
  clear(){count=dirty=0;if(heavy)g.setDrawRange(0,0);else g.instanceCount=0}
 }
}

// Stamp connected strips directly through wheel contact patches. Longitudinal
// UV measures actual arc length, so successive tread bites match at joins.
function ruts(scene,uniforms){
 const N=2200,geo=new T.BufferGeometry(),idx=new Uint16Array(N*6)
 const pos=new T.BufferAttribute(new Float32Array(N*12),3).setUsage(T.DynamicDrawUsage)
 const attr=new T.BufferAttribute(new Float32Array(N*16),4).setUsage(T.DynamicDrawUsage)
 for(let i=0;i<N;i++){
  const j=i*4;idx.set([j,j+1,j+2,j+2,j+1,j+3],i*6)
 }
 geo.setIndex(new T.BufferAttribute(idx,1));geo.setAttribute('position',pos);geo.setAttribute('info',attr);geo.setDrawRange(0,0)
 const mat=new T.ShaderMaterial({transparent:true,uniforms,depthWrite:false,side:T.DoubleSide,
  polygonOffset:true,polygonOffsetUnits:-1,polygonOffsetFactor:-1,
  vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
    void main(){
     vec4 mv=viewMatrix*vec4(position,1.);
     stamp=vec3(info.xy,(1.-smoothstep(2.,4.,clock-info.z))*info.w*(1.-smoothstep(56.,114.,-mv.z)));
     gl_Position=projectionMatrix*mv;
    }`,
  fragmentShader:`varying vec3 stamp;
   void main(){
    float u=stamp.x,v=stamp.y,t=abs(u);
    float ripple=sin(v*17.+u*5.)*.028+sin(v*51.)*.017;
    float edge=t+ripple;
    float cut=1.-smoothstep(.39,.66,edge);
    float rib=1.-smoothstep(.04,.24,abs(edge-.68));
    float tread=abs(fract(v*6.4+t*.33+step(0.,u)*.32)-.5);
    float bite=(1.-smoothstep(.11,.28,tread))*(1.-smoothstep(.12,.66,fwidth(v)*6.4));
    float shade=cut*(.2+.15*bite)+.12*rib;
    vec3 tint=mix(vec3(.123,.057,.026),vec3(1.,.76,.49),step(0.,u)*rib);
    gl_FragColor=vec4(tint,shade*stamp.z);
    #include <colorspace_fragment>
   }`})
 mat.forceSinglePass=true
 const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;mesh.renderOrder=1;scene.add(mesh)
 let count=0,dirty=false
 function edge(i,p,d,strength){
  const x=p.x+d*.302*p.cy,s=p.s-d*.302*p.sy
  pos.setXYZ(i,x,height(x,s)+.023,-s)
  attr.setXYZW(i,d,p.travel,uniforms.clock.value,strength)
 }
 return {add(a,b,k){
  const i=(count++%N)*4
  edge(i,a,-1,k);edge(i+1,a,1,k);edge(i+2,b,-1,k);edge(i+3,b,1,k)
  dirty=true
 },update(){
  if(!dirty)return
  geo.setDrawRange(0,min(count,N)*6)
  pos.needsUpdate=attr.needsUpdate=true;dirty=false
 },clear(){count=0;geo.setDrawRange(0,0)}}
}

export function trail(scene){
 const uniforms={cloud:{value:densityTexture()},clock:{value:0},px:{value:720},pace:{value:new T.Vector3()},sun:{value:new T.Vector3(42,29,-33).normalize()}}
 const dust=particles(scene,uniforms,false),grain=particles(scene,uniforms,true),track=ruts(scene,uniforms)
 const patches=[],landing=[],lastBurst=[]
 let light=null
 function clear(){
  patches.length=landing.length=lastBurst.length=0;uniforms.clock.value=0
  dust.clear();grain.clear();track.clear()
 }
 function emit(a,dt,near,tires,player=a.i===0){
  if(dt<=0)return
  const impact=a.land>.16&&a.land>(landing[a.i]||0)+.055
  landing[a.i]=a.land
  const sy=sin(a.yaw),cy=cos(a.yaw),half=a.model===1||a.model===3?1.37:1.327
  if(player)uniforms.pace.value.set(a.vx,a.vy,-a.v*cy)
  const soft=clamp((abs(a.x-path(a.s))-width(a.s)+2)/4,0,1)
  const slide=clamp((a.vx-a.v*sy)/6,-1,1)
  const slip=clamp(abs(slide)+abs(a.steer)*.42,0,1.35)
  const speed=clamp(a.v/46,0,1.19)
  const force=speed*(.86+soft*.64+a.boost*.33+slip*.44)*(1-flat(a.s)*.66)
  for(let i=0;i<4;i++){
   const t=tires?.[i],index=a.i*4+i,d=t?.d??(i<2?-1:1)
   const z=t?.z??(i%2?half:-half),rear=z>0,c=t?.contact
   const x=c?.x??(a.x+d*.93*cy-z*sy),s=c?.s??(a.s-z*cy-d*.93*sy),y=c?.y??height(x,s)
   const load=c?.load??1
   const lifted=c?c.gap>.052||load<=0:a.y-z*sin(a.pitch)+d*.93*sin(a.roll)-y>.237
   if(lifted||a.v<1.6&&!impact){
    patches[index]=null;continue
   }
   let last=patches[index]
   const len=last?hypot(s-last.s,x-last.x):0
   if(len>9||last&&s<last.s)last=null
   const travel=last?last.travel+len:0
   // A wheel leaving the ground breaks its tread strip. Re-contact under
   // load gives a single puff, including staggered left/right touchdowns.
   const hit=(impact||!last&&(a.land>.135||load>1.48))&&uniforms.clock.value-(lastBurst[index]??-1)>.16
   if(hit)lastBurst[index]=uniforms.clock.value
   const p=patches[index]={x,s,sy,cy,travel,y}
   const bite=clamp(.42+.58*load+.21*d*slide,.33,1.38)
   if(last&&len>.002)track.add(last,p,(rear?.84:.34)*(.78+soft*.29+slip*.21)*bite)
   const distance=(last?len:min(a.v*dt,.6))*bite
   const power=min(1.65,(rear?1:.56)*force*bite)
   const count=Math.floor(random()+distance*(player?7.6:near?2.9:1.17)*(rear?1:.42)+(hit?(player?18:near?9:4):0))
   const num=near?Math.floor(random()+distance*(player?68:7)*(rear?1:.24)*(1+slip*.33)+(hit?(player?138:39):0)):0
   for(let j=0;j<count+num;j++){
    const grit=j>=count,clump=grit||random()<(player?.71:rear?.52:.37),f=last&&!hit?random():0
    const spread=(random()-.5)*.36
    const xx=x+(last?(last.x-x)*f:0)+spread*cy,ss=s+(last?(last.s-s)*f:0)-spread*sy
    const yy=y+(last?(last.y-y)*f:0)
    const q=random(),eject=(hit?1.85:.5+power)*(.32+.68*q)
    // Sand torn free by a lug rises in a narrow sheet. The faster
    // clods follow the tread farther up the tyre and carry momentum;
    // fine particles decelerate into the broader dusty wake.
    const carry=clump?(.17+.38*q)*a.v:0
    const cross=(d*(rear?3.2:3.85)+(random()-.5)*4.2+slide*2.9)*eject
    const back=(rear?random()*6:random()*4-6)*eject-carry
    const vx=cross*cy-back*sy,vz=cross*sy+back*cy
    const vy=(grit?5.14:clump?4.2:3.25)*eject+carry*sin(a.pitch)
    const life=grit?.23+.39*q:clump?.29+.31*q:1.28+random()*.84
    const size=grit?.007+.025*random()**3:(clump?.62:1.27)*(.64+random()*.66)*(hit?1.38:1)
    const opacity=grit?.91:(clump?.81:player?.263:.323)*min(1.2,power+.14)*(near?1:1.18)
    ;(grit?grain:dust).add(xx,yy+.095,ss,vx,vy,vz,life,size,opacity,+clump,(hit?0:f-1)*dt)
   }
  }
 }
 return {cloud:uniforms.cloud.value,emit,clear,update(dt,h){
  if(!light)light=scene.children.find(x=>x.isDirectionalLight)
  if(light)uniforms.sun.value.subVectors(light.position,light.target.position).normalize()
  uniforms.clock.value+=dt;uniforms.px.value=h
  dust.update();grain.update();track.update()
 }}
}
