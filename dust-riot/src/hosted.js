// Internet-only links. A room has a single latest authoritative frame and
// one input mailbox per seat. No BroadcastChannel or local fallback.
const key=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
const errors={missing:'Room expired or not found.',taken:'That code is already in use.',denied:'Room access expired.',full:'All 10 seats are taken.',invalid:'Invalid room update.'}
export function hosted(lobby,s,request=fetch){
 const auth={id:s.id,code:s.code,token:key()}
 const output={seq:0}
 let registered=false,closed=false,timer,lastOK=performance.now(),abort
 const post=async(body,keepalive=false)=>{
  const r=await request('/api/room',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',keepalive,signal:keepalive?undefined:abort.signal,body:JSON.stringify({...auth,...body})})
  const json=await r.json()
  if(!r.ok)throw Object.assign(new Error('room'),{reason:json.error})
  if(!Array.isArray(json.peers))throw Error('Invalid server response')
  return json.peers
 }
 function wire(id){
  const link={id,route:'HTTPS',last:performance.now(),seq:-1,send(msg){
   if(msg.type==='frame')output.frame=msg
   else if(msg.type==='room'){
    output.room={...msg,index:0}
    ;(output.seats??={})[id]=msg.index
   }else if(msg.type==='keys'){
    // Preserve a quick ram, item or fire tap until the next upload.
    output.tap=(output.tap||0)|(msg.mask&(16|32|64|1024))
    output.keys=msg
   }else if(msg.type==='crew')output.crew=msg
   else if(msg.type==='denied')(output.denied??={})[id]=link.command
  }}
  s.links.set(id,link)
  return link
 }
 if(!s.host){
  wire('host')
  output.hello={type:'hello',driver:s.me}
 }
 function consume({id,data,age=0}){
  if(!data||!Number.isSafeInteger(data.seq)||age>18000)return
  if(s.host){
   if(!/^[A-Z2-9]{16}$/.test(id))return
   if(!s.links.has(id)){
    if(s.sim||s.links.size>=9||data.hello?.type!=='hello')return
    wire(id)
   }
   const l=s.links.get(id)
   if(l.seq>=data.seq)return
   l.seq=data.seq;l.last=performance.now()
   if(!l.driver&&data.hello?.type==='hello')lobby.receive(s,l,data.hello)
   if(s.sim&&data.epoch===s.sim.epoch){
    if(data.keys?.type==='keys')lobby.receive(s,l,data.keys)
    if(data.crew?.type==='crew')lobby.receive(s,l,data.crew)
   }
  }else{
   const l=s.links.get('host')
   if(id!=='host'||!l||l.seq>=data.seq)return
   l.last=performance.now();l.seq=data.seq
   const index=data.seats?.[s.id],room=data.room
   if(!index){
    if(room?.go)lobby.drop(s,l,'This race has already started.')
    return
   }
   if(room?.type==='room'&&(!s.sim||s.sim.epoch!==room.seed)){
    lobby.receive(s,l,{...room,index})
    if(s.sim&&output.epoch!==s.sim.epoch){
     l.denied=0;delete output.crew;delete output.keys;output.tap=0;output.epoch=s.sim.epoch
    }
   }
   if(s.sim&&data.frame?.type==='frame')lobby.receive(s,l,data.frame)
   const denied=data.denied?.[s.id]
   if(denied&&l.denied!==denied){l.denied=denied;lobby.notice('42 unavailable · Check armor and cooldown')}
  }
 }
 const delay=()=>s.sim?(s.sim.list.every(p=>p.bot||p.done||p.out)?880:130):650
 function fail(message){
  if(s.sim){lobby.close();lobby.quit(message)}
  else lobby.open(message,s.host?'':s.code)
 }
 async function exchange(){
  if(closed)return
  const start=performance.now()
  abort=new AbortController()
  const deadline=setTimeout(()=>abort.abort(),6000)
  const data={...output,seq:++output.seq}
  if(s.host){
   data.seats=Object.fromEntries([...s.links].filter(([,l])=>l.driver).map(([id,l])=>[id,l.index]))
  }else if(data.keys){
   data.keys={...data.keys,mask:data.keys.mask|data.tap}
   output.tap=0
  }
  let retry=false,errDelay=650
  try{
   const peers=await post({create:s.host&&!registered,data})
   if(closed)return
   lastOK=performance.now()
   if(!registered){
    registered=true
    if(s.host){s.status='HTTPS room · Share your invite';lobby.display(s)}
   }
   for(const peer of peers)consume(peer)
   if(s.host)for(const l of [...s.links.values()]){
    if(!peers.some(p=>p.id===l.id))lobby.drop(s,l)
   }
  }catch(err){
   if(closed)return
   if(!s.host)output.tap|=data.tap||0
   retry=true;if(err.reason==='rate')errDelay=105
   if(Object.hasOwn(errors,err.reason))return fail(errors[err.reason])
   if(performance.now()-lastOK>12000)return fail('HTTPS room unavailable. Please try another room.')
  }finally{clearTimeout(deadline)}
  if(!closed)timer=setTimeout(exchange,retry?errDelay:Math.max(12,delay()-(performance.now()-start)))
 }
 exchange()
 return ()=>{
  closed=true;clearTimeout(timer);abort?.abort()
  if(registered)post({leave:true,data:{}},true).catch(()=>{})
 }
}
