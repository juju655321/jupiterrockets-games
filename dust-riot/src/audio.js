import {dustStorm} from './storm.js'
import {weapon} from './weapons.js'
import {objects} from './physics.js'
// Synthesized mechanical sounds only. The soundtrack has its own transport.
const limit = (x, hi = 1) => Math.max(0, Math.min(hi, x))
const approach = (param, value, t, lag = .045) => param.setTargetAtTime(value, t, lag)
const gears = [15, 25, 35, 46, 56, 78]
const tuning = [1, 1.12, .83, 1.06, 1.18]

export class Motor {
  constructor() {
    this.muted = false
    this.running = false
    this.previous = []
    this.gear = 0
    this.nextShift = 0
    this.time = -Infinity
  }
  resume() {
    if (!this.ctx) {
      const AC = globalThis.AudioContext || globalThis.webkitAudioContext
      if (!AC) return
      try {
        this.ctx = new AC({latencyHint: 'interactive'})
        this.setup()
      } catch {
        this.ctx?.close()
        this.bus = null
        this.ctx = null
        return
      }
    }
    this.ctx.resume().catch(() => {})
    this.running = true
    this.setMuted(this.muted)
  }
  setMuted(value) {
    this.muted = !!value
    if (this.bus) approach(this.bus.gain, this.muted || !this.running ? 0 : .64, this.ctx.currentTime, .012)
  }
  stop() {
    this.running = false
    this.setMuted(this.muted)
    this.previous = []
    this.time = -Infinity
    this.nextShift = 0
    this.gear = 0
  }
  setup() {
    const ac = this.ctx
    const out = ac.createDynamicsCompressor()
    out.threshold.value = -15
    out.knee.value = 9
    out.ratio.value = 6
    out.attack.value = .003
    out.release.value = .13
    this.bus = ac.createGain()
    this.bus.gain.value = 0
    this.bus.connect(out).connect(ac.destination)

    const buffer = (n, fill) => {
      const b = ac.createBuffer(1, n, ac.sampleRate)
      const data = b.getChannelData(0)
      for (let i=0; i<n; i++) data[i] = fill(i/n)
      return b
    }
    this.noise = buffer(2 * ac.sampleRate, () => 2*Math.random()-1)
    // Eight engine cycles at 3000 rpm, with alternating cylinder pressures and
    // ignition offsets. Keeping the timing variations in the loop prevents clicks.
    const timing = [.006, -.013, .082, -.025, -.035, .052, .013, -.043]
    const pressure = [1, .75, .94, .69, .91, .81, .84, .74]
    const engine = buffer(Math.round(ac.sampleRate*.32), x => {
      let z = 0
      const slot = Math.floor(x*32)
      for (let k=slot-2; k<=slot+1; k++) {
        const i = (k+32)%32
        const a = x*32-k-timing[i%8]-.012*Math.sin(i*3.53429174)
        if (a>0) z += pressure[i%8]*(Math.sin(a*5.8)*Math.exp(-2.75*a)
          + .28*Math.sin(a*19)*Math.exp(-4*a)
          + .15*Math.sin(a*38)*Math.exp(-7*a))
      }
      return Math.tanh(2.65*(z-.125))
    })
    const voice = (buf, type, cutoff, q = .7) => {
      const src = ac.createBufferSource(), filter = ac.createBiquadFilter()
      const amp = ac.createGain(), pan = ac.createStereoPanner()
      amp.gain.value = 0
      src.buffer = buf
      src.loop = true
      filter.type = type
      filter.frequency.value = cutoff
      filter.Q.value = q
      src.connect(filter).connect(amp).connect(pan).connect(this.bus)
      src.start(0, Math.random()*buf.duration)
      return {rate:src.playbackRate, cutoff:filter.frequency, gain:amp.gain, pan:pan.pan}
    }
    this.engine = voice(engine,'lowpass',500)
    this.exhaust = voice(engine,'bandpass',145,1.2)
    this.intake = voice(this.noise,'bandpass',600,.75)
    this.road = voice(this.noise,'bandpass',1800,.58)
    this.wind = voice(this.noise,'lowpass',480)
    this.jet = voice(this.noise,'bandpass',1150,1.8)
    this.rival = voice(engine,'lowpass',600)
  }
  // One-shot envelope, either a filtered transient or a falling pitch.
  fx(kind, start, end, level, seconds, pan = 0, delay = 0) {
    if (!this.running || this.muted) return
    const ac = this.ctx, t = ac.currentTime+delay
    const noise = kind==='bandpass' || kind==='lowpass'
    const src = noise ? ac.createBufferSource() : ac.createOscillator()
    const filter = noise ? ac.createBiquadFilter() : src
    if (noise) {
      src.buffer = this.noise
      filter.Q.value = .95
      src.connect(filter)
    }
    filter.type = kind
    filter.frequency.setValueAtTime(start,t)
    filter.frequency.exponentialRampToValueAtTime(end,t+seconds)
    const gain = ac.createGain(), stereo = ac.createStereoPanner()
    stereo.pan.value = Math.max(-1,Math.min(1,pan))
    gain.gain.setValueAtTime(0,t)
    gain.gain.linearRampToValueAtTime(level,t+.005)
    gain.gain.exponentialRampToValueAtTime(.0001,t+seconds)
    filter.connect(gain).connect(stereo).connect(this.bus)
    if (noise) src.start(t, Math.random())
    else src.start(t)
    src.stop(t+seconds+.01)
  }
  explosion(distance,pan,big) {
    const power=(big?1:.73)/(1+distance*.028)
    this.fx('lowpass',5800,154,1.36*power,.63,pan)
    this.fx('sine',126,27,.74*power,.94,pan,.013)
    this.fx('lowpass',740,67,1.61*power,1.97,pan,.062)
    this.fx('bandpass',4400,480,.57*power,1.11,-pan*.65,.159)
    this.fx('lowpass',1700,132,.63*power,1.76,pan,.32)
  }
  update(p,sim,dt) {
    if (!this.running || !p || !this.ctx) return
    const t = this.ctx.currentTime
    if (sim.t < this.time-.25 || !Number.isFinite(this.time)) {
      this.previous = []
      this.time = sim.t-.01
      this.gear = gears.filter(v=>p.v>v).length
      this.nextShift = t+.2
    }
    if (!sim.test && this.time<0 && Math.floor(sim.t)>Math.floor(this.time)) {
      const go = sim.t>=0
      this.fx('triangle',go?1260:810,go?1310:790,.29,go ? .59 : .26)
      this.fx('sine',go?123:89,50,.2,.22)
    }
    this.time = sim.t
    const old = this.previous[p.i]
    const accel = (p.v-(old?.v??p.v))/Math.max(.004,dt)
    const speed = limit(p.v/63)
    const airborne = p.air>.08
    const load = limit(.12 + speed*.53 + accel*.039 + p.boost*.32)
    if (t>this.nextShift && !airborne) {
      const dir = this.gear<gears.length-1 && p.v>gears[this.gear] ? 1 :
        this.gear>0 && p.v<gears[this.gear-1]-3 ? -1 : 0
      if (dir) {
        this.gear+=dir
        this.nextShift=t+.34
        this.fx('lowpass',720,180,.46,.16)
        this.fx('sine',114,58,.11,.11)
      }
    }
    const shifting = t<this.nextShift-.22
    const rpm = Math.min(7500,1000+limit(p.v/gears[this.gear],1.1)*5390
      + Math.sin(t*26)*34 + Math.sin(t*12)*53 + 370*load + (airborne?650:0)
      + (sim.t<0?Math.max(0,Math.sin(sim.t*5))*910:0))
    const rate = rpm/3000*tuning[p.model]
    const body = p.reboot>0 ? .13 : shifting ? .37 : 1
    approach(this.engine.rate,rate,t,.066)
    approach(this.engine.gain,body*(.098+.092*load),t)
    approach(this.engine.cutoff,380+load*1040+speed*260,t)
    approach(this.exhaust.rate,rate*.503,t,.061)
    approach(this.exhaust.cutoff,72+rate*47,t)
    approach(this.exhaust.gain,body*(.085+.117*load),t)
    approach(this.intake.gain,body*(.04+.106*load),t)
    approach(this.intake.cutoff,270+rate*458,t)
    const slip = limit(Math.abs(p.vx-Math.sin(p.yaw)*p.v)/11+.24*Math.abs(p.steer))
    approach(this.road.gain,airborne?0:(.087*speed+slip*.14),t,.028)
    approach(this.road.cutoff,590+speed*1020+slip*1090,t)
    approach(this.road.pan,-p.steer*.45,t)
    const storm=dustStorm(sim),gust=storm?.wind||0
    approach(this.wind.gain,.155*speed*speed+(airborne ? .045 : 0)+.32*gust,t)
    approach(this.wind.pan,storm ? storm.direction*.47*Math.tanh(storm.age-1.7)*gust : 0,t)
    approach(this.wind.cutoff,320+speed*480+gust*780,t)
    approach(this.jet.gain,p.boost ? .195 : 0,t)
    approach(this.jet.cutoff,p.boost?2160:390,t,.27)
    if (old) {
      if (p.flash>old.flash+.15) {
        if(p.event>=4&&p.event<=7){
          const pitch=[770,490,360,175][p.event-4]
          this.fx('triangle',pitch,pitch*2.5,.24,.28)
          this.fx('bandpass',800,3000,.20,.15)
        }else{
          this.fx('lowpass',710,80,.59,.5)
          this.fx('bandpass',1800,360,.6,.24)
        }
      }
      if (p.boost && !old.boost) {
        this.fx('bandpass',320,3400,.51,.6)
        this.fx('sine',120,38,.16,.31)
      }
      if (p.land>old.land+.045) {
        const force = limit(p.land*2)
        this.fx('sine',125,38,.34*force,.33)
        this.fx('lowpass',2400,140,.91*force,.48)
        this.fx('bandpass',4400,790,.28*force,.66,-.32,.033)
        this.fx('bandpass',3400,640,.24*force,.73,.34,.046)
      }
      if (p.hit>old.hit+.1) {
        this.fx('bandpass',3300,310,.86,.41)
        this.fx('triangle',203,37,.37,.37)
      }
      if (p.reboot>old.reboot+.2) {
        this.fx('lowpass',4200,90,.92,.95)
        this.fx('sine',95,29,.36,.79)
      }
    }
    if(sim!==this.race){this.race=sim;this.drums=0}
    while(this.drums<sim.spent.length){
      const o=objects[sim.spent[this.drums++]],d=Math.hypot(p.x-o.x,p.s-o.s)
      if(d<100)this.explosion(d,(o.x-p.x)/Math.max(4,d),false)
    }
    let nearest, distance=32
    for (const car of sim.list) {
      const prev = this.previous[car.i]
      const d = Math.hypot(car.x-p.x,car.s-p.s)
      if (car.i!==p.i && !car.out && !car.done && d<distance) { distance=d; nearest=car }
      if(car.exploded>(prev?.exploded||0)){
        const reach=Math.hypot(car.ex-p.x,car.es-p.s)
        if(reach<100)this.explosion(reach,(car.ex-p.x)/Math.max(4,reach),true)
      }
      if(car.det>(prev?.det||0)){
        const reach=Math.hypot(car.tx-p.x,car.ts-p.s)
        if(reach<100)this.explosion(reach,(car.tx-p.x)/Math.max(4,reach),true)
      }
      if(car.use>(prev?.use||0)&&d<45){
        const vol=.63/(1+d*.07)
        if(car.used===1)this.fx('lowpass',2500,110,vol,.41)
        if(car.used===2){this.fx('sawtooth',1240,41,vol*.18,.53);this.fx('bandpass',6100,130,vol,.72)}
        if(car.used===3)this.fx('bandpass',5600,980,vol,1.76)
      }
      if(car.wreck>(prev?.wreck||0)&&d<95)this.explosion(d,(car.x-p.x)/Math.max(4,d),true)
      if (prev && d<55 && !car.done) {
        const power = car.i===p.i?1:.46*(1-d/55)
        const pan = (car.x-p.x)/Math.max(4,d)
        if(car.round>prev.round&&weapon(car.model)==='rocket'){
          this.fx('sine',158,26,.63*power,.39,pan)
          this.fx('lowpass',4000,350,1.1*power,.32,pan)
          this.fx('bandpass',750,5500,.64*power,.49,pan,.035)
        }else if(car.round>prev.round){
          if(weapon(car.model)==='heavy'){
            this.fx('sine',117,32,.52*power,.21,pan)
            this.fx('lowpass',1500,580,.75*power,.16,pan)
          }
          const hand=car.round%2?1:-1,dir=pan+hand*.24,variation=.94+Math.random()*.12
          this.fx('bandpass',5630*variation,650,.94*power,.096,dir)
          this.fx('lowpass',2800*variation,190,.84*power,.29,dir,.004)
          this.fx('sine',190*variation,50,.34*power,.128,dir)
          this.fx('bandpass',820,290,.36*power,.42,-dir,.068)
          if(car===p){
            this.fx('bandpass',8100,4200,.117,.071,hand*.87,.048)
            if(!car.ammo)for(const delay of [.11,.23,.52])this.fx('bandpass',2250,660,.32,.13,.3,delay)
          }
        }
        if(car===p&&!prev.ammo&&car.ammo)this.fx('bandpass',4700,290,.4,.147,.42)
        if (car.ram>prev.ram+.45) {
          const side = car.i===p.i?car.dir*.68:pan
          this.fx('bandpass',370,3200,.42*power,.17,side)
          this.fx('triangle',142,41,.29*power,.2,side,.052)
          this.fx('bandpass',2800,340,.74*power,.24,side,.053)
        }
      }
      this.previous[car.i] = {use:car.use,exploded:car.exploded,det:car.det,round:car.round,ammo:car.ammo,wreck:car.wreck,v:car.v,boost:car.boost,flash:car.flash,land:car.land,hit:car.hit,reboot:car.reboot,shot:car.shot,ram:car.ram}
    }
    approach(this.rival.gain,nearest ? .083*(1-distance/32) : 0,t,.12)
    if (nearest) {
      approach(this.rival.pan,(nearest.x-p.x)/Math.max(4,distance),t,.1)
      const closing = (nearest.v-p.v)*Math.sign(p.s-nearest.s)
      approach(this.rival.rate,(.42+nearest.v*.034)*tuning[nearest.model]*(1+closing/320),t,.12)
    }
  }
}
