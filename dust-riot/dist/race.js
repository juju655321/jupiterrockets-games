(()=>{var D2=Object.create;var pd=Object.defineProperty;var L2=Object.getOwnPropertyDescriptor;var U2=Object.getOwnPropertyNames;var k2=Object.getPrototypeOf,F2=Object.prototype.hasOwnProperty;var N2=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},tu=(n,e)=>{for(var t in e)pd(n,t,{get:e[t],enumerable:!0})},O2=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of U2(e))!F2.call(n,r)&&r!==t&&pd(n,r,{get:()=>e[r],enumerable:!(i=L2(e,r))||i.enumerable});return n};var Am=(n,e,t)=>(t=n!=null?D2(k2(n)):{},O2(e||!n||!n.__esModule?pd(t,"default",{value:n,enumerable:!0}):t,n));var j0=N2((bE,K0)=>{"use strict";var Ue={};Ue.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};Ue.localCName=Ue.generateIdentifier();Ue.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};Ue.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};Ue.getDescription=function(n){let e=Ue.splitSections(n);return e&&e[0]};Ue.getMediaSections=function(n){let e=Ue.splitSections(n);return e.shift(),e};Ue.matchPrefix=function(n,e){return Ue.splitLines(n).filter(t=>t.indexOf(e)===0)};Ue.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};Ue.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};Ue.parseIceOptions=function(n){return n.substring(14).split(" ")};Ue.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};Ue.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};Ue.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};Ue.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};Ue.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[r,...s]=t[i].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};Ue.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(r=>{n.parameters[r]!==void 0?i.push(r+"="+n.parameters[r]):i.push(r)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};Ue.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};Ue.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};Ue.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};Ue.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};Ue.getMid=function(n){let e=Ue.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};Ue.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};Ue.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:Ue.matchPrefix(n+e,"a=fingerprint:").map(Ue.parseFingerprint)}};Ue.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};Ue.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};Ue.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?Ue.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};Ue.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};Ue.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};Ue.getCryptoParameters=function(n,e){return Ue.matchPrefix(n+e,"a=crypto:").map(Ue.parseCryptoLine)};Ue.getIceParameters=function(n,e){let t=Ue.matchPrefix(n+e,"a=ice-ufrag:")[0],i=Ue.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};Ue.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};Ue.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=Ue.splitLines(n)[0].split(" ");e.profile=i[2];for(let s=3;s<i.length;s++){let o=i[s],c=Ue.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(c){let a=Ue.parseRtpMap(c),l=Ue.matchPrefix(n,"a=fmtp:"+o+" ");switch(a.parameters=l.length?Ue.parseFmtp(l[0]):{},a.rtcpFeedback=Ue.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(Ue.parseRtcpFb),e.codecs.push(a),a.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(a.name.toUpperCase());break;default:break}}}Ue.matchPrefix(n,"a=extmap:").forEach(s=>{e.headerExtensions.push(Ue.parseExtmap(s))});let r=Ue.matchPrefix(n,"a=rtcp-fb:* ").map(Ue.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(o=>{s.rtcpFeedback.find(a=>a.type===o.type&&a.parameter===o.parameter)||s.rtcpFeedback.push(o)})}),e};Ue.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=Ue.writeRtpMap(r),t+=Ue.writeFmtp(r),t+=Ue.writeRtcpFb(r)});let i=0;return e.codecs.forEach(r=>{r.maxptime>i&&(i=r.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=Ue.writeExtmap(r)}),t};Ue.parseRtpEncodingParameters=function(n){let e=[],t=Ue.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=Ue.matchPrefix(n,"a=ssrc:").map(u=>Ue.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),o=s.length>0&&s[0].ssrc,c,a=Ue.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(d=>parseInt(d,10)));a.length>0&&a[0].length>1&&a[0][0]===o&&(c=a[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let h={ssrc:o,codecPayloadType:parseInt(u.parameters.apt,10)};o&&c&&(h.rtx={ssrc:c}),e.push(h),i&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:o,mechanism:r?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&o&&e.push({ssrc:o});let l=Ue.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};Ue.parseRtcpParameters=function(n){let e={},t=Ue.matchPrefix(n,"a=ssrc:").map(s=>Ue.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=Ue.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=Ue.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};Ue.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};Ue.parseMsid=function(n){let e,t=Ue.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=Ue.matchPrefix(n,"a=ssrc:").map(r=>Ue.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};Ue.parseSctpDescription=function(n){let e=Ue.parseMLine(n),t=Ue.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let r=Ue.matchPrefix(n,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let s=Ue.matchPrefix(n,"a=sctpmap:");if(s.length>0){let o=s[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};Ue.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};Ue.generateSessionId=function(){return Math.random().toString().substr(2,22)};Ue.writeSessionBoilerplate=function(n,e,t){let i,r=e!==void 0?e:2;return n?i=n:i=Ue.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};Ue.getDirection=function(n,e){let t=Ue.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?Ue.getDirection(e):"sendrecv"};Ue.getKind=function(n){return Ue.splitLines(n)[0].split(" ")[0].substring(2)};Ue.isRejected=function(n){return n.split(" ",2)[1]==="0"};Ue.parseMLine=function(n){let t=Ue.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};Ue.parseOLine=function(n){let t=Ue.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};Ue.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=Ue.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof K0=="object"&&(K0.exports=Ue)});var nu=[],gs=[],md=0;for(let n of[1.52,1.06,1.06]){nu.push({start:md,walk:n});for(let e=0;e<3;e++)gs.push(md+n+.24+.127+e*.747);md=gs.at(-1)+.52}var Em=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Cm=()=>({active:!1,elapsed:0,cooldown:0,hits:0,hit:0,panel:0,travel:0,returnAt:0}),Rm=n=>n.done||n.out||n.reboot||n.wreck||!n.lives||n.hp<=0;function Pm(n){n.list[0].hp=64,n.service={...Cm(),total:0}}function iu(n){n.active=!1,n.hit=0,n.cooldown=n.hits?15:5}function Im(n){let e=n.service,t=n.list[0];if(!e||Rm(t))return"42 unavailable";if(n.t<0)return"Deploy 42 after the start";if(e.active)iu(e);else{if(t.hp>=100)return"Armor full";if(e.cooldown>0)return"42 recharging \xB7 "+Math.ceil(e.cooldown)+"s";Object.assign(e,Cm(),{active:!0})}return""}function Dm(n,e){let t=n.service;if(!t||n.t<0)return;if(!t.active){t.cooldown=Math.max(0,t.cooldown-e),t.cooldown<1e-8&&(t.cooldown=0);return}let i=n.list[0];if(Rm(i)){iu(t);return}t.elapsed+=e;let r=t.elapsed;if(!t.returnAt&&i.hp>=100){iu(t);return}for(;!t.returnAt&&t.hits<gs.length&&r>=gs[t.hits];){let a=Math.min(4,100-i.hp);i.hp+=a,t.total+=a,t.hits++,(i.hp>=100||t.hits===gs.length)&&(t.returnAt=gs[t.hits-1]+.52)}for(;t.panel<nu.length-1&&r>=nu[t.panel+1].start;)t.panel++;let s=nu[t.panel];t.travel=Math.min(1,(r-s.start)/s.walk);let o=t.hits?r-gs[t.hits-1]:1/0,c=t.returnAt?1/0:gs[t.hits]-r;t.hit=o<.276?1-Em(o/.276):.88*Em(1-c/.127),t.returnAt&&r>=t.returnAt&&iu(t)}function Lm(n){let e,t,i,r,s,o=!1,c=0,a=1;function l(S){o=!!S,t&&!n&&t.gain.setTargetAtTime(o?0:.69,e.currentTime,.012)}function u(){!n||!n.bus||(e=n.ctx,t=n.bus,s=n.noise)}function h(){if(n){u();return}let S=globalThis.AudioContext||globalThis.webkitAudioContext;if(S){if(!e)try{e=new S({latencyHint:"interactive"});let T=e.createDynamicsCompressor();T.threshold.value=-13,T.knee.value=7,T.ratio.value=7,T.attack.value=.002,T.release.value=.095,t=e.createGain(),t.gain.value=0,t.connect(T).connect(e.destination);let m=(_,A)=>{let w=e.createBuffer(1,Math.round(_*e.sampleRate),e.sampleRate),M=w.getChannelData(0);for(let b=0;b<M.length;b++)M[b]=A(b/M.length);return w};s=m(2,()=>2*Math.random()-1);let v=(_,A)=>{let w=e.createBufferSource(),M=e.createBiquadFilter(),b=e.createGain();return b.gain.value=0,M.frequency.value=A,w.buffer=_,w.loop=!0,w.connect(M).connect(b).connect(t),w.start(),{gain:b.gain,rate:w.playbackRate,cut:M.frequency}};i=v(m(.32,_=>{let A=2*Math.PI*32*_+.105*Math.sin(_*16*Math.PI);return Math.tanh(Math.sin(A)+.6*Math.sin(.5*A)+.32*Math.sin(2*A)+.21*Math.sin(3.5*A))}),480),r=v(s,830),l(o)}catch{e?.close().catch(()=>{}),e=t=null;return}e.state!=="running"&&e.resume().catch(()=>{})}}function d(S,T,m,v,_,A=0,w=0){if(!e||o||e.state!=="running")return;let M=e.currentTime+w,b=S==="bandpass",R=b?e.createBufferSource():e.createOscillator(),D=b?e.createBiquadFilter():R;b&&(R.buffer=s,R.connect(D)),D.type=S,D.frequency.setValueAtTime(T,M),D.frequency.exponentialRampToValueAtTime(m,M+_);let E=e.createGain(),P=e.createStereoPanner();P.pan.value=A,E.gain.setValueAtTime(0,M),E.gain.linearRampToValueAtTime(v,M+.002),E.gain.exponentialRampToValueAtTime(1e-4,M+_),D.connect(E).connect(P).connect(t),b?R.start(M,Math.random()):R.start(M),R.stop(M+_+.005)}function p(S,T,m,v,_=0,A=0,w=.084){if(!e||o||e.state!=="running")return;let M=e.currentTime+A,b=.965+Math.random()*.07,R=e.createGain(),D=e.createStereoPanner();R.connect(D).connect(t),D.pan.value=_,R.gain.setValueAtTime(1e-4,M),R.gain.linearRampToValueAtTime(w,M+.014),R.gain.exponentialRampToValueAtTime(w*.44,M+v*.68),R.gain.exponentialRampToValueAtTime(1e-4,M+v);for(let E of[1,2.06]){let P=e.createOscillator(),N=e.createGain();N.gain.value=E===1?1:.19,P.type=E===1?"sine":"triangle";let B=P.frequency;B.setValueAtTime(S*E*b,M),B.exponentialRampToValueAtTime(T*E*b,M+.38*v),B.exponentialRampToValueAtTime(m*E*b,M+v),P.connect(N).connect(R),P.start(M),P.stop(M+v+.01)}}function g(S){S==="out"?(d("bandpass",2200,420,.45,.13),p(490,1520,1190,.19,-.14,.042),p(1270,813,1880,.24,.15,.23)):S==="home"?p(1520,760,280,.35,.2):p(570,1040,640,.12,-.22,0,.054)}function y(S=0,T=0){if(!e||e.state!=="running")return;let m=e.currentTime,v=Math.min(1,Math.abs(S)/54);if(!n){let _=.54+1.29*v+.014*Math.sin(21*m)+.009*Math.sin(13*m);i.rate.setTargetAtTime(_,m,.06),i.cut.setTargetAtTime(205+v*610,m,.08),i.gain.setTargetAtTime(.069+.066*v,m,.05),r.cut.setTargetAtTime(460+v*1250,m,.12),r.gain.setTargetAtTime(.019+.245*v,m,.1)}if(T>.025&&m>=c){c=m+.28-.12*T,a*=-1;let _=.32*a,A=.38+.62*T;a>0&&p(620,920+Math.random()*440,490,.142,_,.014,.031*A),d("triangle",380+42*a,1130,.034*A,.175,_),d("bandpass",1220,3300,.094*A,.136,_),d("sine",413,191,.078*A,.088,_,.098),d("bandpass",3800,1840,.17*A,.074,_,.098)}}function x(){let S=.95+.1*Math.random();d("sine",157*S,47,.56,.174),d("bandpass",954,260,.48,.135),d("bandpass",2580,1080,.18,.068,.15);for(let[T,m,v,_]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])d("sine",T*S,T*S*.987,m,v,_);d("bandpass",3900,1560,.094,.079,-.22,.045),p(340,665,420,.1,.16,.073,.037)}function f(){p(890,1320,880,.112,-.17,.08),p(1080,1980,1680,.218,.15,.19)}return{start:h,update:y,hammer:x,success:f,mute:l,call:g}}function Um(n,e,t,i){let r=Lm(t),s=n("fieldControls"),o=n("call42"),c=n("serviceKey"),a=n("touchRace"),l=new Map,u=()=>!!globalThis.matchMedia?.("(pointer: coarse)").matches&&!e.g,h=T=>{let m=l.get(T);l.delete(T),m&&![...l.values()].includes(m)&&m.classList.remove("held")},d=()=>{for(let T of l.keys())h(T)};for(let T of a.querySelectorAll("button"))T.onpointerdown=m=>{s.hidden||a.hidden||(m.preventDefault(),T.setPointerCapture?.(m.pointerId),T.classList.add("held"),l.set(m.pointerId,T))},T.onlostpointercapture=T.onpointerup=T.onpointercancel=m=>h(m.pointerId),T.oncontextmenu=m=>m.preventDefault();function p(){d(),s.hidden=!0,a.hidden=!0}function g(){if(s.hidden||a.hidden)return 0;let T=0;for(let m of l.values())T|=Number(m.dataset.drive);return T&2?T:T|1}function y(T){if(!T?.service)return;let m=Im(T);if(m){i(m);return}r.start(),r.call(T.service.active?"out":"home"),o.blur()}function x(T,m){let v=T.service;if(!v)return;let{hits:_,panel:A,active:w}=v;Dm(T,m),!(!w||T.list[0].out||T.list[0].done)&&(v.hits>_&&r.hammer(),v.panel!==A&&r.call("move"),v.active||r.success())}let f=(T,m)=>{T.textContent!==m&&(T.textContent=m)};function S(T,m){let v=T.service,_=T.list[0];if(!v||_.out||_.done){s.hidden||p();return}let A=u();if(m&&!A){p();return}v.active&&r.update(_.v,v.travel<1?1:0),s.hidden=!1,s.classList.toggle("touch",A),!A&&!a.hidden&&d(),a.hidden=!A,c.hidden=A,f(c,e.g?e.name("crew"):"G");let w=T.t<0||v.cooldown>0||_.hp===100,M=v.active?"working":w?"waiting":"ready";o.dataset.state!==M&&(o.dataset.state=M);let b=v.active?"Recall 42":T.t<0?"42 on standby":v.cooldown?"42 \xB7 "+Math.ceil(v.cooldown)+"s":_.hp===100?"Armor full":"Deploy 42",R=v.active?v.hits+" / 9  \xB7  "+_.hp+" ARMOR":_.hp+" / 100 ARMOR";f(n("serviceName"),b),f(n("serviceStatus"),R);let D=v.active?v.hits/9:v.cooldown?1-v.cooldown/(v.hits?15:5):1;n("serviceBar").style.transform="scaleX("+D+")"}return{hide:p,mask:g,call:y,step:x,draw:S,coarse:u}}var B2=["twin","heavy","rocket","twin","heavy"],nn=n=>B2[n]||"twin";var xs=n=>nn(n.model)==="rocket"?1:36;function Ji(n){return nn(n.model)==="rocket"?1:n.mgLevel>=3&&n.fury>0?3:n.mgLevel>=2?2:1}function ru(n){return nn(n.model)==="rocket"?n.fury>0?2.2:3.2:Ji(n)===1?1.65:1.15}var z2=[0,.108,.073,.038],V2=[0,.173,.108,.05];function km(n){let e=Ji(n);n.round++,e<3&&n.ammo--,n.shot=n.ammo?(nn(n.model)==="heavy"?V2:z2)[e]:ru(n)}function Fm(n){if(n.fury=8,n.ram=0,nn(n.model)==="rocket"){n.shot=Math.min(n.shot,ru(n));return}n.mgLevel=Math.min(3,n.mgLevel+1),n.shot=0,n.ammo=xs(n)}function Nm(n){let e=Ji(n);return(nn(n.model)==="heavy"?[0,11,13,15]:[0,7,9,11])[e]*(n.bot?.7:1)}var Zo=["Originals","Dune Beetles","Apex","Raid"],Om=[["Riveted steel  \xB7  Twin recovery hooks","Slotted guards  \xB7  Cyan plate","Chrome armor  \xB7  Quad lamps","Twin stripes  \xB7  Alloy sliders","Rear spoiler  \xB7  Steel skid plate"],["Mirror chrome  \xB7  Blue coils","Obsidian  \xB7  Red coils","Brushed silver  \xB7  Gold coils","Copper  \xB7  Black trim","Midnight blue  \xB7  Ivory graphics"],["Champagne bronze  \xB7  Gold coils","Black carbon  \xB7  Blue coils","Polished chrome  \xB7  Red coils","Scarlet  \xB7  Gold coils","Pearl white  \xB7  Ultraviolet coils"],["Gunmetal  \xB7  Roof cargo and spare","Emerald  \xB7  Electric rally prototype","White and blue  \xB7  No. 09","Crimson  \xB7  Lightweight sprint coupe","Ice white  \xB7  Electric rally prototype"]],Jo=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]],gd=n=>Number.isInteger(n)&&n>=0&&n<Zo.length?n:0,xd=(n,e)=>n*5+e,G2=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function Bm(n){return[n,...G2.map(([e,t,i,r,s])=>n.map((o,c)=>({...o,name:e[c],color:t[c],top:o.top+i,acc:o.acc+r,grip:o.grip+s})))]}var Ki=[16735235,40959,16759809,16716581,13511935,63642],Cc=["Blaze orange","Electric blue","Rally gold","Signal red","Ultraviolet","Turbo mint"];var ni=[{name:"Stock",meters:0,absorb:0,loss:0,grip:0},{name:"Sport",meters:3e3,absorb:.25,loss:.1,grip:.04},{name:"Long travel",meters:12e3,absorb:.5,loss:.2,grip:.08}];function eo(n){return n>=ni[2].meters?2:n>=ni[1].meters?1:0}function zm(n,e=n){let t="dr-suspension-v1-"+n,i;try{i=JSON.parse(localStorage.getItem(t))}catch{}let r=Number.isSafeInteger(i?.meters)&&i.meters>=0?i.meters:0,s=Number.isInteger(i?.fitted)&&i.fitted>=0&&i.fitted<=eo(r)?i.fitted:eo(r),o=Number.isInteger(i?.paint)&&Ki[i.paint]?i.paint:e;function c(){try{localStorage.setItem(t,JSON.stringify({meters:r,fitted:s,paint:o}))}catch{}}return{get meters(){return r},get fitted(){return s},get unlocked(){return eo(r)},get paint(){return o},finish(a){Number.isInteger(a)&&Ki[a]&&(o=a,c())},fit(a){return!ni[a]||!Number.isInteger(a)||a>eo(r)?!1:(s=a,c(),!0)},record(a){let l=eo(r);r+=Number.isFinite(a)?Math.max(0,Math.floor(a)):0;let u=eo(r)>l;return u&&(s=eo(r)),c(),u}}}var vs=[["left","Steer left","Move the left stick left"],["right","Steer right","Move the left stick right"],["gas","Accelerate","Squeeze the right trigger"],["brake","Brake","Squeeze the left trigger"],["ramL","Ram left","Tap the left bumper"],["ramR","Ram right","Tap the right bumper"],["nitro","Nitro","Press the bottom face button"],["fire","Fire mounted weapon","Press the left face button"],["hand","Handbrake","Press the right face button"],["cam","Camera","Press the top face button"]],vd=class{constructor(){this.armed=new Set,this.active=new Set,this.passed=new Set}sample(e){for(let[t]of vs){let i=t==="left"?-e.steer:t==="right"?e.steer:e[t];i<=.08?(this.active.delete(t)&&this.passed.add(t),this.armed.add(t)):this.armed.has(t)&&i>=.46&&this.active.add(t)}}},Un=n=>document.getElementById(n),Ko=(n,e)=>{Un(n).textContent!==e&&(Un(n).textContent=e)};function H2(){let n=[["brake","ramL",53,"L"],["gas","ramR",277,"R"]].map(([t,i,r,s])=>'<g transform="translate('+r+' 2)"><rect id="shape-'+t+'" class="keycap" x="8" width="54" height="26" rx="9"/><text x="35" y="18">'+s+'2</text><rect id="shape-'+i+'" class="keycap" y="30" width="70" height="22" rx="8"/><text x="35" y="46">'+s+"1</text></g>").join(""),e=[["cam",315,80],["fire",284,111],["hand",346,111],["nitro",315,142]].map(([t,i,r])=>'<circle class="keycap" id="shape-'+t+'" cx="'+i+'" cy="'+r+'" r="15"/>').join("");return'<svg id="padArt" aria-hidden="true" viewBox="0 0 400 270"><defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#526473"/><stop offset=".46" stop-color="#2d404d"/><stop offset="1" stop-color="#12232f"/></linearGradient></defs>'+n+'<path d="M96 56H304Q360 47 375 113L394 221Q398 256 366 260Q345 264 333 242L296 188H104L67 242Q55 264 34 260Q2 256 6 221L25 113Q40 47 96 56Z" fill="url(#steel)" stroke="#71899a" stroke-width="2"/><circle cx="85" cy="111" r="48" fill="#0f1d27"/><path fill="#425662" stroke="#8398a6" d="M73 75H97V99H121V123H97V147H73V123H49V99H73Z"/><circle cx="315" cy="111" r="49" fill="#0f1d27"/>'+e+'<rect class="keycap" id="shape-reset" x="157" y="111" width="32" height="12" rx="6"/><rect class="keycap" id="shape-pause" x="211" y="111" width="32" height="12" rx="6"/><text x="173" y="102" style="font-size:10px">SELECT</text><text x="227" y="102" style="font-size:10px">START</text><circle cx="141" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><circle cx="259" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><path id="shape-left" d="m99 175-10 9 10 9z"/><path id="shape-right" d="m183 175 10 9-10 9z"/><circle class="keycap" id="steerStick" cx="141" cy="184" r="24"/><circle class="keycap" id="shape-crew" cx="259" cy="184" r="24"/></svg>'}function Vm({pad:n,show:e,close:t,play:i,remap:r}){let s,o,c,a=!1,l=()=>{s=new vd,o="",c="",a=!1};function u(){l(),e('<section id="padCheck"><h3><em></em>Controller check</h3><div class="device"><i></i><span id="deviceName">Looking for input</span><select aria-label="Controller" id="devices" hidden></select></div><div class="padColumns"><div>'+H2()+'<div class="pcMeters">'+[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([p,g])=>"<div>"+g+' <b id="pcVal-'+p+'"></b><div class="gauge"><i id="pcBar-'+p+'"></i></div></div>').join("")+'</div><p id="lastInput"></p></div><div id="checklist">'+vs.map(([p,g])=>'<div id="step-'+p+'"><i></i><span>'+g+'</span><b id="binding-'+p+'"></b></div>').join("")+'</div></div><div id="pcCue" role="status"><strong id="pcCount"></strong><span id="nextMove"></span></div><p>42 repair track \xB7 From the garage, press '+n.name("crew")+' to open. On the track use L1 to deploy or recall, Start to pilot and R2 to hammer.</p><div id="pcButtons"><button id="pcReset">Retest</button><button id="pcEdit">Remap</button><button id="pcGarage">Garage</button><button id="pcGo" class="primary">Battle Royale</button></div></section>'),Un("devices").onchange=p=>{n.select(Number(p.target.value)),l()},Un("pcReset").onclick=l,Un("pcEdit").onclick=()=>r(u),Un("pcGarage").onclick=t,Un("pcGo").onclick=i,Un("pop").scrollTop=0,h()}function h(){let p=n.g,g=n.state,y=p?p.index+" "+p.id:"";o!==y&&(l(),o=y);let x=Un("devices"),f=n.devices||[],S=JSON.stringify(f.map(A=>[A.index,A.id]));if(x.dataset.list!==S){x.dataset.list=S,x.replaceChildren(),x.hidden=f.length<2;for(let A of f){let w=document.createElement("option");w.value=A.index,w.textContent="Pad "+(A.index+1),w.selected=A.index===p?.index,x.append(w)}}Un("padCheck").classList.toggle("linked",!!p),Ko("deviceName",p?p.id+"  \xB7  "+(p.mapping==="standard"?"Standard":"Check layout"):n.unsupported?"Controller access unavailable":"Waiting for controller"),p&&!document.hidden&&s.sample(g);let T=vs.find(([A])=>!s.passed.has(A)),m=s.passed.size,v=vs.find(([A])=>s.active.has(A)&&!s.passed.has(A));for(let[A]of vs){let w=Un("step-"+A),M=Un("shape-"+A),b=(g[A]||0)>.12;w.classList.toggle("done",s.passed.has(A)),w.classList.toggle("prompt",!!p&&T?.[0]===A),M.classList.toggle("moving",b),M.classList.toggle("target",!!p&&T?.[0]===A),Ko("binding-"+A,n.name(A))}for(let A of["reset","pause","crew"])Un("shape-"+A).classList.toggle("moving",(g[A]||0)>.5);Un("steerStick").setAttribute("cx",141+(g.steer||0)*13);for(let A of["steer","gas","brake"]){let w=g[A]||0,M=Un("pcBar-"+A);Ko("pcVal-"+A,Math.round(w*100)+"%"),M.style.width=Math.abs(w)*(A==="steer"?50:100)+"%",A==="steer"&&(M.style.left=50+Math.min(w,0)*50+"%")}let _=vs.filter(([A])=>(g[A]||0)>.12).map(([,A])=>A);if(p){let A=Array.from(p.buttons).findIndex(w=>w.pressed||w.value>.25);if(A>=0)c="Button "+A;else if(!_.length){let w=Array.from(p.axes).findIndex(M=>Math.abs(M)>.6);w>=0&&(c="Axis "+w)}}Ko("lastInput",p?_.length?_.join("  \xB7  "):c?"Last input  \xB7  "+c:"Inputs centered":"Keep this tab in front."),a=!!p&&!T,Un("pcCue").classList.toggle("complete",a),Ko("pcCount",m+" / "+vs.length),Ko("nextMove",p?a?"Controls verified. Press Start to race.":v?"Release the control to confirm.":s.armed.has(T[0])?n.custom[T[0]]!=null?"Use "+n.name(T[0])+" for "+T[1].toLowerCase()+".":T[2]+".":"Release the controls and center the stick.":n.unsupported?"Open the game directly in a desktop browser.":"Click here and tap a button on your Pro 2.")}function d(){return Un("padCheck")?(h(),!document.hidden&&n.g&&(a&&n.edges.menu?i():n.edges.reset&&!vs.some(([p])=>n.edges[p])&&t()),!0):!1}return{open:u,tick:d}}var ys=[["gas","Accelerate","W",7,"R2"],["brake","Brake","S",6,"L2"],["left","Steer left","A","a0-","Stick \u2190"],["right","Steer right","D","a0+","Stick \u2192"],["nitro","Nitro","Shift",0,"Bottom"],["hand","Handbrake","F",1,"Right"],["fire","Fire mounted weapon","Space",2,"Left"],["ramL","Ram left","Q",4,"L1"],["ramR","Ram right","E",5,"R1"],["item","Use pickup","X",10,"L3"],["cam","Camera","C",3,"Top"],["reset","Recover / replay","R",8,"Select"],["pause","Pause / exit test","Esc",9,"Start"],["song","Next track","B",15,"D-pad \u2192"],["mute","Mute","M",14,"D-pad \u2190"],["hud","Toggle HUD","H",12,"D-pad \u2191"],["slow","Slow sand test","T",13,"D-pad \u2193"],["crew","42 \xB7 Track / deploy","G",11,"R3"]],no=n=>Math.min(1,Math.max(0,n||0)),to=(n,e)=>Number(n.axes[e])||0,ki=(n,e)=>no(n.buttons[e]?.value??Number(n.buttons[e]?.pressed)),Gm=n=>"dr-pad-3-"+n;function W2(n,e){return typeof e=="number"?ki(n,e):no(typeof e=="string"?to(n,0)*(e==="a0-"?-1:1):(to(n,e.axis)-e.start)*e.sign/e.span)}var su=class{constructor(){this.g=null,this.custom={},this.dead=.12,this.gain=1,this.clear()}clear(){this.mask=0,this.analog=null,this.edges={},this.state={},this.lastButtons={},this.pending=null}save(){try{localStorage.setItem(Gm(this.g.id),JSON.stringify({custom:this.custom,dead:this.dead,gain:this.gain}))}catch{}}defaults(){this.custom={},this.dead=.12,this.gain=1,this.save(),this.clear()}load(){this.custom={},this.dead=.12,this.gain=1;try{let e=JSON.parse(localStorage.getItem(Gm(this.g.id)));e&&typeof e.custom=="object"&&e.custom&&(this.custom=e.custom,this.dead=no(e.dead),this.gain=e.gain||1)}catch{}}name(e){let t=this.custom[e];return t==null?ys.find(i=>i[0]===e)?.[4]||"":typeof t=="string"?t==="a0-"?"Stick \u2190":"Stick \u2192":typeof t=="number"?"Btn "+t:"Axis "+t.axis+(t.sign<0?"\u2212":"+")}bind(e){this.g&&(this.pending={key:e,axes:Array.from(this.g.axes),buttons:Array.from(this.g.buttons,(t,i)=>ki(this.g,i))})}learn(){let e=this.pending,t=this.g,i;for(let r=0;r<t.buttons.length;r++)if(ki(t,r)>.55&&e.buttons[r]<.2){i=r;break}if(i==null)for(let r=0;r<t.axes.length;r++){let s=to(t,r),o=e.axes[r]||0,c=Math.sign(s-o);if(Math.abs(s-o)>.6){i={axis:r,start:o,sign:c,span:Math.max(.65,1-c*o)};break}}if(i!=null){let r=ys.find(([s,,,o])=>s!==e.key&&JSON.stringify(this.custom[s]??o)===JSON.stringify(i));r&&(this.custom[r[0]]=this.custom[e.key]??ys.find(s=>s[0]===e.key)[3]),this.custom[e.key]=i,this.pending=null,this.save(),this.suppress=!0}}select(e){let t=this.devices?.find(i=>i.index===e);t&&(this.preferred=t.id,this.slot=e)}poll(e){if(this.edges={},this.connected=this.lost=!1,e===void 0)try{e=globalThis.navigator?.getGamepads?.()}catch{e=null}this.unsupported=!e;let t=Array.from(e||[]).filter(u=>u&&u.connected!==!1);this.devices=t;let i=this.g,r=t.find(u=>u.id===this.preferred&&u.index===this.slot)||t.find(u=>u.id===this.preferred)||t.find(u=>/8bitdo|pro 2/i.test(u.id))||t.find(u=>u.index===i?.index&&u.id===i?.id)||t[0];if(!r){this.lost=!!i,this.g=null,i&&this.clear();return}this.g=r,(!i||r.index!==i.index||r.id!==i.id)&&(this.clear(),this.load(),this.connected=!0,this.suppress=!0),this.pending&&this.learn();let s={},o=this.lastButtons;for(let[u,,,h]of ys)s[u]=W2(r,this.custom[u]??h);let c=s.right-s.left,a=no((Math.abs(c)-this.dead)/(1-this.dead));s.steer=Math.sign(c)*no((a*.63+a*a*.37)*this.gain);for(let u of["gas","brake"])s[u]=no((s[u]-.04)/.96);this.state=s;let l={...s,ok:ki(r,0),back:ki(r,1),menu:ki(r,9),tabLeft:ki(r,14),tabRight:ki(r,15),prev:+(ki(r,14)>.5||to(r,0)<-.65),next:+(ki(r,15)>.5||to(r,0)>.65),up:+(ki(r,12)>.5||to(r,1)<-.65),down:+(ki(r,13)>.5||to(r,1)>.65)};if(!this.pending&&!this.suppress)for(let u in l)l[u]>.5&&!(o[u]>.5)&&(this.edges[u]=!0);this.suppress=!1,this.lastButtons=l,this.mask=(s.item>.5?1024:0)|(s.gas?1:0)|(s.brake?2:0)|(s.hand>.5?4:0)|(s.nitro>.5?8:0)|(s.ramL>.5?16:0)|(s.ramR>.5?32:0)|(s.fire>.5?64:0)|(s.steer<0?128:s.steer>0?256:0)|(this.edges.reset?512:0),this.analog={gas:s.gas,brake:s.brake,steer:s.steer}}combine(e){if(!this.g||this.pending)return[e,null];let t=this.analog;return[e|this.mask,{gas:e&1?1:t.gas,brake:e&2?1:t.brake,steer:e&384?+!!(e&256)-+!!(e&128):t.steer}]}};var er=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],tr=Bm(er),$t=12e3,yd=["Red Basin","Knife Ridge","Salt Flats","The Narrows","Star Dunes","Sunset Run"],{sin:wt,cos:ji,abs:dt,atan:jo,exp:P4,max:Ti,min:_s}=Math,De=(n,e,t)=>Ti(e,_s(n,t)),_d=n=>De(Math.floor(n/2e3),0,5);function Qi(n){return n=De(n,0,1),n*n*(3-2*n)}var nr=n=>Qi(_s((n-3920)/260,(6110-n)/260)),Vt=n=>9.64+.55*wt(n/131)+.32*wt(n/64)+nr(n)*1.2-.79*Qi(_s((n-6e3)/250,(8050-n)/240)),io=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],ou=new Float32Array($t+1);function Hm(n){if(!n||n===io.length-1)return 0;let[e,t]=io[n],[i,r]=io[n-1],[s,o]=io[n+1],c=(t-r)/(e-i),a=(o-t)/(s-e);return c*a<=0?0:2*c*a/(c+a)}for(let n=1;n<io.length;n++){let[e,t]=io[n-1],[i,r]=io[n],s=i-e,o=Hm(n-1)*s,c=Hm(n)*s;for(let a=e;a<=i;a++){let l=(a-e)/s;ou[a]=t+(r-t)*Qi(l)+l*(1-l)*(o*(1-l)-c*l)}}function ut(n){if(n<=0||n>=$t)return 0;let e=Math.floor(n);return ou[e]+(n-e)*(ou[e+1]-ou[e])}var pi=n=>(ut(n+2)-ut(n-2))*.25,ii=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],ro=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],yt=[];function Fi(n,e,t){yt.push({s:n,x:ut(n)+e,kind:t})}Fi(65,-2.65,"nitro");Fi(65,2.65,"shield");for(let n=0;n<ii.length;n++){let[e]=ii[n],t=n%2?1:-1,i=ii[n+1]?.[0]??$t,r=i-e,s=n===0?-2.65:n%4===2?0:t*2.45;if(Fi(e+25,s,ro[n%3]),n%4===2&&Fi(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),c=t*(n%3===0?3.1:1.8);Fi(o,-c,ro[(n+1)%3]),Fi(o,c,ro[3+[2,3,1,0,1,3][n%6]])}n+1<ii.length&&r>270&&Fi(i-76,-t*(n%4===1?.25:2.8),ro[3+[0,2,1,3,2,0][n%6]])}for(let n=0;n<62;n++){let e=94+191*n;yt.every(t=>dt(t.s-e)>14)&&ii.every(t=>dt(t[0]-e)>22)&&Fi(e,(n%2?1:-1)*(n?5.65:4.8),"barrel")}for(let n=0;n<70;n++){let e=42+n*171;for(let t of[0,23,-23,45,-45]){let i=e+t;if(!(yt.some(r=>dt(r.s-i)<14)||ii.some(r=>i>=r[0]-13&&i<r[0]+48))){Fi(i,n?(n%2?-1:1)*[2.65,1.5,3.3,0][n%4]:-2.65,["bomb","emp","smoke"][n%3]);break}}}Fi(87,-1.2,"fury");Fi(245,0,"fury");var Rc=yt.filter(n=>n.kind==="fury").map(n=>n.s).sort((n,e)=>n-e);for(let n=1;n<Rc.length;n++){let e=Math.round((Rc[n]+Rc[n-1])/2);if(!(Rc[n]-Rc[n-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let i=e+t;if(!(yt.some(r=>dt(r.s-i)<18)||ii.some(r=>i>=r[0]-15&&i<r[0]+70))){Fi(i,0,"fury");break}}}yt.sort((n,e)=>n.s-e.s).forEach((n,e)=>{n.id=e});var au=new Float32Array($t+1);for(let[n,e,t]of ii)for(let i=-t;i<=t;i++)au[n+i]=e*.5*(1+ji(i*Math.PI/t));function X2(n){let e=Math.floor(n);return(n>0&&n<$t?au[e]+(n-e)*(au[e+1]-au[e]):0)+(1-nr(n))*(3.5*wt(n*.011)+1.3*wt(n*.023)+.28*wt(n*.047))+.19*wt(n*.031)}function Pe(n,e){let t=n-ut(e),i=dt(t);if(i>=240)return 0;let r=1-nr(e),s=0;if(i<84){s=X2(e)+r*(t*.019*wt(e*.026)+.067*wt(e*.095+n*.22)+.028*ji(e*.159-n*.16));let g=Qi((i-Vt(e)+1.1)/51);if(g&&(s+=g*(13+8*wt(e/48+n/26)+3*wt(n/11+e/17)+6*ji(e/77-n/25))*(.4+.6*r)),i<=20)return s}let o=.019*n+.012*e+.44*wt(.024*e-.013*n)+.15*wt(.038*n+.017*e)-1.22,c=.021*n-.028*e+.29*ji(e*.052+n*.017),a=.058*n-.019*e+.81*wt(.018*n+.027*e),l=wt(o+.24*ji(2*o)+.065*wt(a)),u=1.17-1.155*Math.sqrt(l*l+.025),h=wt(a*.73+wt(o)*1.23),d=1.1-1.09*Math.sqrt(h*h+.018),p=1.7+(.09+.91*r)*(u*(16.8+6.5*ji(c))+5.2*wt(c*.73)+2.3*wt(.041*n+.023*e)+d*(2.3+2.8*u));return i<84?s+Qi((i-20)/64)*(p-s):p*(1-Qi((i-120)/120))}var q2=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function Y2(n,e={},t=!1){let i=e.model??n%5,r=t?48:Math.floor(n/2)*7,s=t?0:n%2?2.65:-2.65;return{i:n,name:e.name||q2[n],model:i,bot:!e.name,x:s,s:r,y:Pe(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:xs({model:i}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Qo(n=[],e=!1){let t=e?1:De(n.length,2,10),i=Array.from({length:t},(r,s)=>Y2(s,n[s],e));return t===2&&i[1].bot&&i[0].model===1&&(i[1].model=0),{t:e?0:-3.2,test:e,list:i,spent:[]}}var Wm=1e3;function Pc(n=0,e=[],t){typeof e=="number"&&(t=e,e=[]),t??=Math.floor(Math.random()*4294967296);let i=e.length?e.slice(0,10):[{name:"You",model:n}],r=Qo(Array.from({length:10},(u,h)=>i[h]||{}));Object.assign(r,{royale:!0,seed:t>>>0,nextCut:Wm,lastCut:null});let s=r.seed;function o(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let c=[4,5,6,7,2,3,0,1,8,9],a=r.list.map(u=>u.model);for(let u=9;u>i.length;u--){let h=i.length+Math.floor(o()*(u-i.length+1)),d=a[u];a[u]=a[h],a[h]=d}let l={alive:10};for(let u of r.list){let h=c[u.i];u.s=Math.floor(h/2)*9,u.y=Pe(u.x,u.s),u.lives=1,u.shield=5,u.field=l,u.model=a[u.i],u.ammo=xs(u),u.line=(h%2?1:-1)*(1.6+o()*3.8),u.pace=43+o()*11,u.phase=o()*Math.PI*2}return r}function Xm(n,e){n.out=Ti(.001,e),n.hp=n.lives=n.v=n.vx=n.vy=n.boost=n.fury=n.nitro=n.shield=0,n.field.alive--}function $2(n){let e=null,t=null;for(let i of n.list)i.out||((!e||i.s>e.s)&&(e=i),(!t||i.s<=t.s)&&(t=i));e!==t&&e.s>=n.nextCut&&(n.lastCut={name:t.name,i:t.i,t:n.t,s:n.nextCut},t.cut=!0,Xm(t,n.t),n.nextCut+=Wm)}function cu(n,e){n.event=e,n.flash=1.3}function bs(n,e,t,i,r=0){if(e.field?.alive===1||e.shield>0||r===-1&&e.gunLock>0||e.reboot>0||e.done||e.out)return;let s=e.v,o=e.vx,c=1/Math.sqrt(er[e.model].mass);e.hp=Ti(0,e.hp-Math.round(t*c)),e.hit=.46,r!==-1&&(e.shield=e.field?1.8:.96),r===-1?(e.hit=.17,n.bot?e.shield=e.field?.78:1.35:e.gunLock=Ji(n)===3?.18:.27):r&&cu(e,r),r!==8&&r!==9&&r!==-1&&(e.vx+=i*7*c,e.v*=1-(n?.105:.22)*c),e.hp||(e.wreck++,e.launchV=s,e.launchX=o,n&&n!==e&&n.kos++,e.slot=e.ttl=e.jam=0,e.lives--,e.v*=.38,e.shield=6,e.nitro=0,e.fury=0,e.boost=0,e.lives?e.reboot=2.25:e.field?Xm(e,e.raceTime):(e.out=Ti(.001,e.raceTime),e.v=e.vx=e.vy=0))}function lu(n,e,t){if(n.spent.includes(e.id))return;n.spent.push(e.id);let i=Pe(e.x,e.s);for(let r of n.list){let s=Math.hypot(r.x-e.x,r.s-e.s,(r.y-i)*1.6);s<7&&bs(t,r,s<2.2?23:17*(1-(s-2.2)/4.8)+3,r.x>=e.x?.55:-.55,3)}}function Z2(n,e){for(;n.cursor<yt.length&&yt[n.cursor].s<=n.s;){let t=yt[n.cursor++],i=ro.indexOf(t.kind)+1;if(n.reboot||n.out||dt(t.x-n.x)>(i<4?2.03:2.1))continue;let r=n.y-Pe(n.x,n.s);if(i===3)r<1.12&&lu(e,t,null);else if(i<=2){if(r<1.12){let s=i===2&&dt(t.x-n.x)<1.12,o=s&&n.v>72?140:(i===2?18:11)+Ti(0,n.v-48)*(s?.67:.21);bs(null,n,o,n.x>=t.x?.55:-.55,i)}}else if(r<1.9){if(i>=8){if(n.slot||e.t-n.useT<.81)continue;n.slot=i-7,n.ttl=7,cu(n,i+3);continue}cu(n,i),i===4&&(n.charge=100,n.nitro=4),i===5&&(n.hp=_s(100,n.hp+50)),i===6&&(n.shield=8),i===7&&Fm(n)}}}function qm(n,e,t){for(let i of n.list){if(n.t-i.fogT>4||i.fs<e.s-3||i.fs>t.s+2)continue;let r=De((i.fs-e.s)/(t.s-e.s),0,1);if(dt(e.x+(t.x-e.x)*r-i.fx)<5.2)return!0}return!1}function J2(n,e){if(e.use++,e.used=e.slot,e.slot=e.ttl=0,e.useT=n.t,e.ox=e.x,e.os=e.s,e.oy=e.y+1.74,e.used===1){let t=60,i=null;for(let r of n.list){let s=r.s-e.s;s>2&&s<t&&!r.out&&!r.reboot&&!r.done&&dt(r.x-e.x-s*Math.tan(e.yaw))<5+s*.22&&!qm(n,e,r)&&(i=r,t=s)}e.ts=i?i.s+.8*i.v*ji(i.yaw):e.s+Ti(32,20+.8*e.v*ji(e.yaw)),e.tx=i?i.x+.8*i.vx:e.x+(e.ts-e.s)*Math.tan(e.yaw),e.ty=Pe(e.tx,e.ts)+.45}else if(e.used===2)for(let t of n.list)t===e||t.out||t.reboot||t.done||t.shield>0||Math.hypot(t.x-e.x,t.s-e.s)>25||(t.jam=1.65,t.v*=.8,t.boost=t.nitro=0);else e.fogT=n.t,e.fx=e.x,e.fs=e.s-2}function K2(n,e){e.det=e.use;for(let t of n.list){let i=Math.hypot(t.x-e.tx,t.s-e.ts,t.y+.45-e.ty);i<10&&bs(e,t,(e.bot?15:46)*(1-.78*i/10),t.x>=e.tx?.9:-.9,14)}for(let t of yt)t.kind==="barrel"&&Math.hypot(t.x-e.tx,t.s-e.ts)<9&&lu(n,t,e)}function j2(n,e,t,i){e.rocketT=n.t;let r=n.service&&e===n.list[0],s=r?.4:2.3;e.rx=e.x+s*wt(e.yaw),e.rs=e.s+s*ji(e.yaw),e.ry=e.y+(r?2.1:1.7),e.ex=e.x+e.dx+(t?t.vx*.32:0),e.es=e.s+e.beam+(t?t.v*ji(t.yaw)*.32:0),e.ey=Pe(e.ex,e.es)+(t?1.1:i?.6:.12);let o=Math.ceil(Math.hypot(e.ex-e.rx,e.es-e.rs));for(let c=1;c<o;c++){let a=c/o,l=e.rx+(e.ex-e.rx)*a,u=e.rs+(e.es-e.rs)*a,h=Pe(l,u);if(!(e.ry+(e.ey-e.ry)*a>h)){e.ex=l,e.es=u,e.ey=h,e.target=-1;break}}}function Q2(n,e){if(e.exploded=e.round,!n.test){for(let t of n.list){if(t===e)continue;let i=Math.hypot(t.x-e.ex,t.s-e.es,t.y+1-e.ey);i<9&&bs(e,t,(e.bot?17:48)*(1-.85*i/9),t.x>=e.ex?.9:-.9,14)}for(let t of yt)t.kind==="barrel"&&Math.hypot(t.x-e.ex,t.s-e.es)<8&&lu(n,t,e)}}function ev(n,e,t){let i=e.list;if(t&48&&n.ram<=0){n.dir=t&16?-1:1,n.ram=n.fury?.72:1.8;for(let r of i)r!==n&&dt(r.s-n.s)<5.3&&dt(r.y-n.y)<2&&(r.x-n.x)*n.dir>0&&dt(r.x-n.x)<6.5&&bs(n,r,n.bot?n.fury?25:16:n.fury?37:21,n.dir)}if(t&64&&n.shot<=0){let r=Math.tan(n.yaw),s=76,o=null,c=null;for(let l of i){let u=l.s-n.s;u>2.4&&u<s&&dt(l.x-n.x-u*r)<1.85+u*.132&&!l.done&&!l.out&&!l.reboot&&!qm(e,n,l)&&(s=u,o=l)}if(!e.test)for(let l=n.cursor;l<yt.length;l++){let u=yt[l],h=u.s-n.s;if(h>=s)break;if(h>2.3&&u.kind==="barrel"&&!e.spent.includes(l)&&dt(u.x-n.x-h*r)<1.36+h*.082){c=u,s=h,o=null;break}}km(n);let a=o||c;n.dx=a?a.x-n.x:r*s+wt(n.round*43)*1.23,n.dy=o?o.y-n.y-.7:c?Pe(c.x,c.s)-n.y-1.24:s*wt(n.pitch)-2.9;for(let l=3;l<s;l+=1.4){let u=l/s;if(!(n.y+1.91+n.dy*u>Pe(n.x+n.dx*u,n.s+l))){s=l,n.dx*=u,n.dy*=u,o=c=null;break}}if(n.beam=s,n.target=o?o.i:c?-2:-1,nn(n.model)==="rocket")return j2(e,n,o,c);c&&lu(e,c,n),o&&bs(n,o,Nm(n),0,-1)}}function tv(n,e){let t=dt(pi(n.s+48)-pi(n.s+8));if(e.royale){let c=e.front-n.s,a=De((10-n.field.alive)/8,0,1),l=n.pace+a*3.4+2.7*wt(n.phase+e.t*.47)+De(c*.101,-8,13)-8*t,u=n.v<l?1:0;if(c>25&&n.charge>(n.boost?1:16)&&t<.32&&n.v<l+5&&(u|=9),e.t>13&&wt(n.phase+e.t*.429)>.97-a*.09)for(let h of e.list)n===h||h.out||h.done||h.shield||(dt(h.s-n.s)<4&&dt(h.x-n.x)<6?u|=h.x<n.x?16:32:h.s>n.s&&h.s-n.s<39&&dt(h.x-n.x-(h.s-n.s)*Math.tan(n.yaw))<3&&(u|=64));return u}let i=e.list.find(c=>!c.bot&&!c.out&&!c.done),r=i?i.s-n.s:0,s=55+2.8*wt(n.i*29+e.t*.55)+De(r*.23,-16,17)-11*t,o=(n.v<s?1:0)|(r>16&&n.charge>(n.boost?1:18)&&t<.29?8:0);if(e.t>8&&wt(n.i*6.8+e.t*.73)>.9)for(let c of e.list)n===c||c.out||c.done||(dt(c.s-n.s)<4&&dt(c.x-n.x)<6?o|=c.x<n.x?16:32:c.s>n.s&&c.s-n.s<34&&dt(c.x-n.x-(c.s-n.s)*Math.tan(n.yaw))<2.8&&(o|=64));return o}function nv(n,e,t){let i=De(n.v*1.6,46,102);for(let r=n.cursor;r<yt.length;r++){let s=yt[r],o=s.s-n.s;if(s.kind==="barrel"&&t.includes(r)||ro.indexOf(s.kind)>=7&&(n.slot||dt(e-s.x+ut(s.s))>2.7)||s.s===65&&s.x<0)continue;if(o>i)break;let c=s.x-ut(s.s),a=c;if(ro.indexOf(s.kind)<3){if(n.shield>o/Ti(1,n.v)||dt(e-c)>2.3||n.v>43&&ii.some(l=>s.s===l[0]+25))continue;a=c<0?2.8:-2.8}else{if(s.kind==="repair"&&n.hp>86)continue;if(n.field&&dt(e-c)>3.8&&s.kind!=="repair")continue}return e+(a-e)*Qi((i-o)/(i*.6))}return e}function iv(n,e){n.x=ut(e),n.v*=.47,n.y=Pe(n.x,e),n.vy=0,n.yaw=jo(pi(e)),n.vx=wt(n.yaw)*n.v,n.steer=0,n.reset=3,n.air=0,n.pitch=n.roll=n.land=0}function uu(n,e,t,i=[]){if(n.t+=t,n.t<0)return;let r=n.list;if(n.royale){n.front=0;for(let s of r)!s.bot&&!s.out&&(n.front=Ti(n.front,s.s));if(!n.front)for(let s of r)s.out||(n.front=Ti(n.front,s.s))}for(let s of r)s.raceTime=n.t;for(let s of r)s.rocketT>=0&&s.exploded!==s.round&&n.t-s.rocketT>=.32&&Q2(n,s);for(let s of r)s.used===1&&s.det!==s.use&&n.t-s.useT>=.8&&K2(n,s);for(let s of r){if(s.done||s.out)continue;let o=n.test?1|e[s.i]&64:s.bot?tv(s,n):e[s.i]||0,c=(tr[n.series]||er)[s.model],a=s.s,l=ni[s.suspension]||ni[0];for(let se of["gunLock","ttl","jam","hit","land","ram","shot","shield","reset","fury","nitro","flash"])s[se]=Ti(0,s[se]-t);!s.fury&&s.mgLevel===3&&(s.mgLevel=2),s.ttl||(s.slot=0);let u=!!(o&1024);s.slot&&!s.jam&&!s.reboot&&(u&&!s.held||s.bot&&s.ttl<5.7-s.i*.17)&&J2(n,s),s.held=u,s.jam&&(o&=-121),!s.ammo&&!s.shot&&(s.ammo=xs(s)),s.reboot>0&&(o=0,s.reboot=Ti(0,s.reboot-t),s.reboot||(s.hp=100,s.ammo=xs(s),s.shot=0)),o&512&&!s.reset&&iv(s,a);let h=s.x-ut(a),d=Vt(a),p=dt(h)-d,g=Qi((p+.8)/6),y=.22*g+.53*Qi((p-4)/22),x=!n.test&&!s.bot&&!s.reboot?i[s.i]:null,f=x?De(x.gas||0,0,1):+!!(o&1),S=x?De(x.brake||0,0,1):+!!(o&2),T=o&4,m=!s.jam&&(s.nitro>0||o&8&&s.charge>.35&&f>0);s.boost=m?1:0;let v=(n.royale?n.front:r[0].s)-a,_=s.bot?5+(n.royale?12:24)*Qi((v-18)/58):5;if(s.charge=De(s.charge+t*(s.nitro>0?0:m?-29:o&8?0:_),0,100),o&112&&ev(s,n,o),s.out)continue;let A=Pe(s.x,a),w=s.y-A<.045&&s.air<.065,M=c.grip*(T?.46:1)*(w?1:.075)*(1-(.27-l.grip)*g),b=x?De(x.steer||0,-1,1):+!!(o&256)-+!!(o&128),R=De(s.v/10,0,1)*(1.22-.0065*s.v)*(T?1.42:1)*(1-.22*g);if(s.bot||n.test){let se=De(s.v*.74,12,50),ve=n.test?0:n.royale?s.line+wt(a/44+s.phase)*.64:(2.8*(s.i%2?1:-1)+wt(s.s/44+s.i)*.47)*(1-.87*Qi((dt(r[0].s-a)-8)/20)),ce=jo((ut(a+se)+(n.test?0:nv(s,ve,n.spent))-s.x)/se);b=De((ce-s.yaw)*5,-1,1)}s.steer+=(b-s.steer)*t*(b?9:13),s.yaw=De(s.yaw+s.steer*t*R*(w?1:.38),-.94,.94);let D=wt(s.yaw),E=ji(s.yaw),P=De((Pe(s.x+D,a+E)-Pe(s.x-D,a-E))*.5,-.88,.88),N=f*c.acc*(s.jam?.28:1)+(m?15+4*(1-De(s.v/45,0,1)):0)-S*29-(T?8:0)-P*9.81;s.v=De(s.v+t*((w?N:0)-c.acc*(s.v/c.top)**2-(f?0:1.6)-(w?y*s.v*(1-l.loss):0)-dt(s.steer)*s.v*.05),0,78),s.vx+=(s.v*D-s.vx)*_s(1,t*M);let B=s.v*E;s.x+=t*s.vx,s.s+=t*B;let Y=Pe(s.x,s.s);if(s.vy-=t*9.81,s.y+=s.vy*t,s.y<=Y){if(s.air>.14){let se=dt(s.vy-(Y-A)/t);s.land=De(se*.052,.08,.56),!n.test&&se>11.8&&bs(null,s,_s(12,4+(se-11.8)*1.8)*(1-l.absorb),0,8),!n.test&&s.air>=.48&&s.v>18&&se<=11.8&&s.charge<99&&dt(s.x-ut(s.s))<Vt(s.s)&&dt(s.yaw-jo(pi(s.s)))<.31&&!s.hit&&(s.charge=_s(100,s.charge+12),cu(s,10))}s.vy=(Y-A)/t,s.y=Y,s.air=0}else s.air+=t;let J=jo((Pe(s.x+1.5*D,s.s+1.5*E)-Pe(s.x-1.5*D,s.s-1.5*E))/3),ge=jo((Pe(s.x+E,s.s-D)-Pe(s.x-E,s.s+D))*.5);s.pitch+=((s.air>.065?jo(s.vy/Ti(B,1))*.85:J)-s.pitch)*t*10,s.roll+=(ge+s.steer*.095-s.roll)*t*8,n.test||Z2(s,n),!s.out&&s.s>=$t&&(s.done=n.t,s.s=$t,s.v=0)}for(let s of r)for(let o of r)if(s.i<o.i&&!s.done&&!s.out&&!o.done&&!o.out&&!s.reboot&&!o.reboot&&dt(s.s-o.s)<4&&dt(s.x-o.x)<2.42&&dt(s.y-o.y)<1.65){let c=o.x-s.x,a=o.s-s.s,l=Math.sign(c)||1,u=dt(a)<2.92?(s.vx-o.vx)*l:(s.v-o.v)*Math.sign(a);if(u>12)for(let h of[s,o])bs(null,h,u>=65?140:_s(72,u*.35+Ti(0,u-24)*1.55),0,9);if(s.out||o.out||s.reboot||o.reboot)continue;if(dt(a)<2.92){let h=(2.42-dt(c))*.52*l;s.x-=h,o.x+=h,(o.vx-s.vx)*l<0&&(s.vx-=l*2,o.vx+=l*2)}else{let h=a>0?o:s,d=a>0?s:o;if(d.v>h.v){let p=(d.v-h.v)*.58;d.v-=p,h.v+=p*.8}d.s-=t*2,d.vx+=(d.x>h.x?1:-1)*t*18}}if(n.royale&&$2(n),!n.test&&r.length>1){let s=null,o=0;for(let c of r)c.out||(s=c,o++);o===1&&!s.done&&(s.done=n.t,s.v=0)}}var Ic=n=>n.slice().sort((e,t)=>e.out||t.out?e.out&&t.out?t.out-e.out:e.out?1:-1:e.done||t.done?e.done&&t.done?e.done-t.done:e.done?-1:1:t.s-e.s);var Sd=$t/1e3,bd=new Map;function Ym(n){let e="dr-solo-km-v1-"+n;if(bd.has(e))return bd.get(e);let t;try{t=JSON.parse(localStorage.getItem(e))}catch{}let i=Array.from({length:Sd},(s,o)=>Number.isFinite(t?.[o])&&t[o]>0?t[o]:null),r={key:e,best:i};return bd.set(e,r),r}var Md=n=>Ym(n).best[Sd-1];function $m(n){let{key:e,best:t}=Ym(n),i=0,r=null,s=0;return{get improved(){return s},get latest(){return r},update(o,c){for(;i<Sd&&o>=(i+1)*1e3&&c>0;){let a=t[i],l=!a||c<a;if(l){a&&s++,t[i]=c;try{localStorage.setItem(e,JSON.stringify(t))}catch{}}r={km:++i,at:c,delta:a?c-a:null,record:l}}}}}var A1=0,cp=1,E1=2;var fl=1,C1=2,Pr=3,ar=0,Fn=1,Mt=2,es=0,ho=1,qn=2,lp=3,up=4,R1=5,Ps=100,P1=101,I1=102,D1=103,L1=104,U1=200,k1=201,F1=202,N1=203,zu=204,Vu=205,O1=206,B1=207,z1=208,V1=209,G1=210,H1=211,W1=212,X1=213,q1=214,yh=0,_h=1,bh=2,fo=3,Sh=4,Mh=5,Th=6,wh=7,Ah=0,Y1=1,$1=2,ts=0,Z1=1,J1=2,K1=3,j1=4,Q1=5,eg=6,tg=7;var hp=300,_o=301,bo=302,La=303,Eh=304,dl=306,si=1e3,Cs=1001,Ar=1002,mi=1003,ng=1004;var pl=1005;var en=1006,Ch=1007;var Nn=1008,fp=1008,lr=1009,dp=1010,pp=1011,Ua=1012,Rh=1013,Ir=1014,ur=1015,ka=1016,Ph=1017,Ih=1018,Fa=1020,mp=35902,gp=35899,xp=1021,vp=1022,ai=1023,ya=1026,Na=1027,Dh=1028,Lh=1029,yp=1030,Uh=1031;var kh=1033,ml=33776,gl=33777,xl=33778,vl=33779,Fh=35840,Nh=35841,Oh=35842,Bh=35843,zh=36196,Vh=37492,Gh=37496,Hh=37808,Wh=37809,Xh=37810,qh=37811,Yh=37812,$h=37813,Zh=37814,Jh=37815,Kh=37816,jh=37817,Qh=37818,ef=37819,tf=37820,nf=37821,rf=36492,sf=36494,of=36495,af=36283,cf=36284,lf=36285,uf=36286;var Xc=2300,Gu=2301,Ou=2302,ep=2400,tp=2401,np=2402;var ig=3200,rg=3201;var hf=0,sg=1,hr="",At="srgb",po="srgb-linear",qc="linear",Lt="srgb";var uo=7680;var ip=519,og=512,ag=513,cg=514,_p=515,lg=516,ug=517,hg=518,fg=519,Hu=35044,Bt=35048;var bp="300 es",or=2e3,Yc=2001;var jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Td=Math.PI/180,Wu=180/Math.PI;function Rs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function rv(n,e){return(n%e+e)%e}function wd(n,e,t){return(1-t)*n+t*e}function wr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Nt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,c){let a=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(c===0){e[t+0]=a,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(c===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(h!==y||a!==d||l!==p||u!==g){let x=1-c,f=a*d+l*p+u*g+h*y,S=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let v=Math.sqrt(T),_=Math.atan2(v,f*S);x=Math.sin(x*_)/v,c=Math.sin(c*_)/v}let m=c*S;if(a=a*x+d*m,l=l*x+p*m,u=u*x+g*m,h=h*x+y*m,x===1-c){let v=1/Math.sqrt(a*a+l*l+u*u+h*h);a*=v,l*=v,u*=v,h*=v}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let c=i[r],a=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=c*g+u*h+a*p-l*d,e[t+1]=a*g+u*d+l*h-c*p,e[t+2]=l*g+u*p+c*d-a*h,e[t+3]=u*g-c*h-a*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(i/2),u=c(r/2),h=c(s/2),d=a(i/2),p=a(r/2),g=a(s/2);switch(o){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],h=t[10],d=i+c+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-a)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>c&&i>h){let p=2*Math.sqrt(1+i-c-h);this._w=(u-a)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(c>h){let p=2*Math.sqrt(1+c-i-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(a+u)/p}else{let p=2*Math.sqrt(1+h-i-c);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(a+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=i*u+o*c+r*l-s*a,this._y=r*u+o*a+s*c-i*l,this._z=s*u+o*l+i*a-r*c,this._w=o*u-i*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,c=o*e._w+i*e._x+r*e._y+s*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let a=1-c*c;if(a<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(a),u=Math.atan2(l,c),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*i),u=2*(c*t-s*r),h=2*(s*i-o*t);return this.x=t+a*l+o*h-c*u,this.y=i+a*u+c*l-s*h,this.z=r+a*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-i*a,this.z=i*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ad=new q,Zm=new rn,ot=class n{constructor(e,t,i,r,s,o,c,a,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,c,a,l)}set(e,t,i,r,s,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=c,u[3]=t,u[4]=s,u[5]=a,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],c=i[3],a=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],y=r[0],x=r[3],f=r[6],S=r[1],T=r[4],m=r[7],v=r[2],_=r[5],A=r[8];return s[0]=o*y+c*S+a*v,s[3]=o*x+c*T+a*_,s[6]=o*f+c*m+a*A,s[1]=l*y+u*S+h*v,s[4]=l*x+u*T+h*_,s[7]=l*f+u*m+h*A,s[2]=d*y+p*S+g*v,s[5]=d*x+p*T+g*_,s[8]=d*f+p*m+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-i*s*u+i*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],h=u*o-c*l,d=c*a-u*s,p=l*s-o*a,g=t*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(r*l-u*i)*y,e[2]=(c*i-r*o)*y,e[3]=d*y,e[4]=(u*t-r*a)*y,e[5]=(r*s-c*t)*y,e[6]=p*y,e[7]=(i*a-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(i*a,i*l,-i*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Ed.makeScale(e,t)),this}rotate(e){return this.premultiply(Ed.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ed.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ed=new ot;function Sp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dg(){let n=_a("canvas");return n.style.display="block",n}var Jm={};function ba(n){n in Jm||(Jm[n]=!0,console.warn(n))}function pg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Km=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jm=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sv(){let n={enabled:!0,workingColorSpace:po,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Lt&&(r.r=Kr(r.r),r.g=Kr(r.g),r.b=Kr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(r.r=va(r.r),r.g=va(r.g),r.b=va(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hr?qc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ba("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ba("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[po]:{primaries:e,whitePoint:i,transfer:qc,toXYZ:Km,fromXYZ:jm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:Km,fromXYZ:jm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),n}var bt=sv();function Kr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function va(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ea,Xu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ea===void 0&&(ea=_a("canvas")),ea.width=e.width,ea.height=e.height;let r=ea.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ea}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_a("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Kr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Kr(t[i]/255)*255):t[i]=Kr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ov=0,Sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(Cd(r[o].image)):s.push(Cd(r[o]))}else s=Cd(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Cd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var av=0,Rd=new q,Wn=class n extends jr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Cs,r=Cs,s=en,o=Nn,c=ai,a=lr,l=n.DEFAULT_ANISOTROPY,u=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Rs(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rd).x}get height(){return this.source.getSize(Rd).y}get depth(){return this.source.getSize(Rd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case Cs:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case Cs:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=hp;Wn.DEFAULT_ANISOTROPY=1;var Dt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,a=e.elements,l=a[0],u=a[4],h=a[8],d=a[1],p=a[5],g=a[9],y=a[2],x=a[6],f=a[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+x)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,m=(p+1)/2,v=(f+1)/2,_=(u+d)/4,A=(h+y)/4,w=(g+x)/4;return T>m&&T>v?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=_/i,s=A/i):m>v?m<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),i=_/r,s=w/r):v<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),i=A/s,r=w/s),this.set(i,r,s,t),this}let S=Math.sqrt((x-g)*(x-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(h-y)/S,this.z=(d-u)/S,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qu=class extends jr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Wn(r);this.textures=[];let o=i.count;for(let c=0;c<o;c++)this.textures[c]=s.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Sa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends qu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$c=class extends Wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mi,this.minFilter=mi,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yu=class extends Wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mi,this.minFilter=mi,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,ir):ir.fromBufferAttribute(s,o),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hu.copy(i.boundingBox)),hu.applyMatrix4(e.matrixWorld),this.union(hu)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dc),fu.subVectors(this.max,Dc),ta.subVectors(e.a,Dc),na.subVectors(e.b,Dc),ia.subVectors(e.c,Dc),Ss.subVectors(na,ta),Ms.subVectors(ia,na),oo.subVectors(ta,ia);let t=[0,-Ss.z,Ss.y,0,-Ms.z,Ms.y,0,-oo.z,oo.y,Ss.z,0,-Ss.x,Ms.z,0,-Ms.x,oo.z,0,-oo.x,-Ss.y,Ss.x,0,-Ms.y,Ms.x,0,-oo.y,oo.x,0];return!Pd(t,ta,na,ia,fu)||(t=[1,0,0,0,1,0,0,0,1],!Pd(t,ta,na,ia,fu))?!1:(du.crossVectors(Ss,Ms),t=[du.x,du.y,du.z],Pd(t,ta,na,ia,fu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xr=[new q,new q,new q,new q,new q,new q,new q,new q],ir=new q,hu=new Er,ta=new q,na=new q,ia=new q,Ss=new q,Ms=new q,oo=new q,Dc=new q,fu=new q,du=new q,ao=new q;function Pd(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ao.fromArray(n,s);let c=r.x*Math.abs(ao.x)+r.y*Math.abs(ao.y)+r.z*Math.abs(ao.z),a=e.dot(ao),l=t.dot(ao),u=i.dot(ao);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var cv=new Er,Lc=new q,Id=new q,Cr=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lc.subVectors(e,this.center);let t=Lc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Lc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lc.copy(e.center).add(Id)),this.expandByPoint(Lc.copy(e.center).sub(Id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qr=new q,Dd=new q,pu=new q,Ts=new q,Ld=new q,mu=new q,Ud=new q,Ma=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qr.copy(this.origin).addScaledVector(this.direction,t),qr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Dd.copy(e).add(t).multiplyScalar(.5),pu.copy(t).sub(e).normalize(),Ts.copy(this.origin).sub(Dd);let s=e.distanceTo(t)*.5,o=-this.direction.dot(pu),c=Ts.dot(this.direction),a=-Ts.dot(pu),l=Ts.lengthSq(),u=Math.abs(1-o*o),h,d,p,g;if(u>0)if(h=o*a-c,d=o*c-a,g=s*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,p=h*(h+o*d+2*c)+d*(o*h+d+2*a)+l}else d=s,h=Math.max(0,-(o*d+c)),p=-h*h+d*(d+2*a)+l;else d=-s,h=Math.max(0,-(o*d+c)),p=-h*h+d*(d+2*a)+l;else d<=-g?(h=Math.max(0,-(-o*s+c)),d=h>0?-s:Math.min(Math.max(-s,-a),s),p=-h*h+d*(d+2*a)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-a),s),p=d*(d+2*a)+l):(h=Math.max(0,-(o*s+c)),d=h>0?s:Math.min(Math.max(-s,-a),s),p=-h*h+d*(d+2*a)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+c)),p=-h*h+d*(d+2*a)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Dd).addScaledVector(pu,d),p}intersectSphere(e,t){qr.subVectors(e.center,this.origin);let i=qr.dot(this.direction),r=qr.dot(qr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),c=i-o,a=i+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,c,a,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(c=(e.min.z-d.z)*h,a=(e.max.z-d.z)*h):(c=(e.max.z-d.z)*h,a=(e.min.z-d.z)*h),i>a||c>r)||((c>i||i!==i)&&(i=c),(a<r||r!==r)&&(r=a),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,qr)!==null}intersectTriangle(e,t,i,r,s){Ld.subVectors(t,e),mu.subVectors(i,e),Ud.crossVectors(Ld,mu);let o=this.direction.dot(Ud),c;if(o>0){if(r)return null;c=1}else if(o<0)c=-1,o=-o;else return null;Ts.subVectors(this.origin,e);let a=c*this.direction.dot(mu.crossVectors(Ts,mu));if(a<0)return null;let l=c*this.direction.dot(Ld.cross(Ts));if(l<0||a+l>o)return null;let u=-c*Ts.dot(Ud);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class n{constructor(e,t,i,r,s,o,c,a,l,u,h,d,p,g,y,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,c,a,l,u,h,d,p,g,y,x)}set(e,t,i,r,s,o,c,a,l,u,h,d,p,g,y,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=c,f[13]=a,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ra.setFromMatrixColumn(e,0).length(),s=1/ra.setFromMatrixColumn(e,1).length(),o=1/ra.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),c=Math.sin(i),a=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,p=o*h,g=c*u,y=c*h;t[0]=a*u,t[4]=-a*h,t[8]=l,t[1]=p+g*l,t[5]=d-y*l,t[9]=-c*a,t[2]=y-d*l,t[6]=g+p*l,t[10]=o*a}else if(e.order==="YXZ"){let d=a*u,p=a*h,g=l*u,y=l*h;t[0]=d+y*c,t[4]=g*c-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-c,t[2]=p*c-g,t[6]=y+d*c,t[10]=o*a}else if(e.order==="ZXY"){let d=a*u,p=a*h,g=l*u,y=l*h;t[0]=d-y*c,t[4]=-o*h,t[8]=g+p*c,t[1]=p+g*c,t[5]=o*u,t[9]=y-d*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let d=o*u,p=o*h,g=c*u,y=c*h;t[0]=a*u,t[4]=g*l-p,t[8]=d*l+y,t[1]=a*h,t[5]=y*l+d,t[9]=p*l-g,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,p=o*l,g=c*a,y=c*l;t[0]=a*u,t[4]=y-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*a,p=o*l,g=c*a,y=c*l;t[0]=a*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=c*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lv,e,uv)}lookAt(e,t,i){let r=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),ws.crossVectors(i,wi),ws.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),ws.crossVectors(i,wi)),ws.normalize(),gu.crossVectors(wi,ws),r[0]=ws.x,r[4]=gu.x,r[8]=wi.x,r[1]=ws.y,r[5]=gu.y,r[9]=wi.y,r[2]=ws.z,r[6]=gu.z,r[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],c=i[4],a=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],y=i[6],x=i[10],f=i[14],S=i[3],T=i[7],m=i[11],v=i[15],_=r[0],A=r[4],w=r[8],M=r[12],b=r[1],R=r[5],D=r[9],E=r[13],P=r[2],N=r[6],B=r[10],Y=r[14],J=r[3],ge=r[7],se=r[11],ve=r[15];return s[0]=o*_+c*b+a*P+l*J,s[4]=o*A+c*R+a*N+l*ge,s[8]=o*w+c*D+a*B+l*se,s[12]=o*M+c*E+a*Y+l*ve,s[1]=u*_+h*b+d*P+p*J,s[5]=u*A+h*R+d*N+p*ge,s[9]=u*w+h*D+d*B+p*se,s[13]=u*M+h*E+d*Y+p*ve,s[2]=g*_+y*b+x*P+f*J,s[6]=g*A+y*R+x*N+f*ge,s[10]=g*w+y*D+x*B+f*se,s[14]=g*M+y*E+x*Y+f*ve,s[3]=S*_+T*b+m*P+v*J,s[7]=S*A+T*R+m*N+v*ge,s[11]=S*w+T*D+m*B+v*se,s[15]=S*M+T*E+m*Y+v*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],y=e[7],x=e[11],f=e[15];return g*(+s*a*h-r*l*h-s*c*d+i*l*d+r*c*p-i*a*p)+y*(+t*a*p-t*l*d+s*o*d-r*o*p+r*l*u-s*a*u)+x*(+t*l*h-t*c*p-s*o*h+i*o*p+s*c*u-i*l*u)+f*(-r*c*u-t*a*h+t*c*d+r*o*h-i*o*d+i*a*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],y=e[13],x=e[14],f=e[15],S=h*x*l-y*d*l+y*a*p-c*x*p-h*a*f+c*d*f,T=g*d*l-u*x*l-g*a*p+o*x*p+u*a*f-o*d*f,m=u*y*l-g*h*l+g*c*p-o*y*p-u*c*f+o*h*f,v=g*h*a-u*y*a-g*c*d+o*y*d+u*c*x-o*h*x,_=t*S+i*T+r*m+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/_;return e[0]=S*A,e[1]=(y*d*s-h*x*s-y*r*p+i*x*p+h*r*f-i*d*f)*A,e[2]=(c*x*s-y*a*s+y*r*l-i*x*l-c*r*f+i*a*f)*A,e[3]=(h*a*s-c*d*s-h*r*l+i*d*l+c*r*p-i*a*p)*A,e[4]=T*A,e[5]=(u*x*s-g*d*s+g*r*p-t*x*p-u*r*f+t*d*f)*A,e[6]=(g*a*s-o*x*s-g*r*l+t*x*l+o*r*f-t*a*f)*A,e[7]=(o*d*s-u*a*s+u*r*l-t*d*l-o*r*p+t*a*p)*A,e[8]=m*A,e[9]=(g*h*s-u*y*s-g*i*p+t*y*p+u*i*f-t*h*f)*A,e[10]=(o*y*s-g*c*s+g*i*l-t*y*l-o*i*f+t*c*f)*A,e[11]=(u*c*s-o*h*s-u*i*l+t*h*l+o*i*p-t*c*p)*A,e[12]=v*A,e[13]=(u*y*r-g*h*r+g*i*d-t*y*d-u*i*x+t*h*x)*A,e[14]=(g*c*r-o*y*r-g*i*a+t*y*a+o*i*x-t*c*x)*A,e[15]=(o*h*r-u*c*r+u*i*a-t*h*a-o*i*d+t*c*d)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,c=e.y,a=e.z,l=s*o,u=s*c;return this.set(l*o+i,l*c-r*a,l*a+r*c,0,l*c+r*a,u*c+i,u*a-r*o,0,l*a-r*c,u*a+r*o,s*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,u=o+o,h=c+c,d=s*l,p=s*u,g=s*h,y=o*u,x=o*h,f=c*h,S=a*l,T=a*u,m=a*h,v=i.x,_=i.y,A=i.z;return r[0]=(1-(y+f))*v,r[1]=(p+m)*v,r[2]=(g-T)*v,r[3]=0,r[4]=(p-m)*_,r[5]=(1-(d+f))*_,r[6]=(x+S)*_,r[7]=0,r[8]=(g+T)*A,r[9]=(x-S)*A,r[10]=(1-(d+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=ra.set(r[0],r[1],r[2]).length(),o=ra.set(r[4],r[5],r[6]).length(),c=ra.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],rr.copy(this);let l=1/s,u=1/o,h=1/c;return rr.elements[0]*=l,rr.elements[1]*=l,rr.elements[2]*=l,rr.elements[4]*=u,rr.elements[5]*=u,rr.elements[6]*=u,rr.elements[8]*=h,rr.elements[9]*=h,rr.elements[10]*=h,t.setFromRotationMatrix(rr),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,o,c=or,a=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),g,y;if(a)g=s/(o-s),y=o*s/(o-s);else if(c===or)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(c===Yc)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,c=or,a=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),g,y;if(a)g=1/(o-s),y=o/(o-s);else if(c===or)g=-2/(o-s),y=-(o+s)/(o-s);else if(c===Yc)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ra=new q,rr=new pt,lv=new q(0,0,0),uv=new q(1,1,1),ws=new q,gu=new q,wi=new q,Qm=new pt,e1=new rn,Xn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Qm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return e1.setFromEuler(this),this.setFromQuaternion(e1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Zc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hv=0,t1=new q,sa=new rn,Yr=new pt,xu=new q,Uc=new q,fv=new q,dv=new rn,n1=new q(1,0,0),i1=new q(0,1,0),r1=new q(0,0,1),s1={type:"added"},pv={type:"removed"},oa={type:"childadded",child:null},kd={type:"childremoved",child:null},Ut=class n extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new Xn,i=new rn,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new ot}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(n1,e)}rotateY(e){return this.rotateOnAxis(i1,e)}rotateZ(e){return this.rotateOnAxis(r1,e)}translateOnAxis(e,t){return t1.copy(e).applyQuaternion(this.quaternion),this.position.add(t1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(n1,e)}translateY(e){return this.translateOnAxis(i1,e)}translateZ(e){return this.translateOnAxis(r1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xu.copy(e):xu.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Uc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yr.lookAt(Uc,xu,this.up):Yr.lookAt(xu,Uc,this.up),this.quaternion.setFromRotationMatrix(Yr),r&&(Yr.extractRotation(r.matrixWorld),sa.setFromRotationMatrix(Yr),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(s1),oa.child=e,this.dispatchEvent(oa),oa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pv),kd.child=e,this.dispatchEvent(kd),kd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(s1),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uc,e,fv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uc,dv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);c.length>0&&(i.geometries=c),a.length>0&&(i.materials=a),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ut.DEFAULT_UP=new q(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sr=new q,$r=new q,Fd=new q,Zr=new q,aa=new q,ca=new q,o1=new q,Nd=new q,Od=new q,Bd=new q,zd=new Dt,Vd=new Dt,Gd=new Dt,Jr=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),sr.subVectors(e,t),r.cross(sr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){sr.subVectors(r,t),$r.subVectors(i,t),Fd.subVectors(e,t);let o=sr.dot(sr),c=sr.dot($r),a=sr.dot(Fd),l=$r.dot($r),u=$r.dot(Fd),h=o*l-c*c;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(l*a-c*u)*d,g=(o*u-c*a)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Zr)===null?!1:Zr.x>=0&&Zr.y>=0&&Zr.x+Zr.y<=1}static getInterpolation(e,t,i,r,s,o,c,a){return this.getBarycoord(e,t,i,r,Zr)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,Zr.x),a.addScaledVector(o,Zr.y),a.addScaledVector(c,Zr.z),a)}static getInterpolatedAttribute(e,t,i,r,s,o){return zd.setScalar(0),Vd.setScalar(0),Gd.setScalar(0),zd.fromBufferAttribute(e,t),Vd.fromBufferAttribute(e,i),Gd.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(zd,s.x),o.addScaledVector(Vd,s.y),o.addScaledVector(Gd,s.z),o}static isFrontFacing(e,t,i,r){return sr.subVectors(i,t),$r.subVectors(e,t),sr.cross($r).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sr.subVectors(this.c,this.b),$r.subVectors(this.a,this.b),sr.cross($r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,c;aa.subVectors(r,i),ca.subVectors(s,i),Nd.subVectors(e,i);let a=aa.dot(Nd),l=ca.dot(Nd);if(a<=0&&l<=0)return t.copy(i);Od.subVectors(e,r);let u=aa.dot(Od),h=ca.dot(Od);if(u>=0&&h<=u)return t.copy(r);let d=a*h-u*l;if(d<=0&&a>=0&&u<=0)return o=a/(a-u),t.copy(i).addScaledVector(aa,o);Bd.subVectors(e,s);let p=aa.dot(Bd),g=ca.dot(Bd);if(g>=0&&p<=g)return t.copy(s);let y=p*l-a*g;if(y<=0&&l>=0&&g<=0)return c=l/(l-g),t.copy(i).addScaledVector(ca,c);let x=u*g-p*h;if(x<=0&&h-u>=0&&p-g>=0)return o1.subVectors(s,r),c=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(o1,c);let f=1/(x+y+d);return o=y*f,c=d*f,t.copy(i).addScaledVector(aa,o).addScaledVector(ca,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},vu={h:0,s:0,l:0};function Hd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=bt.workingColorSpace){if(e=rv(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Hd(o,s,e+1/3),this.g=Hd(o,s,e),this.b=Hd(o,s,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=At){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let i=mg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return bt.workingToColorSpace(Hn.copy(this),e),Math.round(lt(Hn.r*255,0,255))*65536+Math.round(lt(Hn.g*255,0,255))*256+Math.round(lt(Hn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Hn.copy(this),t);let i=Hn.r,r=Hn.g,s=Hn.b,o=Math.max(i,r,s),c=Math.min(i,r,s),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let h=o-c;switch(l=u<=.5?h/(o+c):h/(2-o-c),o){case i:a=(r-s)/h+(r<s?6:0);break;case r:a=(s-i)/h+2;break;case s:a=(i-r)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=At){bt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,i=Hn.g,r=Hn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(vu);let i=wd(As.h,vu.h,t),r=wd(As.s,vu.s,t),s=wd(As.l,vu.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Ye;Ye.NAMES=mg;var mv=0,Bi=class extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=ho,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=Vu,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ho&&(i.blending=this.blending),this.side!==ar&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zu&&(i.blendSrc=this.blendSrc),this.blendDst!==Vu&&(i.blendDst=this.blendDst),this.blendEquation!==Ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ip&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==uo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==uo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==uo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let c in s){let a=s[c];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Et=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var un=new q,yu=new Oe,gv=0,st=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hu,this.updateRanges=[],this.gpuType=ur,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yu.fromBufferAttribute(this,t),yu.applyMatrix3(e),this.setXY(t,yu.x,yu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hu&&(e.usage=this.usage),e}};var Jc=class extends st{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Kc=class extends st{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var je=class extends st{constructor(e,t,i){super(new Float32Array(e),t,i)}},xv=0,Ni=new pt,Wd=new Ut,la=new q,Ai=new Er,kc=new Er,Mn=new q,it=class n extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sp(e)?Kc:Jc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ot().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return Wd.lookAt(e),Wd.updateMatrix(),this.applyMatrix4(Wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(la).negate(),this.translate(la.x,la.y,la.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ai.setFromBufferAttribute(s),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];kc.setFromBufferAttribute(c),this.morphTargetsRelative?(Mn.addVectors(Ai.min,kc.min),Ai.expandByPoint(Mn),Mn.addVectors(Ai.max,kc.max),Ai.expandByPoint(Mn)):(Ai.expandByPoint(kc.min),Ai.expandByPoint(kc.max))}Ai.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Mn));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Mn.fromBufferAttribute(c,l),a&&(la.fromBufferAttribute(e,l),Mn.add(la)),r=Math.max(r,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),c=[],a=[];for(let w=0;w<i.count;w++)c[w]=new q,a[w]=new q;let l=new q,u=new q,h=new q,d=new Oe,p=new Oe,g=new Oe,y=new q,x=new q;function f(w,M,b){l.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,b),d.fromBufferAttribute(s,w),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),u.sub(l),h.sub(l),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(R),x.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),c[w].add(y),c[M].add(y),c[b].add(y),a[w].add(x),a[M].add(x),a[b].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,M=S.length;w<M;++w){let b=S[w],R=b.start,D=b.count;for(let E=R,P=R+D;E<P;E+=3)f(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let T=new q,m=new q,v=new q,_=new q;function A(w){v.fromBufferAttribute(r,w),_.copy(v);let M=c[w];T.copy(M),T.sub(v.multiplyScalar(v.dot(M))).normalize(),m.crossVectors(_,M);let R=m.dot(a[w])<0?-1:1;o.setXYZW(w,T.x,T.y,T.z,R)}for(let w=0,M=S.length;w<M;++w){let b=S[w],R=b.start,D=b.count;for(let E=R,P=R+D;E<P;E+=3)A(e.getX(E+0)),A(e.getX(E+1)),A(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new q,s=new q,o=new q,c=new q,a=new q,l=new q,u=new q,h=new q;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),y=e.getX(d+1),x=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,x),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),c.fromBufferAttribute(i,g),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,x),c.add(u),a.add(u),l.add(u),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,h=c.normalized,d=new l.constructor(a.length*u),p=0,g=0;for(let y=0,x=a.length;y<x;y++){c.isInterleavedBufferAttribute?p=a[y]*c.data.stride+c.offset:p=a[y]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new st(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let c in r){let a=r[c],l=e(a,i);t.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,i);a.push(p)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let l=i[a];e.data.attributes[a]=l.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[a]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},a1=new pt,co=new Ma,_u=new Cr,c1=new q,bu=new q,Su=new q,Mu=new q,Xd=new q,Tu=new q,l1=new q,wu=new q,rt=class extends Ut{constructor(e=new it,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(s&&c){Tu.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let u=c[a],h=s[a];u!==0&&(Xd.fromBufferAttribute(h,e),o?Tu.addScaledVector(Xd,u):Tu.addScaledVector(Xd.sub(t),u))}t.add(Tu)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_u.copy(i.boundingSphere),_u.applyMatrix4(s),co.copy(e.ray).recast(e.near),!(_u.containsPoint(co.origin)===!1&&(co.intersectSphere(_u,c1)===null||co.origin.distanceToSquared(c1)>(e.far-e.near)**2))&&(a1.copy(s).invert(),co.copy(e.ray).applyMatrix4(a1),!(i.boundingBox!==null&&co.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,co)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(c!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let x=d[g],f=o[x.materialIndex],S=Math.max(x.start,p.start),T=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let m=S,v=T;m<v;m+=3){let _=c.getX(m),A=c.getX(m+1),w=c.getX(m+2);r=Au(this,f,e,i,l,u,h,_,A,w),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let x=g,f=y;x<f;x+=3){let S=c.getX(x),T=c.getX(x+1),m=c.getX(x+2);r=Au(this,o,e,i,l,u,h,S,T,m),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let x=d[g],f=o[x.materialIndex],S=Math.max(x.start,p.start),T=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let m=S,v=T;m<v;m+=3){let _=m,A=m+1,w=m+2;r=Au(this,f,e,i,l,u,h,_,A,w),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let x=g,f=y;x<f;x+=3){let S=x,T=x+1,m=x+2;r=Au(this,o,e,i,l,u,h,S,T,m),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function vv(n,e,t,i,r,s,o,c){let a;if(e.side===Fn?a=i.intersectTriangle(o,s,r,!0,c):a=i.intersectTriangle(r,s,o,e.side===ar,c),a===null)return null;wu.copy(c),wu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(wu);return l<t.near||l>t.far?null:{distance:l,point:wu.clone(),object:n}}function Au(n,e,t,i,r,s,o,c,a,l){n.getVertexPosition(c,bu),n.getVertexPosition(a,Su),n.getVertexPosition(l,Mu);let u=vv(n,e,t,i,bu,Su,Mu,l1);if(u){let h=new q;Jr.getBarycoord(l1,bu,Su,Mu,h),r&&(u.uv=Jr.getInterpolatedAttribute(r,c,a,l,h,new Oe)),s&&(u.uv1=Jr.getInterpolatedAttribute(s,c,a,l,h,new Oe)),o&&(u.normal=Jr.getInterpolatedAttribute(o,c,a,l,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:c,b:a,c:l,normal:new q,materialIndex:0};Jr.getNormal(bu,Su,Mu,d.normal),u.face=d,u.barycoord=h}return u}var Tn=class n extends it{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(a),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(h,2));function g(y,x,f,S,T,m,v,_,A,w,M){let b=m/A,R=v/w,D=m/2,E=v/2,P=_/2,N=A+1,B=w+1,Y=0,J=0,ge=new q;for(let se=0;se<B;se++){let ve=se*R-E;for(let ce=0;ce<N;ce++){let ee=ce*b-D;ge[y]=ee*S,ge[x]=ve*T,ge[f]=P,l.push(ge.x,ge.y,ge.z),ge[y]=0,ge[x]=0,ge[f]=_>0?1:-1,u.push(ge.x,ge.y,ge.z),h.push(ce/A),h.push(1-se/w),Y+=1}}for(let se=0;se<w;se++)for(let ve=0;ve<A;ve++){let ce=d+ve+N*se,ee=d+ve+N*(se+1),we=d+(ve+1)+N*(se+1),Me=d+(ve+1)+N*se;a.push(ce,ee,Me),a.push(ee,we,Me),J+=6}c.addGroup(p,J,M),p+=J,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function So(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Yn(n){let e={};for(let t=0;t<n.length;t++){let i=So(n[t]);for(let r in i)e[r]=i[r]}return e}function yv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var gg={clone:So,merge:Yn},_v=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_v,this.fragmentShader=bv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=yv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},jc=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=or,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new q,u1=new Oe,h1=new Oe,kn=class extends jc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Td*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wu*2*Math.atan(Math.tan(Td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,u1,h1),t.subVectors(h1,u1)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Td*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*i/l,r*=o.width/a,i*=o.height/l}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ua=-90,ha=1,$u=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kn(ua,ha,e,t);r.layers=this.layers,this.add(r);let s=new kn(ua,ha,e,t);s.layers=this.layers,this.add(s);let o=new kn(ua,ha,e,t);o.layers=this.layers,this.add(o);let c=new kn(ua,ha,e,t);c.layers=this.layers,this.add(c);let a=new kn(ua,ha,e,t);a.layers=this.layers,this.add(a);let l=new kn(ua,ha,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,c,a]=t;for(let l of t)this.remove(l);if(e===or)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Yc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,c,a,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,c),e.setRenderTarget(i,3,r),e.render(t,a),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qc=class extends Wn{constructor(e=[],t=_o,i,r,s,o,c,a,l,u){super(e,t,i,r,s,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zu=class extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Qc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tn(5,5,5),s=new Ct({name:"CubemapFromEquirect",uniforms:So(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:es});s.uniforms.tEquirect.value=t;let o=new rt(r,s),c=t.minFilter;return t.minFilter===Nn&&(t.minFilter=en),new $u(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ot=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sv={type:"move"},Ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,i),f=this._getHandJoint(l,y);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));c!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Sv)))}return c!==null&&(c.visible=r!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},el=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var wa=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},tl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hu,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ri=new q,Aa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=wr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wr(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ea=class extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fa,Fc=new q,da=new q,pa=new q,ma=new Oe,Nc=new Oe,xg=new pt,Eu=new q,Oc=new q,Cu=new q,f1=new Oe,qd=new Oe,d1=new Oe,nl=class extends Ut{constructor(e=new Ea){if(super(),this.isSprite=!0,this.type="Sprite",fa===void 0){fa=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tl(t,5);fa.setIndex([0,1,2,0,2,3]),fa.setAttribute("position",new Aa(i,3,0,!1)),fa.setAttribute("uv",new Aa(i,2,3,!1))}this.geometry=fa,this.material=e,this.center=new Oe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),da.setFromMatrixScale(this.matrixWorld),xg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&da.multiplyScalar(-pa.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Ru(Eu.set(-.5,-.5,0),pa,o,da,r,s),Ru(Oc.set(.5,-.5,0),pa,o,da,r,s),Ru(Cu.set(.5,.5,0),pa,o,da,r,s),f1.set(0,0),qd.set(1,0),d1.set(1,1);let c=e.ray.intersectTriangle(Eu,Oc,Cu,!1,Fc);if(c===null&&(Ru(Oc.set(-.5,.5,0),pa,o,da,r,s),qd.set(0,1),c=e.ray.intersectTriangle(Eu,Cu,Oc,!1,Fc),c===null))return;let a=e.ray.origin.distanceTo(Fc);a<e.near||a>e.far||t.push({distance:a,point:Fc.clone(),uv:Jr.getInterpolation(Fc,Eu,Oc,Cu,f1,qd,d1,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ru(n,e,t,i,r,s){ma.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Nc.x=s*ma.x-r*ma.y,Nc.y=r*ma.x+s*ma.y):Nc.copy(ma),n.copy(e),n.x+=Nc.x,n.y+=Nc.y,n.applyMatrix4(xg)}var oi=class extends Wn{constructor(e=null,t=1,i=1,r,s,o,c,a,l=mi,u=mi,h,d){super(null,o,c,a,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class extends st{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ga=new pt,p1=new pt,Pu=[],m1=new Er,Mv=new pt,Bc=new rt,zc=new Cr,An=class extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Mv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ga),m1.copy(e.boundingBox).applyMatrix4(ga),this.boundingBox.union(m1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ga),zc.copy(e.boundingSphere).applyMatrix4(ga),this.boundingSphere.union(zc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let c=0;c<i.length;c++)i[c]=r[o+c]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Bc.geometry=this.geometry,Bc.material=this.material,Bc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(i),e.ray.intersectsSphere(zc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ga),p1.multiplyMatrices(i,ga),Bc.matrixWorld=p1,Bc.raycast(e,Pu);for(let o=0,c=Pu.length;o<c;o++){let a=Pu[o];a.instanceId=s,a.object=this,t.push(a)}Pu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(r*this.count),r,this.count,Dh,ur));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=r*e;s[a]=c,s.set(i,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yd=new q,Tv=new q,wv=new ot,Tr=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Yd.subVectors(i,t).cross(Tv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Yd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wv.getNormalMatrix(e),r=this.coplanarPoint(Yd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},lo=new Cr,Av=new Oe(.5,.5),Iu=new q,Ca=class{constructor(e=new Tr,t=new Tr,i=new Tr,r=new Tr,s=new Tr,o=new Tr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=or,i=!1){let r=this.planes,s=e.elements,o=s[0],c=s[1],a=s[2],l=s[3],u=s[4],h=s[5],d=s[6],p=s[7],g=s[8],y=s[9],x=s[10],f=s[11],S=s[12],T=s[13],m=s[14],v=s[15];if(r[0].setComponents(l-o,p-u,f-g,v-S).normalize(),r[1].setComponents(l+o,p+u,f+g,v+S).normalize(),r[2].setComponents(l+c,p+h,f+y,v+T).normalize(),r[3].setComponents(l-c,p-h,f-y,v-T).normalize(),i)r[4].setComponents(a,d,x,m).normalize(),r[5].setComponents(l-a,p-d,f-x,v-m).normalize();else if(r[4].setComponents(l-a,p-d,f-x,v-m).normalize(),t===or)r[5].setComponents(l+a,p+d,f+x,v+m).normalize();else if(t===Yc)r[5].setComponents(a,d,x,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lo)}intersectsSprite(e){lo.center.set(0,0,0);let t=Av.distanceTo(e.center);return lo.radius=.7071067811865476+t,lo.applyMatrix4(e.matrixWorld),this.intersectsSphere(lo)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Iu.x=r.normal.x>0?e.max.x:e.min.x,Iu.y=r.normal.y>0?e.max.y:e.min.y,Iu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Iu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ra=class extends Bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ju=new q,Ku=new q,g1=new pt,Vc=new Ma,Du=new Cr,$d=new q,x1=new q,ju=class extends Ut{constructor(e=new it,t=new Ra){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ju.fromBufferAttribute(t,r-1),Ku.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ju.distanceTo(Ku);e.setAttribute("lineDistance",new je(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Du.copy(i.boundingSphere),Du.applyMatrix4(r),Du.radius+=s,e.ray.intersectsSphere(Du)===!1)return;g1.copy(r).invert(),Vc.copy(e.ray).applyMatrix4(g1);let c=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=c*c,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=p,x=g-1;y<x;y+=l){let f=u.getX(y),S=u.getX(y+1),T=Lu(this,e,Vc,a,f,S,y);T&&t.push(T)}if(this.isLineLoop){let y=u.getX(g-1),x=u.getX(p),f=Lu(this,e,Vc,a,y,x,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=p,x=g-1;y<x;y+=l){let f=Lu(this,e,Vc,a,y,y+1,y);f&&t.push(f)}if(this.isLineLoop){let y=Lu(this,e,Vc,a,g-1,p,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function Lu(n,e,t,i,r,s,o){let c=n.geometry.attributes.position;if(Ju.fromBufferAttribute(c,r),Ku.fromBufferAttribute(c,s),t.distanceSqToSegment(Ju,Ku,$d,x1)>i)return;$d.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo($d);if(!(l<e.near||l>e.far))return{distance:l,point:x1.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var v1=new q,y1=new q,il=class extends ju{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)v1.fromBufferAttribute(t,r),y1.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+v1.distanceTo(y1);e.setAttribute("lineDistance",new je(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pa=class extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_1=new pt,rp=new Ma,Uu=new Cr,ku=new q,Qr=class extends Ut{constructor(e=new it,t=new Pa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uu.copy(i.boundingSphere),Uu.applyMatrix4(r),Uu.radius+=s,e.ray.intersectsSphere(Uu)===!1)return;_1.copy(r).invert(),rp.copy(e.ray).applyMatrix4(_1);let c=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=c*c,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,y=p;g<y;g++){let x=l.getX(g);ku.fromBufferAttribute(h,x),b1(ku,x,a,r,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,y=p;g<y;g++)ku.fromBufferAttribute(h,g),b1(ku,g,a,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function b1(n,e,t,i,r,s,o){let c=rp.distanceSqToPoint(n);if(c<t){let a=new q;rp.closestPointToPoint(n,a),a.applyMatrix4(i);let l=r.ray.origin.distanceTo(a);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var En=class extends Wn{constructor(e,t,i,r,s,o,c,a,l){super(e,t,i,r,s,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},mo=class extends Wn{constructor(e,t,i=Ir,r,s,o,c=mi,a=mi,l,u=ya,h=1){if(u!==ya&&u!==Na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,c,a,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rl=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Rr=class n extends it{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:a};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],p=[],g=0,y=[],x=i/2,f=0;S(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(p,2));function S(){let m=new q,v=new q,_=0,A=(t-e)/i;for(let w=0;w<=s;w++){let M=[],b=w/s,R=b*(t-e)+e;for(let D=0;D<=r;D++){let E=D/r,P=E*a+c,N=Math.sin(P),B=Math.cos(P);v.x=R*N,v.y=-b*i+x,v.z=R*B,h.push(v.x,v.y,v.z),m.set(N,A,B).normalize(),d.push(m.x,m.y,m.z),p.push(E,1-b),M.push(g++)}y.push(M)}for(let w=0;w<r;w++)for(let M=0;M<s;M++){let b=y[M][w],R=y[M+1][w],D=y[M+1][w+1],E=y[M][w+1];(e>0||M!==0)&&(u.push(b,R,E),_+=3),(t>0||M!==s-1)&&(u.push(R,D,E),_+=3)}l.addGroup(f,_,0),f+=_}function T(m){let v=g,_=new Oe,A=new q,w=0,M=m===!0?e:t,b=m===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,x*b,0),d.push(0,b,0),p.push(.5,.5),g++;let R=g;for(let D=0;D<=r;D++){let P=D/r*a+c,N=Math.cos(P),B=Math.sin(P);A.x=M*B,A.y=x*b,A.z=M*N,h.push(A.x,A.y,A.z),d.push(0,b,0),_.x=N*.5+.5,_.y=B*.5*b+.5,p.push(_.x,_.y),g++}for(let D=0;D<r;D++){let E=v+D,P=R+D;m===!0?u.push(P,P+1,E):u.push(P+1,P,E),w+=3}l.addGroup(f,w,m===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let c=0,a=s-1,l;for(;c<=a;)if(r=Math.floor(c+(a-c)/2),l=i[r]-o,l<0)c=r+1;else if(l>0)a=r-1;else{a=r;break}if(r=a,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),c=this.getPoint(s),a=t||(o.isVector2?new Oe:new q);return a.copy(c).sub(o).normalize(),a}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new q,r=[],s=[],o=[],c=new q,a=new pt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new q)}s[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),c.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),c.crossVectors(r[p-1],r[p]),c.length()>Number.EPSILON){c.normalize();let g=Math.acos(lt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(a.makeRotationAxis(c,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(lt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(a.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sl=class extends zi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(e,t=new Oe){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,p=l-this.aY;a=d*u-p*h+this.aX,l=d*h+p*u+this.aY}return i.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qu=class extends sl{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tp(){let n=0,e=0,t=0,i=0;function r(s,o,c,a){n=s,e=c,t=-3*s+3*o-2*c-a,i=2*s-2*o+c+a}return{initCatmullRom:function(s,o,c,a,l){r(o,c,l*(c-s),l*(a-o))},initNonuniformCatmullRom:function(s,o,c,a,l,u,h){let d=(o-s)/l-(c-s)/(l+u)+(c-o)/u,p=(c-o)/u-(a-o)/(u+h)+(a-c)/h;d*=u,p*=u,r(o,c,d,p)},calc:function(s){let o=s*s,c=o*s;return n+e*s+t*o+i*c}}}var Fu=new q,Zd=new Tp,Jd=new Tp,Kd=new Tp,Ei=class extends zi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new q){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,u;this.closed||c>0?l=r[(c-1)%s]:(Fu.subVectors(r[0],r[1]).add(r[0]),l=Fu);let h=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?u=r[(c+2)%s]:(Fu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),x<1e-4&&(x=y),Zd.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,y,x),Jd.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,y,x),Kd.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,y,x)}else this.curveType==="catmullrom"&&(Zd.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Jd.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Kd.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(Zd.calc(a),Jd.calc(a),Kd.calc(a)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new q().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function S1(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,c=n*n,a=n*c;return(2*t-2*i+s+o)*a+(-3*t+3*i-2*s-o)*c+s*n+t}function Ev(n,e){let t=1-n;return t*t*e}function Cv(n,e){return 2*(1-n)*n*e}function Rv(n,e){return n*n*e}function Hc(n,e,t,i){return Ev(n,e)+Cv(n,t)+Rv(n,i)}function Pv(n,e){let t=1-n;return t*t*t*e}function Iv(n,e){let t=1-n;return 3*t*t*n*e}function Dv(n,e){return 3*(1-n)*n*n*e}function Lv(n,e){return n*n*n*e}function Wc(n,e,t,i,r){return Pv(n,e)+Iv(n,t)+Dv(n,i)+Lv(n,r)}var eh=class extends zi{constructor(e=new Oe,t=new Oe,i=new Oe,r=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Oe){let i=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return i.set(Wc(e,r.x,s.x,o.x,c.x),Wc(e,r.y,s.y,o.y,c.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},th=class extends zi{constructor(e=new q,t=new q,i=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return i.set(Wc(e,r.x,s.x,o.x,c.x),Wc(e,r.y,s.y,o.y,c.y),Wc(e,r.z,s.z,o.z,c.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nh=class extends zi{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ih=class extends zi{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rh=class extends zi{constructor(e=new Oe,t=new Oe,i=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Oe){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Hc(e,r.x,s.x,o.x),Hc(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends zi{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Hc(e,r.x,s.x,o.x),Hc(e,r.y,s.y,o.y),Hc(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sh=class extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,a=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(S1(c,a.x,l.x,u.x,h.x),S1(c,a.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Oe().fromArray(r))}return this}},Uv=Object.freeze({__proto__:null,ArcCurve:Qu,CatmullRomCurve3:Ei,CubicBezierCurve:eh,CubicBezierCurve3:th,EllipseCurve:sl,LineCurve:nh,LineCurve3:ih,QuadraticBezierCurve:rh,QuadraticBezierCurve3:ol,SplineCurve:sh});var cr=class n extends it{constructor(e=[new Oe(0,-.5),new Oe(.5,0),new Oe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=lt(r,0,Math.PI*2);let s=[],o=[],c=[],a=[],l=[],u=1/t,h=new q,d=new Oe,p=new q,g=new q,y=new q,x=0,f=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:x=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,p.x=f*1,p.y=-x,p.z=f*0,y.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case e.length-1:a.push(y.x,y.y,y.z);break;default:x=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,p.x=f*1,p.y=-x,p.z=f*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),a.push(p.x,p.y,p.z),y.copy(g)}for(let S=0;S<=t;S++){let T=i+S*u*r,m=Math.sin(T),v=Math.cos(T);for(let _=0;_<=e.length-1;_++){h.x=e[_].x*m,h.y=e[_].y,h.z=e[_].x*v,o.push(h.x,h.y,h.z),d.x=S/t,d.y=_/(e.length-1),c.push(d.x,d.y);let A=a[3*_+0]*m,w=a[3*_+1],M=a[3*_+0]*v;l.push(A,w,M)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){let m=T+S*e.length,v=m,_=m+e.length,A=m+e.length+1,w=m+1;s.push(v,_,w),s.push(A,w,_)}this.setIndex(s),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(c,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Zt=class n extends it{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,c=Math.floor(i),a=Math.floor(r),l=c+1,u=a+1,h=e/c,d=t/a,p=[],g=[],y=[],x=[];for(let f=0;f<u;f++){let S=f*d-o;for(let T=0;T<l;T++){let m=T*h-s;g.push(m,-S,0),y.push(0,0,1),x.push(T/c),x.push(1-f/a)}}for(let f=0;f<a;f++)for(let S=0;S<c;S++){let T=S+l*f,m=S+l*(f+1),v=S+1+l*(f+1),_=S+1+l*f;p.push(T,m,_),p.push(m,v,_)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},al=class n extends it{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let c=[],a=[],l=[],u=[],h=e,d=(t-e)/r,p=new q,g=new Oe;for(let y=0;y<=r;y++){for(let x=0;x<=i;x++){let f=s+x/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),a.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let y=0;y<r;y++){let x=y*(i+1);for(let f=0;f<i;f++){let S=f+x,T=S,m=S+i+1,v=S+i+2,_=S+1;c.push(T,m,_),c.push(m,v,_)}}this.setIndex(c),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var hn=class n extends it{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+c,Math.PI),l=0,u=[],h=new q,d=new q,p=[],g=[],y=[],x=[];for(let f=0;f<=i;f++){let S=[],T=f/i,m=0;f===0&&o===0?m=.5/t:f===i&&a===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let _=v/t;h.x=-e*Math.cos(r+_*s)*Math.sin(o+T*c),h.y=e*Math.cos(o+T*c),h.z=e*Math.sin(r+_*s)*Math.sin(o+T*c),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),x.push(_+m,1-T),S.push(l++)}u.push(S)}for(let f=0;f<i;f++)for(let S=0;S<t;S++){let T=u[f][S+1],m=u[f][S],v=u[f+1][S],_=u[f+1][S+1];(f!==0||o>0)&&p.push(T,m,_),(f!==i-1||a<Math.PI)&&p.push(m,v,_)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rt=class n extends it{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],a=[],l=[],u=new q,h=new q,d=new q;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){let y=g/r*s,x=p/i*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(y),h.y=(e+t*Math.cos(x))*Math.sin(y),h.z=t*Math.sin(x),c.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(h,u).normalize(),a.push(d.x,d.y,d.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){let y=(r+1)*p+g-1,x=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,S=(r+1)*p+g;o.push(y,x,S),o.push(x,f,S)}this.setIndex(o),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Is=class n extends it{constructor(e=new ol(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new q,a=new q,l=new Oe,u=new q,h=[],d=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(p,2));function y(){for(let T=0;T<t;T++)x(T);x(s===!1?t:0),S(),f()}function x(T){u=e.getPointAt(T/t,u);let m=o.normals[T],v=o.binormals[T];for(let _=0;_<=r;_++){let A=_/r*Math.PI*2,w=Math.sin(A),M=-Math.cos(A);a.x=M*m.x+w*v.x,a.y=M*m.y+w*v.y,a.z=M*m.z+w*v.z,a.normalize(),d.push(a.x,a.y,a.z),c.x=u.x+i*a.x,c.y=u.y+i*a.y,c.z=u.z+i*a.z,h.push(c.x,c.y,c.z)}}function f(){for(let T=1;T<=t;T++)for(let m=1;m<=r;m++){let v=(r+1)*(T-1)+(m-1),_=(r+1)*T+(m-1),A=(r+1)*T+m,w=(r+1)*(T-1)+m;g.push(v,_,w),g.push(_,A,w)}}function S(){for(let T=0;T<=t;T++)for(let m=0;m<=r;m++)l.x=T/t,l.y=m/r,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Uv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var _t=class extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cl=class extends Bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oh=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ah=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nu(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function kv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var go=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(i=2,s=c);for(let a=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let c=i+o>>>1;e<t[c]?o=c:i=c+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ch=class extends go{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ep,endingEnd:ep}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case tp:s=e,c=2*t-i;break;case np:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=i}if(a===void 0)switch(this.getSettings_().endingEnd){case tp:o=e,a=2*i-t;break;case np:o=1,a=i+r[1]-r[0];break;default:o=e-1,a=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),y=g*g,x=y*g,f=-d*x+2*d*y-d*g,S=(1+d)*x+(-1.5-2*d)*y+(-.5+d)*g+1,T=(-1-p)*x+(1.5+p)*y+.5*g,m=p*x-p*y;for(let v=0;v!==c;++v)s[v]=f*o[u+v]+S*o[l+v]+T*o[a+v]+m*o[h+v];return s}},lh=class extends go{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==c;++d)s[d]=o[l+d]*h+o[a+d]*u;return s}},uh=class extends go{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ci=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nu(t,this.TimeBufferType),this.values=Nu(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nu(e.times,Array),values:Nu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ch(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xc:t=this.InterpolantFactoryMethodDiscrete;break;case Gu:t=this.InterpolantFactoryMethodLinear;break;case Ou:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xc;case this.InterpolantFactoryMethodLinear:return Gu;case this.InterpolantFactoryMethodSmooth:return Ou}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=i[c];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&kv(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ou,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(r)a=!0;else{let h=c*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[p+g]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let h=c*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let c=s*i,a=o*i,l=0;l!==i;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=Gu;var Ds=class extends Ci{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Xc;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}};hh.prototype.ValueTypeName="color";var fh=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}};fh.prototype.ValueTypeName="number";var dh=class extends go{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(i-t)/(r-t),l=e*c;for(let u=l+c;l!==u;l+=4)rn.slerpFlat(s,0,o,l-c,o,l,a);return s}},ll=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new dh(this.times,this.values,this.getValueSize(),e)}};ll.prototype.ValueTypeName="quaternion";ll.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends Ci{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Xc;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}};ph.prototype.ValueTypeName="vector";var Bu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},mh=class{constructor(e,t,i){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){c++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vg=new mh,Ia=class{constructor(e){this.manager=e!==void 0?e:vg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var xa=new WeakMap,gh=class extends Ia{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Bu.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=xa.get(o);h===void 0&&(h=[],xa.set(o,h)),h.push({onLoad:t,onError:r})}return o}let c=_a("img");function a(){u(),t&&t(this);let h=xa.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}xa.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),Bu.remove(`image:${e}`);let d=xa.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}xa.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Bu.add(`image:${e}`,c),s.manager.itemStart(e),c.src=e,c}};var xo=class extends Ia{constructor(e){super(e)}load(e,t,i,r){let s=new Wn,o=new gh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Da=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ul=class extends Da{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jd=new pt,M1=new q,T1=new q,xh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=lr,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;M1.setFromMatrixPosition(e.matrixWorld),t.position.copy(M1),T1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(T1),t.updateMatrixWorld(),jd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var w1=new pt,Gc=new q,Qd=new q,sp=class extends xh{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Gc.setFromMatrixPosition(e.matrixWorld),i.position.copy(Gc),Qd.copy(i.position),Qd.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Qd),i.updateMatrixWorld(),r.makeTranslation(-Gc.x,-Gc.y,-Gc.z),w1.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(w1,i.coordinateSystem,i.reversedDepth)}},vo=class extends Da{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new sp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yo=class extends jc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,c=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},op=class extends xh{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hl=class extends Da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new op}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vi=class extends it{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vh=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wp="\\[\\]\\.:\\/",Fv=new RegExp("["+wp+"]","g"),Ap="[^"+wp+"]",Nv="[^"+wp.replace("\\.","")+"]",Ov=/((?:WC+[\/:])*)/.source.replace("WC",Ap),Bv=/(WCOD+)?/.source.replace("WCOD",Nv),zv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ap),Vv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ap),Gv=new RegExp("^"+Ov+Bv+zv+Vv+"$"),Hv=["material","materials","bones","map"],ap=class{constructor(e,t,i){let r=i||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fv,"")}static parseTrackName(e){let t=Gv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Hv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=i(c.children);if(a)return a}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=ap;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U4=new Float32Array(1);function Ep(n,e,t,i){let r=Wv(i);switch(t){case xp:return n*e;case Dh:return n*e/r.components*r.byteLength;case Lh:return n*e/r.components*r.byteLength;case yp:return n*e*2/r.components*r.byteLength;case Uh:return n*e*2/r.components*r.byteLength;case vp:return n*e*3/r.components*r.byteLength;case ai:return n*e*4/r.components*r.byteLength;case kh:return n*e*4/r.components*r.byteLength;case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xl:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nh:case Bh:return Math.max(n,16)*Math.max(e,8)/4;case Fh:case Oh:return Math.max(n,8)*Math.max(e,8)/2;case zh:case Vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ef:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rf:case sf:case of:return Math.ceil(n/4)*Math.ceil(e/4)*16;case af:case cf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lf:case uf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wv(n){switch(n){case lr:case dp:return{byteLength:1,components:1};case Ua:case pp:case ka:return{byteLength:2,components:1};case Ph:case Ih:return{byteLength:2,components:4};case Ir:case Rh:case ur:return{byteLength:4,components:1};case mp:case gp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gg(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Zv(n){let e=new WeakMap;function t(c,a){let l=c.array,u=c.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(a,d),n.bufferData(a,l,u),c.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)c.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,a,l){let u=a.array,h=a.updateRanges;if(n.bindBuffer(l,c),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let y=h[p];n.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}a.clearUpdateRanges()}a.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);let a=e.get(c);a&&(n.deleteBuffer(a.buffer),e.delete(c))}function o(c,a){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=e.get(c);if(l===void 0)e.set(c,t(c,a));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,c,a),l.version=c.version}}return{get:r,remove:s,update:o}}var Jv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kv=`#ifdef USE_ALPHAHASH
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
#endif`,jv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ty=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ny=`#ifdef USE_AOMAP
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
#endif`,iy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ry=`#ifdef USE_BATCHING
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
#endif`,sy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ay=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ly=`#ifdef USE_IRIDESCENCE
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
#endif`,uy=`#ifdef USE_BUMPMAP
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
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yy=`#define PI 3.141592653589793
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
} // validated`,_y=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,by=`vec3 transformedNormal = objectNormal;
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
#endif`,Sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ty=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Ly=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ky=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ny=`#ifdef USE_GRADIENTMAP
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
}`,Oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,By=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vy=`uniform bool receiveShadow;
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
#endif`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Hy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yy=`PhysicalMaterial material;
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
#endif`,$y=`struct PhysicalMaterial {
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
}`,Zy=`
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
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,o_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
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
#endif`,f_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v_=`#ifdef USE_NORMALMAP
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
#endif`,y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,__=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U_=`float getShadowMask() {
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
}`,k_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,B_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`#include <common>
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
}`,nb=`#if DEPTH_PACKING == 3200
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
}`,ib=`#define DISTANCE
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
}`,rb=`#define DISTANCE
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
}`,sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ab=`uniform float scale;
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
}`,cb=`uniform vec3 diffuse;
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
}`,lb=`#include <common>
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
}`,ub=`uniform vec3 diffuse;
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
}`,hb=`#define LAMBERT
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
}`,fb=`#define LAMBERT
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
}`,db=`#define MATCAP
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
}`,pb=`#define MATCAP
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
}`,mb=`#define NORMAL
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
}`,gb=`#define NORMAL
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
}`,xb=`#define PHONG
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
}`,vb=`#define PHONG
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
}`,yb=`#define STANDARD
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
}`,_b=`#define STANDARD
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
}`,bb=`#define TOON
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
}`,Sb=`#define TOON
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
}`,Mb=`uniform float size;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,wb=`#include <common>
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
}`,Ab=`uniform vec3 color;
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
}`,Eb=`uniform float rotation;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Jv,alphahash_pars_fragment:Kv,alphamap_fragment:jv,alphamap_pars_fragment:Qv,alphatest_fragment:ey,alphatest_pars_fragment:ty,aomap_fragment:ny,aomap_pars_fragment:iy,batching_pars_vertex:ry,batching_vertex:sy,begin_vertex:oy,beginnormal_vertex:ay,bsdfs:cy,iridescence_fragment:ly,bumpmap_pars_fragment:uy,clipping_planes_fragment:hy,clipping_planes_pars_fragment:fy,clipping_planes_pars_vertex:dy,clipping_planes_vertex:py,color_fragment:my,color_pars_fragment:gy,color_pars_vertex:xy,color_vertex:vy,common:yy,cube_uv_reflection_fragment:_y,defaultnormal_vertex:by,displacementmap_pars_vertex:Sy,displacementmap_vertex:My,emissivemap_fragment:Ty,emissivemap_pars_fragment:wy,colorspace_fragment:Ay,colorspace_pars_fragment:Ey,envmap_fragment:Cy,envmap_common_pars_fragment:Ry,envmap_pars_fragment:Py,envmap_pars_vertex:Iy,envmap_physical_pars_fragment:Gy,envmap_vertex:Dy,fog_vertex:Ly,fog_pars_vertex:Uy,fog_fragment:ky,fog_pars_fragment:Fy,gradientmap_pars_fragment:Ny,lightmap_pars_fragment:Oy,lights_lambert_fragment:By,lights_lambert_pars_fragment:zy,lights_pars_begin:Vy,lights_toon_fragment:Hy,lights_toon_pars_fragment:Wy,lights_phong_fragment:Xy,lights_phong_pars_fragment:qy,lights_physical_fragment:Yy,lights_physical_pars_fragment:$y,lights_fragment_begin:Zy,lights_fragment_maps:Jy,lights_fragment_end:Ky,logdepthbuf_fragment:jy,logdepthbuf_pars_fragment:Qy,logdepthbuf_pars_vertex:e_,logdepthbuf_vertex:t_,map_fragment:n_,map_pars_fragment:i_,map_particle_fragment:r_,map_particle_pars_fragment:s_,metalnessmap_fragment:o_,metalnessmap_pars_fragment:a_,morphinstance_vertex:c_,morphcolor_vertex:l_,morphnormal_vertex:u_,morphtarget_pars_vertex:h_,morphtarget_vertex:f_,normal_fragment_begin:d_,normal_fragment_maps:p_,normal_pars_fragment:m_,normal_pars_vertex:g_,normal_vertex:x_,normalmap_pars_fragment:v_,clearcoat_normal_fragment_begin:y_,clearcoat_normal_fragment_maps:__,clearcoat_pars_fragment:b_,iridescence_pars_fragment:S_,opaque_fragment:M_,packing:T_,premultiplied_alpha_fragment:w_,project_vertex:A_,dithering_fragment:E_,dithering_pars_fragment:C_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:P_,shadowmap_pars_fragment:I_,shadowmap_pars_vertex:D_,shadowmap_vertex:L_,shadowmask_pars_fragment:U_,skinbase_vertex:k_,skinning_pars_vertex:F_,skinning_vertex:N_,skinnormal_vertex:O_,specularmap_fragment:B_,specularmap_pars_fragment:z_,tonemapping_fragment:V_,tonemapping_pars_fragment:G_,transmission_fragment:H_,transmission_pars_fragment:W_,uv_pars_fragment:X_,uv_pars_vertex:q_,uv_vertex:Y_,worldpos_vertex:$_,background_vert:Z_,background_frag:J_,backgroundCube_vert:K_,backgroundCube_frag:j_,cube_vert:Q_,cube_frag:eb,depth_vert:tb,depth_frag:nb,distanceRGBA_vert:ib,distanceRGBA_frag:rb,equirect_vert:sb,equirect_frag:ob,linedashed_vert:ab,linedashed_frag:cb,meshbasic_vert:lb,meshbasic_frag:ub,meshlambert_vert:hb,meshlambert_frag:fb,meshmatcap_vert:db,meshmatcap_frag:pb,meshnormal_vert:mb,meshnormal_frag:gb,meshphong_vert:xb,meshphong_frag:vb,meshphysical_vert:yb,meshphysical_frag:_b,meshtoon_vert:bb,meshtoon_frag:Sb,points_vert:Mb,points_frag:Tb,shadow_vert:wb,shadow_frag:Ab,sprite_vert:Eb,sprite_frag:Cb},Be={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Dr={basic:{uniforms:Yn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Yn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Yn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Yn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Yn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ye(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Yn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Yn([Be.points,Be.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Yn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Yn([Be.common,Be.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Yn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Yn([Be.sprite,Be.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:Yn([Be.common,Be.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:Yn([Be.lights,Be.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Dr.physical={uniforms:Yn([Dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var ff={r:0,b:0,g:0},Mo=new Xn,Rb=new pt;function Pb(n,e,t,i,r,s,o){let c=new Ye(0),a=s===!0?0:1,l,u,h=null,d=0,p=null;function g(T){let m=T.isScene===!0?T.background:null;return m&&m.isTexture&&(m=(T.backgroundBlurriness>0?t:e).get(m)),m}function y(T){let m=!1,v=g(T);v===null?f(c,a):v&&v.isColor&&(f(v,1),m=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(T,m){let v=g(m);v&&(v.isCubeTexture||v.mapping===dl)?(u===void 0&&(u=new rt(new Tn(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:So(Dr.backgroundCube.uniforms),vertexShader:Dr.backgroundCube.vertexShader,fragmentShader:Dr.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Mo.copy(m.backgroundRotation),Mo.x*=-1,Mo.y*=-1,Mo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Mo.y*=-1,Mo.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(Mo)),u.material.toneMapped=bt.getTransfer(v.colorSpace)!==Lt,(h!==v||d!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,p=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new rt(new Zt(2,2),new Ct({name:"BackgroundMaterial",uniforms:So(Dr.background.uniforms),vertexShader:Dr.background.vertexShader,fragmentShader:Dr.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=bt.getTransfer(v.colorSpace)!==Lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,p=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function f(T,m){T.getRGB(ff,Mp(n)),i.buffers.color.setClear(ff.r,ff.g,ff.b,m,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return c},setClearColor:function(T,m=1){c.set(T),a=m,f(c,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,f(c,a)},render:y,addToRenderList:x,dispose:S}}function Ib(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function c(b,R,D,E,P){let N=!1,B=h(E,D,R);s!==B&&(s=B,l(s.object)),N=p(b,E,D,P),N&&g(b,E,D,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,m(b,R,D,E),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function a(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,R,D){let E=D.wireframe===!0,P=i[b.id];P===void 0&&(P={},i[b.id]=P);let N=P[R.id];N===void 0&&(N={},P[R.id]=N);let B=N[E];return B===void 0&&(B=d(a()),N[E]=B),B}function d(b){let R=[],D=[],E=[];for(let P=0;P<t;P++)R[P]=0,D[P]=0,E[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:E,object:b,attributes:{},index:null}}function p(b,R,D,E){let P=s.attributes,N=R.attributes,B=0,Y=D.getAttributes();for(let J in Y)if(Y[J].location>=0){let se=P[J],ve=N[J];if(ve===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),se===void 0||se.attribute!==ve||ve&&se.data!==ve.data)return!0;B++}return s.attributesNum!==B||s.index!==E}function g(b,R,D,E){let P={},N=R.attributes,B=0,Y=D.getAttributes();for(let J in Y)if(Y[J].location>=0){let se=N[J];se===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));let ve={};ve.attribute=se,se&&se.data&&(ve.data=se.data),P[J]=ve,B++}s.attributes=P,s.attributesNum=B,s.index=E}function y(){let b=s.newAttributes;for(let R=0,D=b.length;R<D;R++)b[R]=0}function x(b){f(b,0)}function f(b,R){let D=s.newAttributes,E=s.enabledAttributes,P=s.attributeDivisors;D[b]=1,E[b]===0&&(n.enableVertexAttribArray(b),E[b]=1),P[b]!==R&&(n.vertexAttribDivisor(b,R),P[b]=R)}function S(){let b=s.newAttributes,R=s.enabledAttributes;for(let D=0,E=R.length;D<E;D++)R[D]!==b[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function T(b,R,D,E,P,N,B){B===!0?n.vertexAttribIPointer(b,R,D,P,N):n.vertexAttribPointer(b,R,D,E,P,N)}function m(b,R,D,E){y();let P=E.attributes,N=D.getAttributes(),B=R.defaultAttributeValues;for(let Y in N){let J=N[Y];if(J.location>=0){let ge=P[Y];if(ge===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ge=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ge=b.instanceColor)),ge!==void 0){let se=ge.normalized,ve=ge.itemSize,ce=e.get(ge);if(ce===void 0)continue;let ee=ce.buffer,we=ce.type,Me=ce.bytesPerElement,Z=we===n.INT||we===n.UNSIGNED_INT||ge.gpuType===Rh;if(ge.isInterleavedBufferAttribute){let $=ge.data,fe=$.stride,ye=ge.offset;if($.isInstancedInterleavedBuffer){for(let oe=0;oe<J.locationSize;oe++)f(J.location+oe,$.meshPerAttribute);b.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let oe=0;oe<J.locationSize;oe++)x(J.location+oe);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let oe=0;oe<J.locationSize;oe++)T(J.location+oe,ve/J.locationSize,we,se,fe*Me,(ye+ve/J.locationSize*oe)*Me,Z)}else{if(ge.isInstancedBufferAttribute){for(let $=0;$<J.locationSize;$++)f(J.location+$,ge.meshPerAttribute);b.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let $=0;$<J.locationSize;$++)x(J.location+$);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let $=0;$<J.locationSize;$++)T(J.location+$,ve/J.locationSize,we,se,ve*Me,ve/J.locationSize*$*Me,Z)}}else if(B!==void 0){let se=B[Y];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(J.location,se);break;case 3:n.vertexAttrib3fv(J.location,se);break;case 4:n.vertexAttrib4fv(J.location,se);break;default:n.vertexAttrib1fv(J.location,se)}}}}S()}function v(){w();for(let b in i){let R=i[b];for(let D in R){let E=R[D];for(let P in E)u(E[P].object),delete E[P];delete R[D]}delete i[b]}}function _(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let D in R){let E=R[D];for(let P in E)u(E[P].object),delete E[P];delete R[D]}delete i[b.id]}function A(b){for(let R in i){let D=i[R];if(D[b.id]===void 0)continue;let E=D[b.id];for(let P in E)u(E[P].object),delete E[P];delete D[b.id]}}function w(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:w,resetDefaultState:M,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:x,disableUnusedAttributes:S}}function Db(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function c(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function a(l,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*d[y];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c,this.renderMultiDrawInstances=a}function Lb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==ai&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(A){let w=A===ka&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==lr&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ur&&!w)}function a(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),m=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=g>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:m,vertexTextures:v,maxSamples:_}}function Ub(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Tr,c=new ot,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,y=h.clipIntersection,x=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!x)s?u(null):l();else{let S=s?0:i,T=S*4,m=f.clippingState||null;a.value=m,m=u(g,d,T,p);for(let v=0;v!==T;++v)m[v]=t[v];f.clippingState=m,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){let y=h!==null?h.length:0,x=null;if(y!==0){if(x=a.value,g!==!0||x===null){let f=p+y*4,S=d.matrixWorldInverse;c.getNormalMatrix(S),(x===null||x.length<f)&&(x=new Float32Array(f));for(let T=0,m=p;T!==y;++T,m+=4)o.copy(h[T]).applyMatrix4(S,c),o.normal.toArray(x,m),x[m+3]=o.constant}a.value=x,a.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}function kb(n){let e=new WeakMap;function t(o,c){return c===La?o.mapping=_o:c===Eh&&(o.mapping=bo),o}function i(o){if(o&&o.isTexture){let c=o.mapping;if(c===La||c===Eh)if(e.has(o)){let a=e.get(o).texture;return t(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let l=new Zu(a.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let c=o.target;c.removeEventListener("dispose",r);let a=e.get(c);a!==void 0&&(e.delete(c),a.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ba=4,yg=[.125,.215,.35,.446,.526,.582],Ao=20,Cp=new yo,_g=new Ye,Rp=null,Pp=0,Ip=0,Dp=!1,wo=(1+Math.sqrt(5))/2,Oa=1/wo,bg=[new q(-wo,Oa,0),new q(wo,Oa,0),new q(-Oa,0,wo),new q(Oa,0,wo),new q(0,wo,-Oa),new q(0,wo,Oa),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Fb=new q,mf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:c=Fb}=s;Rp=this._renderer.getRenderTarget(),Pp=this._renderer.getActiveCubeFace(),Ip=this._renderer.getActiveMipmapLevel(),Dp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a,c),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rp,Pp,Ip),this._renderer.xr.enabled=Dp,e.scissorTest=!1,df(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_o||e.mapping===bo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rp=this._renderer.getRenderTarget(),Pp=this._renderer.getActiveCubeFace(),Ip=this._renderer.getActiveMipmapLevel(),Dp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:ka,format:ai,colorSpace:po,depthBuffer:!1},r=Sg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sg(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nb(s)),this._blurMaterial=Ob(s,e,t)}return r}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,Cp)}_sceneToCubeUV(e,t,i,r,s){let a=new kn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(_g),h.toneMapping=ts,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let y=new Et({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),x=new rt(new Tn,y),f=!1,S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,f=!0):(y.color.copy(_g),f=!0);for(let T=0;T<6;T++){let m=T%3;m===0?(a.up.set(0,l[T],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+u[T],s.y,s.z)):m===1?(a.up.set(0,0,l[T]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+u[T],s.z)):(a.up.set(0,l[T],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+u[T]));let v=this._cubeSize;df(r,m*v,T>2?v:0,v,v),h.setRenderTarget(r),f&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===_o||e.mapping===bo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mg());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],s),c=s.uniforms;c.envMap.value=e;let a=this._cubeSize;df(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(o,Cp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),c=bg[(r-s-1)%bg.length];this._blur(e,s-1,s,o,c)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,c){let a=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new rt(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ao-1),y=s/g,x=isFinite(s)?1+Math.floor(u*y):Ao;x>Ao&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ao}`);let f=[],S=0;for(let A=0;A<Ao;++A){let w=A/y,M=Math.exp(-w*w/2);f.push(M),A===0?S+=M:A<x&&(S+=2*M)}for(let A=0;A<f.length;A++)f[A]=f[A]/S;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=f,d.latitudinal.value=o==="latitudinal",c&&(d.poleAxis.value=c);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-i;let m=this._sizeLods[r],v=3*m*(r>T-Ba?r-T+Ba:0),_=4*(this._cubeSize-m);df(t,v,_,3*m,2*m),a.setRenderTarget(t),a.render(h,Cp)}};function Nb(n){let e=[],t=[],i=[],r=n,s=n-Ba+1+yg.length;for(let o=0;o<s;o++){let c=Math.pow(2,r);t.push(c);let a=1/c;o>n-Ba?a=yg[o-n+Ba-1]:o===0&&(a=0),i.push(a);let l=1/(c-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,y=3,x=2,f=1,S=new Float32Array(y*g*p),T=new Float32Array(x*g*p),m=new Float32Array(f*g*p);for(let _=0;_<p;_++){let A=_%3*2/3-1,w=_>2?0:-1,M=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];S.set(M,y*g*_),T.set(d,x*g*_);let b=[_,_,_,_,_,_];m.set(b,f*g*_)}let v=new it;v.setAttribute("position",new st(S,y)),v.setAttribute("uv",new st(T,x)),v.setAttribute("faceIndex",new st(m,f)),e.push(v),r>Ba&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Sg(n,e,t){let i=new Oi(n,e,t);return i.texture.mapping=dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function df(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ob(n,e,t){let i=new Float32Array(Ao),r=new q(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:Ao,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gp(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function Mg(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gp(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function Tg(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Gp(){return`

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
	`}function Bb(n){let e=new WeakMap,t=null;function i(c){if(c&&c.isTexture){let a=c.mapping,l=a===La||a===Eh,u=a===_o||a===bo;if(l||u){let h=e.get(c),d=h!==void 0?h.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return t===null&&(t=new mf(n)),h=l?t.fromEquirectangular(c,h):t.fromCubemap(c,h),h.texture.pmremVersion=c.pmremVersion,e.set(c,h),h.texture;if(h!==void 0)return h.texture;{let p=c.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new mf(n)),h=l?t.fromEquirectangular(c):t.fromCubemap(c),h.texture.pmremVersion=c.pmremVersion,e.set(c,h),c.addEventListener("dispose",s),h.texture):null}}}return c}function r(c){let a=0,l=6;for(let u=0;u<l;u++)c[u]!==void 0&&a++;return a===l}function s(c){let a=c.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function zb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ba("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Vb(n,e,t,i){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function a(h){let d=h.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(h){let d=[],p=h.index,g=h.attributes.position,y=0;if(p!==null){let S=p.array;y=p.version;for(let T=0,m=S.length;T<m;T+=3){let v=S[T+0],_=S[T+1],A=S[T+2];d.push(v,_,_,A,A,v)}}else if(g!==void 0){let S=g.array;y=g.version;for(let T=0,m=S.length/3-1;T<m;T+=3){let v=T+0,_=T+1,A=T+2;d.push(v,_,_,A,A,v)}}else return;let x=new(Sp(d)?Kc:Jc)(d,1);x.version=y;let f=s.get(h);f&&e.remove(f),s.set(h,x)}function u(h){let d=s.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:c,update:a,getWireframeAttribute:u}}function Gb(n,e,t){let i;function r(d){i=d}let s,o;function c(d){s=d.type,o=d.bytesPerElement}function a(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let x=0;for(let f=0;f<g;f++)x+=p[f];t.update(x,i,1)}function h(d,p,g,y){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],y[f]);else{x.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,y,0,g);let f=0;for(let S=0;S<g;S++)f+=p[S]*y[S];t.update(f,i,1)}}this.setMode=r,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,c){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=c*(s/3);break;case n.LINES:t.lines+=c*(s/2);break;case n.LINE_STRIP:t.lines+=c*(s-1);break;case n.LINE_LOOP:t.lines+=c*s;break;case n.POINTS:t.points+=c*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Wb(n,e,t){let i=new WeakMap,r=new Dt;function s(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(c);if(d===void 0||d.count!==h){let M=function(){A.dispose(),i.delete(c),c.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],f=c.morphAttributes.normal||[],S=c.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let m=c.attributes.position.count*T,v=1;m>e.maxTextureSize&&(v=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let _=new Float32Array(m*v*4*h),A=new $c(_,m,v,h);A.type=ur,A.needsUpdate=!0;let w=T*4;for(let b=0;b<h;b++){let R=x[b],D=f[b],E=S[b],P=m*v*4*b;for(let N=0;N<R.count;N++){let B=N*w;p===!0&&(r.fromBufferAttribute(R,N),_[P+B+0]=r.x,_[P+B+1]=r.y,_[P+B+2]=r.z,_[P+B+3]=0),g===!0&&(r.fromBufferAttribute(D,N),_[P+B+4]=r.x,_[P+B+5]=r.y,_[P+B+6]=r.z,_[P+B+7]=0),y===!0&&(r.fromBufferAttribute(E,N),_[P+B+8]=r.x,_[P+B+9]=r.y,_[P+B+10]=r.z,_[P+B+11]=E.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new Oe(m,v)},i.set(c,d),c.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=c.morphTargetsRelative?1:1-p;a.getUniforms().setValue(n,"morphTargetBaseInfluence",g),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Xb(n,e,t,i){let r=new WeakMap;function s(a){let l=i.render.frame,u=a.geometry,h=e.get(a,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),r.get(a)!==l&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,l))),a.isSkinnedMesh){let d=a.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function c(a){let l=a.target;l.removeEventListener("dispose",c),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Hg=new Wn,wg=new mo(1,1),Wg=new $c,Xg=new Yu,qg=new Qc,Ag=[],Eg=[],Cg=new Float32Array(16),Rg=new Float32Array(9),Pg=new Float32Array(4);function Va(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ag[r];if(s===void 0&&(s=new Float32Array(r),Ag[r]=s),e!==0){i.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,n[o].toArray(s,c)}return s}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xf(n,e){let t=Eg[e];t===void 0&&(t=new Int32Array(e),Eg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function $b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function Zb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function Jb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Pg.set(i),n.uniformMatrix2fv(this.addr,!1,Pg),gn(t,i)}}function Kb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Rg.set(i),n.uniformMatrix3fv(this.addr,!1,Rg),gn(t,i)}}function jb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;Cg.set(i),n.uniformMatrix4fv(this.addr,!1,Cg),gn(t,i)}}function Qb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function e3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function t3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function n3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function i3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function r3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function s3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function o3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function a3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(wg.compareFunction=_p,s=wg):s=Hg,t.setTexture2D(e||s,r)}function c3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Xg,r)}function l3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||qg,r)}function u3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Wg,r)}function h3(n){switch(n){case 5126:return qb;case 35664:return Yb;case 35665:return $b;case 35666:return Zb;case 35674:return Jb;case 35675:return Kb;case 35676:return jb;case 5124:case 35670:return Qb;case 35667:case 35671:return e3;case 35668:case 35672:return t3;case 35669:case 35673:return n3;case 5125:return i3;case 36294:return r3;case 36295:return s3;case 36296:return o3;case 35678:case 36198:case 36298:case 36306:case 35682:return a3;case 35679:case 36299:case 36307:return c3;case 35680:case 36300:case 36308:case 36293:return l3;case 36289:case 36303:case 36311:case 36292:return u3}}function f3(n,e){n.uniform1fv(this.addr,e)}function d3(n,e){let t=Va(e,this.size,2);n.uniform2fv(this.addr,t)}function p3(n,e){let t=Va(e,this.size,3);n.uniform3fv(this.addr,t)}function m3(n,e){let t=Va(e,this.size,4);n.uniform4fv(this.addr,t)}function g3(n,e){let t=Va(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function x3(n,e){let t=Va(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function v3(n,e){let t=Va(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y3(n,e){n.uniform1iv(this.addr,e)}function _3(n,e){n.uniform2iv(this.addr,e)}function b3(n,e){n.uniform3iv(this.addr,e)}function S3(n,e){n.uniform4iv(this.addr,e)}function M3(n,e){n.uniform1uiv(this.addr,e)}function T3(n,e){n.uniform2uiv(this.addr,e)}function w3(n,e){n.uniform3uiv(this.addr,e)}function A3(n,e){n.uniform4uiv(this.addr,e)}function E3(n,e,t){let i=this.cache,r=e.length,s=xf(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Hg,s[o])}function C3(n,e,t){let i=this.cache,r=e.length,s=xf(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Xg,s[o])}function R3(n,e,t){let i=this.cache,r=e.length,s=xf(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||qg,s[o])}function P3(n,e,t){let i=this.cache,r=e.length,s=xf(t,r);mn(i,s)||(n.uniform1iv(this.addr,s),gn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Wg,s[o])}function I3(n){switch(n){case 5126:return f3;case 35664:return d3;case 35665:return p3;case 35666:return m3;case 35674:return g3;case 35675:return x3;case 35676:return v3;case 5124:case 35670:return y3;case 35667:case 35671:return _3;case 35668:case 35672:return b3;case 35669:case 35673:return S3;case 5125:return M3;case 36294:return T3;case 36295:return w3;case 36296:return A3;case 35678:case 36198:case 36298:case 36306:case 35682:return E3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return R3;case 36289:case 36303:case 36311:case 36292:return P3}}var Up=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h3(t.type)}},kp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I3(t.type)}},Fp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let c=r[s];c.setValue(e,t[c.id],i)}}},Lp=/(\w+)(\])?(\[|\.)?/g;function Ig(n,e){n.seq.push(e),n.map[e.id]=e}function D3(n,e,t){let i=n.name,r=i.length;for(Lp.lastIndex=0;;){let s=Lp.exec(i),o=Lp.lastIndex,c=s[1],a=s[2]==="]",l=s[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===r){Ig(t,l===void 0?new Up(c,n,e):new kp(c,n,e));break}else{let h=t.map[c];h===void 0&&(h=new Fp(c),Ig(t,h)),t=h}}}var za=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);D3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let c=t[s],a=i[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Dg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var L3=37297,U3=0;function k3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let c=o+1;i.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}var Lg=new ot;function F3(n){bt._getMatrix(Lg,bt.workingColorSpace,n);let e=`mat3( ${Lg.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case qc:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ug(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+k3(n.getShaderSource(e),c)}else return s}function N3(n,e){let t=F3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O3(n,e){let t;switch(e){case Z1:t="Linear";break;case J1:t="Reinhard";break;case K1:t="Cineon";break;case j1:t="ACESFilmic";break;case eg:t="AgX";break;case tg:t="Neutral";break;case Q1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pf=new q;function B3(){bt.getLuminanceCoefficients(pf);let n=pf.x.toFixed(4),e=pf.y.toFixed(4),t=pf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function V3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,c=1;s.type===n.FLOAT_MAT2&&(c=2),s.type===n.FLOAT_MAT3&&(c=3),s.type===n.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:c}}return t}function yl(n){return n!==""}function kg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Np(n){return n.replace(H3,X3)}var W3=new Map;function X3(n,e){let t=at[e];if(t===void 0){let i=W3.get(e);if(i!==void 0)t=at[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Np(t)}var q3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ng(n){return n.replace(q3,Y3)}function Y3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Og(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function $3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===C1?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pr&&(e="SHADOWMAP_TYPE_VSM"),e}function Z3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _o:case bo:e="ENVMAP_TYPE_CUBE";break;case dl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J3(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===bo&&(e="ENVMAP_MODE_REFRACTION"),e}function K3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ah:e="ENVMAP_BLENDING_MULTIPLY";break;case Y1:e="ENVMAP_BLENDING_MIX";break;case $1:e="ENVMAP_BLENDING_ADD";break}return e}function j3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Q3(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,c=t.fragmentShader,a=$3(t),l=Z3(t),u=J3(t),h=K3(t),d=j3(t),p=z3(t),g=V3(s),y=r.createProgram(),x,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yl).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yl).join(`
`),f.length>0&&(f+=`
`)):(x=[Og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),f=[Og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?at.tonemapping_pars_fragment:"",t.toneMapping!==ts?O3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,N3("linearToOutputTexel",t.outputColorSpace),B3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yl).join(`
`)),o=Np(o),o=kg(o,t),o=Fg(o,t),c=Np(c),c=kg(c,t),c=Fg(c,t),o=Ng(o),c=Ng(c),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===bp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=S+x+o,m=S+f+c,v=Dg(r,r.VERTEX_SHADER,T),_=Dg(r,r.FRAGMENT_SHADER,m);r.attachShader(y,v),r.attachShader(y,_),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(R){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(y)||"",E=r.getShaderInfoLog(v)||"",P=r.getShaderInfoLog(_)||"",N=D.trim(),B=E.trim(),Y=P.trim(),J=!0,ge=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,v,_);else{let se=Ug(r,v,"vertex"),ve=Ug(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+se+`
`+ve)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||Y==="")&&(ge=!1);ge&&(R.diagnostics={runnable:J,programLog:N,vertexShader:{log:B,prefix:x},fragmentShader:{log:Y,prefix:f}})}r.deleteShader(v),r.deleteShader(_),w=new za(r,y),M=G3(r,y)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(y,L3)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U3++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=_,this}var eS=0,Op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bp(e),t.set(e,i)),i}},Bp=class{constructor(e){this.id=eS++,this.code=e,this.usedTimes=0}};function tS(n,e,t,i,r,s,o){let c=new Zc,a=new Op,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,b,R,D,E){let P=D.fog,N=E.geometry,B=M.isMeshStandardMaterial?D.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),J=Y&&Y.mapping===dl?Y.image.height:null,ge=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let se=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ve=se!==void 0?se.length:0,ce=0;N.morphAttributes.position!==void 0&&(ce=1),N.morphAttributes.normal!==void 0&&(ce=2),N.morphAttributes.color!==void 0&&(ce=3);let ee,we,Me,Z;if(ge){let vt=Dr[ge];ee=vt.vertexShader,we=vt.fragmentShader}else ee=M.vertexShader,we=M.fragmentShader,a.update(M),Me=a.getVertexShaderID(M),Z=a.getFragmentShaderID(M);let $=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),ye=E.isInstancedMesh===!0,oe=E.isBatchedMesh===!0,Ie=!!M.map,Se=!!M.matcap,I=!!Y,le=!!M.aoMap,be=!!M.lightMap,j=!!M.bumpMap,re=!!M.normalMap,Te=!!M.displacementMap,xe=!!M.emissiveMap,_e=!!M.metalnessMap,ze=!!M.roughnessMap,Xe=M.anisotropy>0,z=M.clearcoat>0,L=M.dispersion>0,ne=M.iridescence>0,W=M.sheen>0,te=M.transmission>0,C=Xe&&!!M.anisotropyMap,H=z&&!!M.clearcoatMap,k=z&&!!M.clearcoatNormalMap,X=z&&!!M.clearcoatRoughnessMap,U=ne&&!!M.iridescenceMap,O=ne&&!!M.iridescenceThicknessMap,V=W&&!!M.sheenColorMap,K=W&&!!M.sheenRoughnessMap,me=!!M.specularMap,Q=!!M.specularColorMap,de=!!M.specularIntensityMap,G=te&&!!M.transmissionMap,he=te&&!!M.thicknessMap,ie=!!M.gradientMap,Re=!!M.alphaMap,Ce=M.alphaTest>0,pe=!!M.alphaHash,Le=!!M.extensions,Ge=ts;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let xt={shaderID:ge,shaderType:M.type,shaderName:M.name,vertexShader:ee,fragmentShader:we,defines:M.defines,customVertexShaderID:Me,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:oe,batchingColor:oe&&E._colorsTexture!==null,instancing:ye,instancingColor:ye&&E.instanceColor!==null,instancingMorph:ye&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:po,alphaToCoverage:!!M.alphaToCoverage,map:Ie,matcap:Se,envMap:I,envMapMode:I&&Y.mapping,envMapCubeUVHeight:J,aoMap:le,lightMap:be,bumpMap:j,normalMap:re,displacementMap:d&&Te,emissiveMap:xe,normalMapObjectSpace:re&&M.normalMapType===sg,normalMapTangentSpace:re&&M.normalMapType===hf,metalnessMap:_e,roughnessMap:ze,anisotropy:Xe,anisotropyMap:C,clearcoat:z,clearcoatMap:H,clearcoatNormalMap:k,clearcoatRoughnessMap:X,dispersion:L,iridescence:ne,iridescenceMap:U,iridescenceThicknessMap:O,sheen:W,sheenColorMap:V,sheenRoughnessMap:K,specularMap:me,specularColorMap:Q,specularIntensityMap:de,transmission:te,transmissionMap:G,thicknessMap:he,gradientMap:ie,opaque:M.transparent===!1&&M.blending===ho&&M.alphaToCoverage===!1,alphaMap:Re,alphaTest:Ce,alphaHash:pe,combine:M.combine,mapUv:Ie&&y(M.map.channel),aoMapUv:le&&y(M.aoMap.channel),lightMapUv:be&&y(M.lightMap.channel),bumpMapUv:j&&y(M.bumpMap.channel),normalMapUv:re&&y(M.normalMap.channel),displacementMapUv:Te&&y(M.displacementMap.channel),emissiveMapUv:xe&&y(M.emissiveMap.channel),metalnessMapUv:_e&&y(M.metalnessMap.channel),roughnessMapUv:ze&&y(M.roughnessMap.channel),anisotropyMapUv:C&&y(M.anisotropyMap.channel),clearcoatMapUv:H&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:k&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:U&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:O&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:V&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:K&&y(M.sheenRoughnessMap.channel),specularMapUv:me&&y(M.specularMap.channel),specularColorMapUv:Q&&y(M.specularColorMap.channel),specularIntensityMapUv:de&&y(M.specularIntensityMap.channel),transmissionMapUv:G&&y(M.transmissionMap.channel),thicknessMapUv:he&&y(M.thicknessMap.channel),alphaMapUv:Re&&y(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(re||Xe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!N.attributes.uv&&(Ie||Re),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:E.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:ce,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ie&&M.map.isVideoTexture===!0&&bt.getTransfer(M.map.colorSpace)===Lt,decodeVideoTextureEmissive:xe&&M.emissiveMap.isVideoTexture===!0&&bt.getTransfer(M.emissiveMap.colorSpace)===Lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Mt,flipSided:M.side===Fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Le&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&M.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function f(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(S(b,M),T(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function T(M,b){c.disableAll(),b.supportsVertexTextures&&c.enable(0),b.instancing&&c.enable(1),b.instancingColor&&c.enable(2),b.instancingMorph&&c.enable(3),b.matcap&&c.enable(4),b.envMap&&c.enable(5),b.normalMapObjectSpace&&c.enable(6),b.normalMapTangentSpace&&c.enable(7),b.clearcoat&&c.enable(8),b.iridescence&&c.enable(9),b.alphaTest&&c.enable(10),b.vertexColors&&c.enable(11),b.vertexAlphas&&c.enable(12),b.vertexUv1s&&c.enable(13),b.vertexUv2s&&c.enable(14),b.vertexUv3s&&c.enable(15),b.vertexTangents&&c.enable(16),b.anisotropy&&c.enable(17),b.alphaHash&&c.enable(18),b.batching&&c.enable(19),b.dispersion&&c.enable(20),b.batchingColor&&c.enable(21),b.gradientMap&&c.enable(22),M.push(c.mask),c.disableAll(),b.fog&&c.enable(0),b.useFog&&c.enable(1),b.flatShading&&c.enable(2),b.logarithmicDepthBuffer&&c.enable(3),b.reversedDepthBuffer&&c.enable(4),b.skinning&&c.enable(5),b.morphTargets&&c.enable(6),b.morphNormals&&c.enable(7),b.morphColors&&c.enable(8),b.premultipliedAlpha&&c.enable(9),b.shadowMapEnabled&&c.enable(10),b.doubleSided&&c.enable(11),b.flipSided&&c.enable(12),b.useDepthPacking&&c.enable(13),b.dithering&&c.enable(14),b.transmission&&c.enable(15),b.sheen&&c.enable(16),b.opaque&&c.enable(17),b.pointsUvs&&c.enable(18),b.decodeVideoTexture&&c.enable(19),b.decodeVideoTextureEmissive&&c.enable(20),b.alphaToCoverage&&c.enable(21),M.push(c.mask)}function m(M){let b=g[M.type],R;if(b){let D=Dr[b];R=gg.clone(D.uniforms)}else R=M.uniforms;return R}function v(M,b){let R;for(let D=0,E=u.length;D<E;D++){let P=u[D];if(P.cacheKey===b){R=P,++R.usedTimes;break}}return R===void 0&&(R=new Q3(n,b,M,s),u.push(R)),R}function _(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function A(M){a.remove(M)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:m,acquireProgram:v,releaseProgram:_,releaseShaderCache:A,programs:u,dispose:w}}function nS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function r(o,c,a){n.get(o)[c]=a}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function iS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,p,g,y,x){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:y,group:x},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=y,f.group=x),e++,f}function c(h,d,p,g,y,x){let f=o(h,d,p,g,y,x);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function a(h,d,p,g,y,x){let f=o(h,d,p,g,y,x);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||iS),i.length>1&&i.sort(d||Bg),r.length>1&&r.sort(d||Bg)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:a,finish:u,sort:l}}function rS(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new zg,n.set(i,[o])):r>=s.length?(o=new zg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function sS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Ye};break;case"SpotLight":t={position:new q,direction:new q,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function oS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var aS=0;function cS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lS(n){let e=new sS,t=oS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let r=new q,s=new pt,o=new pt;function c(l){let u=0,h=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,y=0,x=0,f=0,S=0,T=0,m=0,v=0,_=0,A=0;l.sort(cS);for(let M=0,b=l.length;M<b;M++){let R=l[M],D=R.color,E=R.intensity,P=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*E,h+=D.g*E,d+=D.b*E;else if(R.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(R.sh.coefficients[B],E);A++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,J=t.get(R);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=R.shadow.matrix,S++}i.directional[p]=B,p++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(D).multiplyScalar(E),B.distance=P,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,i.spot[y]=B;let Y=R.shadow;if(R.map&&(i.spotLightMap[v]=R.map,v++,Y.updateMatrices(R),R.castShadow&&_++),i.spotLightMatrix[y]=Y.matrix,R.castShadow){let J=t.get(R);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,i.spotShadow[y]=J,i.spotShadowMap[y]=N,m++}y++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(D).multiplyScalar(E),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),i.rectArea[x]=B,x++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let Y=R.shadow,J=t.get(R);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,J.shadowCameraNear=Y.camera.near,J.shadowCameraFar=Y.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=R.shadow.matrix,T++}i.point[g]=B,g++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(E),B.groundColor.copy(R.groundColor).multiplyScalar(E),i.hemi[f]=B,f++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let w=i.hash;(w.directionalLength!==p||w.pointLength!==g||w.spotLength!==y||w.rectAreaLength!==x||w.hemiLength!==f||w.numDirectionalShadows!==S||w.numPointShadows!==T||w.numSpotShadows!==m||w.numSpotMaps!==v||w.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=x,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=m,i.spotShadowMap.length=m,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=m+v-_,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=A,w.directionalLength=p,w.pointLength=g,w.spotLength=y,w.rectAreaLength=x,w.hemiLength=f,w.numDirectionalShadows=S,w.numPointShadows=T,w.numSpotShadows=m,w.numSpotMaps=v,w.numLightProbes=A,i.version=aS++)}function a(l,u){let h=0,d=0,p=0,g=0,y=0,x=u.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let T=l[f];if(T.isDirectionalLight){let m=i.directional[h];m.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(x),h++}else if(T.isSpotLight){let m=i.spot[p];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(x),m.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(x),p++}else if(T.isRectAreaLight){let m=i.rectArea[g];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(x),o.identity(),s.copy(T.matrixWorld),s.premultiply(x),o.extractRotation(s),m.halfWidth.set(T.width*.5,0,0),m.halfHeight.set(0,T.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let m=i.point[d];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(x),d++}else if(T.isHemisphereLight){let m=i.hemi[y];m.direction.setFromMatrixPosition(T.matrixWorld),m.direction.transformDirection(x),y++}}}return{setup:c,setupView:a,state:i}}function Vg(n){let e=new lS(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function c(){e.setup(t)}function a(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:c,setupLightsView:a,pushLight:s,pushShadow:o}}function uS(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),c;return o===void 0?(c=new Vg(n),e.set(r,[c])):s>=o.length?(c=new Vg(n),o.push(c)):c=o[s],c}function i(){e=new WeakMap}return{get:t,dispose:i}}var hS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fS=`uniform sampler2D shadow_pass;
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
}`;function dS(n,e,t){let i=new Ca,r=new Oe,s=new Oe,o=new Dt,c=new oh({depthPacking:rg}),a=new ah,l={},u=t.maxTextureSize,h={[ar]:Fn,[Fn]:ar,[Mt]:Mt},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:hS,fragmentShader:fS}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new rt(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let f=this.type;this.render=function(_,A,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(es),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let E=f!==Pr&&this.type===Pr,P=f===Pr&&this.type!==Pr;for(let N=0,B=_.length;N<B;N++){let Y=_[N],J=Y.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let ge=J.getFrameExtents();if(r.multiply(ge),s.copy(J.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ge.x),r.x=s.x*ge.x,J.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ge.y),r.y=s.y*ge.y,J.mapSize.y=s.y)),J.map===null||E===!0||P===!0){let ve=this.type!==Pr?{minFilter:mi,magFilter:mi}:{};J.map!==null&&J.map.dispose(),J.map=new Oi(r.x,r.y,ve),J.map.texture.name=Y.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let se=J.getViewportCount();for(let ve=0;ve<se;ve++){let ce=J.getViewport(ve);o.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),D.viewport(o),J.updateMatrices(Y,ve),i=J.getFrustum(),m(A,w,J.camera,Y,this.type)}J.isPointLightShadow!==!0&&this.type===Pr&&S(J,w),J.needsUpdate=!1}f=this.type,x.needsUpdate=!1,n.setRenderTarget(M,b,R)};function S(_,A){let w=e.update(y);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Oi(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(A,null,w,d,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(A,null,w,p,y,null)}function T(_,A,w,M){let b=null,R=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)b=R;else if(b=w.isPointLight===!0?a:c,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=b.uuid,E=A.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let N=P[E];N===void 0&&(N=b.clone(),P[E]=N,A.addEventListener("dispose",v)),b=N}if(b.visible=A.visible,b.wireframe=A.wireframe,M===Pr?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=n.properties.get(b);D.light=w}return b}function m(_,A,w,M,b){if(_.visible===!1)return;if(_.layers.test(A.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===Pr)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let E=e.update(_),P=_.material;if(Array.isArray(P)){let N=E.groups;for(let B=0,Y=N.length;B<Y;B++){let J=N[B],ge=P[J.materialIndex];if(ge&&ge.visible){let se=T(_,ge,M,b);_.onBeforeShadow(n,_,A,w,E,se,J),n.renderBufferDirect(w,null,E,se,_,J),_.onAfterShadow(n,_,A,w,E,se,J)}}}else if(P.visible){let N=T(_,P,M,b);_.onBeforeShadow(n,_,A,w,E,N,null),n.renderBufferDirect(w,null,E,N,_,null),_.onAfterShadow(n,_,A,w,E,N,null)}}let D=_.children;for(let E=0,P=D.length;E<P;E++)m(D[E],A,w,M,b)}function v(_){_.target.removeEventListener("dispose",v);for(let w in l){let M=l[w],b=_.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var pS={[yh]:_h,[bh]:Th,[Sh]:wh,[fo]:Mh,[_h]:yh,[Th]:bh,[wh]:Sh,[Mh]:fo};function mS(n,e){function t(){let G=!1,he=new Dt,ie=null,Re=new Dt(0,0,0,0);return{setMask:function(Ce){ie!==Ce&&!G&&(n.colorMask(Ce,Ce,Ce,Ce),ie=Ce)},setLocked:function(Ce){G=Ce},setClear:function(Ce,pe,Le,Ge,xt){xt===!0&&(Ce*=Ge,pe*=Ge,Le*=Ge),he.set(Ce,pe,Le,Ge),Re.equals(he)===!1&&(n.clearColor(Ce,pe,Le,Ge),Re.copy(he))},reset:function(){G=!1,ie=null,Re.set(-1,0,0,0)}}}function i(){let G=!1,he=!1,ie=null,Re=null,Ce=null;return{setReversed:function(pe){if(he!==pe){let Le=e.get("EXT_clip_control");pe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),he=pe;let Ge=Ce;Ce=null,this.setClear(Ge)}},getReversed:function(){return he},setTest:function(pe){pe?$(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(pe){ie!==pe&&!G&&(n.depthMask(pe),ie=pe)},setFunc:function(pe){if(he&&(pe=pS[pe]),Re!==pe){switch(pe){case yh:n.depthFunc(n.NEVER);break;case _h:n.depthFunc(n.ALWAYS);break;case bh:n.depthFunc(n.LESS);break;case fo:n.depthFunc(n.LEQUAL);break;case Sh:n.depthFunc(n.EQUAL);break;case Mh:n.depthFunc(n.GEQUAL);break;case Th:n.depthFunc(n.GREATER);break;case wh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=pe}},setLocked:function(pe){G=pe},setClear:function(pe){Ce!==pe&&(he&&(pe=1-pe),n.clearDepth(pe),Ce=pe)},reset:function(){G=!1,ie=null,Re=null,Ce=null,he=!1}}}function r(){let G=!1,he=null,ie=null,Re=null,Ce=null,pe=null,Le=null,Ge=null,xt=null;return{setTest:function(vt){G||(vt?$(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(vt){he!==vt&&!G&&(n.stencilMask(vt),he=vt)},setFunc:function(vt,kt,Yt){(ie!==vt||Re!==kt||Ce!==Yt)&&(n.stencilFunc(vt,kt,Yt),ie=vt,Re=kt,Ce=Yt)},setOp:function(vt,kt,Yt){(pe!==vt||Le!==kt||Ge!==Yt)&&(n.stencilOp(vt,kt,Yt),pe=vt,Le=kt,Ge=Yt)},setLocked:function(vt){G=vt},setClear:function(vt){xt!==vt&&(n.clearStencil(vt),xt=vt)},reset:function(){G=!1,he=null,ie=null,Re=null,Ce=null,pe=null,Le=null,Ge=null,xt=null}}}let s=new t,o=new i,c=new r,a=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,y=!1,x=null,f=null,S=null,T=null,m=null,v=null,_=null,A=new Ye(0,0,0),w=0,M=!1,b=null,R=null,D=null,E=null,P=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(J)[1]),B=Y>=1):J.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),B=Y>=2);let ge=null,se={},ve=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),ee=new Dt().fromArray(ve),we=new Dt().fromArray(ce);function Me(G,he,ie,Re){let Ce=new Uint8Array(4),pe=n.createTexture();n.bindTexture(G,pe),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<ie;Le++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(he+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return pe}let Z={};Z[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),$(n.DEPTH_TEST),o.setFunc(fo),j(!1),re(cp),$(n.CULL_FACE),le(es);function $(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function fe(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function ye(G,he){return h[G]!==he?(n.bindFramebuffer(G,he),h[G]=he,G===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=he),G===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=he),!0):!1}function oe(G,he){let ie=p,Re=!1;if(G){ie=d.get(he),ie===void 0&&(ie=[],d.set(he,ie));let Ce=G.textures;if(ie.length!==Ce.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Le=Ce.length;pe<Le;pe++)ie[pe]=n.COLOR_ATTACHMENT0+pe;ie.length=Ce.length,Re=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ie)}function Ie(G){return g!==G?(n.useProgram(G),g=G,!0):!1}let Se={[Ps]:n.FUNC_ADD,[P1]:n.FUNC_SUBTRACT,[I1]:n.FUNC_REVERSE_SUBTRACT};Se[D1]=n.MIN,Se[L1]=n.MAX;let I={[U1]:n.ZERO,[k1]:n.ONE,[F1]:n.SRC_COLOR,[zu]:n.SRC_ALPHA,[G1]:n.SRC_ALPHA_SATURATE,[z1]:n.DST_COLOR,[O1]:n.DST_ALPHA,[N1]:n.ONE_MINUS_SRC_COLOR,[Vu]:n.ONE_MINUS_SRC_ALPHA,[V1]:n.ONE_MINUS_DST_COLOR,[B1]:n.ONE_MINUS_DST_ALPHA,[H1]:n.CONSTANT_COLOR,[W1]:n.ONE_MINUS_CONSTANT_COLOR,[X1]:n.CONSTANT_ALPHA,[q1]:n.ONE_MINUS_CONSTANT_ALPHA};function le(G,he,ie,Re,Ce,pe,Le,Ge,xt,vt){if(G===es){y===!0&&(fe(n.BLEND),y=!1);return}if(y===!1&&($(n.BLEND),y=!0),G!==R1){if(G!==x||vt!==M){if((f!==Ps||m!==Ps)&&(n.blendEquation(n.FUNC_ADD),f=Ps,m=Ps),vt)switch(G){case ho:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFunc(n.ONE,n.ONE);break;case lp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case up:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ho:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lp:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case up:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,T=null,v=null,_=null,A.set(0,0,0),w=0,x=G,M=vt}return}Ce=Ce||he,pe=pe||ie,Le=Le||Re,(he!==f||Ce!==m)&&(n.blendEquationSeparate(Se[he],Se[Ce]),f=he,m=Ce),(ie!==S||Re!==T||pe!==v||Le!==_)&&(n.blendFuncSeparate(I[ie],I[Re],I[pe],I[Le]),S=ie,T=Re,v=pe,_=Le),(Ge.equals(A)===!1||xt!==w)&&(n.blendColor(Ge.r,Ge.g,Ge.b,xt),A.copy(Ge),w=xt),x=G,M=!1}function be(G,he){G.side===Mt?fe(n.CULL_FACE):$(n.CULL_FACE);let ie=G.side===Fn;he&&(ie=!ie),j(ie),G.blending===ho&&G.transparent===!1?le(es):le(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let Re=G.stencilWrite;c.setTest(Re),Re&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),xe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(G){b!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),b=G)}function re(G){G!==A1?($(n.CULL_FACE),G!==R&&(G===cp?n.cullFace(n.BACK):G===E1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),R=G}function Te(G){G!==D&&(B&&n.lineWidth(G),D=G)}function xe(G,he,ie){G?($(n.POLYGON_OFFSET_FILL),(E!==he||P!==ie)&&(n.polygonOffset(he,ie),E=he,P=ie)):fe(n.POLYGON_OFFSET_FILL)}function _e(G){G?$(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function ze(G){G===void 0&&(G=n.TEXTURE0+N-1),ge!==G&&(n.activeTexture(G),ge=G)}function Xe(G,he,ie){ie===void 0&&(ge===null?ie=n.TEXTURE0+N-1:ie=ge);let Re=se[ie];Re===void 0&&(Re={type:void 0,texture:void 0},se[ie]=Re),(Re.type!==G||Re.texture!==he)&&(ge!==ie&&(n.activeTexture(ie),ge=ie),n.bindTexture(G,he||Z[G]),Re.type=G,Re.texture=he)}function z(){let G=se[ge];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function L(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function W(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function C(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function H(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function k(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function U(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function O(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(G){ee.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),ee.copy(G))}function K(G){we.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),we.copy(G))}function me(G,he){let ie=l.get(he);ie===void 0&&(ie=new WeakMap,l.set(he,ie));let Re=ie.get(G);Re===void 0&&(Re=n.getUniformBlockIndex(he,G.name),ie.set(G,Re))}function Q(G,he){let Re=l.get(he).get(G);a.get(he)!==Re&&(n.uniformBlockBinding(he,Re,G.__bindingPointIndex),a.set(he,Re))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ge=null,se={},h={},d=new WeakMap,p=[],g=null,y=!1,x=null,f=null,S=null,T=null,m=null,v=null,_=null,A=new Ye(0,0,0),w=0,M=!1,b=null,R=null,D=null,E=null,P=null,ee.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:$,disable:fe,bindFramebuffer:ye,drawBuffers:oe,useProgram:Ie,setBlending:le,setMaterial:be,setFlipSided:j,setCullFace:re,setLineWidth:Te,setPolygonOffset:xe,setScissorTest:_e,activeTexture:ze,bindTexture:Xe,unbindTexture:z,compressedTexImage2D:L,compressedTexImage3D:ne,texImage2D:U,texImage3D:O,updateUBOMapping:me,uniformBlockBinding:Q,texStorage2D:k,texStorage3D:X,texSubImage2D:W,texSubImage3D:te,compressedTexSubImage2D:C,compressedTexSubImage3D:H,scissor:V,viewport:K,reset:de}}function gS(n,e,t,i,r,s,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,L){return p?new OffscreenCanvas(z,L):_a("canvas")}function y(z,L,ne){let W=1,te=Xe(z);if((te.width>ne||te.height>ne)&&(W=ne/Math.max(te.width,te.height)),W<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let C=Math.floor(W*te.width),H=Math.floor(W*te.height);h===void 0&&(h=g(C,H));let k=L?g(C,H):h;return k.width=C,k.height=H,k.getContext("2d").drawImage(z,0,0,C,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+C+"x"+H+")."),k}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),z;return z}function x(z){return z.generateMipmaps}function f(z){n.generateMipmap(z)}function S(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(z,L,ne,W,te=!1){if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let C=L;if(L===n.RED&&(ne===n.FLOAT&&(C=n.R32F),ne===n.HALF_FLOAT&&(C=n.R16F),ne===n.UNSIGNED_BYTE&&(C=n.R8)),L===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(C=n.R8UI),ne===n.UNSIGNED_SHORT&&(C=n.R16UI),ne===n.UNSIGNED_INT&&(C=n.R32UI),ne===n.BYTE&&(C=n.R8I),ne===n.SHORT&&(C=n.R16I),ne===n.INT&&(C=n.R32I)),L===n.RG&&(ne===n.FLOAT&&(C=n.RG32F),ne===n.HALF_FLOAT&&(C=n.RG16F),ne===n.UNSIGNED_BYTE&&(C=n.RG8)),L===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(C=n.RG8UI),ne===n.UNSIGNED_SHORT&&(C=n.RG16UI),ne===n.UNSIGNED_INT&&(C=n.RG32UI),ne===n.BYTE&&(C=n.RG8I),ne===n.SHORT&&(C=n.RG16I),ne===n.INT&&(C=n.RG32I)),L===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(C=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(C=n.RGB16UI),ne===n.UNSIGNED_INT&&(C=n.RGB32UI),ne===n.BYTE&&(C=n.RGB8I),ne===n.SHORT&&(C=n.RGB16I),ne===n.INT&&(C=n.RGB32I)),L===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(C=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(C=n.RGBA16UI),ne===n.UNSIGNED_INT&&(C=n.RGBA32UI),ne===n.BYTE&&(C=n.RGBA8I),ne===n.SHORT&&(C=n.RGBA16I),ne===n.INT&&(C=n.RGBA32I)),L===n.RGB&&(ne===n.UNSIGNED_INT_5_9_9_9_REV&&(C=n.RGB9_E5),ne===n.UNSIGNED_INT_10F_11F_11F_REV&&(C=n.R11F_G11F_B10F)),L===n.RGBA){let H=te?qc:bt.getTransfer(W);ne===n.FLOAT&&(C=n.RGBA32F),ne===n.HALF_FLOAT&&(C=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(C=H===Lt?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT_4_4_4_4&&(C=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(C=n.RGB5_A1)}return(C===n.R16F||C===n.R32F||C===n.RG16F||C===n.RG32F||C===n.RGBA16F||C===n.RGBA32F)&&e.get("EXT_color_buffer_float"),C}function m(z,L){let ne;return z?L===null||L===Ir||L===Fa?ne=n.DEPTH24_STENCIL8:L===ur?ne=n.DEPTH32F_STENCIL8:L===Ua&&(ne=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Ir||L===Fa?ne=n.DEPTH_COMPONENT24:L===ur?ne=n.DEPTH_COMPONENT32F:L===Ua&&(ne=n.DEPTH_COMPONENT16),ne}function v(z,L){return x(z)===!0||z.isFramebufferTexture&&z.minFilter!==mi&&z.minFilter!==en?Math.log2(Math.max(L.width,L.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?L.mipmaps.length:1}function _(z){let L=z.target;L.removeEventListener("dispose",_),w(L),L.isVideoTexture&&u.delete(L)}function A(z){let L=z.target;L.removeEventListener("dispose",A),b(L)}function w(z){let L=i.get(z);if(L.__webglInit===void 0)return;let ne=z.source,W=d.get(ne);if(W){let te=W[L.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(z),Object.keys(W).length===0&&d.delete(ne)}i.remove(z)}function M(z){let L=i.get(z);n.deleteTexture(L.__webglTexture);let ne=z.source,W=d.get(ne);delete W[L.__cacheKey],o.memory.textures--}function b(z){let L=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(L.__webglFramebuffer[W]))for(let te=0;te<L.__webglFramebuffer[W].length;te++)n.deleteFramebuffer(L.__webglFramebuffer[W][te]);else n.deleteFramebuffer(L.__webglFramebuffer[W]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[W])}else{if(Array.isArray(L.__webglFramebuffer))for(let W=0;W<L.__webglFramebuffer.length;W++)n.deleteFramebuffer(L.__webglFramebuffer[W]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let W=0;W<L.__webglColorRenderbuffer.length;W++)L.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[W]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let ne=z.textures;for(let W=0,te=ne.length;W<te;W++){let C=i.get(ne[W]);C.__webglTexture&&(n.deleteTexture(C.__webglTexture),o.memory.textures--),i.remove(ne[W])}i.remove(z)}let R=0;function D(){R=0}function E(){let z=R;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),R+=1,z}function P(z){let L=[];return L.push(z.wrapS),L.push(z.wrapT),L.push(z.wrapR||0),L.push(z.magFilter),L.push(z.minFilter),L.push(z.anisotropy),L.push(z.internalFormat),L.push(z.format),L.push(z.type),L.push(z.generateMipmaps),L.push(z.premultiplyAlpha),L.push(z.flipY),L.push(z.unpackAlignment),L.push(z.colorSpace),L.join()}function N(z,L){let ne=i.get(z);if(z.isVideoTexture&&_e(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ne.__version!==z.version){let W=z.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(ne,z,L);return}}else z.isExternalTexture&&(ne.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+L)}function B(z,L){let ne=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ne.__version!==z.version){Z(ne,z,L);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+L)}function Y(z,L){let ne=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ne.__version!==z.version){Z(ne,z,L);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+L)}function J(z,L){let ne=i.get(z);if(z.version>0&&ne.__version!==z.version){$(ne,z,L);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+L)}let ge={[si]:n.REPEAT,[Cs]:n.CLAMP_TO_EDGE,[Ar]:n.MIRRORED_REPEAT},se={[mi]:n.NEAREST,[ng]:n.NEAREST_MIPMAP_NEAREST,[pl]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Ch]:n.LINEAR_MIPMAP_NEAREST,[Nn]:n.LINEAR_MIPMAP_LINEAR},ve={[og]:n.NEVER,[fg]:n.ALWAYS,[ag]:n.LESS,[_p]:n.LEQUAL,[cg]:n.EQUAL,[hg]:n.GEQUAL,[lg]:n.GREATER,[ug]:n.NOTEQUAL};function ce(z,L){if(L.type===ur&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===en||L.magFilter===Ch||L.magFilter===pl||L.magFilter===Nn||L.minFilter===en||L.minFilter===Ch||L.minFilter===pl||L.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,ge[L.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,ge[L.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,ge[L.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,se[L.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,se[L.minFilter]),L.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,ve[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===mi||L.minFilter!==pl&&L.minFilter!==Nn||L.type===ur&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(z,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function ee(z,L){let ne=!1;z.__webglInit===void 0&&(z.__webglInit=!0,L.addEventListener("dispose",_));let W=L.source,te=d.get(W);te===void 0&&(te={},d.set(W,te));let C=P(L);if(C!==z.__cacheKey){te[C]===void 0&&(te[C]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),te[C].usedTimes++;let H=te[z.__cacheKey];H!==void 0&&(te[z.__cacheKey].usedTimes--,H.usedTimes===0&&M(L)),z.__cacheKey=C,z.__webglTexture=te[C].texture}return ne}function we(z,L,ne){return Math.floor(Math.floor(z/ne)/L)}function Me(z,L,ne,W){let C=z.updateRanges;if(C.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,ne,W,L.data);else{C.sort((O,V)=>O.start-V.start);let H=0;for(let O=1;O<C.length;O++){let V=C[H],K=C[O],me=V.start+V.count,Q=we(K.start,L.width,4),de=we(V.start,L.width,4);K.start<=me+1&&Q===de&&we(K.start+K.count-1,L.width,4)===Q?V.count=Math.max(V.count,K.start+K.count-V.start):(++H,C[H]=K)}C.length=H+1;let k=n.getParameter(n.UNPACK_ROW_LENGTH),X=n.getParameter(n.UNPACK_SKIP_PIXELS),U=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let O=0,V=C.length;O<V;O++){let K=C[O],me=Math.floor(K.start/4),Q=Math.ceil(K.count/4),de=me%L.width,G=Math.floor(me/L.width),he=Q,ie=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,de),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,de,G,he,ie,ne,W,L.data)}z.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,k),n.pixelStorei(n.UNPACK_SKIP_PIXELS,X),n.pixelStorei(n.UNPACK_SKIP_ROWS,U)}}function Z(z,L,ne){let W=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(W=n.TEXTURE_3D);let te=ee(z,L),C=L.source;t.bindTexture(W,z.__webglTexture,n.TEXTURE0+ne);let H=i.get(C);if(C.version!==H.__version||te===!0){t.activeTexture(n.TEXTURE0+ne);let k=bt.getPrimaries(bt.workingColorSpace),X=L.colorSpace===hr?null:bt.getPrimaries(L.colorSpace),U=L.colorSpace===hr||k===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let O=y(L.image,!1,r.maxTextureSize);O=ze(L,O);let V=s.convert(L.format,L.colorSpace),K=s.convert(L.type),me=T(L.internalFormat,V,K,L.colorSpace,L.isVideoTexture);ce(W,L);let Q,de=L.mipmaps,G=L.isVideoTexture!==!0,he=H.__version===void 0||te===!0,ie=C.dataReady,Re=v(L,O);if(L.isDepthTexture)me=m(L.format===Na,L.type),he&&(G?t.texStorage2D(n.TEXTURE_2D,1,me,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,me,O.width,O.height,0,V,K,null));else if(L.isDataTexture)if(de.length>0){G&&he&&t.texStorage2D(n.TEXTURE_2D,Re,me,de[0].width,de[0].height);for(let Ce=0,pe=de.length;Ce<pe;Ce++)Q=de[Ce],G?ie&&t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,Q.width,Q.height,V,K,Q.data):t.texImage2D(n.TEXTURE_2D,Ce,me,Q.width,Q.height,0,V,K,Q.data);L.generateMipmaps=!1}else G?(he&&t.texStorage2D(n.TEXTURE_2D,Re,me,O.width,O.height),ie&&Me(L,O,V,K)):t.texImage2D(n.TEXTURE_2D,0,me,O.width,O.height,0,V,K,O.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){G&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,me,de[0].width,de[0].height,O.depth);for(let Ce=0,pe=de.length;Ce<pe;Ce++)if(Q=de[Ce],L.format!==ai)if(V!==null)if(G){if(ie)if(L.layerUpdates.size>0){let Le=Ep(Q.width,Q.height,L.format,L.type);for(let Ge of L.layerUpdates){let xt=Q.data.subarray(Ge*Le/Q.data.BYTES_PER_ELEMENT,(Ge+1)*Le/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,Ge,Q.width,Q.height,1,V,xt)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,0,Q.width,Q.height,O.depth,V,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ce,me,Q.width,Q.height,O.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,0,Q.width,Q.height,O.depth,V,K,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ce,me,Q.width,Q.height,O.depth,0,V,K,Q.data)}else{G&&he&&t.texStorage2D(n.TEXTURE_2D,Re,me,de[0].width,de[0].height);for(let Ce=0,pe=de.length;Ce<pe;Ce++)Q=de[Ce],L.format!==ai?V!==null?G?ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ce,0,0,Q.width,Q.height,V,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,Ce,me,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?ie&&t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,Q.width,Q.height,V,K,Q.data):t.texImage2D(n.TEXTURE_2D,Ce,me,Q.width,Q.height,0,V,K,Q.data)}else if(L.isDataArrayTexture)if(G){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,me,O.width,O.height,O.depth),ie)if(L.layerUpdates.size>0){let Ce=Ep(O.width,O.height,L.format,L.type);for(let pe of L.layerUpdates){let Le=O.data.subarray(pe*Ce/O.data.BYTES_PER_ELEMENT,(pe+1)*Ce/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,O.width,O.height,1,V,K,Le)}L.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,V,K,O.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,me,O.width,O.height,O.depth,0,V,K,O.data);else if(L.isData3DTexture)G?(he&&t.texStorage3D(n.TEXTURE_3D,Re,me,O.width,O.height,O.depth),ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,V,K,O.data)):t.texImage3D(n.TEXTURE_3D,0,me,O.width,O.height,O.depth,0,V,K,O.data);else if(L.isFramebufferTexture){if(he)if(G)t.texStorage2D(n.TEXTURE_2D,Re,me,O.width,O.height);else{let Ce=O.width,pe=O.height;for(let Le=0;Le<Re;Le++)t.texImage2D(n.TEXTURE_2D,Le,me,Ce,pe,0,V,K,null),Ce>>=1,pe>>=1}}else if(de.length>0){if(G&&he){let Ce=Xe(de[0]);t.texStorage2D(n.TEXTURE_2D,Re,me,Ce.width,Ce.height)}for(let Ce=0,pe=de.length;Ce<pe;Ce++)Q=de[Ce],G?ie&&t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,V,K,Q):t.texImage2D(n.TEXTURE_2D,Ce,me,V,K,Q);L.generateMipmaps=!1}else if(G){if(he){let Ce=Xe(O);t.texStorage2D(n.TEXTURE_2D,Re,me,Ce.width,Ce.height)}ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,V,K,O)}else t.texImage2D(n.TEXTURE_2D,0,me,V,K,O);x(L)&&f(W),H.__version=C.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function $(z,L,ne){if(L.image.length!==6)return;let W=ee(z,L),te=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+ne);let C=i.get(te);if(te.version!==C.__version||W===!0){t.activeTexture(n.TEXTURE0+ne);let H=bt.getPrimaries(bt.workingColorSpace),k=L.colorSpace===hr?null:bt.getPrimaries(L.colorSpace),X=L.colorSpace===hr||H===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let U=L.isCompressedTexture||L.image[0].isCompressedTexture,O=L.image[0]&&L.image[0].isDataTexture,V=[];for(let pe=0;pe<6;pe++)!U&&!O?V[pe]=y(L.image[pe],!0,r.maxCubemapSize):V[pe]=O?L.image[pe].image:L.image[pe],V[pe]=ze(L,V[pe]);let K=V[0],me=s.convert(L.format,L.colorSpace),Q=s.convert(L.type),de=T(L.internalFormat,me,Q,L.colorSpace),G=L.isVideoTexture!==!0,he=C.__version===void 0||W===!0,ie=te.dataReady,Re=v(L,K);ce(n.TEXTURE_CUBE_MAP,L);let Ce;if(U){G&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,de,K.width,K.height);for(let pe=0;pe<6;pe++){Ce=V[pe].mipmaps;for(let Le=0;Le<Ce.length;Le++){let Ge=Ce[Le];L.format!==ai?me!==null?G?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,0,0,Ge.width,Ge.height,me,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,de,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,0,0,Ge.width,Ge.height,me,Q,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,de,Ge.width,Ge.height,0,me,Q,Ge.data)}}}else{if(Ce=L.mipmaps,G&&he){Ce.length>0&&Re++;let pe=Xe(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,de,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(O){G?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,V[pe].width,V[pe].height,me,Q,V[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,V[pe].width,V[pe].height,0,me,Q,V[pe].data);for(let Le=0;Le<Ce.length;Le++){let xt=Ce[Le].image[pe].image;G?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,0,0,xt.width,xt.height,me,Q,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,de,xt.width,xt.height,0,me,Q,xt.data)}}else{G?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,me,Q,V[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,me,Q,V[pe]);for(let Le=0;Le<Ce.length;Le++){let Ge=Ce[Le];G?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,0,0,me,Q,Ge.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,de,me,Q,Ge.image[pe])}}}x(L)&&f(n.TEXTURE_CUBE_MAP),C.__version=te.version,L.onUpdate&&L.onUpdate(L)}z.__version=L.version}function fe(z,L,ne,W,te,C){let H=s.convert(ne.format,ne.colorSpace),k=s.convert(ne.type),X=T(ne.internalFormat,H,k,ne.colorSpace),U=i.get(L),O=i.get(ne);if(O.__renderTarget=L,!U.__hasExternalTextures){let V=Math.max(1,L.width>>C),K=Math.max(1,L.height>>C);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,C,X,V,K,L.depth,0,H,k,null):t.texImage2D(te,C,X,V,K,0,H,k,null)}t.bindFramebuffer(n.FRAMEBUFFER,z),xe(L)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,te,O.__webglTexture,0,Te(L)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,te,O.__webglTexture,C),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(z,L,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,z),L.depthBuffer){let W=L.depthTexture,te=W&&W.isDepthTexture?W.type:null,C=m(L.stencilBuffer,te),H=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=Te(L);xe(L)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,k,C,L.width,L.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,k,C,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,C,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,z)}else{let W=L.textures;for(let te=0;te<W.length;te++){let C=W[te],H=s.convert(C.format,C.colorSpace),k=s.convert(C.type),X=T(C.internalFormat,H,k,C.colorSpace),U=Te(L);ne&&xe(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,U,X,L.width,L.height):xe(L)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U,X,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,X,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(z,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,z),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(L.depthTexture);W.__renderTarget=L,(!W.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),N(L.depthTexture,0);let te=W.__webglTexture,C=Te(L);if(L.depthTexture.format===ya)xe(L)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,C):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(L.depthTexture.format===Na)xe(L)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,C):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ie(z){let L=i.get(z),ne=z.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==z.depthTexture){let W=z.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),W){let te=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,W.removeEventListener("dispose",te)};W.addEventListener("dispose",te),L.__depthDisposeCallback=te}L.__boundDepthTexture=W}if(z.depthTexture&&!L.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");let W=z.texture.mipmaps;W&&W.length>0?oe(L.__webglFramebuffer[0],z):oe(L.__webglFramebuffer,z)}else if(ne){L.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[W]),L.__webglDepthbuffer[W]===void 0)L.__webglDepthbuffer[W]=n.createRenderbuffer(),ye(L.__webglDepthbuffer[W],z,!1);else{let te=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=L.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,C)}}else{let W=z.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),ye(L.__webglDepthbuffer,z,!1);else{let te=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,C=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,C),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,C)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(z,L,ne){let W=i.get(z);L!==void 0&&fe(W.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&Ie(z)}function I(z){let L=z.texture,ne=i.get(z),W=i.get(L);z.addEventListener("dispose",A);let te=z.textures,C=z.isWebGLCubeRenderTarget===!0,H=te.length>1;if(H||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=L.version,o.memory.textures++),C){ne.__webglFramebuffer=[];for(let k=0;k<6;k++)if(L.mipmaps&&L.mipmaps.length>0){ne.__webglFramebuffer[k]=[];for(let X=0;X<L.mipmaps.length;X++)ne.__webglFramebuffer[k][X]=n.createFramebuffer()}else ne.__webglFramebuffer[k]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){ne.__webglFramebuffer=[];for(let k=0;k<L.mipmaps.length;k++)ne.__webglFramebuffer[k]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(H)for(let k=0,X=te.length;k<X;k++){let U=i.get(te[k]);U.__webglTexture===void 0&&(U.__webglTexture=n.createTexture(),o.memory.textures++)}if(z.samples>0&&xe(z)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let k=0;k<te.length;k++){let X=te[k];ne.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[k]);let U=s.convert(X.format,X.colorSpace),O=s.convert(X.type),V=T(X.internalFormat,U,O,X.colorSpace,z.isXRRenderTarget===!0),K=Te(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,V,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,ne.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(ne.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(C){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),ce(n.TEXTURE_CUBE_MAP,L);for(let k=0;k<6;k++)if(L.mipmaps&&L.mipmaps.length>0)for(let X=0;X<L.mipmaps.length;X++)fe(ne.__webglFramebuffer[k][X],z,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,X);else fe(ne.__webglFramebuffer[k],z,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);x(L)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(H){for(let k=0,X=te.length;k<X;k++){let U=te[k],O=i.get(U),V=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(V=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,O.__webglTexture),ce(V,U),fe(ne.__webglFramebuffer,z,U,n.COLOR_ATTACHMENT0+k,V,0),x(U)&&f(V)}t.unbindTexture()}else{let k=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(k=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,W.__webglTexture),ce(k,L),L.mipmaps&&L.mipmaps.length>0)for(let X=0;X<L.mipmaps.length;X++)fe(ne.__webglFramebuffer[X],z,L,n.COLOR_ATTACHMENT0,k,X);else fe(ne.__webglFramebuffer,z,L,n.COLOR_ATTACHMENT0,k,0);x(L)&&f(k),t.unbindTexture()}z.depthBuffer&&Ie(z)}function le(z){let L=z.textures;for(let ne=0,W=L.length;ne<W;ne++){let te=L[ne];if(x(te)){let C=S(z),H=i.get(te).__webglTexture;t.bindTexture(C,H),f(C),t.unbindTexture()}}}let be=[],j=[];function re(z){if(z.samples>0){if(xe(z)===!1){let L=z.textures,ne=z.width,W=z.height,te=n.COLOR_BUFFER_BIT,C=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=i.get(z),k=L.length>1;if(k)for(let U=0;U<L.length;U++)t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+U,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+U,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer);let X=z.texture.mipmaps;X&&X.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let U=0;U<L.length;U++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),k){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,H.__webglColorRenderbuffer[U]);let O=i.get(L[U]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,ne,W,0,0,ne,W,te,n.NEAREST),a===!0&&(be.length=0,j.length=0,be.push(n.COLOR_ATTACHMENT0+U),z.depthBuffer&&z.resolveDepthBuffer===!1&&(be.push(C),j.push(C),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,j)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let U=0;U<L.length;U++){t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+U,n.RENDERBUFFER,H.__webglColorRenderbuffer[U]);let O=i.get(L[U]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+U,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&a){let L=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Te(z){return Math.min(r.maxSamples,z.samples)}function xe(z){let L=i.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function _e(z){let L=o.render.frame;u.get(z)!==L&&(u.set(z,L),z.update())}function ze(z,L){let ne=z.colorSpace,W=z.format,te=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ne!==po&&ne!==hr&&(bt.getTransfer(ne)===Lt?(W!==ai||te!==lr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),L}function Xe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=J,this.rebindTextures=Se,this.setupRenderTarget=I,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=xe}function xS(n,e){function t(i,r=hr){let s,o=bt.getTransfer(r);if(i===lr)return n.UNSIGNED_BYTE;if(i===Ph)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dp)return n.BYTE;if(i===pp)return n.SHORT;if(i===Ua)return n.UNSIGNED_SHORT;if(i===Rh)return n.INT;if(i===Ir)return n.UNSIGNED_INT;if(i===ur)return n.FLOAT;if(i===ka)return n.HALF_FLOAT;if(i===xp)return n.ALPHA;if(i===vp)return n.RGB;if(i===ai)return n.RGBA;if(i===ya)return n.DEPTH_COMPONENT;if(i===Na)return n.DEPTH_STENCIL;if(i===Dh)return n.RED;if(i===Lh)return n.RED_INTEGER;if(i===yp)return n.RG;if(i===Uh)return n.RG_INTEGER;if(i===kh)return n.RGBA_INTEGER;if(i===ml||i===gl||i===xl||i===vl)if(o===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ml)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ml)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fh||i===Nh||i===Oh||i===Bh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Fh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zh||i===Vh||i===Gh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zh||i===Vh)return o===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gh)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hh||i===Wh||i===Xh||i===qh||i===Yh||i===$h||i===Zh||i===Jh||i===Kh||i===jh||i===Qh||i===ef||i===tf||i===nf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hh)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xh)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qh)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yh)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$h)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zh)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jh)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ef)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rf||i===sf||i===of)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===rf)return o===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===of)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===af||i===cf||i===lf||i===uf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===af)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yS=`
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

}`,zp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new rl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ct({vertexShader:vS,fragmentShader:yS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vp=class extends jr{constructor(e,t){super();let i=this,r=null,s=1,o=null,c="local-floor",a=1,l=null,u=null,h=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",x=new zp,f={},S=t.getContextAttributes(),T=null,m=null,v=[],_=[],A=new Oe,w=null,M=new kn;M.viewport=new Dt;let b=new kn;b.viewport=new Dt;let R=[M,b],D=new vh,E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=v[Z];return $===void 0&&($=new Ta,v[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=v[Z];return $===void 0&&($=new Ta,v[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=v[Z];return $===void 0&&($=new Ta,v[Z]=$),$.getHandSpace()};function N(Z){let $=_.indexOf(Z.inputSource);if($===-1)return;let fe=v[$];fe!==void 0&&(fe.update(Z.inputSource,Z.frame,l||o),fe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<v.length;Z++){let $=_[Z];$!==null&&(_[Z]=null,v[Z].disconnect($))}E=null,P=null,x.reset();for(let Z in f)delete f[Z];e.setRenderTarget(T),p=null,d=null,h=null,r=null,m=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){c=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ye=null,oe=null;S.depth&&(oe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?Na:ya,ye=S.stencil?Fa:Ir);let Ie={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ie),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new Oi(d.textureWidth,d.textureHeight,{format:ai,type:lr,depthTexture:new mo(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new Oi(p.framebufferWidth,p.framebufferHeight,{format:ai,type:lr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await r.requestReferenceSpace(c),Me.setContext(r),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(Z){for(let $=0;$<Z.removed.length;$++){let fe=Z.removed[$],ye=_.indexOf(fe);ye>=0&&(_[ye]=null,v[ye].disconnect(fe))}for(let $=0;$<Z.added.length;$++){let fe=Z.added[$],ye=_.indexOf(fe);if(ye===-1){for(let Ie=0;Ie<v.length;Ie++)if(Ie>=_.length){_.push(fe),ye=Ie;break}else if(_[Ie]===null){_[Ie]=fe,ye=Ie;break}if(ye===-1)break}let oe=v[ye];oe&&oe.connect(fe)}}let J=new q,ge=new q;function se(Z,$,fe){J.setFromMatrixPosition($.matrixWorld),ge.setFromMatrixPosition(fe.matrixWorld);let ye=J.distanceTo(ge),oe=$.projectionMatrix.elements,Ie=fe.projectionMatrix.elements,Se=oe[14]/(oe[10]-1),I=oe[14]/(oe[10]+1),le=(oe[9]+1)/oe[5],be=(oe[9]-1)/oe[5],j=(oe[8]-1)/oe[0],re=(Ie[8]+1)/Ie[0],Te=Se*j,xe=Se*re,_e=ye/(-j+re),ze=_e*-j;if($.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ze),Z.translateZ(_e),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),oe[10]===-1)Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Xe=Se+_e,z=I+_e,L=Te-ze,ne=xe+(ye-ze),W=le*I/z*Xe,te=be*I/z*Xe;Z.projectionMatrix.makePerspective(L,ne,W,te,Xe,z),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ve(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let $=Z.near,fe=Z.far;x.texture!==null&&(x.depthNear>0&&($=x.depthNear),x.depthFar>0&&(fe=x.depthFar)),D.near=b.near=M.near=$,D.far=b.far=M.far=fe,(E!==D.near||P!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),E=D.near,P=D.far),D.layers.mask=Z.layers.mask|6,M.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let ye=Z.parent,oe=D.cameras;ve(D,ye);for(let Ie=0;Ie<oe.length;Ie++)ve(oe[Ie],ye);oe.length===2?se(D,M,b):D.projectionMatrix.copy(M.projectionMatrix),ce(Z,D,ye)};function ce(Z,$,fe){fe===null?Z.matrix.copy($.matrixWorld):(Z.matrix.copy(fe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply($.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Wu*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return a},this.setFoveation=function(Z){a=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(D)},this.getCameraTexture=function(Z){return f[Z]};let ee=null;function we(Z,$){if(u=$.getViewerPose(l||o),g=$,u!==null){let fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let ye=!1;fe.length!==D.cameras.length&&(D.cameras.length=0,ye=!0);for(let I=0;I<fe.length;I++){let le=fe[I],be=null;if(p!==null)be=p.getViewport(le);else{let re=h.getViewSubImage(d,le);be=re.viewport,I===0&&(e.setRenderTargetTextures(m,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(m))}let j=R[I];j===void 0&&(j=new kn,j.layers.enable(I),j.viewport=new Dt,R[I]=j),j.matrix.fromArray(le.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(le.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(be.x,be.y,be.width,be.height),I===0&&(D.matrix.copy(j.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ye===!0&&D.cameras.push(j)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let I=h.getDepthInformation(fe[0]);I&&I.isValid&&I.texture&&x.init(I,r.renderState)}if(oe&&oe.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let I=0;I<fe.length;I++){let le=fe[I].camera;if(le){let be=f[le];be||(be=new rl,f[le]=be);let j=h.getCameraImage(le);be.sourceTexture=j}}}}for(let fe=0;fe<v.length;fe++){let ye=_[fe],oe=v[fe];ye!==null&&oe!==void 0&&oe.update(ye,$,l||o)}ee&&ee(Z,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let Me=new Gg;Me.setAnimationLoop(we),this.setAnimationLoop=function(Z){ee=Z},this.dispose=function(){}}},To=new Xn,_S=new pt;function bS(n,e){function t(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function i(x,f){f.color.getRGB(x.fogColor.value,Mp(n)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function r(x,f,S,T,m){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(x,f):f.isMeshToonMaterial?(s(x,f),h(x,f)):f.isMeshPhongMaterial?(s(x,f),u(x,f)):f.isMeshStandardMaterial?(s(x,f),d(x,f),f.isMeshPhysicalMaterial&&p(x,f,m)):f.isMeshMatcapMaterial?(s(x,f),g(x,f)):f.isMeshDepthMaterial?s(x,f):f.isMeshDistanceMaterial?(s(x,f),y(x,f)):f.isMeshNormalMaterial?s(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&c(x,f)):f.isPointsMaterial?a(x,f,S,T):f.isSpriteMaterial?l(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,t(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===Fn&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,t(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===Fn&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,t(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,t(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let S=e.get(f),T=S.envMap,m=S.envMapRotation;T&&(x.envMap.value=T,To.copy(m),To.x*=-1,To.y*=-1,To.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(To.y*=-1,To.z*=-1),x.envMapRotation.value.setFromMatrix4(_S.makeRotationFromEuler(To)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform))}function c(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function a(x,f,S,T){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*S,x.scale.value=T*.5,f.map&&(x.map.value=f.map,t(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function l(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function u(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function h(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function d(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function p(x,f,S){x.ior.value=f.ior,f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fn&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,f){f.matcap&&(x.matcap.value=f.matcap)}function y(x,f){let S=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function SS(n,e,t,i){let r={},s={},o=[],c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(S,T){let m=T.program;i.uniformBlockBinding(S,m)}function l(S,T){let m=r[S.id];m===void 0&&(g(S),m=u(S),r[S.id]=m,S.addEventListener("dispose",x));let v=T.program;i.updateUBOMapping(S,v);let _=e.render.frame;s[S.id]!==_&&(d(S),s[S.id]=_)}function u(S){let T=h();S.__bindingPointIndex=T;let m=n.createBuffer(),v=S.__size,_=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,m),n.bufferData(n.UNIFORM_BUFFER,v,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,m),m}function h(){for(let S=0;S<c;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let T=r[S.id],m=S.uniforms,v=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let _=0,A=m.length;_<A;_++){let w=Array.isArray(m[_])?m[_]:[m[_]];for(let M=0,b=w.length;M<b;M++){let R=w[M];if(p(R,_,M,v)===!0){let D=R.__offset,E=Array.isArray(R.value)?R.value:[R.value],P=0;for(let N=0;N<E.length;N++){let B=E[N],Y=y(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,D+P,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,P),P+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,T,m,v){let _=S.value,A=T+"_"+m;if(v[A]===void 0)return typeof _=="number"||typeof _=="boolean"?v[A]=_:v[A]=_.clone(),!0;{let w=v[A];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return v[A]=_,!0}else if(w.equals(_)===!1)return w.copy(_),!0}return!1}function g(S){let T=S.uniforms,m=0,v=16;for(let A=0,w=T.length;A<w;A++){let M=Array.isArray(T[A])?T[A]:[T[A]];for(let b=0,R=M.length;b<R;b++){let D=M[b],E=Array.isArray(D.value)?D.value:[D.value];for(let P=0,N=E.length;P<N;P++){let B=E[P],Y=y(B),J=m%v,ge=J%Y.boundary,se=J+ge;m+=ge,se!==0&&v-se<Y.storage&&(m+=v-se),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=m,m+=Y.storage}}}let _=m%v;return _>0&&(m+=v-_),S.__size=m,S.__cache={},this}function y(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function x(S){let T=S.target;T.removeEventListener("dispose",x);let m=o.indexOf(T.__bindingPointIndex);o.splice(m,1),n.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function f(){for(let S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:a,update:l,dispose:f}}var gf=class{constructor(e={}){let{canvas:t=dg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),x=null,f=null,S=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,v=!1;this._outputColorSpace=At;let _=0,A=0,w=null,M=-1,b=null,R=new Dt,D=new Dt,E=null,P=new Ye(0),N=0,B=t.width,Y=t.height,J=1,ge=null,se=null,ve=new Dt(0,0,B,Y),ce=new Dt(0,0,B,Y),ee=!1,we=new Ca,Me=!1,Z=!1,$=new pt,fe=new q,ye=new Dt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Se(){return w===null?J:1}let I=i;function le(F,ae){return t.getContext(F,ae)}try{let F={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),I===null){let ae="webgl2";if(I=le(ae,F),I===null)throw le(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let be,j,re,Te,xe,_e,ze,Xe,z,L,ne,W,te,C,H,k,X,U,O,V,K,me,Q,de;function G(){be=new zb(I),be.init(),me=new xS(I,be),j=new Lb(I,be,e,me),re=new mS(I,be),j.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),Te=new Hb(I),xe=new nS,_e=new gS(I,be,re,xe,j,me,Te),ze=new kb(m),Xe=new Bb(m),z=new Zv(I),Q=new Ib(I,z),L=new Vb(I,z,Te,Q),ne=new Xb(I,L,z,Te),O=new Wb(I,j,_e),k=new Ub(xe),W=new tS(m,ze,Xe,be,j,Q,k),te=new bS(m,xe),C=new rS,H=new uS(be),U=new Pb(m,ze,Xe,re,ne,p,a),X=new dS(m,ne,j),de=new SS(I,Te,j,re),V=new Db(I,be,Te),K=new Gb(I,be,Te),Te.programs=W.programs,m.capabilities=j,m.extensions=be,m.properties=xe,m.renderLists=C,m.shadowMap=X,m.state=re,m.info=Te}G();let he=new Vp(m,I);this.xr=he,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let F=be.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=be.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(F){F!==void 0&&(J=F,this.setSize(B,Y,!1))},this.getSize=function(F){return F.set(B,Y)},this.setSize=function(F,ae,Ae=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=F,Y=ae,t.width=Math.floor(F*J),t.height=Math.floor(ae*J),Ae===!0&&(t.style.width=F+"px",t.style.height=ae+"px"),this.setViewport(0,0,F,ae)},this.getDrawingBufferSize=function(F){return F.set(B*J,Y*J).floor()},this.setDrawingBufferSize=function(F,ae,Ae){B=F,Y=ae,J=Ae,t.width=Math.floor(F*Ae),t.height=Math.floor(ae*Ae),this.setViewport(0,0,F,ae)},this.getCurrentViewport=function(F){return F.copy(R)},this.getViewport=function(F){return F.copy(ve)},this.setViewport=function(F,ae,Ae,Ee){F.isVector4?ve.set(F.x,F.y,F.z,F.w):ve.set(F,ae,Ae,Ee),re.viewport(R.copy(ve).multiplyScalar(J).round())},this.getScissor=function(F){return F.copy(ce)},this.setScissor=function(F,ae,Ae,Ee){F.isVector4?ce.set(F.x,F.y,F.z,F.w):ce.set(F,ae,Ae,Ee),re.scissor(D.copy(ce).multiplyScalar(J).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(F){re.setScissorTest(ee=F)},this.setOpaqueSort=function(F){ge=F},this.setTransparentSort=function(F){se=F},this.getClearColor=function(F){return F.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(F=!0,ae=!0,Ae=!0){let Ee=0;if(F){let ue=!1;if(w!==null){let Fe=w.texture.format;ue=Fe===kh||Fe===Uh||Fe===Lh}if(ue){let Fe=w.texture.type,Ve=Fe===lr||Fe===Ir||Fe===Ua||Fe===Fa||Fe===Ph||Fe===Ih,qe=U.getClearColor(),He=U.getClearAlpha(),tt=qe.r,nt=qe.g,Je=qe.b;Ve?(g[0]=tt,g[1]=nt,g[2]=Je,g[3]=He,I.clearBufferuiv(I.COLOR,0,g)):(y[0]=tt,y[1]=nt,y[2]=Je,y[3]=He,I.clearBufferiv(I.COLOR,0,y))}else Ee|=I.COLOR_BUFFER_BIT}ae&&(Ee|=I.DEPTH_BUFFER_BIT),Ae&&(Ee|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),U.dispose(),C.dispose(),H.dispose(),xe.dispose(),ze.dispose(),Xe.dispose(),ne.dispose(),Q.dispose(),de.dispose(),W.dispose(),he.dispose(),he.removeEventListener("sessionstart",Yt),he.removeEventListener("sessionend",ei),Ln.stop()};function ie(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let F=Te.autoReset,ae=X.enabled,Ae=X.autoUpdate,Ee=X.needsUpdate,ue=X.type;G(),Te.autoReset=F,X.enabled=ae,X.autoUpdate=Ae,X.needsUpdate=Ee,X.type=ue}function Ce(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function pe(F){let ae=F.target;ae.removeEventListener("dispose",pe),Le(ae)}function Le(F){Ge(F),xe.remove(F)}function Ge(F){let ae=xe.get(F).programs;ae!==void 0&&(ae.forEach(function(Ae){W.releaseProgram(Ae)}),F.isShaderMaterial&&W.releaseShaderCache(F))}this.renderBufferDirect=function(F,ae,Ae,Ee,ue,Fe){ae===null&&(ae=oe);let Ve=ue.isMesh&&ue.matrixWorld.determinant()<0,qe=js(F,ae,Ae,Ee,ue);re.setMaterial(Ee,Ve);let He=Ae.index,tt=1;if(Ee.wireframe===!0){if(He=L.getWireframeAttribute(Ae),He===void 0)return;tt=2}let nt=Ae.drawRange,Je=Ae.attributes.position,ft=nt.start*tt,Ft=(nt.start+nt.count)*tt;Fe!==null&&(ft=Math.max(ft,Fe.start*tt),Ft=Math.min(Ft,(Fe.start+Fe.count)*tt)),He!==null?(ft=Math.max(ft,0),Ft=Math.min(Ft,He.count)):Je!=null&&(ft=Math.max(ft,0),Ft=Math.min(Ft,Je.count));let Qt=Ft-ft;if(Qt<0||Qt===1/0)return;Q.setup(ue,Ee,qe,Ae,He);let Xt,zt=V;if(He!==null&&(Xt=z.get(He),zt=K,zt.setIndex(Xt)),ue.isMesh)Ee.wireframe===!0?(re.setLineWidth(Ee.wireframeLinewidth*Se()),zt.setMode(I.LINES)):zt.setMode(I.TRIANGLES);else if(ue.isLine){let Qe=Ee.linewidth;Qe===void 0&&(Qe=1),re.setLineWidth(Qe*Se()),ue.isLineSegments?zt.setMode(I.LINES):ue.isLineLoop?zt.setMode(I.LINE_LOOP):zt.setMode(I.LINE_STRIP)}else ue.isPoints?zt.setMode(I.POINTS):ue.isSprite&&zt.setMode(I.TRIANGLES);if(ue.isBatchedMesh)if(ue._multiDrawInstances!==null)ba("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),zt.renderMultiDrawInstances(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount,ue._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))zt.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let Qe=ue._multiDrawStarts,Kt=ue._multiDrawCounts,St=ue._multiDrawCount,Si=He?z.get(He).bytesPerElement:1,$o=xe.get(Ee).currentProgram.getUniforms();for(let Mi=0;Mi<St;Mi++)$o.setValue(I,"_gl_DrawID",Mi),zt.render(Qe[Mi]/Si,Kt[Mi])}else if(ue.isInstancedMesh)zt.renderInstances(ft,Qt,ue.count);else if(Ae.isInstancedBufferGeometry){let Qe=Ae._maxInstanceCount!==void 0?Ae._maxInstanceCount:1/0,Kt=Math.min(Ae.instanceCount,Qe);zt.renderInstances(ft,Qt,Kt)}else zt.render(ft,Qt)};function xt(F,ae,Ae){F.transparent===!0&&F.side===Mt&&F.forceSinglePass===!1?(F.side=Fn,F.needsUpdate=!0,Wr(F,ae,Ae),F.side=ar,F.needsUpdate=!0,Wr(F,ae,Ae),F.side=Mt):Wr(F,ae,Ae)}this.compile=function(F,ae,Ae=null){Ae===null&&(Ae=F),f=H.get(Ae),f.init(ae),T.push(f),Ae.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ae.layers)&&(f.pushLight(ue),ue.castShadow&&f.pushShadow(ue))}),F!==Ae&&F.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ae.layers)&&(f.pushLight(ue),ue.castShadow&&f.pushShadow(ue))}),f.setupLights();let Ee=new Set;return F.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let Fe=ue.material;if(Fe)if(Array.isArray(Fe))for(let Ve=0;Ve<Fe.length;Ve++){let qe=Fe[Ve];xt(qe,Ae,ue),Ee.add(qe)}else xt(Fe,Ae,ue),Ee.add(Fe)}),f=T.pop(),Ee},this.compileAsync=function(F,ae,Ae=null){let Ee=this.compile(F,ae,Ae);return new Promise(ue=>{function Fe(){if(Ee.forEach(function(Ve){xe.get(Ve).currentProgram.isReady()&&Ee.delete(Ve)}),Ee.size===0){ue(F);return}setTimeout(Fe,10)}be.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let vt=null;function kt(F){vt&&vt(F)}function Yt(){Ln.stop()}function ei(){Ln.start()}let Ln=new Gg;Ln.setAnimationLoop(kt),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(F){vt=F,he.setAnimationLoop(F),F===null?Ln.stop():Ln.start()},he.addEventListener("sessionstart",Yt),he.addEventListener("sessionend",ei),this.render=function(F,ae){if(ae!==void 0&&ae.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(ae),ae=he.getCamera()),F.isScene===!0&&F.onBeforeRender(m,F,ae,w),f=H.get(F,T.length),f.init(ae),T.push(f),$.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),we.setFromProjectionMatrix($,or,ae.reversedDepth),Z=this.localClippingEnabled,Me=k.init(this.clippingPlanes,Z),x=C.get(F,S.length),x.init(),S.push(x),he.enabled===!0&&he.isPresenting===!0){let Fe=m.xr.getDepthSensingMesh();Fe!==null&&Js(Fe,ae,-1/0,m.sortObjects)}Js(F,ae,0,m.sortObjects),x.finish(),m.sortObjects===!0&&x.sort(ge,se),Ie=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ie&&U.addToRenderList(x,F),this.info.render.frame++,Me===!0&&k.beginShadows();let Ae=f.state.shadowsArray;X.render(Ae,F,ae),Me===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ee=x.opaque,ue=x.transmissive;if(f.setupLights(),ae.isArrayCamera){let Fe=ae.cameras;if(ue.length>0)for(let Ve=0,qe=Fe.length;Ve<qe;Ve++){let He=Fe[Ve];Ql(Ee,ue,F,He)}Ie&&U.render(F);for(let Ve=0,qe=Fe.length;Ve<qe;Ve++){let He=Fe[Ve];wc(x,F,He,He.viewport)}}else ue.length>0&&Ql(Ee,ue,F,ae),Ie&&U.render(F),wc(x,F,ae);w!==null&&A===0&&(_e.updateMultisampleRenderTarget(w),_e.updateRenderTargetMipmap(w)),F.isScene===!0&&F.onAfterRender(m,F,ae),Q.resetDefaultState(),M=-1,b=null,T.pop(),T.length>0?(f=T[T.length-1],Me===!0&&k.setGlobalState(m.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Js(F,ae,Ae,Ee){if(F.visible===!1)return;if(F.layers.test(ae.layers)){if(F.isGroup)Ae=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ae);else if(F.isLight)f.pushLight(F),F.castShadow&&f.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||we.intersectsSprite(F)){Ee&&ye.setFromMatrixPosition(F.matrixWorld).applyMatrix4($);let Ve=ne.update(F),qe=F.material;qe.visible&&x.push(F,Ve,qe,Ae,ye.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||we.intersectsObject(F))){let Ve=ne.update(F),qe=F.material;if(Ee&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ye.copy(F.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ye.copy(Ve.boundingSphere.center)),ye.applyMatrix4(F.matrixWorld).applyMatrix4($)),Array.isArray(qe)){let He=Ve.groups;for(let tt=0,nt=He.length;tt<nt;tt++){let Je=He[tt],ft=qe[Je.materialIndex];ft&&ft.visible&&x.push(F,Ve,ft,Ae,ye.z,Je)}}else qe.visible&&x.push(F,Ve,qe,Ae,ye.z,null)}}let Fe=F.children;for(let Ve=0,qe=Fe.length;Ve<qe;Ve++)Js(Fe[Ve],ae,Ae,Ee)}function wc(F,ae,Ae,Ee){let ue=F.opaque,Fe=F.transmissive,Ve=F.transparent;f.setupLightsView(Ae),Me===!0&&k.setGlobalState(m.clippingPlanes,Ae),Ee&&re.viewport(R.copy(Ee)),ue.length>0&&ps(ue,ae,Ae),Fe.length>0&&ps(Fe,ae,Ae),Ve.length>0&&ps(Ve,ae,Ae),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Ql(F,ae,Ae,Ee){if((Ae.isScene===!0?Ae.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Ee.id]===void 0&&(f.state.transmissionRenderTarget[Ee.id]=new Oi(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?ka:lr,minFilter:Nn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let Fe=f.state.transmissionRenderTarget[Ee.id],Ve=Ee.viewport||R;Fe.setSize(Ve.z*m.transmissionResolutionScale,Ve.w*m.transmissionResolutionScale);let qe=m.getRenderTarget(),He=m.getActiveCubeFace(),tt=m.getActiveMipmapLevel();m.setRenderTarget(Fe),m.getClearColor(P),N=m.getClearAlpha(),N<1&&m.setClearColor(16777215,.5),m.clear(),Ie&&U.render(Ae);let nt=m.toneMapping;m.toneMapping=ts;let Je=Ee.viewport;if(Ee.viewport!==void 0&&(Ee.viewport=void 0),f.setupLightsView(Ee),Me===!0&&k.setGlobalState(m.clippingPlanes,Ee),ps(F,Ae,Ee),_e.updateMultisampleRenderTarget(Fe),_e.updateRenderTargetMipmap(Fe),be.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Ft=0,Qt=ae.length;Ft<Qt;Ft++){let Xt=ae[Ft],zt=Xt.object,Qe=Xt.geometry,Kt=Xt.material,St=Xt.group;if(Kt.side===Mt&&zt.layers.test(Ee.layers)){let Si=Kt.side;Kt.side=Fn,Kt.needsUpdate=!0,Ac(zt,Ae,Ee,Qe,Kt,St),Kt.side=Si,Kt.needsUpdate=!0,ft=!0}}ft===!0&&(_e.updateMultisampleRenderTarget(Fe),_e.updateRenderTargetMipmap(Fe))}m.setRenderTarget(qe,He,tt),m.setClearColor(P,N),Je!==void 0&&(Ee.viewport=Je),m.toneMapping=nt}function ps(F,ae,Ae){let Ee=ae.isScene===!0?ae.overrideMaterial:null;for(let ue=0,Fe=F.length;ue<Fe;ue++){let Ve=F[ue],qe=Ve.object,He=Ve.geometry,tt=Ve.group,nt=Ve.material;nt.allowOverride===!0&&Ee!==null&&(nt=Ee),qe.layers.test(Ae.layers)&&Ac(qe,ae,Ae,He,nt,tt)}}function Ac(F,ae,Ae,Ee,ue,Fe){F.onBeforeRender(m,ae,Ae,Ee,ue,Fe),F.modelViewMatrix.multiplyMatrices(Ae.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ue.onBeforeRender(m,ae,Ae,Ee,F,Fe),ue.transparent===!0&&ue.side===Mt&&ue.forceSinglePass===!1?(ue.side=Fn,ue.needsUpdate=!0,m.renderBufferDirect(Ae,ae,Ee,ue,F,Fe),ue.side=ar,ue.needsUpdate=!0,m.renderBufferDirect(Ae,ae,Ee,ue,F,Fe),ue.side=Mt):m.renderBufferDirect(Ae,ae,Ee,ue,F,Fe),F.onAfterRender(m,ae,Ae,Ee,ue,Fe)}function Wr(F,ae,Ae){ae.isScene!==!0&&(ae=oe);let Ee=xe.get(F),ue=f.state.lights,Fe=f.state.shadowsArray,Ve=ue.state.version,qe=W.getParameters(F,ue.state,Fe,ae,Ae),He=W.getProgramCacheKey(qe),tt=Ee.programs;Ee.environment=F.isMeshStandardMaterial?ae.environment:null,Ee.fog=ae.fog,Ee.envMap=(F.isMeshStandardMaterial?Xe:ze).get(F.envMap||Ee.environment),Ee.envMapRotation=Ee.environment!==null&&F.envMap===null?ae.environmentRotation:F.envMapRotation,tt===void 0&&(F.addEventListener("dispose",pe),tt=new Map,Ee.programs=tt);let nt=tt.get(He);if(nt!==void 0){if(Ee.currentProgram===nt&&Ee.lightsStateVersion===Ve)return ms(F,qe),nt}else qe.uniforms=W.getUniforms(F),F.onBeforeCompile(qe,m),nt=W.acquireProgram(qe,He),tt.set(He,nt),Ee.uniforms=qe.uniforms;let Je=Ee.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Je.clippingPlanes=k.uniform),ms(F,qe),Ee.needsLights=C2(F),Ee.lightsStateVersion=Ve,Ee.needsLights&&(Je.ambientLightColor.value=ue.state.ambient,Je.lightProbe.value=ue.state.probe,Je.directionalLights.value=ue.state.directional,Je.directionalLightShadows.value=ue.state.directionalShadow,Je.spotLights.value=ue.state.spot,Je.spotLightShadows.value=ue.state.spotShadow,Je.rectAreaLights.value=ue.state.rectArea,Je.ltc_1.value=ue.state.rectAreaLTC1,Je.ltc_2.value=ue.state.rectAreaLTC2,Je.pointLights.value=ue.state.point,Je.pointLightShadows.value=ue.state.pointShadow,Je.hemisphereLights.value=ue.state.hemi,Je.directionalShadowMap.value=ue.state.directionalShadowMap,Je.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Je.spotShadowMap.value=ue.state.spotShadowMap,Je.spotLightMatrix.value=ue.state.spotLightMatrix,Je.spotLightMap.value=ue.state.spotLightMap,Je.pointShadowMap.value=ue.state.pointShadowMap,Je.pointShadowMatrix.value=ue.state.pointShadowMatrix),Ee.currentProgram=nt,Ee.uniformsList=null,nt}function Ks(F){if(F.uniformsList===null){let ae=F.currentProgram.getUniforms();F.uniformsList=za.seqWithValue(ae.seq,F.uniforms)}return F.uniformsList}function ms(F,ae){let Ae=xe.get(F);Ae.outputColorSpace=ae.outputColorSpace,Ae.batching=ae.batching,Ae.batchingColor=ae.batchingColor,Ae.instancing=ae.instancing,Ae.instancingColor=ae.instancingColor,Ae.instancingMorph=ae.instancingMorph,Ae.skinning=ae.skinning,Ae.morphTargets=ae.morphTargets,Ae.morphNormals=ae.morphNormals,Ae.morphColors=ae.morphColors,Ae.morphTargetsCount=ae.morphTargetsCount,Ae.numClippingPlanes=ae.numClippingPlanes,Ae.numIntersection=ae.numClipIntersection,Ae.vertexAlphas=ae.vertexAlphas,Ae.vertexTangents=ae.vertexTangents,Ae.toneMapping=ae.toneMapping}function js(F,ae,Ae,Ee,ue){ae.isScene!==!0&&(ae=oe),_e.resetTextureUnits();let Fe=ae.fog,Ve=Ee.isMeshStandardMaterial?ae.environment:null,qe=w===null?m.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:po,He=(Ee.isMeshStandardMaterial?Xe:ze).get(Ee.envMap||Ve),tt=Ee.vertexColors===!0&&!!Ae.attributes.color&&Ae.attributes.color.itemSize===4,nt=!!Ae.attributes.tangent&&(!!Ee.normalMap||Ee.anisotropy>0),Je=!!Ae.morphAttributes.position,ft=!!Ae.morphAttributes.normal,Ft=!!Ae.morphAttributes.color,Qt=ts;Ee.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Qt=m.toneMapping);let Xt=Ae.morphAttributes.position||Ae.morphAttributes.normal||Ae.morphAttributes.color,zt=Xt!==void 0?Xt.length:0,Qe=xe.get(Ee),Kt=f.state.lights;if(Me===!0&&(Z===!0||F!==b)){let ti=F===b&&Ee.id===M;k.setState(Ee,F,ti)}let St=!1;Ee.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Kt.state.version||Qe.outputColorSpace!==qe||ue.isBatchedMesh&&Qe.batching===!1||!ue.isBatchedMesh&&Qe.batching===!0||ue.isBatchedMesh&&Qe.batchingColor===!0&&ue.colorTexture===null||ue.isBatchedMesh&&Qe.batchingColor===!1&&ue.colorTexture!==null||ue.isInstancedMesh&&Qe.instancing===!1||!ue.isInstancedMesh&&Qe.instancing===!0||ue.isSkinnedMesh&&Qe.skinning===!1||!ue.isSkinnedMesh&&Qe.skinning===!0||ue.isInstancedMesh&&Qe.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&Qe.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&Qe.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&Qe.instancingMorph===!1&&ue.morphTexture!==null||Qe.envMap!==He||Ee.fog===!0&&Qe.fog!==Fe||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==k.numPlanes||Qe.numIntersection!==k.numIntersection)||Qe.vertexAlphas!==tt||Qe.vertexTangents!==nt||Qe.morphTargets!==Je||Qe.morphNormals!==ft||Qe.morphColors!==Ft||Qe.toneMapping!==Qt||Qe.morphTargetsCount!==zt)&&(St=!0):(St=!0,Qe.__version=Ee.version);let Si=Qe.currentProgram;St===!0&&(Si=Wr(Ee,ae,ue));let $o=!1,Mi=!1,Ec=!1,jt=Si.getUniforms(),Li=Qe.uniforms;if(re.useProgram(Si.program)&&($o=!0,Mi=!0,Ec=!0),Ee.id!==M&&(M=Ee.id,Mi=!0),$o||b!==F){re.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),jt.setValue(I,"projectionMatrix",F.projectionMatrix),jt.setValue(I,"viewMatrix",F.matrixWorldInverse);let di=jt.map.cameraPosition;di!==void 0&&di.setValue(I,fe.setFromMatrixPosition(F.matrixWorld)),j.logarithmicDepthBuffer&&jt.setValue(I,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(Ee.isMeshPhongMaterial||Ee.isMeshToonMaterial||Ee.isMeshLambertMaterial||Ee.isMeshBasicMaterial||Ee.isMeshStandardMaterial||Ee.isShaderMaterial)&&jt.setValue(I,"isOrthographic",F.isOrthographicCamera===!0),b!==F&&(b=F,Mi=!0,Ec=!0)}if(ue.isSkinnedMesh){jt.setOptional(I,ue,"bindMatrix"),jt.setOptional(I,ue,"bindMatrixInverse");let ti=ue.skeleton;ti&&(ti.boneTexture===null&&ti.computeBoneTexture(),jt.setValue(I,"boneTexture",ti.boneTexture,_e))}ue.isBatchedMesh&&(jt.setOptional(I,ue,"batchingTexture"),jt.setValue(I,"batchingTexture",ue._matricesTexture,_e),jt.setOptional(I,ue,"batchingIdTexture"),jt.setValue(I,"batchingIdTexture",ue._indirectTexture,_e),jt.setOptional(I,ue,"batchingColorTexture"),ue._colorsTexture!==null&&jt.setValue(I,"batchingColorTexture",ue._colorsTexture,_e));let Ui=Ae.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&O.update(ue,Ae,Si),(Mi||Qe.receiveShadow!==ue.receiveShadow)&&(Qe.receiveShadow=ue.receiveShadow,jt.setValue(I,"receiveShadow",ue.receiveShadow)),Ee.isMeshGouraudMaterial&&Ee.envMap!==null&&(Li.envMap.value=He,Li.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),Ee.isMeshStandardMaterial&&Ee.envMap===null&&ae.environment!==null&&(Li.envMapIntensity.value=ae.environmentIntensity),Mi&&(jt.setValue(I,"toneMappingExposure",m.toneMappingExposure),Qe.needsLights&&eu(Li,Ec),Fe&&Ee.fog===!0&&te.refreshFogUniforms(Li,Fe),te.refreshMaterialUniforms(Li,Ee,J,Y,f.state.transmissionRenderTarget[F.id]),za.upload(I,Ks(Qe),Li,_e)),Ee.isShaderMaterial&&Ee.uniformsNeedUpdate===!0&&(za.upload(I,Ks(Qe),Li,_e),Ee.uniformsNeedUpdate=!1),Ee.isSpriteMaterial&&jt.setValue(I,"center",ue.center),jt.setValue(I,"modelViewMatrix",ue.modelViewMatrix),jt.setValue(I,"normalMatrix",ue.normalMatrix),jt.setValue(I,"modelMatrix",ue.matrixWorld),Ee.isShaderMaterial||Ee.isRawShaderMaterial){let ti=Ee.uniformsGroups;for(let di=0,dd=ti.length;di<dd;di++){let Qs=ti[di];de.update(Qs,Si),de.bind(Qs,Si)}}return Si}function eu(F,ae){F.ambientLightColor.needsUpdate=ae,F.lightProbe.needsUpdate=ae,F.directionalLights.needsUpdate=ae,F.directionalLightShadows.needsUpdate=ae,F.pointLights.needsUpdate=ae,F.pointLightShadows.needsUpdate=ae,F.spotLights.needsUpdate=ae,F.spotLightShadows.needsUpdate=ae,F.rectAreaLights.needsUpdate=ae,F.hemisphereLights.needsUpdate=ae}function C2(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(F,ae,Ae){let Ee=xe.get(F);Ee.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,Ee.__autoAllocateDepthBuffer===!1&&(Ee.__useRenderToTexture=!1),xe.get(F.texture).__webglTexture=ae,xe.get(F.depthTexture).__webglTexture=Ee.__autoAllocateDepthBuffer?void 0:Ae,Ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,ae){let Ae=xe.get(F);Ae.__webglFramebuffer=ae,Ae.__useDefaultFramebuffer=ae===void 0};let R2=I.createFramebuffer();this.setRenderTarget=function(F,ae=0,Ae=0){w=F,_=ae,A=Ae;let Ee=!0,ue=null,Fe=!1,Ve=!1;if(F){let He=xe.get(F);if(He.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(I.FRAMEBUFFER,null),Ee=!1;else if(He.__webglFramebuffer===void 0)_e.setupRenderTarget(F);else if(He.__hasExternalTextures)_e.rebindTextures(F,xe.get(F.texture).__webglTexture,xe.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Je=F.depthTexture;if(He.__boundDepthTexture!==Je){if(Je!==null&&xe.has(Je)&&(F.width!==Je.image.width||F.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(F)}}let tt=F.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ve=!0);let nt=xe.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(nt[ae])?ue=nt[ae][Ae]:ue=nt[ae],Fe=!0):F.samples>0&&_e.useMultisampledRTT(F)===!1?ue=xe.get(F).__webglMultisampledFramebuffer:Array.isArray(nt)?ue=nt[Ae]:ue=nt,R.copy(F.viewport),D.copy(F.scissor),E=F.scissorTest}else R.copy(ve).multiplyScalar(J).floor(),D.copy(ce).multiplyScalar(J).floor(),E=ee;if(Ae!==0&&(ue=R2),re.bindFramebuffer(I.FRAMEBUFFER,ue)&&Ee&&re.drawBuffers(F,ue),re.viewport(R),re.scissor(D),re.setScissorTest(E),Fe){let He=xe.get(F.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+ae,He.__webglTexture,Ae)}else if(Ve){let He=ae;for(let tt=0;tt<F.textures.length;tt++){let nt=xe.get(F.textures[tt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+tt,nt.__webglTexture,Ae,He)}}else if(F!==null&&Ae!==0){let He=xe.get(F.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,He.__webglTexture,Ae)}M=-1},this.readRenderTargetPixels=function(F,ae,Ae,Ee,ue,Fe,Ve,qe=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=xe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ve!==void 0&&(He=He[Ve]),He){re.bindFramebuffer(I.FRAMEBUFFER,He);try{let tt=F.textures[qe],nt=tt.format,Je=tt.type;if(!j.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=F.width-Ee&&Ae>=0&&Ae<=F.height-ue&&(F.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+qe),I.readPixels(ae,Ae,Ee,ue,me.convert(nt),me.convert(Je),Fe))}finally{let tt=w!==null?xe.get(w).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(F,ae,Ae,Ee,ue,Fe,Ve,qe=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=xe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ve!==void 0&&(He=He[Ve]),He)if(ae>=0&&ae<=F.width-Ee&&Ae>=0&&Ae<=F.height-ue){re.bindFramebuffer(I.FRAMEBUFFER,He);let tt=F.textures[qe],nt=tt.format,Je=tt.type;if(!j.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ft),I.bufferData(I.PIXEL_PACK_BUFFER,Fe.byteLength,I.STREAM_READ),F.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+qe),I.readPixels(ae,Ae,Ee,ue,me.convert(nt),me.convert(Je),0);let Ft=w!==null?xe.get(w).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,Ft);let Qt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await pg(I,Qt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ft),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Fe),I.deleteBuffer(ft),I.deleteSync(Qt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,ae=null,Ae=0){let Ee=Math.pow(2,-Ae),ue=Math.floor(F.image.width*Ee),Fe=Math.floor(F.image.height*Ee),Ve=ae!==null?ae.x:0,qe=ae!==null?ae.y:0;_e.setTexture2D(F,0),I.copyTexSubImage2D(I.TEXTURE_2D,Ae,0,0,Ve,qe,ue,Fe),re.unbindTexture()};let P2=I.createFramebuffer(),I2=I.createFramebuffer();this.copyTextureToTexture=function(F,ae,Ae=null,Ee=null,ue=0,Fe=null){Fe===null&&(ue!==0?(ba("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=ue,ue=0):Fe=0);let Ve,qe,He,tt,nt,Je,ft,Ft,Qt,Xt=F.isCompressedTexture?F.mipmaps[Fe]:F.image;if(Ae!==null)Ve=Ae.max.x-Ae.min.x,qe=Ae.max.y-Ae.min.y,He=Ae.isBox3?Ae.max.z-Ae.min.z:1,tt=Ae.min.x,nt=Ae.min.y,Je=Ae.isBox3?Ae.min.z:0;else{let Ui=Math.pow(2,-ue);Ve=Math.floor(Xt.width*Ui),qe=Math.floor(Xt.height*Ui),F.isDataArrayTexture?He=Xt.depth:F.isData3DTexture?He=Math.floor(Xt.depth*Ui):He=1,tt=0,nt=0,Je=0}Ee!==null?(ft=Ee.x,Ft=Ee.y,Qt=Ee.z):(ft=0,Ft=0,Qt=0);let zt=me.convert(ae.format),Qe=me.convert(ae.type),Kt;ae.isData3DTexture?(_e.setTexture3D(ae,0),Kt=I.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(_e.setTexture2DArray(ae,0),Kt=I.TEXTURE_2D_ARRAY):(_e.setTexture2D(ae,0),Kt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,ae.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,ae.unpackAlignment);let St=I.getParameter(I.UNPACK_ROW_LENGTH),Si=I.getParameter(I.UNPACK_IMAGE_HEIGHT),$o=I.getParameter(I.UNPACK_SKIP_PIXELS),Mi=I.getParameter(I.UNPACK_SKIP_ROWS),Ec=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Xt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Xt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,tt),I.pixelStorei(I.UNPACK_SKIP_ROWS,nt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Je);let jt=F.isDataArrayTexture||F.isData3DTexture,Li=ae.isDataArrayTexture||ae.isData3DTexture;if(F.isDepthTexture){let Ui=xe.get(F),ti=xe.get(ae),di=xe.get(Ui.__renderTarget),dd=xe.get(ti.__renderTarget);re.bindFramebuffer(I.READ_FRAMEBUFFER,di.__webglFramebuffer),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,dd.__webglFramebuffer);for(let Qs=0;Qs<He;Qs++)jt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(F).__webglTexture,ue,Je+Qs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(ae).__webglTexture,Fe,Qt+Qs)),I.blitFramebuffer(tt,nt,Ve,qe,ft,Ft,Ve,qe,I.DEPTH_BUFFER_BIT,I.NEAREST);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(ue!==0||F.isRenderTargetTexture||xe.has(F)){let Ui=xe.get(F),ti=xe.get(ae);re.bindFramebuffer(I.READ_FRAMEBUFFER,P2),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,I2);for(let di=0;di<He;di++)jt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ui.__webglTexture,ue,Je+di):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ui.__webglTexture,ue),Li?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ti.__webglTexture,Fe,Qt+di):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ti.__webglTexture,Fe),ue!==0?I.blitFramebuffer(tt,nt,Ve,qe,ft,Ft,Ve,qe,I.COLOR_BUFFER_BIT,I.NEAREST):Li?I.copyTexSubImage3D(Kt,Fe,ft,Ft,Qt+di,tt,nt,Ve,qe):I.copyTexSubImage2D(Kt,Fe,ft,Ft,tt,nt,Ve,qe);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Li?F.isDataTexture||F.isData3DTexture?I.texSubImage3D(Kt,Fe,ft,Ft,Qt,Ve,qe,He,zt,Qe,Xt.data):ae.isCompressedArrayTexture?I.compressedTexSubImage3D(Kt,Fe,ft,Ft,Qt,Ve,qe,He,zt,Xt.data):I.texSubImage3D(Kt,Fe,ft,Ft,Qt,Ve,qe,He,zt,Qe,Xt):F.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Fe,ft,Ft,Ve,qe,zt,Qe,Xt.data):F.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Fe,ft,Ft,Xt.width,Xt.height,zt,Xt.data):I.texSubImage2D(I.TEXTURE_2D,Fe,ft,Ft,Ve,qe,zt,Qe,Xt);I.pixelStorei(I.UNPACK_ROW_LENGTH,St),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Si),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$o),I.pixelStorei(I.UNPACK_SKIP_ROWS,Mi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ec),Fe===0&&ae.generateMipmaps&&I.generateMipmap(Kt),re.unbindTexture()},this.initRenderTarget=function(F){xe.get(F).__webglFramebuffer===void 0&&_e.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?_e.setTextureCube(F,0):F.isData3DTexture?_e.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?_e.setTexture2DArray(F,0):_e.setTexture2D(F,0),re.unbindTexture()},this.resetState=function(){_=0,A=0,w=null,re.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Ga;function MS(){if(Ga)return Ga;let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t=794,i=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=i()*1024,o=i()*1024;for(let c=0;c<3;c++){let a=s+i()*55,l=o+i()*47,u=3+i()*4.7,h=e.createRadialGradient(a,l,0,a,l,5*u);h.addColorStop(0,"#ff0000"),h.addColorStop(.18,"#ff0000"),h.addColorStop(.206,"#481100"),h.addColorStop(.238,"#460000"),h.addColorStop(1,"#000"),e.fillStyle=h,e.fillRect(a-u*5,l-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(a,l,u*1.15,1.13,2.97),e.stroke();for(let d=0;d<8;d++){e.strokeStyle="#00a300",e.lineWidth=i()*2+.8,e.beginPath();let p=i()*6.28,g=u+i()*8;e.moveTo(a+g*Math.cos(p),l+g*Math.sin(p)),e.lineTo(a+(g+5)*Math.cos(p),l+(g+3)*Math.sin(p)),e.stroke()}}if(r%2)for(let c=0;c<8;c++){e.strokeStyle="#005e00",e.lineWidth=i()*3+.65,e.beginPath();let a=s+i()*40,l=o+i()*26,u=19+i()*98;e.moveTo(a,l),e.lineTo(a+u*.3,l-7),e.lineTo(a+u,l-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+i()*47,c=r+i()*68;for(let a=0;a<12;a++){let l=a*Math.PI/6,u=5+i()*17;e.beginPath(),e.moveTo(o,c),e.strokeStyle="#0000a7",e.lineWidth=i()+1;for(let h=1;h<6;h++)l+=(i()-.5)*.25,e.lineTo(o+h*u*Math.cos(l),c+h*u*Math.sin(l));e.stroke()}for(let a=0;a<5;a++)e.beginPath(),e.arc(o,c,5+a*6,a*.84,a*.84+1+i()*2),e.stroke()}return Ga=new En(n),Ga.wrapS=Ga.wrapT=si,Ga}var Hp=new WeakMap;function TS(n,e,t){if(Hp.has(n))return Hp.get(n);let i=[n],r=MS();for(let s=1;s<=3;s++){let o=n.clone();o.customProgramCacheKey=()=>n.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(c,a)=>{n.onBeforeCompile(c,a),c.uniforms.scarMap={value:r},c.uniforms.stage={value:s},c.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},i.push(o)}return Hp.set(n,i),i}var Ha;function wS(n){if(Ha)return Ha.clone();let e=n(),t=10985624,i=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,c,a,l,u)=>{let h=new it;h.setAttribute("position",new je([...o,...c,...a,...l],3)),h.setIndex([0,1,2,0,2,3]),h.computeVertexNormals(),e.put(h,u,0,0,0)},s;for(let o=0;o<i.length;o++){let[c,a,l]=i[o],u=[[c,a+.06,l-.021],[c,a+.044,l],[c+(o===4?.042:0),a-.031,l],[c,a-.049,l-.012]];if(s)for(let h=0;h<3;h++)r(s[h],u[h],u[h+1],s[h+1],h===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[c,a,l],[c,a,l+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[c+.082,a+.029,l+.003],[c+.038,a-.027,l+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),Ha=e.finish(new _t({vertexColors:!0,side:Mt,metalness:.51,roughness:.41})),Ha.castShadow=!0,Ha.name="Torn armor",Ha.clone()}function Yg(n,e,t,i,r,s){let o=[];for(let d of n.children)!d.isMesh||d.material.map||o.push({node:d,slots:TS(d.material,d.material===r,d.material===s)});let c=wS(i),[a,l,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];c.position.set(a,l,u),n.add(c),c.visible=!1;let h=0;return function(p,g,y){let x=p<=26?3:p<=53?2:p<=80?1:0;if(x!==h){for(let f=0;f<o.length;f++)o[f].node.material=o[f].slots[x];c.visible=x>=2,h=x}if(c.visible){let f=.037*Math.sin(g*18)+.059*Math.min(1,y/37)*Math.sin(g*33);c.rotation.set(-.16+f,.24+f,x===3?.92+f:.26+f)}}}var _l=new q;function Gi(n,e,t,i,r,s){let o=2*Math.PI*r/4,c=Math.max(s-2*r,0),a=Math.PI/4;_l.copy(e),_l[i]=0,_l.normalize();let l=.5*o/(o+c),u=1-_l.angleTo(n)/a;return Math.sign(_l[t])===1?u*l:c/(o+c)+l+l*(1-u)}var Us=class n extends Tn{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let a=new q,l=new q,u=new q(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,y=new q,x=.5/o;for(let f=0,S=0;f<h.length;f+=3,S+=2)switch(a.fromArray(h,f),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[f+0]=u.x*Math.sign(a.x)+l.x*s,h[f+1]=u.y*Math.sign(a.y)+l.y*s,h[f+2]=u.z*Math.sign(a.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/g)){case 0:y.set(1,0,0),p[S+0]=Gi(y,l,"z","y",s,i),p[S+1]=1-Gi(y,l,"y","z",s,t);break;case 1:y.set(-1,0,0),p[S+0]=1-Gi(y,l,"z","y",s,i),p[S+1]=1-Gi(y,l,"y","z",s,t);break;case 2:y.set(0,1,0),p[S+0]=1-Gi(y,l,"x","z",s,e),p[S+1]=Gi(y,l,"z","x",s,i);break;case 3:y.set(0,-1,0),p[S+0]=1-Gi(y,l,"x","z",s,e),p[S+1]=1-Gi(y,l,"z","x",s,i);break;case 4:y.set(0,0,1),p[S+0]=1-Gi(y,l,"x","y",s,e),p[S+1]=1-Gi(y,l,"y","x",s,t);break;case 5:y.set(0,0,-1),p[S+0]=Gi(y,l,"x","y",s,e),p[S+1]=1-Gi(y,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var On=9015448,ci=4605511,ui=1777704,li=593168,vf=14603185,$g=13997636,Eo=16752147,qa=14825238,{sin:ks,cos:Co,PI:Ya}=Math,Zg=Ya*2,AS=new Et({vertexColors:!0,toneMapped:!1}),yf=(n,e)=>(n.castShadow=!0,n.name=e,n),Xa=(n,e,t,i,r,s,o,c,a=.024)=>n.put(new Us(s,o,c,1,a),e,t,i,r),ht=(n,e,t,i,r,s=0,o=0,c=t,a=16)=>n.bar(e,t,[s,o,i],[s,o,r],a,c),Wp=new Map;function Wa(n,e){return Wp.has(n)||Wp.set(n,e()),Wp.get(n).clone()}function ES(n,e,t,i,r){let s=n(),o=t-i;for(let c of[-1,1]){for(let a of[-1,1]){let l=a*.253,u=.253*c;s.box(ui,u,o-.141,l,.093,.242,.101),s.box(On,u,o-.051,l,.117,.044,.129),s.bar(vf,.023,[u,o,l],[u,o+.027,l],6)}s.box(ci,c*.251,o-.024,0,.112,.055,.64),s.bar(ci,.028,[c*.251,o,-.249],[c*.117,o+.078,.131],10),s.bar(On,.021,[c*.251,o,.249],[c*.12,o+.081,-.169],10)}Xa(s,ui,0,o-.011,0,.531,.072,.519);for(let[c,a,l,u]of[[.219,.048,.037,On],[.19,.048,.085,li],[.212,.023,.118,ci]])s.bar(u,c,[0,o+l-a/2,0],[0,o+l+a/2,0],20);for(let c=0;c<12;c++){let a=.181*ks(c*Ya/6),l=.181*Co(c*Ya/6);s.bar(On,.014,[a,o+.13,l],[a,o+.145,l],6)}s.box(ui,0,o+.144,0,.38,.062,.195);for(let c of[-1,1]){let a=(r?.252:.172)*c;s.bar(ci,.056,[c*.147,o+.155,0],[a,t,0],8),s.bar(ui,.086,[a*.96,t,0],[a+c*.045,t,0],12),s.bar(On,.05,[a+c*.046,t,0],[a+c*.066,t,0],8)}return yf(s.finish(e),"Hood cradle")}function CS(n,e){let t=n();Xa(t,ci,0,0,.01,.34,.308,.656,.047),Xa(t,ui,0,.013,.327,.299,.23,.074),t.box(li,0,.025,.369,.195,.105,.012);for(let i=0;i<3;i++)t.box(i===0?qa:On,0,i*.028-.004,.38,.15,.009,.013);for(let i of[-1,1]){t.box(On,i*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(vf,.015,[.164*i,.041,r],[.182*i,.041,r],6)}t.box(li,0,.168,0,.221,.041,.54);for(let i=-5;i<=5;i++)t.box(ci,0,.195,i*.046,.208,.021,.024);Xa(t,ui,0,.226,.131,.121,.114,.192),ht(t,li,.047,.234,.241,0,.226),ht(t,qa,.028,.241,.244,0,.226),Xa(t,ui,-.293,-.041,-.028,.224,.247,.445),t.box(On,-.407,-.026,-.028,.016,.189,.329),t.box(li,-.417,-.026,-.028,.012,.139,.287);for(let i=0;i<4;i++)t.box(Eo,-.425,-.026,.059-i*.059,.009,.109,.027,.38);for(let i=0;i<=8;i++){let r=i/8,s=-.11-.257*r,o=.125-.023*r+.061*ks(Ya*r);ht(t,$g,.019,.105,-.072,s,o,.019,7),ht(t,vf,.021,.103,.116,s,o,.021,7),ht(t,qa,.019,-.072,-.128,s,o,.002,7),t.box(ui,s,o,.032,.034,.044,.029)}return t.box(li,.169,.012,-.135,.028,.101,.174),t.box($g,.186,.014,-.123,.009,.029,.118),ht(t,li,.179,-.286,-.419),ht(t,On,.191,-.355,-.377),ht(t,ci,.175,-.41,-.523),yf(t.finish(e),"Heavy receiver")}function RS(n,e){let t=n();ht(t,li,.05,-.509,-1.31);for(let i=0;i<6;i++){let r=.098*ks(i*Zg/6),s=.098*Co(i*Zg/6);ht(t,On,.035,-.494,-1.396,r,s,.035,10),ht(t,ui,.039,-1.309,-1.442,r,s,.039,10),ht(t,On,.041,-1.428,-1.453,r,s,.041,10),ht(t,li,.028,-1.453,-1.456,r,s,.028,10)}for(let i of[-.542,-.926,-1.249])ht(t,ui,.164,i+.046,i-.036),ht(t,i<-1?Eo:ci,.17,i+.012,i-.019),ht(t,On,.16,i-.036,i-.044);return yf(t.finish(e),"Rotating barrels")}function PS(n,e){let t=n();ht(t,ui,.252,.324,-.932),ht(t,ci,.26,.281,-.194),ht(t,li,.223,.324,.339),ht(t,On,.189,.339,.348),ht(t,ui,.166,.348,.355);for(let i=0;i<5;i++)t.box(ci,0,(i-2)*.051,.362,.214,.022,.016);for(let i=0;i<8;i++){let r=i*Ya/4;t.box(i%2===0?7695191:ci,-ks(r)*.247,Co(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(On,.014,[-ks(r)*.261,Co(r)*.261,s],[-ks(r)*.282,Co(r)*.282,s],6)}for(let[i,r]of[[.241,On],[.168,Eo],[-.212,li],[-.83,li],[-.866,Eo],[-.934,ci]])ht(t,r,.279,i+.024,i-.024);ht(t,On,.258,-.955,-1.006),ht(t,li,.224,-1.006,-1.009),ht(t,ci,.193,-1.009,-1.011),ht(t,li,.169,-1.011,-1.014);for(let i of[-1,1]){t.box(ui,i*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(Eo,i*.298,0,-.36-.084*r,.017,.103,.04,-.52);ht(t,On,.027,.257,-.926,i*.208,.203,.027,8)}return Xa(t,li,0,.279,.024,.173,.146,.253),ht(t,ci,.058,.151,.168,0,.282),ht(t,qa,.039,.168,.171,0,.282),t.box(vf,0,.275,-.537,.057,.018,.279),yf(t.finish(e),"Siege launcher")}function Jg(n,e,t,i,r){let s=[1.155,1.49,1.201,i===2?1.257:1.421][t],o=r?.409:.348,c=s+o,a=-1.29,l=Wa("base"+s+o,()=>ES(n,e,c,o,r));l.position.z=a;let u=r?Wa("launcher",()=>PS(n,e)):Wa("receiver",()=>CS(n,e)),h=r?Wa("nose",()=>{let d=n();return ht(d,qa,.141,-1.014,-1.075,0,0,.108),ht(d,Eo,.108,-1.075,-1.095,0,0,.093),ht(d,ui,.093,-1.095,-1.172,0,0,.026),d.finish(e)}):Wa("rotor",()=>RS(n,e));return u.add(h),{base:l,gun:u,part:h,y:c,z:a,muzzle:r?1.018:1.458}}var IS=new q(0,0,-1);function Kg(n,e,t,i){let r=Wa("missile",()=>{let h=e();ht(h,ci,.136,1.09,.246),ht(h,Eo,.141,.459,.366),ht(h,qa,.137,.248,0,0,0,.012);for(let y=0;y<4;y++){let x=y*Ya/2;h.box(ui,-ks(x)*.145,Co(x)*.145,.927,.037,.228,.281,0,0,x)}let d=h.finish(t),p=e();ht(p,16741152,.124,1.084,2.42,0,0,.012),ht(p,16773038,.144,1.09,1.83,0,0,.032),d.add(p.finish(AS));let g=i.clone();return g.position.z=1.26,g.scale.setScalar(2.8),d.add(g),d});r.name="Rocket flight";let s=new it,o=new Float32Array(114);s.setAttribute("position",new st(o,3).setUsage(Bt));let c=new Qr(s,new Pa({map:i.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));c.frustumCulled=!1,r.visible=c.visible=!1,n.add(r,c);let a=new q,l=new q,u=new q;return{dispose(){s.dispose(),c.material.dispose()},update(h,d,p){let g=(d-h.rocketT)/.32;if(c.visible=!!h.round&&g>=0&&g<2,r.visible=c.visible&&g<1&&h.exploded!==h.round,!c.visible)return;a.set(h.rx,h.ry,-h.rs),l.set(h.ex,h.ey,-h.es).sub(a),a.sub(n.position),r.visible&&(r.position.copy(a).addScaledVector(l,g).applyQuaternion(p),r.quaternion.setFromUnitVectors(IS,u.copy(l).normalize().applyQuaternion(p)),r.rotateZ(g*10)),c.material.opacity=.64*Math.min(1,2-g),c.material.size=1.17+g*.99;let y=Math.floor(Math.min(1,g)*38);s.setDrawRange(0,y);for(let x=0;x<y;x++){let f=g-x/38;u.copy(a).addScaledVector(l,x/38),u.x+=f*.42*ks(x*5),u.y+=f*(.43+.3*Co(x*41)),u.applyQuaternion(p).toArray(o,x*3)}s.attributes.position.needsUpdate=!0}}}var ns=q,fr=8947068,Hi=1250583,$a=3290426,qp=13155755,bl=14062910,jg=16767614,Qg=.866,_f=-.756,ex=[1.66,1.74,1.58,1.66],Xp=new Map,Sl,Yp,tx,$p,nx;function DS(n,e,t){if(!Xp.has(t)){let i=n(),r=ex[t];for(let o of[-1,1]){let c=o*Qg;i.box($a,c,r-.137,_f,.224,.068,.489),i.box(fr,c,r-.177,_f,.209,.024,.472);for(let a of[-1,1]){let l=_f+a*.16;i.bar($a,.036,[o*.615,1.014,l+.087*a],[c,r-.181,l],8),i.bar(Hi,.032,[o*.645,1.023,l-.13*a],[c,r-.195,l],8),i.bar(fr,.023,[o*.747,1.188,l],[c,r-.184,l],7),i.box(Hi,c,r-.093,l,.211,.045,.055),i.bar(qp,.018,[c+o*.109,r-.136,l],[c+o*.123,r-.136,l],6)}}let s=i.finish(e);s.castShadow=!0,Xp.set(t,s)}return Xp.get(t).clone()}function LS(n,e){if(Sl)return;let t=n(),i=(h,d,p,g,y=12,x=d)=>t.bar(h,d,[0,0,p],[0,0,g],y,x);t.put(new Us(.193,.184,.623,1,.023),$a,0,0,-.046),t.box(Hi,0,.088,-.059,.118,.043,.532),t.box(fr,0,.111,-.084,.07,.009,.452),t.box(Hi,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(Hi,0,.011,.268,.139,.12,.045),t.box(fr,0,.015,.292,.11,.087,.012),t.box(Hi,0,.013,.301,.073,.049,.008),t.box(bl,0,.009,.306,.05,.013,.005),t.box(fr,.1,0,-.026,.019,.104,.238),t.box(Hi,.112,.003,-.029,.01,.081,.19),t.box(bl,.117,-.024,-.026,.006,.013,.139),t.box($a,-.125,.013,.005,.071,.138,.308);for(let h=0;h<6;h++){let d=h*.051-.123;t.bar(bl,.018,[-.137,.093,d],[-.068,.093,d],6),t.box(Hi,-.117,.099,d,.023,.028,.027)}for(let h of[-1,1]){for(let d of[.187,-.252])t.bar(qp,.014,[h*.099,.025,d],[h*.108,.025,d],6);t.box(fr,h*.098,.063,-.052,.01,.013,.52),t.box(Hi,h*.084,-.064,-.099,.037,.051,.448)}i(fr,.083,-.348,-.407),i(Hi,.078,-.408,-.869);for(let h=0;h<8;h++)i(h===0?fr:$a,.087,-.429-.054*h,-.46-.054*h,10);i(fr,.087,-.866,-.93,10,.056),i($a,.044,-.928,-1.361),i(qp,.049,-1.021,-1.059),i(Hi,.066,-1.34,-1.539),i(fr,.07,-1.337,-1.374),i(bl,.071,-1.38,-1.397),i(fr,.067,-1.536,-1.561),i(197638,.049,-1.56,-1.565);for(let h=0;h<4;h++)t.box(Hi,0,0,-1.418-h*.033,.137,.045,.018);Sl=t.finish(e),Sl.castShadow=!0,Sl.name="Riot pod";let r=n();r.bar(bl,.024,[0,-.059,0],[0,.051,0],8),r.bar(jg,.026,[0,-.063,0],[0,-.055,0],8),r.bar(jg,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Yp=r.finish(new _t({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=n();for(let h=0;h<10;h++){let d=2.4*h,p=.135+.21*(h%3)/2;s.bar(h%2?16740886:16757813,.085,[0,0,-.08],[p*Math.cos(d),p*Math.sin(d),-.31-.13*(h%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),tx=s.finish(new Et({vertexColors:!0,transparent:!0,blending:qn,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let c=o.getContext("2d"),a=c.createRadialGradient(32,32,0,32,32,32);for(let[h,d]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])a.addColorStop(h,d);c.fillStyle=a,c.fillRect(0,0,64,64);let l=new En(o);l.colorSpace=At,$p=new nl(new Ea({map:l,blending:qn,depthWrite:!1,toneMapped:!1}));let u=n();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),nx=u.finish(new Et({vertexColors:!0,transparent:!0,blending:qn,depthWrite:!1,toneMapped:!1,side:Mt}))}function ix(n,e,t,i,r,s){LS(i,r);let o=nn(s),c=o==="rocket",a=o==="heavy",l=o!=="twin"?Jg(i,r,t,s,c):null,u=c?Kg(n,i,r,$p):null,h=l?.muzzle||1.566;e.add(l?.base||DS(i,r,t));let d=(l?[1]:[-1,1]).map(P=>{let N=new Ot,B=l?.gun||Sl.clone(),Y=tx.clone(),J=$p.clone();return l?N.position.set(0,l.y,l.z):N.position.set(P*Qg,ex[t],_f),N.rotation.order="YXZ",B.scale.x=P,N.add(B),e.add(N),B.add(Y,J),Y.position.z=-h,J.position.z=-h-.24,Y.visible=J.visible=!1,{d:P,pivot:N,gun:B,spark:Y,glow:J,age:5,gain:1}}),p=Array.from({length:14},()=>({life:0,p:new ns,v:new ns,spin:0})),g=new An(Yp.geometry,Yp.material,p.length);g.name="Spent brass",g.frustumCulled=!1,g.instanceMatrix.setUsage(Bt);let y=nx.clone(),x=new Ut,f=new ns(0,1,0);y.visible=g.visible=!1,n.add(g,y);let S=0,T=0,m=1,v=0,_=new rn,A=new ns,w=new ns,M=new ns,b=new ns,R=new ns,D=new ns;function E(P,N,B){let Y=P.round||0,J=Y>S&&!P.out&&!P.reboot;if(Y<S||P.reboot||P.out){m=1;for(let se of p)se.life=0;for(let se of d)se.age=1}S=Y,m+=N,_.copy(n.quaternion).invert(),u&&(u.update(P,B,_),l.part.visible=!!P.ammo),J&&(m=0,c?M.set(P.ex,P.ey,-P.es):M.set(P.dx,1.91+P.dy,-P.beam).add(n.position),w.copy(M).sub(n.position).applyQuaternion(_).sub(e.position).applyQuaternion(x.quaternion.copy(e.quaternion).invert()));for(let se of d){let{pivot:ve,gun:ce,d:ee,glow:we,spark:Me}=se;if(se.age+=N,J){let $=R.copy(w).sub(ve.position),fe=Math.max(3,-$.z);ve.rotation.y=De(-Math.atan2($.x,fe),-.2,.2),ve.rotation.x=De(Math.atan2($.y,fe),-.107,.158)}else if(m>.19){let $=Math.exp(-N*10);ve.rotation.y*=$,ve.rotation.x*=$}if(J&&(l||ee===(Y%2?1:-1))&&(se.age=0,se.gain=.73+Math.random()*.59,Me.rotation.z=Math.random()*6.28,!c)){let $=p[T++%p.length];$.life=1,$.spin=14+Math.random()*26,$.p.set(a?.192:.15*ee,.023,a?-.121:-.032).applyQuaternion(ve.quaternion).add(ve.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(n.quaternion).add(n.position),$.v.set(ee*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(n.quaternion),$.v.x+=P.vx,$.v.z-=P.v*Math.cos(P.yaw),$.v.y+=P.vy,b.set(0,0,-h).applyQuaternion(ve.quaternion).add(ve.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(n.quaternion).add(n.position),A.copy(M).sub(b),v=A.length(),A.normalize()}a&&(l.part.rotation.z+=N*[0,23,40,57][Ji(P)]*Math.exp(-se.age*3.5)),ce.position.z=(c?.16:a?.117:.081)*Math.exp(-se.age*(c?9:26));let Z=Math.max(0,1-se.age*(c?8:16))*se.gain*(c?1.7:a?1.36:1);Me.visible=we.visible=Z>0,Z>0&&(Me.scale.setScalar(Z),we.scale.setScalar(1.32*Z))}let ge=De(m/.078,0,1);if(y.visible=ge<1&&v>.3,y.visible){let se=Math.min(v,.5+ge*v),ve=Math.max(0,se-Math.min(4.15,v*.32));y.position.copy(b).addScaledVector(A,(se+ve)*.5).sub(n.position).applyQuaternion(_),y.scale.set(1,se-ve,1),y.quaternion.setFromUnitVectors(f,D.copy(A).applyQuaternion(_))}g.count=0;for(let se of p)if(se.life>0){let ve=J&&se===p[(T-1)%p.length]?0:N;if(se.life-=ve,se.p.addScaledVector(se.v,ve),se.v.multiplyScalar(Math.exp(-.44*ve)),se.v.y-=9.81*ve,se.p.y<=Pe(se.p.x,-se.p.z)){se.life=0;continue}x.position.copy(se.p).sub(n.position).applyQuaternion(_),x.rotation.set(se.life*se.spin,se.life*17,se.life*9),x.scale.setScalar((a?1.35:1)*Math.min(1,Math.max(0,5*se.life))),x.updateMatrix(),g.setMatrixAt(g.count++,x.matrix)}g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0)}return{update:E,dispose(){g.dispose(),u?.dispose()}}}var{PI:bf,sin:Ml,cos:ja,sqrt:sx,abs:US,min:ox,max:Sf}=Math,Za=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Qa(n,e){let t=0;for(;t<Za.length-2&&Za[t+1][0]<n;)t++;let i=Za[t],r=Za[t+1],s=Za[t-1]||i,o=Za[t+2]||r,c=r[0]-i[0],a=Sf(0,ox(1,(n-i[0])/c)),l=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-i[e])/(o[0]-i[0]);return i[e]+(r[e]-i[e])*a*a*(3-2*a)+c*a*(1-a)*(l*(1-a)-u*a)}function rx(n,e,t){let i=[],r=[],s=[];for(let c=0;c<=e;c++)for(let a=0;a<=n;a++){i.push(...t(a/n,c/e)),s.push(a/n,c/e);let l=c*(n+1)+a;c&&a&&r.push(l-n-2,l-1,l,l-n-2,l,l-n-1)}let o=new it;return o.setAttribute("position",new je(i,3)),o.setAttribute("uv",new je(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function gi(n,e,t,i=0){let r=Qa(e,2),s=Qa(e,3),o=t>0?s*(1-.112*t)*sx(Sf(0,1-t**5)):s*(1+.13*t**3);return[n*(o+i),r+t*(t>0?Qa(e,1)-r:.746),e]}function Tl(n,e,t=0){let i=ja(e*bf/2),r=Qa(n,2);return[Math.sign(e)*Qa(n,3)*(1-.112*i)*sx(Sf(0,1-i**5)),r+(Qa(n,1)-r)*i+t,n]}function Ri(n,e){return Array.from({length:n+1},(t,i)=>e(i/n))}function fn(n,e,t,i,r=6){let s=new Ei(i.map(o=>new q(...o)));n.put(new Is(s,r,t,6,!1),e,0,0,0)}function is(n,e,t,i,r,s,o,c,a=0){n.put(new hn(1,18,10).scale(s,o,c),e,t,i,r,a)}function Ja(n,e,t,i,r,s,o,c,a=0){let l=new Rt(s,c,6,32).scale(1,o/s,1);n.put(l,e,t,i,r,a)}var Cn=12630706,rs=14868958,hi=921619,Ka=2303272,dr=4802631,kS=[13555164,1053466,10790828,14248740,1255760],FS=[47103,16721184,16763648,16759884,16773071],NS=["526","71","13","27","88"];function ax(n,{kit:e,metal:t,paint:i,lacquer:r,nickel:s,bulb:o,glass:c}){let a=new Ot,l=e(),u=e(),h=e(),d=e(),p=e(),g=e(),y=kS[n],x=FS[n],f=n===1||n===4,S=n===1||n===3?1.37:1.327,T=(b,R,D,E,P)=>b.put(rx(D,E,P),R,0,0,0);T(l,y,32,54,(b,R)=>Tl(-1.84+3.37*R,2*b-1));function m(b,R,D){T(p,1582127,R,D,b);for(let E of[P=>b(P,0),P=>b(P,1),P=>b(0,P),P=>b(1,P)]){let P=Ri(12,E);fn(h,hi,.016,P,12),fn(u,n===1?dr:Cn,.007,P.map(([N,B,Y])=>[N*1.01,B+.011,Y*1.007]),12)}}for(let b of[-1,1]){let R=b>0;m((D,E)=>{let P=2*D-1,N=2*E-1,B=R?1.164+.191*N*(1-.23*P**6)-.077*P*P:-.578+.171*N*(1-.14*P**8)+.108*P*P;return Tl(B,P*(R?.367:.418)*(1-.068*N**6),.014)},24,10)}for(let b=-16;b<=16;b++){let R=b/16;fn(h,hi,.009,Ri(4,D=>Tl(1.391-.063*R*R+.095*D,R*.37,.009)),4)}fn(u,Cn,.009,Ri(14,b=>Tl(-1.836+1.03*b,0,.007)),18),h.box(hi,0,.606,-.071,1.08,.347,2.95),h.box(Ka,0,.993,.012,1.02,.477,2.87),u.box(dr,0,.419,-.12,.91,.053,2.86),T(l,y,20,6,(b,R)=>{let D=2*b-1;return[D*(.253+.112*R),.908-.068*R+.036*(1-D*D),-1.843+.048*D*D-.026*R]}),h.box(hi,0,.869,-1.691,.73,.154,.281),u.bar(Cn,.057,[0,.993,-1.828],[0,.996,-1.86],24),h.bar(hi,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(rs,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),T(l,y,18,5,(b,R)=>{let D=Tl(1.53,2*b-1);return[D[0],D[1]*(1-R)+R*1.083,1.527]});let v=document.createElement("canvas");v.width=1024,v.height=512;let _=v.getContext("2d");_.fillStyle=f?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(NS[n],0,13,972);let A=new En(v);A.colorSpace=At,A.anisotropy=8;let w=new _t({map:A,side:Mt,alphaTest:.47,roughness:.41,metalness:.31});for(let b of[-1,1]){if(T(l,y,40,10,(P,N)=>{let B=-1.84+3.37*P,Y=ox(1,Sf(0,(US(B)-.61)/.48)),J=gi(b,B,-N*(1-.74*Y));return J[0]-=b*Y*N*.116,J}),h.box(Ka,b*.548,.773,-.126,.065,.504,2.456),fn(h,Ka,.022,Ri(10,P=>gi(b,-.587+1.15*P,-.97,.003)),11),fn(u,Cn,.009,Ri(10,P=>gi(b,-.587+1.15*P,-.915,.003)),11),n===2||n===3||n===4)for(let P=0;P<4;P++){let N=.054*P;fn(h,hi,.021,Ri(5,B=>gi(b,.409+N+(.338-N)*B,-.083-1.66*N,.024)),7),fn(u,dr,.008,Ri(5,B=>gi(b,.409+N+(.338-N)*B,-.055-1.66*N,.025)),7)}m((P,N)=>{let B=.045*(2*N-1)**6,Y=-.675+.882*P+(.319*N+B)*(1-P)-B*P;return gi(b,Y,.064+.768*N-.025*(2*P-1)**8*(2*N-1),.013)},16,9),m((P,N)=>{let B=.067*(2*N-1)**6,Y=.276+.698*P+(.048*N+B)*(1-P)-(.212*N*N+B)*P;return gi(b,Y,.069+.734*N-.07*P*P*N,.013)},16,9);let R=(P,N,B,Y,J,ge,se)=>T(d,P,24,2,(ve,ce)=>gi(b,N+B*ve,Y+(J-Y)*ve+ge*(ce-.5)*(.2+.8*ve),se));R(f?12501951:hi,-.61,1.42,-.895,-.122,.29,.006),R(x,-.62,1.465,-.94,-.31,.067,.009),R(f?dr:Ka,-.448,1.221,-.944,-.458,.086,.006);let D=new rt(rx(14,7,(P,N)=>gi(b,-.21-b*(P-.5)*.63,-.525+N*.453,.012)),w);D.receiveShadow=!0,a.add(D);for(let P of[-.66,.236])fn(h,1512730,.006,Ri(9,N=>gi(b,P,-.964*N,.012)),9);fn(u,f?dr:Cn,.009,Ri(22,P=>gi(b,-1.35+2.537*P,0,.005)),22),u.bar(rs,.018,gi(b,.067,-.102,.034),gi(b,.19,-.102,.04)),u.bar(Cn,.014,gi(b,-.51,.122),[.945*b,1.464,-.527]),is(u,y,.971*b,1.48,-.527,.078,.061,.043),is(p,7506578,.971*b,1.48,-.494,.066,.051,.012),u.bar(Cn,.043,[b*.73,.512,-.757],[b*.73,.512,.757],12);for(let P of[-1,1]){let N=(B,Y)=>{let J=(B-.5)*2.52,ge=.455+.523*Y-.083*(2*B-1)**4;return[b*ge,.665+(.646-.082*Y**4-.055*(1-Y)**4)*ja(J),P*(S+.628*Ml(J))]};T(l,y,26,10,N),fn(u,f?dr:Cn,.012,Ri(26,B=>N(B,1)),26),T(d,hi,21,5,(B,Y)=>{let J=N(B,Y);return J[1]-=.021,J}),fn(u,dr,.014,Ri(18,B=>N(B,.993)).map(([B,Y,J])=>[B,Y-.017,J]),18),fn(h,hi,.023,Ri(26,B=>N(B,.02)),26);for(let B of[0,1])fn(u,dr,.014,Ri(10,Y=>N(B,Y)),10);u.bar(dr,.032,[b*.5,.785,P*S],[b*.62,P<0?1.073:1.178,P*(S+.119)])}let E=.737*b;is(h,hi,E,1.015,-1.718,.14,.133,.158),is(l,y,E,1.045,-1.802,.193,.193,.193),is(u,rs,E,1.05,-1.916,.181,.181,.094,.18),is(p,1382174,E,1.057,-1.955,.153,.153,.071,.18),Ja(u,Cn,E,1.051,-1.98,.165,.165,.013,.18),Ja(g,16775393,E,1.064,-2.001,.122,.122,.012,.18),g.bar(16775919,.009,[E-.096,1.07,-2.028],[E+.096,1.07,-2.028]),is(h,hi,E,1.017,1.722,.129,.126,.154,-.45),is(l,y,E,1.037,1.806,.141,.182,.149,-.45),is(h,3671045,E,1.059,1.948,.103,.166,.046,-.45),Ja(g,16717576,E,1.077,1.987,.072,.117,.012,-.45),Ja(g,16740676,E,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let b=-2;b<=2;b++)h.bar(hi,.045,[b*.152,.727,-1.942],[b*.152,.762,-2.001],14),u.bar(Cn,.012,[b*.152,.586,-1.837],[b*.152,.586,-1.886],6);fn(u,Cn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let b of[-1,1])fn(u,Cn,.034,[[b*.413,.472,-1.314],[b*.448,.497,-1.759],[b*.474,.813,-2.01],[b*.46,1.005,-2.01]],13);h.box(Ka,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let b=-5;b<=5;b++)u.box(Cn,b*.047,.632,1.751,.012,.305,.042);let M=(b,R,D,E,P,N=24)=>b.bar(R,D,[0,.99,E],[0,.99,E+P],N);M(u,dr,.284,1.47,.236),M(h,hi,.257,1.694,.018),Ja(u,rs,0,.99,1.71,.27,.27,.014);for(let b=0;b<13;b++){let R=2*bf*b/13;u.box(b%3?10392969:Cn,.157*ja(R),.99+.157*Ml(R),1.725,.19,.018,.055,.61,0,R+.165)}M(u,8749176,.094,1.705,.077),M(h,Ka,.068,1.776,.011),M(u,rs,.041,1.78,.03,8);for(let b of[-1,1]){let R=b*.389;for(let D=0;D<4;D++){let E=bf*(D+.5)/4;u.bar(rs,.013,[b*.269*Ml(E),.99+.269*ja(E),1.707],[b*.269*Ml(E),.99+.269*ja(E),1.734],6)}for(let D=0;D<2;D++){let E=R+b*.038*D;fn(h,1315348,.013,[[E,.698,1.731],[b*.501,.812,1.668],[b*.509,1.036,1.535],[b*.291,1.091+.025*D,1.511]],10)}for(let D=0;D<5;D++)u.box(9997182,.077*b,.427+D*.037,1.748,.138,.012,.088);u.box(5854548,R,.731,1.595,.226,.245,.22);for(let D=0;D<6;D++)u.box(Cn,R,.624+D*.041,1.606,.262,.013,.236);h.bar(hi,.104,[R,1.034,1.564],[R,1.211,1.564],16);for(let D=0;D<16;D++){let E=D*bf/8,P=R+.102*Ml(E),N=1.564+.102*ja(E);u.bar(7893092,.008,[P,1.039,N],[P,1.215,N],5)}for(let D of[1.038,1.215])u.bar(rs,.115,[R,D,1.564],[R,D+.021,1.564],18);for(let D=0;D<2;D++){let E=b*(.427-.114*D);fn(u,D?10583896:9926753,.04,[[E,.661,1.523],[E,.48,1.715],[E*.39,.453+.083*D,1.85],[E*.37,.645+.081*D,1.861],[R,.79,1.702],[R,.917,1.65]],22)}u.bar(7563614,.098,[R,.938,1.532],[b*.377,.937,1.877],20),Ja(u,rs,b*.377,.937,1.877,.092,.092,.012),h.bar(hi,.084,[b*.377,.937,1.86],[b*.377,.937,1.881],20),fn(u,Cn,.034,[[b*.565,.795,1.345],[b*.531,.684,1.7],[b*.391,.463,1.941],[b*.27,.441,1.958],[0,.441,1.954]],13),u.bar(Cn,.035,[b*.48,.503,1.341],[b*.34,.442,1.944]),fn(u,rs,.028,[[b*.475,.588,1.822],[b*.362,.767,1.913],[b*.281,.79,1.925],[0,.79,1.932]],12),u.bar(dr,.023,[b*.32,.791,1.925],[b*.359,.44,1.944]);for(let D=0;D<3;D++)u.bar(Cn,.013,[b*.44,.505+D*.11,1.681],[b*.44,.515+D*.11,1.71],6)}for(let[b,R]of[[l,n===0?s:r],[u,t],[h,i],[d,r],[p,c],[g,o]]){let D=b.finish(R);D.castShadow=b!==g&&b!==d,a.add(D)}return a}function cx(n,{kit:e,metal:t,paint:i,lacquer:r,nickel:s,rubber:o,bulb:c,glass:a}){let l=new Ot,u=e(),h=e(),d=e(),p=e(),g=e(),y=[12290396,3487805,15066335,12529691,15789798][n],x=[15255444,7567745,14276816,15556155,13750474][n],f=4472891,S=9733752,T=1053207,m=461068,v=1976886,_=n===1||n===3?1.37:1.327,{cos:A,sin:w,PI:M,abs:b}=Math,R=(Me,Z,$)=>Me+(Z-Me)*$,D=(Me,Z,$)=>Me.map((fe,ye)=>R(fe,Z[ye],$));function E(Me,Z,$,fe,ye=7){for(let oe=1;oe<fe.length;oe++)Me.bar(Z,$,fe[oe-1],fe[oe],ye)}function P(Me,Z,$,fe=!1){let ye=$[0].length,oe=[];for(let Se=1;Se<$.length;Se++)for(let I=1;I<ye;I++){let le=Se*ye+I,be=le-ye;oe.push(be-1,le-1,le,be-1,le,be)}let Ie=new it;Ie.setAttribute("position",new je($.flat(2),3)),Ie.setIndex(fe?oe.reverse():oe),Ie.computeVertexNormals(),Me.put(Ie,Z,0,0,0)}function N(Me,Z,...$){let fe=new it,ye=[];for(let oe=2;oe<$.length;oe++)ye.push(...$[0],...$[oe-1],...$[oe]);fe.setAttribute("position",new je(ye,3)),fe.computeVertexNormals(),Me.put(fe,Z,0,0,0)}function B(Me,Z,$,fe,ye=!1){let oe=$[0].map((Se,I)=>new Ei($.map(le=>new q(...le[I])),!1,"catmullrom",.37)),Ie=Array.from({length:fe+1},(Se,I)=>oe.map(le=>le.getPoint(I/fe).toArray()));return P(Me,Z,Ie,ye),Ie}function Y(Me,Z,$,fe,ye,oe=14){Me.bar(Z,ye,$,fe,oe)}function J(Me,Z,$,fe,ye,oe,Ie=8){Y(Me,Z,[$,fe,ye],[$,fe,ye+Math.sign(ye)*.009],oe,Ie)}d.box(T,0,.696,.048,1.31,.418,3.38),d.box(2500394,0,.47,.015,1.19,.079,3.16),d.box(m,0,.975,.08,1.45,.31,1.88);let ge=Me=>1.984-.119*Me*Me,se=Me=>Me<.22?.931:Me<.43?.931-(Me-.22)*.46:.835+(Me-.43)*.24,ve=Me=>1.218+.047*Math.exp(-110*(Me-.71)**2)-.126*Math.max(0,Me-.8)*3.8,ce=e();for(let Me=-15;Me<=15;Me++){let Z=Me*.059;for(let $=0;$<7;$++){let fe=.825+.051*$,ye=Z+.0295*($%2);if(b(ye)>.949||fe<se(b(ye))+.023||fe>ve(b(ye))-.018)continue;let oe=Array.from({length:7},(Ie,Se)=>{let I=(Se+.5)*M/3,le=ye+.033*A(I);return[le,fe+.032*w(I),ge(le)-.008]});E(ce,5460307,.0029,oe.slice(0,4),4)}}let ee=.133;for(let Me of[-1,1]){let Ie=function(U,O,V,K,me,Q){return B(U,O,oe.slice(V,K+1).map(de=>de.slice(me,Q+1)),(K-V)*5,Me<0)},Z=(U,O,V)=>[Me*U,O,V],$=(U,O,...V)=>N(U,O,...V.map(([K,me,Q])=>Z(K,me,Q))),fe=(U,O,V,K)=>B(U,O,V.map(me=>me.map(Q=>Z(...Q))),K,Me<0),ye=(U,O,V,...K)=>E(U,O,V,K.map(me=>Z(...me))),oe=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([U,O,V,K,me,Q],de)=>{let G=de===0?.18:de===14?-.06:0,he=Z(0,O,U),ie=Z(V,K,U+G*.48),Re=Z(me,Q,U+G),Ce=D(he,ie,.61);Ce[1]+=.008;let pe=D(ie,Re,.43);return pe[1]+=de>4&&de<12?.038:.008,[he,Ce,ie,pe,Re]});Ie(u,y,0,4,0,2),Ie(u,y,0,4,2,4);let Se=Ie(g,v,4,7,0,4);Ie(u,y,7,10,0,2);let I=Ie(g,v,7,10,2,4);Ie(u,y,10,14,0,4),E(h,f,.011,[...Se,...I.slice(1)].map(U=>U.at(-1))),E(h,T,.018,oe[7].slice(2)),E(h,T,.025,oe.slice(7,11).map(U=>U[2])),E(h,x,.009,oe.slice(7,11).map(U=>U[2].map((O,V)=>V===1?O+.019:O)));for(let U=0;U<3;U++){let O=1.087+U*.026,V=-1.47+U*.111;ye(d,T,.014,[.111,O,V],[.288,O+.005,V])}$(g,m,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let U=0;U<8;U++){let O=.823+U*.101,V=1.506-(O-.823)*.259;ye(h,f,.014,[.126,V,O],[.343+U*.019,V-.01,O+.02])}let le=fe(u,y,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);P(u,y,le.map(([U])=>{let O=U[2],V=oe.findIndex(de=>de[4][2]>=O),K=V<0?oe.length-1:Math.max(1,V),me=oe[K-1][4],Q=oe[K][4];return[D(me,Q,(O-me[2])/(Q[2]-me[2])),U]}),Me>0);let be=le.map(U=>U[2]);E(h,x,.009,be),P(u,2499361,be.map(([U,O,V])=>[[U,O,V],[U-Me*.032,O-.028,V],[U-Me*.106,O-.036,V]]),Me<0);for(let U of[-1,1]){d.box(T,Me*.53,.748,U*_,.16,.363,.771),ye(h,f,.021,[.584,.87,U*_-.33],[.59,1.065,U*_],[.582,.87,U*_+.33]),ye(h,9010019,.021,[.597,.999,U*_],[.595,1.196,U*_]);for(let O=0;O<3;O++)ye(h,n===2?S:14127647,.013,[.527,1.036+O*.043,U*_],[.604,1.042+O*.043,U*_+.059],[.665,1.05+O*.043,U*_])}let j=[.953,1.078,-.643],re=[.964,1.144,.02],Te=[.996,1.191,.677],xe=[.885,.626,-.713],_e=[.929,.689,.526],ze=[.891,.572,.726],Xe=[.938,1.068,.24],z=[.922,.728,-.21];$(u,y,j,re,Xe,z,xe),$(u,y,re,Te,Xe),$(u,y,Te,ze,_e),$(u,2434086,xe,z,_e,ze),$(u,y,j,xe,[.698,.615,-.729],[.679,1.101,-.714]),$(u,y,Te,[.664,1.157,.745],[.644,.596,.698],ze);let L=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],ne=[Xe,Te,_e,z];for(let U=0;U<4;U++)$(u,U===3?3749945:2368553,ne[U],ne[(U+1)%4],L[(U+1)%4],L[U]);$(g,m,...L);for(let U=0;U<4;U++)ye(h,f,.009,[.777,.819+U*.048,.23+U*.023],[.775,.819+U*.048,.495+U*.021]);$(u,T,xe,ze,[.923,.45,.68],[.921,.458,-.692]),$(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),ye(h,f,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),h.box(S,Me*.876,.494,0,.114,.091,1.346);for(let U=0;U<8;U++)h.bar(f,.014,Z(.932,.498,-.611+U*.17),Z(.946,.498,-.611+U*.17),6);ye(h,f,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let W=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let U=0;U<2;U++){let O=U?n+1:0;for(let V of["012345","12","01643","01623","5612","05623"][O]){let[K,me,Q,de]=W[V],G=(he,ie)=>[.941+ie*.026,.833+.179*ie,-.425-Me*((U-.5)*.121+(he-.5)*.078+.026*ie)];ye(d,n===1?16770232:m,.018,G(K,me),G(Q,de))}}let te=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let U=0;U<3;U++){let O=te[U],V=te[U+1];$(u,U===0?y:2368293,O,V,[V[0],.668,V[2]+.063],[O[0],.668,O[2]+.063]),ye(h,x,.008,O,V)}let C=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];$(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),ye(d,T,.024,...C);for(let U=0;U<3;U++){let O=D(C[0],C[1],U/3+.025),V=D(C[0],C[1],(U+1)/3-.006);ye(p,16774623,.013,[O[0],O[1],O[2]-.032],[V[0],V[1],V[2]-.032])}ye(p,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),$(u,T,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),$(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),ye(h,S,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let U=0;U<4;U++)ye(h,f,.012,[U*.081,.553,-1.953],[U*.081,.692,-2.046]);$(u,S,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),$(u,T,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let H=[];for(let U=0;U<=24;U++){let O=U*.04,V=ge(O);H.push([Z(O,ve(O),V-.021),Z(O,se(O),V-.021)])}P(g,m,H,Me<0),E(h,f,.022,H.map(U=>U[1])),E(h,x,.009,H.map(U=>U[0]));let k=Array.from({length:17},(U,O)=>Z(.052*O,1.154+.003*w(O*.18),ge(.052*O)+.016));E(d,4196359,.029,k),E(p,16718603,.014,k.map(([U,O,V])=>[U,O,V+.022])),E(p,16738387,.005,k.map(([U,O,V])=>[U,O,V+.033]));let X=Z(.851,1.063,1.942);Y(h,T,Z(.851,1.063,1.84),X,.105,28),p.put(new Rt(.073,.009,7,32),16717830,X[0],X[1],X[2]+.006),h.put(new Rt(.095,.009,7,32),f,...X),J(d,m,X[0],X[1],X[2],.063,28),$(u,T,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),$(u,f,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),$(u,T,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),Y(h,f,Z(ee,.805,1.813),Z(ee,.805,2.088),.104,28),Y(d,m,Z(ee,.805,2.088),Z(ee,.805,2.102),.091,28),h.put(new Rt(.097,.008,7,32),S,Me*ee,.805,2.1),$(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),ye(h,S,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),$(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let U of[.286,.476,.612]){let O=1.981-U*.081;$(u,f,[U,.682,O],[U,.417,O-.12],[U,.408,1.486],[U,.612,1.65]),ye(h,S,.011,[U,.674,O],[U,.412,O-.127])}for(let U=0;U<3;U++)J(h,T,Me*(.079+U*.207),.687,1.999-.013*U,.012);$(u,S,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),J(h,f,Me*.205,.594,1.98,.019)}let we=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let Me of[-1,1])B(u,y,we.map(([Z,$,fe,ye])=>[[0,ye,Z],[Me*(fe-.028),ye-.005,Z],[Me*fe,ye-.024,Z],[Me*(fe+.022),$,Z]]),12,Me<0),N(g,m,[0,1.581,0],[0,1.655,0],[Me*.14,1.65,0],[Me*.17,1.629,0],[Me*.188,1.581,0]);for(let Me=-4;Me<=4;Me++)h.box(f,Me*.029,1.61,-.003,.006,.037,.018);for(let[Me,Z]of[[u,n===2?s:r],[h,t],[d,o],[ce,i],[g,a],[p,c]]){let $=Me.finish(Z);$.castShadow=Z!==c&&Me!==ce,l.add($)}return l}var Zp=n=>[1.223,1.37,1.327,1.2295,1.327][n];function lx(n,{kit:e,metal:t,paint:i,lacquer:r,nickel:s,bulb:o,glass:c,tire:a}){let l=new Ot,u=n===1||n===4,h=n===0,d=n===2,p=e(),g=e(),y=e(),x=e(),f=e(),S=e(),T=[5464426,1063218,16119803,13963809,14937846][n],m=[13168636,8974380,411851,15856107,35583][n],v=u?15398126:1384497,_=1250841,A=4277066,w=395531,M=12105130,b=1253930,R=Zp(n),{sin:D,cos:E,PI:P}=Math,N=(ce,ee,we)=>ce.map((Me,Z)=>Me+(ee[Z]-Me)*we);function B(ce,ee,we,...Me){for(let Z=1;Z<Me.length;Z++)ce.bar(ee,we,Me[Z-1],Me[Z],7)}function Y(ce,ee,we,Me=!1){let Z=[],$=we[0].length;for(let ye=1;ye<we.length;ye++)for(let oe=1;oe<$;oe++){let Ie=ye*$+oe;Z.push(Ie-$-1,Ie-1,Ie,Ie-$-1,Ie,Ie-$)}let fe=new it;fe.setAttribute("position",new je(we.flat(2),3)),fe.setIndex(Me?Z.reverse():Z),fe.computeVertexNormals(),ce.put(fe,ee,0,0,0)}function J(ce,ee,we,Me=!1,Z=4){let $=we[0].map((oe,Ie)=>new Ei(we.map(Se=>new q(...Se[Ie])),!1,"catmullrom",.42)),fe=Z*(we.length-1),ye=Array.from({length:fe+1},(oe,Ie)=>$.map(Se=>Se.getPoint(Ie/fe).toArray()));return Y(ce,ee,ye,Me),ye}let ge=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];x.box(_,0,.762,0,1.27,.534,3.71),x.box(3093558,0,.479,0,1.2,.072,3.25),x.box(w,0,.937,.01,1.349,.344,1.676);let se=ge[0][0],ve=ge[11][0];x.box(_,0,.851,se+.123,1.507,.45,.293),x.box(_,0,.91,ve-.117,1.484,.572,.254),x.box(A,0,.582,se+.18,1.126,.088,.544,.18);for(let ce of[-1,1]){let ee=(W,te,C)=>[W*ce,te,C],we=(W,te,C,...H)=>B(W,te,C,...H.map(k=>ee(...k))),Me=(W,te,C,H,k,X)=>Y(W,te,[[ee(...C),ee(...H)],[ee(...X),ee(...k)]],ce<0),Z=ge.map(([W,te,C,H,k,X],U)=>{let O=U===0?.031:U===11?-.043:0;return[ee(0,te,W),ee(C*.59,te*.72+H*.28+.006,W),ee(C,H,W+O*.46),ee(C*.43+k*.57,H*.51+X*.49+.015,W+O*.76),ee(k,X,W+O)]}),$=(W,te,C,H,k=0,X=4)=>J(W,te,Z.slice(C,H+1).map(U=>U.slice(k,X+1)),ce<0),fe=$(p,T,0,3),ye=$(y,b,3,5),oe=$(p,u?_:T,5,8,0,2),Ie=$(y,659737,5,8,2,4),Se=$(y,b,8,10,0,2);$(p,u?_:T,8,10,2,4),$(p,T,10,11),B(x,_,.013,...Z[3]),B(x,_,.016,...Z[5].slice(0,3)),B(x,_,.012,...Z[8].slice(0,3)),B(x,_,.012,...Se.map(W=>W[2])),B(x,_,.02,...ye.map(W=>W[2])),B(x,_,.02,...oe.map(W=>W[2])),B(x,_,.021,...Ie[Ie.length-1]),B(x,_,.016,...Ie[8]),B(x,_,.016,...Ie.map(W=>W[2])),B(x,A,.007,...fe.map(W=>W[2]));let I=(W,te,C)=>Y(p,T,[W,W.map(([H,k,X])=>[H,C,te])]);if(I(Z[0],se-.013,1.016),I(Z[11],ve+.012,u?1.12:1.057),u){let W=[...ye,...oe.slice(1),...Se.slice(1)].map(te=>te[2]);B(x,A,.025,...W),B(S,m,.008,...W.map(([te,C,H])=>[te+ce*.012,C+.02,H])),we(x,A,.028,[.655,1.466,-.399],[.919,1.512,-.48]),x.box(_,ce*.933,1.517,-.482,.117,.062,.101)}else we(x,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),p.put(new hn(1,12,7).scale(.1,.056,.057),d?_:T,ce*.905,1.349,-.19),g.box(M,ce*.91,1.35,-.143,.136,.066,.012,0,-ce*.16);let le=u?.931:.847,be=u?1.32:1.17,re=Z.map(W=>W[4]).map(([W,te,C])=>{let H=Math.abs(C)<.793?le:.635;return[[W,te,C],ee(H,te-.06,C),ee(H,.675,C),ee(H-.054,.548,C)]});J(p,T,re,ce<0,3);for(let W of[-1,1]){let te=[],C=[],H=[],k=u?1.62:1.45;for(let X=0;X<=26;X++){let U=k*(2*X/26-1),O=R*W+(.647+Math.max(0,1.327-R)*Math.max(0,W*D(U)))*D(U),V=.62+.657*E(U),K=1.116+.046*E(U),me=.642+.179*E(U),Q=.702+(u?.706:.604)*E(U);te.push([ee(me-.043,Q-.046,O),ee(me+.015,Q,O),ee(.946,V+.055,O),ee(K-.027,V+.007,O),ee(K,V-.024,O)]),C.push([ee(K,V-.023,O),ee(K-.007,V-.06,O),ee(K-.066,V-.065,O),ee(.694,V-.088,O)]),H.push(ee(K,V-.024,O))}if(Y(p,d?W<0?T:m:u?T:2106408,te,ce<0),d&&W<0){let X=te.slice(1,12).map((U,O)=>{let V=N(U[3],U[4],.11),K=N(U[2],U[3],.43+O*.048);return[V,K].map(([me,Q,de])=>[me+.005*ce,Q+.006,de-.005])});Y(S,m,X,ce<0)}Y(p,w,C,ce<0),B(x,_,.011,...H);for(let X=3;X<25;X+=5){let[U,O,V]=H[X];g.bar(M,.009,[U-.01*ce,O,V],[U+.005*ce,O,V],6)}}let Te=(W,te,C=0)=>[le+C+.025*(te-.646),te,W];Me(p,T,Te(-.764,.645),Te(.763,.645),Te(.763,be),Te(-.764,be));let xe=(W,te,C,H,k,X)=>{Me(S,W,Te(te,C,.006),Te(te+X,C,.006),Te(H+X,k,.006),Te(H,k,.006))};if(u){for(let W=0;W<3;W++){let te=-.353+.088*W;xe(W===2?v:m,te,.686,te+.192,1.244,.057),xe(W===0?v:m,te+.539,.774,te+.67,1.112,.054)}Me(S,m,Te(-.255,.757,.009),Te(.217,.907,.009),Te(.245,1.007,.009),Te(-.214,.866,.009)),Me(S,v,Te(.218,1.013,.009),Te(.742,1.187,.009),Te(.742,1.234,.009),Te(.216,1.068,.009)),we(x,w,.013,Te(-.524,1.304,.015),Te(-.476,.671,.015),Te(.614,.671,.015),Te(.567,1.323,.015))}else if(d){Me(S,m,Te(-.71,.658,.01),Te(.72,.658,.01),Te(.72,.974,.01),Te(-.71,.775,.01)),xe(m,.301,.793,.609,1.169,.149),xe(6471423,.236,.819,.526,1.169,.022),we(x,w,.007,Te(.59,1.17,.013),Te(.58,.676,.013),Te(-.517,.676,.013),Te(-.52,1.163,.013));for(let W=0;W<2;W++){let te=(H,k)=>Te(-.23-ce*(H+(W-.5)*.169+.024*k),1.003+k*.106,.018),C=(H,k)=>[[-H,-k*.67],[-H,k*.67],[-H*.53,k],[H*.53,k],[H,k*.67],[H,-k*.67],[H*.53,-k],[-H*.53,-k],[-H,-k*.67]].map(([X,U])=>te(X,W?.395+.606*U:U));Y(S,w,[C(.071,1),C(.04,W?.55:.734)].map(H=>H.map(k=>ee(...k)))),W&&Me(S,w,te(.035,.171),te(.071,.171),te(.017,-1),te(-.022,-1))}x.box(w,ce*.486,1.715,.176,.044,.121,.16),Me(S,m,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),Me(S,m,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{xe(m,-.394,.659,-.067,1.172,.198),xe(v,-.172,.659,.155,1.172,.039);for(let W=0;W<4;W++)xe(w,-.702+W*.056,.73,-.643+W*.056,1.071,.036);we(x,w,.01,Te(.616,1.2,.014),Te(.615,.67,.014),Te(-.504,.67,.014))}x.box(_,ce*(le+.018),be-.063,.47,.026,.034,.153),we(x,_,.049,[le,.58,-.708],[le,.58,.707]),we(g,M,.014,[le+.04,.574,-.695],[le+.04,.574,.695]);let _e=se-.047,ze=u?1.102:1.056,Xe=u?.626:.884,z=u?.178:.135,ne=(u?[[.042,ze-.055],[.124,ze],[.323,ze-.013],[.388,ze-.096],[.319,Xe+.054],[.226,Xe],[.078,Xe+.036]]:[[.028,ze-.023],[.088,ze],[.281,ze-.014],[.294,ze-.06],[.266,Xe+.016],[.106,Xe],[.031,Xe+.037]]).map(([W,te])=>ee(W,te,_e));ne.push(ne[0]),Y(p,w,[ne,ne.map(()=>ee(z,(ze+Xe)/2,_e-.002))]),B(d?S:g,d?m:u?A:M,u||d?.02:.011,...ne);for(let W=0;W<7;W++){let te=.07+W*(u?.041:.032);we(x,u?_:A,.007,[te,Xe+.036,_e-.006],[te,ze-.025,_e-.006])}if(u){we(f,12124159,.016,[.433,1.092,_e],[.78,1.122,se-.017],[.88,1.165,-1.886]),we(f,m,.008,[.462,1.063,_e],[.781,1.09,se-.017]),we(x,_,.027,[.39,.668,_e],[.725,.737,_e],[.864,1.044,-1.928]);for(let W=0;W<3;W++)we(x,A,.013,[.473,.766+W*.052,_e],[.689,.824+W*.052,_e])}else if(d){Me(S,w,[.313,.917,_e-.012],[.715,.924,_e+.006],[.796,1.084,_e+.052],[.34,1.047,_e-.01]),x.box(w,ce*.529,.985,_e,.378,.118,.036);for(let C of[.428,.588])g.bar(A,.043,ee(C,.997,_e-.022),ee(C,.997,_e-.027),20),x.bar(b,.032,ee(C,.997,_e-.028),ee(C,.997,_e-.031),16),f.bar(16773066,.012,ee(C,.997,_e-.032),ee(C,.997,_e-.033),12);for(let C of[.354,.515])we(f,16755466,.014,[C,1.005,_e-.036],[C+.04,.956,_e-.036],[C+.112,.961,_e-.036],[C+.166,1.024,_e-.036]);we(f,16759066,.009,[.34,1.017,_e-.036],[.569,1.027,_e-.036],[.732,1.041,_e-.036]);let W=[[0,_e-.056,.83,.584],[.46,_e-.053,.849,.584],[.74,_e-.029,.884,.598],[.87,_e+.008,.922,.605],[1.013,_e+.061,.979,.639],[1.12,_e+.134,1.015,.703]],te=W.map(([C,H,k,X])=>[ee(C,k+.023,H+.084),ee(C,k,H),ee(C,k-.057,H-.016),ee(C,k-.079,H+.014)]);J(p,T,te,ce<0),J(p,T,W.slice(3).map(([C,H,k,X])=>[ee(C,k-.05,H-.006),ee(C,X+.041,H-.008),ee(C,X,H-.025)]),ce<0),J(x,w,W.map(([C,H,k,X])=>[ee(C,X+.035,H+.074),ee(C,X+.031,H-.056),ee(C,X,H-.055),ee(C,X,H+.13)]),ce<0),Me(S,w,[.514,.6,_e-.021],[.873,.628,_e+.001],[.867,.865,_e+.015],[.548,.796,_e-.02]);for(let C=0;C<8;C++)x.box(_,ce*(.589+.027*C),.713,_e-.022,.01,.15,.012);we(S,m,.017,[0,1.085,se-.012],[.29,1.084,se-.012],[.714,1.102,se+.028],[.88,1.149,se+.147]);for(let C of[.278,.578])g.bar(M,.017,ee(C,1.161,-1.811),ee(C,1.177,-1.811),14);p.box(T,ce*.516,.701,se-.057,.058,.23,.099,0,0,ce*.126),p.box(T,ce*.851,.718,se-.057,.065,.246,.108,0,-ce*.22,-ce*.09),x.box(w,ce*.245,.712,se-.051,.489,.166,.02);for(let C=0;C<4;C++)x.box(A,ce*.249,.65+.033*C,se-.067,.391,.01,.014);we(S,m,.024,[.713,.868,_e-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{J(p,T,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([W,te])=>{let C=se+.317-te;return[ee(W,.903,C+.031),ee(W,.88,C),ee(W,.853,C+.01),ee(W,.848,C+.067)]}),ce<0),x.box(w,ce*.525,.985,se-.036,.395,.157,.073);for(let W of[.444,.596])x.bar(A,.067,ee(W,.989,_e),ee(W,.989,_e-.034),18),f.put(new Rt(.048,.008,5,22),16773070,ce*W,.989,_e-.037),f.bar(16774374,.022,ee(W,.989,_e-.034),ee(W,.989,_e-.039),12);f.box(16756524,ce*.697,.984,_e-.027,.025,.082,.014),we(x,_,.024,[.133,.675,_e],[.733,.7,_e]);for(let W=0;W<3;W++)we(x,A,.008,[.13,.75+W*.036,_e],[.666,.75+W*.036,_e])}if(d||we(g,M,.023,[.498,.533,se+.386],[.599,.634,se-.044],[.764,.684,se-.038]),u){x.box(w,ce*.558,.704,2.006,.228,.109,.065);for(let W of[.684,.715])we(g,M,.006,[.47,W,2.041],[.646,W,2.041]);f.box(11726591,ce*.558,.739,2.041,.17,.008,.007)}else if(d)for(let W of[.487,.629])x.bar(w,.069,ee(W,.714,1.858),ee(W,.714,2.016),24),g.bar(M,.065,ee(W,.714,2.015),ee(W,.714,2.035),24),x.bar(w,.052,ee(W,.714,2.035),ee(W,.714,2.041),24);else we(x,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),we(g,M,.088,[.558,.714,1.931],[.558,.714,2.035]),we(x,w,.07,[.558,.714,2.03],[.558,.714,2.041]);x.put(new Rt(.052,.014,6,14),16007439,ce*.331,.55,1.974);for(let W of[.074,.224,.369])x.box(_,W*ce,.528,1.819,.027,.133,.342,-.15);if(u){let W=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];we(x,_,.066,...W),we(f,16720392,.019,...W.map(([te,C,H])=>[te,C,H+.065])),we(f,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let te=0;te<5;te++)we(x,A,.015,[.084,.792+te*.063,2.014],[.603,.815+te*.063,2.014]);we(g,m,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),we(x,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(d)x.box(w,ce*.566,1.081,1.93,.468,.159,.037),Me(S,w,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),we(f,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),we(f,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),we(f,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),we(p,T,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),we(f,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),x.box(_,ce*.422,1.707,.107,.052,.112,.094);else if(x.bar(w,.121,ee(.63,1.075,1.83),ee(.63,1.075,1.934),24),f.put(new Rt(.088,.019,6,24),16718089,ce*.63,1.075,1.943),f.box(16760183,ce*.63,1.074,1.947,.104,.017,.013),!h){for(let te=0;te<4;te++)x.box(A,ce*.214,.809+.046*te,1.924,.419,.012,.021);we(p,T,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(we(x,A,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),x.box(_,ce*.913,1.554,1.881,.032,.145,.21,-.095),we(x,A,.031,[.73,.602,1.652],[.71,.658,h?2.286:1.995],[0,.658,h?2.286:1.995]),h){we(x,A,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),we(x,A,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let te of[.189,.784])we(x,A,.031,[.467,1.659,te],[.467,1.795,te]);for(let te of[1.79,1.931])we(x,_,.02,[.642,te,.061],[.642,te,.944]);for(let te of[.061,.33,.65,.944])we(x,_,.017,[.642,1.794,te],[.642,1.932,te]);x.box(6119492,.295*ce,1.977,.521,.542,.342,.664),x.box(3159597,.295*ce,2.086,.521,.558,.035,.688);for(let te of[.103,.263,.423])x.box(_,te*ce,1.972,.521,.04,.367,.682);for(let te of[.241,.74])x.box(_,.298*ce,1.974,te,.555,.37,.038);for(let te of[.324,.63])x.box(M,.581*ce,2.078,te,.017,.074,.051)}}}if(d){x.box(w,0,1.79,.108,1.198,.114,.139);for(let ce=-6;ce<=6;ce++)g.bar(M,.042,[ce*.086,1.79,.03],[ce*.086,1.79,.041],10),f.bar(14809087,.033,[ce*.086,1.79,.021],[ce*.086,1.79,.031],10);x.box(_,0,1.256,-.86,.667,.095,.611,.127),x.box(w,0,1.308,-1.168,.59,.065,.022),p.box(m,0,1.007,1.908,.683,.267,.058),x.box(w,0,.995,1.956,.598,.164,.034);for(let ce=-1;ce<=1;ce++)g.box(A,0,.995+ce*.041,1.978,.559,.009,.009)}if(u||(x.box(_,0,1.564,1.886,1.821,.045,.202,-.1),p.box(d?m:T,0,1.568,1.98,1.808,.042,.027),f.box(16718856,0,1.539,1.981,.515,.016,.013)),h){let ce=a(3355444,!1,1,0);ce.rotation.y=-P/2,ce.position.set(0,1.004,2.028),l.add(ce);for(let ee of[1.79,1.931])for(let we of[.061,.944])x.bar(_,.019,[-.649,ee,we],[.649,ee,we]);x.box(_,0,1.853,.027,1.236,.098,.059);for(let ee=-10;ee<=10;ee++)f.box(16772286,ee*.054,1.858,-.004,.041,.053,.014)}for(let[ce,ee]of[[x,i],[p,r],[g,t],[y,c],[f,o],[S,r]]){let we=ce.finish(ee);we.castShadow=ee!==o,we.receiveShadow=ee!==o,d&&(we.scale.y=.927),l.add(we)}return l}var{sin:Ro,cos:Mf,PI:ux,min:Bw,max:Lr}=Math,Tf=q,OS=new Tf(0,1,0);function BS(n,e,t,i,r=!1){n.position.copy(e),i.subVectors(t,e),r||(n.scale.y=i.length()),n.quaternion.setFromUnitVectors(OS,i.normalize())}var hx=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function fx(n,e,t){let i=new Tf,r=new Tf,s=new Tf,o=0,c=0,a=0,l=0,u=0,h=0,d,p=0,g=0,y=0;return(x,f)=>{if(!f&&d!==void 0)return;let S=hx[x.suspension]||hx[0],T=d===void 0||x.s<d-4||x.s>d+22;T&&(o=c=a=l=u=h=y=0,p=x.v,g=x.vy);let m=De(f,0,.075),v=Ro(x.yaw),_=Mf(x.yaw),A=Ro(x.pitch),w=Mf(x.pitch),M=Ro(x.roll),b=Mf(x.roll),R=De((x.v-p)/Math.max(.001,m),-29,23),D=De((x.vy-g)/Lr(.001,m),-10,24);p=x.v,g=x.vy,d=x.s;let E=b*_-M*A*v,P=-M*A*_-b*v,N=M*w,B=-M*_-b*A*v,Y=-b*A*_+M*v,J=b*w,ge=0,se=0,ve=0;for(let Se of e){let I=Se.d*.931,le=Se.z;Se.baseX=x.x-le*w*v,Se.baseS=x.s-le*w*_;let be=Se.baseX+I*E+t*B,j=Se.baseS+I*P+t*Y,re=(Pe(be+.22,j)-Pe(be-.22,j))/.44,Te=(Pe(be,j+.22)-Pe(be,j-.22))/.44;Se.radiusY=t/Math.sqrt(1+re*re+Te*Te),Se.baseX+=re*Se.radiusY,Se.baseS+=Te*Se.radiusY;let xe=Pe(be+re*Se.radiusY,j+Te*Se.radiusY);Se.axisY=Lr(.55,J-re*B-Te*Y),Se.axisX=N-re*E-Te*P,Se.ground=(xe-x.y+Se.radiusY+le*A-I*N-t*J)/Se.axisY,Se.bump=le<0?S.front:S.rear,Se.contact??={x:0,s:0,y:0,gap:0,load:0};let _e=De(x.v/14,0,1)*(.019*Ro(j*.438+be*.63)+.012*Ro(j*.882-be*1.27)),ze=Se.ground+_e;le<0?ge+=ze*.5:se+=ze*.5,ve+=ze*Se.d*.25}let ce=De(1-x.air*9,0,1),we=De((ge-se)*.32,-.155,.155)*ce+R*.00164*ce,Me=De(ve*.8+x.steer*De(x.v*.003,0,.103),-.16,.16)*ce,Z=De((ge+se)*.47-D*.00275,-.071,.105)*ce;!T&&x.land>y+.06&&(c-=x.land*(5.25+7*S.ride),l+=De(ge-se,-.3,.3)*x.land*3),y=x.land;let $=Math.max(1,Math.ceil(m*180)),fe=m/$;for(let Se=0;Se<$;Se++)c+=((Z-o)*S.rate-c*S.damping)*fe,o+=c*fe,l+=((we-a)*205-l*(14+S.damping*.42))*fe,a+=l*fe,h+=((Me-u)*146-h*(10+S.damping*.39))*fe,u+=h*fe;let ye=-.3,oe=-.3;for(let Se of e){Se.bias=Se.d*.93*Ro(u)*Mf(a)-Se.z*Ro(a);let I=Se.ground-Se.bias-Se.bump;Se.z<0?ye=Lr(ye,I):oe=Lr(oe,I)}let Ie=Lr(ye,oe);if(o<Ie&&(o=Math.min(.33,Ie),c<0)){let Se=De((oe-ye)/.14,-1,1);l+=c*Se*.56/Math.abs(e[0].z),c*=.62*Math.abs(Se)-.13}n.position.y=o+S.ride,n.rotation.set(a,0,u),n.updateMatrix();for(let Se of e){let{w:I,d:le,z:be,lower:j,upper:re,spring:Te,sleeve:xe,blade:_e}=Se,ze=o+Se.bias,Xe=De(Se.ground-ze,-S.drop,Se.bump)-S.ride,z=Math.sqrt(Lr(.18,.682**2+.068**2-(Xe-.068)**2)),L=le*(z-.682)*Se.axisX/Se.axisY,ne=De(Se.ground-ze-L,-S.drop,Se.bump);T&&(Se.stroke=ne,Se.rate=0,Se.spin=0);let W=Se.stroke;for(let me=0;me<$;me++)if(Se.rate+=((-S.drop-Se.stroke)*404-Se.rate*S.shock)*fe,Se.stroke+=fe*Se.rate,Se.stroke<=ne){Se.stroke=ne,Se.rate=De((ne-W)/Lr(.001,m),-3,0);break}let te=Se.stroke-S.ride,C=le*(.931+Math.sqrt(Lr(.18,.682**2+.068**2-(te-.068)**2))-.682),H=t+ze+Se.stroke,k=Se.contact;k.x=Se.baseX+C*E+H*B,k.s=Se.baseS+C*P+H*Y,k.y=Pe(k.x,k.s),k.gap=Lr(0,x.y+C*N+H*J-be*A-Se.radiusY-k.y);let X=(Se.stroke-W)/Lr(.001,m),U=1+Se.stroke*2.6+X*.124;k.load=De(U,.03,2.15)*De(1-k.gap/.018,0,1),Se.spin=(Se.spin-le*x.v*m/t)%(2*ux),I.position.set(C,H,be),I.rotation.set(Se.spin,(le<0?ux:0)+(be<0?-x.steer*.37:0),le*te*.196,"ZYX");let O=(me,Q,de,G,he,ie,Re,Ce=!1)=>{i.set(le*Q,de,G).applyMatrix4(n.matrix),r.set(C-le*he,H+ie,be+Re),BS(me,i,r,s,Ce)};O(j,.159,.462,be,.09,-.054,0),O(re,.291,.646,be,.128,.083,0),_e&&O(_e,.555,.497,.417,.119,-.066,.048);let V=be<0?-1:1,K=be<0?1.043:1.167;O(Te,.596,K,be+V*.136,.194,-.036,V*.114),O(xe,.596,K,be+V*.136,.194,-.036,V*.114,!0)}}}function ec(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},c=n[0].morphTargetsRelative,a=new it,l=0;for(let u=0;u<n.length;++u){let h=n[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,p,u),l+=p}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[d].attributes.position.count}a.setIndex(h)}for(let u in s){let h=dx(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let d=0;d<h;++d){let p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][d]);let g=dx(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(g)}}return a}function dx(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),c=new st(o,t,i),a=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=a/t;for(let d=0,p=u.count;d<p;d++)for(let g=0;g<t;g++){let y=u.getComponent(d,g);c.setComponent(d+h,g,y)}}else o.set(u.array,a);a+=u.count*t}return r!==void 0&&(c.gpuType=r),c}var ct=2106155,Gt=1053979,wl=10266030,Fs=16774607,Ns=q,Al=new _t({vertexColors:!0,roughness:.58,metalness:.13}),wf=new Et({vertexColors:!0});function Jt(){let n=[];function e(s,o,c,a,l,u=0,h=0,d=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(h).rotateZ(d),s.translate(c,a,l);let p=new Ye(o),g=new Float32Array(s.attributes.position.count*3);for(let y=0;y<g.length;y+=3)p.toArray(g,y);s.setAttribute("color",new st(g,3)),n.push(s)}function t(s,o,c,a,l,u,h,...d){e(new Tn(l,u,h),s,o,c,a,...d)}function i(s,o,c,a,l=7,u=o){let h=new Ns(...a).sub(new Ns(...c));e(new Rr(u,o,h.length(),l),s,...c.map((d,p)=>(d+a[p])/2),new rn().setFromUnitVectors(new Ns(0,1,0),h.normalize()))}function r(s=Al){let o=new rt(ec(n),s);return o.castShadow=s===Al,o.receiveShadow=!0,n=[],o}return{put:e,box:t,bar:i,finish:r}}var Jp=new Map,Kp=new Map,gx=["07","21","46","13","88"],Ur=new _t({vertexColors:!0,metalness:.72,roughness:.243}),xx=new _t({vertexColors:!0,side:Mt,roughness:.208,metalness:.28}),n0=new _t({vertexColors:!0,roughness:.94});var xn=2369322,Ze=4933961,nc=1184535,Ht=12105391,{PI:gt,sin:Wt,cos:Rn}=Math,tc={value:null};function zS(n){if(tc.value&&(!n||tc.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,i=Af(n?4096:2048,n?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let c=0;c<1850;c++){let a=t()*s,l=t()*o,u=(t()*39+2)*o/512,h=r.createRadialGradient(a,l,0,a,l,u);h.addColorStop(0,"#9628008a"),h.addColorStop(1,"#3c200000"),r.fillStyle=h,r.fillRect(a-u,l-u,u*2,u*2)}for(let c=0;c<42e3;c++){let a=t()*s,l=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=c%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(a,l,u,u*.63)}for(let c=0;c<(n?1300:550);c++){let a=t()*s,l=t()*o;r.strokeStyle=c%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(a,l),r.lineTo(a+t()**3*84+4,l+t()*13-6),r.stroke()}});i.wrapS=i.wrapT=Ar,i.colorSpace=hr,tc.value?.dispose(),tc.value=i}function ic(n,e){n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}Ur.onBeforeCompile=n=>ic(n,".95");function Cl(n,e){let t=n.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=i=>{i.uniforms.raidWearMap=tc,i.vertexShader=`varying vec3 vRaidPos;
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
  `),(n===xx||n===Ur||n===Al)&&ic(i,(n===Al?".39":n===Ur?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var i0=Cl(Al,.76),vx=Cl(Ur,.58),yx=Cl(xx,.69),VS=Cl(Ur,.93),El=Cl(new _t({vertexColors:!0,side:Mt,metalness:.83,roughness:.187}),.24),GS=El.onBeforeCompile;El.onBeforeCompile=n=>{GS(n),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var t0=new _t({vertexColors:!0,metalness:.21,roughness:.24});t0.onBeforeCompile=n=>{ic(n,".91"),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function Po(n,e,t){let i=e.finish(t);return i.castShadow=t!==wf,n.add(i),i}function mt(n,e,...t){let i=[];for(let s=2;s<t.length;s++)i.push(...t[0],...t[s-1],...t[s]);let r=new it;r.setAttribute("position",new je(i,3)),r.computeVertexNormals(),n.put(r,e,0,0,0)}function Af(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let r=new En(i);return r.colorSpace=At,r.anisotropy=4,r}function px(n,e,t,i,r,s,o,c=0,a=0){let l=new rt(new Zt(s,o),new _t({map:e,roughness:.332,metalness:.12}));if(l.material.onBeforeCompile=u=>ic(u,".51"),c){let u=l.geometry.attributes.position;for(let h=0;h<u.count;h++)u.setY(h,u.getY(h)-u.getX(h)*Math.sign(c)*.087)}l.position.set(t,i,r),l.rotation.set(a,c,0,"YXZ"),l.receiveShadow=!0,n.add(l)}function HS(n,e){let t="#"+e.toString(16).padStart(6,"0");return Af(1024,512,(i,r,s)=>{let o=221+n*211,c=()=>(o=o*16807%2147483647)/2147483647,a=(u,h,d,p,g,y,x=y)=>{i.fillStyle=u,i.beginPath(),i.moveTo(h,d),i.lineTo(h+p,d-g),i.lineTo(h+p+x,d-g),i.lineTo(h+y,d),i.fill()};i.fillStyle=t,i.fillRect(0,0,r,s),a("#19191c",-680,568,1320,604,710,774),a("#f4eadb",-225,484,569,285,160,0),a("#131518",-268,297,929,334,58,393),a("#f2e5c9",103,158,640,184,16,185),a("#14151a",96,538,829,323,95,203),a("#f4eadb",501,499,626,195,91,11),a("#1c1a19",658,525,632,491,43,94),a("#1b1915",791,488,537,471,41,54),i.save(),i.translate(497,253),i.transform(1,-.09,-.19,1,0,0),i.fillStyle="#161819",i.fillRect(-247,-184,497,359),i.fillStyle="#fff0cb",i.fillRect(-234,-173,468,335),i.fillStyle="#141719",i.textAlign="center",i.font="1000 372px Head, sans-serif",i.fillText(gx[n],0,128,432),i.restore(),i.fillStyle="#121415",i.fillRect(22,432,334,59),i.font="bold 37px sans-serif",i.fillStyle="#fff1dc",i.fillText(er[n].name.toUpperCase()+"   /   SSV",36,475,304),i.fillStyle="#171717",i.fillRect(718,408,276,63),i.fillStyle="#fff3df",i.font="italic 900 50px Head, sans-serif",i.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let h of[28,s-32])i.fillStyle="#201e1c",i.beginPath(),i.arc(u,h,11,0,2*gt),i.fill(),i.fillStyle="#b8b5af",i.beginPath(),i.arc(u-1,h-1,8,0,2*gt),i.fill();let l=i.createLinearGradient(0,245,0,s);l.addColorStop(0,"rgba(53,35,26,0)"),l.addColorStop(1,"rgba(88,53,33,.6)"),i.fillStyle=l,i.fillRect(0,0,r,s);for(let u=0;u<370;u++){i.strokeStyle=u%3?"#e2b98f55":"#211a17aa",i.lineWidth=c()**4*3+.6;let h=c()*r,d=c()*s;i.beginPath(),i.moveTo(h,d),i.lineTo(h+c()**4*133,d-13*c()),i.stroke()}i.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let h=c()**5*4+.5;i.fillRect(c()*r,s-s*c()**1.8,h,h*.6)}})}var jp,_x=n0.clone();_x.onBeforeCompile=n=>{jp||(jp=Af(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let i of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(i.length-1));for(let r of i)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(gt)}for(let i=0;i<72;i++)e.fillStyle=i%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(gt/36)})),n.uniforms.tireArtwork={value:jp},n.uniforms.raidWearMap=tc,n.vertexShader=`varying vec3 vTire;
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
 `)};function WS(n,e,t,i){let r=e?.252:.21,s=e?.227:.17,o=i?48:24,c=14868441,a=3421754,l=1118743,u=(y,x)=>n.put(new cr(x.map(([f,S])=>new Oe(S,f)),o),y,0,0,0,0,0,-gt/2),h=(y,x,f,S,T=0,m=0,v=8)=>{let _=m*Rn(T),A=m*Wt(T);n.bar(y,x,[f,_,A],[S,_,A],v)};h(l,r-.006,-.128,.049,0,0,o),h(7827819,s*.88,.049,.061,0,0,o),h(2697003,s*.64,.061,.068,0,0,o),u(a,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(c,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let d=e?5:t?12:8,p=e?12302512:t?11118498:1579292,g=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let y=0;y<d;y++){let x=y*gt*2/d,f=Rn(x),S=Wt(x),T=(m,v,_)=>[v,m*f-_*S,m*S+_*f];for(let m=1;m<g.length;m++){let[v,_,A]=g[m-1],[w,M,b]=g[m];if(mt(n,p,T(v,_,-A),T(w,M,-b),T(w,M,b),T(v,_,A)),!!i)for(let R of[-1,1]){let D=[T(v,_,A*R),T(w,M,b*R),T(w,M-.008,(b+.006)*R),T(v,_-.008,(A+.006)*R)],E=[D[3],D[2],T(w,M-.039,b*R),T(v,_-.039,A*R)];mt(n,e?c:t?13420997:a,...R>0?D:D.reverse()),mt(n,a,...R>0?E:E.reverse())}}i&&e&&mt(n,a,T(.094,.114,-.005),T(.18,.146,-.004),T(.219,.147,0),T(.18,.146,.004),T(.094,.114,.005))}if(h(p,e?.067:.085,.064,t?.127:.11,0,0,i?24:12),h(a,.039,.108,.141,0,0,i?20:10),h(t?c:l,.031,.14,.148,0,0,i?20:10),i){let y=e?5:6;for(let x=0;x<y;x++){let f=(x+.5)*2*gt/y;h(l,.012,.108,.128,f,.053,8),h(c,.008,.128,.139,f,.053,6)}for(let x=0;x<24;x++){let f=x*gt/12;h(l,.005,.061,.062,f,s*.785,6)}}if(!e)for(let y=0;y<(i?24:12);y++){let x=y*2*gt/(i?24:12);h(a,.008,.151,.156,x,.19,6),i&&h(c,.0055,.156,.161,x,.19,6)}}function r0(n,e=!0,t=0,i=0){let r=t===2,s=t===1&&i===2,o=t?"race-"+t+"-"+s+"-"+e:n+(e?16777216:0);if(Jp.has(o))return Jp.get(o).clone();let c=new Ot,a=Jt(),l=Jt(),u=Jt(),h=r?.244:.196,d=[[h,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[h,.128],[h,-.128]];a.put(new cr(d.map(v=>new Oe(...v)),e?48:24),2697001,0,0,0,0,0,-gt/2);let p=(v,_,A)=>{let w=[],M=v.length;for(let E of[0,1])for(let[P,N]of v){let B=E?.87:1.04;P=_+(P-_)*B,N=A+(N-A)*B;let Y=.448-.86*Math.max(0,Math.abs(P)-.027)**2-5*Math.max(0,P-.109)**2-.041*(1-E);w.push(P,Y*Rn(N/.44),Y*Wt(N/.44))}let b=new it,R=[];for(let E=0;E<M;E++){let P=(E+1)%M;R.push(E,P,M+P,E,M+P,M+E),E>1&&R.push(M,M+E-1,M+E)}b.setAttribute("position",new je(w,3)),b.setIndex(R);let D=b.toNonIndexed();return D.computeVertexNormals(),D},g=p(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),y=p(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),x=p([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),f=r?e?32:23:t===1?e?28:20:e?30:21;for(let v=0;v<f;v++){let _=v*2*gt/f;for(let A of[-1,1]){let w=_+(A===1?0:gt/f),M=(b,R,D)=>{let E=new rn().setFromEuler(new Xn(D,A<0?gt:0,0));u.put(b.clone(),R,0,0,0,E)};M(g,v%4===1?5260859:4340791,w),M(y,4209462,w+.058*A),e&&!(v%2)&&M(x,3617325,w-.035*A),(e||!(v%3))&&u.box(3552047,.153*A,.362*Rn(w),.362*Wt(w),.018,t===1?.092:.068,t===1?.046:.032,w)}}if(t)WS(l,r,s,e);else{l.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),l.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(l.put(new Rt(.161,.009,6,36),1578777,.122,0,0,0,gt/2),l.put(new Rt(.183,.013,6,36),3486258,.138,0,0,0,gt/2),l.put(new Rt(.202,.006,6,44),Ht,.152,0,0,0,gt/2),l.bar(1775896,.032,[.16,0,0],[.171,0,0],16),l.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),l.bar(nc,.094,[.096,0,0],[.125,0,0],16),l.bar(Ht,.048,[.125,0,0],[.162,0,0],12);for(let v=0;v<10;v++){let _=v*gt/5;if(l.box(4472376,.124,.13*Rn(_),.13*Wt(_),.043,.134,.033,_),!!e){l.box(10062969,.147,.12*Rn(_),.12*Wt(_),.007,.111,.009,_),l.bar(nc,.01,[.097,.121*Rn(_+.29),.121*Wt(_+.29)],[.102,.121*Rn(_+.29),.121*Wt(_+.29)],7);for(let A of[0,.5]){let w=_+A*gt/5;l.bar(14931911,.007,[.151,.196*Rn(w),.196*Wt(w)],[.164,.196*Rn(w),.196*Wt(w)],5)}}}if(l.put(new Rt(.191,.02,e?6:4,e?36:20),n,.14,0,0,0,gt/2),e){a.put(new Rt(.26,.006,4,36),6641740,.149,0,0,0,gt/2),a.put(new Rt(.32,.005,4,36),5984840,.155,0,0,0,gt/2);for(let v=0;v<6;v++){let _=v*gt/3;l.bar(14538185,.011,[.126,.071*Rn(_),.071*Wt(_)],[.151,.071*Rn(_),.071*Wt(_)],6)}}}let S=Po(c,a,_x),T=u.finish(n0),m=S.geometry;return S.geometry=ec([m,T.geometry]),m.dispose(),T.geometry.dispose(),Po(c,l,Ur),Jp.set(o,c),c.clone()}function mx(n,e,t,i,r,s,o,c,a){let l=c?.882:1.002,u=a?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,c?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,c?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,c?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,l+.086,1.003],[-1.752,.801,l+.081,.64,l+.019,l-.091]],h;for(let[g,y,x,f,S,T]of u){let m=(b,R)=>[b*r,R,g],v=a?(g-.574)/1.153:-g-.753,_=(b,R)=>m(f+(y-f)*b,S+(x-S)*b+R),A=.27+.32*v,w=.11-.083*v,M=[m(f,S),_(A-w,.023),_(A,.028),_(A+.036,.033),_(.721,.033),m(y-.044,x+.008),m(y-.016,x-.006),m(y+.002,x-.033),m(y+.006,T+.036),m(y+.003,T),m(y-.036,T-.012),m(f-.015,T-.014)];if(h){let b=[s,ct,o===2?Ze:16378313,s,s,s,s,xn,Gt,ct,Gt,ct];for(let R=0;R<M.length;R++){let D=(R+1)%M.length;mt(n,b[R],h[R],M[R],M[D],h[D])}e.bar(Ze,.011,h[9],M[9],6),e.bar(o===2?Ht:16444624,.005,h[7],M[7],5),(a||v<.87)&&e.bar(Ze,.007,h[4],M[4],6)}else mt(n,xn,...M);if(e.bar(Ht,.01,m(y-.006,T+.032),m(y+.012,T+.032),6),v>.16&&v<.94){let[b,R,D]=M[4];e.bar(nc,.016,[b,R-.004,D],[b,R+.003,D],9),e.bar(Ht,.009,[b,R+.002,D],[b,R+.009,D],6)}h=M}if(mt(n,s,...h),!a){mt(n,Gt,[r*.68,l+.051,-1.756],[r*.805,l+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let d=1.754;mt(n,ct,[r*.462,1.209,d],[r*.77,1.253,d],[r*.961,1.231,d],[r*.922,1.092,d],[r*.682,1.029,d],[r*.46,1.107,d]),t.box(Gt,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let p=(g,y,x,f,S=.014,T=16720138)=>i.bar(T,S,[g*r,y,d+.01],[x*r,f,d+.01],7);if(p(.542,1.169,.898,1.202,.019),p(.898,1.202,.881,1.129,.018),c)p(.881,1.128,.716,1.077);else for(let g=0;g<4;g++)p(.65+.054*g,1.106+.005*g,.69+.054*g,1.11+.005*g,.011);for(let g=0;g<9;g++)i.box(16756096,r*(.566+.038*g),1.171+.00355*g,d+.03,.028,.009,.006,0,0,r*.096);p(.929,1.203,.912,1.149,.009,16747560),e.bar(Ze,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(Ze,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function bx(n){if(Kp.has(n))return Kp.get(n).clone();let e=new Ot,t=Jt(),i=Jt(),r=Jt(),s=Jt(),o=n===2?15857147:er[n]?.color??16278802,c=n===1||n===3,a=c?1.697:n===2?1.894:1.783,l=c?.69:.655,u=c?-.38:-.44,h=c?.64:.55,d=c?.774:.752,p=HS(n,o);t.box(Gt,0,.56,-.127,1.13,.25,2.64),t.box(Ze,0,.424,-.12,.94,.04,2.74),t.box(xn,0,.823,.14,1.39,.446,1.53),t.box(ct,0,.965,-.713,1.32,.22,.39),t.box(nc,0,.837,.985,.891,.498,.83),t.bar(Ze,.167,[0,.569,1.178],[0,.569,1.702],12,.145),i.bar(Ze,.117,[-.415,.554,1.335],[.415,.554,1.335],12),i.bar(Ze,.033,[-.402,.611,1.842],[.402,.611,1.842],10),i.box(Ze,0,.579,1.447,.53,.367,.43),t.box(nc,0,.625,1.682,.471,.287,.063),i.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let m of[-1,1]){let v=m*d,_=m*l;mx(r,i,t,s,m,o,n,c,!1),n!==2&&mx(r,i,t,s,m,o,n,c,!0),mt(r,9998985,[0,.391,-1.327],[m*.46,.409,-1.344],[m*.367,.619,-1.879],[0,.618,-1.901]),i.bar(Ht,.014,[m*.371,.618,-1.882],[0,.618,-1.908],8);for(let E=0;E<3;E++){let P=m*(.056+.112*E);i.bar(Ze,.014,[P,.597,-1.85],[P,.59,-1.871],6),i.bar(wl,.01,[P,.59,-1.87],[P,.582,-1.879],6),t.bar(Gt,.02,[P,.568,-1.785],[P,.506,-1.642],7)}for(let E=0;E<7;E++)i.box(7829881,m*(.021+E*.045),.798,-1.794,.008,.226,.008);mt(r,Ze,[0,.384,1.351],[m*.384,.414,1.26],[m*.273,.521,1.796],[0,.508,1.808]),mt(r,xn,[0,.508,1.808],[m*.273,.521,1.796],[m*.406,.641,1.776],[0,.692,1.796]),mt(r,8682608,[0,.478,1.811],[m*.243,.497,1.81],[m*.34,.588,1.828],[0,.591,1.836]);for(let E=0;E<3;E++){let P=m*(.047+E*.081);i.bar(Gt,.024,[P,.541,1.811],[P,.548,1.832],8),i.bar(14538690,.012,[P,.541,1.832],[P,.545,1.838],6)}i.bar(Ze,.033,[m*.396,.61,1.843],[m*.58,.785,1.716],10),i.bar(Ze,.033,[m*.578,.782,1.72],[m*.578,.877,1.407],10),t.box(nc,m*.217,.601,1.85,.089,.097,.072),i.bar(Ht,.019,[m*.157,.604,1.895],[m*.281,.604,1.895],8),t.put(new Rt(.054,.013,6,16),n===2?15832074:14233612,m*.219,.551,1.892,.111);for(let E=0;E<3;E++)t.box(Gt,.111*m,.677+.021*E,1.809,.195,.012,.023);i.bar(Ze,.034,[.799*m,.502,-.714],[.799*m,.502,.718],8);for(let E of[-.737,.737])i.bar(Ze,.031,[.802*m,.503,E],[.613*m,.527,E*1.103],8);t.bar(ct,.045,[v*.77,.52,-.882],[v,.53,.869]),t.bar(3618362,.036,[v,.537,-.96],[v,.538,.83]),t.bar(ct,.035,[v,1.09,-.957],[_,a,u]),t.bar(ct,.033,[_,a,u],[_,a,h]),t.bar(ct,.035,[_,a,h],[v,.78,.76]),t.bar(ct,.032,[_,a,h],[v*.84,1.11,1.415]),t.bar(ct,.026,[_,a,h],[-_,1.017,.582]),t.bar(ct,.021,[v,1.017,-.76],[v,1.15,.602]),t.bar(ct,.024,[v*.82,1.196,.66],[v*.68,1.13,1.542]),mt(r,o,[v,.583,-.711],[v,.58,.572],[v,1.204,.735],[v,1.051,-.843]),mt(r,2763564,[v,.58,-.72],[v,.58,.592],[v*.71,.43,.73],[v*.71,.43,-.53]),mt(r,ct,[v,1.06,-.83],[v,1.211,.742],[v*.82,1.113,.642],[v*.82,1.025,-.794]),mt(r,xn,[v,.59,.56],[v,1.206,.742],[v*.79,1.049,1.47]),px(e,p,v+m*.004,.876,-.029,1.129,.469,m*gt/2);for(let E=0;E<4;E++)i.bar(wl,.012,[v,.623,E*.335-.58],[v+m*.018,.623,E*.335-.58],6);let A=(E,P)=>{let N=l+(d-l)*P,B=u+(h-u)*E;return[N*m,a-.006-(a-1.071-E*.123)*P,B+(E*.732+(1-E)*-.915-B)*P]};for(let E=1;E<8;E++)t.bar(2500136,.01,A(E/8,0),A(E/8,1),5);for(let E=1;E<5;E++)t.bar(2434087,.011,A(0,E/5),A(1,E/5),5);t.bar(ct,.025,[v,1.204,.713],[v*.896,a-.018,h]),t.bar(ct,.032,[v,1.07,-.92],[v,1.084,-.756]),t.bar(ct,.023,[v*.862,.869,1.152],[v,1.193,.591]),mt(r,xn,[v,.673,.561],[m*.795,1.22,.691],[m*.886,1.18,.928],[m*.807,.94,.861]);for(let E=0;E<4;E++)i.bar(Ze,.015,[m*(.776+E*.006),.919+E*.065,.638],[m*(.812+E*.021),.983+E*.065,.841],5);let w=c?.882:1.002;mt(r,o,[0,1.113,-.894],[v*.85,1.152,-.898],[v*.91,w+.036,-1.72],[0,w,-1.79]),mt(r,o,[v*.85,1.152,-.898],[v*.91,w+.036,-1.72],[.594*m,w+.055,-1.709],[.595*m,1.17,-.911]),mt(r,ct,[0,1.124,-.903],[m*.235,1.143,-.9],[m*.163,w+.033,-1.71],[0,w+.022,-1.8]),mt(r,ct,[v*.91,w+.036,-1.72],[0,w,-1.79],[0,w-.158,-1.783],[v*.91,w-.121,-1.741]),t.bar(ct,.023,[0,1.103,-.909],[v,1.132,-.9]),mt(r,xn,[v*.845,1.152,-.898],[m,1.135,-1.084],[v,.599,-.691],[v,1.05,-.84]),mt(r,xn,[v*.92,w+.036,-1.72],[m*.36,w,-1.795],[m*.31,.658,-1.789],[m*.685,.867,-1.747]);let M=(E,P)=>[E*m,w+P,-1.855+.095*E];mt(r,Gt,M(.368,-.046),M(.81,.069),M(.761,-.038),M(.484,-.154)),i.bar(Ze,.015,M(.368,-.046),M(.81,.069),7),t.box(Gt,.591*m,w-.043,-1.729,.39,.124,.113,0,.109*m,.27*m),i.bar(Ze,.018,[.396*m,w-.139,-1.825],[.793*m,w-.037,-1.786],9);for(let E=0;E<3;E++){let P=.555+E*.084;t.bar(6314326,.03,[m*P,w-.073+E*.022,-1.764],[m*P,w-.073+E*.022,-1.803+.009*E],10),s.bar(16774874,.019,[m*P,w-.072+E*.022,-1.803+.009*E],[m*P,w-.072+E*.022,-1.812+.009*E],9)}let b=Math.atan((1.113-w)/.896),R=(E,P,N)=>[m*E,1.112-(1.113-w)*P+N,-.896-.894*P];t.bar(Ze,.014,R(.572,.03,.042),R(.591,.936,.037),7);for(let E of[.13,.802])i.bar(Ht,.028,R(.498,E,.027),R(.498,E,.037),12),t.bar(Gt,.017,R(.498,E,.036),R(.498,E,.042),10);t.box(ct,...R(.372,.456,.025),.184,.029,.319,-b);for(let E=0;E<5;E++)i.box(Ze,...R(.372,.323+.066*E,.048),.16,.012,.041,-b-.358);if(s.bar(Fs,.011,M(.41,-.05),M(.758,.04),7),s.bar(Fs,.009,M(.759,.04),M(.724,-.027),7),s.bar(Fs,.009,M(.424,-.056),M(.489,-.124),7),mt(r,ct,R(.537,.1,.057),R(.554,.83,.055),R(.272,.96,.045)),mt(r,Fs,R(.497,.742,.057),R(.527,.794,.058),R(.281,.96,.047)),t.bar(Ze,.037,[m*.529,.636,-1.816],[m*.39,.83,-1.863]),(n===0||n===2)&&(i.bar(n===2?Fs:Ze,.043,[m*.62,.59,-1.79],[m*.44,.93,-1.95],9),i.bar(n===2?Fs:Ze,.043,[m*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new Rt(.054,.014,6,13),15216141,m*.271,.59,-1.91,-.12)),n===1)for(let E=0;E<5;E++){let P=.425+.077*E;i.bar(Ze,.014,[m*P,w-.186+.027*E,-1.846],[m*(P+.05),w+.012+.026*E,-1.838],5)}n===3&&(mt(r,16775391,[m*.04,1.138,-.903],[m*.17,1.153,-.9],[m*.129,w+.049,-1.71],[m*.033,w+.034,-1.791]),i.bar(Ht,.04,[v*1.11,.571,-.705],[v*1.11,.55,.753],8)),t.bar(Gt,.021,[0,1.148,-.913],[d*m,1.148,-.913]),i.bar(Ze,.012,[m*.54,1.15,-.938],[m*.33,1.224,-.887]),t.bar(Gt,.013,[m*.063,1.172,-.915],[m*.64,1.273,-.845],6),t.bar(ct,.017,[v,1.22,-.638],[v*1.22,1.29,-.71]),t.box(Gt,v*1.226,1.292,-.71,.161,.106,.09,0,-m*.214),i.box(wl,v*1.226,1.292,-.661,.125,.08,.01,0,-m*.214),t.box(1448734,.361*m,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*m,1.32,.384,.272,.456,.025,-.15),t.box(ct,.365*m,1.131,.047,.42,.423,.311),t.put(new hn(.166,16,12),m>0?Ze:xn,.345*m,1.407,.031),t.put(new hn(.168,16,3,0,gt*2,.89,.184),o,.345*m,1.407,.031),i.put(new hn(.169,16,3,0,gt*2,1.87,.087),Ht,.345*m,1.407,.031),t.box(xn,.345*m,1.329,-.088,.179,.067,.114,.14),i.put(new hn(.17,16,5,-.16,gt+.32,1.12,.67),2699835,.345*m,1.407,.031,0,gt,0);for(let E of[-1,1])t.bar(E===1?o:xn,.048,[m*.347+E*.16,1.274,.017],[m*.347+E*.137,1.141,-.382]);let D=new Ei([new Ns(m*.321,.773,1.633),new Ns(m*.539,.811,1.691),new Ns(m*.62,1.16,1.412),new Ns(m*.568,1.321,1.104)]);t.put(new Is(D,14,.017,5,!1),2632493,0,0,0);for(let E=0;E<3;E++){let P=D.getPoint(E*.27+.24),N=D.getTangent(E*.27+.24).multiplyScalar(.018);i.bar(13420220,.021,P.clone().sub(N).toArray(),P.clone().add(N).toArray(),6)}t.bar(921876,.019,[v,1.046,-.826],[v,1.202,.737],8);for(let E of[-.64,.59]){i.box(Ze,v+m*.008,.813,E,.032,.171,.073);for(let P of[.762,.867])i.bar(Ht,.011,[v,P,E],[v+.029*m,P,E],6)}i.bar(9276035,.061,[v,1.121,.568],[v+.016*m,1.121,.568],14),t.bar(1645596,.043,[v+.016*m,1.121,.568],[v+.022*m,1.121,.568],12),i.box(8750212,v+.026*m,1.121,.568,.018,.013,.058);for(let E=0;E<6;E++){let P=E*.052;i.bar(E%2?11707281:7362629,.083,[m*(.336+P*.1),.87+P*.155,1.445+P],[m*(.338+P*.1),.873+P*.155,1.464+P],12)}for(let E=0;E<4;E++){let P=E*gt/2+.785;i.bar(15720647,.007,[m*.375+.078*Rn(P),.931+.077*Wt(P),1.856],[m*.377+.078*Rn(P),.934+.077*Wt(P),1.883],5)}i.bar(Ze,.061,[m*.414,.497,.417],[m*.62,.497,.417],10),i.bar(Ht,.024,[m*.616,.497,.417],[m*.65,.497,.417],6);for(let E of[-1,1]){let P=E*(c?1.37:1.327),N=P+E*.136,B=E<0?1.043:1.167;t.bar(ct,.053,[m*.424,.666,P],[m*.538,B,N],8),i.bar(Ze,.036,[m*.53,B,N],[m*.675,B,N],9),i.bar(Ht,.022,[m*.676,B,N],[m*.703,B,N],6);for(let Y of[-1,1])i.bar(Ze,.041,[m*.177,.462,P+.173*Y],[m*.378,.685,P+.174*Y],7)}i.bar(12956826,.046,[m*.563,.907,1.146],[m*.555,1.403,1.083],10);for(let E of[.965,1.35])t.box(ct,.558*m,E,1.114,.122,.04,.13);t.bar(2697516,.03,[m*.53,.636,1.592],[m*.48,1.192,1.799]),t.bar(2697516,.03,[m*.421,1.162,1.807],[m*.413,1.36,1.04]),t.bar(ct,.026,[m*.45,1.156,1.397],[m*.48,1.155,1.79]),i.bar(Ze,.03,[m*.223,.587,1.708],[m*.46,1.18,1.831]),i.bar(10718064,.079,[m*.327,.855,1.358],[m*.377,.934,1.862],14),i.bar(wl,.084,[m*.372,.929,1.826],[m*.377,.935,1.874],14),i.put(new Rt(.078,.01,7,22),13351330,.377*m,.936,1.877,-.143,.077*m),t.bar(197638,.07,[m*.376,.935,1.871],[m*.378,.937,1.88],22)}let g=Jt();mt(g,7574687,[-d,1.135,-.928],[d,1.135,-.928],[l,a-.027,u-.025],[-l,a-.027,u-.025]);let y=g.finish(new _t({vertexColors:!0,side:Mt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));y.material.forceSinglePass=!0,y.material.onBeforeCompile=m=>{ic(m,"3.8"),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(y),t.box(1514527,0,a-.092,u-.065,l*2,.098,.015,.666),t.bar(Gt,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new Rt(.156,.017,7,24),Ze,-.356,1.184,-.39,-.395),t.bar(Ze,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(xn,0,1.203,-.715,1.323,.127,.163,-.247);for(let m of[-1,1])t.bar(11352092,.026,[m*.327,1.338,.349],[m*.327,1.105,.577]),t.box(o,m*.259,.668,-1.877,.103,.037,.062),t.box(ct,m*.259,.661,-1.902,.047,.022,.031);t.box(Gt,0,.796,-1.724,.756,.304,.126);for(let m=0;m<5;m++)i.box(Ze,0,.695+.052*m,-1.795,.671,.016,.022);t.bar(ct,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(ct,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(ct,.035,[-l,a,u],[l,a,u]),t.bar(ct,.032,[-l,a,h],[l,a,h]),t.bar(ct,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(ct,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let m of[-1,1]){i.put(new Rt(.179,.012,5,22),8880765,m*.245,1.365,.812);for(let v=0;v<8;v++){let _=v*gt/4;t.box(Ze,m*.245+.105*Rn(_),1.365+.105*Wt(_),.801,.131,.052,.023,0,0,_+.29)}i.bar(2960946,.05,[m*.245,1.365,.81],[m*.245,1.365,.837],9)}t.box(xn,0,1.362,.659,1.012,.556,.192,.104);for(let m=-8;m<=8;m++)i.box(Ze,m*.057,1.356,.77,.01,.478,.018,.104);for(let m=-4;m<=4;m++)t.box(Gt,0,1.36+.051*m,.784+.005*m,.956,.018,.014);t.box(ct,0,a-.115,.701,1.285,.102,.061);for(let m of[-1,1])t.bar(ct,.026,[l*m,a,h],[.593*m,a-.106,.701]),i.bar(Ze,.016,[l*m,a,h],[.591*m,a-.233,.692]);t.box(xn,0,a-.044,(h+.701)/2,1.238,.115,.712-h);for(let m=-8;m<=8;m++)i.box(Ze,.065*m,a-.043,.715,.049,.014,.026);if(n===2&&t.box(ct,0,a-.209,.711,1.129,.128,.036),c)for(let m of[-1,1])s.box(16719893,.489*m,a-.11,.737,.214,.065,.021),s.box(16759393,.283*m,a-.11,.737,.134,.038,.021);else{s.box(16719885,0,a-.121,.737,1.16,.047,.021);for(let m=-9;m<=9;m++)s.box(16747888,m*.059,a-.121,.752,.042,.017,.009)}let x=r0(o),f=c?.521:.239,S=c?1.51:1.659;x.rotation.set(f,0,gt/2),x.position.set(0,1.363,S),e.add(x);for(let m of[-1,1]){let v=n===0?14907172:n===2?15247927:o,_=(M,b,R)=>[M*m,1.363+b*Rn(f)-R*Wt(f),S+b*Wt(f)+R*Rn(f)],A=[m*.188,1.197,S-.464];for(let M of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*m,.956,1.806]]){let[b,R,D]=A,[E,P,N]=M;i.box(v,b,(R+P)*.5,(D+N)*.5,.053,.012,Math.hypot(P-R,N-D)+.005,Math.atan2(R-P,N-D)),t.box(2631204,b+m*.013,(R+P)*.5,(D+N)*.5,.006,.014,Math.hypot(P-R,N-D)+.005,Math.atan2(R-P,N-D)),A=M}let w=_(.183,.183,.221);i.box(Ze,...w,.077,.028,.097,f);for(let M of[.179,.255])i.box(Ht,..._(.183,.208,M),.087,.015,.019,f);i.box(14140075,..._(.183,.215,.217),.036,.015,.057,f),i.bar(Ze,.026,[.277*m,1.151,S-.217],[.277*m,1.171,S+.221],8),i.bar(Ze,.022,[.277*m,1.171,S+.221],[m*.144,.942,1.791],8)}let T=Af(512,214,(m,v,_)=>{m.fillStyle="#191c1c",m.fillRect(0,0,v,_),m.fillStyle="#f7f1dc",m.font="italic 1000 195px sans-serif",m.textAlign="center",m.fillText("T"+gx[n],v/2,178,459);let A=m.createLinearGradient(0,37,0,_);A.addColorStop(0,"#9b6b3e00"),A.addColorStop(1,"#8e5831ac"),m.fillStyle=A,m.fillRect(0,0,v,_),m.fillStyle="#dfab6c80";let w=191;for(let M=0;M<1985;M++)w=w*16807%2147483647,m.fillRect(w%v,_-(w%186)**2/187,1+M%4,2);for(let M of[17,v-17])for(let b of[17,_-17])m.fillStyle="#b8b1a7",m.beginPath(),m.arc(M,b,8,0,2*gt),m.fill()});t.box(ct,0,.853,1.787,.495,.223,.085),px(e,T,0,.857,1.834,.472,.197),t.box(Gt,0,a+.004,(u+h)/2,l*2+.055,.035,h-u+.14),t.box(o,0,a+.035,(u+h)/2,l*2+.033,.029,h-u+.148);for(let m of[-1,1]){let v=[m*(l+.016),a+.049,u-.074],_=[m*(l+.016),a+.049,h+.074],A=[m*(l+.045),a+.011,u-.068],w=[m*(l+.045),a+.011,h+.068];mt(r,o,v,_,w,A),i.bar(Ze,.01,A,w,7);for(let M=0;M<4;M++){let b=u+M*(h-u)/3;i.bar(Ht,.01,[m*(l-.014),a+.049,b],[m*(l-.014),a+.055,b],6)}}for(let m of[-1,1])t.box(xn,m*(l-.072),a+.051,(u+h)/2,.087,.009,h-u+.145),t.box(16181710,m*(l-.133),a+.051,(u+h)/2,.015,.006,h-u+.145),mt(r,ct,[m*.41,a+.053,.453],[m*.29,a+.154,.518],[m*.29,a+.116,-.258],[m*.385,a+.054,-.341]),mt(r,Ze,[m*.29,a+.154,.518],[m*.29,a+.116,-.258],[0,a+.116,-.258],[0,a+.154,.518]),t.box(Gt,m*.49,a-.141,.71,.262,.153,.044);t.box(Gt,0,a+.064,.161,.58,.083,.744),t.box(Gt,0,a+.084,.557,.536,.098,.078);for(let m=0;m<4;m++)i.box(Ze,0,a+.061+m*.023,.598,.506,.011,.023,.412);t.box(ct,0,a+.104,-.285,.492,.07,.157);for(let m of[-1,1]){i.bar(Ze,.043,[m*.122,a+.124,.038],[m*.122,a+.124,-.637],10);for(let v of[-.573,-.479,-.39])i.bar(Ht,.048,[m*.122,a+.124,v],[m*.122,a+.124,v+.031],8);t.bar(Gt,.033,[m*.122,a+.124,-.635],[m*.122,a+.124,-.641],8)}t.box(Gt,0,a-.042,u-.114,1.083,.123,.127),i.bar(Ze,.014,[-.557,a+.023,u-.176],[.557,a+.023,u-.176],8);for(let m=0;m<6;m++){let v=(m-2.5)*.176;i.box(Ze,v,a-.042,u-.179,.153,.092,.012),s.box(n===0?16745472:11185840,v,a-.042,u-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(n===0?16770197:Fs,v+_*.044,a-.042,u-.198,.033,.048,.011)}if(t.bar(Gt,.009,[.581,1.407,.677],[.604,a+.479,.907],5),s.bar(16738339,.013,[.604,a+.457,.903],[.604,a+.486,.909],5),n===2){for(let _=0;_<4;_++){let A=(_-1.5)*.268;t.bar(Gt,.131,[A,a+.149,u+.048],[A,a+.149,u-.128],16),i.bar(Fs,.129,[A,a+.149,u-.129],[A,a+.149,u-.148],16),s.bar(16772036,.108,[A,a+.149,u-.148],[A,a+.149,u-.157],16)}let m=Jt(),v=15199730;for(let _ of[-1,1]){mt(m,v,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),mt(m,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),mt(m,v,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),mt(m,Ht,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),t.box(Gt,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let A=-3;A<=3;A++){let w=.699+.043*A;s.box(16738120,_*w,1.216-.0044*A,1.795,.033,.037,.011,0,0,-_*.103)}for(let A of[1.078,1.337,1.587])i.bar(Ze,.012,[_*.937,1.196,A],[_*.991,1.196,A],6);m.bar(v,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),m.bar(v,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),m.bar(v,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),m.bar(v,.028,[_*.684,a-.083,.71],[_*.541,1.297,1.561],10),m.bar(v,.034,[_*.692,a+.024,u],[_*.66,a+.036,h+.11],10),t.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let A of[-1,1])m.bar(v,.021,[_*.809,.561,A*.698],[_*.798,1.071,A*.718],8)}m.bar(v,.054,[-.364,.63,1.832],[.364,.63,1.832],14),m.bar(v,.036,[-.675,a+.027,.677],[.675,a+.027,.677],12),m.box(v,0,a+.018,.649,1.379,.061,.161),Po(e,m,El)}if(n===4){for(let m of[-1,1])i.bar(Ze,.026,[m*.554,1.212,1.131],[m*.643,1.899,1.533],8),i.bar(Ze,.021,[m*.552,1.302,1.582],[m*.643,1.887,1.533],7),t.box(xn,m*.974,1.941,1.56,.026,.201,.369,-.176),i.box(o,m*.974,1.944,1.571,.031,.029,.298,-.176);t.box(xn,0,1.923,1.556,1.94,.052,.312,-.163),i.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return Po(e,t,i0),Po(e,i,vx),Po(e,r,n===2?El:yx),Po(e,s,wf),Kp.set(n,e),e.clone()}var Qp=new Map;function XS(n,e){let t=n+(e?16777216:0);if(Qp.has(t))return Qp.get(t);let i=Jt(),r=Jt(),s=Jt(),o=Jt(),c=Jt(),a=[],l=e?144:72,u=9;for(let g=0;g<=l;g++){let y=g/l,x=y+.036*Wt(y*gt)-.012*Wt(2*gt*y),f=y*u*2*gt;a.push(new Ns(.069*Rn(f),.117+.737*x,.069*Wt(f)))}let h=new Ye(n).multiplyScalar(1.47);i.put(new Is(new Ei(a),l,.0165,e?7:5,!1),h,0,0,0),i.bar(15265269,.029,[0,0,0],[0,1,0],10),i.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let g of[.075,.846])i.bar(2631722,.088,[0,g,0],[0,g+.047,0],10),i.bar(16768170,.089,[0,g+.015,0],[0,g+.026,0],10);c.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let g of[.059,.274,.321])c.bar(3882049,.055,[0,g,0],[0,g+.019,0],10);c.bar(Ht,.03,[-.084,0,0],[.084,0,0],8),c.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let d=(g,y,x,f)=>c.bar(f,x,[.12,g,0],[.12,g+y,0],10);c.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),d(.038,.293,.038,h),d(.072,.036,.041,xn),d(.131,.124,.0395,15984335),d(.173,.019,.041,Ht),d(.292,.034,.042,xn),d(.331,.014,.031,Ht),d(.345,.021,.015,n),c.bar(Ht,.014,[0,.033,0],[.12,.033,0],8);for(let g of[-1,1])r.bar(8618627,.036,[0,0,g*.184],[0,1,0],7),r.bar(Ht,.039,[0,0,g*.184],[0,.135,g*.159],7),s.bar(10197134,.027,[0,0,g*.156],[0,1,0],7),s.bar(h,.034,[0,.72,g*.044],[0,.91,g*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let g=0;g<5;g++)r.bar(2630954,.069,[0,.515+g*.061,0],[0,.569+g*.061,0],8,.045);r.bar(Ht,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(Ze,.042,[0,.84,-.128],[0,.84,.128],8);for(let g of[-1,1])r.bar(Ht,.026,[0,.84,.115*g],[0,.975,.012*g],7);i.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),i.bar(Ht,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(Ze,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let g of[-1,1])o.box(h,.036*g,.59,0,.004,.46,.036);for(let g of[-1,1])o.box(8815225,0,.502,.052*g,.093,.876,.014);for(let g of[.045,.944])o.bar(Ze,.064,[-.056,g,0],[.056,g,0],8);let p=[r.finish(Ur),s.finish(Ur),i.finish(t0),c.finish(t0),o.finish(vx)];for(let g of p)g.castShadow=!0;return Qp.set(t,p),p}function qS(n,e){let[t,i,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(l=>{let u=new Rr(.282,.282,2.52,16).rotateX(gt/2).translate(l*t,i,r+1.11),h=new Float32Array(u.attributes.position.count).fill(l);return u.setAttribute("sideSign",new st(h,1)),u}),o=ec(s);for(let l of s)l.dispose();let c=new Ct({transparent:!0,side:ar,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),a=new rt(o,c);return a.name="twin-exhaust",a.renderOrder=3,a}function YS(){let e=new Float32Array(57),t=new Float32Array(19),i=new it;i.setAttribute("position",new st(e,3).setUsage(Bt)),i.setAttribute("phase",new st(t,1).setUsage(Bt));let r=new Ct({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Qr(i,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,c=0;return{points:s,update(a,l){let u=De((38-a.hp)/32,0,1);if(c+=(u-c)*(1-Math.exp(-l*10)),s.visible=c>.018,!!s.visible){o+=l,r.uniforms.severity.value=c,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let h=0;h<19;h++){let d=t[h]=(o*1.12+h/19)%1,p=.39+Wt(12.39*h)*(.021+d*.35);e[h*3]=p+Wt(o*3)*d*.25,e[h*3+1]=1.08+d*(1.67+.48*Wt(h*35.81)),e[h*3+2]=1.85+d*(.55+Math.min(5.3,a.v*.163))}i.attributes.position.needsUpdate=i.attributes.phase.needsUpdate=!0}}}}var s0=new _t({vertexColors:!0,metalness:.4,roughness:.136,side:Mt});s0.onBeforeCompile=n=>ic(n,".65");var $S=[bx,ax,cx,lx],e0=new Map;function ZS(n,e){if(!n)return bx(e);let t=n*5+e;if(!e0.has(t)){let i=$S[n](e,{kit:Jt,metal:Ur,paint:i0,lacquer:yx,nickel:El,rubber:n0,bulb:wf,glass:s0,tire:r0});e0.set(t,i)}return e0.get(t).clone()}function Sx(n,e=!1,t=null,i=0,r=!1){let s=Ki.includes(t)?t:Ki[Jo[i][n]];zS(e);let o=new Ot,c=ZS(i,n),a=[],l=[],u=.448,h=n===2?15857147:er[n].color,d=i===3?Zp(n):n===1||n===3?1.37:1.327;o.add(c);let p=Yg(c,i,n,Jt,s0,wf);for(let M of[-1,1]){for(let P of[-d,d]){let N=r0(h,e,i,n),B=XS(s,e),[Y,J,ge,se,ve]=B.slice(0,P<0?4:5).map(ce=>ce.clone());se.scale.x=M,N.position.set(M*.93,u,P),N.rotation.y=M<0?gt:0,N.name=(P<0?"front":"rear")+(M<0?"-left":"-right"),ge.name=N.name+"-spring",a.push({w:N,d:M,z:P,lower:Y,upper:J,spring:ge,sleeve:se,blade:ve}),o.add(N,Y,J,ge,se),ve&&o.add(ve)}let b=Jt();b.box(6579558,0,0,0,.082,.137,1.199),b.box(11247245,.046*M,-.066,0,.048,.033,1.187);for(let P of[-1,1])for(let N of[.16,.35,.547])b.bar(Ht,.012,[.053*M,.048,P*N],[.071*M,.048,P*N],6);for(let P=-1;P<=1;P++)b.box(Ze,.035*M,0,P*.508,.054,.139,.086);b.box(i?s:h,.051*M,0,0,.027,.037,.85);let R=b.finish(VS),D=Jt();R.castShadow=!0;for(let P of[-1,1])D.bar(wl,.027,[0,0,.38*P],[M,0,.38*P]);let E=D.finish(Ur);R.position.set(M*.791,.633,0),E.position.set(M*.544,.635,0),E.scale.x=.25,l.push({head:R,shaft:E,d:M}),c.add(R,E)}let g=r?{update(){},dispose(){}}:ix(o,c,i,Jt,i0,n),y=qS(e,i);i===3&&n===2&&(y.position.y=.714*(.927-1)),c.add(y),y.visible=!1;let x=YS();o.add(x.points);let f=n===1||n===3?1.697:n===2?1.894:1.783,S=Jt();for(let M of[-1,1])S.bar(16777215,.014,[M*.719,.629,1.59],[M*.719,1.202,1.55]),S.bar(16777215,.018,[M*.738,1.245,.709],[M*.671,f-.038,.605]),S.box(16777215,.859*M,.62,0,.011,.025,1.002);S.box(16777215,0,f-.028,.728,1.305,.033,.016);let T=S.finish(new Et({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:qn}));i===2&&T.scale.set(1.1,.88,1.12),T.visible=!1,c.add(T);let m=fx(c,a,u),v=0,_=!1,A=1.8,w=0;return{group:o,tires:a,dispose(){for(let{head:M,shaft:b}of l)M.geometry.dispose(),b.geometry.dispose();g.dispose();for(let M of[y,x.points,T])M.geometry.dispose(),M.material.dispose();o.clear()},update(M,b,R){o.position.set(M.x,M.y,-M.s),o.rotation.set(M.pitch,-M.yaw,M.roll,"YXZ"),v+=b,M.shield>1&&!M.out&&(_=!0),(!M.shield||M.out)&&(_=!1),M.ram>w+.01&&(A=M.fury?.72:1.8),w=M.ram,T.visible=!!(_||M.fury||M.hit>.28)&&!M.out,T.visible&&(T.material.color.setHex(M.hit>.28?16751927:M.fury&&(!_||Wt(v*5)>0)?16724e3:2018047),T.material.opacity=.76+.21*Wt(v*9.5)),p(M.hp,v,M.v),x.update(M,b),m(M,b);for(let{head:D,shaft:E,d:P}of l){let N=M.dir===P&&M.ram>A-.46?2.6*Wt((A-M.ram)*6.82):0;D.position.x=P*(.791+N),E.scale.x=.251+N}if(y.visible=!!M.boost&&!M.out,y.visible){let D=y.material.uniforms;D.time.value=v,D.thrust.value=.86+.26*De(M.v/78,0,1)+(M.nitro>0?.12:0)}g.update(M,b,R)}}}var{sin:Os,cos:Io,PI:o0,max:iA,min:JS}=Math,Ef=2*o0;function KS(n){let e=Jt(),t=2499110,i=16747275,r=9865850;e.put(new hn(.249,16,12),t,0,0,0);for(let c of[-1,1]){e.bar(r,.145,[0,.184*c,0],[0,.225*c,0],12),e.bar(t,.103,[0,.223*c,0],[0,.26*c,0],10),e.bar(16763681,.066,[0,.26*c,0],[0,.285*c,0],10),e.put(new Rt(.198,.023,6,16),i,0,c*.155,0,o0/2);for(let a=0;a<10;a++){let l=a*Ef/10;e.box(a%2?i:13127692,.235*Os(l),.069*c,.235*Io(l),.126,.113,.039,0,l,0)}}e.put(new Rt(.248,.012,6,16),16771968,0,0,0,o0/2);let s=new _t({vertexColors:!0,roughness:.36,metalness:.32}),o=new An(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Bt),o.count=0,o.frustumCulled=!1,o.castShadow=!0,n.add(o),o}function jS(n){let e=new Vi().copy(new Zt(2,2)),t=2600,i=d=>{let p=new wn(new Float32Array(t*4),4);return p.setUsage(Bt),e.setAttribute(d,p),p},r=i("startRad"),s=i("endAlpha"),o=i("tint"),c=new Ct({transparent:!0,depthWrite:!1,side:Mt,vertexShader:`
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
   }`}),a=new rt(e,c);a.frustumCulled=!1,a.visible=!1,a.renderOrder=7,n.add(a);let l=0;function u(d,p,g,y,x,f,S,T,m){l>=t||T<.01||(r.setXYZW(l,d,p,g,S),s.setXYZW(l,y,x,f,T),o.setXYZW(l++,m.r,m.g,m.b,1))}function h(){if(a.visible=l>0,e.instanceCount=l,l)for(let d of[r,s,o])d.clearUpdateRanges(),d.addUpdateRange(0,l*4),d.needsUpdate=!0;l=0}return{segment:u,flush:h}}function Mx(n){let e=KS(n),t=new Ut,{segment:i,flush:r}=jS(n),s=new Ye(16738568),o=new Ye(16760103),c=new Ye(8659455),a=new Ye(11953663);function l(g,y){let x=g.tx-g.ox,f=g.ty-g.oy,S=g.ts-g.os,T=g.ox+y*x,m=g.oy+y*f+20*y*(1-y),v=-g.os-y*S;t.position.set(T,m,v),t.rotation.set(13*y,7*y+g.i,9*y),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let _=T,A=m,w=v;for(let b=1;b<=15;b++){let R=y-b*.009;if(R<0)break;let D=g.ox+R*x,E=g.oy+R*f+20*R*(1-R),P=-g.os-R*S;if(i(_,A,w,D,E,P,.25-.009*b,1-b/16,b<5?o:s),b%2===0){let N=R*54+g.i;i(D,E,P,D+Os(N)*.2,E+.22*Io(N),P+.27,.048,1-b/16,o)}_=D,A=E,w=P}let M=1.24+2*(1-y);for(let b=0;b<=36;b++){let R=Ef*(b/36+y*.19),D=g.tx+M*Os(R),E=-g.ts+M*Io(R),P=Pe(D,-E)+.13;b%9>0&&i(_,A,w,D,P,E,.12,.66+.24*Os(y*35),s),_=D,A=P,w=E}}function u(g,y){let x=25*(1-(1-y)**2),f=1-y*y,S,T,m;for(let v=0;v<=88;v++){let _=Ef*v/88,A=g.ox+x*Os(_),w=-g.os+x*Io(_),M=Pe(A,-w)+.43+.21*Io(23*_+y*39)+.12*Os(33*_-y*27);v&&(i(S,T,m,A,M,w,.44,f,c),i(S,T+.18,m,A,M+.18,w,1.79,f*.21,a)),S=A,T=M,m=w}}function h(g,y,x){let f=Math.floor(y*21)+g.i*107;for(let S=0;S<3;S++){let T,m,v;for(let _=0;_<=10;_++){let A=f*19+_*9+S*8,w=1.37+.21*Io(A*5.54),M=_/10*2.74+S*Ef/3+f,b=g.x+Os(M)*w,R=-g.s+Io(M)*w*1.46,D=g.y+1.27+.69*Os(A*4.31);_&&i(T,m,v,b,D,R,.116,x,S===2?a:c),T=b,m=D,v=R}}}function d(){e.visible=!1,e.count=0,r()}function p(g,y,x){e.count=0;for(let f of g.list){if(f.jam>0&&!f.out&&!f.reboot&&h(f,g.t,JS(1,f.jam*4)),!f.used)continue;let S=g.t-f.useT;S>=0&&S<.8&&(f.used===1&&e.count<10&&l(f,De(S/.8,0,1)),f.used===2&&S<.6&&u(f,S/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return d(),{update:p,reset:d}}var{sin:Rl,cos:a0,max:Tx,min:QS,exp:eM}=Math;function tM(n){let e=[],t=[];function i(s,o,c,a,l){e.push(...s,...o,...c,...s,...c,...a);for(let u=0;u<6;u++)t.push(l,l,l)}if(n===0){let s=(o,c,a=0)=>[o,a+Tx(0,-o-.19)*.57+c*o*.24,c];for(let o of[-.23,.19])for(let[c,a]of[[-.55,-.19],[-.19,.55]])i(s(c,o),s(c,o+.04),s(a,o+.04),s(a,o),.65),i(s(c,o),s(a,o),s(a,o,-.037),s(c,o,-.037),.34);for(let o=0;o<13;o++){let c=(o-6)*.087;if(o===2)continue;let a=o===3?-.03:.21;i(s(c,-.21),s(c,a),s(c+.044,a,.029),s(c+.044,-.21,.029),1),i(s(c,-.21),s(c,-.21,-.032),s(c,a,-.032),s(c,a),.29)}}else if(n===1){let s=(o,c,a=0)=>{let l=(o-6)*.178;return[.61*Rl(l),.55*a0(l)-.36+a,c+(o===12?Rl(c*22)*.032:0)]};for(let o=0;o<12;o++)for(let[c,a,l,u,h]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])i(s(o,c,l),s(o,a,u),s(o+1,a,u),s(o+1,c,l),h)}else{let s=n===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let c=0;c<o.length;c++){let a=o[c],l=o[(c+1)%o.length],u=.58+.35*Rl(c*.92);e.push(...a,0,-.06*s,0,...l);for(let h=0;h<3;h++)t.push(u,u,u);i(a,l,[l[0],l[1]-.02,l[2]],[a[0],a[1]-.02,a[2]],1)}}let r=new it;return r.setAttribute("position",new je(e,3)),r.setAttribute("color",new je(t,3)),r.computeVertexNormals(),r}function wx(n){let e=new _t({vertexColors:!0,side:Mt,metalness:.65,roughness:.38}),t=[1,2,10,14].map((d,p)=>{let g=new An(tM(p),e,d*6);g.instanceMatrix.setUsage(Bt),g.frustumCulled=!1,g.visible=!1,g.castShadow=p<2,n.add(g);let y=Array.from({length:g.count},()=>({life:0,axis:new q,quat:new rn,color:new Ye}));return{mesh:g,pool:y,count:d,kind:p}}),i=new rn,r=new q(0,1,0),s=new q,o=new q,c=new Ut,a=0;function l(){a=0;for(let{mesh:d,pool:p}of t){d.visible=!1,d.count=0;for(let g of p)g.life=0}}function u(d,p,g,y,x,f,S){let T=S|0,m=0,v=()=>((T=Math.imul(T,1664525)+1013904223|0)>>>0)/4294967296,_=a++%6,A=v()*6.28;for(let{kind:w,count:M,pool:b}of t)for(let R=0;R<M;R++){let D=b[_*M+R],E=w<2,P=A+m++*2.4+v()*.35,N=(E?7+4*v():6+17*v())*x;D.x=d+a0(P)*.82*x,D.z=g+Rl(P)*.82*x,D.y=p+v()*.57,D.dx=N*a0(P),D.dz=N*Rl(P)-y*(E?.58:.2+.57*v()),D.dy=(E?7.5+v()*5:1.6+v()*17)*x,D.span=x*(w===0?1:w===1?.79+.38*v():w===2?.24+.28*v():.072+.17*v()),D.drag=E?.49:.87+v()*.68,D.spin=E?6+v()*6:10+24*v(),D.quat.setFromAxisAngle(r,P),D.axis.set(v()-.5,v()*.72-.36,v()-.5).normalize(),D.age=0,D.life=(E?5:3)+v()*1.2,D.rest=!1,D.color.setHex(w===0?6511958:m%3===0?f:[3552313,6445651,10065554,2498332][R%4])}}function h(d){for(let{kind:p,mesh:g,pool:y}of t){let x=0;for(let f of y){if(!f.life||(f.age+=d)>=f.life)continue;if(!f.rest&&d>0){let T=eM(-f.drag*d),m=(1-T)/f.drag;f.x+=f.dx*m,f.z+=f.dz*m,f.y+=f.dy*m-4.905*d*d,f.dx*=T,f.dz*=T,f.dy=f.dy*T-9.81*d,f.quat.premultiply(i.setFromAxisAngle(f.axis,f.spin*d));let v=Pe(f.x,-f.z);if(f.y<v+.61*f.span){s.set(Pe(f.x-.5,-f.z)-Pe(f.x+.5,-f.z),1,Pe(f.x,-f.z+.5)-Pe(f.x,-f.z-.5)).normalize(),o.copy(r).applyQuaternion(f.quat);let _=s.dot(o),A=p===1?.205:p===0?.049:.069,w=v+f.span*(A+.38*Math.sqrt(Tx(0,1-_*_)));if(f.y<=w){f.y=w;let M=f.dx*s.x+f.dy*s.y+f.dz*s.z;M<0&&(f.dx=(f.dx-1.39*M*s.x)*.56,f.dz=(f.dz-1.39*M*s.z)*.56,f.dy=(f.dy-1.39*M*s.y)*.65,f.spin*=-.52,M>-1.55&&(_<0&&o.negate(),f.quat.premultiply(i.setFromUnitVectors(o,s)),f.y=v+f.span*A,f.rest=!0))}}}let S=f.span*QS(1,3*(f.life-f.age));c.position.set(f.x,f.y,f.z),c.scale.setScalar(S),c.quaternion.copy(f.quat),c.updateMatrix(),g.setMatrixAt(x,c.matrix),g.setColorAt(x++,f.color)}g.count=x,g.visible=x>0,x&&(g.instanceMatrix.needsUpdate=g.instanceColor.needsUpdate=!0)}}return{burst:u,update:h,reset:l}}var{sin:ss,cos:os,exp:c0,min:Bs,max:Pl,PI:l0}=Math;function nM(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),i=9705;function r(){return((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,c=.48;o<=256;o*=2,c*=.56){let a=Float32Array.from({length:o*o},r);for(let l=0;l<512*512;l++){let u=l%512*o/512,h=Math.floor(l/512)*o/512,d=u|0,p=h|0,g=(d+1)%o,y=(p+1)%o;u-=d,h-=p,u=u*u*(3-2*u),h=h*h*(3-2*h),e[l]+=c*((1-h)*((1-u)*a[o*p+d]+u*a[o*p+g])+h*((1-u)*a[o*y+d]+u*a[o*y+g]))}}for(let o=0;o<512*512;o++){let c=o%512,a=o-c,l=512*512-1;t[4*o]=Bs(255,e[o]*255),t[4*o+1]=Bs(255,Pl(0,128+1190*(e[a+(c+512-1)%512]-e[a+(c+1)%512]))),t[4*o+2]=Bs(255,Pl(0,128+1190*(e[o-512&l]-e[o+512&l]))),t[4*o+3]=Bs(255,Pl(0,128+430*(e[o-512*6&l]-e[o+512*6&l])))}let s=new oi(t,512,512);return s.wrapS=s.wrapT=si,s.generateMipmaps=!0,s.magFilter=en,s.minFilter=Nn,s.needsUpdate=!0,s}function iM(n){let t=new Vi().copy(new Zt(2,2)),i=new wn(new Float32Array(640*4),4).setUsage(Bt),r=new wn(new Float32Array(640*4),4).setUsage(Bt);t.setAttribute("place",i),t.setAttribute("state",r);let s=new Ct({uniforms:{cloud:{value:n}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new rt(t,s),position:i,data:r,capacity:640}}function rM(){let e=new Vi().copy(new Zt(1,1)),t=new wn(new Float32Array(1500*4),4).setUsage(Bt),i=new wn(new Float32Array(1500*4),4).setUsage(Bt);e.setAttribute("start",t),e.setAttribute("velocity",i);let r={value:0},s=new Ct({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:qn,vertexShader:`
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
   }`});return{mesh:new rt(e,s),capacity:1500,start:t,velocity:i,clock:r}}function Ax(n){let e=nM(),t=iM(e),i=rM(),r=t.mesh,s=i.mesh,o=wx(n),c=new An(new Zt(1,1).rotateX(-l0/2),new Ct({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),a=[c,r,s];for(let M of a)M.frustumCulled=!1,n.add(M);c.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let l=M=>Array.from({length:M},()=>({life:0})),u=l(t.capacity),h=l(16),d=[],p=new Ye,g=new pt,y=0,x=0,f=0,S=0,T=0,m=!1,v=0;function _(){o.reset(),y=x=f=S=T=v=0,m=!1;for(let M of[u,h])for(let b of M)b.life=0;for(let M of a)M.visible=!1}_();function A(M,b,R,D=0,E="wreck",P=1,N=6645609){let B=-R,Y=E==="wreck",J=Y||E==="drum",ge=E==="sand",se=E==="crash",ve=Y?1:J?.66:se?.51:.21,ce=P*93211+M*91+R*357|0,ee=()=>((ce=Math.imul(ce,1664525)+1013904223|0)>>>0)/4294967296,we=Bs(72,Pl(0,D));function Me(Z,$,fe,ye,oe,Ie,Se,I,le,be=0,j=0){let re=u[le===4?480+T++%160:x++%480];re.x=Z,re.y=$,re.z=fe,re.dx=ye,re.dy=oe,re.dz=Ie,re.r=Se,re.life=I,re.jet=j,re.heat=le,re.t=y+be,re.seed=ee()}if(E==="smoke"){for(let Z=0;Z<16;Z++){let $=Z*2.4,fe=Z<5?.32:1.53,ye=Z<8?0:(Z-7)*.155;Me(M+os($)*fe,b+ee()*1.52,B+ss($)*fe,os($)*5.3,.26+ee()*.44,ss($)*4,2.25+ee()*.83,4-ye,4,ye)}return}if(J){let Z=Pe(M,R),$=h[S++%h.length];$.x=M,$.y=Z+.047,$.z=B,$.t=y,$.life=10,$.size=ve*13,$.dx=Pe(M+.5,R)-Pe(M-.5,R),$.dz=Pe(M,R-.5)-Pe(M,R+.5),o.burst(M,b,B,we,ve,N,P);for(let fe=0;fe<17;fe++){let ye=fe*2*l0/17,oe=ve*(18+ee()*13);Me(M,Z+.3,B,os(ye)*oe,ee()*1.69,ss(ye)*oe,1.62+ee()*1.59,1.24+ee()*.74,-1)}for(let fe=0;fe<19;fe++){let ye=fe*2.4,oe=fe>6,Ie=ve*(oe?.68:.28),Se=2.2+ee()*5,I=(oe?6:2)+ee()*4;Me(M+os(ye)*Ie,b+ee()*.37,B+ss(ye)*Ie,os(ye)*I*ve,Se,ss(ye)*I*ve-we*.26,ve*(1.83+1.36*ee()),3.2+ee()*1.84,(oe?.99:1.51)+ee()*.54-.084*Se,ee()*.131)}for(let fe=0;fe<(Y?9:5);fe++){let ye=fe*2.4,oe=ve*(13+ee()*16),Ie=7+ee()*15;for(let Se=0;Se<9;Se++){let I=.5+Se*.069,le=oe*I;Me(M,b,B,os(ye)*le,Ie*I,ss(ye)*le-we*.32,ve*(1.12-.085*Se+ee()*.19),.81+ee()*.96,.18+ee()*.63,.018+ee()*.016,1)}}for(let fe=0;fe<13;fe++){let ye=fe*2.4;Me(M+os(ye)*ve,Z+.27,B+ss(ye)*ve,os(ye)*3,1.97+ee()*2,ss(ye)*3-1,ve*(.87+.77*ee()),2.2,.88+.49*ee(),.125*fe)}Me(M,b,B,0,1,-we*.28,8.9*ve,.36,3)}else{for(let Z=0;Z<(se?4:2);Z++)Me(M,b,B,(ee()-.5)*6,1+ee()*2,(ee()-.5)*6-we*.28,ve*(1.9+ee()),.38+ee()*.34,ge?-.1:se?.43:.19);ge||Me(M,b,B,0,0,-we*.54,se?1.6:.77,.104,3)}for(let Z=0;Z<(J?176:se?40:ge?0:10);Z++){let $=ee()*2*l0,fe=(J?9:3)+ee()*(J?29:13),ye=f++%i.capacity;i.start.setXYZW(ye,M,b,B,y);let oe=J&&Z%4===0;i.velocity.setXYZW(ye,os($)*fe*(oe?.31:1),(ee()-.13)*(oe?10:J?24:10),(ss($)*fe-we*.44)*(oe?.31:1),oe?1.5+ee()*1.4:(J?.37:.14)+ee()*(J?.93:.27)),m=!0,v=Pl(v,y+(J?2.91:.42))}}function w(M,b){y+=M,i.clock.value=y;let R=b.position;d.length=0;for(let E of u){let P=y-E.t;if(!E.life||P<0||P>=E.life)continue;let N=(1-c0(-3.6*P))*.278;E.px=E.x+E.dx*N+P*P*(E.heat===4?.047:.42),E.pz=E.z+E.dz*N,E.py=E.y+E.dy*(E.heat<0||E.jet?N:P*.71+.29*N),E.jet&&(E.py+=.51*P-.24*P*P),E.distance=(R.x-E.px)**2+(R.y-E.py)**2+(R.z-E.pz)**2,d.push(E)}d.sort((E,P)=>P.distance-E.distance);let D=0;for(let E of d){let P=y-E.t,N=P/E.life,B=E.heat===3,Y=E.r*(B?.82+N:.21+.66*(1-c0(-12*P))+.54*N),J=B?(1-N)**2:E.heat===4?.86*(1-N**6):.96*(1-N*N)*(E.heat<0?.79:1),ge=E.heat>=3||E.heat<0?E.heat:E.heat*(1-Bs(1,P*(E.jet?1.71:.827)))**1.15;t.position.setXYZW(D,E.px,E.py,E.pz,Y),t.data.setXYZW(D++,ge,P,E.seed,J)}r.geometry.instanceCount=D,r.visible=D>0,D&&(t.position.needsUpdate=t.data.needsUpdate=!0),m&&(s.geometry.instanceCount=Bs(i.capacity,f),i.velocity.needsUpdate=i.start.needsUpdate=!0,m=!1),s.visible=y<v,D=0,o.update(M);for(let E of h){let P=y-E.t;if(!E.life||P>=E.life)continue;let N=E.size;g.set(N,0,0,E.x,N*E.dx,1,N*E.dz,E.y,0,0,N,E.z,0,0,0,1),c.setMatrixAt(D,g),c.setColorAt(D++,p.setRGB(c0(-P*3.4),Bs(1,E.life-P),0))}c.count=D,c.visible=D>0,D&&(c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0)}return{reset:_,burst:A,update:w}}var $n=q,Dl=1/120,rc=2567477,Wi=1053206,sc=1841945,Cf=12039341,Do=5264481,kr=16737552,u0=16772038,sM=332580,Rx=[];function d0(n,e,t,i,r){let s=n.index?n.toNonIndexed():n;s.deleteAttribute("uv"),s.translate(t,i,r);let o=new Ye(e),c=new Float32Array(s.attributes.position.count*3);for(let a=0;a<c.length;a+=3)o.toArray(c,a);s.setAttribute("color",new st(c,3)),Rx.push(s)}function on(n,e,t,i,r,s,o){d0(new hn(1,12,8).scale(r,s,o),n,e,t,i)}function Fr(n,e,t,i,r,s,o,c=0){d0(new Tn(r,s,o).rotateZ(c),n,e,t,i)}function vn(n,e,t,i,r,s=1,o=1){d0(new Rr(t,i,r,12).scale(s,1,o),n,0,e,0)}function oc(){return ec(Rx.splice(0))}function oM(){vn(rc,.05,.221,.162,.48,1,.755),on(rc,0,.211,0,.223,.139,.158),on(Wi,0,-.185,0,.192,.146,.139),vn(sc,-.11,.187,.194,.088,1,.78),vn(Do,.276,.186,.219,.083,1,.75),vn(Wi,.343,.116,.154,.105,1,.94),Fr(sc,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Fr(Do,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])on(kr,.202*o,.256,.006,.114,.101,.127),on(Wi,.208*o,.231,.012,.114,.085,.128),Fr(kr,o*.105,.1,-.147,.056,.41,.031,-o*.257),Fr(kr,o*.102,.117,.151,.053,.396,.036,-o*.275),Fr(Cf,o*.106,.067,-.17,.072,.055,.014),Fr(Cf,o*.145,.26,.168,.044,.038,.011),Fr(Wi,o*.169,-.131,0,.065,.12,.158);Fr(Cf,0,-.107,-.145,.083,.075,.025);let n=oc();on(u0,0,.005,0,.156,.173,.17),on(Wi,0,-.112,0,.131,.056,.148),on(kr,0,-.081,-.046,.156,.07,.167),on(sM,0,.012,-.066,.164,.088,.147),on(4093333,0,.048,-.109,.138,.018,.101),on(Wi,0,.064,-.056,.171,.028,.163),Fr(Wi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])on(Wi,o*.151,.008,-.035,.025,.044,.041),on(Cf,o*.164,.008,-.035,.018,.025,.023),on(kr,o*.069,.011,.071,.043,.16,.094);let e=oc();vn(rc,0,.093,.074,.304),vn(kr,.082,.099,.096,.095),vn(u0,.02,.089,.087,.021),on(sc,0,-.15,0,.087,.086,.085);let t=oc();vn(rc,0,.081,.058,.294),vn(Do,.038,.086,.076,.149),vn(kr,-.063,.076,.073,.038),vn(Wi,-.105,.069,.071,.05),on(Wi,0,-.196,0,.071,.096,.067),on(kr,0,-.178,.036,.063,.066,.036),on(Wi,0,-.197,-.053,.05,.049,.039);let i=oc();vn(rc,0,.119,.092,.43,1,1.055),vn(Do,.038,.12,.109,.143),vn(kr,-.063,.108,.105,.031),on(sc,0,-.206,0,.1,.108,.106),on(Do,0,-.203,-.067,.096,.107,.065);let r=oc();vn(rc,0,.093,.065,.42),vn(sc,-.061,.096,.071,.302),vn(u0,.081,.101,.099,.029),vn(kr,.042,.099,.098,.035);for(let o of[-.02,-.092])vn(Do,o,.092,.088,.023);on(sc,0,-.215,-.053,.087,.082,.155),Fr(Wi,0,-.265,-.053,.157,.046,.284),on(Do,0,-.211,-.152,.082,.054,.069);let s=oc();return[n,e,t,i,r,s,t,i,r,s]}var cs=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],Px=[];function Pi(n,e,t,i=t){Px.push([n,e,t,i])}for(let n=0;n<4;n++)for(let e=n+1;e<4;e++)Pi(n,e,new $n(...cs[n]).distanceTo(new $n(...cs[e])));for(let n=0;n<2;n++){Pi(n,4,.312,.325),Pi(n+2,4,.681,.725);let e=2*n-1,t=5+n*4,i=(r,s,o,c,a)=>{let l=new $n(s,o,c).setLength(a).add(new $n(...cs[r]));Pi(r,cs.length,a),cs.push(l.toArray())};i(n,e*.89,n?.41:-.25,-.27,.309),i(t,e*.56,.73,-.55,.285),i(n+2,e*.41,-.69,-.84,.437),i(t+2,e*.18,-.94,.39,.421),Pi(n,t+1,.235,.586),Pi(n+2,t+3,.33,.849),Pi(1-n,t,.398,.751),Pi(n,t+2,.537,.918),Pi(3-n,t+2,.36,.687),Pi(4,t+1,.219,2),Pi(4,t,.218,2)}Pi(7,11,.211,1.19);Pi(8,12,.196,1.91);var aM=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Rf=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],Bn=new $n,ac=new $n,cc=new $n;function cM(n){let{p:e,old:t}=n;for(let i=0;i<e.length;i++){let r=e[i];Bn.subVectors(r,t[i]).multiplyScalar(i>=5?.9969:.9979),t[i].copy(r),r.add(Bn),r.y-=18.8*Dl*Dl}for(let i=0;i<6;i++){for(let[r,s,o,c]of Px){let a=e[r],l=e[s],u=Bn.subVectors(a,l).length();if(u<1e-8||u>=o&&u<=c)continue;let h=(De(u,o,c)/u-1)/(Rf[r]+Rf[s]);a.addScaledVector(Bn,h*Rf[r]),l.addScaledVector(Bn,-h*Rf[s])}if(i%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,c=-s.z,a=Pe(o,c),l=a+aM[r]-s.y;if(l<=0)continue;cc.set(a-Pe(o+.08,c),.08,a-Pe(o,c-.08)).normalize(),Bn.subVectors(s,t[r]);let u=Math.min(0,Bn.dot(cc));s.addScaledVector(cc,Math.min(l,.24)*cc.y),Bn.addScaledVector(cc,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(Bn).addScaledVector(cc,u*.24)}}}var Il=new $n,as=new $n,Pf=new $n,h0=new $n,f0=new $n,Ex=new pt;function Cx(n){let{p:e,group:t}=n,i=t.children;h0.lerpVectors(e[0],e[1],.5),f0.lerpVectors(e[2],e[3],.5),Il.subVectors(e[1],e[0]).normalize(),as.subVectors(h0,f0).normalize(),Pf.crossVectors(Il,as).normalize(),Il.crossVectors(as,Pf).normalize(),i[0].position.lerpVectors(h0,f0,.542),i[0].quaternion.setFromRotationMatrix(Ex.makeBasis(Il,as,Pf)),i[1].position.copy(e[4]),i[1].quaternion.copy(i[0].quaternion);function r(s,o,c){as.subVectors(e[o],e[c]).normalize(),ac.crossVectors(as,Pf),ac.lengthSq()<.01&&ac.crossVectors(as,Il),ac.normalize(),Bn.crossVectors(ac,as),i[s].quaternion.setFromRotationMatrix(Ex.makeBasis(ac,as,Bn)),i[s].position.lerpVectors(e[o],e[c],.5)}for(let s=0;s<2;s++){let o=5+s*4,c=2+s*4;r(c,s,o),r(c+1,o,o+1),r(c+2,s+2,o+2),r(c+3,o+2,o+3)}}function Ix(n){let e,t=[];function i(){e??=oM();let c=new Ot;c.name="Rally driver";let a=new _t({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let l of e){let u=new rt(l,a);u.castShadow=u.receiveShadow=!0,c.add(u)}return n.add(c),{group:c,material:a,p:cs.map(()=>new $n),old:cs.map(()=>new $n)}}function r(){for(let c of t)c.group.visible=!1}function s(c,a,l,u,h,d,p){let g=t.find(S=>!S.group.visible);g||(t.length<10?(g=i(),t.push(g)):g=t.reduce((S,T)=>S.age>T.age?S:T)),g.age=g.acc=0,g.group.visible=!0,g.material.opacity=1,g.material.color.setHex(p??16777215).lerp(new Ye(16777215),.81);let y=d&1?1:-1,x=new $n((d&4?-1:1)*(5.8+d%11*.127),y*2.9,-y*4.71),f=new $n(y*9.4+De(h,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let S=0;S<cs.length;S++){let T=g.p[S].fromArray(cs[S]);Bn.crossVectors(x,T).add(f),(S===6||S===10)&&(Bn.y+=3,Bn.x+=(S===6?-1:1)*1.48),(S===8||S===12)&&(Bn.y-=1.33,Bn.z+=S===8?-2:2),T.x+=c+y*.426,T.y+=a+1.65,T.z-=l,g.old[S].copy(T).addScaledVector(Bn,-Dl)}Cx(g)}function o(c){if(!(c<=0)){for(let a of t)if(a.group.visible){if(a.age+=c,a.age>4.3){a.group.visible=!1;continue}for(a.material.opacity=De((4.3-a.age)*2,0,1),a.acc+=Math.min(c,.25);a.acc>=Dl;)cM(a),a.acc-=Dl;Cx(a)}}}return{launch:s,update:o,reset:r}}function Dx(n){let e=Ax(n),t=Ix(n),i=Mx(n),r=new vo(16755790,0,16,1.7);n.add(r);let s,o=[],c=0,a=0,l=new rn,u=new q;function h(){o=[],c=0,a=0,r.intensity=0,e.reset(),t.reset(),i.reset()}function d(f,S,T,m,v){let _=v/(1+.05*m);_>r.intensity&&(r.position.set(f,S,-T),r.intensity=_),a=Math.max(a,Math.min(1,_/310)/(1+m*.06))}function p(f,S,T,m){for(s=f,r.intensity*=Math.exp(-m*6),a*=Math.exp(-m*6.5);c<f.spent.length;c++){let v=yt[f.spent[c]],_=Math.hypot(v.x-S.x,v.s-S.s);if(_>112)continue;let A=Pe(v.x,v.s)+.74;e.burst(v.x,A,v.s,0,"drum",v.id+207,14498067),d(v.x,A+1.1,v.s,_,224)}for(let v of f.list){let _=o[v.i]??={round:0,wreck:0,hit:0},A=T[v.i],w=Math.hypot(v.x-S.x,v.s-S.s),M=tr[f.series||0][v.model].color;if(v.det&&(_.det||0)<v.det&&Math.hypot(v.tx-S.x,v.ts-S.s)<115&&(e.burst(v.tx,v.ty,v.ts,0,"wreck",v.i*3041+v.det,15307558),d(v.tx,v.ty+1.56,v.ts,Math.hypot(v.tx-S.x,v.ts-S.s),346)),_.det=v.det,v.exploded>(_.exploded||0)){let b=Math.hypot(v.ex-S.x,v.es-S.s);b<120&&(e.burst(v.ex,v.ey,v.es,0,"wreck",v.i*137+v.exploded,16742935),d(v.ex,v.ey+1.4,v.es,b,330))}if(_.exploded=v.exploded,v.fogT>=0&&v.fogT!==_.fog&&w<110&&f.t-v.fogT<4&&e.burst(v.fx,Pe(v.fx,v.fs)+.75,v.fs,0,"smoke",v.i*471+v.use,3421751),_.fog=v.fogT,_.round<v.round&&w<100&&nn(v.model)==="rocket")d(v.rx,v.ry,v.rs,w,39);else if(_.round<v.round&&w<100){let b=v.target>=0?f.list[v.target]:null;if(b){let R=b.x+Math.sin(v.round*14)*.56,D=b.s-1.82;e.burst(R,b.y+1.07+.23*Math.sin(v.round*2),D,b.v,"hit",v.round,M)}else if(v.target===-1){let R=v.x+v.dx,D=v.s+v.beam,E=Pe(R,D);v.y+1.91+v.dy<E+.25&&e.burst(R,E+.08,D,0,"sand",v.round,M)}w<18&&d(v.x+(v.round%2?1:-1)*.86,v.y+1.73,v.s+2.3,w,7)}if(_.wreck<v.wreck&&w<160&&(v.reboot||v.out)){let b=113*v.i+244*v.wreck+Math.round(v.s*3);A.update(v,0,f.t);let R=b&1?1:-1;_.toss={x:v.x,y:v.y,s:v.s,age:0,v:v.launchV*Math.cos(v.yaw),vx:v.launchX,sign:R,base:A.group.quaternion.clone()},e.burst(v.x,v.y+1,v.s,v.launchV,"wreck",b,M),t.launch(v.x,v.y,v.s,v.launchV,v.launchX,b,M),d(v.x,v.y+1.85,v.s,w,462)}else v.hit>_.hit+.22&&w<80&&!v.out&&!v.reboot&&v.event!==3&&e.burst(v.x,v.y+.7,v.s+1.17,v.v,"crash",v.i+Math.floor(f.t*16),M);_.hit=v.hit,_.wreck=v.wreck,_.round=v.round,!v.out&&!v.reboot&&(_.toss=null)}}function g(f,S,T){let m=o[f.i].toss;if(!m||m.age>=3.5)return!1;let v=m.age=Math.min(3.5,m.age+T),_=(1-Math.exp(-v*1.78))*.39,A=m.x+_*(m.vx-9*m.sign),w=m.s+_*m.v,M=Pe(A,w),b=v<1.16?7.6*v*(1.16-v):v<1.66?5.7*(v-1.16)*(1.66-v):0,R=Math.PI*Math.min(1,v/.99)+.32*Math.sin((v-.99)*12)*Math.exp(-3*Math.abs(v-.99)),D=M+Math.max(0,m.y-M)*(1-De(v*2,0,1))+b+.92+.27*Math.abs(Math.sin(R));return l.setFromEuler(S.group.rotation.set(-.46*Math.sin(Math.min(v/1.45,1)*Math.PI),-m.sign*_*2,m.sign*R,"YXZ")),S.group.quaternion.copy(m.base).multiply(l),u.set(0,.92,0).applyQuaternion(S.group.quaternion),S.group.position.set(A,D,-w).sub(u),S.group.visible=S.shade.visible=!0,S.shade.position.set(A,M+.06,-w),S.shade.material.opacity=.63/(1+b),v>=1.16&&!m.contact&&(m.contact=!0,e.burst(A,M+.42,w,0,"crash",f.i,7957847)),m.cx=A,m.cy=D,m.cs=w,!0}function y(f,S,T){let m=o[f.i]?.toss;if(!m)return!1;let v=m.age,_=De(v*1.6,0,1),A=m.cx+m.sign*(6.5+_*8.5),w=m.cs-12.8+_*17+Math.min(v,1.9)*2.6;return S.position.set(A,Math.max(Pe(A,w)+1.4,m.cy+3.4),-w),T.set(m.cx+m.sign*Math.min(v*5,3.5),m.cy+.94,-m.cs-1.4),!0}function x(f,S){i.update(s,f,S),e.update(f,S),t.update(f)}return{reset:h,step:p,tumble:g,follow:y,update:x,get shake(){return a}}}function lM(n){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new cr(e.map(s=>new Oe(...s)),32),i=new Ct({uniforms:n,vertexShader:`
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
   }`}),r=new An(t,i,48);return r.castShadow=!0,r}function uM(n){let e=new Vi().copy(new Zt(1,1)),t=1392;e.setAttribute("source",new wn(new Float32Array(t*4),4)),e.setAttribute("kind",new wn(new Float32Array(t),1));let i=new Ct({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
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
   }`}),r=new rt(e,i);return r.renderOrder=3,r}function hM(){let n=2156,e=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,t=256,i=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(c,a,l){c*=l/t,a*=l/t;let u=c|0,h=a|0,d=u+1&l-1,p=h+1&l-1,g=c-u,y=a-h;return g*=g*(3-2*g),y*=y*(3-2*y),(i[h*t+u]*(1-g)+i[h*t+d]*g)*(1-y)+(i[p*t+u]*(1-g)+i[p*t+d]*g)*y}for(let c=0;c<t;c++)for(let a=0;a<t;a++){let l=(c*t+a)*4;r[l]=255*(.51*s(a,c,8)+.26*s(a,c,16)+.14*s(a,c,32)+.06*s(a,c,64)+.03*s(a,c,128)),r[l+1]=255*s(a,c,64),r[l+2]=255*e(),r[l+3]=255*(.7*s(a,c,16)+.3*s(a,c,32))}let o=new oi(r,t,t);return o.wrapS=o.wrapT=si,o.generateMipmaps=!0,o.magFilter=en,o.minFilter=Nn,o.needsUpdate=!0,o}function fM(n){let e=new Ct({uniforms:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new An(new Zt(4,4).rotateX(-Math.PI/2),e,48)}function Lx(n){let e={clock:{value:0},noiseMap:{value:hM()}},t=lM(e),i=uM(e),r=fM(e);for(let a of[t,i,r])a.frustumCulled=!1,n.add(a);let s=[];function o(a,l,u){for(let h=0;h<u;h++){let d=a+(h===2?-.82:h===1?.91:0),p=ut(d)+l*(Vt(d)+.5+(h===1?.37:h===2?.72:0)),g=Pe(p,d),y=3.85*Math.sin(p*17.3+d*.8),x=new pt().makeRotationY(y).setPosition(p,g,-d),f=Pe(p+.5,d)-Pe(p-.5,d),S=Pe(p,d-.5)-Pe(p,d+.5),T=new pt().set(1,0,0,p,f,1,S,g+.055,0,0,1,-d,0,0,0,1);s.push({x:p,y:g,s:d,seed:y,drum:x,spill:T})}}for(let a of[6,28,43,57.5,102,125,173])o(a,-1,a===6||a===102?3:2);for(let a of[14.25,32,42,80,124,185])o(a,1,a===14.25?3:2);for(let a=298;a<$t;a+=Math.round(145+55*Math.sin(a*8)))Math.abs(a-Math.round(a/1e3)*1e3)>25&&o(a,a%2?1:-1,a%3===1?3:2);for(let a=1e3;a<=$t;a+=1e3)for(let l of[-1,1])o(a-4,l,2);s.sort((a,l)=>a.s-l.s);let c=-1/0;return(a,l,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(l.s-c)<8)return;c=l.s;let h=0,d=0,{source:p,kind:g}=i.geometry.attributes;for(let y of s){let{x,y:f,s:S,seed:T,drum:m,spill:v}=y;if(!(S<l.s-46)){if(S>l.s+168)break;t.setMatrixAt(h,m),r.setMatrixAt(h,v),h++;for(let _=-12;_<=16;_++)p.setXYZW(d,x,f+.99,-S,T),g.setX(d++,_)}}t.count=r.count=h,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,i.geometry.instanceCount=d,p.needsUpdate=g.needsUpdate=!0}}var{sin:us,cos:zs,PI:qi,abs:dM,max:MA,min:Ux}=Math,Xi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},pM={4:Xi.nitro,5:Xi.repair,6:Xi.shield,7:Xi.fury,11:Xi.bomb,12:Xi.emp,13:Xi.smoke},Zn=1712163,mM=2301983,gM=3222569,ls=9407875,Lo=4999235,Ll=8799273,If=16759316;function Df(n,e=256,t=e){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"),e,t);let r=new En(i);return r.colorSpace=At,r.anisotropy=4,r}function xM(){let n=Df((e,t)=>{let i=18,r=()=>(i=i*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,c=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,c,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,c,2+r()*15,0,qi*2),e.fill())}});return n.wrapS=n.wrapT=si,new _t({map:n,metalness:.24,roughness:.66,vertexColors:!0})}function vM(n,e){let t=Jt(),{box:i,bar:r,put:s}=t;function o(h,d,p,g){i(Zn,h,d,p,g,.22,.046);for(let y=0;y<5;y++)i(If,h+g*(y-2)*.188,d,p+.027,g*.091,.236,.013,0,0,-.48)}function c(h,d,p,g,y,x,f=0,S=0){s(new Rt(g,y,6,24),x,h,d,p,f,S)}if(n==="tires"){for(let h=0;h<3;h++){let d=h===2?.07:h===0?-.52:.53,p=h===2?.83:.23,g=h===2?.04:-.11,y=h===2?.57:qi*.5;c(d,p,g,.374,.156,mM,y);for(let x=0;x<20;x++){let f=2*qi*x/20,S=zs(f)*.52,T=us(f)*.52,m=new rn().setFromEuler(new Xn(y,0,f));s(new Tn(.057,.111,.225),gM,d+S,p+T*zs(y),g+T*us(y),m)}c(d,p-.102*us(y),g+.102*zs(y),.295,.019,Lo,y)}o(0,.29,.473,1.86);for(let h of[-1,1])i(Ll,.76*h,.18,.44,.052,.54,.048)}else if(n==="barrel"){for(let h=0;h<2;h++){let d=h===0?-.48:.46,p=h===0?-.17:.09,g=h===0?1.23:1.07;r(h===0?12334876:13976593,.419,[d,0,p],[d,g,p],24);for(let y of[.04,g*.31,g*.68,g-.02])c(d,y,p,.42,.023,Lo,qi*.5);r(16768925,.422,[d,g*.38,p],[d,g*.61,p],24),r(Zn,.083,[d+.21,g,p],[d+.21,g+.036,p],10),i(Zn,d,.49*g,p+.428,.212,.212,.02,0,0,qi*.25),i(If,d,.49*g,p+.442,.162,.162,.015,0,0,qi*.25),i(Zn,d,.51*g,p+.455,.042,.11,.012),i(Zn,d,.423*g,p+.455,.04,.034,.012);for(let y=0;y<12;y++)i(y%2?Ll:Lo,d+.36*us(y*.21),g*.21+.024*y,p+.415*zs(y*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(n==="wreck"){i(Ll,0,.46,0,1.48,.71,1.02,.04,0,.03),i(Zn,0,.19,.04,1.78,.23,1.13),i(Lo,0,.77,0,1.61,.18,1.12);for(let h of[-1,1]){i(Zn,.52*h,.92,0,.56,.29,1.11,0,0,-.34*h);for(let d=0;d<4;d++){let p=d*.25-.39;r(ls,.074,[.57*h,1.03,p],[.96*h,.69,p],8),r(Lo,.077,[.96*h,.69,p],[.92*h,.41,p],8),r(Zn,.053,[.34*h,.78,p],[.34*h,1.18,p],8),r(Ll,.109,[.34*h,1.18,p],[.34*h,1.21,p],8)}for(let d=0;d<6;d++)i(d%2?ls:Zn,.52*h,.75+d*.045,.578,.49,.027,.14,0,0,-.34*h)}for(let[h,d,p]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,p,[h,d,.51],[h,d,.646],16),c(h,d,.655,p-.021,.018,ls),r(ls,p*.32,[h,d,.66],[h,d,.705],8);r(Ll,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(n==="jump")i(Lo,0,2,0,.08,4.28,.083),i(Zn,0,.27,0,.18,.61,.18),i(If,0,.55,0,.19,.102,.19),i(ls,0,4.17,0,1.23,.045,.075);else{let h=Xi[n],d=n==="smoke"||n==="emp"||n==="bomb";if(i(Zn,0,.54,0,1.48,.94,1.11),d){i(3490643,0,.574,0,1.46,.612,1.192);for(let p of[-1,1]){r(ls,.027,[.352*p,1.09,0],[.352*p,1.24,0]);for(let g=0;g<3;g++)i(h,.66*p,.429+g*.093,.627,.134,.05,.025,0,0,p*.25);for(let g of[.253,.848])i(h,0,g,.614*p,1.068,.039,.026)}r(Zn,.04,[-.37,1.237,0],[.37,1.237,0])}i(h,0,.58,0,1.55,.71,1.165),i(Lo,0,1.06,0,1.55,.124,1.14);for(let p of[-1,1]){i(Zn,0,.55,.586*p,.94,.538,.042),i(Zn,.767*p,.548,0,.09,.56,.68);for(let g of[-1,1])i(Zn,.65*p,.556,.5*g,.242,1.11,.24),i(ls,.65*p,.873,.607*g,.146,.21,.054),r(ls,.039,[p*.637,.238,.6*g],[p*.637,.238,.646*g],6);for(let g=-2;g<=2;g++)i(ls,.627*p,1.15,g*.17,.165,.068,.112);i(Zn,0,.545+.484*p,0,1.625,.128,1.235)}}let a=t.finish(e).geometry,l=a.attributes.position,u=new Float32Array(l.count*2);for(let h=0;h<l.count;h++)u[2*h]=l.getX(h)+l.getZ(h)*.43,u[2*h+1]=l.getY(h)+l.getZ(h)*.69;return a.setAttribute("uv",new st(u,2)),a}function yM(n){let e="#"+(Xi[n]??If).toString(16).padStart(6,"0");return Df(t=>{function i(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([c,a],l)=>l?t.lineTo(c,a):t.moveTo(c,a)),t.closePath(),t.fill()}if(n==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])i([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(n==="danger"){i([[128,8],[253,230],[3,230]],"#161510"),i([[128,28],[236,220],[20,220]],e),i([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*qi),t.fill();let r="#fffdf5";if(n==="nitro"&&i([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),n==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),n==="shield"&&(i([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),i([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),n==="bomb"){let s=(o,c,a,l)=>{t.fillStyle=l,t.beginPath(),t.arc(o,c,a,0,2*qi),t.fill()};i([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),i([[77,151],[132,106],[148,126],[93,170]],r),i([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(n==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let c=s<0?qi:0;t.beginPath(),t.arc(128,128,o,c-.69,c+.69),t.strokeStyle=o===53?e:r,t.stroke()}i([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(n==="smoke"){t.fillStyle=r;for(let[s,o,c]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,c,0,2*qi),t.fill();i([[57,163],[183,163],[167,176],[76,176]],e),i([[106,184],[169,184],[150,196],[91,196]],r)}if(n==="fury"){for(let s of[100,156])i([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,n==="jump"?512:256)}function _M(n,e,t,i=!1){let r=new An(e,t,64);return r.instanceMatrix.setUsage(Bt),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=i,r.visible=!1,n.add(r),r}function bM(n){let t=new Float32Array(1260),i=new Float32Array(1260),r=[],s=new Map,o=new it;o.setAttribute("position",new st(t,3)),o.setAttribute("color",new st(i,3));let c=new il(o,new Ra({vertexColors:!0,transparent:!0,depthWrite:!1,blending:qn}));c.frustumCulled=!1,c.renderOrder=6,n.add(c);let a;return(l,u,h)=>{l!==a&&(a=l,r.length=0,s.clear());for(let p of l.list){let g=s.get(p.i)||[0,0],y=p.flash||0,x=p.hit||0;if(!l.test&&dM(p.s-u.s)<70&&(y>g[0]+.15||x>g[1]+.08)){let f=y>g[0]&&pM[p.event]||16747044;for(let S=0;S<42&&r.length<210;S++){let T=S%2?1:-1,m=Math.random;r.push({x:p.x+T*.92,y:p.y+.47+m()*.8,z:-p.s-.53,dx:T*(1+m()*10)+p.vx,dy:1+m()*9,dz:-p.v*(.32+m()*.81)+m()*6,life:.2+m()*.4,c:new Ye(S%4?f:16776416)})}}s.set(p.i,[y,x])}let d=0;for(let p=0;p<r.length;p++){let g=r[p];if(g.life-=h,g.dy-=h*20,g.life<=0)continue;r[d]=g;let y=.006+.009*Ux(1,g.life*5);g.x+=g.dx*h,g.y+=g.dy*h,g.z+=g.dz*h;let x=Ux(1,g.life*5);t.set([g.x,g.y,g.z,g.x-g.dx*y,g.y-g.dy*y,g.z-g.dz*y],d*6),i.set([g.c.r*x*3,g.c.g*x*3,g.c.b*x*3,g.c.r*x*.1,g.c.g*x*.1,g.c.b*x*.1],d*6),d++}r.length=d,c.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function kx(n){let e={},t={},i=[],r=xM(),s=new Zt(1,1),o=(f,S,T=!1)=>{let m=_M(n,f,S,T);return i.push(m),m};for(let f of["tires","barrel","wreck","jump",...Object.keys(Xi)])e[f]=o(vM(f,r),r,!0);for(let f of["jump","danger",...Object.keys(Xi)])t[f]=o(s,new Et({map:yM(f),alphaTest:.37,side:Mt}));let c=Df((f,S)=>{let T=f.createLinearGradient(0,0,S,0);for(let[v,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])T.addColorStop(v,"rgba(255,255,255,"+_+")");f.fillStyle=T,f.fillRect(0,0,S,S),f.globalCompositeOperation="destination-in";let m=f.createLinearGradient(0,0,0,S);m.addColorStop(0,"#fff0"),m.addColorStop(1,"#ffff"),f.fillStyle=m,f.fillRect(0,0,S,S)}),a=Df((f,S)=>{let T=f.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);T.addColorStop(0,"#fff"),T.addColorStop(.39,"#ffffff6b"),T.addColorStop(.65,"#ffffff21"),T.addColorStop(1,"#ffffff00"),f.fillStyle=T,f.fillRect(0,0,S,S)});function l(f,S){return o(s,new Et({map:f,transparent:!0,opacity:S,blending:qn,depthWrite:!1}))}let u=l(a,.85),h=l(c,.91),d=o(s,new Et({map:a,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),p=new Ut,g=new Ye,y=bM(n);function x(f,S,T,m,v,_=1,A=1,w=0,M=0,b){p.position.set(S,T,m),p.rotation.set(w,v,M,"YXZ"),p.scale.set(_,A,1),p.updateMatrix(),b!==void 0&&f.setColorAt(f.count,g.setHex(b)),f.setMatrixAt(f.count++,p.matrix)}return(f,S,T)=>{for(let m of i)m.count=0;if(y(f,S,T),!f.test){for(let m=S.cursor||0;m<yt.length;m++){let{x:v,s:_,kind:A}=yt[m],w=_-S.s;if(w>196)break;if(w<0||A==="barrel"&&f.spent.includes(m))continue;let M=Pe(v,_),b=-Math.atan(pi(_)),R=Xi[A],D=-_,E=zs(b),P=us(b),N=Math.atan(Pe(v-P*.5,_+E*.5)-Pe(v+P*.5,_-E*.5)),B=Math.atan(Pe(v+E*.5,_+P*.5)-Pe(v-E*.5,_-P*.5));x(e[A],v,M,D,b,1,1,N,B),x(d,v,M+.048,D,b,3.65,2.72,-qi*.5+N,B);let Y=Math.atan2(S.x-v,w+9),J=De((w-30)/95,0,1),ge=De(w/9,.035,1);if(R){let se=1+.09*us(f.t*6.3+m),ve=2.61+J*1.16,ce=(1.44+J*1.5)*ge;x(h,v,M+1.05+3.6*ge,D,Y,1.62*se*ge,7.2*ge,0,0,R),x(u,v,M+ve,D,Y,ce*2.9*se,ce*2.9*se,0,0,R),x(t[A],v+.15*us(Y),M+ve,D+.15*zs(Y),Y,ce,ce),x(u,v,M+.075,D,b,4.5,4,-qi*.5+N,B,R),x(t[A],v+.654*us(b),M+.547,D+.654*zs(b),b,.522,.522)}else{let se=(.92+1.32*J)*ge;x(t.danger,v,M+1.98+J*.78,D,Y,se,se)}}for(let[m,,v]of ii){let _=m-v*.57;if(!(_<S.s-12||_>S.s+212))for(let A of[-1,1]){let w=ut(_)+A*(Vt(_)+.38),M=Pe(w,_),b=-Math.atan(pi(_-27))-.18*A;x(e.jump,w,M,-_,b),x(t.jump,w+.068*us(b),M+2.82,-_+.068*zs(b),b,1.32,2.64)}}}for(let m of i)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0))}}var Lf=q,{sin:Pn,cos:Vs,PI:Uo}=Math,Fx=new Lf(0,1,0),pr=n=>n<=0?0:n>=1?1:n*n*(3-2*n);function Uf(n,e){let t=Math.abs(n),i=1.132+.049*(e+1.32)-.022*pr((t-.25)/.31),r=pr((.355-t)/.055)*pr((e+1.2)/.062)*pr((-.51-e)/.08);return i+(1.216-i)*r+.71*Math.max(0,e+.43)*pr((.78-t)/.24)}function Nx(){let n=new Ot;n.name="42";function e(I,le=.55,be=.34){return new _t({color:I,metalness:le,roughness:be})}let t=e(15332351,.31,.22),i=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),c=e(1578772,.12,.78),a=e(12611900,.63,.28),l=e(466741,.39,.12),u=new Et({color:5303551}),h=new Et({color:16121855}),d=new Et({color:16731672}),p=new Map;function g(I,le=0,be=0,j=0){let re=new Ot;return re.position.set(le,be,j),I.add(re),re}function y(I,le,be,j,re,Te){let xe=new rt(le,be);return xe.position.set(j,re,Te),I.add(xe),xe.castShadow=!be.isMeshBasicMaterial,xe.receiveShadow=!0,xe}function x(I,le){return p.has(I)||p.set(I,le()),p.get(I)}function f(I,le,be,j,re,Te,xe,_e,ze=0){let Xe=ze?x([Te,xe,_e,ze].join(),()=>new Us(Te,xe,_e,2,ze)):x("cube",()=>new Tn),z=y(I,Xe,le,be,j,re);return ze||z.scale.set(Te,xe,_e),z}function S(I,le,be,j,re,Te,xe,_e="y",ze=16){let Xe=y(I,x("tube"+ze,()=>new Rr(1,1,1,ze)),le,be,j,re);return Xe.scale.set(Te,xe,Te),_e==="x"&&(Xe.rotation.z=Uo/2),_e==="z"&&(Xe.rotation.x=Uo/2),Xe}function T(I,le,be,j,re,Te){let xe=y(I,x("sphere",()=>new hn(1,18,12)),le,be,j,re);return xe.scale.setScalar(Te),xe}function m(I,le,be){I.position.copy(le),I.scale.y=I.position.distanceTo(be),I.quaternion.setFromUnitVectors(Fx,v.subVectors(be,le).normalize())}let v=new Lf;function _(I,le,be=t){let j=g(I);return S(j,s,0,.5,0,le*.65,1),S(j,r,0,.42,0,le,.67),S(j,be,0,.36,0,le*1.08,.42),S(j,a,0,.68,0,le*1.09,.065),j}let A=g(n),w=g(A),M=g(w,0,.148,-.028);S(w,r,0,-.101,0,.077,.081),S(w,s,0,-.114,0,.083,.015),f(w,o,0,0,0,.202,.185,.161,.042),f(w,t,0,.009,-.027,.211,.153,.148,.035),f(w,r,0,-.061,-.099,.092,.021,.016,.005);for(let I=0;I<4;I++)f(w,I===3?i:u,-.029+.019*I,-.061,-.109,.011,.015,.003);f(w,r,0,.015,.081,.16,.14,.056,.012);for(let I=-2;I<=2;I++)f(w,s,0,.019+I*.018,.109,.113,.007,.013);for(let I of[-1,1])S(w,a,I*.076,.01,.084,.019,.143),S(w,o,I*.076,.054,.084,.022,.019),S(w,s,I*.112,.025,0,.039,.048,"x"),S(w,r,I*.14,.025,0,.035,.012,"x");S(w,r,0,.102,-.025,.058,.071),S(w,a,0,.105,-.025,.062,.016),f(M,r,0,.035,0,.291,.145,.143,.036),f(M,t,0,.059,.013,.31,.141,.142,.038),f(M,i,0,.108,-.041,.311,.026,.114,.012),f(M,r,0,.074,.083,.195,.052,.012,.005);for(let I=-3;I<=3;I++)f(M,I===-3?d:I===3?u:o,I*.023,.073,.09,.012,.026,.004);let b=[];for(let I of[-1,1]){let le=g(M,I*.073,.032,-.066);S(le,r,0,0,0,.072,.065,"z",32),S(le,s,0,0,-.028,.065,.018,"z",32),S(le,o,0,0,-.039,.059,.009,"z",32),S(le,l,0,0,-.044,.053,.009,"z",32);let be=g(le,0,0,-.049);b.push(be),S(be,u,0,0,0,.034,.006,"z",32),S(be,r,0,0,-.004,.026,.005,"z",32),S(be,l,0,0,-.007,.018,.005,"z"),T(be,h,-.011,.014,-.011,.008),T(be,h,.007,-.004,-.011,.003),f(le,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=I*.089,S(M,o,I*.155,.038,.009,.042,.025,"x"),S(M,s,I*.17,.038,.009,.028,.013,"x"),S(M,r,I*.18,.038,.009,.012,.013,"x",6)}let R=g(w,-.095,.069,.108);S(R,s,0,.034,0,.018,.042);for(let I=0;I<6;I++)S(R,r,0,.061+I*.009,0,.013,.006);S(R,s,0,.202,0,.004,.222),S(R,r,0,.313,0,.012,.031);let D=new Et({color:16729606}),E=T(R,D,0,.34,0,.019),P=T(R,new Et({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),N=["101101111001001","111001111100111"];function B(I,le,be,j,re){for(let Te=0;Te<2;Te++)for(let xe=0;xe<15;xe++)N[Te][xe]==="1"&&f(I,h,le-(Te*4+xe%3-3)*re,be+(2-Math.floor(xe/3))*re,j,re*1.02,re*1.02,.002)}f(w,i,0,.021,-.102,.113,.091,.012,.004),B(w,0,.021,-.11,.012),f(M,i,0,.114,-.1,.081,.049,.009,.004),B(M,0,.114,-.106,.008);let Y=[];for(let I of[-1,1])for(let le of[-1,1]){let be=g(A);be.name="Grip "+I+" "+le,be.rotation.y=-I*(le<0?.54:2.43),f(be,c,0,.011,0,.083,.022,.103,.008),f(be,t,0,.027,0,.08,.028,.091,.009);for(let re of[-1,1])f(be,s,.023*re,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;T(be,r,0,.049,0,.023);let j=g(A);S(j,o,0,0,0,.033,.054,"x"),S(j,s,I*.028,0,0,.022,.013,"x"),S(j,r,I*.037,0,0,.011,.006,"x",6),Y.push({s:I,front:le,foot:be,knee:j,upper:_(A,.019,o),lower:_(A,.021)})}let J=.85;A.scale.setScalar(J);let ge=g(n),se=e(1645342,.025,.76),ve=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];y(ge,new cr(ve.map(([I,le])=>new Oe(I,le)),48),se,0,0,0);let ce=e(16777215,.02,.53),ee=256,we=512,Me=new Uint8Array(ee*we*4);for(let I=0;I<we;I++)for(let le=0;le<ee;le++){let be=le/ee*Uo*2,j=(I*ee+le)*4,re=be*17+.74*Pn(I*.021+2*be)+.12*Vs(I*.013+6*be),Te=9*Pn(re)+5*Pn(re*3+.38)+2*Pn(re*6)+4*Vs(be*32+I*.014)+5*Vs(be*87+I*.07);Me.set([196+Te,135+Te,72+Te,255],j)}ce.map=new oi(Me,ee,we),ce.map.colorSpace=At,ce.map.magFilter=en,ce.map.minFilter=fp,ce.map.generateMipmaps=!0,ce.map.needsUpdate=!0;let Z=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];y(ge,new cr(Z.map(([I,le])=>new Oe(I,le)),32),ce,0,0,0).rotation.x=Uo/2;let $=[];for(let I of[-1,1]){let le=g(n),be=g(n);S(be,o,0,0,0,.032,.054,"x"),S(be,a,I*.03,0,0,.024,.012,"x"),f(le,r,0,0,0,.069,.054,.061,.014);for(let j=-1;j<=1;j++)f(le,s,-I*.014,.011,j*.023,.056,.031,.019,.005),f(le,o,-I*.041,-.004,j*.023,.018,.027,.019,.005);f(le,t,I*.029,0,0,.025,.05,.06,.009),f(le,i,0,.034,0,.069,.02,.073,.009);for(let j=-1;j<=1;j++)f(le,t,-I*.024,.03,j*.023,.033,.014,.019,.004),S(le,r,I*.031,.016,.021*j,.006,.016,"x",8);f(le,u,I*.018,.045,0,.006,.003,.05),S(be,i,I*.025,0,0,.034,.013,"x"),S(be,s,I*.036,0,0,.017,.008,"x",8),$.push({hand:le,elbow:be,s:I,upper:_(n,.022,o),fore:_(n,.024)})}let fe=[];for(let I=0;I<18;I++){let le=f(n,I%3?i:h,0,0,0,.003,.025,.003);le.material=I%3?d:h,le.castShadow=!1,fe.push(le)}let ye=new vo(16752949,0,.73,2);ye.position.set(.037,.075,-.36),n.add(ye);let oe=new Lf,Ie=new Lf;function Se(I,le,be,j,re=0,Te){let{progress:xe=1,dx:_e=0,dz:ze=0}=Te||{},Xe=Math.hypot(_e,ze),z=Math.max(2,Math.round(Xe/.176)),L=xe*z,ne=j*pr(xe*8)*pr((1-xe)*8),W=be?Pn(I*15)*j:Pn(L*2*Uo)*ne,te=Xe?ne*_e/Xe:0;A.visible=!be,be?(w.position.set(.014*W,.342-.044*le+.012*j*Vs(I*30)+.003*Pn(I*4),-.05*le),w.rotation.set(-.13*le-.08*j,.12*W,.058*W)):(w.position.set(.019*W+.022*te,.215-.034*le-.018*ne+.006*ne*Vs(L*4*Uo)+.003*Pn(I*4),-.035*le-.015*ne),w.rotation.set(-.36-.1*le-.1*ne,.09*W-.24*te,.078*W-.055*te),M.position.set(0,.123,-.067),M.rotation.set(.25-.14*le+.038*Pn(I*5),.12*Pn(I*3.4)-.26*te,-.06*W+.04*Pn(I*3)));let C=I%1.4,H=C<.14||C>.24&&C<.35||re>0;D.color.setHex(H?16736272:7673607),P.visible=H,E.scale.setScalar(H?.021:.017),re&&(w.position.y+=.016*re,w.rotation.z+=.115*Pn(I*13)*re,M.rotation.y+=.27*Vs(I*13)*re),R.rotation.set(.86+.31*ne+.12*Pn(I*17),0,.15*Pn(I*12));for(let X of b)X.position.x=.009*Pn(I*3.4),X.position.y=-.005-.006*le,X.scale.y=1-.92*Math.pow(Math.max(0,Vs(I*2.6)),170);for(let{s:X,front:U,foot:O,knee:V,upper:K,lower:me}of Y){let Q=(X*U>0?.5:0)+(U>0?.055:0),de=Math.floor(L-Q),G=(L-Q-de)/.415,he=de<=0?0:de>=z?1:pr((de+Q-.29)/z),ie=de<0?0:de>=z-1?1:pr((de+Q+.71)/z),Re=(he+(ie-he)*pr(G)-pr(xe))*n.scale.x,Ce=de>=0&&de<z&&G<1?.081*Pn(Uo*G)**2:0,pe=.264*X+Re*_e,Le=.169*U+Re*ze,Ge=n.position,xt=Uf(Ge.x+pe,Ge.z+Le)-Ge.y;O.position.set(pe/J,xt/J+Ce,Le/J),O.rotation.x=U*(.052+Ce*3),oe.set(.072*X,-.076,.05*U).applyQuaternion(w.quaternion).add(w.position),V.position.lerpVectors(oe,O.position,.53),V.position.x+=.132*X,V.position.z+=.085*U,V.position.y+=.175+.42*Ce-.022*le-.014*ne,m(K,oe,V.position),Ie.copy(O.position),Ie.y+=.049,m(me,V.position,Ie)}if(be)ge.position.set(.038+.087*(1-le),.109+.286*(1-le)+.008*W+.17*re,-.364+.089*(1-le)),ge.rotation.set(.96-1.04*le+.59*re,.41,0,"YXZ");else{let X=1-le;ge.position.set(.038+.135*X,.109+(.201-.073*ne)*X+.008*W+.117*re,-.364+.048*X),ge.rotation.set((.77-.28*ne)*X-.08+.54*re,.41,0,"YXZ")}for(let{s:X,elbow:U,hand:O,upper:V,fore:K}of $){if(oe.set(X*.126,.025,0).applyQuaternion(w.quaternion).add(w.position),be||oe.multiplyScalar(J),X===1)O.position.set(.013,0,.215).applyQuaternion(ge.quaternion).add(ge.position),O.quaternion.copy(ge.quaternion),be?U.position.set(.231,.239-.091*le,-.039+.024*W):U.position.set(.215,.18-.039*le-.045*ne,-.051+.02*W);else if(be)O.position.set(-.148,.058+.054*(1-le)+.023*W,-.241+.048*W),O.rotation.set(-.24+.09*W,.4,.76),U.position.set(-.235,.216-.057*le,-.071+.025*W);else{let Q=-.226+.076*ne,de=n.position;O.position.set(-.12,.036+Uf(de.x+-.12,de.z+Q)-de.y+.072*ne,Q),O.rotation.set(-.08,.28,.15+.27*ne),U.position.set(-.192,.149-.044*le,-.067+.018*W)}m(V,oe,U.position),m(K,U.position,O.position)}let k=Math.max(0,le*10-9);ye.intensity=.19*k;for(let X=0;X<fe.length;X++){let U=fe[X],O=(I*7+.378*X)%1,V=X*2.4;U.visible=k>.005,U.visible&&(v.set(Vs(V),.5+Pn(X*21)*.4,Pn(V)),U.position.copy(v).multiplyScalar(O*.19).add(oe.set(.038,.018-.049*O*O,-.365)),U.quaternion.setFromUnitVectors(Fx,v.normalize()),U.scale.set(.003,.028,.003).multiplyScalar(k*(1-O)))}}return Se(0,0,!1,0),{group:n,update:Se}}var{sin:CA,cos:RA,hypot:PA,abs:IA,min:DA,max:LA}=Math,Ul=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]];var{sin:Ox,cos:SM}=Math;function Bx(n){let e=new Ot,[t,i]=Ul[n];e.position.set(t,n===1?1.113:1.138,i),e.rotation.x=n===1?-.173:-.088;function r(u,h,d,p,g,y,x){let f=new rt(new Tn(h,d,p),new _t({color:u,metalness:.62,roughness:.38}));return f.position.set(g,y,x),f.castShadow=f.receiveShadow=!0,e.add(f),f}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let h of[-.079,.079])r(13814716,.021,.014,.021,u,.048,h);let c=new Et({color:16740373,transparent:!0,depthWrite:!1}),a=new rt(new al(.185,.196,64,1,0,6.28),c);a.rotation.x=-Math.PI/2,a.position.y=.116,e.add(a);let l=r(16777215,.009,.014,.114,.09,.053,0);return l.material=c,{part:e,update(u,h,d){a.visible=d&&h<3,a.scale.setScalar(1+.056*Ox(u*7)),c.color.setHex(h===3?5701083:d?16757270:16726018),c.opacity=d?.88+.12*SM(u*6):.85,s.rotation.z=(3-h)*.093,s.position.y=.032+.008*(3-h),s.material.color.setHex(h===3?8958140:7360580),o.forEach((p,g)=>{p.rotation.y=Ox(g*4)*(3-h)*.067,p.position.y=.047+.007*(3-h)})}}}function zx(){let n=new Ot,e=Nx(),t=Ul.map((a,l)=>Bx(l));n.name="Atlas repair deck",n.add(e.group,...t.map(a=>a.part));let i=[[-.13,-.34],...Ul.map(([a,l])=>[a-.038,l+.36])],r=[];function s(a){let l=a.children[0],u=l.getObjectByName("Hood cradle"),h=l.getObjectByName("Siege launcher"),d=h?.parent;r=h?.children.filter(p=>p.material?.blending===qn)||[],u&&d&&(u.position.set(0,.434,.62),d.position.set(0,2.1,.62)),l.add(n),n.visible=!1}function o(a,l){if(n.visible=a.active&&!l.out&&!l.done&&!l.reboot,!n.visible)return;let{panel:u,elapsed:h,travel:d,hit:p,hits:g}=a,[y,x]=i[u],[f,S]=i[u+1],T=f-y,m=S-x,v=d*d*(3-2*d),_=y+T*v,A=x+m*v;e.group.position.set(_,Uf(_,A),A),e.update(h,p,!1,d<1?1:0,0,{progress:d,dx:T,dz:m});for(let w=0;w<t.length;w++)t[w].update(h,De(g-3*w,0,3),w===u)}function c(a,l,u,h){for(let y of r)y.visible=!1;let d=De((1.32-u)/.9,0,1),p=1-De(h/.72,0,1),g=e.group.position.x*(.06+.94*d)+.1*(1-d);a.position.set(g,1.78+.04*p,-.25-.18*p),l.set(g,a.position.y-2.74+.64*p,a.position.z-10),n.localToWorld(a.position),n.localToWorld(l),a.fov=69+20*d+5*p}return{attach:s,detach(){n.removeFromParent(),r=[]},update:o,view:c}}var{min:MM,max:hc,abs:Ii,sin:tn,cos:gr,PI:Ff}=Math,Yi=n=>(n=De(n,0,1),n*n*(3-2*n)),lc=n=>()=>((n=Math.imul(1664525,n)+1013904223|0)>>>0)/4294967296;function TM(){let e=lc(45),t=new Uint8Array(512*512*4),i=Float32Array.from({length:1024},e);function r(o,c,a){o*=a/512,c*=a/512;let l=o|0,u=c|0,h=Yi(o-l),d=Yi(c-u),p=a-1,g=l&p,y=l+1&p,x=(u&p)*32,f=(u+1&p)*32;return(i[x+g]*(1-h)+i[x+y]*h)*(1-d)+(i[f+g]*(1-h)+i[f+y]*h)*d}for(let o=0;o<512;o++)for(let c=0;c<512;c++){let a=(o*512+c)*4,l=r(c,o,4),u=r(c,o,16),h=r(c,o,32),d=(o*22+c*4)*Ff*2/512+l*14+u*1.3+h*.62,p=(o*19+c*7)*Ff*2/512+l*11+u*2.2,g=d+.31*gr(d)+.33*tn(p-d);t[a]=e()*255,t[a+1]=De(125+tn(g)*83+gr(2*g+.7)*25+tn(p)*27,0,255),t[a+2]=(l*.57+u*.31+h*.12)*255,t[a+3]=183}for(let o=0;o<3100;o++){let c=e()*512|0,a=e()*512|0,l=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let h=-4;h<=4;h++)h*h+u*u*1.8<l*l&&(t[4*((a+u&511)*512+(c+h&511))+3]=h+u>.35*l?234:45+90*e())}let s=new oi(t,512,512,ai);return s.wrapT=s.wrapS=si,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=en,s.minFilter=Nn,s.needsUpdate=!0,s}var wM=[.963,.963,1.036,.906,.897];function AM(n){let e=1.42*tn(.039*n)+.47*tn(.102*n);return[-2.65+e+.84*tn(.061*n),2.65+e-.76*tn(.084*n),-6.02+1.82*tn(.026*n+.9)+.63*tn(.124*n+.21),6.13+1.78*tn(.043*n+2.45)+.74*gr(.112*n),3.6*tn(.031*n+.17)+.56*gr(.106*n)]}function EM(n){let{width:e,data:t}=n.image,i=new Uint8Array(e*e*4),r=e-1,s=(c,a,l,u)=>De(128+(t[c+l]-t[a+l])*u,0,255);for(let c=0;c<e;c++)for(let a=0;a<e;a++){let l=4*(c*e+a),u=4*(c*e+(a-1&r)),h=4*(c*e+(a+1&r)),d=4*((c-1&r)*e+a),p=4*((c+1&r)*e+a);i[l]=s(h,u,1,1.43),i[l+1]=s(p,d,1,1.43),i[l+2]=s(h,u,3,.72),i[l+3]=s(p,d,3,.72)}let o=new oi(i,e,e,ai);return o.wrapS=o.wrapT=si,o.anisotropy=4,o.minFilter=Nn,o.magFilter=en,o.generateMipmaps=!0,o.needsUpdate=!0,o}function CM(n){let e=new _t({roughness:.97,vertexColors:!0}),t={value:0},i=EM(n),r=new xo().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=Ar,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:n},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:i},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function Vx(){let n=[],e=[],t=[],i=new Map;function r(l,u,h,d,p=1){let g=n.length/3,y=i.get(d);return y||(y=new Ye(d),i.set(d,y)),n.push(l,u,h),e.push(y.r*p,y.g*p,y.b*p),g}function s(l,u,h,d){t.push(l,u,h,l,h,d)}function o(l,u,h,d,p,g=1,y=1){s(r(...l,p,g),r(...u,p,g),r(...h,p,y),r(...d,p,y))}function c(l,u,h,d,p,g,y){let x=l-d/2,f=l+d/2,S=h-g/2,T=h+g/2,m=u+p;o([x,u,T],[f,u,T],[f,m,T],[x,m,T],y,.77),o([f,u,T],[f,u,S],[f,m,S],[f,m,T],y,.77),o([f,u,S],[x,u,S],[x,m,S],[f,m,S],y,.77),o([x,u,S],[x,u,T],[x,m,T],[x,m,S],y,.77),o([x,m,T],[f,m,T],[f,m,S],[x,m,S],y)}function a(l){let u=new it;u.setAttribute("position",new je(n,3)),u.setAttribute("color",new je(e,3)),u.setIndex(t),u.computeVertexNormals();let h=new rt(u,l);return h.castShadow=h.receiveShadow=!0,h}return{pt:r,quad:s,panel:o,post:c,finish:a,tri:(l,u,h)=>t.push(l,u,h)}}var Or=[0];for(let n=1;n<=40;n++)Or.push(n*.3);for(let n=1;n<=7;n++)Or.push(12+n*6/7);for(let n=1;n<=72;n++)Or.push(18+n*1.75);for(let n=1;n<=31;n++)Or.push(144+n*2.4);for(let n=1;n<=6;n++)Or.push(218.4+n*3.6);for(let n=1;n<=12;n++)Or.push(240+8*2**n);Or.unshift(...Or.slice(1).reverse().map(n=>-n));function*RM(n,e,t){let i=Or.length,r=e/2,s=new it,o=i*(r+1),c=new Float32Array(o*3),a=new Float32Array(o*2),l=new Float32Array(o*4),u=new Float32Array(o),h=new Float32Array(o*3),d=new Uint16Array(r*(i-1)*6),p=0;for(let x=0;x<=r;x++){x%10===0&&(yield);let f=n+x*2,S=ut(f),T=Vt(f),m=nr(f),v=AM(f),_=f<500?46:1e3*Math.round(f/1e3),A=Ii(f-_)<2.5&&_<=$t;for(let w=0;w<i;w++){let M=Or[w],b=Ii(M),R=S+M,D=Pe(R,f);if(b<T){let N=0;for(let B=0;B<5;B++){let Y=Ii(Ii(M-v[B])-wM[B]);N=hc(N,Yi(1-Y/.48)*(B<2?1:.66))}D-=.019*N*Yi(T-b)}let E=x*i+w;for(let N=0;N<4;N++)l[E*4+N]=v[N];u[E]=v[4],c[3*E]=R,c[3*E+1]=D,c[3*E+2]=-f,a[2*E]=M,a[2*E+1]=T;let P=.962+(1-Yi((b-156)/84))*(.052*gr(R*.19+f*.1)+.079*tn(D*.32+R*.04));if(b>16&&b<178&&m<.95){let N=0;for(let B of[7,17,29]){let Y=R+B*.786,J=f+B*.618,ge=Pe(Y,J)-D;N=hc(N,Yi((ge/B-.411)/.215))}P*=1-.44*N*Yi((b-16)/12)*Yi((178-b)/60)}if(A){let N=Ii(R-ut(_))-Vt(_)-1.38;P*=1-.64*Yi(1-Math.hypot(N*.57,(f-_)*.48))}if(h[3*E]=(.887-.076*m)*P,h[3*E+1]=(.484+.226*m)*P,h[3*E+2]=(.219+.328*m)*P,x&&w){let N=E-i-1,B=E-i,Y=E-1,J=!1;if(b>13&&b<240){let ge=c[N*3+1]+D,se=c[B*3+1]+c[Y*3+1];if(Ii(ge-se)>.01){let ve=2*Pe((R+c[N*3])*.5,f-1);J=Ii(ge-ve)>Ii(se-ve)}}J?(d[p++]=N,d[p++]=B,d[p++]=Y,d[p++]=B,d[p++]=E,d[p++]=Y):(d[p++]=N,d[p++]=B,d[p++]=E,d[p++]=N,d[p++]=E,d[p++]=Y)}}}yield,s.setAttribute("position",new st(c,3)),s.setAttribute("uv",new st(a,2)),s.setAttribute("color",new st(h,3)),s.setAttribute("grooves",new st(l,4)),s.setAttribute("skid",new st(u,1)),s.setIndex(new st(d,1)),s.computeVertexNormals();for(let x of[0,r]){let f=n+x*2;for(let S=0;S<i;S++){let T=x*i+S,m=c[T*3],v=Pe(m-.65,f)-Pe(m+.65,f),_=Pe(m,f+.65)-Pe(m,f-.65),A=1/Math.hypot(v,1.3,_);s.attributes.normal.setXYZ(T,A*v,A*1.3,A*_)}}let g=s.attributes.normal.array;for(let x=0;x<g.length;x+=3){let f=.69*g[x]+.48*g[x+1]-.54*g[x+2],S=Yi((.43-f)/.48);h[x]*=1-.42*S,h[x+1]*=1-.43*S,h[x+2]*=1-.21*S}let y=new rt(s,t);return y.receiveShadow=!0,y}function PM(n){let e=new cl({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:n},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function IM(n,e,t,i,r,s){let c=e()*6,a=[],l=.32+.54*e(),u=.83+.68*e(),h=e()*.42;for(let f=0;f<34;f++){let S=c+2*Ff*(f+.34*e())/34,T=e()**4,m=.93+.078*tn(5*S)+.058*gr(7*S)+e()*.1-.17*T,v=.012*tn(S*3)+.03*e()-.08*T-h*Yi((.46+tn(S))*.9);a.push([gr(S)*m,tn(S)*m*u,v,.91+.15*e()-.51*T])}let d=.43+.19*e(),p=lc(t*713+i*831|0),g=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[d-.11,.9,10703669],[d-.05,.8,8404528],[d,.81,11757121],[d+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],y;for(let f=0;f<g.length;f++){let[S,T,m]=g[f],v=[],_=f>=2&&f<=6?p:e;for(let A=0;A<34;A++){let[w,M,b,R]=a[A],D=T*(1+hc(0,S)*(l-.66))*(.96+.08*_())*s,E=r*(S+hc(0,S)**2*b)+.34*(p()-.5);v.push(n.pt(t+w*D,E,i+M*D,m,R*(.84+p()*.32)))}if(f)for(let A=0;A<34;A++){let w=(A+1)%34;n.quad(y[w],y[A],v[A],v[w])}y=v}let x=n.pt(t,r*(.998-h*.2),i,13074515);for(let f=0;f<34;f++)n.tri(y[f],x,y[(f+1)%34])}function Gx(n,e,t,i,r,s,o){let a=e()*6,l=s*(.5+e()*.78),u=n.pt(t,i+l,r,o),h;for(let d=0;d<5;d++){let p=a+d*2*Ff/5,g=s*(.69+e()*.52),y=gr(p)*g,x=tn(p)*g,f=n.pt(t+y,i-.31*s,r+x,o,.39);d||(h=f),n.pt(t+.61*y,i+l*(.56+.43*e()),r+.61*x,o,.97+e()*.23)}for(let d=0;d<5;d++){let p=h+d*2,g=h+(d+1)%5*2;n.quad(g,p,p+1,g+1),n.tri(g+1,p+1,u)}}function DM(n,e,t,i,r,s){for(let o=0;o<16;o++){let c=o*2.4,a=s*(.3+.76*e()),l=s*(.05+.84*e()),u=s*(.035+e()*.07),h=gr(c)*l,d=tn(c)*l,p=o%3?12162891:8943681;n.tri(n.pt(t+h*.16-u,i-.09,r+d*.16,p,.3),n.pt(t+h*.16+u,i-.09,r+d*.16+u,p,.42),n.pt(t+h+.18*a,i+a,r+d,p,1.55))}}var mr=1384744,uc=16774104,Nr=16733964,kf=6709849;function LM(n,e,t){let i=ut(e)+t*(Vt(e)+.3),r=Pe(i,e),s=-e,o=(pi(e+16)-pi(e-16))/32;if(n.post(i,r-.61,s,.092,1.67,.084,uc),n.post(i,r+.79,s,.118,.31,.103,Nr),n.post(i,r+.68,s,.111,.11,.105,mr),Ii(o)>.0052&&Math.sign(o)===-t){n.post(i,r+.82,s,.084,1.14,.08,kf);let c=Math.atan(pi(e-16))+.22*t,a=(l,u,h=0)=>[i+l*gr(c)-h*tn(c),r+u,s+l*tn(c)+h*gr(c)];n.panel(a(-1.25,1.02),a(1.25,1.02),a(1.25,2.4),a(-1.25,2.4),uc),n.panel(a(-1.19,1.08,.012),a(1.19,1.08,.012),a(1.19,2.34,.012),a(-1.19,2.34,.012),mr);for(let l of[-.52,.52]){let u=l+t*.49,h=l+t*.06;n.panel(a(u,1.17,.023),a(h,1.17,.023),a(h-t*.57,1.71,.023),a(u-t*.57,1.71,.023),16763941),n.panel(a(u-t*.57,1.71,.023),a(h-t*.57,1.71,.023),a(h,2.25,.023),a(u,2.25,.023),16763941)}}else if(e%60===0){n.post(i,r+.75,s,.056,3.52,.056,mr);let c=(u,h)=>{let d=De((u-3.52)*1.42,0,1),p=De((u-1.21)/3,0,1);return[i+t*(h?.85-d*d*.8:.018),r+u,s+.11*tn(4*p+e)*h]},a=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],l=[mr,uc,mr,Nr,uc,Nr,Nr,Nr,Nr,Nr];for(let u=1;u<a.length;u++){let h=a[u-1],d=a[u];n.panel(c(h,0),c(h,1),c(d,1),c(d,0),l[u-1])}}}function UM(n,e,t){let i=ut(e),r=Pe(i,e),s=Vt(e)+1.38,o=hc(r,Pe(i-s,e),Pe(i+s,e))+7.35,c=-e;for(let l of[-1,1]){let u=i+l*s,h=Pe(u,e)-.13;n.post(u,h-.94,c,1.04,o-h+2.32,.81,mr),n.post(u,h-.94,c,1.39,1.19,1.19,mr),n.post(u,h-.94,c,1.13,1.38,.86,kf),n.post(u,h+.44,c,1.11,.84,.85,Nr);for(let d=0;d<3;d++){let p=h+1.54+d*.66;n.panel([u-.51,p,c+.41],[u+.51,p+.41,c+.41],[u+.51,p+.72,c+.41],[u-.51,p+.31,c+.41],uc)}for(let d of[-1,1])n.post(u+d*.507,h,c+.394,.072,o-h+1.28,.068,10263968);for(let d of[-1,1]){let p=u+l*d*1.39;n.post(p,Pe(p,e)-.7,c,.056,o-Pe(p,e)+3.4,.056,kf),n.post(p,Pe(p,e)-.7,c,.161,.884,.161,mr),n.panel([p,o+1.41,c],[p+l*1.53,o+1.16,c-.43],[p+l*1.53,o+2.11,c-.43],[p,o+2.7,c],d>0?Nr:mr)}}n.post(i,o,c,2*s+1.05,1.91,1.04,mr),n.post(i,o-.11,c,2*s+1.05,.12,1.04,Nr),n.post(i,o+1.9,c,2*s+1.05,.08,1.04,kf),n.post(i,o-.17,c,2*s+.25,.07,.77,mr);for(let l of[-1,1])for(let u=0;u<7;u++)for(let h=0;h<5;h++)(u+h)%2===0&&n.post(i+l*(s-u*.36),o+.05+h*.36,c+.546,.36,.36,.04,uc);if(!t.has(e)){let l=document.createElement("canvas");l.width=1024,l.height=128;let u=l.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===$t?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let h=new En(l);h.colorSpace=At,h.anisotropy=4,t.set(e,new Et({map:h}))}let a=new rt(new Zt(MM(13.5,2*s-5.3),1.69),t.get(e));return a.position.set(i,o+.945,c+.556),a}function p0(n,e,t,i){let r=9+i()*7,s=3.6+i()*1.4,o=4+Math.floor(i()*5),c=7554607,a=7826526,l=12688498,u=Math.floor(i()*(o-2))+1,h=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],d;for(let p=0;p<=o;p++){let g=e+p*s,y=Vt(g)+r+.48*tn(p*.87),x=ut(g)+t*y,f=-g,S=Pe(x,g),T=p===u||p===o,m=.92-.36*i()-(T?.83:0),v=t*(.21*i()+(T?.57:0)),_=h.map(([A,w])=>[x+v*w-t*(A+.08),S+m+w,f+.18*w]);if(T||(n.post(x,S-.81,f,.143,m+1.23,.171,c),n.post(x,S+m+.306,f,.167,.095,.197,l),n.post(x-t*.134,S+m-.034,f,.142,.068,.072,2696997)),p&&p!==u+1){let A=i()>.5;for(let w=1;w<_.length;w++){let M=w===9||w===4?c:A&&w>5?l:a;n.panel(d[w-1],_[w-1],_[w],d[w],M,.64+.31*i(),.75+.33*i())}}d=_}}function kM(n){let e=new _t({vertexColors:!0,roughness:.92,side:Mt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:n},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*FM(n,e,t,i,r){let s=Vx(),o=lc(38708+n),c=!1,a=Vx(),l=lc(n+9476),u=lc(8517+n),h=[],d=nr(n),p=n<2e3||n>5900&&n<8100,g=lc(11689+n*23);n>=0&&n<$t&&d<.65&&(n===0?(p0(a,19,1,g),p0(a,74,-1,g)):g()<(p?.67:.32)&&p0(a,n+7+g()*67,g()>.5?1:-1,g));for(let y of[-1,1]){for(let x=0;x<e;x+=12){let f=n+x;f>=0&&f<=$t&&Ii(f-46)>4&&Ii(f-1e3*Math.round(f/1e3))>3&&LM(a,f,y)}if(yield,d<.5&&o()<(p?.81:.24)){let x=n+o()*e,f=ut(x)+y*(p?164+o()*51:184+o()*65),S=p?41+o()*44:22+o()*26,T=p?2+Math.floor(o()*3):2;for(let m=0;m<T;m++){let v=f+y*o()*25,_=-x+o()*90-45,A=m===0?34+o()*19:14+o()*19;IM(s,o,v,_,S*(1-m*.17)+o()*3,A),c=!0}}for(let x=0;x<48;x++){x%16===0&&(yield);let f=n+l()*e,S=Vt(f)+.78+l()**2*19,T=ut(f)+S*y,m=.11+l()**2*(S<Vt(f)+4?.29:.76);if(x%3===0&&d<.8){let v=2+l()*3;for(let _=0;_<v;_++){let A=T+l()-.5,w=f+l()-.5;DM(a,l,A,Pe(A,w)-.045,-w,.15+l()*.77)}}else if(d<.5||l()>.57){let v=1+l()*2.3;for(let _=0;_<v;_++){let A=T+l()-.5,w=f+l()-.5;Gx(a,l,A,Pe(A,w)-m*.21,-w,m,l()>.42?10049332:12748883),m*=.47}}}}if(d<.7)for(let y=0;y<28;y++){y===14&&(yield);let x=n+u()*e,f=(u()>.5?-1:1)*(Vt(x)-1.73+u()*5.26),S=.047+u()**2*.102,T=5+u()*12;for(let m=0;m<T;m++){let v=x+(u()-.5)*4.3,_=ut(v)+f+u()+u()-1,A=S*(.21+.81*u()**2);Gx(a,u,_,Pe(_,v)-A*.34,-v,A,u()>.41?9133888:11501914)}}for(let y=Math.ceil(n/1e3)*1e3;y<n+e;y+=1e3)y>=0&&y<=$t&&h.push(UM(a,y===0?46:y,i));if(yield,c){let y=s.finish(r);y.castShadow=y.receiveShadow=!1,h.push(y),yield}return h.push(a.finish(t)),h}function Hx(n){let e=TM(),t=CM(e),i=PM(e),r=kM(e),s=120,o=new Map,c=new Map,a=new Map;function*l(u){let h=u*s,d=yield*RM(h,s,t),p=yield*FM(h,s,r,c,i);return[d,...p]}return(u,h=ut(u))=>{let d=Math.floor(u/s);for(let[y,x]of o)if(y<d-1||y>d+5){for(let f of x)n.remove(f),f.geometry.dispose();o.delete(y)}for(let y of a.keys())(y<d-1||y>d+5)&&a.delete(y);for(let y=d-1;y<=d+5;y++)if(!o.has(y)){a.has(y)||a.set(y,l(y));let x=a.get(y),f=x.next();if(y<=d+2)for(;!f.done;)f=x.next();if(f.done&&(o.set(y,f.value),n.add(...f.value),a.delete(y)),y>d+2)break}let p=h-ut(u),g=Math.sign(p)*hc(0,Ii(p)-20)*Yi((Ii(p)-20)/20);for(let y of o.values())for(let x of y)x.material===i&&(x.position.x=g)}}var{min:kl,max:NM,abs:m0,sin:Nf,cos:OM,hypot:BM,random:xi}=Math;function zM(){let e=new Uint8Array(262144),t=new Float32Array(256*256),i=42,r=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(a,l){let u=Math.floor(a),h=Math.floor(l),d=a-u,p=l-h;d=d*d*(3-2*d),p=p*p*(3-2*p);let g=u&255,y=u+1&255,x=(h&255)*256,f=(h+1&255)*256;return(s[x+g]*(1-d)+s[x+y]*d)*(1-p)+(s[f+g]*(1-d)+s[f+y]*d)*p}for(let a=0;a<256;a++)for(let l=0;l<256;l++){let u=(l-128)/128,h=(a-128)/128,d=0,p=.77,g=2*u+o(u*3,h*3)*.62,y=2*h+o(h*3,u*3)*.62;for(let S=0;S<6;S++){d+=p*(o(g+23,y+16)-.5),p*=.57;let T=g;g=g*1.61-y*1.23,y=T*1.23+y*1.61}let x=u*u+h*h,f=NM(0,1-x);t[a*256+l]=De((f+d*.92-.19)*f*1.16,0,1)}for(let a=1;a<255;a++)for(let l=1;l<255;l++){let u=a*256+l,h=u*4;e[h]=De(128+(t[u-1]-t[u+1])*860,0,255),e[h+1]=De(128+(t[u-256]-t[u+256])*860,0,255),e[h+2]=r()*255,e[h+3]=t[u]*255}let c=new oi(e,256,256);return c.magFilter=en,c.minFilter=Nn,c.generateMipmaps=!0,c.needsUpdate=!0,c}function Wx(n,e,t){let i=t?9e3:1900,r=t?new it:new Vi,s=t?st:wn,o=new s(new Float32Array(i*4),4).setUsage(Bt),c=new s(new Float32Array(i*4),4).setUsage(Bt),a=new s(new Float32Array(i*4),4).setUsage(Bt);r.setAttribute("spawn",o),r.setAttribute("launch",c),r.setAttribute("state",a),t?(r.setAttribute("position",new st(new Float32Array(i*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new je([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let l=new Ct({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new Qr(r,l):new rt(r,l);u.frustumCulled=!1,u.renderOrder=t?5:4,n.add(u);let h=0,d=0;return{add(p,g,y,x,f,S,T,m,v,_,A){let w=h++%i;o.setXYZW(w,p,g,-y,e.clock.value-A),c.setXYZW(w,x,f,S,T),a.setXYZW(w,t?xi()**.68:xi(),m,v,_),d++},update(){if(!d)return;let p=kl(i,h);t?r.setDrawRange(0,p):r.instanceCount=p;for(let g of[o,c,a])g.needsUpdate=!0;d=0},clear(){h=d=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function VM(n,e){let i=new it,r=new Uint16Array(2200*6),s=new st(new Float32Array(2200*12),3).setUsage(Bt),o=new st(new Float32Array(2200*16),4).setUsage(Bt);for(let d=0;d<2200;d++){let p=d*4;r.set([p,p+1,p+2,p+2,p+1,p+3],d*6)}i.setIndex(new st(r,1)),i.setAttribute("position",s),i.setAttribute("info",o),i.setDrawRange(0,0);let c=new Ct({transparent:!0,uniforms:e,depthWrite:!1,side:Mt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});c.forceSinglePass=!0;let a=new rt(i,c);a.frustumCulled=!1,a.renderOrder=1,n.add(a);let l=0,u=!1;function h(d,p,g,y){let x=p.x+g*.302*p.cy,f=p.s-g*.302*p.sy;s.setXYZ(d,x,Pe(x,f)+.023,-f),o.setXYZW(d,g,p.travel,e.clock.value,y)}return{add(d,p,g){let y=l++%2200*4;h(y,d,-1,g),h(y+1,d,1,g),h(y+2,p,-1,g),h(y+3,p,1,g),u=!0},update(){u&&(i.setDrawRange(0,kl(l,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){l=0,i.setDrawRange(0,0)}}}function Xx(n){let e={cloud:{value:zM()},clock:{value:0},px:{value:720},pace:{value:new q},sun:{value:new q(42,29,-33).normalize()}},t=Wx(n,e,!1),i=Wx(n,e,!0),r=VM(n,e),s=[],o=[],c=[],a=null;function l(){s.length=o.length=c.length=0,e.clock.value=0,t.clear(),i.clear(),r.clear()}function u(h,d,p,g,y=h.i===0){if(d<=0)return;let x=h.land>.16&&h.land>(o[h.i]||0)+.055;o[h.i]=h.land;let f=Nf(h.yaw),S=OM(h.yaw),T=h.model===1||h.model===3?1.37:1.327;y&&e.pace.value.set(h.vx,h.vy,-h.v*S);let m=De((m0(h.x-ut(h.s))-Vt(h.s)+2)/4,0,1),v=De((h.vx-h.v*f)/6,-1,1),_=De(m0(v)+m0(h.steer)*.42,0,1.35),w=De(h.v/46,0,1.19)*(.86+m*.64+h.boost*.33+_*.44)*(1-nr(h.s)*.66);for(let M=0;M<4;M++){let b=g?.[M],R=h.i*4+M,D=b?.d??(M<2?-1:1),E=b?.z??(M%2?T:-T),P=E>0,N=b?.contact,B=N?.x??h.x+D*.93*S-E*f,Y=N?.s??h.s-E*S-D*.93*f,J=N?.y??Pe(B,Y),ge=N?.load??1;if((N?N.gap>.052||ge<=0:h.y-E*Nf(h.pitch)+D*.93*Nf(h.roll)-J>.237)||h.v<1.6&&!x){s[R]=null;continue}let ve=s[R],ce=ve?BM(Y-ve.s,B-ve.x):0;(ce>9||ve&&Y<ve.s)&&(ve=null);let ee=ve?ve.travel+ce:0,we=(x||!ve&&(h.land>.135||ge>1.48))&&e.clock.value-(c[R]??-1)>.16;we&&(c[R]=e.clock.value);let Me=s[R]={x:B,s:Y,sy:f,cy:S,travel:ee,y:J},Z=De(.42+.58*ge+.21*D*v,.33,1.38);ve&&ce>.002&&r.add(ve,Me,(P?.84:.34)*(.78+m*.29+_*.21)*Z);let $=(ve?ce:kl(h.v*d,.6))*Z,fe=kl(1.65,(P?1:.56)*w*Z),ye=Math.floor(xi()+$*(y?7.6:p?2.9:1.17)*(P?1:.42)+(we?y?18:p?9:4:0)),oe=p?Math.floor(xi()+$*(y?68:7)*(P?1:.24)*(1+_*.33)+(we?y?138:39:0)):0;for(let Ie=0;Ie<ye+oe;Ie++){let Se=Ie>=ye,I=Se||xi()<(y?.71:P?.52:.37),le=ve&&!we?xi():0,be=(xi()-.5)*.36,j=B+(ve?(ve.x-B)*le:0)+be*S,re=Y+(ve?(ve.s-Y)*le:0)-be*f,Te=J+(ve?(ve.y-J)*le:0),xe=xi(),_e=(we?1.85:.5+fe)*(.32+.68*xe),ze=I?(.17+.38*xe)*h.v:0,Xe=(D*(P?3.2:3.85)+(xi()-.5)*4.2+v*2.9)*_e,z=(P?xi()*6:xi()*4-6)*_e-ze,L=Xe*S-z*f,ne=Xe*f+z*S,W=(Se?5.14:I?4.2:3.25)*_e+ze*Nf(h.pitch),te=Se?.23+.39*xe:I?.29+.31*xe:1.28+xi()*.84,C=Se?.007+.025*xi()**3:(I?.62:1.27)*(.64+xi()*.66)*(we?1.38:1),H=Se?.91:(I?.81:y?.263:.323)*kl(1.2,fe+.14)*(p?1:1.18);(Se?i:t).add(j,Te+.095,re,L,W,ne,te,C,H,+I,(we?0:le-1)*d)}}}return{emit:u,clear:l,update(h,d){a||(a=n.children.find(p=>p.isDirectionalLight)),a&&e.sun.value.subVectors(a.position,a.target.position).normalize(),e.clock.value+=h,e.px.value=d,t.update(),i.update(),r.update()}}}var{PI:g0,sin:Gs,cos:Fl,abs:fc,random:GM,max:Br,min:ko}=Math,qx=q;function HM(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let i=new En(t);return i.colorSpace=At,i}function WM(n){let e=new xo().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let c=o.createRadialGradient(660,176,1,660,176,58);c.addColorStop(0,"#fffdea"),c.addColorStop(.17,"#fff4d6cd"),c.addColorStop(1,"#fff4d600"),o.fillStyle=c,o.fillRect(600,116,120,120);let a=o.createLinearGradient(0,251,0,407);a.addColorStop(0,"#e2b184"),a.addColorStop(1,"#ae7855"),o.fillStyle=a,o.fillRect(0,252,1024,260);let l=new En(s);l.mapping=La,l.colorSpace=At,n.environmentIntensity=.24,n.environment=l});e.colorSpace=At,e.wrapS=Ar;let t=new Ct({side:Fn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),i=new rt(new hn(1120,44,28),t);return i.renderOrder=-10,i.frustumCulled=!1,n.add(i),i}function XM(n){let e=new mo(1,1,Ir),t=new Oi(1,1,{depthTexture:e,samples:0,colorSpace:At}),i=new wa,r=new yo(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Oe},focal:{value:0},motion:{value:0},seed:{value:0}},o=new Ct({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return i.add(new rt(new Zt(2,2),o)),(c,a,l,u)=>{let{width:h,height:d}=n.domElement,p=h*d>36e5?0:ko(2,n.capabilities?.maxSamples||0);t.samples!==p&&(t.dispose(),t.samples=p),t.setSize(h,d),s.px.value.set(1/h,1/d),s.focal.value=.5*d*a.projectionMatrix.elements[5],s.motion.value=l,s.seed.value=u%13,n.setRenderTarget(t),n.render(c,a),n.setRenderTarget(null),n.render(i,r)}}function qM(n,e,t=null){let i=new wa,r=new kn(63,1,.14,1500),s=WM(i),o=Hx(i),c=kx(i),a=Xx(i),l=Lx(i);i.fog=new el(16766629,.00345);let u=new hl(16771271,3.2);i.add(u,u.target,new ul(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=fl,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,n.replaceChildren(e.domElement);let h=HM(64,E=>{let P=E.createRadialGradient(32,32,1,32,32,32);P.addColorStop(0,"#fff"),P.addColorStop(.55,"#ffffffb0"),P.addColorStop(1,"#ffffff00"),E.fillStyle=P,E.fillRect(0,0,64,64)}),d=new An(new Zt(1,1).rotateX(-g0/2),new Et({map:h,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),p=new Ut;d.frustumCulled=!1,d.instanceMatrix.setUsage(Bt),d.renderOrder=-1,i.add(d);let g=XM(e),y=Dx(i),x=[],f=0,S=0,T=0,m=0,v=1,_=!1,A=0,w;function M(E,P=0,N=!1){v=1,m=0,A=0,N!==_&&(_=N,u.shadow.mapSize.setScalar(ko(e.capabilities.maxTextureSize,N?4096:2048)),u.shadow.map?.dispose(),u.shadow.map=null),w?.detach();for(let B of x)i.remove(B.group,B.shade),B.shade.geometry.dispose(),B.shade.material.dispose(),B.dispose?.();y.reset(),a.clear(),T=S=f=0,x=E.list.map(B=>{let Y=Sx(B.model,B.i===P,B.i===P?B.shockColor:null,E.series||0,!!t&&B.i===P);return Y.shade=new rt(new Zt(3.8,5.85,5,8).rotateX(-g0/2),new Et({color:4661526,map:h,depthWrite:!1,transparent:!0})),i.add(Y.group,Y.shade),Y}),E.service&&(w??=zx(),w.attach(x[P].group))}let b=new qx,R=new qx;function D(E,P,N,B,Y=null){let J=innerWidth,ge=innerHeight,se=ko(3840/J,2160/ge,(e.capabilities.maxTextureSize||4096)/Br(J,ge)),ve=_||Y?.capture?se:ko(Br(1,devicePixelRatio),se)*v;(e.domElement.width!==Math.floor(J*ve)||e.domElement.height!==Math.floor(ge*ve))&&e.setDrawingBufferSize(J,ge,ve),o(P.s,P.x),t||c(E,P,N),l(E,P,N);let ce=P.y,ee=P.s,we=P.x;u.position.set(we+42,ce+29,-ee-33),u.target.position.set(we,ce,-ee),E.service&&w.update(E.service,P),y.step(E,P,x,N),d.count=0;for(let oe of E.list){let Ie=x[oe.i];if(Ie.group.visible=Ie.shade.visible=!oe.out&&fc(oe.s-ee)<290&&fc(oe.x-we)<290&&(!oe.done||oe===P),oe.reboot||oe.out){Ie.group.visible=Ie.shade.visible=!1,y.tumble(oe,Ie,N);continue}if(!Ie.group.visible)continue;Ie.update(oe,N,E.t);let Se=Pe(oe.x,oe.s),I=Ie.shade.geometry.attributes.position,le=Gs(oe.yaw),be=Fl(oe.yaw);for(let j=0;j<I.count;j++){let re=I.getX(j),Te=I.getZ(j);I.setY(j,Pe(oe.x+re*be-Te*le,oe.s-re*le-Te*be)-Se)}if(I.needsUpdate=!0,Ie.shade.position.set(oe.x,Se+.048,-oe.s),Ie.shade.rotation.y=-oe.yaw,Ie.shade.material.opacity=.73/(1+Br(0,oe.y-Se)*2.5),fc(oe.s-ee)<50)for(let j of Ie.tires){let re=j.contact;if(!re||re.gap>.22)continue;let Te=Math.sqrt(1-re.gap/.22)*(.86+.14*ko(re.load,1.6));p.position.set(re.x,re.y+.035,-re.s);let xe=Math.atan2(Pe(re.x,re.s+.38)-Pe(re.x,re.s-.38),.76),_e=Math.atan2(Pe(re.x+.27,re.s)-Pe(re.x-.27,re.s),.54);p.rotation.set(xe,-oe.yaw-(j.z<0?oe.steer*.37:0),_e,"XZY"),p.scale.set(.69*Te,1,.91*Te),p.updateMatrix(),d.setMatrixAt(d.count++,p.matrix)}fc(oe.s-ee)<130&&fc(oe.x-we)<130&&a.emit(oe,N,fc(oe.s-ee)<24,Ie.tires,oe===P)}d.instanceMatrix.needsUpdate=!0,a.update(N,ge*ve*.89);let Me=1-Math.exp(-N*7);T+=(P.yaw*.78+Math.atan2(P.vx,Math.max(P.v,4))*.13-T)*Me;let Z=De((P.v-10)/55,0,1);f+=(P.boost-f)*Me;let $=B===1?13.1:B===4?7.35+.49*Z+.4*f:10.36+.48*Z+.29*f,fe=B===1?6.07:B===4?2.83+.25*Z:3.98+.32*Z,ye=.091*y.shake+.049*P.hit+.034*P.land;if(Y){let oe=Y.angle-P.yaw,Ie=Y.dist*Math.cos(Y.elev),Se=we+Ie*Gs(oe),I=ee-Ie*Fl(oe);r.position.set(Se,Br(ce+1.05+Y.dist*Gs(Y.elev),Pe(Se,I)+.22),-I),b.set(we,ce+1.03,-ee)}else if(B===2)r.position.set(we+8.93,ce+1.33,-ee+3.2+2.8*Gs(E.t*1.12)),r.position.y=Br(r.position.y,Pe(r.position.x,-r.position.z)+.32),b.set(we,ce+1.03,-ee+.55);else if(B===3){let oe=De(E.t/5.8,0,1),Ie=12+Gs(g0*oe)*4;r.position.set(we-Ie,Br(Pe(we-Ie,ee+18-35*oe)+1.5,ce+1.45),-ee-18+35*oe),b.set(we,ce+1.02,-ee-.47)}else{let oe=we-$*Gs(T),Ie=ee-$*Fl(T),Se=Br(ce+fe+.16*f,Pe(oe,Ie)+1.34);for(let le=2;le<6;le++){let be=le/6,j=Pe(we+be*(oe-we),ee+be*(Ie-ee));Se=Br(Se,ce+1+(j+.48-ce-1)/be)}r.position.set(oe,Se,-Ie);let I=Pe(we+Gs(T)*14,ee+14*Fl(T))-Pe(we,ee);S+=(De(I*.52,-1.12,1.07)-S)*Me,b.set(we+Gs(T)*11,ce+1.28+S-Br(0,Se-ce-fe-.16*f)*11/$,-ee-11*Fl(T))}Y||y.follow(P,r,b),Y||(r.position.y+=ye*(GM()-.5)*4),r.fov=Y?34:B===3?23:B===2?40:(B===1?64:B===4?54:58)+Z*8.5+f*5.5,!Y&&B===0&&E.service?.active&&!P.out&&!P.done&&!P.reboot&&w.view(r,b,J/ge,E.service.elapsed),t&&(r.aspect=J/ge,t.view(r,b,x[0].group,N)),r.aspect=J/ge,r.updateProjectionMatrix(),r.lookAt(b),!Y&&!t&&r.rotateZ(-P.steer*.022),s.position.copy(r.position),y.update(N,r),Y||v>.72?g(i,r,Y||B===2||B===3?0:Z*Z*.009+f*.024,E.t):e.render(i,r),!_&&!Y&&N>.001&&(m=m*.95+ko(.08,N)*.05,A++,A>42&&m>.031&&v>.53&&(v=Br(.53,v*.84),A=0,m=.019),A>220&&m<.018&&v<1&&(v=ko(1,v/.84),A=0,m=.021))}return{quality:!0,reset:M,replay(){T=S=f=0,y.reset(),a.clear()},draw:D,project(E){return R.set(E.x,E.y+3,-E.s).project(r),R.z<1&&R.z>0?[(R.x+1)*innerWidth/2,(1-R.y)*innerHeight/2]:null}}}function Yx(n){let e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!1,alpha:!1});return t?qM(n,new gf({canvas:e,context:t,antialias:!1,alpha:!1})):null}var Hs=n=>Math.floor(Math.max(n,0)/60)+":"+(Math.max(n,0)%60).toFixed(2).padStart(5,"0"),x0=[];for(let n=60;n<$t-35;n+=4){let e=Math.atan(pi(n+44))-Math.atan(pi(n-44));if(Math.abs(e)<.27)continue;let t=x0.at(-1);t&&n-t.s<96&&Math.sign(t.bend)===Math.sign(e)?Math.abs(e)>Math.abs(t.bend)&&Object.assign(t,{s:n,bend:e}):x0.push({s:n,bend:e})}function $x(n,e,t,i,r,s,o,c,a,l=!1){let u=nn(i.model),h=Ji(i),d=h===3,p=u==="rocket"?"ROCKET":u==="heavy"?"HEAVY":"TWIN",g=Math.min(2,devicePixelRatio),y=innerWidth,x=innerHeight;(n.width!==Math.round(y*g)||n.height!==Math.round(x*g))&&(n.width=Math.round(y*g),n.height=Math.round(x*g));let f=n.getContext("2d");f.setTransform(g,0,0,g,0,0),f.clearRect(0,0,y,x);let S=Math.min(y/1200,x/680,1.65),T=y/S,m=x/S,v="#ff721d",_="#fff4dc",A="#06131ce5",w="#43e2ee",M="#ff4331";f.scale(S,S);let b=(P,N,B,Y,J=A)=>{f.fillStyle=J,f.fillRect(P,N,B,Y)},R=(P,N,B,Y=18,J=_,ge="left",se="Head",ve=1/0)=>{f.fillStyle=J,f.font=Y+"px "+se,f.textAlign=ge,f.textBaseline="middle",Number.isFinite(ve)?f.fillText(P,N,B,ve):f.fillText(P,N,B)};f.save();let D=f.createLinearGradient(0,0,0,m);if(D.addColorStop(0,"#00102391"),D.addColorStop(.22,"#00000000"),D.addColorStop(.72,"#00000000"),D.addColorStop(1,"#080e18bd"),b(0,0,T,m,D),i.hit>.05){let P=f.createRadialGradient(T/2,m/2,m*.31,T/2,m/2,T*.52);P.addColorStop(0,"#ff430000"),P.addColorStop(1,"rgba(255,40,0,"+i.hit*1.8+")"),b(0,0,T,m,P)}if(t.test)b(32,28,278,85),b(32,28,5,85,v),R("SAND TEST",52,56,30),R(["CHASE CAMERA","WIDE CAMERA","SIDE CAMERA","TELEPHOTO"][s],52,91,14,v,"left","Body"),R(r?"0.35\xD7":"1.0\xD7",285,57,23,w,"right"),b(32,116,278,32),R((ni[i.suspension]||ni[0]).name.toUpperCase()+"  /  SUSPENSION",52,132,16,w),b(32,151,278,32),R((a?a.name("fire").toUpperCase():"SPACE")+"   HOLD TO FIRE     /     "+(i.ammo?p+(u==="rocket"?" READY":" MG "+h+"  "+i.ammo+" RDS"):"RELOAD"),52,167,15,v,"left","Body"),b(32,m-105,637,73),R(a?[["cam","CAMERA"],["slow","SLOW"],["reset","REPLAY"],["hud","HUD"],["pause","EXIT"]].map(([P,N])=>a.name(P).toUpperCase()+" "+N).join("    "):"C   CAMERA      T   SLOW MOTION      R   REPLAY      H   HUD      P   PHOTO      ESC   EXIT",50,m-78,17),R("AUTO DRIVE     /     "+(i.land>.22?"IMPACT":i.air>.12?"AIRBORNE     "+Math.max(0,i.y-Pe(i.x,i.s)).toFixed(1)+" M":"ON SAND"),50,m-50,13,v,"left","Body");else{let P=Ic(t.list),N=P.indexOf(i)+1,B=t.royale,Y=B?P.filter(j=>!j.out).length:t.list.length,J=B&&Y>1?P[Y-1]:null,ge=J===i&&t.t>0&&!i.out,se=[],ve=t.t<.7||s===2?[]:P.filter(j=>j!==i&&!j.out&&!j.done&&!j.reboot&&j.s>i.s+2&&j.s<i.s+65),ce=j=>Math.hypot(j.x-i.x,j.s-i.s);ve.sort((j,re)=>ce(j)-ce(re));for(let j of ve){if(se.length>=3)break;let re=e.project(j);if(!re)continue;let Te=re[0]/S,xe=re[1]/S;xe<138||xe>m-127||Te<54||Te>T-54||Te<285&&xe<201||Te>T-232&&xe<340||Math.abs(Te-T/2)<192&&xe<Math.max(205,m*.23+48)||Te<305&&xe>m-244||se.some(_e=>Math.abs(_e.x-Te)<102&&Math.abs(_e.y-xe)<31)||(se.push({x:Te,y:xe}),f.globalAlpha=De(1.5-(j.s-i.s)/50,.32,1),j.i===i.target&&i.shot>.012&&i.ammo&&(b(Te-54,xe-24,3,25,v),b(Te+51,xe-24,3,25,v)),b(Te-48,xe-24,96,22,"#09131bcc"),R(j.name,Te,xe-13,13,j.bot?_:w,"center","Body",88),b(Te-48,xe-2,96*j.hp/100,3,j.bot?v:w))}if(f.globalAlpha=1,b(32,28,201,70),b(32,28,5,70,ge?M:v),R(N,92,64,46,_,"right"),R("/ "+(i.out?t.list.length:Y),101,70,24,"#bfc5c2"),R("PLACE",101,46,12,v,"left","Body"),R("KOs",183,46,12,v,"left","Body"),R(i.kos,187,71,26),B){let j=Math.max(0,Math.ceil(t.nextCut-P[0].s)),re=j<=180,Te=ge?M:re?"#ffd761":v,xe=T/2-160;b(xe,28,320,70),b(xe,63,320,4,"#39454a"),b(xe,63,320*De(1-j/1e3,0,1),4,Te),R(J?"LAST DROPS IN":"ROYALE OVER",xe+15,46,19,_),J&&R(j+" M",xe+305,46,24,re||ge?Te:_,"right");let _e=t.lastCut,ze=yd[_d(i.s)].toUpperCase()+"   /   "+(i.s/1e3).toFixed(2)+" KM",Xe=_;t.t<=0?ze="ONE LIFE   /   LAST DRIVER WINS":ge?(b(xe,67,320,31,"#a5291a"),ze="LAST PLACE   /   PASS "+P[Y-2].name.toUpperCase()):J&&N===Y-1&&re?(Xe="#ffd761",ze="HOLD POSITION   /   "+Math.max(0,Math.round(i.s-J.s))+" M CLEAR"):_e&&t.t-_e.t<2.6&&(ze=_e.name.toUpperCase()+" ELIMINATED",Xe="#ffd761"),R(ze,T/2,83,16,Xe,"center")}else{R(yd[_d(i.s)].toUpperCase(),T/2,39,25,_,"center");let j=340;b(T/2-j/2,59,j,6,A),b(T/2-j/2,59,j*i.s/$t,6,v);for(let re=0;re<=6;re++)b(T/2-j/2+re*j/6,56,2,12,_);R((i.s/1e3).toFixed(2)+"  /  12 KM",T/2,85,15,_,"center","Body")}R(Hs(t.t),T-102,51,31,_,"right");let ee=!B&&t.splits?.latest;if(ee&&t.t-ee.at<4.2){let{delta:j,km:re,record:Te}=ee,xe=j===null?_:Te?"#72ffaf":"#ffc487",_e=j===null?Hs(ee.at):Math.abs(j)<.005?"EVEN":(j>0?"+":"\u2212")+Math.abs(j).toFixed(2)+" s";b(T/2-107,103,214,35),R(re+" KM  /  "+(j===null?"SPLIT":"VS BEST"),T/2-95,121,14,_),R(_e,T/2+95,121,21,xe,"right")}let we=["",M,M,M,w,"#68ff9c","#72acff","#ff8b42",M,M,w,"#ff912c","#d89cff","#d6e5ef",M],Me=["","TIRE PILE","ENGINE WRECK","FUEL DRUM","NITRO  +  FULL TANK","ARMOR REPAIRED","SHIELD ONLINE",u==="rocket"?"FAST ROCKET RELOAD":d?"MG 3  \u2022  UNLIMITED":"MG 2  \u2022  RAPID FIRE","HARD LANDING","COLLISION","CLEAN LANDING  \u2022  NITRO","BOMB READY","EMP READY","SMOKE READY","BLAST DAMAGE"],Z={bomb:"#ffa53b",emp:"#da9aff",smoke:"#d9efff",nitro:w,repair:"#68ff9c",shield:"#72acff",fury:"#ff8b42"};if(b(32,101,201,31,A),B)R("ROYALE",49,117,16,v),R(Y+" LEFT",215,117,18,_,"right");else{R("LIVES",49,117,13,_,"left","Body");for(let j=0;j<3;j++)b(111+j*35,112,30,9,i.lives>j?i.lives===1?M:v:"#485057")}let $=0;for(let[j,re,Te,xe]of[["SHIELD",we[6],i.shield,8],["NITRO",w,i.nitro,4],[d?"INFINITE AMMO":u==="rocket"?"FAST RELOAD":"RAM FURY",we[7],i.fury,8]]){if(!Te||i.reboot||j==="SHIELD"&&Te<=.96&&i.event!==6)continue;let _e=m-153-$++*36-(l?Math.ceil((De(x*.09,44,70)+8)/S):0);b(32,_e,218,33),b(32,_e+31,218*Te/xe,2,re),R(j,47,_e+16,18,re),R(Te.toFixed(1)+" s",230,_e+16,17,_,"right")}let fe=i.x-ut(i.s),ye=Math.abs(fe)-Vt(i.s),oe=ii.find(([j])=>j>i.s);if(ye<=0&&oe&&oe[0]-i.s<Math.max(150,i.v*3)&&i.air<.1&&(b(32,140,201,34,A),R("JUMP",49,157,17,"#ffd761"),R(Math.ceil((oe[0]-i.s)/5)*5+" M",215,157,20,_,"right")),ye>0){let j=fe>0?-1:1;b(32,140,201,58,A),b(32,140,4,58,"#ffd761"),f.save(),f.translate(60,169),f.scale(j,1),f.strokeStyle="#ffd761",f.lineWidth=3.5,f.lineJoin="round",f.lineCap="round",f.beginPath(),f.moveTo(-10,0),f.lineTo(10,0),f.lineTo(1,-9),f.moveTo(10,0),f.lineTo(1,9),f.stroke(),f.restore(),R("OFF TRACK",86,158,19,"#ffd761"),R("TRAIL   "+Math.ceil(ye)+" M",86,181,16,_)}let Ie=Math.min(.55,49/Math.max(1,Math.abs(fe))),Se=T-102,I=228;f.save(),f.beginPath(),f.arc(Se,I-52,71,0,Math.PI*2),f.clip(),b(Se-72,I-125,144,145,"#081624ab"),f.translate(Se,I),f.rotate(-i.yaw),f.beginPath();for(let j=-22;j<=80;j++)f.lineTo((ut(i.s+j*2.2/Ie)-i.x)*Ie,-j*2.2);f.strokeStyle="#d99758",f.lineWidth=11,f.stroke(),f.strokeStyle="#fbe9c6",f.lineWidth=2,f.stroke();for(let j=i.cursor;j<yt.length&&yt[j].s-i.s<238;j++){let re=yt[j];t.spent.includes(j)||b((re.x-i.x)*Ie-2,(i.s-re.s)*Ie-2,4,4,Z[re.kind]||M)}for(let j of t.list)j.out||(f.beginPath(),f.fillStyle=j===i?w:"#152839",f.arc((j.x-i.x)*Ie,(i.s-j.s)*Ie,j===i?5:3,0,7),f.fill());f.restore();let le=x0.find(j=>j.s>i.s+4);if(ye<=0&&le&&le.s-i.s<210){let j=le.s-i.s,Te=j<Math.max(55,i.v*1.1)?v:_;b(Se-74,259,148,49,A),f.save(),f.translate(Se-48,285),f.scale(Math.sign(le.bend),1),f.strokeStyle=Te,f.lineWidth=3.5,f.lineCap="round",f.lineJoin="round",f.beginPath(),f.moveTo(-9,11),f.lineTo(-9,3),f.quadraticCurveTo(-9,-7,1,-7),f.lineTo(11,-7),f.moveTo(5,-13),f.lineTo(11,-7),f.lineTo(5,-1),f.stroke(),f.restore(),R((Math.abs(le.bend)>.65?"HARD ":"")+(le.bend>0?"RIGHT":"LEFT"),Se-22,274,14,Te),R(Math.round(j/5)*5+" M",Se-22,293,19,_)}b(32,m-115,218,83),b(32,m-115,4,83,v);for(let[j,re,Te,xe]of[[0,"ARMOR",i.hp,i.hp<35?M:v],[1,"NITRO",i.charge,w]]){let _e=m-90+j*32;(!j||!i.boost)&&R(re,47,_e,16),b(108,_e-4,124,9,"#33434b"),b(108,_e-4,124*Te/100,9,xe)}if(i.boost&&(b(32,m-115,4,83,w),b(108,m-64,124*i.charge/100,2,"#eaffff"),R("BOOST",47,m-58,16,w)),i.slot||i.jam){let j=i.jam?M:we[10+i.slot],re=T/2,Te=m-117;b(re-134,Te-18,268,37),b(re-134,Te+16,268*(i.jam?i.jam/1.65:i.ttl/7),3,j);let xe=l?"ITEM":a?a.name("item").toUpperCase():"X";R(i.jam?"EMP   /   OFFLINE":xe+"    "+["","BOMB","EMP","SMOKE"][i.slot],re-121,Te,19,j),R((i.jam||i.ttl).toFixed(1)+" s",re+121,Te,17,_,"right")}if(t.t>=.7)for(let[j,re,Te,xe]of[[-1,"Q","LEFT RAM",i.ram],[0,"SPACE","GUNS",i.shot],[1,"E","RIGHT RAM",i.ram]]){if(l&&j)continue;l&&(re="FIRE"),a&&(re=a.name(["ramL","fire","ramR"][j+1]).toUpperCase());let _e=T/2+j*123,ze=m-61;if(!j){let Xe=!i.ammo;b(_e-60,ze-27,120,57);let z=Xe?1-i.shot/ru(i):i.ammo/xs(i);b(_e-60,ze+27,120*De(z,0,1),3,Xe?M:v),R(Xe?"RELOADING":re+(u==="rocket"?"   FIRE":"   MG "+h+"/3"),_e,ze-10,12,Xe?M:v,"center","Body",113),R(Xe?i.shot.toFixed(1)+" s":p+(d?"   MAX":u==="rocket"?"   RDY":"   "+String(i.ammo).padStart(2,"0")),_e,ze+10,18,d?v:_,"center","Head",112);continue}b(_e-57,ze-27,114,57),b(_e-57,ze+27,114*De(1-xe/(i.fury?.72:1.8),0,1),3,xe?M:v),R(xe?xe.toFixed(1)+" s":re,_e,ze-10,13,xe?M:v,"center","Body"),R(Te,_e,ze+10,18,_,"center")}let be=i.out&&!i.cut?"WRECKED":i.reboot?"REPAIRING  "+i.reboot.toFixed(1):i.flash>0?Me[i.event]:i.hit?"HIT!":i.air>.45?"AIR  +"+i.air.toFixed(1)+" s":"";be&&(b(T/2-140,m*.23-20,280,40),R(be,T/2,m*.23,21,i.flash&&!i.reboot?we[i.event]:_,"center")),t.t<.7&&(f.shadowColor="#0006",f.shadowOffsetY=4,R(t.t>0?"GO!":Math.min(3,Math.ceil(-t.t)),T/2,m*.36,122,t.t>0?v:_,"center"),f.shadowOffsetY=0,b(T/2-255,m-87,510,58),R(l?"AUTO GAS     /     HOLD BRAKE TO SLOW DOWN":a?(a.name("gas")+"  GAS      STICK  STEER      "+a.name("brake")+"  BRAKE      "+a.name("nitro")+"  NITRO").toUpperCase():"W  GAS      A / D  STEER      S  BRAKE      SHIFT  NITRO",T/2,m-58,17,_,"center"))}b(T-227,m-115,195,83),b(T-227,m-115,5,83,i.boost?w:v),R(Math.round(i.v*2.2369363),T-125,m-74,54,i.boost?w:_,"right"),R("MPH",T-115,m-86,17,_),R(Math.round(i.v*3.6)+" KM/H",T-115,m-59,14,"#cbdadd");let E=c??[15,25,35,46,56].filter(P=>i.v>P).length;R("G"+(E+1),T-49,m-86,18,i.boost?w:v,"right"),f.restore()}var Nl=(n,e=1)=>Math.max(0,Math.min(e,n)),yn=(n,e,t,i=.045)=>n.setTargetAtTime(e,t,i),Ol=[15,25,35,46,56,78],Zx=[1,1.12,.83,1.06,1.18],Of=class{constructor(){this.muted=!1,this.running=!1,this.previous=[],this.gear=0,this.nextShift=0,this.time=-1/0}resume(){if(!this.ctx){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;try{this.ctx=new e({latencyHint:"interactive"}),this.setup()}catch{this.ctx?.close(),this.bus=null,this.ctx=null;return}}this.ctx.resume().catch(()=>{}),this.running=!0,this.setMuted(this.muted)}setMuted(e){this.muted=!!e,this.bus&&yn(this.bus.gain,this.muted||!this.running?0:.64,this.ctx.currentTime,.012)}stop(){this.running=!1,this.setMuted(this.muted),this.previous=[],this.time=-1/0,this.nextShift=0,this.gear=0}setup(){let e=this.ctx,t=e.createDynamicsCompressor();t.threshold.value=-15,t.knee.value=9,t.ratio.value=6,t.attack.value=.003,t.release.value=.13,this.bus=e.createGain(),this.bus.gain.value=0,this.bus.connect(t).connect(e.destination);let i=(a,l)=>{let u=e.createBuffer(1,a,e.sampleRate),h=u.getChannelData(0);for(let d=0;d<a;d++)h[d]=l(d/a);return u};this.noise=i(2*e.sampleRate,()=>2*Math.random()-1);let r=[.006,-.013,.082,-.025,-.035,.052,.013,-.043],s=[1,.75,.94,.69,.91,.81,.84,.74],o=i(Math.round(e.sampleRate*.32),a=>{let l=0,u=Math.floor(a*32);for(let h=u-2;h<=u+1;h++){let d=(h+32)%32,p=a*32-h-r[d%8]-.012*Math.sin(d*3.53429174);p>0&&(l+=s[d%8]*(Math.sin(p*5.8)*Math.exp(-2.75*p)+.28*Math.sin(p*19)*Math.exp(-4*p)+.15*Math.sin(p*38)*Math.exp(-7*p)))}return Math.tanh(2.65*(l-.125))}),c=(a,l,u,h=.7)=>{let d=e.createBufferSource(),p=e.createBiquadFilter(),g=e.createGain(),y=e.createStereoPanner();return g.gain.value=0,d.buffer=a,d.loop=!0,p.type=l,p.frequency.value=u,p.Q.value=h,d.connect(p).connect(g).connect(y).connect(this.bus),d.start(0,Math.random()*a.duration),{rate:d.playbackRate,cutoff:p.frequency,gain:g.gain,pan:y.pan}};this.engine=c(o,"lowpass",500),this.exhaust=c(o,"bandpass",145,1.2),this.intake=c(this.noise,"bandpass",600,.75),this.road=c(this.noise,"bandpass",1800,.58),this.wind=c(this.noise,"lowpass",480),this.jet=c(this.noise,"bandpass",1150,1.8),this.rival=c(o,"lowpass",600)}fx(e,t,i,r,s,o=0,c=0){if(!this.running||this.muted)return;let a=this.ctx,l=a.currentTime+c,u=e==="bandpass"||e==="lowpass",h=u?a.createBufferSource():a.createOscillator(),d=u?a.createBiquadFilter():h;u&&(h.buffer=this.noise,d.Q.value=.95,h.connect(d)),d.type=e,d.frequency.setValueAtTime(t,l),d.frequency.exponentialRampToValueAtTime(i,l+s);let p=a.createGain(),g=a.createStereoPanner();g.pan.value=Math.max(-1,Math.min(1,o)),p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(r,l+.005),p.gain.exponentialRampToValueAtTime(1e-4,l+s),d.connect(p).connect(g).connect(this.bus),u?h.start(l,Math.random()):h.start(l),h.stop(l+s+.01)}explosion(e,t,i){let r=(i?1:.73)/(1+e*.028);this.fx("lowpass",5800,154,1.36*r,.63,t),this.fx("sine",126,27,.74*r,.94,t,.013),this.fx("lowpass",740,67,1.61*r,1.97,t,.062),this.fx("bandpass",4400,480,.57*r,1.11,-t*.65,.159),this.fx("lowpass",1700,132,.63*r,1.76,t,.32)}update(e,t,i){if(!this.running||!e||!this.ctx)return;let r=this.ctx.currentTime;if((t.t<this.time-.25||!Number.isFinite(this.time))&&(this.previous=[],this.time=t.t-.01,this.gear=Ol.filter(f=>e.v>f).length,this.nextShift=r+.2),!t.test&&this.time<0&&Math.floor(t.t)>Math.floor(this.time)){let f=t.t>=0;this.fx("triangle",f?1260:810,f?1310:790,.29,f?.59:.26),this.fx("sine",f?123:89,50,.2,.22)}this.time=t.t;let s=this.previous[e.i],o=(e.v-(s?.v??e.v))/Math.max(.004,i),c=Nl(e.v/63),a=e.air>.08,l=Nl(.12+c*.53+o*.039+e.boost*.32);if(r>this.nextShift&&!a){let f=this.gear<Ol.length-1&&e.v>Ol[this.gear]?1:this.gear>0&&e.v<Ol[this.gear-1]-3?-1:0;f&&(this.gear+=f,this.nextShift=r+.34,this.fx("lowpass",720,180,.46,.16),this.fx("sine",114,58,.11,.11))}let u=r<this.nextShift-.22,d=Math.min(7500,1e3+Nl(e.v/Ol[this.gear],1.1)*5390+Math.sin(r*26)*34+Math.sin(r*12)*53+370*l+(a?650:0)+(t.t<0?Math.max(0,Math.sin(t.t*5))*910:0))/3e3*Zx[e.model],p=e.reboot>0?.13:u?.37:1;yn(this.engine.rate,d,r,.066),yn(this.engine.gain,p*(.098+.092*l),r),yn(this.engine.cutoff,380+l*1040+c*260,r),yn(this.exhaust.rate,d*.503,r,.061),yn(this.exhaust.cutoff,72+d*47,r),yn(this.exhaust.gain,p*(.085+.117*l),r),yn(this.intake.gain,p*(.04+.106*l),r),yn(this.intake.cutoff,270+d*458,r);let g=Nl(Math.abs(e.vx-Math.sin(e.yaw)*e.v)/11+.24*Math.abs(e.steer));if(yn(this.road.gain,a?0:.087*c+g*.14,r,.028),yn(this.road.cutoff,590+c*1020+g*1090,r),yn(this.road.pan,-e.steer*.45,r),yn(this.wind.gain,.155*c*c+(a?.045:0),r),yn(this.wind.cutoff,320+c*480,r),yn(this.jet.gain,e.boost?.195:0,r),yn(this.jet.cutoff,e.boost?2160:390,r,.27),s){if(e.flash>s.flash+.15)if(e.event>=4&&e.event<=7){let f=[770,490,360,175][e.event-4];this.fx("triangle",f,f*2.5,.24,.28),this.fx("bandpass",800,3e3,.2,.15)}else this.fx("lowpass",710,80,.59,.5),this.fx("bandpass",1800,360,.6,.24);if(e.boost&&!s.boost&&(this.fx("bandpass",320,3400,.51,.6),this.fx("sine",120,38,.16,.31)),e.land>s.land+.045){let f=Nl(e.land*2);this.fx("sine",125,38,.34*f,.33),this.fx("lowpass",2400,140,.91*f,.48),this.fx("bandpass",4400,790,.28*f,.66,-.32,.033),this.fx("bandpass",3400,640,.24*f,.73,.34,.046)}e.hit>s.hit+.1&&(this.fx("bandpass",3300,310,.86,.41),this.fx("triangle",203,37,.37,.37)),e.reboot>s.reboot+.2&&(this.fx("lowpass",4200,90,.92,.95),this.fx("sine",95,29,.36,.79))}for(t!==this.race&&(this.race=t,this.drums=0);this.drums<t.spent.length;){let f=yt[t.spent[this.drums++]],S=Math.hypot(e.x-f.x,e.s-f.s);S<100&&this.explosion(S,(f.x-e.x)/Math.max(4,S),!1)}let y,x=32;for(let f of t.list){let S=this.previous[f.i],T=Math.hypot(f.x-e.x,f.s-e.s);if(f.i!==e.i&&!f.out&&!f.done&&T<x&&(x=T,y=f),f.exploded>(S?.exploded||0)){let m=Math.hypot(f.ex-e.x,f.es-e.s);m<100&&this.explosion(m,(f.ex-e.x)/Math.max(4,m),!0)}if(f.det>(S?.det||0)){let m=Math.hypot(f.tx-e.x,f.ts-e.s);m<100&&this.explosion(m,(f.tx-e.x)/Math.max(4,m),!0)}if(f.use>(S?.use||0)&&T<45){let m=.63/(1+T*.07);f.used===1&&this.fx("lowpass",2500,110,m,.41),f.used===2&&(this.fx("sawtooth",1240,41,m*.18,.53),this.fx("bandpass",6100,130,m,.72)),f.used===3&&this.fx("bandpass",5600,980,m,1.76)}if(f.wreck>(S?.wreck||0)&&T<95&&this.explosion(T,(f.x-e.x)/Math.max(4,T),!0),S&&T<55&&!f.done){let m=f.i===e.i?1:.46*(1-T/55),v=(f.x-e.x)/Math.max(4,T);if(f.round>S.round&&nn(f.model)==="rocket")this.fx("sine",158,26,.63*m,.39,v),this.fx("lowpass",4e3,350,1.1*m,.32,v),this.fx("bandpass",750,5500,.64*m,.49,v,.035);else if(f.round>S.round){nn(f.model)==="heavy"&&(this.fx("sine",117,32,.52*m,.21,v),this.fx("lowpass",1500,580,.75*m,.16,v));let _=f.round%2?1:-1,A=v+_*.24,w=.94+Math.random()*.12;if(this.fx("bandpass",5630*w,650,.94*m,.096,A),this.fx("lowpass",2800*w,190,.84*m,.29,A,.004),this.fx("sine",190*w,50,.34*m,.128,A),this.fx("bandpass",820,290,.36*m,.42,-A,.068),f===e&&(this.fx("bandpass",8100,4200,.117,.071,_*.87,.048),!f.ammo))for(let M of[.11,.23,.52])this.fx("bandpass",2250,660,.32,.13,.3,M)}if(f===e&&!S.ammo&&f.ammo&&this.fx("bandpass",4700,290,.4,.147,.42),f.ram>S.ram+.45){let _=f.i===e.i?f.dir*.68:v;this.fx("bandpass",370,3200,.42*m,.17,_),this.fx("triangle",142,41,.29*m,.2,_,.052),this.fx("bandpass",2800,340,.74*m,.24,_,.053)}}this.previous[f.i]={use:f.use,exploded:f.exploded,det:f.det,round:f.round,ammo:f.ammo,wreck:f.wreck,v:f.v,boost:f.boost,flash:f.flash,land:f.land,hit:f.hit,reboot:f.reboot,shot:f.shot,ram:f.ram}}if(yn(this.rival.gain,y?.083*(1-x/32):0,r,.12),y){yn(this.rival.pan,(y.x-e.x)/Math.max(4,x),r,.1);let f=(y.v-e.v)*Math.sign(e.s-y.s);yn(this.rival.rate,(.42+y.v*.034)*Zx[y.model]*(1+f/320),r,.12)}}};var{abs:Fo,cos:v0,sin:cn,min:xr,max:vi,PI:hs,random:$i,floor:zn}=Math,$e="#10171d",an="#37404a",Pt="#a6b0ac",Di="#fff4d4",Ws="#ff4917",Jx=er.map(n=>"#"+n.color.toString(16).padStart(6,"0")),vr=n=>{let e=cn(n*834.127)*6173.54;return e-zn(e)},Kx=["07","21","46","13","88"];function jx(n,e=!0){let t=new Image,i=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=C=>"#"+(C.shockColor??Ki[Jo[i][C.model]]).toString(16).padStart(6,"0");function o(C,H){let k=H?1.06:1.23;a.drawImage(t,480*(i-1),280*(C.model+(H?5:0)),480,280,-2.4*k,-2.65*k,4.8*k,2.8*k)}let c=document.createElement("canvas"),a=c.getContext("2d",{alpha:!1});n.replaceChildren(c);let l,u,h,d,p,g,y,x=0,f=!1,S,T,m,v=(C,H,k,X,U)=>{a.fillStyle=C,a.fillRect(H,k,X,U)};function _(C,...H){a.beginPath(),a.moveTo(H[0],H[1]);for(let k=2;k<H.length;k+=2)a.lineTo(H[k],H[k+1]);a.closePath(),a.fillStyle=C,a.fill()}function A(C,H,...k){a.beginPath(),a.moveTo(k[0],k[1]);for(let X=2;X<k.length;X+=2)a.lineTo(k[X],k[X+1]);a.lineWidth=H,a.strokeStyle=C,a.stroke()}function w(C,H,k,X,U=X){a.fillStyle=C,a.beginPath(),a.ellipse(H,k,X,U,0,0,2*hs),a.fill()}function M(C,H,k,X,U){a.save(),a.translate(H,k),a.scale(X/64,X/64),a.fillStyle=U,a.font="italic 900 64px Arial",a.textAlign="center",a.fillText(C,0,0),a.restore()}function b(C,H,...k){let X=a.createLinearGradient(0,C,0,H);return k.forEach((U,O)=>X.addColorStop(O/(k.length-1),U)),X}function R(){let C=document.createElement("canvas");C.width=C.height=96;let H=C.getContext("2d");for(let k=0;k<44;k++){let X=27+$i()*42,U=27+$i()*42,O=6+$i()*21,V=H.createRadialGradient(X,U,0,X,U,O);V.addColorStop(0,"#ffedc048"),V.addColorStop(.6,"#ffcf8a20"),V.addColorStop(1,"#ee994400"),H.fillStyle=V,H.fillRect(X-O,U-O,O*2,O*2)}return C}let D=R(),E=new Image;E.src="sky.webp";let P=new Image,N;P.onload=()=>{let C=document.createElement("canvas");C.width=C.height=512;let H=C.getContext("2d");H.drawImage(P,0,0,512,512);let k=H.getImageData(0,0,512,512);for(let X=0;X<k.data.length;X+=4){let U=127+(k.data[X+1]-174)*2;k.data[X]=k.data[X+1]=k.data[X+2]=U}H.putImageData(k,0,0),N=a.createPattern(C,"repeat")},P.src="sand.webp";function B(){if(v(b(-u*.07,y+u*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,l,u),E.naturalWidth){let C=vi(l*1.62,u*2.9),H=C*E.naturalHeight/E.naturalWidth,k=f?.1+.04*cn(S.s*.007):De(.08+x*.32,-.46,.46);a.drawImage(E,(l-C)*(.5+k),y-.844*H,C,H)}for(let C=0;C<3;C++){a.beginPath(),a.moveTo(0,u);for(let H=0;H<l+32;H+=32){let k=H/u+x*.83+(f?S.s*.007:S.x*.003);a.lineTo(H,y+u*(.024*C+.023+.023*cn(k*6+C*5)+.013*cn(k*17+1.3*C)))}a.lineTo(l,u),a.fillStyle=["#da985e","#c18149","#e6a35c"][C],a.fill()}v(b(y-.13*u,y+.1*u,"#ffcc8c00","#ffd19a38","#ffc67500"),0,y-.13*u,l,.23*u)}function Y(C,H,k){if(f)return[l*.51+(k-S.s)*T,m+(S.y-H)*T,T];let X=k-p;if(X<=.28)return null;let U=h/X;return[l*.5+(C-d)*U-h*x,y+(g-H)*U,U]}function J(C){return!S||C.s<S.s-2||C.s>S.s+240?null:Y(C.x,C.y+2.91,C.s)?.slice(0,2)||null}function ge(C){let H=ut(C),k=Vt(C);for(let X of[-1,1]){let U=H+X*k,[O,V,K]=Y(U,Pe(U,C),C);O<-K||O>l+K||(v($e,O-.072*K,V-1.8*K,.144*K,1.8*K),v(Di,O-.085*K,V-1.56*K,.17*K,.38*K),v(Ws,O-.085*K,V-1.84*K,.17*K,.31*K),C%48===0&&(v($e,O-.04*K,V-4.9*K,.08*K,3.46*K),_(Ws,O,V-4.9*K,O+X*K,V-4.75*K,O+X*K,V-2.5*K,O,V-2.72*K),_(Di,O,V-4.26*K,O+X*K,V-4.11*K,O+X*K,V-3.46*K,O,V-3.61*K)))}}function se(C){let H=ut(C),k=Vt(C)+1,[X,U,O]=Y(H,Pe(H,C),C);a.save(),a.translate(X,U),a.scale(O,O),v($e,-k-.48,-9.8,k*2+.96,2.19),v(Ws,-k-.48,-7.76,k*2+.96,.18);for(let V of[-1,1]){v($e,V*k-.48,-9.8,.96,11);for(let K=0;K<5;K++)v(Ws,V*k-.48,-7+K*1.54,.96,.66);for(let K=0;K<7;K++)for(let me=0;me<4;me++)(K+me)%2&&v(Di,V*(k-.5*K)-.25,-9.8+me*.51,.51,.51)}M(C===46?"DUST  RIOT":C===$t?"FINISH":C/1e3+" KM",0,-8.12,1.71,Di),a.restore()}let ve=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],ce=!1;function ee(C){let H=ut(C),k=Vt(C),X=[],U=Fo(S.x-H);for(let O of ve){let V=Fo(O)<=16?O*k/16:O+Math.sign(O)*(k-16),K=H+(Fo(O)===450?Math.sign(O)*vi(450,U+460):V);X.push(Y(K,Pe(K,C),C))}if(ce){let O=X[22],V=X[0],K=[];for(let me of[-1,1]){let Q=[X[11+me*5]];for(let de=14;de<=246;de+=8){let G=H+me*de;Q.push(Y(G,Pe(G,C),C))}Q.push(me<0?V:O),K.push(Q)}X.bands=K}return X}function we(C,H,k,X,U,O){let[V,K,me]=C[k],[Q,de,G]=H[k];_(O,V+me*X,K,V+me*(X+U),K,Q+G*(X+U),de+.65,Q+G*X,de+.65)}function Me(C,H,k){let X=nr(C),U=ut(C),O=Pe(U,C+1)-Pe(U,C),V=De((C-S.s)/270,0,.79);for(let K of H.bands?[-1,0,1]:[-1]){let me=K<0?H:H.bands[K],Q=K<0?k:k.bands[K];for(let de=K<0&&H.bands?6:0;de<(K<0&&H.bands?16:me.length-1);de++){let[G,he]=me[de],[ie,Re]=me[de+1],[Ce,pe]=Q[de],[Le,Ge]=Q[de+1];if(vi(G,ie,Ce,Le)<0||xr(G,ie,Ce,Le)>l||xr(he,Re,pe,Ge)>u)continue;let xt=K<0&&de>=6&&de<16,vt=ie===G?0:(Re-he)/(ie-G),kt=De(O*-.54+vt*.31+(xt?-.135:.003)+.032*cn(de*.83+C*.034)+.03*vr(C),-.3,.17),Yt="rgb("+zn(236+kt*121+X*3)+","+zn(166+kt*144+X*51+V*24)+","+zn(93+kt*106+X*84+V*40)+")";_(Yt,G-.75,he-.35,ie+.75,Re-.35,Le+.75,Ge+1,Ce-.75,pe+1)}}if(N&&C-S.s<28&&H[11][1]<u&&k[11][1]>0){let K=(H[11][2]+k[11][2])*.5,me=vi(.2,k[11][1]-H[11][1]);a.save(),a.beginPath();for(let[ie,Re]of H)a.lineTo(ie,Re);for(let ie=k.length-1;ie>=0;ie--)a.lineTo(k[ie][0],k[ie][1]);a.clip(),a.globalCompositeOperation="overlay",a.globalAlpha=.52*(1-De((C-S.s)/28,0,1));let Q=l*.5-h*x-d%7*K,de=k[11][1]+C%7*me,G=K*7/512,he=me*7/512;a.translate(Q,de),a.scale(G,he),v(N,-Q/G,-de/he,l/G,u/he),a.restore()}if(C-S.s<95){for(let K of[8,11,14])for(let me of[-1,1]){let Q=1.02*me+cn(C*.023+K*.61)*.54;we(H,k,K,Q,.42,"#64371f37"),we(H,k,K,Q+.42,.081,"#ffe4a33f")}for(let K=0;K<(C-S.s<25?18:2);K++){let me=7+zn(vr(C*3+K)*9),[Q,de,G]=H[me],he=vr(C+11*K)*3-.6;v(K%2?"#793c2833":"#ffe1a659",Q+he*G,de,.11*G+.1,.022*G+.35)}}if(C%5===0){let K=vr(C+3)>.5?1:-1,me=U+K*(Vt(C)+1+vr(C+2)*18),[Q,de,G]=Y(me,Pe(me,C),C),he=G*(.22+vr(C)*1.25);Q>-he&&Q<l+he&&(w("#9f542a8c",Q-he*.5,de,he*1.29,he*.18),_("#794736",Q-he,de,Q-.5*he,de-he*.71,Q+he*.4,de-he*.82,Q+he,de-.11*he,Q+.47*he,de+he*.09),_("#c77d4f",Q-.5*he,de-he*.71,Q+.41*he,de-he*.83,Q+he,de-.1*he,Q-.03*he,de-.29*he))}C%16===0&&ge(C),(C===46||C>0&&C<=$t&&C%1e3===0)&&se(C)}let Z=[],$=[],fe=0;function ye(C){for(let H of C.list){let k=Z[H.i]??={};H.round>0&&k.round!==H.round&&(k.fired=C.t),k.round=H.round,k.age=H.round&&!H.reboot&&!H.out?vi(0,C.t-k.fired):1/0}}function oe(C,H,k,X){if(!e||H<8)return;let U=nn(C.model),O=U==="rocket",V=U==="twin",K=Z[C.i].age,me=Ji(C),Q=C.ammo?me===3?"#ffe955":me===2?"#ff9222":"#a2edff":Ws,de=!O&&K<.068?Y(C.x+C.dx,C.y+1.91+C.dy,C.s+C.beam):null;for(let G of V&&!f?[-1,1]:[0]){let he=!G||G===(C.round%2?1:-1),ie=he?vi(0,1-K/.103):0,Re=f?1.04:k*.76+G*.99,Ce=f?[-1.68,-1.56,-1.47,-1.48][i]:X+(V?.1:0);if(a.save(),a.translate(Re,Ce),f){if(A($e,.09,-.19,.32,.03,-.06,.49,.22),A(Pt,.028,-.19,.31,.03,-.06,.49,.21),a.translate(-ie*.12,0),O){v($e,-.21,-.227,1.4,.455),v(b(-.21,.2,Pt,an,$e),-.18,-.21,1.42,.42);for(let pe of[-.19,.16,.83,1.16])v($e,pe,-.25,.11,.5);for(let pe=0;pe<3;pe++)A("#ff9c22",.05,.39+pe*.14,.081,.5+pe*.14,-.081);v(Pt,1.2,-.24,.09,.48)}else{let pe=V?.12:.19;v($e,-.22,-pe,.71,pe*2),v(Pt,-.19,-pe,.67,.036),v($e,.46,-pe*.42,.94,pe*.84),v(Pt,.59,-pe*.36,.8,.025);for(let Le=0;Le<5;Le++)v(an,.52+.086*Le,-pe*.65,.05,pe*1.3);v(an,1.29,-pe*.6,.19,pe*1.2);for(let Le=0;Le<4;Le++)v("#c7934e",-.15+Le*.069,-pe*.6,.042,pe)}v(Q,.19,-.054,.057,.07),a.translate(O?1.31:1.49,0)}else{let pe=V?-.57*G:0;for(let Le of[-1,1])A($e,.074,Le*.063,0,pe+Le*.086,.68),A(Pt,.021,Le*.063,0,pe+Le*.086,.68);if(a.translate(0,ie*.082),O){v($e,-.32,-.28,.64,.42),w($e,0,-.31,.24,.2),w(Pt,0,-.31,.203,.17),w($e,0,-.31,.165,.136),w(an,0,-.11,.35,.31),w(Pt,0,-.11,.29,.265),w($e,0,-.11,.26,.233),w("#452621",0,-.11,.21,.179);for(let Le=0;Le<8;Le++)w("#f6bd60",v0(Le*hs/4)*.309,-.11+cn(Le*hs/4)*.273,.02);v(Q,-.1,.071,.2,.039)}else{let Le=V?.124:.22;if(v($e,-.084,-.38,.168,.39),v(an,-.11,-.43,.22,.118),v(Pt,-.108,-.43,.216,.025),v($e,-Le,-.24,2*Le,.41),v(an,-Le+.02,-.215,2*Le-.04,.33),v(Pt,-Le+.03,-.195,2*Le-.06,.03),v(Q,-Le*.54,-.098,Le*1.08,.046),!V)for(let Ge=0;Ge<4;Ge++)v("#ddb45d",Le+.01,-.15+Ge*.065,.101,.046)}a.translate(0,O?-.51:-.435)}if(he&&K<.068){if(de){let Le=a.getTransform(),Ge=c.width/l;a.save(),a.setTransform(Ge,0,0,Ge,0,0),A("#ff7829c2",V?3:5,Le.e/Ge,Le.f/Ge,de[0],de[1]),A("#fff9be",V?1:2,Le.e/Ge,Le.f/Ge,de[0],de[1]),a.restore()}let pe=(O?.44:V?.19:.28)*(.66+ie*.42);w("#ff862886",0,0,pe*1.32),w("#ffe05a",0,0,pe*.75),w(Di,0,0,pe*.46)}if(!O&&he&&K<.28){let pe=K,Le=G||1;a.translate(Le*(.22+3*pe)*(f?-1:1),.4-3*pe+9*pe*pe),a.rotate(pe*29),v("#f1b954",-.069,-.027,.138,.054),v(Di,-.06,-.021,.1,.012)}a.restore()}}function Ie(C,H){let k=Q=>Y(C.rx+(C.ex-C.rx)*Q,C.ry+(C.ey-C.ry)*Q,C.rs+(C.es-C.rs)*Q),X=k(H),U=k(vi(0,H-.07));if(!X||!U)return;let[O,V,K]=X;if(O<-3*K||O>l+3*K||V<-3*K||V>u+3*K)return;a.save();for(let Q=10;Q>0;Q--){if(H<Q*.025)continue;let de=k(H-Q*.025);if(!de||de[2]>u*.32)continue;let G=de[2]*(.21+Q*.065);a.globalAlpha=(11-Q)*.066,a.drawImage(D,de[0]-G,de[1]-G,2*G,2*G)}a.globalAlpha=1,A("#ff622baf",vi(2,K*.18),U[0],U[1],O,V),A("#fff496",vi(1,K*.077),U[0],U[1],O,V),a.translate(O,V),a.rotate(Math.atan2(V-U[1],O-U[0]));let me=vi(K,10);a.scale(me,me),_($e,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),v(Pt,-.21,-.08,.33,.057),w("#ff782195",-.2,0,.25),w(Di,-.2,0,.105),a.restore()}function Se(C,H){for(;fe<C.spent.length;){let k=yt[C.spent[fe++]];$.push({x:k.x,s:k.s,y:Pe(k.x,k.s),t:0})}for(let k of C.list){let X=Z[k.i]??={};if(k.round&&k.rocketT>=0&&k.exploded!==k.round){let U=(C.t-k.rocketT)/.32;U>=0&&U<=1&&Ie(k,U)}if(k.exploded&&k.exploded!==X.exploded&&$.push({x:k.ex,y:k.ey,s:k.es,t:0}),X.exploded=k.exploded,k.wreck&&X.wreck!==k.wreck&&$.push({x:k.x,s:k.s,y:k.y,t:0,driver:!0}),k.det&&X.det!==k.det&&$.push({x:k.tx,s:k.ts,y:k.ty,t:0}),k.use&&X.use!==k.use&&k.used!==1&&$.push({x:k.ox,s:k.os,y:k.oy,t:0,kind:k.used}),k.used===1&&C.t-k.useT<.8){let U=De((C.t-k.useT)/.8,0,1),O=Y(k.ox+U*(k.tx-k.ox),k.oy+U*(k.ty-k.oy)+20*U*(1-U),k.os+U*(k.ts-k.os));O&&(w($e,O[0],O[1],O[2]*.24),w("#ff7821",O[0],O[1],O[2]*.17))}X.wreck=k.wreck,X.det=k.det,X.use=k.use}for(let k=$.length-1;k>=0;k--){let X=$[k],U=X.t+=H,O=X.kind===3?4:X.kind===2?.65:2.2;if(U>O){$.splice(k,1);continue}let V=Y(X.x,X.y,X.s);if(!V)continue;let[K,me,Q]=V;if(!(K<-6*Q||K>l+6*Q||Q>u*.5)){if(a.save(),a.translate(K,me),a.scale(Q,Q),a.globalAlpha=De((O-U)*1.7,0,1),X.kind===2)a.beginPath(),a.ellipse(0,0,22*U,4*U,0,0,hs*2),a.lineWidth=.145,a.strokeStyle="#de92ff",a.stroke();else{for(let de=0;de<16;de++){let G=(1+vr(23*de))*xr(1,.2+4*U),he=v0(de*2.4)*G*1.2,ie=-G*(1+.6*cn(de))-U*2,Re=a.createRadialGradient(he,ie,0,he,ie,G*1.8);!X.kind&&U<.5+.18*vr(de)?(Re.addColorStop(0,"#fffadc"),Re.addColorStop(.38,"#ffb911"),Re.addColorStop(.72,"#fc4300bd")):(Re.addColorStop(0,"#26242bd9"),Re.addColorStop(.51,"#504b49b3")),Re.addColorStop(1,"#52453700"),w(Re,he,ie,G*1.8)}if(X.driver){a.translate(6*U,-1.3-vi(0,U*(10-6*U))),a.rotate(U*6),A($e,.36,0,-.3,0,.37),w(Pt,0,-.57,.22);for(let de of[-1,1])A($e,.145,0,-.21,de*.52,-.36,de*.73,.06),A(an,.18,0,.27,de*.32,.61,de*.46,1.02)}}a.restore()}}}let I=[[0,-1.77],[-.48,-1.44],[0,-1.27],[.48,-1.44]],le=C=>C<=0?0:C>=1?1:C*C*(3-2*C);function be({elapsed:C,travel:H,panel:k,hit:X}){let[U,O]=I[k],[V,K]=I[k+1],me=le(H),Q=V-U,de=K-O,G=k?3:5,he=H*G,ie=cn(he*2*hs)*.024,Re="#144dcc",Ce="#eff7ff";a.save(),a.translate(U+Q*me,O+de*me),a.lineJoin=a.lineCap="round",w("#07102488",0,0,.44,.105);for(let kt of[-1,1])for(let Yt of[-1,1]){let ei=kt*Yt>0?.5:0,Ln=zn(he-ei),Js=(he-ei-Ln)/.43,wc=Ln<=0?0:Ln===G?1:le((Ln+ei-.29)/G),Ql=Ln<0?0:Ln>=G-1?1:le((Ln+ei+.71)/G),ps=wc+(Ql-wc)*le(Js)-me,Ac=Ln>=0&&Ln<G&&Js<1?.085*cn(hs*Js)**2:0,Wr=Yt*(.36+.061*kt)+ps*Q,Ks=.096*kt+ps*de-Ac,ms=Yt*.386+ps*Q*.4,js=-.21+kt*.069-Ac*.55+X*.029,eu=[ie,-.136,ms,js,Wr,Ks];A($e,.085,...eu),A(kt<0?an:Pt,.044,...eu),A(kt<0?Pt:Ce,.042,ms,js,ms*.5+Wr*.5,(js+Ks)*.5),w(an,ms,js,.052),w(Ce,ms,js,.027),w($e,Wr,Ks,.068,.033),w(Pt,Wr,Ks-.018,.053,.02)}let pe=.048*X+.008*cn(C*12),Le=.268+.042*cn(C*16),Ge=C%1.4;A($e,.022,.117,-.2,Le,-.63+pe);let xt=Ge<.14||Ge>.24&&Ge<.35;xt&&w("#ff520063",Le,-.63+pe,.094),w(xt?"#ff4d08":"#611d11",Le,-.63+pe,.041),xt&&w("#fff6ad",Le,-.64+pe,.022),a.save(),a.translate(ie,pe),a.rotate(ie*3),v($e,-.142,-.27,.284,.208),v(Re,-.116,-.246,.232,.153),M("42",0,-.112,.142,Ce);let vt=b(-.467,-.23,Ce,"#b9d3ec","#44546b");A($e,.25,-.114,-.341,.114,-.341),A(vt,.21,-.114,-.35,.114,-.35),A(Re,.053,-.163,-.433,.163,-.433);for(let kt of[-1,1]){let Yt=kt*.098,ei=-.323;w($e,Yt,ei,.099),w("#56f1ff",Yt,ei,.066),w("#041023",Yt,ei,.042),w(Ce,Yt-.022,ei-.019,.017)}if(a.restore(),A($e,.077,.13,-.18,.26,-.13,.172,.082),A(Ce,.041,.13,-.18,.26,-.13,.172,.082),w(Re,.172,.082,.062,.047),a.save(),a.translate(-.2,-.17+.055*X),a.rotate(.97-1.24*X),A("#663712",.06,.05,0,-.307,0),A("#ecbe7e",.038,.05,0,-.307,0),A("#10121a",.175,-.307,-.05,-.307,.05),A("#363b48",.139,-.307,-.051,-.307,.051),w("#171822",-.307,-.091,.082,.041),w(Re,0,0,.065),w(Ce,0,-.023,.039,.023),a.restore(),X>.88){for(let kt=0;kt<7;kt++){let Yt=kt*.94,ei=.11+.11*vr(kt+zn(C*24));A(kt%2?Di:"#ff9c19",.025,-.5,0,-.5+ei*v0(Yt),ei*cn(Yt))}w("#fff6c0",-.5,0,.066)}a.restore()}function j(C,H){let[k,X,U]=Y(C.x,C.y,C.s),O=Jx[C.model],V=Pe(C.x,C.s),K=Y(C.x,V,C.s);if(k<-4*U||k>l+4*U||X<0||X>u+4*U)return;a.save(),a.translate(...K.slice(0,2)),a.scale(U,U),a.globalAlpha=De(.71-(C.y-V)*.11,.1,.7),w("#51291e",-.17,.015,1.87,.28),a.restore(),a.save(),a.translate(k,X),a.scale(U,U);let me=De(C.roll,-.28,.28),Q=C.model===2?.21:C.model===1||C.model===3?-.12:0,de=De((C.vx/vi(8,C.v)-x)*.58,-.33,.33),G=.27*C.land*cn(C.land*14)+.025*cn(C.s*1.9)-xr(.13,C.air*.7);for(let ie of[-1,1]){a.save(),a.translate(ie*1.24,-.53-me*ie),a.rotate(-me*.55),v($e,-.34,-.45,.68,.96),v(an,-.24,-.47,.49,.95);for(let Re=0;Re<10;Re++){let Ce=-.46+(C.s*.78+Re*.1)%.98;_("#1a1a1e",-.35,Ce,0,Ce+.06,.35,Ce,.35,Ce+.064,0,Ce+.117,-.35,Ce+.064),A("#5f554a",.012,-.3,Ce,0,Ce+.06,.3,Ce)}v("#c8995d6b",.26,-.41,.035,.82),a.restore(),A($e,.083,ie*.35,-.45,ie*1.29,-.51-me*ie,ie*.67,-1.05),A(Pt,.033,ie*.35,-.47,ie*1.29,-.53-me*ie),A($e,.118,ie*1.2,-.58-me*ie,ie*.76,-1.25+G);for(let Re=0;Re<7;Re++){let Ce=Re/7;A(Re%3?s(C):Pt,.044,ie*(1.14-.44*Ce),-.58-me*ie*(1-Ce)-Ce*(.65-G),ie*(1.25-.44*Ce),-.65-me*ie*(1-Ce)-Ce*(.65-G))}}if(a.translate(0,G),a.rotate(-me),i&&r){oe(C,U,de,i===1?-2.49:i===2?-2.02:C.model===0?-2.67:-2.31),o(C,!1),H?.active&&be(H);for(let ie of[-1,1]){let Re=ie*(i===1?.46:i===2?.164:.68);if(C.boost&&(_("#51e9ff",Re-.09,-.81,Re,.04+cn(C.s)*.08,Re+.09,-.81),_(Di,Re-.05,-.81,Re,-.32,Re+.05,-.81)),C.ram>1.34&&C.dir===ie){let Ce=ie*(1+2.6*cn((1.8-C.ram)*6.82));v(an,0,-.89,Ce,.16),v(O,Ce-.19,-1.1,.38,.62)}}a.restore();return}let he=-1.88-Q;oe(C,U,de,he-.07),v($e,-.88,-1.17,1.76,.74),_(O,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),_("#112934",-.83,-1.27,de-.69,he,de+.69,he,.83,-1.27),_("#275063",de-.67,he,de+.4,he,-.78,-1.28);for(let ie of[-1,1])if(A($e,.1,.86*ie,-1.13,de+ie*.68,he),A($e,.065,-.66*ie,-1.25,de+ie*.62,he),A(Pt,.019,.89*ie,-1.21,de+.71*ie,he),v($e,ie*.83-.2,-1.15,.4,.22),v("#ff2312",ie*.83-.16,-1.11,.32,.105),v("#ffc477",ie*.83-.14,-1.1,.25,.026),w(Pt,ie*.6,-.71,.133),w($e,ie*.6,-.71,.097),C.boost&&(_("#51e9ff",ie*.69,-.7,ie*.6,-.12+cn(C.s)*.08,ie*.49,-.7),_(Di,ie*.65,-.7,ie*.6,-.32,ie*.55,-.7)),C.ram>1.34&&C.dir===ie){let Re=ie*(1+2.6*cn((1.8-C.ram)*6.82));v(an,0,-.89,Re,.16),v(O,Re-.19,-1.1,.38,.62)}v($e,-.54,-1.23,1.08,.39);for(let ie=-4;ie<=4;ie++)v(Pt,ie*.107-.014,-1.17,.029,.27);if(v(an,-.84,-.61,1.68,.102),v(Pt,-.84,-.62,1.68,.028),v($e,de-.82,he-.12,1.64,.17),v(O,de-.8,he-.099,1.6,.084),[1,3,4].includes(C.model)){for(let ie of[-1,1])v(ie===1?an:$e,ie*.72,-1.64,.084,.33);v($e,-1.18,-1.76,2.36,.17),v(O,-1.16,-1.75,2.32,.064)}v("#142535",-.28,-1.62,.56,.34),M(Kx[C.model],0,-1.33,.33,Di),A(Pt,.018,-.86,-1.37,-.22,-1.37),A("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let ie of[-1,1]){A($e,.032,ie*.49,-.48,ie*.79,-.78,ie*1.11,-.78),A(Pt,.025,ie*.53,-.48,ie*.83,-.78),v("#e13a09",ie*.84-.15,-1.04,.29,.032),v(an,de+ie*.72-.06,he-.17,.12,.088);for(let Re=0;Re<4;Re++)w(Pt,ie*(.31+.08*Re),-.53,.017)}if(A($e,.022,.82,-1.29,.97,-2.72),_(Ws,.97,-2.72,1.51+cn(C.s*.54)*.07,-2.49,.94,-2.38),C.model===0||C.model===2){a.save(),a.translate(0,-1.03),a.scale(1,.67);let ie=b(-.5,.46,"#4f4842","#18181c","#352f2b");w(ie,0,0,.49);for(let Re=0;Re<24;Re++)a.rotate(hs/12),v(Re%2?"#242429":"#393736",-.047,-.507,.093,.075);w(an,0,0,.31),w($e,0,0,.253);for(let Re=0;Re<8;Re++)a.rotate(hs/4),A(Pt,.023,0,0,0,.227);w("#676157",0,0,.112),w($e,0,0,.059);for(let Re of[-1,1])A("#a0804e",.04,-.42,Re*.41,.42,-Re*.41);a.restore()}C.hit>.29&&(a.globalAlpha=.3,v("#ff5d0a",-.91,-1.26,1.82,.61)),H?.active&&(a.globalAlpha=1,be(H)),a.restore()}function re(C){let[H,k,X]=Y(C.x,C.y,C.s),U=Jx[C.model];a.save(),a.translate(H,k),a.scale(X,X),a.rotate(-C.pitch);let O=.42*C.land*cn(C.land*14);for(let V of[-1,1]){let K=1.45*V;A($e,.12,K,-.58,V*.62,-1.29+O);for(let me=0;me<7;me++)A(me%3?s(C):Pt,.06,K-V*(me*.11),-.66-me*(.1-O/7),K-V*(me*.11+.11),-.51-me*(.1-O/7))}a.save(),a.translate(0,O),i&&r?o(C,!0):(_($e,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),_("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),A($e,.07,-.59,-1.96,.24,-1.34),_(U,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),_($e,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),A(Pt,.06,-.91,-.69,.83,-.69),v(U,-.86,-2.09,1.38,.092),v(Di,1.93,-1.2,.209,.122),v(Ws,-1.91,-1.28,.14,.12),A($e,.026,-1.41,-1.14,-1.55,-2.93),_(Ws,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),M(Kx[C.model],-.21,-.94,.41,Di)),oe(C,X,0,0),a.restore();for(let V of[-1,1]){a.save(),a.translate(V*1.45,-.56+xr(.1,C.air)),a.rotate(C.s*1.7),w($e,0,0,.58),w(an,0,0,.47),w($e,0,0,.41),w(U,0,0,.32),w($e,0,0,.27);for(let K=0;K<18;K++)a.rotate(hs/9),v("#363338",-.079,-.61,.164,.08),K%2===0&&A(Pt,.028,0,0,0,.26);w(U,0,0,.088),a.restore()}a.restore()}let Te=[],xe=[];function _e(C,H){let k=C.land>.19&&C.land>(xe[C.i]||0)+.035;if(xe[C.i]=C.land,!H||C.v<2||C.air>.06)return;let X=Fo(C.s-S.s)<16,U=(1-nr(C.s)*.52)*(.23+C.v/43+Fo(C.steer)*.6),O=k?X?95:13:zn($i()+H*(X?122:25)*U);for(let V=0;V<O;V++){let K=$i()>.5?1:-1,me=X&&$i()<.69,Q=(k?8.8:4.2*U)*$i(),de=C.x+K*1.23,G=C.s-1.38+$i()*.39;Te.push({x:de,s:G,y:Pe(de,G)+.15,vx:C.vx*.37+K*(1+Q),vy:Q*(me?1:.38),vs:f?C.v*(k?.54:.34)-$i()*5:-$i()*3,t:0,r:me?.014+$i()*.045:.72+$i()*.66,grit:me})}}function ze(C){let H=[];for(let k of Te){if(k.t+=C,k.t>1.24||k.s<S.s-36||k.grit&&k.y<Pe(k.x,k.s))continue;k.x+=k.vx*C,k.y+=k.vy*C,k.s+=k.vs*C,k.vy-=C*(k.grit?9.81:1.25);let X=Y(k.x,k.y,k.s);if(!X||k.s>S.s+164)continue;H.push(k);let[U,O,V]=X,K=V*(k.r+(k.grit?0:k.t*2.51));O-K>u||U+K<0||U-K>l||(k.grit?(a.globalAlpha=.8*(1-k.t/1.24),w("#8a441e",U,O,xr(2.2,K*.47),xr(1.5,K*.3))):(a.globalAlpha=(1-k.t/1.24)**2*(f?.57:.42),a.drawImage(D,U-K,O-K,2*K,2*K)))}Te=H,a.globalAlpha=1}function Xe(C){let H=vi(0,C.y-Pe(C.x,C.s));T=xr(l/10.6,u/(7.25+.8*H)),m=u*(.68-.36*De(H/8,0,1)),y=u*.49-H*T*.29,B();let k=l/T;for(let X=zn(C.s-k);X<=C.s+k;X++){let U=Y(C.x,Pe(C.x,X),X),O=Y(C.x,Pe(C.x,X+1),X+1),V=(U[1]-O[1])/T,K=De(V*1.9,-.75,.75);_("rgb("+zn(232+22*K)+","+zn(156+38*K)+","+zn(75+31*K)+")",U[0]-.6,U[1],O[0]+.6,O[1],O[0]+.6,u,U[0]-.6,u),A("#ffdb8d",2,U[0],U[1],O[0],O[1]);for(let me=1;me<16;me++){let Q=vr(X+me*2.16);v(me%2?"#893d272c":"#ffcd7888",U[0]+Q*T,U[1]+(O[1]-U[1])*Q+vr(X*me*.06)*u*.44,T*.062,1.6)}}if(N){a.save(),a.globalCompositeOperation="overlay",a.globalAlpha=.5;let X=T*8/512,U=C.s%8*T;a.translate(-U,m),a.scale(X,X*.43),v(N,U/X,0,l/X,(u-m)/(X*.43)),a.restore()}w("#59311d6e",l*.51,m+H*T,T*2.4,T*.092),re(C)}function z(C){let H=Y(C.x,Pe(C.x,C.s),C.s);if(!H)return;let[k,X,U]=H;if(k<-U*3||k>l+U*3||X<-U*4)return;let O={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[C.kind],V=De((C.s-S.s)*.014,1,2.5);if(a.save(),a.translate(k,X),a.scale(U,U),w("#491c1088",0,.04,1.45,.22),O){v(O+"33",-.49,-6,.98,5),v($e,-.8,-1.35,1.6,1.35);for(let K of[-1,1])v(an,K*.66-.07,-1.33,.14,1.28),v(O,K*.49-.035,-1.27,.07,1.16);v(O,-.81,-1.3,1.62,.14),w($e,0,-2.4*V,.75*V),w(O,0,-2.4*V,.68*V),M({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[C.kind],0,-2.09*V,.87*V,$e)}else{if(C.kind==="tires")for(let K=0;K<3;K++)v(K===1?"#38373a":$e,-.85,-.36*(K+1),1.7,.33),w(an,0,-.36*(K+1),.85,.079);else if(C.kind==="barrel"){v("#a44129",-.56,-1.24,1.12,1.24),w(an,0,-1.24,.56,.1);for(let K of[.3,.93])v(Pt,-.58,-K,1.16,.09)}else{v("#42342f",-1,-.94,2,.94),v(an,-.66,-1.22,1,.42);for(let K=-3;K<=3;K++)v(Pt,K*.19,-.87,.06,.74)}_("#ffc756",0,-2.83*V,.73*V,-1.53*V,-.73*V,-1.53*V),M("!",0,-1.71*V,.91*V,$e)}a.restore()}function L(C){for(let H of[-1,1]){let k=ut(C.s)+H*Vt(C.s),X=Y(k,Pe(k,C.s),C.s);if(!X)continue;let[U,O,V]=X;v($e,U-.12*V,O-4*V,.24*V,4*V),v("#ffbb26",U-.65*V,O-4*V,1.3*V,2.3*V);for(let K of[3.8,3])A($e,V*.24,U-.54*V,O-(K-.52)*V,U,O-K*V),A($e,V*.24,U,O-K*V,U+.54*V,O-(K-.52)*V)}}function ne(C,H,k){let X=k===3?18:k===1?13.8:k===4?7.8:10.25,U=k===3?2.68:k===1?6.18:k===4?3.13:4.15;h=k===3?xr(l*1.66,u*2.18):xr(l*.89,u*.93)*(1-H.v*.00155-H.boost*.041),d=H.x-X*x,p=H.s-X;let O=De(H.pitch,-.25,.24)*.56;g=vi(H.y+U-O*X,Pe(d,p)+1.6),y=u*(k===3?.75:.787)-(g-H.y)*h/X,B();let V=C.list.filter(Q=>!Q.out&&!Q.reboot&&Q.s>p+2.4&&Q.s<S.s+278&&(!Q.done||Q===H)).sort((Q,de)=>Q.s-de.s);if(!C.test){for(let Q=H.cursor;Q<yt.length&&yt[Q].s-H.s<210;Q++)C.spent.includes(Q)||V.push(yt[Q]);for(let[Q,,de]of ii){let G=Q-de*.57;G>H.s-5&&G<H.s+212&&V.push({kind:"jump",s:G})}V.sort((Q,de)=>Q.s-de.s)}ce=Fo(H.x-ut(H.s))>12;let K=zn(H.s+280),me=ee(K);for(let Q=K-1;Q>p+.29;Q--){let de=Q-H.s,G=de>130?8:de>60?4:de>24?2:1;if(Q%G&&Q!==46)continue;let he=ee(Q);for(Me(Q,me,he),me=he;V.length&&V[V.length-1].s>=Q;){let ie=V.pop();ie.kind==="jump"?L(ie):ie.kind?z(ie):j(ie,ie===H?C.service:null)}}}function W(C,H,k,X){i=C.series||0,l=innerWidth,u=innerHeight;let U=xr(devicePixelRatio,1.6,2048/l);(c.width!==zn(l*U)||c.height!==zn(u*U))&&(c.width=zn(l*U),c.height=zn(u*U)),a.setTransform(U,0,0,U,0,0),S=H,f=X===2,x+=(Math.tan(H.yaw*.89)-x)*(1-Math.exp(-k*7.2)),h=u*.91,a.save(),e&&ye(C),f?Xe(H):ne(C,H,X);for(let V of C.list)!V.out&&!V.reboot&&(!f||V===H)&&Fo(V.s-H.s)<125&&_e(V,k);ze(k),e&&Se(C,k);let O=a.createRadialGradient(l*.5,u*.48,u*.25,l*.5,u*.48,Math.hypot(l,u)*.55);O.addColorStop(0,"#06101d00"),O.addColorStop(1,"#07101c55"),v(O,0,0,l,u),a.restore()}function te(){Z.length=$.length=fe=0,x=0,Te=[],xe=[],S=null}return{draw:W,project:J,reset:te}}var y0=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return YM(e).buffer}};function YM(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function S0(n){return new _0(n).unpack()}function M0(n){let e=new b0,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var _0=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",s,o;for(;i<e;)s=t[i],s<160?(o=s,i++):(s^192)<32?(o=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(o=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},b0=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),o=2**32,c=t<<31|i+1023<<20|s/o&1048575,a=s%o;this._bufferBuilder.append(203),this.pack_int32(c),this.pack_int32(a)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let o=t[s];if(e.hasOwnProperty(o)){this.pack(o);let c=this.pack(e[o]);if(c instanceof Promise)return c.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new y0,this._textEncoder=new TextEncoder}};var e2=!0,t2=!0;function dc(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function zr(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Bl("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(c,a){if(c!==e)return s.apply(this,arguments);let l=u=>{let h=t(u);h&&(a.handleEvent?a.handleEvent(h):a(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(a,l),s.apply(this,[c,l])};let o=r.removeEventListener;r.removeEventListener=function(c,a){if(c!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(a))return o.apply(this,arguments);let l=this._eventMap[e].get(a);return this._eventMap[e].delete(a),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[c,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(c){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),c&&this.addEventListener(e,this["_on"+e]=c)},enumerable:!0,configurable:!0})}function n2(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(e2=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function i2(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(t2=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Bl(){if(typeof window=="object"){if(e2)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function pc(n,e){t2&&console.warn(n+" is deprecated, please use "+e+" instead.")}function r2(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(dc(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(dc(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(dc(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=dc(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Qx(n){return Object.prototype.toString.call(n)==="[object Object]"}function w0(n){return Qx(n)?Object.keys(n).reduce(function(e,t){let i=Qx(n[t]),r=i?w0(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function T0(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?T0(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{T0(n,n.get(r),t)})}))}function A0(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{n.forEach(c=>{c.type===i&&c.trackId===o.id&&T0(n,c,r)})}),r}var Vf={};tu(Vf,{fixNegotiationNeeded:()=>D0,shimAddTrackRemoveTrack:()=>I0,shimAddTrackRemoveTrackWithNative:()=>o2,shimGetSendersWithDtmf:()=>R0,shimGetUserMedia:()=>Bf,shimMediaStream:()=>E0,shimOnTrack:()=>C0,shimPeerConnection:()=>zf,shimSenderReceiverGetStats:()=>P0});var s2=Bl;function Bf(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(c){if(typeof c!="object"||c.mandatory||c.optional)return c;let a={};return Object.keys(c).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof c[l]=="object"?c[l]:{ideal:c[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let h=function(d,p){return d?d+p.charAt(0).toUpperCase()+p.slice(1):p==="deviceId"?"sourceId":p};if(u.ideal!==void 0){a.optional=a.optional||[];let d={};typeof u.ideal=="number"?(d[h("min",l)]=u.ideal,a.optional.push(d),d={},d[h("max",l)]=u.ideal,a.optional.push(d)):(d[h("",l)]=u.ideal,a.optional.push(d))}u.exact!==void 0&&typeof u.exact!="number"?(a.mandatory=a.mandatory||{},a.mandatory[h("",l)]=u.exact):["min","max"].forEach(d=>{u[d]!==void 0&&(a.mandatory=a.mandatory||{},a.mandatory[h(d,l)]=u[d])})}),c.advanced&&(a.optional=(a.optional||[]).concat(c.advanced)),a},r=function(c,a){if(e.version>=61)return a(c);if(c=JSON.parse(JSON.stringify(c)),c&&typeof c.audio=="object"){let l=function(u,h,d){h in u&&!(d in u)&&(u[d]=u[h],delete u[h])};c=JSON.parse(JSON.stringify(c)),l(c.audio,"autoGainControl","googAutoGainControl"),l(c.audio,"noiseSuppression","googNoiseSuppression"),c.audio=i(c.audio)}if(c&&typeof c.video=="object"){let l=c.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete c.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let p=d.find(g=>h.some(y=>g.label.toLowerCase().includes(y)));return!p&&d.length&&h.includes("back")&&(p=d[d.length-1]),p&&(c.video.deviceId=l.exact?{exact:p.deviceId}:{ideal:p.deviceId}),c.video=i(c.video),s2("chrome: "+JSON.stringify(c)),a(c)})}c.video=i(c.video)}return s2("chrome: "+JSON.stringify(c)),a(c)},s=function(c){return e.version>=64?c:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[c.name]||c.name,message:c.message,constraint:c.constraint||c.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(c,a,l){r(c,u=>{t.webkitGetUserMedia(u,a,h=>{l&&l(s(h))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let c=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(a){return r(a,l=>c(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(s(u))))}}}function E0(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function C0(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(a=>a.track&&a.track.id===s.track.id):o={track:s.track};let c=new Event("track");c.track=s.track,c.receiver=o,c.transceiver={receiver:o},c.streams=[r.stream],this.dispatchEvent(c)}),r.stream.getTracks().forEach(s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(a=>a.track&&a.track.id===s.id):o={track:s};let c=new Event("track");c.track=s,c.receiver=o,c.transceiver={receiver:o},c.streams=[r.stream],this.dispatchEvent(c)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else zr(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function R0(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(c,a){let l=r.apply(this,arguments);return l||(l=e(this,c),this._senders.push(l)),l};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(c){s.apply(this,arguments);let a=this._senders.indexOf(c);a!==-1&&this._senders.splice(a,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(o=>{let c=this._senders.find(a=>a.track===o);c&&this._senders.splice(this._senders.indexOf(c),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function P0(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(c=>c._pc=this),o});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=r.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(c=>A0(c,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let s=i.apply(this,[]);return s.forEach(o=>o._pc=this),s}),zr(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(o=>A0(o,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],s,o,c;return this.getSenders().forEach(a=>{a.track===r&&(s?c=!0:s=a)}),this.getReceivers().forEach(a=>(a.track===r&&(o?c=!0:o=a),a.track===r)),c||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function o2(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,c){if(!c)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let a=e.apply(this,arguments);return this._shimmedLocalStreams[c.id]?this._shimmedLocalStreams[c.id].indexOf(a)===-1&&this._shimmedLocalStreams[c.id].push(a):this._shimmedLocalStreams[c.id]=[c,a],a};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let c=this.getSenders();t.apply(this,arguments);let a=this.getSenders().filter(l=>c.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(a)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(c=>{let a=this._shimmedLocalStreams[c].indexOf(o);a!==-1&&this._shimmedLocalStreams[c].splice(a,1),this._shimmedLocalStreams[c].length===1&&delete this._shimmedLocalStreams[c]}),r.apply(this,arguments)}}function I0(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return o2(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(p=>p.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let h=new n.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}i.apply(this,[u])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(y=>y===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(y=>y.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[h.id];if(g)g.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let y=new n.MediaStream([u]);this._streams[h.id]=y,this._reverseStreams[y.id]=h,this.addStream(y)}return this.getSenders().find(y=>y.track===u)};function s(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let p=l._reverseStreams[d],g=l._streams[p.id];h=h.replace(new RegExp(g.id,"g"),p.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function o(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let p=l._reverseStreams[d],g=l._streams[p.id];h=h.replace(new RegExp(p.id,"g"),g.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){let u=n.RTCPeerConnection.prototype[l],h={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[g=>{let y=s(this,g);d[0].apply(null,[y])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):u.apply(this,arguments).then(g=>s(this,g))}};n.RTCPeerConnection.prototype[l]=h[l]});let c=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?c.apply(this,arguments):(arguments[0]=o(this,arguments[0]),c.apply(this,arguments))};let a=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=a.get.apply(this);return l.type===""?l:s(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(p=>{this._streams[p].getTracks().find(y=>u.track===y)&&(d=this._streams[p])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function zf(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function D0(n,e){e.version>102||zr(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Wf={};tu(Wf,{shimAddTransceiver:()=>B0,shimCreateAnswer:()=>G0,shimCreateOffer:()=>V0,shimGetDisplayMedia:()=>a2,shimGetParameters:()=>z0,shimGetStats:()=>U0,shimGetUserMedia:()=>Gf,shimOnTrack:()=>L0,shimPeerConnection:()=>Hf,shimRTCDataChannel:()=>O0,shimReceiverGetStats:()=>F0,shimRemoveStream:()=>N0,shimSenderGetStats:()=>k0});function Gf(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){pc("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(o,c,a){c in o&&!(a in o)&&(o[a]=o[c],delete o[c])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let c=o.apply(this,arguments);return r(c,"mozAutoGainControl","autoGainControl"),r(c,"mozNoiseSuppression","noiseSuppression"),c}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(c){return this.kind==="audio"&&typeof c=="object"&&(c=JSON.parse(JSON.stringify(c)),r(c,"autoGainControl","mozAutoGainControl"),r(c,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[c])}}}}function a2(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function L0(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Hf(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function U0(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[s,o,c]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(a=>{if(e.version<53&&!o)try{a.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;a.forEach((u,h)=>{a.set(h,Object.assign({},u,{type:t[u.type]||u.type}))})}return a}).then(o,c)}}function k0(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function F0(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),zr(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function N0(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){pc("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function O0(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function B0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(c=>{if("rid"in c&&!/^[a-z0-9]{0,16}$/i.test(c.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in c&&!(parseFloat(c.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in c&&!(parseFloat(c.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(s){let{sender:c}=o,a=c.getParameters();(!("encodings"in a)||a.encodings.length===1&&Object.keys(a.encodings[0]).length===0)&&(a.encodings=r,c.sendEncodings=r,this.setParametersPromises.push(c.setParameters(a).then(()=>{delete c.sendEncodings}).catch(()=>{delete c.sendEncodings})))}return o})}function z0(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function V0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function G0(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Xf={};tu(Xf,{shimAudioContext:()=>J0,shimCallbacksAPI:()=>X0,shimConstraints:()=>c2,shimCreateOfferLegacy:()=>Z0,shimGetUserMedia:()=>q0,shimLocalStreamsAPI:()=>H0,shimRTCIceServerUrls:()=>Y0,shimRemoteStreamsAPI:()=>W0,shimTrackEventTransceiver:()=>$0});function H0(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function W0(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);let o=new Event("addstream");o.stream=s,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function X0(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[h]);return u?(d.then(l,u),Promise.resolve()):d},e.createAnswer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[h]);return u?(d.then(l,u),Promise.resolve()):d};let c=function(a,l,u){let h=r.apply(this,[a]);return u?(h.then(l,u),Promise.resolve()):h};e.setLocalDescription=c,c=function(a,l,u){let h=s.apply(this,[a]);return u?(h.then(l,u),Promise.resolve()):h},e.setRemoteDescription=c,c=function(a,l,u){let h=o.apply(this,[a]);return u?(h.then(l,u),Promise.resolve()):h},e.addIceCandidate=c}function q0(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(c2(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}.bind(e))}function c2(n){return n&&n.video!==void 0?Object.assign({},n,{video:w0(n.video)}):n}function Y0(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let s=[];for(let o=0;o<i.iceServers.length;o++){let c=i.iceServers[o];c.urls===void 0&&c.url?(pc("RTCIceServer.url","RTCIceServer.urls"),c=JSON.parse(JSON.stringify(c)),c.urls=c.url,delete c.url,s.push(c)):s.push(i.iceServers[o])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function $0(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Z0(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function J0(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Q0={};tu(Q0,{removeExtmapAllowMixed:()=>$f,shimAddIceCandidateNullOrEmpty:()=>Hl,shimConnectionState:()=>Yf,shimMaxMessageSize:()=>Vl,shimParameterlessSetLocalDescription:()=>Wl,shimRTCIceCandidate:()=>zl,shimRTCIceCandidateRelayProtocol:()=>qf,shimSendThrowTypeError:()=>Gl});var mc=Am(j0());function zl(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),s=mc.default.parseCandidate(i.candidate);for(let o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,zr(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function qf(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||zr(n,"icecandidate",e=>{if(e.candidate){let t=mc.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Vl(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(c){if(!c||!c.sdp)return!1;let a=mc.default.splitSections(c.sdp);return a.shift(),a.some(l=>{let u=mc.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(c){let a=c.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(a===null||a.length<2)return-1;let l=parseInt(a[1],10);return l!==l?-1:l},r=function(c){let a=65536;return e.browser==="firefox"&&(e.version<57?c===-1?a=16384:a=2147483637:e.version<60?a=e.version===57?65535:65536:a=2147483637),a},s=function(c,a){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=mc.default.matchPrefix(c.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&a!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:a}=this.getConfiguration();a==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let a=i(arguments[0]),l=r(a),u=s(arguments[0],a),h;l===0&&u===0?h=Number.POSITIVE_INFINITY:l===0||u===0?h=Math.max(l,u):h=Math.min(l,u);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return h}}),this._sctp=d}return o.apply(this,arguments)}}function Gl(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let o=r.send;r.send=function(){let a=arguments[0],l=a.length||a.size||a.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let s=i.apply(this,arguments);return t(s,this),s},zr(n,"datachannel",r=>(t(r.channel,r.target),r))}function Yf(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function $f(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function Hl(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Wl(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var $M=Am(j0());function l2({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Bl,i=r2(n),r={browserDetails:i,commonShim:Q0,extractVersion:dc,disableLog:n2,disableWarnings:i2,sdp:$M};switch(i.browser){case"chrome":if(!Vf||!zf||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=Vf,Hl(n,i),Wl(n,i),Bf(n,i),E0(n,i),zf(n,i),C0(n,i),I0(n,i),R0(n,i),P0(n,i),D0(n,i),zl(n,i),qf(n,i),Yf(n,i),Vl(n,i),Gl(n,i),$f(n,i);break;case"firefox":if(!Wf||!Hf||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=Wf,Hl(n,i),Wl(n,i),Gf(n,i),Hf(n,i),U0(n,i),L0(n,i),N0(n,i),k0(n,i),F0(n,i),O0(n,i),B0(n,i),z0(n,i),V0(n,i),G0(n,i),zl(n,i),Yf(n,i),Vl(n,i),Gl(n,i);break;case"safari":if(!Xf||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Xf,Hl(n,i),Wl(n,i),Y0(n,i),Z0(n,i),X0(n,i),H0(n,i),W0(n,i),$0(n,i),q0(n,i),J0(n,i),zl(n,i),qf(n,i),Vl(n,i),Gl(n,i),$f(n,i);break;default:t("Unsupported browser!");break}return r}var ZM=l2({window:typeof window>"u"?void 0:window}),em=ZM;function Oo(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var Jf=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),s=0,o=0;for(;o<i;){let c=Math.min(i,o+this.chunkedMTU),a=e.slice(o,c),l={__peerData:this._dataCount,n:s,data:a,total:r};t.push(l),o=c,s++}return this._dataCount++,t}}};function JM(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}var tm=em.default||em,Xl=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return tm.browserDetails.browser}getVersion(){return tm.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=tm.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},KM=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),h2=()=>Math.random().toString(36).slice(2),u2={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},nm=class extends Jf{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=u2,this.browser=Xl.getBrowser(),this.browserVersion=Xl.getVersion(),this.pack=M0,this.unpack=S0,this.supports=(function(){let t={browser:Xl.isBrowserSupported(),webRTC:Xl.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(u2),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!Xl.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=KM,this.randomToken=h2}},yi=new nm,jM="PeerJS: ";var im=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[jM,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},We=new im,hm={},QM=Object.prototype.hasOwnProperty,fi="~";function Yl(){}Object.create&&(Yl.prototype=Object.create(null),new Yl().__proto__||(fi=!1));function e4(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function f2(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new e4(t,i||n,r),o=fi?fi+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],s]:n._events[o].push(s):(n._events[o]=s,n._eventsCount++),n}function Zf(n,e){--n._eventsCount===0?n._events=new Yl:delete n._events[e]}function Kn(){this._events=new Yl,this._eventsCount=0}Kn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)QM.call(t,i)&&e.push(fi?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Kn.prototype.listeners=function(e){var t=fi?fi+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,o=new Array(s);r<s;r++)o[r]=i[r].fn;return o};Kn.prototype.listenerCount=function(e){var t=fi?fi+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Kn.prototype.emit=function(e,t,i,r,s,o){var c=fi?fi+e:e;if(!this._events[c])return!1;var a=this._events[c],l=arguments.length,u,h;if(a.fn){switch(a.once&&this.removeListener(e,a.fn,void 0,!0),l){case 1:return a.fn.call(a.context),!0;case 2:return a.fn.call(a.context,t),!0;case 3:return a.fn.call(a.context,t,i),!0;case 4:return a.fn.call(a.context,t,i,r),!0;case 5:return a.fn.call(a.context,t,i,r,s),!0;case 6:return a.fn.call(a.context,t,i,r,s,o),!0}for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];a.fn.apply(a.context,u)}else{var d=a.length,p;for(h=0;h<d;h++)switch(a[h].once&&this.removeListener(e,a[h].fn,void 0,!0),l){case 1:a[h].fn.call(a[h].context);break;case 2:a[h].fn.call(a[h].context,t);break;case 3:a[h].fn.call(a[h].context,t,i);break;case 4:a[h].fn.call(a[h].context,t,i,r);break;default:if(!u)for(p=1,u=new Array(l-1);p<l;p++)u[p-1]=arguments[p];a[h].fn.apply(a[h].context,u)}}return!0};Kn.prototype.on=function(e,t,i){return f2(this,e,t,i,!1)};Kn.prototype.once=function(e,t,i){return f2(this,e,t,i,!0)};Kn.prototype.removeListener=function(e,t,i,r){var s=fi?fi+e:e;if(!this._events[s])return this;if(!t)return Zf(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!i||o.context===i)&&Zf(this,s);else{for(var c=0,a=[],l=o.length;c<l;c++)(o[c].fn!==t||r&&!o[c].once||i&&o[c].context!==i)&&a.push(o[c]);a.length?this._events[s]=a.length===1?a[0]:a:Zf(this,s)}return this};Kn.prototype.removeAllListeners=function(e){var t;return e?(t=fi?fi+e:e,this._events[t]&&Zf(this,t)):(this._events=new Yl,this._eventsCount=0),this};Kn.prototype.off=Kn.prototype.removeListener;Kn.prototype.addListener=Kn.prototype.on;Kn.prefixed=fi;Kn.EventEmitter=Kn;hm=Kn;var Bo={};Oo(Bo,"ConnectionType",()=>qs);Oo(Bo,"PeerErrorType",()=>dn);Oo(Bo,"BaseConnectionErrorType",()=>rm);Oo(Bo,"DataConnectionErrorType",()=>fm);Oo(Bo,"SerializationType",()=>nd);Oo(Bo,"SocketEventType",()=>Xs);Oo(Bo,"ServerMessageType",()=>Jn);var qs=(function(n){return n.Data="data",n.Media="media",n})({}),dn=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),rm=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),fm=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),nd=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Xs=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),Jn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),d2="1.5.5",sm=class extends hm.EventEmitter{constructor(e,t,i,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let c=e?"wss://":"ws://";this._baseUrl=c+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+d2),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),We.log("Server message received:",s)}catch{We.log("Invalid server message",r.data);return}this.emit(Xs.Message,s)},this._socket.onclose=r=>{this._disconnected||(We.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Xs.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),We.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){We.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:Jn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Xs.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Kf=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===qs.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){We.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;We.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(We.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:Jn.Candidate,payload:{candidate:o.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":We.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(rm.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":We.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(rm.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":We.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},We.log("Listening for data channel"),e.ondatachannel=o=>{We.log("Received data channel");let c=o.channel;s.getConnection(t,i)._initializeDataChannel(c)},We.log("Listening for remote stream"),e.ontrack=o=>{We.log("Received remote stream");let c=o.streams[0],a=s.getConnection(t,i);if(a.type===qs.Media){let l=a;this._addStreamToMediaConnection(c,l)}}}cleanup(){We.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);We.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),We.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===qs.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:Jn.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(dn.WebRTC,r),We.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(dn.WebRTC,i),We.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();We.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),We.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:Jn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(dn.WebRTC,r),We.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(dn.WebRTC,i),We.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;We.log("Setting remote description",t);let s=this;try{await i.setRemoteDescription(t),We.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(dn.WebRTC,o),We.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){We.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),We.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(dn.WebRTC,t),We.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(We.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return We.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){We.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},jf=class extends hm.EventEmitter{emitError(e,t){We.error("Error:",t),this.emit("error",new om(`${e}`,t))}},om=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Qf=class extends jf{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},ed=class n extends Qf{static#e=this.ID_PREFIX="mc_";get type(){return qs.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+yi.randomToken(),this._negotiator=new Kf(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{We.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{We.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){We.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case Jn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case Jn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:We.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){We.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},am=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:o}=this._options,c=new URL(`${t}://${i}:${r}${s}${o}/${e}`);return c.searchParams.set("ts",`${Date.now()}${Math.random()}`),c.searchParams.set("version",d2),fetch(c.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){We.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==yi.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===yi.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw We.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},td=class n extends Qf{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return qs.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+h2(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Kf(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{We.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{We.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{We.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(fm.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Jn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Jn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:We.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},$l=class extends td{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>td.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return We.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},ql=class extends $l{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Jf,this.serialization=nd.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=S0(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=JM(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=M0(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);We.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},cm=class extends $l{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=nd.None}},lm=class extends $l{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=yi.chunkedMTU){this.emitError(fm.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=nd.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var um=class n extends jf{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:cm,json:lm,binary:ql,"binary-utf8":ql,default:ql},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:yi.CLOUD_HOST,port:yi.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:yi.randomToken(),config:yi.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==yi.CLOUD_HOST?this._options.secure=yi.isSecure():this._options.host==yi.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&We.setLogFunction(this._options.logFunction),We.logLevel=this._options.debug||0,this._api=new am(t),this._socket=this._createServerConnection(),!yi.supports.audioVideo&&!yi.supports.data){this._delayedAbort(dn.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!yi.validateId(i)){this._delayedAbort(dn.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(dn.ServerError,r))}_createServerConnection(){let e=new sm(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Xs.Message,t=>{this._handleMessage(t)}),e.on(Xs.Error,t=>{this._abort(dn.SocketError,t)}),e.on(Xs.Disconnected,()=>{this.disconnected||(this.emitError(dn.Network,"Lost connection to server."),this.disconnect())}),e.on(Xs.Close,()=>{this.disconnected||this._abort(dn.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case Jn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Jn.Error:this._abort(dn.ServerError,i.msg);break;case Jn.IdTaken:this._abort(dn.UnavailableID,`ID "${this.id}" is taken`);break;case Jn.InvalidKey:this._abort(dn.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Jn.Leave:We.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case Jn.Expire:this.emitError(dn.PeerUnavailable,`Could not connect to peer ${r}`);break;case Jn.Offer:{let s=i.connectionId,o=this.getConnection(r,s);if(o&&(o.close(),We.warn(`Offer received for existing Connection ID:${s}`)),i.type===qs.Media){let a=new ed(r,this,{connectionId:s,_payload:i,metadata:i.metadata});o=a,this._addConnection(r,o),this.emit("call",a)}else if(i.type===qs.Data){let a=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=a,this._addConnection(r,o),this.emit("connection",a)}else{We.warn(`Received malformed connection type:${i.type}`);return}let c=this._getMessages(s);for(let a of c)o.handleMessage(a);break}default:{if(!i){We.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=i.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):We.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){We.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(dn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){We.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(dn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){We.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new ed(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){We.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){We.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(We.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;We.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)We.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)We.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(dn.ServerError,t))}};var p2=um;var Tt=n=>document.getElementById(n),t4="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",id=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>t4[e%32]).join(""),g2=n=>typeof n=="string"?n.replace(/[^a-zA-Z0-9 _.-]/g,"").trim().slice(0,14):"",dm=n=>({name:g2(n?.name)||"Racer",model:Number.isInteger(n?.model)&&er[n.model]?n.model:0}),sd="x s y v vx vy yaw steer pitch roll air land charge boost hp hit shield shot ram dir beam dx dy kos done reboot reset bot cursor lives out nitro fury event flash round ammo target wreck launchV launchX slot ttl jam use used useT det ox oy os tx ty ts fogT fx fs mgLevel rocketT rx ry rs ex ey es exploded".split(" "),n4=sd.concat("cut"),pm=n=>n.royale?n4:sd,i4=sd.indexOf("done"),r4=sd.indexOf("out"),m2=n=>({type:"frame",spent:n.spent.slice(),t:n.t,royale:!!n.royale,nextCut:n.nextCut||0,lastCut:n.lastCut?[n.lastCut.i,n.lastCut.s,n.lastCut.t]:null,data:n.list.map(e=>pm(n).map(t=>Math.round((e[t]??0)*1e3)))}),s4=n=>Number.isFinite(n.t)&&Array.isArray(n.spent)&&n.spent.length<=yt.length&&n.spent.every(e=>Number.isInteger(e)&&yt[e]?.kind==="barrel")&&(!n.royale||Number.isInteger(n.nextCut)&&n.nextCut>=1e3&&n.nextCut<=12e3&&(n.lastCut===null||Array.isArray(n.lastCut)&&n.lastCut.length===3&&Number.isInteger(n.lastCut[0])&&n.lastCut[0]>=0&&n.lastCut[0]<10&&Number.isFinite(n.lastCut[1])&&Number.isFinite(n.lastCut[2])))&&Array.isArray(n.data)&&n.data.length>=2&&n.data.length<=10&&n.data.every(e=>Array.isArray(e)&&e.length===pm(n).length&&e.every(t=>Number.isSafeInteger(t)&&Math.abs(t)<1e9)),o4="Keep this tab open until everyone finishes.",a4={full:"All 10 seats are taken.",racing:"This race has already started.",left:"The host closed the room."},rd=class{constructor({show:e,launch:t,quit:i,model:r,series:s=()=>0,notice:o}){Object.assign(this,{show:e,launch:t,quit:i,model:r,series:s,notice:o}),globalThis.addEventListener?.("pagehide",()=>this.close())}open(e="",t=""){this.close(),this.show(`<h3><em></em>Multiplayer</h3>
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
      <p>Up to 10 drivers. The host picks the vehicle class in the garage. Each driver keeps their selected slot. Online rooms use PeerJS and a direct browser connection.</p>`),Tt("netInfo").textContent=e,e&&(Tt("netInfo").style.color="#ff9657"),Tt("driverName").value=this.name||"Driver "+id(3),Tt("roomKey").value=t,Tt("createRoom").onclick=()=>this.connect(!0,id(6)),Tt("joinForm").onsubmit=i=>{i.preventDefault();let r=Tt("roomKey").value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(r)){Tt("netInfo").textContent="Enter the six-character code from your host.",Tt("roomKey").focus();return}this.connect(!1,r)}}connect(e,t){this.name=g2(Tt("driverName").value)||"Driver "+id(3);let i=dm({name:this.name,model:this.model()});this.close();let r=this.session={host:e,code:t,me:i,series:gd(this.series()),royale:e,seed:e?crypto.getRandomValues(new Uint32Array(1))[0]:0,id:e?"host":id(16),key:"dustriot-v5-"+t,links:new Map,drivers:[i],index:0,created:performance.now(),frames:[],pedals:[],keys:new Array(10).fill(0),acc:0,sendIn:0,status:"Connecting online\u2026"},s=globalThis.location?.protocol==="https:"?location.origin+location.pathname+"#room="+t:"";if(this.show(`<h3><em></em>${e?"Race room":"Join race"}</h3>
      <div class="line" style="flex-wrap:wrap"><div id="code" style="user-select:all"></div>
       <div style="display:flex;gap:6px;font-size:13px"><button id="copy">Copy code</button>
       ${s?'<button id="copyInvite" style="padding:10px">Copy invite</button>':""}</div>
      </div>
      ${e?'<div class="tabs" role="group" aria-label="Race mode" style="margin-top:14px;gap:8px"><button type="button" id="roomRoyale">Battle royale</button><button type="button" id="roomRace">Standard race</button></div>':'<h4 id="roomMode"></h4>'}
      <p id="modeHelp"></p>
      <p id="netStatus" role="status">Looking for the host\u2026</p>
      <div id="drivers"></div>
      <p id="netHelp"></p>
      ${e?'<button id="launchRoom" class="big primary">Start race</button>':""}`),Tt("code")&&(Tt("code").textContent=t),s&&Tt("copyInvite")&&(Tt("copyInvite").onclick=async o=>{let c=o.currentTarget;try{await navigator.clipboard.writeText(s),c.textContent="Copied"}catch{if(r!==this.session||r.sim)return;let a=Tt("inviteUrl");a||(a=document.createElement("input"),a.id="inviteUrl",a.readOnly=!0,a.setAttribute("aria-label","Select and copy room link"),Tt("netStatus").before(a)),a.value=s,a.select(),c.textContent="Ctrl / \u2318 C"}}),Tt("copy").onclick=async o=>{let c=o.currentTarget;try{await navigator.clipboard.writeText(t),c.textContent="Copied"}catch{let a=document.createRange();a.selectNodeContents(Tt("code"));let l=getSelection();l.removeAllRanges(),l.addRange(a),c.textContent="Ctrl / \u2318 C"}},e){for(let o of["roomRace","roomRoyale"])Tt(o)&&(Tt(o).onclick=()=>{r.sim||r!==this.session||(r.royale=o==="roomRoyale",this.roster(r))});Tt("launchRoom").onclick=()=>{r.sim||r!==this.session||(this.roster(r,!0),this.begin(r))},this.roster(r)}r.timer=setInterval(()=>this.heartbeat(r),500);try{r.channel=new BroadcastChannel(r.key),r.channel.onmessage=({data:o})=>{if(r!==this.session||o?.to!==r.id||typeof o.from!="string")return;let c=o.from;e&&/^[A-Z2-9]{16}$/.test(c)&&o.body?.type==="hello"&&r.links.size<20&&!r.links.has(c)&&this.link(r,c,null);let a=r.links.get(c);a&&!a.conn&&this.receive(r,a,o.body)}}catch{}e?this.network(r):(r.channel&&this.link(r,"host",null),r.dial=setTimeout(()=>{!r.connected&&r===this.session&&this.network(r)},r.channel?650:0))}network(e){let t=()=>{e!==this.session||e.sim||(e.host?(e.status="Online unavailable. Only tabs in this browser can join.",!e.channel&&!e.links.size?this.open("Could not open a room. Try a different browser or network."):this.display(e)):e.connected||this.open("Room unreachable. Check the code and internet connection, then retry.",e.code))};try{let i=e.peer=new p2(e.host?e.key:void 0,{debug:0,secure:!0});i.on("error",r=>{if(e===this.session){if(e.host&&r.type==="unavailable-id"&&!e.sim)return this.open("That code is taken. Please create a new room.");(!e.host||!i.open)&&t()}}),i.on("disconnected",t),i.on("connection",r=>{if(e!==this.session||!e.host||e.links.size>=20){r.close();return}this.link(e,r.connectionId,r)}),i.on("open",()=>{if(e===this.session){if(e.host)e.status="Online room \u2022 Share the code with friends.",this.display(e);else if(!e.connected)try{let r=i.connect(e.key,{serialization:"json",reliable:!0});r?this.link(e,"host",r):t()}catch{t()}}})}catch{t()}}link(e,t,i){let r={id:t,conn:i,last:performance.now(),send:o=>{if(i){if(!i.open||o.type==="frame"&&i.dataChannel?.bufferedAmount>24e3)return;try{i.send(o)}catch{}}else e.channel.postMessage({from:e.id,to:t,body:o})}};e.links.set(t,r);let s=()=>{e.host||r.send({type:"hello",driver:e.me})};i?(i.on("open",s),i.on("data",o=>this.receive(e,r,o)),i.on("close",()=>this.drop(e,r)),i.on("error",()=>this.drop(e,r))):s()}receive(e,t,i){if(!(!i||e!==this.session||e.links.get(t.id)!==t)){if(t.last=performance.now(),i.type==="bye")return this.drop(e,t,a4[i.reason]);if(e.host){if(i.type==="hello"&&!t.driver){if(e.sim||e.drivers.length>=10){t.send({type:"bye",reason:e.sim?"racing":"full"}),this.drop(e,t);return}t.driver=dm(i.driver),this.roster(e)}else if(e.sim&&t.driver&&i.type==="keys"&&Number.isInteger(i.mask)){e.keys[t.index]=i.mask&2047;let r=i.analog;e.pedals[t.index]=r&&[r.steer,r.gas,r.brake].every(Number.isFinite)?{steer:De(r.steer,-1,1),gas:De(r.gas,0,1),brake:De(r.brake,0,1)}:null,t.inputAt=t.last}}else if(i.type==="room"&&(!e.sim||i.go&&i.rematch)&&Array.isArray(i.drivers)&&i.drivers.length<=10&&Number.isInteger(i.index)&&i.index>0&&i.index<i.drivers.length){if(i.royale===!0&&(!Number.isInteger(i.seed)||i.seed<0||i.seed>4294967295))return;e.royale=i.royale===!0,e.series=gd(i.series),e.seed=i.seed>>>0,e.connected=!0,e.drivers=i.drivers.map(dm),e.index=i.index,e.status=t.conn?"Connected online":"Connected in this browser",i.go?this.begin(e):this.display(e)}else if(!e.host&&e.sim&&i.type==="frame"&&!!i.royale===e.royale&&s4(i)&&i.data.length===e.sim.list.length){let r=e.frames.at(-1);(!r||i.t>r.t)&&(e.frames.push(i),e.frames.length>12&&e.frames.shift())}}}roster(e,t=!1){let i=[...e.links.values()].filter(r=>r.driver);e.drivers=[e.me,...i.map(r=>r.driver)],i.forEach((r,s)=>{r.index=s+1,r.send({type:"room",series:e.series,drivers:e.drivers,index:r.index,go:t,rematch:t&&!!e.sim,royale:e.royale,seed:e.seed})}),t||this.display(e)}display(e){if(e.sim||e!==this.session||!Tt("drivers"))return;if(Tt("netStatus").textContent=e.status,e.host)for(let i of["roomRace","roomRoyale"]){let r=e.royale===(i==="roomRoyale"),s=Tt(i);s.setAttribute("aria-pressed",String(r)),s.style.borderColor=r?"#ff8c42":"",s.style.color=r?"#ffae68":"",s.style.background=r?"#4d2b1c":""}else Tt("roomMode").textContent=e.connected?e.royale?"Battle royale":"Standard race":"";let t=10-e.drivers.length;Tt("modeHelp").textContent=!e.host&&!e.connected?"":e.royale?"One life. Last place is eliminated each time the leader clears a kilometre. "+(t?t+" AI rival"+(t===1?"":"s")+" fill"+(t===1?"s":"")+" the grid.":"All ten seats are filled."):"Three lives. Race your friends to the 12 km finish.",Tt("drivers").innerHTML=`<h4>${Zo[e.series]} \u2022 ${e.drivers.length} / 10</h4>`+e.drivers.map((i,r)=>`<div class="line"><span>${i.name} <small>${r===e.index?"YOU":r===0?"HOST":""}</small></span><span style="color:color-mix(in srgb,#${tr[e.series][i.model].color.toString(16).padStart(6,"0")} 57%,white)">${tr[e.series][i.model].name}</span></div>`).join(""),Tt("netHelp").textContent=e.host?o4:"Waiting for the host to start the race.",e.host&&(Tt("launchRoom").disabled=e.drivers.length<2,Tt("launchRoom").style.opacity=e.drivers.length<2?.62:1,Tt("launchRoom").textContent=e.drivers.length<2?"Waiting for drivers":e.royale?"Start battle royale":"Start race")}canReplay(){let e=this.session;return!!(e?.host&&e.sim&&[...e.links.values()].some(t=>t.driver)&&e.sim.list.every(t=>t.bot||t.done||t.out))}replay(){if(!this.canReplay())return;let e=this.session;e.seed=crypto.getRandomValues(new Uint32Array(1))[0],this.roster(e,!0),this.begin(e)}begin(e){e.acc=e.sendIn=0,e.lastMask=-1,e.frames=[],e.keys.fill(0),e.pedals=[],e.royale?e.sim=Pc(e.drivers[0].model,e.drivers,e.seed):e.sim=Qo(e.drivers),e.sim.series=e.series,e.lastTick=performance.now(),e.host||e.frames.push(m2(e.sim)),this.launch(e.sim,e.index)}heartbeat(e){if(e!==this.session)return;let t=performance.now();if(!e.host&&!e.connected&&t-e.created>13e3)return this.open("The host did not answer. Check the room code or try a different network.",e.code);e.host&&!e.sim&&e.status.startsWith("Connecting")&&t-e.created>9e3&&(e.status="Still trying to connect online. Other tabs can join here.",this.display(e));for(let i of e.links.values()){if(t-i.last>14e3||e.host&&!i.driver&&t-i.last>6e3){this.drop(e,i);continue}e.host&&i.driver&&t-i.inputAt>1e3&&(e.keys[i.index]=0,e.pedals[i.index]=null),(e.host?i.driver:e.connected)&&i.send({type:"ping"})}if(e.host&&e.sim&&t-e.lastTick>270){let i=Math.min((t-e.lastTick)/1e3,1);e.lastTick=t,this.advance(e,0,i)}}tick(e,t,i,r=null){let s=this.session;if(!s||s.sim!==e)return;if(s.lastTick=performance.now(),s.host){this.advance(s,t,i,r);return}(t!==s.lastMask||s.lastTick-s.sent>(r||s.hadAnalog?32:160))&&(s.hadAnalog=!!r,s.links.get("host")?.send({type:"keys",mask:t,analog:r}),s.lastMask=t,s.sent=s.lastTick);let o=s.frames,c=o.at(-1),a=c.t-e.t;for(e.t=De(e.t+i*De(1+(a-.067)*3,.84,1.2),o[0].t,c.t);o.length>2&&o[1].t<=e.t;)o.shift();let l=o[0],u=o[1]||l,h=u===l?1:De((e.t-l.t)/(u.t-l.t),0,1),d=h<.5?l:u;if(e.spent=d.spent,e.royale){e.nextCut=d.nextCut;let p=d.lastCut;e.lastCut=p?{i:p[0],name:e.list[p[0]].name,s:p[1],t:p[2]}:null}e.list.forEach((p,g)=>{let y=l.data[g],x=u.data[g],f=d.data[g][i4]||d.data[g][r4];pm(e).forEach((S,T)=>{let m=T<10&&!f?y[T]+(x[T]-y[T])*h:d.data[g][T];p[S]=S==="bot"||S==="cut"?!!m:m*.001})}),e.royale&&e.list[0].field&&(e.list[0].field.alive=e.list.reduce((p,g)=>p+ +!g.out,0))}advance(e,t,i,r=null){for(e.pedals[0]=r,e.keys[0]=t,e.acc+=Math.min(i,1);e.acc>=1/120;)uu(e.sim,e.keys,1/120,e.pedals),e.acc-=1/120;if(e.sendIn-=i,e.sendIn<=0){e.sendIn=Math.max(0,e.sendIn+.04);let s=m2(e.sim);for(let o of e.links.values())o.driver&&o.send(s)}}drop(e,t,i){e!==this.session||e.links.get(t.id)!==t||(e.links.delete(t.id),t.conn&&setTimeout(()=>t.conn.close(),160),e.host?t.driver&&(e.sim?(e.sim.list[t.index].bot=!0,this.notice(t.driver.name+" left. Autopilot engaged.")):this.roster(e)):e.sim?!e.sim.list[e.index].done&&!e.sim.list[e.index].out?this.quit(i||"Connection to host lost."):this.close():this.open(i||"Could not reach the host. Check the code and try again.",e.code))}close(){let e=this.session;if(e){this.session=null,clearInterval(e.timer),clearTimeout(e.dial);for(let t of e.links.values())t.send({type:"bye",reason:"left"});e.channel?.close(),e.peer&&setTimeout(()=>e.peer.destroy(),160)}}};var mm=n=>({twin:"Twin MG",heavy:"Heavy MG",rocket:"Rocket launcher"})[nn(n)],ke=n=>document.getElementById(n),et=(n,e)=>ke(n).onclick=e,c4={crown:'<path d="M3 6l5 5 4-8 4 8 5-5-2 11H5zM6 21h12"/>',pad:'<path d="M8 6h8q4 0 5 5l1 6c0 3-3 4-5 1l-2-3H9l-2 3c-2 3-5 2-5-1l1-6q1-5 5-5Z"/><path d="M6 10h4M8 8v4m7-1h.1m2.9-2h.1"/>',screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8m-4-3v3M6 9V8h2m8 6h2v-2"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',sand:'<path d="m1 18 8-12 5 7 3-4 6 9H1zm5-7 3 1 2-2"/>',music:'<path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="6" cy="17.5" rx="3.2" ry="2.7"/><ellipse cx="18" cy="14.5" rx="3.2" ry="2.7"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2c0-6 14-6 14 0v2M16 5c4 0 4 6 0 6m2 3c3 0 4 2 4 5"/>',flag:'<path d="M4 22V3c6-4 11 4 17 0v12c-6 4-11-4-17 0"/><path stroke="none" fill="currentColor" d="M4 3h5v4H4zm5 4h4v4H9zm4-3h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4zm-9-1h5v4H4z"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>'},ym=n=>'<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+c4[n]+"</svg>";document.querySelectorAll("[data-i]").forEach(n=>n.innerHTML=ym(n.dataset.i));async function l4(){let n=ke("title").getContext("2d");await document.fonts.load("400 400px Title"),n.clearRect(0,0,850,850);for(let i=0;i<2;i++){n.save(),n.font="400 425px Title, Impact, sans-serif";let r=i?"RIOT":"DUST",s=n.measureText(r),o=s.width,c=365/(s.actualBoundingBoxAscent||365);n.translate(i?17:53,i?785:396),n.transform((i?694:733)/o,0,-.145*c,c,0,0),n.fillStyle=i?"#ff6219":"#fff1cf",n.fillText(r,0,0),n.restore()}n.globalCompositeOperation="destination-out";let e=11,t=()=>(e=e*16807%2147483647)/2147483647;for(let i=0;i<21e3;i++){let r=t()*850,s=t()*850,o=t()**6*3+.18;n.fillStyle="rgba(0,0,0,"+(.25+t()*.75)+")",n.fillRect(r,s,o*(t()*2+1),o),i%270===0&&(n.beginPath(),n.moveTo(r,s),n.lineTo(r-t()*95,s+t()*8),n.lineTo(r+20,s+t()*3),n.fill())}n.globalCompositeOperation="source-over"}l4();var pn=0,bi=new Of,In=!1,jn=null,Ne=null,yr=0,ds=0,Zl=0,Sr=!1,Ho=!1,Zi=0,ln=!1,_i=!1,ad=0,_m=null,x2,_n=ke("pop"),bn=new Audio,od=["chase-a.mp3","chase-b.mp3"],xc=["Chase Riffs  /  A","Chase Riffs  /  B"],Sn=0,gm=.49,_r=!1,Dn=n=>{clearTimeout(x2),ke("toast").textContent=n,ke("toast").hidden=!1,x2=setTimeout(()=>ke("toast").hidden=!0,2500)};function Zs(){!In&&Sn>=0&&bn.play().catch(n=>{n.name!=="AbortError"&&Dn("Audio paused. Open Soundtrack to play.")})}function fs(n){bn.pause(),Sn=n,n>=0&&(bn.src=od[n],bn.currentTime=0),ke("music").title=n<0?"Music off":xc[n]}bn.volume=gm;bn.preload="metadata";fs(0);bn.onended=()=>{Sn<0||(fs(Sn===2?2:1-Sn),!_i&&(!Sr||ke("preview"))&&Zs(),zo())};bn.onerror=()=>{Sn===2?(fs(0),zo(),Dn("Cannot play this file. Try an MP3 or WAV.")):Dn("Track unavailable. Press B to switch.")};function vc(){ke("sound").innerHTML="<i>"+ym(In?"mute":"volume")+"</i>",ke("sound").title=In?"Unmute":"Mute",bn.muted=In,bi.setMuted(In),!In&&Ne&&!Sr&&Zs()}vc();et("sound",()=>{In=!In,vc()});var y2=tr.map((n,e)=>n.map((t,i)=>zm(xd(e,i),Jo[e][i]))),Vn=1;try{let n=localStorage.getItem("dr-class");n!==null&&/^[0-3]$/.test(n)&&(Vn=Number(n))}catch{}var Qn=tr[Vn],yc=y2[Vn],Wo=n=>xd(Vn,n),xm=n=>n%1e3?(n/1e3).toFixed(2):String(n/1e3);function jl(){let n=yc[pn],e=Math.min(100,n.meters/120);Hr(`<h3><em></em>Suspension</h3><div class="line">${Qn[pn].name}<span>${xm(n.meters)} km raced</span></div>
 <div class="travel"><b><i style="width:${e}%"></i></b></div>
 <div class="finish"><h4>Shock color</h4><span id="coat" aria-live="polite">${Cc[n.paint]}</span></div>
 <div class="swatches" role="group" aria-label="Shock color">${Cc.map((t,i)=>`<button id="coat${i}" aria-label="${t}" title="${t}" style="--paint:#${Ki[i].toString(16).padStart(6,"0")}" aria-pressed="${i===n.paint}"></button>`).join("")}</div>
 ${ni.map((t,i)=>`<div class="shock"><div><h4>${t.name}</h4><small>${i?t.absorb*100+"% less landing damage \xB7 "+t.loss*100+"% less deep sand drag":"Standard travel and damping"}</small></div>
 <button id="try${i}" title="Preview in Sand Test">Test</button>
 <button id="fit${i}" aria-pressed="${i===n.fitted}" ${i>n.unlocked?"disabled":""}>${i>n.unlocked?"At "+xm(t.meters)+" km":i===n.fitted?"Fitted":"Fit"}</button></div>`).join("")}
 <p>Test any kit. Finish a race or get knocked out to unlock and fit upgrades. Online play uses stock shocks and keeps your color on this device.</p>
 <button class="big primary" id="doneKit">Garage</button>`),Cc.forEach((t,i)=>et("coat"+i,()=>{n.finish(i),ke("coat").textContent=t,Cc.forEach((r,s)=>ke("coat"+s).setAttribute("aria-pressed",String(s===i)))})),ni.forEach((t,i)=>{et("try"+i,()=>{Xo(!0,i),Ne.trial=!0}),et("fit"+i,()=>{n.fit(i)&&(Mr(pn),jl())})}),et("doneKit",Yo)}et("tune",jl);var _2="dr-royale-v1",b2;try{b2=JSON.parse(localStorage.getItem(_2))}catch{}var bm=tr.flat().map((n,e)=>{let t=b2?.[e];return{wins:Number.isSafeInteger(t?.wins)&&t.wins>0?t.wins:0,best:Number.isInteger(t?.best)&&t.best>=1&&t.best<=10?t.best:11}}),Ys=bm.slice(Wo(0),Wo(0)+5);function u4(n,e,t){let i=Ys[n];i.best=Math.min(i.best,e),t&&i.wins++;try{localStorage.setItem(_2,JSON.stringify(bm))}catch{}Mr(n)}function Mr(n){pn=(n+5)%5,document.querySelectorAll(".pick").forEach((t,i)=>{t.classList.toggle("active",i===pn),t.setAttribute("aria-pressed",i===pn),t.querySelector(".trophy").hidden=!Ys[i].wins});let e=Qn[pn];ke("tune").innerHTML="Suspension<strong> \xB7 "+ni[yc[pn].fitted].name+"</strong>",ke("stats").innerHTML=["Speed","Grip","Armor"].map((t,i)=>'<div class="measure">'+t+'<div class="bars">'+Array.from({length:7},(r,s)=>'<b class="'+(s<[Math.round((e.top-46)*.37),Math.round(e.grip*.87),Math.round(e.mass*4.4)][i]?"on":"")+'"></b>').join("")+"</div></div>").join("")}var Sm=[.86,25.75,50.4,75.3,99.35];Qn.forEach((n,e)=>{let t=document.createElement("button");t.className="pick",t.title=mm(e)+" \u2022 "+n.role+" \u2022 "+Math.round(n.top*2.23694)+" MPH",t.style.setProperty("--pos",Sm[e]+"%"),t.innerHTML='<i class="pic"></i><i class="trophy" hidden title="Solo Battle Royale winner">'+ym("crown")+"</i><span>"+n.name+'</span><small class="mount">'+mm(e)+"</small>",t.onclick=()=>e===pn?Jl(e):Mr(e),ke("cars").append(t)});function Mc(n,e=!0){if(Vn=n,Qn=tr[Vn],yc=y2[Vn],Ys=bm.slice(Wo(0),Wo(0)+5),e)try{localStorage.setItem("dr-class",String(n))}catch{}document.body.setAttribute("data-series",n),Zo.forEach((t,i)=>ke("class"+i).setAttribute("aria-pressed",String(i===n))),document.querySelectorAll(".pick").forEach((t,i)=>{t.querySelector("span").textContent=Qn[i].name,t.title=Qn[i].role+" \u2022 "+Math.round(Qn[i].top*2.23694)+" MPH",t.style.setProperty("--pos",n?i*25+"%":Sm[i]+"%")}),Mr(pn)}Zo.forEach((n,e)=>et("class"+e,()=>Mc(e)));Mc(Vn,!1);var Yo=()=>{let n=_m;Tc(),n?.()};function Tc(){_m=null,_n.open&&_n.close(),ke("content").replaceChildren()}function Hr(n,e){ke("content").innerHTML=n,_m=e,ds=0,_n.open||_n.showModal()}ke("close").onclick=n=>{n.preventDefault(),Yo()};_n.oncancel=n=>{n.preventDefault(),Ke.pending?Ke.pending=null:Yo()};_n.onclick=n=>{if(n.target===_n){let e=_n.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&Yo()}};function Jl(n){n=(n+5)%5;let e=Qn[n],t=Md(Wo(n));Hr("<h3><em></em>"+e.name+'</h3><div id="detail"><i class="pic" style="--pos:'+(Vn?25*n:Sm[n])+'%"></i></div><h4>'+Om[Vn][n]+'</h4><div class="line">'+e.role+" \xB7 "+mm(n)+"<span>"+Math.round(e.top*2.23694)+" MPH</span></div>"+(Ys[n].best<=10?'<div class="line">Solo royale \xB7 Best #'+Ys[n].best+"<span>"+Ys[n].wins+" wins</span></div>":"")+(t?'<div class="line">Solo best \xB7 12 km<span>'+Hs(t)+"</span></div>":"")+'<div class="browse"><button id="prev" aria-label="Previous buggy">\u2039</button><button id="take" class="primary">Select '+e.name+'</button><button id="next" aria-label="Next buggy">\u203A</button></div><button class="big" id="look">View in 3D</button>'),et("look",()=>{Mr(n),Xo(!0),jn.quality?Tm(!0):Dn("3D inspection needs WebGL 2 \xB7 Showing Sand Test")}),et("prev",()=>Jl(n-1)),et("next",()=>Jl(n+1)),et("take",()=>{Mr(n),Tc()})}et("inspect",()=>Jl(pn));var Ke=new su,br=Um(ke,Ke,bi,Dn);function Mm(){Ne?.service&&!ln&&!_i&&!Sr&&!_n.open&&!It&&br.call(Ne)}et("call42",Mm);var Vr=!1,gc=!1;try{Vr=localStorage.getItem("dr-4k")==="on"}catch{}function h4(){Hr(`<h3><em></em>Graphics</h3><p>Choose a render target for your next run. The display and GPU determine detail and frame rate.</p>
 <button class="big" id="auto" aria-pressed="${!Vr}">Auto \xB7 Adaptive</button>
 <button class="big" id="ultra" aria-pressed="${Vr}">Ultra \xB7 4K</button>
 <p>Auto adjusts resolution as you drive. Both modes use the high-detail player buggy in 3D. Ultra targets up to 3840 \xD7 2160 with sharper shadows. Use full screen on a 4K display for native detail. If driving feels slow, switch back to Auto.</p>`);for(let n of["auto","ultra"])et(n,()=>{Vr=n==="ultra";try{localStorage.setItem("dr-4k",Vr?"on":"off")}catch{}ke("graphics").setAttribute("aria-pressed",Vr),Yo()})}ke("graphics").setAttribute("aria-pressed",Vr);et("graphics",h4);var $s=n=>Math.round(n*100)+"%";function S2(){let n=ke("padStatus");if(!n)return;let e=Ke.g?Ke.g.id+(Ke.g.mapping==="standard"?"  \u2022  Standard":"  \u2022  Check mappings"):Ke.unsupported?"Gamepad access unavailable. Open the HTTPS game in a desktop browser.":"Press a controller button with this window active.";n.textContent!==e&&(n.textContent=e),n.classList.toggle("live",!!Ke.g);let t=Ke.state;for(let i of["gas","brake","steer"]){let r=t[i]||0;ke("meter-"+i).style.width=$s(Math.abs(r)*(i==="steer"?.5:1)),i==="steer"&&(ke("meter-steer").style.left=$s(.5+Math.min(0,r)*.5)),ke("read-"+i).textContent=$s(r)}for(let[i]of ys){let r=ke("map-"+i),s=Ke.pending?.key===i;r.disabled=!Ke.g,r.classList.toggle("lit",(t[i]||0)>.12);let o=s?"Move input\u2026":Ke.name(i);r.textContent!==o&&(r.textContent=o)}ke("mapHint").textContent=Ke.pending?"Press the new button or move the stick or trigger fully. Esc cancels.":"Click a mapping to change it. Face buttons use physical positions. Choose Test inputs to try every button without leaving this screen."}function Go(n,e="controls"){gc=!1;let t=`<div class="padRow"><div id="padStatus"></div><button id="tester">Test inputs</button></div>
 <div id="readings">${[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([r,s])=>"<div>"+s+' <b id="read-'+r+'"></b><div class="gauge"><i id="meter-'+r+'"></i></div></div>').join("")}</div>
 <p id="mapHint"></p><div class="grid-map">${ys.map(([r,s,o])=>"<div><span>"+s+"</span><kbd>"+o+'</kbd><button id="map-'+r+'"></button></div>').join("")}</div>
 <div class="tune"><label>Dead zone <b id="dz">${$s(Ke.dead)}</b><input type="range" id="dead" min="0" max=".35" step=".01" value="${Ke.dead}"></label>
 <label>Steering <b id="sg">${$s(Ke.gain)}</b><input type="range" id="gain" min=".5" max="1.6" step=".05" value="${Ke.gain}"></label><button id="defaultPad">Reset pad</button></div>
 <h4>Race with 42 \xB7 Atlas</h4>
 <p>Press Y or click the left stick in the garage for the Atlas battle. After GO, press G, click the right stick or tap Deploy 42. Keep driving and firing while he repairs. Use the same control to recall him. A full run restores up to 36 armor. He recharges for 15 seconds, or 5 if recalled before the first hit. On a phone the Atlas accelerates automatically. Hold Brake to slow down.</p>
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
 <h4>Combat</h4><p>Hold Space or the left face button to fire your starting weapon. Twin MG fires fastest. Heavy MG hits harder from the hood. Rockets deal splash damage and reload in 3.2 seconds. Collect orange Fury twice to go from MG 1 to faster MG 2 and then unlimited MG 3 for eight seconds. You keep MG 2 after the boost. More Fury reactivates MG 3. Launchers reload in 2.2 seconds during Fury. Fury also powers up rams for eight seconds. Aim down the road at a rival or a red fuel drum. Each MG belt holds 36 rounds and reloads automatically. Keep clear of exploding drums. Ram alongside with Q or E. A wreck throws the driver clear when armor runs out. You can fire during Sand Test too.</p>`;if(Hr('<div id="guide"><h3><em></em>How to play</h3><div class="tabs"><button id="driveTab" aria-pressed="'+(e==="controls")+'">Controls</button><button id="surviveTab" aria-pressed="'+(e==="race")+'">Survival rules</button></div>'+(e==="controls"?t:i)+"</div>",()=>{Ke.pending=null,n?.()}),_n.scrollTop=0,et("driveTab",()=>Go(n)),et("surviveTab",()=>{Ke.pending=null,Go(n,"race")}),e==="controls"){for(let[r]of ys)et("map-"+r,()=>Ke.bind(r));for(let[r,s]of[["dead","dz"],["gain","sg"]])ke(r).oninput=o=>{Ke[r]=Number(o.target.value),ke(s).textContent=$s(Ke[r]),Ke.g&&Ke.save()};et("tester",()=>{gc=!gc,Ke.pending=null,ke("tester").textContent=gc?"End test":"Test inputs",ke("tester").setAttribute("aria-pressed",gc)}),et("defaultPad",()=>{Ke.defaults(),Go(n)}),S2()}}et("controls",()=>Go());function zo(){if(ke("preview")){for(let[n,e]of["a","b","custom"].entries()){let t=ke(e);t.hidden=!xc[n],t.textContent=(Sn===n?"\u25B6  ":"")+(xc[n]||"")+["     \xB7   2:36","     \xB7   2:18",""][n],t.setAttribute("aria-pressed",Sn===n)}ke("muteAll").textContent=In?"Unmute game":"Mute game",ke("off").setAttribute("aria-pressed",Sn<0),ke("preview").textContent=bn.paused?"Play":"Pause"}}function M2(n){Hr('<h3><em></em>Soundtrack</h3><p>Pick a take to listen. Both play in rotation during a race. Press B to switch.</p><button class="big" id="a"></button><button class="big" id="b"></button><button class="big" id="custom" hidden></button><input type="file" id="file" accept="audio/*" hidden><div class="line mix"><button id="preview">Play</button><button id="off">Music off</button><button id="load">Load audio</button></div><p>Optional local audio loops on this device for the session.</p><label>Music level<input type="range" min="0" max="1" step=".01" id="level" value="'+gm+'"></label><button class="big" id="muteAll"></button>',()=>{ln||bn.pause(),n?.()});function e(t){In=!1,t!==Sn&&fs(t),vc(),Zs(),zo()}et("a",()=>e(0)),et("b",()=>e(1)),et("custom",()=>e(2)),et("load",()=>ke("file").click()),ke("file").onchange=()=>{let t=ke("file").files[0];t&&(od[2]&&URL.revokeObjectURL(od[2]),od[2]=URL.createObjectURL(t),xc[2]=t.name.slice(0,24),fs(2),e(2))},et("preview",()=>{bn.paused?e(Sn<0?0:Sn):bn.pause(),zo()}),et("off",()=>{fs(-1),zo()}),ke("level").oninput=t=>bn.volume=gm=Number(t.target.value),et("muteAll",()=>{In=!In,vc(),zo()}),zo()}et("music",()=>M2());et("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Dn("Use your browser\u2019s full-screen shortcut.")}});var Gr=new rd({show:n=>Hr(n,()=>Gr.close()),launch:(n,e)=>hd(n,e,!0),quit:n=>{bc(),n&&Dn(n)},model:()=>pn,series:()=>Vn,notice:Dn});et("friends",()=>{bi.resume(),bi.stop(),Gr.open()});var It=null,Vo=null;function Tm(n=!1){if(!(ln||!Ne||_i||It)){if(!jn.quality){Dn("Photo mode requires WebGL 2");return}br.hide(),Tc(),Sr=!0,bi.stop(),bn.pause(),ds=0,n&&Object.assign(Ne.list[0],{s:83,y:Pe(0,83),v:0}),It={angle:n?2.26:1.02,elev:n?.086:.18,dist:7.55*De(1.45*innerHeight/innerWidth,1,2.1),studio:n},ke("viewport").classList.add("orbit"),ke("hud").hidden=ke("pause").hidden=!0,ke("subject").textContent=Qn[Ne.list[yr].model].name,ke("exitPhoto").textContent=n?"Garage":"Resume",ke("photo").hidden=!1}}function ud(){if(!It)return;let n=It.studio;Vo=It=null,ke("viewport").classList.remove("orbit"),ke("photo").hidden=!0,ke("hud").hidden=ke("pause").hidden=_r,n?bc():ld()}et("exitPhoto",ud);var _c=ke("viewport");_c.addEventListener("pointerdown",n=>{It&&(Vo=[n.clientX,n.clientY],_c.setPointerCapture(n.pointerId))});_c.addEventListener("lostpointercapture",()=>Vo=null);_c.addEventListener("pointermove",n=>{!It||!Vo||(It.angle-=(n.clientX-Vo[0])*.008,It.elev=De(It.elev+(n.clientY-Vo[1])*.006,-.54,1.4),Vo=[n.clientX,n.clientY])});_c.addEventListener("wheel",n=>{It&&(n.preventDefault(),It.dist=De(It.dist*Math.exp(n.deltaY*(n.deltaMode?.05:.001)),3.35,20))},{passive:!1});et("shot",()=>{if(!It)return;let n="Dust-Riot-"+Qn[Ne.list[yr].model].name;jn.draw(Ne,Ne.list[yr],0,Zi,{...It,capture:!0});let e=_c.querySelector("canvas"),t=e.width+" \xD7 "+e.height;e.toBlob(i=>{if(!i){Dn("Image unavailable");return}let r=document.createElement("a");r.href=URL.createObjectURL(i),r.download=n+".jpg",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4),Dn("Photo \xB7 "+t)},"image/jpeg",.97)});function bc(){br.hide(),Tc(),Ne=null,bi.stop(),bn.pause(),ds=0,ln=!1,Gr.close(),ke("play").hidden=!0,ke("garage").hidden=!1}function hd(n,e=0,t=!1,i=null){br.hide(),Tc(),document.activeElement?.blur(),Ne=n,yr=e,ln=t,ds=0,Sr=_i=Ho=!1,Zi=n.test?2:0,Zl=0,t&&Mc(n.series??0,!1),Ne.series=Vn;let r=Ne.list[yr];if(r.suspension=t?0:i??yc[r.model].fitted,r.shockColor=Ki[yc[r.model].paint],Ne.startAt=r.s,_r=ke("hud").hidden=ke("pause").hidden=!1,ke("garage").hidden=!0,ke("play").hidden=!1,!jn){try{jn=Yx(ke("viewport"))}catch{}jn||(jn=jx(ke("viewport")))}!t&&!Ne.test&&!Ne.royale&&(Ne.splits=$m(Wo(Ne.list[yr].model))),jn.reset(Ne,yr,Vr),Vr&&!jn.quality&&Dn("4K unavailable \xB7 Basic graphics active"),bi.resume(),bn.currentTime=0,Zs(),ad=performance.now()}function Xo(n=!1,e=null){hd(Qo([{name:"You",model:pn}],n),0,!1,e)}function Sc(){hd(Pc(pn))}function T2(){Mc(3,!1),Mr(2);let n=Pc(2);Pm(n),hd(n)}function fd(){let n=br.coarse(),e=n?"Auto gas \xB7 Hold Brake to slow down":Ke.g?"R2 gas \xB7 Left stick to steer":"W gas \xB7 A / D to steer",t=n?"Tap Deploy 42":Ke.g?"Click "+Ke.name("crew"):"G / Right stick click";Hr(`<div id="brief42"><h3><small>ATLAS 09 &nbsp; / &nbsp; BATTLE ROYALE</small><em></em>Race with 42</h3></div>
 <p>Nine rivals. One life. You start with 64 armor and a roof launcher. Last place drops out every kilometer.</p>
 <div class="line">Drive<span>${e}</span></div>
 <div class="line">Fire rocket<span>${n?"Hold Fire":Ke.g?Ke.name("fire")+" button":"Space / Left face"}</span></div>
 <div class="line">Deploy / recall<span id="crewHint"></span></div>
 <p>Call 42 after GO. Keep driving while he hammers back up to 36 armor. Incoming fire still hurts.</p>
 <button class="big primary" id="start42">Start race</button>`),ke("crewHint").textContent=t,et("start42",T2),ke("start42").focus()}et("ride42",fd);function cd(){(Sn===0||Sn===1)&&fs(1-Sn),Ne.service?T2():Ne.royale?Sc():Xo()}et("royale",Sc);et("go",()=>Xo());et("test",()=>Xo(!0));function ld(){Tc(),Sr=!1,ds=0,ad=performance.now(),bi.resume(),Zs()}function qo(){if(!(!Ne||_i)){if(It){ud();return}if(Ne.test){let n=Ne.trial;bc(),n&&jl();return}Sr=!ln,Sr&&(br.hide(),bi.stop(),bn.pause()),Hr("<h3><em></em>"+(ln?"Race menu":"Paused")+"</h3>"+(ln?"<p>The race continues while this menu is open.</p>":"")+'<button class="big primary" id="resume">Resume</button><button class="big" id="mix">Soundtrack</button><button class="big" id="help">Controls</button>'+(ln||!jn.quality?"":'<button class="big" id="freeze">Photo mode \xB7 P</button>')+(ln?"":'<button class="big" id="restart">Restart race</button>')+'<button class="big" id="quit">Leave race</button>',ld),ke("freeze")&&et("freeze",()=>Tm()),et("resume",ld),et("mix",()=>M2(qo)),et("help",()=>Go(qo)),et("quit",bc),ln||et("restart",cd)}}et("pause",qo);function f4(n){br.hide(),_i=!0,bi.stop(),bn.pause();let e="dust-riot-survival-time"+(Vn?"-"+Vn:""),t=!Ne.royale&&n.done&&n.s>=12e3,i=Ne.splits,r=i?.latest,s="";if(i&&r){let p=Md(Wo(n.model)),g=r.delta,y=g===null?"First time":Math.abs(g)<.005?"Matched best":Math.abs(g).toFixed(2)+" s "+(g<0?"faster":"behind");s='<div class="line">'+r.km+" km \xB7 "+Qn[n.model].name+"<span>"+y+"</span></div>",p&&(s+='<div class="line">Solo best \xB7 '+Qn[n.model].name+"<span>"+Hs(p)+"</span></div>"),i.improved&&(s+='<div class="line">Checkpoints improved<span>'+i.improved+" / 12</span></div>")}let o;if(t)try{o=Math.min(n.done,Number(localStorage.getItem(e))||1/0),localStorage.setItem(e,o)}catch{}let c=Ic(Ne.list).indexOf(n)+1;if(Ne.royale&&!ln){let p=!!n.done&&!n.out&&c===1;u4(n.model,c,p);let g=Ys.filter(x=>x.wins>0).length,y=p?g===5?"All five crowns secured":"Take a new buggy to victory":n.cut?"Stay out of last place at the next cut":"Keep your armor up and look for green crates";s='<div class="line">Best finish \xB7 '+Qn[n.model].name+"<span>#"+Ys[n.model].best+'</span></div><div class="line">Solo crowns<span>'+g+" / 5</span></div><p>"+y+"</p>"}Ne.service&&(s+='<div class="line">Armor restored by 42<span>+'+Ne.service.total+"</span></div>");let a=yc[n.model],l=a.record(n.s-Ne.startAt);Mr(n.model);let u=ni[a.unlocked+1],h=l?ni[a.fitted].name+" fitted":u?xm(Math.ceil((u.meters-a.meters)/10)*10)+" km to "+u.name:"All kits unlocked";s+='<div class="line">Suspension<span style="color:#72e6ec">'+h+"</span></div>";let d=Ne.royale?n.out?n.cut?"Missed the cut":"Wrecked":"Royale winner":n.out?"Eliminated":t?c===1?"Victory":"Stage complete":"Last survivor";Hr("<h3><em></em>"+d+"</h3><h4>Place "+c+" / "+Ne.list.length+"  \xB7  "+Qn[n.model].name+'</h4><div class="line">Time <span>'+Hs(n.out||n.done)+'</span></div><div class="line">Distance <span>'+(n.s/1e3).toFixed(2)+' km</span></div><div class="line">Lives left <span>'+n.lives+'</span></div><div class="line">Knockouts <span>'+n.kos+"</span></div>"+s+(o?'<div class="line">Overall best <span>'+Hs(o)+"</span></div>":"")+(ln?"<p>"+(Gr.session?.host?"When all players finish, start another round in this room. Leaving closes it.":"Stay for a rematch or leave for the garage.")+'</p><button id="match" hidden class="big primary">Rematch</button><div id="ranks"></div>':'<button id="restart" class="big primary">Race again</button><button id="swap" class="big">Try '+Qn[(pn+1)%Qn.length].name+"</button>")+'<button class="big" id="quit">Garage</button>',bc),et("quit",bc),ln&&et("match",()=>Gr.replay()),ln||(et("restart",cd),Ne.service?ke("swap").hidden=!0:et("swap",()=>{Mr(pn+1),cd()}),ke("restart").focus())}var vm={KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyF:4,ShiftLeft:8,ShiftRight:8,KeyQ:16,KeyE:32,Space:64,KeyA:128,ArrowLeft:128,KeyD:256,ArrowRight:256,KeyR:512,KeyX:1024};addEventListener("keydown",n=>{if(Ke.pending&&n.code==="Escape"){n.preventDefault(),Ke.pending=null;return}if(_n.open&&ke("detail")&&(n.code==="ArrowLeft"||n.code==="ArrowRight")){n.preventDefault(),ke(n.code==="ArrowLeft"?"prev":"next").click();return}if(!(_n.open||n.ctrlKey||n.altKey||n.metaKey)){if(!Ne){n.code==="ArrowLeft"||n.code==="ArrowRight"?(Mr(pn+(n.code==="ArrowLeft"?-1:1)),document.activeElement?.blur()):(n.code==="KeyQ"||n.code==="KeyE")&&!n.repeat?Mc((Vn+(n.code==="KeyQ"?3:1))%4):n.code==="KeyV"&&!n.repeat?Sc():n.code==="KeyY"&&!n.repeat?fd():n.code==="KeyG"&&!n.repeat?location.href="repair?crew=1":n.code==="KeyU"&&!n.repeat?jl():n.code==="Enter"&&document.activeElement===document.body&&Sc();return}if(It){!n.repeat&&(n.code==="KeyP"||n.code==="Escape")&&ud();return}if(n.code==="KeyP"&&!n.repeat){Tm();return}vm[n.code]&&(n.preventDefault(),ds|=vm[n.code]),!n.repeat&&(n.code==="Escape"&&qo(),n.code==="KeyG"&&Mm(),n.code==="KeyC"&&w2(),n.code==="KeyM"&&(In=!In,vc(),Dn(In?"Muted":"Sound on")),n.code==="KeyB"&&(fs(Sn===0?1:0),Zs(),_r||Dn(xc[Sn])),n.code==="KeyH"&&(_r=!_r,ke("hud").hidden=ke("pause").hidden=_r),Ne?.test&&n.code==="KeyR"&&wm(),Ne?.test&&n.code==="KeyT"&&(Ho=!Ho))}});addEventListener("keyup",n=>ds&=~(vm[n.code]||0));addEventListener("blur",()=>{ds=0});document.addEventListener("visibilitychange",()=>{!It&&document.hidden&&Ne&&!ln&&!Ne.test&&!_i&&!_n.open&&qo()});function w2(){if(Ne){if(Ne.test){Zi=(Zi+1)%4;return}Zi=Zi===0?1:Zi===1?4:0,Dn(Zi===4?"Close chase":Zi===1?"Wide chase":"Chase")}}function wm(){let{trial:n,list:e}=Ne;Ne=Qo([{name:"You",model:pn}],!0),Ne.series=Vn,Ne.trial=n,Ne.list[0].suspension=e[0].suspension,Ne.list[0].shockColor=e[0].shockColor,jn.replay?jn.replay():jn.reset(Ne,yr,Vr),Zl=0}var Kl=Vm({pad:Ke,show:Hr,close:Yo,play:Sc,remap:n=>Go(n)});et("checkPad",Kl.open);function A2(){if(Ne)return;let n=globalThis.location?.hash||"";n==="#42"&&fd(),n==="#controller"&&Kl.open();let e=n.match(/^#room=([a-z0-9]{6})$/i);e&&Gr.open("",e[1].toUpperCase())}addEventListener("hashchange",A2);document.body.hasAttribute("data-controller")?Kl.open():A2();function d4(){let n=Ke.pending;if(Ke.poll(),(Ke.connected||Ke.lost)&&(ke("controls").classList.toggle("paired",!!Ke.g),ke("checkPad").classList.toggle("paired",!!Ke.g),ke("checkPad").title=Ke.g?"Controller check \xB7 "+Ke.g.id:"Controller check",Ke.lost&&Ne&&!ln&&!Sr&&!_i&&!Ne.test&&!_n.open&&qo(),_n.open||Dn(Ke.g?"Controller ready  \xB7  Start to race":"Controller disconnected  \xB7  Keyboard active"),ke("dead")&&(ke("dead").value=Ke.dead,ke("gain").value=Ke.gain,ke("dz").textContent=$s(Ke.dead),ke("sg").textContent=$s(Ke.gain))),Kl.tick()||(S2(),!Ke.g||n||document.hidden))return;let e=Ke.edges;if(It){(e.back||e.menu||e.pause)&&ud();return}if(_n.open){if(ke("guide")&&gc)return;if(e.back){Yo();return}if(ke("detail")){(e.prev||e.next)&&ke(e.prev?"prev":"next").click(),(e.ok||e.menu)&&ke("take").click();return}if(e.menu&&ke("start42")){ke("start42").click();return}if(e.menu&&_i&&ln&&Gr.canReplay()){Gr.replay();return}if(e.menu&&_i&&ke("restart")){cd();return}if(e.menu&&ke("resume")){ld();return}if(ke("guide")){(e.tabLeft||e.tabRight)&&ke(e.tabLeft?"driveTab":"surviveTab").click(),(e.up||e.down)&&(_n.scrollTop+=e.up?-128:128);return}let t=Array.from(ke("content").querySelectorAll("button")).filter(r=>!r.hidden&&!r.disabled),i=t.indexOf(document.activeElement);if(!t.length)return;e.up||e.down||e.next||e.prev?(i=i<0?0:(i+(e.up||e.prev?-1:1)+t.length)%t.length,t[i].focus()):e.ok&&t[Math.max(0,i)].click();return}if(!Ne){if(e.item){fd();return}if(e.crew){location.href="repair?crew=1";return}if(e.reset){Kl.open();return}if(e.ramL||e.ramR){Mc((Vn+(e.ramL?3:1))%4);return}(e.next||e.prev)&&Mr(pn+(e.prev?-1:1)),e.menu||e.down?Sc():e.up?jl():e.ok?Xo():e.cam?Jl(pn):e.fire?Xo(!0):e.back&&Go();return}if(!_i){if(e.pause){qo();return}e.crew&&Mm(),e.cam&&w2(),e.reset&&Ne.test&&wm(),e.slow&&Ne.test&&(Ho=!Ho),e.hud&&(_r=!_r,ke("hud").hidden=ke("pause").hidden=_r),e.mute&&(In=!In,vc(),Dn(In?"Muted":"Sound on")),e.song&&(fs(Sn===0?1:0),Zs(),Dn(xc[Sn]))}}var v2=0;addEventListener("pointerdown",()=>{Ne&&!Sr&&!_i&&!_n.open&&(bi.resume(),Zs())});function E2(n){if(requestAnimationFrame(E2),d4(),It){if(!document.hidden){let s=[It.angle,It.elev,It.dist,innerWidth,innerHeight,devicePixelRatio].join();(It.key!==s||!It.next||n>It.next)&&(jn.draw(Ne,Ne.list[yr],0,Zi,It),It.key=s,It.next=n+300)}return}if(!Ne||Sr||_i&&!ln)return;let e=De((n-ad)*.001,0,.1)*(Ho?.35:1);ad=n;let[t,i]=_n.open||document.hidden?[0,null]:Ke.combine(ds|br.mask());if(ln)Gr.tick(Ne,t,e,i);else{for(Zl+=e;Zl>=1/120;)uu(Ne,[t],1/120,[i]),Ne.service&&br.step(Ne,1/120),Ne.splits?.update(Ne.list[yr].s,Ne.t),Zl-=1/120;Ne.test&&Ne.t>5.8&&wm()}if(!Ne)return;if(_i){n-v2>400&&ke("ranks")&&(v2=n,ke("match").hidden=!Gr.canReplay(),ke("ranks").innerHTML=Ic(Ne.list).filter(s=>Ne.royale||!s.bot).map((s,o)=>'<div class="line">'+(Ne.royale?o+1+" \xB7 ":"")+s.name+"<span>"+(s.out?"OUT":s.done?Hs(s.done):(s.s/1e3).toFixed(2)+" km")+"</span></div>").join(""));return}let r=Ne.list[yr];jn.draw(Ne,r,e,Zi),bi.update(r,Ne,e),_r||$x(ke("hud"),jn,Ne,r,Ho,Zi,ln,bi.ctx?bi.gear:void 0,Ke.g?Ke:null,!!Ne.service&&br.coarse()),Ne.service&&br.draw(Ne,_r),(r.done||r.out)&&(Ne.endDelay===void 0&&(Ne.endDelay=r.out&&r.wreck&&!r.cut||r.done&&Ne.list.some(s=>s.wreck&&s.out&&!s.cut&&Math.abs(s.out-r.done)<.15)?2.18:0),Ne.endDelay-=e,Ne.endDelay<=0&&f4(r))}requestAnimationFrame(E2);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
