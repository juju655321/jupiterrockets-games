import {points} from './rover.js'
// Perspective projection of the photographed deck in the software view.
// Every point is transformed by the same matrix as the intake indicators.
export function litePilot(host,s){
 const plane=document.createElement('div'),hands=document.createElement('div')
 plane.id='deck';hands.id='hands'
 host.append(plane,hands)
 const pads=points.map(([x,z])=>{
  const pad=document.createElement('div')
  pad.style.left=(x+1.215)*400+'px';pad.style.top=(z+2.16)*400+'px'
  plane.append(pad)
  return pad
 })
 return ()=>{
  const visible=s.pilot&&s.mode==='eyes'
  plane.hidden=hands.hidden=!visible
  if(!visible)return false
  const w=innerWidth,h=innerHeight,f=h*.5/Math.tan(35*Math.PI/180)
  const a=Math.sin(s.yaw),b=Math.cos(s.yaw),c=Math.cos(s.pitch),d=Math.sin(s.pitch)
  function project(x,z){
   x-=s.x;z-=s.z
   const right=b*x+a*z,forward=a*x-b*z+.065,up=.51+s.bob
   const depth=forward*c+up*d
   return [w*.5*depth+f*right,h*.5*depth+f*(up*c-forward*d),0,depth]
  }
  const origin=project(-1.215,-2.16)
  const col=(x,z)=>project(x-1.215,z-2.16).map((v,i)=>v-origin[i])
  const matrix=[...col(.0025,0),...col(0,.0025),0,0,1,0,...origin]
  plane.style.transform='matrix3d('+matrix.join(',')+')'
  s.marks=points.map(([x,z],i)=>{
   pads[i].className=s.fix[i]===3?'fixed':i===s.target?'hot':''
   const [u,v,,depth]=project(x,z)
   return [100*u/depth/w,100*v/depth/h,depth<.01?2:.5]
  })
  const frame=Math.round(s.hit*11)
  hands.style.backgroundPosition=(frame%3*50)+'% '+(Math.floor(frame/3)*100/3)+'%'
  hands.style.transform='translateY('+((.724-s.pitch)*f+s.bob*h)+'px)'
  return true
 }
}
