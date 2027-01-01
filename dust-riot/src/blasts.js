import * as T from 'three'
import {fragments} from './fragments.js'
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
 const capacity=480+160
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
    float angle=state.z*71.+state.y*(fract(state.z*27.)-.5)*.78;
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
     // Bulging cap with finer eddies at its edges. Use the same
     // density field to carry incandescence, soot and the sunlit rim.
     vec2 pos=q*(.29+.068*r2)-vec2(0.,age*.046);
     vec2 uv=spin*pos+seed;
     vec4 warp=texture2D(cloud,uv*.68+vec2(.04,-.041)*age);
     vec2 roll=(warp.ra-.5)*vec2(.22,.071);
     vec2 flow=uv+roll+vec2(.046,.027)*age;
     vec4 shape=texture2D(cloud,flow);
     vec4 fine=texture2D(cloud,uv*3.43+roll*1.4-vec2(.034,.08)*age);
     float f=shape.r-.5+.54*(warp.r-.5)+.36*(fine.r-.5)+.078*(fine.a-.5);
     float depth=.604-r2+f*1.22;
     float alpha=smoothstep(-.155,.177,depth)*(1.-smoothstep(.66,1.,r2))*attr.w;
     if(alpha<.004)discard;
     vec2 sun=vec2(.49,.87);
     vec2 dir=spin*sun;
     float lit=texture2D(cloud,flow+dir*.037).r;
     float light=clamp(.41+.41*dot(q,sun)+1.04*(shape.r-lit)
       +dot(dir,.39*(shape.gb-.5)+.21*(fine.gb-.5))+.12*(warp.a-.5),0.,1.);
     vec3 color;
     if(heat<0.){
      color=mix(vec3(.205,.084,.032),vec3(.97,.617,.298),light);
      alpha*=smoothstep(-.1,.68,depth);
     }else if(heat>3.5){
      color=mix(vec3(.009,.011,.014),vec3(.25,.244,.224),light*light);
      color+=vec3(.115,.098,.083)*smoothstep(.4,.83,r2)*light;
     }else{
      // Dense carbon casts deep shadows. At the boundary the thinner
      // folds catch the sun and the last light from the burning interior.
      float rim=(1.-smoothstep(.0,.4,depth))*light;
      color=vec3(.005,.004,.004)+vec3(.168,.139,.119)*light*light
        +vec3(.24,.177,.122)*rim*rim;
      float grit=texture2D(cloud,uv*8.3+roll*2.1+shape.ra*.15+age*.086).r-.5;
      float fuel=heat*(.94-.46*r2-.23*q.y)+.79*f+.27*(shape.a-.5)+.28*grit;
      float t=clamp(fuel,0.,1.1)*smoothstep(0.,.23,heat);
      color+=vec3(.51,.064,.005)*heat*heat*(1.-light*.38);
      color=mix(color,vec3(.85,.047,.001),smoothstep(.075,.39,t));
      color=mix(color,vec3(1.12,.323,.006),smoothstep(.32,.59,t));
      color=mix(color,vec3(1.31,.788,.14),smoothstep(.53,.81,t));
      color=mix(color,vec3(1.45,1.16,.8),smoothstep(.73,.98,t));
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
 const metal=fragments(scene)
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
 const meshes=[marks,plume,streaks]
 for(const m of meshes){m.frustumCulled=false;scene.add(m)}
 marks.renderOrder=-2;plume.renderOrder=6;streaks.renderOrder=7
 const pool=n=>Array.from({length:n},()=>({life:0}))
 const gas=pool(cloud.capacity),soil=pool(16),sorted=[]
 const col=new T.Color(),matrix=new T.Matrix4()
 let tick=0,k=0,h=0,m=0,smoke=0,dirty=false,last=0
 function reset(){
  metal.reset()
  tick=k=h=m=smoke=last=0;dirty=false
  for(const p of [gas,soil])for(const a of p)a.life=0
  for(const part of meshes)part.visible=false
 }
 reset()
 function burst(x,y,s,velocity=0,kind='wreck',seed=1,color=0x656769){
  const z=-s,wreck=kind==='wreck',big=wreck||kind==='drum',sand=kind==='sand',crash=kind==='crash'
  const size=wreck?1:big?.66:crash?.51:.21
  let state=(seed*93211+x*91+s*357)|0
  const random=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296
  const v=min(72,max(0,velocity))
  function puff(px,py,pz,dx,dy,dz,r,life,heat,delay=0,jet=0){
   const q=gas[heat===4?480+smoke++%160:k++%480]
   q.x=px;q.y=py;q.z=pz;q.dx=dx;q.dy=dy;q.dz=dz;q.r=r;q.life=life;q.jet=jet;q.heat=heat;q.t=tick+delay;q.seed=random()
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
   metal.burst(x,y,z,v,size,color,seed)
   // Short-lived pressure wave. The visible front is lifted sand.
   for(let i=0;i<17;i++){
    const a=i*2*PI/17,r=size*(18+random()*13)
    puff(x,floor+.3,z,cos(a)*r,random()*1.69,sin(a)*r,1.62+random()*1.59,1.24+random()*.74,-1)
   }
   // Large fuel pockets burst first. The highest pockets cool sooner
   // than the bright rolling base, leaving a rising charcoal crown.
   for(let i=0;i<19;i++){
    const a=i*2.4,outer=i>6,r=size*(outer?.68:.28),lift=2.2+random()*5
    const speed=(outer?6:2)+random()*4
    puff(x+cos(a)*r,y+random()*.37,z+sin(a)*r,cos(a)*speed*size,lift,sin(a)*speed*size-v*.26,
     size*(1.83+1.36*random()),3.2+random()*1.84,(outer?.99:1.51)+random()*.54-.084*lift,random()*.131)
   }
   // Ragged jets of soot follow the fast fragments out of the core.
   // Successive pockets inherit a fraction of the vehicle's momentum.
   for(let i=0;i<(wreck?9:5);i++){
    const a=i*2.4,vel=size*(13+random()*16),rise=7+random()*15
    for(let j=0;j<9;j++){
     const w=.50+j*.069,drift=vel*w
     puff(x,y,z,cos(a)*drift,rise*w,sin(a)*drift-v*.32,
       size*(1.12-.085*j+random()*.19),.81+random()*.96,.18+random()*.63,.018+random()*.016,1)
    }
   }
   for(let i=0;i<13;i++){
    const a=i*2.4
    puff(x+cos(a)*size,floor+.27,z+sin(a)*size,cos(a)*3,1.97+random()*2,sin(a)*3-1,
     size*(.87+.77*random()),2.2,.88+.49*random(),.125*i)
   }
   puff(x,y,z,0,1,-v*.28,8.9*size,.36,3)
  }else{
   for(let i=0;i<(crash?4:2);i++)puff(x,y,z,(random()-.5)*6,1+random()*2,(random()-.5)*6-v*.28,
    size*(1.9+random()),.38+random()*.34,sand?-.1:crash?.43:.19)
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
   p.py=p.y+p.dy*(p.heat<0?drift:p.jet?drift:t*.71+.29*drift)
   if(p.jet)p.py+=.51*t-.24*t*t
   p.distance=(eye.x-p.px)**2+(eye.y-p.py)**2+(eye.z-p.pz)**2
   sorted.push(p)
  }
  sorted.sort((a,b)=>b.distance-a.distance)
  let n=0
  for(const p of sorted){
   const t=tick-p.t,u=t/p.life,flash=p.heat===3
   const r=p.r*(flash?.82+u:.21+.66*(1-exp(-12*t))+.54*u)
   const alpha=flash?(1-u)**2:p.heat===4?.86*(1-u**6):.96*(1-u*u)*(p.heat<0?.79:1)
   const heat=p.heat>=3||p.heat<0?p.heat:p.heat*(1-min(1,t*(p.jet?1.71:.827)))**1.15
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
  metal.update(dt)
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
