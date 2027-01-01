import * as T from 'three'
import {height} from './physics.js'
const {sin,cos,exp,min,max,PI}=Math

// Tileable fractal density and its local slopes. Two advected lookups
// break up the silhouette of each expanding lobe as its fuel burns off.
function curlMap(){
 const n=512,f=new Float32Array(n*n),bytes=new Uint8Array(n*n*4)
 let seed=9705
 function random(){return ((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296}
 for(let w=8,gain=.48;w<=256;w*=2,gain*=.56){
  const a=Float32Array.from({length:w*w},random)
  for(let i=0;i<n*n;i++){
   let x=(i%n)*w/n,y=Math.floor(i/n)*w/n
   const j=x|0,k=y|0,b=(j+1)%w,c=(k+1)%w
   x-=j;y-=k;x=x*x*(3-2*x);y=y*y*(3-2*y)
   f[i]+=gain*((1-y)*((1-x)*a[w*k+j]+x*a[w*k+b])+y*((1-x)*a[w*c+j]+x*a[w*c+b]))
  }
 }
 for(let i=0;i<n*n;i++){
  const x=i%n,y=i-x,mask=n*n-1
  bytes[4*i]=min(255,f[i]*255)
  bytes[4*i+1]=min(255,max(0,128+1190*(f[y+((x+n-1)%n)]-f[y+((x+1)%n)])))
  bytes[4*i+2]=min(255,max(0,128+1190*(f[(i-n)&mask]-f[(i+n)&mask])))
  // Signed coarse curl for domain warping, coherent even at 4K.
  bytes[4*i+3]=min(255,max(0,128+430*(f[(i-n*6)&mask]-f[(i+n*6)&mask])))
 }
 let t=new T.DataTexture(bytes,n,n)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true
 return t
}
function clouds(map){
 const capacity=220+160
 const g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2))
 const position=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage)
 const data=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage)
 g.setAttribute('place',position);g.setAttribute('state',data)
 const m=new T.ShaderMaterial({
  uniforms:{cloud:{value:map}},transparent:true,depthWrite:false,
  vertexShader:`
   attribute vec4 place,state;
   varying vec4 attr;
   varying vec2 q;
   varying vec2 rotation;
   void main(){
    vec4 p=viewMatrix*vec4(place.xyz,1.);
    attr=state;
    float haze=step(3.5,state.x);
    float nearFade=mix(1.15+.53*place.w,3.6,haze);
    attr.w*=smoothstep(nearFade,nearFade+2.65+2.9*haze,-p.z)*(1.-smoothstep(125.,238.,-p.z));
    if(attr.w<.004){gl_Position=vec4(2.,2.,2.,1.);return;}
    float angle=state.z*71.+state.y*(fract(state.z*27.)-.5)*1.35;
    rotation=vec2(cos(angle),sin(angle));
    q=position.xy;
    p.xy+=q*place.w*vec2(1.,state.x<-.5?.53:1.);
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   uniform sampler2D cloud;
   varying vec4 attr;
   varying vec2 q;
   varying vec2 rotation;
   void main(){
    float r2=dot(q,q);
    if(r2>1.)discard;
    float age=attr.y,seed=attr.z,heat=attr.x;
    if(heat>2.&&heat<3.5){
     float glow=(1.-smoothstep(.4,1.,r2))*exp(-4.8*r2);
     gl_FragColor=vec4(1.,.47+.51*glow,.12+.71*glow,attr.w*glow);
    }else{
     mat2 spin=mat2(rotation,vec2(-rotation.y,rotation.x));
     vec2 uv=spin*(q*(.36-.071*r2)-vec2(0.,.103*age))+seed;
     vec4 warp=texture2D(cloud,uv*.74-vec2(.02,.043)*age);
     vec2 roll=(warp.ra-.5)*vec2(.21,.057);
     vec4 shape=texture2D(cloud,uv+roll+vec2(.02,.063)*age);
     vec4 fine=texture2D(cloud,uv*3.1+roll*.75-vec2(.014,.092)*age);
     float f=shape.r-.5+.52*(warp.r-.5)+.35*(fine.r-.5)+.09*(fine.a-.5);
     float depth=.685-r2+f*.98;
     float alpha=smoothstep(-.16,.28,depth)*(1.-smoothstep(.63,1.,r2))*attr.w;
     if(alpha<.004)discard;
     float light=clamp(.42+.38*q.y+.21*q.x+dot(spin*vec2(.34,.48),shape.gb-.5)+f*.42+.18*(warp.a-.5),.0,1.);
     vec3 color;
     if(heat<0.){
      color=mix(vec3(.22,.09,.041),vec3(.99,.663,.36),light);
      alpha*=smoothstep(-.1,.68,depth);
     }else if(heat>3.5){
      color=mix(vec3(.009,.011,.014),vec3(.25,.244,.224),light*light);
      color+=vec3(.115,.098,.083)*smoothstep(.4,.83,r2)*light;
     }else{
      color=mix(vec3(.009,.006,.005),vec3(.159,.129,.115),light*light);
      float t=heat*(1.03-.53*r2-.16*q.y)+f*.94-.046+.135*(shape.a-.5);
      color+=vec3(.45,.064,.004)*heat*heat;
      color=mix(color,vec3(.97,.045,.001),smoothstep(.13,.44,t));
      color=mix(color,vec3(1.,.42,.008),smoothstep(.37,.65,t));
      color=mix(color,vec3(1.,.98,.75),smoothstep(.62,1.04,t));
     }
     gl_FragColor=vec4(color,alpha);
    }
    #include <colorspace_fragment>
   }`
 })
 return {mesh:new T.Mesh(g,m),position,data,capacity}
}

function spray(){
 const capacity=1500,g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
 const start=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage)
 const velocity=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage)
 g.setAttribute('start',start);g.setAttribute('velocity',velocity)
 const clock={value:0}
 const mat=new T.ShaderMaterial({
  uniforms:{clock},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`
   attribute vec4 start,velocity;
   uniform float clock;
   varying vec2 v;
   varying float fade;
   void main(){
    float t=clock-start.w;
    float u=t/velocity.w;
    if(u>=1.||t<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    float ember=step(1.31,velocity.w);
    float slow=exp(-2.17*t);
    vec3 p=start.xyz+velocity.xyz*(1.-slow)/2.17;
    p.y-=4.905*t*t;
    p+=ember*vec3(.68*t*t+.23*sin(velocity.x+7.*t),4.905*t*t+1.05*t,.22*sin(velocity.z+6.*t));
    vec4 m=viewMatrix*vec4(p,1.);
    vec3 d=mat3(viewMatrix)*(velocity.xyz*slow-vec3(0.,9.81*t,0.));
    vec2 vel=d.xy+d.z*m.xy/max(.1,-m.z);
    vec2 norm=normalize(vel+vec2(.00001));
    float width=clamp(-m.z*.0032,.028,.088);
    m.xy+=norm*position.y*(width+mix(.033,.002,ember)*length(vel))+vec2(norm.y,-norm.x)*position.x*width;
    gl_Position=projectionMatrix*m;
    v=uv;fade=(1.-u*u)*smoothstep(1.,2.6,-m.z)*(1.-ember*.43*(.5+.5*sin(22.*t+velocity.z)));
   }`,
  fragmentShader:`
   varying vec2 v;varying float fade;
   void main(){
    float a=fade*(1.-smoothstep(.04,.5,abs(v.x-.5)))*smoothstep(0.,.75,v.y);
    gl_FragColor=vec4(1.,.26+.47*v.y,.075*v.y,a);
    #include <colorspace_fragment>
   }`
 })
 return {mesh:new T.Mesh(g,mat),capacity,start,velocity,clock}
}

export function blasts(scene){
 const noise=curlMap(),cloud=clouds(noise),sparks=spray()
 const plume=cloud.mesh,streaks=sparks.mesh
 const panels=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.44,metalness:.55}),108)
 const marks=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
  uniforms:{cloud:{value:noise}},
  vertexShader:`
   varying vec2 q;varying vec3 tint;
   void main(){
    q=uv-.5;tint=instanceColor;
    gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   uniform sampler2D cloud;
   varying vec2 q;varying vec3 tint;
   void main(){
    float d=length(q),n=texture2D(cloud,q).r;
    float a=1.-smoothstep(.0,.49,d);
    float f=1.-smoothstep(.025,.27,d+n*.065);
    float glow=tint.r*a;
    gl_FragColor=vec4(mix(vec3(.027,.015,.011),vec3(1.,.32,.015),tint.r),max(glow,f*.87)*tint.g);
    #include <colorspace_fragment>
   }`
 }),16)
 const meshes=[marks,panels,plume,streaks]
 for(const m of meshes){m.frustumCulled=false;scene.add(m)}
 marks.renderOrder=-2;plume.renderOrder=6;streaks.renderOrder=7
 const pool=n=>Array.from({length:n},()=>({life:0}))
 const gas=pool(cloud.capacity),bits=pool(108),soil=pool(16),sorted=[]
 const tmp=new T.Object3D(),col=new T.Color(),matrix=new T.Matrix4()
 let tick=0,k=0,h=0,b=0,m=0,smoke=0,dirty=false,last=0
 function reset(){
  tick=k=h=b=m=smoke=last=0;dirty=false
  for(const p of [gas,bits,soil])for(const a of p)a.life=0
  for(const part of meshes)part.visible=false
 }
 reset()
 function burst(x,y,s,velocity=0,kind='wreck',seed=1,color=0x656769){
  const z=-s,wreck=kind==='wreck',big=wreck||kind==='drum',sand=kind==='sand',crash=kind==='crash'
  const size=wreck?1:big?.66:crash?.51:.21
  let state=(seed*93211+x*91+s*357)|0
  const random=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296
  const v=min(72,max(0,velocity))
  function puff(px,py,pz,dx,dy,dz,r,life,heat,delay=0){
   const q=gas[heat===4?220+smoke++%160:k++%220]
   q.x=px;q.y=py;q.z=pz;q.dx=dx;q.dy=dy;q.dz=dz;q.r=r;q.life=life;q.heat=heat;q.t=tick+delay;q.seed=random()
  }
  // Separate, bounded screen slots keep even the heaviest firefight
  // from overwriting the tactical smoke. No damage, flash or hot debris.
  if(kind==='smoke'){
   for(let i=0;i<16;i++){
    const a=i*2.4,r=i<5?.32:1.53,delay=i<8?0:(i-7)*.155
    puff(x+cos(a)*r,y+random()*1.52,z+sin(a)*r,cos(a)*5.3,.26+random()*.44,sin(a)*4,
     2.25+random()*.83,4-delay,4,delay)
   }
   return
  }
  if(big){
   const floor=height(x,s),u=soil[m++%soil.length]
   u.x=x;u.y=floor+.047;u.z=z;u.t=tick;u.life=10;u.size=size*13
   u.dx=height(x+.5,s)-height(x-.5,s);u.dz=height(x,s-.5)-height(x,s+.5)
   // Hot bubbles expand into slower soot. The base ring hugs the surface.
   for(let i=0;i<16;i++){
    const a=i*2.4,r=size*(i<6?.33:.86),lift=2+random()*4
    puff(x+cos(a)*r,y+random()*.43,z+sin(a)*r,cos(a)*r*8,lift,sin(a)*r*8-v*.29,
     size*(1.56+1.42*random()),2.35+random()*1.75,.85+random()*.62,random()*.105)
   }
   for(let i=0;i<15;i++){
    const a=i*2*PI/15,r=size*(12+random()*11)
    puff(x,floor+.41,z,cos(a)*r,random()*.93,sin(a)*r,1.44+random()*1.37,1.26+random()*.53,-1)
   }
   // Smaller, delayed tongues of fire at the point of impact keep the
   // plume attached to the track as the main thermal column rises.
   for(let i=0;i<7;i++){
    const a=i*2.4
    puff(x+cos(a)*size,floor+.23,z+sin(a)*size,cos(a),1.5+random(),sin(a)-1,
     size*(.89+.53*random()),1.9,.84+.27*random(),.19*i)
   }
   puff(x,y,z,0,1,-v*.28,7*size,.42,3)
   for(let i=0;i<17;i++){
    const p=bits[b++%bits.length],a=random()*PI*2,r=4+random()*13
    p.x=x+cos(a)*size;p.y=y;p.z=z+sin(a)*size
    p.vx=cos(a)*r;p.vy=3+random()*13;p.vz=sin(a)*r-v*.55
    p.spin=5+random()*19;p.width=size*(.08+random()*.25);p.length=size*(.17+random()*.67)
    p.tint=i%3?0x342e29:color;p.life=2+random()*1.7;p.age=0
   }
  }else{
   for(let i=0;i<(crash?4:2);i++)puff(x,y,z,(random()-.5)*6,1+random()*2,(random()-.5)*6-v*.28,
    size*(1.9+random()),.38+random()*.34,sand?-.1:.51)
   if(!sand)puff(x,y,z,0,0,-v*.54,crash?1.6:.77,.104,3)
  }
  for(let i=0;i<(big?176:crash?40:sand?0:10);i++){
   const a=random()*2*PI,r=(big?9:3)+random()*(big?29:13)
   const slot=h++%sparks.capacity
   sparks.start.setXYZW(slot,x,y,z,tick)
   const ember=big&&i%4===0
   sparks.velocity.setXYZW(slot,cos(a)*r*(ember?.31:1),(random()-.13)*(ember?10:big?24:10),
    (sin(a)*r-v*.44)*(ember?.31:1),ember?1.5+random()*1.4:(big?.37:.14)+random()*(big?.93:.27))
   dirty=true;last=max(last,tick+(big?2.91:.42))
  }
 }
 function update(dt,camera){
  tick+=dt;sparks.clock.value=tick
  const eye=camera.position
  sorted.length=0
  for(const p of gas){
   const t=tick-p.t
   if(!p.life||t<0||t>=p.life)continue
   const drift=(1-exp(-3.6*t))*.278
   p.px=p.x+p.dx*drift+t*t*(p.heat===4?.047:.42);p.pz=p.z+p.dz*drift
   p.py=p.y+p.dy*(p.heat<0?drift:t*.71+.29*drift)
   p.distance=(eye.x-p.px)**2+(eye.y-p.py)**2+(eye.z-p.pz)**2
   sorted.push(p)
  }
  sorted.sort((a,b)=>b.distance-a.distance)
  let n=0
  for(const p of sorted){
   const t=tick-p.t,u=t/p.life,flash=p.heat===3
   const r=p.r*(flash?.82+u:.21+.66*(1-exp(-12*t))+.54*u)
   const alpha=flash?(1-u)**2:p.heat===4?.86*(1-u**6):.96*(1-u*u)*(p.heat<0?.79:1)
   const heat=p.heat>=3||p.heat<0?p.heat:p.heat*(1-min(1,t*.97))**1.39
   cloud.position.setXYZW(n,p.px,p.py,p.pz,r)
   cloud.data.setXYZW(n++,heat,t,p.seed,alpha)
  }
  plume.geometry.instanceCount=n;plume.visible=n>0
  if(n)cloud.position.needsUpdate=cloud.data.needsUpdate=true
  if(dirty){
   streaks.geometry.instanceCount=min(sparks.capacity,h)
   sparks.velocity.needsUpdate=sparks.start.needsUpdate=true;dirty=false
  }
  streaks.visible=tick<last
  n=0
  for(const p of bits){
   if(!p.life||p.age>=p.life)continue
   p.age+=dt
   p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=dt*(p.vy-7*dt);p.vy-=14*dt
   const floor=height(p.x,-p.z)+.037
   if(dt>0&&p.y<floor){
    p.y=floor;p.vy*=-.21;p.vx*=.63;p.vz*=.63;p.spin*=.8
   }
   const a=p.spin*p.age,scale=min(1,(p.life-p.age)*3)
   tmp.position.set(p.x,p.y,p.z);tmp.rotation.set(a,a*.71,a*.45)
   tmp.scale.set(p.width*scale,.026*scale,p.length*scale);tmp.updateMatrix()
   panels.setMatrixAt(n,tmp.matrix);panels.setColorAt(n++,col.setHex(p.tint))
  }
  panels.count=n;panels.visible=n>0
  if(n)panels.instanceMatrix.needsUpdate=panels.instanceColor.needsUpdate=true
  n=0
  for(const p of soil){
   const t=tick-p.t
   if(!p.life||t>=p.life)continue
   const r=p.size
   matrix.set(r,0,0,p.x,r*p.dx,1,r*p.dz,p.y,0,0,r,p.z,0,0,0,1)
   marks.setMatrixAt(n,matrix)
   marks.setColorAt(n++,col.setRGB(exp(-t*3.4),min(1,p.life-t),0))
  }
  marks.count=n;marks.visible=n>0
  if(n)marks.instanceMatrix.needsUpdate=marks.instanceColor.needsUpdate=true
 }
 return {reset,burst,update}
}
