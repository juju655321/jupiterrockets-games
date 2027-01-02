import * as T from 'three'

// A thin sheet curls up the face of each front tire and tears at the lip.
// One instanced draw for the whole field. The opaque swell sits underneath
// and the ballistic droplets pass in front as the sheet loses cohesion.
function texture(){
 const n=128,data=new Uint8Array(n*n*2)
 let seed=242
 for(let i=0;i<data.length;i++)data[i]=(seed=Math.imul(seed,1664525)+1013904223>>>0)>>>24
 const map=new T.DataTexture(data,n,n,T.RGFormat)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 map.needsUpdate=true
 return map
}

const vertexShader=`
attribute vec4 center;
attribute vec4 heading;
uniform float clock;
varying vec3 film;
varying vec3 worldPos;
varying float force;
void main(){
 float u=position.x,h=position.y;
 float power=center.w;
 vec2 dir=heading.xy;
 vec2 outward=vec2(dir.y,-dir.x)*heading.z;
 // Water is pushed ahead of the patch, then escapes around the shoulder.
 // Broaden the outer half of the fan and trail it backwards at speed.
 float a=mix(-.44,1.37,u);
 float outer=max(a,0.);
 float band=smoothstep(0.,.27,u)*(1.-smoothstep(.58,1.,u));
 float surge=clock*9.+heading.w+outer*6.;
 float folds=.65*sin(19.*u-2.3*surge)+.39*sin(42.*u+.91*surge)+.23*sin(86.*u+3.2*surge);
 float flare=power*h*h;
 float lateral=a*(.67+.24*power)+flare*(.23+.62*outer+.053*folds);
 float ahead=.40-.83*outer*outer-1.45*pow(max(0.,-a),2.);
 ahead+=(.31-.84*outer)*flare+.07*folds*h+power*.08;
 float ridge=.34+.52*smoothstep(-.07,.65,a);
 float lip=power*band*ridge*(1.+folds*.24);
 float y=lip*(1.54*h-.54*h*h)-.049-.16*outer*flare*h;
 worldPos=center.xyz+vec3(dir.x*ahead+outward.x*lateral,y,-dir.y*ahead-outward.y*lateral);
 film=vec3(u,h,band);
 force=power;
 gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);
}
`
const fragmentShader=`
uniform sampler2D grains;
uniform float clock;
varying vec3 film;
varying vec3 worldPos;
varying float force;
void main(){
 vec3 view=normalize(cameraPosition-worldPos);
 vec3 normal=normalize(cross(dFdx(worldPos),dFdy(worldPos)));
 vec2 uv=film.xy*vec2(.136,.062)-clock*vec2(.14,.27);
 vec2 swell=texture2D(grains,uv*.42).rg;
 vec2 air=texture2D(grains,uv+.031*swell).rg;
 vec2 fizz=texture2D(grains,uv*4.9+.13*air).rg;
 float turbulence=dot(vec3(swell.x,air.x,fizz.y),vec3(.39,.38,.23));
 float h=film.y;
 float edge=h+1.35*(.5-turbulence)+.46*(.5-fizz.x);
 float alpha=film.z*(1.-smoothstep(.58,1.09,edge))*smoothstep(0.,.54,force);
 alpha*=smoothstep(0.,.19,h)*(1.-smoothstep(.71,1.,h));
 float holes=.44*air.x+.56*fizz.y;
 alpha*=smoothstep(.05+.36*h,.39+.32*h,holes);
 normal=normalize(normal+.61*(vec3(fizz.xy,air.y)-.5));
 float glint=pow(max(0.,1.-abs(dot(normal,view))),2.);
 float froth=smoothstep(.13,.72,h+.7*(air.y-.4)+.3*(swell.y-.4));
 vec3 water=mix(vec3(.036,.285,.292),vec3(.24,.59,.62),turbulence+glint*.32);
 vec3 milk=vec3(.84,.964,.96)*(.50+.46*fizz.x+.26*air.y);
 vec3 color=mix(water,milk,froth)+glint*.19;
 gl_FragColor=vec4(color,alpha*(.53+.37*froth));
 #include <colorspace_fragment>
}
`
export function curl(scene){
 let mesh
 return (tracks,time)=>{
  if(!tracks.length){if(mesh)mesh.visible=false;return}
  if(!mesh){
   const grid=new T.PlaneGeometry(1,1,64,12).translate(.5,.5,0)
   const geo=new T.InstancedBufferGeometry()
   geo.setIndex(grid.index);geo.setAttribute('position',grid.attributes.position)
   for(const key of ['center','heading'])geo.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(20*4),4).setUsage(T.DynamicDrawUsage))
   const mat=new T.ShaderMaterial({uniforms:{clock:{value:time},grains:{value:texture()}},vertexShader,fragmentShader,transparent:true,depthWrite:false,side:T.DoubleSide})
   mat.forceSinglePass=true
   mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;mesh.renderOrder=3
   mesh.name='Breaking tire sheets';scene.add(mesh)
  }
  mesh.material.uniforms.clock.value=time
  const {center,heading}=mesh.geometry.attributes
  let n=0
  for(const w of tracks){
   if(!w.front||w.power<.03||n>=20)continue
   center.setXYZW(n,w.x,w.y,-w.s,w.power)
   heading.setXYZW(n++,w.dx,w.ds,w.side,w.i*17.7+w.k*3.7)
  }
  mesh.visible=n>0;mesh.geometry.instanceCount=n
  if(n)center.needsUpdate=heading.needsUpdate=true
 }
}
