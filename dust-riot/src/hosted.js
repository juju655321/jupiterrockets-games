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
   }else if(msg.type==='keys'){
    // Edge counters survive overwritten samples. Apply each tap only once
    // even when a host misses the one upload that contained a pressed key.
    const pressed=msg.mask&~(output.keys?.mask||0)
    for(const bit of [16,32,64,512,1024])if(pressed&bit){
     const edges=output.edges??={}
     edges[bit]=(edges[bit]||0)+1
    }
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
    if(data.keys?.type==='keys'&&Number.isInteger(data.keys.mask)&&age<1000){
     if(l.epoch!==s.sim.epoch){l.edges={};l.epoch=s.sim.epoch}
     let mask=data.keys.mask
     for(const bit of [16,32,64,512,1024]){
      const count=data.edges?.[bit]
      if(Number.isSafeInteger(count)&&count>(l.edges[bit]||0)){
       l.edges[bit]=count
       mask|=bit
      }
     }
     lobby.receive(s,l,{...data.keys,mask})
    }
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
     l.denied=0;delete output.crew;delete output.keys;delete output.edges;output.epoch=s.sim.epoch
    }
   }
   if(s.sim&&data.frame?.type==='frame')lobby.receive(s,l,data.frame)
   const denied=data.denied?.[s.id]
   if(denied&&l.denied!==denied){l.denied=denied;lobby.notice('42 unavailable · Check armor and cooldown')}
  }
 }
 // Keep headroom above the 84 ms server limit. Back off on arrival
 // jitter and gradually return to the fast cadence after successful posts.
 let cadence=105
 const delay=()=>s.sim?(s.sim.list.every(p=>p.bot||p.done||p.out)?880:cadence):650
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
  }
  let retry=false,errDelay=650
  try{
   const peers=await post({create:s.host&&!registered,data})
   if(closed)return
   cadence=Math.max(105,cadence-1)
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
   retry=true;if(err.reason==='rate'){cadence=Math.min(180,cadence+20);errDelay=cadence}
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
