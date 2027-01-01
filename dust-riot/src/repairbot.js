import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const V=T.Vector3, {sin,cos,PI}=Math
const vertical=new V(0,1,0)
export function repairBot(){
 const group=new T.Group()
 group.name='Pit mechanic'
 function metal(color,metalness=.55,roughness=.34){
  return new T.MeshStandardMaterial({color,metalness,roughness})
 }
 const yellow=metal(0xffac09,.29,.28),gold=metal(0xffd858,.26,.26),black=metal(0x141a20,.54,.31)
 const steel=metal(0xb1bcc1,.77,.23),dark=metal(0x444d51,.64,.38),rubber=metal(0x181714,.12,.78)
 const copper=metal(0xc0713c,.63,.28),glass=metal(0x071f35,.39,.12)
 const blue=new T.MeshBasicMaterial({color:0x50ecff}),white=new T.MeshBasicMaterial({color:0xf5ffff}),red=new T.MeshBasicMaterial({color:0xff4e18})
 const cache=new Map()
 function part(parent,x=0,y=0,z=0){
  const p=new T.Group();p.position.set(x,y,z);parent.add(p);return p
 }
 function mesh(parent,g,m,x,y,z){
  const p=new T.Mesh(g,m);p.position.set(x,y,z);parent.add(p)
  p.castShadow=!m.isMeshBasicMaterial;p.receiveShadow=true
  return p
 }
 function geom(key,fn){
  if(!cache.has(key))cache.set(key,fn())
  return cache.get(key)
 }
 function box(p,m,x,y,z,w,h,d,r=0){
  const geometry=r?geom([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,2,r)):geom('cube',()=>new T.BoxGeometry())
  const b=mesh(p,geometry,m,x,y,z);if(!r)b.scale.set(w,h,d)
  return b
 }
 function cyl(p,m,x,y,z,r,h,axis='y',n=16){
  const c=mesh(p,geom('tube'+n,()=>new T.CylinderGeometry(1,1,1,n)),m,x,y,z)
  c.scale.set(r,h,r);if(axis==='x')c.rotation.z=PI/2;if(axis==='z')c.rotation.x=PI/2
  return c
 }
 function ball(p,m,x,y,z,r){
  const b=mesh(p,geom('sphere',()=>new T.SphereGeometry(1,18,12)),m,x,y,z)
  b.scale.setScalar(r);return b
 }
 function fit(p,a,b){
  p.position.copy(a)
  p.scale.y=p.position.distanceTo(b)
  p.quaternion.setFromUnitVectors(vertical,dir.subVectors(b,a).normalize())
 }
 const dir=new V()
 function actuator(parent,r,paint=yellow){
  const g=part(parent)
  cyl(g,steel,0,.5,0,r*.65,1)
  cyl(g,black,0,.42,0,r,.67)
  cyl(g,paint,0,.36,0,r*1.08,.42)
  cyl(g,copper,0,.68,0,r*1.09,.065)
  return g
 }
 const rig=part(group),body=part(rig),head=part(body,0,.148,-.028)
 // Oil pan, cast shell, and a pair of cooling ducts on the back.
 cyl(body,black,0,-.101,0,.077,.081)
 cyl(body,steel,0,-.114,0,.083,.015)
 box(body,dark,0,0,0,.202,.185,.161,.042)
 box(body,yellow,0,.009,-.027,.211,.153,.148,.035)
 box(body,black,0,-.014,-.099,.092,.061,.016,.009)
 for(let i=0;i<4;i++)box(body,i===3?gold:blue,-.029+.019*i,-.014,-.109,.011,.022,.003)
 box(body,black,0,.015,.081,.16,.14,.056,.012)
 for(let i=-2;i<=2;i++)box(body,steel,0,.019+i*.018,.109,.113,.007,.013)
 for(const side of [-1,1]){
  cyl(body,copper,side*.076,.01,.084,.019,.143)
  cyl(body,dark,side*.076,.054,.084,.022,.019)
  cyl(body,steel,side*.112,.025,0,.039,.048,'x')
  cyl(body,black,side*.14,.025,0,.035,.012,'x')
 }
 cyl(body,black,0,.102,-.025,.058,.071)
 cyl(body,copper,0,.105,-.025,.062,.016)
 // Wide binocular helmet with inset irises and raised steel eyebrows.
 box(head,black,0,.035,0,.291,.145,.143,.036)
 box(head,yellow,0,.059,.013,.31,.141,.142,.038)
 box(head,gold,0,.108,-.041,.311,.026,.114,.012)
 box(head,black,0,.074,.083,.195,.052,.012,.005)
 for(let i=-3;i<=3;i++)box(head,i===-3?red:i===3?blue:dark,i*.023,.073,.09,.012,.026,.004)
 const pupils=[]
 for(const s of [-1,1]){
  const g=part(head,s*.073,.032,-.066)
  cyl(g,black,0,0,0,.072,.065,'z',32)
  cyl(g,steel,0,0,-.028,.065,.018,'z',32)
  cyl(g,dark,0,0,-.039,.059,.009,'z',32)
  cyl(g,glass,0,0,-.044,.053,.009,'z',32)
  const iris=part(g,0,0,-.049)
  pupils.push(iris)
  cyl(iris,blue,0,0,0,.034,.006,'z',32)
  cyl(iris,black,0,0,-.004,.026,.005,'z',32)
  cyl(iris,glass,0,0,-.007,.018,.005,'z')
  ball(iris,white,-.011,.014,-.011,.008)
  ball(iris,white,.007,-.004,-.011,.003)
  box(g,yellow,0,.063,-.025,.134,.018,.07,.008).rotation.z=s*.089
  cyl(head,dark,s*.155,.038,.009,.042,.025,'x')
  cyl(head,steel,s*.17,.038,.009,.028,.013,'x')
  cyl(head,black,s*.18,.038,.009,.012,.013,'x',6)
 }
 const antenna=part(head,-.109,.127,.04)
 cyl(antenna,dark,0,.011,0,.014,.024)
 cyl(antenna,steel,0,.065,0,.004,.105)
 ball(antenna,red,0,.117,0,.014)
 const limbs=[]
 for(const s of [-1,1])for(const front of [-1,1]){
  const foot=part(rig)
  box(foot,rubber,0,.011,0,.083,.022,.103,.008)
  box(foot,yellow,0,.027,0,.08,.028,.091,.009)
  for(const k of [-1,1])box(foot,steel,.023*k,.019,-.052,.015,.026,.036,.005).rotation.x=-.29
  ball(foot,black,0,.049,0,.023)
  const knee=part(rig)
  cyl(knee,dark,0,0,0,.033,.054,'x')
  cyl(knee,steel,s*.028,0,0,.022,.013,'x')
  cyl(knee,black,s*.037,0,0,.011,.006,'x',6)
  limbs.push({s,front,foot,knee,upper:actuator(rig,.019,dark),lower:actuator(rig,.021)})
 }
 const hammer=part(group)
 // Forged mallet, machined striking faces and a wrapped rubber grip.
 box(hammer,dark,0,0,0,.061,.081,.082,.009)
 for(const s of [-1,1]){
  cyl(hammer,steel,0,s*.044,0,.047,.025,'y',8)
  cyl(hammer,black,0,s*.04,0,.048,.006,'y',8)
  cyl(hammer,steel,s*.031,0,0,.013,.008,'x',6)
 }
 cyl(hammer,yellow,0,0,.128,.017,.196,'z')
 cyl(hammer,black,0,0,.067,.021,.039,'z')
 cyl(hammer,rubber,0,0,.219,.022,.113,'z')
 cyl(hammer,copper,0,0,.277,.025,.011,'z')
 const arms=[]
 for(const s of [-1,1]){
  const hand=part(group),elbow=part(group)
  cyl(elbow,dark,0,0,0,.032,.054,'x')
  cyl(elbow,copper,s*.03,0,0,.024,.012,'x')
  box(hand,black,0,0,0,.069,.054,.061,.014)
  for(let i=-1;i<=1;i++){
   box(hand,steel,-s*.014,.011,i*.023,.056,.031,.019,.005)
   box(hand,dark,-s*.041,-.004,i*.023,.018,.027,.019,.005)
  }
  box(hand,yellow,s*.029,0,0,.025,.05,.06,.009)
  arms.push({hand,elbow,s,upper:actuator(group,.022,dark),fore:actuator(group,.024)})
 }
 const sparks=[]
 for(let i=0;i<18;i++){
  const streak=box(group,i%3?gold:white,0,0,0,.003,.025,.003)
  streak.material=i%3?red:white;streak.castShadow=false
  sparks.push(streak)
 }
 const flash=new T.PointLight(0xffa135,0,.73,2)
 flash.position.set(.037,.075,-.36);group.add(flash)
 const a=new V(),b=new V()
 function update(time,hit,first,speed){
  const walk=time*15,step=sin(walk),roll=step*speed
  rig.visible=!first
  body.position.set(.014*roll,.342-.044*hit+.012*speed*cos(walk*2)+.003*sin(time*4),-.05*hit)
  body.rotation.set(-.13*hit-.08*speed,.12*roll,.058*roll)
  head.rotation.set(-.18-.24*hit+.038*sin(time*5),.16*sin(time*3.4),-.07*roll+.047*sin(time*3))
  antenna.rotation.set(.22+.21*speed+.16*sin(time*17),0,.15*sin(time*12))
  for(const iris of pupils){
   iris.position.x=.009*sin(time*3.4);iris.position.y=-.005-.006*hit
   iris.scale.y=1-.92*Math.pow(Math.max(0,cos(time*2.6)),170)
  }
  for(const {s,front,foot,knee,upper,lower} of limbs){
   const gait=s*front*speed,lift=.057*max0(step*gait)
   foot.position.set(.153*s,lift,.117*front+.061*cos(walk)*gait)
   knee.position.set(.195*s,.169+.51*lift-.023*hit,.092*front+.042*cos(walk)*gait)
   a.set(.048*s,-.105,.05*front).applyQuaternion(body.quaternion).add(body.position)
   fit(upper,a,knee.position)
   b.copy(foot.position);b.y+=.049;fit(lower,knee.position,b)
  }
  hammer.position.set(.038+.087*(1-hit),.058+.332*(1-hit)+.008*roll,-.364+.089*(1-hit))
  hammer.rotation.set(.96-1.29*hit,.41,0,'YXZ')
  for(const {s,elbow,hand,upper,fore} of arms){
   a.set(s*.126,.025,0).applyQuaternion(body.quaternion).add(body.position)
   if(s===1){
    hand.position.set(.013,0,.215).applyQuaternion(hammer.quaternion).add(hammer.position)
    hand.quaternion.copy(hammer.quaternion)
    elbow.position.set(.231,.239-.091*hit,-.039+.024*roll)
   }else{
    hand.position.set(-.148,.058+.054*(1-hit)+.023*roll,-.241+.048*roll)
    hand.rotation.set(-.24+.09*roll,.4,.76)
    elbow.position.set(-.235,.216-.057*hit,-.071+.025*roll)
   }
   fit(upper,a,elbow.position);fit(fore,elbow.position,hand.position)
  }
  const spark=Math.max(0,hit*10-9)
  flash.intensity=.19*spark
  for(let i=0;i<sparks.length;i++){
   const p=sparks[i],t=(time*7+.378*i)%1,theta=i*2.4
   p.visible=spark>.005
   if(!p.visible)continue
   dir.set(cos(theta),.5+sin(i*21)*.4,sin(theta))
   p.position.copy(dir).multiplyScalar(t*.19).add(a.set(.038,.018-.049*t*t,-.365))
   p.quaternion.setFromUnitVectors(vertical,dir.normalize())
   p.scale.set(.003,.028,.003).multiplyScalar(spark*(1-t))
  }
 }
 function max0(x){return Math.max(0,x)}
 update(0,0,false,0)
 return {group,update}
}
