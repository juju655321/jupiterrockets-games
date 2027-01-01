import * as T from 'three'

// Two bodies on the same wide-track running gear. All stations use metres,
// from the front grille (-Z) to the rear carrier (+Z).
// Axle centres in metres. The expedition and sprint coupes use the
// 1999 Z3 2.8 and M coupe wheelbases. Long-travel axles remain wider.
export const raidAxle=j=>[1.223,1.37,1.327,1.2295,1.327][j]
export function raid(j,{kit,metal,paint,lacquer,nickel,bulb,glass,tire}){
 const body=new T.Group(),ev=j===1||j===4,pack=j===0,atlas=j===2
 const skin=kit(),bright=kit(),glazing=kit(),trim=kit(),led=kit(),vinyl=kit()
 const col=[0x53616a,0x103932,0xf5f7fb,0xd51221,0xe3eef6][j]
 const accent=[0xc8effc,0x88f02c,0x0648cb,0xf1f1eb,0x008aff][j]
 const stripe=ev?0xeaf4ee:0x152031
 const black=0x131619,grey=0x41434a,ink=0x06090b,alloy=0xb8b5aa,smoke=0x13222a
 const L=raidAxle(j)
 const {sin,cos,PI}=Math
 const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 function line(k,c,r,...p){
  for(let i=1;i<p.length;i++)k.bar(c,r,p[i-1],p[i],7)
 }
 function surface(k,c,rows,flip=false){
  const index=[],w=rows[0].length
  for(let i=1;i<rows.length;i++)for(let a=1;a<w;a++){
   const b=i*w+a
   index.push(b-w-1,b-1,b,b-w-1,b,b-w)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(rows.flat(2),3))
  g.setIndex(flip?index.reverse():index)
  g.computeVertexNormals()
  k.put(g,c,0,0,0)
 }
 function sweep(k,c,rows,flip=false,n=4){
  const rails=rows[0].map((_,i)=>new T.CatmullRomCurve3(rows.map(a=>new T.Vector3(...a[i])),false,'catmullrom',.42))
  const count=n*(rows.length-1)
  const result=Array.from({length:count+1},(_,i)=>rails.map(r=>r.getPoint(i/count).toArray()))
  surface(k,c,result,flip)
  return result
 }
 // z, crown, gutter x/y, shoulder x/y. Window boundaries share the same
 // station curves as the roof, so the pillar seals survive close-ups.
 const stations=ev?[
  [-2.064,1.133,.51,1.156,.80,1.09],[-1.86,1.241,.52,1.264,.81,1.176],
  [-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],
  [-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],
  [.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],
  [1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],
  [1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]
 ]:[
  [-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],
  [-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],
  [-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],
  [.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],
  [1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],
  [1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]
 ]
 trim.box(black,0,.762,0,1.27,.534,3.71)
 trim.box(0x2f3436,0,.479,0,1.2,.072,3.25)
 trim.box(ink,0,.937,.01,1.349,.344,1.676)
 const front=stations[0][0],tail=stations[11][0]
 trim.box(black,0,.851,front+.123,1.507,.45,.293)
 trim.box(black,0,.91,tail-.117,1.484,.572,.254)
 trim.box(grey,0,.582,front+.18,1.126,.088,.544,.18)
 for(const d of [-1,1]){
  const p=(x,y,z)=>[x*d,y,z]
  const bar=(k,c,r,...points)=>line(k,c,r,...points.map(a=>p(...a)))
  const pane=(k,c,a,b,e,f)=>surface(k,c,[[p(...a),p(...b)],[p(...f),p(...e)]],d<0)
  const rows=stations.map(([z,y,u,v,w,h],i)=>{
   const dz=i===0?.031:i===11?-.043:0
   return [p(0,y,z),p(u*.59,y*.72+v*.28+.006,z),p(u,v,z+dz*.46),
    p(u*.43+w*.57,v*.51+h*.49+.015,z+dz*.76),p(w,h,z+dz)]
  })
  const panel=(k,c,a,b,l=0,r=4)=>sweep(k,c,rows.slice(a,b+1).map(x=>x.slice(l,r+1)),d<0)
  const hood=panel(skin,col,0,3)
  const wind=panel(glazing,smoke,3,5)
  const roof=panel(skin,ev?black:col,5,8,0,2)
  const side=panel(glazing,0x0a1119,5,8,2,4)
  const rear=panel(glazing,smoke,8,10,0,2)
  panel(skin,ev?black:col,8,10,2,4)
  panel(skin,col,10,11)
  line(trim,black,.013,...rows[3])
  line(trim,black,.016,...rows[5].slice(0,3))
  line(trim,black,.012,...rows[8].slice(0,3))
  line(trim,black,.012,...rear.map(a=>a[2]))
  line(trim,black,.02,...wind.map(a=>a[2]))
  line(trim,black,.02,...roof.map(a=>a[2]))
  line(trim,black,.021,...side[side.length-1])
  line(trim,black,.016,...side[8])
  line(trim,black,.016,...side.map(a=>a[2]))
  line(trim,grey,.007,...hood.map(row=>row[2]))
  // The narrow rear-facing end plate keeps the extended tail closed.
  const seal=(a,z,h)=>surface(skin,col,[a,a.map(([x,y,q])=>[x,h,z])])
  seal(rows[0],front-.013,1.016)
  seal(rows[11],tail+.012,ev?1.12:1.057)
  if(ev){
   // Thin paint rails run up over the black canopy.
   const rails=[...wind,...roof.slice(1),...rear.slice(1)].map(row=>row[2])
   line(trim,grey,.025,...rails)
   line(vinyl,accent,.008,...rails.map(([x,y,z])=>[x+d*.012,y+.02,z]))
   bar(trim,grey,.028,[.655,1.466,-.399],[.919,1.512,-.48])
   trim.box(black,d*.933,1.517,-.482,.117,.062,.101)
  }else{
   bar(trim,black,.025,[.727,1.268,-.126],[.883,1.339,-.182])
   skin.put(new T.SphereGeometry(1,12,7).scale(.1,.056,.057),atlas?black:col,d*.905,1.349,-.19)
   bright.box(alloy,d*.91,1.35,-.143,.136,.066,.012,0,-d*.16)
  }
  // Recess bodyshell behind the outboard springs, then pull the outer
  // fenders over the tire envelopes with an independent black lip.
  const sill=ev?.931:.847,high=ev?1.32:1.17
  const belt=rows.map(r=>r[4])
  const flank=belt.map(([x,y,z])=>{
   const a=Math.abs(z)<.793?sill:.635
   return [[x,y,z],p(a,y-.06,z),p(a,.675,z),p(a-.054,.548,z)]
  })
  sweep(skin,col,flank,d<0,3)
  for(const sign of [-1,1]){
   const arch=[],cut=[],edge=[]
   const end=ev?1.62:1.45
   for(let i=0;i<=26;i++){
    const t=end*(2*i/26-1),z=L*sign+(.647+Math.max(0,1.327-L)*Math.max(0,sign*sin(t)))*sin(t),y=.62+.657*cos(t)
    const out=1.116+.046*cos(t)
    const ax=.642+.179*cos(t),ay=.702+(ev?.706:.604)*cos(t)
    arch.push([p(ax-.043,ay-.046,z),p(ax+.015,ay,z),p(.946,y+.055,z),p(out-.027,y+.007,z),p(out,y-.024,z)])
    cut.push([p(out,y-.023,z),p(out-.007,y-.06,z),p(out-.066,y-.065,z),p(.694,y-.088,z)])
    edge.push(p(out,y-.024,z))
   }
   surface(skin,atlas?(sign<0?col:accent):ev?col:0x202428,arch,d<0)
   if(atlas&&sign<0){
    const detail=arch.slice(1,12).map((row,i)=>{
     const a=blend(row[3],row[4],.11),b=blend(row[2],row[3],.43+i*.048)
     return [a,b].map(([x,y,z])=>[x+.005*d,y+.006,z-.005])
    })
    surface(vinyl,accent,detail,d<0)
   }
   surface(skin,ink,cut,d<0)
   line(trim,black,.011,...edge)
   for(let a=3;a<25;a+=5){
    const [x,y,z]=edge[a]
    bright.bar(alloy,.009,[x-.01*d,y,z],[x+.005*d,y,z],6)
   }
  }
  // Door skins and wrap graphics follow the same slight inward taper.
  const door=(z,y,layer=0)=>[sill+layer+.025*(y-.646),y,z]
  pane(skin,col,door(-.764,.645),door(.763,.645),door(.763,high),door(-.764,high))
  const decal=(color,z,y,q,r,width)=>{
   pane(vinyl,color,door(z,y,.006),door(z+width,y,.006),door(q+width,r,.006),door(q,r,.006))
  }
  if(ev){
   for(let i=0;i<3;i++){
    const z=-.353+.088*i
    decal(i===2?stripe:accent,z,.686,z+.192,1.244,.057)
    decal(i===0?stripe:accent,z+.539,.774,z+.67,1.112,.054)
   }
   pane(vinyl,accent,door(-.255,.757,.009),door(.217,.907,.009),door(.245,1.007,.009),door(-.214,.866,.009))
   pane(vinyl,stripe,door(.218,1.013,.009),door(.742,1.187,.009),door(.742,1.234,.009),door(.216,1.068,.009))
   bar(trim,ink,.013,door(-.524,1.304,.015),door(-.476,.671,.015),door(.614,.671,.015),door(.567,1.323,.015))
  }else if(atlas){
   pane(vinyl,accent,door(-.71,.658,.01),door(.72,.658,.01),door(.72,.974,.01),door(-.71,.775,.01))
   decal(accent,.301,.793,.609,1.169,.149)
   decal(0x62beff,.236,.819,.526,1.169,.022)
   bar(trim,ink,.007,door(.59,1.17,.013),door(.58,.676,.013),door(-.517,.676,.013),door(-.52,1.163,.013))
   // 09, cut from vinyl on the tapered door. Flip the horizontal
   // coordinate per side so both numbers read from left to right.
   for(let n=0;n<2;n++){
    const digit=(x,y)=>door(-.23-d*(x+(n-.5)*.169+.024*y),1.003+y*.106,.018)
    const loop=(r,h)=>[[-r,-h*.67],[-r,h*.67],[-r*.53,h],[r*.53,h],[r,h*.67],[r,-h*.67],[r*.53,-h],[-r*.53,-h],[-r,-h*.67]].map(([x,y])=>digit(x,n?.395+.606*y:y))
    surface(vinyl,ink,[loop(.071,1),loop(.04,n?.55:.734)].map(row=>row.map(a=>p(...a))))
    if(n)pane(vinyl,ink,digit(.035,.171),digit(.071,.171),digit(.017,-1),digit(-.022,-1))
   }
   trim.box(ink,d*.486,1.715,.176,.044,.121,.16)
   pane(vinyl,accent,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89])
   pane(vinyl,accent,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])
  }else{
   decal(accent,-.394,.659,-.067,1.172,.198)
   decal(stripe,-.172,.659,.155,1.172,.039)
   for(let i=0;i<4;i++)decal(ink,-.702+i*.056,.73,-.643+i*.056,1.071,.036)
   bar(trim,ink,.01,door(.616,1.2,.014),door(.615,.67,.014),door(-.504,.67,.014))
  }
  trim.box(black,d*(sill+.018),high-.063,.47,.026,.034,.153)
  bar(trim,black,.049,[sill,.58,-.708],[sill,.58,.707])
  bar(bright,alloy,.014,[sill+.04,.574,-.695],[sill+.04,.574,.695])
  // The classic car has small paired intakes and four round optics.
  // The electric nose uses tall shuttered intake panels and slit DRLs.
  const z=front-.047,top=ev?1.102:1.056,bottom=ev?.626:.884,rad=ev?.178:.135
  const contour=ev?[[.042,top-.055],[.124,top],[.323,top-.013],[.388,top-.096],[.319,bottom+.054],[.226,bottom],[.078,bottom+.036]]:
   [[.028,top-.023],[.088,top],[.281,top-.014],[.294,top-.06],[.266,bottom+.016],[.106,bottom],[.031,bottom+.037]]
  const kidney=contour.map(([x,y])=>p(x,y,z))
  kidney.push(kidney[0])
  surface(skin,ink,[kidney,kidney.map(()=>p(rad,(top+bottom)/2,z-.002))])
  line(atlas?vinyl:bright,atlas?accent:ev?grey:alloy,ev||atlas?.02:.011,...kidney)
  for(let i=0;i<7;i++){
   const x=.07+i*(ev?.041:.032)
   bar(trim,ev?black:grey,.007,[x,bottom+.036,z-.006],[x,top-.025,z-.006])
  }
  if(ev){
   bar(led,0xb8ffff,.016,[.433,1.092,z],[.78,1.122,front-.017],[.88,1.165,-1.886])
   bar(led,accent,.008,[.462,1.063,z],[.781,1.09,front-.017])
   bar(trim,black,.027,[.39,.668,z],[.725,.737,z],[.864,1.044,-1.928])
   for(let i=0;i<3;i++)bar(trim,grey,.013,[.473,.766+i*.052,z],[.689,.824+i*.052,z])
  }else if(atlas){
   // Tapered smoked headlamp surround, recessed projectors and brow.
   pane(vinyl,ink,[.313,.917,z-.012],[.715,.924,z+.006],[.796,1.084,z+.052],[.34,1.047,z-.01])
   trim.box(ink,d*.529,.985,z,.378,.118,.036)
   for(const x of [.428,.588]){
    bright.bar(grey,.043,p(x,.997,z-.022),p(x,.997,z-.027),20)
    trim.bar(smoke,.032,p(x,.997,z-.028),p(x,.997,z-.031),16)
    led.bar(0xffefca,.012,p(x,.997,z-.032),p(x,.997,z-.033),12)
   }
   for(const a of [.354,.515]){
    bar(led,0xffab0a,.014,[a,1.005,z-.036],[a+.04,.956,z-.036],[a+.112,.961,z-.036],[a+.166,1.024,z-.036])
   }
   bar(led,0xffb91a,.009,[.34,1.017,z-.036],[.569,1.027,z-.036],[.732,1.041,z-.036])
   // Swept bumper corners run continuously back into the front arches.
   const rows=[
    [0,z-.056, .83,.584],[.46,z-.053,.849,.584],[.74,z-.029,.884,.598],
    [.87,z+.008,.922,.605],[1.013,z+.061,.979,.639],[1.12,z+.134,1.015,.703]]
   const profile=rows.map(([x,a,b,c])=>[p(x,b+.023,a+.084),p(x,b,a),p(x,b-.057,a-.016),p(x,b-.079,a+.014)])
   sweep(skin,col,profile,d<0)
   sweep(skin,col,rows.slice(3).map(([x,a,b,c])=>[p(x,b-.05,a-.006),p(x,c+.041,a-.008),p(x,c,a-.025)]),d<0)
   sweep(trim,ink,rows.map(([x,a,b,c])=>[p(x,c+.035,a+.074),p(x,c+.031,a-.056),p(x,c,a-.055),p(x,c,a+.13)]),d<0)
   pane(vinyl,ink,[.514,.6,z-.021],[.873,.628,z+.001],[.867,.865,z+.015],[.548,.796,z-.02])
   for(let i=0;i<8;i++)trim.box(black,d*(.589+.027*i),.713,z-.022,.01,.15,.012)
   bar(vinyl,accent,.017,[0,1.085,front-.012],[.29,1.084,front-.012],[.714,1.102,front+.028],[.88,1.149,front+.147])
   for(const x of [.278,.578])bright.bar(alloy,.017,p(x,1.161,-1.811),p(x,1.177,-1.811),14)
   skin.box(col,d*.516,.701,front-.057,.058,.23,.099,0,0,d*.126)
   skin.box(col,d*.851,.718,front-.057,.065,.246,.108,0,-d*.22,-d*.09)

   trim.box(ink,d*.245,.712,front-.051,.489,.166,.02)
   for(let a=0;a<4;a++)trim.box(grey,d*.249,.65+.033*a,front-.067,.391,.01,.014)
   bar(vinyl,accent,.024,[.713,.868,z-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])
  }else{
   // Paint the bumper below the lamps and tie its corners into the flares.
   sweep(skin,col,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([x,reach])=>{
    const a=front+.317-reach
    return [p(x,.903,a+.031),p(x,.88,a),p(x,.853,a+.01),p(x,.848,a+.067)]
   }),d<0)
   trim.box(ink,d*.525,.985,front-.036,.395,.157,.073)
   for(const x of [.444,.596]){
    trim.bar(grey,.067,p(x,.989,z),p(x,.989,z-.034),18)
    led.put(new T.TorusGeometry(.048,.008,5,22),0xffefce,d*x,.989,z-.037)
    led.bar(0xfff4e6,.022,p(x,.989,z-.034),p(x,.989,z-.039),12)
   }
   led.box(0xffaf2c,d*.697,.984,z-.027,.025,.082,.014)
   bar(trim,black,.024,[.133,.675,z],[.733,.7,z])
   for(let n=0;n<3;n++)bar(trim,grey,.008,[.13,.75+n*.036,z],[.666,.75+n*.036,z])
  }
  if(!atlas)bar(bright,alloy,.023,[.498,.533,front+.386],[.599,.634,front-.044],[.764,.684,front-.038])
  // Rear powertrain armor, exposed dual outlets and recovery loops.
  if(ev){
   trim.box(ink,d*.558,.704,2.006,.228,.109,.065)
   for(let y of [.684,.715])bar(bright,alloy,.006,[.47,y,2.041],[.646,y,2.041])
   led.box(0xb2eeff,d*.558,.739,2.041,.17,.008,.007)
  }else if(atlas){
   for(const x of [.487,.629]){
    trim.bar(ink,.069,p(x,.714,1.858),p(x,.714,2.016),24)
    bright.bar(alloy,.065,p(x,.714,2.015),p(x,.714,2.035),24)
    trim.bar(ink,.052,p(x,.714,2.035),p(x,.714,2.041),24)
   }
  }else{
   bar(trim,0x36383b,.062,[.452,.61,1.34],[.558,.714,1.948])
   bar(bright,alloy,.088,[.558,.714,1.931],[.558,.714,2.035])
   bar(trim,ink,.07,[.558,.714,2.03],[.558,.714,2.041])
  }
  trim.put(new T.TorusGeometry(.052,.014,6,14),0xf4410f,d*.331,.55,1.974)
  for(let x of [.074,.224,.369])trim.box(black,x*d,.528,1.819,.027,.133,.342,-.15)
  if(ev){
   const edge=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]]
   bar(trim,black,.066,...edge)
   bar(led,0xff2208,.019,...edge.map(([x,y,z])=>[x,y,z+.065]))
   bar(led,0xff3516,.012,[.468,1.186,2.063],[.805,1.251,2.034])
   for(let i=0;i<5;i++)bar(trim,grey,.015,[.084,.792+i*.063,2.014],[.603,.815+i*.063,2.014])
   bar(bright,accent,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981])
   bar(trim,black,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])
  }else{
   if(atlas){
    // A different tail panel for 09. Red light guides wrap the shoulders.
    trim.box(ink,d*.566,1.081,1.93,.468,.159,.037)
    pane(vinyl,ink,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946])
    bar(led,0xff2112,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888])
    bar(led,0xff1904,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887])
    bar(led,0xffccb4,.007,[.368,1.059,1.953],[.452,1.059,1.953])
    bar(skin,col,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864])
    bar(led,0xff230c,.014,[.773,.764,1.938],[.779,.849,1.94])
    trim.box(black,d*.422,1.707,.107,.052,.112,.094)
   }else{
    const x=.63
    trim.bar(ink,.121,p(x,1.075,1.83),p(x,1.075,1.934),24)
    led.put(new T.TorusGeometry(.088,.019,6,24),0xff1909,d*x,1.075,1.943)
    led.box(0xffbd77,d*x,1.074,1.947,.104,.017,.013)
    if(!pack){
     for(let k=0;k<4;k++)trim.box(grey,d*.214,.809+.046*k,1.924,.419,.012,.021)
     bar(skin,col,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])
    }
   }
   bar(trim,grey,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86])
   trim.box(black,d*.913,1.554,1.881,.032,.145,.21,-.095)
   bar(trim,grey,.031,[.73,.602,1.652],[.71,.658,pack?2.286:1.995],[0,.658,pack?2.286:1.995])
   if(pack){
    bar(trim,grey,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286])
    bar(trim,grey,.029,[.462,1.004,2.258],[0,1.004,2.273])
    // Roof basket with two ribbed, webbing-strapped cargo cases.
    for(const a of [.189,.784])bar(trim,grey,.031,[.467,1.659,a],[.467,1.795,a])
    for(const y of [1.79,1.931])bar(trim,black,.02,[.642,y,.061],[.642,y,.944])
    for(const a of [.061,.33,.65,.944])bar(trim,black,.017,[.642,1.794,a],[.642,1.932,a])
    const olive=0x5d6044
    trim.box(olive,.295*d,1.977,.521,.542,.342,.664)
    trim.box(0x30362d,.295*d,2.086,.521,.558,.035,.688)
    for(let u of [.103,.263,.423])trim.box(black,u*d,1.972,.521,.04,.367,.682)
    for(let a of [.241,.74])trim.box(black,.298*d,1.974,a,.555,.37,.038)
    for(let a of [.324,.63])trim.box(alloy,.581*d,2.078,a,.017,.074,.051)
   }
  }
 }
 if(atlas){
  trim.box(ink,0,1.79,.108,1.198,.114,.139)
  for(let i=-6;i<=6;i++){
   bright.bar(alloy,.042,[i*.086,1.79,.03],[i*.086,1.79,.041],10)
   led.bar(0xe1f7ff,.033,[i*.086,1.79,.021],[i*.086,1.79,.031],10)
  }
  trim.box(black,0,1.256,-.86,.667,.095,.611,.127)
  trim.box(ink,0,1.308,-1.168,.59,.065,.022)
  skin.box(accent,0,1.007,1.908,.683,.267,.058)
  trim.box(ink,0,.995,1.956,.598,.164,.034)
  for(let i=-1;i<=1;i++)bright.box(grey,0,.995+i*.041,1.978,.559,.009,.009)
 }
 if(!ev){
  trim.box(black,0,1.564,1.886,1.821,.045,.202,-.1)
  skin.box(atlas?accent:col,0,1.568,1.98,1.808,.042,.027)
  led.box(0xff1c08,0,1.539,1.981,.515,.016,.013)
 }
 if(pack){
  const spare=tire(0x333334,false,1,0)
  spare.rotation.y=-PI/2;spare.position.set(0,1.004,2.028)
  body.add(spare)
  for(const y of [1.79,1.931])for(const z of [.061,.944])trim.bar(black,.019,[-.649,y,z],[.649,y,z])
  trim.box(black,0,1.853,.027,1.236,.098,.059)
  for(let i=-10;i<=10;i++)led.box(0xffecbe,i*.054,1.858,-.004,.041,.053,.014)
 }
 for(const [k,mat] of [[trim,paint],[skin,lacquer],[bright,metal],[glazing,glass],[led,bulb],[vinyl,lacquer]]){
  const part=k.finish(mat);part.castShadow=mat!==bulb;part.receiveShadow=mat!==bulb
  if(atlas)part.scale.y=.927
  body.add(part)
 }
 return body
}
