(()=>{var $x=Object.create;var Sd=Object.defineProperty;var Zx=Object.getOwnPropertyDescriptor;var Jx=Object.getOwnPropertyNames;var Kx=Object.getPrototypeOf,jx=Object.prototype.hasOwnProperty;var Qx=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},cu=(n,e)=>{for(var t in e)Sd(n,t,{get:e[t],enumerable:!0})},ev=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Jx(e))!jx.call(n,r)&&r!==t&&Sd(n,r,{get:()=>e[r],enumerable:!(i=Zx(e,r))||i.enumerable});return n};var Um=(n,e,t)=>(t=n!=null?$x(Kx(n)):{},ev(e||!n||!n.__esModule?Sd(t,"default",{value:n,enumerable:!0}):t,n));var om=Qx((jE,sm)=>{"use strict";var Ne={};Ne.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};Ne.localCName=Ne.generateIdentifier();Ne.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};Ne.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};Ne.getDescription=function(n){let e=Ne.splitSections(n);return e&&e[0]};Ne.getMediaSections=function(n){let e=Ne.splitSections(n);return e.shift(),e};Ne.matchPrefix=function(n,e){return Ne.splitLines(n).filter(t=>t.indexOf(e)===0)};Ne.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};Ne.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};Ne.parseIceOptions=function(n){return n.substring(14).split(" ")};Ne.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};Ne.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};Ne.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};Ne.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};Ne.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[r,...s]=t[i].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};Ne.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(r=>{n.parameters[r]!==void 0?i.push(r+"="+n.parameters[r]):i.push(r)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};Ne.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};Ne.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};Ne.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};Ne.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};Ne.getMid=function(n){let e=Ne.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};Ne.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};Ne.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:Ne.matchPrefix(n+e,"a=fingerprint:").map(Ne.parseFingerprint)}};Ne.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};Ne.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};Ne.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?Ne.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};Ne.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};Ne.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};Ne.getCryptoParameters=function(n,e){return Ne.matchPrefix(n+e,"a=crypto:").map(Ne.parseCryptoLine)};Ne.getIceParameters=function(n,e){let t=Ne.matchPrefix(n+e,"a=ice-ufrag:")[0],i=Ne.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};Ne.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};Ne.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=Ne.splitLines(n)[0].split(" ");e.profile=i[2];for(let s=3;s<i.length;s++){let o=i[s],c=Ne.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(c){let a=Ne.parseRtpMap(c),l=Ne.matchPrefix(n,"a=fmtp:"+o+" ");switch(a.parameters=l.length?Ne.parseFmtp(l[0]):{},a.rtcpFeedback=Ne.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(Ne.parseRtcpFb),e.codecs.push(a),a.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(a.name.toUpperCase());break;default:break}}}Ne.matchPrefix(n,"a=extmap:").forEach(s=>{e.headerExtensions.push(Ne.parseExtmap(s))});let r=Ne.matchPrefix(n,"a=rtcp-fb:* ").map(Ne.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(o=>{s.rtcpFeedback.find(a=>a.type===o.type&&a.parameter===o.parameter)||s.rtcpFeedback.push(o)})}),e};Ne.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=Ne.writeRtpMap(r),t+=Ne.writeFmtp(r),t+=Ne.writeRtcpFb(r)});let i=0;return e.codecs.forEach(r=>{r.maxptime>i&&(i=r.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=Ne.writeExtmap(r)}),t};Ne.parseRtpEncodingParameters=function(n){let e=[],t=Ne.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=Ne.matchPrefix(n,"a=ssrc:").map(u=>Ne.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),o=s.length>0&&s[0].ssrc,c,a=Ne.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(d=>parseInt(d,10)));a.length>0&&a[0].length>1&&a[0][0]===o&&(c=a[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let f={ssrc:o,codecPayloadType:parseInt(u.parameters.apt,10)};o&&c&&(f.rtx={ssrc:c}),e.push(f),i&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:o,mechanism:r?"red+ulpfec":"red"},e.push(f))}}),e.length===0&&o&&e.push({ssrc:o});let l=Ne.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};Ne.parseRtcpParameters=function(n){let e={},t=Ne.matchPrefix(n,"a=ssrc:").map(s=>Ne.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=Ne.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=Ne.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};Ne.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};Ne.parseMsid=function(n){let e,t=Ne.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=Ne.matchPrefix(n,"a=ssrc:").map(r=>Ne.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};Ne.parseSctpDescription=function(n){let e=Ne.parseMLine(n),t=Ne.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let r=Ne.matchPrefix(n,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let s=Ne.matchPrefix(n,"a=sctpmap:");if(s.length>0){let o=s[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};Ne.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};Ne.generateSessionId=function(){return Math.random().toString().substr(2,22)};Ne.writeSessionBoilerplate=function(n,e,t){let i,r=e!==void 0?e:2;return n?i=n:i=Ne.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};Ne.getDirection=function(n,e){let t=Ne.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?Ne.getDirection(e):"sendrecv"};Ne.getKind=function(n){return Ne.splitLines(n)[0].split(" ")[0].substring(2)};Ne.isRejected=function(n){return n.split(" ",2)[1]==="0"};Ne.parseMLine=function(n){let t=Ne.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};Ne.parseOLine=function(n){let t=Ne.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};Ne.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=Ne.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof sm=="object"&&(sm.exports=Ne)});var Ir=[{id:"speed",name:"High-speed servos",part:"01",at:24,base:1,boost:1.3,detail:"Crawl and swing 30% faster"},{id:"recharge",name:"Spare cell",part:"02",at:60,base:15,boost:10,detail:"Recharge in 10 seconds instead of 15"},{id:"armor",name:"Power wrist",part:"03",at:108,base:4,boost:6,detail:"Restore up to 6 armor per strike, up from 4"}],Fm="dust-riot-42-modules-v1";function Nm(n){let e=0,t=new Set,i=!0;try{n??=globalThis.localStorage;let o=JSON.parse(n.getItem(Fm)||"{}");Number.isSafeInteger(o?.restored)&&o.restored>0&&(e=o.restored),Array.isArray(o?.off)&&(t=new Set(Ir.filter(c=>c.at<=e&&o.off.includes(c.id)).map(c=>c.id)))}catch{i=!1}function r(){try{n.setItem(Fm,JSON.stringify({restored:e,off:[...t]})),i=!0}catch{i=!1}}let s=o=>e>=o.at&&!t.has(o.id);return{get restored(){return e},get persistent(){return i},get next(){return Ir.find(o=>e<o.at)},config(){return Object.fromEntries(Ir.map(o=>[o.id,s(o)?o.boost:o.base]))},active:s,toggle(o){let c=Ir.find(a=>a.id===o);return!c||e<c.at?!1:(s(c)?t.add(o):t.delete(o),r(),!0)},credit(o){if(!Number.isSafeInteger(o)||o<=0)return[];let c=e;return e=Math.min(Number.MAX_SAFE_INTEGER,e+o),r(),Ir.filter(a=>c<a.at&&a.at<=e)}}}function Om(n,e,t,i){let{restored:r,next:s}=n,o=s?s.at-r:0,c=s?o+" more to unlock "+s.name:"All three upgrades unlocked";t(`<div id="botGarage">
  <h3><em></em>42\u2019s workshop</h3>
  <div class="workProgress"><strong>${r}</strong><span>Armor restored<br><small>${c}</small></span></div>
  <div class="unlockTrack"><div style="width:${Math.min(100,100*r/108)}%"></div></div>
  <p>42 earns one point per armor restored. New parts fit automatically for the next race. Tap any unlocked part to switch it on or off.</p>
  ${Ir.map(a=>`<button id="fit42-${a.id}" class="module42" ${r<a.at?"disabled":'aria-pressed="'+n.active(a)+'"'}>
   <i>${a.part}</i><span>${a.name}<small>${a.detail}</small></span>
   <b>${r<a.at?a.at+" pts":n.active(a)?"Fitted":"Fit"}</b>
  </button>`).join("")}
  <p id="botSave">${n.persistent?"Saved in this browser":"Session only \xB7 Browser storage unavailable"}</p>
  <button id="back42" class="big primary">Back to race</button></div>`,i);for(let a of Ir){let l=e("fit42-"+a.id);l.onclick=()=>{n.toggle(a.id)&&(l.setAttribute("aria-pressed",String(n.active(a))),l.querySelector("b").textContent=n.active(a)?"Fitted":"Fit",n.persistent||(e("botSave").textContent="Session only \xB7 Browser storage unavailable"))}}e("back42").onclick=i,e(Ir.some(a=>a.at<=r)?"fit42-speed":"back42").focus()}var tv=[32,36,32],nv=[[0,1,2],[1,0,2],[2,1,0]],uu=.127,Bm=.276,iv=.62+uu,rv=.24,zm=.52,Vm=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Gm=()=>({active:!1,elapsed:0,cooldown:0,hits:0,hit:0,panel:0,from:-1,travel:0,returnAt:0,last:-1/0}),Hm=n=>n.done||n.out||n.reboot||n.wreck||!n.lives||n.hp<=0;function Wm(n,{speed:e=1,armor:t=4,recharge:i=15}={}){n.list[0].hp=64,n.service={...Gm(),total:0,earned:[],clock:n.t,damage:[24,8,4],speed:e,armor:t,recharge:i}}function Xm(n){return n.indexOf(Math.max(...n))}function kc(n,e,t=0){let i=n.damage,r=100-e-i[0]-i[1]-i[2];if(r>0)for(let s of nv[t<-.4?0:t>.4?2:1]){let o=Math.min(r,tv[s]-i[s]);if(i[s]+=o,r-=o,!r)break}else for(;r<0;){let s=Xm(i),o=Math.min(-r,i[s]);if(!o)break;i[s]-=o,r+=o}}function lu(n){n.active=!1,n.hit=0,n.cooldown=n.hits?n.recharge:5}function qm(n,e){n.from=n.active?n.panel:-1,n.active=!0,n.panel=Xm(n.damage),n.depart=e,n.walk=n.from<0||Math.abs(n.from-n.panel)===2?1.52:1.06,n.travel=0,n.next=e+n.walk+rv+uu}function Ym(n){let e=n.service,t=n.list[0];if(!e||Hm(t))return"42 unavailable";if(n.t<0)return"Deploy 42 after the start";if(kc(e,t.hp),e.active)lu(e);else{if(t.hp>=100)return"Armor full";if(e.cooldown>0)return"42 recharging \xB7 "+Math.ceil(e.cooldown)+"s";Object.assign(e,Gm()),qm(e,0)}return""}function $m(n,e){let t=n.service;if(!t)return;t.clock=n.t;let i=n.list[0];if(kc(t,i.hp),n.t<0)return;if(!t.active){t.cooldown=Math.max(0,t.cooldown-e),t.cooldown<1e-8&&(t.cooldown=0);return}if(Hm(i)){lu(t);return}t.elapsed+=e;let r=t.elapsed*t.speed;if(!t.returnAt&&i.hp>=100){lu(t);return}if(t.travel=Math.min(1,(r-t.depart)/t.walk),!t.returnAt){if(!t.damage[t.panel])t.next=Math.max(t.next,r+uu),t.travel===1&&r-t.last>=zm&&qm(t,r);else if(r>=t.next){let o=Math.min(t.armor,t.damage[t.panel]);t.damage[t.panel]-=o,i.hp+=o,t.total+=o,t.hits++,t.last=t.next,t.next+=iv,(i.hp===100||t.hits===9)&&(t.returnAt=(t.last+zm)/t.speed)}}let s=r-t.last;t.hit=s<Bm?1-Vm(s/Bm):t.returnAt||!t.damage[t.panel]?0:.88*Vm(1-(t.next-r)/uu),t.returnAt&&t.elapsed>=t.returnAt&&lu(t)}function Zm(n){let e,t,i,r,s,o=!1,c=0,a=1;function l(T){o=!!T,t&&!n&&t.gain.setTargetAtTime(o?0:.69,e.currentTime,.012)}function u(){!n||!n.bus||(e=n.ctx,t=n.bus,s=n.noise)}function f(){if(n){u();return}let T=globalThis.AudioContext||globalThis.webkitAudioContext;if(T){if(!e)try{e=new T({latencyHint:"interactive"});let m=e.createDynamicsCompressor();m.threshold.value=-13,m.knee.value=7,m.ratio.value=7,m.attack.value=.002,m.release.value=.095,t=e.createGain(),t.gain.value=0,t.connect(m).connect(e.destination);let v=(w,A)=>{let S=e.createBuffer(1,Math.round(w*e.sampleRate),e.sampleRate),b=S.getChannelData(0);for(let C=0;C<b.length;C++)b[C]=A(C/b.length);return S};s=v(2,()=>2*Math.random()-1);let _=(w,A)=>{let S=e.createBufferSource(),b=e.createBiquadFilter(),C=e.createGain();return C.gain.value=0,b.frequency.value=A,S.buffer=w,S.loop=!0,S.connect(b).connect(C).connect(t),S.start(),{gain:C.gain,rate:S.playbackRate,cut:b.frequency}};i=_(v(.32,w=>{let A=2*Math.PI*32*w+.105*Math.sin(w*16*Math.PI);return Math.tanh(Math.sin(A)+.6*Math.sin(.5*A)+.32*Math.sin(2*A)+.21*Math.sin(3.5*A))}),480),r=_(s,830),l(o)}catch{e?.close().catch(()=>{}),e=t=null;return}e.state!=="running"&&e.resume().catch(()=>{})}}function d(T,m,v,_,w,A=0,S=0){if(!e||o||e.state!=="running")return;let b=e.currentTime+S,C=T==="bandpass",P=C?e.createBufferSource():e.createOscillator(),E=C?e.createBiquadFilter():P;C&&(P.buffer=s,P.connect(E)),E.type=T,E.frequency.setValueAtTime(m,b),E.frequency.exponentialRampToValueAtTime(v,b+w);let R=e.createGain(),L=e.createStereoPanner();L.pan.value=A,R.gain.setValueAtTime(0,b),R.gain.linearRampToValueAtTime(_,b+.002),R.gain.exponentialRampToValueAtTime(1e-4,b+w),E.connect(R).connect(L).connect(t),C?P.start(b,Math.random()):P.start(b),P.stop(b+w+.005)}function p(T,m,v,_,w=0,A=0,S=.084){if(!e||o||e.state!=="running")return;let b=e.currentTime+A,C=.965+Math.random()*.07,P=e.createGain(),E=e.createStereoPanner();P.connect(E).connect(t),E.pan.value=w,P.gain.setValueAtTime(1e-4,b),P.gain.linearRampToValueAtTime(S,b+.014),P.gain.exponentialRampToValueAtTime(S*.44,b+_*.68),P.gain.exponentialRampToValueAtTime(1e-4,b+_);for(let R of[1,2.06]){let L=e.createOscillator(),O=e.createGain();O.gain.value=R===1?1:.19,L.type=R===1?"sine":"triangle";let G=L.frequency;G.setValueAtTime(T*R*C,b),G.exponentialRampToValueAtTime(m*R*C,b+.38*_),G.exponentialRampToValueAtTime(v*R*C,b+_),L.connect(O).connect(P),L.start(b),L.stop(b+_+.01)}}function g(T){T==="out"?(d("bandpass",2200,420,.45,.13),p(490,1520,1190,.19,-.14,.042),p(1270,813,1880,.24,.15,.23)):T==="home"?p(1520,760,280,.35,.2):p(570,1040,640,.12,-.22,0,.054)}function y(T=0,m=0){if(!e||e.state!=="running")return;let v=e.currentTime,_=Math.min(1,Math.abs(T)/54);if(!n){let w=.54+1.29*_+.014*Math.sin(21*v)+.009*Math.sin(13*v);i.rate.setTargetAtTime(w,v,.06),i.cut.setTargetAtTime(205+_*610,v,.08),i.gain.setTargetAtTime(.069+.066*_,v,.05),r.cut.setTargetAtTime(460+_*1250,v,.12),r.gain.setTargetAtTime(.019+.245*_,v,.1)}if(m>.025&&v>=c){c=v+.28-.12*m,a*=-1;let w=.32*a,A=.38+.62*m;a>0&&p(620,920+Math.random()*440,490,.142,w,.014,.031*A),d("triangle",380+42*a,1130,.034*A,.175,w),d("bandpass",1220,3300,.094*A,.136,w),d("sine",413,191,.078*A,.088,w,.098),d("bandpass",3800,1840,.17*A,.074,w,.098)}}function x(){let T=.95+.1*Math.random();d("sine",157*T,47,.56,.174),d("bandpass",954,260,.48,.135),d("bandpass",2580,1080,.18,.068,.15);for(let[m,v,_,w]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])d("sine",m*T,m*T*.987,v,_,w);d("bandpass",3900,1560,.094,.079,-.22,.045),p(340,665,420,.1,.16,.073,.037)}function h(T){u();let m=(T-1)*.54;d("bandpass",4600,420,.51,.29,m),d("sawtooth",166,48,.078,.19,m,.024);for(let[v,_]of[[1733,.012],[1170,.062],[687,.12],[859,.223]])d("sine",v,v*.82,.063,.23,m,_),d("bandpass",v*2,v,.21,.09,m,_)}function M(){p(890,1320,880,.112,-.17,.08),p(1080,1980,1680,.218,.15,.19)}return{start:f,update:y,hammer:x,success:M,mute:l,call:g,shear:h}}function Jm(n,e,t,i,r){let s=Zm(t),o=["Left intake","Nose plate","Right intake"],c=o.map((w,A)=>n("zone"+A)),a=null,l=n("fieldControls"),u=n("call42"),f=n("serviceKey"),d=n("touchRace"),p=new Map,g=()=>!!globalThis.matchMedia?.("(pointer: coarse)").matches&&!e.g,y=w=>{let A=p.get(w);p.delete(w),A&&![...p.values()].includes(A)&&A.classList.remove("held")},x=()=>{for(let w of p.keys())y(w)};for(let w of d.querySelectorAll("button"))w.onpointerdown=A=>{l.hidden||d.hidden||(A.preventDefault(),w.setPointerCapture?.(A.pointerId),w.classList.add("held"),p.set(A.pointerId,w))},w.onlostpointercapture=w.onpointerup=w.onpointercancel=A=>y(A.pointerId),w.oncontextmenu=A=>A.preventDefault();function h(){x(),l.hidden=!0,d.hidden=!0}function M(){if(l.hidden||d.hidden)return 0;let w=0;for(let A of p.values())w|=Number(A.dataset.drive);return w&2?w:w|1}function T(w){if(!w?.service)return;let A=Ym(w);if(A){i(A);return}s.start(),s.call(w.service.active?"out":"home"),u.blur()}function m(w,A){let S=w.service;if(!S)return;let{hits:b,panel:C,active:P,total:E}=S;if($m(w,A),a&&a.owner===S)for(let R=0;R<3;R++)a[R]<24&&S.damage[R]>=24&&!w.list[0].out&&(s.shear(R),i(o[R]+" \xB7 Armor torn off")),a[R]=S.damage[R];else a={owner:S,0:S.damage[0],1:S.damage[1],2:S.damage[2]};if(S.total>E){let R=r.credit(S.total-E);for(let L of R)S.earned.push(L.name),i(L.name+" unlocked \xB7 Fitted next race")}!P||w.list[0].out||w.list[0].done||(S.hits>b&&(s.hammer(),!S.damage[C]&&!S.returnAt&&s.call("move")),S.panel!==C&&s.call("move"),S.active||s.success())}let v=(w,A)=>{w.textContent!==A&&(w.textContent=A)};function _(w,A){let S=w.service,b=w.list[0];if(!S||b.out||b.done){l.hidden||h();return}let C=g();if(A&&!C){h();return}S.active&&s.update(b.v,S.travel<1?1:0),l.hidden=!1,l.classList.toggle("touch",C),!C&&!d.hidden&&x(),d.hidden=!C,f.hidden=C,v(f,e.g?e.name("crew"):"G");let P=w.t<0||S.cooldown>0||b.hp===100,E=S.active?"working":P?"waiting":"ready";u.dataset.state!==E&&(u.dataset.state=E);let R=S.active?"Recall 42":w.t<0?"42 on standby":S.cooldown?"42 \xB7 "+Math.ceil(S.cooldown)+"s":b.hp===100?"Armor full":"Deploy 42",L=S.active?S.panel:S.damage.indexOf(Math.max(...S.damage)),O=["LEFT","NOSE","RIGHT"][L],G=S.active?S.hits+" / 9  \xB7  "+b.hp+" ARMOR":b.hp+" / 100 ARMOR",H=b.hp===100?"":S.active?" \xB7 "+O:S.damage[L]>=24?" \xB7 "+O+" LOST":"";for(let ne=0;ne<3;ne++){let he=c[ne],ce=S.damage[ne],re=ne===1?36:32;he.classList.toggle("target",S.active&&L===ne),he.dataset.loss!==String(ce)&&(he.dataset.loss=String(ce),he.style.setProperty("--left",String(Math.max(.08,1-ce/re))),he.style.setProperty("--condition",ce>=24?"#ff4926":ce>=8?"#ffb745":ce?"#ffe3a2":"#6df6d1"),he.title=o[ne]+" \xB7 "+(re-ce)+" / "+re)}v(n("serviceName"),R),v(n("serviceStatus"),G+H);let xe=S.active?S.hits/9:S.cooldown?1-S.cooldown/(S.hits?S.recharge:5):1;n("serviceBar").style.transform="scaleX("+xe+")"}return{hide:h,mask:M,call:T,step:m,draw:_,coarse:g}}var sv=["twin","heavy","rocket","twin","heavy"],un=n=>sv[n]||"twin";var Ts=n=>un(n.model)==="rocket"?1:36;function ir(n){return un(n.model)==="rocket"?1:n.mgLevel>=3&&n.fury>0?3:n.mgLevel>=2?2:1}function fu(n){return un(n.model)==="rocket"?n.fury>0?2.2:3.2:ir(n)===1?1.65:1.15}var ov=[0,.108,.073,.038],av=[0,.173,.108,.05];function Km(n){let e=ir(n);n.round++,e<3&&n.ammo--,n.shot=n.ammo?(un(n.model)==="heavy"?av:ov)[e]:fu(n)}function jm(n){if(n.fury=8,n.ram=0,un(n.model)==="rocket"){n.shot=Math.min(n.shot,fu(n));return}n.mgLevel=Math.min(3,n.mgLevel+1),n.shot=0,n.ammo=Ts(n)}function Qm(n){let e=ir(n);return(un(n.model)==="heavy"?[0,11,13,15]:[0,7,9,11])[e]*(n.bot?.7:1)}var ea=["Originals","Dune Beetles","Apex","Raid"],e1=[["Riveted steel  \xB7  Twin recovery hooks","Slotted guards  \xB7  Cyan plate","Chrome armor  \xB7  Quad lamps","Twin stripes  \xB7  Alloy sliders","Rear spoiler  \xB7  Steel skid plate"],["Mirror chrome  \xB7  Blue coils","Obsidian  \xB7  Red coils","Brushed silver  \xB7  Gold coils","Copper  \xB7  Black trim","Midnight blue  \xB7  Ivory graphics"],["Champagne bronze  \xB7  Gold coils","Black carbon  \xB7  Blue coils","Polished chrome  \xB7  Red coils","Scarlet  \xB7  Gold coils","Pearl white  \xB7  Ultraviolet coils"],["Gunmetal  \xB7  Roof cargo and spare","Emerald  \xB7  Electric rally prototype","White and blue  \xB7  No. 09","Crimson  \xB7  Lightweight sprint coupe","Ice white  \xB7  Electric rally prototype"]],ta=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]],Md=n=>Number.isInteger(n)&&n>=0&&n<ea.length?n:0,Td=(n,e)=>n*5+e,cv=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function t1(n){return[n,...cv.map(([e,t,i,r,s])=>n.map((o,c)=>({...o,name:e[c],color:t[c],top:o.top+i,acc:o.acc+r,grip:o.grip+s})))]}var rr=[16735235,40959,16759809,16716581,13511935,63642],Uc=["Blaze orange","Electric blue","Rally gold","Signal red","Ultraviolet","Turbo mint"];var ci=[{name:"Stock",meters:0,absorb:0,loss:0,grip:0},{name:"Sport",meters:3e3,absorb:.25,loss:.1,grip:.04},{name:"Long travel",meters:12e3,absorb:.5,loss:.2,grip:.08}];function io(n){return n>=ci[2].meters?2:n>=ci[1].meters?1:0}function n1(n,e=n){let t="dr-suspension-v1-"+n,i;try{i=JSON.parse(localStorage.getItem(t))}catch{}let r=Number.isSafeInteger(i?.meters)&&i.meters>=0?i.meters:0,s=Number.isInteger(i?.fitted)&&i.fitted>=0&&i.fitted<=io(r)?i.fitted:io(r),o=Number.isInteger(i?.paint)&&rr[i.paint]?i.paint:e;function c(){try{localStorage.setItem(t,JSON.stringify({meters:r,fitted:s,paint:o}))}catch{}}return{get meters(){return r},get fitted(){return s},get unlocked(){return io(r)},get paint(){return o},finish(a){Number.isInteger(a)&&rr[a]&&(o=a,c())},fit(a){return!ci[a]||!Number.isInteger(a)||a>io(r)?!1:(s=a,c(),!0)},record(a){let l=io(r);r+=Number.isFinite(a)?Math.max(0,Math.floor(a)):0;let u=io(r)>l;return u&&(s=io(r)),c(),u}}}var ws=[["left","Steer left","Move the left stick left"],["right","Steer right","Move the left stick right"],["gas","Accelerate","Squeeze the right trigger"],["brake","Brake","Squeeze the left trigger"],["ramL","Ram left","Tap the left bumper"],["ramR","Ram right","Tap the right bumper"],["nitro","Nitro","Press the bottom face button"],["fire","Fire mounted weapon","Press the left face button"],["hand","Handbrake","Press the right face button"],["cam","Camera","Press the top face button"]],wd=class{constructor(){this.armed=new Set,this.active=new Set,this.passed=new Set}sample(e){for(let[t]of ws){let i=t==="left"?-e.steer:t==="right"?e.steer:e[t];i<=.08?(this.active.delete(t)&&this.passed.add(t),this.armed.add(t)):this.armed.has(t)&&i>=.46&&this.active.add(t)}}},On=n=>document.getElementById(n),na=(n,e)=>{On(n).textContent!==e&&(On(n).textContent=e)};function lv(){let n=[["brake","ramL",53,"L"],["gas","ramR",277,"R"]].map(([t,i,r,s])=>'<g transform="translate('+r+' 2)"><rect id="shape-'+t+'" class="keycap" x="8" width="54" height="26" rx="9"/><text x="35" y="18">'+s+'2</text><rect id="shape-'+i+'" class="keycap" y="30" width="70" height="22" rx="8"/><text x="35" y="46">'+s+"1</text></g>").join(""),e=[["cam",315,80],["fire",284,111],["hand",346,111],["nitro",315,142]].map(([t,i,r])=>'<circle class="keycap" id="shape-'+t+'" cx="'+i+'" cy="'+r+'" r="15"/>').join("");return'<svg id="padArt" aria-hidden="true" viewBox="0 0 400 270"><defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#526473"/><stop offset=".46" stop-color="#2d404d"/><stop offset="1" stop-color="#12232f"/></linearGradient></defs>'+n+'<path d="M96 56H304Q360 47 375 113L394 221Q398 256 366 260Q345 264 333 242L296 188H104L67 242Q55 264 34 260Q2 256 6 221L25 113Q40 47 96 56Z" fill="url(#steel)" stroke="#71899a" stroke-width="2"/><circle cx="85" cy="111" r="48" fill="#0f1d27"/><path fill="#425662" stroke="#8398a6" d="M73 75H97V99H121V123H97V147H73V123H49V99H73Z"/><circle cx="315" cy="111" r="49" fill="#0f1d27"/>'+e+'<rect class="keycap" id="shape-reset" x="157" y="111" width="32" height="12" rx="6"/><rect class="keycap" id="shape-pause" x="211" y="111" width="32" height="12" rx="6"/><text x="173" y="102" style="font-size:10px">SELECT</text><text x="227" y="102" style="font-size:10px">START</text><circle cx="141" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><circle cx="259" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><path id="shape-left" d="m99 175-10 9 10 9z"/><path id="shape-right" d="m183 175 10 9-10 9z"/><circle class="keycap" id="steerStick" cx="141" cy="184" r="24"/><circle class="keycap" id="shape-crew" cx="259" cy="184" r="24"/></svg>'}function i1({pad:n,show:e,close:t,play:i,remap:r}){let s,o,c,a=!1,l=()=>{s=new wd,o="",c="",a=!1};function u(){l(),e('<section id="padCheck"><h3><em></em>Controller check</h3><div class="device"><i></i><span id="deviceName">Looking for input</span><select aria-label="Controller" id="devices" hidden></select></div><div class="padColumns"><div>'+lv()+'<div class="pcMeters">'+[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([p,g])=>"<div>"+g+' <b id="pcVal-'+p+'"></b><div class="gauge"><i id="pcBar-'+p+'"></i></div></div>').join("")+'</div><p id="lastInput"></p></div><div id="checklist">'+ws.map(([p,g])=>'<div id="step-'+p+'"><i></i><span>'+g+'</span><b id="binding-'+p+'"></b></div>').join("")+'</div></div><div id="pcCue" role="status"><strong id="pcCount"></strong><span id="nextMove"></span></div><p>42 repair track \xB7 From the garage, press '+n.name("crew")+' to open. On the track use L1 to deploy or recall, Start to pilot and R2 to hammer.</p><div id="pcButtons"><button id="pcReset">Retest</button><button id="pcEdit">Remap</button><button id="pcGarage">Garage</button><button id="pcGo" class="primary">Battle Royale</button></div></section>'),On("devices").onchange=p=>{n.select(Number(p.target.value)),l()},On("pcReset").onclick=l,On("pcEdit").onclick=()=>r(u),On("pcGarage").onclick=t,On("pcGo").onclick=i,On("pop").scrollTop=0,f()}function f(){let p=n.g,g=n.state,y=p?p.index+" "+p.id:"";o!==y&&(l(),o=y);let x=On("devices"),h=n.devices||[],M=JSON.stringify(h.map(w=>[w.index,w.id]));if(x.dataset.list!==M){x.dataset.list=M,x.replaceChildren(),x.hidden=h.length<2;for(let w of h){let A=document.createElement("option");A.value=w.index,A.textContent="Pad "+(w.index+1),A.selected=w.index===p?.index,x.append(A)}}On("padCheck").classList.toggle("linked",!!p),na("deviceName",p?p.id+"  \xB7  "+(p.mapping==="standard"?"Standard":"Check layout"):n.unsupported?"Controller access unavailable":"Waiting for controller"),p&&!document.hidden&&s.sample(g);let T=ws.find(([w])=>!s.passed.has(w)),m=s.passed.size,v=ws.find(([w])=>s.active.has(w)&&!s.passed.has(w));for(let[w]of ws){let A=On("step-"+w),S=On("shape-"+w),b=(g[w]||0)>.12;A.classList.toggle("done",s.passed.has(w)),A.classList.toggle("prompt",!!p&&T?.[0]===w),S.classList.toggle("moving",b),S.classList.toggle("target",!!p&&T?.[0]===w),na("binding-"+w,n.name(w))}for(let w of["reset","pause","crew"])On("shape-"+w).classList.toggle("moving",(g[w]||0)>.5);On("steerStick").setAttribute("cx",141+(g.steer||0)*13);for(let w of["steer","gas","brake"]){let A=g[w]||0,S=On("pcBar-"+w);na("pcVal-"+w,Math.round(A*100)+"%"),S.style.width=Math.abs(A)*(w==="steer"?50:100)+"%",w==="steer"&&(S.style.left=50+Math.min(A,0)*50+"%")}let _=ws.filter(([w])=>(g[w]||0)>.12).map(([,w])=>w);if(p){let w=Array.from(p.buttons).findIndex(A=>A.pressed||A.value>.25);if(w>=0)c="Button "+w;else if(!_.length){let A=Array.from(p.axes).findIndex(S=>Math.abs(S)>.6);A>=0&&(c="Axis "+A)}}na("lastInput",p?_.length?_.join("  \xB7  "):c?"Last input  \xB7  "+c:"Inputs centered":"Keep this tab in front."),a=!!p&&!T,On("pcCue").classList.toggle("complete",a),na("pcCount",m+" / "+ws.length),na("nextMove",p?a?"Controls verified. Press Start to race.":v?"Release the control to confirm.":s.armed.has(T[0])?n.custom[T[0]]!=null?"Use "+n.name(T[0])+" for "+T[1].toLowerCase()+".":T[2]+".":"Release the controls and center the stick.":n.unsupported?"Open the game directly in a desktop browser.":"Click here and tap a button on your Pro 2.")}function d(){return On("padCheck")?(f(),!document.hidden&&n.g&&(a&&n.edges.menu?i():n.edges.reset&&!ws.some(([p])=>n.edges[p])&&t()),!0):!1}return{open:u,tick:d}}var As=[["gas","Accelerate","W",7,"R2"],["brake","Brake","S",6,"L2"],["left","Steer left","A","a0-","Stick \u2190"],["right","Steer right","D","a0+","Stick \u2192"],["nitro","Nitro","Shift",0,"Bottom"],["hand","Handbrake","F",1,"Right"],["fire","Fire mounted weapon","Space",2,"Left"],["ramL","Ram left","Q",4,"L1"],["ramR","Ram right","E",5,"R1"],["item","Use pickup","X",10,"L3"],["cam","Camera","C",3,"Top"],["reset","Recover / replay","R",8,"Select"],["pause","Pause / exit test","Esc",9,"Start"],["song","Next track","B",15,"D-pad \u2192"],["mute","Mute","M",14,"D-pad \u2190"],["hud","Toggle HUD","H",12,"D-pad \u2191"],["slow","Slow sand test","T",13,"D-pad \u2193"],["crew","42 \xB7 Track / deploy","G",11,"R3"]],so=n=>Math.min(1,Math.max(0,n||0)),ro=(n,e)=>Number(n.axes[e])||0,Hi=(n,e)=>so(n.buttons[e]?.value??Number(n.buttons[e]?.pressed)),r1=n=>"dr-pad-3-"+n;function uv(n,e){return typeof e=="number"?Hi(n,e):so(typeof e=="string"?ro(n,0)*(e==="a0-"?-1:1):(ro(n,e.axis)-e.start)*e.sign/e.span)}var hu=class{constructor(){this.g=null,this.custom={},this.dead=.12,this.gain=1,this.clear()}clear(){this.mask=0,this.analog=null,this.edges={},this.state={},this.lastButtons={},this.pending=null}save(){try{localStorage.setItem(r1(this.g.id),JSON.stringify({custom:this.custom,dead:this.dead,gain:this.gain}))}catch{}}defaults(){this.custom={},this.dead=.12,this.gain=1,this.save(),this.clear()}load(){this.custom={},this.dead=.12,this.gain=1;try{let e=JSON.parse(localStorage.getItem(r1(this.g.id)));e&&typeof e.custom=="object"&&e.custom&&(this.custom=e.custom,this.dead=so(e.dead),this.gain=e.gain||1)}catch{}}name(e){let t=this.custom[e];return t==null?As.find(i=>i[0]===e)?.[4]||"":typeof t=="string"?t==="a0-"?"Stick \u2190":"Stick \u2192":typeof t=="number"?"Btn "+t:"Axis "+t.axis+(t.sign<0?"\u2212":"+")}bind(e){this.g&&(this.pending={key:e,axes:Array.from(this.g.axes),buttons:Array.from(this.g.buttons,(t,i)=>Hi(this.g,i))})}learn(){let e=this.pending,t=this.g,i;for(let r=0;r<t.buttons.length;r++)if(Hi(t,r)>.55&&e.buttons[r]<.2){i=r;break}if(i==null)for(let r=0;r<t.axes.length;r++){let s=ro(t,r),o=e.axes[r]||0,c=Math.sign(s-o);if(Math.abs(s-o)>.6){i={axis:r,start:o,sign:c,span:Math.max(.65,1-c*o)};break}}if(i!=null){let r=As.find(([s,,,o])=>s!==e.key&&JSON.stringify(this.custom[s]??o)===JSON.stringify(i));r&&(this.custom[r[0]]=this.custom[e.key]??As.find(s=>s[0]===e.key)[3]),this.custom[e.key]=i,this.pending=null,this.save(),this.suppress=!0}}select(e){let t=this.devices?.find(i=>i.index===e);t&&(this.preferred=t.id,this.slot=e)}poll(e){if(this.edges={},this.connected=this.lost=!1,e===void 0)try{e=globalThis.navigator?.getGamepads?.()}catch{e=null}this.unsupported=!e;let t=Array.from(e||[]).filter(u=>u&&u.connected!==!1);this.devices=t;let i=this.g,r=t.find(u=>u.id===this.preferred&&u.index===this.slot)||t.find(u=>u.id===this.preferred)||t.find(u=>/8bitdo|pro 2/i.test(u.id))||t.find(u=>u.index===i?.index&&u.id===i?.id)||t[0];if(!r){this.lost=!!i,this.g=null,i&&this.clear();return}this.g=r,(!i||r.index!==i.index||r.id!==i.id)&&(this.clear(),this.load(),this.connected=!0,this.suppress=!0),this.pending&&this.learn();let s={},o=this.lastButtons;for(let[u,,,f]of As)s[u]=uv(r,this.custom[u]??f);let c=s.right-s.left,a=so((Math.abs(c)-this.dead)/(1-this.dead));s.steer=Math.sign(c)*so((a*.63+a*a*.37)*this.gain);for(let u of["gas","brake"])s[u]=so((s[u]-.04)/.96);this.state=s;let l={...s,ok:Hi(r,0),back:Hi(r,1),menu:Hi(r,9),tabLeft:Hi(r,14),tabRight:Hi(r,15),prev:+(Hi(r,14)>.5||ro(r,0)<-.65),next:+(Hi(r,15)>.5||ro(r,0)>.65),up:+(Hi(r,12)>.5||ro(r,1)<-.65),down:+(Hi(r,13)>.5||ro(r,1)>.65)};if(!this.pending&&!this.suppress)for(let u in l)l[u]>.5&&!(o[u]>.5)&&(this.edges[u]=!0);this.suppress=!1,this.lastButtons=l,this.mask=(s.item>.5?1024:0)|(s.gas?1:0)|(s.brake?2:0)|(s.hand>.5?4:0)|(s.nitro>.5?8:0)|(s.ramL>.5?16:0)|(s.ramR>.5?32:0)|(s.fire>.5?64:0)|(s.steer<0?128:s.steer>0?256:0)|(this.edges.reset?512:0),this.analog={gas:s.gas,brake:s.brake,steer:s.steer}}combine(e){if(!this.g||this.pending)return[e,null];let t=this.analog;return[e|this.mask,{gas:e&1?1:t.gas,brake:e&2?1:t.brake,steer:e&384?+!!(e&256)-+!!(e&128):t.steer}]}};var ar=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],cr=t1(ar),Qt=12e3,Ad=["Red Basin","Knife Ridge","Salt Flats","The Narrows","Star Dunes","Sunset Run"],{sin:It,cos:sr,abs:yt,atan:ia,exp:tT,max:Di,min:Es}=Math,ke=(n,e,t)=>Di(e,Es(n,t)),Ed=n=>ke(Math.floor(n/2e3),0,5);function or(n){return n=ke(n,0,1),n*n*(3-2*n)}var lr=n=>or(Es((n-3920)/260,(6110-n)/260)),Xt=n=>9.64+.55*It(n/131)+.32*It(n/64)+lr(n)*1.2-.79*or(Es((n-6e3)/250,(8050-n)/240)),oo=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],du=new Float32Array(Qt+1);function s1(n){if(!n||n===oo.length-1)return 0;let[e,t]=oo[n],[i,r]=oo[n-1],[s,o]=oo[n+1],c=(t-r)/(e-i),a=(o-t)/(s-e);return c*a<=0?0:2*c*a/(c+a)}for(let n=1;n<oo.length;n++){let[e,t]=oo[n-1],[i,r]=oo[n],s=i-e,o=s1(n-1)*s,c=s1(n)*s;for(let a=e;a<=i;a++){let l=(a-e)/s;du[a]=t+(r-t)*or(l)+l*(1-l)*(o*(1-l)-c*l)}}function gt(n){if(n<=0||n>=Qt)return 0;let e=Math.floor(n);return du[e]+(n-e)*(du[e+1]-du[e])}var _i=n=>(gt(n+2)-gt(n-2))*.25,li=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],ao=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],Tt=[];function Wi(n,e,t){Tt.push({s:n,x:gt(n)+e,kind:t})}Wi(65,-2.65,"nitro");Wi(65,2.65,"shield");for(let n=0;n<li.length;n++){let[e]=li[n],t=n%2?1:-1,i=li[n+1]?.[0]??Qt,r=i-e,s=n===0?-2.65:n%4===2?0:t*2.45;if(Wi(e+25,s,ao[n%3]),n%4===2&&Wi(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),c=t*(n%3===0?3.1:1.8);Wi(o,-c,ao[(n+1)%3]),Wi(o,c,ao[3+[2,3,1,0,1,3][n%6]])}n+1<li.length&&r>270&&Wi(i-76,-t*(n%4===1?.25:2.8),ao[3+[0,2,1,3,2,0][n%6]])}for(let n=0;n<62;n++){let e=94+191*n;Tt.every(t=>yt(t.s-e)>14)&&li.every(t=>yt(t[0]-e)>22)&&Wi(e,(n%2?1:-1)*(n?5.65:4.8),"barrel")}for(let n=0;n<70;n++){let e=42+n*171;for(let t of[0,23,-23,45,-45]){let i=e+t;if(!(Tt.some(r=>yt(r.s-i)<14)||li.some(r=>i>=r[0]-13&&i<r[0]+48))){Wi(i,n?(n%2?-1:1)*[2.65,1.5,3.3,0][n%4]:-2.65,["bomb","emp","smoke"][n%3]);break}}}Wi(87,-1.2,"fury");Wi(245,0,"fury");var Fc=Tt.filter(n=>n.kind==="fury").map(n=>n.s).sort((n,e)=>n-e);for(let n=1;n<Fc.length;n++){let e=Math.round((Fc[n]+Fc[n-1])/2);if(!(Fc[n]-Fc[n-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let i=e+t;if(!(Tt.some(r=>yt(r.s-i)<18)||li.some(r=>i>=r[0]-15&&i<r[0]+70))){Wi(i,0,"fury");break}}}Tt.sort((n,e)=>n.s-e.s).forEach((n,e)=>{n.id=e});var pu=new Float32Array(Qt+1);for(let[n,e,t]of li)for(let i=-t;i<=t;i++)pu[n+i]=e*.5*(1+sr(i*Math.PI/t));function fv(n){let e=Math.floor(n);return(n>0&&n<Qt?pu[e]+(n-e)*(pu[e+1]-pu[e]):0)+(1-lr(n))*(3.5*It(n*.011)+1.3*It(n*.023)+.28*It(n*.047))+.19*It(n*.031)}function De(n,e){let t=n-gt(e),i=yt(t);if(i>=240)return 0;let r=1-lr(e),s=0;if(i<84){s=fv(e)+r*(t*.019*It(e*.026)+.067*It(e*.095+n*.22)+.028*sr(e*.159-n*.16));let g=or((i-Xt(e)+1.1)/51);if(g&&(s+=g*(13+8*It(e/48+n/26)+3*It(n/11+e/17)+6*sr(e/77-n/25))*(.4+.6*r)),i<=20)return s}let o=.019*n+.012*e+.44*It(.024*e-.013*n)+.15*It(.038*n+.017*e)-1.22,c=.021*n-.028*e+.29*sr(e*.052+n*.017),a=.058*n-.019*e+.81*It(.018*n+.027*e),l=It(o+.24*sr(2*o)+.065*It(a)),u=1.17-1.155*Math.sqrt(l*l+.025),f=It(a*.73+It(o)*1.23),d=1.1-1.09*Math.sqrt(f*f+.018),p=1.7+(.09+.91*r)*(u*(16.8+6.5*sr(c))+5.2*It(c*.73)+2.3*It(.041*n+.023*e)+d*(2.3+2.8*u));return i<84?s+or((i-20)/64)*(p-s):p*(1-or((i-120)/120))}var hv=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function dv(n,e={},t=!1){let i=e.model??n%5,r=t?48:Math.floor(n/2)*7,s=t?0:n%2?2.65:-2.65;return{i:n,name:e.name||hv[n],model:i,bot:!e.name,x:s,s:r,y:De(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:Ts({model:i}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function ra(n=[],e=!1){let t=e?1:ke(n.length,2,10),i=Array.from({length:t},(r,s)=>dv(s,n[s],e));return t===2&&i[1].bot&&i[0].model===1&&(i[1].model=0),{t:e?0:-3.2,test:e,list:i,spent:[]}}var o1=1e3;function Nc(n=0,e=[],t){typeof e=="number"&&(t=e,e=[]),t??=Math.floor(Math.random()*4294967296);let i=e.length?e.slice(0,10):[{name:"You",model:n}],r=ra(Array.from({length:10},(u,f)=>i[f]||{}));Object.assign(r,{royale:!0,seed:t>>>0,nextCut:o1,lastCut:null});let s=r.seed;function o(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let c=[4,5,6,7,2,3,0,1,8,9],a=r.list.map(u=>u.model);for(let u=9;u>i.length;u--){let f=i.length+Math.floor(o()*(u-i.length+1)),d=a[u];a[u]=a[f],a[f]=d}let l={alive:10};for(let u of r.list){let f=c[u.i];u.s=Math.floor(f/2)*9,u.y=De(u.x,u.s),u.lives=1,u.shield=5,u.field=l,u.model=a[u.i],u.ammo=Ts(u),u.line=(f%2?1:-1)*(1.6+o()*3.8),u.pace=43+o()*11,u.phase=o()*Math.PI*2}return r}function a1(n,e){n.out=Di(.001,e),n.hp=n.lives=n.v=n.vx=n.vy=n.boost=n.fury=n.nitro=n.shield=0,n.field.alive--}function pv(n){let e=null,t=null;for(let i of n.list)i.out||((!e||i.s>e.s)&&(e=i),(!t||i.s<=t.s)&&(t=i));e!==t&&e.s>=n.nextCut&&(n.lastCut={name:t.name,i:t.i,t:n.t,s:n.nextCut},t.cut=!0,a1(t,n.t),n.nextCut+=o1)}function mu(n,e){n.event=e,n.flash=1.3}function Cs(n,e,t,i,r,s=0,o=-r){if(t.field?.alive===1||t.shield>0||s===-1&&t.gunLock>0||t.reboot>0||t.done||t.out)return;let c=t.v,a=t.vx,l=1/Math.sqrt(ar[t.model].mass);t.hp=Di(0,t.hp-Math.round(i*l)),t.hit=.46,s!==-1&&(t.shield=t.field?1.8:.96),n.service&&t===n.list[0]&&kc(n.service,t.hp,o),s===-1?(t.hit=.17,e.bot?t.shield=t.field?.78:1.35:t.gunLock=ir(e)===3?.18:.27):s&&mu(t,s),s!==8&&s!==9&&s!==-1&&(t.vx+=r*7*l,t.v*=1-(e?.105:.22)*l),t.hp||(t.wreck++,t.launchV=c,t.launchX=a,e&&e!==t&&e.kos++,t.slot=t.ttl=t.jam=0,t.lives--,t.v*=.38,t.shield=6,t.nitro=0,t.fury=0,t.boost=0,t.lives?t.reboot=2.25:t.field?a1(t,t.raceTime):(t.out=Di(.001,t.raceTime),t.v=t.vx=t.vy=0))}function gu(n,e,t){if(n.spent.includes(e.id))return;n.spent.push(e.id);let i=De(e.x,e.s);for(let r of n.list){let s=Math.hypot(r.x-e.x,r.s-e.s,(r.y-i)*1.6);s<7&&Cs(n,t,r,s<2.2?23:17*(1-(s-2.2)/4.8)+3,r.x>=e.x?.55:-.55,3,e.x-r.x)}}function mv(n,e){for(;n.cursor<Tt.length&&Tt[n.cursor].s<=n.s;){let t=Tt[n.cursor++],i=ao.indexOf(t.kind)+1;if(n.reboot||n.out||yt(t.x-n.x)>(i<4?2.03:2.1))continue;let r=n.y-De(n.x,n.s);if(i===3)r<1.12&&gu(e,t,null);else if(i<=2){if(r<1.12){let s=i===2&&yt(t.x-n.x)<1.12,o=s&&n.v>72?140:(i===2?18:11)+Di(0,n.v-48)*(s?.67:.21);Cs(e,null,n,o,n.x>=t.x?.55:-.55,i,t.x-n.x)}}else if(r<1.9){if(i>=8){if(n.slot||e.t-n.useT<.81)continue;n.slot=i-7,n.ttl=7,mu(n,i+3);continue}mu(n,i),i===4&&(n.charge=100,n.nitro=4),i===5&&(n.hp=Es(100,n.hp+50),e.service&&n===e.list[0]&&kc(e.service,n.hp)),i===6&&(n.shield=8),i===7&&jm(n)}}}function c1(n,e,t){for(let i of n.list){if(n.t-i.fogT>4||i.fs<e.s-3||i.fs>t.s+2)continue;let r=ke((i.fs-e.s)/(t.s-e.s),0,1);if(yt(e.x+(t.x-e.x)*r-i.fx)<5.2)return!0}return!1}function gv(n,e){if(e.use++,e.used=e.slot,e.slot=e.ttl=0,e.useT=n.t,e.ox=e.x,e.os=e.s,e.oy=e.y+1.74,e.used===1){let t=60,i=null;for(let r of n.list){let s=r.s-e.s;s>2&&s<t&&!r.out&&!r.reboot&&!r.done&&yt(r.x-e.x-s*Math.tan(e.yaw))<5+s*.22&&!c1(n,e,r)&&(i=r,t=s)}e.ts=i?i.s+.8*i.v*sr(i.yaw):e.s+Di(32,20+.8*e.v*sr(e.yaw)),e.tx=i?i.x+.8*i.vx:e.x+(e.ts-e.s)*Math.tan(e.yaw),e.ty=De(e.tx,e.ts)+.45}else if(e.used===2)for(let t of n.list)t===e||t.out||t.reboot||t.done||t.shield>0||Math.hypot(t.x-e.x,t.s-e.s)>25||(t.jam=1.65,t.v*=.8,t.boost=t.nitro=0);else e.fogT=n.t,e.fx=e.x,e.fs=e.s-2}function xv(n,e){e.det=e.use;for(let t of n.list){let i=Math.hypot(t.x-e.tx,t.s-e.ts,t.y+.45-e.ty);i<10&&Cs(n,e,t,(e.bot?15:46)*(1-.78*i/10),t.x>=e.tx?.9:-.9,14,e.tx-t.x)}for(let t of Tt)t.kind==="barrel"&&Math.hypot(t.x-e.tx,t.s-e.ts)<9&&gu(n,t,e)}function vv(n,e,t,i){e.rocketT=n.t;let r=n.service&&e===n.list[0],s=r?.4:2.3;e.rx=e.x+s*It(e.yaw),e.rs=e.s+s*sr(e.yaw),e.ry=e.y+(r?2.1:1.7),e.ex=e.x+e.dx+(t?t.vx*.32:0),e.es=e.s+e.beam+(t?t.v*sr(t.yaw)*.32:0),e.ey=De(e.ex,e.es)+(t?1.1:i?.6:.12);let o=Math.ceil(Math.hypot(e.ex-e.rx,e.es-e.rs));for(let c=1;c<o;c++){let a=c/o,l=e.rx+(e.ex-e.rx)*a,u=e.rs+(e.es-e.rs)*a,f=De(l,u);if(!(e.ry+(e.ey-e.ry)*a>f)){e.ex=l,e.es=u,e.ey=f,e.target=-1;break}}}function yv(n,e){if(e.exploded=e.round,!n.test){for(let t of n.list){if(t===e)continue;let i=Math.hypot(t.x-e.ex,t.s-e.es,t.y+1-e.ey);i<9&&Cs(n,e,t,(e.bot?17:48)*(1-.85*i/9),t.x>=e.ex?.9:-.9,14,e.ex-t.x)}for(let t of Tt)t.kind==="barrel"&&Math.hypot(t.x-e.ex,t.s-e.es)<8&&gu(n,t,e)}}function _v(n,e,t){let i=e.list;if(t&48&&n.ram<=0){n.dir=t&16?-1:1,n.ram=n.fury?.72:1.8;for(let r of i)r!==n&&yt(r.s-n.s)<5.3&&yt(r.y-n.y)<2&&(r.x-n.x)*n.dir>0&&yt(r.x-n.x)<6.5&&Cs(e,n,r,n.bot?n.fury?25:16:n.fury?37:21,n.dir)}if(t&64&&n.shot<=0){let r=Math.tan(n.yaw),s=76,o=null,c=null;for(let l of i){let u=l.s-n.s;u>2.4&&u<s&&yt(l.x-n.x-u*r)<1.85+u*.132&&!l.done&&!l.out&&!l.reboot&&!c1(e,n,l)&&(s=u,o=l)}if(!e.test)for(let l=n.cursor;l<Tt.length;l++){let u=Tt[l],f=u.s-n.s;if(f>=s)break;if(f>2.3&&u.kind==="barrel"&&!e.spent.includes(l)&&yt(u.x-n.x-f*r)<1.36+f*.082){c=u,s=f,o=null;break}}Km(n);let a=o||c;n.dx=a?a.x-n.x:r*s+It(n.round*43)*1.23,n.dy=o?o.y-n.y-.7:c?De(c.x,c.s)-n.y-1.24:s*It(n.pitch)-2.9;for(let l=3;l<s;l+=1.4){let u=l/s;if(!(n.y+1.91+n.dy*u>De(n.x+n.dx*u,n.s+l))){s=l,n.dx*=u,n.dy*=u,o=c=null;break}}if(n.beam=s,n.target=o?o.i:c?-2:-1,un(n.model)==="rocket")return vv(e,n,o,c);c&&gu(e,c,n),o&&Cs(e,n,o,Qm(n),0,-1,n.x-o.x)}}function bv(n,e){let t=yt(_i(n.s+48)-_i(n.s+8));if(e.royale){let c=e.front-n.s,a=ke((10-n.field.alive)/8,0,1),l=n.pace+a*3.4+2.7*It(n.phase+e.t*.47)+ke(c*.101,-8,13)-8*t,u=n.v<l?1:0;if(c>25&&n.charge>(n.boost?1:16)&&t<.32&&n.v<l+5&&(u|=9),e.t>13&&It(n.phase+e.t*.429)>.97-a*.09)for(let f of e.list)n===f||f.out||f.done||f.shield||(yt(f.s-n.s)<4&&yt(f.x-n.x)<6?u|=f.x<n.x?16:32:f.s>n.s&&f.s-n.s<39&&yt(f.x-n.x-(f.s-n.s)*Math.tan(n.yaw))<3&&(u|=64));return u}let i=e.list.find(c=>!c.bot&&!c.out&&!c.done),r=i?i.s-n.s:0,s=55+2.8*It(n.i*29+e.t*.55)+ke(r*.23,-16,17)-11*t,o=(n.v<s?1:0)|(r>16&&n.charge>(n.boost?1:18)&&t<.29?8:0);if(e.t>8&&It(n.i*6.8+e.t*.73)>.9)for(let c of e.list)n===c||c.out||c.done||(yt(c.s-n.s)<4&&yt(c.x-n.x)<6?o|=c.x<n.x?16:32:c.s>n.s&&c.s-n.s<34&&yt(c.x-n.x-(c.s-n.s)*Math.tan(n.yaw))<2.8&&(o|=64));return o}function Sv(n,e,t){let i=ke(n.v*1.6,46,102);for(let r=n.cursor;r<Tt.length;r++){let s=Tt[r],o=s.s-n.s;if(s.kind==="barrel"&&t.includes(r)||ao.indexOf(s.kind)>=7&&(n.slot||yt(e-s.x+gt(s.s))>2.7)||s.s===65&&s.x<0)continue;if(o>i)break;let c=s.x-gt(s.s),a=c;if(ao.indexOf(s.kind)<3){if(n.shield>o/Di(1,n.v)||yt(e-c)>2.3||n.v>43&&li.some(l=>s.s===l[0]+25))continue;a=c<0?2.8:-2.8}else{if(s.kind==="repair"&&n.hp>86)continue;if(n.field&&yt(e-c)>3.8&&s.kind!=="repair")continue}return e+(a-e)*or((i-o)/(i*.6))}return e}function Mv(n,e){n.x=gt(e),n.v*=.47,n.y=De(n.x,e),n.vy=0,n.yaw=ia(_i(e)),n.vx=It(n.yaw)*n.v,n.steer=0,n.reset=3,n.air=0,n.pitch=n.roll=n.land=0}function xu(n,e,t,i=[]){if(n.t+=t,n.t<0)return;let r=n.list;if(n.royale){n.front=0;for(let s of r)!s.bot&&!s.out&&(n.front=Di(n.front,s.s));if(!n.front)for(let s of r)s.out||(n.front=Di(n.front,s.s))}for(let s of r)s.raceTime=n.t;for(let s of r)s.rocketT>=0&&s.exploded!==s.round&&n.t-s.rocketT>=.32&&yv(n,s);for(let s of r)s.used===1&&s.det!==s.use&&n.t-s.useT>=.8&&xv(n,s);for(let s of r){if(s.done||s.out)continue;let o=n.test?1|e[s.i]&64:s.bot?bv(s,n):e[s.i]||0,c=(cr[n.series]||ar)[s.model],a=s.s,l=ci[s.suspension]||ci[0];for(let ne of["gunLock","ttl","jam","hit","land","ram","shot","shield","reset","fury","nitro","flash"])s[ne]=Di(0,s[ne]-t);!s.fury&&s.mgLevel===3&&(s.mgLevel=2),s.ttl||(s.slot=0);let u=!!(o&1024);s.slot&&!s.jam&&!s.reboot&&(u&&!s.held||s.bot&&s.ttl<5.7-s.i*.17)&&gv(n,s),s.held=u,s.jam&&(o&=-121),!s.ammo&&!s.shot&&(s.ammo=Ts(s)),s.reboot>0&&(o=0,s.reboot=Di(0,s.reboot-t),s.reboot||(s.hp=100,s.ammo=Ts(s),s.shot=0)),o&512&&!s.reset&&Mv(s,a);let f=s.x-gt(a),d=Xt(a),p=yt(f)-d,g=or((p+.8)/6),y=.22*g+.53*or((p-4)/22),x=!n.test&&!s.bot&&!s.reboot?i[s.i]:null,h=x?ke(x.gas||0,0,1):+!!(o&1),M=x?ke(x.brake||0,0,1):+!!(o&2),T=o&4,m=!s.jam&&(s.nitro>0||o&8&&s.charge>.35&&h>0);s.boost=m?1:0;let v=(n.royale?n.front:r[0].s)-a,_=s.bot?5+(n.royale?12:24)*or((v-18)/58):5;if(s.charge=ke(s.charge+t*(s.nitro>0?0:m?-29:o&8?0:_),0,100),o&112&&_v(s,n,o),s.out)continue;let w=De(s.x,a),A=s.y-w<.045&&s.air<.065,S=c.grip*(T?.46:1)*(A?1:.075)*(1-(.27-l.grip)*g),b=x?ke(x.steer||0,-1,1):+!!(o&256)-+!!(o&128),C=ke(s.v/10,0,1)*(1.22-.0065*s.v)*(T?1.42:1)*(1-.22*g);if(s.bot||n.test){let ne=ke(s.v*.74,12,50),he=n.test?0:n.royale?s.line+It(a/44+s.phase)*.64:(2.8*(s.i%2?1:-1)+It(s.s/44+s.i)*.47)*(1-.87*or((yt(r[0].s-a)-8)/20)),ce=ia((gt(a+ne)+(n.test?0:Sv(s,he,n.spent))-s.x)/ne);b=ke((ce-s.yaw)*5,-1,1)}s.steer+=(b-s.steer)*t*(b?9:13),s.yaw=ke(s.yaw+s.steer*t*C*(A?1:.38),-.94,.94);let P=It(s.yaw),E=sr(s.yaw),R=ke((De(s.x+P,a+E)-De(s.x-P,a-E))*.5,-.88,.88),L=h*c.acc*(s.jam?.28:1)+(m?15+4*(1-ke(s.v/45,0,1)):0)-M*29-(T?8:0)-R*9.81;s.v=ke(s.v+t*((A?L:0)-c.acc*(s.v/c.top)**2-(h?0:1.6)-(A?y*s.v*(1-l.loss):0)-yt(s.steer)*s.v*.05),0,78),s.vx+=(s.v*P-s.vx)*Es(1,t*S);let O=s.v*E;s.x+=t*s.vx,s.s+=t*O;let G=De(s.x,s.s);if(s.vy-=t*9.81,s.y+=s.vy*t,s.y<=G){if(s.air>.14){let ne=yt(s.vy-(G-w)/t);s.land=ke(ne*.052,.08,.56),!n.test&&ne>11.8&&Cs(n,null,s,Es(12,4+(ne-11.8)*1.8)*(1-l.absorb),0,8),!n.test&&s.air>=.48&&s.v>18&&ne<=11.8&&s.charge<99&&yt(s.x-gt(s.s))<Xt(s.s)&&yt(s.yaw-ia(_i(s.s)))<.31&&!s.hit&&(s.charge=Es(100,s.charge+12),mu(s,10))}s.vy=(G-w)/t,s.y=G,s.air=0}else s.air+=t;let H=ia((De(s.x+1.5*P,s.s+1.5*E)-De(s.x-1.5*P,s.s-1.5*E))/3),xe=ia((De(s.x+E,s.s-P)-De(s.x-E,s.s+P))*.5);s.pitch+=((s.air>.065?ia(s.vy/Di(O,1))*.85:H)-s.pitch)*t*10,s.roll+=(xe+s.steer*.095-s.roll)*t*8,n.test||mv(s,n),!s.out&&s.s>=Qt&&(s.done=n.t,s.s=Qt,s.v=0)}for(let s of r)for(let o of r)if(s.i<o.i&&!s.done&&!s.out&&!o.done&&!o.out&&!s.reboot&&!o.reboot&&yt(s.s-o.s)<4&&yt(s.x-o.x)<2.42&&yt(s.y-o.y)<1.65){let c=o.x-s.x,a=o.s-s.s,l=Math.sign(c)||1,u=yt(a)<2.92?(s.vx-o.vx)*l:(s.v-o.v)*Math.sign(a);if(u>12)for(let f of[s,o])Cs(n,null,f,u>=65?140:Es(72,u*.35+Di(0,u-24)*1.55),0,9,f===s?c:-c);if(s.out||o.out||s.reboot||o.reboot)continue;if(yt(a)<2.92){let f=(2.42-yt(c))*.52*l;s.x-=f,o.x+=f,(o.vx-s.vx)*l<0&&(s.vx-=l*2,o.vx+=l*2)}else{let f=a>0?o:s,d=a>0?s:o;if(d.v>f.v){let p=(d.v-f.v)*.58;d.v-=p,f.v+=p*.8}d.s-=t*2,d.vx+=(d.x>f.x?1:-1)*t*18}}if(n.royale&&pv(n),!n.test&&r.length>1){let s=null,o=0;for(let c of r)c.out||(s=c,o++);o===1&&!s.done&&(s.done=n.t,s.v=0)}}var Oc=n=>n.slice().sort((e,t)=>e.out||t.out?e.out&&t.out?t.out-e.out:e.out?1:-1:e.done||t.done?e.done&&t.done?e.done-t.done:e.done?-1:1:t.s-e.s);var Rd=Qt/1e3,Cd=new Map;function l1(n){let e="dr-solo-km-v1-"+n;if(Cd.has(e))return Cd.get(e);let t;try{t=JSON.parse(localStorage.getItem(e))}catch{}let i=Array.from({length:Rd},(s,o)=>Number.isFinite(t?.[o])&&t[o]>0?t[o]:null),r={key:e,best:i};return Cd.set(e,r),r}var Pd=n=>l1(n).best[Rd-1];function u1(n){let{key:e,best:t}=l1(n),i=0,r=null,s=0;return{get improved(){return s},get latest(){return r},update(o,c){for(;i<Rd&&o>=(i+1)*1e3&&c>0;){let a=t[i],l=!a||c<a;if(l){a&&s++,t[i]=c;try{localStorage.setItem(e,JSON.stringify(t))}catch{}}r={km:++i,at:c,delta:a?c-a:null,record:l}}}}}var G1=0,mp=1,H1=2;var yl=1,W1=2,Or=3,pr=0,Gn=1,Rt=2,as=0,mo=1,jn=2,gp=3,xp=4,X1=5,Ns=100,q1=101,Y1=102,$1=103,Z1=104,J1=200,K1=201,j1=202,Q1=203,Yu=204,$u=205,eg=206,tg=207,ng=208,ig=209,rg=210,sg=211,og=212,ag=213,cg=214,Ef=0,Cf=1,Rf=2,go=3,Pf=4,If=5,Df=6,Lf=7,kf=0,lg=1,ug=2,cs=0,fg=1,hg=2,dg=3,pg=4,mg=5,gg=6,xg=7;var vp=300,Mo=301,To=302,Oa=303,Uf=304,_l=306,zn=1e3,Us=1001,kr=1002,bi=1003,vg=1004;var bl=1005;var en=1006,Ff=1007;var Hn=1008,yp=1008,gr=1009,_p=1010,bp=1011,Ba=1012,Nf=1013,Br=1014,xr=1015,za=1016,Of=1017,Bf=1018,Va=1020,Sp=35902,Mp=35899,Tp=1021,wp=1022,fi=1023,Ta=1026,Ga=1027,Ha=1028,zf=1029,Ap=1030,Vf=1031;var Gf=1033,Sl=33776,Ml=33777,Tl=33778,wl=33779,Hf=35840,Wf=35841,Xf=35842,qf=35843,Yf=36196,$f=37492,Zf=37496,Jf=37808,Kf=37809,jf=37810,Qf=37811,eh=37812,th=37813,nh=37814,ih=37815,rh=37816,sh=37817,oh=37818,ah=37819,ch=37820,lh=37821,uh=36492,fh=36494,hh=36495,dh=36283,ph=36284,mh=36285,gh=36286;var jc=2300,Zu=2301,Xu=2302,ap=2400,cp=2401,lp=2402;var yg=3200,_g=3201;var xh=0,bg=1,vr="",Dt="srgb",xo="srgb-linear",Qc="linear",Nt="srgb";var po=7680;var up=519,Sg=512,Mg=513,Tg=514,Ep=515,wg=516,Ag=517,Eg=518,Cg=519,Ju=35044,Gt=35048;var Cp="300 es",dr=2e3,el=2001;var ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Id=Math.PI/180,Ku=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function Tv(n,e){return(n%e+e)%e}function Dd(n,e,t){return(1-t)*n+t*e}function Lr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var He=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,c){let a=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(c===0){e[t+0]=a,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(c===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(f!==y||a!==d||l!==p||u!==g){let x=1-c,h=a*d+l*p+u*g+f*y,M=h>=0?1:-1,T=1-h*h;if(T>Number.EPSILON){let v=Math.sqrt(T),_=Math.atan2(v,h*M);x=Math.sin(x*_)/v,c=Math.sin(c*_)/v}let m=c*M;if(a=a*x+d*m,l=l*x+p*m,u=u*x+g*m,f=f*x+y*m,x===1-c){let v=1/Math.sqrt(a*a+l*l+u*u+f*f);a*=v,l*=v,u*=v,f*=v}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let c=i[r],a=i[r+1],l=i[r+2],u=i[r+3],f=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=c*g+u*f+a*p-l*d,e[t+1]=a*g+u*d+l*f-c*p,e[t+2]=l*g+u*p+c*d-a*f,e[t+3]=u*g-c*f-a*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(i/2),u=c(r/2),f=c(s/2),d=a(i/2),p=a(r/2),g=a(s/2);switch(o){case"XYZ":this._x=d*u*f+l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f-d*p*g;break;case"YXZ":this._x=d*u*f+l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f+d*p*g;break;case"ZXY":this._x=d*u*f-l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f-d*p*g;break;case"ZYX":this._x=d*u*f-l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f+d*p*g;break;case"YZX":this._x=d*u*f+l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f-d*p*g;break;case"XZY":this._x=d*u*f-l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],f=t[10],d=i+c+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-a)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>c&&i>f){let p=2*Math.sqrt(1+i-c-f);this._w=(u-a)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(c>f){let p=2*Math.sqrt(1+c-i-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(a+u)/p}else{let p=2*Math.sqrt(1+f-i-c);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(a+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=i*u+o*c+r*l-s*a,this._y=r*u+o*a+s*c-i*l,this._z=s*u+o*l+i*a-r*c,this._w=o*u-i*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,c=o*e._w+i*e._x+r*e._y+s*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let a=1-c*c;if(a<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(a),u=Math.atan2(l,c),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(f1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(f1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*i),u=2*(c*t-s*r),f=2*(s*i-o*t);return this.x=t+a*l+o*f-c*u,this.y=i+a*u+c*l-s*f,this.z=r+a*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-i*a,this.z=i*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ld.copy(this).projectOnVector(e),this.sub(Ld)}reflect(e){return this.sub(Ld.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ld=new z,f1=new tn,ht=class n{constructor(e,t,i,r,s,o,c,a,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,c,a,l)}set(e,t,i,r,s,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=c,u[3]=t,u[4]=s,u[5]=a,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],c=i[3],a=i[6],l=i[1],u=i[4],f=i[7],d=i[2],p=i[5],g=i[8],y=r[0],x=r[3],h=r[6],M=r[1],T=r[4],m=r[7],v=r[2],_=r[5],w=r[8];return s[0]=o*y+c*M+a*v,s[3]=o*x+c*T+a*_,s[6]=o*h+c*m+a*w,s[1]=l*y+u*M+f*v,s[4]=l*x+u*T+f*_,s[7]=l*h+u*m+f*w,s[2]=d*y+p*M+g*v,s[5]=d*x+p*T+g*_,s[8]=d*h+p*m+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-i*s*u+i*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=u*o-c*l,d=c*a-u*s,p=l*s-o*a,g=t*f+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(r*l-u*i)*y,e[2]=(c*i-r*o)*y,e[3]=d*y,e[4]=(u*t-r*a)*y,e[5]=(r*s-c*t)*y,e[6]=p*y,e[7]=(i*a-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(i*a,i*l,-i*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(kd.makeScale(e,t)),this}rotate(e){return this.premultiply(kd.makeRotation(-e)),this}translate(e,t){return this.premultiply(kd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kd=new ht;function Rp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rg(){let n=wa("canvas");return n.style.display="block",n}var h1={};function Aa(n){n in h1||(h1[n]=!0,console.warn(n))}function Pg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var d1=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),p1=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wv(){let n={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Nt&&(r.r=rs(r.r),r.g=rs(r.g),r.b=rs(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(r.r=Ma(r.r),r.g=Ma(r.g),r.b=Ma(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vr?Qc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Aa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Aa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xo]:{primaries:e,whitePoint:i,transfer:Qc,toXYZ:d1,fromXYZ:p1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:d1,fromXYZ:p1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),n}var wt=wv();function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sa,ju=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sa===void 0&&(sa=wa("canvas")),sa.width=e.width,sa.height=e.height;let r=sa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=sa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=rs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rs(t[i]/255)*255):t[i]=rs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Av=0,Ea=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=Fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(Ud(r[o].image)):s.push(Ud(r[o]))}else s=Ud(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ud(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ju.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ev=0,Fd=new z,Kn=class n extends ss{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Us,r=Us,s=en,o=Hn,c=fi,a=gr,l=n.DEFAULT_ANISOTROPY,u=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=Fs(),this.name="",this.source=new Ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fd).x}get height(){return this.source.getSize(Fd).y}get depth(){return this.source.getSize(Fd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zn:e.x=e.x-Math.floor(e.x);break;case Us:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zn:e.y=e.y-Math.floor(e.y);break;case Us:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=vp;Kn.DEFAULT_ANISOTROPY=1;var Ft=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,a=e.elements,l=a[0],u=a[4],f=a[8],d=a[1],p=a[5],g=a[9],y=a[2],x=a[6],h=a[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(g+x)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,m=(p+1)/2,v=(h+1)/2,_=(u+d)/4,w=(f+y)/4,A=(g+x)/4;return T>m&&T>v?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=_/i,s=w/i):m>v?m<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),i=_/r,s=A/r):v<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),i=w/s,r=A/s),this.set(i,r,s,t),this}let M=Math.sqrt((x-g)*(x-g)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(f-y)/M,this.z=(d-u)/M,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qu=class extends ss{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Kn(r);this.textures=[];let o=i.count;for(let c=0;c<o;c++)this.textures[c]=s.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ea(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qi=class extends Qu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},tl=class extends Kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bi,this.minFilter=bi,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ef=class extends Kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bi,this.minFilter=bi,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ur.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ur.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ur.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,ur):ur.fromBufferAttribute(s,o),ur.applyMatrix4(e.matrixWorld),this.expandByPoint(ur);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vu.copy(i.boundingBox)),vu.applyMatrix4(e.matrixWorld),this.union(vu)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ur),ur.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bc),yu.subVectors(this.max,Bc),oa.subVectors(e.a,Bc),aa.subVectors(e.b,Bc),ca.subVectors(e.c,Bc),Rs.subVectors(aa,oa),Ps.subVectors(ca,aa),lo.subVectors(oa,ca);let t=[0,-Rs.z,Rs.y,0,-Ps.z,Ps.y,0,-lo.z,lo.y,Rs.z,0,-Rs.x,Ps.z,0,-Ps.x,lo.z,0,-lo.x,-Rs.y,Rs.x,0,-Ps.y,Ps.x,0,-lo.y,lo.x,0];return!Nd(t,oa,aa,ca,yu)||(t=[1,0,0,0,1,0,0,0,1],!Nd(t,oa,aa,ca,yu))?!1:(_u.crossVectors(Rs,Ps),t=[_u.x,_u.y,_u.z],Nd(t,oa,aa,ca,yu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ur).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ur).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jr=[new z,new z,new z,new z,new z,new z,new z,new z],ur=new z,vu=new Ur,oa=new z,aa=new z,ca=new z,Rs=new z,Ps=new z,lo=new z,Bc=new z,yu=new z,_u=new z,uo=new z;function Nd(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){uo.fromArray(n,s);let c=r.x*Math.abs(uo.x)+r.y*Math.abs(uo.y)+r.z*Math.abs(uo.z),a=e.dot(uo),l=t.dot(uo),u=i.dot(uo);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Cv=new Ur,zc=new z,Od=new z,Fr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zc.subVectors(e,this.center);let t=zc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(zc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Od.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zc.copy(e.center).add(Od)),this.expandByPoint(zc.copy(e.center).sub(Od))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qr=new z,Bd=new z,bu=new z,Is=new z,zd=new z,Su=new z,Vd=new z,Ca=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qr.copy(this.origin).addScaledVector(this.direction,t),Qr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Bd.copy(e).add(t).multiplyScalar(.5),bu.copy(t).sub(e).normalize(),Is.copy(this.origin).sub(Bd);let s=e.distanceTo(t)*.5,o=-this.direction.dot(bu),c=Is.dot(this.direction),a=-Is.dot(bu),l=Is.lengthSq(),u=Math.abs(1-o*o),f,d,p,g;if(u>0)if(f=o*a-c,d=o*c-a,g=s*u,f>=0)if(d>=-g)if(d<=g){let y=1/u;f*=y,d*=y,p=f*(f+o*d+2*c)+d*(o*f+d+2*a)+l}else d=s,f=Math.max(0,-(o*d+c)),p=-f*f+d*(d+2*a)+l;else d=-s,f=Math.max(0,-(o*d+c)),p=-f*f+d*(d+2*a)+l;else d<=-g?(f=Math.max(0,-(-o*s+c)),d=f>0?-s:Math.min(Math.max(-s,-a),s),p=-f*f+d*(d+2*a)+l):d<=g?(f=0,d=Math.min(Math.max(-s,-a),s),p=d*(d+2*a)+l):(f=Math.max(0,-(o*s+c)),d=f>0?s:Math.min(Math.max(-s,-a),s),p=-f*f+d*(d+2*a)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+c)),p=-f*f+d*(d+2*a)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Bd).addScaledVector(bu,d),p}intersectSphere(e,t){Qr.subVectors(e.center,this.origin);let i=Qr.dot(this.direction),r=Qr.dot(Qr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),c=i-o,a=i+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,c,a,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(c=(e.min.z-d.z)*f,a=(e.max.z-d.z)*f):(c=(e.max.z-d.z)*f,a=(e.min.z-d.z)*f),i>a||c>r)||((c>i||i!==i)&&(i=c),(a<r||r!==r)&&(r=a),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Qr)!==null}intersectTriangle(e,t,i,r,s){zd.subVectors(t,e),Su.subVectors(i,e),Vd.crossVectors(zd,Su);let o=this.direction.dot(Vd),c;if(o>0){if(r)return null;c=1}else if(o<0)c=-1,o=-o;else return null;Is.subVectors(this.origin,e);let a=c*this.direction.dot(Su.crossVectors(Is,Su));if(a<0)return null;let l=c*this.direction.dot(zd.cross(Is));if(l<0||a+l>o)return null;let u=-c*Is.dot(Vd);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class n{constructor(e,t,i,r,s,o,c,a,l,u,f,d,p,g,y,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,c,a,l,u,f,d,p,g,y,x)}set(e,t,i,r,s,o,c,a,l,u,f,d,p,g,y,x){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=c,h[13]=a,h[2]=l,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=g,h[11]=y,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/la.setFromMatrixColumn(e,0).length(),s=1/la.setFromMatrixColumn(e,1).length(),o=1/la.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),c=Math.sin(i),a=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,p=o*f,g=c*u,y=c*f;t[0]=a*u,t[4]=-a*f,t[8]=l,t[1]=p+g*l,t[5]=d-y*l,t[9]=-c*a,t[2]=y-d*l,t[6]=g+p*l,t[10]=o*a}else if(e.order==="YXZ"){let d=a*u,p=a*f,g=l*u,y=l*f;t[0]=d+y*c,t[4]=g*c-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-c,t[2]=p*c-g,t[6]=y+d*c,t[10]=o*a}else if(e.order==="ZXY"){let d=a*u,p=a*f,g=l*u,y=l*f;t[0]=d-y*c,t[4]=-o*f,t[8]=g+p*c,t[1]=p+g*c,t[5]=o*u,t[9]=y-d*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let d=o*u,p=o*f,g=c*u,y=c*f;t[0]=a*u,t[4]=g*l-p,t[8]=d*l+y,t[1]=a*f,t[5]=y*l+d,t[9]=p*l-g,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,p=o*l,g=c*a,y=c*l;t[0]=a*u,t[4]=y-d*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=p*f+g,t[10]=d-y*f}else if(e.order==="XZY"){let d=o*a,p=o*l,g=c*a,y=c*l;t[0]=a*u,t[4]=-f,t[8]=l*u,t[1]=d*f+y,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=c*u,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rv,e,Pv)}lookAt(e,t,i){let r=this.elements;return Li.subVectors(e,t),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Ds.crossVectors(i,Li),Ds.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Ds.crossVectors(i,Li)),Ds.normalize(),Mu.crossVectors(Li,Ds),r[0]=Ds.x,r[4]=Mu.x,r[8]=Li.x,r[1]=Ds.y,r[5]=Mu.y,r[9]=Li.y,r[2]=Ds.z,r[6]=Mu.z,r[10]=Li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],c=i[4],a=i[8],l=i[12],u=i[1],f=i[5],d=i[9],p=i[13],g=i[2],y=i[6],x=i[10],h=i[14],M=i[3],T=i[7],m=i[11],v=i[15],_=r[0],w=r[4],A=r[8],S=r[12],b=r[1],C=r[5],P=r[9],E=r[13],R=r[2],L=r[6],O=r[10],G=r[14],H=r[3],xe=r[7],ne=r[11],he=r[15];return s[0]=o*_+c*b+a*R+l*H,s[4]=o*w+c*C+a*L+l*xe,s[8]=o*A+c*P+a*O+l*ne,s[12]=o*S+c*E+a*G+l*he,s[1]=u*_+f*b+d*R+p*H,s[5]=u*w+f*C+d*L+p*xe,s[9]=u*A+f*P+d*O+p*ne,s[13]=u*S+f*E+d*G+p*he,s[2]=g*_+y*b+x*R+h*H,s[6]=g*w+y*C+x*L+h*xe,s[10]=g*A+y*P+x*O+h*ne,s[14]=g*S+y*E+x*G+h*he,s[3]=M*_+T*b+m*R+v*H,s[7]=M*w+T*C+m*L+v*xe,s[11]=M*A+T*P+m*O+v*ne,s[15]=M*S+T*E+m*G+v*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],f=e[6],d=e[10],p=e[14],g=e[3],y=e[7],x=e[11],h=e[15];return g*(+s*a*f-r*l*f-s*c*d+i*l*d+r*c*p-i*a*p)+y*(+t*a*p-t*l*d+s*o*d-r*o*p+r*l*u-s*a*u)+x*(+t*l*f-t*c*p-s*o*f+i*o*p+s*c*u-i*l*u)+h*(-r*c*u-t*a*f+t*c*d+r*o*f-i*o*d+i*a*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=e[9],d=e[10],p=e[11],g=e[12],y=e[13],x=e[14],h=e[15],M=f*x*l-y*d*l+y*a*p-c*x*p-f*a*h+c*d*h,T=g*d*l-u*x*l-g*a*p+o*x*p+u*a*h-o*d*h,m=u*y*l-g*f*l+g*c*p-o*y*p-u*c*h+o*f*h,v=g*f*a-u*y*a-g*c*d+o*y*d+u*c*x-o*f*x,_=t*M+i*T+r*m+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/_;return e[0]=M*w,e[1]=(y*d*s-f*x*s-y*r*p+i*x*p+f*r*h-i*d*h)*w,e[2]=(c*x*s-y*a*s+y*r*l-i*x*l-c*r*h+i*a*h)*w,e[3]=(f*a*s-c*d*s-f*r*l+i*d*l+c*r*p-i*a*p)*w,e[4]=T*w,e[5]=(u*x*s-g*d*s+g*r*p-t*x*p-u*r*h+t*d*h)*w,e[6]=(g*a*s-o*x*s-g*r*l+t*x*l+o*r*h-t*a*h)*w,e[7]=(o*d*s-u*a*s+u*r*l-t*d*l-o*r*p+t*a*p)*w,e[8]=m*w,e[9]=(g*f*s-u*y*s-g*i*p+t*y*p+u*i*h-t*f*h)*w,e[10]=(o*y*s-g*c*s+g*i*l-t*y*l-o*i*h+t*c*h)*w,e[11]=(u*c*s-o*f*s-u*i*l+t*f*l+o*i*p-t*c*p)*w,e[12]=v*w,e[13]=(u*y*r-g*f*r+g*i*d-t*y*d-u*i*x+t*f*x)*w,e[14]=(g*c*r-o*y*r-g*i*a+t*y*a+o*i*x-t*c*x)*w,e[15]=(o*f*r-u*c*r+u*i*a-t*f*a-o*i*d+t*c*d)*w,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,c=e.y,a=e.z,l=s*o,u=s*c;return this.set(l*o+i,l*c-r*a,l*a+r*c,0,l*c+r*a,u*c+i,u*a-r*o,0,l*a-r*c,u*a+r*o,s*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,u=o+o,f=c+c,d=s*l,p=s*u,g=s*f,y=o*u,x=o*f,h=c*f,M=a*l,T=a*u,m=a*f,v=i.x,_=i.y,w=i.z;return r[0]=(1-(y+h))*v,r[1]=(p+m)*v,r[2]=(g-T)*v,r[3]=0,r[4]=(p-m)*_,r[5]=(1-(d+h))*_,r[6]=(x+M)*_,r[7]=0,r[8]=(g+T)*w,r[9]=(x-M)*w,r[10]=(1-(d+y))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=la.set(r[0],r[1],r[2]).length(),o=la.set(r[4],r[5],r[6]).length(),c=la.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],fr.copy(this);let l=1/s,u=1/o,f=1/c;return fr.elements[0]*=l,fr.elements[1]*=l,fr.elements[2]*=l,fr.elements[4]*=u,fr.elements[5]*=u,fr.elements[6]*=u,fr.elements[8]*=f,fr.elements[9]*=f,fr.elements[10]*=f,t.setFromRotationMatrix(fr),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,o,c=dr,a=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),g,y;if(a)g=s/(o-s),y=o*s/(o-s);else if(c===dr)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(c===el)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,c=dr,a=!1){let l=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),g,y;if(a)g=1/(o-s),y=o/(o-s);else if(c===dr)g=-2/(o-s),y=-(o+s)/(o-s);else if(c===el)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},la=new z,fr=new _t,Rv=new z(0,0,0),Pv=new z(1,1,1),Ds=new z,Mu=new z,Li=new z,m1=new _t,g1=new tn,Pn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return m1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(m1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return g1.setFromEuler(this),this.setFromQuaternion(g1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var nl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Iv=0,x1=new z,ua=new tn,es=new _t,Tu=new z,Vc=new z,Dv=new z,Lv=new tn,v1=new z(1,0,0),y1=new z(0,1,0),_1=new z(0,0,1),b1={type:"added"},kv={type:"removed"},fa={type:"childadded",child:null},Gd={type:"childremoved",child:null},Ot=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Pn,i=new tn,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new ht}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(v1,e)}rotateY(e){return this.rotateOnAxis(y1,e)}rotateZ(e){return this.rotateOnAxis(_1,e)}translateOnAxis(e,t){return x1.copy(e).applyQuaternion(this.quaternion),this.position.add(x1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(v1,e)}translateY(e){return this.translateOnAxis(y1,e)}translateZ(e){return this.translateOnAxis(_1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Tu.copy(e):Tu.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(Vc,Tu,this.up):es.lookAt(Tu,Vc,this.up),this.quaternion.setFromRotationMatrix(es),r&&(es.extractRotation(r.matrixWorld),ua.setFromRotationMatrix(es),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(b1),fa.child=e,this.dispatchEvent(fa),fa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kv),Gd.child=e,this.dispatchEvent(Gd),Gd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(b1),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,e,Dv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,Lv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);c.length>0&&(i.geometries=c),a.length>0&&(i.materials=a),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ot.DEFAULT_UP=new z(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hr=new z,ts=new z,Hd=new z,ns=new z,ha=new z,da=new z,S1=new z,Wd=new z,Xd=new z,qd=new z,Yd=new Ft,$d=new Ft,Zd=new Ft,is=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),hr.subVectors(e,t),r.cross(hr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){hr.subVectors(r,t),ts.subVectors(i,t),Hd.subVectors(e,t);let o=hr.dot(hr),c=hr.dot(ts),a=hr.dot(Hd),l=ts.dot(ts),u=ts.dot(Hd),f=o*l-c*c;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(l*a-c*u)*d,g=(o*u-c*a)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,i,r,s,o,c,a){return this.getBarycoord(e,t,i,r,ns)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,ns.x),a.addScaledVector(o,ns.y),a.addScaledVector(c,ns.z),a)}static getInterpolatedAttribute(e,t,i,r,s,o){return Yd.setScalar(0),$d.setScalar(0),Zd.setScalar(0),Yd.fromBufferAttribute(e,t),$d.fromBufferAttribute(e,i),Zd.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Yd,s.x),o.addScaledVector($d,s.y),o.addScaledVector(Zd,s.z),o}static isFrontFacing(e,t,i,r){return hr.subVectors(i,t),ts.subVectors(e,t),hr.cross(ts).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hr.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),hr.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,c;ha.subVectors(r,i),da.subVectors(s,i),Wd.subVectors(e,i);let a=ha.dot(Wd),l=da.dot(Wd);if(a<=0&&l<=0)return t.copy(i);Xd.subVectors(e,r);let u=ha.dot(Xd),f=da.dot(Xd);if(u>=0&&f<=u)return t.copy(r);let d=a*f-u*l;if(d<=0&&a>=0&&u<=0)return o=a/(a-u),t.copy(i).addScaledVector(ha,o);qd.subVectors(e,s);let p=ha.dot(qd),g=da.dot(qd);if(g>=0&&p<=g)return t.copy(s);let y=p*l-a*g;if(y<=0&&l>=0&&g<=0)return c=l/(l-g),t.copy(i).addScaledVector(da,c);let x=u*g-p*f;if(x<=0&&f-u>=0&&p-g>=0)return S1.subVectors(s,r),c=(f-u)/(f-u+(p-g)),t.copy(r).addScaledVector(S1,c);let h=1/(x+y+d);return o=y*h,c=d*h,t.copy(i).addScaledVector(ha,o).addScaledVector(da,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},wu={h:0,s:0,l:0};function Jd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=wt.workingColorSpace){if(e=Tv(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Jd(o,s,e+1/3),this.g=Jd(o,s,e),this.b=Jd(o,s,e-1/3)}return wt.colorSpaceToWorking(this,r),this}setStyle(e,t=Dt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let i=Ig[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return wt.workingToColorSpace(Jn.copy(this),e),Math.round(mt(Jn.r*255,0,255))*65536+Math.round(mt(Jn.g*255,0,255))*256+Math.round(mt(Jn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Jn.copy(this),t);let i=Jn.r,r=Jn.g,s=Jn.b,o=Math.max(i,r,s),c=Math.min(i,r,s),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=u<=.5?f/(o+c):f/(2-o-c),o){case i:a=(r-s)/f+(r<s?6:0);break;case r:a=(s-i)/f+2;break;case s:a=(i-r)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=Dt){wt.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,r=Jn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ls),this.setHSL(Ls.h+e,Ls.s+t,Ls.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ls),e.getHSL(wu);let i=Dd(Ls.h,wu.h,t),r=Dd(Ls.s,wu.s,t),s=Dd(Ls.l,wu.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Je;Je.NAMES=Ig;var Uv=0,Yi=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=mo,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=$u,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mo&&(i.blending=this.blending),this.side!==pr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yu&&(i.blendSrc=this.blendSrc),this.blendDst!==$u&&(i.blendDst=this.blendDst),this.blendEquation!==Ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==go&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==up&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==po&&(i.stencilFail=this.stencilFail),this.stencilZFail!==po&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==po&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let c in s){let a=s[c];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lt=class extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pn=new z,Au=new He,Fv=0,ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ju,this.updateRanges=[],this.gpuType=xr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Au.fromBufferAttribute(this,t),Au.applyMatrix3(e),this.setXY(t,Au.x,Au.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Lr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ju&&(e.usage=this.usage),e}};var il=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var rl=class extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},Nv=0,Xi=new _t,Kd=new Ot,pa=new z,ki=new Ur,Gc=new Ur,Rn=new z,ut=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rp(e)?rl:il)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ht().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,t,i){return Xi.makeTranslation(e,t,i),this.applyMatrix4(Xi),this}scale(e,t,i){return Xi.makeScale(e,t,i),this.applyMatrix4(Xi),this}lookAt(e){return Kd.lookAt(e),Kd.updateMatrix(),this.applyMatrix4(Kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ki.setFromBufferAttribute(s),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ki.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(ki.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];Gc.setFromBufferAttribute(c),this.morphTargetsRelative?(Rn.addVectors(ki.min,Gc.min),ki.expandByPoint(Rn),Rn.addVectors(ki.max,Gc.max),ki.expandByPoint(Rn)):(ki.expandByPoint(Gc.min),ki.expandByPoint(Gc.max))}ki.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Rn));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Rn.fromBufferAttribute(c,l),a&&(pa.fromBufferAttribute(e,l),Rn.add(pa)),r=Math.max(r,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),c=[],a=[];for(let A=0;A<i.count;A++)c[A]=new z,a[A]=new z;let l=new z,u=new z,f=new z,d=new He,p=new He,g=new He,y=new z,x=new z;function h(A,S,b){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,b),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,b),u.sub(l),f.sub(l),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(C),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),c[A].add(y),c[S].add(y),c[b].add(y),a[A].add(x),a[S].add(x),a[b].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,S=M.length;A<S;++A){let b=M[A],C=b.start,P=b.count;for(let E=C,R=C+P;E<R;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let T=new z,m=new z,v=new z,_=new z;function w(A){v.fromBufferAttribute(r,A),_.copy(v);let S=c[A];T.copy(S),T.sub(v.multiplyScalar(v.dot(S))).normalize(),m.crossVectors(_,S);let C=m.dot(a[A])<0?-1:1;o.setXYZW(A,T.x,T.y,T.z,C)}for(let A=0,S=M.length;A<S;++A){let b=M[A],C=b.start,P=b.count;for(let E=C,R=C+P;E<R;E+=3)w(e.getX(E+0)),w(e.getX(E+1)),w(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new z,s=new z,o=new z,c=new z,a=new z,l=new z,u=new z,f=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),y=e.getX(d+1),x=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,x),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),c.fromBufferAttribute(i,g),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,x),c.add(u),a.add(u),l.add(u),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,f=c.normalized,d=new l.constructor(a.length*u),p=0,g=0;for(let y=0,x=a.length;y<x;y++){c.isInterleavedBufferAttribute?p=a[y]*c.data.stride+c.offset:p=a[y]*u;for(let h=0;h<u;h++)d[g++]=l[p++]}return new ft(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let c in r){let a=r[c],l=e(a,i);t.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let u=0,f=l.length;u<f;u++){let d=l[u],p=e(d,i);a.push(p)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let l=i[a];e.data.attributes[a]=l.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(r[a]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},M1=new _t,fo=new Ca,Eu=new Fr,T1=new z,Cu=new z,Ru=new z,Pu=new z,jd=new z,Iu=new z,w1=new z,Du=new z,ct=class extends Ot{constructor(e=new ut,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(s&&c){Iu.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let u=c[a],f=s[a];u!==0&&(jd.fromBufferAttribute(f,e),o?Iu.addScaledVector(jd,u):Iu.addScaledVector(jd.sub(t),u))}t.add(Iu)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eu.copy(i.boundingSphere),Eu.applyMatrix4(s),fo.copy(e.ray).recast(e.near),!(Eu.containsPoint(fo.origin)===!1&&(fo.intersectSphere(Eu,T1)===null||fo.origin.distanceToSquared(T1)>(e.far-e.near)**2))&&(M1.copy(s).invert(),fo.copy(e.ray).applyMatrix4(M1),!(i.boundingBox!==null&&fo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fo)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(c!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let x=d[g],h=o[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let m=M,v=T;m<v;m+=3){let _=c.getX(m),w=c.getX(m+1),A=c.getX(m+2);r=Lu(this,h,e,i,l,u,f,_,w,A),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let x=g,h=y;x<h;x+=3){let M=c.getX(x),T=c.getX(x+1),m=c.getX(x+2);r=Lu(this,o,e,i,l,u,f,M,T,m),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let x=d[g],h=o[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let m=M,v=T;m<v;m+=3){let _=m,w=m+1,A=m+2;r=Lu(this,h,e,i,l,u,f,_,w,A),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let x=g,h=y;x<h;x+=3){let M=x,T=x+1,m=x+2;r=Lu(this,o,e,i,l,u,f,M,T,m),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function Ov(n,e,t,i,r,s,o,c){let a;if(e.side===Gn?a=i.intersectTriangle(o,s,r,!0,c):a=i.intersectTriangle(r,s,o,e.side===pr,c),a===null)return null;Du.copy(c),Du.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Du);return l<t.near||l>t.far?null:{distance:l,point:Du.clone(),object:n}}function Lu(n,e,t,i,r,s,o,c,a,l){n.getVertexPosition(c,Cu),n.getVertexPosition(a,Ru),n.getVertexPosition(l,Pu);let u=Ov(n,e,t,i,Cu,Ru,Pu,w1);if(u){let f=new z;is.getBarycoord(w1,Cu,Ru,Pu,f),r&&(u.uv=is.getInterpolatedAttribute(r,c,a,l,f,new He)),s&&(u.uv1=is.getInterpolatedAttribute(s,c,a,l,f,new He)),o&&(u.normal=is.getInterpolatedAttribute(o,c,a,l,f,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:c,b:a,c:l,normal:new z,materialIndex:0};is.getNormal(Cu,Ru,Pu,d.normal),u.face=d,u.barycoord=f}return u}var mn=class n extends ut{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],l=[],u=[],f=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(f,2));function g(y,x,h,M,T,m,v,_,w,A,S){let b=m/w,C=v/A,P=m/2,E=v/2,R=_/2,L=w+1,O=A+1,G=0,H=0,xe=new z;for(let ne=0;ne<O;ne++){let he=ne*C-E;for(let ce=0;ce<L;ce++){let re=ce*b-P;xe[y]=re*M,xe[x]=he*T,xe[h]=R,l.push(xe.x,xe.y,xe.z),xe[y]=0,xe[x]=0,xe[h]=_>0?1:-1,u.push(xe.x,xe.y,xe.z),f.push(ce/w),f.push(1-ne/A),G+=1}}for(let ne=0;ne<A;ne++)for(let he=0;he<w;he++){let ce=d+he+L*ne,re=d+he+L*(ne+1),we=d+(he+1)+L*(ne+1),pe=d+(he+1)+L*ne;a.push(ce,re,pe),a.push(re,we,pe),H+=6}c.addGroup(p,H,S),p+=H,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=wo(n[t]);for(let r in i)e[r]=i[r]}return e}function Bv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Dg={clone:wo,merge:Qn},zv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zv,this.fragmentShader=Vv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=Bv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},sl=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=dr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ks=new z,A1=new He,E1=new He,Bn=class extends sl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ku*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Id*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ku*2*Math.atan(Math.tan(Id*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,A1,E1),t.subVectors(E1,A1)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Id*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*i/l,r*=o.width/a,i*=o.height/l}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ma=-90,ga=1,tf=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bn(ma,ga,e,t);r.layers=this.layers,this.add(r);let s=new Bn(ma,ga,e,t);s.layers=this.layers,this.add(s);let o=new Bn(ma,ga,e,t);o.layers=this.layers,this.add(o);let c=new Bn(ma,ga,e,t);c.layers=this.layers,this.add(c);let a=new Bn(ma,ga,e,t);a.layers=this.layers,this.add(a);let l=new Bn(ma,ga,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,c,a]=t;for(let l of t)this.remove(l);if(e===dr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===el)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,c,a,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,c),e.setRenderTarget(i,3,r),e.render(t,a),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ol=class extends Kn{constructor(e=[],t=Mo,i,r,s,o,c,a,l,u){super(e,t,i,r,s,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nf=class extends qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ol(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new mn(5,5,5),s=new Et({name:"CubemapFromEquirect",uniforms:wo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:as});s.uniforms.tEquirect.value=t;let o=new ct(r,s),c=t.minFilter;return t.minFilter===Hn&&(t.minFilter=en),new tf(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Vt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gv={type:"move"},Ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,i),h=this._getHandJoint(l,y);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));c!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Gv)))}return c!==null&&(c.visible=r!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},al=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Pa=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},cl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ju,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ui=new z,Ia=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Lr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Lr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Lr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Lr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Lr(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Da=class extends Yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xa,Hc=new z,va=new z,ya=new z,_a=new He,Wc=new He,Lg=new _t,ku=new z,Xc=new z,Uu=new z,C1=new He,Qd=new He,R1=new He,ll=class extends Ot{constructor(e=new Da){if(super(),this.isSprite=!0,this.type="Sprite",xa===void 0){xa=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new cl(t,5);xa.setIndex([0,1,2,0,2,3]),xa.setAttribute("position",new Ia(i,3,0,!1)),xa.setAttribute("uv",new Ia(i,2,3,!1))}this.geometry=xa,this.material=e,this.center=new He(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),va.setFromMatrixScale(this.matrixWorld),Lg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ya.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&va.multiplyScalar(-ya.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Fu(ku.set(-.5,-.5,0),ya,o,va,r,s),Fu(Xc.set(.5,-.5,0),ya,o,va,r,s),Fu(Uu.set(.5,.5,0),ya,o,va,r,s),C1.set(0,0),Qd.set(1,0),R1.set(1,1);let c=e.ray.intersectTriangle(ku,Xc,Uu,!1,Hc);if(c===null&&(Fu(Xc.set(-.5,.5,0),ya,o,va,r,s),Qd.set(0,1),c=e.ray.intersectTriangle(ku,Uu,Xc,!1,Hc),c===null))return;let a=e.ray.origin.distanceTo(Hc);a<e.near||a>e.far||t.push({distance:a,point:Hc.clone(),uv:is.getInterpolation(Hc,ku,Xc,Uu,C1,Qd,R1,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Fu(n,e,t,i,r,s){_a.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Wc.x=s*_a.x-r*_a.y,Wc.y=r*_a.x+s*_a.y):Wc.copy(_a),n.copy(e),n.x+=Wc.x,n.y+=Wc.y,n.applyMatrix4(Lg)}var Vn=class extends Kn{constructor(e=null,t=1,i=1,r,s,o,c,a,l=bi,u=bi,f,d){super(null,o,c,a,l,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class extends ft{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ba=new _t,P1=new _t,Nu=[],I1=new Ur,Hv=new _t,qc=new ct,Yc=new Fr,In=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Hv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ur),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ba),I1.copy(e.boundingBox).applyMatrix4(ba),this.boundingBox.union(I1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ba),Yc.copy(e.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(Yc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let c=0;c<i.length;c++)i[c]=r[o+c]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(qc.geometry=this.geometry,qc.material=this.material,qc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yc.copy(this.boundingSphere),Yc.applyMatrix4(i),e.ray.intersectsSphere(Yc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ba),P1.multiplyMatrices(i,ba),qc.matrixWorld=P1,qc.raycast(e,Nu);for(let o=0,c=Nu.length;o<c;o++){let a=Nu[o];a.instanceId=s,a.object=this,t.push(a)}Nu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(r*this.count),r,this.count,Ha,xr));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=r*e;s[a]=c,s.set(i,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ep=new z,Wv=new z,Xv=new ht,Dr=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ep.subVectors(i,t).cross(Wv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ep),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xv.getNormalMatrix(e),r=this.coplanarPoint(ep).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ho=new Fr,qv=new He(.5,.5),Ou=new z,La=class{constructor(e=new Dr,t=new Dr,i=new Dr,r=new Dr,s=new Dr,o=new Dr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=dr,i=!1){let r=this.planes,s=e.elements,o=s[0],c=s[1],a=s[2],l=s[3],u=s[4],f=s[5],d=s[6],p=s[7],g=s[8],y=s[9],x=s[10],h=s[11],M=s[12],T=s[13],m=s[14],v=s[15];if(r[0].setComponents(l-o,p-u,h-g,v-M).normalize(),r[1].setComponents(l+o,p+u,h+g,v+M).normalize(),r[2].setComponents(l+c,p+f,h+y,v+T).normalize(),r[3].setComponents(l-c,p-f,h-y,v-T).normalize(),i)r[4].setComponents(a,d,x,m).normalize(),r[5].setComponents(l-a,p-d,h-x,v-m).normalize();else if(r[4].setComponents(l-a,p-d,h-x,v-m).normalize(),t===dr)r[5].setComponents(l+a,p+d,h+x,v+m).normalize();else if(t===el)r[5].setComponents(a,d,x,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ho.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ho.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ho)}intersectsSprite(e){ho.center.set(0,0,0);let t=qv.distanceTo(e.center);return ho.radius=.7071067811865476+t,ho.applyMatrix4(e.matrixWorld),this.intersectsSphere(ho)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ou.x=r.normal.x>0?e.max.x:e.min.x,Ou.y=r.normal.y>0?e.max.y:e.min.y,Ou.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ou)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ka=class extends Yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rf=new z,sf=new z,D1=new _t,$c=new Ca,Bu=new Fr,tp=new z,L1=new z,of=class extends Ot{constructor(e=new ut,t=new ka){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)rf.fromBufferAttribute(t,r-1),sf.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=rf.distanceTo(sf);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bu.copy(i.boundingSphere),Bu.applyMatrix4(r),Bu.radius+=s,e.ray.intersectsSphere(Bu)===!1)return;D1.copy(r).invert(),$c.copy(e.ray).applyMatrix4(D1);let c=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=c*c,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=p,x=g-1;y<x;y+=l){let h=u.getX(y),M=u.getX(y+1),T=zu(this,e,$c,a,h,M,y);T&&t.push(T)}if(this.isLineLoop){let y=u.getX(g-1),x=u.getX(p),h=zu(this,e,$c,a,y,x,g-1);h&&t.push(h)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=p,x=g-1;y<x;y+=l){let h=zu(this,e,$c,a,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=zu(this,e,$c,a,g-1,p,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function zu(n,e,t,i,r,s,o){let c=n.geometry.attributes.position;if(rf.fromBufferAttribute(c,r),sf.fromBufferAttribute(c,s),t.distanceSqToSegment(rf,sf,tp,L1)>i)return;tp.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(tp);if(!(l<e.near||l>e.far))return{distance:l,point:L1.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var k1=new z,U1=new z,ul=class extends of{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)k1.fromBufferAttribute(t,r),U1.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+k1.distanceTo(U1);e.setAttribute("lineDistance",new rt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ua=class extends Yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},F1=new _t,fp=new Ca,Vu=new Fr,Gu=new z,os=class extends Ot{constructor(e=new ut,t=new Ua){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vu.copy(i.boundingSphere),Vu.applyMatrix4(r),Vu.radius+=s,e.ray.intersectsSphere(Vu)===!1)return;F1.copy(r).invert(),fp.copy(e.ray).applyMatrix4(F1);let c=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=c*c,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,y=p;g<y;g++){let x=l.getX(g);Gu.fromBufferAttribute(f,x),N1(Gu,x,a,r,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,y=p;g<y;g++)Gu.fromBufferAttribute(f,g),N1(Gu,g,a,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function N1(n,e,t,i,r,s,o){let c=fp.distanceSqToPoint(n);if(c<t){let a=new z;fp.closestPointToPoint(n,a),a.applyMatrix4(i);let l=r.ray.origin.distanceTo(a);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Dn=class extends Kn{constructor(e,t,i,r,s,o,c,a,l){super(e,t,i,r,s,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vo=class extends Kn{constructor(e,t,i=Br,r,s,o,c=bi,a=bi,l,u=Ta,f=1){if(u!==Ta&&u!==Ga)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,c,a,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fl=class extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Nr=class n extends ut{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:a};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],p=[],g=0,y=[],x=i/2,h=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new rt(f,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(p,2));function M(){let m=new z,v=new z,_=0,w=(t-e)/i;for(let A=0;A<=s;A++){let S=[],b=A/s,C=b*(t-e)+e;for(let P=0;P<=r;P++){let E=P/r,R=E*a+c,L=Math.sin(R),O=Math.cos(R);v.x=C*L,v.y=-b*i+x,v.z=C*O,f.push(v.x,v.y,v.z),m.set(L,w,O).normalize(),d.push(m.x,m.y,m.z),p.push(E,1-b),S.push(g++)}y.push(S)}for(let A=0;A<r;A++)for(let S=0;S<s;S++){let b=y[S][A],C=y[S+1][A],P=y[S+1][A+1],E=y[S][A+1];(e>0||S!==0)&&(u.push(b,C,E),_+=3),(t>0||S!==s-1)&&(u.push(C,P,E),_+=3)}l.addGroup(h,_,0),h+=_}function T(m){let v=g,_=new He,w=new z,A=0,S=m===!0?e:t,b=m===!0?1:-1;for(let P=1;P<=r;P++)f.push(0,x*b,0),d.push(0,b,0),p.push(.5,.5),g++;let C=g;for(let P=0;P<=r;P++){let R=P/r*a+c,L=Math.cos(R),O=Math.sin(R);w.x=S*O,w.y=x*b,w.z=S*L,f.push(w.x,w.y,w.z),d.push(0,b,0),_.x=L*.5+.5,_.y=O*.5*b+.5,p.push(_.x,_.y),g++}for(let P=0;P<r;P++){let E=v+P,R=C+P;m===!0?u.push(R,R+1,E):u.push(R+1,R,E),A+=3}l.addGroup(h,A,m===!0?1:2),h+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let c=0,a=s-1,l;for(;c<=a;)if(r=Math.floor(c+(a-c)/2),l=i[r]-o,l<0)c=r+1;else if(l>0)a=r-1;else{a=r;break}if(r=a,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),c=this.getPoint(s),a=t||(o.isVector2?new He:new z);return a.copy(c).sub(o).normalize(),a}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,r=[],s=[],o=[],c=new z,a=new _t;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),c.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),c.crossVectors(r[p-1],r[p]),c.length()>Number.EPSILON){c.normalize();let g=Math.acos(mt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(a.makeRotationAxis(c,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(mt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(a.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hl=class extends $i{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(e,t=new He){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=a-this.aX,p=l-this.aY;a=d*u-p*f+this.aX,l=d*f+p*u+this.aY}return i.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},af=class extends hl{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ip(){let n=0,e=0,t=0,i=0;function r(s,o,c,a){n=s,e=c,t=-3*s+3*o-2*c-a,i=2*s-2*o+c+a}return{initCatmullRom:function(s,o,c,a,l){r(o,c,l*(c-s),l*(a-o))},initNonuniformCatmullRom:function(s,o,c,a,l,u,f){let d=(o-s)/l-(c-s)/(l+u)+(c-o)/u,p=(c-o)/u-(a-o)/(u+f)+(a-c)/f;d*=u,p*=u,r(o,c,d,p)},calc:function(s){let o=s*s,c=o*s;return n+e*s+t*o+i*c}}}var Hu=new z,np=new Ip,ip=new Ip,rp=new Ip,Ui=class extends $i{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,u;this.closed||c>0?l=r[(c-1)%s]:(Hu.subVectors(r[0],r[1]).add(r[0]),l=Hu);let f=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?u=r[(c+2)%s]:(Hu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Hu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),x<1e-4&&(x=y),np.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,y,x),ip.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,y,x),rp.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,y,x)}else this.curveType==="catmullrom"&&(np.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),ip.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),rp.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(np.calc(a),ip.calc(a),rp.calc(a)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function O1(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,c=n*n,a=n*c;return(2*t-2*i+s+o)*a+(-3*t+3*i-2*s-o)*c+s*n+t}function Yv(n,e){let t=1-n;return t*t*e}function $v(n,e){return 2*(1-n)*n*e}function Zv(n,e){return n*n*e}function Jc(n,e,t,i){return Yv(n,e)+$v(n,t)+Zv(n,i)}function Jv(n,e){let t=1-n;return t*t*t*e}function Kv(n,e){let t=1-n;return 3*t*t*n*e}function jv(n,e){return 3*(1-n)*n*n*e}function Qv(n,e){return n*n*n*e}function Kc(n,e,t,i,r){return Jv(n,e)+Kv(n,t)+jv(n,i)+Qv(n,r)}var cf=class extends $i{constructor(e=new He,t=new He,i=new He,r=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new He){let i=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return i.set(Kc(e,r.x,s.x,o.x,c.x),Kc(e,r.y,s.y,o.y,c.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lf=class extends $i{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){let i=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return i.set(Kc(e,r.x,s.x,o.x,c.x),Kc(e,r.y,s.y,o.y,c.y),Kc(e,r.z,s.z,o.z,c.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uf=class extends $i{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ff=class extends $i{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hf=class extends $i{constructor(e=new He,t=new He,i=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new He){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Jc(e,r.x,s.x,o.x),Jc(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends $i{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Jc(e,r.x,s.x,o.x),Jc(e,r.y,s.y,o.y),Jc(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},df=class extends $i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,a=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(O1(c,a.x,l.x,u.x,f.x),O1(c,a.y,l.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new He().fromArray(r))}return this}},ey=Object.freeze({__proto__:null,ArcCurve:af,CatmullRomCurve3:Ui,CubicBezierCurve:cf,CubicBezierCurve3:lf,EllipseCurve:hl,LineCurve:uf,LineCurve3:ff,QuadraticBezierCurve:hf,QuadraticBezierCurve3:dl,SplineCurve:df});var mr=class n extends ut{constructor(e=[new He(0,-.5),new He(.5,0),new He(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=mt(r,0,Math.PI*2);let s=[],o=[],c=[],a=[],l=[],u=1/t,f=new z,d=new He,p=new z,g=new z,y=new z,x=0,h=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:x=e[M+1].x-e[M].x,h=e[M+1].y-e[M].y,p.x=h*1,p.y=-x,p.z=h*0,y.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case e.length-1:a.push(y.x,y.y,y.z);break;default:x=e[M+1].x-e[M].x,h=e[M+1].y-e[M].y,p.x=h*1,p.y=-x,p.z=h*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),a.push(p.x,p.y,p.z),y.copy(g)}for(let M=0;M<=t;M++){let T=i+M*u*r,m=Math.sin(T),v=Math.cos(T);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*m,f.y=e[_].y,f.z=e[_].x*v,o.push(f.x,f.y,f.z),d.x=M/t,d.y=_/(e.length-1),c.push(d.x,d.y);let w=a[3*_+0]*m,A=a[3*_+1],S=a[3*_+0]*v;l.push(w,A,S)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let m=T+M*e.length,v=m,_=m+e.length,w=m+e.length+1,A=m+1;s.push(v,_,A),s.push(w,A,_)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(c,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var qt=class n extends ut{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,c=Math.floor(i),a=Math.floor(r),l=c+1,u=a+1,f=e/c,d=t/a,p=[],g=[],y=[],x=[];for(let h=0;h<u;h++){let M=h*d-o;for(let T=0;T<l;T++){let m=T*f-s;g.push(m,-M,0),y.push(0,0,1),x.push(T/c),x.push(1-h/a)}}for(let h=0;h<a;h++)for(let M=0;M<c;M++){let T=M+l*h,m=M+l*(h+1),v=M+1+l*(h+1),_=M+1+l*h;p.push(T,m,_),p.push(m,v,_)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},pl=class n extends ut{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let c=[],a=[],l=[],u=[],f=e,d=(t-e)/r,p=new z,g=new He;for(let y=0;y<=r;y++){for(let x=0;x<=i;x++){let h=s+x/i*o;p.x=f*Math.cos(h),p.y=f*Math.sin(h),a.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}f+=d}for(let y=0;y<r;y++){let x=y*(i+1);for(let h=0;h<i;h++){let M=h+x,T=M,m=M+i+1,v=M+i+2,_=M+1;c.push(T,m,_),c.push(m,v,_)}}this.setIndex(c),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var gn=class n extends ut{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+c,Math.PI),l=0,u=[],f=new z,d=new z,p=[],g=[],y=[],x=[];for(let h=0;h<=i;h++){let M=[],T=h/i,m=0;h===0&&o===0?m=.5/t:h===i&&a===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let _=v/t;f.x=-e*Math.cos(r+_*s)*Math.sin(o+T*c),f.y=e*Math.cos(o+T*c),f.z=e*Math.sin(r+_*s)*Math.sin(o+T*c),g.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),x.push(_+m,1-T),M.push(l++)}u.push(M)}for(let h=0;h<i;h++)for(let M=0;M<t;M++){let T=u[h][M+1],m=u[h][M],v=u[h+1][M],_=u[h+1][M+1];(h!==0||o>0)&&p.push(T,m,_),(h!==i-1||a<Math.PI)&&p.push(m,v,_)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kt=class n extends ut{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],a=[],l=[],u=new z,f=new z,d=new z;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){let y=g/r*s,x=p/i*Math.PI*2;f.x=(e+t*Math.cos(x))*Math.cos(y),f.y=(e+t*Math.cos(x))*Math.sin(y),f.z=t*Math.sin(x),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(f,u).normalize(),a.push(d.x,d.y,d.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){let y=(r+1)*p+g-1,x=(r+1)*(p-1)+g-1,h=(r+1)*(p-1)+g,M=(r+1)*p+g;o.push(y,x,M),o.push(x,h,M)}this.setIndex(o),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Os=class n extends ut{constructor(e=new dl(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new z,a=new z,l=new He,u=new z,f=[],d=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new rt(f,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(p,2));function y(){for(let T=0;T<t;T++)x(T);x(s===!1?t:0),M(),h()}function x(T){u=e.getPointAt(T/t,u);let m=o.normals[T],v=o.binormals[T];for(let _=0;_<=r;_++){let w=_/r*Math.PI*2,A=Math.sin(w),S=-Math.cos(w);a.x=S*m.x+A*v.x,a.y=S*m.y+A*v.y,a.z=S*m.z+A*v.z,a.normalize(),d.push(a.x,a.y,a.z),c.x=u.x+i*a.x,c.y=u.y+i*a.y,c.z=u.z+i*a.z,f.push(c.x,c.y,c.z)}}function h(){for(let T=1;T<=t;T++)for(let m=1;m<=r;m++){let v=(r+1)*(T-1)+(m-1),_=(r+1)*T+(m-1),w=(r+1)*T+m,A=(r+1)*(T-1)+m;g.push(v,_,A),g.push(_,w,A)}}function M(){for(let T=0;T<=t;T++)for(let m=0;m<=r;m++)l.x=T/t,l.y=m/r,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ey[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Mt=class extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ml=class extends Yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pf=class extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mf=class extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wu(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ty(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var yo=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(i=2,s=c);for(let a=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let c=i+o>>>1;e<t[c]?o=c:i=c+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gf=class extends yo{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ap,endingEnd:ap}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case cp:s=e,c=2*t-i;break;case lp:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=i}if(a===void 0)switch(this.getSettings_().endingEnd){case cp:o=e,a=2*i-t;break;case lp:o=1,a=i+r[1]-r[0];break;default:o=e-1,a=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),y=g*g,x=y*g,h=-d*x+2*d*y-d*g,M=(1+d)*x+(-1.5-2*d)*y+(-.5+d)*g+1,T=(-1-p)*x+(1.5+p)*y+.5*g,m=p*x-p*y;for(let v=0;v!==c;++v)s[v]=h*o[u+v]+M*o[l+v]+T*o[a+v]+m*o[f+v];return s}},xf=class extends yo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==c;++d)s[d]=o[l+d]*f+o[a+d]*u;return s}},vf=class extends yo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wu(t,this.TimeBufferType),this.values=Wu(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Wu(e.times,Array),values:Wu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jc:t=this.InterpolantFactoryMethodDiscrete;break;case Zu:t=this.InterpolantFactoryMethodLinear;break;case Xu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jc;case this.InterpolantFactoryMethodLinear:return Zu;case this.InterpolantFactoryMethodSmooth:return Xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=i[c];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&ty(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Xu,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(r)a=!0;else{let f=c*i,d=f-i,p=f+i;for(let g=0;g!==i;++g){let y=t[f+g];if(y!==t[d+g]||y!==t[p+g]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let f=c*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let c=s*i,a=o*i,l=0;l!==i;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Zu;var Bs=class extends Fi{constructor(e,t,i){super(e,t,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=jc;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}};yf.prototype.ValueTypeName="color";var _f=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}};_f.prototype.ValueTypeName="number";var bf=class extends yo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(i-t)/(r-t),l=e*c;for(let u=l+c;l!==u;l+=4)tn.slerpFlat(s,0,o,l-c,o,l,a);return s}},gl=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}};gl.prototype.ValueTypeName="quaternion";gl.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends Fi{constructor(e,t,i){super(e,t,i)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=jc;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}};Sf.prototype.ValueTypeName="vector";var qu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Mf=class{constructor(e,t,i){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){c++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},kg=new Mf,Fa=class{constructor(e){this.manager=e!==void 0?e:kg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=new WeakMap,Tf=class extends Fa{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=qu.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=Sa.get(o);f===void 0&&(f=[],Sa.set(o,f)),f.push({onLoad:t,onError:r})}return o}let c=wa("img");function a(){u(),t&&t(this);let f=Sa.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}Sa.delete(this),s.manager.itemEnd(e)}function l(f){u(),r&&r(f),qu.remove(`image:${e}`);let d=Sa.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(f)}Sa.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),qu.add(`image:${e}`,c),s.manager.itemStart(e),c.src=e,c}};var _o=class extends Fa{constructor(e){super(e)}load(e,t,i,r){let s=new Kn,o=new Tf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Na=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xl=class extends Na{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sp=new _t,B1=new z,z1=new z,wf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=gr,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;B1.setFromMatrixPosition(e.matrixWorld),t.position.copy(B1),z1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(z1),t.updateMatrixWorld(),sp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sp,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var V1=new _t,Zc=new z,op=new z,hp=class extends wf{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Zc.setFromMatrixPosition(e.matrixWorld),i.position.copy(Zc),op.copy(i.position),op.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(op),i.updateMatrixWorld(),r.makeTranslation(-Zc.x,-Zc.y,-Zc.z),V1.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(V1,i.coordinateSystem,i.reversedDepth)}},bo=class extends Na{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new hp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},So=class extends sl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,c=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dp=class extends wf{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vl=class extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new dp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Si=class extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Af=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Dp="\\[\\]\\.:\\/",ny=new RegExp("["+Dp+"]","g"),Lp="[^"+Dp+"]",iy="[^"+Dp.replace("\\.","")+"]",ry=/((?:WC+[\/:])*)/.source.replace("WC",Lp),sy=/(WCOD+)?/.source.replace("WCOD",iy),oy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lp),ay=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lp),cy=new RegExp("^"+ry+sy+oy+ay+"$"),ly=["material","materials","bones","map"],pp=class{constructor(e,t,i){let r=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ny,"")}static parseTrackName(e){let t=cy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ly.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=i(c.children);if(a)return a}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=pp;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sT=new Float32Array(1);function kp(n,e,t,i){let r=uy(i);switch(t){case Tp:return n*e;case Ha:return n*e/r.components*r.byteLength;case zf:return n*e/r.components*r.byteLength;case Ap:return n*e*2/r.components*r.byteLength;case Vf:return n*e*2/r.components*r.byteLength;case wp:return n*e*3/r.components*r.byteLength;case fi:return n*e*4/r.components*r.byteLength;case Gf:return n*e*4/r.components*r.byteLength;case Sl:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wf:case qf:return Math.max(n,16)*Math.max(e,8)/4;case Hf:case Xf:return Math.max(n,8)*Math.max(e,8)/2;case Yf:case $f:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ch:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uh:case fh:case hh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dh:case ph:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mh:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uy(n){switch(n){case gr:case _p:return{byteLength:1,components:1};case Ba:case bp:case za:return{byteLength:2,components:1};case Of:case Bf:return{byteLength:2,components:4};case Br:case Nf:case xr:return{byteLength:4,components:1};case Sp:case Mp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function r2(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function my(n){let e=new WeakMap;function t(c,a){let l=c.array,u=c.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(a,d),n.bufferData(a,l,u),c.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)c.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,a,l){let u=a.array,f=a.updateRanges;if(n.bindBuffer(l,c),f.length===0)n.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],y=f[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,f[d]=y)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let y=f[p];n.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}a.clearUpdateRanges()}a.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);let a=e.get(c);a&&(n.deleteBuffer(a.buffer),e.delete(c))}function o(c,a){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=e.get(c);if(l===void 0)e.set(c,t(c,a));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,c,a),l.version=c.version}}return{get:r,remove:s,update:o}}var gy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_y=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,by=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,My=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ty=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,wy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ey=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ry=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Py=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Oy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,By=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$y=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ky=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,r_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,c_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,l_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,p_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,m_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,g_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,x_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,w_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,D_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,k_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,B_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,X_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,eb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ob=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ab=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ub=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_b=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Tb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Pb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ib=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Db=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ub=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Fb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Nb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ob=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$b=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dt={alphahash_fragment:gy,alphahash_pars_fragment:xy,alphamap_fragment:vy,alphamap_pars_fragment:yy,alphatest_fragment:_y,alphatest_pars_fragment:by,aomap_fragment:Sy,aomap_pars_fragment:My,batching_pars_vertex:Ty,batching_vertex:wy,begin_vertex:Ay,beginnormal_vertex:Ey,bsdfs:Cy,iridescence_fragment:Ry,bumpmap_pars_fragment:Py,clipping_planes_fragment:Iy,clipping_planes_pars_fragment:Dy,clipping_planes_pars_vertex:Ly,clipping_planes_vertex:ky,color_fragment:Uy,color_pars_fragment:Fy,color_pars_vertex:Ny,color_vertex:Oy,common:By,cube_uv_reflection_fragment:zy,defaultnormal_vertex:Vy,displacementmap_pars_vertex:Gy,displacementmap_vertex:Hy,emissivemap_fragment:Wy,emissivemap_pars_fragment:Xy,colorspace_fragment:qy,colorspace_pars_fragment:Yy,envmap_fragment:$y,envmap_common_pars_fragment:Zy,envmap_pars_fragment:Jy,envmap_pars_vertex:Ky,envmap_physical_pars_fragment:c_,envmap_vertex:jy,fog_vertex:Qy,fog_pars_vertex:e_,fog_fragment:t_,fog_pars_fragment:n_,gradientmap_pars_fragment:i_,lightmap_pars_fragment:r_,lights_lambert_fragment:s_,lights_lambert_pars_fragment:o_,lights_pars_begin:a_,lights_toon_fragment:l_,lights_toon_pars_fragment:u_,lights_phong_fragment:f_,lights_phong_pars_fragment:h_,lights_physical_fragment:d_,lights_physical_pars_fragment:p_,lights_fragment_begin:m_,lights_fragment_maps:g_,lights_fragment_end:x_,logdepthbuf_fragment:v_,logdepthbuf_pars_fragment:y_,logdepthbuf_pars_vertex:__,logdepthbuf_vertex:b_,map_fragment:S_,map_pars_fragment:M_,map_particle_fragment:T_,map_particle_pars_fragment:w_,metalnessmap_fragment:A_,metalnessmap_pars_fragment:E_,morphinstance_vertex:C_,morphcolor_vertex:R_,morphnormal_vertex:P_,morphtarget_pars_vertex:I_,morphtarget_vertex:D_,normal_fragment_begin:L_,normal_fragment_maps:k_,normal_pars_fragment:U_,normal_pars_vertex:F_,normal_vertex:N_,normalmap_pars_fragment:O_,clearcoat_normal_fragment_begin:B_,clearcoat_normal_fragment_maps:z_,clearcoat_pars_fragment:V_,iridescence_pars_fragment:G_,opaque_fragment:H_,packing:W_,premultiplied_alpha_fragment:X_,project_vertex:q_,dithering_fragment:Y_,dithering_pars_fragment:$_,roughnessmap_fragment:Z_,roughnessmap_pars_fragment:J_,shadowmap_pars_fragment:K_,shadowmap_pars_vertex:j_,shadowmap_vertex:Q_,shadowmask_pars_fragment:eb,skinbase_vertex:tb,skinning_pars_vertex:nb,skinning_vertex:ib,skinnormal_vertex:rb,specularmap_fragment:sb,specularmap_pars_fragment:ob,tonemapping_fragment:ab,tonemapping_pars_fragment:cb,transmission_fragment:lb,transmission_pars_fragment:ub,uv_pars_fragment:fb,uv_pars_vertex:hb,uv_vertex:db,worldpos_vertex:pb,background_vert:mb,background_frag:gb,backgroundCube_vert:xb,backgroundCube_frag:vb,cube_vert:yb,cube_frag:_b,depth_vert:bb,depth_frag:Sb,distanceRGBA_vert:Mb,distanceRGBA_frag:Tb,equirect_vert:wb,equirect_frag:Ab,linedashed_vert:Eb,linedashed_frag:Cb,meshbasic_vert:Rb,meshbasic_frag:Pb,meshlambert_vert:Ib,meshlambert_frag:Db,meshmatcap_vert:Lb,meshmatcap_frag:kb,meshnormal_vert:Ub,meshnormal_frag:Fb,meshphong_vert:Nb,meshphong_frag:Ob,meshphysical_vert:Bb,meshphysical_frag:zb,meshtoon_vert:Vb,meshtoon_frag:Gb,points_vert:Hb,points_frag:Wb,shadow_vert:Xb,shadow_frag:qb,sprite_vert:Yb,sprite_frag:$b},We={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},zr={basic:{uniforms:Qn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Qn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Je(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Qn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Qn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Qn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Je(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Qn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Qn([We.points,We.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Qn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Qn([We.common,We.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Qn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Qn([We.sprite,We.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Qn([We.common,We.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Qn([We.lights,We.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};zr.physical={uniforms:Qn([zr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var vh={r:0,b:0,g:0},Ao=new Pn,Zb=new _t;function Jb(n,e,t,i,r,s,o){let c=new Je(0),a=s===!0?0:1,l,u,f=null,d=0,p=null;function g(T){let m=T.isScene===!0?T.background:null;return m&&m.isTexture&&(m=(T.backgroundBlurriness>0?t:e).get(m)),m}function y(T){let m=!1,v=g(T);v===null?h(c,a):v&&v.isColor&&(h(v,1),m=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(T,m){let v=g(m);v&&(v.isCubeTexture||v.mapping===_l)?(u===void 0&&(u=new ct(new mn(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:wo(zr.backgroundCube.uniforms),vertexShader:zr.backgroundCube.vertexShader,fragmentShader:zr.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ao.copy(m.backgroundRotation),Ao.x*=-1,Ao.y*=-1,Ao.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ao.y*=-1,Ao.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(Ao)),u.material.toneMapped=wt.getTransfer(v.colorSpace)!==Nt,(f!==v||d!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=v,d=v.version,p=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ct(new qt(2,2),new Et({name:"BackgroundMaterial",uniforms:wo(zr.background.uniforms),vertexShader:zr.background.vertexShader,fragmentShader:zr.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=wt.getTransfer(v.colorSpace)!==Nt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,p=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function h(T,m){T.getRGB(vh,Pp(n)),i.buffers.color.setClear(vh.r,vh.g,vh.b,m,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return c},setClearColor:function(T,m=1){c.set(T),a=m,h(c,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,h(c,a)},render:y,addToRenderList:x,dispose:M}}function Kb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function c(b,C,P,E,R){let L=!1,O=f(E,P,C);s!==O&&(s=O,l(s.object)),L=p(b,E,P,R),L&&g(b,E,P,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,m(b,C,P,E),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function a(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,C,P){let E=P.wireframe===!0,R=i[b.id];R===void 0&&(R={},i[b.id]=R);let L=R[C.id];L===void 0&&(L={},R[C.id]=L);let O=L[E];return O===void 0&&(O=d(a()),L[E]=O),O}function d(b){let C=[],P=[],E=[];for(let R=0;R<t;R++)C[R]=0,P[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:E,object:b,attributes:{},index:null}}function p(b,C,P,E){let R=s.attributes,L=C.attributes,O=0,G=P.getAttributes();for(let H in G)if(G[H].location>=0){let ne=R[H],he=L[H];if(he===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(he=b.instanceColor)),ne===void 0||ne.attribute!==he||he&&ne.data!==he.data)return!0;O++}return s.attributesNum!==O||s.index!==E}function g(b,C,P,E){let R={},L=C.attributes,O=0,G=P.getAttributes();for(let H in G)if(G[H].location>=0){let ne=L[H];ne===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor));let he={};he.attribute=ne,ne&&ne.data&&(he.data=ne.data),R[H]=he,O++}s.attributes=R,s.attributesNum=O,s.index=E}function y(){let b=s.newAttributes;for(let C=0,P=b.length;C<P;C++)b[C]=0}function x(b){h(b,0)}function h(b,C){let P=s.newAttributes,E=s.enabledAttributes,R=s.attributeDivisors;P[b]=1,E[b]===0&&(n.enableVertexAttribArray(b),E[b]=1),R[b]!==C&&(n.vertexAttribDivisor(b,C),R[b]=C)}function M(){let b=s.newAttributes,C=s.enabledAttributes;for(let P=0,E=C.length;P<E;P++)C[P]!==b[P]&&(n.disableVertexAttribArray(P),C[P]=0)}function T(b,C,P,E,R,L,O){O===!0?n.vertexAttribIPointer(b,C,P,R,L):n.vertexAttribPointer(b,C,P,E,R,L)}function m(b,C,P,E){y();let R=E.attributes,L=P.getAttributes(),O=C.defaultAttributeValues;for(let G in L){let H=L[G];if(H.location>=0){let xe=R[G];if(xe===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(xe=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(xe=b.instanceColor)),xe!==void 0){let ne=xe.normalized,he=xe.itemSize,ce=e.get(xe);if(ce===void 0)continue;let re=ce.buffer,we=ce.type,pe=ce.bytesPerElement,X=we===n.INT||we===n.UNSIGNED_INT||xe.gpuType===Nf;if(xe.isInterleavedBufferAttribute){let W=xe.data,me=W.stride,Se=xe.offset;if(W.isInstancedInterleavedBuffer){for(let Ce=0;Ce<H.locationSize;Ce++)h(H.location+Ce,W.meshPerAttribute);b.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ce=0;Ce<H.locationSize;Ce++)x(H.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,re);for(let Ce=0;Ce<H.locationSize;Ce++)T(H.location+Ce,he/H.locationSize,we,ne,me*pe,(Se+he/H.locationSize*Ce)*pe,X)}else{if(xe.isInstancedBufferAttribute){for(let W=0;W<H.locationSize;W++)h(H.location+W,xe.meshPerAttribute);b.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let W=0;W<H.locationSize;W++)x(H.location+W);n.bindBuffer(n.ARRAY_BUFFER,re);for(let W=0;W<H.locationSize;W++)T(H.location+W,he/H.locationSize,we,ne,he*pe,he/H.locationSize*W*pe,X)}}else if(O!==void 0){let ne=O[G];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(H.location,ne);break;case 3:n.vertexAttrib3fv(H.location,ne);break;case 4:n.vertexAttrib4fv(H.location,ne);break;default:n.vertexAttrib1fv(H.location,ne)}}}}M()}function v(){A();for(let b in i){let C=i[b];for(let P in C){let E=C[P];for(let R in E)u(E[R].object),delete E[R];delete C[P]}delete i[b]}}function _(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let P in C){let E=C[P];for(let R in E)u(E[R].object),delete E[R];delete C[P]}delete i[b.id]}function w(b){for(let C in i){let P=i[C];if(P[b.id]===void 0)continue;let E=P[b.id];for(let R in E)u(E[R].object),delete E[R];delete P[b.id]}}function A(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:A,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:x,disableUnusedAttributes:M}}function jb(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function c(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,i,1)}function a(l,u,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y]*d[y];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=a}function Qb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==fi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(w){let A=w===za&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==gr&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==xr&&!A)}function a(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),m=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=g>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:m,vertexTextures:v,maxSamples:_}}function e3(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Dr,c=new ht,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,y=f.clipIntersection,x=f.clipShadows,h=n.get(f);if(!r||g===null||g.length===0||s&&!x)s?u(null):l();else{let M=s?0:i,T=M*4,m=h.clippingState||null;a.value=m,m=u(g,d,T,p);for(let v=0;v!==T;++v)m[v]=t[v];h.clippingState=m,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,g){let y=f!==null?f.length:0,x=null;if(y!==0){if(x=a.value,g!==!0||x===null){let h=p+y*4,M=d.matrixWorldInverse;c.getNormalMatrix(M),(x===null||x.length<h)&&(x=new Float32Array(h));for(let T=0,m=p;T!==y;++T,m+=4)o.copy(f[T]).applyMatrix4(M,c),o.normal.toArray(x,m),x[m+3]=o.constant}a.value=x,a.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}function t3(n){let e=new WeakMap;function t(o,c){return c===Oa?o.mapping=Mo:c===Uf&&(o.mapping=To),o}function i(o){if(o&&o.isTexture){let c=o.mapping;if(c===Oa||c===Uf)if(e.has(o)){let a=e.get(o).texture;return t(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let l=new nf(a.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let c=o.target;c.removeEventListener("dispose",r);let a=e.get(c);a!==void 0&&(e.delete(c),a.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Xa=4,Ug=[.125,.215,.35,.446,.526,.582],Ro=20,Up=new So,Fg=new Je,Fp=null,Np=0,Op=0,Bp=!1,Co=(1+Math.sqrt(5))/2,Wa=1/Co,Ng=[new z(-Co,Wa,0),new z(Co,Wa,0),new z(-Wa,0,Co),new z(Wa,0,Co),new z(0,Co,-Wa),new z(0,Co,Wa),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],n3=new z,bh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:c=n3}=s;Fp=this._renderer.getRenderTarget(),Np=this._renderer.getActiveCubeFace(),Op=this._renderer.getActiveMipmapLevel(),Bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a,c),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fp,Np,Op),this._renderer.xr.enabled=Bp,e.scissorTest=!1,yh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mo||e.mapping===To?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fp=this._renderer.getRenderTarget(),Np=this._renderer.getActiveCubeFace(),Op=this._renderer.getActiveMipmapLevel(),Bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:za,format:fi,colorSpace:xo,depthBuffer:!1},r=Og(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Og(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i3(s)),this._blurMaterial=r3(s,e,t)}return r}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,Up)}_sceneToCubeUV(e,t,i,r,s){let a=new Bn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Fg),f.toneMapping=cs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let y=new Lt({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),x=new ct(new mn,y),h=!1,M=e.background;M?M.isColor&&(y.color.copy(M),e.background=null,h=!0):(y.color.copy(Fg),h=!0);for(let T=0;T<6;T++){let m=T%3;m===0?(a.up.set(0,l[T],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+u[T],s.y,s.z)):m===1?(a.up.set(0,0,l[T]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+u[T],s.z)):(a.up.set(0,l[T],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+u[T]));let v=this._cubeSize;yh(r,m*v,T>2?v:0,v,v),f.setRenderTarget(r),h&&f.render(x,a),f.render(e,a)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Mo||e.mapping===To;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bg());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],s),c=s.uniforms;c.envMap.value=e;let a=this._cubeSize;yh(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(o,Up)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),c=Ng[(r-s-1)%Ng.length];this._blur(e,s-1,s,o,c)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,c){let a=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ct(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ro-1),y=s/g,x=isFinite(s)?1+Math.floor(u*y):Ro;x>Ro&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ro}`);let h=[],M=0;for(let w=0;w<Ro;++w){let A=w/y,S=Math.exp(-A*A/2);h.push(S),w===0?M+=S:w<x&&(M+=2*S)}for(let w=0;w<h.length;w++)h[w]=h[w]/M;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=h,d.latitudinal.value=o==="latitudinal",c&&(d.poleAxis.value=c);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-i;let m=this._sizeLods[r],v=3*m*(r>T-Xa?r-T+Xa:0),_=4*(this._cubeSize-m);yh(t,v,_,3*m,2*m),a.setRenderTarget(t),a.render(f,Up)}};function i3(n){let e=[],t=[],i=[],r=n,s=n-Xa+1+Ug.length;for(let o=0;o<s;o++){let c=Math.pow(2,r);t.push(c);let a=1/c;o>n-Xa?a=Ug[o-n+Xa-1]:o===0&&(a=0),i.push(a);let l=1/(c-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,y=3,x=2,h=1,M=new Float32Array(y*g*p),T=new Float32Array(x*g*p),m=new Float32Array(h*g*p);for(let _=0;_<p;_++){let w=_%3*2/3-1,A=_>2?0:-1,S=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];M.set(S,y*g*_),T.set(d,x*g*_);let b=[_,_,_,_,_,_];m.set(b,h*g*_)}let v=new ut;v.setAttribute("position",new ft(M,y)),v.setAttribute("uv",new ft(T,x)),v.setAttribute("faceIndex",new ft(m,h)),e.push(v),r>Xa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Og(n,e,t){let i=new qi(n,e,t);return i.texture.mapping=_l,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function r3(n,e,t){let i=new Float32Array(Ro),r=new z(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:Ro,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Bg(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function zg(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Zp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function s3(n){let e=new WeakMap,t=null;function i(c){if(c&&c.isTexture){let a=c.mapping,l=a===Oa||a===Uf,u=a===Mo||a===To;if(l||u){let f=e.get(c),d=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return t===null&&(t=new bh(n)),f=l?t.fromEquirectangular(c,f):t.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),f.texture;if(f!==void 0)return f.texture;{let p=c.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new bh(n)),f=l?t.fromEquirectangular(c):t.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,e.set(c,f),c.addEventListener("dispose",s),f.texture):null}}}return c}function r(c){let a=0,l=6;for(let u=0;u<l;u++)c[u]!==void 0&&a++;return a===l}function s(c){let a=c.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function o3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Aa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function a3(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function a(f){let d=f.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,g=f.attributes.position,y=0;if(p!==null){let M=p.array;y=p.version;for(let T=0,m=M.length;T<m;T+=3){let v=M[T+0],_=M[T+1],w=M[T+2];d.push(v,_,_,w,w,v)}}else if(g!==void 0){let M=g.array;y=g.version;for(let T=0,m=M.length/3-1;T<m;T+=3){let v=T+0,_=T+1,w=T+2;d.push(v,_,_,w,w,v)}}else return;let x=new(Rp(d)?rl:il)(d,1);x.version=y;let h=s.get(f);h&&e.remove(h),s.set(f,x)}function u(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:c,update:a,getWireframeAttribute:u}}function c3(n,e,t){let i;function r(d){i=d}let s,o;function c(d){s=d.type,o=d.bytesPerElement}function a(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let x=0;for(let h=0;h<g;h++)x+=p[h];t.update(x,i,1)}function f(d,p,g,y){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let h=0;h<d.length;h++)l(d[h]/o,p[h],y[h]);else{x.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,y,0,g);let h=0;for(let M=0;M<g;M++)h+=p[M]*y[M];t.update(h,i,1)}}this.setMode=r,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function l3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,c){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=c*(s/3);break;case n.LINES:t.lines+=c*(s/2);break;case n.LINE_STRIP:t.lines+=c*(s-1);break;case n.LINE_LOOP:t.lines+=c*s;break;case n.POINTS:t.points+=c*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function u3(n,e,t){let i=new WeakMap,r=new Ft;function s(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(c);if(d===void 0||d.count!==f){let S=function(){w.dispose(),i.delete(c),c.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],h=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let m=c.attributes.position.count*T,v=1;m>e.maxTextureSize&&(v=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let _=new Float32Array(m*v*4*f),w=new tl(_,m,v,f);w.type=xr,w.needsUpdate=!0;let A=T*4;for(let b=0;b<f;b++){let C=x[b],P=h[b],E=M[b],R=m*v*4*b;for(let L=0;L<C.count;L++){let O=L*A;p===!0&&(r.fromBufferAttribute(C,L),_[R+O+0]=r.x,_[R+O+1]=r.y,_[R+O+2]=r.z,_[R+O+3]=0),g===!0&&(r.fromBufferAttribute(P,L),_[R+O+4]=r.x,_[R+O+5]=r.y,_[R+O+6]=r.z,_[R+O+7]=0),y===!0&&(r.fromBufferAttribute(E,L),_[R+O+8]=r.x,_[R+O+9]=r.y,_[R+O+10]=r.z,_[R+O+11]=E.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new He(m,v)},i.set(c,d),c.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=c.morphTargetsRelative?1:1-p;a.getUniforms().setValue(n,"morphTargetBaseInfluence",g),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function f3(n,e,t,i){let r=new WeakMap;function s(a){let l=i.render.frame,u=a.geometry,f=e.get(a,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),r.get(a)!==l&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,l))),a.isSkinnedMesh){let d=a.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function c(a){let l=a.target;l.removeEventListener("dispose",c),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var s2=new Kn,Vg=new vo(1,1),o2=new tl,a2=new ef,c2=new ol,Gg=[],Hg=[],Wg=new Float32Array(16),Xg=new Float32Array(9),qg=new Float32Array(4);function Ya(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Gg[r];if(s===void 0&&(s=new Float32Array(r),Gg[r]=s),e!==0){i.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,n[o].toArray(s,c)}return s}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mh(n,e){let t=Hg[e];t===void 0&&(t=new Int32Array(e),Hg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function h3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function d3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function p3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function m3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function g3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(Sn(t,i))return;qg.set(i),n.uniformMatrix2fv(this.addr,!1,qg),Mn(t,i)}}function x3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(Sn(t,i))return;Xg.set(i),n.uniformMatrix3fv(this.addr,!1,Xg),Mn(t,i)}}function v3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(Sn(t,i))return;Wg.set(i),n.uniformMatrix4fv(this.addr,!1,Wg),Mn(t,i)}}function y3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function b3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function S3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function M3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function w3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function A3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function E3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Vg.compareFunction=Ep,s=Vg):s=s2,t.setTexture2D(e||s,r)}function C3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||a2,r)}function R3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||c2,r)}function P3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||o2,r)}function I3(n){switch(n){case 5126:return h3;case 35664:return d3;case 35665:return p3;case 35666:return m3;case 35674:return g3;case 35675:return x3;case 35676:return v3;case 5124:case 35670:return y3;case 35667:case 35671:return _3;case 35668:case 35672:return b3;case 35669:case 35673:return S3;case 5125:return M3;case 36294:return T3;case 36295:return w3;case 36296:return A3;case 35678:case 36198:case 36298:case 36306:case 35682:return E3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return R3;case 36289:case 36303:case 36311:case 36292:return P3}}function D3(n,e){n.uniform1fv(this.addr,e)}function L3(n,e){let t=Ya(e,this.size,2);n.uniform2fv(this.addr,t)}function k3(n,e){let t=Ya(e,this.size,3);n.uniform3fv(this.addr,t)}function U3(n,e){let t=Ya(e,this.size,4);n.uniform4fv(this.addr,t)}function F3(n,e){let t=Ya(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function N3(n,e){let t=Ya(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function O3(n,e){let t=Ya(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B3(n,e){n.uniform1iv(this.addr,e)}function z3(n,e){n.uniform2iv(this.addr,e)}function V3(n,e){n.uniform3iv(this.addr,e)}function G3(n,e){n.uniform4iv(this.addr,e)}function H3(n,e){n.uniform1uiv(this.addr,e)}function W3(n,e){n.uniform2uiv(this.addr,e)}function X3(n,e){n.uniform3uiv(this.addr,e)}function q3(n,e){n.uniform4uiv(this.addr,e)}function Y3(n,e,t){let i=this.cache,r=e.length,s=Mh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s2,s[o])}function $3(n,e,t){let i=this.cache,r=e.length,s=Mh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||a2,s[o])}function Z3(n,e,t){let i=this.cache,r=e.length,s=Mh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||c2,s[o])}function J3(n,e,t){let i=this.cache,r=e.length,s=Mh(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||o2,s[o])}function K3(n){switch(n){case 5126:return D3;case 35664:return L3;case 35665:return k3;case 35666:return U3;case 35674:return F3;case 35675:return N3;case 35676:return O3;case 5124:case 35670:return B3;case 35667:case 35671:return z3;case 35668:case 35672:return V3;case 35669:case 35673:return G3;case 5125:return H3;case 36294:return W3;case 36295:return X3;case 36296:return q3;case 35678:case 36198:case 36298:case 36306:case 35682:return Y3;case 35679:case 36299:case 36307:return $3;case 35680:case 36300:case 36308:case 36293:return Z3;case 36289:case 36303:case 36311:case 36292:return J3}}var Vp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I3(t.type)}},Gp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K3(t.type)}},Hp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let c=r[s];c.setValue(e,t[c.id],i)}}},zp=/(\w+)(\])?(\[|\.)?/g;function Yg(n,e){n.seq.push(e),n.map[e.id]=e}function j3(n,e,t){let i=n.name,r=i.length;for(zp.lastIndex=0;;){let s=zp.exec(i),o=zp.lastIndex,c=s[1],a=s[2]==="]",l=s[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===r){Yg(t,l===void 0?new Vp(c,n,e):new Gp(c,n,e));break}else{let f=t.map[c];f===void 0&&(f=new Hp(c),Yg(t,f)),t=f}}}var qa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);j3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let c=t[s],a=i[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function $g(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Q3=37297,eS=0;function tS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let c=o+1;i.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}var Zg=new ht;function nS(n){wt._getMatrix(Zg,wt.workingColorSpace,n);let e=`mat3( ${Zg.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case Qc:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+tS(n.getShaderSource(e),c)}else return s}function iS(n,e){let t=nS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rS(n,e){let t;switch(e){case fg:t="Linear";break;case hg:t="Reinhard";break;case dg:t="Cineon";break;case pg:t="ACESFilmic";break;case gg:t="AgX";break;case xg:t="Neutral";break;case mg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _h=new z;function sS(){wt.getLuminanceCoefficients(_h);let n=_h.x.toFixed(4),e=_h.y.toFixed(4),t=_h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function aS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,c=1;s.type===n.FLOAT_MAT2&&(c=2),s.type===n.FLOAT_MAT3&&(c=3),s.type===n.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:c}}return t}function Al(n){return n!==""}function Kg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wp(n){return n.replace(lS,fS)}var uS=new Map;function fS(n,e){let t=dt[e];if(t===void 0){let i=uS.get(e);if(i!==void 0)t=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Wp(t)}var hS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qg(n){return n.replace(hS,dS)}function dS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function e2(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===W1?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Or&&(e="SHADOWMAP_TYPE_VSM"),e}function mS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mo:case To:e="ENVMAP_TYPE_CUBE";break;case _l:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gS(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===To&&(e="ENVMAP_MODE_REFRACTION"),e}function xS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kf:e="ENVMAP_BLENDING_MULTIPLY";break;case lg:e="ENVMAP_BLENDING_MIX";break;case ug:e="ENVMAP_BLENDING_ADD";break}return e}function vS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function yS(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,c=t.fragmentShader,a=pS(t),l=mS(t),u=gS(t),f=xS(t),d=vS(t),p=oS(t),g=aS(s),y=r.createProgram(),x,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Al).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Al).join(`
`),h.length>0&&(h+=`
`)):(x=[e2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),h=[e2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?dt.tonemapping_pars_fragment:"",t.toneMapping!==cs?rS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,iS("linearToOutputTexel",t.outputColorSpace),sS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Al).join(`
`)),o=Wp(o),o=Kg(o,t),o=jg(o,t),c=Wp(c),c=Kg(c,t),c=jg(c,t),o=Qg(o),c=Qg(c),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",t.glslVersion===Cp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let T=M+x+o,m=M+h+c,v=$g(r,r.VERTEX_SHADER,T),_=$g(r,r.FRAGMENT_SHADER,m);r.attachShader(y,v),r.attachShader(y,_),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function w(C){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(y)||"",E=r.getShaderInfoLog(v)||"",R=r.getShaderInfoLog(_)||"",L=P.trim(),O=E.trim(),G=R.trim(),H=!0,xe=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,v,_);else{let ne=Jg(r,v,"vertex"),he=Jg(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+ne+`
`+he)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(O===""||G==="")&&(xe=!1);xe&&(C.diagnostics={runnable:H,programLog:L,vertexShader:{log:O,prefix:x},fragmentShader:{log:G,prefix:h}})}r.deleteShader(v),r.deleteShader(_),A=new qa(r,y),S=cS(r,y)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(y,Q3)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eS++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=_,this}var _S=0,Xp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new qp(e),t.set(e,i)),i}},qp=class{constructor(e){this.id=_S++,this.code=e,this.usedTimes=0}};function bS(n,e,t,i,r,s,o){let c=new nl,a=new Xp,l=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return l.add(S),S===0?"uv":`uv${S}`}function x(S,b,C,P,E){let R=P.fog,L=E.geometry,O=S.isMeshStandardMaterial?P.environment:null,G=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),H=G&&G.mapping===_l?G.image.height:null,xe=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ne=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,he=ne!==void 0?ne.length:0,ce=0;L.morphAttributes.position!==void 0&&(ce=1),L.morphAttributes.normal!==void 0&&(ce=2),L.morphAttributes.color!==void 0&&(ce=3);let re,we,pe,X;if(xe){let Le=zr[xe];re=Le.vertexShader,we=Le.fragmentShader}else re=S.vertexShader,we=S.fragmentShader,a.update(S),pe=a.getVertexShaderID(S),X=a.getFragmentShaderID(S);let W=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Se=E.isInstancedMesh===!0,Ce=E.isBatchedMesh===!0,Re=!!S.map,ge=!!S.matcap,I=!!G,le=!!S.aoMap,Me=!!S.lightMap,ee=!!S.bumpMap,ue=!!S.normalMap,ve=!!S.displacementMap,ye=!!S.emissiveMap,be=!!S.metalnessMap,Ve=!!S.roughnessMap,$e=S.anisotropy>0,B=S.clearcoat>0,D=S.dispersion>0,ie=S.iridescence>0,V=S.sheen>0,se=S.transmission>0,$=$e&&!!S.anisotropyMap,Pe=B&&!!S.clearcoatMap,Ee=B&&!!S.clearcoatNormalMap,Ie=B&&!!S.clearcoatRoughnessMap,Z=ie&&!!S.iridescenceMap,te=ie&&!!S.iridescenceThicknessMap,_e=V&&!!S.sheenColorMap,k=V&&!!S.sheenRoughnessMap,q=!!S.specularMap,N=!!S.specularColorMap,Q=!!S.specularIntensityMap,U=se&&!!S.transmissionMap,J=se&&!!S.thicknessMap,K=!!S.gradientMap,Y=!!S.alphaMap,ae=S.alphaTest>0,j=!!S.alphaHash,de=!!S.extensions,Ue=cs;S.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ue=n.toneMapping);let Fe={shaderID:xe,shaderType:S.type,shaderName:S.name,vertexShader:re,fragmentShader:we,defines:S.defines,customVertexShaderID:pe,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&E._colorsTexture!==null,instancing:Se,instancingColor:Se&&E.instanceColor!==null,instancingMorph:Se&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:xo,alphaToCoverage:!!S.alphaToCoverage,map:Re,matcap:ge,envMap:I,envMapMode:I&&G.mapping,envMapCubeUVHeight:H,aoMap:le,lightMap:Me,bumpMap:ee,normalMap:ue,displacementMap:d&&ve,emissiveMap:ye,normalMapObjectSpace:ue&&S.normalMapType===bg,normalMapTangentSpace:ue&&S.normalMapType===xh,metalnessMap:be,roughnessMap:Ve,anisotropy:$e,anisotropyMap:$,clearcoat:B,clearcoatMap:Pe,clearcoatNormalMap:Ee,clearcoatRoughnessMap:Ie,dispersion:D,iridescence:ie,iridescenceMap:Z,iridescenceThicknessMap:te,sheen:V,sheenColorMap:_e,sheenRoughnessMap:k,specularMap:q,specularColorMap:N,specularIntensityMap:Q,transmission:se,transmissionMap:U,thicknessMap:J,gradientMap:K,opaque:S.transparent===!1&&S.blending===mo&&S.alphaToCoverage===!1,alphaMap:Y,alphaTest:ae,alphaHash:j,combine:S.combine,mapUv:Re&&y(S.map.channel),aoMapUv:le&&y(S.aoMap.channel),lightMapUv:Me&&y(S.lightMap.channel),bumpMapUv:ee&&y(S.bumpMap.channel),normalMapUv:ue&&y(S.normalMap.channel),displacementMapUv:ve&&y(S.displacementMap.channel),emissiveMapUv:ye&&y(S.emissiveMap.channel),metalnessMapUv:be&&y(S.metalnessMap.channel),roughnessMapUv:Ve&&y(S.roughnessMap.channel),anisotropyMapUv:$&&y(S.anisotropyMap.channel),clearcoatMapUv:Pe&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:k&&y(S.sheenRoughnessMap.channel),specularMapUv:q&&y(S.specularMap.channel),specularColorMapUv:N&&y(S.specularColorMap.channel),specularIntensityMapUv:Q&&y(S.specularIntensityMap.channel),transmissionMapUv:U&&y(S.transmissionMap.channel),thicknessMapUv:J&&y(S.thicknessMap.channel),alphaMapUv:Y&&y(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ue||$e),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!L.attributes.uv&&(Re||Y),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:E.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ce,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Re&&S.map.isVideoTexture===!0&&wt.getTransfer(S.map.colorSpace)===Nt,decodeVideoTextureEmissive:ye&&S.emissiveMap.isVideoTexture===!0&&wt.getTransfer(S.emissiveMap.colorSpace)===Nt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Rt,flipSided:S.side===Gn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:de&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&S.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function h(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(b,S),T(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function T(S,b){c.disableAll(),b.supportsVertexTextures&&c.enable(0),b.instancing&&c.enable(1),b.instancingColor&&c.enable(2),b.instancingMorph&&c.enable(3),b.matcap&&c.enable(4),b.envMap&&c.enable(5),b.normalMapObjectSpace&&c.enable(6),b.normalMapTangentSpace&&c.enable(7),b.clearcoat&&c.enable(8),b.iridescence&&c.enable(9),b.alphaTest&&c.enable(10),b.vertexColors&&c.enable(11),b.vertexAlphas&&c.enable(12),b.vertexUv1s&&c.enable(13),b.vertexUv2s&&c.enable(14),b.vertexUv3s&&c.enable(15),b.vertexTangents&&c.enable(16),b.anisotropy&&c.enable(17),b.alphaHash&&c.enable(18),b.batching&&c.enable(19),b.dispersion&&c.enable(20),b.batchingColor&&c.enable(21),b.gradientMap&&c.enable(22),S.push(c.mask),c.disableAll(),b.fog&&c.enable(0),b.useFog&&c.enable(1),b.flatShading&&c.enable(2),b.logarithmicDepthBuffer&&c.enable(3),b.reversedDepthBuffer&&c.enable(4),b.skinning&&c.enable(5),b.morphTargets&&c.enable(6),b.morphNormals&&c.enable(7),b.morphColors&&c.enable(8),b.premultipliedAlpha&&c.enable(9),b.shadowMapEnabled&&c.enable(10),b.doubleSided&&c.enable(11),b.flipSided&&c.enable(12),b.useDepthPacking&&c.enable(13),b.dithering&&c.enable(14),b.transmission&&c.enable(15),b.sheen&&c.enable(16),b.opaque&&c.enable(17),b.pointsUvs&&c.enable(18),b.decodeVideoTexture&&c.enable(19),b.decodeVideoTextureEmissive&&c.enable(20),b.alphaToCoverage&&c.enable(21),S.push(c.mask)}function m(S){let b=g[S.type],C;if(b){let P=zr[b];C=Dg.clone(P.uniforms)}else C=S.uniforms;return C}function v(S,b){let C;for(let P=0,E=u.length;P<E;P++){let R=u[P];if(R.cacheKey===b){C=R,++C.usedTimes;break}}return C===void 0&&(C=new yS(n,b,S,s),u.push(C)),C}function _(S){if(--S.usedTimes===0){let b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function w(S){a.remove(S)}function A(){a.dispose()}return{getParameters:x,getProgramCacheKey:h,getUniforms:m,acquireProgram:v,releaseProgram:_,releaseShaderCache:w,programs:u,dispose:A}}function SS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function r(o,c,a){n.get(o)[c]=a}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function MS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function t2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function n2(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,g,y,x){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:y,group:x},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=y,h.group=x),e++,h}function c(f,d,p,g,y,x){let h=o(f,d,p,g,y,x);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function a(f,d,p,g,y,x){let h=o(f,d,p,g,y,x);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(f,d){t.length>1&&t.sort(f||MS),i.length>1&&i.sort(d||t2),r.length>1&&r.sort(d||t2)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:a,finish:u,sort:l}}function TS(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new n2,n.set(i,[o])):r>=s.length?(o=new n2,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function wS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Je};break;case"SpotLight":t={position:new z,direction:new z,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function AS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ES=0;function CS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function RS(n){let e=new wS,t=AS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let r=new z,s=new _t,o=new _t;function c(l){let u=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,y=0,x=0,h=0,M=0,T=0,m=0,v=0,_=0,w=0;l.sort(CS);for(let S=0,b=l.length;S<b;S++){let C=l[S],P=C.color,E=C.intensity,R=C.distance,L=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=P.r*E,f+=P.g*E,d+=P.b*E;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],E);w++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,H=t.get(C);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=L,i.directionalShadowMatrix[p]=C.shadow.matrix,M++}i.directional[p]=O,p++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(P).multiplyScalar(E),O.distance=R,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[y]=O;let G=C.shadow;if(C.map&&(i.spotLightMap[v]=C.map,v++,G.updateMatrices(C),C.castShadow&&_++),i.spotLightMatrix[y]=G.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.spotShadow[y]=H,i.spotShadowMap[y]=L,m++}y++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(P).multiplyScalar(E),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[x]=O,x++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let G=C.shadow,H=t.get(C);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=C.shadow.matrix,T++}i.point[g]=O,g++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(E),O.groundColor.copy(C.groundColor).multiplyScalar(E),i.hemi[h]=O,h++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==x||A.hemiLength!==h||A.numDirectionalShadows!==M||A.numPointShadows!==T||A.numSpotShadows!==m||A.numSpotMaps!==v||A.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=x,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=m,i.spotShadowMap.length=m,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=m+v-_,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=w,A.directionalLength=p,A.pointLength=g,A.spotLength=y,A.rectAreaLength=x,A.hemiLength=h,A.numDirectionalShadows=M,A.numPointShadows=T,A.numSpotShadows=m,A.numSpotMaps=v,A.numLightProbes=w,i.version=ES++)}function a(l,u){let f=0,d=0,p=0,g=0,y=0,x=u.matrixWorldInverse;for(let h=0,M=l.length;h<M;h++){let T=l[h];if(T.isDirectionalLight){let m=i.directional[f];m.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(x),f++}else if(T.isSpotLight){let m=i.spot[p];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(x),m.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(x),p++}else if(T.isRectAreaLight){let m=i.rectArea[g];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(x),o.identity(),s.copy(T.matrixWorld),s.premultiply(x),o.extractRotation(s),m.halfWidth.set(T.width*.5,0,0),m.halfHeight.set(0,T.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let m=i.point[d];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(x),d++}else if(T.isHemisphereLight){let m=i.hemi[y];m.direction.setFromMatrixPosition(T.matrixWorld),m.direction.transformDirection(x),y++}}}return{setup:c,setupView:a,state:i}}function i2(n){let e=new RS(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function c(){e.setup(t)}function a(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:c,setupLightsView:a,pushLight:s,pushShadow:o}}function PS(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),c;return o===void 0?(c=new i2(n),e.set(r,[c])):s>=o.length?(c=new i2(n),o.push(c)):c=o[s],c}function i(){e=new WeakMap}return{get:t,dispose:i}}var IS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function LS(n,e,t){let i=new La,r=new He,s=new He,o=new Ft,c=new pf({depthPacking:_g}),a=new mf,l={},u=t.maxTextureSize,f={[pr]:Gn,[Gn]:pr,[Rt]:Rt},d=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:IS,fragmentShader:DS}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ut;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ct(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let h=this.type;this.render=function(_,w,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(as),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let E=h!==Or&&this.type===Or,R=h===Or&&this.type!==Or;for(let L=0,O=_.length;L<O;L++){let G=_[L],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let xe=H.getFrameExtents();if(r.multiply(xe),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/xe.x),r.x=s.x*xe.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/xe.y),r.y=s.y*xe.y,H.mapSize.y=s.y)),H.map===null||E===!0||R===!0){let he=this.type!==Or?{minFilter:bi,magFilter:bi}:{};H.map!==null&&H.map.dispose(),H.map=new qi(r.x,r.y,he),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let ne=H.getViewportCount();for(let he=0;he<ne;he++){let ce=H.getViewport(he);o.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),P.viewport(o),H.updateMatrices(G,he),i=H.getFrustum(),m(w,A,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===Or&&M(H,A),H.needsUpdate=!1}h=this.type,x.needsUpdate=!1,n.setRenderTarget(S,b,C)};function M(_,w){let A=e.update(y);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new qi(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(w,null,A,d,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(w,null,A,p,y,null)}function T(_,w,A,S){let b=null,C=A.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)b=C;else if(b=A.isPointLight===!0?a:c,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=b.uuid,E=w.uuid,R=l[P];R===void 0&&(R={},l[P]=R);let L=R[E];L===void 0&&(L=b.clone(),R[E]=L,w.addEventListener("dispose",v)),b=L}if(b.visible=w.visible,b.wireframe=w.wireframe,S===Or?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:f[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=n.properties.get(b);P.light=A}return b}function m(_,w,A,S,b){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===Or)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,_.matrixWorld);let E=e.update(_),R=_.material;if(Array.isArray(R)){let L=E.groups;for(let O=0,G=L.length;O<G;O++){let H=L[O],xe=R[H.materialIndex];if(xe&&xe.visible){let ne=T(_,xe,S,b);_.onBeforeShadow(n,_,w,A,E,ne,H),n.renderBufferDirect(A,null,E,ne,_,H),_.onAfterShadow(n,_,w,A,E,ne,H)}}}else if(R.visible){let L=T(_,R,S,b);_.onBeforeShadow(n,_,w,A,E,L,null),n.renderBufferDirect(A,null,E,L,_,null),_.onAfterShadow(n,_,w,A,E,L,null)}}let P=_.children;for(let E=0,R=P.length;E<R;E++)m(P[E],w,A,S,b)}function v(_){_.target.removeEventListener("dispose",v);for(let A in l){let S=l[A],b=_.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var kS={[Ef]:Cf,[Rf]:Df,[Pf]:Lf,[go]:If,[Cf]:Ef,[Df]:Rf,[Lf]:Pf,[If]:go};function US(n,e){function t(){let U=!1,J=new Ft,K=null,Y=new Ft(0,0,0,0);return{setMask:function(ae){K!==ae&&!U&&(n.colorMask(ae,ae,ae,ae),K=ae)},setLocked:function(ae){U=ae},setClear:function(ae,j,de,Ue,Fe){Fe===!0&&(ae*=Ue,j*=Ue,de*=Ue),J.set(ae,j,de,Ue),Y.equals(J)===!1&&(n.clearColor(ae,j,de,Ue),Y.copy(J))},reset:function(){U=!1,K=null,Y.set(-1,0,0,0)}}}function i(){let U=!1,J=!1,K=null,Y=null,ae=null;return{setReversed:function(j){if(J!==j){let de=e.get("EXT_clip_control");j?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),J=j;let Ue=ae;ae=null,this.setClear(Ue)}},getReversed:function(){return J},setTest:function(j){j?W(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(j){K!==j&&!U&&(n.depthMask(j),K=j)},setFunc:function(j){if(J&&(j=kS[j]),Y!==j){switch(j){case Ef:n.depthFunc(n.NEVER);break;case Cf:n.depthFunc(n.ALWAYS);break;case Rf:n.depthFunc(n.LESS);break;case go:n.depthFunc(n.LEQUAL);break;case Pf:n.depthFunc(n.EQUAL);break;case If:n.depthFunc(n.GEQUAL);break;case Df:n.depthFunc(n.GREATER);break;case Lf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=j}},setLocked:function(j){U=j},setClear:function(j){ae!==j&&(J&&(j=1-j),n.clearDepth(j),ae=j)},reset:function(){U=!1,K=null,Y=null,ae=null,J=!1}}}function r(){let U=!1,J=null,K=null,Y=null,ae=null,j=null,de=null,Ue=null,Fe=null;return{setTest:function(Le){U||(Le?W(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(Le){J!==Le&&!U&&(n.stencilMask(Le),J=Le)},setFunc:function(Le,Ge,Qe){(K!==Le||Y!==Ge||ae!==Qe)&&(n.stencilFunc(Le,Ge,Qe),K=Le,Y=Ge,ae=Qe)},setOp:function(Le,Ge,Qe){(j!==Le||de!==Ge||Ue!==Qe)&&(n.stencilOp(Le,Ge,Qe),j=Le,de=Ge,Ue=Qe)},setLocked:function(Le){U=Le},setClear:function(Le){Fe!==Le&&(n.clearStencil(Le),Fe=Le)},reset:function(){U=!1,J=null,K=null,Y=null,ae=null,j=null,de=null,Ue=null,Fe=null}}}let s=new t,o=new i,c=new r,a=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,p=[],g=null,y=!1,x=null,h=null,M=null,T=null,m=null,v=null,_=null,w=new Je(0,0,0),A=0,S=!1,b=null,C=null,P=null,E=null,R=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=G>=2);let xe=null,ne={},he=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),re=new Ft().fromArray(he),we=new Ft().fromArray(ce);function pe(U,J,K,Y){let ae=new Uint8Array(4),j=n.createTexture();n.bindTexture(U,j),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let de=0;de<K;de++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(J+de,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return j}let X={};X[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),W(n.DEPTH_TEST),o.setFunc(go),ee(!1),ue(mp),W(n.CULL_FACE),le(as);function W(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function me(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Se(U,J){return f[U]!==J?(n.bindFramebuffer(U,J),f[U]=J,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=J),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=J),!0):!1}function Ce(U,J){let K=p,Y=!1;if(U){K=d.get(J),K===void 0&&(K=[],d.set(J,K));let ae=U.textures;if(K.length!==ae.length||K[0]!==n.COLOR_ATTACHMENT0){for(let j=0,de=ae.length;j<de;j++)K[j]=n.COLOR_ATTACHMENT0+j;K.length=ae.length,Y=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,Y=!0);Y&&n.drawBuffers(K)}function Re(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let ge={[Ns]:n.FUNC_ADD,[q1]:n.FUNC_SUBTRACT,[Y1]:n.FUNC_REVERSE_SUBTRACT};ge[$1]=n.MIN,ge[Z1]=n.MAX;let I={[J1]:n.ZERO,[K1]:n.ONE,[j1]:n.SRC_COLOR,[Yu]:n.SRC_ALPHA,[rg]:n.SRC_ALPHA_SATURATE,[ng]:n.DST_COLOR,[eg]:n.DST_ALPHA,[Q1]:n.ONE_MINUS_SRC_COLOR,[$u]:n.ONE_MINUS_SRC_ALPHA,[ig]:n.ONE_MINUS_DST_COLOR,[tg]:n.ONE_MINUS_DST_ALPHA,[sg]:n.CONSTANT_COLOR,[og]:n.ONE_MINUS_CONSTANT_COLOR,[ag]:n.CONSTANT_ALPHA,[cg]:n.ONE_MINUS_CONSTANT_ALPHA};function le(U,J,K,Y,ae,j,de,Ue,Fe,Le){if(U===as){y===!0&&(me(n.BLEND),y=!1);return}if(y===!1&&(W(n.BLEND),y=!0),U!==X1){if(U!==x||Le!==S){if((h!==Ns||m!==Ns)&&(n.blendEquation(n.FUNC_ADD),h=Ns,m=Ns),Le)switch(U){case mo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFunc(n.ONE,n.ONE);break;case gp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gp:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xp:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,T=null,v=null,_=null,w.set(0,0,0),A=0,x=U,S=Le}return}ae=ae||J,j=j||K,de=de||Y,(J!==h||ae!==m)&&(n.blendEquationSeparate(ge[J],ge[ae]),h=J,m=ae),(K!==M||Y!==T||j!==v||de!==_)&&(n.blendFuncSeparate(I[K],I[Y],I[j],I[de]),M=K,T=Y,v=j,_=de),(Ue.equals(w)===!1||Fe!==A)&&(n.blendColor(Ue.r,Ue.g,Ue.b,Fe),w.copy(Ue),A=Fe),x=U,S=!1}function Me(U,J){U.side===Rt?me(n.CULL_FACE):W(n.CULL_FACE);let K=U.side===Gn;J&&(K=!K),ee(K),U.blending===mo&&U.transparent===!1?le(as):le(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let Y=U.stencilWrite;c.setTest(Y),Y&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ye(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function ue(U){U!==G1?(W(n.CULL_FACE),U!==C&&(U===mp?n.cullFace(n.BACK):U===H1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),C=U}function ve(U){U!==P&&(O&&n.lineWidth(U),P=U)}function ye(U,J,K){U?(W(n.POLYGON_OFFSET_FILL),(E!==J||R!==K)&&(n.polygonOffset(J,K),E=J,R=K)):me(n.POLYGON_OFFSET_FILL)}function be(U){U?W(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=n.TEXTURE0+L-1),xe!==U&&(n.activeTexture(U),xe=U)}function $e(U,J,K){K===void 0&&(xe===null?K=n.TEXTURE0+L-1:K=xe);let Y=ne[K];Y===void 0&&(Y={type:void 0,texture:void 0},ne[K]=Y),(Y.type!==U||Y.texture!==J)&&(xe!==K&&(n.activeTexture(K),xe=K),n.bindTexture(U,J||X[U]),Y.type=U,Y.texture=J)}function B(){let U=ne[xe];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function D(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(U){re.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),re.copy(U))}function k(U){we.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),we.copy(U))}function q(U,J){let K=l.get(J);K===void 0&&(K=new WeakMap,l.set(J,K));let Y=K.get(U);Y===void 0&&(Y=n.getUniformBlockIndex(J,U.name),K.set(U,Y))}function N(U,J){let Y=l.get(J).get(U);a.get(J)!==Y&&(n.uniformBlockBinding(J,Y,U.__bindingPointIndex),a.set(J,Y))}function Q(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},xe=null,ne={},f={},d=new WeakMap,p=[],g=null,y=!1,x=null,h=null,M=null,T=null,m=null,v=null,_=null,w=new Je(0,0,0),A=0,S=!1,b=null,C=null,P=null,E=null,R=null,re.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:W,disable:me,bindFramebuffer:Se,drawBuffers:Ce,useProgram:Re,setBlending:le,setMaterial:Me,setFlipSided:ee,setCullFace:ue,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:Ve,bindTexture:$e,unbindTexture:B,compressedTexImage2D:D,compressedTexImage3D:ie,texImage2D:Z,texImage3D:te,updateUBOMapping:q,uniformBlockBinding:N,texStorage2D:Ee,texStorage3D:Ie,texSubImage2D:V,texSubImage3D:se,compressedTexSubImage2D:$,compressedTexSubImage3D:Pe,scissor:_e,viewport:k,reset:Q}}function FS(n,e,t,i,r,s,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,D){return p?new OffscreenCanvas(B,D):wa("canvas")}function y(B,D,ie){let V=1,se=$e(B);if((se.width>ie||se.height>ie)&&(V=ie/Math.max(se.width,se.height)),V<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let $=Math.floor(V*se.width),Pe=Math.floor(V*se.height);f===void 0&&(f=g($,Pe));let Ee=D?g($,Pe):f;return Ee.width=$,Ee.height=Pe,Ee.getContext("2d").drawImage(B,0,0,$,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+$+"x"+Pe+")."),Ee}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),B;return B}function x(B){return B.generateMipmaps}function h(B){n.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(B,D,ie,V,se=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let $=D;if(D===n.RED&&(ie===n.FLOAT&&($=n.R32F),ie===n.HALF_FLOAT&&($=n.R16F),ie===n.UNSIGNED_BYTE&&($=n.R8)),D===n.RED_INTEGER&&(ie===n.UNSIGNED_BYTE&&($=n.R8UI),ie===n.UNSIGNED_SHORT&&($=n.R16UI),ie===n.UNSIGNED_INT&&($=n.R32UI),ie===n.BYTE&&($=n.R8I),ie===n.SHORT&&($=n.R16I),ie===n.INT&&($=n.R32I)),D===n.RG&&(ie===n.FLOAT&&($=n.RG32F),ie===n.HALF_FLOAT&&($=n.RG16F),ie===n.UNSIGNED_BYTE&&($=n.RG8)),D===n.RG_INTEGER&&(ie===n.UNSIGNED_BYTE&&($=n.RG8UI),ie===n.UNSIGNED_SHORT&&($=n.RG16UI),ie===n.UNSIGNED_INT&&($=n.RG32UI),ie===n.BYTE&&($=n.RG8I),ie===n.SHORT&&($=n.RG16I),ie===n.INT&&($=n.RG32I)),D===n.RGB_INTEGER&&(ie===n.UNSIGNED_BYTE&&($=n.RGB8UI),ie===n.UNSIGNED_SHORT&&($=n.RGB16UI),ie===n.UNSIGNED_INT&&($=n.RGB32UI),ie===n.BYTE&&($=n.RGB8I),ie===n.SHORT&&($=n.RGB16I),ie===n.INT&&($=n.RGB32I)),D===n.RGBA_INTEGER&&(ie===n.UNSIGNED_BYTE&&($=n.RGBA8UI),ie===n.UNSIGNED_SHORT&&($=n.RGBA16UI),ie===n.UNSIGNED_INT&&($=n.RGBA32UI),ie===n.BYTE&&($=n.RGBA8I),ie===n.SHORT&&($=n.RGBA16I),ie===n.INT&&($=n.RGBA32I)),D===n.RGB&&(ie===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),ie===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),D===n.RGBA){let Pe=se?Qc:wt.getTransfer(V);ie===n.FLOAT&&($=n.RGBA32F),ie===n.HALF_FLOAT&&($=n.RGBA16F),ie===n.UNSIGNED_BYTE&&($=Pe===Nt?n.SRGB8_ALPHA8:n.RGBA8),ie===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),ie===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function m(B,D){let ie;return B?D===null||D===Br||D===Va?ie=n.DEPTH24_STENCIL8:D===xr?ie=n.DEPTH32F_STENCIL8:D===Ba&&(ie=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Br||D===Va?ie=n.DEPTH_COMPONENT24:D===xr?ie=n.DEPTH_COMPONENT32F:D===Ba&&(ie=n.DEPTH_COMPONENT16),ie}function v(B,D){return x(B)===!0||B.isFramebufferTexture&&B.minFilter!==bi&&B.minFilter!==en?Math.log2(Math.max(D.width,D.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?D.mipmaps.length:1}function _(B){let D=B.target;D.removeEventListener("dispose",_),A(D),D.isVideoTexture&&u.delete(D)}function w(B){let D=B.target;D.removeEventListener("dispose",w),b(D)}function A(B){let D=i.get(B);if(D.__webglInit===void 0)return;let ie=B.source,V=d.get(ie);if(V){let se=V[D.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(B),Object.keys(V).length===0&&d.delete(ie)}i.remove(B)}function S(B){let D=i.get(B);n.deleteTexture(D.__webglTexture);let ie=B.source,V=d.get(ie);delete V[D.__cacheKey],o.memory.textures--}function b(B){let D=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(D.__webglFramebuffer[V]))for(let se=0;se<D.__webglFramebuffer[V].length;se++)n.deleteFramebuffer(D.__webglFramebuffer[V][se]);else n.deleteFramebuffer(D.__webglFramebuffer[V]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[V])}else{if(Array.isArray(D.__webglFramebuffer))for(let V=0;V<D.__webglFramebuffer.length;V++)n.deleteFramebuffer(D.__webglFramebuffer[V]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let V=0;V<D.__webglColorRenderbuffer.length;V++)D.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[V]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let ie=B.textures;for(let V=0,se=ie.length;V<se;V++){let $=i.get(ie[V]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(ie[V])}i.remove(B)}let C=0;function P(){C=0}function E(){let B=C;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),C+=1,B}function R(B){let D=[];return D.push(B.wrapS),D.push(B.wrapT),D.push(B.wrapR||0),D.push(B.magFilter),D.push(B.minFilter),D.push(B.anisotropy),D.push(B.internalFormat),D.push(B.format),D.push(B.type),D.push(B.generateMipmaps),D.push(B.premultiplyAlpha),D.push(B.flipY),D.push(B.unpackAlignment),D.push(B.colorSpace),D.join()}function L(B,D){let ie=i.get(B);if(B.isVideoTexture&&be(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ie.__version!==B.version){let V=B.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(ie,B,D);return}}else B.isExternalTexture&&(ie.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture,n.TEXTURE0+D)}function O(B,D){let ie=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ie.__version!==B.version){X(ie,B,D);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ie.__webglTexture,n.TEXTURE0+D)}function G(B,D){let ie=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ie.__version!==B.version){X(ie,B,D);return}t.bindTexture(n.TEXTURE_3D,ie.__webglTexture,n.TEXTURE0+D)}function H(B,D){let ie=i.get(B);if(B.version>0&&ie.__version!==B.version){W(ie,B,D);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture,n.TEXTURE0+D)}let xe={[zn]:n.REPEAT,[Us]:n.CLAMP_TO_EDGE,[kr]:n.MIRRORED_REPEAT},ne={[bi]:n.NEAREST,[vg]:n.NEAREST_MIPMAP_NEAREST,[bl]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Ff]:n.LINEAR_MIPMAP_NEAREST,[Hn]:n.LINEAR_MIPMAP_LINEAR},he={[Sg]:n.NEVER,[Cg]:n.ALWAYS,[Mg]:n.LESS,[Ep]:n.LEQUAL,[Tg]:n.EQUAL,[Eg]:n.GEQUAL,[wg]:n.GREATER,[Ag]:n.NOTEQUAL};function ce(B,D){if(D.type===xr&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===en||D.magFilter===Ff||D.magFilter===bl||D.magFilter===Hn||D.minFilter===en||D.minFilter===Ff||D.minFilter===bl||D.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,xe[D.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,xe[D.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,xe[D.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,ne[D.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,ne[D.minFilter]),D.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,he[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===bi||D.minFilter!==bl&&D.minFilter!==Hn||D.type===xr&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function re(B,D){let ie=!1;B.__webglInit===void 0&&(B.__webglInit=!0,D.addEventListener("dispose",_));let V=D.source,se=d.get(V);se===void 0&&(se={},d.set(V,se));let $=R(D);if($!==B.__cacheKey){se[$]===void 0&&(se[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),se[$].usedTimes++;let Pe=se[B.__cacheKey];Pe!==void 0&&(se[B.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(D)),B.__cacheKey=$,B.__webglTexture=se[$].texture}return ie}function we(B,D,ie){return Math.floor(Math.floor(B/ie)/D)}function pe(B,D,ie,V){let $=B.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,D.width,D.height,ie,V,D.data);else{$.sort((te,_e)=>te.start-_e.start);let Pe=0;for(let te=1;te<$.length;te++){let _e=$[Pe],k=$[te],q=_e.start+_e.count,N=we(k.start,D.width,4),Q=we(_e.start,D.width,4);k.start<=q+1&&N===Q&&we(k.start+k.count-1,D.width,4)===N?_e.count=Math.max(_e.count,k.start+k.count-_e.start):(++Pe,$[Pe]=k)}$.length=Pe+1;let Ee=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),Z=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,D.width);for(let te=0,_e=$.length;te<_e;te++){let k=$[te],q=Math.floor(k.start/4),N=Math.ceil(k.count/4),Q=q%D.width,U=Math.floor(q/D.width),J=N,K=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,Q,U,J,K,ie,V,D.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ee),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,Z)}}function X(B,D,ie){let V=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(V=n.TEXTURE_3D);let se=re(B,D),$=D.source;t.bindTexture(V,B.__webglTexture,n.TEXTURE0+ie);let Pe=i.get($);if($.version!==Pe.__version||se===!0){t.activeTexture(n.TEXTURE0+ie);let Ee=wt.getPrimaries(wt.workingColorSpace),Ie=D.colorSpace===vr?null:wt.getPrimaries(D.colorSpace),Z=D.colorSpace===vr||Ee===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let te=y(D.image,!1,r.maxTextureSize);te=Ve(D,te);let _e=s.convert(D.format,D.colorSpace),k=s.convert(D.type),q=T(D.internalFormat,_e,k,D.colorSpace,D.isVideoTexture);ce(V,D);let N,Q=D.mipmaps,U=D.isVideoTexture!==!0,J=Pe.__version===void 0||se===!0,K=$.dataReady,Y=v(D,te);if(D.isDepthTexture)q=m(D.format===Ga,D.type),J&&(U?t.texStorage2D(n.TEXTURE_2D,1,q,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,q,te.width,te.height,0,_e,k,null));else if(D.isDataTexture)if(Q.length>0){U&&J&&t.texStorage2D(n.TEXTURE_2D,Y,q,Q[0].width,Q[0].height);for(let ae=0,j=Q.length;ae<j;ae++)N=Q[ae],U?K&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,N.width,N.height,_e,k,N.data):t.texImage2D(n.TEXTURE_2D,ae,q,N.width,N.height,0,_e,k,N.data);D.generateMipmaps=!1}else U?(J&&t.texStorage2D(n.TEXTURE_2D,Y,q,te.width,te.height),K&&pe(D,te,_e,k)):t.texImage2D(n.TEXTURE_2D,0,q,te.width,te.height,0,_e,k,te.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){U&&J&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Y,q,Q[0].width,Q[0].height,te.depth);for(let ae=0,j=Q.length;ae<j;ae++)if(N=Q[ae],D.format!==fi)if(_e!==null)if(U){if(K)if(D.layerUpdates.size>0){let de=kp(N.width,N.height,D.format,D.type);for(let Ue of D.layerUpdates){let Fe=N.data.subarray(Ue*de/N.data.BYTES_PER_ELEMENT,(Ue+1)*de/N.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Ue,N.width,N.height,1,_e,Fe)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,N.width,N.height,te.depth,_e,N.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,q,N.width,N.height,te.depth,0,N.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?K&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,N.width,N.height,te.depth,_e,k,N.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,q,N.width,N.height,te.depth,0,_e,k,N.data)}else{U&&J&&t.texStorage2D(n.TEXTURE_2D,Y,q,Q[0].width,Q[0].height);for(let ae=0,j=Q.length;ae<j;ae++)N=Q[ae],D.format!==fi?_e!==null?U?K&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,N.width,N.height,_e,N.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,q,N.width,N.height,0,N.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?K&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,N.width,N.height,_e,k,N.data):t.texImage2D(n.TEXTURE_2D,ae,q,N.width,N.height,0,_e,k,N.data)}else if(D.isDataArrayTexture)if(U){if(J&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Y,q,te.width,te.height,te.depth),K)if(D.layerUpdates.size>0){let ae=kp(te.width,te.height,D.format,D.type);for(let j of D.layerUpdates){let de=te.data.subarray(j*ae/te.data.BYTES_PER_ELEMENT,(j+1)*ae/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,te.width,te.height,1,_e,k,de)}D.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,k,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,q,te.width,te.height,te.depth,0,_e,k,te.data);else if(D.isData3DTexture)U?(J&&t.texStorage3D(n.TEXTURE_3D,Y,q,te.width,te.height,te.depth),K&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,k,te.data)):t.texImage3D(n.TEXTURE_3D,0,q,te.width,te.height,te.depth,0,_e,k,te.data);else if(D.isFramebufferTexture){if(J)if(U)t.texStorage2D(n.TEXTURE_2D,Y,q,te.width,te.height);else{let ae=te.width,j=te.height;for(let de=0;de<Y;de++)t.texImage2D(n.TEXTURE_2D,de,q,ae,j,0,_e,k,null),ae>>=1,j>>=1}}else if(Q.length>0){if(U&&J){let ae=$e(Q[0]);t.texStorage2D(n.TEXTURE_2D,Y,q,ae.width,ae.height)}for(let ae=0,j=Q.length;ae<j;ae++)N=Q[ae],U?K&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,_e,k,N):t.texImage2D(n.TEXTURE_2D,ae,q,_e,k,N);D.generateMipmaps=!1}else if(U){if(J){let ae=$e(te);t.texStorage2D(n.TEXTURE_2D,Y,q,ae.width,ae.height)}K&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,k,te)}else t.texImage2D(n.TEXTURE_2D,0,q,_e,k,te);x(D)&&h(V),Pe.__version=$.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function W(B,D,ie){if(D.image.length!==6)return;let V=re(B,D),se=D.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+ie);let $=i.get(se);if(se.version!==$.__version||V===!0){t.activeTexture(n.TEXTURE0+ie);let Pe=wt.getPrimaries(wt.workingColorSpace),Ee=D.colorSpace===vr?null:wt.getPrimaries(D.colorSpace),Ie=D.colorSpace===vr||Pe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Z=D.isCompressedTexture||D.image[0].isCompressedTexture,te=D.image[0]&&D.image[0].isDataTexture,_e=[];for(let j=0;j<6;j++)!Z&&!te?_e[j]=y(D.image[j],!0,r.maxCubemapSize):_e[j]=te?D.image[j].image:D.image[j],_e[j]=Ve(D,_e[j]);let k=_e[0],q=s.convert(D.format,D.colorSpace),N=s.convert(D.type),Q=T(D.internalFormat,q,N,D.colorSpace),U=D.isVideoTexture!==!0,J=$.__version===void 0||V===!0,K=se.dataReady,Y=v(D,k);ce(n.TEXTURE_CUBE_MAP,D);let ae;if(Z){U&&J&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Y,Q,k.width,k.height);for(let j=0;j<6;j++){ae=_e[j].mipmaps;for(let de=0;de<ae.length;de++){let Ue=ae[de];D.format!==fi?q!==null?U?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,de,0,0,Ue.width,Ue.height,q,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,de,Q,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,de,0,0,Ue.width,Ue.height,q,N,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,de,Q,Ue.width,Ue.height,0,q,N,Ue.data)}}}else{if(ae=D.mipmaps,U&&J){ae.length>0&&Y++;let j=$e(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Y,Q,j.width,j.height)}for(let j=0;j<6;j++)if(te){U?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,_e[j].width,_e[j].height,q,N,_e[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Q,_e[j].width,_e[j].height,0,q,N,_e[j].data);for(let de=0;de<ae.length;de++){let Fe=ae[de].image[j].image;U?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,de+1,0,0,Fe.width,Fe.height,q,N,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,de+1,Q,Fe.width,Fe.height,0,q,N,Fe.data)}}else{U?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,q,N,_e[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Q,q,N,_e[j]);for(let de=0;de<ae.length;de++){let Ue=ae[de];U?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,de+1,0,0,q,N,Ue.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,de+1,Q,q,N,Ue.image[j])}}}x(D)&&h(n.TEXTURE_CUBE_MAP),$.__version=se.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function me(B,D,ie,V,se,$){let Pe=s.convert(ie.format,ie.colorSpace),Ee=s.convert(ie.type),Ie=T(ie.internalFormat,Pe,Ee,ie.colorSpace),Z=i.get(D),te=i.get(ie);if(te.__renderTarget=D,!Z.__hasExternalTextures){let _e=Math.max(1,D.width>>$),k=Math.max(1,D.height>>$);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,$,Ie,_e,k,D.depth,0,Pe,Ee,null):t.texImage2D(se,$,Ie,_e,k,0,Pe,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),ye(D)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,se,te.__webglTexture,0,ve(D)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,se,te.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(B,D,ie){if(n.bindRenderbuffer(n.RENDERBUFFER,B),D.depthBuffer){let V=D.depthTexture,se=V&&V.isDepthTexture?V.type:null,$=m(D.stencilBuffer,se),Pe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=ve(D);ye(D)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,$,D.width,D.height):ie?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,$,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,$,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,B)}else{let V=D.textures;for(let se=0;se<V.length;se++){let $=V[se],Pe=s.convert($.format,$.colorSpace),Ee=s.convert($.type),Ie=T($.internalFormat,Pe,Ee,$.colorSpace),Z=ve(D);ie&&ye(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,Ie,D.width,D.height):ye(D)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Z,Ie,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(B,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=i.get(D.depthTexture);V.__renderTarget=D,(!V.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),L(D.depthTexture,0);let se=V.__webglTexture,$=ve(D);if(D.depthTexture.format===Ta)ye(D)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(D.depthTexture.format===Ga)ye(D)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Re(B){let D=i.get(B),ie=B.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==B.depthTexture){let V=B.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),V){let se=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,V.removeEventListener("dispose",se)};V.addEventListener("dispose",se),D.__depthDisposeCallback=se}D.__boundDepthTexture=V}if(B.depthTexture&&!D.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");let V=B.texture.mipmaps;V&&V.length>0?Ce(D.__webglFramebuffer[0],B):Ce(D.__webglFramebuffer,B)}else if(ie){D.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[V]),D.__webglDepthbuffer[V]===void 0)D.__webglDepthbuffer[V]=n.createRenderbuffer(),Se(D.__webglDepthbuffer[V],B,!1);else{let se=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=D.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,$)}}else{let V=B.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),Se(D.__webglDepthbuffer,B,!1);else{let se=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(B,D,ie){let V=i.get(B);D!==void 0&&me(V.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ie!==void 0&&Re(B)}function I(B){let D=B.texture,ie=i.get(B),V=i.get(D);B.addEventListener("dispose",w);let se=B.textures,$=B.isWebGLCubeRenderTarget===!0,Pe=se.length>1;if(Pe||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=D.version,o.memory.textures++),$){ie.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(D.mipmaps&&D.mipmaps.length>0){ie.__webglFramebuffer[Ee]=[];for(let Ie=0;Ie<D.mipmaps.length;Ie++)ie.__webglFramebuffer[Ee][Ie]=n.createFramebuffer()}else ie.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Ee=0;Ee<D.mipmaps.length;Ee++)ie.__webglFramebuffer[Ee]=n.createFramebuffer()}else ie.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let Ee=0,Ie=se.length;Ee<Ie;Ee++){let Z=i.get(se[Ee]);Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&ye(B)===!1){ie.__webglMultisampledFramebuffer=n.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Ee=0;Ee<se.length;Ee++){let Ie=se[Ee];ie.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ie.__webglColorRenderbuffer[Ee]);let Z=s.convert(Ie.format,Ie.colorSpace),te=s.convert(Ie.type),_e=T(Ie.internalFormat,Z,te,Ie.colorSpace,B.isXRRenderTarget===!0),k=ve(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,k,_e,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,ie.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(ie.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(ie.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),ce(n.TEXTURE_CUBE_MAP,D);for(let Ee=0;Ee<6;Ee++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ie=0;Ie<D.mipmaps.length;Ie++)me(ie.__webglFramebuffer[Ee][Ie],B,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ie);else me(ie.__webglFramebuffer[Ee],B,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);x(D)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let Ee=0,Ie=se.length;Ee<Ie;Ee++){let Z=se[Ee],te=i.get(Z),_e=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(_e=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,te.__webglTexture),ce(_e,Z),me(ie.__webglFramebuffer,B,Z,n.COLOR_ATTACHMENT0+Ee,_e,0),x(Z)&&h(_e)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Ee=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,V.__webglTexture),ce(Ee,D),D.mipmaps&&D.mipmaps.length>0)for(let Ie=0;Ie<D.mipmaps.length;Ie++)me(ie.__webglFramebuffer[Ie],B,D,n.COLOR_ATTACHMENT0,Ee,Ie);else me(ie.__webglFramebuffer,B,D,n.COLOR_ATTACHMENT0,Ee,0);x(D)&&h(Ee),t.unbindTexture()}B.depthBuffer&&Re(B)}function le(B){let D=B.textures;for(let ie=0,V=D.length;ie<V;ie++){let se=D[ie];if(x(se)){let $=M(B),Pe=i.get(se).__webglTexture;t.bindTexture($,Pe),h($),t.unbindTexture()}}}let Me=[],ee=[];function ue(B){if(B.samples>0){if(ye(B)===!1){let D=B.textures,ie=B.width,V=B.height,se=n.COLOR_BUFFER_BIT,$=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(B),Ee=D.length>1;if(Ee)for(let Z=0;Z<D.length;Z++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let Ie=B.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Z=0;Z<D.length;Z++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),Ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Z]);let te=i.get(D[Z]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,ie,V,0,0,ie,V,se,n.NEAREST),a===!0&&(Me.length=0,ee.length=0,Me.push(n.COLOR_ATTACHMENT0+Z),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Me.push($),ee.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let Z=0;Z<D.length;Z++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Z]);let te=i.get(D[Z]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&a){let D=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function ve(B){return Math.min(r.maxSamples,B.samples)}function ye(B){let D=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function be(B){let D=o.render.frame;u.get(B)!==D&&(u.set(B,D),B.update())}function Ve(B,D){let ie=B.colorSpace,V=B.format,se=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ie!==xo&&ie!==vr&&(wt.getTransfer(ie)===Nt?(V!==fi||se!==gr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),D}function $e(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=P,this.setTexture2D=L,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=ge,this.setupRenderTarget=I,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ye}function NS(n,e){function t(i,r=vr){let s,o=wt.getTransfer(r);if(i===gr)return n.UNSIGNED_BYTE;if(i===Of)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_p)return n.BYTE;if(i===bp)return n.SHORT;if(i===Ba)return n.UNSIGNED_SHORT;if(i===Nf)return n.INT;if(i===Br)return n.UNSIGNED_INT;if(i===xr)return n.FLOAT;if(i===za)return n.HALF_FLOAT;if(i===Tp)return n.ALPHA;if(i===wp)return n.RGB;if(i===fi)return n.RGBA;if(i===Ta)return n.DEPTH_COMPONENT;if(i===Ga)return n.DEPTH_STENCIL;if(i===Ha)return n.RED;if(i===zf)return n.RED_INTEGER;if(i===Ap)return n.RG;if(i===Vf)return n.RG_INTEGER;if(i===Gf)return n.RGBA_INTEGER;if(i===Sl||i===Ml||i===Tl||i===wl)if(o===Nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hf||i===Wf||i===Xf||i===qf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Hf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yf||i===$f||i===Zf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Yf||i===$f)return o===Nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Zf)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jf||i===Kf||i===jf||i===Qf||i===eh||i===th||i===nh||i===ih||i===rh||i===sh||i===oh||i===ah||i===ch||i===lh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Jf)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kf)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jf)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qf)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eh)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===th)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nh)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ih)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rh)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sh)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oh)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ah)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ch)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lh)return o===Nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uh||i===fh||i===hh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===uh)return o===Nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dh||i===ph||i===mh||i===gh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===dh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ph)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Va?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var OS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Yp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Et({vertexShader:OS,fragmentShader:BS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$p=class extends ss{constructor(e,t){super();let i=this,r=null,s=1,o=null,c="local-floor",a=1,l=null,u=null,f=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",x=new Yp,h={},M=t.getContextAttributes(),T=null,m=null,v=[],_=[],w=new He,A=null,S=new Bn;S.viewport=new Ft;let b=new Bn;b.viewport=new Ft;let C=[S,b],P=new Af,E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let W=v[X];return W===void 0&&(W=new Ra,v[X]=W),W.getTargetRaySpace()},this.getControllerGrip=function(X){let W=v[X];return W===void 0&&(W=new Ra,v[X]=W),W.getGripSpace()},this.getHand=function(X){let W=v[X];return W===void 0&&(W=new Ra,v[X]=W),W.getHandSpace()};function L(X){let W=_.indexOf(X.inputSource);if(W===-1)return;let me=v[W];me!==void 0&&(me.update(X.inputSource,X.frame,l||o),me.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",G);for(let X=0;X<v.length;X++){let W=_[X];W!==null&&(_[X]=null,v[X].disconnect(W))}E=null,R=null,x.reset();for(let X in h)delete h[X];e.setRenderTarget(T),p=null,d=null,f=null,r=null,m=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){c=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",O),r.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Se=null,Ce=null;M.depth&&(Ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?Ga:Ta,Se=M.stencil?Va:Br);let Re={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new qi(d.textureWidth,d.textureHeight,{format:fi,type:gr,depthTexture:new vo(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new qi(p.framebufferWidth,p.framebufferHeight,{format:fi,type:gr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await r.requestReferenceSpace(c),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(X){for(let W=0;W<X.removed.length;W++){let me=X.removed[W],Se=_.indexOf(me);Se>=0&&(_[Se]=null,v[Se].disconnect(me))}for(let W=0;W<X.added.length;W++){let me=X.added[W],Se=_.indexOf(me);if(Se===-1){for(let Re=0;Re<v.length;Re++)if(Re>=_.length){_.push(me),Se=Re;break}else if(_[Re]===null){_[Re]=me,Se=Re;break}if(Se===-1)break}let Ce=v[Se];Ce&&Ce.connect(me)}}let H=new z,xe=new z;function ne(X,W,me){H.setFromMatrixPosition(W.matrixWorld),xe.setFromMatrixPosition(me.matrixWorld);let Se=H.distanceTo(xe),Ce=W.projectionMatrix.elements,Re=me.projectionMatrix.elements,ge=Ce[14]/(Ce[10]-1),I=Ce[14]/(Ce[10]+1),le=(Ce[9]+1)/Ce[5],Me=(Ce[9]-1)/Ce[5],ee=(Ce[8]-1)/Ce[0],ue=(Re[8]+1)/Re[0],ve=ge*ee,ye=ge*ue,be=Se/(-ee+ue),Ve=be*-ee;if(W.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ve),X.translateZ(be),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ce[10]===-1)X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let $e=ge+be,B=I+be,D=ve-Ve,ie=ye+(Se-Ve),V=le*I/B*$e,se=Me*I/B*$e;X.projectionMatrix.makePerspective(D,ie,V,se,$e,B),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function he(X,W){W===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(W.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let W=X.near,me=X.far;x.texture!==null&&(x.depthNear>0&&(W=x.depthNear),x.depthFar>0&&(me=x.depthFar)),P.near=b.near=S.near=W,P.far=b.far=S.far=me,(E!==P.near||R!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),E=P.near,R=P.far),P.layers.mask=X.layers.mask|6,S.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let Se=X.parent,Ce=P.cameras;he(P,Se);for(let Re=0;Re<Ce.length;Re++)he(Ce[Re],Se);Ce.length===2?ne(P,S,b):P.projectionMatrix.copy(S.projectionMatrix),ce(X,P,Se)};function ce(X,W,me){me===null?X.matrix.copy(W.matrixWorld):(X.matrix.copy(me.matrixWorld),X.matrix.invert(),X.matrix.multiply(W.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrixInverse.copy(W.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ku*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return a},this.setFoveation=function(X){a=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(X){return h[X]};let re=null;function we(X,W){if(u=W.getViewerPose(l||o),g=W,u!==null){let me=u.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let Se=!1;me.length!==P.cameras.length&&(P.cameras.length=0,Se=!0);for(let I=0;I<me.length;I++){let le=me[I],Me=null;if(p!==null)Me=p.getViewport(le);else{let ue=f.getViewSubImage(d,le);Me=ue.viewport,I===0&&(e.setRenderTargetTextures(m,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(m))}let ee=C[I];ee===void 0&&(ee=new Bn,ee.layers.enable(I),ee.viewport=new Ft,C[I]=ee),ee.matrix.fromArray(le.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(le.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Me.x,Me.y,Me.width,Me.height),I===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Se===!0&&P.cameras.push(ee)}let Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let I=f.getDepthInformation(me[0]);I&&I.isValid&&I.texture&&x.init(I,r.renderState)}if(Ce&&Ce.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let I=0;I<me.length;I++){let le=me[I].camera;if(le){let Me=h[le];Me||(Me=new fl,h[le]=Me);let ee=f.getCameraImage(le);Me.sourceTexture=ee}}}}for(let me=0;me<v.length;me++){let Se=_[me],Ce=v[me];Se!==null&&Ce!==void 0&&Ce.update(Se,W,l||o)}re&&re(X,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),g=null}let pe=new r2;pe.setAnimationLoop(we),this.setAnimationLoop=function(X){re=X},this.dispose=function(){}}},Eo=new Pn,zS=new _t;function VS(n,e){function t(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function i(x,h){h.color.getRGB(x.fogColor.value,Pp(n)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function r(x,h,M,T,m){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(x,h):h.isMeshToonMaterial?(s(x,h),f(x,h)):h.isMeshPhongMaterial?(s(x,h),u(x,h)):h.isMeshStandardMaterial?(s(x,h),d(x,h),h.isMeshPhysicalMaterial&&p(x,h,m)):h.isMeshMatcapMaterial?(s(x,h),g(x,h)):h.isMeshDepthMaterial?s(x,h):h.isMeshDistanceMaterial?(s(x,h),y(x,h)):h.isMeshNormalMaterial?s(x,h):h.isLineBasicMaterial?(o(x,h),h.isLineDashedMaterial&&c(x,h)):h.isPointsMaterial?a(x,h,M,T):h.isSpriteMaterial?l(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,t(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===Gn&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,t(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===Gn&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,t(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,t(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let M=e.get(h),T=M.envMap,m=M.envMapRotation;T&&(x.envMap.value=T,Eo.copy(m),Eo.x*=-1,Eo.y*=-1,Eo.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Eo.y*=-1,Eo.z*=-1),x.envMapRotation.value.setFromMatrix4(zS.makeRotationFromEuler(Eo)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,x.aoMapTransform))}function o(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform))}function c(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function a(x,h,M,T){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*M,x.scale.value=T*.5,h.map&&(x.map.value=h.map,t(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function l(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function u(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function f(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function d(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function p(x,h,M){x.ior.value=h.ior,h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Gn&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,h){h.matcap&&(x.matcap.value=h.matcap)}function y(x,h){let M=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function GS(n,e,t,i){let r={},s={},o=[],c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(M,T){let m=T.program;i.uniformBlockBinding(M,m)}function l(M,T){let m=r[M.id];m===void 0&&(g(M),m=u(M),r[M.id]=m,M.addEventListener("dispose",x));let v=T.program;i.updateUBOMapping(M,v);let _=e.render.frame;s[M.id]!==_&&(d(M),s[M.id]=_)}function u(M){let T=f();M.__bindingPointIndex=T;let m=n.createBuffer(),v=M.__size,_=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,m),n.bufferData(n.UNIFORM_BUFFER,v,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,m),m}function f(){for(let M=0;M<c;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let T=r[M.id],m=M.uniforms,v=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let _=0,w=m.length;_<w;_++){let A=Array.isArray(m[_])?m[_]:[m[_]];for(let S=0,b=A.length;S<b;S++){let C=A[S];if(p(C,_,S,v)===!0){let P=C.__offset,E=Array.isArray(C.value)?C.value:[C.value],R=0;for(let L=0;L<E.length;L++){let O=E[L],G=y(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,P+R,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,R),R+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,T,m,v){let _=M.value,w=T+"_"+m;if(v[w]===void 0)return typeof _=="number"||typeof _=="boolean"?v[w]=_:v[w]=_.clone(),!0;{let A=v[w];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return v[w]=_,!0}else if(A.equals(_)===!1)return A.copy(_),!0}return!1}function g(M){let T=M.uniforms,m=0,v=16;for(let w=0,A=T.length;w<A;w++){let S=Array.isArray(T[w])?T[w]:[T[w]];for(let b=0,C=S.length;b<C;b++){let P=S[b],E=Array.isArray(P.value)?P.value:[P.value];for(let R=0,L=E.length;R<L;R++){let O=E[R],G=y(O),H=m%v,xe=H%G.boundary,ne=H+xe;m+=xe,ne!==0&&v-ne<G.storage&&(m+=v-ne),P.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=m,m+=G.storage}}}let _=m%v;return _>0&&(m+=v-_),M.__size=m,M.__cache={},this}function y(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function x(M){let T=M.target;T.removeEventListener("dispose",x);let m=o.indexOf(T.__bindingPointIndex);o.splice(m,1),n.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function h(){for(let M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:a,update:l,dispose:h}}var Sh=class{constructor(e={}){let{canvas:t=Rg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),x=null,h=null,M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,v=!1;this._outputColorSpace=Dt;let _=0,w=0,A=null,S=-1,b=null,C=new Ft,P=new Ft,E=null,R=new Je(0),L=0,O=t.width,G=t.height,H=1,xe=null,ne=null,he=new Ft(0,0,O,G),ce=new Ft(0,0,O,G),re=!1,we=new La,pe=!1,X=!1,W=new _t,me=new z,Se=new Ft,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function ge(){return A===null?H:1}let I=i;function le(F,oe){return t.getContext(F,oe)}try{let F={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",Y,!1),t.addEventListener("webglcontextcreationerror",ae,!1),I===null){let oe="webgl2";if(I=le(oe,F),I===null)throw le(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Me,ee,ue,ve,ye,be,Ve,$e,B,D,ie,V,se,$,Pe,Ee,Ie,Z,te,_e,k,q,N,Q;function U(){Me=new o3(I),Me.init(),q=new NS(I,Me),ee=new Qb(I,Me,e,q),ue=new US(I,Me),ee.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),ve=new l3(I),ye=new SS,be=new FS(I,Me,ue,ye,ee,q,ve),Ve=new t3(m),$e=new s3(m),B=new my(I),N=new Kb(I,B),D=new a3(I,B,ve,N),ie=new f3(I,D,B,ve),te=new u3(I,ee,be),Ee=new e3(ye),V=new bS(m,Ve,$e,Me,ee,N,Ee),se=new VS(m,ye),$=new TS,Pe=new PS(Me),Z=new Jb(m,Ve,$e,ue,ie,p,a),Ie=new LS(m,ie,ee),Q=new GS(I,ve,ee,ue),_e=new jb(I,Me,ve),k=new c3(I,Me,ve),ve.programs=V.programs,m.capabilities=ee,m.extensions=Me,m.properties=ye,m.renderLists=$,m.shadowMap=Ie,m.state=ue,m.info=ve}U();let J=new $p(m,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let F=Me.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Me.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(F){F!==void 0&&(H=F,this.setSize(O,G,!1))},this.getSize=function(F){return F.set(O,G)},this.setSize=function(F,oe,Te=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=F,G=oe,t.width=Math.floor(F*H),t.height=Math.floor(oe*H),Te===!0&&(t.style.width=F+"px",t.style.height=oe+"px"),this.setViewport(0,0,F,oe)},this.getDrawingBufferSize=function(F){return F.set(O*H,G*H).floor()},this.setDrawingBufferSize=function(F,oe,Te){O=F,G=oe,H=Te,t.width=Math.floor(F*Te),t.height=Math.floor(oe*Te),this.setViewport(0,0,F,oe)},this.getCurrentViewport=function(F){return F.copy(C)},this.getViewport=function(F){return F.copy(he)},this.setViewport=function(F,oe,Te,Ae){F.isVector4?he.set(F.x,F.y,F.z,F.w):he.set(F,oe,Te,Ae),ue.viewport(C.copy(he).multiplyScalar(H).round())},this.getScissor=function(F){return F.copy(ce)},this.setScissor=function(F,oe,Te,Ae){F.isVector4?ce.set(F.x,F.y,F.z,F.w):ce.set(F,oe,Te,Ae),ue.scissor(P.copy(ce).multiplyScalar(H).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(F){ue.setScissorTest(re=F)},this.setOpaqueSort=function(F){xe=F},this.setTransparentSort=function(F){ne=F},this.getClearColor=function(F){return F.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(F=!0,oe=!0,Te=!0){let Ae=0;if(F){let fe=!1;if(A!==null){let Be=A.texture.format;fe=Be===Gf||Be===Vf||Be===zf}if(fe){let Be=A.texture.type,Xe=Be===gr||Be===Br||Be===Ba||Be===Va||Be===Of||Be===Bf,Ze=Z.getClearColor(),qe=Z.getClearAlpha(),at=Ze.r,lt=Ze.g,nt=Ze.b;Xe?(g[0]=at,g[1]=lt,g[2]=nt,g[3]=qe,I.clearBufferuiv(I.COLOR,0,g)):(y[0]=at,y[1]=lt,y[2]=nt,y[3]=qe,I.clearBufferiv(I.COLOR,0,y))}else Ae|=I.COLOR_BUFFER_BIT}oe&&(Ae|=I.DEPTH_BUFFER_BIT),Te&&(Ae|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Z.dispose(),$.dispose(),Pe.dispose(),ye.dispose(),Ve.dispose(),$e.dispose(),ie.dispose(),N.dispose(),Q.dispose(),V.dispose(),J.dispose(),J.removeEventListener("sessionstart",Qe),J.removeEventListener("sessionend",et),je.stop()};function K(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let F=ve.autoReset,oe=Ie.enabled,Te=Ie.autoUpdate,Ae=Ie.needsUpdate,fe=Ie.type;U(),ve.autoReset=F,Ie.enabled=oe,Ie.autoUpdate=Te,Ie.needsUpdate=Ae,Ie.type=fe}function ae(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function j(F){let oe=F.target;oe.removeEventListener("dispose",j),de(oe)}function de(F){Ue(F),ye.remove(F)}function Ue(F){let oe=ye.get(F).programs;oe!==void 0&&(oe.forEach(function(Te){V.releaseProgram(Te)}),F.isShaderMaterial&&V.releaseShaderCache(F))}this.renderBufferDirect=function(F,oe,Te,Ae,fe,Be){oe===null&&(oe=Ce);let Xe=fe.isMesh&&fe.matrixWorld.determinant()<0,Ze=Ic(F,oe,Te,Ae,fe);ue.setMaterial(Ae,Xe);let qe=Te.index,at=1;if(Ae.wireframe===!0){if(qe=D.getWireframeAttribute(Te),qe===void 0)return;at=2}let lt=Te.drawRange,nt=Te.attributes.position,vt=lt.start*at,Bt=(lt.start+lt.count)*at;Be!==null&&(vt=Math.max(vt,Be.start*at),Bt=Math.min(Bt,(Be.start+Be.count)*at)),qe!==null?(vt=Math.max(vt,0),Bt=Math.min(Bt,qe.count)):nt!=null&&(vt=Math.max(vt,0),Bt=Math.min(Bt,nt.count));let on=Bt-vt;if(on<0||on===1/0)return;N.setup(fe,Ae,Ze,Te,qe);let Jt,Ht=_e;if(qe!==null&&(Jt=B.get(qe),Ht=k,Ht.setIndex(Jt)),fe.isMesh)Ae.wireframe===!0?(ue.setLineWidth(Ae.wireframeLinewidth*ge()),Ht.setMode(I.LINES)):Ht.setMode(I.TRIANGLES);else if(fe.isLine){let ot=Ae.linewidth;ot===void 0&&(ot=1),ue.setLineWidth(ot*ge()),fe.isLineSegments?Ht.setMode(I.LINES):fe.isLineLoop?Ht.setMode(I.LINE_LOOP):Ht.setMode(I.LINE_STRIP)}else fe.isPoints?Ht.setMode(I.POINTS):fe.isSprite&&Ht.setMode(I.TRIANGLES);if(fe.isBatchedMesh)if(fe._multiDrawInstances!==null)Aa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ht.renderMultiDrawInstances(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount,fe._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))Ht.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let ot=fe._multiDrawStarts,rn=fe._multiDrawCounts,At=fe._multiDrawCount,Pi=qe?B.get(qe).bytesPerElement:1,Qo=ye.get(Ae).currentProgram.getUniforms();for(let Ii=0;Ii<At;Ii++)Qo.setValue(I,"_gl_DrawID",Ii),Ht.render(ot[Ii]/Pi,rn[Ii])}else if(fe.isInstancedMesh)Ht.renderInstances(vt,on,fe.count);else if(Te.isInstancedBufferGeometry){let ot=Te._maxInstanceCount!==void 0?Te._maxInstanceCount:1/0,rn=Math.min(Te.instanceCount,ot);Ht.renderInstances(vt,on,rn)}else Ht.render(vt,on)};function Fe(F,oe,Te){F.transparent===!0&&F.side===Rt&&F.forceSinglePass===!1?(F.side=Gn,F.needsUpdate=!0,$n(F,oe,Te),F.side=pr,F.needsUpdate=!0,$n(F,oe,Te),F.side=Rt):$n(F,oe,Te)}this.compile=function(F,oe,Te=null){Te===null&&(Te=F),h=Pe.get(Te),h.init(oe),T.push(h),Te.traverseVisible(function(fe){fe.isLight&&fe.layers.test(oe.layers)&&(h.pushLight(fe),fe.castShadow&&h.pushShadow(fe))}),F!==Te&&F.traverseVisible(function(fe){fe.isLight&&fe.layers.test(oe.layers)&&(h.pushLight(fe),fe.castShadow&&h.pushShadow(fe))}),h.setupLights();let Ae=new Set;return F.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let Be=fe.material;if(Be)if(Array.isArray(Be))for(let Xe=0;Xe<Be.length;Xe++){let Ze=Be[Xe];Fe(Ze,Te,fe),Ae.add(Ze)}else Fe(Be,Te,fe),Ae.add(Be)}),h=T.pop(),Ae},this.compileAsync=function(F,oe,Te=null){let Ae=this.compile(F,oe,Te);return new Promise(fe=>{function Be(){if(Ae.forEach(function(Xe){ye.get(Xe).currentProgram.isReady()&&Ae.delete(Xe)}),Ae.size===0){fe(F);return}setTimeout(Be,10)}Me.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Le=null;function Ge(F){Le&&Le(F)}function Qe(){je.stop()}function et(){je.start()}let je=new r2;je.setAnimationLoop(Ge),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(F){Le=F,J.setAnimationLoop(F),F===null?je.stop():je.start()},J.addEventListener("sessionstart",Qe),J.addEventListener("sessionend",et),this.render=function(F,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(oe),oe=J.getCamera()),F.isScene===!0&&F.onBeforeRender(m,F,oe,A),h=Pe.get(F,T.length),h.init(oe),T.push(h),W.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),we.setFromProjectionMatrix(W,dr,oe.reversedDepth),X=this.localClippingEnabled,pe=Ee.init(this.clippingPlanes,X),x=$.get(F,M.length),x.init(),M.push(x),J.enabled===!0&&J.isPresenting===!0){let Be=m.xr.getDepthSensingMesh();Be!==null&&jt(Be,oe,-1/0,m.sortObjects)}jt(F,oe,0,m.sortObjects),x.finish(),m.sortObjects===!0&&x.sort(xe,ne),Re=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Re&&Z.addToRenderList(x,F),this.info.render.frame++,pe===!0&&Ee.beginShadows();let Te=h.state.shadowsArray;Ie.render(Te,F,oe),pe===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ae=x.opaque,fe=x.transmissive;if(h.setupLights(),oe.isArrayCamera){let Be=oe.cameras;if(fe.length>0)for(let Xe=0,Ze=Be.length;Xe<Ze;Xe++){let qe=Be[Xe];Ms(Ae,fe,F,qe)}Re&&Z.render(F);for(let Xe=0,Ze=Be.length;Xe<Ze;Xe++){let qe=Be[Xe];Ss(x,F,qe,qe.viewport)}}else fe.length>0&&Ms(Ae,fe,F,oe),Re&&Z.render(F),Ss(x,F,oe);A!==null&&w===0&&(be.updateMultisampleRenderTarget(A),be.updateRenderTargetMipmap(A)),F.isScene===!0&&F.onAfterRender(m,F,oe),N.resetDefaultState(),S=-1,b=null,T.pop(),T.length>0?(h=T[T.length-1],pe===!0&&Ee.setGlobalState(m.clippingPlanes,h.state.camera)):h=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function jt(F,oe,Te,Ae){if(F.visible===!1)return;if(F.layers.test(oe.layers)){if(F.isGroup)Te=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(oe);else if(F.isLight)h.pushLight(F),F.castShadow&&h.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||we.intersectsSprite(F)){Ae&&Se.setFromMatrixPosition(F.matrixWorld).applyMatrix4(W);let Xe=ie.update(F),Ze=F.material;Ze.visible&&x.push(F,Xe,Ze,Te,Se.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||we.intersectsObject(F))){let Xe=ie.update(F),Ze=F.material;if(Ae&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Se.copy(F.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Se.copy(Xe.boundingSphere.center)),Se.applyMatrix4(F.matrixWorld).applyMatrix4(W)),Array.isArray(Ze)){let qe=Xe.groups;for(let at=0,lt=qe.length;at<lt;at++){let nt=qe[at],vt=Ze[nt.materialIndex];vt&&vt.visible&&x.push(F,Xe,vt,Te,Se.z,nt)}}else Ze.visible&&x.push(F,Xe,Ze,Te,Se.z,null)}}let Be=F.children;for(let Xe=0,Ze=Be.length;Xe<Ze;Xe++)jt(Be[Xe],oe,Te,Ae)}function Ss(F,oe,Te,Ae){let fe=F.opaque,Be=F.transmissive,Xe=F.transparent;h.setupLightsView(Te),pe===!0&&Ee.setGlobalState(m.clippingPlanes,Te),Ae&&ue.viewport(C.copy(Ae)),fe.length>0&&Pr(fe,oe,Te),Be.length>0&&Pr(Be,oe,Te),Xe.length>0&&Pr(Xe,oe,Te),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Ms(F,oe,Te,Ae){if((Te.isScene===!0?Te.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Ae.id]===void 0&&(h.state.transmissionRenderTarget[Ae.id]=new qi(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?za:gr,minFilter:Hn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let Be=h.state.transmissionRenderTarget[Ae.id],Xe=Ae.viewport||C;Be.setSize(Xe.z*m.transmissionResolutionScale,Xe.w*m.transmissionResolutionScale);let Ze=m.getRenderTarget(),qe=m.getActiveCubeFace(),at=m.getActiveMipmapLevel();m.setRenderTarget(Be),m.getClearColor(R),L=m.getClearAlpha(),L<1&&m.setClearColor(16777215,.5),m.clear(),Re&&Z.render(Te);let lt=m.toneMapping;m.toneMapping=cs;let nt=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),h.setupLightsView(Ae),pe===!0&&Ee.setGlobalState(m.clippingPlanes,Ae),Pr(F,Te,Ae),be.updateMultisampleRenderTarget(Be),be.updateRenderTargetMipmap(Be),Me.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Bt=0,on=oe.length;Bt<on;Bt++){let Jt=oe[Bt],Ht=Jt.object,ot=Jt.geometry,rn=Jt.material,At=Jt.group;if(rn.side===Rt&&Ht.layers.test(Ae.layers)){let Pi=rn.side;rn.side=Gn,rn.needsUpdate=!0,bn(Ht,Te,Ae,ot,rn,At),rn.side=Pi,rn.needsUpdate=!0,vt=!0}}vt===!0&&(be.updateMultisampleRenderTarget(Be),be.updateRenderTargetMipmap(Be))}m.setRenderTarget(Ze,qe,at),m.setClearColor(R,L),nt!==void 0&&(Ae.viewport=nt),m.toneMapping=lt}function Pr(F,oe,Te){let Ae=oe.isScene===!0?oe.overrideMaterial:null;for(let fe=0,Be=F.length;fe<Be;fe++){let Xe=F[fe],Ze=Xe.object,qe=Xe.geometry,at=Xe.group,lt=Xe.material;lt.allowOverride===!0&&Ae!==null&&(lt=Ae),Ze.layers.test(Te.layers)&&bn(Ze,oe,Te,qe,lt,at)}}function bn(F,oe,Te,Ae,fe,Be){F.onBeforeRender(m,oe,Te,Ae,fe,Be),F.modelViewMatrix.multiplyMatrices(Te.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),fe.onBeforeRender(m,oe,Te,Ae,F,Be),fe.transparent===!0&&fe.side===Rt&&fe.forceSinglePass===!1?(fe.side=Gn,fe.needsUpdate=!0,m.renderBufferDirect(Te,oe,Ae,fe,F,Be),fe.side=pr,fe.needsUpdate=!0,m.renderBufferDirect(Te,oe,Ae,fe,F,Be),fe.side=Rt):m.renderBufferDirect(Te,oe,Ae,fe,F,Be),F.onAfterRender(m,oe,Te,Ae,fe,Be)}function $n(F,oe,Te){oe.isScene!==!0&&(oe=Ce);let Ae=ye.get(F),fe=h.state.lights,Be=h.state.shadowsArray,Xe=fe.state.version,Ze=V.getParameters(F,fe.state,Be,oe,Te),qe=V.getProgramCacheKey(Ze),at=Ae.programs;Ae.environment=F.isMeshStandardMaterial?oe.environment:null,Ae.fog=oe.fog,Ae.envMap=(F.isMeshStandardMaterial?$e:Ve).get(F.envMap||Ae.environment),Ae.envMapRotation=Ae.environment!==null&&F.envMap===null?oe.environmentRotation:F.envMapRotation,at===void 0&&(F.addEventListener("dispose",j),at=new Map,Ae.programs=at);let lt=at.get(qe);if(lt!==void 0){if(Ae.currentProgram===lt&&Ae.lightsStateVersion===Xe)return zi(F,Ze),lt}else Ze.uniforms=V.getUniforms(F),F.onBeforeCompile(Ze,m),lt=V.acquireProgram(Ze,qe),at.set(qe,lt),Ae.uniforms=Ze.uniforms;let nt=Ae.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(nt.clippingPlanes=Ee.uniform),zi(F,Ze),Ae.needsLights=_d(F),Ae.lightsStateVersion=Xe,Ae.needsLights&&(nt.ambientLightColor.value=fe.state.ambient,nt.lightProbe.value=fe.state.probe,nt.directionalLights.value=fe.state.directional,nt.directionalLightShadows.value=fe.state.directionalShadow,nt.spotLights.value=fe.state.spot,nt.spotLightShadows.value=fe.state.spotShadow,nt.rectAreaLights.value=fe.state.rectArea,nt.ltc_1.value=fe.state.rectAreaLTC1,nt.ltc_2.value=fe.state.rectAreaLTC2,nt.pointLights.value=fe.state.point,nt.pointLightShadows.value=fe.state.pointShadow,nt.hemisphereLights.value=fe.state.hemi,nt.directionalShadowMap.value=fe.state.directionalShadowMap,nt.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,nt.spotShadowMap.value=fe.state.spotShadowMap,nt.spotLightMatrix.value=fe.state.spotLightMatrix,nt.spotLightMap.value=fe.state.spotLightMap,nt.pointShadowMap.value=fe.state.pointShadowMap,nt.pointShadowMatrix.value=fe.state.pointShadowMatrix),Ae.currentProgram=lt,Ae.uniformsList=null,lt}function oi(F){if(F.uniformsList===null){let oe=F.currentProgram.getUniforms();F.uniformsList=qa.seqWithValue(oe.seq,F.uniforms)}return F.uniformsList}function zi(F,oe){let Te=ye.get(F);Te.outputColorSpace=oe.outputColorSpace,Te.batching=oe.batching,Te.batchingColor=oe.batchingColor,Te.instancing=oe.instancing,Te.instancingColor=oe.instancingColor,Te.instancingMorph=oe.instancingMorph,Te.skinning=oe.skinning,Te.morphTargets=oe.morphTargets,Te.morphNormals=oe.morphNormals,Te.morphColors=oe.morphColors,Te.morphTargetsCount=oe.morphTargetsCount,Te.numClippingPlanes=oe.numClippingPlanes,Te.numIntersection=oe.numClipIntersection,Te.vertexAlphas=oe.vertexAlphas,Te.vertexTangents=oe.vertexTangents,Te.toneMapping=oe.toneMapping}function Ic(F,oe,Te,Ae,fe){oe.isScene!==!0&&(oe=Ce),be.resetTextureUnits();let Be=oe.fog,Xe=Ae.isMeshStandardMaterial?oe.environment:null,Ze=A===null?m.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xo,qe=(Ae.isMeshStandardMaterial?$e:Ve).get(Ae.envMap||Xe),at=Ae.vertexColors===!0&&!!Te.attributes.color&&Te.attributes.color.itemSize===4,lt=!!Te.attributes.tangent&&(!!Ae.normalMap||Ae.anisotropy>0),nt=!!Te.morphAttributes.position,vt=!!Te.morphAttributes.normal,Bt=!!Te.morphAttributes.color,on=cs;Ae.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(on=m.toneMapping);let Jt=Te.morphAttributes.position||Te.morphAttributes.normal||Te.morphAttributes.color,Ht=Jt!==void 0?Jt.length:0,ot=ye.get(Ae),rn=h.state.lights;if(pe===!0&&(X===!0||F!==b)){let ai=F===b&&Ae.id===S;Ee.setState(Ae,F,ai)}let At=!1;Ae.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==rn.state.version||ot.outputColorSpace!==Ze||fe.isBatchedMesh&&ot.batching===!1||!fe.isBatchedMesh&&ot.batching===!0||fe.isBatchedMesh&&ot.batchingColor===!0&&fe.colorTexture===null||fe.isBatchedMesh&&ot.batchingColor===!1&&fe.colorTexture!==null||fe.isInstancedMesh&&ot.instancing===!1||!fe.isInstancedMesh&&ot.instancing===!0||fe.isSkinnedMesh&&ot.skinning===!1||!fe.isSkinnedMesh&&ot.skinning===!0||fe.isInstancedMesh&&ot.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&ot.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&ot.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&ot.instancingMorph===!1&&fe.morphTexture!==null||ot.envMap!==qe||Ae.fog===!0&&ot.fog!==Be||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==Ee.numPlanes||ot.numIntersection!==Ee.numIntersection)||ot.vertexAlphas!==at||ot.vertexTangents!==lt||ot.morphTargets!==nt||ot.morphNormals!==vt||ot.morphColors!==Bt||ot.toneMapping!==on||ot.morphTargetsCount!==Ht)&&(At=!0):(At=!0,ot.__version=Ae.version);let Pi=ot.currentProgram;At===!0&&(Pi=$n(Ae,oe,fe));let Qo=!1,Ii=!1,Lc=!1,sn=Pi.getUniforms(),Vi=ot.uniforms;if(ue.useProgram(Pi.program)&&(Qo=!0,Ii=!0,Lc=!0),Ae.id!==S&&(S=Ae.id,Ii=!0),Qo||b!==F){ue.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),sn.setValue(I,"projectionMatrix",F.projectionMatrix),sn.setValue(I,"viewMatrix",F.matrixWorldInverse);let yi=sn.map.cameraPosition;yi!==void 0&&yi.setValue(I,me.setFromMatrixPosition(F.matrixWorld)),ee.logarithmicDepthBuffer&&sn.setValue(I,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(Ae.isMeshPhongMaterial||Ae.isMeshToonMaterial||Ae.isMeshLambertMaterial||Ae.isMeshBasicMaterial||Ae.isMeshStandardMaterial||Ae.isShaderMaterial)&&sn.setValue(I,"isOrthographic",F.isOrthographicCamera===!0),b!==F&&(b=F,Ii=!0,Lc=!0)}if(fe.isSkinnedMesh){sn.setOptional(I,fe,"bindMatrix"),sn.setOptional(I,fe,"bindMatrixInverse");let ai=fe.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),sn.setValue(I,"boneTexture",ai.boneTexture,be))}fe.isBatchedMesh&&(sn.setOptional(I,fe,"batchingTexture"),sn.setValue(I,"batchingTexture",fe._matricesTexture,be),sn.setOptional(I,fe,"batchingIdTexture"),sn.setValue(I,"batchingIdTexture",fe._indirectTexture,be),sn.setOptional(I,fe,"batchingColorTexture"),fe._colorsTexture!==null&&sn.setValue(I,"batchingColorTexture",fe._colorsTexture,be));let Gi=Te.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&te.update(fe,Te,Pi),(Ii||ot.receiveShadow!==fe.receiveShadow)&&(ot.receiveShadow=fe.receiveShadow,sn.setValue(I,"receiveShadow",fe.receiveShadow)),Ae.isMeshGouraudMaterial&&Ae.envMap!==null&&(Vi.envMap.value=qe,Vi.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),Ae.isMeshStandardMaterial&&Ae.envMap===null&&oe.environment!==null&&(Vi.envMapIntensity.value=oe.environmentIntensity),Ii&&(sn.setValue(I,"toneMappingExposure",m.toneMappingExposure),ot.needsLights&&ou(Vi,Lc),Be&&Ae.fog===!0&&se.refreshFogUniforms(Vi,Be),se.refreshMaterialUniforms(Vi,Ae,H,G,h.state.transmissionRenderTarget[F.id]),qa.upload(I,oi(ot),Vi,be)),Ae.isShaderMaterial&&Ae.uniformsNeedUpdate===!0&&(qa.upload(I,oi(ot),Vi,be),Ae.uniformsNeedUpdate=!1),Ae.isSpriteMaterial&&sn.setValue(I,"center",fe.center),sn.setValue(I,"modelViewMatrix",fe.modelViewMatrix),sn.setValue(I,"normalMatrix",fe.normalMatrix),sn.setValue(I,"modelMatrix",fe.matrixWorld),Ae.isShaderMaterial||Ae.isRawShaderMaterial){let ai=Ae.uniformsGroups;for(let yi=0,bd=ai.length;yi<bd;yi++){let no=ai[yi];Q.update(no,Pi),Q.bind(no,Pi)}}return Pi}function ou(F,oe){F.ambientLightColor.needsUpdate=oe,F.lightProbe.needsUpdate=oe,F.directionalLights.needsUpdate=oe,F.directionalLightShadows.needsUpdate=oe,F.pointLights.needsUpdate=oe,F.pointLightShadows.needsUpdate=oe,F.spotLights.needsUpdate=oe,F.spotLightShadows.needsUpdate=oe,F.rectAreaLights.needsUpdate=oe,F.hemisphereLights.needsUpdate=oe}function _d(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(F,oe,Te){let Ae=ye.get(F);Ae.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,Ae.__autoAllocateDepthBuffer===!1&&(Ae.__useRenderToTexture=!1),ye.get(F.texture).__webglTexture=oe,ye.get(F.depthTexture).__webglTexture=Ae.__autoAllocateDepthBuffer?void 0:Te,Ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,oe){let Te=ye.get(F);Te.__webglFramebuffer=oe,Te.__useDefaultFramebuffer=oe===void 0};let Dc=I.createFramebuffer();this.setRenderTarget=function(F,oe=0,Te=0){A=F,_=oe,w=Te;let Ae=!0,fe=null,Be=!1,Xe=!1;if(F){let qe=ye.get(F);if(qe.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(I.FRAMEBUFFER,null),Ae=!1;else if(qe.__webglFramebuffer===void 0)be.setupRenderTarget(F);else if(qe.__hasExternalTextures)be.rebindTextures(F,ye.get(F.texture).__webglTexture,ye.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let nt=F.depthTexture;if(qe.__boundDepthTexture!==nt){if(nt!==null&&ye.has(nt)&&(F.width!==nt.image.width||F.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(F)}}let at=F.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Xe=!0);let lt=ye.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(lt[oe])?fe=lt[oe][Te]:fe=lt[oe],Be=!0):F.samples>0&&be.useMultisampledRTT(F)===!1?fe=ye.get(F).__webglMultisampledFramebuffer:Array.isArray(lt)?fe=lt[Te]:fe=lt,C.copy(F.viewport),P.copy(F.scissor),E=F.scissorTest}else C.copy(he).multiplyScalar(H).floor(),P.copy(ce).multiplyScalar(H).floor(),E=re;if(Te!==0&&(fe=Dc),ue.bindFramebuffer(I.FRAMEBUFFER,fe)&&Ae&&ue.drawBuffers(F,fe),ue.viewport(C),ue.scissor(P),ue.setScissorTest(E),Be){let qe=ye.get(F.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+oe,qe.__webglTexture,Te)}else if(Xe){let qe=oe;for(let at=0;at<F.textures.length;at++){let lt=ye.get(F.textures[at]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+at,lt.__webglTexture,Te,qe)}}else if(F!==null&&Te!==0){let qe=ye.get(F.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qe.__webglTexture,Te)}S=-1},this.readRenderTargetPixels=function(F,oe,Te,Ae,fe,Be,Xe,Ze=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=ye.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Xe!==void 0&&(qe=qe[Xe]),qe){ue.bindFramebuffer(I.FRAMEBUFFER,qe);try{let at=F.textures[Ze],lt=at.format,nt=at.type;if(!ee.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=F.width-Ae&&Te>=0&&Te<=F.height-fe&&(F.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ze),I.readPixels(oe,Te,Ae,fe,q.convert(lt),q.convert(nt),Be))}finally{let at=A!==null?ye.get(A).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(F,oe,Te,Ae,fe,Be,Xe,Ze=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=ye.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Xe!==void 0&&(qe=qe[Xe]),qe)if(oe>=0&&oe<=F.width-Ae&&Te>=0&&Te<=F.height-fe){ue.bindFramebuffer(I.FRAMEBUFFER,qe);let at=F.textures[Ze],lt=at.format,nt=at.type;if(!ee.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,vt),I.bufferData(I.PIXEL_PACK_BUFFER,Be.byteLength,I.STREAM_READ),F.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ze),I.readPixels(oe,Te,Ae,fe,q.convert(lt),q.convert(nt),0);let Bt=A!==null?ye.get(A).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,Bt);let on=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pg(I,on,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,vt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Be),I.deleteBuffer(vt),I.deleteSync(on),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,oe=null,Te=0){let Ae=Math.pow(2,-Te),fe=Math.floor(F.image.width*Ae),Be=Math.floor(F.image.height*Ae),Xe=oe!==null?oe.x:0,Ze=oe!==null?oe.y:0;be.setTexture2D(F,0),I.copyTexSubImage2D(I.TEXTURE_2D,Te,0,0,Xe,Ze,fe,Be),ue.unbindTexture()};let au=I.createFramebuffer(),jo=I.createFramebuffer();this.copyTextureToTexture=function(F,oe,Te=null,Ae=null,fe=0,Be=null){Be===null&&(fe!==0?(Aa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=fe,fe=0):Be=0);let Xe,Ze,qe,at,lt,nt,vt,Bt,on,Jt=F.isCompressedTexture?F.mipmaps[Be]:F.image;if(Te!==null)Xe=Te.max.x-Te.min.x,Ze=Te.max.y-Te.min.y,qe=Te.isBox3?Te.max.z-Te.min.z:1,at=Te.min.x,lt=Te.min.y,nt=Te.isBox3?Te.min.z:0;else{let Gi=Math.pow(2,-fe);Xe=Math.floor(Jt.width*Gi),Ze=Math.floor(Jt.height*Gi),F.isDataArrayTexture?qe=Jt.depth:F.isData3DTexture?qe=Math.floor(Jt.depth*Gi):qe=1,at=0,lt=0,nt=0}Ae!==null?(vt=Ae.x,Bt=Ae.y,on=Ae.z):(vt=0,Bt=0,on=0);let Ht=q.convert(oe.format),ot=q.convert(oe.type),rn;oe.isData3DTexture?(be.setTexture3D(oe,0),rn=I.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(be.setTexture2DArray(oe,0),rn=I.TEXTURE_2D_ARRAY):(be.setTexture2D(oe,0),rn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,oe.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,oe.unpackAlignment);let At=I.getParameter(I.UNPACK_ROW_LENGTH),Pi=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Qo=I.getParameter(I.UNPACK_SKIP_PIXELS),Ii=I.getParameter(I.UNPACK_SKIP_ROWS),Lc=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Jt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Jt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,at),I.pixelStorei(I.UNPACK_SKIP_ROWS,lt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,nt);let sn=F.isDataArrayTexture||F.isData3DTexture,Vi=oe.isDataArrayTexture||oe.isData3DTexture;if(F.isDepthTexture){let Gi=ye.get(F),ai=ye.get(oe),yi=ye.get(Gi.__renderTarget),bd=ye.get(ai.__renderTarget);ue.bindFramebuffer(I.READ_FRAMEBUFFER,yi.__webglFramebuffer),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,bd.__webglFramebuffer);for(let no=0;no<qe;no++)sn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(F).__webglTexture,fe,nt+no),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(oe).__webglTexture,Be,on+no)),I.blitFramebuffer(at,lt,Xe,Ze,vt,Bt,Xe,Ze,I.DEPTH_BUFFER_BIT,I.NEAREST);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(fe!==0||F.isRenderTargetTexture||ye.has(F)){let Gi=ye.get(F),ai=ye.get(oe);ue.bindFramebuffer(I.READ_FRAMEBUFFER,au),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,jo);for(let yi=0;yi<qe;yi++)sn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gi.__webglTexture,fe,nt+yi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Gi.__webglTexture,fe),Vi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ai.__webglTexture,Be,on+yi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ai.__webglTexture,Be),fe!==0?I.blitFramebuffer(at,lt,Xe,Ze,vt,Bt,Xe,Ze,I.COLOR_BUFFER_BIT,I.NEAREST):Vi?I.copyTexSubImage3D(rn,Be,vt,Bt,on+yi,at,lt,Xe,Ze):I.copyTexSubImage2D(rn,Be,vt,Bt,at,lt,Xe,Ze);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Vi?F.isDataTexture||F.isData3DTexture?I.texSubImage3D(rn,Be,vt,Bt,on,Xe,Ze,qe,Ht,ot,Jt.data):oe.isCompressedArrayTexture?I.compressedTexSubImage3D(rn,Be,vt,Bt,on,Xe,Ze,qe,Ht,Jt.data):I.texSubImage3D(rn,Be,vt,Bt,on,Xe,Ze,qe,Ht,ot,Jt):F.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Be,vt,Bt,Xe,Ze,Ht,ot,Jt.data):F.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Be,vt,Bt,Jt.width,Jt.height,Ht,Jt.data):I.texSubImage2D(I.TEXTURE_2D,Be,vt,Bt,Xe,Ze,Ht,ot,Jt);I.pixelStorei(I.UNPACK_ROW_LENGTH,At),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pi),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qo),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ii),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Lc),Be===0&&oe.generateMipmaps&&I.generateMipmap(rn),ue.unbindTexture()},this.initRenderTarget=function(F){ye.get(F).__webglFramebuffer===void 0&&be.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?be.setTextureCube(F,0):F.isData3DTexture?be.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?be.setTexture2DArray(F,0):be.setTexture2D(F,0),ue.unbindTexture()},this.resetState=function(){_=0,w=0,A=null,ue.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var $a;function HS(){if($a)return $a;let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t=794,i=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=i()*1024,o=i()*1024;for(let c=0;c<3;c++){let a=s+i()*55,l=o+i()*47,u=3+i()*4.7,f=e.createRadialGradient(a,l,0,a,l,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),e.fillStyle=f,e.fillRect(a-u*5,l-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(a,l,u*1.15,1.13,2.97),e.stroke();for(let d=0;d<8;d++){e.strokeStyle="#00a300",e.lineWidth=i()*2+.8,e.beginPath();let p=i()*6.28,g=u+i()*8;e.moveTo(a+g*Math.cos(p),l+g*Math.sin(p)),e.lineTo(a+(g+5)*Math.cos(p),l+(g+3)*Math.sin(p)),e.stroke()}}if(r%2)for(let c=0;c<8;c++){e.strokeStyle="#005e00",e.lineWidth=i()*3+.65,e.beginPath();let a=s+i()*40,l=o+i()*26,u=19+i()*98;e.moveTo(a,l),e.lineTo(a+u*.3,l-7),e.lineTo(a+u,l-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+i()*47,c=r+i()*68;for(let a=0;a<12;a++){let l=a*Math.PI/6,u=5+i()*17;e.beginPath(),e.moveTo(o,c),e.strokeStyle="#0000a7",e.lineWidth=i()+1;for(let f=1;f<6;f++)l+=(i()-.5)*.25,e.lineTo(o+f*u*Math.cos(l),c+f*u*Math.sin(l));e.stroke()}for(let a=0;a<5;a++)e.beginPath(),e.arc(o,c,5+a*6,a*.84,a*.84+1+i()*2),e.stroke()}return $a=new Dn(n),$a.wrapS=$a.wrapT=zn,$a}var Jp=new WeakMap;function WS(n,e,t){if(Jp.has(n))return Jp.get(n);let i=[n],r=HS();for(let s=1;s<=3;s++){let o=n.clone();o.customProgramCacheKey=()=>n.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(c,a)=>{n.onBeforeCompile(c,a),c.uniforms.scarMap={value:r},c.uniforms.stage={value:s},c.vertexShader=`varying vec3 scarPoint; uniform float stage;
`+c.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    scarPoint=position;
    float fold=smoothstep(.68,1.52,position.z)*smoothstep(.12,.81,-position.x)*smoothstep(.76,1.22,position.y);
    transformed+=vec3(.053,-.092,-.098)*fold*max(0.,stage-1.);
   `),c.fragmentShader=`varying vec3 scarPoint; uniform float stage; uniform sampler2D scarMap;
`+c.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 pHit=scarPoint;
    float reach=smoothstep(.03,.38,stage*.49-.16-pHit.x*.45+.1*pHit.z);
    vec2 uvHit=vec2(pHit.x+pHit.z*.56,pHit.y-pHit.z*.39)*.353;
    vec3 scar=texture2D(scarMap,uvHit).rgb;
    float burn=clamp(.89-length((pHit-vec3(-.52,1.18,1.62))*vec3(.81,1.14,.89)),0.,1.);
    burn*=.47*stage;
    float pit=smoothstep(.54,.92,scar.r)*reach;
    float soot=clamp((scar.r*.8+.058*stage)*reach+burn,0.,.94);
    outgoingLight=mix(outgoingLight,vec3(.012,.009,.008),soot);
    outgoingLight=mix(outgoingLight,vec3(.54,.455,.34),scar.g*reach);
    outgoingLight=mix(outgoingLight,vec3(.003,.002,.001),pit);
    ${e?"outgoingLight+=vec3(.72,.8,.82)*scar.b*max(0.,stage-1.)*reach;":""}
    ${t?"if(stage>1.5 && pHit.x<-.045 && pHit.z>.48)outgoingLight=vec3(.026,.004,.002);":""}
    #include <opaque_fragment>
   `)},i.push(o)}return Jp.set(n,i),i}var Za;function XS(n){if(Za)return Za.clone();let e=n(),t=10985624,i=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,c,a,l,u)=>{let f=new ut;f.setAttribute("position",new rt([...o,...c,...a,...l],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),e.put(f,u,0,0,0)},s;for(let o=0;o<i.length;o++){let[c,a,l]=i[o],u=[[c,a+.06,l-.021],[c,a+.044,l],[c+(o===4?.042:0),a-.031,l],[c,a-.049,l-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[c,a,l],[c,a,l+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[c+.082,a+.029,l+.003],[c+.038,a-.027,l+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),Za=e.finish(new Mt({vertexColors:!0,side:Rt,metalness:.51,roughness:.41})),Za.castShadow=!0,Za.name="Torn armor",Za.clone()}function l2(n,e,t,i,r,s){let o=[];for(let d of n.children)!d.isMesh||d.material.map||o.push({node:d,slots:WS(d.material,d.material===r,d.material===s)});let c=XS(i),[a,l,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];c.position.set(a,l,u),n.add(c),c.visible=!1;let f=0;return function(p,g,y){let x=p<=26?3:p<=53?2:p<=80?1:0;if(x!==f){for(let h=0;h<o.length;h++)o[h].node.material=o[h].slots[x];c.visible=x>=2,f=x}if(c.visible){let h=.037*Math.sin(g*18)+.059*Math.min(1,y/37)*Math.sin(g*33);c.rotation.set(-.16+h,.24+h,x===3?.92+h:.26+h)}}}var El=new z;function Zi(n,e,t,i,r,s){let o=2*Math.PI*r/4,c=Math.max(s-2*r,0),a=Math.PI/4;El.copy(e),El[i]=0,El.normalize();let l=.5*o/(o+c),u=1-El.angleTo(n)/a;return Math.sign(El[t])===1?u*l:c/(o+c)+l+l*(1-u)}var Vr=class n extends mn{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let a=new z,l=new z,u=new z(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,y=new z,x=.5/o;for(let h=0,M=0;h<f.length;h+=3,M+=2)switch(a.fromArray(f,h),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),f[h+0]=u.x*Math.sign(a.x)+l.x*s,f[h+1]=u.y*Math.sign(a.y)+l.y*s,f[h+2]=u.z*Math.sign(a.z)+l.z*s,d[h+0]=l.x,d[h+1]=l.y,d[h+2]=l.z,Math.floor(h/g)){case 0:y.set(1,0,0),p[M+0]=Zi(y,l,"z","y",s,i),p[M+1]=1-Zi(y,l,"y","z",s,t);break;case 1:y.set(-1,0,0),p[M+0]=1-Zi(y,l,"z","y",s,i),p[M+1]=1-Zi(y,l,"y","z",s,t);break;case 2:y.set(0,1,0),p[M+0]=1-Zi(y,l,"x","z",s,e),p[M+1]=Zi(y,l,"z","x",s,i);break;case 3:y.set(0,-1,0),p[M+0]=1-Zi(y,l,"x","z",s,e),p[M+1]=1-Zi(y,l,"z","x",s,i);break;case 4:y.set(0,0,1),p[M+0]=1-Zi(y,l,"x","y",s,e),p[M+1]=1-Zi(y,l,"y","x",s,t);break;case 5:y.set(0,0,-1),p[M+0]=Zi(y,l,"x","y",s,e),p[M+1]=1-Zi(y,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Wn=9015448,hi=4605511,pi=1777704,di=593168,Th=14603185,u2=13997636,Po=16752147,ja=14825238,{sin:Vs,cos:Io,PI:Qa}=Math,f2=Qa*2,qS=new Lt({vertexColors:!0,toneMapped:!1}),wh=(n,e)=>(n.castShadow=!0,n.name=e,n),Ka=(n,e,t,i,r,s,o,c,a=.024)=>n.put(new Vr(s,o,c,1,a),e,t,i,r),xt=(n,e,t,i,r,s=0,o=0,c=t,a=16)=>n.bar(e,t,[s,o,i],[s,o,r],a,c),Kp=new Map;function Ja(n,e){return Kp.has(n)||Kp.set(n,e()),Kp.get(n).clone()}function YS(n,e,t,i,r){let s=n(),o=t-i;for(let c of[-1,1]){for(let a of[-1,1]){let l=a*.253,u=.253*c;s.box(pi,u,o-.141,l,.093,.242,.101),s.box(Wn,u,o-.051,l,.117,.044,.129),s.bar(Th,.023,[u,o,l],[u,o+.027,l],6)}s.box(hi,c*.251,o-.024,0,.112,.055,.64),s.bar(hi,.028,[c*.251,o,-.249],[c*.117,o+.078,.131],10),s.bar(Wn,.021,[c*.251,o,.249],[c*.12,o+.081,-.169],10)}Ka(s,pi,0,o-.011,0,.531,.072,.519);for(let[c,a,l,u]of[[.219,.048,.037,Wn],[.19,.048,.085,di],[.212,.023,.118,hi]])s.bar(u,c,[0,o+l-a/2,0],[0,o+l+a/2,0],20);for(let c=0;c<12;c++){let a=.181*Vs(c*Qa/6),l=.181*Io(c*Qa/6);s.bar(Wn,.014,[a,o+.13,l],[a,o+.145,l],6)}s.box(pi,0,o+.144,0,.38,.062,.195);for(let c of[-1,1]){let a=(r?.252:.172)*c;s.bar(hi,.056,[c*.147,o+.155,0],[a,t,0],8),s.bar(pi,.086,[a*.96,t,0],[a+c*.045,t,0],12),s.bar(Wn,.05,[a+c*.046,t,0],[a+c*.066,t,0],8)}return wh(s.finish(e),"Hood cradle")}function $S(n,e){let t=n();Ka(t,hi,0,0,.01,.34,.308,.656,.047),Ka(t,pi,0,.013,.327,.299,.23,.074),t.box(di,0,.025,.369,.195,.105,.012);for(let i=0;i<3;i++)t.box(i===0?ja:Wn,0,i*.028-.004,.38,.15,.009,.013);for(let i of[-1,1]){t.box(Wn,i*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(Th,.015,[.164*i,.041,r],[.182*i,.041,r],6)}t.box(di,0,.168,0,.221,.041,.54);for(let i=-5;i<=5;i++)t.box(hi,0,.195,i*.046,.208,.021,.024);Ka(t,pi,0,.226,.131,.121,.114,.192),xt(t,di,.047,.234,.241,0,.226),xt(t,ja,.028,.241,.244,0,.226),Ka(t,pi,-.293,-.041,-.028,.224,.247,.445),t.box(Wn,-.407,-.026,-.028,.016,.189,.329),t.box(di,-.417,-.026,-.028,.012,.139,.287);for(let i=0;i<4;i++)t.box(Po,-.425,-.026,.059-i*.059,.009,.109,.027,.38);for(let i=0;i<=8;i++){let r=i/8,s=-.11-.257*r,o=.125-.023*r+.061*Vs(Qa*r);xt(t,u2,.019,.105,-.072,s,o,.019,7),xt(t,Th,.021,.103,.116,s,o,.021,7),xt(t,ja,.019,-.072,-.128,s,o,.002,7),t.box(pi,s,o,.032,.034,.044,.029)}return t.box(di,.169,.012,-.135,.028,.101,.174),t.box(u2,.186,.014,-.123,.009,.029,.118),xt(t,di,.179,-.286,-.419),xt(t,Wn,.191,-.355,-.377),xt(t,hi,.175,-.41,-.523),wh(t.finish(e),"Heavy receiver")}function ZS(n,e){let t=n();xt(t,di,.05,-.509,-1.31);for(let i=0;i<6;i++){let r=.098*Vs(i*f2/6),s=.098*Io(i*f2/6);xt(t,Wn,.035,-.494,-1.396,r,s,.035,10),xt(t,pi,.039,-1.309,-1.442,r,s,.039,10),xt(t,Wn,.041,-1.428,-1.453,r,s,.041,10),xt(t,di,.028,-1.453,-1.456,r,s,.028,10)}for(let i of[-.542,-.926,-1.249])xt(t,pi,.164,i+.046,i-.036),xt(t,i<-1?Po:hi,.17,i+.012,i-.019),xt(t,Wn,.16,i-.036,i-.044);return wh(t.finish(e),"Rotating barrels")}function JS(n,e){let t=n();xt(t,pi,.252,.324,-.932),xt(t,hi,.26,.281,-.194),xt(t,di,.223,.324,.339),xt(t,Wn,.189,.339,.348),xt(t,pi,.166,.348,.355);for(let i=0;i<5;i++)t.box(hi,0,(i-2)*.051,.362,.214,.022,.016);for(let i=0;i<8;i++){let r=i*Qa/4;t.box(i%2===0?7695191:hi,-Vs(r)*.247,Io(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(Wn,.014,[-Vs(r)*.261,Io(r)*.261,s],[-Vs(r)*.282,Io(r)*.282,s],6)}for(let[i,r]of[[.241,Wn],[.168,Po],[-.212,di],[-.83,di],[-.866,Po],[-.934,hi]])xt(t,r,.279,i+.024,i-.024);xt(t,Wn,.258,-.955,-1.006),xt(t,di,.224,-1.006,-1.009),xt(t,hi,.193,-1.009,-1.011),xt(t,di,.169,-1.011,-1.014);for(let i of[-1,1]){t.box(pi,i*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(Po,i*.298,0,-.36-.084*r,.017,.103,.04,-.52);xt(t,Wn,.027,.257,-.926,i*.208,.203,.027,8)}return Ka(t,di,0,.279,.024,.173,.146,.253),xt(t,hi,.058,.151,.168,0,.282),xt(t,ja,.039,.168,.171,0,.282),t.box(Th,0,.275,-.537,.057,.018,.279),wh(t.finish(e),"Siege launcher")}function h2(n,e,t,i,r){let s=[1.155,1.49,1.201,i===2?1.257:1.421][t],o=r?.409:.348,c=s+o,a=-1.29,l=Ja("base"+s+o,()=>YS(n,e,c,o,r));l.position.z=a;let u=r?Ja("launcher",()=>JS(n,e)):Ja("receiver",()=>$S(n,e)),f=r?Ja("nose",()=>{let d=n();return xt(d,ja,.141,-1.014,-1.075,0,0,.108),xt(d,Po,.108,-1.075,-1.095,0,0,.093),xt(d,pi,.093,-1.095,-1.172,0,0,.026),d.finish(e)}):Ja("rotor",()=>ZS(n,e));return u.add(f),{base:l,gun:u,part:f,y:c,z:a,muzzle:r?1.018:1.458}}var KS=new z(0,0,-1);function d2(n,e,t,i){let r=Ja("missile",()=>{let f=e();xt(f,hi,.136,1.09,.246),xt(f,Po,.141,.459,.366),xt(f,ja,.137,.248,0,0,0,.012);for(let y=0;y<4;y++){let x=y*Qa/2;f.box(pi,-Vs(x)*.145,Io(x)*.145,.927,.037,.228,.281,0,0,x)}let d=f.finish(t),p=e();xt(p,16741152,.124,1.084,2.42,0,0,.012),xt(p,16773038,.144,1.09,1.83,0,0,.032),d.add(p.finish(qS));let g=i.clone();return g.position.z=1.26,g.scale.setScalar(2.8),d.add(g),d});r.name="Rocket flight";let s=new ut,o=new Float32Array(114);s.setAttribute("position",new ft(o,3).setUsage(Gt));let c=new os(s,new Ua({map:i.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));c.frustumCulled=!1,r.visible=c.visible=!1,n.add(r,c);let a=new z,l=new z,u=new z;return{dispose(){s.dispose(),c.material.dispose()},update(f,d,p){let g=(d-f.rocketT)/.32;if(c.visible=!!f.round&&g>=0&&g<2,r.visible=c.visible&&g<1&&f.exploded!==f.round,!c.visible)return;a.set(f.rx,f.ry,-f.rs),l.set(f.ex,f.ey,-f.es).sub(a),a.sub(n.position),r.visible&&(r.position.copy(a).addScaledVector(l,g).applyQuaternion(p),r.quaternion.setFromUnitVectors(KS,u.copy(l).normalize().applyQuaternion(p)),r.rotateZ(g*10)),c.material.opacity=.64*Math.min(1,2-g),c.material.size=1.17+g*.99;let y=Math.floor(Math.min(1,g)*38);s.setDrawRange(0,y);for(let x=0;x<y;x++){let h=g-x/38;u.copy(a).addScaledVector(l,x/38),u.x+=h*.42*Vs(x*5),u.y+=h*(.43+.3*Io(x*41)),u.applyQuaternion(p).toArray(o,x*3)}s.attributes.position.needsUpdate=!0}}}var ls=z,yr=8947068,Ji=1250583,ec=3290426,Qp=13155755,Cl=14062910,p2=16767614,m2=.866,Ah=-.756,g2=[1.66,1.74,1.58,1.66],jp=new Map,Rl,e0,x2,t0,v2;function jS(n,e,t){if(!jp.has(t)){let i=n(),r=g2[t];for(let o of[-1,1]){let c=o*m2;i.box(ec,c,r-.137,Ah,.224,.068,.489),i.box(yr,c,r-.177,Ah,.209,.024,.472);for(let a of[-1,1]){let l=Ah+a*.16;i.bar(ec,.036,[o*.615,1.014,l+.087*a],[c,r-.181,l],8),i.bar(Ji,.032,[o*.645,1.023,l-.13*a],[c,r-.195,l],8),i.bar(yr,.023,[o*.747,1.188,l],[c,r-.184,l],7),i.box(Ji,c,r-.093,l,.211,.045,.055),i.bar(Qp,.018,[c+o*.109,r-.136,l],[c+o*.123,r-.136,l],6)}}let s=i.finish(e);s.castShadow=!0,jp.set(t,s)}return jp.get(t).clone()}function QS(n,e){if(Rl)return;let t=n(),i=(f,d,p,g,y=12,x=d)=>t.bar(f,d,[0,0,p],[0,0,g],y,x);t.put(new Vr(.193,.184,.623,1,.023),ec,0,0,-.046),t.box(Ji,0,.088,-.059,.118,.043,.532),t.box(yr,0,.111,-.084,.07,.009,.452),t.box(Ji,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(Ji,0,.011,.268,.139,.12,.045),t.box(yr,0,.015,.292,.11,.087,.012),t.box(Ji,0,.013,.301,.073,.049,.008),t.box(Cl,0,.009,.306,.05,.013,.005),t.box(yr,.1,0,-.026,.019,.104,.238),t.box(Ji,.112,.003,-.029,.01,.081,.19),t.box(Cl,.117,-.024,-.026,.006,.013,.139),t.box(ec,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let d=f*.051-.123;t.bar(Cl,.018,[-.137,.093,d],[-.068,.093,d],6),t.box(Ji,-.117,.099,d,.023,.028,.027)}for(let f of[-1,1]){for(let d of[.187,-.252])t.bar(Qp,.014,[f*.099,.025,d],[f*.108,.025,d],6);t.box(yr,f*.098,.063,-.052,.01,.013,.52),t.box(Ji,f*.084,-.064,-.099,.037,.051,.448)}i(yr,.083,-.348,-.407),i(Ji,.078,-.408,-.869);for(let f=0;f<8;f++)i(f===0?yr:ec,.087,-.429-.054*f,-.46-.054*f,10);i(yr,.087,-.866,-.93,10,.056),i(ec,.044,-.928,-1.361),i(Qp,.049,-1.021,-1.059),i(Ji,.066,-1.34,-1.539),i(yr,.07,-1.337,-1.374),i(Cl,.071,-1.38,-1.397),i(yr,.067,-1.536,-1.561),i(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)t.box(Ji,0,0,-1.418-f*.033,.137,.045,.018);Rl=t.finish(e),Rl.castShadow=!0,Rl.name="Riot pod";let r=n();r.bar(Cl,.024,[0,-.059,0],[0,.051,0],8),r.bar(p2,.026,[0,-.063,0],[0,-.055,0],8),r.bar(p2,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),e0=r.finish(new Mt({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=n();for(let f=0;f<10;f++){let d=2.4*f,p=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[p*Math.cos(d),p*Math.sin(d),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),x2=s.finish(new Lt({vertexColors:!0,transparent:!0,blending:jn,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let c=o.getContext("2d"),a=c.createRadialGradient(32,32,0,32,32,32);for(let[f,d]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])a.addColorStop(f,d);c.fillStyle=a,c.fillRect(0,0,64,64);let l=new Dn(o);l.colorSpace=Dt,t0=new ll(new Da({map:l,blending:jn,depthWrite:!1,toneMapped:!1}));let u=n();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),v2=u.finish(new Lt({vertexColors:!0,transparent:!0,blending:jn,depthWrite:!1,toneMapped:!1,side:Rt}))}function y2(n,e,t,i,r,s){QS(i,r);let o=un(s),c=o==="rocket",a=o==="heavy",l=o!=="twin"?h2(i,r,t,s,c):null,u=c?d2(n,i,r,t0):null,f=l?.muzzle||1.566;e.add(l?.base||jS(i,r,t));let d=(l?[1]:[-1,1]).map(R=>{let L=new Vt,O=l?.gun||Rl.clone(),G=x2.clone(),H=t0.clone();return l?L.position.set(0,l.y,l.z):L.position.set(R*m2,g2[t],Ah),L.rotation.order="YXZ",O.scale.x=R,L.add(O),e.add(L),O.add(G,H),G.position.z=-f,H.position.z=-f-.24,G.visible=H.visible=!1,{d:R,pivot:L,gun:O,spark:G,glow:H,age:5,gain:1}}),p=Array.from({length:14},()=>({life:0,p:new ls,v:new ls,spin:0})),g=new In(e0.geometry,e0.material,p.length);g.name="Spent brass",g.frustumCulled=!1,g.instanceMatrix.setUsage(Gt);let y=v2.clone(),x=new Ot,h=new ls(0,1,0);y.visible=g.visible=!1,n.add(g,y);let M=0,T=0,m=1,v=0,_=new tn,w=new ls,A=new ls,S=new ls,b=new ls,C=new ls,P=new ls;function E(R,L,O){let G=R.round||0,H=G>M&&!R.out&&!R.reboot;if(G<M||R.reboot||R.out){m=1;for(let ne of p)ne.life=0;for(let ne of d)ne.age=1}M=G,m+=L,_.copy(n.quaternion).invert(),u&&(u.update(R,O,_),l.part.visible=!!R.ammo),H&&(m=0,c?S.set(R.ex,R.ey,-R.es):S.set(R.dx,1.91+R.dy,-R.beam).add(n.position),A.copy(S).sub(n.position).applyQuaternion(_).sub(e.position).applyQuaternion(x.quaternion.copy(e.quaternion).invert()));for(let ne of d){let{pivot:he,gun:ce,d:re,glow:we,spark:pe}=ne;if(ne.age+=L,H){let W=C.copy(A).sub(he.position),me=Math.max(3,-W.z);he.rotation.y=ke(-Math.atan2(W.x,me),-.2,.2),he.rotation.x=ke(Math.atan2(W.y,me),-.107,.158)}else if(m>.19){let W=Math.exp(-L*10);he.rotation.y*=W,he.rotation.x*=W}if(H&&(l||re===(G%2?1:-1))&&(ne.age=0,ne.gain=.73+Math.random()*.59,pe.rotation.z=Math.random()*6.28,!c)){let W=p[T++%p.length];W.life=1,W.spin=14+Math.random()*26,W.p.set(a?.192:.15*re,.023,a?-.121:-.032).applyQuaternion(he.quaternion).add(he.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(n.quaternion).add(n.position),W.v.set(re*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(n.quaternion),W.v.x+=R.vx,W.v.z-=R.v*Math.cos(R.yaw),W.v.y+=R.vy,b.set(0,0,-f).applyQuaternion(he.quaternion).add(he.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(n.quaternion).add(n.position),w.copy(S).sub(b),v=w.length(),w.normalize()}a&&(l.part.rotation.z+=L*[0,23,40,57][ir(R)]*Math.exp(-ne.age*3.5)),ce.position.z=(c?.16:a?.117:.081)*Math.exp(-ne.age*(c?9:26));let X=Math.max(0,1-ne.age*(c?8:16))*ne.gain*(c?1.7:a?1.36:1);pe.visible=we.visible=X>0,X>0&&(pe.scale.setScalar(X),we.scale.setScalar(1.32*X))}let xe=ke(m/.078,0,1);if(y.visible=xe<1&&v>.3,y.visible){let ne=Math.min(v,.5+xe*v),he=Math.max(0,ne-Math.min(4.15,v*.32));y.position.copy(b).addScaledVector(w,(ne+he)*.5).sub(n.position).applyQuaternion(_),y.scale.set(1,ne-he,1),y.quaternion.setFromUnitVectors(h,P.copy(w).applyQuaternion(_))}g.count=0;for(let ne of p)if(ne.life>0){let he=H&&ne===p[(T-1)%p.length]?0:L;if(ne.life-=he,ne.p.addScaledVector(ne.v,he),ne.v.multiplyScalar(Math.exp(-.44*he)),ne.v.y-=9.81*he,ne.p.y<=De(ne.p.x,-ne.p.z)){ne.life=0;continue}x.position.copy(ne.p).sub(n.position).applyQuaternion(_),x.rotation.set(ne.life*ne.spin,ne.life*17,ne.life*9),x.scale.setScalar((a?1.35:1)*Math.min(1,Math.max(0,5*ne.life))),x.updateMatrix(),g.setMatrixAt(g.count++,x.matrix)}g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0)}return{update:E,dispose(){g.dispose(),u?.dispose()}}}var{PI:Eh,sin:Pl,cos:rc,sqrt:b2,abs:eM,min:S2,max:Ch}=Math,tc=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function sc(n,e){let t=0;for(;t<tc.length-2&&tc[t+1][0]<n;)t++;let i=tc[t],r=tc[t+1],s=tc[t-1]||i,o=tc[t+2]||r,c=r[0]-i[0],a=Ch(0,S2(1,(n-i[0])/c)),l=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-i[e])/(o[0]-i[0]);return i[e]+(r[e]-i[e])*a*a*(3-2*a)+c*a*(1-a)*(l*(1-a)-u*a)}function _2(n,e,t){let i=[],r=[],s=[];for(let c=0;c<=e;c++)for(let a=0;a<=n;a++){i.push(...t(a/n,c/e)),s.push(a/n,c/e);let l=c*(n+1)+a;c&&a&&r.push(l-n-2,l-1,l,l-n-2,l,l-n-1)}let o=new ut;return o.setAttribute("position",new rt(i,3)),o.setAttribute("uv",new rt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Mi(n,e,t,i=0){let r=sc(e,2),s=sc(e,3),o=t>0?s*(1-.112*t)*b2(Ch(0,1-t**5)):s*(1+.13*t**3);return[n*(o+i),r+t*(t>0?sc(e,1)-r:.746),e]}function Il(n,e,t=0){let i=rc(e*Eh/2),r=sc(n,2);return[Math.sign(e)*sc(n,3)*(1-.112*i)*b2(Ch(0,1-i**5)),r+(sc(n,1)-r)*i+t,n]}function Ni(n,e){return Array.from({length:n+1},(t,i)=>e(i/n))}function xn(n,e,t,i,r=6){let s=new Ui(i.map(o=>new z(...o)));n.put(new Os(s,r,t,6,!1),e,0,0,0)}function us(n,e,t,i,r,s,o,c,a=0){n.put(new gn(1,18,10).scale(s,o,c),e,t,i,r,a)}function nc(n,e,t,i,r,s,o,c,a=0){let l=new kt(s,c,6,32).scale(1,o/s,1);n.put(l,e,t,i,r,a)}var Ln=12630706,fs=14868958,mi=921619,ic=2303272,_r=4802631,tM=[13555164,1053466,10790828,14248740,1255760],nM=[47103,16721184,16763648,16759884,16773071],iM=["526","71","13","27","88"];function M2(n,{kit:e,metal:t,paint:i,lacquer:r,nickel:s,bulb:o,glass:c}){let a=new Vt,l=e(),u=e(),f=e(),d=e(),p=e(),g=e(),y=tM[n],x=nM[n],h=n===1||n===4,M=n===1||n===3?1.37:1.327,T=(b,C,P,E,R)=>b.put(_2(P,E,R),C,0,0,0);T(l,y,32,54,(b,C)=>Il(-1.84+3.37*C,2*b-1));function m(b,C,P){T(p,1582127,C,P,b);for(let E of[R=>b(R,0),R=>b(R,1),R=>b(0,R),R=>b(1,R)]){let R=Ni(12,E);xn(f,mi,.016,R,12),xn(u,n===1?_r:Ln,.007,R.map(([L,O,G])=>[L*1.01,O+.011,G*1.007]),12)}}for(let b of[-1,1]){let C=b>0;m((P,E)=>{let R=2*P-1,L=2*E-1,O=C?1.164+.191*L*(1-.23*R**6)-.077*R*R:-.578+.171*L*(1-.14*R**8)+.108*R*R;return Il(O,R*(C?.367:.418)*(1-.068*L**6),.014)},24,10)}for(let b=-16;b<=16;b++){let C=b/16;xn(f,mi,.009,Ni(4,P=>Il(1.391-.063*C*C+.095*P,C*.37,.009)),4)}xn(u,Ln,.009,Ni(14,b=>Il(-1.836+1.03*b,0,.007)),18),f.box(mi,0,.606,-.071,1.08,.347,2.95),f.box(ic,0,.993,.012,1.02,.477,2.87),u.box(_r,0,.419,-.12,.91,.053,2.86),T(l,y,20,6,(b,C)=>{let P=2*b-1;return[P*(.253+.112*C),.908-.068*C+.036*(1-P*P),-1.843+.048*P*P-.026*C]}),f.box(mi,0,.869,-1.691,.73,.154,.281),u.bar(Ln,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(mi,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(fs,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),T(l,y,18,5,(b,C)=>{let P=Il(1.53,2*b-1);return[P[0],P[1]*(1-C)+C*1.083,1.527]});let v=document.createElement("canvas");v.width=1024,v.height=512;let _=v.getContext("2d");_.fillStyle=h?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(iM[n],0,13,972);let w=new Dn(v);w.colorSpace=Dt,w.anisotropy=8;let A=new Mt({map:w,side:Rt,alphaTest:.47,roughness:.41,metalness:.31});for(let b of[-1,1]){if(T(l,y,40,10,(R,L)=>{let O=-1.84+3.37*R,G=S2(1,Ch(0,(eM(O)-.61)/.48)),H=Mi(b,O,-L*(1-.74*G));return H[0]-=b*G*L*.116,H}),f.box(ic,b*.548,.773,-.126,.065,.504,2.456),xn(f,ic,.022,Ni(10,R=>Mi(b,-.587+1.15*R,-.97,.003)),11),xn(u,Ln,.009,Ni(10,R=>Mi(b,-.587+1.15*R,-.915,.003)),11),n===2||n===3||n===4)for(let R=0;R<4;R++){let L=.054*R;xn(f,mi,.021,Ni(5,O=>Mi(b,.409+L+(.338-L)*O,-.083-1.66*L,.024)),7),xn(u,_r,.008,Ni(5,O=>Mi(b,.409+L+(.338-L)*O,-.055-1.66*L,.025)),7)}m((R,L)=>{let O=.045*(2*L-1)**6,G=-.675+.882*R+(.319*L+O)*(1-R)-O*R;return Mi(b,G,.064+.768*L-.025*(2*R-1)**8*(2*L-1),.013)},16,9),m((R,L)=>{let O=.067*(2*L-1)**6,G=.276+.698*R+(.048*L+O)*(1-R)-(.212*L*L+O)*R;return Mi(b,G,.069+.734*L-.07*R*R*L,.013)},16,9);let C=(R,L,O,G,H,xe,ne)=>T(d,R,24,2,(he,ce)=>Mi(b,L+O*he,G+(H-G)*he+xe*(ce-.5)*(.2+.8*he),ne));C(h?12501951:mi,-.61,1.42,-.895,-.122,.29,.006),C(x,-.62,1.465,-.94,-.31,.067,.009),C(h?_r:ic,-.448,1.221,-.944,-.458,.086,.006);let P=new ct(_2(14,7,(R,L)=>Mi(b,-.21-b*(R-.5)*.63,-.525+L*.453,.012)),A);P.receiveShadow=!0,a.add(P);for(let R of[-.66,.236])xn(f,1512730,.006,Ni(9,L=>Mi(b,R,-.964*L,.012)),9);xn(u,h?_r:Ln,.009,Ni(22,R=>Mi(b,-1.35+2.537*R,0,.005)),22),u.bar(fs,.018,Mi(b,.067,-.102,.034),Mi(b,.19,-.102,.04)),u.bar(Ln,.014,Mi(b,-.51,.122),[.945*b,1.464,-.527]),us(u,y,.971*b,1.48,-.527,.078,.061,.043),us(p,7506578,.971*b,1.48,-.494,.066,.051,.012),u.bar(Ln,.043,[b*.73,.512,-.757],[b*.73,.512,.757],12);for(let R of[-1,1]){let L=(O,G)=>{let H=(O-.5)*2.52,xe=.455+.523*G-.083*(2*O-1)**4;return[b*xe,.665+(.646-.082*G**4-.055*(1-G)**4)*rc(H),R*(M+.628*Pl(H))]};T(l,y,26,10,L),xn(u,h?_r:Ln,.012,Ni(26,O=>L(O,1)),26),T(d,mi,21,5,(O,G)=>{let H=L(O,G);return H[1]-=.021,H}),xn(u,_r,.014,Ni(18,O=>L(O,.993)).map(([O,G,H])=>[O,G-.017,H]),18),xn(f,mi,.023,Ni(26,O=>L(O,.02)),26);for(let O of[0,1])xn(u,_r,.014,Ni(10,G=>L(O,G)),10);u.bar(_r,.032,[b*.5,.785,R*M],[b*.62,R<0?1.073:1.178,R*(M+.119)])}let E=.737*b;us(f,mi,E,1.015,-1.718,.14,.133,.158),us(l,y,E,1.045,-1.802,.193,.193,.193),us(u,fs,E,1.05,-1.916,.181,.181,.094,.18),us(p,1382174,E,1.057,-1.955,.153,.153,.071,.18),nc(u,Ln,E,1.051,-1.98,.165,.165,.013,.18),nc(g,16775393,E,1.064,-2.001,.122,.122,.012,.18),g.bar(16775919,.009,[E-.096,1.07,-2.028],[E+.096,1.07,-2.028]),us(f,mi,E,1.017,1.722,.129,.126,.154,-.45),us(l,y,E,1.037,1.806,.141,.182,.149,-.45),us(f,3671045,E,1.059,1.948,.103,.166,.046,-.45),nc(g,16717576,E,1.077,1.987,.072,.117,.012,-.45),nc(g,16740676,E,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let b=-2;b<=2;b++)f.bar(mi,.045,[b*.152,.727,-1.942],[b*.152,.762,-2.001],14),u.bar(Ln,.012,[b*.152,.586,-1.837],[b*.152,.586,-1.886],6);xn(u,Ln,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let b of[-1,1])xn(u,Ln,.034,[[b*.413,.472,-1.314],[b*.448,.497,-1.759],[b*.474,.813,-2.01],[b*.46,1.005,-2.01]],13);f.box(ic,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let b=-5;b<=5;b++)u.box(Ln,b*.047,.632,1.751,.012,.305,.042);let S=(b,C,P,E,R,L=24)=>b.bar(C,P,[0,.99,E],[0,.99,E+R],L);S(u,_r,.284,1.47,.236),S(f,mi,.257,1.694,.018),nc(u,fs,0,.99,1.71,.27,.27,.014);for(let b=0;b<13;b++){let C=2*Eh*b/13;u.box(b%3?10392969:Ln,.157*rc(C),.99+.157*Pl(C),1.725,.19,.018,.055,.61,0,C+.165)}S(u,8749176,.094,1.705,.077),S(f,ic,.068,1.776,.011),S(u,fs,.041,1.78,.03,8);for(let b of[-1,1]){let C=b*.389;for(let P=0;P<4;P++){let E=Eh*(P+.5)/4;u.bar(fs,.013,[b*.269*Pl(E),.99+.269*rc(E),1.707],[b*.269*Pl(E),.99+.269*rc(E),1.734],6)}for(let P=0;P<2;P++){let E=C+b*.038*P;xn(f,1315348,.013,[[E,.698,1.731],[b*.501,.812,1.668],[b*.509,1.036,1.535],[b*.291,1.091+.025*P,1.511]],10)}for(let P=0;P<5;P++)u.box(9997182,.077*b,.427+P*.037,1.748,.138,.012,.088);u.box(5854548,C,.731,1.595,.226,.245,.22);for(let P=0;P<6;P++)u.box(Ln,C,.624+P*.041,1.606,.262,.013,.236);f.bar(mi,.104,[C,1.034,1.564],[C,1.211,1.564],16);for(let P=0;P<16;P++){let E=P*Eh/8,R=C+.102*Pl(E),L=1.564+.102*rc(E);u.bar(7893092,.008,[R,1.039,L],[R,1.215,L],5)}for(let P of[1.038,1.215])u.bar(fs,.115,[C,P,1.564],[C,P+.021,1.564],18);for(let P=0;P<2;P++){let E=b*(.427-.114*P);xn(u,P?10583896:9926753,.04,[[E,.661,1.523],[E,.48,1.715],[E*.39,.453+.083*P,1.85],[E*.37,.645+.081*P,1.861],[C,.79,1.702],[C,.917,1.65]],22)}u.bar(7563614,.098,[C,.938,1.532],[b*.377,.937,1.877],20),nc(u,fs,b*.377,.937,1.877,.092,.092,.012),f.bar(mi,.084,[b*.377,.937,1.86],[b*.377,.937,1.881],20),xn(u,Ln,.034,[[b*.565,.795,1.345],[b*.531,.684,1.7],[b*.391,.463,1.941],[b*.27,.441,1.958],[0,.441,1.954]],13),u.bar(Ln,.035,[b*.48,.503,1.341],[b*.34,.442,1.944]),xn(u,fs,.028,[[b*.475,.588,1.822],[b*.362,.767,1.913],[b*.281,.79,1.925],[0,.79,1.932]],12),u.bar(_r,.023,[b*.32,.791,1.925],[b*.359,.44,1.944]);for(let P=0;P<3;P++)u.bar(Ln,.013,[b*.44,.505+P*.11,1.681],[b*.44,.515+P*.11,1.71],6)}for(let[b,C]of[[l,n===0?s:r],[u,t],[f,i],[d,r],[p,c],[g,o]]){let P=b.finish(C);P.castShadow=b!==g&&b!==d,a.add(P)}return a}function T2(n,{kit:e,metal:t,paint:i,lacquer:r,nickel:s,rubber:o,bulb:c,glass:a}){let l=new Vt,u=e(),f=e(),d=e(),p=e(),g=e(),y=[12290396,3487805,15066335,12529691,15789798][n],x=[15255444,7567745,14276816,15556155,13750474][n],h=4472891,M=9733752,T=1053207,m=461068,v=1976886,_=n===1||n===3?1.37:1.327,{cos:w,sin:A,PI:S,abs:b}=Math,C=(pe,X,W)=>pe+(X-pe)*W,P=(pe,X,W)=>pe.map((me,Se)=>C(me,X[Se],W));function E(pe,X,W,me,Se=7){for(let Ce=1;Ce<me.length;Ce++)pe.bar(X,W,me[Ce-1],me[Ce],Se)}function R(pe,X,W,me=!1){let Se=W[0].length,Ce=[];for(let ge=1;ge<W.length;ge++)for(let I=1;I<Se;I++){let le=ge*Se+I,Me=le-Se;Ce.push(Me-1,le-1,le,Me-1,le,Me)}let Re=new ut;Re.setAttribute("position",new rt(W.flat(2),3)),Re.setIndex(me?Ce.reverse():Ce),Re.computeVertexNormals(),pe.put(Re,X,0,0,0)}function L(pe,X,...W){let me=new ut,Se=[];for(let Ce=2;Ce<W.length;Ce++)Se.push(...W[0],...W[Ce-1],...W[Ce]);me.setAttribute("position",new rt(Se,3)),me.computeVertexNormals(),pe.put(me,X,0,0,0)}function O(pe,X,W,me,Se=!1){let Ce=W[0].map((ge,I)=>new Ui(W.map(le=>new z(...le[I])),!1,"catmullrom",.37)),Re=Array.from({length:me+1},(ge,I)=>Ce.map(le=>le.getPoint(I/me).toArray()));return R(pe,X,Re,Se),Re}function G(pe,X,W,me,Se,Ce=14){pe.bar(X,Se,W,me,Ce)}function H(pe,X,W,me,Se,Ce,Re=8){G(pe,X,[W,me,Se],[W,me,Se+Math.sign(Se)*.009],Ce,Re)}d.box(T,0,.696,.048,1.31,.418,3.38),d.box(2500394,0,.47,.015,1.19,.079,3.16),d.box(m,0,.975,.08,1.45,.31,1.88);let xe=pe=>1.984-.119*pe*pe,ne=pe=>pe<.22?.931:pe<.43?.931-(pe-.22)*.46:.835+(pe-.43)*.24,he=pe=>1.218+.047*Math.exp(-110*(pe-.71)**2)-.126*Math.max(0,pe-.8)*3.8,ce=e();for(let pe=-15;pe<=15;pe++){let X=pe*.059;for(let W=0;W<7;W++){let me=.825+.051*W,Se=X+.0295*(W%2);if(b(Se)>.949||me<ne(b(Se))+.023||me>he(b(Se))-.018)continue;let Ce=Array.from({length:7},(Re,ge)=>{let I=(ge+.5)*S/3,le=Se+.033*w(I);return[le,me+.032*A(I),xe(le)-.008]});E(ce,5460307,.0029,Ce.slice(0,4),4)}}let re=.133;for(let pe of[-1,1]){let Re=function(Z,te,_e,k,q,N){return O(Z,te,Ce.slice(_e,k+1).map(Q=>Q.slice(q,N+1)),(k-_e)*5,pe<0)},X=(Z,te,_e)=>[pe*Z,te,_e],W=(Z,te,..._e)=>L(Z,te,..._e.map(([k,q,N])=>X(k,q,N))),me=(Z,te,_e,k)=>O(Z,te,_e.map(q=>q.map(N=>X(...N))),k,pe<0),Se=(Z,te,_e,...k)=>E(Z,te,_e,k.map(q=>X(...q))),Ce=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([Z,te,_e,k,q,N],Q)=>{let U=Q===0?.18:Q===14?-.06:0,J=X(0,te,Z),K=X(_e,k,Z+U*.48),Y=X(q,N,Z+U),ae=P(J,K,.61);ae[1]+=.008;let j=P(K,Y,.43);return j[1]+=Q>4&&Q<12?.038:.008,[J,ae,K,j,Y]});Re(u,y,0,4,0,2),Re(u,y,0,4,2,4);let ge=Re(g,v,4,7,0,4);Re(u,y,7,10,0,2);let I=Re(g,v,7,10,2,4);Re(u,y,10,14,0,4),E(f,h,.011,[...ge,...I.slice(1)].map(Z=>Z.at(-1))),E(f,T,.018,Ce[7].slice(2)),E(f,T,.025,Ce.slice(7,11).map(Z=>Z[2])),E(f,x,.009,Ce.slice(7,11).map(Z=>Z[2].map((te,_e)=>_e===1?te+.019:te)));for(let Z=0;Z<3;Z++){let te=1.087+Z*.026,_e=-1.47+Z*.111;Se(d,T,.014,[.111,te,_e],[.288,te+.005,_e])}W(g,m,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let Z=0;Z<8;Z++){let te=.823+Z*.101,_e=1.506-(te-.823)*.259;Se(f,h,.014,[.126,_e,te],[.343+Z*.019,_e-.01,te+.02])}let le=me(u,y,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);R(u,y,le.map(([Z])=>{let te=Z[2],_e=Ce.findIndex(Q=>Q[4][2]>=te),k=_e<0?Ce.length-1:Math.max(1,_e),q=Ce[k-1][4],N=Ce[k][4];return[P(q,N,(te-q[2])/(N[2]-q[2])),Z]}),pe>0);let Me=le.map(Z=>Z[2]);E(f,x,.009,Me),R(u,2499361,Me.map(([Z,te,_e])=>[[Z,te,_e],[Z-pe*.032,te-.028,_e],[Z-pe*.106,te-.036,_e]]),pe<0);for(let Z of[-1,1]){d.box(T,pe*.53,.748,Z*_,.16,.363,.771),Se(f,h,.021,[.584,.87,Z*_-.33],[.59,1.065,Z*_],[.582,.87,Z*_+.33]),Se(f,9010019,.021,[.597,.999,Z*_],[.595,1.196,Z*_]);for(let te=0;te<3;te++)Se(f,n===2?M:14127647,.013,[.527,1.036+te*.043,Z*_],[.604,1.042+te*.043,Z*_+.059],[.665,1.05+te*.043,Z*_])}let ee=[.953,1.078,-.643],ue=[.964,1.144,.02],ve=[.996,1.191,.677],ye=[.885,.626,-.713],be=[.929,.689,.526],Ve=[.891,.572,.726],$e=[.938,1.068,.24],B=[.922,.728,-.21];W(u,y,ee,ue,$e,B,ye),W(u,y,ue,ve,$e),W(u,y,ve,Ve,be),W(u,2434086,ye,B,be,Ve),W(u,y,ee,ye,[.698,.615,-.729],[.679,1.101,-.714]),W(u,y,ve,[.664,1.157,.745],[.644,.596,.698],Ve);let D=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],ie=[$e,ve,be,B];for(let Z=0;Z<4;Z++)W(u,Z===3?3749945:2368553,ie[Z],ie[(Z+1)%4],D[(Z+1)%4],D[Z]);W(g,m,...D);for(let Z=0;Z<4;Z++)Se(f,h,.009,[.777,.819+Z*.048,.23+Z*.023],[.775,.819+Z*.048,.495+Z*.021]);W(u,T,ye,Ve,[.923,.45,.68],[.921,.458,-.692]),W(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),Se(f,h,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(M,pe*.876,.494,0,.114,.091,1.346);for(let Z=0;Z<8;Z++)f.bar(h,.014,X(.932,.498,-.611+Z*.17),X(.946,.498,-.611+Z*.17),6);Se(f,h,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let V=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let Z=0;Z<2;Z++){let te=Z?n+1:0;for(let _e of["012345","12","01643","01623","5612","05623"][te]){let[k,q,N,Q]=V[_e],U=(J,K)=>[.941+K*.026,.833+.179*K,-.425-pe*((Z-.5)*.121+(J-.5)*.078+.026*K)];Se(d,n===1?16770232:m,.018,U(k,q),U(N,Q))}}let se=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let Z=0;Z<3;Z++){let te=se[Z],_e=se[Z+1];W(u,Z===0?y:2368293,te,_e,[_e[0],.668,_e[2]+.063],[te[0],.668,te[2]+.063]),Se(f,x,.008,te,_e)}let $=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];W(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),Se(d,T,.024,...$);for(let Z=0;Z<3;Z++){let te=P($[0],$[1],Z/3+.025),_e=P($[0],$[1],(Z+1)/3-.006);Se(p,16774623,.013,[te[0],te[1],te[2]-.032],[_e[0],_e[1],_e[2]-.032])}Se(p,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),W(u,T,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),W(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),Se(f,M,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let Z=0;Z<4;Z++)Se(f,h,.012,[Z*.081,.553,-1.953],[Z*.081,.692,-2.046]);W(u,M,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),W(u,T,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let Pe=[];for(let Z=0;Z<=24;Z++){let te=Z*.04,_e=xe(te);Pe.push([X(te,he(te),_e-.021),X(te,ne(te),_e-.021)])}R(g,m,Pe,pe<0),E(f,h,.022,Pe.map(Z=>Z[1])),E(f,x,.009,Pe.map(Z=>Z[0]));let Ee=Array.from({length:17},(Z,te)=>X(.052*te,1.154+.003*A(te*.18),xe(.052*te)+.016));E(d,4196359,.029,Ee),E(p,16718603,.014,Ee.map(([Z,te,_e])=>[Z,te,_e+.022])),E(p,16738387,.005,Ee.map(([Z,te,_e])=>[Z,te,_e+.033]));let Ie=X(.851,1.063,1.942);G(f,T,X(.851,1.063,1.84),Ie,.105,28),p.put(new kt(.073,.009,7,32),16717830,Ie[0],Ie[1],Ie[2]+.006),f.put(new kt(.095,.009,7,32),h,...Ie),H(d,m,Ie[0],Ie[1],Ie[2],.063,28),W(u,T,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),W(u,h,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),W(u,T,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),G(f,h,X(re,.805,1.813),X(re,.805,2.088),.104,28),G(d,m,X(re,.805,2.088),X(re,.805,2.102),.091,28),f.put(new kt(.097,.008,7,32),M,pe*re,.805,2.1),W(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),Se(f,M,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),W(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let Z of[.286,.476,.612]){let te=1.981-Z*.081;W(u,h,[Z,.682,te],[Z,.417,te-.12],[Z,.408,1.486],[Z,.612,1.65]),Se(f,M,.011,[Z,.674,te],[Z,.412,te-.127])}for(let Z=0;Z<3;Z++)H(f,T,pe*(.079+Z*.207),.687,1.999-.013*Z,.012);W(u,M,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),H(f,h,pe*.205,.594,1.98,.019)}let we=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let pe of[-1,1])O(u,y,we.map(([X,W,me,Se])=>[[0,Se,X],[pe*(me-.028),Se-.005,X],[pe*me,Se-.024,X],[pe*(me+.022),W,X]]),12,pe<0),L(g,m,[0,1.581,0],[0,1.655,0],[pe*.14,1.65,0],[pe*.17,1.629,0],[pe*.188,1.581,0]);for(let pe=-4;pe<=4;pe++)f.box(h,pe*.029,1.61,-.003,.006,.037,.018);for(let[pe,X]of[[u,n===2?s:r],[f,t],[d,o],[ce,i],[g,a],[p,c]]){let W=pe.finish(X);W.castShadow=X!==c&&pe!==ce,l.add(W)}return l}var n0=n=>[1.223,1.37,1.327,1.2295,1.327][n];function w2(n,{kit:e,metal:t,paint:i,lacquer:r,nickel:s,bulb:o,glass:c,tire:a}){let l=new Vt,u=n===1||n===4,f=n===0,d=n===2,p=e(),g=e(),y=e(),x=e(),h=e(),M=e(),T=[5464426,1063218,16119803,13963809,14937846][n],m=[13168636,8974380,411851,15856107,35583][n],v=u?15398126:1384497,_=1250841,w=4277066,A=395531,S=12105130,b=1253930,C=n0(n),{sin:P,cos:E,PI:R}=Math,L=(ce,re,we)=>ce.map((pe,X)=>pe+(re[X]-pe)*we);function O(ce,re,we,...pe){for(let X=1;X<pe.length;X++)ce.bar(re,we,pe[X-1],pe[X],7)}function G(ce,re,we,pe=!1){let X=[],W=we[0].length;for(let Se=1;Se<we.length;Se++)for(let Ce=1;Ce<W;Ce++){let Re=Se*W+Ce;X.push(Re-W-1,Re-1,Re,Re-W-1,Re,Re-W)}let me=new ut;me.setAttribute("position",new rt(we.flat(2),3)),me.setIndex(pe?X.reverse():X),me.computeVertexNormals(),ce.put(me,re,0,0,0)}function H(ce,re,we,pe=!1,X=4){let W=we[0].map((Ce,Re)=>new Ui(we.map(ge=>new z(...ge[Re])),!1,"catmullrom",.42)),me=X*(we.length-1),Se=Array.from({length:me+1},(Ce,Re)=>W.map(ge=>ge.getPoint(Re/me).toArray()));return G(ce,re,Se,pe),Se}let xe=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];x.box(_,0,.762,0,1.27,.534,3.71),x.box(3093558,0,.479,0,1.2,.072,3.25),x.box(A,0,.937,.01,1.349,.344,1.676);let ne=xe[0][0],he=xe[11][0];x.box(_,0,.851,ne+.123,1.507,.45,.293),x.box(_,0,.91,he-.117,1.484,.572,.254),x.box(w,0,.582,ne+.18,1.126,.088,.544,.18);for(let ce of[-1,1]){let re=(V,se,$)=>[V*ce,se,$],we=(V,se,$,...Pe)=>O(V,se,$,...Pe.map(Ee=>re(...Ee))),pe=(V,se,$,Pe,Ee,Ie)=>G(V,se,[[re(...$),re(...Pe)],[re(...Ie),re(...Ee)]],ce<0),X=xe.map(([V,se,$,Pe,Ee,Ie],Z)=>{let te=Z===0?.031:Z===11?-.043:0;return[re(0,se,V),re($*.59,se*.72+Pe*.28+.006,V),re($,Pe,V+te*.46),re($*.43+Ee*.57,Pe*.51+Ie*.49+.015,V+te*.76),re(Ee,Ie,V+te)]}),W=(V,se,$,Pe,Ee=0,Ie=4)=>H(V,se,X.slice($,Pe+1).map(Z=>Z.slice(Ee,Ie+1)),ce<0),me=W(p,T,0,3),Se=W(y,b,3,5),Ce=W(p,u?_:T,5,8,0,2),Re=W(y,659737,5,8,2,4),ge=W(y,b,8,10,0,2);W(p,u?_:T,8,10,2,4),W(p,T,10,11),O(x,_,.013,...X[3]),O(x,_,.016,...X[5].slice(0,3)),O(x,_,.012,...X[8].slice(0,3)),O(x,_,.012,...ge.map(V=>V[2])),O(x,_,.02,...Se.map(V=>V[2])),O(x,_,.02,...Ce.map(V=>V[2])),O(x,_,.021,...Re[Re.length-1]),O(x,_,.016,...Re[8]),O(x,_,.016,...Re.map(V=>V[2])),O(x,w,.007,...me.map(V=>V[2]));let I=(V,se,$)=>G(p,T,[V,V.map(([Pe,Ee,Ie])=>[Pe,$,se])]);if(I(X[0],ne-.013,1.016),I(X[11],he+.012,u?1.12:1.057),u){let V=[...Se,...Ce.slice(1),...ge.slice(1)].map(se=>se[2]);O(x,w,.025,...V),O(M,m,.008,...V.map(([se,$,Pe])=>[se+ce*.012,$+.02,Pe])),we(x,w,.028,[.655,1.466,-.399],[.919,1.512,-.48]),x.box(_,ce*.933,1.517,-.482,.117,.062,.101)}else we(x,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),p.put(new gn(1,12,7).scale(.1,.056,.057),d?_:T,ce*.905,1.349,-.19),g.box(S,ce*.91,1.35,-.143,.136,.066,.012,0,-ce*.16);let le=u?.931:.847,Me=u?1.32:1.17,ue=X.map(V=>V[4]).map(([V,se,$])=>{let Pe=Math.abs($)<.793?le:.635;return[[V,se,$],re(Pe,se-.06,$),re(Pe,.675,$),re(Pe-.054,.548,$)]});H(p,T,ue,ce<0,3);for(let V of[-1,1]){let se=[],$=[],Pe=[],Ee=u?1.62:1.45;for(let Ie=0;Ie<=26;Ie++){let Z=Ee*(2*Ie/26-1),te=C*V+(.647+Math.max(0,1.327-C)*Math.max(0,V*P(Z)))*P(Z),_e=.62+.657*E(Z),k=1.116+.046*E(Z),q=.642+.179*E(Z),N=.702+(u?.706:.604)*E(Z);se.push([re(q-.043,N-.046,te),re(q+.015,N,te),re(.946,_e+.055,te),re(k-.027,_e+.007,te),re(k,_e-.024,te)]),$.push([re(k,_e-.023,te),re(k-.007,_e-.06,te),re(k-.066,_e-.065,te),re(.694,_e-.088,te)]),Pe.push(re(k,_e-.024,te))}if(G(p,d?V<0?T:m:u?T:2106408,se,ce<0),d&&V<0){let Ie=se.slice(1,12).map((Z,te)=>{let _e=L(Z[3],Z[4],.11),k=L(Z[2],Z[3],.43+te*.048);return[_e,k].map(([q,N,Q])=>[q+.005*ce,N+.006,Q-.005])});G(M,m,Ie,ce<0)}G(p,A,$,ce<0),O(x,_,.011,...Pe);for(let Ie=3;Ie<25;Ie+=5){let[Z,te,_e]=Pe[Ie];g.bar(S,.009,[Z-.01*ce,te,_e],[Z+.005*ce,te,_e],6)}}let ve=(V,se,$=0)=>[le+$+.025*(se-.646),se,V];pe(p,T,ve(-.764,.645),ve(.763,.645),ve(.763,Me),ve(-.764,Me));let ye=(V,se,$,Pe,Ee,Ie)=>{pe(M,V,ve(se,$,.006),ve(se+Ie,$,.006),ve(Pe+Ie,Ee,.006),ve(Pe,Ee,.006))};if(u){for(let V=0;V<3;V++){let se=-.353+.088*V;ye(V===2?v:m,se,.686,se+.192,1.244,.057),ye(V===0?v:m,se+.539,.774,se+.67,1.112,.054)}pe(M,m,ve(-.255,.757,.009),ve(.217,.907,.009),ve(.245,1.007,.009),ve(-.214,.866,.009)),pe(M,v,ve(.218,1.013,.009),ve(.742,1.187,.009),ve(.742,1.234,.009),ve(.216,1.068,.009)),we(x,A,.013,ve(-.524,1.304,.015),ve(-.476,.671,.015),ve(.614,.671,.015),ve(.567,1.323,.015))}else if(d){pe(M,m,ve(-.71,.658,.01),ve(.72,.658,.01),ve(.72,.974,.01),ve(-.71,.775,.01)),ye(m,.301,.793,.609,1.169,.149),ye(6471423,.236,.819,.526,1.169,.022),we(x,A,.007,ve(.59,1.17,.013),ve(.58,.676,.013),ve(-.517,.676,.013),ve(-.52,1.163,.013));for(let V=0;V<2;V++){let se=(Pe,Ee)=>ve(-.23-ce*(Pe+(V-.5)*.169+.024*Ee),1.003+Ee*.106,.018),$=(Pe,Ee)=>[[-Pe,-Ee*.67],[-Pe,Ee*.67],[-Pe*.53,Ee],[Pe*.53,Ee],[Pe,Ee*.67],[Pe,-Ee*.67],[Pe*.53,-Ee],[-Pe*.53,-Ee],[-Pe,-Ee*.67]].map(([Ie,Z])=>se(Ie,V?.395+.606*Z:Z));G(M,A,[$(.071,1),$(.04,V?.55:.734)].map(Pe=>Pe.map(Ee=>re(...Ee)))),V&&pe(M,A,se(.035,.171),se(.071,.171),se(.017,-1),se(-.022,-1))}x.box(A,ce*.486,1.715,.176,.044,.121,.16),pe(M,m,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),pe(M,m,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{ye(m,-.394,.659,-.067,1.172,.198),ye(v,-.172,.659,.155,1.172,.039);for(let V=0;V<4;V++)ye(A,-.702+V*.056,.73,-.643+V*.056,1.071,.036);we(x,A,.01,ve(.616,1.2,.014),ve(.615,.67,.014),ve(-.504,.67,.014))}x.box(_,ce*(le+.018),Me-.063,.47,.026,.034,.153),we(x,_,.049,[le,.58,-.708],[le,.58,.707]),we(g,S,.014,[le+.04,.574,-.695],[le+.04,.574,.695]);let be=ne-.047,Ve=u?1.102:1.056,$e=u?.626:.884,B=u?.178:.135,ie=(u?[[.042,Ve-.055],[.124,Ve],[.323,Ve-.013],[.388,Ve-.096],[.319,$e+.054],[.226,$e],[.078,$e+.036]]:[[.028,Ve-.023],[.088,Ve],[.281,Ve-.014],[.294,Ve-.06],[.266,$e+.016],[.106,$e],[.031,$e+.037]]).map(([V,se])=>re(V,se,be));ie.push(ie[0]),G(p,A,[ie,ie.map(()=>re(B,(Ve+$e)/2,be-.002))]),O(d?M:g,d?m:u?w:S,u||d?.02:.011,...ie);for(let V=0;V<7;V++){let se=.07+V*(u?.041:.032);we(x,u?_:w,.007,[se,$e+.036,be-.006],[se,Ve-.025,be-.006])}if(u){we(h,12124159,.016,[.433,1.092,be],[.78,1.122,ne-.017],[.88,1.165,-1.886]),we(h,m,.008,[.462,1.063,be],[.781,1.09,ne-.017]),we(x,_,.027,[.39,.668,be],[.725,.737,be],[.864,1.044,-1.928]);for(let V=0;V<3;V++)we(x,w,.013,[.473,.766+V*.052,be],[.689,.824+V*.052,be])}else if(d){pe(M,A,[.313,.917,be-.012],[.715,.924,be+.006],[.796,1.084,be+.052],[.34,1.047,be-.01]),x.box(A,ce*.529,.985,be,.378,.118,.036);for(let $ of[.428,.588])g.bar(w,.043,re($,.997,be-.022),re($,.997,be-.027),20),x.bar(b,.032,re($,.997,be-.028),re($,.997,be-.031),16),h.bar(16773066,.012,re($,.997,be-.032),re($,.997,be-.033),12);for(let $ of[.354,.515])we(h,16755466,.014,[$,1.005,be-.036],[$+.04,.956,be-.036],[$+.112,.961,be-.036],[$+.166,1.024,be-.036]);we(h,16759066,.009,[.34,1.017,be-.036],[.569,1.027,be-.036],[.732,1.041,be-.036]);let V=[[0,be-.056,.83,.584],[.46,be-.053,.849,.584],[.74,be-.029,.884,.598],[.87,be+.008,.922,.605],[1.013,be+.061,.979,.639],[1.12,be+.134,1.015,.703]],se=V.map(([$,Pe,Ee,Ie])=>[re($,Ee+.023,Pe+.084),re($,Ee,Pe),re($,Ee-.057,Pe-.016),re($,Ee-.079,Pe+.014)]);H(p,T,se,ce<0),H(p,T,V.slice(3).map(([$,Pe,Ee,Ie])=>[re($,Ee-.05,Pe-.006),re($,Ie+.041,Pe-.008),re($,Ie,Pe-.025)]),ce<0),H(x,A,V.map(([$,Pe,Ee,Ie])=>[re($,Ie+.035,Pe+.074),re($,Ie+.031,Pe-.056),re($,Ie,Pe-.055),re($,Ie,Pe+.13)]),ce<0),pe(M,A,[.514,.6,be-.021],[.873,.628,be+.001],[.867,.865,be+.015],[.548,.796,be-.02]);for(let $=0;$<8;$++)x.box(_,ce*(.589+.027*$),.713,be-.022,.01,.15,.012);we(M,m,.017,[0,1.085,ne-.012],[.29,1.084,ne-.012],[.714,1.102,ne+.028],[.88,1.149,ne+.147]);for(let $ of[.278,.578])g.bar(S,.017,re($,1.161,-1.811),re($,1.177,-1.811),14);p.box(T,ce*.516,.701,ne-.057,.058,.23,.099,0,0,ce*.126),p.box(T,ce*.851,.718,ne-.057,.065,.246,.108,0,-ce*.22,-ce*.09),x.box(A,ce*.245,.712,ne-.051,.489,.166,.02);for(let $=0;$<4;$++)x.box(w,ce*.249,.65+.033*$,ne-.067,.391,.01,.014);we(M,m,.024,[.713,.868,be-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{H(p,T,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([V,se])=>{let $=ne+.317-se;return[re(V,.903,$+.031),re(V,.88,$),re(V,.853,$+.01),re(V,.848,$+.067)]}),ce<0),x.box(A,ce*.525,.985,ne-.036,.395,.157,.073);for(let V of[.444,.596])x.bar(w,.067,re(V,.989,be),re(V,.989,be-.034),18),h.put(new kt(.048,.008,5,22),16773070,ce*V,.989,be-.037),h.bar(16774374,.022,re(V,.989,be-.034),re(V,.989,be-.039),12);h.box(16756524,ce*.697,.984,be-.027,.025,.082,.014),we(x,_,.024,[.133,.675,be],[.733,.7,be]);for(let V=0;V<3;V++)we(x,w,.008,[.13,.75+V*.036,be],[.666,.75+V*.036,be])}if(d||we(g,S,.023,[.498,.533,ne+.386],[.599,.634,ne-.044],[.764,.684,ne-.038]),u){x.box(A,ce*.558,.704,2.006,.228,.109,.065);for(let V of[.684,.715])we(g,S,.006,[.47,V,2.041],[.646,V,2.041]);h.box(11726591,ce*.558,.739,2.041,.17,.008,.007)}else if(d)for(let V of[.487,.629])x.bar(A,.069,re(V,.714,1.858),re(V,.714,2.016),24),g.bar(S,.065,re(V,.714,2.015),re(V,.714,2.035),24),x.bar(A,.052,re(V,.714,2.035),re(V,.714,2.041),24);else we(x,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),we(g,S,.088,[.558,.714,1.931],[.558,.714,2.035]),we(x,A,.07,[.558,.714,2.03],[.558,.714,2.041]);x.put(new kt(.052,.014,6,14),16007439,ce*.331,.55,1.974);for(let V of[.074,.224,.369])x.box(_,V*ce,.528,1.819,.027,.133,.342,-.15);if(u){let V=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];we(x,_,.066,...V),we(h,16720392,.019,...V.map(([se,$,Pe])=>[se,$,Pe+.065])),we(h,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let se=0;se<5;se++)we(x,w,.015,[.084,.792+se*.063,2.014],[.603,.815+se*.063,2.014]);we(g,m,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),we(x,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(d)x.box(A,ce*.566,1.081,1.93,.468,.159,.037),pe(M,A,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),we(h,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),we(h,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),we(h,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),we(p,T,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),we(h,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),x.box(_,ce*.422,1.707,.107,.052,.112,.094);else if(x.bar(A,.121,re(.63,1.075,1.83),re(.63,1.075,1.934),24),h.put(new kt(.088,.019,6,24),16718089,ce*.63,1.075,1.943),h.box(16760183,ce*.63,1.074,1.947,.104,.017,.013),!f){for(let se=0;se<4;se++)x.box(w,ce*.214,.809+.046*se,1.924,.419,.012,.021);we(p,T,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(we(x,w,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),x.box(_,ce*.913,1.554,1.881,.032,.145,.21,-.095),we(x,w,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){we(x,w,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),we(x,w,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let se of[.189,.784])we(x,w,.031,[.467,1.659,se],[.467,1.795,se]);for(let se of[1.79,1.931])we(x,_,.02,[.642,se,.061],[.642,se,.944]);for(let se of[.061,.33,.65,.944])we(x,_,.017,[.642,1.794,se],[.642,1.932,se]);x.box(6119492,.295*ce,1.977,.521,.542,.342,.664),x.box(3159597,.295*ce,2.086,.521,.558,.035,.688);for(let se of[.103,.263,.423])x.box(_,se*ce,1.972,.521,.04,.367,.682);for(let se of[.241,.74])x.box(_,.298*ce,1.974,se,.555,.37,.038);for(let se of[.324,.63])x.box(S,.581*ce,2.078,se,.017,.074,.051)}}}if(d){x.box(A,0,1.79,.108,1.198,.114,.139);for(let ce=-6;ce<=6;ce++)g.bar(S,.042,[ce*.086,1.79,.03],[ce*.086,1.79,.041],10),h.bar(14809087,.033,[ce*.086,1.79,.021],[ce*.086,1.79,.031],10);x.box(_,0,1.256,-.86,.667,.095,.611,.127),x.box(A,0,1.308,-1.168,.59,.065,.022),p.box(m,0,1.007,1.908,.683,.267,.058),x.box(A,0,.995,1.956,.598,.164,.034);for(let ce=-1;ce<=1;ce++)g.box(w,0,.995+ce*.041,1.978,.559,.009,.009)}if(u||(x.box(_,0,1.564,1.886,1.821,.045,.202,-.1),p.box(d?m:T,0,1.568,1.98,1.808,.042,.027),h.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let ce=a(3355444,!1,1,0);ce.rotation.y=-R/2,ce.position.set(0,1.004,2.028),l.add(ce);for(let re of[1.79,1.931])for(let we of[.061,.944])x.bar(_,.019,[-.649,re,we],[.649,re,we]);x.box(_,0,1.853,.027,1.236,.098,.059);for(let re=-10;re<=10;re++)h.box(16772286,re*.054,1.858,-.004,.041,.053,.014)}for(let[ce,re]of[[x,i],[p,r],[g,t],[y,c],[h,o],[M,r]]){let we=ce.finish(re);we.castShadow=re!==o,we.receiveShadow=re!==o,d&&(we.scale.y=.927),l.add(we)}return l}var{sin:Do,cos:Rh,PI:A2,min:uA,max:Gr}=Math,Ph=z,rM=new Ph(0,1,0);function sM(n,e,t,i,r=!1){n.position.copy(e),i.subVectors(t,e),r||(n.scale.y=i.length()),n.quaternion.setFromUnitVectors(rM,i.normalize())}var E2=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function C2(n,e,t){let i=new Ph,r=new Ph,s=new Ph,o=0,c=0,a=0,l=0,u=0,f=0,d,p=0,g=0,y=0;return(x,h)=>{if(!h&&d!==void 0)return;let M=E2[x.suspension]||E2[0],T=d===void 0||x.s<d-4||x.s>d+22;T&&(o=c=a=l=u=f=y=0,p=x.v,g=x.vy);let m=ke(h,0,.075),v=Do(x.yaw),_=Rh(x.yaw),w=Do(x.pitch),A=Rh(x.pitch),S=Do(x.roll),b=Rh(x.roll),C=ke((x.v-p)/Math.max(.001,m),-29,23),P=ke((x.vy-g)/Gr(.001,m),-10,24);p=x.v,g=x.vy,d=x.s;let E=b*_-S*w*v,R=-S*w*_-b*v,L=S*A,O=-S*_-b*w*v,G=-b*w*_+S*v,H=b*A,xe=0,ne=0,he=0;for(let ge of e){let I=ge.d*.931,le=ge.z;ge.baseX=x.x-le*A*v,ge.baseS=x.s-le*A*_;let Me=ge.baseX+I*E+t*O,ee=ge.baseS+I*R+t*G,ue=(De(Me+.22,ee)-De(Me-.22,ee))/.44,ve=(De(Me,ee+.22)-De(Me,ee-.22))/.44;ge.radiusY=t/Math.sqrt(1+ue*ue+ve*ve),ge.baseX+=ue*ge.radiusY,ge.baseS+=ve*ge.radiusY;let ye=De(Me+ue*ge.radiusY,ee+ve*ge.radiusY);ge.axisY=Gr(.55,H-ue*O-ve*G),ge.axisX=L-ue*E-ve*R,ge.ground=(ye-x.y+ge.radiusY+le*w-I*L-t*H)/ge.axisY,ge.bump=le<0?M.front:M.rear,ge.contact??={x:0,s:0,y:0,gap:0,load:0};let be=ke(x.v/14,0,1)*(.019*Do(ee*.438+Me*.63)+.012*Do(ee*.882-Me*1.27)),Ve=ge.ground+be;le<0?xe+=Ve*.5:ne+=Ve*.5,he+=Ve*ge.d*.25}let ce=ke(1-x.air*9,0,1),we=ke((xe-ne)*.32,-.155,.155)*ce+C*.00164*ce,pe=ke(he*.8+x.steer*ke(x.v*.003,0,.103),-.16,.16)*ce,X=ke((xe+ne)*.47-P*.00275,-.071,.105)*ce;!T&&x.land>y+.06&&(c-=x.land*(5.25+7*M.ride),l+=ke(xe-ne,-.3,.3)*x.land*3),y=x.land;let W=Math.max(1,Math.ceil(m*180)),me=m/W;for(let ge=0;ge<W;ge++)c+=((X-o)*M.rate-c*M.damping)*me,o+=c*me,l+=((we-a)*205-l*(14+M.damping*.42))*me,a+=l*me,f+=((pe-u)*146-f*(10+M.damping*.39))*me,u+=f*me;let Se=-.3,Ce=-.3;for(let ge of e){ge.bias=ge.d*.93*Do(u)*Rh(a)-ge.z*Do(a);let I=ge.ground-ge.bias-ge.bump;ge.z<0?Se=Gr(Se,I):Ce=Gr(Ce,I)}let Re=Gr(Se,Ce);if(o<Re&&(o=Math.min(.33,Re),c<0)){let ge=ke((Ce-Se)/.14,-1,1);l+=c*ge*.56/Math.abs(e[0].z),c*=.62*Math.abs(ge)-.13}n.position.y=o+M.ride,n.rotation.set(a,0,u),n.updateMatrix();for(let ge of e){let{w:I,d:le,z:Me,lower:ee,upper:ue,spring:ve,sleeve:ye,blade:be}=ge,Ve=o+ge.bias,$e=ke(ge.ground-Ve,-M.drop,ge.bump)-M.ride,B=Math.sqrt(Gr(.18,.682**2+.068**2-($e-.068)**2)),D=le*(B-.682)*ge.axisX/ge.axisY,ie=ke(ge.ground-Ve-D,-M.drop,ge.bump);T&&(ge.stroke=ie,ge.rate=0,ge.spin=0);let V=ge.stroke;for(let q=0;q<W;q++)if(ge.rate+=((-M.drop-ge.stroke)*404-ge.rate*M.shock)*me,ge.stroke+=me*ge.rate,ge.stroke<=ie){ge.stroke=ie,ge.rate=ke((ie-V)/Gr(.001,m),-3,0);break}let se=ge.stroke-M.ride,$=le*(.931+Math.sqrt(Gr(.18,.682**2+.068**2-(se-.068)**2))-.682),Pe=t+Ve+ge.stroke,Ee=ge.contact;Ee.x=ge.baseX+$*E+Pe*O,Ee.s=ge.baseS+$*R+Pe*G,Ee.y=De(Ee.x,Ee.s),Ee.gap=Gr(0,x.y+$*L+Pe*H-Me*w-ge.radiusY-Ee.y);let Ie=(ge.stroke-V)/Gr(.001,m),Z=1+ge.stroke*2.6+Ie*.124;Ee.load=ke(Z,.03,2.15)*ke(1-Ee.gap/.018,0,1),ge.spin=(ge.spin-le*x.v*m/t)%(2*A2),I.position.set($,Pe,Me),I.rotation.set(ge.spin,(le<0?A2:0)+(Me<0?-x.steer*.37:0),le*se*.196,"ZYX");let te=(q,N,Q,U,J,K,Y,ae=!1)=>{i.set(le*N,Q,U).applyMatrix4(n.matrix),r.set($-le*J,Pe+K,Me+Y),sM(q,i,r,s,ae)};te(ee,.159,.462,Me,.09,-.054,0),te(ue,.291,.646,Me,.128,.083,0),be&&te(be,.555,.497,.417,.119,-.066,.048);let _e=Me<0?-1:1,k=Me<0?1.043:1.167;te(ve,.596,k,Me+_e*.136,.194,-.036,_e*.114),te(ye,.596,k,Me+_e*.136,.194,-.036,_e*.114,!0)}}}function oc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},c=n[0].morphTargetsRelative,a=new ut,l=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,p,u),l+=p}}if(t){let u=0,f=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+u);u+=n[d].attributes.position.count}a.setIndex(f)}for(let u in s){let f=R2(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let d=0;d<f;++d){let p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][d]);let g=R2(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(g)}}return a}function R2(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),c=new ft(o,t,i),a=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let f=a/t;for(let d=0,p=u.count;d<p;d++)for(let g=0;g<t;g++){let y=u.getComponent(d,g);c.setComponent(d+f,g,y)}}else o.set(u.array,a);a+=u.count*t}return r!==void 0&&(c.gpuType=r),c}var pt=2106155,Yt=1053979,Dl=10266030,Gs=16774607,Hs=z,Ll=new Mt({vertexColors:!0,roughness:.58,metalness:.13}),Ih=new Lt({vertexColors:!0});function Wt(){let n=[];function e(s,o,c,a,l,u=0,f=0,d=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(d),s.translate(c,a,l);let p=new Je(o),g=new Float32Array(s.attributes.position.count*3);for(let y=0;y<g.length;y+=3)p.toArray(g,y);s.setAttribute("color",new ft(g,3)),n.push(s)}function t(s,o,c,a,l,u,f,...d){e(new mn(l,u,f),s,o,c,a,...d)}function i(s,o,c,a,l=7,u=o){let f=new Hs(...a).sub(new Hs(...c));e(new Nr(u,o,f.length(),l),s,...c.map((d,p)=>(d+a[p])/2),new tn().setFromUnitVectors(new Hs(0,1,0),f.normalize()))}function r(s=Ll){let o=new ct(oc(n),s);return o.castShadow=s===Ll,o.receiveShadow=!0,n=[],o}return{put:e,box:t,bar:i,finish:r}}var i0=new Map,r0=new Map,D2=["07","21","46","13","88"],Hr=new Mt({vertexColors:!0,metalness:.72,roughness:.243}),L2=new Mt({vertexColors:!0,side:Rt,roughness:.208,metalness:.28}),l0=new Mt({vertexColors:!0,roughness:.94});var Tn=2369322,tt=4933961,cc=1184535,$t=12105391,{PI:St,sin:Zt,cos:kn}=Math,ac={value:null};function oM(n){if(ac.value&&(!n||ac.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,i=Dh(n?4096:2048,n?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let c=0;c<1850;c++){let a=t()*s,l=t()*o,u=(t()*39+2)*o/512,f=r.createRadialGradient(a,l,0,a,l,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(a-u,l-u,u*2,u*2)}for(let c=0;c<42e3;c++){let a=t()*s,l=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=c%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(a,l,u,u*.63)}for(let c=0;c<(n?1300:550);c++){let a=t()*s,l=t()*o;r.strokeStyle=c%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(a,l),r.lineTo(a+t()**3*84+4,l+t()*13-6),r.stroke()}});i.wrapS=i.wrapT=kr,i.colorSpace=vr,ac.value?.dispose(),ac.value=i}function lc(n,e){n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 raidEye=normalize(vViewPosition);
   vec3 rayRaid=inverseTransformDirection(reflect(-raidEye,normal),viewMatrix);
   float raidEdge=pow(clamp(1.-dot(normal,raidEye),0.,1.),4.);
   float azRaid=rayRaid.x*7.+rayRaid.z*2.;
   float crestRaid=.046*sin(azRaid)+.018*cos(3.7*azRaid);
   float altitudeRaid=rayRaid.y-crestRaid;
   float widthRaid=.008+.28*roughnessFactor*roughnessFactor;
   vec3 bankRaid=mix(vec3(.11,.065,.045),vec3(.89,.54,.29),smoothstep(-1.,-.14,altitudeRaid));
   bankRaid*=1.-.87*exp(-abs(altitudeRaid+.052)*13.);
   vec3 vaultRaid=mix(vec3(1.2,1.13,1.),vec3(.085,.22,.39),smoothstep(.05,.81,altitudeRaid));
   vec3 skyRaid=mix(bankRaid,vaultRaid,smoothstep(-widthRaid,widthRaid,altitudeRaid));
   float sunRaid=max(0.,dot(rayRaid,normalize(vec3(42.,29.,-33.))));
   skyRaid+=vec3(1.5,1.29,1.)*pow(sunRaid,28.);
   vec3 F0Raid=mix(vec3(.04),diffuseColor.rgb,metalnessFactor);
   vec3 levelRaid=mix(F0Raid,vec3(.84),raidEdge);
   outgoingLight+=skyRaid*levelRaid*(1.-roughnessFactor*.79)*(${e});
   #include <opaque_fragment>
 `)}Hr.onBeforeCompile=n=>lc(n,".95");function Ul(n,e){let t=n.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=i=>{i.uniforms.raidWearMap=ac,i.vertexShader=`varying vec3 vRaidPos;
`+i.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vRaidPos=position;
  `),i.fragmentShader=`varying vec3 vRaidPos; uniform sampler2D raidWearMap;
`+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 raidUV=vec2(vRaidPos.x+vRaidPos.z*.95,vRaidPos.y+vRaidPos.z*.146);
    vec3 grit=texture2D(raidWearMap,vec2(.23,.92)*raidUV+vec2(.5,0.)).rgb;
    vec3 fineGrit=texture2D(raidWearMap,raidUV.yx*vec2(.94,3.76)).rgb;
    grit.r=mix(grit.r,fineGrit.r,.14);
    grit.g+=fineGrit.g*.27;
    float patina=(.027+grit.r*.43+grit.g*.63)*${e.toFixed(2)};
    patina*=.17+.65*(1.-smoothstep(.53,1.59,vRaidPos.y));
    diffuseColor.rgb*=1.-grit.g*.21;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.344,.177,.076),min(.55,patina));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.54,.44),grit.b*.67);
  `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+patina*.49-grit.b*.24,.13,.97);
  `),(n===L2||n===Hr||n===Ll)&&lc(i,(n===Ll?".39":n===Hr?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var u0=Ul(Ll,.76),k2=Ul(Hr,.58),U2=Ul(L2,.69),aM=Ul(Hr,.93),kl=Ul(new Mt({vertexColors:!0,side:Rt,metalness:.83,roughness:.187}),.24),cM=kl.onBeforeCompile;kl.onBeforeCompile=n=>{cM(n),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 refl=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float sy=refl.y;
  vec3 dune=mix(vec3(.164,.113,.078),vec3(.76,.57,.372),smoothstep(-1.,.01,sy));
  vec3 atmosphere=mix(vec3(.954,.953,.97),vec3(.098,.175,.253),smoothstep(.02,.82,sy));
  vec3 silver=mix(dune,atmosphere,smoothstep(-.025,.024,sy));
  silver*=1.-.79*exp(-abs(sy+.046)*23.);
  silver+=vec3(.55,.54,.5)*pow(max(.0,dot(refl,normalize(vec3(.54,.43,-.63)))),11.);
  silver=mix(silver,vec3(dot(silver,vec3(.299,.587,.114))),.56);
  silver*=.93+.07*texture2D(raidWearMap,raidUV*vec2(.61,8.)).r;
  outgoingLight+=silver*diffuseColor.rgb*.95;
  #include <opaque_fragment>
 `)};var c0=new Mt({vertexColors:!0,metalness:.21,roughness:.24});c0.onBeforeCompile=n=>{lc(n,".91"),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function Lo(n,e,t){let i=e.finish(t);return i.castShadow=t!==Ih,n.add(i),i}function bt(n,e,...t){let i=[];for(let s=2;s<t.length;s++)i.push(...t[0],...t[s-1],...t[s]);let r=new ut;r.setAttribute("position",new rt(i,3)),r.computeVertexNormals(),n.put(r,e,0,0,0)}function Dh(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let r=new Dn(i);return r.colorSpace=Dt,r.anisotropy=4,r}function P2(n,e,t,i,r,s,o,c=0,a=0){let l=new ct(new qt(s,o),new Mt({map:e,roughness:.332,metalness:.12}));if(l.material.onBeforeCompile=u=>lc(u,".51"),c){let u=l.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(c)*.087)}l.position.set(t,i,r),l.rotation.set(a,c,0,"YXZ"),l.receiveShadow=!0,n.add(l)}function lM(n,e){let t="#"+e.toString(16).padStart(6,"0");return Dh(1024,512,(i,r,s)=>{let o=221+n*211,c=()=>(o=o*16807%2147483647)/2147483647,a=(u,f,d,p,g,y,x=y)=>{i.fillStyle=u,i.beginPath(),i.moveTo(f,d),i.lineTo(f+p,d-g),i.lineTo(f+p+x,d-g),i.lineTo(f+y,d),i.fill()};i.fillStyle=t,i.fillRect(0,0,r,s),a("#19191c",-680,568,1320,604,710,774),a("#f4eadb",-225,484,569,285,160,0),a("#131518",-268,297,929,334,58,393),a("#f2e5c9",103,158,640,184,16,185),a("#14151a",96,538,829,323,95,203),a("#f4eadb",501,499,626,195,91,11),a("#1c1a19",658,525,632,491,43,94),a("#1b1915",791,488,537,471,41,54),i.save(),i.translate(497,253),i.transform(1,-.09,-.19,1,0,0),i.fillStyle="#161819",i.fillRect(-247,-184,497,359),i.fillStyle="#fff0cb",i.fillRect(-234,-173,468,335),i.fillStyle="#141719",i.textAlign="center",i.font="1000 372px Head, sans-serif",i.fillText(D2[n],0,128,432),i.restore(),i.fillStyle="#121415",i.fillRect(22,432,334,59),i.font="bold 37px sans-serif",i.fillStyle="#fff1dc",i.fillText(ar[n].name.toUpperCase()+"   /   SSV",36,475,304),i.fillStyle="#171717",i.fillRect(718,408,276,63),i.fillStyle="#fff3df",i.font="italic 900 50px Head, sans-serif",i.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])i.fillStyle="#201e1c",i.beginPath(),i.arc(u,f,11,0,2*St),i.fill(),i.fillStyle="#b8b5af",i.beginPath(),i.arc(u-1,f-1,8,0,2*St),i.fill();let l=i.createLinearGradient(0,245,0,s);l.addColorStop(0,"rgba(53,35,26,0)"),l.addColorStop(1,"rgba(88,53,33,.6)"),i.fillStyle=l,i.fillRect(0,0,r,s);for(let u=0;u<370;u++){i.strokeStyle=u%3?"#e2b98f55":"#211a17aa",i.lineWidth=c()**4*3+.6;let f=c()*r,d=c()*s;i.beginPath(),i.moveTo(f,d),i.lineTo(f+c()**4*133,d-13*c()),i.stroke()}i.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=c()**5*4+.5;i.fillRect(c()*r,s-s*c()**1.8,f,f*.6)}})}var s0,F2=l0.clone();F2.onBeforeCompile=n=>{s0||(s0=Dh(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let i of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(i.length-1));for(let r of i)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(St)}for(let i=0;i<72;i++)e.fillStyle=i%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(St/36)})),n.uniforms.tireArtwork={value:s0},n.uniforms.raidWearMap=ac,n.vertexShader=`varying vec3 vTire;
`+n.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  vTire=position;
 `),n.fragmentShader=`varying vec3 vTire;uniform sampler2D tireArtwork,raidWearMap;
`+n.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  vec3 rubberInk=texture2D(tireArtwork,vec2(-vTire.z,vTire.y)*1.22+.5).rgb;
  float tyreR=length(vTire.yz);
  vec3 fines=texture2D(raidWearMap,vec2(vTire.x*.74+vTire.y*.34,vTire.z*2.1-vTire.y*.81)).rgb;
  float side=smoothstep(.13,.167,abs(vTire.x));
  float face=smoothstep(.414,.447,tyreR);
  float cavity=smoothstep(.208,.251,tyreR);
  float tint=(.057+fines.r*.41+fines.g*.76)*(.29+.46*side+.58*face)*cavity;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.212,.111),min(.46,tint));
  diffuseColor.rgb*=mix(.41,1.,max(side,face));
  diffuseColor.rgb+=rubberInk*vec3(.46,.41,.32)*smoothstep(.12,.15,vTire.x);
 `)};function uM(n,e,t,i){let r=e?.252:.21,s=e?.227:.17,o=i?48:24,c=14868441,a=3421754,l=1118743,u=(y,x)=>n.put(new mr(x.map(([h,M])=>new He(M,h)),o),y,0,0,0,0,0,-St/2),f=(y,x,h,M,T=0,m=0,v=8)=>{let _=m*kn(T),w=m*Zt(T);n.bar(y,x,[h,_,w],[M,_,w],v)};f(l,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(a,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(c,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let d=e?5:t?12:8,p=e?12302512:t?11118498:1579292,g=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let y=0;y<d;y++){let x=y*St*2/d,h=kn(x),M=Zt(x),T=(m,v,_)=>[v,m*h-_*M,m*M+_*h];for(let m=1;m<g.length;m++){let[v,_,w]=g[m-1],[A,S,b]=g[m];if(bt(n,p,T(v,_,-w),T(A,S,-b),T(A,S,b),T(v,_,w)),!!i)for(let C of[-1,1]){let P=[T(v,_,w*C),T(A,S,b*C),T(A,S-.008,(b+.006)*C),T(v,_-.008,(w+.006)*C)],E=[P[3],P[2],T(A,S-.039,b*C),T(v,_-.039,w*C)];bt(n,e?c:t?13420997:a,...C>0?P:P.reverse()),bt(n,a,...C>0?E:E.reverse())}}i&&e&&bt(n,a,T(.094,.114,-.005),T(.18,.146,-.004),T(.219,.147,0),T(.18,.146,.004),T(.094,.114,.005))}if(f(p,e?.067:.085,.064,t?.127:.11,0,0,i?24:12),f(a,.039,.108,.141,0,0,i?20:10),f(t?c:l,.031,.14,.148,0,0,i?20:10),i){let y=e?5:6;for(let x=0;x<y;x++){let h=(x+.5)*2*St/y;f(l,.012,.108,.128,h,.053,8),f(c,.008,.128,.139,h,.053,6)}for(let x=0;x<24;x++){let h=x*St/12;f(l,.005,.061,.062,h,s*.785,6)}}if(!e)for(let y=0;y<(i?24:12);y++){let x=y*2*St/(i?24:12);f(a,.008,.151,.156,x,.19,6),i&&f(c,.0055,.156,.161,x,.19,6)}}function f0(n,e=!0,t=0,i=0){let r=t===2,s=t===1&&i===2,o=t?"race-"+t+"-"+s+"-"+e:n+(e?16777216:0);if(i0.has(o))return i0.get(o).clone();let c=new Vt,a=Wt(),l=Wt(),u=Wt(),f=r?.244:.196,d=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];a.put(new mr(d.map(v=>new He(...v)),e?48:24),2697001,0,0,0,0,0,-St/2);let p=(v,_,w)=>{let A=[],S=v.length;for(let E of[0,1])for(let[R,L]of v){let O=E?.87:1.04;R=_+(R-_)*O,L=w+(L-w)*O;let G=.448-.86*Math.max(0,Math.abs(R)-.027)**2-5*Math.max(0,R-.109)**2-.041*(1-E);A.push(R,G*kn(L/.44),G*Zt(L/.44))}let b=new ut,C=[];for(let E=0;E<S;E++){let R=(E+1)%S;C.push(E,R,S+R,E,S+R,S+E),E>1&&C.push(S,S+E-1,S+E)}b.setAttribute("position",new rt(A,3)),b.setIndex(C);let P=b.toNonIndexed();return P.computeVertexNormals(),P},g=p(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),y=p(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),x=p([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),h=r?e?32:23:t===1?e?28:20:e?30:21;for(let v=0;v<h;v++){let _=v*2*St/h;for(let w of[-1,1]){let A=_+(w===1?0:St/h),S=(b,C,P)=>{let E=new tn().setFromEuler(new Pn(P,w<0?St:0,0));u.put(b.clone(),C,0,0,0,E)};S(g,v%4===1?5260859:4340791,A),S(y,4209462,A+.058*w),e&&!(v%2)&&S(x,3617325,A-.035*w),(e||!(v%3))&&u.box(3552047,.153*w,.362*kn(A),.362*Zt(A),.018,t===1?.092:.068,t===1?.046:.032,A)}}if(t)uM(l,r,s,e);else{l.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),l.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(l.put(new kt(.161,.009,6,36),1578777,.122,0,0,0,St/2),l.put(new kt(.183,.013,6,36),3486258,.138,0,0,0,St/2),l.put(new kt(.202,.006,6,44),$t,.152,0,0,0,St/2),l.bar(1775896,.032,[.16,0,0],[.171,0,0],16),l.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),l.bar(cc,.094,[.096,0,0],[.125,0,0],16),l.bar($t,.048,[.125,0,0],[.162,0,0],12);for(let v=0;v<10;v++){let _=v*St/5;if(l.box(4472376,.124,.13*kn(_),.13*Zt(_),.043,.134,.033,_),!!e){l.box(10062969,.147,.12*kn(_),.12*Zt(_),.007,.111,.009,_),l.bar(cc,.01,[.097,.121*kn(_+.29),.121*Zt(_+.29)],[.102,.121*kn(_+.29),.121*Zt(_+.29)],7);for(let w of[0,.5]){let A=_+w*St/5;l.bar(14931911,.007,[.151,.196*kn(A),.196*Zt(A)],[.164,.196*kn(A),.196*Zt(A)],5)}}}if(l.put(new kt(.191,.02,e?6:4,e?36:20),n,.14,0,0,0,St/2),e){a.put(new kt(.26,.006,4,36),6641740,.149,0,0,0,St/2),a.put(new kt(.32,.005,4,36),5984840,.155,0,0,0,St/2);for(let v=0;v<6;v++){let _=v*St/3;l.bar(14538185,.011,[.126,.071*kn(_),.071*Zt(_)],[.151,.071*kn(_),.071*Zt(_)],6)}}}let M=Lo(c,a,F2),T=u.finish(l0),m=M.geometry;return M.geometry=oc([m,T.geometry]),m.dispose(),T.geometry.dispose(),Lo(c,l,Hr),i0.set(o,c),c.clone()}function I2(n,e,t,i,r,s,o,c,a){let l=c?.882:1.002,u=a?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,c?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,c?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,c?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,l+.086,1.003],[-1.752,.801,l+.081,.64,l+.019,l-.091]],f;for(let[g,y,x,h,M,T]of u){let m=(b,C)=>[b*r,C,g],v=a?(g-.574)/1.153:-g-.753,_=(b,C)=>m(h+(y-h)*b,M+(x-M)*b+C),w=.27+.32*v,A=.11-.083*v,S=[m(h,M),_(w-A,.023),_(w,.028),_(w+.036,.033),_(.721,.033),m(y-.044,x+.008),m(y-.016,x-.006),m(y+.002,x-.033),m(y+.006,T+.036),m(y+.003,T),m(y-.036,T-.012),m(h-.015,T-.014)];if(f){let b=[s,pt,o===2?tt:16378313,s,s,s,s,Tn,Yt,pt,Yt,pt];for(let C=0;C<S.length;C++){let P=(C+1)%S.length;bt(n,b[C],f[C],S[C],S[P],f[P])}e.bar(tt,.011,f[9],S[9],6),e.bar(o===2?$t:16444624,.005,f[7],S[7],5),(a||v<.87)&&e.bar(tt,.007,f[4],S[4],6)}else bt(n,Tn,...S);if(e.bar($t,.01,m(y-.006,T+.032),m(y+.012,T+.032),6),v>.16&&v<.94){let[b,C,P]=S[4];e.bar(cc,.016,[b,C-.004,P],[b,C+.003,P],9),e.bar($t,.009,[b,C+.002,P],[b,C+.009,P],6)}f=S}if(bt(n,s,...f),!a){bt(n,Yt,[r*.68,l+.051,-1.756],[r*.805,l+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let d=1.754;bt(n,pt,[r*.462,1.209,d],[r*.77,1.253,d],[r*.961,1.231,d],[r*.922,1.092,d],[r*.682,1.029,d],[r*.46,1.107,d]),t.box(Yt,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let p=(g,y,x,h,M=.014,T=16720138)=>i.bar(T,M,[g*r,y,d+.01],[x*r,h,d+.01],7);if(p(.542,1.169,.898,1.202,.019),p(.898,1.202,.881,1.129,.018),c)p(.881,1.128,.716,1.077);else for(let g=0;g<4;g++)p(.65+.054*g,1.106+.005*g,.69+.054*g,1.11+.005*g,.011);for(let g=0;g<9;g++)i.box(16756096,r*(.566+.038*g),1.171+.00355*g,d+.03,.028,.009,.006,0,0,r*.096);p(.929,1.203,.912,1.149,.009,16747560),e.bar(tt,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(tt,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function N2(n){if(r0.has(n))return r0.get(n).clone();let e=new Vt,t=Wt(),i=Wt(),r=Wt(),s=Wt(),o=n===2?15857147:ar[n]?.color??16278802,c=n===1||n===3,a=c?1.697:n===2?1.894:1.783,l=c?.69:.655,u=c?-.38:-.44,f=c?.64:.55,d=c?.774:.752,p=lM(n,o);t.box(Yt,0,.56,-.127,1.13,.25,2.64),t.box(tt,0,.424,-.12,.94,.04,2.74),t.box(Tn,0,.823,.14,1.39,.446,1.53),t.box(pt,0,.965,-.713,1.32,.22,.39),t.box(cc,0,.837,.985,.891,.498,.83),t.bar(tt,.167,[0,.569,1.178],[0,.569,1.702],12,.145),i.bar(tt,.117,[-.415,.554,1.335],[.415,.554,1.335],12),i.bar(tt,.033,[-.402,.611,1.842],[.402,.611,1.842],10),i.box(tt,0,.579,1.447,.53,.367,.43),t.box(cc,0,.625,1.682,.471,.287,.063),i.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let m of[-1,1]){let v=m*d,_=m*l;I2(r,i,t,s,m,o,n,c,!1),n!==2&&I2(r,i,t,s,m,o,n,c,!0),bt(r,9998985,[0,.391,-1.327],[m*.46,.409,-1.344],[m*.367,.619,-1.879],[0,.618,-1.901]),i.bar($t,.014,[m*.371,.618,-1.882],[0,.618,-1.908],8);for(let E=0;E<3;E++){let R=m*(.056+.112*E);i.bar(tt,.014,[R,.597,-1.85],[R,.59,-1.871],6),i.bar(Dl,.01,[R,.59,-1.87],[R,.582,-1.879],6),t.bar(Yt,.02,[R,.568,-1.785],[R,.506,-1.642],7)}for(let E=0;E<7;E++)i.box(7829881,m*(.021+E*.045),.798,-1.794,.008,.226,.008);bt(r,tt,[0,.384,1.351],[m*.384,.414,1.26],[m*.273,.521,1.796],[0,.508,1.808]),bt(r,Tn,[0,.508,1.808],[m*.273,.521,1.796],[m*.406,.641,1.776],[0,.692,1.796]),bt(r,8682608,[0,.478,1.811],[m*.243,.497,1.81],[m*.34,.588,1.828],[0,.591,1.836]);for(let E=0;E<3;E++){let R=m*(.047+E*.081);i.bar(Yt,.024,[R,.541,1.811],[R,.548,1.832],8),i.bar(14538690,.012,[R,.541,1.832],[R,.545,1.838],6)}i.bar(tt,.033,[m*.396,.61,1.843],[m*.58,.785,1.716],10),i.bar(tt,.033,[m*.578,.782,1.72],[m*.578,.877,1.407],10),t.box(cc,m*.217,.601,1.85,.089,.097,.072),i.bar($t,.019,[m*.157,.604,1.895],[m*.281,.604,1.895],8),t.put(new kt(.054,.013,6,16),n===2?15832074:14233612,m*.219,.551,1.892,.111);for(let E=0;E<3;E++)t.box(Yt,.111*m,.677+.021*E,1.809,.195,.012,.023);i.bar(tt,.034,[.799*m,.502,-.714],[.799*m,.502,.718],8);for(let E of[-.737,.737])i.bar(tt,.031,[.802*m,.503,E],[.613*m,.527,E*1.103],8);t.bar(pt,.045,[v*.77,.52,-.882],[v,.53,.869]),t.bar(3618362,.036,[v,.537,-.96],[v,.538,.83]),t.bar(pt,.035,[v,1.09,-.957],[_,a,u]),t.bar(pt,.033,[_,a,u],[_,a,f]),t.bar(pt,.035,[_,a,f],[v,.78,.76]),t.bar(pt,.032,[_,a,f],[v*.84,1.11,1.415]),t.bar(pt,.026,[_,a,f],[-_,1.017,.582]),t.bar(pt,.021,[v,1.017,-.76],[v,1.15,.602]),t.bar(pt,.024,[v*.82,1.196,.66],[v*.68,1.13,1.542]),bt(r,o,[v,.583,-.711],[v,.58,.572],[v,1.204,.735],[v,1.051,-.843]),bt(r,2763564,[v,.58,-.72],[v,.58,.592],[v*.71,.43,.73],[v*.71,.43,-.53]),bt(r,pt,[v,1.06,-.83],[v,1.211,.742],[v*.82,1.113,.642],[v*.82,1.025,-.794]),bt(r,Tn,[v,.59,.56],[v,1.206,.742],[v*.79,1.049,1.47]),P2(e,p,v+m*.004,.876,-.029,1.129,.469,m*St/2);for(let E=0;E<4;E++)i.bar(Dl,.012,[v,.623,E*.335-.58],[v+m*.018,.623,E*.335-.58],6);let w=(E,R)=>{let L=l+(d-l)*R,O=u+(f-u)*E;return[L*m,a-.006-(a-1.071-E*.123)*R,O+(E*.732+(1-E)*-.915-O)*R]};for(let E=1;E<8;E++)t.bar(2500136,.01,w(E/8,0),w(E/8,1),5);for(let E=1;E<5;E++)t.bar(2434087,.011,w(0,E/5),w(1,E/5),5);t.bar(pt,.025,[v,1.204,.713],[v*.896,a-.018,f]),t.bar(pt,.032,[v,1.07,-.92],[v,1.084,-.756]),t.bar(pt,.023,[v*.862,.869,1.152],[v,1.193,.591]),bt(r,Tn,[v,.673,.561],[m*.795,1.22,.691],[m*.886,1.18,.928],[m*.807,.94,.861]);for(let E=0;E<4;E++)i.bar(tt,.015,[m*(.776+E*.006),.919+E*.065,.638],[m*(.812+E*.021),.983+E*.065,.841],5);let A=c?.882:1.002;bt(r,o,[0,1.113,-.894],[v*.85,1.152,-.898],[v*.91,A+.036,-1.72],[0,A,-1.79]),bt(r,o,[v*.85,1.152,-.898],[v*.91,A+.036,-1.72],[.594*m,A+.055,-1.709],[.595*m,1.17,-.911]),bt(r,pt,[0,1.124,-.903],[m*.235,1.143,-.9],[m*.163,A+.033,-1.71],[0,A+.022,-1.8]),bt(r,pt,[v*.91,A+.036,-1.72],[0,A,-1.79],[0,A-.158,-1.783],[v*.91,A-.121,-1.741]),t.bar(pt,.023,[0,1.103,-.909],[v,1.132,-.9]),bt(r,Tn,[v*.845,1.152,-.898],[m,1.135,-1.084],[v,.599,-.691],[v,1.05,-.84]),bt(r,Tn,[v*.92,A+.036,-1.72],[m*.36,A,-1.795],[m*.31,.658,-1.789],[m*.685,.867,-1.747]);let S=(E,R)=>[E*m,A+R,-1.855+.095*E];bt(r,Yt,S(.368,-.046),S(.81,.069),S(.761,-.038),S(.484,-.154)),i.bar(tt,.015,S(.368,-.046),S(.81,.069),7),t.box(Yt,.591*m,A-.043,-1.729,.39,.124,.113,0,.109*m,.27*m),i.bar(tt,.018,[.396*m,A-.139,-1.825],[.793*m,A-.037,-1.786],9);for(let E=0;E<3;E++){let R=.555+E*.084;t.bar(6314326,.03,[m*R,A-.073+E*.022,-1.764],[m*R,A-.073+E*.022,-1.803+.009*E],10),s.bar(16774874,.019,[m*R,A-.072+E*.022,-1.803+.009*E],[m*R,A-.072+E*.022,-1.812+.009*E],9)}let b=Math.atan((1.113-A)/.896),C=(E,R,L)=>[m*E,1.112-(1.113-A)*R+L,-.896-.894*R];t.bar(tt,.014,C(.572,.03,.042),C(.591,.936,.037),7);for(let E of[.13,.802])i.bar($t,.028,C(.498,E,.027),C(.498,E,.037),12),t.bar(Yt,.017,C(.498,E,.036),C(.498,E,.042),10);t.box(pt,...C(.372,.456,.025),.184,.029,.319,-b);for(let E=0;E<5;E++)i.box(tt,...C(.372,.323+.066*E,.048),.16,.012,.041,-b-.358);if(s.bar(Gs,.011,S(.41,-.05),S(.758,.04),7),s.bar(Gs,.009,S(.759,.04),S(.724,-.027),7),s.bar(Gs,.009,S(.424,-.056),S(.489,-.124),7),bt(r,pt,C(.537,.1,.057),C(.554,.83,.055),C(.272,.96,.045)),bt(r,Gs,C(.497,.742,.057),C(.527,.794,.058),C(.281,.96,.047)),t.bar(tt,.037,[m*.529,.636,-1.816],[m*.39,.83,-1.863]),(n===0||n===2)&&(i.bar(n===2?Gs:tt,.043,[m*.62,.59,-1.79],[m*.44,.93,-1.95],9),i.bar(n===2?Gs:tt,.043,[m*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new kt(.054,.014,6,13),15216141,m*.271,.59,-1.91,-.12)),n===1)for(let E=0;E<5;E++){let R=.425+.077*E;i.bar(tt,.014,[m*R,A-.186+.027*E,-1.846],[m*(R+.05),A+.012+.026*E,-1.838],5)}n===3&&(bt(r,16775391,[m*.04,1.138,-.903],[m*.17,1.153,-.9],[m*.129,A+.049,-1.71],[m*.033,A+.034,-1.791]),i.bar($t,.04,[v*1.11,.571,-.705],[v*1.11,.55,.753],8)),t.bar(Yt,.021,[0,1.148,-.913],[d*m,1.148,-.913]),i.bar(tt,.012,[m*.54,1.15,-.938],[m*.33,1.224,-.887]),t.bar(Yt,.013,[m*.063,1.172,-.915],[m*.64,1.273,-.845],6),t.bar(pt,.017,[v,1.22,-.638],[v*1.22,1.29,-.71]),t.box(Yt,v*1.226,1.292,-.71,.161,.106,.09,0,-m*.214),i.box(Dl,v*1.226,1.292,-.661,.125,.08,.01,0,-m*.214),t.box(1448734,.361*m,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*m,1.32,.384,.272,.456,.025,-.15),t.box(pt,.365*m,1.131,.047,.42,.423,.311),t.put(new gn(.166,16,12),m>0?tt:Tn,.345*m,1.407,.031),t.put(new gn(.168,16,3,0,St*2,.89,.184),o,.345*m,1.407,.031),i.put(new gn(.169,16,3,0,St*2,1.87,.087),$t,.345*m,1.407,.031),t.box(Tn,.345*m,1.329,-.088,.179,.067,.114,.14),i.put(new gn(.17,16,5,-.16,St+.32,1.12,.67),2699835,.345*m,1.407,.031,0,St,0);for(let E of[-1,1])t.bar(E===1?o:Tn,.048,[m*.347+E*.16,1.274,.017],[m*.347+E*.137,1.141,-.382]);let P=new Ui([new Hs(m*.321,.773,1.633),new Hs(m*.539,.811,1.691),new Hs(m*.62,1.16,1.412),new Hs(m*.568,1.321,1.104)]);t.put(new Os(P,14,.017,5,!1),2632493,0,0,0);for(let E=0;E<3;E++){let R=P.getPoint(E*.27+.24),L=P.getTangent(E*.27+.24).multiplyScalar(.018);i.bar(13420220,.021,R.clone().sub(L).toArray(),R.clone().add(L).toArray(),6)}t.bar(921876,.019,[v,1.046,-.826],[v,1.202,.737],8);for(let E of[-.64,.59]){i.box(tt,v+m*.008,.813,E,.032,.171,.073);for(let R of[.762,.867])i.bar($t,.011,[v,R,E],[v+.029*m,R,E],6)}i.bar(9276035,.061,[v,1.121,.568],[v+.016*m,1.121,.568],14),t.bar(1645596,.043,[v+.016*m,1.121,.568],[v+.022*m,1.121,.568],12),i.box(8750212,v+.026*m,1.121,.568,.018,.013,.058);for(let E=0;E<6;E++){let R=E*.052;i.bar(E%2?11707281:7362629,.083,[m*(.336+R*.1),.87+R*.155,1.445+R],[m*(.338+R*.1),.873+R*.155,1.464+R],12)}for(let E=0;E<4;E++){let R=E*St/2+.785;i.bar(15720647,.007,[m*.375+.078*kn(R),.931+.077*Zt(R),1.856],[m*.377+.078*kn(R),.934+.077*Zt(R),1.883],5)}i.bar(tt,.061,[m*.414,.497,.417],[m*.62,.497,.417],10),i.bar($t,.024,[m*.616,.497,.417],[m*.65,.497,.417],6);for(let E of[-1,1]){let R=E*(c?1.37:1.327),L=R+E*.136,O=E<0?1.043:1.167;t.bar(pt,.053,[m*.424,.666,R],[m*.538,O,L],8),i.bar(tt,.036,[m*.53,O,L],[m*.675,O,L],9),i.bar($t,.022,[m*.676,O,L],[m*.703,O,L],6);for(let G of[-1,1])i.bar(tt,.041,[m*.177,.462,R+.173*G],[m*.378,.685,R+.174*G],7)}i.bar(12956826,.046,[m*.563,.907,1.146],[m*.555,1.403,1.083],10);for(let E of[.965,1.35])t.box(pt,.558*m,E,1.114,.122,.04,.13);t.bar(2697516,.03,[m*.53,.636,1.592],[m*.48,1.192,1.799]),t.bar(2697516,.03,[m*.421,1.162,1.807],[m*.413,1.36,1.04]),t.bar(pt,.026,[m*.45,1.156,1.397],[m*.48,1.155,1.79]),i.bar(tt,.03,[m*.223,.587,1.708],[m*.46,1.18,1.831]),i.bar(10718064,.079,[m*.327,.855,1.358],[m*.377,.934,1.862],14),i.bar(Dl,.084,[m*.372,.929,1.826],[m*.377,.935,1.874],14),i.put(new kt(.078,.01,7,22),13351330,.377*m,.936,1.877,-.143,.077*m),t.bar(197638,.07,[m*.376,.935,1.871],[m*.378,.937,1.88],22)}let g=Wt();bt(g,7574687,[-d,1.135,-.928],[d,1.135,-.928],[l,a-.027,u-.025],[-l,a-.027,u-.025]);let y=g.finish(new Mt({vertexColors:!0,side:Rt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));y.material.forceSinglePass=!0,y.material.onBeforeCompile=m=>{lc(m,"3.8"),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(y),t.box(1514527,0,a-.092,u-.065,l*2,.098,.015,.666),t.bar(Yt,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new kt(.156,.017,7,24),tt,-.356,1.184,-.39,-.395),t.bar(tt,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(Tn,0,1.203,-.715,1.323,.127,.163,-.247);for(let m of[-1,1])t.bar(11352092,.026,[m*.327,1.338,.349],[m*.327,1.105,.577]),t.box(o,m*.259,.668,-1.877,.103,.037,.062),t.box(pt,m*.259,.661,-1.902,.047,.022,.031);t.box(Yt,0,.796,-1.724,.756,.304,.126);for(let m=0;m<5;m++)i.box(tt,0,.695+.052*m,-1.795,.671,.016,.022);t.bar(pt,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(pt,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(pt,.035,[-l,a,u],[l,a,u]),t.bar(pt,.032,[-l,a,f],[l,a,f]),t.bar(pt,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(pt,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let m of[-1,1]){i.put(new kt(.179,.012,5,22),8880765,m*.245,1.365,.812);for(let v=0;v<8;v++){let _=v*St/4;t.box(tt,m*.245+.105*kn(_),1.365+.105*Zt(_),.801,.131,.052,.023,0,0,_+.29)}i.bar(2960946,.05,[m*.245,1.365,.81],[m*.245,1.365,.837],9)}t.box(Tn,0,1.362,.659,1.012,.556,.192,.104);for(let m=-8;m<=8;m++)i.box(tt,m*.057,1.356,.77,.01,.478,.018,.104);for(let m=-4;m<=4;m++)t.box(Yt,0,1.36+.051*m,.784+.005*m,.956,.018,.014);t.box(pt,0,a-.115,.701,1.285,.102,.061);for(let m of[-1,1])t.bar(pt,.026,[l*m,a,f],[.593*m,a-.106,.701]),i.bar(tt,.016,[l*m,a,f],[.591*m,a-.233,.692]);t.box(Tn,0,a-.044,(f+.701)/2,1.238,.115,.712-f);for(let m=-8;m<=8;m++)i.box(tt,.065*m,a-.043,.715,.049,.014,.026);if(n===2&&t.box(pt,0,a-.209,.711,1.129,.128,.036),c)for(let m of[-1,1])s.box(16719893,.489*m,a-.11,.737,.214,.065,.021),s.box(16759393,.283*m,a-.11,.737,.134,.038,.021);else{s.box(16719885,0,a-.121,.737,1.16,.047,.021);for(let m=-9;m<=9;m++)s.box(16747888,m*.059,a-.121,.752,.042,.017,.009)}let x=f0(o),h=c?.521:.239,M=c?1.51:1.659;x.rotation.set(h,0,St/2),x.position.set(0,1.363,M),e.add(x);for(let m of[-1,1]){let v=n===0?14907172:n===2?15247927:o,_=(S,b,C)=>[S*m,1.363+b*kn(h)-C*Zt(h),M+b*Zt(h)+C*kn(h)],w=[m*.188,1.197,M-.464];for(let S of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*m,.956,1.806]]){let[b,C,P]=w,[E,R,L]=S;i.box(v,b,(C+R)*.5,(P+L)*.5,.053,.012,Math.hypot(R-C,L-P)+.005,Math.atan2(C-R,L-P)),t.box(2631204,b+m*.013,(C+R)*.5,(P+L)*.5,.006,.014,Math.hypot(R-C,L-P)+.005,Math.atan2(C-R,L-P)),w=S}let A=_(.183,.183,.221);i.box(tt,...A,.077,.028,.097,h);for(let S of[.179,.255])i.box($t,..._(.183,.208,S),.087,.015,.019,h);i.box(14140075,..._(.183,.215,.217),.036,.015,.057,h),i.bar(tt,.026,[.277*m,1.151,M-.217],[.277*m,1.171,M+.221],8),i.bar(tt,.022,[.277*m,1.171,M+.221],[m*.144,.942,1.791],8)}let T=Dh(512,214,(m,v,_)=>{m.fillStyle="#191c1c",m.fillRect(0,0,v,_),m.fillStyle="#f7f1dc",m.font="italic 1000 195px sans-serif",m.textAlign="center",m.fillText("T"+D2[n],v/2,178,459);let w=m.createLinearGradient(0,37,0,_);w.addColorStop(0,"#9b6b3e00"),w.addColorStop(1,"#8e5831ac"),m.fillStyle=w,m.fillRect(0,0,v,_),m.fillStyle="#dfab6c80";let A=191;for(let S=0;S<1985;S++)A=A*16807%2147483647,m.fillRect(A%v,_-(A%186)**2/187,1+S%4,2);for(let S of[17,v-17])for(let b of[17,_-17])m.fillStyle="#b8b1a7",m.beginPath(),m.arc(S,b,8,0,2*St),m.fill()});t.box(pt,0,.853,1.787,.495,.223,.085),P2(e,T,0,.857,1.834,.472,.197),t.box(Yt,0,a+.004,(u+f)/2,l*2+.055,.035,f-u+.14),t.box(o,0,a+.035,(u+f)/2,l*2+.033,.029,f-u+.148);for(let m of[-1,1]){let v=[m*(l+.016),a+.049,u-.074],_=[m*(l+.016),a+.049,f+.074],w=[m*(l+.045),a+.011,u-.068],A=[m*(l+.045),a+.011,f+.068];bt(r,o,v,_,A,w),i.bar(tt,.01,w,A,7);for(let S=0;S<4;S++){let b=u+S*(f-u)/3;i.bar($t,.01,[m*(l-.014),a+.049,b],[m*(l-.014),a+.055,b],6)}}for(let m of[-1,1])t.box(Tn,m*(l-.072),a+.051,(u+f)/2,.087,.009,f-u+.145),t.box(16181710,m*(l-.133),a+.051,(u+f)/2,.015,.006,f-u+.145),bt(r,pt,[m*.41,a+.053,.453],[m*.29,a+.154,.518],[m*.29,a+.116,-.258],[m*.385,a+.054,-.341]),bt(r,tt,[m*.29,a+.154,.518],[m*.29,a+.116,-.258],[0,a+.116,-.258],[0,a+.154,.518]),t.box(Yt,m*.49,a-.141,.71,.262,.153,.044);t.box(Yt,0,a+.064,.161,.58,.083,.744),t.box(Yt,0,a+.084,.557,.536,.098,.078);for(let m=0;m<4;m++)i.box(tt,0,a+.061+m*.023,.598,.506,.011,.023,.412);t.box(pt,0,a+.104,-.285,.492,.07,.157);for(let m of[-1,1]){i.bar(tt,.043,[m*.122,a+.124,.038],[m*.122,a+.124,-.637],10);for(let v of[-.573,-.479,-.39])i.bar($t,.048,[m*.122,a+.124,v],[m*.122,a+.124,v+.031],8);t.bar(Yt,.033,[m*.122,a+.124,-.635],[m*.122,a+.124,-.641],8)}t.box(Yt,0,a-.042,u-.114,1.083,.123,.127),i.bar(tt,.014,[-.557,a+.023,u-.176],[.557,a+.023,u-.176],8);for(let m=0;m<6;m++){let v=(m-2.5)*.176;i.box(tt,v,a-.042,u-.179,.153,.092,.012),s.box(n===0?16745472:11185840,v,a-.042,u-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(n===0?16770197:Gs,v+_*.044,a-.042,u-.198,.033,.048,.011)}if(t.bar(Yt,.009,[.581,1.407,.677],[.604,a+.479,.907],5),s.bar(16738339,.013,[.604,a+.457,.903],[.604,a+.486,.909],5),n===2){for(let _=0;_<4;_++){let w=(_-1.5)*.268;t.bar(Yt,.131,[w,a+.149,u+.048],[w,a+.149,u-.128],16),i.bar(Gs,.129,[w,a+.149,u-.129],[w,a+.149,u-.148],16),s.bar(16772036,.108,[w,a+.149,u-.148],[w,a+.149,u-.157],16)}let m=Wt(),v=15199730;for(let _ of[-1,1]){bt(m,v,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),bt(m,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),bt(m,v,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),bt(m,$t,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),t.box(Yt,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let w=-3;w<=3;w++){let A=.699+.043*w;s.box(16738120,_*A,1.216-.0044*w,1.795,.033,.037,.011,0,0,-_*.103)}for(let w of[1.078,1.337,1.587])i.bar(tt,.012,[_*.937,1.196,w],[_*.991,1.196,w],6);m.bar(v,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),m.bar(v,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),m.bar(v,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),m.bar(v,.028,[_*.684,a-.083,.71],[_*.541,1.297,1.561],10),m.bar(v,.034,[_*.692,a+.024,u],[_*.66,a+.036,f+.11],10),t.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let w of[-1,1])m.bar(v,.021,[_*.809,.561,w*.698],[_*.798,1.071,w*.718],8)}m.bar(v,.054,[-.364,.63,1.832],[.364,.63,1.832],14),m.bar(v,.036,[-.675,a+.027,.677],[.675,a+.027,.677],12),m.box(v,0,a+.018,.649,1.379,.061,.161),Lo(e,m,kl)}if(n===4){for(let m of[-1,1])i.bar(tt,.026,[m*.554,1.212,1.131],[m*.643,1.899,1.533],8),i.bar(tt,.021,[m*.552,1.302,1.582],[m*.643,1.887,1.533],7),t.box(Tn,m*.974,1.941,1.56,.026,.201,.369,-.176),i.box(o,m*.974,1.944,1.571,.031,.029,.298,-.176);t.box(Tn,0,1.923,1.556,1.94,.052,.312,-.163),i.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return Lo(e,t,u0),Lo(e,i,k2),Lo(e,r,n===2?kl:U2),Lo(e,s,Ih),r0.set(n,e),e.clone()}var o0=new Map;function fM(n,e){let t=n+(e?16777216:0);if(o0.has(t))return o0.get(t);let i=Wt(),r=Wt(),s=Wt(),o=Wt(),c=Wt(),a=[],l=e?144:72,u=9;for(let g=0;g<=l;g++){let y=g/l,x=y+.036*Zt(y*St)-.012*Zt(2*St*y),h=y*u*2*St;a.push(new Hs(.069*kn(h),.117+.737*x,.069*Zt(h)))}let f=new Je(n).multiplyScalar(1.47);i.put(new Os(new Ui(a),l,.0165,e?7:5,!1),f,0,0,0),i.bar(15265269,.029,[0,0,0],[0,1,0],10),i.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let g of[.075,.846])i.bar(2631722,.088,[0,g,0],[0,g+.047,0],10),i.bar(16768170,.089,[0,g+.015,0],[0,g+.026,0],10);c.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let g of[.059,.274,.321])c.bar(3882049,.055,[0,g,0],[0,g+.019,0],10);c.bar($t,.03,[-.084,0,0],[.084,0,0],8),c.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let d=(g,y,x,h)=>c.bar(h,x,[.12,g,0],[.12,g+y,0],10);c.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),d(.038,.293,.038,f),d(.072,.036,.041,Tn),d(.131,.124,.0395,15984335),d(.173,.019,.041,$t),d(.292,.034,.042,Tn),d(.331,.014,.031,$t),d(.345,.021,.015,n),c.bar($t,.014,[0,.033,0],[.12,.033,0],8);for(let g of[-1,1])r.bar(8618627,.036,[0,0,g*.184],[0,1,0],7),r.bar($t,.039,[0,0,g*.184],[0,.135,g*.159],7),s.bar(10197134,.027,[0,0,g*.156],[0,1,0],7),s.bar(f,.034,[0,.72,g*.044],[0,.91,g*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let g=0;g<5;g++)r.bar(2630954,.069,[0,.515+g*.061,0],[0,.569+g*.061,0],8,.045);r.bar($t,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(tt,.042,[0,.84,-.128],[0,.84,.128],8);for(let g of[-1,1])r.bar($t,.026,[0,.84,.115*g],[0,.975,.012*g],7);i.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),i.bar($t,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(tt,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let g of[-1,1])o.box(f,.036*g,.59,0,.004,.46,.036);for(let g of[-1,1])o.box(8815225,0,.502,.052*g,.093,.876,.014);for(let g of[.045,.944])o.bar(tt,.064,[-.056,g,0],[.056,g,0],8);let p=[r.finish(Hr),s.finish(Hr),i.finish(c0),c.finish(c0),o.finish(k2)];for(let g of p)g.castShadow=!0;return o0.set(t,p),p}function hM(n,e){let[t,i,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(l=>{let u=new Nr(.282,.282,2.52,16).rotateX(St/2).translate(l*t,i,r+1.11),f=new Float32Array(u.attributes.position.count).fill(l);return u.setAttribute("sideSign",new ft(f,1)),u}),o=oc(s);for(let l of s)l.dispose();let c=new Et({transparent:!0,side:pr,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
   attribute float sideSign;
   varying vec4 jet;
   varying vec3 ray;
   void main(){
    float d=sideSign;
    jet=vec4(position-vec3(${t}*d,${i},${r}),d);
    vec4 mv=modelViewMatrix*vec4(position,1.);
    ray=mv.xyz*mat3(modelViewMatrix);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`
   uniform float time,thrust;
   varying vec4 jet;
   varying vec3 ray;
   const int STEPS=${n?16:8};
   void main(){
    vec3 dir=-normalize(ray);
    float a=dot(jet.xy,dir.xy),b=max(.00001,dot(dir.xy,dir.xy));
    float radial=(a+sqrt(max(0.,a*a+b*(.079524-dot(jet.xy,jet.xy)))))/b;
    float axial=dir.z>0.?(jet.z+.15)/max(.0001,dir.z):(2.37-jet.z)/max(.0001,-dir.z);
    float ds=min(axial,radial)/float(STEPS);
    float t=time*31.+jet.w*2.77;
    float len=thrust*(1.54+.109*sin(t)+.079*sin(t*1.79));
    vec3 light=vec3(0.);
    for(int i=0;i<STEPS;i++){
     vec3 p=jet.xyz-(float(i)+.5)*ds*dir;
     float u=p.z/len;
     float fade=smoothstep(-.025,.025,p.z)*(1.-smoothstep(.44,1.09,u));
     p.xy-=vec2(.043*jet.w,.026)*p.z;
     p.xy-=u*u*vec2(.027*sin(16.*p.z-t),.04*sin(13.*p.z-t*.84));
     float wave=.5+.5*sin(21.*p.z-t*.4);
     float r=length(p.xy);
     float width=.064+.033*smoothstep(.0,.26,u)+.018*wave-.066*clamp(u,0.,1.);
     float ratio=r/width;
     float cone=exp(-ratio*ratio*1.65)*fade;
     float core=exp(-ratio*ratio*4.)*fade*(1.-smoothstep(.04,.58,u));
     float bloom=exp(-r*r*51.)*fade*(1.-smoothstep(.13,.86,u));
     light+=vec3(.005,.063,1.)*(cone*1.6+.078*bloom)
           +vec3(.087,.82,1.)*cone*(.53+.42*wave)
           +vec3(2.85,2.8,2.)*core;
    }
    vec3 radiance=light*ds;
    float coverage=1.-exp(-radiance.b*13.);
    vec3 rgb=1.-exp(-radiance*vec3(3.7,4.3,13.));
    gl_FragColor=vec4(rgb+vec3(.019,.093,.47),coverage);
    #include <colorspace_fragment>
   }`}),a=new ct(o,c);return a.name="twin-exhaust",a.renderOrder=3,a}function dM(){let e=new Float32Array(57),t=new Float32Array(19),i=new ut;i.setAttribute("position",new ft(e,3).setUsage(Gt)),i.setAttribute("phase",new ft(t,1).setUsage(Gt));let r=new Et({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
  uniform float pixelScale;attribute float phase;varying float age;
  void main(){
   age=phase;
   vec4 mv=modelViewMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*mv;
   gl_PointSize=clamp(pixelScale*(.34+phase*1.13)/max(.2,-mv.z),1.,310.);
  }`,fragmentShader:`
  uniform float severity;varying float age;
  void main(){
   vec2 p=gl_PointCoord-.5;
   float noise=sin(26.*p.x+age*7.1)*sin(p.y*15.-age*6.);
   float d=length(p)+.017*noise;
   float alpha=(1.-smoothstep(.09,.49,d))*(1.-age)*severity*.61;
   if(alpha<.008)discard;
   vec3 col=mix(vec3(.023,.021,.019),vec3(.17,.16,.147),age);
   gl_FragColor=vec4(col,alpha);
   #include <colorspace_fragment>
  }`}),s=new os(i,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,c=0;return{points:s,update(a,l){let u=ke((38-a.hp)/32,0,1);if(c+=(u-c)*(1-Math.exp(-l*10)),s.visible=c>.018,!!s.visible){o+=l,r.uniforms.severity.value=c,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let d=t[f]=(o*1.12+f/19)%1,p=.39+Zt(12.39*f)*(.021+d*.35);e[f*3]=p+Zt(o*3)*d*.25,e[f*3+1]=1.08+d*(1.67+.48*Zt(f*35.81)),e[f*3+2]=1.85+d*(.55+Math.min(5.3,a.v*.163))}i.attributes.position.needsUpdate=i.attributes.phase.needsUpdate=!0}}}}var h0=new Mt({vertexColors:!0,metalness:.4,roughness:.136,side:Rt});h0.onBeforeCompile=n=>lc(n,".65");var pM=[N2,M2,T2,w2],a0=new Map;function mM(n,e){if(!n)return N2(e);let t=n*5+e;if(!a0.has(t)){let i=pM[n](e,{kit:Wt,metal:Hr,paint:u0,lacquer:U2,nickel:kl,rubber:l0,bulb:Ih,glass:h0,tire:f0});a0.set(t,i)}return a0.get(t).clone()}function O2(n,e=!1,t=null,i=0,r=!1){let s=rr.includes(t)?t:rr[ta[i][n]];oM(e);let o=new Vt,c=mM(i,n),a=[],l=[],u=.448,f=n===2?15857147:ar[n].color,d=i===3?n0(n):n===1||n===3?1.37:1.327;o.add(c);let p=l2(c,i,n,Wt,h0,Ih);for(let S of[-1,1]){for(let R of[-d,d]){let L=f0(f,e,i,n),O=fM(s,e),[G,H,xe,ne,he]=O.slice(0,R<0?4:5).map(ce=>ce.clone());ne.scale.x=S,L.position.set(S*.93,u,R),L.rotation.y=S<0?St:0,L.name=(R<0?"front":"rear")+(S<0?"-left":"-right"),xe.name=L.name+"-spring",a.push({w:L,d:S,z:R,lower:G,upper:H,spring:xe,sleeve:ne,blade:he}),o.add(L,G,H,xe,ne),he&&o.add(he)}let b=Wt();b.box(6579558,0,0,0,.082,.137,1.199),b.box(11247245,.046*S,-.066,0,.048,.033,1.187);for(let R of[-1,1])for(let L of[.16,.35,.547])b.bar($t,.012,[.053*S,.048,R*L],[.071*S,.048,R*L],6);for(let R=-1;R<=1;R++)b.box(tt,.035*S,0,R*.508,.054,.139,.086);b.box(i?s:f,.051*S,0,0,.027,.037,.85);let C=b.finish(aM),P=Wt();C.castShadow=!0;for(let R of[-1,1])P.bar(Dl,.027,[0,0,.38*R],[S,0,.38*R]);let E=P.finish(Hr);C.position.set(S*.791,.633,0),E.position.set(S*.544,.635,0),E.scale.x=.25,l.push({head:C,shaft:E,d:S}),c.add(C,E)}let g=r?{update(){},dispose(){}}:y2(o,c,i,Wt,u0,n),y=hM(e,i);i===3&&n===2&&(y.position.y=.714*(.927-1)),c.add(y),y.visible=!1;let x=dM();o.add(x.points);let h=n===1||n===3?1.697:n===2?1.894:1.783,M=Wt();for(let S of[-1,1])M.bar(16777215,.014,[S*.719,.629,1.59],[S*.719,1.202,1.55]),M.bar(16777215,.018,[S*.738,1.245,.709],[S*.671,h-.038,.605]),M.box(16777215,.859*S,.62,0,.011,.025,1.002);M.box(16777215,0,h-.028,.728,1.305,.033,.016);let T=M.finish(new Lt({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:jn}));i===2&&T.scale.set(1.1,.88,1.12),T.visible=!1,c.add(T);let m=C2(c,a,u),v=0,_=!1,w=1.8,A=0;return{group:o,tires:a,dispose(){for(let{head:S,shaft:b}of l)S.geometry.dispose(),b.geometry.dispose();g.dispose();for(let S of[y,x.points,T])S.geometry.dispose(),S.material.dispose();o.clear()},update(S,b,C){o.position.set(S.x,S.y,-S.s),o.rotation.set(S.pitch,-S.yaw,S.roll,"YXZ"),v+=b,S.shield>1&&!S.out&&(_=!0),(!S.shield||S.out)&&(_=!1),S.ram>A+.01&&(w=S.fury?.72:1.8),A=S.ram,T.visible=!!(_||S.fury||S.hit>.28)&&!S.out,T.visible&&(T.material.color.setHex(S.hit>.28?16751927:S.fury&&(!_||Zt(v*5)>0)?16724e3:2018047),T.material.opacity=.76+.21*Zt(v*9.5)),p(S.hp,v,S.v),x.update(S,b),m(S,b);for(let{head:P,shaft:E,d:R}of l){let L=S.dir===R&&S.ram>w-.46?2.6*Zt((w-S.ram)*6.82):0;P.position.x=R*(.791+L),E.scale.x=.251+L}if(y.visible=!!S.boost&&!S.out,y.visible){let P=y.material.uniforms;P.time.value=v,P.thrust.value=.86+.26*ke(S.v/78,0,1)+(S.nitro>0?.12:0)}g.update(S,b,C)}}}var{sin:Ws,cos:ko,PI:d0,max:CA,min:gM}=Math,Lh=2*d0;function xM(n){let e=Wt(),t=2499110,i=16747275,r=9865850;e.put(new gn(.249,16,12),t,0,0,0);for(let c of[-1,1]){e.bar(r,.145,[0,.184*c,0],[0,.225*c,0],12),e.bar(t,.103,[0,.223*c,0],[0,.26*c,0],10),e.bar(16763681,.066,[0,.26*c,0],[0,.285*c,0],10),e.put(new kt(.198,.023,6,16),i,0,c*.155,0,d0/2);for(let a=0;a<10;a++){let l=a*Lh/10;e.box(a%2?i:13127692,.235*Ws(l),.069*c,.235*ko(l),.126,.113,.039,0,l,0)}}e.put(new kt(.248,.012,6,16),16771968,0,0,0,d0/2);let s=new Mt({vertexColors:!0,roughness:.36,metalness:.32}),o=new In(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Gt),o.count=0,o.frustumCulled=!1,o.castShadow=!0,n.add(o),o}function vM(n){let e=new Si().copy(new qt(2,2)),t=2600,i=d=>{let p=new fn(new Float32Array(t*4),4);return p.setUsage(Gt),e.setAttribute(d,p),p},r=i("startRad"),s=i("endAlpha"),o=i("tint"),c=new Et({transparent:!0,depthWrite:!1,side:Rt,vertexShader:`
   attribute vec4 startRad,endAlpha,tint;
   varying vec2 coord;
   varying vec4 colorBand;
   void main(){
    vec3 a=(viewMatrix*vec4(startRad.xyz,1.)).xyz;
    vec3 b=(viewMatrix*vec4(endAlpha.xyz,1.)).xyz;
    vec3 axis=b-a;
    float lengthAB=max(.0001,length(axis));
    axis/=lengthAB;
    vec3 mid=.5*(a+b);
    vec3 lateral=cross(mid,axis);
    lateral/=max(.00001,length(lateral));
    float w=startRad.w;
    vec3 p=mid+axis*position.x*(lengthAB*.5+w*.33)+lateral*position.y*w;
    colorBand=vec4(tint.rgb,endAlpha.a*smoothstep(.38,1.46,-p.z));
    coord=vec2(position.x,position.y);
    gl_Position=projectionMatrix*vec4(p,1.);
   }`,fragmentShader:`
   varying vec2 coord;
   varying vec4 colorBand;
   void main(){
    float r=abs(coord.y);
    float core=1.-smoothstep(.045,.19,r);
    float fall=pow(1.-min(r,1.),2.);
    float alpha=colorBand.a*min(1.,1.98*fall)*(1.-smoothstep(.83,1.,abs(coord.x)));
    gl_FragColor=vec4(mix(colorBand.rgb,vec3(1.,.95,.94),core*.86),alpha);
    #include <colorspace_fragment>
   }`}),a=new ct(e,c);a.frustumCulled=!1,a.visible=!1,a.renderOrder=7,n.add(a);let l=0;function u(d,p,g,y,x,h,M,T,m){l>=t||T<.01||(r.setXYZW(l,d,p,g,M),s.setXYZW(l,y,x,h,T),o.setXYZW(l++,m.r,m.g,m.b,1))}function f(){if(a.visible=l>0,e.instanceCount=l,l)for(let d of[r,s,o])d.clearUpdateRanges(),d.addUpdateRange(0,l*4),d.needsUpdate=!0;l=0}return{segment:u,flush:f}}function B2(n){let e=xM(n),t=new Ot,{segment:i,flush:r}=vM(n),s=new Je(16738568),o=new Je(16760103),c=new Je(8659455),a=new Je(11953663);function l(g,y){let x=g.tx-g.ox,h=g.ty-g.oy,M=g.ts-g.os,T=g.ox+y*x,m=g.oy+y*h+20*y*(1-y),v=-g.os-y*M;t.position.set(T,m,v),t.rotation.set(13*y,7*y+g.i,9*y),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let _=T,w=m,A=v;for(let b=1;b<=15;b++){let C=y-b*.009;if(C<0)break;let P=g.ox+C*x,E=g.oy+C*h+20*C*(1-C),R=-g.os-C*M;if(i(_,w,A,P,E,R,.25-.009*b,1-b/16,b<5?o:s),b%2===0){let L=C*54+g.i;i(P,E,R,P+Ws(L)*.2,E+.22*ko(L),R+.27,.048,1-b/16,o)}_=P,w=E,A=R}let S=1.24+2*(1-y);for(let b=0;b<=36;b++){let C=Lh*(b/36+y*.19),P=g.tx+S*Ws(C),E=-g.ts+S*ko(C),R=De(P,-E)+.13;b%9>0&&i(_,w,A,P,R,E,.12,.66+.24*Ws(y*35),s),_=P,w=R,A=E}}function u(g,y){let x=25*(1-(1-y)**2),h=1-y*y,M,T,m;for(let v=0;v<=88;v++){let _=Lh*v/88,w=g.ox+x*Ws(_),A=-g.os+x*ko(_),S=De(w,-A)+.43+.21*ko(23*_+y*39)+.12*Ws(33*_-y*27);v&&(i(M,T,m,w,S,A,.44,h,c),i(M,T+.18,m,w,S+.18,A,1.79,h*.21,a)),M=w,T=S,m=A}}function f(g,y,x){let h=Math.floor(y*21)+g.i*107;for(let M=0;M<3;M++){let T,m,v;for(let _=0;_<=10;_++){let w=h*19+_*9+M*8,A=1.37+.21*ko(w*5.54),S=_/10*2.74+M*Lh/3+h,b=g.x+Ws(S)*A,C=-g.s+ko(S)*A*1.46,P=g.y+1.27+.69*Ws(w*4.31);_&&i(T,m,v,b,P,C,.116,x,M===2?a:c),T=b,m=P,v=C}}}function d(){e.visible=!1,e.count=0,r()}function p(g,y,x){e.count=0;for(let h of g.list){if(h.jam>0&&!h.out&&!h.reboot&&f(h,g.t,gM(1,h.jam*4)),!h.used)continue;let M=g.t-h.useT;M>=0&&M<.8&&(h.used===1&&e.count<10&&l(h,ke(M/.8,0,1)),h.used===2&&M<.6&&u(h,M/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return d(),{update:p,reset:d}}var{sin:Fl,cos:p0,max:z2,min:yM,exp:_M}=Math;function bM(n){let e=[],t=[];function i(s,o,c,a,l){e.push(...s,...o,...c,...s,...c,...a);for(let u=0;u<6;u++)t.push(l,l,l)}if(n===0){let s=(o,c,a=0)=>[o,a+z2(0,-o-.19)*.57+c*o*.24,c];for(let o of[-.23,.19])for(let[c,a]of[[-.55,-.19],[-.19,.55]])i(s(c,o),s(c,o+.04),s(a,o+.04),s(a,o),.65),i(s(c,o),s(a,o),s(a,o,-.037),s(c,o,-.037),.34);for(let o=0;o<13;o++){let c=(o-6)*.087;if(o===2)continue;let a=o===3?-.03:.21;i(s(c,-.21),s(c,a),s(c+.044,a,.029),s(c+.044,-.21,.029),1),i(s(c,-.21),s(c,-.21,-.032),s(c,a,-.032),s(c,a),.29)}}else if(n===1){let s=(o,c,a=0)=>{let l=(o-6)*.178;return[.61*Fl(l),.55*p0(l)-.36+a,c+(o===12?Fl(c*22)*.032:0)]};for(let o=0;o<12;o++)for(let[c,a,l,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])i(s(o,c,l),s(o,a,u),s(o+1,a,u),s(o+1,c,l),f)}else{let s=n===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let c=0;c<o.length;c++){let a=o[c],l=o[(c+1)%o.length],u=.58+.35*Fl(c*.92);e.push(...a,0,-.06*s,0,...l);for(let f=0;f<3;f++)t.push(u,u,u);i(a,l,[l[0],l[1]-.02,l[2]],[a[0],a[1]-.02,a[2]],1)}}let r=new ut;return r.setAttribute("position",new rt(e,3)),r.setAttribute("color",new rt(t,3)),r.computeVertexNormals(),r}function V2(n){let e=new Mt({vertexColors:!0,side:Rt,metalness:.65,roughness:.38}),t=[1,2,10,14].map((d,p)=>{let g=new In(bM(p),e,d*6);g.instanceMatrix.setUsage(Gt),g.frustumCulled=!1,g.visible=!1,g.castShadow=p<2,n.add(g);let y=Array.from({length:g.count},()=>({life:0,axis:new z,quat:new tn,color:new Je}));return{mesh:g,pool:y,count:d,kind:p}}),i=new tn,r=new z(0,1,0),s=new z,o=new z,c=new Ot,a=0;function l(){a=0;for(let{mesh:d,pool:p}of t){d.visible=!1,d.count=0;for(let g of p)g.life=0}}function u(d,p,g,y,x,h,M){let T=M|0,m=0,v=()=>((T=Math.imul(T,1664525)+1013904223|0)>>>0)/4294967296,_=a++%6,w=v()*6.28;for(let{kind:A,count:S,pool:b}of t)for(let C=0;C<S;C++){let P=b[_*S+C],E=A<2,R=w+m++*2.4+v()*.35,L=(E?7+4*v():6+17*v())*x;P.x=d+p0(R)*.82*x,P.z=g+Fl(R)*.82*x,P.y=p+v()*.57,P.dx=L*p0(R),P.dz=L*Fl(R)-y*(E?.58:.2+.57*v()),P.dy=(E?7.5+v()*5:1.6+v()*17)*x,P.span=x*(A===0?1:A===1?.79+.38*v():A===2?.24+.28*v():.072+.17*v()),P.drag=E?.49:.87+v()*.68,P.spin=E?6+v()*6:10+24*v(),P.quat.setFromAxisAngle(r,R),P.axis.set(v()-.5,v()*.72-.36,v()-.5).normalize(),P.age=0,P.life=(E?5:3)+v()*1.2,P.rest=!1,P.color.setHex(A===0?6511958:m%3===0?h:[3552313,6445651,10065554,2498332][C%4])}}function f(d){for(let{kind:p,mesh:g,pool:y}of t){let x=0;for(let h of y){if(!h.life||(h.age+=d)>=h.life)continue;if(!h.rest&&d>0){let T=_M(-h.drag*d),m=(1-T)/h.drag;h.x+=h.dx*m,h.z+=h.dz*m,h.y+=h.dy*m-4.905*d*d,h.dx*=T,h.dz*=T,h.dy=h.dy*T-9.81*d,h.quat.premultiply(i.setFromAxisAngle(h.axis,h.spin*d));let v=De(h.x,-h.z);if(h.y<v+.61*h.span){s.set(De(h.x-.5,-h.z)-De(h.x+.5,-h.z),1,De(h.x,-h.z+.5)-De(h.x,-h.z-.5)).normalize(),o.copy(r).applyQuaternion(h.quat);let _=s.dot(o),w=p===1?.205:p===0?.049:.069,A=v+h.span*(w+.38*Math.sqrt(z2(0,1-_*_)));if(h.y<=A){h.y=A;let S=h.dx*s.x+h.dy*s.y+h.dz*s.z;S<0&&(h.dx=(h.dx-1.39*S*s.x)*.56,h.dz=(h.dz-1.39*S*s.z)*.56,h.dy=(h.dy-1.39*S*s.y)*.65,h.spin*=-.52,S>-1.55&&(_<0&&o.negate(),h.quat.premultiply(i.setFromUnitVectors(o,s)),h.y=v+h.span*w,h.rest=!0))}}}let M=h.span*yM(1,3*(h.life-h.age));c.position.set(h.x,h.y,h.z),c.scale.setScalar(M),c.quaternion.copy(h.quat),c.updateMatrix(),g.setMatrixAt(x,c.matrix),g.setColorAt(x++,h.color)}g.count=x,g.visible=x>0,x&&(g.instanceMatrix.needsUpdate=g.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:l}}var{sin:hs,cos:ds,exp:m0,min:Xs,max:Nl,PI:g0}=Math;function SM(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),i=9705;function r(){return((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,c=.48;o<=256;o*=2,c*=.56){let a=Float32Array.from({length:o*o},r);for(let l=0;l<512*512;l++){let u=l%512*o/512,f=Math.floor(l/512)*o/512,d=u|0,p=f|0,g=(d+1)%o,y=(p+1)%o;u-=d,f-=p,u=u*u*(3-2*u),f=f*f*(3-2*f),e[l]+=c*((1-f)*((1-u)*a[o*p+d]+u*a[o*p+g])+f*((1-u)*a[o*y+d]+u*a[o*y+g]))}}for(let o=0;o<512*512;o++){let c=o%512,a=o-c,l=512*512-1;t[4*o]=Xs(255,e[o]*255),t[4*o+1]=Xs(255,Nl(0,128+1190*(e[a+(c+512-1)%512]-e[a+(c+1)%512]))),t[4*o+2]=Xs(255,Nl(0,128+1190*(e[o-512&l]-e[o+512&l]))),t[4*o+3]=Xs(255,Nl(0,128+430*(e[o-512*6&l]-e[o+512*6&l])))}let s=new Vn(t,512,512);return s.wrapS=s.wrapT=zn,s.generateMipmaps=!0,s.magFilter=en,s.minFilter=Hn,s.needsUpdate=!0,s}function MM(n){let t=new Si().copy(new qt(2,2)),i=new fn(new Float32Array(640*4),4).setUsage(Gt),r=new fn(new Float32Array(640*4),4).setUsage(Gt);t.setAttribute("place",i),t.setAttribute("state",r);let s=new Et({uniforms:{cloud:{value:n}},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec4 place,state;
   varying vec4 attr;
   varying vec2 q;
   varying vec2 rotation;
   void main(){
    vec4 p=viewMatrix*vec4(place.xyz,1.);
    attr=state;
    float haze=step(3.5,state.x);
    float nearFade=mix(1.15+.53*place.w,3.6,haze);
    attr.w*=smoothstep(nearFade,nearFade+2.65+2.9*haze,-p.z)*(1.-smoothstep(125.,238.,-p.z));
    if(attr.w<.004){gl_Position=vec4(2.,2.,2.,1.);return;}
    float angle=state.z*71.+state.y*(fract(state.z*27.)-.5)*.78;
    rotation=vec2(cos(angle),sin(angle));
    q=position.xy;
    p.xy+=q*place.w*vec2(1.,state.x<-.5?.53:1.);
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   uniform sampler2D cloud;
   varying vec4 attr;
   varying vec2 q;
   varying vec2 rotation;
   void main(){
    float r2=dot(q,q);
    if(r2>1.)discard;
    float age=attr.y,seed=attr.z,heat=attr.x;
    if(heat>2.&&heat<3.5){
     float glow=(1.-smoothstep(.4,1.,r2))*exp(-4.8*r2);
     gl_FragColor=vec4(1.,.47+.51*glow,.12+.71*glow,attr.w*glow);
    }else{
     mat2 spin=mat2(rotation,vec2(-rotation.y,rotation.x));
     // Bulging cap with finer eddies at its edges. Use the same
     // density field to carry incandescence, soot and the sunlit rim.
     vec2 pos=q*(.29+.068*r2)-vec2(0.,age*.046);
     vec2 uv=spin*pos+seed;
     vec4 warp=texture2D(cloud,uv*.68+vec2(.04,-.041)*age);
     vec2 roll=(warp.ra-.5)*vec2(.22,.071);
     vec2 flow=uv+roll+vec2(.046,.027)*age;
     vec4 shape=texture2D(cloud,flow);
     vec4 fine=texture2D(cloud,uv*3.43+roll*1.4-vec2(.034,.08)*age);
     float f=shape.r-.5+.54*(warp.r-.5)+.36*(fine.r-.5)+.078*(fine.a-.5);
     float depth=.604-r2+f*1.22;
     float alpha=smoothstep(-.155,.177,depth)*(1.-smoothstep(.66,1.,r2))*attr.w;
     if(alpha<.004)discard;
     vec2 sun=vec2(.49,.87);
     vec2 dir=spin*sun;
     float lit=texture2D(cloud,flow+dir*.037).r;
     float light=clamp(.41+.41*dot(q,sun)+1.04*(shape.r-lit)
       +dot(dir,.39*(shape.gb-.5)+.21*(fine.gb-.5))+.12*(warp.a-.5),0.,1.);
     vec3 color;
     if(heat<0.){
      color=mix(vec3(.205,.084,.032),vec3(.97,.617,.298),light);
      alpha*=smoothstep(-.1,.68,depth);
     }else if(heat>3.5){
      color=mix(vec3(.009,.011,.014),vec3(.25,.244,.224),light*light);
      color+=vec3(.115,.098,.083)*smoothstep(.4,.83,r2)*light;
     }else{
      // Dense carbon casts deep shadows. At the boundary the thinner
      // folds catch the sun and the last light from the burning interior.
      float rim=(1.-smoothstep(.0,.4,depth))*light;
      color=vec3(.005,.004,.004)+vec3(.168,.139,.119)*light*light
        +vec3(.24,.177,.122)*rim*rim;
      float grit=texture2D(cloud,uv*8.3+roll*2.1+shape.ra*.15+age*.086).r-.5;
      float fuel=heat*(.94-.46*r2-.23*q.y)+.79*f+.27*(shape.a-.5)+.28*grit;
      float t=clamp(fuel,0.,1.1)*smoothstep(0.,.23,heat);
      color+=vec3(.51,.064,.005)*heat*heat*(1.-light*.38);
      color=mix(color,vec3(.85,.047,.001),smoothstep(.075,.39,t));
      color=mix(color,vec3(1.12,.323,.006),smoothstep(.32,.59,t));
      color=mix(color,vec3(1.31,.788,.14),smoothstep(.53,.81,t));
      color=mix(color,vec3(1.45,1.16,.8),smoothstep(.73,.98,t));
     }
     gl_FragColor=vec4(color,alpha);
    }
    #include <colorspace_fragment>
   }`});return{mesh:new ct(t,s),position:i,data:r,capacity:640}}function TM(){let e=new Si().copy(new qt(1,1)),t=new fn(new Float32Array(1500*4),4).setUsage(Gt),i=new fn(new Float32Array(1500*4),4).setUsage(Gt);e.setAttribute("start",t),e.setAttribute("velocity",i);let r={value:0},s=new Et({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:jn,vertexShader:`
   attribute vec4 start,velocity;
   uniform float clock;
   varying vec2 v;
   varying float fade;
   void main(){
    float t=clock-start.w;
    float u=t/velocity.w;
    if(u>=1.||t<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    float ember=step(1.31,velocity.w);
    float slow=exp(-2.17*t);
    vec3 p=start.xyz+velocity.xyz*(1.-slow)/2.17;
    p.y-=4.905*t*t;
    p+=ember*vec3(.68*t*t+.23*sin(velocity.x+7.*t),4.905*t*t+1.05*t,.22*sin(velocity.z+6.*t));
    vec4 m=viewMatrix*vec4(p,1.);
    vec3 d=mat3(viewMatrix)*(velocity.xyz*slow-vec3(0.,9.81*t,0.));
    vec2 vel=d.xy+d.z*m.xy/max(.1,-m.z);
    vec2 norm=normalize(vel+vec2(.00001));
    float width=clamp(-m.z*.0032,.028,.088);
    m.xy+=norm*position.y*(width+mix(.033,.002,ember)*length(vel))+vec2(norm.y,-norm.x)*position.x*width;
    gl_Position=projectionMatrix*m;
    v=uv;fade=(1.-u*u)*smoothstep(1.,2.6,-m.z)*(1.-ember*.43*(.5+.5*sin(22.*t+velocity.z)));
   }`,fragmentShader:`
   varying vec2 v;varying float fade;
   void main(){
    float a=fade*(1.-smoothstep(.04,.5,abs(v.x-.5)))*smoothstep(0.,.75,v.y);
    gl_FragColor=vec4(1.,.26+.47*v.y,.075*v.y,a);
    #include <colorspace_fragment>
   }`});return{mesh:new ct(e,s),capacity:1500,start:t,velocity:i,clock:r}}function G2(n){let e=SM(),t=MM(e),i=TM(),r=t.mesh,s=i.mesh,o=V2(n),c=new In(new qt(1,1).rotateX(-g0/2),new Et({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
   varying vec2 q;varying vec3 tint;
   void main(){
    q=uv-.5;tint=instanceColor;
    gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`
   uniform sampler2D cloud;
   varying vec2 q;varying vec3 tint;
   void main(){
    float d=length(q),n=texture2D(cloud,q).r;
    float a=1.-smoothstep(.0,.49,d);
    float f=1.-smoothstep(.025,.27,d+n*.065);
    float glow=tint.r*a;
    gl_FragColor=vec4(mix(vec3(.027,.015,.011),vec3(1.,.32,.015),tint.r),max(glow,f*.87)*tint.g);
    #include <colorspace_fragment>
   }`}),16),a=[c,r,s];for(let S of a)S.frustumCulled=!1,n.add(S);c.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let l=S=>Array.from({length:S},()=>({life:0})),u=l(t.capacity),f=l(16),d=[],p=new Je,g=new _t,y=0,x=0,h=0,M=0,T=0,m=!1,v=0;function _(){o.reset(),y=x=h=M=T=v=0,m=!1;for(let S of[u,f])for(let b of S)b.life=0;for(let S of a)S.visible=!1}_();function w(S,b,C,P=0,E="wreck",R=1,L=6645609){let O=-C,G=E==="wreck",H=G||E==="drum",xe=E==="sand",ne=E==="crash",he=G?1:H?.66:ne?.51:.21,ce=R*93211+S*91+C*357|0,re=()=>((ce=Math.imul(ce,1664525)+1013904223|0)>>>0)/4294967296,we=Xs(72,Nl(0,P));function pe(X,W,me,Se,Ce,Re,ge,I,le,Me=0,ee=0){let ue=u[le===4?480+T++%160:x++%480];ue.x=X,ue.y=W,ue.z=me,ue.dx=Se,ue.dy=Ce,ue.dz=Re,ue.r=ge,ue.life=I,ue.jet=ee,ue.heat=le,ue.t=y+Me,ue.seed=re()}if(E==="smoke"){for(let X=0;X<16;X++){let W=X*2.4,me=X<5?.32:1.53,Se=X<8?0:(X-7)*.155;pe(S+ds(W)*me,b+re()*1.52,O+hs(W)*me,ds(W)*5.3,.26+re()*.44,hs(W)*4,2.25+re()*.83,4-Se,4,Se)}return}if(H){let X=De(S,C),W=f[M++%f.length];W.x=S,W.y=X+.047,W.z=O,W.t=y,W.life=10,W.size=he*13,W.dx=De(S+.5,C)-De(S-.5,C),W.dz=De(S,C-.5)-De(S,C+.5),o.burst(S,b,O,we,he,L,R);for(let me=0;me<17;me++){let Se=me*2*g0/17,Ce=he*(18+re()*13);pe(S,X+.3,O,ds(Se)*Ce,re()*1.69,hs(Se)*Ce,1.62+re()*1.59,1.24+re()*.74,-1)}for(let me=0;me<19;me++){let Se=me*2.4,Ce=me>6,Re=he*(Ce?.68:.28),ge=2.2+re()*5,I=(Ce?6:2)+re()*4;pe(S+ds(Se)*Re,b+re()*.37,O+hs(Se)*Re,ds(Se)*I*he,ge,hs(Se)*I*he-we*.26,he*(1.83+1.36*re()),3.2+re()*1.84,(Ce?.99:1.51)+re()*.54-.084*ge,re()*.131)}for(let me=0;me<(G?9:5);me++){let Se=me*2.4,Ce=he*(13+re()*16),Re=7+re()*15;for(let ge=0;ge<9;ge++){let I=.5+ge*.069,le=Ce*I;pe(S,b,O,ds(Se)*le,Re*I,hs(Se)*le-we*.32,he*(1.12-.085*ge+re()*.19),.81+re()*.96,.18+re()*.63,.018+re()*.016,1)}}for(let me=0;me<13;me++){let Se=me*2.4;pe(S+ds(Se)*he,X+.27,O+hs(Se)*he,ds(Se)*3,1.97+re()*2,hs(Se)*3-1,he*(.87+.77*re()),2.2,.88+.49*re(),.125*me)}pe(S,b,O,0,1,-we*.28,8.9*he,.36,3)}else{for(let X=0;X<(ne?4:2);X++)pe(S,b,O,(re()-.5)*6,1+re()*2,(re()-.5)*6-we*.28,he*(1.9+re()),.38+re()*.34,xe?-.1:ne?.43:.19);xe||pe(S,b,O,0,0,-we*.54,ne?1.6:.77,.104,3)}for(let X=0;X<(H?176:ne?40:xe?0:10);X++){let W=re()*2*g0,me=(H?9:3)+re()*(H?29:13),Se=h++%i.capacity;i.start.setXYZW(Se,S,b,O,y);let Ce=H&&X%4===0;i.velocity.setXYZW(Se,ds(W)*me*(Ce?.31:1),(re()-.13)*(Ce?10:H?24:10),(hs(W)*me-we*.44)*(Ce?.31:1),Ce?1.5+re()*1.4:(H?.37:.14)+re()*(H?.93:.27)),m=!0,v=Nl(v,y+(H?2.91:.42))}}function A(S,b){y+=S,i.clock.value=y;let C=b.position;d.length=0;for(let E of u){let R=y-E.t;if(!E.life||R<0||R>=E.life)continue;let L=(1-m0(-3.6*R))*.278;E.px=E.x+E.dx*L+R*R*(E.heat===4?.047:.42),E.pz=E.z+E.dz*L,E.py=E.y+E.dy*(E.heat<0||E.jet?L:R*.71+.29*L),E.jet&&(E.py+=.51*R-.24*R*R),E.distance=(C.x-E.px)**2+(C.y-E.py)**2+(C.z-E.pz)**2,d.push(E)}d.sort((E,R)=>R.distance-E.distance);let P=0;for(let E of d){let R=y-E.t,L=R/E.life,O=E.heat===3,G=E.r*(O?.82+L:.21+.66*(1-m0(-12*R))+.54*L),H=O?(1-L)**2:E.heat===4?.86*(1-L**6):.96*(1-L*L)*(E.heat<0?.79:1),xe=E.heat>=3||E.heat<0?E.heat:E.heat*(1-Xs(1,R*(E.jet?1.71:.827)))**1.15;t.position.setXYZW(P,E.px,E.py,E.pz,G),t.data.setXYZW(P++,xe,R,E.seed,H)}r.geometry.instanceCount=P,r.visible=P>0,P&&(t.position.needsUpdate=t.data.needsUpdate=!0),m&&(s.geometry.instanceCount=Xs(i.capacity,h),i.velocity.needsUpdate=i.start.needsUpdate=!0,m=!1),s.visible=y<v,P=0,o.update(S);for(let E of f){let R=y-E.t;if(!E.life||R>=E.life)continue;let L=E.size;g.set(L,0,0,E.x,L*E.dx,1,L*E.dz,E.y,0,0,L,E.z,0,0,0,1),c.setMatrixAt(P,g),c.setColorAt(P++,p.setRGB(m0(-R*3.4),Xs(1,E.life-R),0))}c.count=P,c.visible=P>0,P&&(c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0)}return{reset:_,burst:w,update:A}}var ei=z,Bl=1/120,uc=2567477,Ki=1053206,fc=1841945,kh=12039341,Uo=5264481,Wr=16737552,x0=16772038,wM=332580,X2=[];function _0(n,e,t,i,r){let s=n.index?n.toNonIndexed():n;s.deleteAttribute("uv"),s.translate(t,i,r);let o=new Je(e),c=new Float32Array(s.attributes.position.count*3);for(let a=0;a<c.length;a+=3)o.toArray(c,a);s.setAttribute("color",new ft(c,3)),X2.push(s)}function hn(n,e,t,i,r,s,o){_0(new gn(1,12,8).scale(r,s,o),n,e,t,i)}function Xr(n,e,t,i,r,s,o,c=0){_0(new mn(r,s,o).rotateZ(c),n,e,t,i)}function wn(n,e,t,i,r,s=1,o=1){_0(new Nr(t,i,r,12).scale(s,1,o),n,0,e,0)}function hc(){return oc(X2.splice(0))}function AM(){wn(uc,.05,.221,.162,.48,1,.755),hn(uc,0,.211,0,.223,.139,.158),hn(Ki,0,-.185,0,.192,.146,.139),wn(fc,-.11,.187,.194,.088,1,.78),wn(Uo,.276,.186,.219,.083,1,.75),wn(Ki,.343,.116,.154,.105,1,.94),Xr(fc,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Xr(Uo,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])hn(Wr,.202*o,.256,.006,.114,.101,.127),hn(Ki,.208*o,.231,.012,.114,.085,.128),Xr(Wr,o*.105,.1,-.147,.056,.41,.031,-o*.257),Xr(Wr,o*.102,.117,.151,.053,.396,.036,-o*.275),Xr(kh,o*.106,.067,-.17,.072,.055,.014),Xr(kh,o*.145,.26,.168,.044,.038,.011),Xr(Ki,o*.169,-.131,0,.065,.12,.158);Xr(kh,0,-.107,-.145,.083,.075,.025);let n=hc();hn(x0,0,.005,0,.156,.173,.17),hn(Ki,0,-.112,0,.131,.056,.148),hn(Wr,0,-.081,-.046,.156,.07,.167),hn(wM,0,.012,-.066,.164,.088,.147),hn(4093333,0,.048,-.109,.138,.018,.101),hn(Ki,0,.064,-.056,.171,.028,.163),Xr(Ki,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])hn(Ki,o*.151,.008,-.035,.025,.044,.041),hn(kh,o*.164,.008,-.035,.018,.025,.023),hn(Wr,o*.069,.011,.071,.043,.16,.094);let e=hc();wn(uc,0,.093,.074,.304),wn(Wr,.082,.099,.096,.095),wn(x0,.02,.089,.087,.021),hn(fc,0,-.15,0,.087,.086,.085);let t=hc();wn(uc,0,.081,.058,.294),wn(Uo,.038,.086,.076,.149),wn(Wr,-.063,.076,.073,.038),wn(Ki,-.105,.069,.071,.05),hn(Ki,0,-.196,0,.071,.096,.067),hn(Wr,0,-.178,.036,.063,.066,.036),hn(Ki,0,-.197,-.053,.05,.049,.039);let i=hc();wn(uc,0,.119,.092,.43,1,1.055),wn(Uo,.038,.12,.109,.143),wn(Wr,-.063,.108,.105,.031),hn(fc,0,-.206,0,.1,.108,.106),hn(Uo,0,-.203,-.067,.096,.107,.065);let r=hc();wn(uc,0,.093,.065,.42),wn(fc,-.061,.096,.071,.302),wn(x0,.081,.101,.099,.029),wn(Wr,.042,.099,.098,.035);for(let o of[-.02,-.092])wn(Uo,o,.092,.088,.023);hn(fc,0,-.215,-.053,.087,.082,.155),Xr(Ki,0,-.265,-.053,.157,.046,.284),hn(Uo,0,-.211,-.152,.082,.054,.069);let s=hc();return[n,e,t,i,r,s,t,i,r,s]}var ms=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],q2=[];function Oi(n,e,t,i=t){q2.push([n,e,t,i])}for(let n=0;n<4;n++)for(let e=n+1;e<4;e++)Oi(n,e,new ei(...ms[n]).distanceTo(new ei(...ms[e])));for(let n=0;n<2;n++){Oi(n,4,.312,.325),Oi(n+2,4,.681,.725);let e=2*n-1,t=5+n*4,i=(r,s,o,c,a)=>{let l=new ei(s,o,c).setLength(a).add(new ei(...ms[r]));Oi(r,ms.length,a),ms.push(l.toArray())};i(n,e*.89,n?.41:-.25,-.27,.309),i(t,e*.56,.73,-.55,.285),i(n+2,e*.41,-.69,-.84,.437),i(t+2,e*.18,-.94,.39,.421),Oi(n,t+1,.235,.586),Oi(n+2,t+3,.33,.849),Oi(1-n,t,.398,.751),Oi(n,t+2,.537,.918),Oi(3-n,t+2,.36,.687),Oi(4,t+1,.219,2),Oi(4,t,.218,2)}Oi(7,11,.211,1.19);Oi(8,12,.196,1.91);var EM=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Uh=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],Xn=new ei,dc=new ei,pc=new ei;function CM(n){let{p:e,old:t}=n;for(let i=0;i<e.length;i++){let r=e[i];Xn.subVectors(r,t[i]).multiplyScalar(i>=5?.9969:.9979),t[i].copy(r),r.add(Xn),r.y-=18.8*Bl*Bl}for(let i=0;i<6;i++){for(let[r,s,o,c]of q2){let a=e[r],l=e[s],u=Xn.subVectors(a,l).length();if(u<1e-8||u>=o&&u<=c)continue;let f=(ke(u,o,c)/u-1)/(Uh[r]+Uh[s]);a.addScaledVector(Xn,f*Uh[r]),l.addScaledVector(Xn,-f*Uh[s])}if(i%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,c=-s.z,a=De(o,c),l=a+EM[r]-s.y;if(l<=0)continue;pc.set(a-De(o+.08,c),.08,a-De(o,c-.08)).normalize(),Xn.subVectors(s,t[r]);let u=Math.min(0,Xn.dot(pc));s.addScaledVector(pc,Math.min(l,.24)*pc.y),Xn.addScaledVector(pc,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(Xn).addScaledVector(pc,u*.24)}}}var Ol=new ei,ps=new ei,Fh=new ei,v0=new ei,y0=new ei,H2=new _t;function W2(n){let{p:e,group:t}=n,i=t.children;v0.lerpVectors(e[0],e[1],.5),y0.lerpVectors(e[2],e[3],.5),Ol.subVectors(e[1],e[0]).normalize(),ps.subVectors(v0,y0).normalize(),Fh.crossVectors(Ol,ps).normalize(),Ol.crossVectors(ps,Fh).normalize(),i[0].position.lerpVectors(v0,y0,.542),i[0].quaternion.setFromRotationMatrix(H2.makeBasis(Ol,ps,Fh)),i[1].position.copy(e[4]),i[1].quaternion.copy(i[0].quaternion);function r(s,o,c){ps.subVectors(e[o],e[c]).normalize(),dc.crossVectors(ps,Fh),dc.lengthSq()<.01&&dc.crossVectors(ps,Ol),dc.normalize(),Xn.crossVectors(dc,ps),i[s].quaternion.setFromRotationMatrix(H2.makeBasis(dc,ps,Xn)),i[s].position.lerpVectors(e[o],e[c],.5)}for(let s=0;s<2;s++){let o=5+s*4,c=2+s*4;r(c,s,o),r(c+1,o,o+1),r(c+2,s+2,o+2),r(c+3,o+2,o+3)}}function Y2(n){let e,t=[];function i(){e??=AM();let c=new Vt;c.name="Rally driver";let a=new Mt({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let l of e){let u=new ct(l,a);u.castShadow=u.receiveShadow=!0,c.add(u)}return n.add(c),{group:c,material:a,p:ms.map(()=>new ei),old:ms.map(()=>new ei)}}function r(){for(let c of t)c.group.visible=!1}function s(c,a,l,u,f,d,p){let g=t.find(M=>!M.group.visible);g||(t.length<10?(g=i(),t.push(g)):g=t.reduce((M,T)=>M.age>T.age?M:T)),g.age=g.acc=0,g.group.visible=!0,g.material.opacity=1,g.material.color.setHex(p??16777215).lerp(new Je(16777215),.81);let y=d&1?1:-1,x=new ei((d&4?-1:1)*(5.8+d%11*.127),y*2.9,-y*4.71),h=new ei(y*9.4+ke(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let M=0;M<ms.length;M++){let T=g.p[M].fromArray(ms[M]);Xn.crossVectors(x,T).add(h),(M===6||M===10)&&(Xn.y+=3,Xn.x+=(M===6?-1:1)*1.48),(M===8||M===12)&&(Xn.y-=1.33,Xn.z+=M===8?-2:2),T.x+=c+y*.426,T.y+=a+1.65,T.z-=l,g.old[M].copy(T).addScaledVector(Xn,-Bl)}W2(g)}function o(c){if(!(c<=0)){for(let a of t)if(a.group.visible){if(a.age+=c,a.age>4.3){a.group.visible=!1;continue}for(a.material.opacity=ke((4.3-a.age)*2,0,1),a.acc+=Math.min(c,.25);a.acc>=Bl;)CM(a),a.acc-=Bl;W2(a)}}}return{launch:s,update:o,reset:r}}function $2(n){let e=G2(n),t=Y2(n),i=B2(n),r=new bo(16755790,0,16,1.7);n.add(r);let s,o=[],c=0,a=0,l=new tn,u=new z;function f(){o=[],c=0,a=0,r.intensity=0,e.reset(),t.reset(),i.reset()}function d(h,M,T,m,v){let _=v/(1+.05*m);_>r.intensity&&(r.position.set(h,M,-T),r.intensity=_),a=Math.max(a,Math.min(1,_/310)/(1+m*.06))}function p(h,M,T,m){for(s=h,r.intensity*=Math.exp(-m*6),a*=Math.exp(-m*6.5);c<h.spent.length;c++){let v=Tt[h.spent[c]],_=Math.hypot(v.x-M.x,v.s-M.s);if(_>112)continue;let w=De(v.x,v.s)+.74;e.burst(v.x,w,v.s,0,"drum",v.id+207,14498067),d(v.x,w+1.1,v.s,_,224)}for(let v of h.list){let _=o[v.i]??={round:0,wreck:0,hit:0},w=T[v.i],A=Math.hypot(v.x-M.x,v.s-M.s),S=cr[h.series||0][v.model].color;if(v.det&&(_.det||0)<v.det&&Math.hypot(v.tx-M.x,v.ts-M.s)<115&&(e.burst(v.tx,v.ty,v.ts,0,"wreck",v.i*3041+v.det,15307558),d(v.tx,v.ty+1.56,v.ts,Math.hypot(v.tx-M.x,v.ts-M.s),346)),_.det=v.det,v.exploded>(_.exploded||0)){let b=Math.hypot(v.ex-M.x,v.es-M.s);b<120&&(e.burst(v.ex,v.ey,v.es,0,"wreck",v.i*137+v.exploded,16742935),d(v.ex,v.ey+1.4,v.es,b,330))}if(_.exploded=v.exploded,v.fogT>=0&&v.fogT!==_.fog&&A<110&&h.t-v.fogT<4&&e.burst(v.fx,De(v.fx,v.fs)+.75,v.fs,0,"smoke",v.i*471+v.use,3421751),_.fog=v.fogT,_.round<v.round&&A<100&&un(v.model)==="rocket")d(v.rx,v.ry,v.rs,A,39);else if(_.round<v.round&&A<100){let b=v.target>=0?h.list[v.target]:null;if(b){let C=b.x+Math.sin(v.round*14)*.56,P=b.s-1.82;e.burst(C,b.y+1.07+.23*Math.sin(v.round*2),P,b.v,"hit",v.round,S)}else if(v.target===-1){let C=v.x+v.dx,P=v.s+v.beam,E=De(C,P);v.y+1.91+v.dy<E+.25&&e.burst(C,E+.08,P,0,"sand",v.round,S)}A<18&&d(v.x+(v.round%2?1:-1)*.86,v.y+1.73,v.s+2.3,A,7)}if(_.wreck<v.wreck&&A<160&&(v.reboot||v.out)){let b=113*v.i+244*v.wreck+Math.round(v.s*3);w.update(v,0,h.t);let C=b&1?1:-1;_.toss={x:v.x,y:v.y,s:v.s,age:0,v:v.launchV*Math.cos(v.yaw),vx:v.launchX,sign:C,base:w.group.quaternion.clone()},e.burst(v.x,v.y+1,v.s,v.launchV,"wreck",b,S),t.launch(v.x,v.y,v.s,v.launchV,v.launchX,b,S),d(v.x,v.y+1.85,v.s,A,462)}else v.hit>_.hit+.22&&A<80&&!v.out&&!v.reboot&&v.event!==3&&e.burst(v.x,v.y+.7,v.s+1.17,v.v,"crash",v.i+Math.floor(h.t*16),S);_.hit=v.hit,_.wreck=v.wreck,_.round=v.round,!v.out&&!v.reboot&&(_.toss=null)}}function g(h,M,T){let m=o[h.i].toss;if(!m||m.age>=3.5)return!1;let v=m.age=Math.min(3.5,m.age+T),_=(1-Math.exp(-v*1.78))*.39,w=m.x+_*(m.vx-9*m.sign),A=m.s+_*m.v,S=De(w,A),b=v<1.16?7.6*v*(1.16-v):v<1.66?5.7*(v-1.16)*(1.66-v):0,C=Math.PI*Math.min(1,v/.99)+.32*Math.sin((v-.99)*12)*Math.exp(-3*Math.abs(v-.99)),P=S+Math.max(0,m.y-S)*(1-ke(v*2,0,1))+b+.92+.27*Math.abs(Math.sin(C));return l.setFromEuler(M.group.rotation.set(-.46*Math.sin(Math.min(v/1.45,1)*Math.PI),-m.sign*_*2,m.sign*C,"YXZ")),M.group.quaternion.copy(m.base).multiply(l),u.set(0,.92,0).applyQuaternion(M.group.quaternion),M.group.position.set(w,P,-A).sub(u),M.group.visible=M.shade.visible=!0,M.shade.position.set(w,S+.06,-A),M.shade.material.opacity=.63/(1+b),v>=1.16&&!m.contact&&(m.contact=!0,e.burst(w,S+.42,A,0,"crash",h.i,7957847)),m.cx=w,m.cy=P,m.cs=A,!0}function y(h,M,T){let m=o[h.i]?.toss;if(!m)return!1;let v=m.age,_=ke(v*1.6,0,1),w=m.cx+m.sign*(6.5+_*8.5),A=m.cs-12.8+_*17+Math.min(v,1.9)*2.6;return M.position.set(w,Math.max(De(w,A)+1.4,m.cy+3.4),-A),T.set(m.cx+m.sign*Math.min(v*5,3.5),m.cy+.94,-m.cs-1.4),!0}function x(h,M){i.update(s,h,M),e.update(h,M),t.update(h)}return{reset:f,step:p,tumble:g,follow:y,update:x,get shake(){return a}}}function RM(n){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new mr(e.map(s=>new He(...s)),32),i=new Et({uniforms:n,vertexShader:`
   varying vec3 N,P; varying vec2 v; varying float seed;
   void main(){
    vec4 p=instanceMatrix*vec4(position,1.);
    N=mat3(instanceMatrix)*normal;
    P=p.xyz;
    seed=instanceMatrix[3].x;
    v=vec2(uv.x,position.y);
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:`
   uniform sampler2D noiseMap;
   uniform float clock;
   varying vec3 N,P; varying vec2 v; varying float seed;
   void main(){
    vec2 uv=vec2(v.x*2.,v.y)+seed;
    vec3 G=texture2D(noiseMap,uv*.5).rgb;
    float f=G.x+.28*G.y+.16*G.z;
    float scorch=smoothstep(.65,1.03,v.y+.23*(G.x-.5));
    vec3 rust=mix(vec3(.063,.025,.011),vec3(.32,.098,.024),G.x);
    vec3 enamel=mix(vec3(.21,.027,.009),vec3(.054,.062,.07),step(.0,sin(seed*17.)));
    float band=1.-smoothstep(.092,.105,abs(v.y-.54));
    float stripe=smoothstep(.45,.51,fract(12.*v.x+v.y*2.86));
    enamel=mix(enamel,mix(vec3(.018,.014,.012),vec3(.74,.32,.046),stripe),band);
    vec3 albedo=mix(rust,enamel,smoothstep(.48,.62,f));
    vec3 n=normalize(N+(G.yzx-.5)*.21);
    vec3 L=normalize(vec3(42.,29.,-33.));
    float glint=pow(max(0.,dot(n,normalize(normalize(cameraPosition-P)+L))),20.);
    vec3 col=albedo*(.37+.94*max(dot(n,L),0.))+.51*glint;
    col*=mix(.55,1.37,G.y)*(.28+.72*smoothstep(-.11,.28,v.y))*(1.-.85*scorch);
    // Hot punctures just below the rim, and reflected fire in both beads.
    vec2 hole=vec2(fract(v.x*14.)-.5,(v.y-.902)*6.5);
    float glow=1.-smoothstep(.104,.17,length(hole));
    float light=.89+.14*sin(clock*17.+seed)+.11*sin(clock*25.+seed*17.);
    col+=vec3(1.,.191,.012)*light*(glow*2.1+pow(max(0.,n.y),3.)*.31+.19*pow(max(v.y,0.),6.));
    gl_FragColor=vec4(mix(col,vec3(.99,.68,.39),smoothstep(49.,210.,distance(cameraPosition,P))),1.);
    #include <colorspace_fragment>
   }`}),r=new In(t,i,48);return r.castShadow=!0,r}function PM(n){let e=new Si().copy(new qt(1,1)),t=1392;e.setAttribute("source",new fn(new Float32Array(t*4),4)),e.setAttribute("kind",new fn(new Float32Array(t),1));let i=new Et({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
   attribute vec4 source;
   attribute float kind;
   uniform float clock;
   varying vec2 v;
   varying vec4 data;
   varying vec2 spin;
   void main(){
    vec3 p=source.xyz;
    float seed=source.w;
    float t=clock+seed;
    float age=0.;
    float theta=kind*43.14+seed;
    float r=fract(sin(theta)*231.12);
    vec2 size;
    v=uv;
    float turn=seed+kind*2.4+t*(r-.5)*1.73;
    spin=vec2(cos(turn),sin(turn));
    if(kind<0.){
     // The oldest smoke is highest and mostly dispersed.
     age=fract(t*.32-kind/12.);
     float drift=age*age;
     p+=vec3(drift*4.1+age*sin(theta+t*1.4)*.79,age*7.1+.62,age*cos(theta)*.74-drift*.68);
     size=vec2(1.42+age*(3.42+1.13*r));
    }else if(kind>0.){
     age=fract(t*(.9+r*.64)+r);
     p+=vec3(.98*age*age+sin(theta+age*3.4)*(.19+.47*age),age*(1.86+1.93*r),cos(theta+age*3.)*.41);
     size=vec2(.017+.023*r,.05+.081*r);
    }else{
     size=vec2(2.55,2.56+.33*sin(t*7.)+.22*sin(t*17.));
     p.y+=size.y*.42;
    }
    vec4 mv=viewMatrix*vec4(p,1.);
    data=vec4(kind,age,seed, smoothstep(1.5,4.7,-mv.z)*(1.-smoothstep(85.,156.,-mv.z)));
    if(data.w<.005){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec2 offset=position.xy*size;
    if(kind>0.)offset.x+=offset.y*(.48*age+.39*cos(theta+age*3.4));
    mv.xy+=offset;
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`
   uniform sampler2D noiseMap;
   uniform float clock;
   varying vec2 v;
   varying vec4 data;
   varying vec2 spin;
   void main(){
    float age=data.y;
    float t=clock+data.z;
    vec2 q=v-.5;
    if(data.x<0.){
     float radius=length(q);
     if(radius>.5)discard;
     vec2 u=mat2(spin,vec2(-spin.y,spin.x))*(q*(.76-.64*radius*radius)-vec2(0.,age*.15))+vec2(data.x*.23,data.z);
     vec2 curl=texture2D(noiseMap,u*.72+vec2(0.,t*.023)).ra-.5;
     vec4 f=texture2D(noiseMap,u+curl*vec2(.27,.12));
     float d=radius+.44*(f.x-.5)+.063*(f.y-.5)+.14*curl.x;
     float opacity=(1.-smoothstep(.37,.5,radius))*(1.-smoothstep(.17,.47,d))*(1.-age*age)*.62;
     float lit=clamp(.38+.7*q.y+.3*q.x+.89*(f.a-.5)+.41*(f.x-.5),0.,1.);
     vec3 smoke=mix(vec3(.011,.009,.008),vec3(.229,.197,.178),lit*lit+.19*age);
     smoke+=vec3(.51,.079,.004)*pow(1.-age,13.);
     gl_FragColor=vec4(smoke,opacity*data.w);
    }else if(data.x>0.){
     float glint=.73+.27*sin(t*28.+data.x*1.7);
     gl_FragColor=vec4(1.,.19+.56*glint,.065,(1.-age)*glint*data.w*(1.-smoothstep(.14,.50,length(q))));
    }else{
     float y=v.y-.047;
     vec2 p=vec2(q.x,y);
     vec2 flow=vec2(p.x*1.91,p.y*.80-t*.79);
     vec2 warp=texture2D(noiseMap,flow*.58+data.z).ra-.5;
     float curl=texture2D(noiseMap,flow*.89+warp*.142+vec2(.27,t*.21)).x-.5;
     vec4 fine=texture2D(noiseMap,flow*2.95+warp*.26);
     float detail=fine.x-.5+.27*(fine.a-.5);
     float x=p.x-y*(.077+.054*sin(t*4.))+(curl*.47+warp.x*.3)*(.24+y);
     float fire=1.-abs(x)*5.1-y*1.37+(curl*1.46+detail*.63+warp.x*1.09)*(.49+y);
     float under=smoothstep(-.025,.038,y);
     float intensity=smoothstep(-.029,.375,fire)*under*(1.-smoothstep(.74,.91,y));
     float halo=smoothstep(.0,.06,v.y)*.44*exp(-5.6*length(vec2(q.x*1.48,y-.12)))*(1.-smoothstep(.35,.49,abs(q.x)));
     vec3 color=mix(vec3(1.,.045,.001),vec3(1.,.45,.01),smoothstep(.05,.63,fire));
     color=mix(color,vec3(1.,.982,.57),smoothstep(.42,.86,fire));
     gl_FragColor=vec4(color,max(intensity,halo)*data.w*(1.-smoothstep(.41,.5,abs(q.x))));
    }
    if(gl_FragColor.a<.004)discard;
    #include <colorspace_fragment>
   }`}),r=new ct(e,i);return r.renderOrder=3,r}function IM(){let n=2156,e=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,t=256,i=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(c,a,l){c*=l/t,a*=l/t;let u=c|0,f=a|0,d=u+1&l-1,p=f+1&l-1,g=c-u,y=a-f;return g*=g*(3-2*g),y*=y*(3-2*y),(i[f*t+u]*(1-g)+i[f*t+d]*g)*(1-y)+(i[p*t+u]*(1-g)+i[p*t+d]*g)*y}for(let c=0;c<t;c++)for(let a=0;a<t;a++){let l=(c*t+a)*4;r[l]=255*(.51*s(a,c,8)+.26*s(a,c,16)+.14*s(a,c,32)+.06*s(a,c,64)+.03*s(a,c,128)),r[l+1]=255*s(a,c,64),r[l+2]=255*e(),r[l+3]=255*(.7*s(a,c,16)+.3*s(a,c,32))}let o=new Vn(r,t,t);return o.wrapS=o.wrapT=zn,o.generateMipmaps=!0,o.magFilter=en,o.minFilter=Hn,o.needsUpdate=!0,o}function DM(n){let e=new Et({uniforms:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
   varying vec2 q;varying float seed;
   void main(){
    q=uv-.5;seed=instanceMatrix[3].x;
    gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`
   uniform float clock;varying vec2 q;varying float seed;
   void main(){
    float d=length(q);
    float soot=1.-smoothstep(.069,.205,d);
    float pool=(1.-smoothstep(.05,.49,d))*(.26+.045*sin(clock*17.+seed));
    gl_FragColor=vec4(mix(vec3(1.,.233,.021),vec3(.024,.01,.005),soot),pool+.59*soot);
    #include <colorspace_fragment>
   }`});return new In(new qt(4,4).rotateX(-Math.PI/2),e,48)}function Z2(n){let e={clock:{value:0},noiseMap:{value:IM()}},t=RM(e),i=PM(e),r=DM(e);for(let a of[t,i,r])a.frustumCulled=!1,n.add(a);let s=[];function o(a,l,u){for(let f=0;f<u;f++){let d=a+(f===2?-.82:f===1?.91:0),p=gt(d)+l*(Xt(d)+.5+(f===1?.37:f===2?.72:0)),g=De(p,d),y=3.85*Math.sin(p*17.3+d*.8),x=new _t().makeRotationY(y).setPosition(p,g,-d),h=De(p+.5,d)-De(p-.5,d),M=De(p,d-.5)-De(p,d+.5),T=new _t().set(1,0,0,p,h,1,M,g+.055,0,0,1,-d,0,0,0,1);s.push({x:p,y:g,s:d,seed:y,drum:x,spill:T})}}for(let a of[6,28,43,57.5,102,125,173])o(a,-1,a===6||a===102?3:2);for(let a of[14.25,32,42,80,124,185])o(a,1,a===14.25?3:2);for(let a=298;a<Qt;a+=Math.round(145+55*Math.sin(a*8)))Math.abs(a-Math.round(a/1e3)*1e3)>25&&o(a,a%2?1:-1,a%3===1?3:2);for(let a=1e3;a<=Qt;a+=1e3)for(let l of[-1,1])o(a-4,l,2);s.sort((a,l)=>a.s-l.s);let c=-1/0;return(a,l,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(l.s-c)<8)return;c=l.s;let f=0,d=0,{source:p,kind:g}=i.geometry.attributes;for(let y of s){let{x,y:h,s:M,seed:T,drum:m,spill:v}=y;if(!(M<l.s-46)){if(M>l.s+168)break;t.setMatrixAt(f,m),r.setMatrixAt(f,v),f++;for(let _=-12;_<=16;_++)p.setXYZW(d,x,h+.99,-M,T),g.setX(d++,_)}}t.count=r.count=f,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,i.geometry.instanceCount=d,p.needsUpdate=g.needsUpdate=!0}}var{sin:xs,cos:qs,PI:Qi,abs:LM,max:$A,min:J2}=Math,ji={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},kM={4:ji.nitro,5:ji.repair,6:ji.shield,7:ji.fury,11:ji.bomb,12:ji.emp,13:ji.smoke},ti=1712163,UM=2301983,FM=3222569,gs=9407875,Fo=4999235,zl=8799273,Nh=16759316;function Oh(n,e=256,t=e){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"),e,t);let r=new Dn(i);return r.colorSpace=Dt,r.anisotropy=4,r}function NM(){let n=Oh((e,t)=>{let i=18,r=()=>(i=i*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,c=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,c,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,c,2+r()*15,0,Qi*2),e.fill())}});return n.wrapS=n.wrapT=zn,new Mt({map:n,metalness:.24,roughness:.66,vertexColors:!0})}function OM(n,e){let t=Wt(),{box:i,bar:r,put:s}=t;function o(f,d,p,g){i(ti,f,d,p,g,.22,.046);for(let y=0;y<5;y++)i(Nh,f+g*(y-2)*.188,d,p+.027,g*.091,.236,.013,0,0,-.48)}function c(f,d,p,g,y,x,h=0,M=0){s(new kt(g,y,6,24),x,f,d,p,h,M)}if(n==="tires"){for(let f=0;f<3;f++){let d=f===2?.07:f===0?-.52:.53,p=f===2?.83:.23,g=f===2?.04:-.11,y=f===2?.57:Qi*.5;c(d,p,g,.374,.156,UM,y);for(let x=0;x<20;x++){let h=2*Qi*x/20,M=qs(h)*.52,T=xs(h)*.52,m=new tn().setFromEuler(new Pn(y,0,h));s(new mn(.057,.111,.225),FM,d+M,p+T*qs(y),g+T*xs(y),m)}c(d,p-.102*xs(y),g+.102*qs(y),.295,.019,Fo,y)}o(0,.29,.473,1.86);for(let f of[-1,1])i(zl,.76*f,.18,.44,.052,.54,.048)}else if(n==="barrel"){for(let f=0;f<2;f++){let d=f===0?-.48:.46,p=f===0?-.17:.09,g=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[d,0,p],[d,g,p],24);for(let y of[.04,g*.31,g*.68,g-.02])c(d,y,p,.42,.023,Fo,Qi*.5);r(16768925,.422,[d,g*.38,p],[d,g*.61,p],24),r(ti,.083,[d+.21,g,p],[d+.21,g+.036,p],10),i(ti,d,.49*g,p+.428,.212,.212,.02,0,0,Qi*.25),i(Nh,d,.49*g,p+.442,.162,.162,.015,0,0,Qi*.25),i(ti,d,.51*g,p+.455,.042,.11,.012),i(ti,d,.423*g,p+.455,.04,.034,.012);for(let y=0;y<12;y++)i(y%2?zl:Fo,d+.36*xs(y*.21),g*.21+.024*y,p+.415*qs(y*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(n==="wreck"){i(zl,0,.46,0,1.48,.71,1.02,.04,0,.03),i(ti,0,.19,.04,1.78,.23,1.13),i(Fo,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){i(ti,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let d=0;d<4;d++){let p=d*.25-.39;r(gs,.074,[.57*f,1.03,p],[.96*f,.69,p],8),r(Fo,.077,[.96*f,.69,p],[.92*f,.41,p],8),r(ti,.053,[.34*f,.78,p],[.34*f,1.18,p],8),r(zl,.109,[.34*f,1.18,p],[.34*f,1.21,p],8)}for(let d=0;d<6;d++)i(d%2?gs:ti,.52*f,.75+d*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,d,p]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,p,[f,d,.51],[f,d,.646],16),c(f,d,.655,p-.021,.018,gs),r(gs,p*.32,[f,d,.66],[f,d,.705],8);r(zl,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(n==="jump")i(Fo,0,2,0,.08,4.28,.083),i(ti,0,.27,0,.18,.61,.18),i(Nh,0,.55,0,.19,.102,.19),i(gs,0,4.17,0,1.23,.045,.075);else{let f=ji[n],d=n==="smoke"||n==="emp"||n==="bomb";if(i(ti,0,.54,0,1.48,.94,1.11),d){i(3490643,0,.574,0,1.46,.612,1.192);for(let p of[-1,1]){r(gs,.027,[.352*p,1.09,0],[.352*p,1.24,0]);for(let g=0;g<3;g++)i(f,.66*p,.429+g*.093,.627,.134,.05,.025,0,0,p*.25);for(let g of[.253,.848])i(f,0,g,.614*p,1.068,.039,.026)}r(ti,.04,[-.37,1.237,0],[.37,1.237,0])}i(f,0,.58,0,1.55,.71,1.165),i(Fo,0,1.06,0,1.55,.124,1.14);for(let p of[-1,1]){i(ti,0,.55,.586*p,.94,.538,.042),i(ti,.767*p,.548,0,.09,.56,.68);for(let g of[-1,1])i(ti,.65*p,.556,.5*g,.242,1.11,.24),i(gs,.65*p,.873,.607*g,.146,.21,.054),r(gs,.039,[p*.637,.238,.6*g],[p*.637,.238,.646*g],6);for(let g=-2;g<=2;g++)i(gs,.627*p,1.15,g*.17,.165,.068,.112);i(ti,0,.545+.484*p,0,1.625,.128,1.235)}}let a=t.finish(e).geometry,l=a.attributes.position,u=new Float32Array(l.count*2);for(let f=0;f<l.count;f++)u[2*f]=l.getX(f)+l.getZ(f)*.43,u[2*f+1]=l.getY(f)+l.getZ(f)*.69;return a.setAttribute("uv",new ft(u,2)),a}function BM(n){let e="#"+(ji[n]??Nh).toString(16).padStart(6,"0");return Oh(t=>{function i(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([c,a],l)=>l?t.lineTo(c,a):t.moveTo(c,a)),t.closePath(),t.fill()}if(n==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])i([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(n==="danger"){i([[128,8],[253,230],[3,230]],"#161510"),i([[128,28],[236,220],[20,220]],e),i([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*Qi),t.fill();let r="#fffdf5";if(n==="nitro"&&i([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),n==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),n==="shield"&&(i([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),i([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),n==="bomb"){let s=(o,c,a,l)=>{t.fillStyle=l,t.beginPath(),t.arc(o,c,a,0,2*Qi),t.fill()};i([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),i([[77,151],[132,106],[148,126],[93,170]],r),i([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(n==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let c=s<0?Qi:0;t.beginPath(),t.arc(128,128,o,c-.69,c+.69),t.strokeStyle=o===53?e:r,t.stroke()}i([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(n==="smoke"){t.fillStyle=r;for(let[s,o,c]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,c,0,2*Qi),t.fill();i([[57,163],[183,163],[167,176],[76,176]],e),i([[106,184],[169,184],[150,196],[91,196]],r)}if(n==="fury"){for(let s of[100,156])i([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,n==="jump"?512:256)}function zM(n,e,t,i=!1){let r=new In(e,t,64);return r.instanceMatrix.setUsage(Gt),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=i,r.visible=!1,n.add(r),r}function VM(n){let t=new Float32Array(1260),i=new Float32Array(1260),r=[],s=new Map,o=new ut;o.setAttribute("position",new ft(t,3)),o.setAttribute("color",new ft(i,3));let c=new ul(o,new ka({vertexColors:!0,transparent:!0,depthWrite:!1,blending:jn}));c.frustumCulled=!1,c.renderOrder=6,n.add(c);let a;return(l,u,f)=>{l!==a&&(a=l,r.length=0,s.clear());for(let p of l.list){let g=s.get(p.i)||[0,0],y=p.flash||0,x=p.hit||0;if(!l.test&&LM(p.s-u.s)<70&&(y>g[0]+.15||x>g[1]+.08)){let h=y>g[0]&&kM[p.event]||16747044;for(let M=0;M<42&&r.length<210;M++){let T=M%2?1:-1,m=Math.random;r.push({x:p.x+T*.92,y:p.y+.47+m()*.8,z:-p.s-.53,dx:T*(1+m()*10)+p.vx,dy:1+m()*9,dz:-p.v*(.32+m()*.81)+m()*6,life:.2+m()*.4,c:new Je(M%4?h:16776416)})}}s.set(p.i,[y,x])}let d=0;for(let p=0;p<r.length;p++){let g=r[p];if(g.life-=f,g.dy-=f*20,g.life<=0)continue;r[d]=g;let y=.006+.009*J2(1,g.life*5);g.x+=g.dx*f,g.y+=g.dy*f,g.z+=g.dz*f;let x=J2(1,g.life*5);t.set([g.x,g.y,g.z,g.x-g.dx*y,g.y-g.dy*y,g.z-g.dz*y],d*6),i.set([g.c.r*x*3,g.c.g*x*3,g.c.b*x*3,g.c.r*x*.1,g.c.g*x*.1,g.c.b*x*.1],d*6),d++}r.length=d,c.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function K2(n){let e={},t={},i=[],r=NM(),s=new qt(1,1),o=(h,M,T=!1)=>{let m=zM(n,h,M,T);return i.push(m),m};for(let h of["tires","barrel","wreck","jump",...Object.keys(ji)])e[h]=o(OM(h,r),r,!0);for(let h of["jump","danger",...Object.keys(ji)])t[h]=o(s,new Lt({map:BM(h),alphaTest:.37,side:Rt}));let c=Oh((h,M)=>{let T=h.createLinearGradient(0,0,M,0);for(let[v,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])T.addColorStop(v,"rgba(255,255,255,"+_+")");h.fillStyle=T,h.fillRect(0,0,M,M),h.globalCompositeOperation="destination-in";let m=h.createLinearGradient(0,0,0,M);m.addColorStop(0,"#fff0"),m.addColorStop(1,"#ffff"),h.fillStyle=m,h.fillRect(0,0,M,M)}),a=Oh((h,M)=>{let T=h.createRadialGradient(M/2,M/2,0,M/2,M/2,M/2);T.addColorStop(0,"#fff"),T.addColorStop(.39,"#ffffff6b"),T.addColorStop(.65,"#ffffff21"),T.addColorStop(1,"#ffffff00"),h.fillStyle=T,h.fillRect(0,0,M,M)});function l(h,M){return o(s,new Lt({map:h,transparent:!0,opacity:M,blending:jn,depthWrite:!1}))}let u=l(a,.85),f=l(c,.91),d=o(s,new Lt({map:a,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),p=new Ot,g=new Je,y=VM(n);function x(h,M,T,m,v,_=1,w=1,A=0,S=0,b){p.position.set(M,T,m),p.rotation.set(A,v,S,"YXZ"),p.scale.set(_,w,1),p.updateMatrix(),b!==void 0&&h.setColorAt(h.count,g.setHex(b)),h.setMatrixAt(h.count++,p.matrix)}return(h,M,T)=>{for(let m of i)m.count=0;if(y(h,M,T),!h.test){for(let m=M.cursor||0;m<Tt.length;m++){let{x:v,s:_,kind:w}=Tt[m],A=_-M.s;if(A>196)break;if(A<0||w==="barrel"&&h.spent.includes(m))continue;let S=De(v,_),b=-Math.atan(_i(_)),C=ji[w],P=-_,E=qs(b),R=xs(b),L=Math.atan(De(v-R*.5,_+E*.5)-De(v+R*.5,_-E*.5)),O=Math.atan(De(v+E*.5,_+R*.5)-De(v-E*.5,_-R*.5));x(e[w],v,S,P,b,1,1,L,O),x(d,v,S+.048,P,b,3.65,2.72,-Qi*.5+L,O);let G=Math.atan2(M.x-v,A+9),H=ke((A-30)/95,0,1),xe=ke(A/9,.035,1);if(C){let ne=1+.09*xs(h.t*6.3+m),he=2.61+H*1.16,ce=(1.44+H*1.5)*xe;x(f,v,S+1.05+3.6*xe,P,G,1.62*ne*xe,7.2*xe,0,0,C),x(u,v,S+he,P,G,ce*2.9*ne,ce*2.9*ne,0,0,C),x(t[w],v+.15*xs(G),S+he,P+.15*qs(G),G,ce,ce),x(u,v,S+.075,P,b,4.5,4,-Qi*.5+L,O,C),x(t[w],v+.654*xs(b),S+.547,P+.654*qs(b),b,.522,.522)}else{let ne=(.92+1.32*H)*xe;x(t.danger,v,S+1.98+H*.78,P,G,ne,ne)}}for(let[m,,v]of li){let _=m-v*.57;if(!(_<M.s-12||_>M.s+212))for(let w of[-1,1]){let A=gt(_)+w*(Xt(_)+.38),S=De(A,_),b=-Math.atan(_i(_-27))-.18*w;x(e.jump,A,S,-_,b),x(t.jump,A+.068*xs(b),S+2.82,-_+.068*qs(b),b,1.32,2.64)}}}for(let m of i)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0))}}var{sin:KA,cos:jA,hypot:QA,abs:eE,min:tE,max:nE}=Math,mc=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]];function GM(){let e=new Uint8Array(16384),t=2389,i=Float32Array.from(e,()=>(t=t*16807%2147483647)/2147483647),r=(c,a,l)=>i[(a&l)*128+(c&l)],s=(c,a,l)=>c+(a-c)*l*l*(3-2*l);for(let c=0;c<e.length;c++){let a=0;for(let l=0;l<5;l++){let u=16>>l,f=c%128/u,d=(c>>7)/u,p=f|0,g=d|0,y=128/u-1;a+=s(s(r(p,g,y),r(p+1,g,y),f-p),s(r(p,g+1,y),r(p+1,g+1,y),f-p),d-g)*(.51/2**l)}e[c]=255*a}let o=new Vn(e,128,128,Ha);return o.wrapS=o.wrapT=zn,o.magFilter=o.minFilter=en,o.needsUpdate=!0,o}function j2(){let t=new Si().copy(new qt(1,1)),i=new fn(new Float32Array(216),3),r=new fn(new Float32Array(288),4);t.setAttribute("centerPoint",i),t.setAttribute("info",r);let s=new Et({uniforms:{mist:{value:GM()},hood:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec3 centerPoint;
   attribute vec4 info;
   varying vec3 state;
   varying vec2 coord;
   uniform float hood;
   void main(){
    vec4 p=modelViewMatrix*vec4(centerPoint,1.);
    float t=info.y;
    state=vec3(t,info.z,info.w*smoothstep(.24,1.02,-p.z)*mix(1.,.9,hood));
    coord=uv-.5;
    p.xy+=position.xy*info.x;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   varying vec3 state;
   varying vec2 coord;
   uniform sampler2D mist;
   void main(){
    float age=state.x, a=state.y+age*1.15;
    vec2 u=mat2(cos(a),sin(a),-sin(a),cos(a))*coord;
    float n=texture2D(mist,u*.58+vec2(state.y,age*.26)).r;
    n+=.52*(texture2D(mist,u*1.36+vec2(.47*age,state.y*.39)).r-.5);
    float r=length(coord)+.30*(.5-n);
    float alpha=state.z*smoothstep(.0,.085,age)*(1.-smoothstep(.15,1.,age))*(1.-smoothstep(.05,.49,r));
    if(alpha<.004)discard;
    vec3 ink=mix(vec3(.017,.014,.012),vec3(.27,.235,.205),clamp(.18+.41*age+.78*(n-.5)-.55*state.z,0.,1.));
    gl_FragColor=vec4(ink,alpha);
    #include <colorspace_fragment>
   }`}),o=new ct(t,s);o.frustumCulled=!1,o.renderOrder=5,o.name="Atlas vent trails";let c=[0,0,0],a=null;function l(u,f,d){let p=a===null?1:Math.max(0,u.clock-a);a=u.clock,s.uniforms.hood.value=Number(d);let g=0;for(let y=0;y<3;y++){let[x,h]=mc[y],M=y-1,T=Math.min(1,Math.max(0,(u.damage[y]-5)/19));c[y]+=(T-c[y])*(1-Math.exp(-p*8));let m=c[y];if(!(m<.015))for(let v=0;v<24;v++){let _=(u.clock*1.38+8+v/24+y*.34)%1,w=v*4.43+y*2.4,A=Math.sin(15*_+w)*.045+Math.cos(_*6+w)*.18*_,S=_*(.55+Math.min(5.8,f.v*.114))*(.33+.67*Math.min(1,_*2.5)),b=M*(.48*S+.29*_)-f.steer*_*.6+A,C=_*(1.21+m*1.72+.28*Math.sin(w))+.065*Math.sin(w+_*9)*_;i.setXYZ(g,x+b,1.18+C,h+.018+S),r.setXYZW(g,.14+.11*m+_*(.6+1.2*m),_,w,(.15+.56*m)*Math.sqrt(m)),g++}}o.visible=!!g&&!f.out,t.instanceCount=g,i.needsUpdate=r.needsUpdate=!0}return{attach(u){a=null,c.fill(0),u.children[0].add(o)},detach(){o.removeFromParent()},update:l}}var Bh=z,{sin:Un,cos:Ys,PI:No}=Math,Q2=new Bh(0,1,0),br=n=>n<=0?0:n>=1?1:n*n*(3-2*n);function zh(n,e){let t=Math.abs(n),i=1.132+.049*(e+1.32)-.022*br((t-.25)/.31),r=br((.355-t)/.055)*br((e+1.2)/.062)*br((-.51-e)/.08);return i+(1.216-i)*r+.71*Math.max(0,e+.43)*br((.78-t)/.24)}function ex(){let n=new Vt;n.name="42";function e(I,le=.55,Me=.34){return new Mt({color:I,metalness:le,roughness:Me})}let t=e(15332351,.31,.22),i=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),c=e(1578772,.12,.78),a=e(12611900,.63,.28),l=e(466741,.39,.12),u=new Lt({color:5303551}),f=new Lt({color:16121855}),d=new Lt({color:16731672}),p=new Map;function g(I,le=0,Me=0,ee=0){let ue=new Vt;return ue.position.set(le,Me,ee),I.add(ue),ue}function y(I,le,Me,ee,ue,ve){let ye=new ct(le,Me);return ye.position.set(ee,ue,ve),I.add(ye),ye.castShadow=!Me.isMeshBasicMaterial,ye.receiveShadow=!0,ye}function x(I,le){return p.has(I)||p.set(I,le()),p.get(I)}function h(I,le,Me,ee,ue,ve,ye,be,Ve=0){let $e=Ve?x([ve,ye,be,Ve].join(),()=>new Vr(ve,ye,be,2,Ve)):x("cube",()=>new mn),B=y(I,$e,le,Me,ee,ue);return Ve||B.scale.set(ve,ye,be),B}function M(I,le,Me,ee,ue,ve,ye,be="y",Ve=16){let $e=y(I,x("tube"+Ve,()=>new Nr(1,1,1,Ve)),le,Me,ee,ue);return $e.scale.set(ve,ye,ve),be==="x"&&($e.rotation.z=No/2),be==="z"&&($e.rotation.x=No/2),$e}function T(I,le,Me,ee,ue,ve){let ye=y(I,x("sphere",()=>new gn(1,18,12)),le,Me,ee,ue);return ye.scale.setScalar(ve),ye}function m(I,le,Me){I.position.copy(le),I.scale.y=I.position.distanceTo(Me),I.quaternion.setFromUnitVectors(Q2,v.subVectors(Me,le).normalize())}let v=new Bh;function _(I,le,Me=t){let ee=g(I);return M(ee,s,0,.5,0,le*.65,1),M(ee,r,0,.42,0,le,.67),M(ee,Me,0,.36,0,le*1.08,.42),M(ee,a,0,.68,0,le*1.09,.065),ee}let w=g(n),A=g(w),S=g(A,0,.148,-.028);M(A,r,0,-.101,0,.077,.081),M(A,s,0,-.114,0,.083,.015),h(A,o,0,0,0,.202,.185,.161,.042),h(A,t,0,.009,-.027,.211,.153,.148,.035),h(A,r,0,-.061,-.099,.092,.021,.016,.005);for(let I=0;I<4;I++)h(A,I===3?i:u,-.029+.019*I,-.061,-.109,.011,.015,.003);h(A,r,0,.015,.081,.16,.14,.056,.012);for(let I=-2;I<=2;I++)h(A,s,0,.019+I*.018,.109,.113,.007,.013);for(let I of[-1,1])M(A,a,I*.076,.01,.084,.019,.143),M(A,o,I*.076,.054,.084,.022,.019),M(A,s,I*.112,.025,0,.039,.048,"x"),M(A,r,I*.14,.025,0,.035,.012,"x");M(A,r,0,.102,-.025,.058,.071),M(A,a,0,.105,-.025,.062,.016),h(S,r,0,.035,0,.291,.145,.143,.036),h(S,t,0,.059,.013,.31,.141,.142,.038),h(S,i,0,.108,-.041,.311,.026,.114,.012),h(S,r,0,.074,.083,.195,.052,.012,.005);for(let I=-3;I<=3;I++)h(S,I===-3?d:I===3?u:o,I*.023,.073,.09,.012,.026,.004);let b=[];for(let I of[-1,1]){let le=g(S,I*.073,.032,-.066);M(le,r,0,0,0,.072,.065,"z",32),M(le,s,0,0,-.028,.065,.018,"z",32),M(le,o,0,0,-.039,.059,.009,"z",32),M(le,l,0,0,-.044,.053,.009,"z",32);let Me=g(le,0,0,-.049);b.push(Me),M(Me,u,0,0,0,.034,.006,"z",32),M(Me,r,0,0,-.004,.026,.005,"z",32),M(Me,l,0,0,-.007,.018,.005,"z"),T(Me,f,-.011,.014,-.011,.008),T(Me,f,.007,-.004,-.011,.003),h(le,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=I*.089,M(S,o,I*.155,.038,.009,.042,.025,"x"),M(S,s,I*.17,.038,.009,.028,.013,"x"),M(S,r,I*.18,.038,.009,.012,.013,"x",6)}let C=g(A,-.095,.069,.108);M(C,s,0,.034,0,.018,.042);for(let I=0;I<6;I++)M(C,r,0,.061+I*.009,0,.013,.006);M(C,s,0,.202,0,.004,.222),M(C,r,0,.313,0,.012,.031);let P=new Lt({color:16729606}),E=T(C,P,0,.34,0,.019),R=T(C,new Lt({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),L=["101101111001001","111001111100111"];function O(I,le,Me,ee,ue){for(let ve=0;ve<2;ve++)for(let ye=0;ye<15;ye++)L[ve][ye]==="1"&&h(I,f,le-(ve*4+ye%3-3)*ue,Me+(2-Math.floor(ye/3))*ue,ee,ue*1.02,ue*1.02,.002)}h(A,i,0,.021,-.102,.113,.091,.012,.004),O(A,0,.021,-.11,.012),h(S,i,0,.114,-.1,.081,.049,.009,.004),O(S,0,.114,-.106,.008);let G=[];for(let I of[-1,1])for(let le of[-1,1]){let Me=g(w);Me.name="Grip "+I+" "+le,Me.rotation.y=-I*(le<0?.54:2.43),h(Me,c,0,.011,0,.083,.022,.103,.008),h(Me,t,0,.027,0,.08,.028,.091,.009);for(let ue of[-1,1])h(Me,s,.023*ue,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;T(Me,r,0,.049,0,.023);let ee=g(w);M(ee,o,0,0,0,.033,.054,"x"),M(ee,s,I*.028,0,0,.022,.013,"x"),M(ee,r,I*.037,0,0,.011,.006,"x",6),G.push({s:I,front:le,foot:Me,knee:ee,upper:_(w,.019,o),lower:_(w,.021)})}let H=.85;w.scale.setScalar(H);let xe=g(n),ne=e(1645342,.025,.76),he=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];y(xe,new mr(he.map(([I,le])=>new He(I,le)),48),ne,0,0,0);let ce=e(16777215,.02,.53),re=256,we=512,pe=new Uint8Array(re*we*4);for(let I=0;I<we;I++)for(let le=0;le<re;le++){let Me=le/re*No*2,ee=(I*re+le)*4,ue=Me*17+.74*Un(I*.021+2*Me)+.12*Ys(I*.013+6*Me),ve=9*Un(ue)+5*Un(ue*3+.38)+2*Un(ue*6)+4*Ys(Me*32+I*.014)+5*Ys(Me*87+I*.07);pe.set([196+ve,135+ve,72+ve,255],ee)}ce.map=new Vn(pe,re,we),ce.map.colorSpace=Dt,ce.map.magFilter=en,ce.map.minFilter=yp,ce.map.generateMipmaps=!0,ce.map.needsUpdate=!0;let X=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];y(xe,new mr(X.map(([I,le])=>new He(I,le)),32),ce,0,0,0).rotation.x=No/2;let W=[];for(let I of[-1,1]){let le=g(n),Me=g(n);M(Me,o,0,0,0,.032,.054,"x"),M(Me,a,I*.03,0,0,.024,.012,"x"),h(le,r,0,0,0,.069,.054,.061,.014);for(let ee=-1;ee<=1;ee++)h(le,s,-I*.014,.011,ee*.023,.056,.031,.019,.005),h(le,o,-I*.041,-.004,ee*.023,.018,.027,.019,.005);h(le,t,I*.029,0,0,.025,.05,.06,.009),h(le,i,0,.034,0,.069,.02,.073,.009);for(let ee=-1;ee<=1;ee++)h(le,t,-I*.024,.03,ee*.023,.033,.014,.019,.004),M(le,r,I*.031,.016,.021*ee,.006,.016,"x",8);h(le,u,I*.018,.045,0,.006,.003,.05),M(Me,i,I*.025,0,0,.034,.013,"x"),M(Me,s,I*.036,0,0,.017,.008,"x",8),W.push({hand:le,elbow:Me,s:I,upper:_(n,.022,o),fore:_(n,.024)})}let me=[];for(let I=0;I<18;I++){let le=h(n,I%3?i:f,0,0,0,.003,.025,.003);le.material=I%3?d:f,le.castShadow=!1,me.push(le)}let Se=new bo(16752949,0,.73,2);Se.position.set(.037,.075,-.36),n.add(Se);let Ce=new Bh,Re=new Bh;function ge(I,le,Me,ee,ue=0,ve){let{progress:ye=1,dx:be=0,dz:Ve=0}=ve||{},$e=Math.hypot(be,Ve),B=Math.max(2,Math.round($e/.176)),D=ye*B,ie=ee*br(ye*8)*br((1-ye)*8),V=Me?Un(I*15)*ee:Un(D*2*No)*ie,se=$e?ie*be/$e:0;w.visible=!Me,Me?(A.position.set(.014*V,.342-.044*le+.012*ee*Ys(I*30)+.003*Un(I*4),-.05*le),A.rotation.set(-.13*le-.08*ee,.12*V,.058*V)):(A.position.set(.019*V+.022*se,.215-.034*le-.018*ie+.006*ie*Ys(D*4*No)+.003*Un(I*4),-.035*le-.015*ie),A.rotation.set(-.36-.1*le-.1*ie,.09*V-.24*se,.078*V-.055*se),S.position.set(0,.123,-.067),S.rotation.set(.25-.14*le+.038*Un(I*5),.12*Un(I*3.4)-.26*se,-.06*V+.04*Un(I*3)));let $=I%1.4,Pe=$<.14||$>.24&&$<.35||ue>0;P.color.setHex(Pe?16736272:7673607),R.visible=Pe,E.scale.setScalar(Pe?.021:.017),ue&&(A.position.y+=.016*ue,A.rotation.z+=.115*Un(I*13)*ue,S.rotation.y+=.27*Ys(I*13)*ue),C.rotation.set(.86+.31*ie+.12*Un(I*17),0,.15*Un(I*12));for(let Ie of b)Ie.position.x=.009*Un(I*3.4),Ie.position.y=-.005-.006*le,Ie.scale.y=1-.92*Math.pow(Math.max(0,Ys(I*2.6)),170);for(let{s:Ie,front:Z,foot:te,knee:_e,upper:k,lower:q}of G){let N=(Ie*Z>0?.5:0)+(Z>0?.055:0),Q=Math.floor(D-N),U=(D-N-Q)/.415,J=Q<=0?0:Q>=B?1:br((Q+N-.29)/B),K=Q<0?0:Q>=B-1?1:br((Q+N+.71)/B),Y=(J+(K-J)*br(U)-br(ye))*n.scale.x,ae=Q>=0&&Q<B&&U<1?.081*Un(No*U)**2:0,j=.264*Ie+Y*be,de=.169*Z+Y*Ve,Ue=n.position,Fe=zh(Ue.x+j,Ue.z+de)-Ue.y;te.position.set(j/H,Fe/H+ae,de/H),te.rotation.x=Z*(.052+ae*3),Ce.set(.072*Ie,-.076,.05*Z).applyQuaternion(A.quaternion).add(A.position),_e.position.lerpVectors(Ce,te.position,.53),_e.position.x+=.132*Ie,_e.position.z+=.085*Z,_e.position.y+=.175+.42*ae-.022*le-.014*ie,m(k,Ce,_e.position),Re.copy(te.position),Re.y+=.049,m(q,_e.position,Re)}if(Me)xe.position.set(.038+.087*(1-le),.109+.286*(1-le)+.008*V+.17*ue,-.364+.089*(1-le)),xe.rotation.set(.96-1.04*le+.59*ue,.41,0,"YXZ");else{let Ie=1-le;xe.position.set(.038+.135*Ie,.109+(.201-.073*ie)*Ie+.008*V+.117*ue,-.364+.048*Ie),xe.rotation.set((.77-.28*ie)*Ie-.08+.54*ue,.41,0,"YXZ")}for(let{s:Ie,elbow:Z,hand:te,upper:_e,fore:k}of W){if(Ce.set(Ie*.126,.025,0).applyQuaternion(A.quaternion).add(A.position),Me||Ce.multiplyScalar(H),Ie===1)te.position.set(.013,0,.215).applyQuaternion(xe.quaternion).add(xe.position),te.quaternion.copy(xe.quaternion),Me?Z.position.set(.231,.239-.091*le,-.039+.024*V):Z.position.set(.215,.18-.039*le-.045*ie,-.051+.02*V);else if(Me)te.position.set(-.148,.058+.054*(1-le)+.023*V,-.241+.048*V),te.rotation.set(-.24+.09*V,.4,.76),Z.position.set(-.235,.216-.057*le,-.071+.025*V);else{let N=-.226+.076*ie,Q=n.position;te.position.set(-.12,.036+zh(Q.x+-.12,Q.z+N)-Q.y+.072*ie,N),te.rotation.set(-.08,.28,.15+.27*ie),Z.position.set(-.192,.149-.044*le,-.067+.018*V)}m(_e,Ce,Z.position),m(k,Z.position,te.position)}let Ee=Math.max(0,le*10-9);Se.intensity=.19*Ee;for(let Ie=0;Ie<me.length;Ie++){let Z=me[Ie],te=(I*7+.378*Ie)%1,_e=Ie*2.4;Z.visible=Ee>.005,Z.visible&&(v.set(Ys(_e),.5+Un(Ie*21)*.4,Un(_e)),Z.position.copy(v).multiplyScalar(te*.19).add(Ce.set(.038,.018-.049*te*te,-.365)),Z.quaternion.setFromUnitVectors(Q2,v.normalize()),Z.scale.set(.003,.028,.003).multiplyScalar(Ee*(1-te)))}}return ge(0,0,!1,0),{group:n,update:ge}}var{sin:b0,cos:tx,PI:nx}=Math,Vh=12764614,HM=7767960,S0=1053978,ix=2632238,WM=1394846,rx=n=>n>=24?4:n>=16?3:n>=8?2:n>0?1:0;function XM(){let n=new Mt({vertexColors:!0,metalness:.56,roughness:.33}),e=Wt(),t=Wt();e.box(S0,0,.003,0,.314,.015,.235);for(let o of[-1,1]){e.box(HM,o*.15,.014,0,.016,.014,.233),e.box(ix,0,.014,o*.111,.292,.014,.016),e.bar(13071679,.01,[o*.087,.014,-.097],[o*.087,.014,.097],10);for(let c=-1;c<=1;c++)e.box(Vh,o*.087,.018,c*.07,.025,.014,.01),e.box(3618102,o*.12,.014,c*.061,.021,.017,.044)}for(let o=-4;o<=4;o++)e.box(5985360,0,.014,o*.021,.134,.01,.009);e.bar(13520922,.007,[-.082,.021,-.064],[-.021,.021,.046]),e.bar(4265993,.005,[.084,.02,.081],[.043,.019,-.05]);let i=e.finish(n);t.put(new Vr(.304,.016,.225,1,.007),10794178,0,.031,0),t.box(S0,0,.04,0,.186,.002,.17);for(let o=-2;o<=2;o++)t.box(4016470,0,.046,o*.032,.174,.006,.027,.33),t.box(Vh,0,.05,o*.032-.012,.172,.003,.003);for(let o of[-1,1]){t.box(WM,o*.114,.04,0,.031,.003,.208);for(let c of[-.084,.084]){let a=o*.127;t.bar(ix,.014,[a,.04,c],[a,.043,c],12),t.bar(Vh,.009,[a,.043,c],[a,.05,c],6),t.bar(S0,.004,[a,.05,c],[a,.0505,c],6)}for(let c=-1;c<=1;c++)t.box(16687665,o*.114,.043,.018*c,.028,.002,.008,0,-.36*o)}let r=t.finish(n);r.castShadow=!0;let s=[r];for(let o of[.19,.52,1]){let c=r.clone();c.geometry=r.geometry.clone();let{position:a,color:l}=c.geometry.attributes;for(let u=0;u<a.count;u++){let f=a.getX(u),d=a.getZ(u),p=ke((f-d*.63-.015)/.19,0,1),g=ke((-.04-f-d*.37)/.12,0,1),y=1-o*(.22+.47*p+.2*g);a.setXYZ(u,f-o*.045*p,a.getY(u)+o*(.132*p-.016*g),d+.014*o*p),l.setXYZ(u,l.getX(u)*y,l.getY(u)*y*y,l.getZ(u)*y*y)}c.geometry.computeVertexNormals(),s.push(c)}return{skins:s,coreMesh:i}}function sx(n){let{skins:e,coreMesh:t}=XM(),i=[],r=new tn,s=new tn,o=new z,c=new z,a=new mn(.116,.006,.011),l=new pl(.193,.199,40).rotateX(-nx/2),u=new mn(.026,.011,.187),f=new mn(.056,.023,.103),d=new Mt({color:Vh,metalness:.65,roughness:.31});for(let h=0;h<3;h++)for(let M of[!1,!0]){let[T,m]=mc[h],v=h===0?-1:h===2?1:0,_=new Vt,w=e[0].clone();_.name=(M?"Tail guard ":"Hood armor ")+h,M?(_.position.set(v*.57,v?.816:.665,v?1.963:1.982),_.rotation.set(nx/2,v*.085,0,"YXZ"),_.scale.set(v?1.61:1.8,1.3,v?.79:.94)):(_.position.set(T,v?1.123:1.102,m),_.rotation.x=v?-.088:-.173);let A=new Lt({color:5701083}),S=new ct(a,A);S.position.set(0,.025,.111);let b=M?null:new ct(l,A);b&&(b.position.y=.088,_.add(b)),_.add(t.clone(),w,S);let C=[-1,1].map(E=>{let R=new ct(u,d);return R.position.set(.11*E,.032,0),R.rotation.y=.22*E,_.add(R),R});n.add(_);let P=[];for(let E=0;E<4;E++){let R=E?new ct(f,d):e[3].clone();R.visible=!1,R.scale.copy(_.scale),n.add(R),P.push({mesh:R,velocity:new z,origin:new z,born:-10})}i.push({i:h,rear:M,anchor:_,lid:w,led:S,halo:b,clamps:C,signal:A,debris:P,side:v||(M?1:-1),prior:null,change:-10,repair:!1})}function p(h,M,T,m){let{anchor:v,side:_,rear:w,debris:A}=h;for(let S=m?0:1;S<A.length;S++){let b=A[S];b.born=T,b.origin.copy(v.position).applyQuaternion(r).add(o),b.velocity.set(_*(w?1.74:3.14)*(1+.53*S),w?5.2+S*.84:8.5+S*.76,(w?5:3)+S*.7),b.velocity.applyQuaternion(r),b.velocity.x+=M.vx+b0(M.yaw)*M.v*.69,b.velocity.y+=M.vy,b.velocity.z-=tx(M.yaw)*M.v*.69}}function g(h,M){let T=h.clock;o.set(M.x,M.y,-M.s),r.setFromEuler(y.set(M.pitch,-M.yaw,M.roll,"YXZ")),s.copy(r).invert();for(let m of i){let{i:v,side:_,rear:w,anchor:A,lid:S,led:b,halo:C,signal:P,prior:E}=m,R=h.damage[v],L=rx(R);E!==null&&R!==E&&(m.change=T,m.repair=R<E,R>E&&rx(E)<L&&L>=2&&p(m,M,T,L===4)),m.prior=R;let O=T-m.change,G=ke(1-O/.21,0,1),H=L===3;if(S.visible=L!==4,S.visible){S.geometry=e[L].geometry;let he=H?(.064+.044*Math.min(1,M.v/40))*b0(T*32+v):0;S.rotation.z=_*(he+L*.014+G*.081*tx(O*52)),S.rotation.x=H?-.101+he:0,S.position.y=(H?.025:L*.003)+G*.018,S.scale.x=_}let xe=ke(1-(R-24)/(v===1?12:8),0,1);for(let he of m.clamps)he.visible=L===4&&xe>0,he.visible&&(he.scale.z=xe,he.position.z=.093*(1-xe),he.position.y=.032+G*.016);let ne=h.active&&h.panel===v;C&&(C.visible=ne,C.scale.setScalar(1+G*.075)),b.position.y=L===4?.025:.054,P.color.setHex(G>.4?m.repair?9109423:16775340:ne?16755481:L>1?16728085:L?16757832:5629183),L>1&&!ne&&P.color.multiplyScalar(.66+.34*b0(14*T));for(let he=0;he<m.debris.length;he++){let{mesh:ce,origin:re,velocity:we,born:pe}=m.debris[he],X=T-pe;if(ce.visible=X>=0&&X<1.72,!!ce.visible){if(c.copy(re).addScaledVector(we,X),c.y-=7.2*X*X,c.y<De(c.x,-c.z)){ce.visible=!1;continue}ce.position.copy(c).sub(o).applyQuaternion(s),ce.rotation.set(A.rotation.x+X*(10+3*he),_*X*5,X*_*(8+he))}}}}let y=new Pn;function x(){for(let h of i){h.prior=null,h.change=-10;for(let M of h.debris)M.mesh.visible=!1,M.born=-10}}return{reset:x,update:g}}function ox(){let n=new Vt,e=ex(),t=sx(n);n.name="Atlas repair deck",n.add(e.group);let i=[[-.13,-.34],...mc.map(([a,l])=>[a-.038,l+.36])],r=[];function s(a){let l=a.children[0],u=l.getObjectByName("Hood cradle"),f=l.getObjectByName("Siege launcher"),d=f?.parent;r=f?.children.filter(p=>p.material?.blending===jn)||[],u&&d&&(u.position.set(0,.434,.62),d.position.set(0,2.1,.62)),t.reset(),l.add(n),n.visible=!1}function o(a,l){if(n.visible=!l.out&&!l.reboot,e.group.visible=a.active&&!l.done,!n.visible||(t.update(a,l),!e.group.visible))return;let{panel:u,elapsed:f,travel:d,hit:p,from:g}=a,[y,x]=i[g+1],[h,M]=i[u+1],T=h-y,m=M-x,v=d*d*(3-2*d),_=y+T*v,w=x+m*v;e.group.position.set(_,zh(_,w),w),e.update(f,p,!1,d<1?1:0,0,{progress:d,dx:T,dz:m})}function c(a,l,u,f){for(let y of r)y.visible=!1;let d=ke((1.32-u)/.9,0,1),p=1-ke(f/.72,0,1),g=e.group.position.x*(.06+.94*d)+.1*(1-d);a.position.set(g,1.78+.04*p,-.25-.18*p),l.set(g,a.position.y-2.74+.64*p,a.position.z-10),n.localToWorld(a.position),n.localToWorld(l),a.fov=69+20*d+5*p}return{attach:s,detach(){n.removeFromParent(),r=[]},update:o,view:c}}var{min:qM,max:vc,abs:Bi,sin:cn,cos:Mr,PI:Hh}=Math,er=n=>(n=ke(n,0,1),n*n*(3-2*n)),gc=n=>()=>((n=Math.imul(1664525,n)+1013904223|0)>>>0)/4294967296;function YM(){let e=gc(45),t=new Uint8Array(512*512*4),i=Float32Array.from({length:1024},e);function r(o,c,a){o*=a/512,c*=a/512;let l=o|0,u=c|0,f=er(o-l),d=er(c-u),p=a-1,g=l&p,y=l+1&p,x=(u&p)*32,h=(u+1&p)*32;return(i[x+g]*(1-f)+i[x+y]*f)*(1-d)+(i[h+g]*(1-f)+i[h+y]*f)*d}for(let o=0;o<512;o++)for(let c=0;c<512;c++){let a=(o*512+c)*4,l=r(c,o,4),u=r(c,o,16),f=r(c,o,32),d=(o*22+c*4)*Hh*2/512+l*14+u*1.3+f*.62,p=(o*19+c*7)*Hh*2/512+l*11+u*2.2,g=d+.31*Mr(d)+.33*cn(p-d);t[a]=e()*255,t[a+1]=ke(125+cn(g)*83+Mr(2*g+.7)*25+cn(p)*27,0,255),t[a+2]=(l*.57+u*.31+f*.12)*255,t[a+3]=183}for(let o=0;o<3100;o++){let c=e()*512|0,a=e()*512|0,l=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<l*l&&(t[4*((a+u&511)*512+(c+f&511))+3]=f+u>.35*l?234:45+90*e())}let s=new Vn(t,512,512,fi);return s.wrapT=s.wrapS=zn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=en,s.minFilter=Hn,s.needsUpdate=!0,s}var $M=[.963,.963,1.036,.906,.897];function ZM(n){let e=1.42*cn(.039*n)+.47*cn(.102*n);return[-2.65+e+.84*cn(.061*n),2.65+e-.76*cn(.084*n),-6.02+1.82*cn(.026*n+.9)+.63*cn(.124*n+.21),6.13+1.78*cn(.043*n+2.45)+.74*Mr(.112*n),3.6*cn(.031*n+.17)+.56*Mr(.106*n)]}function JM(n){let{width:e,data:t}=n.image,i=new Uint8Array(e*e*4),r=e-1,s=(c,a,l,u)=>ke(128+(t[c+l]-t[a+l])*u,0,255);for(let c=0;c<e;c++)for(let a=0;a<e;a++){let l=4*(c*e+a),u=4*(c*e+(a-1&r)),f=4*(c*e+(a+1&r)),d=4*((c-1&r)*e+a),p=4*((c+1&r)*e+a);i[l]=s(f,u,1,1.43),i[l+1]=s(p,d,1,1.43),i[l+2]=s(f,u,3,.72),i[l+3]=s(p,d,3,.72)}let o=new Vn(i,e,e,fi);return o.wrapS=o.wrapT=zn,o.anisotropy=4,o.minFilter=Hn,o.magFilter=en,o.generateMipmaps=!0,o.needsUpdate=!0,o}function KM(n){let e=new Mt({roughness:.97,vertexColors:!0}),t={value:0},i=JM(n),r=new _o().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=kr,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:n},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:i},s.uniforms.photoReady=t,s.vertexShader=`
   attribute vec4 grooves;
   attribute float skid;
   varying vec4 vDrift,vGrooves;
   varying float vSkid;
  `+s.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vDrift=vec4(position.x,-position.z,uv);
   vGrooves=grooves;
   vSkid=skid;
  `),s.fragmentShader=`
   varying vec4 vDrift,vGrooves;
   varying float vSkid;
   uniform sampler2D driftAtlas,sandPhoto,driftSlopes;
   uniform float photoReady;
   // Each pair contributes a cut, an upturned edge and a signed distance
   // from the nearest tyre centre. Width varies with churn and speed.
   vec3 sandTrack(float d,float width,float wear,float widthAA){
    float off=abs(d)-width;
    float cut=1.-smoothstep(.083,.24+widthAA,abs(off));
    float lip=1.-smoothstep(.018,.14+widthAA,abs(abs(off)-.235));
    return vec3(cut*wear,lip*wear,off);
   }
  `+s.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=vDrift.xy;
   float q=vDrift.z;
   float viewDist=length(vViewPosition);
   float pix=fwidth(q);
   vec4 coarse=texture2D(driftAtlas,mat2(.013,-.004,.004,.013)*p);
   vec4 basin=texture2D(driftAtlas,mat2(.046,.021,-.021,.046)*p);
   // Wind streams curl along the hill flanks. Break up the source image
   // with two non-parallel, smoothly warped world-space projections.
   mat2 windDir=mat2(.82,.57,-.57,.82);
   vec2 warp=vec2(coarse.b-.5,basin.b-.5);
   vec2 wind=windDir*p*.116+warp*.157;
   vec4 rip=texture2D(driftAtlas,wind);
   vec4 grit=texture2D(driftAtlas,mat2(.36,.093,-.093,.36)*p);
   vec4 fineSand=texture2D(driftAtlas,mat2(.573,.713,-.713,.573)*p);
   vec4 slip=texture2D(driftAtlas,mat2(.037,.045,-.045,.037)*p+.126*warp);
   float erosion=smoothstep(.27,.67,slip.b+.13*(slip.g-.5)+.28*warp.y);
   float loose=basin.b-.5;
   float rough=grit.b-.5;
   float cloud=coarse.b-.5;
   float verge=abs(q)-vDrift.w+2.1*loose+2.2*cloud+1.1*(rip.b-.5)+.4*rough+1.32*(erosion-.5);
   float road=1.-smoothstep(-2.4,1.03,verge);
   float shoulder=1.-smoothstep(.03,2.,abs(verge+.26));
   // Cluster pebbles on shoulders and in small washouts.
   float rubble=smoothstep(.45,.72,rip.b+.43*rough+.43*loose);
   float gravel=clamp(.12+1.31*rubble+.62*shoulder,0.,1.);
   float gravelColor=gravel*(1.04*(rip.a-.717)+.86*(grit.a-.717));
   // Blend two non-parallel projections so a feature in the source does
   // not become a recognisable stamp (or a mirror seam) beside the road.
   vec2 photoUV=wind+warp*.036;
   vec3 sand1=texture2D(sandPhoto,photoUV).rgb;
   vec3 sand2=texture2D(sandPhoto,mat2(.217,-.083,.083,.217)*p+.12*warp).rgb;
   vec3 sandBlend=mix(sand1,sand2,.18+.52*erosion+.068*road);
   float sandDetail=photoReady*(dot(sandBlend,vec3(.28,.63,.09))-.705);
   vec2 gradPhoto=vec2(texture2D(sandPhoto,photoUV+vec2(.0016,0.)).g,
                       texture2D(sandPhoto,photoUV+vec2(0.,.0016)).g)-sand1.gg;
   vec4 braid=texture2D(driftAtlas,vec2(q*.54+basin.b*.12,p.y*.049));
   vec4 scour=texture2D(driftAtlas,vec2((q-.41*vSkid)*1.46+rough*.037,p.y*.135));
   float threads=braid.b-.5;
   float broken=scour.b-.5;
   float lane=q+rough*.071+.043*(rip.b-.5)+.072*threads+.031*broken;
   float aa=min(pix*.65,.27);
   vec3 a=sandTrack(lane-vGrooves.x,.963,.88+loose*.29+threads*.44,aa);
   vec3 b=sandTrack(lane-vGrooves.y,.963,.86-cloud*.32+threads*.52,aa);
   vec3 c=sandTrack(lane-vGrooves.z,1.036,.57+.57*cloud+.61*threads,aa);
   vec3 d=sandTrack(lane-vGrooves.w,.906,.58-.61*loose+.55*threads,aa);
   vec3 e=sandTrack(lane-vSkid,.897,.48+.66*loose-.56*cloud,aa);
   vec2 pair=max(max(a.xy,b.xy),max(c.xy,d.xy));
   vec2 print=max(pair,e.xy)*road*(1.-smoothstep(.11,.43,pix));
   // Wind fills old indentations first. Exposed lips stay crisp where
   // the surface has been freshly disturbed.
   float scuff=smoothstep(.22,.69,.49+.6*cloud+.44*loose+1.17*broken+.46*rough);
   print*=.68+.32*scuff;
   float cut=print.x;
   float lip=print.y*(1.-cut*.66);
   // Filter the chevrons according to the projected footprint, to avoid
   // aliasing from the chase camera as the surface recedes.
   float axis=min(min(abs(a.z),abs(b.z)),min(min(abs(c.z),abs(d.z)),abs(e.z)));
   float treadPhase=p.y*6.7+axis*4.9+threads*.22;
   float shoe=smoothstep(.004,.019,abs(axis-.103));
   float tread=(smoothstep(.05,.32,abs(fract(treadPhase)-.5))-.63)
               *cut*shoe*(1.-smoothstep(.16,.56,fwidth(treadPhase)));
   float furrow=road*(.46*threads+.39*broken+.08*(braid.r-.5));
   float gust=smoothstep(.13,.69,basin.b+.52*cloud+.25*(rip.b-.5));
   float rippleFade=1.-smoothstep(.046,.163,length(fwidth(p)));
   float windAmount=(.13+.83*gust)*(.72+.38*erosion)*(1.-road*.94);
   float dunes=(rip.g-.5)*windAmount*rippleFade;
   float banks=(slip.g-.5)*(.34+.66*erosion)*(1.-road*.91);
   vec4 windSlope=texture2D(driftSlopes,wind)-vec4(.502);
   vec2 gravelSlope=texture2D(driftSlopes,mat2(.36,.093,-.093,.36)*p).ba-.502;
   vec2 driftSlope=(windSlope.rg*windAmount*.91+windSlope.ba*.44*gravel
                   +gradPhoto*photoReady*1.95)*windDir+gravelSlope*.27*gravel;
   float mineral=.17*(fineSand.r-.5)+.142*(grit.r-.5)+.073*(rip.r-.5);
   float silt=mix(.75,1.,smoothstep(.18,.64,sandBlend.g))*photoReady;
   float albedo=1.+(2.35-.64*cut)*sandDetail+.19*dunes+.135*banks+.14*rough+.27*loose+.28*cloud+mineral;
   albedo-=.36*(photoReady-silt)+.051*shoulder*erosion;
   albedo+=furrow+.207*lip-.291*cut+.31*tread+gravelColor;
   vec3 compacted=mix(vec3(1.),vec3(.75,.712,.662),road);
   float dust=smoothstep(.17,.82,coarse.b+.59*loose);
   vec3 mineralTint=mix(vec3(.94,.889,.799),vec3(1.011,1.051,1.085),dust);
   diffuseColor.rgb*=compacted*mineralTint*clamp(albedo,.17,1.68);
   // Heights in metres. Layer broad corrugations, ridges and wind-carved
   // crests, retaining fine sand and gravel relief only under the camera.
   float relief=.043*banks+.036*road*(.52*threads+.22*broken)-.046*cut+.022*lip+.006*tread;
   relief+=.006*rough+.008*(rip.b-.5);
   relief*=1.-smoothstep(44.,105.,viewDist);
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   // Surface gradient from the projected tangents, in view space. Works
   // on slopes and in banked turns without a separate tangent attribute.
   vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
   vec3 rx=cross(sy,normal),ry=cross(normal,sx);
   float det=dot(sx,rx);
   vec3 grad=(dFdx(relief)*rx+dFdy(relief)*ry)*sign(det);
   normal=normalize(max(.00000001,abs(det))*normal-grad);
   float sunward=dot(normal,mat3(viewMatrix)*vec3(.692,.478,-.544));
   float slopeFade=(.31+.69*smoothstep(.02,.39,sunward))*(1.-smoothstep(21.,67.,viewDist));
   vec3 slopeView=mat3(viewMatrix)*vec3(driftSlope.x,0.,-driftSlope.y)*slopeFade;
   normal=normalize(normal-(slopeView-dot(normal,slopeView)*normal));
  `)},e}function ax(){let n=[],e=[],t=[],i=new Map;function r(l,u,f,d,p=1){let g=n.length/3,y=i.get(d);return y||(y=new Je(d),i.set(d,y)),n.push(l,u,f),e.push(y.r*p,y.g*p,y.b*p),g}function s(l,u,f,d){t.push(l,u,f,l,f,d)}function o(l,u,f,d,p,g=1,y=1){s(r(...l,p,g),r(...u,p,g),r(...f,p,y),r(...d,p,y))}function c(l,u,f,d,p,g,y){let x=l-d/2,h=l+d/2,M=f-g/2,T=f+g/2,m=u+p;o([x,u,T],[h,u,T],[h,m,T],[x,m,T],y,.77),o([h,u,T],[h,u,M],[h,m,M],[h,m,T],y,.77),o([h,u,M],[x,u,M],[x,m,M],[h,m,M],y,.77),o([x,u,M],[x,u,T],[x,m,T],[x,m,M],y,.77),o([x,m,T],[h,m,T],[h,m,M],[x,m,M],y)}function a(l){let u=new ut;u.setAttribute("position",new rt(n,3)),u.setAttribute("color",new rt(e,3)),u.setIndex(t),u.computeVertexNormals();let f=new ct(u,l);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:c,finish:a,tri:(l,u,f)=>t.push(l,u,f)}}var Yr=[0];for(let n=1;n<=40;n++)Yr.push(n*.3);for(let n=1;n<=7;n++)Yr.push(12+n*6/7);for(let n=1;n<=72;n++)Yr.push(18+n*1.75);for(let n=1;n<=31;n++)Yr.push(144+n*2.4);for(let n=1;n<=6;n++)Yr.push(218.4+n*3.6);for(let n=1;n<=12;n++)Yr.push(240+8*2**n);Yr.unshift(...Yr.slice(1).reverse().map(n=>-n));function*jM(n,e,t){let i=Yr.length,r=e/2,s=new ut,o=i*(r+1),c=new Float32Array(o*3),a=new Float32Array(o*2),l=new Float32Array(o*4),u=new Float32Array(o),f=new Float32Array(o*3),d=new Uint16Array(r*(i-1)*6),p=0;for(let x=0;x<=r;x++){x%10===0&&(yield);let h=n+x*2,M=gt(h),T=Xt(h),m=lr(h),v=ZM(h),_=h<500?46:1e3*Math.round(h/1e3),w=Bi(h-_)<2.5&&_<=Qt;for(let A=0;A<i;A++){let S=Yr[A],b=Bi(S),C=M+S,P=De(C,h);if(b<T){let L=0;for(let O=0;O<5;O++){let G=Bi(Bi(S-v[O])-$M[O]);L=vc(L,er(1-G/.48)*(O<2?1:.66))}P-=.019*L*er(T-b)}let E=x*i+A;for(let L=0;L<4;L++)l[E*4+L]=v[L];u[E]=v[4],c[3*E]=C,c[3*E+1]=P,c[3*E+2]=-h,a[2*E]=S,a[2*E+1]=T;let R=.962+(1-er((b-156)/84))*(.052*Mr(C*.19+h*.1)+.079*cn(P*.32+C*.04));if(b>16&&b<178&&m<.95){let L=0;for(let O of[7,17,29]){let G=C+O*.786,H=h+O*.618,xe=De(G,H)-P;L=vc(L,er((xe/O-.411)/.215))}R*=1-.44*L*er((b-16)/12)*er((178-b)/60)}if(w){let L=Bi(C-gt(_))-Xt(_)-1.38;R*=1-.64*er(1-Math.hypot(L*.57,(h-_)*.48))}if(f[3*E]=(.887-.076*m)*R,f[3*E+1]=(.484+.226*m)*R,f[3*E+2]=(.219+.328*m)*R,x&&A){let L=E-i-1,O=E-i,G=E-1,H=!1;if(b>13&&b<240){let xe=c[L*3+1]+P,ne=c[O*3+1]+c[G*3+1];if(Bi(xe-ne)>.01){let he=2*De((C+c[L*3])*.5,h-1);H=Bi(xe-he)>Bi(ne-he)}}H?(d[p++]=L,d[p++]=O,d[p++]=G,d[p++]=O,d[p++]=E,d[p++]=G):(d[p++]=L,d[p++]=O,d[p++]=E,d[p++]=L,d[p++]=E,d[p++]=G)}}}yield,s.setAttribute("position",new ft(c,3)),s.setAttribute("uv",new ft(a,2)),s.setAttribute("color",new ft(f,3)),s.setAttribute("grooves",new ft(l,4)),s.setAttribute("skid",new ft(u,1)),s.setIndex(new ft(d,1)),s.computeVertexNormals();for(let x of[0,r]){let h=n+x*2;for(let M=0;M<i;M++){let T=x*i+M,m=c[T*3],v=De(m-.65,h)-De(m+.65,h),_=De(m,h+.65)-De(m,h-.65),w=1/Math.hypot(v,1.3,_);s.attributes.normal.setXYZ(T,w*v,w*1.3,w*_)}}let g=s.attributes.normal.array;for(let x=0;x<g.length;x+=3){let h=.69*g[x]+.48*g[x+1]-.54*g[x+2],M=er((.43-h)/.48);f[x]*=1-.42*M,f[x+1]*=1-.43*M,f[x+2]*=1-.21*M}let y=new ct(s,t);return y.receiveShadow=!0,y}function QM(n){let e=new ml({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:n},t.vertexShader=`varying vec3 vButte;
`+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vButte=position;
   float horizon=smoothstep(370.,512.,distance(cameraPosition.xz,(modelMatrix*vec4(position,1.)).xz));
   transformed.y-=(position.y+48.)*horizon;
  `),t.fragmentShader=`varying vec3 vButte;uniform sampler2D scree;
`+t.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float rFace=vButte.x*.57+vButte.z*.83;
   // Cross-bedded sandstone. Horizontal beds split by deep vertical faults.
   float rDistFine=length(vViewPosition);
   vec2 coords=vec2(rFace,vButte.y);
   float exposed=1.-smoothstep(135.,380.,rDistFine);
   float erosion=texture2D(scree,coords*.029).b;
   vec4 flake=texture2D(scree,vec2(rFace*.232,vButte.y*.47));
   float rAlt=vButte.y+.78*sin(rFace*.051)+.22*cos(rFace*.29)+.71*(erosion-.5);
   vec4 cracks=texture2D(scree,vec2(rFace*.112,rAlt*.008));
   vec4 layers=texture2D(scree,vec2(rFace*.012,rAlt*.094+.046*cracks.b));
   vec4 grit=texture2D(scree,vec2(rFace*.164,rAlt*.148));
   float ao=.48+.54*smoothstep(.23,.65,cracks.b)+.31*(grit.b-.5);
   ao*=.64+.56*layers.b+.16*grit.r;
   vec4 bed=texture2D(scree,vec2(rFace*.023,rAlt*.34+.09*grit.b));
   float fissure=smoothstep(.22,.465,cracks.b+.27*(grit.b-.5));
   float ledges=smoothstep(.239,.56,bed.b+.24*(flake.b-.5));
   float stoneHeight=.36*ledges+.91*fissure+.24*grit.b+.26*flake.b;
   ao*=mix(1.,(.43+.67*ledges)*(.63+.53*fissure)+.56*(flake.b-.5),exposed);
   diffuseColor.rgb*=mix(vec3(.83,.735,.647),vec3(1.1,1.067,1.016),layers.b)*max(.12,ao);
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
   vec3 rx=cross(sy,normal),ry=cross(normal,sx);
   float det=dot(sx,rx);
   vec3 grad=(dFdx(stoneHeight)*rx+dFdy(stoneHeight)*ry)*sign(det);
   normal=normalize(max(.00000001,abs(det))*normal-grad*.67*exposed);
  `).replace("#include <fog_fragment>",`
   float rDist=length(vViewPosition);
   float rHaze=clamp(.075+.87*smoothstep(85.,530.,rDist)+.19*(1.-smoothstep(6.,46.,vButte.y)),.085,.96);
   vec3 hazeColor=mix(vec3(.72,.469,.306),vec3(.516,.375,.308),smoothstep(9.,43.,vButte.y));
   gl_FragColor.rgb=mix(gl_FragColor.rgb,hazeColor,rHaze);
  `)},e}function e4(n,e,t,i,r,s){let c=e()*6,a=[],l=.32+.54*e(),u=.83+.68*e(),f=e()*.42;for(let h=0;h<34;h++){let M=c+2*Hh*(h+.34*e())/34,T=e()**4,m=.93+.078*cn(5*M)+.058*Mr(7*M)+e()*.1-.17*T,v=.012*cn(M*3)+.03*e()-.08*T-f*er((.46+cn(M))*.9);a.push([Mr(M)*m,cn(M)*m*u,v,.91+.15*e()-.51*T])}let d=.43+.19*e(),p=gc(t*713+i*831|0),g=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[d-.11,.9,10703669],[d-.05,.8,8404528],[d,.81,11757121],[d+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],y;for(let h=0;h<g.length;h++){let[M,T,m]=g[h],v=[],_=h>=2&&h<=6?p:e;for(let w=0;w<34;w++){let[A,S,b,C]=a[w],P=T*(1+vc(0,M)*(l-.66))*(.96+.08*_())*s,E=r*(M+vc(0,M)**2*b)+.34*(p()-.5);v.push(n.pt(t+A*P,E,i+S*P,m,C*(.84+p()*.32)))}if(h)for(let w=0;w<34;w++){let A=(w+1)%34;n.quad(y[A],y[w],v[w],v[A])}y=v}let x=n.pt(t,r*(.998-f*.2),i,13074515);for(let h=0;h<34;h++)n.tri(y[h],x,y[(h+1)%34])}function cx(n,e,t,i,r,s,o){let a=e()*6,l=s*(.5+e()*.78),u=n.pt(t,i+l,r,o),f;for(let d=0;d<5;d++){let p=a+d*2*Hh/5,g=s*(.69+e()*.52),y=Mr(p)*g,x=cn(p)*g,h=n.pt(t+y,i-.31*s,r+x,o,.39);d||(f=h),n.pt(t+.61*y,i+l*(.56+.43*e()),r+.61*x,o,.97+e()*.23)}for(let d=0;d<5;d++){let p=f+d*2,g=f+(d+1)%5*2;n.quad(g,p,p+1,g+1),n.tri(g+1,p+1,u)}}function t4(n,e,t,i,r,s){for(let o=0;o<16;o++){let c=o*2.4,a=s*(.3+.76*e()),l=s*(.05+.84*e()),u=s*(.035+e()*.07),f=Mr(c)*l,d=cn(c)*l,p=o%3?12162891:8943681;n.tri(n.pt(t+f*.16-u,i-.09,r+d*.16,p,.3),n.pt(t+f*.16+u,i-.09,r+d*.16+u,p,.42),n.pt(t+f+.18*a,i+a,r+d,p,1.55))}}var Sr=1384744,xc=16774104,qr=16733964,Gh=6709849;function n4(n,e,t){let i=gt(e)+t*(Xt(e)+.3),r=De(i,e),s=-e,o=(_i(e+16)-_i(e-16))/32;if(n.post(i,r-.61,s,.092,1.67,.084,xc),n.post(i,r+.79,s,.118,.31,.103,qr),n.post(i,r+.68,s,.111,.11,.105,Sr),Bi(o)>.0052&&Math.sign(o)===-t){n.post(i,r+.82,s,.084,1.14,.08,Gh);let c=Math.atan(_i(e-16))+.22*t,a=(l,u,f=0)=>[i+l*Mr(c)-f*cn(c),r+u,s+l*cn(c)+f*Mr(c)];n.panel(a(-1.25,1.02),a(1.25,1.02),a(1.25,2.4),a(-1.25,2.4),xc),n.panel(a(-1.19,1.08,.012),a(1.19,1.08,.012),a(1.19,2.34,.012),a(-1.19,2.34,.012),Sr);for(let l of[-.52,.52]){let u=l+t*.49,f=l+t*.06;n.panel(a(u,1.17,.023),a(f,1.17,.023),a(f-t*.57,1.71,.023),a(u-t*.57,1.71,.023),16763941),n.panel(a(u-t*.57,1.71,.023),a(f-t*.57,1.71,.023),a(f,2.25,.023),a(u,2.25,.023),16763941)}}else if(e%60===0){n.post(i,r+.75,s,.056,3.52,.056,Sr);let c=(u,f)=>{let d=ke((u-3.52)*1.42,0,1),p=ke((u-1.21)/3,0,1);return[i+t*(f?.85-d*d*.8:.018),r+u,s+.11*cn(4*p+e)*f]},a=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],l=[Sr,xc,Sr,qr,xc,qr,qr,qr,qr,qr];for(let u=1;u<a.length;u++){let f=a[u-1],d=a[u];n.panel(c(f,0),c(f,1),c(d,1),c(d,0),l[u-1])}}}function i4(n,e,t){let i=gt(e),r=De(i,e),s=Xt(e)+1.38,o=vc(r,De(i-s,e),De(i+s,e))+7.35,c=-e;for(let l of[-1,1]){let u=i+l*s,f=De(u,e)-.13;n.post(u,f-.94,c,1.04,o-f+2.32,.81,Sr),n.post(u,f-.94,c,1.39,1.19,1.19,Sr),n.post(u,f-.94,c,1.13,1.38,.86,Gh),n.post(u,f+.44,c,1.11,.84,.85,qr);for(let d=0;d<3;d++){let p=f+1.54+d*.66;n.panel([u-.51,p,c+.41],[u+.51,p+.41,c+.41],[u+.51,p+.72,c+.41],[u-.51,p+.31,c+.41],xc)}for(let d of[-1,1])n.post(u+d*.507,f,c+.394,.072,o-f+1.28,.068,10263968);for(let d of[-1,1]){let p=u+l*d*1.39;n.post(p,De(p,e)-.7,c,.056,o-De(p,e)+3.4,.056,Gh),n.post(p,De(p,e)-.7,c,.161,.884,.161,Sr),n.panel([p,o+1.41,c],[p+l*1.53,o+1.16,c-.43],[p+l*1.53,o+2.11,c-.43],[p,o+2.7,c],d>0?qr:Sr)}}n.post(i,o,c,2*s+1.05,1.91,1.04,Sr),n.post(i,o-.11,c,2*s+1.05,.12,1.04,qr),n.post(i,o+1.9,c,2*s+1.05,.08,1.04,Gh),n.post(i,o-.17,c,2*s+.25,.07,.77,Sr);for(let l of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&n.post(i+l*(s-u*.36),o+.05+f*.36,c+.546,.36,.36,.04,xc);if(!t.has(e)){let l=document.createElement("canvas");l.width=1024,l.height=128;let u=l.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===Qt?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let f=new Dn(l);f.colorSpace=Dt,f.anisotropy=4,t.set(e,new Lt({map:f}))}let a=new ct(new qt(qM(13.5,2*s-5.3),1.69),t.get(e));return a.position.set(i,o+.945,c+.556),a}function M0(n,e,t,i){let r=9+i()*7,s=3.6+i()*1.4,o=4+Math.floor(i()*5),c=7554607,a=7826526,l=12688498,u=Math.floor(i()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],d;for(let p=0;p<=o;p++){let g=e+p*s,y=Xt(g)+r+.48*cn(p*.87),x=gt(g)+t*y,h=-g,M=De(x,g),T=p===u||p===o,m=.92-.36*i()-(T?.83:0),v=t*(.21*i()+(T?.57:0)),_=f.map(([w,A])=>[x+v*A-t*(w+.08),M+m+A,h+.18*A]);if(T||(n.post(x,M-.81,h,.143,m+1.23,.171,c),n.post(x,M+m+.306,h,.167,.095,.197,l),n.post(x-t*.134,M+m-.034,h,.142,.068,.072,2696997)),p&&p!==u+1){let w=i()>.5;for(let A=1;A<_.length;A++){let S=A===9||A===4?c:w&&A>5?l:a;n.panel(d[A-1],_[A-1],_[A],d[A],S,.64+.31*i(),.75+.33*i())}}d=_}}function r4(n){let e=new Mt({vertexColors:!0,roughness:.92,side:Rt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:n},t.vertexShader=`varying vec3 vSurface;
`+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vSurface=position;
  `),t.fragmentShader=`varying vec3 vSurface;uniform sampler2D wearAtlas;
`+t.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 local=vec2(vSurface.x*.76+vSurface.z*.63,vSurface.y-.12*vSurface.z);
   vec4 corrosion=texture2D(wearAtlas,local*vec2(.42,.13));
   vec4 grit=texture2D(wearAtlas,local*vec2(2.9,2.38));
   float gritAmount=.64*corrosion.b+.28*grit.b+.08*grit.r;
   float metal=1.-smoothstep(.017,.115,abs(diffuseColor.r-diffuseColor.g));
   float rust=smoothstep(.58,.71,gritAmount)*metal;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.055,.016),rust*.82);
   diffuseColor.rgb*=.47+.93*gritAmount+.11*grit.r;
  `)},e}function*s4(n,e,t,i,r){let s=ax(),o=gc(38708+n),c=!1,a=ax(),l=gc(n+9476),u=gc(8517+n),f=[],d=lr(n),p=n<2e3||n>5900&&n<8100,g=gc(11689+n*23);n>=0&&n<Qt&&d<.65&&(n===0?(M0(a,19,1,g),M0(a,74,-1,g)):g()<(p?.67:.32)&&M0(a,n+7+g()*67,g()>.5?1:-1,g));for(let y of[-1,1]){for(let x=0;x<e;x+=12){let h=n+x;h>=0&&h<=Qt&&Bi(h-46)>4&&Bi(h-1e3*Math.round(h/1e3))>3&&n4(a,h,y)}if(yield,d<.5&&o()<(p?.81:.24)){let x=n+o()*e,h=gt(x)+y*(p?164+o()*51:184+o()*65),M=p?41+o()*44:22+o()*26,T=p?2+Math.floor(o()*3):2;for(let m=0;m<T;m++){let v=h+y*o()*25,_=-x+o()*90-45,w=m===0?34+o()*19:14+o()*19;e4(s,o,v,_,M*(1-m*.17)+o()*3,w),c=!0}}for(let x=0;x<48;x++){x%16===0&&(yield);let h=n+l()*e,M=Xt(h)+.78+l()**2*19,T=gt(h)+M*y,m=.11+l()**2*(M<Xt(h)+4?.29:.76);if(x%3===0&&d<.8){let v=2+l()*3;for(let _=0;_<v;_++){let w=T+l()-.5,A=h+l()-.5;t4(a,l,w,De(w,A)-.045,-A,.15+l()*.77)}}else if(d<.5||l()>.57){let v=1+l()*2.3;for(let _=0;_<v;_++){let w=T+l()-.5,A=h+l()-.5;cx(a,l,w,De(w,A)-m*.21,-A,m,l()>.42?10049332:12748883),m*=.47}}}}if(d<.7)for(let y=0;y<28;y++){y===14&&(yield);let x=n+u()*e,h=(u()>.5?-1:1)*(Xt(x)-1.73+u()*5.26),M=.047+u()**2*.102,T=5+u()*12;for(let m=0;m<T;m++){let v=x+(u()-.5)*4.3,_=gt(v)+h+u()+u()-1,w=M*(.21+.81*u()**2);cx(a,u,_,De(_,v)-w*.34,-v,w,u()>.41?9133888:11501914)}}for(let y=Math.ceil(n/1e3)*1e3;y<n+e;y+=1e3)y>=0&&y<=Qt&&f.push(i4(a,y===0?46:y,i));if(yield,c){let y=s.finish(r);y.castShadow=y.receiveShadow=!1,f.push(y),yield}return f.push(a.finish(t)),f}function lx(n){let e=YM(),t=KM(e),i=QM(e),r=r4(e),s=120,o=new Map,c=new Map,a=new Map;function*l(u){let f=u*s,d=yield*jM(f,s,t),p=yield*s4(f,s,r,c,i);return[d,...p]}return(u,f=gt(u))=>{let d=Math.floor(u/s);for(let[y,x]of o)if(y<d-1||y>d+5){for(let h of x)n.remove(h),h.geometry.dispose();o.delete(y)}for(let y of a.keys())(y<d-1||y>d+5)&&a.delete(y);for(let y=d-1;y<=d+5;y++)if(!o.has(y)){a.has(y)||a.set(y,l(y));let x=a.get(y),h=x.next();if(y<=d+2)for(;!h.done;)h=x.next();if(h.done&&(o.set(y,h.value),n.add(...h.value),a.delete(y)),y>d+2)break}let p=f-gt(u),g=Math.sign(p)*vc(0,Bi(p)-20)*er((Bi(p)-20)/20);for(let y of o.values())for(let x of y)x.material===i&&(x.position.x=g)}}var{min:Vl,max:o4,abs:T0,sin:Wh,cos:a4,hypot:c4,random:Ti}=Math;function l4(){let e=new Uint8Array(262144),t=new Float32Array(256*256),i=42,r=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(a,l){let u=Math.floor(a),f=Math.floor(l),d=a-u,p=l-f;d=d*d*(3-2*d),p=p*p*(3-2*p);let g=u&255,y=u+1&255,x=(f&255)*256,h=(f+1&255)*256;return(s[x+g]*(1-d)+s[x+y]*d)*(1-p)+(s[h+g]*(1-d)+s[h+y]*d)*p}for(let a=0;a<256;a++)for(let l=0;l<256;l++){let u=(l-128)/128,f=(a-128)/128,d=0,p=.77,g=2*u+o(u*3,f*3)*.62,y=2*f+o(f*3,u*3)*.62;for(let M=0;M<6;M++){d+=p*(o(g+23,y+16)-.5),p*=.57;let T=g;g=g*1.61-y*1.23,y=T*1.23+y*1.61}let x=u*u+f*f,h=o4(0,1-x);t[a*256+l]=ke((h+d*.92-.19)*h*1.16,0,1)}for(let a=1;a<255;a++)for(let l=1;l<255;l++){let u=a*256+l,f=u*4;e[f]=ke(128+(t[u-1]-t[u+1])*860,0,255),e[f+1]=ke(128+(t[u-256]-t[u+256])*860,0,255),e[f+2]=r()*255,e[f+3]=t[u]*255}let c=new Vn(e,256,256);return c.magFilter=en,c.minFilter=Hn,c.generateMipmaps=!0,c.needsUpdate=!0,c}function ux(n,e,t){let i=t?9e3:1900,r=t?new ut:new Si,s=t?ft:fn,o=new s(new Float32Array(i*4),4).setUsage(Gt),c=new s(new Float32Array(i*4),4).setUsage(Gt),a=new s(new Float32Array(i*4),4).setUsage(Gt);r.setAttribute("spawn",o),r.setAttribute("launch",c),r.setAttribute("state",a),t?(r.setAttribute("position",new ft(new Float32Array(i*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new rt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let l=new Et({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
   attribute vec4 spawn,launch,state;
   uniform vec3 sun,pace;
   uniform float clock,px;
   varying vec4 pigment;
   varying vec2 uvP,illum;
   void main(){
    float age=clock-spawn.w,life=age/launch.w;
    if(age<0.||life>=1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    float r=state.x;
    vec3 p=spawn.xyz;
    float dense=state.w;
    ${t?`
    p+=launch.xyz*age;p.y-=4.905*age*age;
    vec4 mv=viewMatrix*vec4(p,1.);
    // Project the ballistic velocity relative to the chase camera. Short
    // streaks fan out naturally under perspective, even driving straight.
    vec3 vel=mat3(viewMatrix)*(launch.xyz-pace-vec3(0.,9.81*age,0.));
    float scale=px/max(.25,-mv.z);
    vec2 travel=(vel.xy+mv.xy*vel.z/max(.25,-mv.z))*vec2(1.,-1.);
    float size=scale*state.y;
    float smear=min(size*2.25,length(travel)*scale*.0024);
    gl_PointSize=clamp(size+smear,1.,18.);
    uvP=normalize(travel+vec2(.0001));
    illum=vec2(max(1.,gl_PointSize/max(1.1,size)),r);
    float a=(1.-life*life)*smoothstep(.12,1.15,size)*smoothstep(1.6,4.6,-mv.z);
    float glint=smoothstep(.85,.99,r)*(.6+.4*cos(age*61.+r*110.));
    vec3 tint=mix(vec3(.13,.047,.013),vec3(.95,.58,.28),r*r);
    pigment=vec4(tint+vec3(.87,.59,.42)*glint,a*state.z);
    `:`
    // Light fines rapidly shed their forward speed. Ejected clumps retain
    // more momentum and return to the road on a low parabolic trajectory.
    float drift=(1.-exp(-age*3.6))*.278;
    p+=launch.xyz*mix(drift,age*.84,dense);
    p.y+=mix(age*(.74+r*.74),-4.905*age*age,dense);
    p.x+=age*age*(.38+.46*r)*(1.-dense);
    vec4 mv=viewMatrix*vec4(p,1.);
    float w=state.y+age*mix(3.24,1.63,dense);
    vec2 shape=position.xy*vec2(1.06,.75+r*.34);
    mv.xy+=w*shape;
    float th=6.283*r+age*(r-.5)*2.22;
    float s=sin(th),c=cos(th);
    mat2 spin=mat2(c,s,-s,c);
    uvP=spin*position.xy+.5;
    vec3 light=mat3(viewMatrix)*sun;
    illum=spin*light.xy;
    float glow=pow(max(0.,dot(normalize(p-cameraPosition),sun)),4.);
    float fade=smoothstep(1.2,5.15,-mv.z)*(1.-smoothstep(90.,166.,-mv.z));
    float rise=smoothstep(.0,.36,life);
    vec3 dark=vec3(.226,.096,.033);
    vec3 amber=vec3(.765,.413,.177);
    vec3 pale=vec3(.99,.705,.436);
    vec3 base=mix(mix(amber,pale,.27+.62*rise),mix(dark,amber,r),dense);
    float shade=.85+.25*r+.18*glow+.12*shape.y;
    float a=state.z*fade*(1.-life)*(1.-life*.64);
    pigment=vec4(base*shade,a);
    `}
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`
   varying vec4 pigment;
   varying vec2 uvP,illum;
   uniform sampler2D cloud;
   void main(){
   ${t?`
    vec2 q=gl_PointCoord-.5;
    vec2 local=vec2(dot(q,uvP),dot(q,vec2(-uvP.y,uvP.x))*illum.x);
    float d=length(local)+abs(local.x+local.y)*.14;
    if(d>.55)discard;
    float shade=1.-q.y*.81+q.x*.54;
    gl_FragColor=vec4(pigment.rgb*shade,pigment.a*(1.-smoothstep(.34,.55,d)));
   `:`
    vec4 field=texture2D(cloud,uvP);
    float alpha=field.a*pigment.a;
    if(alpha<.004)discard;
    vec2 norm=field.rg-.502;
    float lit=1.+dot(illum,norm)*.69+(field.b-.5)*.09;
    gl_FragColor=vec4(pigment.rgb*lit,alpha);
   `}
   #include <colorspace_fragment>
   }`}),u=t?new os(r,l):new ct(r,l);u.frustumCulled=!1,u.renderOrder=t?5:4,n.add(u);let f=0,d=0;return{add(p,g,y,x,h,M,T,m,v,_,w){let A=f++%i;o.setXYZW(A,p,g,-y,e.clock.value-w),c.setXYZW(A,x,h,M,T),a.setXYZW(A,t?Ti()**.68:Ti(),m,v,_),d++},update(){if(!d)return;let p=Vl(i,f);t?r.setDrawRange(0,p):r.instanceCount=p;for(let g of[o,c,a])g.needsUpdate=!0;d=0},clear(){f=d=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function u4(n,e){let i=new ut,r=new Uint16Array(2200*6),s=new ft(new Float32Array(2200*12),3).setUsage(Gt),o=new ft(new Float32Array(2200*16),4).setUsage(Gt);for(let d=0;d<2200;d++){let p=d*4;r.set([p,p+1,p+2,p+2,p+1,p+3],d*6)}i.setIndex(new ft(r,1)),i.setAttribute("position",s),i.setAttribute("info",o),i.setDrawRange(0,0);let c=new Et({transparent:!0,uniforms:e,depthWrite:!1,side:Rt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
    void main(){
     vec4 mv=viewMatrix*vec4(position,1.);
     stamp=vec3(info.xy,(1.-smoothstep(2.,4.,clock-info.z))*info.w*(1.-smoothstep(56.,114.,-mv.z)));
     gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`varying vec3 stamp;
   void main(){
    float u=stamp.x,v=stamp.y,t=abs(u);
    float ripple=sin(v*17.+u*5.)*.028+sin(v*51.)*.017;
    float edge=t+ripple;
    float cut=1.-smoothstep(.39,.66,edge);
    float rib=1.-smoothstep(.04,.24,abs(edge-.68));
    float tread=abs(fract(v*6.4+t*.33+step(0.,u)*.32)-.5);
    float bite=(1.-smoothstep(.11,.28,tread))*(1.-smoothstep(.12,.66,fwidth(v)*6.4));
    float shade=cut*(.2+.15*bite)+.12*rib;
    vec3 tint=mix(vec3(.123,.057,.026),vec3(1.,.76,.49),step(0.,u)*rib);
    gl_FragColor=vec4(tint,shade*stamp.z);
    #include <colorspace_fragment>
   }`});c.forceSinglePass=!0;let a=new ct(i,c);a.frustumCulled=!1,a.renderOrder=1,n.add(a);let l=0,u=!1;function f(d,p,g,y){let x=p.x+g*.302*p.cy,h=p.s-g*.302*p.sy;s.setXYZ(d,x,De(x,h)+.023,-h),o.setXYZW(d,g,p.travel,e.clock.value,y)}return{add(d,p,g){let y=l++%2200*4;f(y,d,-1,g),f(y+1,d,1,g),f(y+2,p,-1,g),f(y+3,p,1,g),u=!0},update(){u&&(i.setDrawRange(0,Vl(l,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){l=0,i.setDrawRange(0,0)}}}function fx(n){let e={cloud:{value:l4()},clock:{value:0},px:{value:720},pace:{value:new z},sun:{value:new z(42,29,-33).normalize()}},t=ux(n,e,!1),i=ux(n,e,!0),r=u4(n,e),s=[],o=[],c=[],a=null;function l(){s.length=o.length=c.length=0,e.clock.value=0,t.clear(),i.clear(),r.clear()}function u(f,d,p,g,y=f.i===0){if(d<=0)return;let x=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let h=Wh(f.yaw),M=a4(f.yaw),T=f.model===1||f.model===3?1.37:1.327;y&&e.pace.value.set(f.vx,f.vy,-f.v*M);let m=ke((T0(f.x-gt(f.s))-Xt(f.s)+2)/4,0,1),v=ke((f.vx-f.v*h)/6,-1,1),_=ke(T0(v)+T0(f.steer)*.42,0,1.35),A=ke(f.v/46,0,1.19)*(.86+m*.64+f.boost*.33+_*.44)*(1-lr(f.s)*.66);for(let S=0;S<4;S++){let b=g?.[S],C=f.i*4+S,P=b?.d??(S<2?-1:1),E=b?.z??(S%2?T:-T),R=E>0,L=b?.contact,O=L?.x??f.x+P*.93*M-E*h,G=L?.s??f.s-E*M-P*.93*h,H=L?.y??De(O,G),xe=L?.load??1;if((L?L.gap>.052||xe<=0:f.y-E*Wh(f.pitch)+P*.93*Wh(f.roll)-H>.237)||f.v<1.6&&!x){s[C]=null;continue}let he=s[C],ce=he?c4(G-he.s,O-he.x):0;(ce>9||he&&G<he.s)&&(he=null);let re=he?he.travel+ce:0,we=(x||!he&&(f.land>.135||xe>1.48))&&e.clock.value-(c[C]??-1)>.16;we&&(c[C]=e.clock.value);let pe=s[C]={x:O,s:G,sy:h,cy:M,travel:re,y:H},X=ke(.42+.58*xe+.21*P*v,.33,1.38);he&&ce>.002&&r.add(he,pe,(R?.84:.34)*(.78+m*.29+_*.21)*X);let W=(he?ce:Vl(f.v*d,.6))*X,me=Vl(1.65,(R?1:.56)*A*X),Se=Math.floor(Ti()+W*(y?7.6:p?2.9:1.17)*(R?1:.42)+(we?y?18:p?9:4:0)),Ce=p?Math.floor(Ti()+W*(y?68:7)*(R?1:.24)*(1+_*.33)+(we?y?138:39:0)):0;for(let Re=0;Re<Se+Ce;Re++){let ge=Re>=Se,I=ge||Ti()<(y?.71:R?.52:.37),le=he&&!we?Ti():0,Me=(Ti()-.5)*.36,ee=O+(he?(he.x-O)*le:0)+Me*M,ue=G+(he?(he.s-G)*le:0)-Me*h,ve=H+(he?(he.y-H)*le:0),ye=Ti(),be=(we?1.85:.5+me)*(.32+.68*ye),Ve=I?(.17+.38*ye)*f.v:0,$e=(P*(R?3.2:3.85)+(Ti()-.5)*4.2+v*2.9)*be,B=(R?Ti()*6:Ti()*4-6)*be-Ve,D=$e*M-B*h,ie=$e*h+B*M,V=(ge?5.14:I?4.2:3.25)*be+Ve*Wh(f.pitch),se=ge?.23+.39*ye:I?.29+.31*ye:1.28+Ti()*.84,$=ge?.007+.025*Ti()**3:(I?.62:1.27)*(.64+Ti()*.66)*(we?1.38:1),Pe=ge?.91:(I?.81:y?.263:.323)*Vl(1.2,me+.14)*(p?1:1.18);(ge?i:t).add(ee,ve+.095,ue,D,V,ie,se,$,Pe,+I,(we?0:le-1)*d)}}}return{emit:u,clear:l,update(f,d){a||(a=n.children.find(p=>p.isDirectionalLight)),a&&e.sun.value.subVectors(a.position,a.target.position).normalize(),e.clock.value+=f,e.px.value=d,t.update(),i.update(),r.update()}}}var{PI:w0,sin:$s,cos:Gl,abs:yc,random:f4,max:$r,min:Oo}=Math,hx=z;function h4(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let i=new Dn(t);return i.colorSpace=Dt,i}function d4(n){let e=new _o().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let c=o.createRadialGradient(660,176,1,660,176,58);c.addColorStop(0,"#fffdea"),c.addColorStop(.17,"#fff4d6cd"),c.addColorStop(1,"#fff4d600"),o.fillStyle=c,o.fillRect(600,116,120,120);let a=o.createLinearGradient(0,251,0,407);a.addColorStop(0,"#e2b184"),a.addColorStop(1,"#ae7855"),o.fillStyle=a,o.fillRect(0,252,1024,260);let l=new Dn(s);l.mapping=Oa,l.colorSpace=Dt,n.environmentIntensity=.24,n.environment=l});e.colorSpace=Dt,e.wrapS=kr;let t=new Et({side:Gn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
 void main(){
  vec3 d=normalize(direction);
  float az=atan(d.x,-d.z);
  vec2 uv=vec2(.5+az/3.141593,.151+asin(clamp(d.y,-1.,1.))*.94);
  vec3 sky=texture2D(photo,uv).rgb;
  sky=mix(sky,vec3(.052,.135,.215),smoothstep(.79,1.4,uv.y));
  sky=mix(vec3(.98,.61,.34),sky,smoothstep(-.085,.016,d.y));
  float rad=length(d-normalize(vec3(42.,29.,-33.)));
  sky+=vec3(1.,.77,.45)*(.077/(rad+.037)+.85*(1.-smoothstep(.012,.015,rad)));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
 }`}),i=new ct(new gn(1120,44,28),t);return i.renderOrder=-10,i.frustumCulled=!1,n.add(i),i}function p4(n){let e=new vo(1,1,Br),t=new qi(1,1,{depthTexture:e,samples:0,colorSpace:Dt}),i=new Pa,r=new So(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new He},focal:{value:0},motion:{value:0},seed:{value:0}},o=new Et({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
 uniform vec2 px;
 uniform float focal;
 // Eye distance in metres, matching the chase camera's near and far planes.
 float eye(vec2 p){return 210./(1500.-1499.86*texture2D(depthMap,p).r);}
 float coverage(float h,float rad){
  return smoothstep(.035,.42,h/rad)*(1.-smoothstep(.63,1.42,abs(h)/rad));
 }
 float cavity(vec2 offset,float z,float radius){
  float a=z-eye(coord+offset), b=z-eye(coord-offset);
  // A flat incline gives equal and opposite offsets. Only concavities collect shade.
  float ca=coverage(a,radius), cb=coverage(b,radius);
  return (ca+cb)*mix(smoothstep(0.,radius*.25,a+b),.55,smoothstep(radius,radius*2.,max(abs(a),abs(b))));
 }
 void main(){
  vec2 d=coord-vec2(.5,.56);
  float r=dot(d,d);
  vec2 v=d*(motion*smoothstep(.065,.32,r)*smoothstep(.12,.58,1.-coord.y));
  vec3 c=texture2D(frame,coord).rgb;
  float z=eye(coord);
  if(z<44.){
   float rad=clamp(z*.034,.12,.8);
   vec2 q=px*clamp(focal*rad/z,2.,64.);
   float occ=cavity(q*vec2(.23,.03),z,rad)+cavity(q*vec2(-.04,.29),z,rad)
     +cavity(q*vec2(.34,.32),z,rad)+cavity(q*vec2(-.40,.38),z,rad)
     +cavity(q*vec2(.16,.74),z,rad)+cavity(q*vec2(-.81,.16),z,rad);
   c*=1.-min(.46,.088*occ)*(1.-smoothstep(19.,44.,z));
  }
  if(length(v)>.0002){
   c=(c*2.+texture2D(frame,coord-v*.25).rgb+texture2D(frame,coord-v*.5).rgb+
     texture2D(frame,coord-v*.75).rgb+texture2D(frame,coord-v).rgb)/6.;
  }else if(z<120.){
   vec3 center=texture2D(frame,coord).rgb;
   vec3 lo=(texture2D(frame,coord+vec2(px.x,0.)).rgb+texture2D(frame,coord-vec2(px.x,0.)).rgb+
     texture2D(frame,coord+vec2(0.,px.y)).rgb+texture2D(frame,coord-vec2(0.,px.y)).rgb)*.25;
   vec3 limit=.11*c+.001;
   c+=clamp((center-lo)*.35,-limit,limit);
  }
  float lum=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,vec3(lum),.034);
  c*=mix(vec3(.90,.967,1.035),vec3(1.04,1.023,.994),smoothstep(.01,.48,lum));
  c=c*(1.033-r*.34)+vec3(.001,.003,.005)*(1.-smoothstep(.0,.16,lum));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy+seed,vec2(.06711,.005837))));
  gl_FragColor.rgb+=(noise-.5)*.008;
 }`});return i.add(new ct(new qt(2,2),o)),(c,a,l,u)=>{let{width:f,height:d}=n.domElement,p=f*d>36e5?0:Oo(2,n.capabilities?.maxSamples||0);t.samples!==p&&(t.dispose(),t.samples=p),t.setSize(f,d),s.px.value.set(1/f,1/d),s.focal.value=.5*d*a.projectionMatrix.elements[5],s.motion.value=l,s.seed.value=u%13,n.setRenderTarget(t),n.render(c,a),n.setRenderTarget(null),n.render(i,r)}}function m4(n,e,t=null){let i=new Pa,r=new Bn(63,1,.14,1500),s=d4(i),o=lx(i),c=K2(i),a=fx(i),l=Z2(i);i.fog=new al(16766629,.00345);let u=new vl(16771271,3.2);i.add(u,u.target,new xl(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=yl,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,n.replaceChildren(e.domElement);let f=h4(64,R=>{let L=R.createRadialGradient(32,32,1,32,32,32);L.addColorStop(0,"#fff"),L.addColorStop(.55,"#ffffffb0"),L.addColorStop(1,"#ffffff00"),R.fillStyle=L,R.fillRect(0,0,64,64)}),d=new In(new qt(1,1).rotateX(-w0/2),new Lt({map:f,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),p=new Ot;d.frustumCulled=!1,d.instanceMatrix.setUsage(Gt),d.renderOrder=-1,i.add(d);let g=p4(e),y=$2(i),x=[],h=0,M=0,T=0,m=0,v=1,_=!1,w=0,A,S;function b(R,L=0,O=!1){v=1,m=0,w=0,O!==_&&(_=O,u.shadow.mapSize.setScalar(Oo(e.capabilities.maxTextureSize,O?4096:2048)),u.shadow.map?.dispose(),u.shadow.map=null),A?.detach(),S?.detach();for(let G of x)i.remove(G.group,G.shade),G.shade.geometry.dispose(),G.shade.material.dispose(),G.dispose?.();y.reset(),a.clear(),T=M=h=0,x=R.list.map(G=>{let H=O2(G.model,G.i===L,G.i===L?G.shockColor:null,R.series||0,!!t&&G.i===L);return H.shade=new ct(new qt(3.8,5.85,5,8).rotateX(-w0/2),new Lt({color:4661526,map:f,depthWrite:!1,transparent:!0})),i.add(H.group,H.shade),H}),R.service&&(A??=ox(),A.attach(x[L].group),S??=j2(),S.attach(x[L].group))}let C=new hx,P=new hx;function E(R,L,O,G,H=null){let xe=innerWidth,ne=innerHeight,he=Oo(3840/xe,2160/ne,(e.capabilities.maxTextureSize||4096)/$r(xe,ne)),ce=_||H?.capture?he:Oo($r(1,devicePixelRatio),he)*v;(e.domElement.width!==Math.floor(xe*ce)||e.domElement.height!==Math.floor(ne*ce))&&e.setDrawingBufferSize(xe,ne,ce),o(L.s,L.x),t||c(R,L,O),l(R,L,O);let re=L.y,we=L.s,pe=L.x;u.position.set(pe+42,re+29,-we-33),u.target.position.set(pe,re,-we),R.service&&(A.update(R.service,L),S.update(R.service,L,!H&&G===0&&R.service.active)),y.step(R,L,x,O),d.count=0;for(let Re of R.list){let ge=x[Re.i];if(ge.group.visible=ge.shade.visible=!Re.out&&yc(Re.s-we)<290&&yc(Re.x-pe)<290&&(!Re.done||Re===L),Re.reboot||Re.out){ge.group.visible=ge.shade.visible=!1,y.tumble(Re,ge,O);continue}if(!ge.group.visible)continue;ge.update(Re,O,R.t);let I=De(Re.x,Re.s),le=ge.shade.geometry.attributes.position,Me=$s(Re.yaw),ee=Gl(Re.yaw);for(let ue=0;ue<le.count;ue++){let ve=le.getX(ue),ye=le.getZ(ue);le.setY(ue,De(Re.x+ve*ee-ye*Me,Re.s-ve*Me-ye*ee)-I)}if(le.needsUpdate=!0,ge.shade.position.set(Re.x,I+.048,-Re.s),ge.shade.rotation.y=-Re.yaw,ge.shade.material.opacity=.73/(1+$r(0,Re.y-I)*2.5),yc(Re.s-we)<50)for(let ue of ge.tires){let ve=ue.contact;if(!ve||ve.gap>.22)continue;let ye=Math.sqrt(1-ve.gap/.22)*(.86+.14*Oo(ve.load,1.6));p.position.set(ve.x,ve.y+.035,-ve.s);let be=Math.atan2(De(ve.x,ve.s+.38)-De(ve.x,ve.s-.38),.76),Ve=Math.atan2(De(ve.x+.27,ve.s)-De(ve.x-.27,ve.s),.54);p.rotation.set(be,-Re.yaw-(ue.z<0?Re.steer*.37:0),Ve,"XZY"),p.scale.set(.69*ye,1,.91*ye),p.updateMatrix(),d.setMatrixAt(d.count++,p.matrix)}yc(Re.s-we)<130&&yc(Re.x-pe)<130&&a.emit(Re,O,yc(Re.s-we)<24,ge.tires,Re===L)}d.instanceMatrix.needsUpdate=!0,a.update(O,ne*ce*.89);let X=1-Math.exp(-O*7);T+=(L.yaw*.78+Math.atan2(L.vx,Math.max(L.v,4))*.13-T)*X;let W=ke((L.v-10)/55,0,1);h+=(L.boost-h)*X;let me=G===1?13.1:G===4?7.35+.49*W+.4*h:10.36+.48*W+.29*h,Se=G===1?6.07:G===4?2.83+.25*W:3.98+.32*W,Ce=.091*y.shake+.049*L.hit+.034*L.land;if(H){let Re=H.angle-L.yaw,ge=H.dist*Math.cos(H.elev),I=pe+ge*$s(Re),le=we-ge*Gl(Re);r.position.set(I,$r(re+1.05+H.dist*$s(H.elev),De(I,le)+.22),-le),C.set(pe,re+1.03,-we)}else if(G===2)r.position.set(pe+8.93,re+1.33,-we+3.2+2.8*$s(R.t*1.12)),r.position.y=$r(r.position.y,De(r.position.x,-r.position.z)+.32),C.set(pe,re+1.03,-we+.55);else if(G===3){let Re=ke(R.t/5.8,0,1),ge=12+$s(w0*Re)*4;r.position.set(pe-ge,$r(De(pe-ge,we+18-35*Re)+1.5,re+1.45),-we-18+35*Re),C.set(pe,re+1.02,-we-.47)}else{let Re=pe-me*$s(T),ge=we-me*Gl(T),I=$r(re+Se+.16*h,De(Re,ge)+1.34);for(let Me=2;Me<6;Me++){let ee=Me/6,ue=De(pe+ee*(Re-pe),we+ee*(ge-we));I=$r(I,re+1+(ue+.48-re-1)/ee)}r.position.set(Re,I,-ge);let le=De(pe+$s(T)*14,we+14*Gl(T))-De(pe,we);M+=(ke(le*.52,-1.12,1.07)-M)*X,C.set(pe+$s(T)*11,re+1.28+M-$r(0,I-re-Se-.16*h)*11/me,-we-11*Gl(T))}H||y.follow(L,r,C),H||(r.position.y+=Ce*(f4()-.5)*4),r.fov=H?34:G===3?23:G===2?40:(G===1?64:G===4?54:58)+W*8.5+h*5.5,!H&&G===0&&R.service?.active&&!L.out&&!L.done&&!L.reboot&&A.view(r,C,xe/ne,R.service.elapsed),t&&(r.aspect=xe/ne,t.view(r,C,x[0].group,O)),r.aspect=xe/ne,r.updateProjectionMatrix(),r.lookAt(C),!H&&!t&&r.rotateZ(-L.steer*.022),s.position.copy(r.position),y.update(O,r),H||v>.72?g(i,r,H||G===2||G===3?0:W*W*.009+h*.024,R.t):e.render(i,r),!_&&!H&&O>.001&&(m=m*.95+Oo(.08,O)*.05,w++,w>42&&m>.031&&v>.53&&(v=$r(.53,v*.84),w=0,m=.019),w>220&&m<.018&&v<1&&(v=Oo(1,v/.84),w=0,m=.021))}return{quality:!0,reset:b,replay(){T=M=h=0,y.reset(),a.clear()},draw:E,project(R){return P.set(R.x,R.y+3,-R.s).project(r),P.z<1&&P.z>0?[(P.x+1)*innerWidth/2,(1-P.y)*innerHeight/2]:null}}}function dx(n){let e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!1,alpha:!1});return t?m4(n,new Sh({canvas:e,context:t,antialias:!1,alpha:!1})):null}var Zs=n=>Math.floor(Math.max(n,0)/60)+":"+(Math.max(n,0)%60).toFixed(2).padStart(5,"0"),A0=[];for(let n=60;n<Qt-35;n+=4){let e=Math.atan(_i(n+44))-Math.atan(_i(n-44));if(Math.abs(e)<.27)continue;let t=A0.at(-1);t&&n-t.s<96&&Math.sign(t.bend)===Math.sign(e)?Math.abs(e)>Math.abs(t.bend)&&Object.assign(t,{s:n,bend:e}):A0.push({s:n,bend:e})}function px(n,e,t,i,r,s,o,c,a,l=!1){let u=un(i.model),f=ir(i),d=f===3,p=u==="rocket"?"ROCKET":u==="heavy"?"HEAVY":"TWIN",g=Math.min(2,devicePixelRatio),y=innerWidth,x=innerHeight;(n.width!==Math.round(y*g)||n.height!==Math.round(x*g))&&(n.width=Math.round(y*g),n.height=Math.round(x*g));let h=n.getContext("2d");h.setTransform(g,0,0,g,0,0),h.clearRect(0,0,y,x);let M=Math.min(y/1200,x/680,1.65),T=y/M,m=x/M,v="#ff721d",_="#fff4dc",w="#06131ce5",A="#43e2ee",S="#ff4331";h.scale(M,M);let b=(R,L,O,G,H=w)=>{h.fillStyle=H,h.fillRect(R,L,O,G)},C=(R,L,O,G=18,H=_,xe="left",ne="Head",he=1/0)=>{h.fillStyle=H,h.font=G+"px "+ne,h.textAlign=xe,h.textBaseline="middle",Number.isFinite(he)?h.fillText(R,L,O,he):h.fillText(R,L,O)};h.save();let P=h.createLinearGradient(0,0,0,m);if(P.addColorStop(0,"#00102391"),P.addColorStop(.22,"#00000000"),P.addColorStop(.72,"#00000000"),P.addColorStop(1,"#080e18bd"),b(0,0,T,m,P),i.hit>.05){let R=h.createRadialGradient(T/2,m/2,m*.31,T/2,m/2,T*.52);R.addColorStop(0,"#ff430000"),R.addColorStop(1,"rgba(255,40,0,"+i.hit*1.8+")"),b(0,0,T,m,R)}if(t.test)b(32,28,278,85),b(32,28,5,85,v),C("SAND TEST",52,56,30),C(["CHASE CAMERA","WIDE CAMERA","SIDE CAMERA","TELEPHOTO"][s],52,91,14,v,"left","Body"),C(r?"0.35\xD7":"1.0\xD7",285,57,23,A,"right"),b(32,116,278,32),C((ci[i.suspension]||ci[0]).name.toUpperCase()+"  /  SUSPENSION",52,132,16,A),b(32,151,278,32),C((a?a.name("fire").toUpperCase():"SPACE")+"   HOLD TO FIRE     /     "+(i.ammo?p+(u==="rocket"?" READY":" MG "+f+"  "+i.ammo+" RDS"):"RELOAD"),52,167,15,v,"left","Body"),b(32,m-105,637,73),C(a?[["cam","CAMERA"],["slow","SLOW"],["reset","REPLAY"],["hud","HUD"],["pause","EXIT"]].map(([R,L])=>a.name(R).toUpperCase()+" "+L).join("    "):"C   CAMERA      T   SLOW MOTION      R   REPLAY      H   HUD      P   PHOTO      ESC   EXIT",50,m-78,17),C("AUTO DRIVE     /     "+(i.land>.22?"IMPACT":i.air>.12?"AIRBORNE     "+Math.max(0,i.y-De(i.x,i.s)).toFixed(1)+" M":"ON SAND"),50,m-50,13,v,"left","Body");else{let R=Oc(t.list),L=R.indexOf(i)+1,O=t.royale,G=O?R.filter(ee=>!ee.out).length:t.list.length,H=O&&G>1?R[G-1]:null,xe=H===i&&t.t>0&&!i.out,ne=[],he=t.t<.7||s===2?[]:R.filter(ee=>ee!==i&&!ee.out&&!ee.done&&!ee.reboot&&ee.s>i.s+2&&ee.s<i.s+65),ce=ee=>Math.hypot(ee.x-i.x,ee.s-i.s);he.sort((ee,ue)=>ce(ee)-ce(ue));for(let ee of he){if(ne.length>=3)break;let ue=e.project(ee);if(!ue)continue;let ve=ue[0]/M,ye=ue[1]/M;ye<138||ye>m-127||ve<54||ve>T-54||ve<285&&ye<201||ve>T-232&&ye<340||Math.abs(ve-T/2)<192&&ye<Math.max(205,m*.23+48)||ve<305&&ye>m-244||ne.some(be=>Math.abs(be.x-ve)<102&&Math.abs(be.y-ye)<31)||(ne.push({x:ve,y:ye}),h.globalAlpha=ke(1.5-(ee.s-i.s)/50,.32,1),ee.i===i.target&&i.shot>.012&&i.ammo&&(b(ve-54,ye-24,3,25,v),b(ve+51,ye-24,3,25,v)),b(ve-48,ye-24,96,22,"#09131bcc"),C(ee.name,ve,ye-13,13,ee.bot?_:A,"center","Body",88),b(ve-48,ye-2,96*ee.hp/100,3,ee.bot?v:A))}if(h.globalAlpha=1,b(32,28,201,70),b(32,28,5,70,xe?S:v),C(L,92,64,46,_,"right"),C("/ "+(i.out?t.list.length:G),101,70,24,"#bfc5c2"),C("PLACE",101,46,12,v,"left","Body"),C("KOs",183,46,12,v,"left","Body"),C(i.kos,187,71,26),O){let ee=Math.max(0,Math.ceil(t.nextCut-R[0].s)),ue=ee<=180,ve=xe?S:ue?"#ffd761":v,ye=T/2-160;b(ye,28,320,70),b(ye,63,320,4,"#39454a"),b(ye,63,320*ke(1-ee/1e3,0,1),4,ve),C(H?"LAST DROPS IN":"ROYALE OVER",ye+15,46,19,_),H&&C(ee+" M",ye+305,46,24,ue||xe?ve:_,"right");let be=t.lastCut,Ve=Ad[Ed(i.s)].toUpperCase()+"   /   "+(i.s/1e3).toFixed(2)+" KM",$e=_;t.t<=0?Ve="ONE LIFE   /   LAST DRIVER WINS":xe?(b(ye,67,320,31,"#a5291a"),Ve="LAST PLACE   /   PASS "+R[G-2].name.toUpperCase()):H&&L===G-1&&ue?($e="#ffd761",Ve="HOLD POSITION   /   "+Math.max(0,Math.round(i.s-H.s))+" M CLEAR"):be&&t.t-be.t<2.6&&(Ve=be.name.toUpperCase()+" ELIMINATED",$e="#ffd761"),C(Ve,T/2,83,16,$e,"center")}else{C(Ad[Ed(i.s)].toUpperCase(),T/2,39,25,_,"center");let ee=340;b(T/2-ee/2,59,ee,6,w),b(T/2-ee/2,59,ee*i.s/Qt,6,v);for(let ue=0;ue<=6;ue++)b(T/2-ee/2+ue*ee/6,56,2,12,_);C((i.s/1e3).toFixed(2)+"  /  12 KM",T/2,85,15,_,"center","Body")}C(Zs(t.t),T-102,51,31,_,"right");let re=!O&&t.splits?.latest;if(re&&t.t-re.at<4.2){let{delta:ee,km:ue,record:ve}=re,ye=ee===null?_:ve?"#72ffaf":"#ffc487",be=ee===null?Zs(re.at):Math.abs(ee)<.005?"EVEN":(ee>0?"+":"\u2212")+Math.abs(ee).toFixed(2)+" s";b(T/2-107,103,214,35),C(ue+" KM  /  "+(ee===null?"SPLIT":"VS BEST"),T/2-95,121,14,_),C(be,T/2+95,121,21,ye,"right")}let we=["",S,S,S,A,"#68ff9c","#72acff","#ff8b42",S,S,A,"#ff912c","#d89cff","#d6e5ef",S],pe=["","TIRE PILE","ENGINE WRECK","FUEL DRUM","NITRO  +  FULL TANK","ARMOR REPAIRED","SHIELD ONLINE",u==="rocket"?"FAST ROCKET RELOAD":d?"MG 3  \u2022  UNLIMITED":"MG 2  \u2022  RAPID FIRE","HARD LANDING","COLLISION","CLEAN LANDING  \u2022  NITRO","BOMB READY","EMP READY","SMOKE READY","BLAST DAMAGE"],X={bomb:"#ffa53b",emp:"#da9aff",smoke:"#d9efff",nitro:A,repair:"#68ff9c",shield:"#72acff",fury:"#ff8b42"};if(b(32,101,201,31,w),O)C("ROYALE",49,117,16,v),C(G+" LEFT",215,117,18,_,"right");else{C("LIVES",49,117,13,_,"left","Body");for(let ee=0;ee<3;ee++)b(111+ee*35,112,30,9,i.lives>ee?i.lives===1?S:v:"#485057")}let W=0;for(let[ee,ue,ve,ye]of[["SHIELD",we[6],i.shield,8],["NITRO",A,i.nitro,4],[d?"INFINITE AMMO":u==="rocket"?"FAST RELOAD":"RAM FURY",we[7],i.fury,8]]){if(!ve||i.reboot||ee==="SHIELD"&&ve<=.96&&i.event!==6)continue;let be=m-153-W++*36-(l?Math.ceil((ke(x*.09,44,70)+8)/M):0);b(32,be,218,33),b(32,be+31,218*ve/ye,2,ue),C(ee,47,be+16,18,ue),C(ve.toFixed(1)+" s",230,be+16,17,_,"right")}let me=i.x-gt(i.s),Se=Math.abs(me)-Xt(i.s),Ce=li.find(([ee])=>ee>i.s);if(Se<=0&&Ce&&Ce[0]-i.s<Math.max(150,i.v*3)&&i.air<.1&&(b(32,140,201,34,w),C("JUMP",49,157,17,"#ffd761"),C(Math.ceil((Ce[0]-i.s)/5)*5+" M",215,157,20,_,"right")),Se>0){let ee=me>0?-1:1;b(32,140,201,58,w),b(32,140,4,58,"#ffd761"),h.save(),h.translate(60,169),h.scale(ee,1),h.strokeStyle="#ffd761",h.lineWidth=3.5,h.lineJoin="round",h.lineCap="round",h.beginPath(),h.moveTo(-10,0),h.lineTo(10,0),h.lineTo(1,-9),h.moveTo(10,0),h.lineTo(1,9),h.stroke(),h.restore(),C("OFF TRACK",86,158,19,"#ffd761"),C("TRAIL   "+Math.ceil(Se)+" M",86,181,16,_)}let Re=Math.min(.55,49/Math.max(1,Math.abs(me))),ge=T-102,I=228;h.save(),h.beginPath(),h.arc(ge,I-52,71,0,Math.PI*2),h.clip(),b(ge-72,I-125,144,145,"#081624ab"),h.translate(ge,I),h.rotate(-i.yaw),h.beginPath();for(let ee=-22;ee<=80;ee++)h.lineTo((gt(i.s+ee*2.2/Re)-i.x)*Re,-ee*2.2);h.strokeStyle="#d99758",h.lineWidth=11,h.stroke(),h.strokeStyle="#fbe9c6",h.lineWidth=2,h.stroke();for(let ee=i.cursor;ee<Tt.length&&Tt[ee].s-i.s<238;ee++){let ue=Tt[ee];t.spent.includes(ee)||b((ue.x-i.x)*Re-2,(i.s-ue.s)*Re-2,4,4,X[ue.kind]||S)}for(let ee of t.list)ee.out||(h.beginPath(),h.fillStyle=ee===i?A:"#152839",h.arc((ee.x-i.x)*Re,(i.s-ee.s)*Re,ee===i?5:3,0,7),h.fill());h.restore();let le=A0.find(ee=>ee.s>i.s+4);if(Se<=0&&le&&le.s-i.s<210){let ee=le.s-i.s,ve=ee<Math.max(55,i.v*1.1)?v:_;b(ge-74,259,148,49,w),h.save(),h.translate(ge-48,285),h.scale(Math.sign(le.bend),1),h.strokeStyle=ve,h.lineWidth=3.5,h.lineCap="round",h.lineJoin="round",h.beginPath(),h.moveTo(-9,11),h.lineTo(-9,3),h.quadraticCurveTo(-9,-7,1,-7),h.lineTo(11,-7),h.moveTo(5,-13),h.lineTo(11,-7),h.lineTo(5,-1),h.stroke(),h.restore(),C((Math.abs(le.bend)>.65?"HARD ":"")+(le.bend>0?"RIGHT":"LEFT"),ge-22,274,14,ve),C(Math.round(ee/5)*5+" M",ge-22,293,19,_)}b(32,m-115,218,83),b(32,m-115,4,83,v);for(let[ee,ue,ve,ye]of[[0,"ARMOR",i.hp,i.hp<35?S:v],[1,"NITRO",i.charge,A]]){let be=m-90+ee*32;(!ee||!i.boost)&&C(ue,47,be,16),b(108,be-4,124,9,"#33434b"),b(108,be-4,124*ve/100,9,ye)}if(i.boost&&(b(32,m-115,4,83,A),b(108,m-64,124*i.charge/100,2,"#eaffff"),C("BOOST",47,m-58,16,A)),i.slot||i.jam){let ee=i.jam?S:we[10+i.slot],ue=T/2,ve=m-117;b(ue-134,ve-18,268,37),b(ue-134,ve+16,268*(i.jam?i.jam/1.65:i.ttl/7),3,ee);let ye=l?"ITEM":a?a.name("item").toUpperCase():"X";C(i.jam?"EMP   /   OFFLINE":ye+"    "+["","BOMB","EMP","SMOKE"][i.slot],ue-121,ve,19,ee),C((i.jam||i.ttl).toFixed(1)+" s",ue+121,ve,17,_,"right")}if(t.t>=.7)for(let[ee,ue,ve,ye]of[[-1,"Q","LEFT RAM",i.ram],[0,"SPACE","GUNS",i.shot],[1,"E","RIGHT RAM",i.ram]]){if(l&&ee)continue;l&&(ue="FIRE"),a&&(ue=a.name(["ramL","fire","ramR"][ee+1]).toUpperCase());let be=T/2+ee*123,Ve=m-61;if(!ee){let $e=!i.ammo;b(be-60,Ve-27,120,57);let B=$e?1-i.shot/fu(i):i.ammo/Ts(i);b(be-60,Ve+27,120*ke(B,0,1),3,$e?S:v),C($e?"RELOADING":ue+(u==="rocket"?"   FIRE":"   MG "+f+"/3"),be,Ve-10,12,$e?S:v,"center","Body",113),C($e?i.shot.toFixed(1)+" s":p+(d?"   MAX":u==="rocket"?"   RDY":"   "+String(i.ammo).padStart(2,"0")),be,Ve+10,18,d?v:_,"center","Head",112);continue}b(be-57,Ve-27,114,57),b(be-57,Ve+27,114*ke(1-ye/(i.fury?.72:1.8),0,1),3,ye?S:v),C(ye?ye.toFixed(1)+" s":ue,be,Ve-10,13,ye?S:v,"center","Body"),C(ve,be,Ve+10,18,_,"center")}let Me=i.out&&!i.cut?"WRECKED":i.reboot?"REPAIRING  "+i.reboot.toFixed(1):i.flash>0?pe[i.event]:i.hit?"HIT!":i.air>.45?"AIR  +"+i.air.toFixed(1)+" s":"";Me&&(b(T/2-140,m*.23-20,280,40),C(Me,T/2,m*.23,21,i.flash&&!i.reboot?we[i.event]:_,"center")),t.t<.7&&(h.shadowColor="#0006",h.shadowOffsetY=4,C(t.t>0?"GO!":Math.min(3,Math.ceil(-t.t)),T/2,m*.36,122,t.t>0?v:_,"center"),h.shadowOffsetY=0,b(T/2-255,m-87,510,58),C(l?"AUTO GAS     /     HOLD BRAKE TO SLOW DOWN":a?(a.name("gas")+"  GAS      STICK  STEER      "+a.name("brake")+"  BRAKE      "+a.name("nitro")+"  NITRO").toUpperCase():"W  GAS      A / D  STEER      S  BRAKE      SHIFT  NITRO",T/2,m-58,17,_,"center"))}b(T-227,m-115,195,83),b(T-227,m-115,5,83,i.boost?A:v),C(Math.round(i.v*2.2369363),T-125,m-74,54,i.boost?A:_,"right"),C("MPH",T-115,m-86,17,_),C(Math.round(i.v*3.6)+" KM/H",T-115,m-59,14,"#cbdadd");let E=c??[15,25,35,46,56].filter(R=>i.v>R).length;C("G"+(E+1),T-49,m-86,18,i.boost?A:v,"right"),h.restore()}var Hl=(n,e=1)=>Math.max(0,Math.min(e,n)),An=(n,e,t,i=.045)=>n.setTargetAtTime(e,t,i),Wl=[15,25,35,46,56,78],mx=[1,1.12,.83,1.06,1.18],Xh=class{constructor(){this.muted=!1,this.running=!1,this.previous=[],this.gear=0,this.nextShift=0,this.time=-1/0}resume(){if(!this.ctx){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;try{this.ctx=new e({latencyHint:"interactive"}),this.setup()}catch{this.ctx?.close(),this.bus=null,this.ctx=null;return}}this.ctx.resume().catch(()=>{}),this.running=!0,this.setMuted(this.muted)}setMuted(e){this.muted=!!e,this.bus&&An(this.bus.gain,this.muted||!this.running?0:.64,this.ctx.currentTime,.012)}stop(){this.running=!1,this.setMuted(this.muted),this.previous=[],this.time=-1/0,this.nextShift=0,this.gear=0}setup(){let e=this.ctx,t=e.createDynamicsCompressor();t.threshold.value=-15,t.knee.value=9,t.ratio.value=6,t.attack.value=.003,t.release.value=.13,this.bus=e.createGain(),this.bus.gain.value=0,this.bus.connect(t).connect(e.destination);let i=(a,l)=>{let u=e.createBuffer(1,a,e.sampleRate),f=u.getChannelData(0);for(let d=0;d<a;d++)f[d]=l(d/a);return u};this.noise=i(2*e.sampleRate,()=>2*Math.random()-1);let r=[.006,-.013,.082,-.025,-.035,.052,.013,-.043],s=[1,.75,.94,.69,.91,.81,.84,.74],o=i(Math.round(e.sampleRate*.32),a=>{let l=0,u=Math.floor(a*32);for(let f=u-2;f<=u+1;f++){let d=(f+32)%32,p=a*32-f-r[d%8]-.012*Math.sin(d*3.53429174);p>0&&(l+=s[d%8]*(Math.sin(p*5.8)*Math.exp(-2.75*p)+.28*Math.sin(p*19)*Math.exp(-4*p)+.15*Math.sin(p*38)*Math.exp(-7*p)))}return Math.tanh(2.65*(l-.125))}),c=(a,l,u,f=.7)=>{let d=e.createBufferSource(),p=e.createBiquadFilter(),g=e.createGain(),y=e.createStereoPanner();return g.gain.value=0,d.buffer=a,d.loop=!0,p.type=l,p.frequency.value=u,p.Q.value=f,d.connect(p).connect(g).connect(y).connect(this.bus),d.start(0,Math.random()*a.duration),{rate:d.playbackRate,cutoff:p.frequency,gain:g.gain,pan:y.pan}};this.engine=c(o,"lowpass",500),this.exhaust=c(o,"bandpass",145,1.2),this.intake=c(this.noise,"bandpass",600,.75),this.road=c(this.noise,"bandpass",1800,.58),this.wind=c(this.noise,"lowpass",480),this.jet=c(this.noise,"bandpass",1150,1.8),this.rival=c(o,"lowpass",600)}fx(e,t,i,r,s,o=0,c=0){if(!this.running||this.muted)return;let a=this.ctx,l=a.currentTime+c,u=e==="bandpass"||e==="lowpass",f=u?a.createBufferSource():a.createOscillator(),d=u?a.createBiquadFilter():f;u&&(f.buffer=this.noise,d.Q.value=.95,f.connect(d)),d.type=e,d.frequency.setValueAtTime(t,l),d.frequency.exponentialRampToValueAtTime(i,l+s);let p=a.createGain(),g=a.createStereoPanner();g.pan.value=Math.max(-1,Math.min(1,o)),p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(r,l+.005),p.gain.exponentialRampToValueAtTime(1e-4,l+s),d.connect(p).connect(g).connect(this.bus),u?f.start(l,Math.random()):f.start(l),f.stop(l+s+.01)}explosion(e,t,i){let r=(i?1:.73)/(1+e*.028);this.fx("lowpass",5800,154,1.36*r,.63,t),this.fx("sine",126,27,.74*r,.94,t,.013),this.fx("lowpass",740,67,1.61*r,1.97,t,.062),this.fx("bandpass",4400,480,.57*r,1.11,-t*.65,.159),this.fx("lowpass",1700,132,.63*r,1.76,t,.32)}update(e,t,i){if(!this.running||!e||!this.ctx)return;let r=this.ctx.currentTime;if((t.t<this.time-.25||!Number.isFinite(this.time))&&(this.previous=[],this.time=t.t-.01,this.gear=Wl.filter(h=>e.v>h).length,this.nextShift=r+.2),!t.test&&this.time<0&&Math.floor(t.t)>Math.floor(this.time)){let h=t.t>=0;this.fx("triangle",h?1260:810,h?1310:790,.29,h?.59:.26),this.fx("sine",h?123:89,50,.2,.22)}this.time=t.t;let s=this.previous[e.i],o=(e.v-(s?.v??e.v))/Math.max(.004,i),c=Hl(e.v/63),a=e.air>.08,l=Hl(.12+c*.53+o*.039+e.boost*.32);if(r>this.nextShift&&!a){let h=this.gear<Wl.length-1&&e.v>Wl[this.gear]?1:this.gear>0&&e.v<Wl[this.gear-1]-3?-1:0;h&&(this.gear+=h,this.nextShift=r+.34,this.fx("lowpass",720,180,.46,.16),this.fx("sine",114,58,.11,.11))}let u=r<this.nextShift-.22,d=Math.min(7500,1e3+Hl(e.v/Wl[this.gear],1.1)*5390+Math.sin(r*26)*34+Math.sin(r*12)*53+370*l+(a?650:0)+(t.t<0?Math.max(0,Math.sin(t.t*5))*910:0))/3e3*mx[e.model],p=e.reboot>0?.13:u?.37:1;An(this.engine.rate,d,r,.066),An(this.engine.gain,p*(.098+.092*l),r),An(this.engine.cutoff,380+l*1040+c*260,r),An(this.exhaust.rate,d*.503,r,.061),An(this.exhaust.cutoff,72+d*47,r),An(this.exhaust.gain,p*(.085+.117*l),r),An(this.intake.gain,p*(.04+.106*l),r),An(this.intake.cutoff,270+d*458,r);let g=Hl(Math.abs(e.vx-Math.sin(e.yaw)*e.v)/11+.24*Math.abs(e.steer));if(An(this.road.gain,a?0:.087*c+g*.14,r,.028),An(this.road.cutoff,590+c*1020+g*1090,r),An(this.road.pan,-e.steer*.45,r),An(this.wind.gain,.155*c*c+(a?.045:0),r),An(this.wind.cutoff,320+c*480,r),An(this.jet.gain,e.boost?.195:0,r),An(this.jet.cutoff,e.boost?2160:390,r,.27),s){if(e.flash>s.flash+.15)if(e.event>=4&&e.event<=7){let h=[770,490,360,175][e.event-4];this.fx("triangle",h,h*2.5,.24,.28),this.fx("bandpass",800,3e3,.2,.15)}else this.fx("lowpass",710,80,.59,.5),this.fx("bandpass",1800,360,.6,.24);if(e.boost&&!s.boost&&(this.fx("bandpass",320,3400,.51,.6),this.fx("sine",120,38,.16,.31)),e.land>s.land+.045){let h=Hl(e.land*2);this.fx("sine",125,38,.34*h,.33),this.fx("lowpass",2400,140,.91*h,.48),this.fx("bandpass",4400,790,.28*h,.66,-.32,.033),this.fx("bandpass",3400,640,.24*h,.73,.34,.046)}e.hit>s.hit+.1&&(this.fx("bandpass",3300,310,.86,.41),this.fx("triangle",203,37,.37,.37)),e.reboot>s.reboot+.2&&(this.fx("lowpass",4200,90,.92,.95),this.fx("sine",95,29,.36,.79))}for(t!==this.race&&(this.race=t,this.drums=0);this.drums<t.spent.length;){let h=Tt[t.spent[this.drums++]],M=Math.hypot(e.x-h.x,e.s-h.s);M<100&&this.explosion(M,(h.x-e.x)/Math.max(4,M),!1)}let y,x=32;for(let h of t.list){let M=this.previous[h.i],T=Math.hypot(h.x-e.x,h.s-e.s);if(h.i!==e.i&&!h.out&&!h.done&&T<x&&(x=T,y=h),h.exploded>(M?.exploded||0)){let m=Math.hypot(h.ex-e.x,h.es-e.s);m<100&&this.explosion(m,(h.ex-e.x)/Math.max(4,m),!0)}if(h.det>(M?.det||0)){let m=Math.hypot(h.tx-e.x,h.ts-e.s);m<100&&this.explosion(m,(h.tx-e.x)/Math.max(4,m),!0)}if(h.use>(M?.use||0)&&T<45){let m=.63/(1+T*.07);h.used===1&&this.fx("lowpass",2500,110,m,.41),h.used===2&&(this.fx("sawtooth",1240,41,m*.18,.53),this.fx("bandpass",6100,130,m,.72)),h.used===3&&this.fx("bandpass",5600,980,m,1.76)}if(h.wreck>(M?.wreck||0)&&T<95&&this.explosion(T,(h.x-e.x)/Math.max(4,T),!0),M&&T<55&&!h.done){let m=h.i===e.i?1:.46*(1-T/55),v=(h.x-e.x)/Math.max(4,T);if(h.round>M.round&&un(h.model)==="rocket")this.fx("sine",158,26,.63*m,.39,v),this.fx("lowpass",4e3,350,1.1*m,.32,v),this.fx("bandpass",750,5500,.64*m,.49,v,.035);else if(h.round>M.round){un(h.model)==="heavy"&&(this.fx("sine",117,32,.52*m,.21,v),this.fx("lowpass",1500,580,.75*m,.16,v));let _=h.round%2?1:-1,w=v+_*.24,A=.94+Math.random()*.12;if(this.fx("bandpass",5630*A,650,.94*m,.096,w),this.fx("lowpass",2800*A,190,.84*m,.29,w,.004),this.fx("sine",190*A,50,.34*m,.128,w),this.fx("bandpass",820,290,.36*m,.42,-w,.068),h===e&&(this.fx("bandpass",8100,4200,.117,.071,_*.87,.048),!h.ammo))for(let S of[.11,.23,.52])this.fx("bandpass",2250,660,.32,.13,.3,S)}if(h===e&&!M.ammo&&h.ammo&&this.fx("bandpass",4700,290,.4,.147,.42),h.ram>M.ram+.45){let _=h.i===e.i?h.dir*.68:v;this.fx("bandpass",370,3200,.42*m,.17,_),this.fx("triangle",142,41,.29*m,.2,_,.052),this.fx("bandpass",2800,340,.74*m,.24,_,.053)}}this.previous[h.i]={use:h.use,exploded:h.exploded,det:h.det,round:h.round,ammo:h.ammo,wreck:h.wreck,v:h.v,boost:h.boost,flash:h.flash,land:h.land,hit:h.hit,reboot:h.reboot,shot:h.shot,ram:h.ram}}if(An(this.rival.gain,y?.083*(1-x/32):0,r,.12),y){An(this.rival.pan,(y.x-e.x)/Math.max(4,x),r,.1);let h=(y.v-e.v)*Math.sign(e.s-y.s);An(this.rival.rate,(.42+y.v*.034)*mx[y.model]*(1+h/320),r,.12)}}};var{abs:Bo,cos:qh,sin:nn,min:wi,max:gi,PI:vs,random:tr,floor:qn}=Math,Ke="#10171d",ln="#37404a",Ct="#a6b0ac",xi="#fff4d4",Js="#ff4917",gx=ar.map(n=>"#"+n.color.toString(16).padStart(6,"0")),Ai=n=>{let e=nn(n*834.127)*6173.54;return e-qn(e)},xx=["07","21","46","13","88"];function vx(n,e=!0){let t=new Image,i=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=k=>"#"+(k.shockColor??rr[ta[i][k.model]]).toString(16).padStart(6,"0");function o(k,q){let N=q?1.06:1.23;a.drawImage(t,480*(i-1),280*(k.model+(q?5:0)),480,280,-2.4*N,-2.65*N,4.8*N,2.8*N)}let c=document.createElement("canvas"),a=c.getContext("2d",{alpha:!1});n.replaceChildren(c);let l,u,f,d,p,g,y,x=0,h=!1,M,T,m,v=(k,q,N,Q,U)=>{a.fillStyle=k,a.fillRect(q,N,Q,U)};function _(k,...q){a.beginPath(),a.moveTo(q[0],q[1]);for(let N=2;N<q.length;N+=2)a.lineTo(q[N],q[N+1]);a.closePath(),a.fillStyle=k,a.fill()}function w(k,q,...N){a.beginPath(),a.moveTo(N[0],N[1]);for(let Q=2;Q<N.length;Q+=2)a.lineTo(N[Q],N[Q+1]);a.lineWidth=q,a.strokeStyle=k,a.stroke()}function A(k,q,N,Q,U=Q){a.fillStyle=k,a.beginPath(),a.ellipse(q,N,Q,U,0,0,2*vs),a.fill()}function S(k,q,N,Q,U){a.save(),a.translate(q,N),a.scale(Q/64,Q/64),a.fillStyle=U,a.font="italic 900 64px Arial",a.textAlign="center",a.fillText(k,0,0),a.restore()}function b(k,q,...N){let Q=a.createLinearGradient(0,k,0,q);return N.forEach((U,J)=>Q.addColorStop(J/(N.length-1),U)),Q}function C(){let k=document.createElement("canvas");k.width=k.height=96;let q=k.getContext("2d");for(let N=0;N<44;N++){let Q=27+tr()*42,U=27+tr()*42,J=6+tr()*21,K=q.createRadialGradient(Q,U,0,Q,U,J);K.addColorStop(0,"#ffedc048"),K.addColorStop(.6,"#ffcf8a20"),K.addColorStop(1,"#ee994400"),q.fillStyle=K,q.fillRect(Q-J,U-J,J*2,J*2)}return k}let P=C(),E=new Image;E.src="sky.webp";let R=new Image,L;R.onload=()=>{let k=document.createElement("canvas");k.width=k.height=512;let q=k.getContext("2d");q.drawImage(R,0,0,512,512);let N=q.getImageData(0,0,512,512);for(let Q=0;Q<N.data.length;Q+=4){let U=127+(N.data[Q+1]-174)*2;N.data[Q]=N.data[Q+1]=N.data[Q+2]=U}q.putImageData(N,0,0),L=a.createPattern(k,"repeat")},R.src="sand.webp";function O(){if(v(b(-u*.07,y+u*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,l,u),E.naturalWidth){let k=gi(l*1.62,u*2.9),q=k*E.naturalHeight/E.naturalWidth,N=h?.1+.04*nn(M.s*.007):ke(.08+x*.32,-.46,.46);a.drawImage(E,(l-k)*(.5+N),y-.844*q,k,q)}for(let k=0;k<3;k++){a.beginPath(),a.moveTo(0,u);for(let q=0;q<l+32;q+=32){let N=q/u+x*.83+(h?M.s*.007:M.x*.003);a.lineTo(q,y+u*(.024*k+.023+.023*nn(N*6+k*5)+.013*nn(N*17+1.3*k)))}a.lineTo(l,u),a.fillStyle=["#da985e","#c18149","#e6a35c"][k],a.fill()}v(b(y-.13*u,y+.1*u,"#ffcc8c00","#ffd19a38","#ffc67500"),0,y-.13*u,l,.23*u)}function G(k,q,N){if(h)return[l*.51+(N-M.s)*T,m+(M.y-q)*T,T];let Q=N-p;if(Q<=.28)return null;let U=f/Q;return[l*.5+(k-d)*U-f*x,y+(g-q)*U,U]}function H(k){return!M||k.s<M.s-2||k.s>M.s+240?null:G(k.x,k.y+2.91,k.s)?.slice(0,2)||null}function xe(k){let q=gt(k),N=Xt(k);for(let Q of[-1,1]){let U=q+Q*N,[J,K,Y]=G(U,De(U,k),k);J<-Y||J>l+Y||(v(Ke,J-.072*Y,K-1.8*Y,.144*Y,1.8*Y),v(xi,J-.085*Y,K-1.56*Y,.17*Y,.38*Y),v(Js,J-.085*Y,K-1.84*Y,.17*Y,.31*Y),k%48===0&&(v(Ke,J-.04*Y,K-4.9*Y,.08*Y,3.46*Y),_(Js,J,K-4.9*Y,J+Q*Y,K-4.75*Y,J+Q*Y,K-2.5*Y,J,K-2.72*Y),_(xi,J,K-4.26*Y,J+Q*Y,K-4.11*Y,J+Q*Y,K-3.46*Y,J,K-3.61*Y)))}}function ne(k){let q=gt(k),N=Xt(k)+1,[Q,U,J]=G(q,De(q,k),k);a.save(),a.translate(Q,U),a.scale(J,J),v(Ke,-N-.48,-9.8,N*2+.96,2.19),v(Js,-N-.48,-7.76,N*2+.96,.18);for(let K of[-1,1]){v(Ke,K*N-.48,-9.8,.96,11);for(let Y=0;Y<5;Y++)v(Js,K*N-.48,-7+Y*1.54,.96,.66);for(let Y=0;Y<7;Y++)for(let ae=0;ae<4;ae++)(Y+ae)%2&&v(xi,K*(N-.5*Y)-.25,-9.8+ae*.51,.51,.51)}S(k===46?"DUST  RIOT":k===Qt?"FINISH":k/1e3+" KM",0,-8.12,1.71,xi),a.restore()}let he=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],ce=!1;function re(k){let q=gt(k),N=Xt(k),Q=[],U=Bo(M.x-q);for(let J of he){let K=Bo(J)<=16?J*N/16:J+Math.sign(J)*(N-16),Y=q+(Bo(J)===450?Math.sign(J)*gi(450,U+460):K);Q.push(G(Y,De(Y,k),k))}if(ce){let J=Q[22],K=Q[0],Y=[];for(let ae of[-1,1]){let j=[Q[11+ae*5]];for(let de=14;de<=246;de+=8){let Ue=q+ae*de;j.push(G(Ue,De(Ue,k),k))}j.push(ae<0?K:J),Y.push(j)}Q.bands=Y}return Q}function we(k,q,N,Q,U,J){let[K,Y,ae]=k[N],[j,de,Ue]=q[N];_(J,K+ae*Q,Y,K+ae*(Q+U),Y,j+Ue*(Q+U),de+.65,j+Ue*Q,de+.65)}function pe(k,q,N){let Q=lr(k),U=gt(k),J=De(U,k+1)-De(U,k),K=ke((k-M.s)/270,0,.79);for(let Y of q.bands?[-1,0,1]:[-1]){let ae=Y<0?q:q.bands[Y],j=Y<0?N:N.bands[Y];for(let de=Y<0&&q.bands?6:0;de<(Y<0&&q.bands?16:ae.length-1);de++){let[Ue,Fe]=ae[de],[Le,Ge]=ae[de+1],[Qe,et]=j[de],[je,jt]=j[de+1];if(gi(Ue,Le,Qe,je)<0||wi(Ue,Le,Qe,je)>l||wi(Fe,Ge,et,jt)>u)continue;let Ss=Y<0&&de>=6&&de<16,Ms=Le===Ue?0:(Ge-Fe)/(Le-Ue),Pr=ke(J*-.54+Ms*.31+(Ss?-.135:.003)+.032*nn(de*.83+k*.034)+.03*Ai(k),-.3,.17),bn="rgb("+qn(236+Pr*121+Q*3)+","+qn(166+Pr*144+Q*51+K*24)+","+qn(93+Pr*106+Q*84+K*40)+")";_(bn,Ue-.75,Fe-.35,Le+.75,Ge-.35,je+.75,jt+1,Qe-.75,et+1)}}if(L&&k-M.s<28&&q[11][1]<u&&N[11][1]>0){let Y=(q[11][2]+N[11][2])*.5,ae=gi(.2,N[11][1]-q[11][1]);a.save(),a.beginPath();for(let[Le,Ge]of q)a.lineTo(Le,Ge);for(let Le=N.length-1;Le>=0;Le--)a.lineTo(N[Le][0],N[Le][1]);a.clip(),a.globalCompositeOperation="overlay",a.globalAlpha=.52*(1-ke((k-M.s)/28,0,1));let j=l*.5-f*x-d%7*Y,de=N[11][1]+k%7*ae,Ue=Y*7/512,Fe=ae*7/512;a.translate(j,de),a.scale(Ue,Fe),v(L,-j/Ue,-de/Fe,l/Ue,u/Fe),a.restore()}if(k-M.s<95){for(let Y of[8,11,14])for(let ae of[-1,1]){let j=1.02*ae+nn(k*.023+Y*.61)*.54;we(q,N,Y,j,.42,"#64371f37"),we(q,N,Y,j+.42,.081,"#ffe4a33f")}for(let Y=0;Y<(k-M.s<25?18:2);Y++){let ae=7+qn(Ai(k*3+Y)*9),[j,de,Ue]=q[ae],Fe=Ai(k+11*Y)*3-.6;v(Y%2?"#793c2833":"#ffe1a659",j+Fe*Ue,de,.11*Ue+.1,.022*Ue+.35)}}if(k%5===0){let Y=Ai(k+3)>.5?1:-1,ae=U+Y*(Xt(k)+1+Ai(k+2)*18),[j,de,Ue]=G(ae,De(ae,k),k),Fe=Ue*(.22+Ai(k)*1.25);j>-Fe&&j<l+Fe&&(A("#9f542a8c",j-Fe*.5,de,Fe*1.29,Fe*.18),_("#794736",j-Fe,de,j-.5*Fe,de-Fe*.71,j+Fe*.4,de-Fe*.82,j+Fe,de-.11*Fe,j+.47*Fe,de+Fe*.09),_("#c77d4f",j-.5*Fe,de-Fe*.71,j+.41*Fe,de-Fe*.83,j+Fe,de-.1*Fe,j-.03*Fe,de-.29*Fe))}k%16===0&&xe(k),(k===46||k>0&&k<=Qt&&k%1e3===0)&&ne(k)}let X=[],W=[],me=0;function Se(k){for(let q of k.list){let N=X[q.i]??={};q.round>0&&N.round!==q.round&&(N.fired=k.t),N.round=q.round,N.age=q.round&&!q.reboot&&!q.out?gi(0,k.t-N.fired):1/0}}function Ce(k,q,N,Q){if(!e||q<8)return;let U=un(k.model),J=U==="rocket",K=U==="twin",Y=X[k.i].age,ae=ir(k),j=k.ammo?ae===3?"#ffe955":ae===2?"#ff9222":"#a2edff":Js,de=!J&&Y<.068?G(k.x+k.dx,k.y+1.91+k.dy,k.s+k.beam):null;for(let Ue of K&&!h?[-1,1]:[0]){let Fe=!Ue||Ue===(k.round%2?1:-1),Le=Fe?gi(0,1-Y/.103):0,Ge=h?1.04:N*.76+Ue*.99,Qe=h?[-1.68,-1.56,-1.47,-1.48][i]:Q+(K?.1:0);if(a.save(),a.translate(Ge,Qe),h){if(w(Ke,.09,-.19,.32,.03,-.06,.49,.22),w(Ct,.028,-.19,.31,.03,-.06,.49,.21),a.translate(-Le*.12,0),J){v(Ke,-.21,-.227,1.4,.455),v(b(-.21,.2,Ct,ln,Ke),-.18,-.21,1.42,.42);for(let et of[-.19,.16,.83,1.16])v(Ke,et,-.25,.11,.5);for(let et=0;et<3;et++)w("#ff9c22",.05,.39+et*.14,.081,.5+et*.14,-.081);v(Ct,1.2,-.24,.09,.48)}else{let et=K?.12:.19;v(Ke,-.22,-et,.71,et*2),v(Ct,-.19,-et,.67,.036),v(Ke,.46,-et*.42,.94,et*.84),v(Ct,.59,-et*.36,.8,.025);for(let je=0;je<5;je++)v(ln,.52+.086*je,-et*.65,.05,et*1.3);v(ln,1.29,-et*.6,.19,et*1.2);for(let je=0;je<4;je++)v("#c7934e",-.15+je*.069,-et*.6,.042,et)}v(j,.19,-.054,.057,.07),a.translate(J?1.31:1.49,0)}else{let et=K?-.57*Ue:0;for(let je of[-1,1])w(Ke,.074,je*.063,0,et+je*.086,.68),w(Ct,.021,je*.063,0,et+je*.086,.68);if(a.translate(0,Le*.082),J){v(Ke,-.32,-.28,.64,.42),A(Ke,0,-.31,.24,.2),A(Ct,0,-.31,.203,.17),A(Ke,0,-.31,.165,.136),A(ln,0,-.11,.35,.31),A(Ct,0,-.11,.29,.265),A(Ke,0,-.11,.26,.233),A("#452621",0,-.11,.21,.179);for(let je=0;je<8;je++)A("#f6bd60",qh(je*vs/4)*.309,-.11+nn(je*vs/4)*.273,.02);v(j,-.1,.071,.2,.039)}else{let je=K?.124:.22;if(v(Ke,-.084,-.38,.168,.39),v(ln,-.11,-.43,.22,.118),v(Ct,-.108,-.43,.216,.025),v(Ke,-je,-.24,2*je,.41),v(ln,-je+.02,-.215,2*je-.04,.33),v(Ct,-je+.03,-.195,2*je-.06,.03),v(j,-je*.54,-.098,je*1.08,.046),!K)for(let jt=0;jt<4;jt++)v("#ddb45d",je+.01,-.15+jt*.065,.101,.046)}a.translate(0,J?-.51:-.435)}if(Fe&&Y<.068){if(de){let je=a.getTransform(),jt=c.width/l;a.save(),a.setTransform(jt,0,0,jt,0,0),w("#ff7829c2",K?3:5,je.e/jt,je.f/jt,de[0],de[1]),w("#fff9be",K?1:2,je.e/jt,je.f/jt,de[0],de[1]),a.restore()}let et=(J?.44:K?.19:.28)*(.66+Le*.42);A("#ff862886",0,0,et*1.32),A("#ffe05a",0,0,et*.75),A(xi,0,0,et*.46)}if(!J&&Fe&&Y<.28){let et=Y,je=Ue||1;a.translate(je*(.22+3*et)*(h?-1:1),.4-3*et+9*et*et),a.rotate(et*29),v("#f1b954",-.069,-.027,.138,.054),v(xi,-.06,-.021,.1,.012)}a.restore()}}function Re(k,q){let N=j=>G(k.rx+(k.ex-k.rx)*j,k.ry+(k.ey-k.ry)*j,k.rs+(k.es-k.rs)*j),Q=N(q),U=N(gi(0,q-.07));if(!Q||!U)return;let[J,K,Y]=Q;if(J<-3*Y||J>l+3*Y||K<-3*Y||K>u+3*Y)return;a.save();for(let j=10;j>0;j--){if(q<j*.025)continue;let de=N(q-j*.025);if(!de||de[2]>u*.32)continue;let Ue=de[2]*(.21+j*.065);a.globalAlpha=(11-j)*.066,a.drawImage(P,de[0]-Ue,de[1]-Ue,2*Ue,2*Ue)}a.globalAlpha=1,w("#ff622baf",gi(2,Y*.18),U[0],U[1],J,K),w("#fff496",gi(1,Y*.077),U[0],U[1],J,K),a.translate(J,K),a.rotate(Math.atan2(K-U[1],J-U[0]));let ae=gi(Y,10);a.scale(ae,ae),_(Ke,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),v(Ct,-.21,-.08,.33,.057),A("#ff782195",-.2,0,.25),A(xi,-.2,0,.105),a.restore()}function ge(k,q){for(;me<k.spent.length;){let N=Tt[k.spent[me++]];W.push({x:N.x,s:N.s,y:De(N.x,N.s),t:0})}for(let N of k.list){let Q=X[N.i]??={};if(N.round&&N.rocketT>=0&&N.exploded!==N.round){let U=(k.t-N.rocketT)/.32;U>=0&&U<=1&&Re(N,U)}if(N.exploded&&N.exploded!==Q.exploded&&W.push({x:N.ex,y:N.ey,s:N.es,t:0}),Q.exploded=N.exploded,N.wreck&&Q.wreck!==N.wreck&&W.push({x:N.x,s:N.s,y:N.y,t:0,driver:!0}),N.det&&Q.det!==N.det&&W.push({x:N.tx,s:N.ts,y:N.ty,t:0}),N.use&&Q.use!==N.use&&N.used!==1&&W.push({x:N.ox,s:N.os,y:N.oy,t:0,kind:N.used}),N.used===1&&k.t-N.useT<.8){let U=ke((k.t-N.useT)/.8,0,1),J=G(N.ox+U*(N.tx-N.ox),N.oy+U*(N.ty-N.oy)+20*U*(1-U),N.os+U*(N.ts-N.os));J&&(A(Ke,J[0],J[1],J[2]*.24),A("#ff7821",J[0],J[1],J[2]*.17))}Q.wreck=N.wreck,Q.det=N.det,Q.use=N.use}for(let N=W.length-1;N>=0;N--){let Q=W[N],U=Q.t+=q,J=Q.kind===3?4:Q.kind===2?.65:2.2;if(U>J){W.splice(N,1);continue}let K=G(Q.x,Q.y,Q.s);if(!K)continue;let[Y,ae,j]=K;if(!(Y<-6*j||Y>l+6*j||j>u*.5)){if(a.save(),a.translate(Y,ae),a.scale(j,j),a.globalAlpha=ke((J-U)*1.7,0,1),Q.kind===2)a.beginPath(),a.ellipse(0,0,22*U,4*U,0,0,vs*2),a.lineWidth=.145,a.strokeStyle="#de92ff",a.stroke();else{for(let de=0;de<16;de++){let Ue=(1+Ai(23*de))*wi(1,.2+4*U),Fe=qh(de*2.4)*Ue*1.2,Le=-Ue*(1+.6*nn(de))-U*2,Ge=a.createRadialGradient(Fe,Le,0,Fe,Le,Ue*1.8);!Q.kind&&U<.5+.18*Ai(de)?(Ge.addColorStop(0,"#fffadc"),Ge.addColorStop(.38,"#ffb911"),Ge.addColorStop(.72,"#fc4300bd")):(Ge.addColorStop(0,"#26242bd9"),Ge.addColorStop(.51,"#504b49b3")),Ge.addColorStop(1,"#52453700"),A(Ge,Fe,Le,Ue*1.8)}if(Q.driver){a.translate(6*U,-1.3-gi(0,U*(10-6*U))),a.rotate(U*6),w(Ke,.36,0,-.3,0,.37),A(Ct,0,-.57,.22);for(let de of[-1,1])w(Ke,.145,0,-.21,de*.52,-.36,de*.73,.06),w(ln,.18,0,.27,de*.32,.61,de*.46,1.02)}}a.restore()}}}let I=[[-.66,-1.045],[0,-.962],[.66,-1.045]],le=[[0,-1.77],...I.map(([k,q])=>[k+.42,q-.101])],Me=k=>k<=0?0:k>=1?1:k*k*(3-2*k),ee;function ue(){let k=document.createElement("canvas");k.width=k.height=80;let q=k.getContext("2d");for(let N=0;N<23;N++){let Q=19+Ai(N+631)*42,U=19+Ai(N+622)*42,J=9+Ai(N+618)*10,K=q.createRadialGradient(Q,U,0,Q,U,J);K.addColorStop(0,U<35?"#534e47ae":"#151418d4"),K.addColorStop(.58,"#27242675"),K.addColorStop(1,"#211d1f00"),q.fillStyle=K,q.fillRect(Q-J,U-J,J*2,J*2)}return k}function ve(k){let q=k>1?.065:0,N=b(-.14,.145,...k>1?["#d6cab7","#84756a","#332f2d"]:["#f8ffff","#b5ccdb","#4a5972"]);_(N,-.29,-.093,-.225,-.136,.232,-.136,.29,-.081,.29,.068,.235,.126,-.105,.126,-.137,.126-q,-.16,.126,-.237,.126,-.29,.067),w("#f7f9e9",.015,-.276,-.09,-.224,-.13,.23,-.13,.282,-.08);for(let Q=-1;Q<=1;Q++){let U=.066*Q;w(Ke,.043,-.159,U-.014,.141,U-.014),w(Ct,.011,-.135,U+.01,.153,U+.01)}for(let Q of[-1,1]){v(k>1?"#71351a":"#0a3583",.206*Q-.024,-.101,.048,.202);for(let U of[-.075,.075])A(xi,.206*Q,U,.015)}k&&(A("#20141180",-.127,.007,.074,.063),w("#26201f",.023,-.212,-.13,-.11,-.03,-.15,.025,-.067,.124),w(xi,.012,-.2,-.13,-.098,-.03,-.138,.025))}let ye=I.map(()=>({previous:0,lost:-10,fixed:-10})),be;function Ve(k,q){let{clock:N,damage:Q}=k;for(let U=0;U<3;U++){let[J,K]=I[U],Y=Q[U],ae=ye[U],j=U===0?-1:1,de=Y>=24?4:Y>=16?3:Y>=8?2:Y?1:0;k!==be?ae.lost=ae.fixed=-10:(Y>=24&&ae.previous<24&&(ae.lost=N),Y<ae.previous&&(ae.fixed=N)),ae.previous=Y;let Ue=N-ae.fixed,Fe=N-ae.lost;a.save(),a.translate(J,K),a.lineJoin="round";let Le=k.active&&k.panel===U;if(v("#07101b",-.311,-.153,.622,.306),Le||Ue<.29){let Ge=Ue<.29?"#78ffbf":"#ffbd40";for(let Qe of[-1,1])w(Ge,.034,Qe*.2,-.16,Qe*.315,-.16,Qe*.315,.16,Qe*.2,.16)}if(de>=2){for(let Ge=-2;Ge<=2;Ge++)v(ln,.084*Ge-.024,-.126,.048,.248);w("#dc581d",.025,-.28,-.09,-.125,.05,.073,-.057,.284,.05),w("#ffd069",.013,-.28,.1,-.14,.05,-.09,.105,.24,-.07),A("#ff5c1488",0,0,.126+.03*nn(N*19),.084)}if(de<4){a.save();let Ge=de===3;a.translate(0,(Ge?-.144:de===2?-.042:0)-.09*gi(0,1-Ue/.18)**2),a.rotate(j*(Ge?.46+.082*nn(N*27):de===2?.108:0)),ve(de),a.restore()}if(de>=2){ee??=ue();let Ge=.64+wi(1,q.v/67)*.52;for(let Qe=0;Qe<9;Qe++){let et=(N*Ge+Qe/9+U*.31)%1,je=.26+et*(.46+.16*de),jt=(U===1?-.33:j*.5)*et;a.save(),a.globalAlpha=(.135*(de-1)+.07)*(1-et)**1.3,a.translate(j*.196+jt+et*.13*nn(Qe*32+N*6),-.055-et*(.79+de*.25)),a.rotate(Qe*5.1+et*.8),a.drawImage(ee,-je/2,-je/2,je,je),a.restore()}}if(Fe>=0&&Fe<.84){a.save(),a.globalAlpha=wi(1,(.84-Fe)*6),a.translate(j*Fe*(U===1?1.75:2.7),Fe*(6.3*Fe-3.8)),a.rotate(Fe*12*j);let Ge=1+Fe*1.6;a.scale(Ge,Ge*qh(Fe*16)),ve(3),a.restore();for(let Qe=0;Qe<4;Qe++){let et=Fe*(Qe+1)*1.65;A(Ct,j*et*.8,Fe*Fe*7-et,.028)}}a.restore()}be=k,k.active&&$e(k)}function $e({elapsed:k,travel:q,panel:N,hit:Q,from:U}){let[J,K]=le[U+1],[Y,ae]=le[N+1],j=Me(q),de=Y-J,Ue=ae-K,Fe=U===-1?5:3,Le=q*Fe,Ge=nn(Le*2*vs)*.024,Qe="#144dcc",et="#eff7ff";a.save(),a.translate(J+de*j,K+Ue*j),a.scale(.85,1),a.lineJoin=a.lineCap="round",A("#07102488",0,0,.44,.105);for(let bn of[-1,1])for(let $n of[-1,1]){let oi=bn*$n>0?.5:0,zi=qn(Le-oi),Ic=(Le-oi-zi)/.43,ou=zi<=0?0:zi===Fe?1:Me((zi+oi-.29)/Fe),_d=zi<0?0:zi>=Fe-1?1:Me((zi+oi+.71)/Fe),Dc=ou+(_d-ou)*Me(Ic)-j,au=zi>=0&&zi<Fe&&Ic<1?.085*nn(vs*Ic)**2:0,jo=wi($n*(.36+.061*bn)+Dc*de,(1.31-J-de*j)/.85),F=.096*bn+Dc*Ue-au,oe=$n*.386+Dc*de*.4,Te=-.21+bn*.069-au*.55+Q*.029,Ae=[Ge,-.136,oe,Te,jo,F];w(Ke,.085,...Ae),w(bn<0?ln:Ct,.044,...Ae),w(bn<0?Ct:et,.042,oe,Te,oe*.5+jo*.5,(Te+F)*.5),A(ln,oe,Te,.052),A(et,oe,Te,.027),A(Ke,jo,F,.068,.033),A(Ct,jo,F-.018,.053,.02)}let je=.048*Q+.008*nn(k*12),jt=.268+.042*nn(k*16),Ss=k%1.4;w(Ke,.022,.117,-.2,jt,-.63+je);let Ms=Ss<.14||Ss>.24&&Ss<.35;Ms&&A("#ff520063",jt,-.63+je,.094),A(Ms?"#ff4d08":"#611d11",jt,-.63+je,.041),Ms&&A("#fff6ad",jt,-.64+je,.022),a.save(),a.translate(Ge,je),a.rotate(Ge*3),v(Ke,-.142,-.27,.284,.208),v(Qe,-.116,-.246,.232,.153),S("42",0,-.112,.142,et);let Pr=b(-.467,-.23,et,"#b9d3ec","#44546b");w(Ke,.25,-.114,-.341,.114,-.341),w(Pr,.21,-.114,-.35,.114,-.35),w(Qe,.053,-.163,-.433,.163,-.433);for(let bn of[-1,1]){let $n=bn*.098,oi=-.323;A(Ke,$n,oi,.099),A("#56f1ff",$n,oi,.066),A("#041023",$n,oi,.042),A(et,$n-.022,oi-.019,.017)}if(a.restore(),w(Ke,.077,.13,-.18,.26,-.13,.172,.082),w(et,.041,.13,-.18,.26,-.13,.172,.082),A(Qe,.172,.082,.062,.047),a.save(),a.translate(-.2,-.17+.055*Q),a.rotate(.97-1.24*Q),w("#663712",.06,.05,0,-.307,0),w("#ecbe7e",.038,.05,0,-.307,0),w("#10121a",.175,-.307,-.05,-.307,.05),w("#363b48",.139,-.307,-.051,-.307,.051),A("#171822",-.307,-.091,.082,.041),A(Qe,0,0,.065),A(et,0,-.023,.039,.023),a.restore(),Q>.88){for(let bn=0;bn<7;bn++){let $n=bn*.94,oi=.11+.11*Ai(bn+qn(k*24));w(bn%2?xi:"#ff9c19",.025,-.5,.1,-.5+oi*qh($n),.1+oi*nn($n))}A("#fff6c0",-.5,.1,.066)}a.restore()}function B(k,q){let[N,Q,U]=G(k.x,k.y,k.s),J=gx[k.model],K=De(k.x,k.s),Y=G(k.x,K,k.s);if(N<-4*U||N>l+4*U||Q<0||Q>u+4*U)return;a.save(),a.translate(...Y.slice(0,2)),a.scale(U,U),a.globalAlpha=ke(.71-(k.y-K)*.11,.1,.7),A("#51291e",-.17,.015,1.87,.28),a.restore(),a.save(),a.translate(N,Q),a.scale(U,U);let ae=ke(k.roll,-.28,.28),j=k.model===2?.21:k.model===1||k.model===3?-.12:0,de=ke((k.vx/gi(8,k.v)-x)*.58,-.33,.33),Ue=.27*k.land*nn(k.land*14)+.025*nn(k.s*1.9)-wi(.13,k.air*.7);for(let Le of[-1,1]){a.save(),a.translate(Le*1.24,-.53-ae*Le),a.rotate(-ae*.55),v(Ke,-.34,-.45,.68,.96),v(ln,-.24,-.47,.49,.95);for(let Ge=0;Ge<10;Ge++){let Qe=-.46+(k.s*.78+Ge*.1)%.98;_("#1a1a1e",-.35,Qe,0,Qe+.06,.35,Qe,.35,Qe+.064,0,Qe+.117,-.35,Qe+.064),w("#5f554a",.012,-.3,Qe,0,Qe+.06,.3,Qe)}v("#c8995d6b",.26,-.41,.035,.82),a.restore(),w(Ke,.083,Le*.35,-.45,Le*1.29,-.51-ae*Le,Le*.67,-1.05),w(Ct,.033,Le*.35,-.47,Le*1.29,-.53-ae*Le),w(Ke,.118,Le*1.2,-.58-ae*Le,Le*.76,-1.25+Ue);for(let Ge=0;Ge<7;Ge++){let Qe=Ge/7;w(Ge%3?s(k):Ct,.044,Le*(1.14-.44*Qe),-.58-ae*Le*(1-Qe)-Qe*(.65-Ue),Le*(1.25-.44*Qe),-.65-ae*Le*(1-Qe)-Qe*(.65-Ue))}}if(a.translate(0,Ue),a.rotate(-ae),i&&r){Ce(k,U,de,i===1?-2.49:i===2?-2.02:k.model===0?-2.67:-2.31),o(k,!1),q&&Ve(q,k);for(let Le of[-1,1]){let Ge=Le*(i===1?.46:i===2?.164:.68);if(k.boost&&(_("#51e9ff",Ge-.09,-.81,Ge,.04+nn(k.s)*.08,Ge+.09,-.81),_(xi,Ge-.05,-.81,Ge,-.32,Ge+.05,-.81)),k.ram>1.34&&k.dir===Le){let Qe=Le*(1+2.6*nn((1.8-k.ram)*6.82));v(ln,0,-.89,Qe,.16),v(J,Qe-.19,-1.1,.38,.62)}}a.restore();return}let Fe=-1.88-j;Ce(k,U,de,Fe-.07),v(Ke,-.88,-1.17,1.76,.74),_(J,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),_("#112934",-.83,-1.27,de-.69,Fe,de+.69,Fe,.83,-1.27),_("#275063",de-.67,Fe,de+.4,Fe,-.78,-1.28);for(let Le of[-1,1])if(w(Ke,.1,.86*Le,-1.13,de+Le*.68,Fe),w(Ke,.065,-.66*Le,-1.25,de+Le*.62,Fe),w(Ct,.019,.89*Le,-1.21,de+.71*Le,Fe),v(Ke,Le*.83-.2,-1.15,.4,.22),v("#ff2312",Le*.83-.16,-1.11,.32,.105),v("#ffc477",Le*.83-.14,-1.1,.25,.026),A(Ct,Le*.6,-.71,.133),A(Ke,Le*.6,-.71,.097),k.boost&&(_("#51e9ff",Le*.69,-.7,Le*.6,-.12+nn(k.s)*.08,Le*.49,-.7),_(xi,Le*.65,-.7,Le*.6,-.32,Le*.55,-.7)),k.ram>1.34&&k.dir===Le){let Ge=Le*(1+2.6*nn((1.8-k.ram)*6.82));v(ln,0,-.89,Ge,.16),v(J,Ge-.19,-1.1,.38,.62)}v(Ke,-.54,-1.23,1.08,.39);for(let Le=-4;Le<=4;Le++)v(Ct,Le*.107-.014,-1.17,.029,.27);if(v(ln,-.84,-.61,1.68,.102),v(Ct,-.84,-.62,1.68,.028),v(Ke,de-.82,Fe-.12,1.64,.17),v(J,de-.8,Fe-.099,1.6,.084),[1,3,4].includes(k.model)){for(let Le of[-1,1])v(Le===1?ln:Ke,Le*.72,-1.64,.084,.33);v(Ke,-1.18,-1.76,2.36,.17),v(J,-1.16,-1.75,2.32,.064)}v("#142535",-.28,-1.62,.56,.34),S(xx[k.model],0,-1.33,.33,xi),w(Ct,.018,-.86,-1.37,-.22,-1.37),w("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Le of[-1,1]){w(Ke,.032,Le*.49,-.48,Le*.79,-.78,Le*1.11,-.78),w(Ct,.025,Le*.53,-.48,Le*.83,-.78),v("#e13a09",Le*.84-.15,-1.04,.29,.032),v(ln,de+Le*.72-.06,Fe-.17,.12,.088);for(let Ge=0;Ge<4;Ge++)A(Ct,Le*(.31+.08*Ge),-.53,.017)}if(w(Ke,.022,.82,-1.29,.97,-2.72),_(Js,.97,-2.72,1.51+nn(k.s*.54)*.07,-2.49,.94,-2.38),k.model===0||k.model===2){a.save(),a.translate(0,-1.03),a.scale(1,.67);let Le=b(-.5,.46,"#4f4842","#18181c","#352f2b");A(Le,0,0,.49);for(let Ge=0;Ge<24;Ge++)a.rotate(vs/12),v(Ge%2?"#242429":"#393736",-.047,-.507,.093,.075);A(ln,0,0,.31),A(Ke,0,0,.253);for(let Ge=0;Ge<8;Ge++)a.rotate(vs/4),w(Ct,.023,0,0,0,.227);A("#676157",0,0,.112),A(Ke,0,0,.059);for(let Ge of[-1,1])w("#a0804e",.04,-.42,Ge*.41,.42,-Ge*.41);a.restore()}k.hit>.29&&(a.globalAlpha=.3,v("#ff5d0a",-.91,-1.26,1.82,.61)),q&&(a.globalAlpha=1,Ve(q,k)),a.restore()}function D(k){let[q,N,Q]=G(k.x,k.y,k.s),U=gx[k.model];a.save(),a.translate(q,N),a.scale(Q,Q),a.rotate(-k.pitch);let J=.42*k.land*nn(k.land*14);for(let K of[-1,1]){let Y=1.45*K;w(Ke,.12,Y,-.58,K*.62,-1.29+J);for(let ae=0;ae<7;ae++)w(ae%3?s(k):Ct,.06,Y-K*(ae*.11),-.66-ae*(.1-J/7),Y-K*(ae*.11+.11),-.51-ae*(.1-J/7))}a.save(),a.translate(0,J),i&&r?o(k,!0):(_(Ke,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),_("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),w(Ke,.07,-.59,-1.96,.24,-1.34),_(U,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),_(Ke,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),w(Ct,.06,-.91,-.69,.83,-.69),v(U,-.86,-2.09,1.38,.092),v(xi,1.93,-1.2,.209,.122),v(Js,-1.91,-1.28,.14,.12),w(Ke,.026,-1.41,-1.14,-1.55,-2.93),_(Js,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),S(xx[k.model],-.21,-.94,.41,xi)),Ce(k,Q,0,0),a.restore();for(let K of[-1,1]){a.save(),a.translate(K*1.45,-.56+wi(.1,k.air)),a.rotate(k.s*1.7),A(Ke,0,0,.58),A(ln,0,0,.47),A(Ke,0,0,.41),A(U,0,0,.32),A(Ke,0,0,.27);for(let Y=0;Y<18;Y++)a.rotate(vs/9),v("#363338",-.079,-.61,.164,.08),Y%2===0&&w(Ct,.028,0,0,0,.26);A(U,0,0,.088),a.restore()}a.restore()}let ie=[],V=[];function se(k,q){let N=k.land>.19&&k.land>(V[k.i]||0)+.035;if(V[k.i]=k.land,!q||k.v<2||k.air>.06)return;let Q=Bo(k.s-M.s)<16,U=(1-lr(k.s)*.52)*(.23+k.v/43+Bo(k.steer)*.6),J=N?Q?95:13:qn(tr()+q*(Q?122:25)*U);for(let K=0;K<J;K++){let Y=tr()>.5?1:-1,ae=Q&&tr()<.69,j=(N?8.8:4.2*U)*tr(),de=k.x+Y*1.23,Ue=k.s-1.38+tr()*.39;ie.push({x:de,s:Ue,y:De(de,Ue)+.15,vx:k.vx*.37+Y*(1+j),vy:j*(ae?1:.38),vs:h?k.v*(N?.54:.34)-tr()*5:-tr()*3,t:0,r:ae?.014+tr()*.045:.72+tr()*.66,grit:ae})}}function $(k){let q=[];for(let N of ie){if(N.t+=k,N.t>1.24||N.s<M.s-36||N.grit&&N.y<De(N.x,N.s))continue;N.x+=N.vx*k,N.y+=N.vy*k,N.s+=N.vs*k,N.vy-=k*(N.grit?9.81:1.25);let Q=G(N.x,N.y,N.s);if(!Q||N.s>M.s+164)continue;q.push(N);let[U,J,K]=Q,Y=K*(N.r+(N.grit?0:N.t*2.51));J-Y>u||U+Y<0||U-Y>l||(N.grit?(a.globalAlpha=.8*(1-N.t/1.24),A("#8a441e",U,J,wi(2.2,Y*.47),wi(1.5,Y*.3))):(a.globalAlpha=(1-N.t/1.24)**2*(h?.57:.42),a.drawImage(P,U-Y,J-Y,2*Y,2*Y)))}ie=q,a.globalAlpha=1}function Pe(k){let q=gi(0,k.y-De(k.x,k.s));T=wi(l/10.6,u/(7.25+.8*q)),m=u*(.68-.36*ke(q/8,0,1)),y=u*.49-q*T*.29,O();let N=l/T;for(let Q=qn(k.s-N);Q<=k.s+N;Q++){let U=G(k.x,De(k.x,Q),Q),J=G(k.x,De(k.x,Q+1),Q+1),K=(U[1]-J[1])/T,Y=ke(K*1.9,-.75,.75);_("rgb("+qn(232+22*Y)+","+qn(156+38*Y)+","+qn(75+31*Y)+")",U[0]-.6,U[1],J[0]+.6,J[1],J[0]+.6,u,U[0]-.6,u),w("#ffdb8d",2,U[0],U[1],J[0],J[1]);for(let ae=1;ae<16;ae++){let j=Ai(Q+ae*2.16);v(ae%2?"#893d272c":"#ffcd7888",U[0]+j*T,U[1]+(J[1]-U[1])*j+Ai(Q*ae*.06)*u*.44,T*.062,1.6)}}if(L){a.save(),a.globalCompositeOperation="overlay",a.globalAlpha=.5;let Q=T*8/512,U=k.s%8*T;a.translate(-U,m),a.scale(Q,Q*.43),v(L,U/Q,0,l/Q,(u-m)/(Q*.43)),a.restore()}A("#59311d6e",l*.51,m+q*T,T*2.4,T*.092),D(k)}function Ee(k){let q=G(k.x,De(k.x,k.s),k.s);if(!q)return;let[N,Q,U]=q;if(N<-U*3||N>l+U*3||Q<-U*4)return;let J={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[k.kind],K=ke((k.s-M.s)*.014,1,2.5);if(a.save(),a.translate(N,Q),a.scale(U,U),A("#491c1088",0,.04,1.45,.22),J){v(J+"33",-.49,-6,.98,5),v(Ke,-.8,-1.35,1.6,1.35);for(let Y of[-1,1])v(ln,Y*.66-.07,-1.33,.14,1.28),v(J,Y*.49-.035,-1.27,.07,1.16);v(J,-.81,-1.3,1.62,.14),A(Ke,0,-2.4*K,.75*K),A(J,0,-2.4*K,.68*K),S({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[k.kind],0,-2.09*K,.87*K,Ke)}else{if(k.kind==="tires")for(let Y=0;Y<3;Y++)v(Y===1?"#38373a":Ke,-.85,-.36*(Y+1),1.7,.33),A(ln,0,-.36*(Y+1),.85,.079);else if(k.kind==="barrel"){v("#a44129",-.56,-1.24,1.12,1.24),A(ln,0,-1.24,.56,.1);for(let Y of[.3,.93])v(Ct,-.58,-Y,1.16,.09)}else{v("#42342f",-1,-.94,2,.94),v(ln,-.66,-1.22,1,.42);for(let Y=-3;Y<=3;Y++)v(Ct,Y*.19,-.87,.06,.74)}_("#ffc756",0,-2.83*K,.73*K,-1.53*K,-.73*K,-1.53*K),S("!",0,-1.71*K,.91*K,Ke)}a.restore()}function Ie(k){for(let q of[-1,1]){let N=gt(k.s)+q*Xt(k.s),Q=G(N,De(N,k.s),k.s);if(!Q)continue;let[U,J,K]=Q;v(Ke,U-.12*K,J-4*K,.24*K,4*K),v("#ffbb26",U-.65*K,J-4*K,1.3*K,2.3*K);for(let Y of[3.8,3])w(Ke,K*.24,U-.54*K,J-(Y-.52)*K,U,J-Y*K),w(Ke,K*.24,U,J-Y*K,U+.54*K,J-(Y-.52)*K)}}function Z(k,q,N){let Q=N===3?18:N===1?13.8:N===4?7.8:10.25,U=N===3?2.68:N===1?6.18:N===4?3.13:4.15;f=N===3?wi(l*1.66,u*2.18):wi(l*.89,u*.93)*(1-q.v*.00155-q.boost*.041),d=q.x-Q*x,p=q.s-Q;let J=ke(q.pitch,-.25,.24)*.56;g=gi(q.y+U-J*Q,De(d,p)+1.6),y=u*(N===3?.75:.787)-(g-q.y)*f/Q,O();let K=k.list.filter(j=>!j.out&&!j.reboot&&j.s>p+2.4&&j.s<M.s+278&&(!j.done||j===q)).sort((j,de)=>j.s-de.s);if(!k.test){for(let j=q.cursor;j<Tt.length&&Tt[j].s-q.s<210;j++)k.spent.includes(j)||K.push(Tt[j]);for(let[j,,de]of li){let Ue=j-de*.57;Ue>q.s-5&&Ue<q.s+212&&K.push({kind:"jump",s:Ue})}K.sort((j,de)=>j.s-de.s)}ce=Bo(q.x-gt(q.s))>12;let Y=qn(q.s+280),ae=re(Y);for(let j=Y-1;j>p+.29;j--){let de=j-q.s,Ue=de>130?8:de>60?4:de>24?2:1;if(j%Ue&&j!==46)continue;let Fe=re(j);for(pe(j,ae,Fe),ae=Fe;K.length&&K[K.length-1].s>=j;){let Le=K.pop();Le.kind==="jump"?Ie(Le):Le.kind?Ee(Le):B(Le,Le===q?k.service:null)}}}function te(k,q,N,Q){i=k.series||0,l=innerWidth,u=innerHeight;let U=wi(devicePixelRatio,1.6,2048/l);(c.width!==qn(l*U)||c.height!==qn(u*U))&&(c.width=qn(l*U),c.height=qn(u*U)),a.setTransform(U,0,0,U,0,0),M=q,h=Q===2,x+=(Math.tan(q.yaw*.89)-x)*(1-Math.exp(-N*7.2)),f=u*.91,a.save(),e&&Se(k),h?Pe(q):Z(k,q,Q);for(let K of k.list)!K.out&&!K.reboot&&(!h||K===q)&&Bo(K.s-q.s)<125&&se(K,N);$(N),e&&ge(k,N);let J=a.createRadialGradient(l*.5,u*.48,u*.25,l*.5,u*.48,Math.hypot(l,u)*.55);J.addColorStop(0,"#06101d00"),J.addColorStop(1,"#07101c55"),v(J,0,0,l,u),a.restore()}function _e(){be=null,X.length=W.length=me=0,x=0,ie=[],V=[],M=null}return{draw:te,project:H,reset:_e}}var E0=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return g4(e).buffer}};function g4(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function P0(n){return new C0(n).unpack()}function I0(n){let e=new R0,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var C0=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",s,o;for(;i<e;)s=t[i],s<160?(o=s,i++):(s^192)<32?(o=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(o=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},R0=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),o=2**32,c=t<<31|i+1023<<20|s/o&1048575,a=s%o;this._bufferBuilder.append(203),this.pack_int32(c),this.pack_int32(a)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let o=t[s];if(e.hasOwnProperty(o)){this.pack(o);let c=this.pack(e[o]);if(c instanceof Promise)return c.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new E0,this._textEncoder=new TextEncoder}};var _x=!0,bx=!0;function _c(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Zr(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Xl("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(c,a){if(c!==e)return s.apply(this,arguments);let l=u=>{let f=t(u);f&&(a.handleEvent?a.handleEvent(f):a(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(a,l),s.apply(this,[c,l])};let o=r.removeEventListener;r.removeEventListener=function(c,a){if(c!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(a))return o.apply(this,arguments);let l=this._eventMap[e].get(a);return this._eventMap[e].delete(a),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[c,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(c){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),c&&this.addEventListener(e,this["_on"+e]=c)},enumerable:!0,configurable:!0})}function Sx(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(_x=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Mx(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(bx=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Xl(){if(typeof window=="object"){if(_x)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function bc(n,e){bx&&console.warn(n+" is deprecated, please use "+e+" instead.")}function Tx(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(_c(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(_c(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(_c(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=_c(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function yx(n){return Object.prototype.toString.call(n)==="[object Object]"}function L0(n){return yx(n)?Object.keys(n).reduce(function(e,t){let i=yx(n[t]),r=i?L0(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function D0(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?D0(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{D0(n,n.get(r),t)})}))}function k0(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{n.forEach(c=>{c.type===i&&c.trackId===o.id&&D0(n,c,r)})}),r}var Zh={};cu(Zh,{fixNegotiationNeeded:()=>z0,shimAddTrackRemoveTrack:()=>B0,shimAddTrackRemoveTrackWithNative:()=>Ax,shimGetSendersWithDtmf:()=>N0,shimGetUserMedia:()=>Yh,shimMediaStream:()=>U0,shimOnTrack:()=>F0,shimPeerConnection:()=>$h,shimSenderReceiverGetStats:()=>O0});var wx=Xl;function Yh(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(c){if(typeof c!="object"||c.mandatory||c.optional)return c;let a={};return Object.keys(c).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof c[l]=="object"?c[l]:{ideal:c[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let f=function(d,p){return d?d+p.charAt(0).toUpperCase()+p.slice(1):p==="deviceId"?"sourceId":p};if(u.ideal!==void 0){a.optional=a.optional||[];let d={};typeof u.ideal=="number"?(d[f("min",l)]=u.ideal,a.optional.push(d),d={},d[f("max",l)]=u.ideal,a.optional.push(d)):(d[f("",l)]=u.ideal,a.optional.push(d))}u.exact!==void 0&&typeof u.exact!="number"?(a.mandatory=a.mandatory||{},a.mandatory[f("",l)]=u.exact):["min","max"].forEach(d=>{u[d]!==void 0&&(a.mandatory=a.mandatory||{},a.mandatory[f(d,l)]=u[d])})}),c.advanced&&(a.optional=(a.optional||[]).concat(c.advanced)),a},r=function(c,a){if(e.version>=61)return a(c);if(c=JSON.parse(JSON.stringify(c)),c&&typeof c.audio=="object"){let l=function(u,f,d){f in u&&!(d in u)&&(u[d]=u[f],delete u[f])};c=JSON.parse(JSON.stringify(c)),l(c.audio,"autoGainControl","googAutoGainControl"),l(c.audio,"noiseSuppression","googNoiseSuppression"),c.audio=i(c.audio)}if(c&&typeof c.video=="object"){let l=c.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete c.video.facingMode;let f;if(l.exact==="environment"||l.ideal==="environment"?f=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let p=d.find(g=>f.some(y=>g.label.toLowerCase().includes(y)));return!p&&d.length&&f.includes("back")&&(p=d[d.length-1]),p&&(c.video.deviceId=l.exact?{exact:p.deviceId}:{ideal:p.deviceId}),c.video=i(c.video),wx("chrome: "+JSON.stringify(c)),a(c)})}c.video=i(c.video)}return wx("chrome: "+JSON.stringify(c)),a(c)},s=function(c){return e.version>=64?c:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[c.name]||c.name,message:c.message,constraint:c.constraint||c.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(c,a,l){r(c,u=>{t.webkitGetUserMedia(u,a,f=>{l&&l(s(f))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let c=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(a){return r(a,l=>c(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(s(u))))}}}function U0(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function F0(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(a=>a.track&&a.track.id===s.track.id):o={track:s.track};let c=new Event("track");c.track=s.track,c.receiver=o,c.transceiver={receiver:o},c.streams=[r.stream],this.dispatchEvent(c)}),r.stream.getTracks().forEach(s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(a=>a.track&&a.track.id===s.id):o={track:s};let c=new Event("track");c.track=s,c.receiver=o,c.transceiver={receiver:o},c.streams=[r.stream],this.dispatchEvent(c)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Zr(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function N0(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(c,a){let l=r.apply(this,arguments);return l||(l=e(this,c),this._senders.push(l)),l};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(c){s.apply(this,arguments);let a=this._senders.indexOf(c);a!==-1&&this._senders.splice(a,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(o=>{let c=this._senders.find(a=>a.track===o);c&&this._senders.splice(this._senders.indexOf(c),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function O0(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(c=>c._pc=this),o});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=r.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(c=>k0(c,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let s=i.apply(this,[]);return s.forEach(o=>o._pc=this),s}),Zr(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(o=>k0(o,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],s,o,c;return this.getSenders().forEach(a=>{a.track===r&&(s?c=!0:s=a)}),this.getReceivers().forEach(a=>(a.track===r&&(o?c=!0:o=a),a.track===r)),c||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Ax(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,c){if(!c)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let a=e.apply(this,arguments);return this._shimmedLocalStreams[c.id]?this._shimmedLocalStreams[c.id].indexOf(a)===-1&&this._shimmedLocalStreams[c.id].push(a):this._shimmedLocalStreams[c.id]=[c,a],a};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(f=>f.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let c=this.getSenders();t.apply(this,arguments);let a=this.getSenders().filter(l=>c.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(a)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(c=>{let a=this._shimmedLocalStreams[c].indexOf(o);a!==-1&&this._shimmedLocalStreams[c].splice(a,1),this._shimmedLocalStreams[c].length===1&&delete this._shimmedLocalStreams[c]}),r.apply(this,arguments)}}function B0(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Ax(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(f=>this._reverseStreams[f.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(f=>{if(this.getSenders().find(p=>p.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let f=new n.MediaStream(u.getTracks());this._streams[u.id]=f,this._reverseStreams[f.id]=u,u=f}i.apply(this,[u])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(y=>y===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(y=>y.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[f.id];if(g)g.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let y=new n.MediaStream([u]);this._streams[f.id]=y,this._reverseStreams[y.id]=f,this.addStream(y)}return this.getSenders().find(y=>y.track===u)};function s(l,u){let f=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let p=l._reverseStreams[d],g=l._streams[p.id];f=f.replace(new RegExp(g.id,"g"),p.id)}),new RTCSessionDescription({type:u.type,sdp:f})}function o(l,u){let f=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let p=l._reverseStreams[d],g=l._streams[p.id];f=f.replace(new RegExp(p.id,"g"),g.id)}),new RTCSessionDescription({type:u.type,sdp:f})}["createOffer","createAnswer"].forEach(function(l){let u=n.RTCPeerConnection.prototype[l],f={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[g=>{let y=s(this,g);d[0].apply(null,[y])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):u.apply(this,arguments).then(g=>s(this,g))}};n.RTCPeerConnection.prototype[l]=f[l]});let c=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?c.apply(this,arguments):(arguments[0]=o(this,arguments[0]),c.apply(this,arguments))};let a=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=a.get.apply(this);return l.type===""?l:s(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(p=>{this._streams[p].getTracks().find(y=>u.track===y)&&(d=this._streams[p])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function $h(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function z0(n,e){e.version>102||Zr(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var jh={};cu(jh,{shimAddTransceiver:()=>Y0,shimCreateAnswer:()=>J0,shimCreateOffer:()=>Z0,shimGetDisplayMedia:()=>Ex,shimGetParameters:()=>$0,shimGetStats:()=>G0,shimGetUserMedia:()=>Jh,shimOnTrack:()=>V0,shimPeerConnection:()=>Kh,shimRTCDataChannel:()=>q0,shimReceiverGetStats:()=>W0,shimRemoveStream:()=>X0,shimSenderGetStats:()=>H0});function Jh(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){bc("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(o,c,a){c in o&&!(a in o)&&(o[a]=o[c],delete o[c])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let c=o.apply(this,arguments);return r(c,"mozAutoGainControl","autoGainControl"),r(c,"mozNoiseSuppression","noiseSuppression"),c}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(c){return this.kind==="audio"&&typeof c=="object"&&(c=JSON.parse(JSON.stringify(c)),r(c,"autoGainControl","mozAutoGainControl"),r(c,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[c])}}}}function Ex(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function V0(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Kh(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function G0(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[s,o,c]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(a=>{if(e.version<53&&!o)try{a.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;a.forEach((u,f)=>{a.set(f,Object.assign({},u,{type:t[u.type]||u.type}))})}return a}).then(o,c)}}function H0(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function W0(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),Zr(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function X0(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){bc("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function q0(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Y0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(c=>{if("rid"in c&&!/^[a-z0-9]{0,16}$/i.test(c.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in c&&!(parseFloat(c.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in c&&!(parseFloat(c.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(s){let{sender:c}=o,a=c.getParameters();(!("encodings"in a)||a.encodings.length===1&&Object.keys(a.encodings[0]).length===0)&&(a.encodings=r,c.sendEncodings=r,this.setParametersPromises.push(c.setParameters(a).then(()=>{delete c.sendEncodings}).catch(()=>{delete c.sendEncodings})))}return o})}function $0(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function Z0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function J0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Qh={};cu(Qh,{shimAudioContext:()=>rm,shimCallbacksAPI:()=>Q0,shimConstraints:()=>Cx,shimCreateOfferLegacy:()=>im,shimGetUserMedia:()=>em,shimLocalStreamsAPI:()=>K0,shimRTCIceServerUrls:()=>tm,shimRemoteStreamsAPI:()=>j0,shimTrackEventTransceiver:()=>nm});function K0(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function j0(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);let o=new Event("addstream");o.stream=s,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function Q0(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,u){let f=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[f]);return u?(d.then(l,u),Promise.resolve()):d},e.createAnswer=function(l,u){let f=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[f]);return u?(d.then(l,u),Promise.resolve()):d};let c=function(a,l,u){let f=r.apply(this,[a]);return u?(f.then(l,u),Promise.resolve()):f};e.setLocalDescription=c,c=function(a,l,u){let f=s.apply(this,[a]);return u?(f.then(l,u),Promise.resolve()):f},e.setRemoteDescription=c,c=function(a,l,u){let f=o.apply(this,[a]);return u?(f.then(l,u),Promise.resolve()):f},e.addIceCandidate=c}function em(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(Cx(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}.bind(e))}function Cx(n){return n&&n.video!==void 0?Object.assign({},n,{video:L0(n.video)}):n}function tm(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let s=[];for(let o=0;o<i.iceServers.length;o++){let c=i.iceServers[o];c.urls===void 0&&c.url?(bc("RTCIceServer.url","RTCIceServer.urls"),c=JSON.parse(JSON.stringify(c)),c.urls=c.url,delete c.url,s.push(c)):s.push(i.iceServers[o])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function nm(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function im(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function rm(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var am={};cu(am,{removeExtmapAllowMixed:()=>nd,shimAddIceCandidateNullOrEmpty:()=>Zl,shimConnectionState:()=>td,shimMaxMessageSize:()=>Yl,shimParameterlessSetLocalDescription:()=>Jl,shimRTCIceCandidate:()=>ql,shimRTCIceCandidateRelayProtocol:()=>ed,shimSendThrowTypeError:()=>$l});var Sc=Um(om());function ql(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),s=Sc.default.parseCandidate(i.candidate);for(let o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Zr(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function ed(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Zr(n,"icecandidate",e=>{if(e.candidate){let t=Sc.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Yl(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(c){if(!c||!c.sdp)return!1;let a=Sc.default.splitSections(c.sdp);return a.shift(),a.some(l=>{let u=Sc.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(c){let a=c.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(a===null||a.length<2)return-1;let l=parseInt(a[1],10);return l!==l?-1:l},r=function(c){let a=65536;return e.browser==="firefox"&&(e.version<57?c===-1?a=16384:a=2147483637:e.version<60?a=e.version===57?65535:65536:a=2147483637),a},s=function(c,a){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=Sc.default.matchPrefix(c.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&a!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:a}=this.getConfiguration();a==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let a=i(arguments[0]),l=r(a),u=s(arguments[0],a),f;l===0&&u===0?f=Number.POSITIVE_INFINITY:l===0||u===0?f=Math.max(l,u):f=Math.min(l,u);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return f}}),this._sctp=d}return o.apply(this,arguments)}}function $l(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let o=r.send;r.send=function(){let a=arguments[0],l=a.length||a.size||a.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let s=i.apply(this,arguments);return t(s,this),s},Zr(n,"datachannel",r=>(t(r.channel,r.target),r))}function td(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function nd(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function Zl(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Jl(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var x4=Um(om());function Rx({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Xl,i=Tx(n),r={browserDetails:i,commonShim:am,extractVersion:_c,disableLog:Sx,disableWarnings:Mx,sdp:x4};switch(i.browser){case"chrome":if(!Zh||!$h||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=Zh,Zl(n,i),Jl(n,i),Yh(n,i),U0(n,i),$h(n,i),F0(n,i),B0(n,i),N0(n,i),O0(n,i),z0(n,i),ql(n,i),ed(n,i),td(n,i),Yl(n,i),$l(n,i),nd(n,i);break;case"firefox":if(!jh||!Kh||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=jh,Zl(n,i),Jl(n,i),Jh(n,i),Kh(n,i),G0(n,i),V0(n,i),X0(n,i),H0(n,i),W0(n,i),q0(n,i),Y0(n,i),$0(n,i),Z0(n,i),J0(n,i),ql(n,i),td(n,i),Yl(n,i),$l(n,i);break;case"safari":if(!Qh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Qh,Zl(n,i),Jl(n,i),tm(n,i),im(n,i),Q0(n,i),K0(n,i),j0(n,i),nm(n,i),em(n,i),rm(n,i),ql(n,i),ed(n,i),Yl(n,i),$l(n,i),nd(n,i);break;default:t("Unsupported browser!");break}return r}var v4=Rx({window:typeof window>"u"?void 0:window}),cm=v4;function Vo(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var rd=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),s=0,o=0;for(;o<i;){let c=Math.min(i,o+this.chunkedMTU),a=e.slice(o,c),l={__peerData:this._dataCount,n:s,data:a,total:r};t.push(l),o=c,s++}return this._dataCount++,t}}};function y4(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}var lm=cm.default||cm,Kl=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return lm.browserDetails.browser}getVersion(){return lm.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=lm.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},_4=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Ix=()=>Math.random().toString(36).slice(2),Px={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},um=class extends rd{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Px,this.browser=Kl.getBrowser(),this.browserVersion=Kl.getVersion(),this.pack=I0,this.unpack=P0,this.supports=(function(){let t={browser:Kl.isBrowserSupported(),webRTC:Kl.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Px),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!Kl.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=_4,this.randomToken=Ix}},Ei=new um,b4="PeerJS: ";var fm=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[b4,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Ye=new fm,ym={},S4=Object.prototype.hasOwnProperty,vi="~";function Ql(){}Object.create&&(Ql.prototype=Object.create(null),new Ql().__proto__||(vi=!1));function M4(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Dx(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new M4(t,i||n,r),o=vi?vi+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],s]:n._events[o].push(s):(n._events[o]=s,n._eventsCount++),n}function id(n,e){--n._eventsCount===0?n._events=new Ql:delete n._events[e]}function ii(){this._events=new Ql,this._eventsCount=0}ii.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)S4.call(t,i)&&e.push(vi?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};ii.prototype.listeners=function(e){var t=vi?vi+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,o=new Array(s);r<s;r++)o[r]=i[r].fn;return o};ii.prototype.listenerCount=function(e){var t=vi?vi+e:e,i=this._events[t];return i?i.fn?1:i.length:0};ii.prototype.emit=function(e,t,i,r,s,o){var c=vi?vi+e:e;if(!this._events[c])return!1;var a=this._events[c],l=arguments.length,u,f;if(a.fn){switch(a.once&&this.removeListener(e,a.fn,void 0,!0),l){case 1:return a.fn.call(a.context),!0;case 2:return a.fn.call(a.context,t),!0;case 3:return a.fn.call(a.context,t,i),!0;case 4:return a.fn.call(a.context,t,i,r),!0;case 5:return a.fn.call(a.context,t,i,r,s),!0;case 6:return a.fn.call(a.context,t,i,r,s,o),!0}for(f=1,u=new Array(l-1);f<l;f++)u[f-1]=arguments[f];a.fn.apply(a.context,u)}else{var d=a.length,p;for(f=0;f<d;f++)switch(a[f].once&&this.removeListener(e,a[f].fn,void 0,!0),l){case 1:a[f].fn.call(a[f].context);break;case 2:a[f].fn.call(a[f].context,t);break;case 3:a[f].fn.call(a[f].context,t,i);break;case 4:a[f].fn.call(a[f].context,t,i,r);break;default:if(!u)for(p=1,u=new Array(l-1);p<l;p++)u[p-1]=arguments[p];a[f].fn.apply(a[f].context,u)}}return!0};ii.prototype.on=function(e,t,i){return Dx(this,e,t,i,!1)};ii.prototype.once=function(e,t,i){return Dx(this,e,t,i,!0)};ii.prototype.removeListener=function(e,t,i,r){var s=vi?vi+e:e;if(!this._events[s])return this;if(!t)return id(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!i||o.context===i)&&id(this,s);else{for(var c=0,a=[],l=o.length;c<l;c++)(o[c].fn!==t||r&&!o[c].once||i&&o[c].context!==i)&&a.push(o[c]);a.length?this._events[s]=a.length===1?a[0]:a:id(this,s)}return this};ii.prototype.removeAllListeners=function(e){var t;return e?(t=vi?vi+e:e,this._events[t]&&id(this,t)):(this._events=new Ql,this._eventsCount=0),this};ii.prototype.off=ii.prototype.removeListener;ii.prototype.addListener=ii.prototype.on;ii.prefixed=vi;ii.EventEmitter=ii;ym=ii;var Go={};Vo(Go,"ConnectionType",()=>js);Vo(Go,"PeerErrorType",()=>vn);Vo(Go,"BaseConnectionErrorType",()=>hm);Vo(Go,"DataConnectionErrorType",()=>_m);Vo(Go,"SerializationType",()=>ud);Vo(Go,"SocketEventType",()=>Ks);Vo(Go,"ServerMessageType",()=>ni);var js=(function(n){return n.Data="data",n.Media="media",n})({}),vn=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),hm=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),_m=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),ud=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Ks=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),ni=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Lx="1.5.5",dm=class extends ym.EventEmitter{constructor(e,t,i,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let c=e?"wss://":"ws://";this._baseUrl=c+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Lx),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Ye.log("Server message received:",s)}catch{Ye.log("Invalid server message",r.data);return}this.emit(Ks.Message,s)},this._socket.onclose=r=>{this._disconnected||(Ye.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Ks.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ye.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ye.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:ni.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Ks.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},sd=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===js.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ye.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Ye.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ye.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:ni.Candidate,payload:{candidate:o.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ye.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(hm.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ye.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(hm.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ye.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ye.log("Listening for data channel"),e.ondatachannel=o=>{Ye.log("Received data channel");let c=o.channel;s.getConnection(t,i)._initializeDataChannel(c)},Ye.log("Listening for remote stream"),e.ontrack=o=>{Ye.log("Received remote stream");let c=o.streams[0],a=s.getConnection(t,i);if(a.type===js.Media){let l=a;this._addStreamToMediaConnection(c,l)}}}cleanup(){Ye.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Ye.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ye.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===js.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:ni.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(vn.WebRTC,r),Ye.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(vn.WebRTC,i),Ye.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Ye.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ye.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:ni.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(vn.WebRTC,r),Ye.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(vn.WebRTC,i),Ye.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;Ye.log("Setting remote description",t);let s=this;try{await i.setRemoteDescription(t),Ye.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(vn.WebRTC,o),Ye.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ye.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ye.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(vn.WebRTC,t),Ye.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ye.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ye.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ye.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},od=class extends ym.EventEmitter{emitError(e,t){Ye.error("Error:",t),this.emit("error",new pm(`${e}`,t))}},pm=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},ad=class extends od{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},cd=class n extends ad{static#e=this.ID_PREFIX="mc_";get type(){return js.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Ei.randomToken(),this._negotiator=new sd(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ye.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ye.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ye.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case ni.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case ni.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ye.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ye.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},mm=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:o}=this._options,c=new URL(`${t}://${i}:${r}${s}${o}/${e}`);return c.searchParams.set("ts",`${Date.now()}${Math.random()}`),c.searchParams.set("version",Lx),fetch(c.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ye.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Ei.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Ei.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ye.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},ld=class n extends ad{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return js.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+Ix(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new sd(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ye.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ye.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ye.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(_m.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case ni.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case ni.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ye.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},eu=class extends ld{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>ld.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ye.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},jl=class extends eu{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new rd,this.serialization=ud.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=P0(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=y4(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=I0(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ye.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},gm=class extends eu{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=ud.None}},xm=class extends eu{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Ei.chunkedMTU){this.emitError(_m.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=ud.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var vm=class n extends od{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:gm,json:xm,binary:jl,"binary-utf8":jl,default:jl},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Ei.CLOUD_HOST,port:Ei.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Ei.randomToken(),config:Ei.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Ei.CLOUD_HOST?this._options.secure=Ei.isSecure():this._options.host==Ei.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ye.setLogFunction(this._options.logFunction),Ye.logLevel=this._options.debug||0,this._api=new mm(t),this._socket=this._createServerConnection(),!Ei.supports.audioVideo&&!Ei.supports.data){this._delayedAbort(vn.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Ei.validateId(i)){this._delayedAbort(vn.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(vn.ServerError,r))}_createServerConnection(){let e=new dm(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Ks.Message,t=>{this._handleMessage(t)}),e.on(Ks.Error,t=>{this._abort(vn.SocketError,t)}),e.on(Ks.Disconnected,()=>{this.disconnected||(this.emitError(vn.Network,"Lost connection to server."),this.disconnect())}),e.on(Ks.Close,()=>{this.disconnected||this._abort(vn.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case ni.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case ni.Error:this._abort(vn.ServerError,i.msg);break;case ni.IdTaken:this._abort(vn.UnavailableID,`ID "${this.id}" is taken`);break;case ni.InvalidKey:this._abort(vn.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case ni.Leave:Ye.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case ni.Expire:this.emitError(vn.PeerUnavailable,`Could not connect to peer ${r}`);break;case ni.Offer:{let s=i.connectionId,o=this.getConnection(r,s);if(o&&(o.close(),Ye.warn(`Offer received for existing Connection ID:${s}`)),i.type===js.Media){let a=new cd(r,this,{connectionId:s,_payload:i,metadata:i.metadata});o=a,this._addConnection(r,o),this.emit("call",a)}else if(i.type===js.Data){let a=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=a,this._addConnection(r,o),this.emit("connection",a)}else{Ye.warn(`Received malformed connection type:${i.type}`);return}let c=this._getMessages(s);for(let a of c)o.handleMessage(a);break}default:{if(!i){Ye.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=i.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):Ye.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ye.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(vn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ye.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(vn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ye.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new cd(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Ye.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ye.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ye.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ye.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ye.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ye.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(vn.ServerError,t))}};var kx=vm;var Pt=n=>document.getElementById(n),T4="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",fd=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>T4[e%32]).join(""),Fx=n=>typeof n=="string"?n.replace(/[^a-zA-Z0-9 _.-]/g,"").trim().slice(0,14):"",bm=n=>({name:Fx(n?.name)||"Racer",model:Number.isInteger(n?.model)&&ar[n.model]?n.model:0}),dd="x s y v vx vy yaw steer pitch roll air land charge boost hp hit shield shot ram dir beam dx dy kos done reboot reset bot cursor lives out nitro fury event flash round ammo target wreck launchV launchX slot ttl jam use used useT det ox oy os tx ty ts fogT fx fs mgLevel rocketT rx ry rs ex ey es exploded".split(" "),w4=dd.concat("cut"),Sm=n=>n.royale?w4:dd,A4=dd.indexOf("done"),E4=dd.indexOf("out"),Ux=n=>({type:"frame",spent:n.spent.slice(),t:n.t,royale:!!n.royale,nextCut:n.nextCut||0,lastCut:n.lastCut?[n.lastCut.i,n.lastCut.s,n.lastCut.t]:null,data:n.list.map(e=>Sm(n).map(t=>Math.round((e[t]??0)*1e3)))}),C4=n=>Number.isFinite(n.t)&&Array.isArray(n.spent)&&n.spent.length<=Tt.length&&n.spent.every(e=>Number.isInteger(e)&&Tt[e]?.kind==="barrel")&&(!n.royale||Number.isInteger(n.nextCut)&&n.nextCut>=1e3&&n.nextCut<=12e3&&(n.lastCut===null||Array.isArray(n.lastCut)&&n.lastCut.length===3&&Number.isInteger(n.lastCut[0])&&n.lastCut[0]>=0&&n.lastCut[0]<10&&Number.isFinite(n.lastCut[1])&&Number.isFinite(n.lastCut[2])))&&Array.isArray(n.data)&&n.data.length>=2&&n.data.length<=10&&n.data.every(e=>Array.isArray(e)&&e.length===Sm(n).length&&e.every(t=>Number.isSafeInteger(t)&&Math.abs(t)<1e9)),R4="Keep this tab open until everyone finishes.",P4={full:"All 10 seats are taken.",racing:"This race has already started.",left:"The host closed the room."},hd=class{constructor({show:e,launch:t,quit:i,model:r,series:s=()=>0,notice:o}){Object.assign(this,{show:e,launch:t,quit:i,model:r,series:s,notice:o}),globalThis.addEventListener?.("pagehide",()=>this.close())}open(e="",t=""){this.close(),this.show(`<h3><em></em>Multiplayer</h3>
      <p id="netInfo" role="status"></p>
      <label for="driverName">Driver name</label>
      <input id="driverName" maxlength="14" autocomplete="off" spellcheck="false" placeholder="Call sign">
      <button class="primary big" id="createRoom">Create room</button>
      <form id="joinForm" style="margin-top:22px">
       <label for="roomKey">Have a room code?</label>
       <div style="display:flex;gap:10px;margin:7px 0">
        <input id="roomKey" style="margin:0;text-transform:uppercase;letter-spacing:.14em;min-width:0;flex:1" maxlength="6" autocomplete="off" spellcheck="false" placeholder="6 letters or digits">
        <button style="padding:0 16px">Join room</button>
       </div>
      </form>
      <p>Up to 10 drivers. The host picks the vehicle class in the garage. Each driver keeps their selected slot. Online rooms use PeerJS and a direct browser connection.</p>`),Pt("netInfo").textContent=e,e&&(Pt("netInfo").style.color="#ff9657"),Pt("driverName").value=this.name||"Driver "+fd(3),Pt("roomKey").value=t,Pt("createRoom").onclick=()=>this.connect(!0,fd(6)),Pt("joinForm").onsubmit=i=>{i.preventDefault();let r=Pt("roomKey").value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(r)){Pt("netInfo").textContent="Enter the six-character code from your host.",Pt("roomKey").focus();return}this.connect(!1,r)}}connect(e,t){this.name=Fx(Pt("driverName").value)||"Driver "+fd(3);let i=bm({name:this.name,model:this.model()});this.close();let r=this.session={host:e,code:t,me:i,series:Md(this.series()),royale:e,seed:e?crypto.getRandomValues(new Uint32Array(1))[0]:0,id:e?"host":fd(16),key:"dustriot-v5-"+t,links:new Map,drivers:[i],index:0,created:performance.now(),frames:[],pedals:[],keys:new Array(10).fill(0),acc:0,sendIn:0,status:"Connecting online\u2026"},s=globalThis.location?.protocol==="https:"?location.origin+location.pathname+"#room="+t:"";if(this.show(`<h3><em></em>${e?"Race room":"Join race"}</h3>
      <div class="line" style="flex-wrap:wrap"><div id="code" style="user-select:all"></div>
       <div style="display:flex;gap:6px;font-size:13px"><button id="copy">Copy code</button>
       ${s?'<button id="copyInvite" style="padding:10px">Copy invite</button>':""}</div>
      </div>
      ${e?'<div class="tabs" role="group" aria-label="Race mode" style="margin-top:14px;gap:8px"><button type="button" id="roomRoyale">Battle royale</button><button type="button" id="roomRace">Standard race</button></div>':'<h4 id="roomMode"></h4>'}
      <p id="modeHelp"></p>
      <p id="netStatus" role="status">Looking for the host\u2026</p>
      <div id="drivers"></div>
      <p id="netHelp"></p>
      ${e?'<button id="launchRoom" class="big primary">Start race</button>':""}`),Pt("code")&&(Pt("code").textContent=t),s&&Pt("copyInvite")&&(Pt("copyInvite").onclick=async o=>{let c=o.currentTarget;try{await navigator.clipboard.writeText(s),c.textContent="Copied"}catch{if(r!==this.session||r.sim)return;let a=Pt("inviteUrl");a||(a=document.createElement("input"),a.id="inviteUrl",a.readOnly=!0,a.setAttribute("aria-label","Select and copy room link"),Pt("netStatus").before(a)),a.value=s,a.select(),c.textContent="Ctrl / \u2318 C"}}),Pt("copy").onclick=async o=>{let c=o.currentTarget;try{await navigator.clipboard.writeText(t),c.textContent="Copied"}catch{let a=document.createRange();a.selectNodeContents(Pt("code"));let l=getSelection();l.removeAllRanges(),l.addRange(a),c.textContent="Ctrl / \u2318 C"}},e){for(let o of["roomRace","roomRoyale"])Pt(o)&&(Pt(o).onclick=()=>{r.sim||r!==this.session||(r.royale=o==="roomRoyale",this.roster(r))});Pt("launchRoom").onclick=()=>{r.sim||r!==this.session||(this.roster(r,!0),this.begin(r))},this.roster(r)}r.timer=setInterval(()=>this.heartbeat(r),500);try{r.channel=new BroadcastChannel(r.key),r.channel.onmessage=({data:o})=>{if(r!==this.session||o?.to!==r.id||typeof o.from!="string")return;let c=o.from;e&&/^[A-Z2-9]{16}$/.test(c)&&o.body?.type==="hello"&&r.links.size<20&&!r.links.has(c)&&this.link(r,c,null);let a=r.links.get(c);a&&!a.conn&&this.receive(r,a,o.body)}}catch{}e?this.network(r):(r.channel&&this.link(r,"host",null),r.dial=setTimeout(()=>{!r.connected&&r===this.session&&this.network(r)},r.channel?650:0))}network(e){let t=()=>{e!==this.session||e.sim||(e.host?(e.status="Online unavailable. Only tabs in this browser can join.",!e.channel&&!e.links.size?this.open("Could not open a room. Try a different browser or network."):this.display(e)):e.connected||this.open("Room unreachable. Check the code and internet connection, then retry.",e.code))};try{let i=e.peer=new kx(e.host?e.key:void 0,{debug:0,secure:!0});i.on("error",r=>{if(e===this.session){if(e.host&&r.type==="unavailable-id"&&!e.sim)return this.open("That code is taken. Please create a new room.");(!e.host||!i.open)&&t()}}),i.on("disconnected",t),i.on("connection",r=>{if(e!==this.session||!e.host||e.links.size>=20){r.close();return}this.link(e,r.connectionId,r)}),i.on("open",()=>{if(e===this.session){if(e.host)e.status="Online room \u2022 Share the code with friends.",this.display(e);else if(!e.connected)try{let r=i.connect(e.key,{serialization:"json",reliable:!0});r?this.link(e,"host",r):t()}catch{t()}}})}catch{t()}}link(e,t,i){let r={id:t,conn:i,last:performance.now(),send:o=>{if(i){if(!i.open||o.type==="frame"&&i.dataChannel?.bufferedAmount>24e3)return;try{i.send(o)}catch{}}else e.channel.postMessage({from:e.id,to:t,body:o})}};e.links.set(t,r);let s=()=>{e.host||r.send({type:"hello",driver:e.me})};i?(i.on("open",s),i.on("data",o=>this.receive(e,r,o)),i.on("close",()=>this.drop(e,r)),i.on("error",()=>this.drop(e,r))):s()}receive(e,t,i){if(!(!i||e!==this.session||e.links.get(t.id)!==t)){if(t.last=performance.now(),i.type==="bye")return this.drop(e,t,P4[i.reason]);if(e.host){if(i.type==="hello"&&!t.driver){if(e.sim||e.drivers.length>=10){t.send({type:"bye",reason:e.sim?"racing":"full"}),this.drop(e,t);return}t.driver=bm(i.driver),this.roster(e)}else if(e.sim&&t.driver&&i.type==="keys"&&Number.isInteger(i.mask)){e.keys[t.index]=i.mask&2047;let r=i.analog;e.pedals[t.index]=r&&[r.steer,r.gas,r.brake].every(Number.isFinite)?{steer:ke(r.steer,-1,1),gas:ke(r.gas,0,1),brake:ke(r.brake,0,1)}:null,t.inputAt=t.last}}else if(i.type==="room"&&(!e.sim||i.go&&i.rematch)&&Array.isArray(i.drivers)&&i.drivers.length<=10&&Number.isInteger(i.index)&&i.index>0&&i.index<i.drivers.length){if(i.royale===!0&&(!Number.isInteger(i.seed)||i.seed<0||i.seed>4294967295))return;e.royale=i.royale===!0,e.series=Md(i.series),e.seed=i.seed>>>0,e.connected=!0,e.drivers=i.drivers.map(bm),e.index=i.index,e.status=t.conn?"Connected online":"Connected in this browser",i.go?this.begin(e):this.display(e)}else if(!e.host&&e.sim&&i.type==="frame"&&!!i.royale===e.royale&&C4(i)&&i.data.length===e.sim.list.length){let r=e.frames.at(-1);(!r||i.t>r.t)&&(e.frames.push(i),e.frames.length>12&&e.frames.shift())}}}roster(e,t=!1){let i=[...e.links.values()].filter(r=>r.driver);e.drivers=[e.me,...i.map(r=>r.driver)],i.forEach((r,s)=>{r.index=s+1,r.send({type:"room",series:e.series,drivers:e.drivers,index:r.index,go:t,rematch:t&&!!e.sim,royale:e.royale,seed:e.seed})}),t||this.display(e)}display(e){if(e.sim||e!==this.session||!Pt("drivers"))return;if(Pt("netStatus").textContent=e.status,e.host)for(let i of["roomRace","roomRoyale"]){let r=e.royale===(i==="roomRoyale"),s=Pt(i);s.setAttribute("aria-pressed",String(r)),s.style.borderColor=r?"#ff8c42":"",s.style.color=r?"#ffae68":"",s.style.background=r?"#4d2b1c":""}else Pt("roomMode").textContent=e.connected?e.royale?"Battle royale":"Standard race":"";let t=10-e.drivers.length;Pt("modeHelp").textContent=!e.host&&!e.connected?"":e.royale?"One life. Last place is eliminated each time the leader clears a kilometre. "+(t?t+" AI rival"+(t===1?"":"s")+" fill"+(t===1?"s":"")+" the grid.":"All ten seats are filled."):"Three lives. Race your friends to the 12 km finish.",Pt("drivers").innerHTML=`<h4>${ea[e.series]} \u2022 ${e.drivers.length} / 10</h4>`+e.drivers.map((i,r)=>`<div class="line"><span>${i.name} <small>${r===e.index?"YOU":r===0?"HOST":""}</small></span><span style="color:color-mix(in srgb,#${cr[e.series][i.model].color.toString(16).padStart(6,"0")} 57%,white)">${cr[e.series][i.model].name}</span></div>`).join(""),Pt("netHelp").textContent=e.host?R4:"Waiting for the host to start the race.",e.host&&(Pt("launchRoom").disabled=e.drivers.length<2,Pt("launchRoom").style.opacity=e.drivers.length<2?.62:1,Pt("launchRoom").textContent=e.drivers.length<2?"Waiting for drivers":e.royale?"Start battle royale":"Start race")}canReplay(){let e=this.session;return!!(e?.host&&e.sim&&[...e.links.values()].some(t=>t.driver)&&e.sim.list.every(t=>t.bot||t.done||t.out))}replay(){if(!this.canReplay())return;let e=this.session;e.seed=crypto.getRandomValues(new Uint32Array(1))[0],this.roster(e,!0),this.begin(e)}begin(e){e.acc=e.sendIn=0,e.lastMask=-1,e.frames=[],e.keys.fill(0),e.pedals=[],e.royale?e.sim=Nc(e.drivers[0].model,e.drivers,e.seed):e.sim=ra(e.drivers),e.sim.series=e.series,e.lastTick=performance.now(),e.host||e.frames.push(Ux(e.sim)),this.launch(e.sim,e.index)}heartbeat(e){if(e!==this.session)return;let t=performance.now();if(!e.host&&!e.connected&&t-e.created>13e3)return this.open("The host did not answer. Check the room code or try a different network.",e.code);e.host&&!e.sim&&e.status.startsWith("Connecting")&&t-e.created>9e3&&(e.status="Still trying to connect online. Other tabs can join here.",this.display(e));for(let i of e.links.values()){if(t-i.last>14e3||e.host&&!i.driver&&t-i.last>6e3){this.drop(e,i);continue}e.host&&i.driver&&t-i.inputAt>1e3&&(e.keys[i.index]=0,e.pedals[i.index]=null),(e.host?i.driver:e.connected)&&i.send({type:"ping"})}if(e.host&&e.sim&&t-e.lastTick>270){let i=Math.min((t-e.lastTick)/1e3,1);e.lastTick=t,this.advance(e,0,i)}}tick(e,t,i,r=null){let s=this.session;if(!s||s.sim!==e)return;if(s.lastTick=performance.now(),s.host){this.advance(s,t,i,r);return}(t!==s.lastMask||s.lastTick-s.sent>(r||s.hadAnalog?32:160))&&(s.hadAnalog=!!r,s.links.get("host")?.send({type:"keys",mask:t,analog:r}),s.lastMask=t,s.sent=s.lastTick);let o=s.frames,c=o.at(-1),a=c.t-e.t;for(e.t=ke(e.t+i*ke(1+(a-.067)*3,.84,1.2),o[0].t,c.t);o.length>2&&o[1].t<=e.t;)o.shift();let l=o[0],u=o[1]||l,f=u===l?1:ke((e.t-l.t)/(u.t-l.t),0,1),d=f<.5?l:u;if(e.spent=d.spent,e.royale){e.nextCut=d.nextCut;let p=d.lastCut;e.lastCut=p?{i:p[0],name:e.list[p[0]].name,s:p[1],t:p[2]}:null}e.list.forEach((p,g)=>{let y=l.data[g],x=u.data[g],h=d.data[g][A4]||d.data[g][E4];Sm(e).forEach((M,T)=>{let m=T<10&&!h?y[T]+(x[T]-y[T])*f:d.data[g][T];p[M]=M==="bot"||M==="cut"?!!m:m*.001})}),e.royale&&e.list[0].field&&(e.list[0].field.alive=e.list.reduce((p,g)=>p+ +!g.out,0))}advance(e,t,i,r=null){for(e.pedals[0]=r,e.keys[0]=t,e.acc+=Math.min(i,1);e.acc>=1/120;)xu(e.sim,e.keys,1/120,e.pedals),e.acc-=1/120;if(e.sendIn-=i,e.sendIn<=0){e.sendIn=Math.max(0,e.sendIn+.04);let s=Ux(e.sim);for(let o of e.links.values())o.driver&&o.send(s)}}drop(e,t,i){e!==this.session||e.links.get(t.id)!==t||(e.links.delete(t.id),t.conn&&setTimeout(()=>t.conn.close(),160),e.host?t.driver&&(e.sim?(e.sim.list[t.index].bot=!0,this.notice(t.driver.name+" left. Autopilot engaged.")):this.roster(e)):e.sim?!e.sim.list[e.index].done&&!e.sim.list[e.index].out?this.quit(i||"Connection to host lost."):this.close():this.open(i||"Could not reach the host. Check the code and try again.",e.code))}close(){let e=this.session;if(e){this.session=null,clearInterval(e.timer),clearTimeout(e.dial);for(let t of e.links.values())t.send({type:"bye",reason:"left"});e.channel?.close(),e.peer&&setTimeout(()=>e.peer.destroy(),160)}}};var Mm=n=>({twin:"Twin MG",heavy:"Heavy MG",rocket:"Rocket launcher"})[un(n)],Oe=n=>document.getElementById(n),st=(n,e)=>Oe(n).onclick=e,I4={crown:'<path d="M3 6l5 5 4-8 4 8 5-5-2 11H5zM6 21h12"/>',pad:'<path d="M8 6h8q4 0 5 5l1 6c0 3-3 4-5 1l-2-3H9l-2 3c-2 3-5 2-5-1l1-6q1-5 5-5Z"/><path d="M6 10h4M8 8v4m7-1h.1m2.9-2h.1"/>',screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8m-4-3v3M6 9V8h2m8 6h2v-2"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',sand:'<path d="m1 18 8-12 5 7 3-4 6 9H1zm5-7 3 1 2-2"/>',music:'<path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="6" cy="17.5" rx="3.2" ry="2.7"/><ellipse cx="18" cy="14.5" rx="3.2" ry="2.7"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2c0-6 14-6 14 0v2M16 5c4 0 4 6 0 6m2 3c3 0 4 2 4 5"/>',flag:'<path d="M4 22V3c6-4 11 4 17 0v12c-6 4-11-4-17 0"/><path stroke="none" fill="currentColor" d="M4 3h5v4H4zm5 4h4v4H9zm4-3h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4zm-9-1h5v4H4z"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>'},Em=n=>'<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+I4[n]+"</svg>";document.querySelectorAll("[data-i]").forEach(n=>n.innerHTML=Em(n.dataset.i));async function D4(){let n=Oe("title").getContext("2d");await document.fonts.load("400 400px Title"),n.clearRect(0,0,850,850);for(let i=0;i<2;i++){n.save(),n.font="400 425px Title, Impact, sans-serif";let r=i?"RIOT":"DUST",s=n.measureText(r),o=s.width,c=365/(s.actualBoundingBoxAscent||365);n.translate(i?17:53,i?785:396),n.transform((i?694:733)/o,0,-.145*c,c,0,0),n.fillStyle=i?"#ff6219":"#fff1cf",n.fillText(r,0,0),n.restore()}n.globalCompositeOperation="destination-out";let e=11,t=()=>(e=e*16807%2147483647)/2147483647;for(let i=0;i<21e3;i++){let r=t()*850,s=t()*850,o=t()**6*3+.18;n.fillStyle="rgba(0,0,0,"+(.25+t()*.75)+")",n.fillRect(r,s,o*(t()*2+1),o),i%270===0&&(n.beginPath(),n.moveTo(r,s),n.lineTo(r-t()*95,s+t()*8),n.lineTo(r+20,s+t()*3),n.fill())}n.globalCompositeOperation="source-over"}D4();var yn=0,Ri=new Xh,Fn=!1,ri=null,ze=null,Tr=0,bs=0,tu=0,Er=!1,Yo=!1,nr=0,dn=!1,Ci=!1,md=0,Cm=null,Nx,_n=Oe("pop"),En=new Audio,pd=["chase-a.mp3","chase-b.mp3"],Tc=["Chase Riffs  /  A","Chase Riffs  /  B"],Cn=0,Tm=.49,wr=!1,Nn=n=>{clearTimeout(Nx),Oe("toast").textContent=n,Oe("toast").hidden=!1,Nx=setTimeout(()=>Oe("toast").hidden=!0,2500)};function to(){!Fn&&Cn>=0&&En.play().catch(n=>{n.name!=="AbortError"&&Nn("Audio paused. Open Soundtrack to play.")})}function _s(n){En.pause(),Cn=n,n>=0&&(En.src=pd[n],En.currentTime=0),Oe("music").title=n<0?"Music off":Tc[n]}En.volume=Tm;En.preload="metadata";_s(0);En.onended=()=>{Cn<0||(_s(Cn===2?2:1-Cn),!Ci&&(!Er||Oe("preview"))&&to(),Ho())};En.onerror=()=>{Cn===2?(_s(0),Ho(),Nn("Cannot play this file. Try an MP3 or WAV.")):Nn("Track unavailable. Press B to switch.")};function wc(){Oe("sound").innerHTML="<i>"+Em(Fn?"mute":"volume")+"</i>",Oe("sound").title=Fn?"Unmute":"Mute",En.muted=Fn,Ri.setMuted(Fn),!Fn&&ze&&!Er&&to()}wc();st("sound",()=>{Fn=!Fn,wc()});var Bx=cr.map((n,e)=>n.map((t,i)=>n1(Td(e,i),ta[e][i]))),Yn=1;try{let n=localStorage.getItem("dr-class");n!==null&&/^[0-3]$/.test(n)&&(Yn=Number(n))}catch{}var si=cr[Yn],Ac=Bx[Yn],$o=n=>Td(Yn,n),wm=n=>n%1e3?(n/1e3).toFixed(2):String(n/1e3);function ru(){let n=Ac[yn],e=Math.min(100,n.meters/120);Rr(`<h3><em></em>Suspension</h3><div class="line">${si[yn].name}<span>${wm(n.meters)} km raced</span></div>
 <div class="travel"><b><i style="width:${e}%"></i></b></div>
 <div class="finish"><h4>Shock color</h4><span id="coat" aria-live="polite">${Uc[n.paint]}</span></div>
 <div class="swatches" role="group" aria-label="Shock color">${Uc.map((t,i)=>`<button id="coat${i}" aria-label="${t}" title="${t}" style="--paint:#${rr[i].toString(16).padStart(6,"0")}" aria-pressed="${i===n.paint}"></button>`).join("")}</div>
 ${ci.map((t,i)=>`<div class="shock"><div><h4>${t.name}</h4><small>${i?t.absorb*100+"% less landing damage \xB7 "+t.loss*100+"% less deep sand drag":"Standard travel and damping"}</small></div>
 <button id="try${i}" title="Preview in Sand Test">Test</button>
 <button id="fit${i}" aria-pressed="${i===n.fitted}" ${i>n.unlocked?"disabled":""}>${i>n.unlocked?"At "+wm(t.meters)+" km":i===n.fitted?"Fitted":"Fit"}</button></div>`).join("")}
 <p>Test any kit. Finish a race or get knocked out to unlock and fit upgrades. Online play uses stock shocks and keeps your color on this device.</p>
 <button class="big primary" id="doneKit">Garage</button>`),Uc.forEach((t,i)=>st("coat"+i,()=>{n.finish(i),Oe("coat").textContent=t,Uc.forEach((r,s)=>Oe("coat"+s).setAttribute("aria-pressed",String(s===i)))})),ci.forEach((t,i)=>{st("try"+i,()=>{Zo(!0,i),ze.trial=!0}),st("fit"+i,()=>{n.fit(i)&&(Cr(yn),ru())})}),st("doneKit",Ko)}st("tune",ru);var zx="dr-royale-v1",Vx;try{Vx=JSON.parse(localStorage.getItem(zx))}catch{}var Rm=cr.flat().map((n,e)=>{let t=Vx?.[e];return{wins:Number.isSafeInteger(t?.wins)&&t.wins>0?t.wins:0,best:Number.isInteger(t?.best)&&t.best>=1&&t.best<=10?t.best:11}}),Qs=Rm.slice($o(0),$o(0)+5);function L4(n,e,t){let i=Qs[n];i.best=Math.min(i.best,e),t&&i.wins++;try{localStorage.setItem(zx,JSON.stringify(Rm))}catch{}Cr(n)}function Cr(n){yn=(n+5)%5,document.querySelectorAll(".pick").forEach((t,i)=>{t.classList.toggle("active",i===yn),t.setAttribute("aria-pressed",i===yn),t.querySelector(".trophy").hidden=!Qs[i].wins});let e=si[yn];Oe("tune").innerHTML="Suspension<strong> \xB7 "+ci[Ac[yn].fitted].name+"</strong>",Oe("stats").innerHTML=["Speed","Grip","Armor"].map((t,i)=>'<div class="measure">'+t+'<div class="bars">'+Array.from({length:7},(r,s)=>'<b class="'+(s<[Math.round((e.top-46)*.37),Math.round(e.grip*.87),Math.round(e.mass*4.4)][i]?"on":"")+'"></b>').join("")+"</div></div>").join("")}var Pm=[.86,25.75,50.4,75.3,99.35];si.forEach((n,e)=>{let t=document.createElement("button");t.className="pick",t.title=Mm(e)+" \u2022 "+n.role+" \u2022 "+Math.round(n.top*2.23694)+" MPH",t.style.setProperty("--pos",Pm[e]+"%"),t.innerHTML='<i class="pic"></i><i class="trophy" hidden title="Solo Battle Royale winner">'+Em("crown")+"</i><span>"+n.name+'</span><small class="mount">'+Mm(e)+"</small>",t.onclick=()=>e===yn?nu(e):Cr(e),Oe("cars").append(t)});function Rc(n,e=!0){if(Yn=n,si=cr[Yn],Ac=Bx[Yn],Qs=Rm.slice($o(0),$o(0)+5),e)try{localStorage.setItem("dr-class",String(n))}catch{}document.body.setAttribute("data-series",n),ea.forEach((t,i)=>Oe("class"+i).setAttribute("aria-pressed",String(i===n))),document.querySelectorAll(".pick").forEach((t,i)=>{t.querySelector("span").textContent=si[i].name,t.title=si[i].role+" \u2022 "+Math.round(si[i].top*2.23694)+" MPH",t.style.setProperty("--pos",n?i*25+"%":Pm[i]+"%")}),Cr(yn)}ea.forEach((n,e)=>st("class"+e,()=>Rc(e)));Rc(Yn,!1);var Ko=()=>{let n=Cm;Pc(),n?.()};function Pc(){Cm=null,_n.open&&_n.close(),Oe("content").replaceChildren()}function Rr(n,e){Oe("content").innerHTML=n,Cm=e,bs=0,_n.open||_n.showModal(),_n.scrollTop=0}Oe("close").onclick=n=>{n.preventDefault(),Ko()};_n.oncancel=n=>{n.preventDefault(),it.pending?it.pending=null:Ko()};_n.onclick=n=>{if(n.target===_n){let e=_n.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&Ko()}};function nu(n){n=(n+5)%5;let e=si[n],t=Pd($o(n));Rr("<h3><em></em>"+e.name+'</h3><div id="detail"><i class="pic" style="--pos:'+(Yn?25*n:Pm[n])+'%"></i></div><h4>'+e1[Yn][n]+'</h4><div class="line">'+e.role+" \xB7 "+Mm(n)+"<span>"+Math.round(e.top*2.23694)+" MPH</span></div>"+(Qs[n].best<=10?'<div class="line">Solo royale \xB7 Best #'+Qs[n].best+"<span>"+Qs[n].wins+" wins</span></div>":"")+(t?'<div class="line">Solo best \xB7 12 km<span>'+Zs(t)+"</span></div>":"")+'<div class="browse"><button id="prev" aria-label="Previous buggy">\u2039</button><button id="take" class="primary">Select '+e.name+'</button><button id="next" aria-label="Next buggy">\u203A</button></div><button class="big" id="look">View in 3D</button>'),st("look",()=>{Cr(n),Zo(!0),ri.quality?Dm(!0):Nn("3D inspection needs WebGL 2 \xB7 Showing Sand Test")}),st("prev",()=>nu(n-1)),st("next",()=>nu(n+1)),st("take",()=>{Cr(n),Pc()})}st("inspect",()=>nu(yn));var it=new hu,ys=Nm(),Ar=Jm(Oe,it,Ri,Nn,ys);function Im(){ze?.service&&!dn&&!Ci&&!Er&&!_n.open&&!Ut&&Ar.call(ze)}st("call42",Im);var Jr=!1,Mc=!1;try{Jr=localStorage.getItem("dr-4k")==="on"}catch{}function k4(){Rr(`<h3><em></em>Graphics</h3><p>Choose a render target for your next run. The display and GPU determine detail and frame rate.</p>
 <button class="big" id="auto" aria-pressed="${!Jr}">Auto \xB7 Adaptive</button>
 <button class="big" id="ultra" aria-pressed="${Jr}">Ultra \xB7 4K</button>
 <p>Auto adjusts resolution as you drive. Both modes use the high-detail player buggy in 3D. Ultra targets up to 3840 \xD7 2160 with sharper shadows. Use full screen on a 4K display for native detail. If driving feels slow, switch back to Auto.</p>`);for(let n of["auto","ultra"])st(n,()=>{Jr=n==="ultra";try{localStorage.setItem("dr-4k",Jr?"on":"off")}catch{}Oe("graphics").setAttribute("aria-pressed",Jr),Ko()})}Oe("graphics").setAttribute("aria-pressed",Jr);st("graphics",k4);var eo=n=>Math.round(n*100)+"%";function Gx(){let n=Oe("padStatus");if(!n)return;let e=it.g?it.g.id+(it.g.mapping==="standard"?"  \u2022  Standard":"  \u2022  Check mappings"):it.unsupported?"Gamepad access unavailable. Open the HTTPS game in a desktop browser.":"Press a controller button with this window active.";n.textContent!==e&&(n.textContent=e),n.classList.toggle("live",!!it.g);let t=it.state;for(let i of["gas","brake","steer"]){let r=t[i]||0;Oe("meter-"+i).style.width=eo(Math.abs(r)*(i==="steer"?.5:1)),i==="steer"&&(Oe("meter-steer").style.left=eo(.5+Math.min(0,r)*.5)),Oe("read-"+i).textContent=eo(r)}for(let[i]of As){let r=Oe("map-"+i),s=it.pending?.key===i;r.disabled=!it.g,r.classList.toggle("lit",(t[i]||0)>.12);let o=s?"Move input\u2026":it.name(i);r.textContent!==o&&(r.textContent=o)}Oe("mapHint").textContent=it.pending?"Press the new button or move the stick or trigger fully. Esc cancels.":"Click a mapping to change it. Face buttons use physical positions. Choose Test inputs to try every button without leaving this screen."}function Xo(n,e="controls"){Mc=!1;let t=`<div class="padRow"><div id="padStatus"></div><button id="tester">Test inputs</button></div>
 <div id="readings">${[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([r,s])=>"<div>"+s+' <b id="read-'+r+'"></b><div class="gauge"><i id="meter-'+r+'"></i></div></div>').join("")}</div>
 <p id="mapHint"></p><div class="grid-map">${As.map(([r,s,o])=>"<div><span>"+s+"</span><kbd>"+o+'</kbd><button id="map-'+r+'"></button></div>').join("")}</div>
 <div class="tune"><label>Dead zone <b id="dz">${eo(it.dead)}</b><input type="range" id="dead" min="0" max=".35" step=".01" value="${it.dead}"></label>
 <label>Steering <b id="sg">${eo(it.gain)}</b><input type="range" id="gain" min=".5" max="1.6" step=".05" value="${it.gain}"></label><button id="defaultPad">Reset pad</button></div>
 <h4>Race with 42 \xB7 Atlas</h4>
 <p>Press Y or click the left stick in the garage for the Atlas battle. After GO, press G, click the right stick or tap Deploy 42. Keep driving and firing while he repairs. Use the same control to recall him. 42 starts on the most damaged part. After nine swings he recharges for 15 seconds, or 5 if recalled before the first hit. Restore armor to unlock faster servos, a spare cell and a power wrist in Upgrade 42. On a phone the Atlas accelerates automatically. Hold Brake to slow down.</p>
 <h4>42 \xB7 Repair track</h4>
 <p>Press G or click the right stick in the garage to open the test track. 42 waits for you. On the track, press H or L1 to deploy or recall him. Press P or Start to pilot him yourself. The car drives itself during repairs.</p>
 <div class="line">Walk <span>WASD \xB7 Left stick</span></div>
 <div class="line">Look <span>Arrows \xB7 Right stick</span></div>
 <div class="line">Center view <span>F \xB7 Click right stick</span></div>
 <div class="line">Hammer once <span>Space \xB7 R2 or bottom face</span></div>
 <div class="line">Take the wheel <span>B \xB7 Right face</span></div>
 <h4>Race weapons</h4>
 <p>Hold Fire for the mounted gun or launcher shown on the selected car. Orange Fury pickups upgrade the machine guns automatically. The second pickup gives eight seconds of unlimited fire. L1 remains left ram during a race.</p>
 <p>8BitDo Pro 2 \xB7 With Bluetooth connected, click in the game and press a button. If undetected, use X mode on Windows or D mode on macOS 13.2+ and pair again. In the garage press Select for the controller check. Use the D-pad to pick a buggy. Tap the left and right bumpers or Q and E in the garage to switch classes. Start or D-pad down enters Battle Royale. The bottom button starts a duel. D-pad up opens suspension upgrades. The top button inspects and the left button opens Sand Test. In menus, the bottom button selects and the right button goes back. A click or keypress may be needed for browser audio.</p><p>Cycle chase, wide and close cameras with C or the top face button in a race. Press P in a solo race or Sand Test to freeze the action in 3D. Drag to rotate, scroll to zoom and save a photo up to 4K. Press P again to resume.</p>`,i=`<h4>Vehicle classes</h4><p>In the garage, switch classes with Q and E or the controller bumpers. Dune Beetles have extra grip. Apex trades grip for speed. Raid mixes expedition coupes and electric prototypes. Each vehicle has its own suspension, paint and records. Room hosts set the class for everyone.</p>
 <h4>Duel \xB7 Three lives \xB7 12 km</h4><p>Cross first or be the last driver running. A wreck costs one life. With lives left, your crew repairs you in 2.25 seconds. At zero you\u2019re out.</p>
 <h4>Battle Royale \xB7 V in the garage</h4><p>One life. Ten drivers. Last place drops out each time the leader crosses another kilometre. Wrecks count too. Stay alive and keep someone behind you. Win solo with all five buggies to collect their crowns.</p>
 <h4>Nitrous</h4><p>Hold Shift or the bottom face button while accelerating. A clean jump on the racing line restores up to 12% of your tank. Blue crates refill it and trigger four seconds of boost.</p>
 <h4>Suspension \xB7 U in the garage</h4><p>Pick a shock color for each buggy. Start on stock shocks. Unlock Sport after 3 km and Long travel after 12 km. Your distance counts when you finish or get eliminated.</p>
 <h4>Beat your best</h4><p>Each buggy has its own solo records on this device. At each kilometre, see how far ahead of or behind your best time you are. Only a full 12 km finish counts for your stage record.</p>
 <h4>Pick a line</h4><p>Follow the yellow chevrons to launch off crests. Approach straight and fast to clear debris. Dodge tires, engines and drums when you can\u2019t clear them. Cut through the dunes to dodge a wreck or shorten a bend. Deep sand costs speed. Follow the off-track arrow to rejoin anywhere. Press R or your Recover button only if you want a tow back onto the trail.</p>
 <h4>Supply crates</h4><p>Drive through a crate to use it immediately. Each driver gets a separate chance to collect each supply.</p>
 ${[["#37eaff","Nitro","Full tank + 4 s auto boost"],["#73fb9f","Repair","Restore up to 50 armor"],["#69aaff","Shield","Block damage for 8 s"],["#ff8337","Fury","Upgrade MG or speed up launcher reload"]].map(([r,s,o])=>'<div class="line"><strong style="color:'+r+'">'+s+"</strong><span>"+o+"</span></div>").join("")}
 <h4>Special weapons</h4><p>Drive through a marked crate to carry one item for seven seconds. Press X or click the left stick to use it. A bomb arcs toward a rival ahead and explodes on landing. EMP cuts power and weapons within 25 m for 1.65 seconds. Smoke breaks targeting behind you for four seconds.</p>
 <h4>Combat</h4><p>Hold Space or the left face button to fire your starting weapon. Twin MG fires fastest. Heavy MG hits harder from the hood. Rockets deal splash damage and reload in 3.2 seconds. Collect orange Fury twice to go from MG 1 to faster MG 2 and then unlimited MG 3 for eight seconds. You keep MG 2 after the boost. More Fury reactivates MG 3. Launchers reload in 2.2 seconds during Fury. Fury also powers up rams for eight seconds. Aim down the road at a rival or a red fuel drum. Each MG belt holds 36 rounds and reloads automatically. Keep clear of exploding drums. Ram alongside with Q or E. A wreck throws the driver clear when armor runs out. You can fire during Sand Test too.</p>`;if(Rr('<div id="guide"><h3><em></em>How to play</h3><div class="tabs"><button id="driveTab" aria-pressed="'+(e==="controls")+'">Controls</button><button id="surviveTab" aria-pressed="'+(e==="race")+'">Survival rules</button></div>'+(e==="controls"?t:i)+"</div>",()=>{it.pending=null,n?.()}),_n.scrollTop=0,st("driveTab",()=>Xo(n)),st("surviveTab",()=>{it.pending=null,Xo(n,"race")}),e==="controls"){for(let[r]of As)st("map-"+r,()=>it.bind(r));for(let[r,s]of[["dead","dz"],["gain","sg"]])Oe(r).oninput=o=>{it[r]=Number(o.target.value),Oe(s).textContent=eo(it[r]),it.g&&it.save()};st("tester",()=>{Mc=!Mc,it.pending=null,Oe("tester").textContent=Mc?"End test":"Test inputs",Oe("tester").setAttribute("aria-pressed",Mc)}),st("defaultPad",()=>{it.defaults(),Xo(n)}),Gx()}}st("controls",()=>Xo());function Ho(){if(Oe("preview")){for(let[n,e]of["a","b","custom"].entries()){let t=Oe(e);t.hidden=!Tc[n],t.textContent=(Cn===n?"\u25B6  ":"")+(Tc[n]||"")+["     \xB7   2:36","     \xB7   2:18",""][n],t.setAttribute("aria-pressed",Cn===n)}Oe("muteAll").textContent=Fn?"Unmute game":"Mute game",Oe("off").setAttribute("aria-pressed",Cn<0),Oe("preview").textContent=En.paused?"Play":"Pause"}}function Hx(n){Rr('<h3><em></em>Soundtrack</h3><p>Pick a take to listen. Both play in rotation during a race. Press B to switch.</p><button class="big" id="a"></button><button class="big" id="b"></button><button class="big" id="custom" hidden></button><input type="file" id="file" accept="audio/*" hidden><div class="line mix"><button id="preview">Play</button><button id="off">Music off</button><button id="load">Load audio</button></div><p>Optional local audio loops on this device for the session.</p><label>Music level<input type="range" min="0" max="1" step=".01" id="level" value="'+Tm+'"></label><button class="big" id="muteAll"></button>',()=>{dn||En.pause(),n?.()});function e(t){Fn=!1,t!==Cn&&_s(t),wc(),to(),Ho()}st("a",()=>e(0)),st("b",()=>e(1)),st("custom",()=>e(2)),st("load",()=>Oe("file").click()),Oe("file").onchange=()=>{let t=Oe("file").files[0];t&&(pd[2]&&URL.revokeObjectURL(pd[2]),pd[2]=URL.createObjectURL(t),Tc[2]=t.name.slice(0,24),_s(2),e(2))},st("preview",()=>{En.paused?e(Cn<0?0:Cn):En.pause(),Ho()}),st("off",()=>{_s(-1),Ho()}),Oe("level").oninput=t=>En.volume=Tm=Number(t.target.value),st("muteAll",()=>{Fn=!Fn,wc(),Ho()}),Ho()}st("music",()=>Hx());st("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Nn("Use your browser\u2019s full-screen shortcut.")}});var Kr=new hd({show:n=>Rr(n,()=>Kr.close()),launch:(n,e)=>yd(n,e,!0),quit:n=>{qo(),n&&Nn(n)},model:()=>yn,series:()=>Yn,notice:Nn});st("friends",()=>{Ri.resume(),Ri.stop(),Kr.open()});var Ut=null,Wo=null;function Dm(n=!1){if(!(dn||!ze||Ci||Ut)){if(!ri.quality){Nn("Photo mode requires WebGL 2");return}Ar.hide(),Pc(),Er=!0,Ri.stop(),En.pause(),bs=0,n&&Object.assign(ze.list[0],{s:83,y:De(0,83),v:0}),Ut={angle:n?2.26:1.02,elev:n?.086:.18,dist:7.55*ke(1.45*innerHeight/innerWidth,1,2.1),studio:n},Oe("viewport").classList.add("orbit"),Oe("hud").hidden=Oe("pause").hidden=!0,Oe("subject").textContent=si[ze.list[Tr].model].name,Oe("exitPhoto").textContent=n?"Garage":"Resume",Oe("photo").hidden=!1}}function vd(){if(!Ut)return;let n=Ut.studio;Wo=Ut=null,Oe("viewport").classList.remove("orbit"),Oe("photo").hidden=!0,Oe("hud").hidden=Oe("pause").hidden=wr,n?qo():xd()}st("exitPhoto",vd);var Ec=Oe("viewport");Ec.addEventListener("pointerdown",n=>{Ut&&(Wo=[n.clientX,n.clientY],Ec.setPointerCapture(n.pointerId))});Ec.addEventListener("lostpointercapture",()=>Wo=null);Ec.addEventListener("pointermove",n=>{!Ut||!Wo||(Ut.angle-=(n.clientX-Wo[0])*.008,Ut.elev=ke(Ut.elev+(n.clientY-Wo[1])*.006,-.54,1.4),Wo=[n.clientX,n.clientY])});Ec.addEventListener("wheel",n=>{Ut&&(n.preventDefault(),Ut.dist=ke(Ut.dist*Math.exp(n.deltaY*(n.deltaMode?.05:.001)),3.35,20))},{passive:!1});st("shot",()=>{if(!Ut)return;let n="Dust-Riot-"+si[ze.list[Tr].model].name;ri.draw(ze,ze.list[Tr],0,nr,{...Ut,capture:!0});let e=Ec.querySelector("canvas"),t=e.width+" \xD7 "+e.height;e.toBlob(i=>{if(!i){Nn("Image unavailable");return}let r=document.createElement("a");r.href=URL.createObjectURL(i),r.download=n+".jpg",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4),Nn("Photo \xB7 "+t)},"image/jpeg",.97)});function qo(){Ar.hide(),Pc(),ze=null,Ri.stop(),En.pause(),bs=0,dn=!1,Kr.close(),Oe("play").hidden=!0,Oe("garage").hidden=!1}function yd(n,e=0,t=!1,i=null){Ar.hide(),Pc(),document.activeElement?.blur(),ze=n,Tr=e,dn=t,bs=0,Er=Ci=Yo=!1,nr=n.test?2:0,tu=0,t&&Rc(n.series??0,!1),ze.series=Yn;let r=ze.list[Tr];if(r.suspension=t?0:i??Ac[r.model].fitted,r.shockColor=rr[Ac[r.model].paint],ze.startAt=r.s,wr=Oe("hud").hidden=Oe("pause").hidden=!1,Oe("garage").hidden=!0,Oe("play").hidden=!1,!ri){try{ri=dx(Oe("viewport"))}catch{}ri||(ri=vx(Oe("viewport")))}!t&&!ze.test&&!ze.royale&&(ze.splits=u1($o(ze.list[Tr].model))),ri.reset(ze,Tr,Jr),Jr&&!ri.quality&&Nn("4K unavailable \xB7 Basic graphics active"),Ri.resume(),En.currentTime=0,to(),md=performance.now()}function Zo(n=!1,e=null){yd(ra([{name:"You",model:yn}],n),0,!1,e)}function Cc(){yd(Nc(yn))}function Wx(){Rc(3,!1),Cr(2);let n=Nc(2);Wm(n,ys.config()),yd(n)}function Lm(){Om(ys,Oe,Rr,su)}function su(){let n=ys.config(),e=Ar.coarse(),t=e?"Auto gas \xB7 Hold Brake to slow down":it.g?"R2 gas \xB7 Left stick to steer":"W gas \xB7 A / D to steer",i=e?"Tap Deploy 42":it.g?"Click "+it.name("crew"):"G / Right stick click";Rr(`<div id="brief42"><h3><small>ATLAS 09 &nbsp; / &nbsp; BATTLE ROYALE</small><em></em>Race with 42</h3></div>
 <p>Nine rivals. One life. You start with 64 armor and a roof launcher. Last place drops out every kilometer.</p>
 <div class="line">Drive<span>${t}</span></div>
 <div class="line">Fire rocket<span>${e?"Hold Fire":it.g?it.name("fire")+" button":"Space / Left face"}</span></div>
 <div class="line">Deploy / recall<span id="crewHint"></span></div>
 <p>Call 42 after GO. He tackles the worst damage first. Keep driving and firing while he repairs.</p>
 <div id="rigStats"><span>${n.armor} armor / hit</span><span>${n.speed===1?"Stock":"Fast"} servos</span><span>${n.recharge}s recharge</span></div>
 <div id="raceActions"><button class="big primary" id="start42">Start race</button><button class="big" id="workshop42">Upgrade 42<small>${Ir.filter(ys.active).length} / 3 fitted</small></button></div>`),Oe("crewHint").textContent=i,st("start42",Wx),st("workshop42",Lm),Oe("start42").focus()}st("ride42",su);function gd(){(Cn===0||Cn===1)&&_s(1-Cn),ze.service?Wx():ze.royale?Cc():Zo()}st("royale",Cc);st("go",()=>Zo());st("test",()=>Zo(!0));function xd(){Pc(),Er=!1,bs=0,md=performance.now(),Ri.resume(),to()}function Jo(){if(!(!ze||Ci)){if(Ut){vd();return}if(ze.test){let n=ze.trial;qo(),n&&ru();return}Er=!dn,Er&&(Ar.hide(),Ri.stop(),En.pause()),Rr("<h3><em></em>"+(dn?"Race menu":"Paused")+"</h3>"+(dn?"<p>The race continues while this menu is open.</p>":"")+'<button class="big primary" id="resume">Resume</button><button class="big" id="mix">Soundtrack</button><button class="big" id="help">Controls</button>'+(dn||!ri.quality?"":'<button class="big" id="freeze">Photo mode \xB7 P</button>')+(dn?"":'<button class="big" id="restart">Restart race</button>')+'<button class="big" id="quit">Leave race</button>',xd),Oe("freeze")&&st("freeze",()=>Dm()),st("resume",xd),st("mix",()=>Hx(Jo)),st("help",()=>Xo(Jo)),st("quit",qo),dn||st("restart",gd)}}st("pause",Jo);function U4(n){Ar.hide(),Ci=!0,Ri.stop(),En.pause();let e="dust-riot-survival-time"+(Yn?"-"+Yn:""),t=!ze.royale&&n.done&&n.s>=12e3,i=ze.splits,r=i?.latest,s="";if(i&&r){let p=Pd($o(n.model)),g=r.delta,y=g===null?"First time":Math.abs(g)<.005?"Matched best":Math.abs(g).toFixed(2)+" s "+(g<0?"faster":"behind");s='<div class="line">'+r.km+" km \xB7 "+si[n.model].name+"<span>"+y+"</span></div>",p&&(s+='<div class="line">Solo best \xB7 '+si[n.model].name+"<span>"+Zs(p)+"</span></div>"),i.improved&&(s+='<div class="line">Checkpoints improved<span>'+i.improved+" / 12</span></div>")}let o;if(t)try{o=Math.min(n.done,Number(localStorage.getItem(e))||1/0),localStorage.setItem(e,o)}catch{}let c=Oc(ze.list).indexOf(n)+1;if(ze.royale&&!dn){let p=!!n.done&&!n.out&&c===1;L4(n.model,c,p);let g=Qs.filter(x=>x.wins>0).length,y=p?g===5?"All five crowns secured":"Take a new buggy to victory":n.cut?"Stay out of last place at the next cut":"Keep your armor up and look for green crates";s='<div class="line">Best finish \xB7 '+si[n.model].name+"<span>#"+Qs[n.model].best+'</span></div><div class="line">Solo crowns<span>'+g+" / 5</span></div><p>"+y+"</p>"}ze.service&&(s+='<div class="line">Armor restored by 42<span>+'+ze.service.total+"</span></div>",ze.service.earned.length?s+="<h4>Fitted for next race</h4><p>"+ze.service.earned.join(" \xB7 ")+"</p>":ys.next&&(s+="<p>"+ys.restored+" / "+ys.next.at+" restored toward "+ys.next.name+"</p>"));let a=Ac[n.model],l=a.record(n.s-ze.startAt);Cr(n.model);let u=ci[a.unlocked+1],f=l?ci[a.fitted].name+" fitted":u?wm(Math.ceil((u.meters-a.meters)/10)*10)+" km to "+u.name:"All kits unlocked";s+='<div class="line">Suspension<span style="color:#72e6ec">'+f+"</span></div>";let d=ze.royale?n.out?n.cut?"Missed the cut":"Wrecked":"Royale winner":n.out?"Eliminated":t?c===1?"Victory":"Stage complete":"Last survivor";Rr("<h3><em></em>"+d+"</h3><h4>Place "+c+" / "+ze.list.length+"  \xB7  "+si[n.model].name+'</h4><div class="line">Time <span>'+Zs(n.out||n.done)+'</span></div><div class="line">Distance <span>'+(n.s/1e3).toFixed(2)+' km</span></div><div class="line">Lives left <span>'+n.lives+'</span></div><div class="line">Knockouts <span>'+n.kos+"</span></div>"+s+(o?'<div class="line">Overall best <span>'+Zs(o)+"</span></div>":"")+(dn?"<p>"+(Kr.session?.host?"When all players finish, start another round in this room. Leaving closes it.":"Stay for a rematch or leave for the garage.")+'</p><button id="match" hidden class="big primary">Rematch</button><div id="ranks"></div>':'<button id="restart" class="big primary">Race again</button><button id="swap" class="big">Try '+si[(yn+1)%si.length].name+"</button>")+'<button class="big" id="quit">Garage</button>',qo),st("quit",qo),dn&&st("match",()=>Kr.replay()),dn||(st("restart",gd),ze.service?(Oe("swap").textContent="Upgrade 42",st("swap",()=>{qo(),Lm()})):st("swap",()=>{Cr(yn+1),gd()}),Oe("restart").focus())}var Am={KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyF:4,ShiftLeft:8,ShiftRight:8,KeyQ:16,KeyE:32,Space:64,KeyA:128,ArrowLeft:128,KeyD:256,ArrowRight:256,KeyR:512,KeyX:1024};addEventListener("keydown",n=>{if(it.pending&&n.code==="Escape"){n.preventDefault(),it.pending=null;return}if(_n.open&&Oe("detail")&&(n.code==="ArrowLeft"||n.code==="ArrowRight")){n.preventDefault(),Oe(n.code==="ArrowLeft"?"prev":"next").click();return}if(!(_n.open||n.ctrlKey||n.altKey||n.metaKey)){if(!ze){n.code==="ArrowLeft"||n.code==="ArrowRight"?(Cr(yn+(n.code==="ArrowLeft"?-1:1)),document.activeElement?.blur()):(n.code==="KeyQ"||n.code==="KeyE")&&!n.repeat?Rc((Yn+(n.code==="KeyQ"?3:1))%4):n.code==="KeyV"&&!n.repeat?Cc():n.code==="KeyY"&&!n.repeat?su():n.code==="KeyG"&&!n.repeat?location.href="repair?crew=1":n.code==="KeyU"&&!n.repeat?ru():n.code==="Enter"&&document.activeElement===document.body&&Cc();return}if(Ut){!n.repeat&&(n.code==="KeyP"||n.code==="Escape")&&vd();return}if(n.code==="KeyP"&&!n.repeat){Dm();return}Am[n.code]&&(n.preventDefault(),bs|=Am[n.code]),!n.repeat&&(n.code==="Escape"&&Jo(),n.code==="KeyG"&&Im(),n.code==="KeyC"&&Xx(),n.code==="KeyM"&&(Fn=!Fn,wc(),Nn(Fn?"Muted":"Sound on")),n.code==="KeyB"&&(_s(Cn===0?1:0),to(),wr||Nn(Tc[Cn])),n.code==="KeyH"&&(wr=!wr,Oe("hud").hidden=Oe("pause").hidden=wr),ze?.test&&n.code==="KeyR"&&km(),ze?.test&&n.code==="KeyT"&&(Yo=!Yo))}});addEventListener("keyup",n=>bs&=~(Am[n.code]||0));addEventListener("blur",()=>{bs=0});document.addEventListener("visibilitychange",()=>{!Ut&&document.hidden&&ze&&!dn&&!ze.test&&!Ci&&!_n.open&&Jo()});function Xx(){if(ze){if(ze.test){nr=(nr+1)%4;return}nr=nr===0?1:nr===1?4:0,Nn(nr===4?"Close chase":nr===1?"Wide chase":"Chase")}}function km(){let{trial:n,list:e}=ze;ze=ra([{name:"You",model:yn}],!0),ze.series=Yn,ze.trial=n,ze.list[0].suspension=e[0].suspension,ze.list[0].shockColor=e[0].shockColor,ri.replay?ri.replay():ri.reset(ze,Tr,Jr),tu=0}var iu=i1({pad:it,show:Rr,close:Ko,play:Cc,remap:n=>Xo(n)});st("checkPad",iu.open);function qx(){if(ze)return;let n=globalThis.location?.hash||"";n==="#42"&&su(),n==="#workshop42"&&Lm(),n==="#controller"&&iu.open();let e=n.match(/^#room=([a-z0-9]{6})$/i);e&&Kr.open("",e[1].toUpperCase())}addEventListener("hashchange",qx);document.body.hasAttribute("data-controller")?iu.open():qx();function F4(){let n=it.pending;if(it.poll(),(it.connected||it.lost)&&(Oe("controls").classList.toggle("paired",!!it.g),Oe("checkPad").classList.toggle("paired",!!it.g),Oe("checkPad").title=it.g?"Controller check \xB7 "+it.g.id:"Controller check",it.lost&&ze&&!dn&&!Er&&!Ci&&!ze.test&&!_n.open&&Jo(),_n.open||Nn(it.g?"Controller ready  \xB7  Start to race":"Controller disconnected  \xB7  Keyboard active"),Oe("dead")&&(Oe("dead").value=it.dead,Oe("gain").value=it.gain,Oe("dz").textContent=eo(it.dead),Oe("sg").textContent=eo(it.gain))),iu.tick()||(Gx(),!it.g||n||document.hidden))return;let e=it.edges;if(Ut){(e.back||e.menu||e.pause)&&vd();return}if(_n.open){if(Oe("guide")&&Mc)return;if(e.back){Ko();return}if(Oe("detail")){(e.prev||e.next)&&Oe(e.prev?"prev":"next").click(),(e.ok||e.menu)&&Oe("take").click();return}if(e.menu&&Oe("start42")){Oe("start42").click();return}if(e.menu&&Ci&&dn&&Kr.canReplay()){Kr.replay();return}if(e.menu&&Ci&&Oe("restart")){gd();return}if(e.menu&&Oe("resume")){xd();return}if(Oe("guide")){(e.tabLeft||e.tabRight)&&Oe(e.tabLeft?"driveTab":"surviveTab").click(),(e.up||e.down)&&(_n.scrollTop+=e.up?-128:128);return}let t=Array.from(Oe("content").querySelectorAll("button")).filter(r=>!r.hidden&&!r.disabled),i=t.indexOf(document.activeElement);if(!t.length)return;e.up||e.down||e.next||e.prev?(i=i<0?0:(i+(e.up||e.prev?-1:1)+t.length)%t.length,t[i].focus()):e.ok&&t[Math.max(0,i)].click();return}if(!ze){if(e.item){su();return}if(e.crew){location.href="repair?crew=1";return}if(e.reset){iu.open();return}if(e.ramL||e.ramR){Rc((Yn+(e.ramL?3:1))%4);return}(e.next||e.prev)&&Cr(yn+(e.prev?-1:1)),e.menu||e.down?Cc():e.up?ru():e.ok?Zo():e.cam?nu(yn):e.fire?Zo(!0):e.back&&Xo();return}if(!Ci){if(e.pause){Jo();return}e.crew&&Im(),e.cam&&Xx(),e.reset&&ze.test&&km(),e.slow&&ze.test&&(Yo=!Yo),e.hud&&(wr=!wr,Oe("hud").hidden=Oe("pause").hidden=wr),e.mute&&(Fn=!Fn,wc(),Nn(Fn?"Muted":"Sound on")),e.song&&(_s(Cn===0?1:0),to(),Nn(Tc[Cn]))}}var Ox=0;addEventListener("pointerdown",()=>{ze&&!Er&&!Ci&&!_n.open&&(Ri.resume(),to())});function Yx(n){if(requestAnimationFrame(Yx),F4(),Ut){if(!document.hidden){let s=[Ut.angle,Ut.elev,Ut.dist,innerWidth,innerHeight,devicePixelRatio].join();(Ut.key!==s||!Ut.next||n>Ut.next)&&(ri.draw(ze,ze.list[Tr],0,nr,Ut),Ut.key=s,Ut.next=n+300)}return}if(!ze||Er||Ci&&!dn)return;let e=ke((n-md)*.001,0,.1)*(Yo?.35:1);md=n;let[t,i]=_n.open||document.hidden?[0,null]:it.combine(bs|Ar.mask());if(dn)Kr.tick(ze,t,e,i);else{for(tu+=e;tu>=1/120;)xu(ze,[t],1/120,[i]),ze.service&&Ar.step(ze,1/120),ze.splits?.update(ze.list[Tr].s,ze.t),tu-=1/120;ze.test&&ze.t>5.8&&km()}if(!ze)return;if(Ci){n-Ox>400&&Oe("ranks")&&(Ox=n,Oe("match").hidden=!Kr.canReplay(),Oe("ranks").innerHTML=Oc(ze.list).filter(s=>ze.royale||!s.bot).map((s,o)=>'<div class="line">'+(ze.royale?o+1+" \xB7 ":"")+s.name+"<span>"+(s.out?"OUT":s.done?Zs(s.done):(s.s/1e3).toFixed(2)+" km")+"</span></div>").join(""));return}let r=ze.list[Tr];ri.draw(ze,r,e,nr),Ri.update(r,ze,e),wr||px(Oe("hud"),ri,ze,r,Yo,nr,dn,Ri.ctx?Ri.gear:void 0,it.g?it:null,!!ze.service&&Ar.coarse()),ze.service&&Ar.draw(ze,wr),(r.done||r.out)&&(ze.endDelay===void 0&&(ze.endDelay=r.out&&r.wreck&&!r.cut||r.done&&ze.list.some(s=>s.wreck&&s.out&&!s.cut&&Math.abs(s.out-r.done)<.15)?2.18:0),ze.endDelay-=e,ze.endDelay<=0&&U4(r))}requestAnimationFrame(Yx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
