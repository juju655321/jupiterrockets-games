import * as T from 'three'
import {repairBot,hoodHeight} from './repairbot.js'
import {armor} from './armor.js'
import {deck} from './deck.js'
import {points} from './rover.js'
import {clamp} from './physics.js'

// The cradle and its recoiling gun are siblings. Move both by the same
// displacement once per spawn, even when a remote enters close-up range.
export function moveMount(group,series=3,model=2){
 const shell=group.children[0],base=shell.getObjectByName('Hood cradle')
 if(!base)return
 const gun=shell.getObjectByName(model===2?'Siege launcher':'Heavy receiver')
 if(!gun)return
 const pivot=gun.parent,roof=deck(series,model).roof
 base.userData.pivotY??=pivot.position.y
 base.position.set(0,roof-base.userData.pivotY,.62)
 pivot.position.set(0,roof,.62)
 return gun
}

export function raceBot(makeBot=repairBot){
 const local=new T.Group(),bot=makeBot(),plates=armor(local),rig=new T.Group()
 local.name='Repair deck'
 rig.add(bot.group)
 local.add(rig)
 // Articulate feet and hammer in the same frame as the three cassettes.
 // Angle and scale the complete rig rather than stretching individual legs.
 const stops=[[-.13,-.34],...points.map(([x,z])=>[x-.038,z+.36])]
 let gun,profile,atlas,classic
 function attach(group,series=3,model=2){
  gun=moveMount(group,series,model)
  profile=deck(series,model)
  atlas=series===3&&model===2
  classic=series===0
  stops[0][1]=atlas?-.34:series===3&&(model===0||model===3)?-.56:-.79
  rig.position.set(...profile.offset)
  rig.rotation.x=-profile.angle
  rig.scale.setScalar(profile.size)
  plates.reset(series,model)
  group.children[0].add(local)
  local.visible=false
 }
 function update(service,p,visible=true){
  if(gun)gun.visible=true
  local.visible=visible&&!p.out&&!p.reboot
  if(!local.visible)return
  bot.group.visible=service.active&&!p.done
  plates.update(service,p)
  if(!bot.group.visible)return
  const {panel,elapsed,travel,hit,from}=service
  const [x,z]=stops[from+1],[tx,tz]=stops[panel+1]
  const dx=tx-x,dz=tz-z,u=travel*travel*(3-2*travel)
  const px=x+dx*u,pz=z+dz*u
  bot.group.position.set(px,hoodHeight(px,pz),pz)
  bot.update(elapsed,hit,false,travel<1?1:0,0,{progress:travel,dx,dz})
 }
 function view(cam,aim,aspect,elapsed){
  // Prevent the roof muzzle and its flash clipping the windshield lens.
  if(gun)gun.visible=false
  const narrow=clamp((1.32-aspect)/.9,0,1)
  const start=1-clamp(elapsed/.72,0,1)
  const x=bot.group.position.x*(.06+.94*narrow)+.10*(1-narrow)
  cam.position.set(x,1.78+.04*start,-.25-(atlas?.18:.045)*start)
  rig.localToWorld(cam.position)
  // Originals have an overhanging cage and rally light bar at the brow.
  const incline=profile.angle+(classic?.074:0)
  aim.set(x,1.78+.04*start-2.74+.64*start+profile.angle*3.4,-10.25-(atlas?.18:.045)*start)
  rig.localToWorld(aim)
  if(classic){
   local.worldToLocal(cam.position)
   cam.position.z=-.68
   local.localToWorld(cam.position)
  }
  cam.fov=69+20*narrow+5*start+incline*24
 }
 return {attach,detach(){
  if(gun)gun.visible=true
  gun=null;local.removeFromParent()
 },update,view}
}
