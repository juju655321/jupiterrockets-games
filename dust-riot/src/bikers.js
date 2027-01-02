// Riders are part of the section's static roadside batch. The same race
// seed always gives the same silhouette, gesture, helmet and club colors.
const clubs=[0xff5520,0xffbd2b,0x23bcba,0xcd2945,0xd2c8a1,0x768944]
const hides=[0x302a29,0x20242b,0x663d28,0x322c34,0x242425]
const skin=[0x8c5038,0xdf9e6a,0x63392c,0xb2714d,0x9f5d3e]
const iron=0x898580,black=0x15151a,bone=0xf1dfb1
export function biker(b,x,y,z,facing,seed,arm=null){
 let state=Math.imul(seed+37,2654435761)
 const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 // Warm up consecutive seeds before picking the jacket and scarf.
 random();random();random()
 const pick=a=>a[Math.floor(random()*a.length)]
 const patch=pick(clubs),hide=pick(hides),denim=pick([0x363b46,0x4b4338,0x211f23])
 const bare=pick(skin),sleeve=random()<.44?bare:hide
 const scale=.94+random()*.14,c=Math.cos(facing)*scale,s=Math.sin(facing)*scale
 const pt=(u,h,v,color,shade=1)=>b.pt(x+c*u+s*v,y+h*scale,z+c*v-s*u,color,shade)
 const panel=(a,d,e,f,color)=>b.quad(pt(...a,color),pt(...d,color),pt(...e,color),pt(...f,color))
 // Elliptical cross sections perpendicular to the bone, tapered at joints.
 // Radii describe the lateral and fore/aft half width respectively.
 function loft(a,d,color,rings,n=6){
  const dx=d[0]-a[0],dy=d[1]-a[1],dz=d[2]-a[2]
  const xy=Math.hypot(dx,dy),len=Math.hypot(xy,dz)
  const rx=xy?dy/xy:1,ry=xy?-dx/xy:0
  const fx=ry*dz/len,fy=-rx*dz/len,fz=xy/len
  let lower
  for(const [t,w,l=w,gain=1] of rings){
   const h=[]
   for(let i=0;i<n;i++){
    const angle=(i+.5)*Math.PI*2/n
    const r=w*Math.cos(angle),f=l*Math.sin(angle)
    h.push(pt(a[0]+dx*t+rx*r+fx*f,a[1]+dy*t+ry*r+fy*f,a[2]+dz*t+fz*f,color,gain))
   }
   if(!lower){
    for(let j=1;j<n-1;j++)b.tri(h[0],h[j],h[j+1])
   }else for(let i=0;i<n;i++){
    const j=(i+1)%n
    b.quad(lower[i],h[i],h[j],lower[j])
   }
   lower=h
  }
  for(let j=1;j<n-1;j++)b.tri(lower[0],lower[j+1],lower[j])
 }
 const shell=(u,h,v,w,l,height,color,n=6)=>loft([u,h,v],[u,h+height,v],color,[[0,w,l,.65],[1,w,l]],n)
 const band=(a,d,t,r,w,color)=>loft(a,d,color,[[t,r],[t+w,r]],5)
 const sign=random()>.5?1:-1,lean=sign*random()*.09
 const stance=.19+random()*.16,step=(random()-.5)*.27
 const pose=Math.floor(random()*6)
 for(const side of [-1,1]){
  const foot=side*stance,fz=side*step
  const ankle=[foot,.115,fz],knee=[foot*.77,.53,fz*.63+.082],hip=[side*.108,.99,0]
  shell(foot,-.04,fz+.049,.106,.171,.18,black)
  loft(ankle,knee,black,[[0,.083],[.52,.102],[.87,.092]])
  band(ankle,knee,.63,.113,.084,side===sign?patch:iron)
  loft(knee,hip,denim,[[-.16,.089],[.22,.115],[.77,.14],[1,.113]])
  shell(knee[0],.456,knee[2]+.08,.091,.049,.15,side===sign?iron:hide,5)
  if(side===sign)shell(hip[0]+side*.135,.728,.01,.065,.105,.154,hide,4)
 }
 const pelvis=[0,.89,0],neck=[lean,1.61,.07]
 loft(pelvis,neck,hide,[[0,.186,.134,.6],[.34,.195,.132],[.76,.286,.173],[.89,.283,.16],[1,.127,.105]],8)
 shell(lean*.2,1.014,.014,.237,.168,.09,black,8)
 shell(lean*.2,1.024,.175,.082,.03,.062,iron,4)
 // Cross-body webbing, torn club colors and ragged scarf trailing in the wind.
 panel([-.145,1.116,.176],[-.087,1.116,.18],[lean*.6+.051,1.325,.219],[lean*.6-.012,1.325,.218],0x9a6e48)
 panel([lean*.6-.012,1.325,.218],[lean*.6+.051,1.325,.219],[lean+.178,1.526,.212],[lean+.116,1.526,.23],0x9a6e48)
 panel([lean-.186,1.391,.183],[lean-.084,1.398,.228],[lean-.101,1.503,.215],[lean-.206,1.5,.174],patch)
 panel([lean-.129,1.41,.222],[lean-.101,1.415,.23],[lean-.138,1.488,.21],[lean-.166,1.49,.201],bone)
 for(const side of [-1,1]){
  const raised=side===sign||pose===1||pose===4
  const shoulder=[lean+side*.244,1.487,.054]
  const elbow=raised?[lean+side*(.502+random()*.056),1.618+random()*.146,.119]:
   [lean+side*.416,1.203,.067]
  const hand=raised?[elbow[0]+side*(random()*.33-.19),elbow[1]+.318,.141+random()*.14]:
   pose===0||pose===3?[lean+side*.206,1.081,.173]:[elbow[0]+side*.062,.904,.234]
  // Keep the throwing shoulder on the body and pivot only its sleeved arm.
  const body=b
  if(arm&&side===sign){
   arm.pivot=[x+c*shoulder[0]+s*shoulder[2],y+shoulder[1]*scale,z+c*shoulder[2]-s*shoulder[0]]
   b=arm
  }
  loft(shoulder,elbow,sleeve,[[-.08,.091],[.42,.104],[1.1,.072]])
  loft(elbow,hand,black,[[-.08,.072],[.26,.091],[.89,.058]])
  band(elbow,hand,.64,.081,.114,side===sign?patch:iron)
  shell(hand[0],hand[1]-.08,hand[2],.083,.086,.167,hide)
  shell(hand[0],hand[1]+.009,hand[2]+.047,.079,.044,.046,iron,4)
  shell(hand[0]-side*.07,hand[1]-.033,hand[2]+.026,.037,.046,.078,black,5)
  b=body
  const u=shoulder[0]+side*.036
  loft([u,1.467,.06],[u,1.635,.06],side===sign?iron:black,[[0,.147,.158,.44],[.76,.135,.147],[1,.081,.086]])
  if(side===sign)for(const t of [-1,1]){
   const a=u+side*.057,v=.06+t*.068
   b.tri(pt(a-.035,1.599,v-.03,bone),pt(a+.035,1.599,v+.03,bone),pt(a+side*.078,1.763,v,iron))
  }
 }
 const h=lean
 shell(h,1.556,.084,.166,.156,.106,patch,8)
 panel([h,1.556,-.035],[h,1.657,-.05],[h-.206,1.626,-.357],[h-.172,1.562,-.387],patch)
 panel([h-.172,1.562,-.387],[h-.206,1.626,-.357],[h-.243,1.552,-.576],[h-.215,1.528,-.52],patch)
 const lid=pick([patch,black,iron,bone])
 loft([h,1.624,.102],[h,1.952,.102],lid,[[0,.097,.116,.7],[.38,.156,.167],[.76,.15,.168],[.94,.102,.118],[1,.052,.075]],8)
 // Wraparound goggles over a vented chin guard.
 shell(h,1.752,.16,.159,.152,.087,black,8)
 for(const side of [-1,1]){
  const u=h+side*.012,v=h+side*.123
  panel([u,1.774,.306],[v,1.779,.253],[v,1.823,.258],[u,1.823,.309],0x48aabb)
  panel([u,1.813,.308],[v,1.814,.259],[v,1.826,.264],[u,1.826,.31],bone)
 }
 shell(h,1.65,.226,.099,.081,.11,black)
 for(let j=-1;j<=1;j++)shell(h+.034*j,1.678,.301,.012,.01,.063,iron,4)
 if(seed%3===1){
  for(let i=0;i<4;i++){
   const v=-.027+i*.071
   loft([h,1.893,v],[h,2.059-.024*i,v-.044],patch,[[0,.04,.055],[1,.012,.031]],4)
  }
 }
}
