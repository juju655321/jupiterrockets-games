// Time the front from the shared race clock, including when a guest joins late.
// Only dunes races use this weather. No persistent state to reset on restart.
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
export function dustStorm(sim){
 if(!sim||sim.beach||sim.test||sim.t<22)return null
 const window=Math.floor((sim.t-22)/51)
 const age=sim.t-22-window*51-(window%3)*3
 if(!(age>=0&&age<7.6))return null
 const direction=window%2?-1:1
 const strength=smooth(age/2.55)*smooth((7.6-age)/2.35)
 return {age,direction,strength,wind:strength*(.86+.09*Math.sin(age*4)+.05*Math.sin(age*12))}
}

// A tileable turbulent density map. Reuse one field for the rolling bank,
// fast near-camera sand and the lightweight canvas renderer.
let field
export function stormField(){
 if(field)return field
 const size=256
 field=new Uint8Array(size*size)
 let seed=113
 const noise=Float32Array.from(field,()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  let n=0
  for(let k=4,amp=.56;k<=256;k*=2,amp*=.52){
   const u=x*k/size,v=y*k/size,i=Math.floor(u),j=Math.floor(v)
   const a=smooth(u-i),b=smooth(v-j),p=i,q=(i+1)%k,r=j*size,s=(j+1)%k*size
   n+=amp*((noise[r+p]*(1-a)+noise[r+q]*a)*(1-b)+(noise[s+p]*(1-a)+noise[s+q]*a)*b-.5)
  }
  field[y*size+x]=Math.round(255*Math.max(0,Math.min(1,.5+1.32*n)))
 }
 return field
}
