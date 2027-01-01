import * as T from 'three'

// Apex desert coupé. Body stations are measured along the chassis beam,
// with the wheel openings registered to the existing suspension hardpoints.
export function apex(j,{kit,metal,paint,lacquer,nickel,rubber,bulb,glass}){
 const body=new T.Group(),skin=kit(),trim=kit(),carbon=kit(),light=kit(),window=kit()
 const base=[0xbb895c,0x35383d,0xe5e4df,0xbf301b,0xf0eee6][j]
 const edge=[0xe8c794,0x737981,0xd9d8d0,0xed5e3b,0xd1d0ca][j]
 const grey=0x44403b,steel=0x948678,black=0x101217,ink=0x07090c,smoke=0x1e2a36
 const L=j===1||j===3?1.37:1.327
 const {cos,sin,PI,abs}=Math
 const mix=(a,b,t)=>a+(b-a)*t
 const at=(a,b,t)=>a.map((v,k)=>mix(v,b[k],t))
 function path(k,col,r,points,n=7){
  for(let i=1;i<points.length;i++)k.bar(col,r,points[i-1],points[i],n)
 }
 // Indexed patch before batching, so highlight flow follows the coachwork
 // between cross sections. Panel creases stay sharp between patches.
 function surface(k,col,rows,invert=false){
  const w=rows[0].length,idx=[]
  for(let y=1;y<rows.length;y++)for(let x=1;x<w;x++){
   const a=y*w+x,b=a-w
   idx.push(b-1,a-1,a,b-1,a,b)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(rows.flat(2),3))
  g.setIndex(invert?idx.reverse():idx)
  g.computeVertexNormals()
  k.put(g,col,0,0,0)
 }
 function face(k,col,...pts){
  const g=new T.BufferGeometry(),arr=[]
  for(let i=2;i<pts.length;i++)arr.push(...pts[0],...pts[i-1],...pts[i])
  g.setAttribute('position',new T.Float32BufferAttribute(arr,3));g.computeVertexNormals()
  k.put(g,col,0,0,0)
 }
 function loft(k,col,stations,n,flip=false){
  let curves=stations[0].map((_,i)=>new T.CatmullRomCurve3(stations.map(row=>new T.Vector3(...row[i])),false,'catmullrom',.37))
  const rows=Array.from({length:n+1},(_,q)=>curves.map(c=>c.getPoint(q/n).toArray()))
  surface(k,col,rows,flip)
  return rows
 }
 function tube(k,col,a,b,r,n=14){k.bar(col,r,a,b,n)}
 function badge(k,col,x,y,z,r,n=8){tube(k,col,[x,y,z],[x,y,z+Math.sign(z)*.009],r,n)}
 carbon.box(black,0,.696,.048,1.31,.418,3.38)
 carbon.box(0x26272a,0,.47,.015,1.19,.079,3.16)
 carbon.box(ink,0,.975,.08,1.45,.31,1.88)
 // Full-width tail honeycomb set behind the thin wraparound light blade.
 const deckZ=x=>1.984-.119*x*x
 const rearY=x=>x<.22?.931:x<.43?.931-(x-.22)*.46:.835+(x-.43)*.24
 const rearTop=x=>1.218+.047*Math.exp(-110*(x-.71)**2)-.126*Math.max(0,x-.8)*3.8
 const mesh=kit()
 for(let u=-15;u<=15;u++){
  const x=u*.059
  for(let v=0;v<7;v++){
   const y=.825+.051*v
   const xx=x+.0295*(v%2)
   if(abs(xx)>.949||y<rearY(abs(xx))+.023||y>rearTop(abs(xx))-.018)continue
   const loop=Array.from({length:7},(_,a)=>{
    const t=(a+.5)*PI/3,q=xx+.033*cos(t)
    return [q,y+.032*sin(t),deckZ(q)-.008]
   })
   path(mesh,0x535153,.0029,loop.slice(0,4),4)
  }
 }
 const exhaust=.133
 for(const d of [-1,1]){
  const P=(x,y,z)=>[d*x,y,z]
  const F=(k,col,...pts)=>face(k,col,...pts.map(([x,y,z])=>P(x,y,z)))
  const section=(k,col,stations,n)=>loft(k,col,stations.map(row=>row.map(a=>P(...a))),n,d<0)
  const line=(k,col,r,...a)=>path(k,col,r,a.map(v=>P(...v)))
  // Roof, hood and engine cover meet the lower belt along a single spline.
  // [station, crown height, glazing shoulder width/height, belt width/height]
  const roof=[
   [-2.07,.836,.238,.839,.70,.935],[-1.9,.939,.304,.954,.746,1.083],
   [-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],
   [-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],
   [-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],
   [.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],
   [.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],
   [1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.70,1.261],
   [1.983,1.218,.511,1.219,.707,1.265]
  ].map(([z,a,b,c,e,f],i)=>{
   const taper=i===0?.18:i===14?-.06:0
   const center=P(0,a,z),gutter=P(b,c,z+taper*.48),sill=P(e,f,z+taper)
   const middle=at(center,gutter,.61);middle[1]+=.008
   const bend=at(gutter,sill,.43);bend[1]+=(i>4&&i<12?.038:.008)
   return [center,middle,gutter,bend,sill]
  })
  function glazing(k,col,start,end,a,b){
   return loft(k,col,roof.slice(start,end+1).map(q=>q.slice(a,b+1)),(end-start)*5,d<0)
  }
  glazing(skin,base,0,4,0,2);glazing(skin,base,0,4,2,4)
  const frontGlass=glazing(window,smoke,4,7,0,4)
  glazing(skin,base,7,10,0,2)
  const sideGlass=glazing(window,smoke,7,10,2,4)
  glazing(skin,base,10,14,0,4)
  path(trim,grey,.011,[...frontGlass,...sideGlass.slice(1)].map(row=>row.at(-1)))
  path(trim,black,.018,roof[7].slice(2))
  path(trim,black,.025,roof.slice(7,11).map(r=>r[2]))
  path(trim,edge,.009,roof.slice(7,11).map(r=>r[2].map((v,i)=>i===1?v+.019:v)))
  // Carbon cooling slots hug the curved hood. Keep them clear of
  // the fender highlights, which sweep back into the windshield.
  for(let i=0;i<3;i++){
   const y=1.087+i*.026,z=-1.47+i*.111
   line(carbon,black,.014,[.111,y,z],[.288,y+.005,z])
  }
  F(window,ink,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696])
  for(let i=0;i<8;i++){
   const z=.823+i*.101,y=1.506-(z-.823)*.259
   line(trim,grey,.014,[.126,y,z],[.343+i*.019,y-.01,z+.02])
  }
  // Wheel eyebrows sweep into a knife edge over each contact patch.
  const brow=section(skin,base,[
   [[.70,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],
   [[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],
   [[.675,1.216,-L],[.914,1.299,-L],[1.116,1.244,-L]],
   [[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],
   [[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],
   [[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],
   [[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],
   [[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],
   [[.68,1.239,L],[.957,1.354,L],[1.128,1.255,L]],
   [[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],
   [[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]
  ],50)
  // Bridge each guard to the sill, even along the deeply scooped hood.
  surface(skin,base,brow.map(([point])=>{
   const z=point[2]
   const found=roof.findIndex(row=>row[4][2]>=z)
   const i=found<0?roof.length-1:Math.max(1,found)
   const a=roof[i-1][4],b=roof[i][4]
   return [at(a,b,(z-a[2])/(b[2]-a[2])),point]
  }),d>0)
  const rim=brow.map(a=>a[2])
  path(trim,edge,.009,rim)
  surface(skin,0x262321,rim.map(([x,y,z])=>[[x,y,z],[x-d*.032,y-.028,z],[x-d*.106,y-.036,z]]),d<0)
  for(const axle of [-1,1]){
   carbon.box(black,d*.53,.748,axle*L,.16,.363,.771)
   line(trim,grey,.021,[.584,.87,axle*L-.33],[.59,1.065,axle*L],[.582,.87,axle*L+.33])
   line(trim,0x897b63,.021,[.597,.999,axle*L],[.595,1.196,axle*L])
   for(let n=0;n<3;n++)line(trim,j===2?steel:0xd7921f,.013,[.527,1.036+n*.043,axle*L],[.604,1.042+n*.043,axle*L+.059],[.665,1.05+n*.043,axle*L])
  }
  // Inset carbon side intake and its sculpted sill.
  const A=[.953,1.078,-.643],B=[.964,1.144,.02],C=[.996,1.191,.677]
  const D=[.885,.626,-.713],E=[.929,.689,.526],G=[.891,.572,.726]
  const H=[.938,1.068,.24],I=[.922,.728,-.21]
  F(skin,base,A,B,H,I,D)
  F(skin,base,B,C,H)
  F(skin,base,C,G,E)
  F(skin,0x252426,D,I,E,G)
  F(skin,base,A,D,[.698,.615,-.729],[.679,1.101,-.714])
  F(skin,base,C,[.664,1.157,.745],[.644,.596,.698],G)
  const inlet=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]]
  const outline=[H,C,E,I]
  for(let i=0;i<4;i++)F(skin,i===3?0x393839:0x242429,outline[i],outline[(i+1)%4],inlet[(i+1)%4],inlet[i])
  F(window,ink,...inlet)
  for(let k=0;k<4;k++)line(trim,grey,.009,[.777,.819+k*.048,.23+k*.023],[.775,.819+k*.048,.495+k*.021])
  F(skin,black,D,G,[.923,.45,.68],[.921,.458,-.692])
  F(skin,0x262527,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691])
  line(trim,grey,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671])
  trim.box(steel,d*.876,.494,0,.114,.091,1.346)
  for(let k=0;k<8;k++)trim.bar(grey,.014,P(.932,.498,-.611+k*.17),P(.946,.498,-.611+k*.17),6)
  line(trim,grey,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651])
  // Two stencil digits built from clipped vector strokes, following the door.
  const segs=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]]
  for(let a=0;a<2;a++){
   const number=a?j+1:0
   for(const digit of ['012345','12','01643','01623','5612','05623'][number]){
    const [x,y,u,v]=segs[digit]
    const project=(x,y)=>[.941+y*.026,.833+.179*y,-.425-d*((a-.5)*.121+(x-.5)*.078+.026*y)]
    line(carbon,j===1?0xffe4b8:ink,.018,project(x,y),project(u,v))
   }
  }
  // Swept nose lenses, split intake, and the plated skid.
  const nose=[[0,.836,-2.07],[.238,.839,-1.984],[.70,.935,-1.89],[.87,.984,-1.823]]
  for(let i=0;i<3;i++){
   const a=nose[i],b=nose[i+1]
   F(skin,i===0?base:0x242325,a,b,[b[0],.668,b[2]+.063],[a[0],.668,a[2]+.063])
   line(trim,edge,.008,a,b)
  }
  const head=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]]
  F(skin,0x16171a,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96])
  line(carbon,black,.024,...head)
  for(let k=0;k<3;k++){
   const a=at(head[0],head[1],k/3+.025),b=at(head[0],head[1],(k+1)/3-.006)
   line(light,0xfff5df,.013,[a[0],a[1],a[2]-.032],[b[0],b[1],b[2]-.032])
  }
  line(light,0xe6fbff,.014,[.658,.885,-1.955],[.788,.929,-1.896])
  F(skin,black,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851])
  F(skin,0x71695e,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997])
  line(trim,steel,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782])
  for(let k=0;k<4;k++)line(trim,grey,.012,[k*.081,.553,-1.953],[k*.081,.692,-2.046])
  F(skin,steel,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469])
  // Broad rear valance with two annular brake lamps.
  F(skin,black,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774])
  const tail=[]
  for(let i=0;i<=24;i++){
   const x=i*.04,z=deckZ(x)
   tail.push([P(x,rearTop(x),z-.021),P(x,rearY(x),z-.021)])
  }
  surface(window,ink,tail,d<0)
  path(trim,grey,.022,tail.map(a=>a[1]))
  path(trim,edge,.009,tail.map(a=>a[0]))
  const blade=Array.from({length:17},(_,i)=>P(.052*i,1.154+.003*sin(i*.18),deckZ(.052*i)+.016))
  path(carbon,0x400807,.029,blade)
  path(light,0xff1b0b,.014,blade.map(([x,y,z])=>[x,y,z+.022]))
  path(light,0xff6853,.005,blade.map(([x,y,z])=>[x,y,z+.033]))
  const lamp=P(.851,1.063,1.942)
  tube(trim,black,P(.851,1.063,1.84),lamp,.105,28)
  light.put(new T.TorusGeometry(.073,.009,7,32),0xff1806,lamp[0],lamp[1],lamp[2]+.006)
  trim.put(new T.TorusGeometry(.095,.009,7,32),grey,...lamp)
  badge(carbon,ink,lamp[0],lamp[1],lamp[2],.063,28)
  F(skin,black,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851])
  F(skin,grey,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888])
  F(skin,black,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673])
  // Hot double-wall outlets match the jet nozzle anchors.
  tube(trim,grey,P(exhaust,.805,1.813),P(exhaust,.805,2.088),.104,28)
  tube(carbon,ink,P(exhaust,.805,2.088),P(exhaust,.805,2.102),.091,28)
  trim.put(new T.TorusGeometry(.097,.008,7,32),steel,d*exhaust,.805,2.1)
  F(skin,0x302d29,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55])
  line(trim,steel,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838])
  F(skin,0x171819,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819])
  for(const x of [.286,.476,.612]){
   const z=1.981-x*.081
   F(skin,grey,[x,.682,z],[x,.417,z-.12],[x,.408,1.486],[x,.612,1.65])
   line(trim,steel,.011,[x,.674,z],[x,.412,z-.127])
  }
  for(let k=0;k<3;k++)badge(trim,black,d*(.079+k*.207),.687,1.999-.013*k,.012)
  F(skin,steel,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853])
  badge(trim,grey,d*.205,.594,1.98,.019)
 }
 // Recessed intake, with a thin painted cowl over the roof duct.
 const scoop=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]]
 for(const d of [-1,1]){
  loft(skin,base,scoop.map(([z,y,w,h])=>[[0,h,z],[d*(w-.028),h-.005,z],[d*w,h-.024,z],[d*(w+.022),y,z]]),12,d<0)
  face(window,ink,[0,1.581,0],[0,1.655,0],[d*.14,1.65,0],[d*.17,1.629,0],[d*.188,1.581,0])
 }
 for(let i=-4;i<=4;i++)trim.box(grey,i*.029,1.61,-.003,.006,.037,.018)
 for(const [bucket,material] of [[skin,j===2?nickel:lacquer],[trim,metal],[carbon,rubber],[mesh,paint],[window,glass],[light,bulb]]){
  const o=bucket.finish(material)
  o.castShadow=material!==bulb&&bucket!==mesh
  body.add(o)
 }
 return body
}
