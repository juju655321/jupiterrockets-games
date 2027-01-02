import {headlamp,beamReach} from './headlights.js'

// One prefiltered cone for the software path. Its projected endpoints
// follow the same nose pitch and dune profile as the 3D lighting.
export function liteHeadlights(c,point){
 let beam
 function bake(){
  beam=document.createElement('canvas')
  beam.width=192;beam.height=96
  const ctx=beam.getContext('2d')
  for(let x=0;x<192;x++){
   const f=x/192,r=5+43*f
   const g=ctx.createLinearGradient(0,48-r,0,48+r)
   for(let i=-5;i<=5;i++){
    const a=Math.exp(-i*i*.16)*(1-f*f)*(.96-.35*f)
    g.addColorStop(.5+i*.1,'rgba(255,248,214,'+a+')')
   }
   ctx.fillStyle=g;ctx.fillRect(x,0,1,96)
  }
 }
 return (a,series,storm,side)=>{
  if(!storm||a.out||a.reboot||a.done)return
  if(!beam)bake()
  const [dx,y,z]=headlamp(series,a.model)
  const sy=Math.sin(a.yaw),cy=Math.cos(a.yaw)
  c.save()
  c.globalCompositeOperation='screen'
  for(const sign of [-1,1]){
   const rise=a.pitch-.077+sign*.116*a.roll
   const origin={x:a.x-z*sy+sign*dx*cy,y:a.y+y-z*a.pitch+sign*dx*a.roll,z:-a.s+z*cy+sign*dx*sy}
   const axis={x:sy+sign*.164*cy,y:rise,z:-cy+sign*.164*sy}
   const reach=beamReach(origin,axis)
   const from=point(origin.x,origin.y,-origin.z)
   const to=point(origin.x+reach*axis.x,origin.y+rise*reach,-origin.z-reach*axis.z)
   if(!from||!to)continue
   const u=to[0]-from[0],v=to[1]-from[1]
   const radius=Math.max(5,(.24+reach*.215)*to[2])
   c.save()
   c.globalAlpha=Math.sqrt(storm.strength)*(side?.63:.84)
   c.translate(from[0],from[1]);c.rotate(Math.atan2(v,u))
   c.drawImage(beam,0,-radius,Math.hypot(u,v),2*radius)
   c.restore()
  }
  c.restore()
 }
}
