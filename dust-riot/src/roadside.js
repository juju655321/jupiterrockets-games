// Deterministic spectator camps. Positions are relative to the race line,
// so the Lite, WebGL and multiplayer simulations see the same thrower.
export function campPlan(beach){
 // Keep the impact clear of jump faces and allow at least 20 m before
 // the next solid obstacle. Each thrower stands 3 m before the target.
 const targets=[347,1644,2303,3444,4754,5328,6388,7691,8526,9422,10770,11431]
 const camps=[]
 function add(s,d,n,hostile=false){
  camps.push({s,d:beach?-1:d,n,hostile,seed:s*13+(d>0?1:0)})
 }
 add(22,-1,5)
 if(!beach)add(35,1,5)
 add(78,1,4)
 add(185,-1,5)
 for(let km=0;km<12;km++){
  const base=km*1000,side=km%2?-1:1
  if(km)add(base+112,side,4)
  const early=km%3!==1
  add(early?targets[km]-3:base+321+(km*79)%127,-side,4+km%3,early)
  add(early?base+630+(km*47)%125:targets[km]-3,side,3+km%4,!early)
  add(base+978,-side,6)
  if(!beach)add(base+965,side,4)
 }
 return camps.sort((a,b)=>a.s-b.s)
}
export const roads=[false,true].map(beach=>{
 const camps=campPlan(beach)
 const pieces=[]
 for(const c of camps){
  const {s,d,n,seed}=c
  for(let i=0;i<n;i++)pieces.push({type:0,s:s+i*1.65,d,q:1.95+.45*Math.sin(i*17+seed),seed:seed+i,hostile:c.hostile&&!i})
  pieces.push({type:1,s:s-2.6,d,q:2.9,seed})
  if(n>4)pieces.push({type:1,s:s+n*1.65+1,d,q:2.75,seed:seed+3})
  pieces.push({type:3,s:s-.97,d,q:1.21,seed,hostile:c.hostile})
 }
 for(let i=0;i<147;i++){
  const s=62+i*81+(i*17)%31
  if(camps.some(c=>s>=c.s-8&&s<=c.s+16)||Math.abs(s-1000*Math.round(s/1000))<9)continue
  pieces.push({type:2,s,d:beach||i%2?-1:1,q:1.72+((i*23)%14)*.37,seed:i})
 }
 return {camps,pieces:pieces.sort((a,b)=>a.s-b.s),ambushes:camps.filter(c=>c.hostile)}
})
