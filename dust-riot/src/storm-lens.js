import * as T from 'three'
import {stormField} from './storm.js'

export function stormMap(){
 const t=new T.DataTexture(stormField(),256,256,T.RedFormat)
 t.wrapS=t.wrapT=T.RepeatWrapping
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
 t.generateMipmaps=true;t.needsUpdate=true
 return t
}

// Optical depth increases past the camera's subject. The leading edge rolls
// over distant terrain first, leaving the near wheels and wheel tracks visible.
export const stormLens=`
uniform vec4 bank;
uniform sampler2D sandField;
float cloud(vec2 q){return texture2D(sandField,q).r;}
vec3 sandstorm(vec3 color,float z){
 float age=bank.x;
 vec2 p=vec2((coord.x-.5)*bank.y,coord.y-.5);
 float d=max(z-bank.z,0.);
 float farDust=1.-exp(-d*.068);
 vec2 uv=vec2(p.x*.84-age*.19,p.y*.95+.03*age);
 uv.x+=.045*farDust;
 float curl=cloud(uv+vec2(.2,-age*.08));
 vec2 whorl=uv+vec2(curl*.17,curl*.22-.082*age);
 float roll=cloud(whorl);
 float ridges=cloud(whorl*2.31-vec2(age*.30,0.));
 float wisps=cloud(vec2(p.x*.67-age*.56,p.y*2.7+roll*.39+age*.11));
 float fine=cloud(p*vec2(3.,7.)-vec2(age*2.,.12*age));
 float dust=roll*.46+ridges*.25+wisps*.22+fine*.07;
 float edge=age-1.53-p.x*.99+farDust*.7-abs(p.y-.04)*.68+(dust-.5)*1.35;
 float front=smoothstep(-.69,.61,edge)*(1.-smoothstep(5.24,6.83,edge-.76*farDust));
 float a=front*min(1.,bank.w*3.3);
 float depth=.09+.095*wisps+.038*farDust+min(d*(.198+.59*smoothstep(.70,1.,bank.w)*smoothstep(1.,4.,d)),6.2);
 float extinction=1.-exp(-depth*mix(.61,1.56,dust));
 float glow=smoothstep(-.35,.55,p.y)*.39+.12*coord.x;
 float light=clamp(glow+.79*dust+.36*(roll-cloud(whorl+vec2(-.031,.041)))-.06,0.,1.);
 vec3 suspended=mix(vec3(.185,.062,.019),vec3(.94,.605,.315),light);
 if(moonlit){
  suspended=mix(vec3(.009,.018,.046),vec3(.093,.158,.25),light);
  extinction*=1.-.62*smoothstep(.1,.74,color.r-color.b);
 }
 vec3 result=mix(color,suspended,extinction*a);
 float streak=cloud(vec2(p.x*2.7-age*4.1,p.y*83.+.43*sin(p.x*2.)+.55*age));
 return mix(result,vec3(1.,.74,.39),a*(moonlit?.24:1.)*(.022*fine+.24*smoothstep(.74,.99,streak)));
}
`
