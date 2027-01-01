// Standalone repair bench. Build the sound graph on the first user gesture.
export function repairAudio(){
 let ac,master,motor,wind,air,muted=false,nextStep=0,foot=1
 function mute(flag){
  muted=!!flag
  if(master)master.gain.setTargetAtTime(muted?0:.69,ac.currentTime,.012)
 }
 function start(){
  const AC=globalThis.AudioContext||globalThis.webkitAudioContext
  if(!AC)return
  if(!ac){
   try{
    ac=new AC({latencyHint:'interactive'})
    const guard=ac.createDynamicsCompressor()
    guard.threshold.value=-13;guard.knee.value=7;guard.ratio.value=7
    guard.attack.value=.002;guard.release.value=.095
    master=ac.createGain();master.gain.value=0
    master.connect(guard).connect(ac.destination)
    const buffer=(seconds,sample)=>{
     const b=ac.createBuffer(1,Math.round(seconds*ac.sampleRate),ac.sampleRate)
     const a=b.getChannelData(0)
     for(let i=0;i<a.length;i++)a[i]=sample(i/a.length)
     return b
    }
    air=buffer(2,()=>2*Math.random()-1)
    const loop=(buf,cutoff)=>{
     const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),amp=ac.createGain()
     amp.gain.value=0;filter.frequency.value=cutoff
     src.buffer=buf;src.loop=true;src.connect(filter).connect(amp).connect(master);src.start()
     return {gain:amp.gain,rate:src.playbackRate,cut:filter.frequency}
    }
    // A cyclic firing pattern, with uneven pressure on alternate strokes.
    motor=loop(buffer(.32,x=>{
     const p=2*Math.PI*32*x+.105*Math.sin(x*16*Math.PI)
     return Math.tanh(Math.sin(p)+.6*Math.sin(.5*p)+.32*Math.sin(2*p)+.21*Math.sin(3.5*p))
    }),480)
    wind=loop(air,830)
    mute(muted)
   }catch{ac?.close().catch(()=>{});ac=master=null;return}
  }
  if(ac.state!=='running')ac.resume().catch(()=>{})
 }
 function sound(type,from,to,amp,len,pan=0,delay=0){
  if(!ac||muted||ac.state!=='running')return
  const t=ac.currentTime+delay,noise=type==='bandpass'
  const src=noise?ac.createBufferSource():ac.createOscillator()
  const tone=noise?ac.createBiquadFilter():src
  if(noise){src.buffer=air;src.connect(tone)}
  tone.type=type
  tone.frequency.setValueAtTime(from,t)
  tone.frequency.exponentialRampToValueAtTime(to,t+len)
  const vol=ac.createGain(),stereo=ac.createStereoPanner()
  stereo.pan.value=pan
  vol.gain.setValueAtTime(0,t)
  vol.gain.linearRampToValueAtTime(amp,t+.002)
  vol.gain.exponentialRampToValueAtTime(.0001,t+len)
  tone.connect(vol).connect(stereo).connect(master)
  if(noise)src.start(t,Math.random())
  else src.start(t)
  src.stop(t+len+.005)
 }
 function update(speed=0,walking=0){
  if(!ac||ac.state!=='running')return
  const t=ac.currentTime,v=Math.min(1,Math.abs(speed)/54)
  const rate=.54+1.29*v+.014*Math.sin(21*t)+.009*Math.sin(13*t)
  motor.rate.setTargetAtTime(rate,t,.06)
  motor.cut.setTargetAtTime(205+v*610,t,.08)
  motor.gain.setTargetAtTime(.069+.066*v,t,.05)
  wind.cut.setTargetAtTime(460+v*1250,t,.12)
  wind.gain.setTargetAtTime(.019+.245*v,t,.1)
  if(walking>.025&&t>=nextStep){
   nextStep=t+.28-.12*walking;foot*=-1
   const p=.32*foot,k=.38+.62*walking
   sound('triangle',380+42*foot,1130,.034*k,.175,p)
   sound('bandpass',1220,3300,.094*k,.136,p)
   sound('sine',413,191,.078*k,.088,p,.098)
   sound('bandpass',3800,1840,.17*k,.074,p,.098)
  }
 }
 function hammer(){
  const pitch=.95+.1*Math.random()
  sound('sine',199*pitch,66,.39,.206)
  sound('bandpass',954,260,.48,.135)
  sound('bandpass',7190,2740,.42,.081,.15)
  // Inharmonic resonances of the struck sheet and a short recoil tap.
  for(const [f,g,d,p] of [[378,.156,.325,-.12],[824,.128,.43,.18],[1397,.096,.57,-.2],[2341,.078,.34,.23],[3907,.057,.225,-.14]]){
   sound('sine',f*pitch,f*pitch*.987,g,d,p)
  }
  sound('bandpass',3900,1560,.18,.079,-.22,.045)
 }
 function success(){
  sound('sine',980,1560,.119,.105,.1)
  sound('sine',1410,2120,.1,.16,-.1,.067)
 }
 return {start,update,hammer,success,mute}
}
