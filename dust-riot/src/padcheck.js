// Only count movement from neutral and back. A held button on connect or a
// permanently high axis must never register as a successful input test.
const checks=[
 ['left','Steer left','Move the left stick left'],['right','Steer right','Move the left stick right'],
 ['gas','Accelerate','Squeeze the right trigger'],['brake','Brake','Squeeze the left trigger'],
 ['ramL','Ram left','Tap the left bumper'],['ramR','Ram right','Tap the right bumper'],
 ['nitro','Nitro','Press the bottom face button'],['fire','Fire mounted weapon','Press the left face button'],
 ['hand','Handbrake','Press the right face button'],['cam','Camera','Press the top face button']
]
export class CheckRun{
 constructor(){this.armed=new Set();this.active=new Set();this.passed=new Set()}
 sample(v){
  for(const [key] of checks){
   const val=key==='left'?-v.steer:key==='right'?v.steer:v[key]
   if(val<=.08){
    if(this.active.delete(key))this.passed.add(key)
    this.armed.add(key)
   }else if(this.armed.has(key)&&val>=.46)this.active.add(key)
  }
 }
}
const $=id=>document.getElementById(id)
const write=(id,msg)=>{if($(id).textContent!==msg)$(id).textContent=msg}
function diagram(){
 const triggers=[['brake','ramL',53,'L'],['gas','ramR',277,'R']].map(([trigger,bumper,x,label])=>
  '<g transform="translate('+x+' 2)"><rect id="shape-'+trigger+'" class="keycap" x="8" width="54" height="26" rx="9"/><text x="35" y="18">'+label+'2</text><rect id="shape-'+bumper+'" class="keycap" y="30" width="70" height="22" rx="8"/><text x="35" y="46">'+label+'1</text></g>').join('')
 const buttons=[['cam',315,80],['fire',284,111],['hand',346,111],['nitro',315,142]].map(([id,x,y])=>'<circle class="keycap" id="shape-'+id+'" cx="'+x+'" cy="'+y+'" r="15"/>').join('')
 return '<svg id="padArt" aria-hidden="true" viewBox="0 0 400 270"><defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#526473"/><stop offset=".46" stop-color="#2d404d"/><stop offset="1" stop-color="#12232f"/></linearGradient></defs>'+triggers+
 '<path d="M96 56H304Q360 47 375 113L394 221Q398 256 366 260Q345 264 333 242L296 188H104L67 242Q55 264 34 260Q2 256 6 221L25 113Q40 47 96 56Z" fill="url(#steel)" stroke="#71899a" stroke-width="2"/>'+
 '<circle cx="85" cy="111" r="48" fill="#0f1d27"/><path fill="#425662" stroke="#8398a6" d="M73 75H97V99H121V123H97V147H73V123H49V99H73Z"/>'+
 '<circle cx="315" cy="111" r="49" fill="#0f1d27"/>'+buttons+
 '<rect class="keycap" id="shape-reset" x="157" y="111" width="32" height="12" rx="6"/><rect class="keycap" id="shape-pause" x="211" y="111" width="32" height="12" rx="6"/>'+
 '<text x="173" y="102" style="font-size:10px">SELECT</text><text x="227" y="102" style="font-size:10px">START</text>'+
 '<circle cx="141" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><circle cx="259" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/>'+
 '<path id="shape-left" d="m99 175-10 9 10 9z"/><path id="shape-right" d="m183 175 10 9-10 9z"/>'+
 '<circle class="keycap" id="steerStick" cx="141" cy="184" r="24"/><circle class="keycap" id="shape-crew" cx="259" cy="184" r="24"/></svg>'
}
export function makeCheck({pad,show,close,play,remap}){
 let run,identity,lastRaw,ready=false
 const restart=()=>{run=new CheckRun();identity='';lastRaw='';ready=false}
 function open(){
  restart()
  show('<section id="padCheck"><h3><em></em>Controller check</h3><div class="device"><i></i><span id="deviceName">Looking for input</span><select aria-label="Controller" id="devices" hidden></select></div>'+
   '<div class="padColumns"><div>'+diagram()+
   '<div class="pcMeters">'+[['steer','Steer'],['gas','Gas'],['brake','Brake']].map(([id,n])=>'<div>'+n+' <b id="pcVal-'+id+'"></b><div class="gauge"><i id="pcBar-'+id+'"></i></div></div>').join('')+'</div><p id="lastInput"></p></div>'+
   '<div id="checklist">'+checks.map(([key,name])=>'<div id="step-'+key+'"><i></i><span>'+name+'</span><b id="binding-'+key+'"></b></div>').join('')+'</div></div>'+
   '<div id="pcCue" role="status"><strong id="pcCount"></strong><span id="nextMove"></span></div>'+
   '<p>42 repair track · From the garage, press '+pad.name('crew')+' to open. On the track use L1 to deploy or recall, Start to pilot and R2 to hammer.</p>'+
   '<div id="pcButtons"><button id="pcReset">Retest</button><button id="pcEdit">Remap</button><button id="pcGarage">Garage</button><button id="pcGo" class="primary">Battle Royale</button></div></section>')
  $('devices').onchange=e=>{pad.select(Number(e.target.value));restart()}
  $('pcReset').onclick=restart
  $('pcEdit').onclick=()=>remap(open)
  $('pcGarage').onclick=close
  $('pcGo').onclick=play
  $('pop').scrollTop=0
  refresh()
 }
 function refresh(){
  const g=pad.g,v=pad.state,id=g?g.index+' '+g.id:''
  if(identity!==id){restart();identity=id}
  const dev=$('devices'),roster=pad.devices||[],key=JSON.stringify(roster.map(d=>[d.index,d.id]))
  if(dev.dataset.list!==key){
   dev.dataset.list=key;dev.replaceChildren();dev.hidden=roster.length<2
   for(let d of roster){
    const opt=document.createElement('option');opt.value=d.index;opt.textContent='Pad '+(d.index+1);opt.selected=d.index===g?.index;dev.append(opt)
   }
  }
  $('padCheck').classList.toggle('linked',!!g)
  write('deviceName',g?g.id+'  ·  '+(g.mapping==='standard'?'Standard':'Check layout'):pad.unsupported?'Controller access unavailable':'Waiting for controller')
  if(g&&!document.hidden)run.sample(v)
  const next=checks.find(([k])=>!run.passed.has(k)),n=run.passed.size
  const pressed=checks.find(([k])=>run.active.has(k)&&!run.passed.has(k))
  for(const [k] of checks){
   const row=$('step-'+k),shape=$('shape-'+k)
   const moving=(v[k]||0)>.12
   row.classList.toggle('done',run.passed.has(k));row.classList.toggle('prompt',!!g&&next?.[0]===k)
   shape.classList.toggle('moving',moving);shape.classList.toggle('target',!!g&&next?.[0]===k)
   write('binding-'+k,pad.name(k))
  }
  for(const k of ['reset','pause','crew'])$('shape-'+k).classList.toggle('moving',(v[k]||0)>.5)
  $('steerStick').setAttribute('cx',141+(v.steer||0)*13)
  for(const k of ['steer','gas','brake']){
   const reading=v[k]||0,bar=$('pcBar-'+k)
   write('pcVal-'+k,Math.round(reading*100)+'%')
   bar.style.width=Math.abs(reading)*(k==='steer'?50:100)+'%'
   if(k==='steer')bar.style.left=50+Math.min(reading,0)*50+'%'
  }
  const live=checks.filter(([k])=>(v[k]||0)>.12).map(([,label])=>label)
  if(g){
   const b=Array.from(g.buttons).findIndex(t=>t.pressed||t.value>.25)
   if(b>=0)lastRaw='Button '+b
   else if(!live.length){
    const a=Array.from(g.axes).findIndex(x=>Math.abs(x)>.6)
    if(a>=0)lastRaw='Axis '+a
   }
  }
  write('lastInput',!g?'Keep this tab in front.':live.length?live.join('  ·  '):lastRaw?'Last input  ·  '+lastRaw:'Inputs centered')
  ready=!!g&&!next
  $('pcCue').classList.toggle('complete',ready)
  write('pcCount',n+' / '+checks.length)
  write('nextMove',!g?(pad.unsupported?'Open the game directly in a desktop browser.':'Click here and tap a button on your Pro 2.'):ready?'Controls verified. Press Start to race.':pressed?'Release the control to confirm.':!run.armed.has(next[0])?'Release the controls and center the stick.':pad.custom[next[0]]!=null?'Use '+pad.name(next[0])+' for '+next[1].toLowerCase()+'.':next[2]+'.')
 }
 function tick(){
  if(!$('padCheck'))return false
  refresh()
  if(!document.hidden&&pad.g){
   if(ready&&pad.edges.menu)play()
   else if(pad.edges.reset&&!checks.some(([k])=>pad.edges[k]))close()
  }
  return true
 }
 return {open,tick}
}
