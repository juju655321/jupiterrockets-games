import * as T from 'three'
import {tideGLSL} from './tide.js'
import {path,width,slope,flat,height,LENGTH,clamp} from './physics.js'
const {min,max,abs,sin,cos,PI}=Math
const smooth=x=>(x=clamp(x,0,1),x*x*(3-2*x))
const rng=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296

// A tileable noise atlas for sand. R is mineral grain, G is wind ripples,
// B stores periodic value noise and A the scattered pebble field.
function noiseTex(){
 const n=512,r=rng(45),a=new Uint8Array(n*n*4)
 const field=Float32Array.from({length:32*32},r)
 function value(x,y,k){
  x*=k/n;y*=k/n
  const i=x|0,j=y|0,u=smooth(x-i),v=smooth(y-j),mask=k-1
  const l=i&mask,m=i+1&mask,b=(j&mask)*32,c=(j+1&mask)*32
  return (field[b+l]*(1-u)+field[b+m]*u)*(1-v)+(field[c+l]*(1-u)+field[c+m]*u)*v
 }
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  let i=(y*n+x)*4
  const low=value(x,y,4),mid=value(x,y,16),fine=value(x,y,32)
  // Intersect two wind directions so the crests fork and end in drifts.
  const angle=(y*22+x*4)*PI*2/n+low*14+mid*1.3+fine*.62
  const gust=(y*19+x*7)*PI*2/n+low*11+mid*2.2
  let wave=angle+.31*cos(angle)+.33*sin(gust-angle)
  a[i]=r()*255;a[i+1]=clamp(125+sin(wave)*83+cos(2*wave+.7)*25+sin(gust)*27,0,255)
  a[i+2]=(low*.57+mid*.31+fine*.12)*255;a[i+3]=183
 }
 for(let i=0;i<3100;i++){
  const x=r()*n|0,y=r()*n|0,radius=.7+3.4*r()**6
  for(let q=-4;q<=4;q++)for(let p=-4;p<=4;p++)if(p*p+q*q*1.8<radius*radius){
   a[4*(((y+q)&511)*n+((x+p)&511))+3]=p+q>.35*radius?234:45+90*r()
  }
 }
 const t=new T.DataTexture(a,n,n,T.RGBAFormat)
 t.wrapT=t.wrapS=T.RepeatWrapping;t.anisotropy=4;t.generateMipmaps=true
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true
 return t
}

// Five independent sets of previous racing lines wander, merge and separate.
// The first two line up with the grid. Feed the same curves to the mesh and
// its fragment shader so the tyre prints sit inside the displaced furrows.
const halfAxles=[.963,.963,1.036,.906,.897]
function racingLines(s){
 const dx=1.42*sin(.039*s)+.47*sin(.102*s)
 return [-2.65+dx+.84*sin(.061*s),2.65+dx-.76*sin(.084*s),
  -6.02+1.82*sin(.026*s+.9)+.63*sin(.124*s+.21),
  6.13+1.78*sin(.043*s+2.45)+.74*cos(.112*s),3.6*sin(.031*s+.17)+.56*cos(.106*s)]
}

// Pre-filter the slopes of the wind ripples and gravel. A separate mip
// chain prevents screen-space derivative blocks on grazing camera angles.
function driftSlopes(atlas){
 const {width:n,data}=atlas.image
 const bytes=new Uint8Array(n*n*4),mask=n-1
 const gradient=(a,b,c,gain)=>clamp(128+(data[a+c]-data[b+c])*gain,0,255)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=4*(y*n+x)
  const l=4*(y*n+((x-1)&mask)),r=4*(y*n+((x+1)&mask))
  const u=4*(((y-1)&mask)*n+x),d=4*(((y+1)&mask)*n+x)
  bytes[i]=gradient(r,l,1,1.43)
  bytes[i+1]=gradient(d,u,1,1.43)
  bytes[i+2]=gradient(r,l,3,.72)
  bytes[i+3]=gradient(d,u,3,.72)
 }
 const slopes=new T.DataTexture(bytes,n,n,T.RGBAFormat)
 slopes.wrapS=slopes.wrapT=T.RepeatWrapping;slopes.anisotropy=4
 slopes.minFilter=T.LinearMipmapLinearFilter;slopes.magFilter=T.LinearFilter
 slopes.generateMipmaps=true;slopes.needsUpdate=true
 return slopes
}

function sandMaterial(t,coast){
 const mat=new T.MeshStandardMaterial({roughness:.97,vertexColors:true})
 // Sample the photo as data. Its local contrast drives grain and relief,
 // independently of the colour grading between the basin and the salt flats.
 const ready={value:0},slopes=driftSlopes(t)
 const sand=new T.TextureLoader().load('sand.webp',()=>{ready.value=1})
 sand.wrapT=sand.wrapS=T.MirroredRepeatWrapping;sand.anisotropy=8
 mat.onBeforeCompile=shader=>{
  shader.uniforms.driftAtlas={value:t}
  shader.uniforms.sandPhoto={value:sand}
  shader.uniforms.driftSlopes={value:slopes}
  shader.uniforms.photoReady=ready
  shader.uniforms.coast=coast
  shader.vertexShader=`
   ${tideGLSL}
   uniform vec2 coast;
   varying float vToSurf;
   attribute vec4 grooves;
   attribute float skid;
   varying vec4 vDrift,vGrooves;
   varying float vSkid;
  `+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vDrift=vec4(position.x,-position.z,uv);
   vGrooves=grooves;
   vSkid=skid;
   vToSurf=coast.x>.5?swash(-position.z,coast.y)-uv.x:100.;
  `)
  shader.fragmentShader=`
   varying vec4 vDrift,vGrooves;
   varying float vSkid;
   uniform sampler2D driftAtlas,sandPhoto,driftSlopes;
   uniform float photoReady;
   uniform vec2 coast;
   varying float vToSurf;
   // Each pair contributes a cut, an upturned edge and a signed distance
   // from the nearest tyre centre. Width varies with churn and speed.
   vec3 sandTrack(float d,float width,float wear,float widthAA){
    float off=abs(d)-width;
    float cut=1.-smoothstep(.083,.24+widthAA,abs(off));
    float lip=1.-smoothstep(.018,.14+widthAA,abs(abs(off)-.235));
    return vec3(cut*wear,lip*wear,off);
   }
  `+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 p=vDrift.xy;
   float q=vDrift.z;
   float viewDist=length(vViewPosition);
   float pix=fwidth(q);
   vec4 coarse=texture2D(driftAtlas,mat2(.013,-.004,.004,.013)*p);
   vec4 basin=texture2D(driftAtlas,mat2(.046,.021,-.021,.046)*p);
   // Wind streams curl along the hill flanks. Break up the source image
   // with two non-parallel, smoothly warped world-space projections.
   mat2 windDir=mat2(.82,.57,-.57,.82);
   vec2 warp=vec2(coarse.b-.5,basin.b-.5);
   vec2 wind=windDir*p*.116+warp*.157;
   vec4 rip=texture2D(driftAtlas,wind);
   vec4 grit=texture2D(driftAtlas,mat2(.36,.093,-.093,.36)*p);
   vec4 fineSand=texture2D(driftAtlas,mat2(.573,.713,-.713,.573)*p);
   vec4 slip=texture2D(driftAtlas,mat2(.037,.045,-.045,.037)*p+.126*warp);
   float erosion=smoothstep(.27,.67,slip.b+.13*(slip.g-.5)+.28*warp.y);
   float loose=basin.b-.5;
   float rough=grit.b-.5;
   float cloud=coarse.b-.5;
   float verge=abs(q)-vDrift.w+2.1*loose+2.2*cloud+1.1*(rip.b-.5)+.4*rough+1.32*(erosion-.5);
   float road=1.-smoothstep(-2.4,1.03,verge);
   float shoulder=1.-smoothstep(.03,2.,abs(verge+.26));
   // Cluster pebbles on shoulders and in small washouts.
   float rubble=smoothstep(.45,.72,rip.b+.43*rough+.43*loose);
   float gravel=clamp(.12+1.31*rubble+.62*shoulder,0.,1.);
   float gravelColor=gravel*(1.04*(rip.a-.717)+.86*(grit.a-.717));
   // Blend two non-parallel projections so a feature in the source does
   // not become a recognisable stamp (or a mirror seam) beside the road.
   vec2 photoUV=wind+warp*.036;
   vec3 sand1=texture2D(sandPhoto,photoUV).rgb;
   vec3 sand2=texture2D(sandPhoto,mat2(.217,-.083,.083,.217)*p+.12*warp).rgb;
   vec3 sandBlend=mix(sand1,sand2,.18+.52*erosion+.068*road);
   float sandDetail=photoReady*(dot(sandBlend,vec3(.28,.63,.09))-.705);
   vec2 gradPhoto=vec2(texture2D(sandPhoto,photoUV+vec2(.0016,0.)).g,
                       texture2D(sandPhoto,photoUV+vec2(0.,.0016)).g)-sand1.gg;
   vec4 braid=texture2D(driftAtlas,vec2(q*.54+basin.b*.12,p.y*.049));
   vec4 scour=texture2D(driftAtlas,vec2((q-.41*vSkid)*1.46+rough*.037,p.y*.135));
   float threads=braid.b-.5;
   float broken=scour.b-.5;
   float lane=q+rough*.071+.043*(rip.b-.5)+.072*threads+.031*broken;
   float aa=min(pix*.65,.27);
   vec3 a=sandTrack(lane-vGrooves.x,.963,.88+loose*.29+threads*.44,aa);
   vec3 b=sandTrack(lane-vGrooves.y,.963,.86-cloud*.32+threads*.52,aa);
   vec3 c=sandTrack(lane-vGrooves.z,1.036,.57+.57*cloud+.61*threads,aa);
   vec3 d=sandTrack(lane-vGrooves.w,.906,.58-.61*loose+.55*threads,aa);
   vec3 e=sandTrack(lane-vSkid,.897,.48+.66*loose-.56*cloud,aa);
   vec2 pair=max(max(a.xy,b.xy),max(c.xy,d.xy));
   vec2 print=max(pair,e.xy)*road*(1.-smoothstep(.11,.43,pix));
   // Wind fills old indentations first. Exposed lips stay crisp where
   // the surface has been freshly disturbed.
   float scuff=smoothstep(.22,.69,.49+.6*cloud+.44*loose+1.17*broken+.46*rough);
   print*=.68+.32*scuff;
   float cut=print.x;
   float lip=print.y*(1.-cut*.66);
   // Filter the chevrons according to the projected footprint, to avoid
   // aliasing from the chase camera as the surface recedes.
   float axis=min(min(abs(a.z),abs(b.z)),min(min(abs(c.z),abs(d.z)),abs(e.z)));
   float treadPhase=p.y*6.7+axis*4.9+threads*.22;
   float shoe=smoothstep(.004,.019,abs(axis-.103));
   float tread=(smoothstep(.05,.32,abs(fract(treadPhase)-.5))-.63)
               *cut*shoe*(1.-smoothstep(.16,.56,fwidth(treadPhase)));
   float furrow=road*(.46*threads+.39*broken+.08*(braid.r-.5));
   float gust=smoothstep(.13,.69,basin.b+.52*cloud+.25*(rip.b-.5));
   float rippleFade=1.-smoothstep(.046,.163,length(fwidth(p)));
   float windAmount=(.13+.83*gust)*(.72+.38*erosion)*(1.-road*.94);
   float dunes=(rip.g-.5)*windAmount*rippleFade;
   float banks=(slip.g-.5)*(.34+.66*erosion)*(1.-road*.91);
   vec4 windSlope=texture2D(driftSlopes,wind)-vec4(.502);
   vec2 gravelSlope=texture2D(driftSlopes,mat2(.36,.093,-.093,.36)*p).ba-.502;
   vec2 driftSlope=(windSlope.rg*windAmount*.91+windSlope.ba*.44*gravel
                   +gradPhoto*photoReady*1.95)*windDir+gravelSlope*.27*gravel;
   float mineral=.17*(fineSand.r-.5)+.142*(grit.r-.5)+.073*(rip.r-.5);
   float silt=mix(.75,1.,smoothstep(.18,.64,sandBlend.g))*photoReady;
   float albedo=1.+(2.35-.64*cut)*sandDetail+.19*dunes+.135*banks+.14*rough+.27*loose+.28*cloud+mineral;
   albedo-=.36*(photoReady-silt)+.051*shoulder*erosion;
   albedo+=furrow+.207*lip-.291*cut+.31*tread+gravelColor;
   vec3 compacted=mix(vec3(1.),vec3(.75,.712,.662),road);
   float dust=smoothstep(.17,.82,coarse.b+.59*loose);
   vec3 mineralTint=mix(vec3(.94,.889,.799),vec3(1.011,1.051,1.085),dust);
   diffuseColor.rgb*=compacted*mineralTint*clamp(albedo,.17,1.68);
   // Compact damp sand stains the high-tide line. A much narrower
   // reflecting film tracks the current swash all the way around corners.
   float strand=coast.x*smoothstep(-6.,1.,q+2.2*loose+3.2*cloud+.45*rough);
   float film=1.-smoothstep(.12,3.9,vToSurf+1.13*loose+.41*rough);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.91,1.14,1.46),coast.x);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.53,.535,.56),strand)*(1.-.24*film);
   // Heights in metres. Layer broad corrugations, ridges and wind-carved
   // crests, retaining fine sand and gravel relief only under the camera.
   float relief=.043*banks+.036*road*(.52*threads+.22*broken)-.046*cut+.022*lip+.006*tread;
   relief+=.006*rough+.008*(rip.b-.5);
   relief*=1.-smoothstep(44.,105.,viewDist);
   relief*=1.-.48*strand-.45*film;
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=mix(roughnessFactor,.49+.18*rough,strand);
   roughnessFactor=mix(roughnessFactor,.152+.07*rough,film);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   // Surface gradient from the projected tangents, in view space. Works
   // on slopes and in banked turns without a separate tangent attribute.
   vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
   vec3 rx=cross(sy,normal),ry=cross(normal,sx);
   float det=dot(sx,rx);
   vec3 grad=(dFdx(relief)*rx+dFdy(relief)*ry)*sign(det);
   normal=normalize(max(.00000001,abs(det))*normal-grad);
   float sunward=dot(normal,mat3(viewMatrix)*vec3(.692,.478,-.544));
   float slopeFade=(.31+.69*smoothstep(.02,.39,sunward))*(1.-smoothstep(21.,67.,viewDist));
   vec3 slopeView=mat3(viewMatrix)*vec3(driftSlope.x,0.,-driftSlope.y)*slopeFade;
   normal=normalize(normal-(slopeView-dot(normal,slopeView)*normal)*(1.-.49*strand-.42*film));
   if(strand>0.){
    vec3 ray=normalize(vViewPosition);
    float grazing=pow(1.-clamp(dot(normal,ray),0.,1.),4.);
    vec3 skyRay=reflect(-ray,normal);
    float sparkle=pow(max(0.,dot(skyRay,mat3(viewMatrix)*vec3(.692,.478,-.544))),126.);
    totalEmissiveRadiance+=vec3(.34,.57,.78)*grazing*(.06*strand+.47*film)
                      +vec3(1.,.83,.57)*sparkle*(.045*strand+.74*film);
   }
  `)
 }
 return mat
}

// Pack the roadside into a single static mesh per section, including all
// stones, grasses, cliff strata, flexible markers and steelwork.
export function builder(){
 const pos=[],colors=[],idx=[],cache=new Map()
 function pt(x,y,z,c,gain=1){
  const i=pos.length/3
  let base=cache.get(c);if(!base){base=new T.Color(c);cache.set(c,base)}
  pos.push(x,y,z);colors.push(base.r*gain,base.g*gain,base.b*gain);return i
 }
 function quad(a,b,c,d){idx.push(a,b,c,a,c,d)}
 function panel(a,b,c,d,col,bottom=1,top=1){quad(pt(...a,col,bottom),pt(...b,col,bottom),pt(...c,col,top),pt(...d,col,top))}
 function post(x,y,z,w,h,l,col){
  let a=x-w/2,b=x+w/2,d=z-l/2,e=z+l/2,t=y+h
  panel([a,y,e],[b,y,e],[b,t,e],[a,t,e],col,.77)
  panel([b,y,e],[b,y,d],[b,t,d],[b,t,e],col,.77)
  panel([b,y,d],[a,y,d],[a,t,d],[b,t,d],col,.77)
  panel([a,y,d],[a,y,e],[a,t,e],[a,t,d],col,.77)
  panel([a,t,e],[b,t,e],[b,t,d],[a,t,d],col)
 }
 function finish(mat){
  let geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(idx);geo.computeVertexNormals()
  const o=new T.Mesh(geo,mat);o.castShadow=o.receiveShadow=true;return o
 }
 return {pt,quad,panel,post,finish,tri:(a,b,c)=>idx.push(a,b,c)}
}

// Small lateral cells over the shoulders and every drivable ridge. At
// 240 metres the physics surface flattens. Sparse rings then carry the
// world-space sand shader across the entire reachable plain.
const offsets=[0]
for(let j=1;j<=40;j++)offsets.push(j*.3)
for(let j=1;j<=7;j++)offsets.push(12+j*6/7)
for(let j=1;j<=72;j++)offsets.push(18+j*1.75)
for(let j=1;j<=31;j++)offsets.push(144+j*2.4)
for(let j=1;j<=6;j++)offsets.push(218.4+j*3.6)
for(let j=1;j<=12;j++)offsets.push(240+8*2**j)
offsets.unshift(...offsets.slice(1).reverse().map(v=>-v))

// Deep sea is covered by the water shelf. Trim the expensive hidden half
// of the mesh and sink it under wave troughs beyond the drivable shallows.
const beachOffsets=offsets.filter(q=>q<48)
function* landMesh(begin,span,mat,beach){
 const columns=beach?beachOffsets:offsets
 const size=columns.length,rows=span/2
 let g=new T.BufferGeometry(),points=size*(rows+1),pos=new Float32Array(points*3),uv=new Float32Array(points*2),
     grooves=new Float32Array(points*4),skid=new Float32Array(points),
     rgb=new Float32Array(points*3),idx=new Uint16Array(rows*(size-1)*6),index=0
 for(let i=0;i<=rows;i++){
  if(i%10===0)yield
  const s=begin+i*2,mid=path(s),w=width(s),salt=beach?0:flat(s),lines=racingLines(s)
  const gateS=s<500?46:1000*Math.round(s/1000)
  const nearGate=abs(s-gateS)<2.5&&gateS<=LENGTH
  for(let j=0;j<size;j++){
   const q=columns[j],d=abs(q),x=mid+q
   let y=height(x,s)
   if(beach&&q>16)y-=2.3*smooth((q-16)/13)
   // Broad, shallow grooves are geometric, leaving the fine shoulder and
   // tread to the normal shader. Keep the visual sink under two centimetres.
   if(d<w){
    let depth=0
    for(let k=0;k<5;k++){
     const dist=abs(abs(q-lines[k])-halfAxles[k])
     depth=max(depth,smooth(1-dist/.48)*(k<2?1:.66))
    }
    y-=.019*depth*smooth(w-d)
   }
   let b=i*size+j
   for(let k=0;k<4;k++)grooves[b*4+k]=lines[k]
   skid[b]=lines[4]
   pos[3*b]=x;pos[3*b+1]=y;pos[3*b+2]=-s
   uv[2*b]=q;uv[2*b+1]=w
   let tone=.962+(1-smooth((d-156)/84))*(.052*cos(x*.19+s*.1)+.079*sin(y*.32+x*.04))
   // Sample the horizon in the solar azimuth. A dune crest can shade
   // the valley floor even when the crest is outside the shadow camera.
   if(d>16&&d<178&&salt<.95){
    let shade=0
    for(const gap of [7,17,29]){
     const xx=x+gap*.786,ss=s+gap*.618
     const rise=height(xx,ss)-y
     shade=max(shade,smooth((rise/gap-.411)/.215))
    }
    tone*=1-.44*shade*smooth((d-16)/12)*smooth((178-d)/60)
   }
   // Retain contact under the gate footings even outside the moving shadow map.
   if(nearGate){
    const pd=abs(x-path(gateS))-width(gateS)-1.38
    tone*=1-.64*smooth(1-Math.hypot(pd*.57,(s-gateS)*.48))
   }
   rgb[3*b]=(.887-.076*salt)*tone;rgb[3*b+1]=(.484+.226*salt)*tone;rgb[3*b+2]=(.219+.328*salt)*tone
   if(i&&j){
    const a=b-size-1,c=b-size,e=b-1
    // Pick the diagonal that follows the crest. Fixed diagonals can leave
    // a visible gap beneath a tire on the sharp lee side of a dune.
    let alternate=false
    if(d>13&&d<240){
     const ab=pos[a*3+1]+y,ce=pos[c*3+1]+pos[e*3+1]
     if(abs(ab-ce)>.01){
      const middle=2*height((x+pos[a*3])*.5,s-1)
      alternate=abs(ab-middle)>abs(ce-middle)
     }
    }
    if(alternate){
     idx[index++]=a;idx[index++]=c;idx[index++]=e
     idx[index++]=c;idx[index++]=b;idx[index++]=e
    }else{
     idx[index++]=a;idx[index++]=c;idx[index++]=b
     idx[index++]=a;idx[index++]=b;idx[index++]=e
    }
   }
  }
 }
 yield
 g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('color',new T.BufferAttribute(rgb,3))
 g.setAttribute('grooves',new T.BufferAttribute(grooves,4));g.setAttribute('skid',new T.BufferAttribute(skid,1))
 g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals()
 // Adjacent chunks use identical normals at the shared driving-surface edge.
 for(const row of [0,rows]){
  const s=begin+row*2
  for(let j=0;j<size;j++){
   const i=row*size+j,x=pos[i*3]
   let a=height(x-.65,s)-height(x+.65,s),b=height(x,s+.65)-height(x,s-.65),k=1/Math.hypot(a,1.3,b)
   g.attributes.normal.setXYZ(i,k*a,k*1.3,k*b)
  }
 }
 // Cool and darken the shaded faces. The stationary dunes sit outside
 // the compact moving shadow map used by the racers.
 const normal=g.attributes.normal.array
 for(let k=0;k<normal.length;k+=3){
  const exposure=.69*normal[k]+.48*normal[k+1]-.54*normal[k+2]
  const shade=smooth((.43-exposure)/.48)
  rgb[k]*=1-.42*shade;rgb[k+1]*=1-.43*shade;rgb[k+2]*=1-.21*shade
 }
 const mesh=new T.Mesh(g,mat);mesh.receiveShadow=true;return mesh
}

// Local haze matches the plateaus to the distant mountain panorama. Keep
// upper escarpments in cooler air than the foot of the dust-filled valley.
function sandstone(t,coast){
 const rock=new T.MeshLambertMaterial({vertexColors:true})
 rock.onBeforeCompile=shader=>{
  shader.uniforms.scree={value:t}
  shader.uniforms.coast=coast
  shader.vertexShader='varying vec3 vButte;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vButte=position;
  `)
  shader.fragmentShader='varying vec3 vButte;uniform vec2 coast;uniform sampler2D scree;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float horizonFade=smoothstep(520.,760.,length(vViewPosition));
   float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   if(horizonFade>stipple)discard;
   float rFace=vButte.x*.57+vButte.z*.83;
   // Cross-bedded sandstone. Horizontal beds split by deep vertical faults.
   float rDistFine=length(vViewPosition);
   vec2 coords=vec2(rFace,vButte.y);
   float exposed=1.-smoothstep(135.,380.,rDistFine);
   float erosion=texture2D(scree,coords*.029).b;
   vec4 flake=texture2D(scree,vec2(rFace*.232,vButte.y*.47));
   float rAlt=vButte.y+.78*sin(rFace*.051)+.22*cos(rFace*.29)+.71*(erosion-.5);
   vec4 cracks=texture2D(scree,vec2(rFace*.112,rAlt*.008));
   vec4 layers=texture2D(scree,vec2(rFace*.012,rAlt*.094+.046*cracks.b));
   vec4 grit=texture2D(scree,vec2(rFace*.164,rAlt*.148));
   float ao=.48+.54*smoothstep(.23,.65,cracks.b)+.31*(grit.b-.5);
   ao*=.64+.56*layers.b+.16*grit.r;
   vec4 bed=texture2D(scree,vec2(rFace*.023,rAlt*.34+.09*grit.b));
   float fissure=smoothstep(.22,.465,cracks.b+.27*(grit.b-.5));
   float ledges=smoothstep(.239,.56,bed.b+.24*(flake.b-.5));
   float stoneHeight=.36*ledges+.91*fissure+.24*grit.b+.26*flake.b;
   ao*=mix(1.,(.43+.67*ledges)*(.63+.53*fissure)+.56*(flake.b-.5),exposed);
   diffuseColor.rgb*=mix(vec3(.83,.735,.647),vec3(1.1,1.067,1.016),layers.b)*max(.12,ao);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
   vec3 rx=cross(sy,normal),ry=cross(normal,sx);
   float det=dot(sx,rx);
   vec3 grad=(dFdx(stoneHeight)*rx+dFdy(stoneHeight)*ry)*sign(det);
   normal=normalize(max(.00000001,abs(det))*normal-grad*.67*exposed);
  `).replace('#include <fog_fragment>',`
   float rDist=length(vViewPosition);
   float rHaze=clamp(.075+.87*smoothstep(85.,530.,rDist)+.19*(1.-smoothstep(6.,46.,vButte.y)),.085,.96);
   vec3 hazeColor=mix(vec3(.72,.469,.306),vec3(.516,.375,.308),smoothstep(9.,43.,vButte.y));
   hazeColor=mix(hazeColor,mix(vec3(.81,.85,.846),vec3(.58,.694,.766),smoothstep(8.,138.,vButte.y)),coast.x);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,hazeColor,rHaze*(1.-.17*coast.x));
  `)
 }
 return rock
}

function cliff(b,r,x,z,h,radius,peak=false){
 // Linked strata with erosion channels and scree slopes at the base.
 const count=34,phase=r()*6,outline=[],taper=.32+.54*r(),stretch=.83+.68*r(),cut=r()*.42
 for(let k=0;k<count;k++){
  const a=phase+2*PI*(k+.34*r())/count,fault=r()**4
  const radiusBias=.93+.078*sin(5*a)+.058*cos(7*a)+r()*.1-.17*fault
  const rim=.012*sin(a*3)+.03*r()-.08*fault-cut*smooth((.46+sin(a))*.9)
  outline.push([cos(a)*radiusBias,sin(a)*radiusBias*stretch,rim,.91+.15*r()-.51*fault])
 }
 const ledge=.43+.19*r(),chip=rng((x*713+z*831)|0)
 const layers=[[-.72,1.65,0x9b5841],[.1,1.25,0xc37d55],[.17,1.11,0xb36941],[.194,1.075,0x823524],
  [.206,1.1,0xd69460],[.227,1.091,0xa7553b],[.26,1.04,0xb36941],[.29,.971,0x7a3925],[ledge-.11,.9,0xa35335],
  [ledge-.05,.8,0x803e30],[ledge,.81,0xb36641],[ledge+.05,.74,0xd48850],[.73,.7,0x9f5036],[.79,.69,0x813e2a],
  [.81,.68,0xb7603e],[.89,.65,0xaf5b39],[.926,.6,0x7b382a],[.956,.62,0xad6540],[1,.55,0xcd8252]]
 let prev
 for(let i=0;i<layers.length;i++){
  const [u,w,tint]=layers[i],next=[]
  const cutNoise=i>=2&&i<=6?chip:r
  for(let k=0;k<count;k++){
   const [a,c,rim,light]=outline[k]
   const r0=w*(1+max(0,u)*(taper-.66))*(.96+.08*cutNoise())*radius
   const base=h*(u+max(0,u)**2*rim)+.34*(chip()-.5)
   if(peak){
    const v=max(0,u),mass=r0*(1.-.91*v*v)
    const stone=[0x584c44,0x726352,0x756754,0x726250,0x635545,0x887769][i%6]
    // keep the outline irregular where the ridges catch the sun
    next.push(b.pt(x+a*mass-v*h*.08,base,z+c*mass+v*h*.12,stone,light*(.84+chip()*.32)))
   }else next.push(b.pt(x+a*r0,base,z+c*r0,tint,light*(.84+chip()*.32)))
  }
  if(i)for(let k=0;k<count;k++){
   const n=(k+1)%count
   b.quad(prev[n],prev[k],next[k],next[n])
  }
  prev=next
 }
 const cap=peak?b.pt(x-h*.08,h,z+h*.12,0x877461):b.pt(x,h*(.998-cut*.2),z,0xc78053)
 for(let k=0;k<count;k++)b.tri(prev[k],cap,prev[(k+1)%count])
}

function stones(b,r,x,y,z,radius,c){
 const sides=5,phase=r()*6,tall=radius*(.5+r()*.78)
 let cap=b.pt(x,y+tall,z,c),start
 for(let i=0;i<sides;i++){
  let a=phase+i*2*PI/sides,d=radius*(.69+r()*.52)
  let u=cos(a)*d,v=sin(a)*d
  const base=b.pt(x+u,y-.31*radius,z+v,c,.39);if(!i)start=base
  b.pt(x+.61*u,y+tall*(.56+.43*r()),z+.61*v,c,.97+r()*.23)
 }
 for(let i=0;i<sides;i++){
  let k=start+i*2,l=start+((i+1)%sides)*2
  b.quad(l,k,k+1,l+1);b.tri(l+1,k+1,cap)
 }
}
function tuft(b,r,x,y,z,size){
 for(let i=0;i<16;i++){
  let a=i*2.4,h=size*(.3+.76*r()),d=size*(.05+.84*r()),w=size*(.035+r()*.07)
  let u=cos(a)*d,v=sin(a)*d
  const tint=i%3?0xb9974b:0x887841
  b.tri(b.pt(x+u*.16-w,y-.09,z+v*.16,tint,.3),b.pt(x+u*.16+w,y-.09,z+v*.16+w,tint,.42),b.pt(x+u+.18*h,y+h,z+v,tint,1.55))
 }
}

const ink=0x152128,white=0xfff3d8,amber=0xff570c,steel=0x666259
function marker(b,s,d){
 let x=path(s)+d*(width(s)+.3),y=height(x,s),z=-s
 const bend=(slope(s+16)-slope(s-16))/32
 b.post(x,y-.61,z,.092,1.67,.084,white)
 b.post(x,y+.79,z,.118,.31,.103,amber)
 b.post(x,y+.68,z,.111,.11,.105,ink)
 if(abs(bend)>.0052&&Math.sign(bend)===-d){
  b.post(x,y+.82,z,.084,1.14,.08,steel)
  // Double chevron on the outer line. Face back toward the approaching car.
  const a=Math.atan(slope(s-16))+.22*d
  let q=(u,v,g=0)=>[x+u*cos(a)-g*sin(a),y+v,z+u*sin(a)+g*cos(a)]
  b.panel(q(-1.25,1.02),q(1.25,1.02),q(1.25,2.4),q(-1.25,2.4),white)
  b.panel(q(-1.19,1.08,.012),q(1.19,1.08,.012),q(1.19,2.34,.012),q(-1.19,2.34,.012),ink)
  for(const u of [-.52,.52]){
   let l=u+d*.49,h=u+d*.06
   b.panel(q(l,1.17,.023),q(h,1.17,.023),q(h-d*.57,1.71,.023),q(l-d*.57,1.71,.023),0xffcc25)
   b.panel(q(l-d*.57,1.71,.023),q(h-d*.57,1.71,.023),q(h,2.25,.023),q(l,2.25,.023),0xffcc25)
  }
 }else if(s%60===0){
  // Bent mast with a narrow pennant and contrasting stripe.
  b.post(x,y+.75,z,.056,3.52,.056,ink)
  const edge=(h,outer)=>{
   const k=clamp((h-3.52)*1.42,0,1),t=clamp((h-1.21)/3,0,1)
   return [x+d*(outer?(.85-k*k*.8):.018),y+h,z+.11*sin(4*t+s)*outer]
  }
  let stops=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23]
  let hues=[ink,white,ink,amber,white,amber,amber,amber,amber,amber]
  for(let i=1;i<stops.length;i++){
   let a=stops[i-1],h=stops[i]
   b.panel(edge(a,0),edge(a,1),edge(h,1),edge(h,0),hues[i-1])
  }
 }
}

function gate(b,s,boards){
 let x=path(s),y=height(x,s),w=width(s)+1.38
 let high=max(y,height(x-w,s),height(x+w,s))+7.35
 const z=-s
 for(let d of [-1,1]){
  let xx=x+d*w,base=height(xx,s)-.13
  b.post(xx,base-.94,z,1.04,high-base+2.32,.81,ink)
  b.post(xx,base-.94,z,1.39,1.19,1.19,ink)
  b.post(xx,base-.94,z,1.13,1.38,.86,steel)
  b.post(xx,base+.44,z,1.11,.84,.85,amber)
  for(let i=0;i<3;i++){
   let yy=base+1.54+i*.66
   b.panel([xx-.51,yy,z+.41],[xx+.51,yy+.41,z+.41],[xx+.51,yy+.72,z+.41],[xx-.51,yy+.31,z+.41],white)
  }
  for(let q of [-1,1])b.post(xx+q*.507,base,z+.394,.072,high-base+1.28,.068,0x9c9da0)
  for(let k of [-1,1]){
   let a=xx+d*k*1.39
   b.post(a,height(a,s)-.7,z,.056,high-height(a,s)+3.4,.056,steel)
   b.post(a,height(a,s)-.7,z,.161,.884,.161,ink)
   b.panel([a,high+1.41,z],[a+d*1.53,high+1.16,z-.43],[a+d*1.53,high+2.11,z-.43],[a,high+2.7,z],k>0?amber:ink)
  }
 }
 b.post(x,high,z,2*w+1.05,1.91,1.04,ink)
 b.post(x,high-.11,z,2*w+1.05,.12,1.04,amber)
 b.post(x,high+1.9,z,2*w+1.05,.08,1.04,steel)
 b.post(x,high-.17,z,2*w+.25,.07,.77,ink)
 for(let d of [-1,1])for(let i=0;i<7;i++)for(let j=0;j<5;j++)if((i+j)%2===0){
  b.post(x+d*(w-i*.36),high+.05+j*.36,z+.546,.36,.36,.04,white)
 }
 if(!boards.has(s)){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=128
  const c=canvas.getContext('2d')
  c.fillStyle='#152128';c.fillRect(0,0,1024,128)
  c.fillStyle='#fff1d9';c.textBaseline='middle';c.textAlign='center';c.font='102px Head, sans-serif'
  c.fillText(s===46?'DUST RIOT   /   START':s===LENGTH?'FINISH':(s/1000)+' KM    /    DUST RIOT',512,62,950)
  let t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  boards.set(s,new T.MeshBasicMaterial({map:t}))
 }
 const sign=new T.Mesh(new T.PlaneGeometry(min(13.5,2*w-5.3),1.69),boards.get(s))
 sign.position.set(x,high+.945,z+.556)
 return sign
}

// Leftovers from an earlier course. Form the corrugations with strips of
// bent steel so they catch the sun. Several loose ends sink into the drifts.
function brokenRail(b,from,d,r){
 const offset=9+r()*7,span=3.6+r()*1.4,count=4+Math.floor(r()*5)
 const oxide=0x73462f,metal=0x776c5e,cap=0xc19c72
 const drop=Math.floor(r()*(count-2))+1
 const crossSection=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],
  [.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]]
 let prev
 for(let i=0;i<=count;i++){
  const s=from+i*span,q=width(s)+offset+.48*sin(i*.87)
  const x=path(s)+d*q,z=-s,y=height(x,s)
  const bent=i===drop||i===count
  const rise=.92-.36*r()-(bent?.83:0)
  const lean=d*(.21*r()+(bent?.57:0))
  const edge=crossSection.map(([w,h])=>[x+lean*h-d*(w+.08),y+rise+h,z+.18*h])
  if(!bent){
   b.post(x,y-.81,z,.143,rise+1.23,.171,oxide)
   b.post(x,y+rise+.306,z,.167,.095,.197,cap)
   b.post(x-d*.134,y+rise-.034,z,.142,.068,.072,0x292725)
  }
  if(i&&i!==drop+1){
   const bleached=r()>.5
   for(let j=1;j<edge.length;j++){
    const hue=j===9||j===4?oxide:bleached&&j>5?cap:metal
    b.panel(prev[j-1],edge[j-1],edge[j],prev[j],hue,.64+.31*r(),.75+.33*r())
   }
  }
  prev=edge
 }
}

// World-space abrasion for oxidised barriers, chipped route stakes,
// weathered rock fragments and sun-bleached grass. No extra draw calls.
function roadsideMaterial(atlas){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
  shader.uniforms.wearAtlas={value:atlas}
  shader.vertexShader='varying vec3 vSurface;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vSurface=position;
  `)
  shader.fragmentShader='varying vec3 vSurface;uniform sampler2D wearAtlas;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 local=vec2(vSurface.x*.76+vSurface.z*.63,vSurface.y-.12*vSurface.z);
   vec4 corrosion=texture2D(wearAtlas,local*vec2(.42,.13));
   vec4 grit=texture2D(wearAtlas,local*vec2(2.9,2.38));
   float gritAmount=.64*corrosion.b+.28*grit.b+.08*grit.r;
   float metal=1.-smoothstep(.017,.115,abs(diffuseColor.r-diffuseColor.g));
   float rust=smoothstep(.58,.71,gritAmount)*metal;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.055,.016),rust*.82);
   diffuseColor.rgb*=.47+.93*gritAmount+.11*grit.r;
  `)
 }
 return mat
}

// Distant scenery stays resident across several ground-cache changes.
// The wide mountain bases are on the inland side only, beyond the hills.
function skyline(begin,span,rock,beach){
 const buttes=builder(),r=rng(38708+begin)
 const salt=beach?0:flat(begin),canyon=begin<2000||begin>5900&&begin<8100
 let rocky=false
 if(beach){
  const s=begin+span*r(),xx=path(s)-205-77*r()
  const h=84+81*r()+43*sin(s/211)
  cliff(buttes,r,xx,-s,h,69+r()*33,true)
  cliff(buttes,r,xx+61,-s-43,43+r()*45,36+r()*19,true)
  if(r()<.74)cliff(buttes,r,path(s)-117-r()*24,-s+26,23+r()*38,19+r()*14)
  rocky=true
 }else for(const d of [-1,1]){
  if(salt<.5&&r()<(canyon?.81:.24)){
   const s=begin+r()*span
   const xx=path(s)+d*(canyon?164+r()*51:184+r()*65)
   const h=canyon?41+r()*44:22+r()*26
   // A broad table and offset lower satellites break the repeated skyline.
   const count=canyon?2+Math.floor(r()*3):2
   for(let i=0;i<count;i++){
    const x=xx+d*r()*25,z=-s+r()*90-45
    const size=i===0?34+r()*19:14+r()*19
    cliff(buttes,r,x,z,h*(1-i*.17)+r()*3,size)
    rocky=true
   }
  }
 }
 if(!rocky)return null
 const mesh=buttes.finish(rock)
 mesh.castShadow=mesh.receiveShadow=false
 mesh.name='Skyline '+begin
 return mesh
}

function* roadside(begin,span,material,boards,beach){
 const b=builder(),random=rng(begin+9476),wash=rng(8517+begin),items=[]
 const salt=beach?0:flat(begin),canyon=begin<2000||begin>5900&&begin<8100
 const scrap=rng(11689+begin*23)
 if(begin>=0&&begin<LENGTH&&salt<.65){
  if(begin===0){
   if(!beach)brokenRail(b,19,1,scrap)
   brokenRail(b,74,-1,scrap)
  }else if(scrap()<(canyon?.67:.32))brokenRail(b,begin+7+scrap()*67,!beach&&scrap()>.5?1:-1,scrap)
 }
 for(let d of beach?[-1]:[-1,1]){
  for(let i=0;i<span;i+=12){
   const s=begin+i
   if(s>=0&&s<=LENGTH&&abs(s-46)>4&&abs(s-1000*Math.round(s/1000))>3)marker(b,s,d)
  }
  yield
  for(let i=0;i<48;i++){
   if(i%16===0)yield
   let s=begin+random()*span,q=width(s)+.78+random()**2*19
   let x=path(s)+q*d
   let size=.11+random()**2*(q<width(s)+4?.29:.76)
   if(i%3===0&&salt<.8){
    const tufts=2+random()*3
    for(let j=0;j<tufts;j++){
     let xx=x+random()-.5,ss=s+random()-.5
     tuft(b,random,xx,height(xx,ss)-.045,-ss,.15+random()*.77)
    }
   }else if(salt<.5||random()>.57){
    const cluster=1+random()*2.3
    for(let k=0;k<cluster;k++){
     let xx=x+random()-.5,ss=s+random()-.5
     stones(b,random,xx,height(xx,ss)-size*.21,-ss,size,random()>.42?0x995734:0xc28853)
     size*=.47
    }
   }
  }
 }
 // Weathered stone fragments in small fans. Keep them smaller than a
 // tyre tread and grouped at the verges to distinguish them from hazards.
 if(salt<.7)for(let i=0;i<28;i++){
  if(i===14)yield
  const center=begin+wash()*span
  const q=(beach||wash()>.5?-1:1)*(width(center)-1.73+wash()*5.26)
  const size=.047+wash()**2*.102
  const n=5+wash()*12
  for(let j=0;j<n;j++){
   const s=center+(wash()-.5)*4.3
   const x=path(s)+q+wash()+wash()-1
   const radius=size*(.21+.81*wash()**2)
   stones(b,wash,x,height(x,s)-radius*.34,-s,radius,wash()>.41?0x8b5f40:0xaf815a)
  }
 }
 for(let s=Math.ceil(begin/1000)*1000;s<begin+span;s+=1000)if(s>=0&&s<=LENGTH)items.push(gate(b,s===0?46:s,boards))
 yield
 items.push(b.finish(material));return items
}

export function ground(scene){
 const coast={value:new T.Vector2()}
 const atlas=noiseTex(),sand=sandMaterial(atlas,coast),rock=sandstone(atlas,coast)
 const objects=roadsideMaterial(atlas)
 const span=120,active=new Map(),boards=new Map(),distant=new Map()
 const pending=new Map()
 let lastBeach=false
 function* create(i,beach){
  const begin=i*span
  const land=yield* landMesh(begin,span,sand,beach)
  const props=yield* roadside(begin,span,objects,boards,beach)
  return [land,...props]
 }
 function remove(mesh){if(mesh){scene.remove(mesh);mesh.geometry.dispose()}}
 return (s,x=path(s),beach=false,time=0)=>{
  const center=Math.floor(s/span),switching=lastBeach!==beach
  lastBeach=beach
  coast.value.set(beach?1:0,time)
  for(const [i,pieces] of active)if(switching||i<center-1||i>center+6){
   for(const mesh of pieces)remove(mesh)
   active.delete(i)
  }
  for(const i of pending.keys())if(switching||i<center-1||i>center+6)pending.delete(i)
  for(const [i,mesh] of distant)if(switching||i<center-2||i>center+9){
   remove(mesh)
   distant.delete(i)
  }
  // Keep the camouflaged outer band resident before its nearest points
  // can become visible. Wide detours move the skyline beyond the racer.
  const q=x-path(s),offset=Math.sign(q)*max(0,abs(q)-20)*smooth((abs(q)-20)/20)
  for(let i=center-2;i<=center+9;i++){
   if(!distant.has(i)){
    const mesh=skyline(i*span,span,rock,beach)
    distant.set(i,mesh)
    if(mesh)scene.add(mesh)
   }
   const mesh=distant.get(i)
   if(mesh)mesh.position.x=offset
  }
  // Guarantee the near field, then spend a small work budget building
  // +4 through +6 in priority order. Never present a partial mesh.
  let yields=0,deadline
  for(let i=center-1;i<=center+6;i++)if(!active.has(i)){
   if(!pending.has(i))pending.set(i,create(i,beach))
   const work=pending.get(i)
   let part
   do{
    if(i>center+3){
     if(!yields)deadline=performance.now()+2
     if(yields>=2&&performance.now()>=deadline)return
     yields++
    }
    part=work.next()
   }while(!part.done)
   active.set(i,part.value);scene.add(...part.value);pending.delete(i)
  }
 }
}
