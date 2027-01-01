import {litePilot} from './litepilot.js'
import {fallback} from './fallback.js'
import optics from './optics.json' with {type:'json'}

// Keep the same moving course, traffic and repair simulation on software
// renderers. The transparent pose sheets were baked from Unit 07 and Atlas.
export function repairLite(host,stage){
 const road=fallback(host),ctx=host.firstElementChild.getContext('2d'),s=stage.state
 const atlas={}
 for(const name of Object.keys(optics)){
  const img=atlas[name]=new Image()
  img.src=name+'.webp'
 }
 const pilot=litePilot(host,s)
 const traffic=stage.sim.list.slice(1)
 let prev=null,fade=1
 function draw(sim,p,dt){
  const eyes=s.mode==='eyes',driving=s.mode==='drive'
  road.draw({...sim,test:true,list:driving?sim.list:traffic},p,dt,driving?0:4)
  if(pilot()){prev=null;return}
  if(driving){s.marks=[];prev=null;return}
  const key=(eyes?'visor':'unit')+s.idx
  const img=atlas[key],W=innerWidth,H=innerHeight
  const screenH=Math.max(H,W*9/16),w=screenH*16/9
  const ox=(W-w)*.5-(eyes?s.turn*W*.1:0)
  const oy=(H-screenH)*.5+Math.sin(p.s*.47)*H*.003+(eyes?s.look*H*.9:0)
  s.marks=optics[key].map(([x,y,z])=>[(ox+w*x*.01)*100/W,(oy+screenH*y*.01)*100/H,z])
  if(s.look>.985)return
  ctx.save()
  ctx.setTransform(ctx.canvas.width/W,0,0,ctx.canvas.height/H,0,0)
  if(!img.naturalWidth){
   ctx.fillStyle='#101820';ctx.fillRect(W*.34,H*.4,W*.32,46)
   ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='18px sans-serif'
   ctx.fillText('Loading mechanic…',W/2,H*.4+29);ctx.restore();return
  }
  const frame=Math.round(s.hit*5)
  if(prev!==key){fade=0;prev=key}
  fade=Math.min(1,fade+dt*9)
  ctx.drawImage(img,frame%2*800,Math.floor(frame/2)*450,800,450,ox,oy+H*(1-fade)*.028,w,screenH)
  for(const [i,[u,v]] of s.marks.entries()){
   if(s.fix[i]===3){
    ctx.fillStyle='#0a211d';ctx.strokeStyle='#57f6c8';ctx.lineWidth=2
    ctx.beginPath();ctx.arc(u*W/100,v*H/100,12,0,Math.PI*2);ctx.fill();ctx.stroke()
    ctx.fillStyle='#57f6c8';ctx.textAlign='center';ctx.font='bold 16px sans-serif';ctx.fillText('✓',u*W/100,v*H/100+6)
   }
  }
  ctx.restore()
 }
 return {draw,replay:road.reset,reset:road.reset}
}
