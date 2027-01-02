// Regenerate Lite's roadside atlas with Node 22.2+ after changing the meshes.
// A small orthographic depth buffer avoids browser, GPU or asset dependencies.
import {writeFileSync} from 'node:fs'
import {crc32,deflateSync} from 'node:zlib'
import {biker} from '../src/bikers.js'
import {bike,wreckage} from '../src/wreckage.js'
const cell=224,columns=8,width=cell*columns,height=cell*3
const ss=4,n=cell*ss,tilt=.12,cos=Math.cos(tilt),sin=Math.sin(tilt)
const stride=width*4+1,pixels=Buffer.alloc(stride*height)
const depth=new Float32Array(n*n),rgb=new Uint8ClampedArray(n*n*3)
function sprite(row,seed,model,yaw,ppm){
 depth.fill(-Infinity)
 const vertices=[],scale=ppm*ss
 function pt(x,y,z,col,gain=1){
  const light=Math.sqrt(gain)
  const u=n*.5+x*scale,v=n*.76+(sin*z-cos*y)*scale,w=cos*z+sin*y
  if(!(u>ss&&u<n-ss&&v>ss&&v<n-ss))throw Error('Geometry outside cell '+[row,seed])
  return vertices.push([u,v,w,(col>>>16&255)*light,(col>>>8&255)*light,(col&255)*light])-1
 }
 function tri(i,j,k){
  const a=vertices[i],b=vertices[j],c=vertices[k]
  const dx=b[0]-a[0],dy=b[1]-a[1],dz=(b[2]-a[2])*scale
  const ex=c[0]-a[0],ey=c[1]-a[1],ez=(c[2]-a[2])*scale
  const det=dx*ey-dy*ex
  if(Math.abs(det)<1e-7)return
  const nx=(dy*ez-dz*ey)/det,ny=(dz*ex-dx*ez)/det,l=Math.hypot(nx,ny,1)
  const sun=Math.max(0,(.61*nx-.74*ny+.27)/l)
  const sky=.66-.24*ny/l
  const channels=[sky+.71*sun,sky+.59*sun,sky+.43*sun+.06]
  const left=Math.floor(Math.min(a[0],b[0],c[0])),right=Math.ceil(Math.max(a[0],b[0],c[0]))
  const top=Math.floor(Math.min(a[1],b[1],c[1])),bottom=Math.ceil(Math.max(a[1],b[1],c[1]))
  for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){
   const u=x+.5-a[0],v=y+.5-a[1]
   const f=(u*ey-v*ex)/det,g=(v*dx-u*dy)/det,h=1-f-g
   if(f<0||g<0||h<0)continue
   const d=a[2]*h+b[2]*f+c[2]*g,p=y*n+x
   if(d<=depth[p])continue
   depth[p]=d
   for(let t=0;t<3;t++)rgb[p*3+t]=(a[3+t]*h+b[3+t]*f+c[3+t]*g)*channels[t]
  }
 }
 function quad(a,b,c,d){tri(a,b,c);tri(a,c,d)}
 function panel(a,b,c,d,col,low=1,high=1){
  quad(pt(...a,col,low),pt(...b,col,low),pt(...c,col,high),pt(...d,col,high))
 }
 model({pt,tri,quad,panel},0,0,0,yaw,seed)
 // Average only the covered samples, leaving straight alpha at each edge.
 for(let y=0;y<cell;y++)for(let x=0;x<cell;x++){
  let r=0,g=0,b=0,hits=0
  for(let i=0;i<ss;i++)for(let j=0;j<ss;j++){
   const p=(y*ss+i)*n+x*ss+j,d=depth[p]
   if(!Number.isFinite(d))continue
   let shade=1
   for(const offset of [-ss,ss,-ss*n,ss*n])if(depth[p+offset]>d+.054)shade-=.075
   r+=rgb[p*3]*shade;g+=rgb[p*3+1]*shade;b+=rgb[p*3+2]*shade;hits++
  }
  if(!hits)continue
  const dst=(y+row*cell)*stride+1+(x+seed*cell)*4
  pixels[dst]=r/hits;pixels[dst+1]=g/hits;pixels[dst+2]=b/hits;pixels[dst+3]=Math.round(255*hits/(ss*ss))
 }
}
for(let i=0;i<columns;i++){
 sprite(0,i,biker,.55+.16*Math.sin(i*5),60)
 sprite(1,i,bike,1.05+.28*Math.sin(i*3.9),43)
 sprite(2,i,wreckage,.4+.2*Math.sin(i*2.7),43)
}
function chunk(name,data){
 const out=Buffer.alloc(data.length+12)
 out.writeUInt32BE(data.length);out.write(name,4);data.copy(out,8)
 out.writeUInt32BE(crc32(out.subarray(4,-4)),out.length-4)
 return out
}
const header=Buffer.alloc(13)
header.writeUInt32BE(width);header.writeUInt32BE(height,4);header[8]=8;header[9]=6
const file=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),chunk('IDAT',deflateSync(pixels,{level:9})),chunk('IEND',Buffer.alloc(0))])
writeFileSync(new URL('../dist/road-art.png',import.meta.url),file)
console.log('Lite roadside atlas',width,height,file.length)
