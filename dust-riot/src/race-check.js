// A check is opt-in. Send only counters and aggregate timing, never sensor
// readings or clock values. Every duration uses one browser's monotonic clock.
const modes=['stick','tilt','buttons','pad','keys']
const labels=['Thumbstick','Tilt','Buttons','Gamepad','Keyboard']
const add=(a,n)=>{a.push(Math.min(60000,Math.round(n)));if(a.length>600)a.shift()}
function summary(row){
 const ordered=a=>a.slice().sort((a,b)=>a-b)
 const p=(a,q)=>a[Math.ceil(q*a.length)-1]??0
 const echo=ordered(row.echo), frames=ordered(row.frames)
 return [row.mode,echo.length,p(echo,.5),p(echo,.95),
  frames.length?Math.round(1000*frames.length/Math.max(1,row.elapsed)):0,
  Math.ceil(p(frames,.95)),row.turns,p(ordered(row.events),.95),row.events.length]
}
export function validReport(data){
 return Array.isArray(data)&&data.length<=modes.length&&data.every(r=>Array.isArray(r)&&r.length===9&&
  modes.includes(r[0])&&r.slice(1).every(n=>Number.isInteger(n)&&n>=0&&n<=60000))
}
export function probe(clock=()=>performance.now()){
 const groups=new Map(),pending=new Map()
 let active=null,last=0,id=0,next=0,rows=[]
 function suspend(){active=null;pending.clear()}
 function record(mode,steer,eventTime){
  const now=clock()
  if(!groups.has(mode))groups.set(mode,{mode,echo:[],frames:[],events:[],turns:0,elapsed:0})
  const row=groups.get(mode)
  if(active===row&&now>last){
   const delta=Math.min(60000,now-last)
   row.elapsed+=delta
   row.frames.push(delta)
   if(row.frames.length>600)row.elapsed-=row.frames.shift()
   if(eventTime!=null&&eventTime>=last&&eventTime<=now)add(row.events,now-eventTime)
  }
  if(steer<-.25)row.turns|=1
  if(steer>.25)row.turns|=2
  if((row.turns&3)===3&&Math.abs(steer)<.06)row.turns|=4
  active=row;last=now
 }
 function stamp(){
  if(!active)return
  if(pending.size>=256)pending.delete(pending.keys().next().value)
  pending.set(++id,{row:active,start:clock()})
  return id
 }
 function confirm(seq){
  const hit=pending.get(seq)
  if(!hit)return
  add(hit.row.echo,clock()-hit.start)
  for(const n of pending.keys()){if(n>seq)break;pending.delete(n)}
 }
 function report(force=false){
  if(force||clock()>=next){next=clock()+500;rows=Array.from(groups.values(),summary)}
  return rows
 }
 return {record,suspend,stamp,confirm,report,get mode(){return active?.mode}}
}

function describe(rows){
 return rows.map(([mode,n,med,high,fps,frame,bits,local,count])=>{
  const turns=['stick','tilt'].includes(mode)?' · '+(bits===7?'L / R / center ✓':
   !(bits&1)?'Steer left':!(bits&2)?'Steer right':'Return to center'):''
  return labels[modes.indexOf(mode)]+turns+'\n'+fps+' FPS · Frame p95 '+Math.ceil(frame)+' ms'+
   (count?' · Input p95 '+local+' ms ('+count+')':'')+
   (n?'\nHost echo '+med+' / '+high+' ms ('+n+')':'')
 }).join('\n')
}
export function reportText(s,route){
 const entries=[s.me.name+' · '+(s.host?'Host':'Guest · '+route(0))+'\n'+describe(s.probe.report(true))]
 if(s.host)for(const link of s.links.values())if(link.driver){
  entries.push(link.driver.name+' · '+route(link.index)+'\n'+(link.report?.length?describe(link.report):'Waiting for test samples'))
 }
 for(const driver of s.departed||[])entries.push(driver.name+' · Left race\n'+describe(driver.rows))
 return entries.join('\n\n')
}
