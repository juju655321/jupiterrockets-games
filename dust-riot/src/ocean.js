import * as T from 'three'
import {path} from './physics.js'
import {tideGLSL} from './tide.js'

// One seamless, mipmapped tile. RG carries the gradient of wind chop, B the
// density of foam and A the broken walls between neighbouring bubbles.
function whitewater(){
 const n=256,mask=n-1,out=new Uint8Array(n*n*4),field=new Float32Array(n*n)
 let seed=1681
 const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const noise=Float32Array.from({length:n*n},r)
 function layer(x,y,m){
  const a=x|0,b=y|0,f=x-a,g=y-b,u=f*f*(3-2*f),v=g*g*(3-2*g)
  const i=a&m,j=(a+1)&m,k=(b&m)*n,l=((b+1)&m)*n
  return (noise[k+i]*(1-u)+noise[k+j]*u)*(1-v)+(noise[l+i]*(1-u)+noise[l+j]*u)*v
 }
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=x+y*n
  const a=layer(x/32,y/32,7),b=layer(x/16,y/16,15),c=layer(x/8,y/8,31)
  const d=layer(x/4,y/4,63),e=layer(x/2,y/2,127)
  field[i]=a+.58*b+.31*c+.155*d+.072*e+.033*noise[i]
  out[i*4+2]=255*(.35*a+.26*b+.19*c+.11*d+.06*e+.03*noise[i])
  let s=x/8+.53*b,t=y/8+.47*a,near=8,next=8
  for(let v=(t|0)-1;v<=(t|0)+1;v++)for(let u=(s|0)-1;u<=(s|0)+1;u++){
   const k=(u&31)+(v&31)*32
   const dx=s-u-noise[k],dy=t-v-noise[k+1324],dist=dx*dx+dy*dy
   if(dist<near){next=near;near=dist}else if(dist<next)next=dist
  }
  out[i*4+3]=255*Math.max(0,1-(Math.sqrt(next)-Math.sqrt(near))*4.7)
 }
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=(x+y*n)*4
  out[i]=T.MathUtils.clamp(128+345*(field[(x+1&mask)+y*n]-field[(x-1&mask)+y*n]),0,255)
  out[i+1]=T.MathUtils.clamp(128+345*(field[x+(y+1&mask)*n]-field[x+(y-1&mask)*n]),0,255)
 }
 const map=new T.DataTexture(out,n,n)
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
 map.wrapS=map.wrapT=T.RepeatWrapping;map.needsUpdate=true
 return map
}

// Resample the race spline only when moving to the next grid cell. The centre
// rows keep their world coordinates across every seam, even during boost.
function shelf(){
 const q=[-1.25,-.5,0,.25,.5],rows=[]
 for(let x=1;x<=38;x+=.5)q.push(x)
 for(let x=39;x<=92;x++)q.push(x)
 for(let x=94;x<=158;x+=2)q.push(x)
 q.push(164,172,186,208,246,320,450,660,920,1200,1600)
 for(let s=-1600;s< -128;s+=128)rows.push(s)
 for(let s=-128;s< -32;s+=4)rows.push(s)
 for(let s=-32;s<96;s++)rows.push(s)
 for(let s=96;s<224;s+=2)rows.push(s)
 for(let s=224;s<480;s+=8)rows.push(s)
 rows.push(480,520,576,640,768,960,1200,1600)
 const geo=new T.BufferGeometry(),indices=[],points=new Float32Array(q.length*rows.length*3)
 for(let y=0;y<rows.length;y++)for(let x=0;x<q.length;x++){
  const j=x+y*q.length
  points[j*3]=q[x]
  if(x&&y)indices.push(j-q.length-1,j-q.length,j,j-q.length-1,j,j-1)
 }
 const pos=new T.BufferAttribute(points,3).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',pos)
 geo.setIndex(indices)
 let last
 return {geo,move(s){
  const anchor=Math.floor(s/8)*8
  if(anchor===last)return
  last=anchor
  for(let j=0;j<rows.length;j++){
   const station=anchor+rows[j],offset=path(station)
   for(let i=j*q.length;i<(j+1)*q.length;i++){
    points[3*i+1]=offset;points[3*i+2]=station
   }
  }
  pos.needsUpdate=true
 }}
}

const vertexShader=`
uniform float seconds;
varying vec3 vSea;
varying vec3 vSurf;
${tideGLSL}
void main(){
 float s=position.z,t=seconds;
 float edge=swash(s,t);
 float dist=position.x;
 float q=dist+edge;
 float offshore=smoothstep(25.,205.,q);
 float x=mix(position.y+q,dist+7.,offshore);
 // Breakers travel inland. Each component has its own heading and frequency.
 // Shoreward shoaling steepens the crest but attenuates its height in the wash.
 float reach=1.-smoothstep(88.,212.,abs(s+cameraPosition.z));
 float w=mix(q,x,offshore);
 float u=.382*w+1.87*t+.064*s+1.05*sin(.094*s-.36*t);
 float v=.64*w+2.46*t-.145*s+.5*sin(.053*s+.4*t);
 float h=.182*x+.053*s+1.32*t;
 float crest=sin(u)+.32*sin(2.*u-1.35);
 float swell=.29*crest+.128*sin(v)+.23*sin(h);
 float surf=smoothstep(.05,12.,dist)*(1.-smoothstep(92.,156.,dist))*reach;
 float level=mix(waterY(s,t),-.38,smoothstep(.1,26.,dist));
 float y=level+.024+surf*max(swell,-dist*.041);
 vSea=vec3(x,y,-s);
 vSurf=vec3(dist,surf*crest,surf*sin(v));
 gl_Position=projectionMatrix*viewMatrix*vec4(vSea,1.);
}
`

const fragmentShader=`
uniform sampler2D chop;
uniform float seconds;
varying vec3 vSea;
varying vec3 vSurf;
void main(){
 vec3 eye=cameraPosition-vSea;
 float range=length(eye);
 vec3 V=eye/range;
 float t=seconds;
 vec2 uv=vec2(vSurf.x,-vSea.z);
 vec4 wind=texture2D(chop,uv*vec2(.053,.034)+t*vec2(.126,-.011));
 vec2 warp=.31*(wind.rg-.5);
 vec4 roll=texture2D(chop,uv*vec2(.173,.119)+t*vec2(.205,.027)+warp*.17);
 vec4 micro=texture2D(chop,vec2(uv.x*.68+.31*uv.y,uv.y*.52-uv.x*.34)+warp*.21+vec2(.36,.041)*t);
 float edge=vSurf.x+.46*(wind.b-.5)+.32*(roll.b-.5)+.115*(micro.b-.5);
 vec3 normal=normalize(cross(dFdx(vSea),dFdy(vSea)));
 if(edge<-.13)discard;
 if(normal.y<0.)normal=-normal;
 float fade=1.-smoothstep(40.,164.,range);
 vec2 ripple=(wind.rg-.5)*.32+(roll.rg-.5)*.185+(micro.rg-.5)*.125;
 normal=normalize(mix(vec3(0.,1.,0.),normal,.67)+vec3(ripple.x,0.,-ripple.y)*(.24+.76*fade));
 vec3 R=reflect(-V,normal);
 vec3 sun=normalize(vec3(42.,29.,-33.));
 float angle=clamp(dot(V,normal),0.,1.);
 float fresnel=.022+.82*pow(1.-angle,5.);
 // Beer attenuation of refracted sand gives way to aquamarine and deep water.
 float thickness=max(0.,edge*.055)/max(.48,angle);
 vec3 bottom=vec3(.58,.375,.192)*(.64+.65*roll.b+.22*micro.r);
 vec3 volume=mix(vec3(.028,.334,.345),vec3(.009,.085,.155),smoothstep(.42,4.3,thickness));
 volume*=.83+.12*wind.b+.21*max(0.,vSurf.y)+.18*max(0.,dot(normal,sun));
 vec3 body=mix(volume,bottom,exp(-thickness*vec3(4.6,2.36,1.83)));
 vec3 sky=mix(vec3(.70,.758,.78),vec3(.089,.31,.55),smoothstep(-.04,.52,R.y));
 float glint=clamp(dot(R,sun),0.,1.);
 vec3 water=mix(body,sky,fresnel)+vec3(1.,.88,.67)*(.29*pow(glint,30.)+3.2*pow(glint,388.));
 // An aerated advancing edge, receding lace and discontinuous whitecaps.
 float rim=1.-smoothstep(.055,.52,abs(edge-.11));
 float wash=1.-smoothstep(.05,3.6,edge);
 float breaker=smoothstep(.69,1.26,vSurf.y+.24*vSurf.z+.46*(wind.b-.5));
 float density=.49*wind.b+.34*roll.b+.17*micro.b;
 float froth=clamp(.83*rim+.57*wash+.84*breaker,0.,1.);
 float coverage=smoothstep(.56,.88,froth+1.36*(density-.45)+.28*roll.a+.19*micro.a);
 float foam=clamp(coverage+froth*.24+.42*rim,0.,1.)*smoothstep(-.13,.02,edge);
 vec3 white=vec3(.864,.944,.924)*(.68+.22*micro.b+.18*roll.a+.16*max(0.,dot(normal,sun)));
 water=mix(water,white,foam);
 float haze=1.-exp(-range*range*.000009);
 gl_FragColor=vec4(mix(water,vec3(.598,.731,.782),haze),1.);
 #include <colorspace_fragment>
}
`

// Water is opaque and depth-tested. Absorption, reflections and foam share a
// single forward draw, avoiding an additional scene capture on phones.
export function ocean(scene){
 let mesh,grid
 return (s,time,active)=>{
  if(!active){if(mesh)mesh.visible=false;return}
  if(!mesh){
   grid=shelf()
   const mat=new T.ShaderMaterial({vertexShader,fragmentShader,side:T.DoubleSide,
     uniforms:{chop:{value:whitewater()},seconds:{value:0}}})
   mesh=new T.Mesh(grid.geo,mat)
   mesh.name='Tidal shelf'
   mesh.frustumCulled=false
   scene.add(mesh)
  }
  mesh.visible=true
  grid.move(s)
  mesh.material.uniforms.seconds.value=time
 }
}
