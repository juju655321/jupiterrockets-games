import * as T from 'three'

// Reconstruct eye-space surface positions in the existing depth pass.
// One flickering light per group, with no additional shadow maps.
export function nightUniforms(){
 return {moonlit:{value:false},inverseView:{value:new T.Matrix3()},aspectRay:{value:new T.Vector2()},
  embers:{value:Array.from({length:10},()=>new T.Vector4())},countFires:{value:0}}
}
const point=new T.Vector3()
export function prepareNight(u,cam,sim,markers){
 u.moonlit.value=!!sim.night
 if(!sim.night)return
 u.inverseView.value.setFromMatrix4(cam.matrixWorld)
 const m=cam.projectionMatrix.elements
 u.aspectRay.value.set(1/m[0],1/m[5])
 let n=0
 for(const a of markers){
  if(n>=u.embers.value.length)break
  point.set(a.x,a.y+1.43,-a.s).applyMatrix4(cam.matrixWorldInverse)
  if(point.z>9||point.lengthSq()>53*53)continue
  const t=sim.t+a.seed
  u.embers.value[n++].set(point.x,point.y,point.z,(1+.12*Math.sin(t*17)+.08*Math.sin(t*27))*a.power)
 }
 u.countFires.value=n
}

export const nightLens=`
uniform bool moonlit;
uniform mat3 inverseView;
uniform vec2 aspectRay;
uniform vec4 embers[10];
uniform int countFires;
float skyHash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
vec3 moonSky(vec3 dir){
 float alt=max(dir.y,0.);
 vec3 sky=mix(vec3(.003,.006,.024),vec3(.062,.121,.221),exp(-alt*8.));
 vec2 xy=vec2(atan(dir.x,-dir.z),asin(clamp(dir.y,-1.,1.)));
 vec2 cells=xy*128.;
 float h=skyHash(floor(cells));
 vec2 offset=fract(cells)-vec2(.14+.7*fract(h*92.),.12+.76*fract(h*37.));
 float star=exp(-dot(offset,offset)*46.)*smoothstep(.93,1.,h);
 sky+=vec3(.54,.75,1.)*star*smoothstep(.025,.24,alt);
 vec3 disc=normalize(vec3(-.205,.206,-1.));
 float r=length(dir-disc);
 sky+=vec3(.36,.57,.84)*(.53*exp(-r*39.)+.116*exp(-r*7.));
 sky=mix(sky,vec3(.80,.91,1.),1.-smoothstep(.031,.034,r));
 return sky;
}
vec3 nightLight(vec3 base,float z){
 vec3 ray=vec3((coord*2.-1.)*aspectRay,-1.);
 vec3 hit=ray*z;
 float lum=dot(base,vec3(.299,.587,.114));
 vec3 blue=mix(base,vec3(lum),.73)*vec3(.056,.118,.234);
 blue+=pow(max(lum,0.),4.)*vec3(.050,.08,.13);
 float red=smoothstep(.46,.88,base.r)*smoothstep(.28,.58,base.r-base.g);
 float neon=smoothstep(.44,.95,base.b)*smoothstep(.23,.65,base.b-base.r);
 vec3 color=blue+base*(red*.66+neon*.54);
 color=mix(color,vec3(.018,.044,.095),smoothstep(42.,335.,z)*.87);
 if(z>1000.)color=moonSky(normalize(inverseView*ray));
 vec3 warm=vec3(0.);
 vec3 rd=normalize(ray);
 for(int j=0;j<10;j++){
  if(j>=countFires)break;
  vec4 fire=embers[j];
  vec3 toLight=fire.xyz-hit;
  float q=dot(toLight,toLight);
  float fade=fire.w*(1.-smoothstep(37.,53.,length(fire.xyz)));
  float pool=(1.-smoothstep(6.,74.,q))*3.3/(q+1.);
  float t=dot(fire.xyz,rd);
  vec3 off=fire.xyz-t*rd;
  float spread=dot(off,off);
  float seen=smoothstep(-1.1,.02,length(hit)-t)*step(.3,t);
  float halo=seen*(.29*exp(-spread*.62)+.055*exp(-spread*.15));
  float core=seen*(1.-smoothstep(.14,1.55,spread))*smoothstep(.62,.99,base.r);
  warm+=fade*(vec3(1.,.248,.036)*(pool*(.12+lum)+halo)+core*vec3(1.,.59,.13));
 }
 return color+warm;
}
`
