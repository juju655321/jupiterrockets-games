import {probe,validReport} from './race-check.js'
import {hosted} from './hosted.js'
import {initFleet,updateFleet,toggleService} from './service.js'
import {classId,seriesNames} from './series.js'
import * as peerjs from 'peerjs'
const {Peer,util}=peerjs.Peer?peerjs:peerjs.default
import {checkRoute} from './link-status.js'
import {steeringPreview} from './steering.js'
import {setStage,softness, objects, cars, grids, start, royale, step, clamp} from './physics.js'

const $ = id => document.getElementById(id)
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const randomCode = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => alphabet[b%32]).join('')
const nameOf = x => typeof x==='string' ? x.replace(/[^a-zA-Z0-9 _.-]/g,'').trim().slice(0,14) : ''
// Only the three equipment switches travel from a driver. The host resolves
// their values at the next grid, and is the only peer that simulates repairs.
const equipment=k=>(k?.speed===1.3?1:0)|(k?.recharge===10?2:0)|(k?.armor===6?4:0)
const validKit=n=>Number.isInteger(n)&&n>=0&&n<=7
const kit=n=>({speed:n&1?1.3:1,recharge:n&2?10:15,armor:n&4?6:4})
const driver = d => ({kit:validKit(d?.kit)?d.kit:0,name:nameOf(d?.name)||'Racer',model:Number.isInteger(d?.model)&&cars[d.model]?d.model:0})
const fields='x s y v vx vy yaw steer pitch roll air land charge boost hp hit shield shot ram dir beam dx dy kos done reboot reset bot cursor lives out nitro fury event flash round ammo target wreck launchV launchX slot ttl jam use used useT det ox oy os tx ty ts fogT fx fs mgLevel rocketT rx ry rs ex ey es exploded'.split(' ')
// Incompatible physics revisions use distinct room namespaces.
const royaleFields=fields.concat('cut')
const fieldsFor=sim=>sim.royale?royaleFields:fields
const doneIndex=fields.indexOf('done'),outIndex=fields.indexOf('out')
// Elimination state belongs to the same snapshot as health and position.
// Send the eliminated driver's seat, never markup or a remote display name.
// Bundle service state in the same sample as the corresponding driver's HP.
// Cumulative work survives dropped frames. Keep local UI and unlock history
// attached to the same service object when applying an incoming sample.
const ticks=n=>Math.round(1000*n)
const serviceFrame=s=>[...s.damage,+s.active,s.panel,s.from,s.hits,s.total,
  ticks(s.cooldown),ticks(s.elapsed),ticks(s.travel),ticks(s.hit),+!!s.returnAt]
const limits=[32,36,32,1,2,2,9,1000000,15000,1000000,1000,1000,1]
const hpIndex=fields.indexOf('hp')
const validService=(r,data)=>Array.isArray(r)&&r.length===limits.length&&
  r.every((v,i)=>Number.isInteger(v)&&v>=(i===5?-1:0)&&v<=limits[i])&&
  1000*(100-r[0]-r[1]-r[2])===data[hpIndex]
function applyService(s,clock,row,a,b,k){
  const continuous=a[3]===b[3]&&a[4]===b[4]&&a[5]===b[5]
  const lerp=i=>(continuous?a[i]+(b[i]-a[i])*k:row[i])*.001
  s.clock=clock
  for(let i=0;i<3;i++)s.damage[i]=row[i]
  s.active=!!row[3];s.panel=row[4];s.from=row[5];s.hits=row[6];s.total=row[7]
  s.cooldown=row[8]*.001;s.elapsed=lerp(9);s.travel=lerp(10);s.hit=lerp(11);s.returnAt=row[12]
}
const frame = sim => ({
  crews:sim.services.map(serviceFrame),epoch:sim.epoch,
  type:'frame', throws:(sim.throws||[]).map(e=>[e.id,e.s,e.x,e.at]), spent:sim.spent.slice(), t:sim.t, royale:!!sim.royale, nextCut:sim.nextCut||0,
  lastCut:sim.lastCut?[sim.lastCut.i,sim.lastCut.s,sim.lastCut.t]:null,
  data:sim.list.map(a=>fieldsFor(sim).map(f=>Math.round((a[f]??0)*1000)))
})
const valid = msg => Number.isFinite(msg.t)&&Array.isArray(msg.spent)&&
  msg.spent.length<=objects.length&&msg.spent.every(n=>Number.isInteger(n)&&objects[n]?.kind==='barrel')&&
  (!msg.royale||Number.isInteger(msg.nextCut)&&msg.nextCut>=1000&&msg.nextCut<=12000&&
    (msg.lastCut===null||Array.isArray(msg.lastCut)&&msg.lastCut.length===3&&
      Number.isInteger(msg.lastCut[0])&&msg.lastCut[0]>=0&&msg.lastCut[0]<10&&
      Number.isFinite(msg.lastCut[1])&&Number.isFinite(msg.lastCut[2])))&&Array.isArray(msg.data)&&msg.data.length>=2&&msg.data.length<=10&&
  Array.isArray(msg.crews)&&msg.crews.length===msg.data.length&&msg.data.every((row,i)=>
  Array.isArray(row)&&row.length===fieldsFor(msg).length&&row.every(x=>Number.isSafeInteger(x)&&Math.abs(x)<1e9)&&validService(msg.crews[i],row))
const hint='Keep this tab open until everyone finishes.'
const refused = {full:'All 10 seats are taken.', racing:'This race has already started.', left:'The host closed the room.'}

export class Lobby {
  constructor({show,launch,quit,model,series=()=>0,beach=()=>false,night=()=>false,kit42=()=>null,notice,check=false}){
    Object.assign(this,{show,launch,quit,model,series,beach,night,kit42,notice,check})
    globalThis.addEventListener?.('pagehide',()=>this.close())
  }

  open(message='',code=''){
    this.close()
    this.show(`<h3><em></em>Multiplayer</h3>
      ${this.check?'<p class="checkGuide"><b>Steering test</b> · Host on desktop. Give each phone a driver name, enter the code and tap Join room. Steer left, right and back to center. Switch between thumbstick and tilt using the wheel button. Open Pause for results. Timing summaries go to the host. Raw motion stays on the phone.</p>':''}
      <p id="netInfo" role="status"></p>
      <label for="driverName">Driver name</label>
      <input id="driverName" maxlength="14" autocomplete="off" spellcheck="false" placeholder="Call sign">
      <div id="hostChoice"><button class="primary big" id="httpsRoom">Create HTTPS room</button><button class="big" id="createRoom">Peer room</button></div>
      <p id="hostHint">Use HTTPS for a shared phone and desktop race. Peer rooms favor lower latency.</p>
      <form id="joinForm" style="margin-top:22px">
       <label for="roomKey">Have a room code?</label>
       <div style="display:flex;gap:10px;margin:7px 0">
        <input id="roomKey" autocapitalize="characters" style="margin:0;text-transform:uppercase;letter-spacing:.14em;min-width:0;flex:1" maxlength="6" autocomplete="off" spellcheck="false" placeholder="6 letters or digits">
        <button style="padding:0 16px">Join room</button>
       </div>
       <div class="tabs" id="joinRoute" role="group" aria-label="Guest connection">
        <button type="button" id="autoRoute">Auto</button>
        <button type="button" id="netRoute">WebRTC</button>
        <button type="button" id="relayRoute">Relay only</button>
       </div>
       <p id="routeHint"></p>
      </form>
      <p>Up to 10 drivers. The host picks the vehicle class in the garage. Each driver keeps their selected slot and 42 upgrades. Deploy or recall 42 after GO with G, right stick click or the on-screen button. Press T or tap Rival cam to see another driver’s repairs.</p>`)
    $('netInfo').textContent=message
    if(message)$('netInfo').style.color='#ff9657'
    $('driverName').value=this.name||'Driver '+randomCode(3)
    $('roomKey').value=code
    const choose=route=>{
      this.route=route
      for(const id of ['auto','net','relay'])$(id+'Route').setAttribute('aria-pressed',String(route===id))
      $('routeHint').textContent=route==='relay'?'Requires a TURN relay. No direct or local fallback.':
       route==='net'?'Connect via PeerJS even on this computer.':'Join a local tab if available, otherwise use WebRTC.'
    }
    for(const id of ['auto','net','relay'])$(id+'Route').onclick=()=>choose(id)
    choose(this.route||'auto')
    $('httpsRoom').onclick=()=>this.connect(true,'1'+randomCode(5))
    const checkCode=()=>{
      const web=$('roomKey').value.trim().startsWith('1')
      $('joinRoute').hidden=web
      if(web)$('routeHint').textContent='HTTPS room · Connect through the race server.'
      else choose(this.route||'auto')
    }
    $('roomKey').oninput=checkCode
    checkCode()
    $('createRoom').onclick=()=>this.connect(true, randomCode(6))
    $('joinForm').onsubmit=e=>{
      e.preventDefault()
      const key=$('roomKey').value.trim().toUpperCase()
      if(!/^[A-Z0-9]{6}$/.test(key)){$('netInfo').textContent='Enter the six-character code from your host.';$('roomKey').focus();return}
      this.connect(false,key)
    }
  }

  connect(host,code){
    this.name=nameOf($('driverName').value)||'Driver '+randomCode(3)
    const me=driver({name:this.name,model:this.model(),kit:equipment(this.kit42())})
    this.close()
    const beach=!!this.beach()
    const s=this.session={
      host,code,me,route:host?'auto':this.route||'auto',series:classId(this.series()),beach,night:!beach&&!!this.night(),royale:host&&!this.check,damaged:false,seed:host?crypto.getRandomValues(new Uint32Array(1))[0]:0,id:host?'host':randomCode(16),key:'dustriot-v6-'+code,
      links:new Map(),drivers:[me],index:0,created:performance.now(),frames:[],
      pedals:[],keys:new Array(10).fill(0),acc:0,sendIn:0,status:'Connecting online…'
    }
    const opts=new URLSearchParams()
    if(new URLSearchParams(globalThis.location?.search).get('lite')==='1')opts.set('lite','1')
    if(this.check)opts.set('check','1')
    const invite=globalThis.location?.protocol==='https:'?location.origin+location.pathname+(opts.toString()?'?'+opts:'')+'#room='+code:''
    this.show(`<h3><em></em>${host?'Race room':'Join race'}</h3>
      <div class="line" style="flex-wrap:wrap"><div id="code" style="user-select:all"></div>
       <div style="display:flex;flex-wrap:wrap;gap:6px;font-size:13px"><button id="copy">Copy code</button>
       ${invite?'<button id="copyInvite" style="padding:10px">Copy invite</button>':''}
       ${invite&&typeof navigator.share==='function'?'<button id="shareRoom">Share</button>':''}</div>
      </div>
      ${host?'<div class="tabs" role="group" aria-label="Race mode" style="margin-top:14px;gap:8px"><button type="button" id="roomRoyale">Battle royale</button><button type="button" id="roomRace">Standard race</button></div>':'<h4 id="roomMode"></h4>'}
      ${host?'<button id="roomArmor" type="button" aria-pressed="false">Damaged start <span>Off</span></button>':''}
      <p id="modeHelp"></p>
      <p id="netStatus" role="status">Looking for the host…</p>
      <div id="drivers"></div>
      <p id="netHelp"></p>
      ${host?'<button id="launchRoom" class="big primary">Start race</button>':''}`)
    if($('code'))$('code').textContent=code
    if(invite&&$('shareRoom'))$('shareRoom').onclick=async()=>{
      try{await navigator.share({title:'Dust Riot',text:'Join my Dust Riot race · '+code,url:invite})}
      catch(e){if(e.name!=='AbortError')this.notice('Use Copy invite to share your race.')}
    }
    if(invite&&$('copyInvite'))$('copyInvite').onclick=async e=>{
      const b=e.currentTarget
      try{await navigator.clipboard.writeText(invite);b.textContent='Copied'}
      catch{
        if(s!==this.session||s.sim)return
        let url=$('inviteUrl')
        if(!url){
          url=document.createElement('input');url.id='inviteUrl';url.readOnly=true
          url.setAttribute('aria-label','Select and copy room link')
          $('netStatus').before(url)
        }
        url.value=invite;url.select();b.textContent='Copy selected link'
      }
    }
    $('copy').onclick=async e=>{
      const b=e.currentTarget
      try {await navigator.clipboard.writeText(code);b.textContent='Copied'}
      catch{const range=document.createRange();range.selectNodeContents($('code'));const sel=getSelection();sel.removeAllRanges();sel.addRange(range);b.textContent='Copy selection'}
    }
    if(host){
      for(const id of ['roomRace','roomRoyale'])if($(id))$(id).onclick=()=>{
        if(s.sim||s!==this.session)return
        s.royale=id==='roomRoyale'
        this.roster(s)
      }
      if($('roomArmor'))$('roomArmor').onclick=()=>{
        if(s.sim||s!==this.session)return
        s.damaged=!s.damaged
        this.roster(s)
      }
      $('launchRoom').onclick=()=>{
        if(s.sim||s!==this.session)return
        this.roster(s,true)
        this.begin(s)
      }
      this.roster(s)
    }
    s.timer=setInterval(()=>this.heartbeat(s),500)
    if(code.startsWith('1')){
      s.hosted=true
      s.status=host?'Opening HTTPS room…':'Joining HTTPS room…'
      this.display(s)
      s.stop=hosted(this,s)
      return
    }
    // Same-origin tabs find each other before any guest opens a network connection.
    if(s.route==='auto')try{
      s.channel=new BroadcastChannel(s.key)
      s.channel.onmessage=({data})=>{
        if(s!==this.session||data?.to!==s.id||typeof data.from!=='string')return
        const id=data.from
        if(host&&/^[A-Z2-9]{16}$/.test(id)&&data.body?.type==='hello'&&s.links.size<20&&!s.links.has(id))this.link(s,id,null)
        const link=s.links.get(id)
        if(link&&!link.conn)this.receive(s,link,data.body)
      }
    }catch{}
    if(host)this.network(s)
    else{
      if(s.channel)this.link(s,'host',null)
      s.dial=setTimeout(()=>{if(!s.connected&&s===this.session)this.network(s)},s.channel?650:0)
    }
  }

  network(s){
    const offline=()=>{
      if(s!==this.session||s.sim)return
      if(s.host){
        s.status='Online unavailable. Only tabs in this browser can join.'
        if(!s.channel&&!s.links.size)this.open('Could not open a room. Try a different browser or network.')
        else this.display(s)
      }else if(!s.connected)this.open(s.route==='relay'?'Relay unavailable. Try Auto or WebRTC with the same code.':'Room unreachable. Check the code and internet connection, then retry.',s.code)
    }
    try{
      const options={debug:0,secure:true}
      if(s.route==='relay')options.config={...util.defaultConfig,iceTransportPolicy:'relay'}
      const peer=s.peer=new Peer(s.host?s.key:undefined,options)
      peer.on('error',error=>{
        if(s!==this.session)return
        if(s.host&&error.type==='unavailable-id'&&!s.sim)return this.open('That code is taken. Please create a new room.')
        if(!s.host||!peer.open)offline()
      })
      peer.on('disconnected',offline)
      peer.on('connection',conn=>{
        if(s!==this.session||!s.host||s.links.size>=20){conn.close();return}
        this.link(s,conn.connectionId,conn)
      })
      peer.on('open',()=>{
        if(s!==this.session)return
        if(s.host){s.status='Online room • Share the code with friends.';this.display(s)}
        else if(!s.connected){
          try{
            const conn=peer.connect(s.key,{serialization:'json',reliable:true})
            if(conn)this.link(s,'host',conn)
            else offline()
          }catch{offline()}
        }
      })
    }catch{offline()}
  }

  link(s,id,conn){
    const link={id,conn,route:conn?'WebRTC':'Local tab',last:performance.now(),send:data=>{
      if(conn){
        if(!conn.open||data.type==='frame'&&conn.dataChannel?.bufferedAmount>24000)return
        try{conn.send(data)}catch{}
      }else s.channel.postMessage({from:s.id,to:id,body:data})
    }}
    s.links.set(id,link)
    const hello=()=>{if(!s.host)link.send({type:'hello',driver:s.me})}
    if(conn){
      conn.on('open',()=>{
        hello()
        this.measure(s,link)
      })
      conn.on('data',data=>this.receive(s,link,data))
      conn.on('close',()=>this.drop(s,link))
      conn.on('error',()=>this.drop(s,link))
    }else hello()
  }

  async measure(s,link){
    if(!link.conn?.open||link.checking)return
    link.checking=true
    const route=await checkRoute(link)
    link.checking=false
    if(this.session!==s||s.links.get(link.id)!==link)return
    if(route!==link.route){
      link.route=route
      this.display(s)
    }
  }

  routeFor(index){
    const s=this.session
    if(!s)return ''
    if(s.hosted)return 'HTTPS'
    const link=s.host?[...s.links.values()].find(l=>l.index===index):s.links.get('host')
    return link?.route||''
  }

  receive(s,link,msg){
    if(!msg||s!==this.session||s.links.get(link.id)!==link)return
    link.last=performance.now()
    if(msg.type==='bye')return this.drop(s,link,refused[msg.reason])
    if(s.host){
      if(msg.type==='hello'&&!link.driver){
        if(s.sim||s.drivers.length>=10){
          link.send({type:'bye',reason:s.sim?'racing':'full'})
          this.drop(s,link)
          return
        }
        link.driver=driver(msg.driver)
        this.roster(s)
      }else if(s.sim&&link.driver&&msg.type==='crew'&&msg.epoch===s.sim.epoch&&
          Number.isSafeInteger(msg.id)&&msg.id>(link.command||0)&&typeof msg.active==='boolean'){
        link.command=msg.id
        // A repeated click while waiting for a snapshot must not cancel the
        // deployment. Never accept a seat index or HP delta from the client.
        if(s.sim.services[link.index].active!==msg.active){
          const reason=toggleService(s.sim,link.index)
          if(reason)link.send({type:'denied',epoch:s.sim.epoch})
          else s.sendIn=0
        }
      }else if(s.sim&&link.driver&&msg.type==='keys'&&Number.isInteger(msg.mask)){
        if(validKit(msg.kit))link.driver.kit=msg.kit
        s.keys[link.index]=msg.mask&2047
        const a=msg.analog
        s.pedals[link.index]=a&&[a.steer,a.gas,a.brake].every(Number.isFinite)?
          {steer:clamp(a.steer,-1,1),gas:clamp(a.gas,0,1),brake:clamp(a.brake,0,1)}:null
        if(s.probe&&msg.epoch===s.sim.epoch){
          if(Number.isSafeInteger(msg.sample)&&msg.sample>0)link.sample=msg.sample
          if(validReport(msg.report))link.report=msg.report
        }
        if(msg.epoch===s.sim.epoch&&Number.isSafeInteger(msg.input)&&msg.input>0)link.seqInput=msg.input
        link.inputAt=link.last
      }
    }else if(msg.type==='room'&&(!s.sim||msg.go&&msg.rematch)&&Array.isArray(msg.drivers)&&msg.drivers.length<=10&&
        Number.isInteger(msg.index)&&msg.index>0&&msg.index<msg.drivers.length){
      if(msg.royale===true&&(!Number.isInteger(msg.seed)||msg.seed<0||msg.seed>4294967295))return
      s.royale=msg.royale===true
      s.damaged=msg.damaged===true
      s.series=classId(msg.series);s.beach=msg.beach===true;s.night=!s.beach&&msg.night===true
      s.seed=msg.seed>>>0
      s.connected=true
      s.drivers=msg.drivers.map(driver)
      s.index=msg.index
      s.status=s.hosted?'Connected online':link.conn?'Connected online':'Connected in this browser'
      if(msg.go)this.begin(s)
      else this.display(s)
    }else if(s.sim&&msg.type==='denied'&&msg.epoch===s.sim.epoch){
      this.notice('42 unavailable · Check armor and cooldown')
    }else if(!s.host&&s.sim&&msg.type==='frame'&&msg.epoch===s.sim.epoch&&!!msg.royale===s.royale&&valid(msg)&&msg.data.length===s.sim.list.length){
      const prev=s.frames.at(-1)
      if(!prev||msg.t>prev.t){
        s.frames.push(msg)
        if(s.frames.length>12)s.frames.shift()
      }
    }
  }

  roster(s,go=false){
    const guests=[...s.links.values()].filter(l=>l.driver)
    s.me.kit=equipment(this.kit42())
    s.drivers=[s.me,...guests.map(l=>l.driver)]
    guests.forEach((l,i)=>{
      l.index=i+1
      l.send({type:'room',beach:s.beach,night:s.night,series:s.series,damaged:s.damaged,drivers:s.drivers,index:l.index,go,rematch:go&&!!s.sim,royale:s.royale,seed:s.seed})
    })
    if(!go)this.display(s)
  }

  display(s){
    if(s.sim||s!==this.session||!$('drivers'))return
    const route=s.host?'':this.routeFor(0)
    $('netStatus').textContent=s.status+(s.connected&&route?' · '+route:'')
    if(s.host){
      for(const id of ['roomRace','roomRoyale']){
        const active=s.royale===(id==='roomRoyale'),b=$(id)
        b.setAttribute('aria-pressed',String(active))
        b.style.borderColor=active?'#ff8c42':''
        b.style.color=active?'#ffae68':''
        b.style.background=active?'#4d2b1c':''
      }
    }else $('roomMode').textContent=s.connected?(s.royale?'Battle royale':'Standard race'):''
    if(s.host&&$('roomArmor')){
      $('roomArmor').setAttribute('aria-pressed',String(s.damaged))
      $('roomArmor').querySelector('span').textContent=s.damaged?'On · 64 armor':'Off · 100 armor'
    }
    const bots=10-s.drivers.length
    $('modeHelp').textContent=!s.host&&!s.connected?'':s.royale?
      'One life. Last place is eliminated each time the leader clears a kilometre. '+
       (bots?bots+' AI rival'+(bots===1?'':'s')+' fill'+(bots===1?'s':'')+' the grid.':'All ten seats are filled.'):
      'Three lives. Race your friends to the 12 km finish.'
    if(s.host||s.connected)$('modeHelp').textContent+=s.damaged?
      ' Everyone starts with 64 armor. Deploy 42 after GO.':' Everyone starts fully armored with 42 on standby.'
    $('drivers').innerHTML=`<h4>${s.beach?'Breaker Beach':s.night?'Night Dunes':'Empty Quarter'} · ${seriesNames[s.series]} • ${s.drivers.length} / 10</h4>`+
      s.drivers.map((d,i)=>`<div class="line"><span>${d.name} <small>${i===s.index?'YOU':s.host?this.routeFor(i):i===0?'HOST':''}</small></span><span style="color:color-mix(in srgb,#${grids[s.series][d.model].color.toString(16).padStart(6,'0')} 57%,white)">${grids[s.series][d.model].name}</span></div>`).join('')
    $('netHelp').textContent=(s.host?hint:'Waiting for the host to start the race.')
    if(s.host){
      $('launchRoom').disabled=s.drivers.length<2
      $('launchRoom').style.opacity=s.drivers.length<2?.62:1
      $('launchRoom').textContent=s.drivers.length<2?'Waiting for drivers':s.royale?'Start battle royale':'Start race'
    }
  }

  canReplay(){
    const s=this.session
    return !!(s?.host&&s.sim&&[...s.links.values()].some(l=>l.driver)&&
      s.sim.list.every(a=>a.bot||a.done||a.out))
  }

  replay(){
    if(!this.canReplay())return
    const s=this.session
    s.seed=crypto.getRandomValues(new Uint32Array(1))[0]
    this.roster(s,true)
    this.begin(s)
  }

  begin(s){
    // Retain room links across rounds but never interpolate the previous finish
    // into the new grid or apply a departed driver's held controls.
    if(!s.host)s.preview=steeringPreview()
    for(const l of s.links.values()){delete l.seqApplied;delete l.seqInput}
    if(this.check){
      s.probe=probe();s.departed=[]
      for(const l of s.links.values()){delete l.sample;delete l.applied;delete l.report}
    }
    s.acc=s.sendIn=0;s.lastMask=-1;s.frames=[];s.keys.fill(0);s.pedals=[]
    if(s.royale){
      // Both peers generate the same ten-slot grid. Keep its slot order,
      // per-car physics, shared survival count and seeded bot strategies.
      s.sim=royale(s.drivers[0].model,s.drivers,s.seed)
    }else s.sim=start(s.drivers)
    s.sim.series=s.series
    setStage(s.sim,s.beach)
    s.sim.night=s.night
    s.sim.epoch=s.seed
    initFleet(s.sim,s.drivers.map(d=>kit(d.kit)),s.index,s.damaged?'grid':false)
    s.lastTick=performance.now()
    if(!s.host)s.frames.push(frame(s.sim))
    this.launch(s.sim,s.index)
  }

  heartbeat(s){
    if(s!==this.session)return
    const now=performance.now()
    if(!s.host&&!s.connected&&now-s.created>(s.route==='relay'?22000:15000))return this.open(s.route==='relay'?'No relay connection. Try Auto or WebRTC.':'The host did not answer. Check the room code or try a different network.',s.code)
    if(s.host&&!s.sim&&s.status.startsWith('Connecting')&&now-s.created>9000){
      s.status='Still trying to connect online. Other tabs can join here.'
      this.display(s)
    }
    for(let l of s.links.values()){
      if(now-l.last>(s.hosted?24000:14000)||s.host&&!l.driver&&now-l.last>6000){this.drop(s,l);continue}
      if(s.host&&l.driver&&now-l.inputAt>1000){s.keys[l.index]=0;s.pedals[l.index]=null}
      if(s.host?l.driver:s.connected){
        l.send({type:'ping'})
        if(l.conn&&(!l.measured||now-l.measured>4000)){
          l.measured=now
          this.measure(s,l)
        }
      }
    }
    // The host may be viewing the results while other drivers are still racing.
    if(s.host&&s.sim&&now-s.lastTick>270){
      const elapsed=Math.min((now-s.lastTick)/1000,1)
      s.lastTick=now
      this.advance(s,0,elapsed)
    }
  }

  call42(){
    const s=this.session,sim=s?.sim
    if(!sim)return '42 unavailable'
    if(s.host){
      const reason=toggleService(sim,0)
      if(!reason)s.sendIn=0
      return reason
    }
    const p=sim.list[s.index],crew=sim.services[s.index],link=s.links.get('host')
    if(!link||p.done||p.out||p.reboot||p.hp<=0)return '42 unavailable'
    if(sim.t<0)return 'Deploy 42 after the start'
    if(!crew.active&&p.hp>=100)return 'Armor full'
    if(!crew.active&&crew.cooldown>0)return '42 recharging · '+Math.ceil(crew.cooldown)+'s'
    s.command=(s.command||0)+1
    link.send({type:'crew',id:s.command,epoch:sim.epoch,active:!crew.active})
    return ''
  }

  tick(sim,mask,dt,analog=null){
    const s=this.session
    if(!s||s.sim!==sim)return
    s.lastTick=performance.now()
    if(s.host){this.advance(s,mask,dt,analog);return}
    const fitted=equipment(this.kit42())
    const input=s.preview?.input(mask,analog,dt)
    const steer=analog?.steer||0
    const change=Math.abs(steer-(s.lastSteer||0))>.12||!!steer!==!!s.lastSteer
    if(change||mask!==s.lastMask||fitted!==s.me.kit||s.lastTick-s.sent>(analog||s.hadAnalog?32:160)){
      s.hadAnalog=!!analog
      s.lastSteer=steer
      const msg={type:'keys',mask,analog,kit:fitted,input,epoch:s.sim.epoch}
      if(s.probe)Object.assign(msg,{sample:s.probe.stamp(),epoch:s.sim.epoch,report:s.probe.report()})
      s.links.get('host')?.send(msg)
      s.me.kit=fitted
      s.lastMask=mask;s.sent=s.lastTick
    }
    const queue=s.frames, newest=queue.at(-1)
    // Interpolate positions a little behind the host, catching up after a network stall.
    // Never replay seconds of stale combat when a tab or renderer stalls.
    // Stay behind the latest sample just enough to interpolate the next one.
    const buffer=s.hosted?.115:.067
    if(newest.t-sim.t>buffer+.28)sim.t=newest.t-buffer
    const lag=newest.t-sim.t
    sim.t=clamp(sim.t+dt*clamp(1+(lag-buffer)*3,.84,1.2),queue[0].t,newest.t)
    while(queue.length>2&&queue[1].t<=sim.t)queue.shift()
    const a=queue[0],b=queue[1]||a
    const k=b===a?1:clamp((sim.t-a.t)/(b.t-a.t),0,1)
    const state=k<.5?a:b
    s.probe?.confirm(state.acks?.[s.index])
    sim.spent=state.spent
    sim.throws=Array.isArray(state.throws)?state.throws.slice(0,12).filter(row=>
      Array.isArray(row)&&row.length===4&&row.every(Number.isFinite)&&Number.isInteger(row[0])&&
      row[0]>=0&&row[0]<12&&row[1]>=0&&row[1]<=12000&&Math.abs(row[2])<256
    ).map(([id,s,x,at])=>({id,s,x,at})):[]
    if(sim.royale){
      sim.nextCut=state.nextCut
      const cut=state.lastCut
      sim.lastCut=cut?{i:cut[0],name:sim.list[cut[0]].name,s:cut[1],t:cut[2]}:null
    }
    sim.list.forEach((r,i)=>{
      applyService(sim.services[i],sim.t,state.crews[i],a.crews[i],b.crews[i],k)
      const from=a.data[i],to=b.data[i]
      // A terminal snapshot has the exact finish or elimination position.
      const terminal=state.data[i][doneIndex]||state.data[i][outIndex]
      fieldsFor(sim).forEach((f,j)=>{
        const v=j<10&&!terminal?from[j]+(to[j]-from[j])*k:state.data[i][j]
        r[f]=f==='bot'||f==='cut'?!!v:v*.001
      })
    })
    const driver=sim.list[s.index]
    s.preview?.update(driver,sim.t,state.applied?.[s.index],dt,softness(driver))
    if(sim.royale&&sim.list[0].field)sim.list[0].field.alive=sim.list.reduce((n,r)=>n+Number(!r.out),0)
  }

  advance(s,mask,dt,analog=null){
    s.pedals[0]=analog
    s.keys[0]=mask
    s.acc+=Math.min(dt,1)
    if(s.acc>=1/120)for(const l of s.links.values())if(l.driver){
      l.seqApplied=l.seqInput
      if(s.probe)l.applied=l.sample
    }
    while(s.acc>=1/120){step(s.sim,s.keys,1/120,s.pedals);updateFleet(s.sim,1/120);s.acc-=1/120}
    s.sendIn-=dt
    if(s.sendIn<=0){
      s.sendIn=Math.max(0,s.sendIn+.04)
      const data=frame(s.sim)
      data.applied={}
      for(const l of s.links.values())if(l.driver&&l.seqApplied)data.applied[l.index]=l.seqApplied
      if(s.probe){
        data.acks={}
        for(const l of s.links.values())if(l.driver&&l.applied)data.acks[l.index]=l.applied
      }
      for(let l of s.links.values())if(l.driver)l.send(data)
    }
  }

  drop(s,l,reason){
    if(s!==this.session||s.links.get(l.id)!==l)return
    s.links.delete(l.id)
    if(l.conn)setTimeout(()=>l.conn.close(),160)
    if(!s.host){
      if(s.sim){
        if(!s.sim.list[s.index].done&&!s.sim.list[s.index].out)this.quit(reason||'Connection to host lost.')
        else this.close()
      }else this.open(reason||'Could not reach the host. Check the code and try again.',s.code)
    }else if(l.driver){
      if(!s.sim)this.roster(s)
      else{
        if(s.probe&&l.report?.length)s.departed.push({name:l.driver.name,rows:l.report})
        s.sim.list[l.index].bot=true
        this.notice(l.driver.name+' left. Autopilot engaged.')
      }
    }
  }

  close(){
    const s=this.session
    if(!s)return
    this.session=null
    clearInterval(s.timer)
    clearTimeout(s.dial)
    for(let l of s.links.values())l.send({type:'bye',reason:'left'})
    s.stop?.()
    s.channel?.close()
    if(s.peer)setTimeout(()=>s.peer.destroy(),160)
  }
}
