// Physical positions follow the browser's standard layout. Pro 2's printed
// face letters can differ from the letters reported by XInput.
export const actions=[
 ['gas','Accelerate','W',7,'R2'],['brake','Brake','S',6,'L2'],
 ['left','Steer left','A','a0-','Stick ←'],['right','Steer right','D','a0+','Stick →'],
 ['nitro','Nitro','Shift',0,'Bottom'],['hand','Handbrake','F',1,'Right'],
 ['fire','Fire mounted weapon','Space',2,'Left'],['ramL','Ram left','Q',4,'L1'],['ramR','Ram right','E',5,'R1'],
 ['item','Use pickup','X',10,'L3'],['cam','Camera','C',3,'Top'],['reset','Recover / replay','R',8,'Select'],['pause','Pause / exit test','Esc',9,'Start'],
 ['song','Next track','B',15,'D-pad →'],['mute','Mute','M',14,'D-pad ←'],['hud','Toggle HUD','H',12,'D-pad ↑'],['slow','Slow sand test','T',13,'D-pad ↓'],['crew','42 · Track / deploy','G',11,'R3']
]
const unit=x=>Math.min(1,Math.max(0,x||0))
const axis=(g,i)=>Number(g.axes[i])||0
const button=(g,i)=>unit(g.buttons[i]?.value??Number(g.buttons[i]?.pressed))
const storageKey=id=>'dr-pad-3-'+id
function value(g,m){
 if(typeof m==='number')return button(g,m)
 if(typeof m==='string')return unit(axis(g,0)*(m==='a0-'?-1:1))
 return unit((axis(g,m.axis)-m.start)*m.sign/m.span)
}
export class Controller{
 constructor(){
  this.g=null;this.custom={};this.dead=.12;this.gain=1;this.clear()
 }
 // Do not carry a held menu button into driving (nitro or handbrake).
 consumeFace(index){
  this.consumed|=1<<index
  this.mask=0
  this.analog={gas:0,brake:0,steer:0}
 }
 clear(){this.consumed=0;this.mask=0;this.analog=null;this.edges={};this.state={};this.lastButtons={};this.pending=null}
 save(){try{localStorage.setItem(storageKey(this.g.id),JSON.stringify({custom:this.custom,dead:this.dead,gain:this.gain}))}catch{}}
 defaults(){this.custom={};this.dead=.12;this.gain=1;this.save();this.clear()}
 load(){
  this.custom={};this.dead=.12;this.gain=1
  try{let data=JSON.parse(localStorage.getItem(storageKey(this.g.id)))
   if(data&&typeof data.custom==='object'&&data.custom){this.custom=data.custom;this.dead=unit(data.dead);this.gain=data.gain||1}
  }catch{}
 }
 name(key){
  const b=this.custom[key]
  if(b==null)return actions.find(a=>a[0]===key)?.[4]||''
  if(typeof b==='string')return b==='a0-'?'Stick ←':'Stick →';return typeof b==='number'?'Btn '+b:'Axis '+b.axis+(b.sign<0?'−':'+')
 }
 bind(key){
  if(!this.g)return
  this.pending={key,axes:Array.from(this.g.axes),buttons:Array.from(this.g.buttons,(_,i)=>button(this.g,i))}
 }
 learn(){
  const a=this.pending,g=this.g
  let found
  for(let i=0;i<g.buttons.length;i++)if(button(g,i)>.55&&a.buttons[i]<.2){found=i;break}
  if(found==null)for(let i=0;i<g.axes.length;i++){
   const v=axis(g,i),start=a.axes[i]||0,sign=Math.sign(v-start)
   if(Math.abs(v-start)>.6){found={axis:i,start,sign,span:Math.max(.65,1-sign*start)};break}
  }
  if(found!=null){
   const other=actions.find(([id,,,base])=>id!==a.key&&JSON.stringify(this.custom[id]??base)===JSON.stringify(found))
   if(other)this.custom[other[0]]=this.custom[a.key]??actions.find(t=>t[0]===a.key)[3]
   this.custom[a.key]=found;this.pending=null;this.save();this.suppress=true
  }
 }
 select(index){
  const pick=this.devices?.find(g=>g.index===index)
  if(!pick)return
  this.preferred=pick.id;this.slot=index
 }
 poll(pads){
  this.edges={};this.connected=this.lost=false
  if(pads===undefined){
   try{pads=globalThis.navigator?.getGamepads?.()}catch{pads=null}
  }
  this.unsupported=!pads
  const all=Array.from(pads||[]).filter(g=>g&&g.connected!==false)
  this.devices=all
  const prev=this.g
  const g=all.find(a=>a.id===this.preferred&&a.index===this.slot)||all.find(a=>a.id===this.preferred)||
   all.find(a=>/8bitdo|pro 2/i.test(a.id))||all.find(a=>a.index===prev?.index&&a.id===prev?.id)||all[0]
  if(!g){this.lost=!!prev;this.g=null;if(prev)this.clear();return}
  this.g=g
  if(!prev||g.index!==prev.index||g.id!==prev.id){this.clear();this.load();this.connected=true;this.suppress=true}
  if(this.pending)this.learn()
  const v={},old=this.lastButtons
  if(this.consumed)for(let i=0;i<2;i++)if(button(g,i)<.5)this.consumed&=~(1<<i)
  for(const [id,,,b] of actions){
   const binding=this.custom[id]??b
   v[id]=(binding===0||binding===1)&&(this.consumed&(1<<binding))?0:value(g,binding)
  }
  const steer=v.right-v.left,mag=unit((Math.abs(steer)-this.dead)/(1-this.dead))
  v.steer=Math.sign(steer)*unit((mag*.63+mag*mag*.37)*this.gain)
  for(const pedal of ['gas','brake'])v[pedal]=unit((v[pedal]-.04)/.96)
  this.state=v
  const bits={...v,ok:button(g,0),back:button(g,1),menu:button(g,9),
   tabLeft:button(g,14),tabRight:button(g,15),prev:+(button(g,14)>.5||axis(g,0)<-.65),next:+(button(g,15)>.5||axis(g,0)>.65),
   up:+(button(g,12)>.5||axis(g,1)<-.65),down:+(button(g,13)>.5||axis(g,1)>.65)}
  if(!this.pending&&!this.suppress)for(const k in bits)if(bits[k]>.5&&!(old[k]>.5))this.edges[k]=true
  this.suppress=false;this.lastButtons=bits
  this.mask=(v.item>.5?1024:0)|(v.gas?1:0)|(v.brake?2:0)|(v.hand>.5?4:0)|(v.nitro>.5?8:0)|(v.ramL>.5?16:0)|(v.ramR>.5?32:0)|(v.fire>.5?64:0)|(v.steer<0?128:v.steer>0?256:0)|(this.edges.reset?512:0)
  this.analog={gas:v.gas,brake:v.brake,steer:v.steer}
 }
 combine(keys){
  if(!this.g||this.pending)return [keys,null]
  const a=this.analog
  return [keys|this.mask,{gas:keys&1?1:a.gas,brake:keys&2?1:a.brake,steer:keys&384?Number(!!(keys&256))-Number(!!(keys&128)):a.steer}]
 }
}
