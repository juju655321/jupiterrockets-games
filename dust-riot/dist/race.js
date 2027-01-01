(()=>{var $0=Object.create;var Wh=Object.defineProperty;var Z0=Object.getOwnPropertyDescriptor;var J0=Object.getOwnPropertyNames;var K0=Object.getPrototypeOf,j0=Object.prototype.hasOwnProperty;var Q0=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},qa=(i,e)=>{for(var t in e)Wh(i,t,{get:e[t],enumerable:!0})},eg=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of J0(e))!j0.call(i,r)&&r!==t&&Wh(i,r,{get:()=>e[r],enumerable:!(n=Z0(e,r))||n.enumerable});return i};var Fd=(i,e,t)=>(t=i!=null?$0(K0(i)):{},eg(e||!i||!i.__esModule?Wh(t,"default",{value:i,enumerable:!0}):t,i));var sd=Q0((qT,rd)=>{"use strict";var ue={};ue.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ue.localCName=ue.generateIdentifier();ue.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};ue.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};ue.getDescription=function(i){let e=ue.splitSections(i);return e&&e[0]};ue.getMediaSections=function(i){let e=ue.splitSections(i);return e.shift(),e};ue.matchPrefix=function(i,e){return ue.splitLines(i).filter(t=>t.indexOf(e)===0)};ue.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};ue.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};ue.parseIceOptions=function(i){return i.substring(14).split(" ")};ue.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ue.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};ue.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ue.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};ue.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[r,...s]=t[n].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};ue.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(r=>{i.parameters[r]!==void 0?n.push(r+"="+i.parameters[r]):n.push(r)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};ue.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ue.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};ue.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};ue.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ue.getMid=function(i){let e=ue.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};ue.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ue.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:ue.matchPrefix(i+e,"a=fingerprint:").map(ue.parseFingerprint)}};ue.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};ue.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ue.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?ue.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};ue.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ue.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};ue.getCryptoParameters=function(i,e){return ue.matchPrefix(i+e,"a=crypto:").map(ue.parseCryptoLine)};ue.getIceParameters=function(i,e){let t=ue.matchPrefix(i+e,"a=ice-ufrag:")[0],n=ue.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};ue.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};ue.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=ue.splitLines(i)[0].split(" ");e.profile=n[2];for(let s=3;s<n.length;s++){let o=n[s],a=ue.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let c=ue.parseRtpMap(a),l=ue.matchPrefix(i,"a=fmtp:"+o+" ");switch(c.parameters=l.length?ue.parseFmtp(l[0]):{},c.rtcpFeedback=ue.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(ue.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}ue.matchPrefix(i,"a=extmap:").forEach(s=>{e.headerExtensions.push(ue.parseExtmap(s))});let r=ue.matchPrefix(i,"a=rtcp-fb:* ").map(ue.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(o=>{s.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||s.rtcpFeedback.push(o)})}),e};ue.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=ue.writeRtpMap(r),t+=ue.writeFmtp(r),t+=ue.writeRtcpFb(r)});let n=0;return e.codecs.forEach(r=>{r.maxptime>n&&(n=r.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=ue.writeExtmap(r)}),t};ue.parseRtpEncodingParameters=function(i){let e=[],t=ue.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=ue.matchPrefix(i,"a=ssrc:").map(u=>ue.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),o=s.length>0&&s[0].ssrc,a,c=ue.matchPrefix(i,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let h={ssrc:o,codecPayloadType:parseInt(u.parameters.apt,10)};o&&a&&(h.rtx={ssrc:a}),e.push(h),n&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:o,mechanism:r?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&o&&e.push({ssrc:o});let l=ue.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};ue.parseRtcpParameters=function(i){let e={},t=ue.matchPrefix(i,"a=ssrc:").map(s=>ue.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=ue.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let r=ue.matchPrefix(i,"a=rtcp-mux");return e.mux=r.length>0,e};ue.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};ue.parseMsid=function(i){let e,t=ue.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=ue.matchPrefix(i,"a=ssrc:").map(r=>ue.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};ue.parseSctpDescription=function(i){let e=ue.parseMLine(i),t=ue.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let r=ue.matchPrefix(i,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let s=ue.matchPrefix(i,"a=sctpmap:");if(s.length>0){let o=s[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};ue.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ue.generateSessionId=function(){return Math.random().toString().substr(2,22)};ue.writeSessionBoilerplate=function(i,e,t){let n,r=e!==void 0?e:2;return i?n=i:n=ue.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ue.getDirection=function(i,e){let t=ue.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?ue.getDirection(e):"sendrecv"};ue.getKind=function(i){return ue.splitLines(i)[0].split(" ")[0].substring(2)};ue.isRejected=function(i){return i.split(" ",2)[1]==="0"};ue.parseMLine=function(i){let t=ue.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ue.parseOLine=function(i){let t=ue.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ue.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=ue.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof rd=="object"&&(rd.exports=ue)});var oi=[16735235,40959,16759809,16716581,13511935,63642],Uo=["Blaze orange","Electric blue","Rally gold","Signal red","Ultraviolet","Turbo mint"];var En=[{name:"Stock",meters:0,absorb:0,loss:0,grip:0},{name:"Sport",meters:3e3,absorb:.25,loss:.1,grip:.04},{name:"Long travel",meters:12e3,absorb:.5,loss:.2,grip:.08}];function Br(i){return i>=En[2].meters?2:i>=En[1].meters?1:0}function kd(i){let e="dr-suspension-v1-"+i,t;try{t=JSON.parse(localStorage.getItem(e))}catch{}let n=Number.isSafeInteger(t?.meters)&&t.meters>=0?t.meters:0,r=Number.isInteger(t?.fitted)&&t.fitted>=0&&t.fitted<=Br(n)?t.fitted:Br(n),s=Number.isInteger(t?.paint)&&oi[t.paint]?t.paint:i;function o(){try{localStorage.setItem(e,JSON.stringify({meters:n,fitted:r,paint:s}))}catch{}}return{get meters(){return n},get fitted(){return r},get unlocked(){return Br(n)},get paint(){return s},finish(a){Number.isInteger(a)&&oi[a]&&(s=a,o())},fit(a){return!En[a]||!Number.isInteger(a)||a>Br(n)?!1:(r=a,o(),!0)},record(a){let c=Br(n);n+=Number.isFinite(a)?Math.max(0,Math.floor(a)):0;let l=Br(n)>c;return l&&(r=Br(n)),o(),l}}}var ar=[["left","Steer left","Move the left stick left"],["right","Steer right","Move the left stick right"],["gas","Accelerate","Squeeze the right trigger"],["brake","Brake","Squeeze the left trigger"],["ramL","Ram left","Tap the left bumper"],["ramR","Ram right","Tap the right bumper"],["nitro","Nitro","Press the bottom face button"],["fire","Fire pulse","Press the left face button"],["hand","Handbrake","Press the right face button"],["cam","Camera","Press the top face button"]],Xh=class{constructor(){this.armed=new Set,this.active=new Set,this.passed=new Set}sample(e){for(let[t]of ar){let n=t==="left"?-e.steer:t==="right"?e.steer:e[t];n<=.08?(this.active.delete(t)&&this.passed.add(t),this.armed.add(t)):this.armed.has(t)&&n>=.46&&this.active.add(t)}}},cn=i=>document.getElementById(i),Ps=(i,e)=>{cn(i).textContent!==e&&(cn(i).textContent=e)};function tg(){let i=[["brake","ramL",53,"L"],["gas","ramR",277,"R"]].map(([t,n,r,s])=>'<g transform="translate('+r+' 2)"><rect id="shape-'+t+'" class="keycap" x="8" width="54" height="26" rx="9"/><text x="35" y="18">'+s+'2</text><rect id="shape-'+n+'" class="keycap" y="30" width="70" height="22" rx="8"/><text x="35" y="46">'+s+"1</text></g>").join(""),e=[["cam",315,80],["fire",284,111],["hand",346,111],["nitro",315,142]].map(([t,n,r])=>'<circle class="keycap" id="shape-'+t+'" cx="'+n+'" cy="'+r+'" r="15"/>').join("");return'<svg id="padArt" aria-hidden="true" viewBox="0 0 400 270"><defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#526473"/><stop offset=".46" stop-color="#2d404d"/><stop offset="1" stop-color="#12232f"/></linearGradient></defs>'+i+'<path d="M96 56H304Q360 47 375 113L394 221Q398 256 366 260Q345 264 333 242L296 188H104L67 242Q55 264 34 260Q2 256 6 221L25 113Q40 47 96 56Z" fill="url(#steel)" stroke="#71899a" stroke-width="2"/><circle cx="85" cy="111" r="48" fill="#0f1d27"/><path fill="#425662" stroke="#8398a6" d="M73 75H97V99H121V123H97V147H73V123H49V99H73Z"/><circle cx="315" cy="111" r="49" fill="#0f1d27"/>'+e+'<rect class="keycap" id="shape-reset" x="157" y="111" width="32" height="12" rx="6"/><rect class="keycap" id="shape-pause" x="211" y="111" width="32" height="12" rx="6"/><text x="173" y="102" style="font-size:10px">SELECT</text><text x="227" y="102" style="font-size:10px">START</text><circle cx="141" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><circle cx="259" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><path id="shape-left" d="m99 175-10 9 10 9z"/><path id="shape-right" d="m183 175 10 9-10 9z"/><circle class="keycap" id="steerStick" cx="141" cy="184" r="24"/><circle class="keycap" cx="259" cy="184" r="24"/></svg>'}function Od({pad:i,show:e,close:t,play:n,remap:r}){let s,o,a,c=!1,l=()=>{s=new Xh,o="",a="",c=!1};function u(){l(),e('<section id="padCheck"><h3><em></em>Controller check</h3><div class="device"><i></i><span id="deviceName">Looking for input</span><select aria-label="Controller" id="devices" hidden></select></div><div class="padColumns"><div>'+tg()+'<div class="pcMeters">'+[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([d,m])=>"<div>"+m+' <b id="pcVal-'+d+'"></b><div class="gauge"><i id="pcBar-'+d+'"></i></div></div>').join("")+'</div><p id="lastInput"></p></div><div id="checklist">'+ar.map(([d,m])=>'<div id="step-'+d+'"><i></i><span>'+m+'</span><b id="binding-'+d+'"></b></div>').join("")+'</div></div><div id="pcCue" role="status"><strong id="pcCount"></strong><span id="nextMove"></span></div><div id="pcButtons"><button id="pcReset">Retest</button><button id="pcEdit">Remap</button><button id="pcGarage">Garage</button><button id="pcGo" class="primary">Battle Royale</button></div></section>'),cn("devices").onchange=d=>{i.select(Number(d.target.value)),l()},cn("pcReset").onclick=l,cn("pcEdit").onclick=()=>r(u),cn("pcGarage").onclick=t,cn("pcGo").onclick=n,cn("pop").scrollTop=0,h()}function h(){let d=i.g,m=i.state,v=d?d.index+" "+d.id:"";o!==v&&(l(),o=v);let x=cn("devices"),p=i.devices||[],M=JSON.stringify(p.map(A=>[A.index,A.id]));if(x.dataset.list!==M){x.dataset.list=M,x.replaceChildren(),x.hidden=p.length<2;for(let A of p){let C=document.createElement("option");C.value=A.index,C.textContent="Pad "+(A.index+1),C.selected=A.index===d?.index,x.append(C)}}cn("padCheck").classList.toggle("linked",!!d),Ps("deviceName",d?d.id+"  \xB7  "+(d.mapping==="standard"?"Standard":"Check layout"):i.unsupported?"Controller access unavailable":"Waiting for controller"),d&&!document.hidden&&s.sample(m);let T=ar.find(([A])=>!s.passed.has(A)),g=s.passed.size,_=ar.find(([A])=>s.active.has(A)&&!s.passed.has(A));for(let[A]of ar){let C=cn("step-"+A),y=cn("shape-"+A),E=(m[A]||0)>.12;C.classList.toggle("done",s.passed.has(A)),C.classList.toggle("prompt",!!d&&T?.[0]===A),y.classList.toggle("moving",E),y.classList.toggle("target",!!d&&T?.[0]===A),Ps("binding-"+A,i.name(A))}for(let A of["reset","pause"])cn("shape-"+A).classList.toggle("moving",(m[A]||0)>.5);cn("steerStick").setAttribute("cx",141+(m.steer||0)*13);for(let A of["steer","gas","brake"]){let C=m[A]||0,y=cn("pcBar-"+A);Ps("pcVal-"+A,Math.round(C*100)+"%"),y.style.width=Math.abs(C)*(A==="steer"?50:100)+"%",A==="steer"&&(y.style.left=50+Math.min(C,0)*50+"%")}let b=ar.filter(([A])=>(m[A]||0)>.12).map(([,A])=>A);if(d){let A=Array.from(d.buttons).findIndex(C=>C.pressed||C.value>.25);if(A>=0)a="Button "+A;else if(!b.length){let C=Array.from(d.axes).findIndex(y=>Math.abs(y)>.6);C>=0&&(a="Axis "+C)}}Ps("lastInput",d?b.length?b.join("  \xB7  "):a?"Last input  \xB7  "+a:"Inputs centered":"Keep this tab in front."),c=!!d&&!T,cn("pcCue").classList.toggle("complete",c),Ps("pcCount",g+" / "+ar.length),Ps("nextMove",d?c?"Controls verified. Press Start to race.":_?"Release the control to confirm.":s.armed.has(T[0])?i.custom[T[0]]!=null?"Use "+i.name(T[0])+" for "+T[1].toLowerCase()+".":T[2]+".":"Release the controls and center the stick.":i.unsupported?"Open the game directly in a desktop browser.":"Click here and tap a button on your Pro 2.")}function f(){return cn("padCheck")?(h(),!document.hidden&&i.g&&(c&&i.edges.menu?n():i.edges.reset&&!ar.some(([d])=>i.edges[d])&&t()),!0):!1}return{open:u,tick:f}}var cr=[["gas","Accelerate","W",7,"R2"],["brake","Brake","S",6,"L2"],["left","Steer left","A","a0-","Stick \u2190"],["right","Steer right","D","a0+","Stick \u2192"],["nitro","Nitro","Shift",0,"Bottom"],["hand","Handbrake","F",1,"Right"],["fire","Fire pulse","Space",2,"Left"],["ramL","Ram left","Q",4,"L1"],["ramR","Ram right","E",5,"R1"],["cam","Camera","C",3,"Top"],["reset","Recover / replay","R",8,"Select"],["pause","Pause / exit test","Esc",9,"Start"],["song","Next track","B",15,"D-pad \u2192"],["mute","Mute","M",14,"D-pad \u2190"],["hud","Toggle HUD","H",12,"D-pad \u2191"],["slow","Slow sand test","T",13,"D-pad \u2193"]],Vr=i=>Math.min(1,Math.max(0,i||0)),zr=(i,e)=>Number(i.axes[e])||0,jn=(i,e)=>Vr(i.buttons[e]?.value??Number(i.buttons[e]?.pressed)),Bd=i=>"dr-pad-3-"+i;function ng(i,e){return typeof e=="number"?jn(i,e):Vr(typeof e=="string"?zr(i,0)*(e==="a0-"?-1:1):(zr(i,e.axis)-e.start)*e.sign/e.span)}var Ya=class{constructor(){this.g=null,this.custom={},this.dead=.12,this.gain=1,this.clear()}clear(){this.mask=0,this.analog=null,this.edges={},this.state={},this.lastButtons={},this.pending=null}save(){try{localStorage.setItem(Bd(this.g.id),JSON.stringify({custom:this.custom,dead:this.dead,gain:this.gain}))}catch{}}defaults(){this.custom={},this.dead=.12,this.gain=1,this.save(),this.clear()}load(){this.custom={},this.dead=.12,this.gain=1;try{let e=JSON.parse(localStorage.getItem(Bd(this.g.id)));e&&typeof e.custom=="object"&&e.custom&&(this.custom=e.custom,this.dead=Vr(e.dead),this.gain=e.gain||1)}catch{}}name(e){let t=this.custom[e];return t==null?cr.find(n=>n[0]===e)?.[4]||"":typeof t=="string"?t==="a0-"?"Stick \u2190":"Stick \u2192":typeof t=="number"?"Btn "+t:"Axis "+t.axis+(t.sign<0?"\u2212":"+")}bind(e){this.g&&(this.pending={key:e,axes:Array.from(this.g.axes),buttons:Array.from(this.g.buttons,(t,n)=>jn(this.g,n))})}learn(){let e=this.pending,t=this.g,n;for(let r=0;r<t.buttons.length;r++)if(jn(t,r)>.55&&e.buttons[r]<.2){n=r;break}if(n==null)for(let r=0;r<t.axes.length;r++){let s=zr(t,r),o=e.axes[r]||0,a=Math.sign(s-o);if(Math.abs(s-o)>.6){n={axis:r,start:o,sign:a,span:Math.max(.65,1-a*o)};break}}if(n!=null){let r=cr.find(([s,,,o])=>s!==e.key&&JSON.stringify(this.custom[s]??o)===JSON.stringify(n));r&&(this.custom[r[0]]=this.custom[e.key]??cr.find(s=>s[0]===e.key)[3]),this.custom[e.key]=n,this.pending=null,this.save(),this.suppress=!0}}select(e){let t=this.devices?.find(n=>n.index===e);t&&(this.preferred=t.id,this.slot=e)}poll(e){if(this.edges={},this.connected=this.lost=!1,e===void 0)try{e=globalThis.navigator?.getGamepads?.()}catch{e=null}this.unsupported=!e;let t=Array.from(e||[]).filter(u=>u&&u.connected!==!1);this.devices=t;let n=this.g,r=t.find(u=>u.id===this.preferred&&u.index===this.slot)||t.find(u=>u.id===this.preferred)||t.find(u=>/8bitdo|pro 2/i.test(u.id))||t.find(u=>u.index===n?.index&&u.id===n?.id)||t[0];if(!r){this.lost=!!n,this.g=null,n&&this.clear();return}this.g=r,(!n||r.index!==n.index||r.id!==n.id)&&(this.clear(),this.load(),this.connected=!0,this.suppress=!0),this.pending&&this.learn();let s={},o=this.lastButtons;for(let[u,,,h]of cr)s[u]=ng(r,this.custom[u]??h);let a=s.right-s.left,c=Vr((Math.abs(a)-this.dead)/(1-this.dead));s.steer=Math.sign(a)*Vr((c*.63+c*c*.37)*this.gain);for(let u of["gas","brake"])s[u]=Vr((s[u]-.04)/.96);this.state=s;let l={...s,ok:jn(r,0),back:jn(r,1),menu:jn(r,9),tabLeft:jn(r,14),tabRight:jn(r,15),prev:+(jn(r,14)>.5||zr(r,0)<-.65),next:+(jn(r,15)>.5||zr(r,0)>.65),up:+(jn(r,12)>.5||zr(r,1)<-.65),down:+(jn(r,13)>.5||zr(r,1)>.65)};if(!this.pending&&!this.suppress)for(let u in l)l[u]>.5&&!(o[u]>.5)&&(this.edges[u]=!0);this.suppress=!1,this.lastButtons=l,this.mask=(s.gas?1:0)|(s.brake?2:0)|(s.hand>.5?4:0)|(s.nitro>.5?8:0)|(s.ramL>.5?16:0)|(s.ramR>.5?32:0)|(s.fire>.5?64:0)|(s.steer<0?128:s.steer>0?256:0)|(this.edges.reset?512:0),this.analog={gas:s.gas,brake:s.brake,steer:s.steer}}combine(e){if(!this.g||this.pending)return[e,null];let t=this.analog;return[e|this.mask,{gas:e&1?1:t.gas,brake:e&2?1:t.brake,steer:e&384?+!!(e&256)-+!!(e&128):t.steer}]}};var Et=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],Dt=12e3,qh=["Red Basin","Knife Ridge","Salt Flats","The Narrows","Star Dunes","Sunset Run"],{sin:Xt,cos:Ja,abs:Mt,atan:No,exp:i2,max:Ti,min:lr}=Math,ye=(i,e,t)=>Ti(e,lr(i,t)),Yh=i=>ye(Math.floor(i/2e3),0,5);function hr(i){return i=ye(i,0,1),i*i*(3-2*i)}var fn=i=>hr(lr((i-3920)/260,(6110-i)/260)),At=i=>9.64+.55*Xt(i/131)+.32*Xt(i/64)+fn(i)*1.2-.79*hr(lr((i-6e3)/250,(8050-i)/240)),Hr=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],$a=new Float32Array(Dt+1);function zd(i){if(!i||i===Hr.length-1)return 0;let[e,t]=Hr[i],[n,r]=Hr[i-1],[s,o]=Hr[i+1],a=(t-r)/(e-n),c=(o-t)/(s-e);return a*c<=0?0:2*a*c/(a+c)}for(let i=1;i<Hr.length;i++){let[e,t]=Hr[i-1],[n,r]=Hr[i],s=n-e,o=zd(i-1)*s,a=zd(i)*s;for(let c=e;c<=n;c++){let l=(c-e)/s;$a[c]=t+(r-t)*hr(l)+l*(1-l)*(o*(1-l)-a*l)}}function rt(i){if(i<=0||i>=Dt)return 0;let e=Math.floor(i);return $a[e]+(i-e)*($a[e+1]-$a[e])}var Ln=i=>(rt(i+2)-rt(i-2))*.25,Qn=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],Is=["tires","wreck","barrel","nitro","repair","shield","fury"],en=[];function Gr(i,e,t){en.push({s:i,x:rt(i)+e,kind:t})}Gr(65,-2.65,"nitro");Gr(65,2.65,"shield");for(let i=0;i<Qn.length;i++){let[e]=Qn[i],t=i%2?1:-1,n=Qn[i+1]?.[0]??Dt,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(Gr(e+25,s,Is[i%3]),i%4===2&&Gr(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);Gr(o,-a,Is[(i+1)%3]),Gr(o,a,Is[3+[2,3,1,0,1,3][i%6]])}i+1<Qn.length&&r>270&&Gr(n-76,-t*(i%4===1?.25:2.8),Is[3+[0,2,1,3,2,0][i%6]])}en.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var Za=new Float32Array(Dt+1);for(let[i,e,t]of Qn)for(let n=-t;n<=t;n++)Za[i+n]=e*.5*(1+Ja(n*Math.PI/t));function ig(i){let e=Math.floor(i);return(i>0&&i<Dt?Za[e]+(i-e)*(Za[e+1]-Za[e]):0)+(1-fn(i))*(3.5*Xt(i*.011)+1.3*Xt(i*.023)+.28*Xt(i*.047))+.19*Xt(i*.031)}function Se(i,e){let t=i-rt(e),n=Mt(t),r=1-fn(e),s=hr((n-At(e)+1.1)/51),o=ig(e)+r*(t*.019*Xt(e*.026)+.067*Xt(e*.095+i*.22)+.028*Ja(e*.159-i*.16));return s===0?o:o+s*(13+8*Xt(e/48+i/26)+3*Xt(i/11+e/17)+6*Ja(e/77-i/25))*(.4+.6*r)}var rg=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function sg(i,e={},t=!1){let n=t?48:Math.floor(i/2)*7,r=t?0:i%2?2.65:-2.65;return{i,name:e.name||rg[i],model:e.model??i%5,bot:!e.name,x:r,s:n,y:Se(r,n),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Ds(i=[],e=!1){let t=e?1:ye(i.length,2,10),n=Array.from({length:t},(r,s)=>sg(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n}}var Vd=1e3;function Ka(i=0,e=[],t){typeof e=="number"&&(t=e,e=[]),t??=Math.floor(Math.random()*4294967296);let n=e.length?e.slice(0,10):[{name:"You",model:i}],r=Ds(Array.from({length:10},(u,h)=>n[h]||{}));Object.assign(r,{royale:!0,seed:t>>>0,nextCut:Vd,lastCut:null});let s=r.seed;function o(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let a=[4,5,6,7,2,3,0,1,8,9],c=r.list.map(u=>u.model);for(let u=9;u>n.length;u--){let h=n.length+Math.floor(o()*(u-n.length+1)),f=c[u];c[u]=c[h],c[h]=f}let l={alive:10};for(let u of r.list){let h=a[u.i];u.s=Math.floor(h/2)*9,u.y=Se(u.x,u.s),u.lives=1,u.shield=5,u.field=l,u.model=c[u.i],u.line=(h%2?1:-1)*(1.6+o()*3.8),u.pace=43+o()*11,u.phase=o()*Math.PI*2}return r}function Gd(i,e){i.out=Ti(.001,e),i.hp=i.lives=i.v=i.vx=i.vy=i.boost=i.fury=i.nitro=i.shield=0,i.field.alive--}function og(i){let e=null,t=null;for(let n of i.list)n.out||((!e||n.s>e.s)&&(e=n),(!t||n.s<=t.s)&&(t=n));e!==t&&e.s>=i.nextCut&&(i.lastCut={name:t.name,i:t.i,t:i.t,s:i.nextCut},t.cut=!0,Gd(t,i.t),i.nextCut+=Vd)}function $h(i,e){i.event=e,i.flash=1.3}function Fo(i,e,t,n,r=0){if(e.field?.alive===1||e.shield>0||e.reboot>0||e.done||e.out)return;let s=1/Math.sqrt(Et[e.model].mass);e.hp=Ti(0,e.hp-Math.round(t*s)),e.hit=.46,e.shield=e.field?1.8:.96,r&&$h(e,r),r!==8&&r!==9&&(e.vx+=n*7*s,e.v*=1-(i?.105:.22)*s),e.hp||(i&&i.kos++,e.lives--,e.v*=.38,e.shield=6,e.nitro=0,e.fury=0,e.boost=0,e.lives?e.reboot=2.25:e.field?Gd(e,e.raceTime):(e.out=Ti(.001,e.raceTime),e.v=e.vx=e.vy=0))}function ag(i){for(;i.cursor<en.length&&en[i.cursor].s<=i.s;){let e=en[i.cursor++],t=Is.indexOf(e.kind)+1;if(i.reboot||i.out||Mt(e.x-i.x)>(t<4?2.03:2.1))continue;let n=i.y-Se(i.x,i.s);t<=3?n<1.12&&Fo(null,i,[0,11,18,15][t],i.x>=e.x?.55:-.55,t):n<1.9&&($h(i,t),t===4&&(i.charge=100,i.nitro=4),t===5&&(i.hp=lr(100,i.hp+50)),t===6&&(i.shield=8),t===7&&(i.fury=8,i.shot=0,i.ram=0))}}function cg(i,e,t){if(t&48&&i.ram<=0){i.dir=t&16?-1:1,i.ram=i.fury?.72:1.8;for(let n of e)n!==i&&Mt(n.s-i.s)<5.3&&Mt(n.y-i.y)<2&&(n.x-i.x)*i.dir>0&&Mt(n.x-i.x)<6.5&&Fo(i,n,i.fury?37:21,i.dir)}if(t&64&&i.shot<=0){let n=70,r=null;for(let s of e){let o=s.s-i.s;o>0&&o<n&&Mt(s.x-i.x-o*Math.tan(i.yaw))<3+o*.19&&!s.done&&!s.out&&!s.reboot&&(n=o,r=s)}i.shot=i.fury?.66:2.35,i.beam=n,i.dx=r?r.x-i.x:n*Math.tan(i.yaw),i.dy=r?r.y-i.y-.7:n*Xt(i.pitch),r&&Fo(i,r,i.fury?23:12,Math.sign(i.dx)*.42)}}function lg(i,e){let t=Mt(Ln(i.s+48)-Ln(i.s+8));if(e.royale){let a=e.front-i.s,c=ye((10-i.field.alive)/8,0,1),l=i.pace+c*3.4+2.7*Xt(i.phase+e.t*.47)+ye(a*.101,-8,13)-8*t,u=i.v<l?1:0;if(a>25&&i.charge>(i.boost?1:16)&&t<.32&&i.v<l+5&&(u|=9),e.t>13&&Xt(i.phase+e.t*.429)>.97-c*.09)for(let h of e.list)i===h||h.out||h.done||h.shield||(Mt(h.s-i.s)<4&&Mt(h.x-i.x)<6?u|=h.x<i.x?16:32:h.s>i.s&&h.s-i.s<39&&Mt(h.x-i.x-(h.s-i.s)*Math.tan(i.yaw))<3&&(u|=64));return u}let n=e.list.find(a=>!a.bot&&!a.out&&!a.done),r=n?n.s-i.s:0,s=55+2.8*Xt(i.i*29+e.t*.55)+ye(r*.23,-16,17)-11*t,o=(i.v<s?1:0)|(r>16&&i.charge>(i.boost?1:18)&&t<.29?8:0);if(e.t>8&&Xt(i.i*6.8+e.t*.73)>.9)for(let a of e.list)i===a||a.out||a.done||(Mt(a.s-i.s)<4&&Mt(a.x-i.x)<6?o|=a.x<i.x?16:32:a.s>i.s&&a.s-i.s<34&&Mt(a.x-i.x-(a.s-i.s)*Math.tan(i.yaw))<2.8&&(o|=64));return o}function hg(i,e){let t=ye(i.v*1.6,46,102);for(let n=i.cursor;n<en.length;n++){let r=en[n],s=r.s-i.s;if(r.s===65&&r.x<0)continue;if(s>t)break;let o=r.x-rt(r.s),a=o;if(Is.indexOf(r.kind)<3){if(i.shield>s/Ti(1,i.v)||Mt(e-o)>2.3||i.v>43&&Qn.some(c=>r.s===c[0]+25))continue;a=o<0?2.8:-2.8}else{if(r.kind==="repair"&&i.hp>86)continue;if(i.field&&Mt(e-o)>3.8&&r.kind!=="repair")continue}return e+(a-e)*hr((t-s)/(t*.6))}return e}function ug(i,e){i.x=rt(e),i.v*=.47,i.y=Se(i.x,e),i.vy=0,i.yaw=No(Ln(e)),i.vx=Xt(i.yaw)*i.v,i.steer=0,i.reset=3,i.air=0}function ja(i,e,t,n=[]){if(i.t+=t,i.t<0)return;let r=i.list;if(i.royale){i.front=0;for(let s of r)!s.bot&&!s.out&&(i.front=Ti(i.front,s.s));if(!i.front)for(let s of r)s.out||(i.front=Ti(i.front,s.s))}for(let s of r)s.raceTime=i.t;for(let s of r){if(s.done||s.out)continue;let o=i.test?1:s.bot?lg(s,i):e[s.i]||0,a=Et[s.model],c=s.s,l=En[s.suspension]||En[0];for(let U of["hit","land","ram","shot","shield","reset","fury","nitro","flash"])s[U]=Ti(0,s[U]-t);s.reboot>0&&(o=0,s.reboot=Ti(0,s.reboot-t),s.reboot||(s.hp=100)),(o&512&&!s.reset||Mt(s.x-rt(c))>27)&&ug(s,c);let u=s.x-rt(c),h=At(c),f=hr((Mt(u)-h+.8)/6),d=!i.test&&!s.bot&&!s.reboot?n[s.i]:null,m=d?ye(d.gas||0,0,1):+!!(o&1),v=d?ye(d.brake||0,0,1):+!!(o&2),x=o&4,p=s.nitro>0||o&8&&s.charge>.35&&m>0;s.boost=p?1:0;let M=(i.royale?i.front:r[0].s)-c,T=s.bot?5+(i.royale?12:24)*hr((M-18)/58):5;s.charge=ye(s.charge+t*(s.nitro>0?0:p?-29:o&8?0:T),0,100),o&112&&cg(s,r,o);let g=Se(s.x,c),_=s.y-g<.045&&s.air<.065,b=a.grip*(x?.46:1)*(_?1:.075)*(1-(.27-l.grip)*f),A=d?ye(d.steer||0,-1,1):+!!(o&256)-+!!(o&128),C=ye(s.v/10,0,1)*(1.22-.0065*s.v)*(x?1.42:1)*(1-.22*f);if(s.bot||i.test){let U=ye(s.v*.74,12,50),V=i.test?0:i.royale?s.line+Xt(c/44+s.phase)*.64:(2.8*(s.i%2?1:-1)+Xt(s.s/44+s.i)*.47)*(1-.87*hr((Mt(r[0].s-c)-8)/20)),W=No((rt(c+U)+(i.test?0:hg(s,V))-s.x)/U);A=ye((W-s.yaw)*5,-1,1)}s.steer+=(A-s.steer)*t*(A?9:13),s.yaw=ye(s.yaw+s.steer*t*C*(_?1:.38),-.94,.94);let y=(Se(s.x,c+1)-Se(s.x,c-1))*.5,E=m*a.acc+(p?15+4*(1-ye(s.v/45,0,1)):0)-v*29-(x?8:0)-y*9.81;s.v=ye(s.v+t*((_?E:0)-a.acc*(s.v/a.top)**2-(m?0:1.6)-f*s.v*.84*(1-l.loss)-Mt(s.steer)*s.v*.05),0,78),s.vx+=(s.v*Xt(s.yaw)-s.vx)*lr(1,t*b);let R=s.v*Ja(s.yaw);s.x+=t*s.vx,s.s+=t*R;let N=Se(s.x,s.s);if(s.vy-=t*9.81,s.y+=s.vy*t,s.y<=N){if(s.air>.14){let U=Mt(s.vy-(N-g)/t);s.land=ye(U*.052,.08,.56),!i.test&&U>11.8&&Fo(null,s,lr(12,4+(U-11.8)*1.8)*(1-l.absorb),0,8),!i.test&&s.air>=.48&&s.v>18&&U<=11.8&&s.charge<99&&Mt(s.x-rt(s.s))<At(s.s)&&Mt(s.yaw-No(Ln(s.s)))<.31&&!s.hit&&(s.charge=lr(100,s.charge+12),$h(s,10))}s.vy=(N-g)/t,s.y=N,s.air=0}else s.air+=t;let L=No((Se(s.x,s.s+1.5)-Se(s.x,s.s-1.5))/3);s.pitch+=((s.air>.065?No(s.vy/Ti(R,1))*.85:L)-s.pitch)*t*10,s.roll+=((Se(s.x+1,s.s)-Se(s.x-1,s.s))*.5+s.steer*.095-s.roll)*t*8,i.test||ag(s),!s.out&&s.s>=Dt&&(s.done=i.t,s.s=Dt,s.v=0)}for(let s of r)for(let o of r)if(s.i<o.i&&!s.done&&!s.out&&!o.done&&!o.out&&Mt(s.s-o.s)<4&&Mt(s.x-o.x)<2.42&&Mt(s.y-o.y)<1.65){let a=o.x-s.x,c=o.s-s.s,l=Math.sign(a)||1,u=Mt(c)<2.92?(s.vx-o.vx)*l:(s.v-o.v)*Math.sign(c);if(u>12)for(let h of[s,o])Fo(null,h,lr(10,u*.35),0,9);if(i.royale&&(s.out||o.out))continue;if(Mt(c)<2.92){let h=(2.42-Mt(a))*.52*l;s.x-=h,o.x+=h,(o.vx-s.vx)*l<0&&(s.vx-=l*2,o.vx+=l*2)}else{let h=c>0?o:s,f=c>0?s:o;if(f.v>h.v){let d=(f.v-h.v)*.58;f.v-=d,h.v+=d*.8}f.s-=t*2,f.vx+=(f.x>h.x?1:-1)*t*18}}if(i.royale&&og(i),!i.test&&r.length>1){let s=null,o=0;for(let a of r)a.out||(s=a,o++);o===1&&!s.done&&(s.done=i.t,s.v=0)}}var ko=i=>i.slice().sort((e,t)=>e.out||t.out?e.out&&t.out?t.out-e.out:e.out?1:-1:e.done||t.done?e.done&&t.done?e.done-t.done:e.done?-1:1:t.s-e.s);var Jh=Dt/1e3,Zh=new Map;function Hd(i){let e="dr-solo-km-v1-"+i;if(Zh.has(e))return Zh.get(e);let t;try{t=JSON.parse(localStorage.getItem(e))}catch{}let n=Array.from({length:Jh},(s,o)=>Number.isFinite(t?.[o])&&t[o]>0?t[o]:null),r={key:e,best:n};return Zh.set(e,r),r}var Kh=i=>Hd(i).best[Jh-1];function Wd(i){let{key:e,best:t}=Hd(i),n=0,r=null,s=0;return{get improved(){return s},get latest(){return r},update(o,a){for(;n<Jh&&o>=(n+1)*1e3&&a>0;){let c=t[n],l=!c||a<c;if(l){c&&s++,t[n]=a;try{localStorage.setItem(e,JSON.stringify(t))}catch{}}r={km:++n,at:a,delta:c?a-c:null,record:l}}}}}var yp=0,Nu=1,_p=2;var da=1,bp=2,Di=3,fi=0,un=1,Gt=2,Qi=0,Zr=1,Sr=2,Fu=3,ku=4,Sp=5,yr=100,Mp=101,Tp=102,Ep=103,wp=104,Ap=200,Cp=201,Rp=202,Pp=203,Ec=204,wc=205,Ip=206,Dp=207,Lp=208,Up=209,Np=210,Fp=211,kp=212,Op=213,Bp=214,il=0,rl=1,sl=2,Jr=3,ol=4,al=5,cl=6,ll=7,hl=0,zp=1,Vp=2,er=0,Gp=1,Hp=2,Wp=3,Xp=4,qp=5,Yp=6,$p=7;var Ou=300,as=301,cs=302,so=303,ul=304,pa=306,di=1e3,vr=1001,wi=1002,Nn=1003,Zp=1004;var ma=1005;var nn=1006,fl=1007;var wn=1008;var xi=1009,Bu=1010,zu=1011,oo=1012,dl=1013,Li=1014,vi=1015,ao=1016,pl=1017,ml=1018,co=1020,Vu=35902,Gu=35899,Hu=1021,Wu=1022,An=1023,$s=1026,lo=1027,gl=1028,xl=1029,Xu=1030,vl=1031;var yl=1033,ga=33776,xa=33777,va=33778,ya=33779,_l=35840,bl=35841,Sl=35842,Ml=35843,Tl=36196,El=37492,wl=37496,Al=37808,Cl=37809,Rl=37810,Pl=37811,Il=37812,Dl=37813,Ll=37814,Ul=37815,Nl=37816,Fl=37817,kl=37818,Ol=37819,Bl=37820,zl=37821,Vl=36492,Gl=36494,Hl=36495,Wl=36283,Xl=36284,ql=36285,Yl=36286;var $o=2300,Ac=2301,Mc=2302,wu=2400,Au=2401,Cu=2402;var Jp=3200,Kp=3201;var $l=0,jp=1,yi="",Lt="srgb",Kr="srgb-linear",Zo="linear",_t="srgb";var $r=7680;var Ru=519,Qp=512,em=513,tm=514,qu=515,nm=516,im=517,rm=518,sm=519,Pu=35044,kn=35048;var Yu="300 es",hi=2e3,Jo=2001;var ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jh=Math.PI/180,Cc=180/Math.PI;function _a(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function fg(i,e){return(i%e+e)%e}function Qh(i,e,t){return(1-t)*i+t*e}function Oo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==m){let x=1-a,p=c*f+l*d+u*m+h*v,M=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let _=Math.sqrt(T),b=Math.atan2(_,p*M);x=Math.sin(x*b)/_,a=Math.sin(a*b)/_}let g=a*M;if(c=c*x+f*g,l=l*x+d*g,u=u*x+m*g,h=h*x+v*g,x===1-a){let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eu.copy(this).projectOnVector(e),this.sub(eu)}reflect(e){return this.sub(eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new k,Xd=new Fn,tt=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=r[0],x=r[3],p=r[6],M=r[1],T=r[4],g=r[7],_=r[2],b=r[5],A=r[8];return s[0]=o*v+a*M+c*_,s[3]=o*x+a*T+c*b,s[6]=o*p+a*g+c*A,s[1]=l*v+u*M+h*_,s[4]=l*x+u*T+h*b,s[7]=l*p+u*g+h*A,s[2]=f*v+d*M+m*_,s[5]=f*x+d*T+m*b,s[8]=f*p+d*g+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,m=t*h+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tu.makeScale(e,t)),this}rotate(e){return this.premultiply(tu.makeRotation(-e)),this}translate(e,t){return this.premultiply(tu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tu=new tt;function $u(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function om(){let i=Zs("canvas");return i.style.display="block",i}var qd={};function Js(i){i in qd||(qd[i]=!0,console.warn(i))}function am(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Yd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dg(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=Ys(r.r),r.g=Ys(r.g),r.b=Ys(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yi?Zo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:e,whitePoint:n,transfer:Zo,toXYZ:Yd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Yd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var ht=dg();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,Rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ls===void 0&&(Ls=Zs("canvas")),Ls.width=e.width,Ls.height=e.height;let r=Ls.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ki(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pg=0,Ks=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=_a(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(nu(r[o].image)):s.push(nu(r[o]))}else s=nu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function nu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mg=0,iu=new k,gn=class i extends ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vr,r=vr,s=nn,o=wn,a=An,c=xi,l=i.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=_a(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case wi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case wi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ou;gn.DEFAULT_ANISOTROPY=1;var Ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],x=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,g=(d+1)/2,_=(p+1)/2,b=(u+f)/4,A=(h+v)/4,C=(m+x)/4;return T>g&&T>_?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=b/n,s=A/n):g>_?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=b/r,s=C/r):_<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),n=A/s,r=C/s),this.set(n,r,s,t),this}let M=Math.sqrt((x-m)*(x-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(x-m)/M,this.y=(h-v)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new gn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ks(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Pc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ko=class extends gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(s,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),ec.subVectors(this.max,Bo),Us.subVectors(e.a,Bo),Ns.subVectors(e.b,Bo),Fs.subVectors(e.c,Bo),ur.subVectors(Ns,Us),fr.subVectors(Fs,Ns),Wr.subVectors(Us,Fs);let t=[0,-ur.z,ur.y,0,-fr.z,fr.y,0,-Wr.z,Wr.y,ur.z,0,-ur.x,fr.z,0,-fr.x,Wr.z,0,-Wr.x,-ur.y,ur.x,0,-fr.y,fr.x,0,-Wr.y,Wr.x,0];return!ru(t,Us,Ns,Fs,ec)||(t=[1,0,0,0,1,0,0,0,1],!ru(t,Us,Ns,Fs,ec))?!1:(tc.crossVectors(ur,fr),t=[tc.x,tc.y,tc.z],ru(t,Us,Ns,Fs,ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new k,new k,new k,new k,new k,new k,new k,new k],ai=new k,Qa=new Ai,Us=new k,Ns=new k,Fs=new k,ur=new k,fr=new k,Wr=new k,Bo=new k,ec=new k,tc=new k,Xr=new k;function ru(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Xr.fromArray(i,s);let a=r.x*Math.abs(Xr.x)+r.y*Math.abs(Xr.y)+r.z*Math.abs(Xr.z),c=e.dot(Xr),l=t.dot(Xr),u=n.dot(Xr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var gg=new Ai,zo=new k,su=new k,Ci=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(zo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(su)),this.expandByPoint(zo.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yi=new k,ou=new k,nc=new k,dr=new k,au=new k,ic=new k,cu=new k,js=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ou.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(ou);let s=e.distanceTo(t)*.5,o=-this.direction.dot(nc),a=dr.dot(this.direction),c=-dr.dot(nc),l=dr.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=s*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ou).addScaledVector(nc,f),d}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),r=Yi.dot(Yi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,r,s){au.subVectors(t,e),ic.subVectors(n,e),cu.crossVectors(au,ic);let o=this.direction.dot(cu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;dr.subVectors(this.origin,e);let c=a*this.direction.dot(ic.crossVectors(dr,ic));if(c<0)return null;let l=a*this.direction.dot(au.cross(dr));if(l<0||c+l>o)return null;let u=-a*dr.dot(cu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,x)}set(e,t,n,r,s,o,a,c,l,u,h,f,d,m,v,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ks.setFromMatrixColumn(e,0).length(),s=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xg,e,vg)}lookAt(e,t,n){let r=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),pr.crossVectors(n,Hn),pr.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),pr.crossVectors(n,Hn)),pr.normalize(),rc.crossVectors(Hn,pr),r[0]=pr.x,r[4]=rc.x,r[8]=Hn.x,r[1]=pr.y,r[5]=rc.y,r[9]=Hn.y,r[2]=pr.z,r[6]=rc.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],x=n[10],p=n[14],M=n[3],T=n[7],g=n[11],_=n[15],b=r[0],A=r[4],C=r[8],y=r[12],E=r[1],R=r[5],N=r[9],L=r[13],U=r[2],V=r[6],W=r[10],te=r[14],Y=r[3],re=r[7],se=r[11],ce=r[15];return s[0]=o*b+a*E+c*U+l*Y,s[4]=o*A+a*R+c*V+l*re,s[8]=o*C+a*N+c*W+l*se,s[12]=o*y+a*L+c*te+l*ce,s[1]=u*b+h*E+f*U+d*Y,s[5]=u*A+h*R+f*V+d*re,s[9]=u*C+h*N+f*W+d*se,s[13]=u*y+h*L+f*te+d*ce,s[2]=m*b+v*E+x*U+p*Y,s[6]=m*A+v*R+x*V+p*re,s[10]=m*C+v*N+x*W+p*se,s[14]=m*y+v*L+x*te+p*ce,s[3]=M*b+T*E+g*U+_*Y,s[7]=M*A+T*R+g*V+_*re,s[11]=M*C+T*N+g*W+_*se,s[15]=M*y+T*L+g*te+_*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],x=e[11],p=e[15];return m*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+x*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],x=e[14],p=e[15],M=h*x*l-v*f*l+v*c*d-a*x*d-h*c*p+a*f*p,T=m*f*l-u*x*l-m*c*d+o*x*d+u*c*p-o*f*p,g=u*v*l-m*h*l+m*a*d-o*v*d-u*a*p+o*h*p,_=m*h*c-u*v*c-m*a*f+o*v*f+u*a*x-o*h*x,b=t*M+n*T+r*g+s*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=M*A,e[1]=(v*f*s-h*x*s-v*r*d+n*x*d+h*r*p-n*f*p)*A,e[2]=(a*x*s-v*c*s+v*r*l-n*x*l-a*r*p+n*c*p)*A,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*A,e[4]=T*A,e[5]=(u*x*s-m*f*s+m*r*d-t*x*d-u*r*p+t*f*p)*A,e[6]=(m*c*s-o*x*s-m*r*l+t*x*l+o*r*p-t*c*p)*A,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*d+t*c*d)*A,e[8]=g*A,e[9]=(m*h*s-u*v*s-m*n*d+t*v*d+u*n*p-t*h*p)*A,e[10]=(o*v*s-m*a*s+m*n*l-t*v*l-o*n*p+t*a*p)*A,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*A,e[12]=_*A,e[13]=(u*v*r-m*h*r+m*n*f-t*v*f-u*n*x+t*h*x)*A,e[14]=(m*a*r-o*v*r-m*n*c+t*v*c+o*n*x-t*a*x)*A,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,m=s*h,v=o*u,x=o*h,p=a*h,M=c*l,T=c*u,g=c*h,_=n.x,b=n.y,A=n.z;return r[0]=(1-(v+p))*_,r[1]=(d+g)*_,r[2]=(m-T)*_,r[3]=0,r[4]=(d-g)*b,r[5]=(1-(f+p))*b,r[6]=(x+M)*b,r[7]=0,r[8]=(m+T)*A,r[9]=(x-M)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ks.set(r[0],r[1],r[2]).length(),o=ks.set(r[4],r[5],r[6]).length(),a=ks.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ci.copy(this);let l=1/s,u=1/o,h=1/a;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=hi,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),m,v;if(c)m=s/(o-s),v=o*s/(o-s);else if(a===hi)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Jo)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=hi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),m,v;if(c)m=1/(o-s),v=o/(o-s);else if(a===hi)m=-2/(o-s),v=-(o+s)/(o-s);else if(a===Jo)m=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new k,ci=new vt,xg=new k(0,0,0),vg=new k(1,1,1),pr=new k,rc=new k,Hn=new k,Zd=new vt,Jd=new Fn,xn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yg=0,Kd=new k,Os=new Fn,$i=new vt,sc=new k,Vo=new k,_g=new k,bg=new Fn,jd=new k(1,0,0),Qd=new k(0,1,0),ep=new k(0,0,1),tp={type:"added"},Sg={type:"removed"},Bs={type:"childadded",child:null},lu={type:"childremoved",child:null},zt=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=_a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new xn,n=new Fn,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new tt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ep,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sc.copy(e):sc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Vo,sc,this.up):$i.lookAt(sc,Vo,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),Os.setFromRotationMatrix($i),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tp),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sg),lu.child=e,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tp),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,_g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};zt.DEFAULT_UP=new k(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new k,Zi=new k,hu=new k,Ji=new k,zs=new k,Vs=new k,np=new k,uu=new k,fu=new k,du=new k,pu=new Ot,mu=new Ot,gu=new Ot,xr=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),li.subVectors(e,t),r.cross(li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){li.subVectors(r,t),Zi.subVectors(n,t),hu.subVectors(e,t);let o=li.dot(li),a=li.dot(Zi),c=li.dot(hu),l=Zi.dot(Zi),u=Zi.dot(hu),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ji.x),c.addScaledVector(o,Ji.y),c.addScaledVector(a,Ji.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(e,t),mu.fromBufferAttribute(e,n),gu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(pu,s.x),o.addScaledVector(mu,s.y),o.addScaledVector(gu,s.z),o}static isFrontFacing(e,t,n,r){return li.subVectors(n,t),Zi.subVectors(e,t),li.cross(Zi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),li.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;zs.subVectors(r,n),Vs.subVectors(s,n),uu.subVectors(e,n);let c=zs.dot(uu),l=Vs.dot(uu);if(c<=0&&l<=0)return t.copy(n);fu.subVectors(e,r);let u=zs.dot(fu),h=Vs.dot(fu);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(zs,o);du.subVectors(e,s);let d=zs.dot(du),m=Vs.dot(du);if(m>=0&&d<=m)return t.copy(s);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Vs,a);let x=u*m-d*h;if(x<=0&&h-u>=0&&d-m>=0)return np.subVectors(s,r),a=(h-u)/(h-u+(d-m)),t.copy(r).addScaledVector(np,a);let p=1/(x+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(zs,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},oc={h:0,s:0,l:0};function xu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=fg(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=xu(o,s,e+1/3),this.g=xu(o,s,e),this.b=xu(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Lt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=cm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ht.workingToColorSpace(pn.copy(this),e),Math.round(st(pn.r*255,0,255))*65536+Math.round(st(pn.g*255,0,255))*256+Math.round(st(pn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(pn.copy(this),t);let n=pn.r,r=pn.g,s=pn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Lt){ht.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,r=pn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(oc);let n=Qh(mr.h,oc.h,t),r=Qh(mr.s,oc.s,t),s=Qh(mr.l,oc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new qe;qe.NAMES=cm;var Mg=0,pi=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=_a(),this.name="",this.type="Material",this.blending=Zr,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=wc,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zr&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ec&&(n.blendSrc=this.blendSrc),this.blendDst!==wc&&(n.blendDst=this.blendDst),this.blendEquation!==yr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rn=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new k,ac=new ke,Tg=0,at=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Oo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Un(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array),r=Un(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array),r=Un(r,this.array),s=Un(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pu&&(e.usage=this.usage),e}};var Qo=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ea=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},Eg=0,ei=new vt,vu=new zt,Gs=new k,Wn=new Ai,Go=new Ai,tn=new k,yt=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=_a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($u(e)?ea:Qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new tt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return vu.lookAt(e),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Wn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Wn.min,Go.min),Wn.expandByPoint(tn),tn.addVectors(Wn.max,Go.max),Wn.expandByPoint(tn)):(Wn.expandByPoint(Go.min),Wn.expandByPoint(Go.max))}Wn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(tn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)tn.fromBufferAttribute(a,l),c&&(Gs.fromBufferAttribute(e,l),tn.add(Gs)),r=Math.max(r,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new k,c[C]=new k;let l=new k,u=new k,h=new k,f=new ke,d=new ke,m=new ke,v=new k,x=new k;function p(C,y,E){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,E),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,y),m.fromBufferAttribute(s,E),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(R),x.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(R),a[C].add(v),a[y].add(v),a[E].add(v),c[C].add(x),c[y].add(x),c[E].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,y=M.length;C<y;++C){let E=M[C],R=E.start,N=E.count;for(let L=R,U=R+N;L<U;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let T=new k,g=new k,_=new k,b=new k;function A(C){_.fromBufferAttribute(r,C),b.copy(_);let y=a[C];T.copy(y),T.sub(_.multiplyScalar(_.dot(y))).normalize(),g.crossVectors(b,y);let R=g.dot(c[C])<0?-1:1;o.setXYZW(C,T.x,T.y,T.z,R)}for(let C=0,y=M.length;C<y;++C){let E=M[C],R=E.start,N=E.count;for(let L=R,U=R+N;L<U;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new k,s=new k,o=new k,a=new k,c=new k,l=new k,u=new k,h=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),x=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let v=0,x=c.length;v<x;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new at(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ip=new vt,qr=new js,cc=new Ci,rp=new k,lc=new k,hc=new k,uc=new k,yu=new k,fc=new k,sp=new k,dc=new k,ft=class extends zt{constructor(e=new yt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){fc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(yu.fromBufferAttribute(h,e),o?fc.addScaledVector(yu,u):fc.addScaledVector(yu.sub(t),u))}t.add(fc)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(s),qr.copy(e.ray).recast(e.near),!(cc.containsPoint(qr.origin)===!1&&(qr.intersectSphere(cc,rp)===null||qr.origin.distanceToSquared(rp)>(e.far-e.near)**2))&&(ip.copy(s).invert(),qr.copy(e.ray).applyMatrix4(ip),!(n.boundingBox!==null&&qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let x=f[m],p=o[x.materialIndex],M=Math.max(x.start,d.start),T=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let g=M,_=T;g<_;g+=3){let b=a.getX(g),A=a.getX(g+1),C=a.getX(g+2);r=pc(this,p,e,n,l,u,h,b,A,C),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let x=m,p=v;x<p;x+=3){let M=a.getX(x),T=a.getX(x+1),g=a.getX(x+2);r=pc(this,o,e,n,l,u,h,M,T,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let x=f[m],p=o[x.materialIndex],M=Math.max(x.start,d.start),T=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let g=M,_=T;g<_;g+=3){let b=g,A=g+1,C=g+2;r=pc(this,p,e,n,l,u,h,b,A,C),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let x=m,p=v;x<p;x+=3){let M=x,T=x+1,g=x+2;r=pc(this,o,e,n,l,u,h,M,T,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function wg(i,e,t,n,r,s,o,a){let c;if(e.side===un?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===fi,a),c===null)return null;dc.copy(a),dc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(dc);return l<t.near||l>t.far?null:{distance:l,point:dc.clone(),object:i}}function pc(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,lc),i.getVertexPosition(c,hc),i.getVertexPosition(l,uc);let u=wg(i,e,t,n,lc,hc,uc,sp);if(u){let h=new k;xr.getBarycoord(sp,lc,hc,uc,h),r&&(u.uv=xr.getInterpolatedAttribute(r,a,c,l,h,new ke)),s&&(u.uv1=xr.getInterpolatedAttribute(s,a,c,l,h,new ke)),o&&(u.normal=xr.getInterpolatedAttribute(o,a,c,l,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};xr.getNormal(lc,hc,uc,f.normal),u.face=f,u.barycoord=h}return u}var Ri=class i extends yt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2));function m(v,x,p,M,T,g,_,b,A,C,y){let E=g/A,R=_/C,N=g/2,L=_/2,U=b/2,V=A+1,W=C+1,te=0,Y=0,re=new k;for(let se=0;se<W;se++){let ce=se*R-L;for(let Ie=0;Ie<V;Ie++){let Ke=Ie*E-N;re[v]=Ke*M,re[x]=ce*T,re[p]=U,l.push(re.x,re.y,re.z),re[v]=0,re[x]=0,re[p]=b>0?1:-1,u.push(re.x,re.y,re.z),h.push(Ie/A),h.push(1-se/C),te+=1}}for(let se=0;se<C;se++)for(let ce=0;ce<A;ce++){let Ie=f+ce+V*se,Ke=f+ce+V*(se+1),Ye=f+(ce+1)+V*(se+1),et=f+(ce+1)+V*se;c.push(Ie,Ke,et),c.push(Ke,Ye,et),Y+=6}a.addGroup(d,Y,y),d+=Y,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=ls(i[t]);for(let r in n)e[r]=n[r]}return e}function Ag(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var lm={clone:ls,merge:vn},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ta=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gr=new k,op=new ke,ap=new ke,mn=class extends ta{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cc*2*Math.atan(Math.tan(jh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,op,ap),t.subVectors(ap,op)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jh*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,Ws=1,Dc=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(Hs,Ws,e,t);r.layers=this.layers,this.add(r);let s=new mn(Hs,Ws,e,t);s.layers=this.layers,this.add(s);let o=new mn(Hs,Ws,e,t);o.layers=this.layers,this.add(o);let a=new mn(Hs,Ws,e,t);a.layers=this.layers,this.add(a);let c=new mn(Hs,Ws,e,t);c.layers=this.layers,this.add(c);let l=new mn(Hs,Ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},na=class extends gn{constructor(e=[],t=as,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lc=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new na(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ri(5,5,5),s=new Ut({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Qi});s.uniforms.tEquirect.value=t;let o=new ft(r,s),a=t.minFilter;return t.minFilter===wn&&(t.minFilter=nn),new Dc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ui=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pg={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),p=this._getHandJoint(l,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ia=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var eo=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var mi=class extends gn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Nn,u=Nn,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class extends at{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new vt,cp=new vt,mc=[],lp=new Ai,Ig=new vt,Ho=new ft,Wo=new Ci,Pi=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ig)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),lp.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Wo.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),e.ray.intersectsSphere(Wo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xs),cp.multiplyMatrices(n,Xs),Ho.matrixWorld=cp,Ho.raycast(e,mc);for(let o=0,a=mc.length;o<a;o++){let c=mc[o];c.instanceId=s,c.object=this,t.push(c)}mc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(r*this.count),r,this.count,gl,vi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_u=new k,Dg=new k,Lg=new tt,Ei=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_u.subVectors(n,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_u),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lg.getNormalMatrix(e),r=this.coplanarPoint(_u).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yr=new Ci,Ug=new ke(.5,.5),gc=new k,to=class{constructor(e=new Ei,t=new Ei,n=new Ei,r=new Ei,s=new Ei,o=new Ei){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],d=s[7],m=s[8],v=s[9],x=s[10],p=s[11],M=s[12],T=s[13],g=s[14],_=s[15];if(r[0].setComponents(l-o,d-u,p-m,_-M).normalize(),r[1].setComponents(l+o,d+u,p+m,_+M).normalize(),r[2].setComponents(l+a,d+h,p+v,_+T).normalize(),r[3].setComponents(l-a,d-h,p-v,_-T).normalize(),n)r[4].setComponents(c,f,x,g).normalize(),r[5].setComponents(l-c,d-f,p-x,_-g).normalize();else if(r[4].setComponents(l-c,d-f,p-x,_-g).normalize(),t===hi)r[5].setComponents(l+c,d+f,p+x,_+g).normalize();else if(t===Jo)r[5].setComponents(c,f,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);let t=Ug.distanceTo(e.center);return Yr.radius=.7071067811865476+t,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gc.x=r.normal.x>0?e.max.x:e.min.x,gc.y=r.normal.y>0?e.max.y:e.min.y,gc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var no=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uc=new k,Nc=new k,hp=new vt,Xo=new js,xc=new Ci,bu=new k,up=new k,Fc=class extends zt{constructor(e=new yt,t=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Uc.fromBufferAttribute(t,r-1),Nc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Uc.distanceTo(Nc);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(r),xc.radius+=s,e.ray.intersectsSphere(xc)===!1)return;hp.copy(r).invert(),Xo.copy(e.ray).applyMatrix4(hp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,x=m-1;v<x;v+=l){let p=u.getX(v),M=u.getX(v+1),T=vc(this,e,Xo,c,p,M,v);T&&t.push(T)}if(this.isLineLoop){let v=u.getX(m-1),x=u.getX(d),p=vc(this,e,Xo,c,v,x,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,x=m-1;v<x;v+=l){let p=vc(this,e,Xo,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=vc(this,e,Xo,c,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function vc(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Uc.fromBufferAttribute(a,r),Nc.fromBufferAttribute(a,s),t.distanceSqToSegment(Uc,Nc,bu,up)>n)return;bu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(bu);if(!(l<e.near||l>e.far))return{distance:l,point:up.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var fp=new k,dp=new k,ra=class extends Fc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)fp.fromBufferAttribute(t,r),dp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+fp.distanceTo(dp);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kc=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pp=new vt,Iu=new js,yc=new Ci,_c=new k,jr=class extends zt{constructor(e=new yt,t=new kc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),yc.radius+=s,e.ray.intersectsSphere(yc)===!1)return;pp.copy(r).invert(),Iu.copy(e.ray).applyMatrix4(pp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let x=l.getX(m);_c.fromBufferAttribute(h,x),mp(_c,x,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)_c.fromBufferAttribute(h,m),mp(_c,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function mp(i,e,t,n,r,s,o){let a=Iu.distanceSqToPoint(i);if(a<t){let c=new k;Iu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ni=class extends gn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class extends gn{constructor(e,t,n=Li,r,s,o,a=Nn,c=Nn,l,u=$s,h=1){if(u!==$s&&u!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sa=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var es=class i extends yt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],m=0,v=[],x=n/2,p=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function M(){let g=new k,_=new k,b=0,A=(t-e)/n;for(let C=0;C<=s;C++){let y=[],E=C/s,R=E*(t-e)+e;for(let N=0;N<=r;N++){let L=N/r,U=L*c+a,V=Math.sin(U),W=Math.cos(U);_.x=R*V,_.y=-E*n+x,_.z=R*W,h.push(_.x,_.y,_.z),g.set(V,A,W).normalize(),f.push(g.x,g.y,g.z),d.push(L,1-E),y.push(m++)}v.push(y)}for(let C=0;C<r;C++)for(let y=0;y<s;y++){let E=v[y][C],R=v[y+1][C],N=v[y+1][C+1],L=v[y][C+1];(e>0||y!==0)&&(u.push(E,R,L),b+=3),(t>0||y!==s-1)&&(u.push(R,N,L),b+=3)}l.addGroup(p,b,0),p+=b}function T(g){let _=m,b=new ke,A=new k,C=0,y=g===!0?e:t,E=g===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,x*E,0),f.push(0,E,0),d.push(.5,.5),m++;let R=m;for(let N=0;N<=r;N++){let U=N/r*c+a,V=Math.cos(U),W=Math.sin(U);A.x=y*W,A.y=x*E,A.z=y*V,h.push(A.x,A.y,A.z),f.push(0,E,0),b.x=V*.5+.5,b.y=W*.5*E+.5,d.push(b.x,b.y),m++}for(let N=0;N<r;N++){let L=_+N,U=R+N;g===!0?u.push(U,U+1,L):u.push(U+1,U,L),C+=3}l.addGroup(p,C,g===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ke:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,r=[],s=[],o=[],a=new k,c=new vt;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new k)}s[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(st(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(st(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},oa=class extends ii{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ke){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oc=class extends oa{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ju(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var bc=new k,Su=new Ju,Mu=new Ju,Tu=new Ju,ts=class extends ii{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(bc.subVectors(r[0],r[1]).add(r[0]),l=bc);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(bc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=bc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),x<1e-4&&(x=v),Su.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,x),Mu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,x),Tu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,x)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Mu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Tu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Su.calc(c),Mu.calc(c),Tu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gp(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Ng(i,e){let t=1-i;return t*t*e}function Fg(i,e){return 2*(1-i)*i*e}function kg(i,e){return i*i*e}function qo(i,e,t,n){return Ng(i,e)+Fg(i,t)+kg(i,n)}function Og(i,e){let t=1-i;return t*t*t*e}function Bg(i,e){let t=1-i;return 3*t*t*i*e}function zg(i,e){return 3*(1-i)*i*i*e}function Vg(i,e){return i*i*i*e}function Yo(i,e,t,n,r){return Og(i,e)+Bg(i,t)+zg(i,n)+Vg(i,r)}var Bc=class extends ii{constructor(e=new ke,t=new ke,n=new ke,r=new ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ke){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yo(e,r.x,s.x,o.x,a.x),Yo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zc=class extends ii{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yo(e,r.x,s.x,o.x,a.x),Yo(e,r.y,s.y,o.y,a.y),Yo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vc=class extends ii{constructor(e=new ke,t=new ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ke){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends ii{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends ii{constructor(e=new ke,t=new ke,n=new ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ke){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(qo(e,r.x,s.x,o.x),qo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends ii{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(qo(e,r.x,s.x,o.x),qo(e,r.y,s.y,o.y),qo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ke){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(gp(a,c.x,l.x,u.x,h.x),gp(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ke().fromArray(r))}return this}},Gg=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:ts,CubicBezierCurve:Bc,CubicBezierCurve3:zc,EllipseCurve:oa,LineCurve:Vc,LineCurve3:Gc,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:aa,SplineCurve:Wc});var ns=class i extends yt{constructor(e=[new ke(0,-.5),new ke(.5,0),new ke(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new k,f=new ke,d=new k,m=new k,v=new k,x=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:x=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-x,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:x=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let M=0;M<=t;M++){let T=n+M*u*r,g=Math.sin(T),_=Math.cos(T);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*g,h.y=e[b].y,h.z=e[b].x*_,o.push(h.x,h.y,h.z),f.x=M/t,f.y=b/(e.length-1),a.push(f.x,f.y);let A=c[3*b+0]*g,C=c[3*b+1],y=c[3*b+0]*_;l.push(A,C,y)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let g=T+M*e.length,_=g,b=g+e.length,A=g+e.length+1,C=g+1;s.push(_,b,C),s.push(A,C,b)}this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var sn=class i extends yt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],v=[],x=[];for(let p=0;p<u;p++){let M=p*f-o;for(let T=0;T<l;T++){let g=T*h-s;m.push(g,-M,0),v.push(0,0,1),x.push(T/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let T=M+l*p,g=M+l*(p+1),_=M+1+l*(p+1),b=M+1+l*p;d.push(T,g,b),d.push(g,_,b)}this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ii=class i extends yt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new k,f=new k,d=[],m=[],v=[],x=[];for(let p=0;p<=n;p++){let M=[],T=p/n,g=0;p===0&&o===0?g=.5/t:p===n&&c===Math.PI&&(g=-.5/t);for(let _=0;_<=t;_++){let b=_/t;h.x=-e*Math.cos(r+b*s)*Math.sin(o+T*a),h.y=e*Math.cos(o+T*a),h.z=e*Math.sin(r+b*s)*Math.sin(o+T*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),x.push(b+g,1-T),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let T=u[p][M+1],g=u[p][M],_=u[p+1][M],b=u[p+1][M+1];(p!==0||o>0)&&d.push(T,g,b),(p!==n-1||c<Math.PI)&&d.push(g,_,b)}this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ln=class i extends yt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new k,h=new k,f=new k;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let v=m/r*s,x=d/n*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(v),h.y=(e+t*Math.cos(x))*Math.sin(v),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,x=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,M=(r+1)*d+m;o.push(v,x,M),o.push(x,p,M)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var io=class i extends yt{constructor(e=new aa(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new ke,u=new k,h=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function v(){for(let T=0;T<t;T++)x(T);x(s===!1?t:0),M(),p()}function x(T){u=e.getPointAt(T/t,u);let g=o.normals[T],_=o.binormals[T];for(let b=0;b<=r;b++){let A=b/r*Math.PI*2,C=Math.sin(A),y=-Math.cos(A);c.x=y*g.x+C*_.x,c.y=y*g.y+C*_.y,c.z=y*g.z+C*_.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let T=1;T<=t;T++)for(let g=1;g<=r;g++){let _=(r+1)*(T-1)+(g-1),b=(r+1)*T+(g-1),A=(r+1)*T+g,C=(r+1)*(T-1)+g;m.push(_,b,C),m.push(b,A,C)}}function M(){for(let T=0;T<=t;T++)for(let g=0;g<=r;g++)l.x=T/t,l.y=g/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Gg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var hn=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ca=class extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xc=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qc=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var is=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yc=class extends is{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Au:s=e,a=2*t-n;break;case Cu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Au:o=e,c=2*n-t;break;case Cu:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),v=m*m,x=v*m,p=-f*x+2*f*v-f*m,M=(1+f)*x+(-1.5-2*f)*v+(-.5+f)*m+1,T=(-1-d)*x+(1.5+d)*v+.5*m,g=d*x-d*v;for(let _=0;_!==a;++_)s[_]=p*o[u+_]+M*o[l+_]+T*o[c+_]+g*o[h+_];return s}},$c=class extends is{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},Zc=class extends is{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sc(t,this.TimeBufferType),this.values=Sc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sc(e.times,Array),values:Sc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $o:t=this.InterpolantFactoryMethodDiscrete;break;case Ac:t=this.InterpolantFactoryMethodLinear;break;case Mc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Hg(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Mc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Ac;var _r=class extends Xn{constructor(e,t,n){super(e,t,n)}};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=$o;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};Jc.prototype.ValueTypeName="color";var Kc=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};Kc.prototype.ValueTypeName="number";var jc=class extends is{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Fn.slerpFlat(s,0,o,l-a,o,l,c);return s}},la=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Xn{constructor(e,t,n){super(e,t,n)}};br.prototype.ValueTypeName="string";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=$o;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};Qc.prototype.ValueTypeName="vector";var Tc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},el=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hm=new el,ro=class{constructor(e){this.manager=e!==void 0?e:hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=new WeakMap,tl=class extends ro{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Tc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=qs.get(o);h===void 0&&(h=[],qs.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=Zs("img");function c(){u(),t&&t(this);let h=qs.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}qs.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),Tc.remove(`image:${e}`);let f=qs.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}qs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Tc.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var rs=class extends ro{constructor(e){super(e)}load(e,t,n,r){let s=new gn,o=new tl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ha=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ua=class extends ha{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eu=new vt,xp=new k,vp=new k,Du=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(xp),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ss=class extends ta{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lu=class extends Du{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Lu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var os=class extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var nl=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ku="\\[\\]\\.:\\/",Wg=new RegExp("["+Ku+"]","g"),ju="[^"+Ku+"]",Xg="[^"+Ku.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",ju),Yg=/(WCOD+)?/.source.replace("WCOD",Xg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Jg=new RegExp("^"+qg+Yg+$g+Zg+"$"),Kg=["material","materials","bones","map"],Uu=class{constructor(e,t,n){let r=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(e){let t=Jg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Kg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Uu;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a2=new Float32Array(1);function Qu(i,e,t,n){let r=jg(n);switch(t){case Hu:return i*e;case gl:return i*e/r.components*r.byteLength;case xl:return i*e/r.components*r.byteLength;case Xu:return i*e*2/r.components*r.byteLength;case vl:return i*e*2/r.components*r.byteLength;case Wu:return i*e*3/r.components*r.byteLength;case An:return i*e*4/r.components*r.byteLength;case yl:return i*e*4/r.components*r.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:case Ml:return Math.max(i,16)*Math.max(e,8)/4;case _l:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case Tl:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vl:case Gl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jg(i){switch(i){case xi:case Bu:return{byteLength:1,components:1};case oo:case zu:case ao:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Li:case dl:case vi:return{byteLength:4,components:1};case Vu:case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Um(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function s1(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var o1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a1=`#ifdef USE_ALPHAHASH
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
#endif`,c1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f1=`#ifdef USE_AOMAP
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
#endif`,d1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p1=`#ifdef USE_BATCHING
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
#endif`,m1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y1=`#ifdef USE_IRIDESCENCE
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
#endif`,_1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,R1=`#define PI 3.141592653589793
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
} // validated`,P1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,I1=`vec3 transformedNormal = objectNormal;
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
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F1="gl_FragColor = linearToOutputTexel( gl_FragColor );",k1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y1=`#ifdef USE_GRADIENTMAP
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
}`,$1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K1=`uniform bool receiveShadow;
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
#endif`,j1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,rx=`struct PhysicalMaterial {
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
}`,sx=`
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mx=`#if defined( USE_POINTS_UV )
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
#endif`,gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cx=`#ifdef USE_NORMALMAP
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
#endif`,Rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wx=`float getShadowMask() {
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
}`,Xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,fv=`#if DEPTH_PACKING == 3200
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
}`,dv=`#define DISTANCE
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
}`,pv=`#define DISTANCE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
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
}`,vv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,bv=`#define LAMBERT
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
}`,Sv=`#define LAMBERT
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
}`,Mv=`#define MATCAP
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
}`,Tv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,wv=`#define NORMAL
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
}`,Av=`#define PHONG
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
}`,Cv=`#define PHONG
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
}`,Rv=`#define STANDARD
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
}`,Pv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Dv=`#define TOON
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
}`,Lv=`uniform float size;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Fv=`uniform vec3 color;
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
}`,kv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:o1,alphahash_pars_fragment:a1,alphamap_fragment:c1,alphamap_pars_fragment:l1,alphatest_fragment:h1,alphatest_pars_fragment:u1,aomap_fragment:f1,aomap_pars_fragment:d1,batching_pars_vertex:p1,batching_vertex:m1,begin_vertex:g1,beginnormal_vertex:x1,bsdfs:v1,iridescence_fragment:y1,bumpmap_pars_fragment:_1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:S1,clipping_planes_pars_vertex:M1,clipping_planes_vertex:T1,color_fragment:E1,color_pars_fragment:w1,color_pars_vertex:A1,color_vertex:C1,common:R1,cube_uv_reflection_fragment:P1,defaultnormal_vertex:I1,displacementmap_pars_vertex:D1,displacementmap_vertex:L1,emissivemap_fragment:U1,emissivemap_pars_fragment:N1,colorspace_fragment:F1,colorspace_pars_fragment:k1,envmap_fragment:O1,envmap_common_pars_fragment:B1,envmap_pars_fragment:z1,envmap_pars_vertex:V1,envmap_physical_pars_fragment:j1,envmap_vertex:G1,fog_vertex:H1,fog_pars_vertex:W1,fog_fragment:X1,fog_pars_fragment:q1,gradientmap_pars_fragment:Y1,lightmap_pars_fragment:$1,lights_lambert_fragment:Z1,lights_lambert_pars_fragment:J1,lights_pars_begin:K1,lights_toon_fragment:Q1,lights_toon_pars_fragment:ex,lights_phong_fragment:tx,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:rx,lights_fragment_begin:sx,lights_fragment_maps:ox,lights_fragment_end:ax,logdepthbuf_fragment:cx,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:fx,map_pars_fragment:dx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:xx,morphinstance_vertex:vx,morphcolor_vertex:yx,morphnormal_vertex:_x,morphtarget_pars_vertex:bx,morphtarget_vertex:Sx,normal_fragment_begin:Mx,normal_fragment_maps:Tx,normal_pars_fragment:Ex,normal_pars_vertex:wx,normal_vertex:Ax,normalmap_pars_fragment:Cx,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Ix,iridescence_pars_fragment:Dx,opaque_fragment:Lx,packing:Ux,premultiplied_alpha_fragment:Nx,project_vertex:Fx,dithering_fragment:kx,dithering_pars_fragment:Ox,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Hx,shadowmask_pars_fragment:Wx,skinbase_vertex:Xx,skinning_pars_vertex:qx,skinning_vertex:Yx,skinnormal_vertex:$x,specularmap_fragment:Zx,specularmap_pars_fragment:Jx,tonemapping_fragment:Kx,tonemapping_pars_fragment:jx,transmission_fragment:Qx,transmission_pars_fragment:ev,uv_pars_fragment:tv,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:rv,background_vert:sv,background_frag:ov,backgroundCube_vert:av,backgroundCube_frag:cv,cube_vert:lv,cube_frag:hv,depth_vert:uv,depth_frag:fv,distanceRGBA_vert:dv,distanceRGBA_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:xv,linedashed_frag:vv,meshbasic_vert:yv,meshbasic_frag:_v,meshlambert_vert:bv,meshlambert_frag:Sv,meshmatcap_vert:Mv,meshmatcap_frag:Tv,meshnormal_vert:Ev,meshnormal_frag:wv,meshphong_vert:Av,meshphong_frag:Cv,meshphysical_vert:Rv,meshphysical_frag:Pv,meshtoon_vert:Iv,meshtoon_frag:Dv,points_vert:Lv,points_frag:Uv,shadow_vert:Nv,shadow_frag:Fv,sprite_vert:kv,sprite_frag:Ov},we={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ui={basic:{uniforms:vn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:vn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new qe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:vn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:vn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:vn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new qe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:vn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:vn([we.points,we.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:vn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:vn([we.common,we.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:vn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:vn([we.sprite,we.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:vn([we.common,we.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:vn([we.lights,we.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Ui.physical={uniforms:vn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Zl={r:0,b:0,g:0},hs=new xn,Bv=new vt;function zv(i,e,t,n,r,s,o){let a=new qe(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function m(T){let g=T.isScene===!0?T.background:null;return g&&g.isTexture&&(g=(T.backgroundBlurriness>0?t:e).get(g)),g}function v(T){let g=!1,_=m(T);_===null?p(a,c):_&&_.isColor&&(p(_,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,g){let _=m(g);_&&(_.isCubeTexture||_.mapping===pa)?(u===void 0&&(u=new ft(new Ri(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:ls(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),hs.copy(g.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(hs)),u.material.toneMapped=ht.getTransfer(_.colorSpace)!==_t,(h!==_||f!==_.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ft(new sn(2,2),new Ut({name:"BackgroundMaterial",uniforms:ls(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=ht.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,g){T.getRGB(Zl,Zu(i)),n.buffers.color.setClear(Zl.r,Zl.g,Zl.b,g,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,g=1){a.set(T),c=g,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:v,addToRenderList:x,dispose:M}}function Vv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(E,R,N,L,U){let V=!1,W=h(L,N,R);s!==W&&(s=W,l(s.object)),V=d(E,L,N,U),V&&m(E,L,N,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,g(E,R,N,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,R,N){let L=N.wireframe===!0,U=n[E.id];U===void 0&&(U={},n[E.id]=U);let V=U[R.id];V===void 0&&(V={},U[R.id]=V);let W=V[L];return W===void 0&&(W=f(c()),V[L]=W),W}function f(E){let R=[],N=[],L=[];for(let U=0;U<t;U++)R[U]=0,N[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:L,object:E,attributes:{},index:null}}function d(E,R,N,L){let U=s.attributes,V=R.attributes,W=0,te=N.getAttributes();for(let Y in te)if(te[Y].location>=0){let se=U[Y],ce=V[Y];if(ce===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(ce=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(ce=E.instanceColor)),se===void 0||se.attribute!==ce||ce&&se.data!==ce.data)return!0;W++}return s.attributesNum!==W||s.index!==L}function m(E,R,N,L){let U={},V=R.attributes,W=0,te=N.getAttributes();for(let Y in te)if(te[Y].location>=0){let se=V[Y];se===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(se=E.instanceColor));let ce={};ce.attribute=se,se&&se.data&&(ce.data=se.data),U[Y]=ce,W++}s.attributes=U,s.attributesNum=W,s.index=L}function v(){let E=s.newAttributes;for(let R=0,N=E.length;R<N;R++)E[R]=0}function x(E){p(E,0)}function p(E,R){let N=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;N[E]=1,L[E]===0&&(i.enableVertexAttribArray(E),L[E]=1),U[E]!==R&&(i.vertexAttribDivisor(E,R),U[E]=R)}function M(){let E=s.newAttributes,R=s.enabledAttributes;for(let N=0,L=R.length;N<L;N++)R[N]!==E[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function T(E,R,N,L,U,V,W){W===!0?i.vertexAttribIPointer(E,R,N,U,V):i.vertexAttribPointer(E,R,N,L,U,V)}function g(E,R,N,L){v();let U=L.attributes,V=N.getAttributes(),W=R.defaultAttributeValues;for(let te in V){let Y=V[te];if(Y.location>=0){let re=U[te];if(re===void 0&&(te==="instanceMatrix"&&E.instanceMatrix&&(re=E.instanceMatrix),te==="instanceColor"&&E.instanceColor&&(re=E.instanceColor)),re!==void 0){let se=re.normalized,ce=re.itemSize,Ie=e.get(re);if(Ie===void 0)continue;let Ke=Ie.buffer,Ye=Ie.type,et=Ie.bytesPerElement,ne=Ye===i.INT||Ye===i.UNSIGNED_INT||re.gpuType===dl;if(re.isInterleavedBufferAttribute){let K=re.data,H=K.stride,me=re.offset;if(K.isInstancedInterleavedBuffer){for(let he=0;he<Y.locationSize;he++)p(Y.location+he,K.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<Y.locationSize;he++)x(Y.location+he);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let he=0;he<Y.locationSize;he++)T(Y.location+he,ce/Y.locationSize,Ye,se,H*et,(me+ce/Y.locationSize*he)*et,ne)}else{if(re.isInstancedBufferAttribute){for(let K=0;K<Y.locationSize;K++)p(Y.location+K,re.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let K=0;K<Y.locationSize;K++)x(Y.location+K);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let K=0;K<Y.locationSize;K++)T(Y.location+K,ce/Y.locationSize,Ye,se,ce*et,ce/Y.locationSize*K*et,ne)}}else if(W!==void 0){let se=W[te];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(Y.location,se);break;case 3:i.vertexAttrib3fv(Y.location,se);break;case 4:i.vertexAttrib4fv(Y.location,se);break;default:i.vertexAttrib1fv(Y.location,se)}}}}M()}function _(){C();for(let E in n){let R=n[E];for(let N in R){let L=R[N];for(let U in L)u(L[U].object),delete L[U];delete R[N]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let N in R){let L=R[N];for(let U in L)u(L[U].object),delete L[U];delete R[N]}delete n[E.id]}function A(E){for(let R in n){let N=n[R];if(N[E.id]===void 0)continue;let L=N[E.id];for(let U in L)u(L[U].object),delete L[U];delete N[E.id]}}function C(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:_,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:x,disableUnusedAttributes:M}}function Gv(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Hv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==An&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===ao&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==xi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vi&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:g,vertexTextures:_,maxSamples:b}}function Wv(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Ei,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,x=h.clipShadows,p=i.get(h);if(!r||m===null||m.length===0||s&&!x)s?u(null):l();else{let M=s?0:n,T=M*4,g=p.clippingState||null;c.value=g,g=u(m,f,T,d);for(let _=0;_!==T;++_)g[_]=t[_];p.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,x=null;if(v!==0){if(x=c.value,m!==!0||x===null){let p=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let T=0,g=d;T!==v;++T,g+=4)o.copy(h[T]).applyMatrix4(M,a),o.normal.toArray(x,g),x[g+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function Xv(i){let e=new WeakMap;function t(o,a){return a===so?o.mapping=as:a===ul&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===so||a===ul)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Lc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var uo=4,um=[.125,.215,.35,.446,.526,.582],ds=20,ef=new ss,fm=new qe,tf=null,nf=0,rf=0,sf=!1,fs=(1+Math.sqrt(5))/2,ho=1/fs,dm=[new k(-fs,ho,0),new k(fs,ho,0),new k(-ho,0,fs),new k(ho,0,fs),new k(0,fs,-ho),new k(0,fs,ho),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],qv=new k,jl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=qv}=s;tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tf,nf,rf),this._renderer.xr.enabled=sf,e.scissorTest=!1,Jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:ao,format:An,colorSpace:Kr,depthBuffer:!1},r=pm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yv(s)),this._blurMaterial=$v(s,e,t)}return r}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,ef)}_sceneToCubeUV(e,t,n,r,s){let c=new mn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(fm),h.toneMapping=er,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let v=new rn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new ft(new Ri,v),p=!1,M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,p=!0):(v.color.copy(fm),p=!0);for(let T=0;T<6;T++){let g=T%3;g===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[T],s.y,s.z)):g===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[T]));let _=this._cubeSize;Jl(r,g*_,T>2?_:0,_,_),h.setRenderTarget(r),p&&h.render(x,c),h.render(e,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===as||e.mapping===cs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Jl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ef)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=dm[(r-s-1)%dm.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ft(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ds-1),v=s/m,x=isFinite(s)?1+Math.floor(u*v):ds;x>ds&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ds}`);let p=[],M=0;for(let A=0;A<ds;++A){let C=A/v,y=Math.exp(-C*C/2);p.push(y),A===0?M+=y:A<x&&(M+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=m,f.mipInt.value=T-n;let g=this._sizeLods[r],_=3*g*(r>T-uo?r-T+uo:0),b=4*(this._cubeSize-g);Jl(t,_,b,3*g,2*g),c.setRenderTarget(t),c.render(h,ef)}};function Yv(i){let e=[],t=[],n=[],r=i,s=i-uo+1+um.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-uo?c=um[o-i+uo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,x=2,p=1,M=new Float32Array(v*m*d),T=new Float32Array(x*m*d),g=new Float32Array(p*m*d);for(let b=0;b<d;b++){let A=b%3*2/3-1,C=b>2?0:-1,y=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];M.set(y,v*m*b),T.set(f,x*m*b);let E=[b,b,b,b,b,b];g.set(E,p*m*b)}let _=new yt;_.setAttribute("position",new at(M,v)),_.setAttribute("uv",new at(T,x)),_.setAttribute("faceIndex",new at(g,p)),e.push(_),r>uo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pm(i,e,t){let n=new ti(i,e,t);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function $v(i,e,t){let n=new Float32Array(ds),r=new k(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mf(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function mm(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function gm(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function mf(){return`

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
	`}function Zv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===so||c===ul,u=c===as||c===cs;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new jl(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new jl(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Kv(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,v=0;if(d!==null){let M=d.array;v=d.version;for(let T=0,g=M.length;T<g;T+=3){let _=M[T+0],b=M[T+1],A=M[T+2];f.push(_,b,b,A,A,_)}}else if(m!==void 0){let M=m.array;v=m.version;for(let T=0,g=M.length/3-1;T<g;T+=3){let _=T+0,b=T+1,A=T+2;f.push(_,b,b,A,A,_)}}else return;let x=new($u(f)?ea:Qo)(f,1);x.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,x)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function jv(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function h(f,d,m,v){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*v[M];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Qv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ey(i,e,t){let n=new WeakMap,r=new Ot;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let g=a.attributes.position.count*T,_=1;g>e.maxTextureSize&&(_=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let b=new Float32Array(g*_*4*h),A=new Ko(b,g,_,h);A.type=vi,A.needsUpdate=!0;let C=T*4;for(let E=0;E<h;E++){let R=x[E],N=p[E],L=M[E],U=g*_*4*E;for(let V=0;V<R.count;V++){let W=V*C;d===!0&&(r.fromBufferAttribute(R,V),b[U+W+0]=r.x,b[U+W+1]=r.y,b[U+W+2]=r.z,b[U+W+3]=0),m===!0&&(r.fromBufferAttribute(N,V),b[U+W+4]=r.x,b[U+W+5]=r.y,b[U+W+6]=r.z,b[U+W+7]=0),v===!0&&(r.fromBufferAttribute(L,V),b[U+W+8]=r.x,b[U+W+9]=r.y,b[U+W+10]=r.z,b[U+W+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:A,size:new ke(g,_)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function ty(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Nm=new gn,xm=new Qr(1,1),Fm=new Ko,km=new Ic,Om=new na,vm=[],ym=[],_m=new Float32Array(16),bm=new Float32Array(9),Sm=new Float32Array(4);function po(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=vm[r];if(s===void 0&&(s=new Float32Array(r),vm[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eh(i,e){let t=ym[e];t===void 0&&(t=new Int32Array(e),ym[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function oy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Sm.set(n),i.uniformMatrix2fv(this.addr,!1,Sm),Yt(t,n)}}function ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;bm.set(n),i.uniformMatrix3fv(this.addr,!1,bm),Yt(t,n)}}function cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;_m.set(n),i.uniformMatrix4fv(this.addr,!1,_m),Yt(t,n)}}function ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function xy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(xm.compareFunction=qu,s=xm):s=Nm,t.setTexture2D(e||s,r)}function vy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||km,r)}function yy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Om,r)}function _y(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Fm,r)}function by(i){switch(i){case 5126:return ny;case 35664:return iy;case 35665:return ry;case 35666:return sy;case 35674:return oy;case 35675:return ay;case 35676:return cy;case 5124:case 35670:return ly;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return fy;case 5125:return dy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return _y}}function Sy(i,e){i.uniform1fv(this.addr,e)}function My(i,e){let t=po(e,this.size,2);i.uniform2fv(this.addr,t)}function Ty(i,e){let t=po(e,this.size,3);i.uniform3fv(this.addr,t)}function Ey(i,e){let t=po(e,this.size,4);i.uniform4fv(this.addr,t)}function wy(i,e){let t=po(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ay(i,e){let t=po(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cy(i,e){let t=po(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ry(i,e){i.uniform1iv(this.addr,e)}function Py(i,e){i.uniform2iv(this.addr,e)}function Iy(i,e){i.uniform3iv(this.addr,e)}function Dy(i,e){i.uniform4iv(this.addr,e)}function Ly(i,e){i.uniform1uiv(this.addr,e)}function Uy(i,e){i.uniform2uiv(this.addr,e)}function Ny(i,e){i.uniform3uiv(this.addr,e)}function Fy(i,e){i.uniform4uiv(this.addr,e)}function ky(i,e,t){let n=this.cache,r=e.length,s=eh(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Nm,s[o])}function Oy(i,e,t){let n=this.cache,r=e.length,s=eh(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||km,s[o])}function By(i,e,t){let n=this.cache,r=e.length,s=eh(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Om,s[o])}function zy(i,e,t){let n=this.cache,r=e.length,s=eh(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Yt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Fm,s[o])}function Vy(i){switch(i){case 5126:return Sy;case 35664:return My;case 35665:return Ty;case 35666:return Ey;case 35674:return wy;case 35675:return Ay;case 35676:return Cy;case 5124:case 35670:return Ry;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return Dy;case 5125:return Ly;case 36294:return Uy;case 36295:return Ny;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return zy}}var af=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=by(t.type)}},cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vy(t.type)}},lf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},of=/(\w+)(\])?(\[|\.)?/g;function Mm(i,e){i.seq.push(e),i.map[e.id]=e}function Gy(i,e,t){let n=i.name,r=n.length;for(of.lastIndex=0;;){let s=of.exec(n),o=of.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Mm(t,l===void 0?new af(a,i,e):new cf(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new lf(a),Mm(t,h)),t=h}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Gy(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Tm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Hy=37297,Wy=0;function Xy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Em=new tt;function qy(i){ht._getMatrix(Em,ht.workingColorSpace,i);let e=`mat3( ${Em.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Zo:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Xy(i.getShaderSource(e),a)}else return s}function Yy(i,e){let t=qy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $y(i,e){let t;switch(e){case Gp:t="Linear";break;case Hp:t="Reinhard";break;case Wp:t="Cineon";break;case Xp:t="ACESFilmic";break;case Yp:t="AgX";break;case $p:t="Neutral";break;case qp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new k;function Zy(){ht.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function Ky(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ba(i){return i!==""}function Am(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(i){return i.replace(Qy,t_)}var e_=new Map;function t_(i,e){let t=nt[e];if(t===void 0){let n=e_.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hf(t)}var n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(i){return i.replace(n_,i_)}function i_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function r_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===da?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function s_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case cs:e="ENVMAP_TYPE_CUBE";break;case pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cs&&(e="ENVMAP_MODE_REFRACTION"),e}function a_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hl:e="ENVMAP_BLENDING_MULTIPLY";break;case zp:e="ENVMAP_BLENDING_MIX";break;case Vp:e="ENVMAP_BLENDING_ADD";break}return e}function c_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function l_(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=r_(t),l=s_(t),u=o_(t),h=a_(t),f=c_(t),d=Jy(t),m=Ky(s),v=r.createProgram(),x,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ba).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ba).join(`
`),p.length>0&&(p+=`
`)):(x=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),p=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==er?"#define TONE_MAPPING":"",t.toneMapping!==er?nt.tonemapping_pars_fragment:"",t.toneMapping!==er?$y("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Yy("linearToOutputTexel",t.outputColorSpace),Zy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ba).join(`
`)),o=hf(o),o=Am(o,t),o=Cm(o,t),a=hf(a),a=Am(a,t),a=Cm(a,t),o=Rm(o),a=Rm(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=M+x+o,g=M+p+a,_=Tm(r,r.VERTEX_SHADER,T),b=Tm(r,r.FRAGMENT_SHADER,g);r.attachShader(v,_),r.attachShader(v,b),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(v)||"",L=r.getShaderInfoLog(_)||"",U=r.getShaderInfoLog(b)||"",V=N.trim(),W=L.trim(),te=U.trim(),Y=!0,re=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,_,b);else{let se=wm(r,_,"vertex"),ce=wm(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+se+`
`+ce)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(W===""||te==="")&&(re=!1);re&&(R.diagnostics={runnable:Y,programLog:V,vertexShader:{log:W,prefix:x},fragmentShader:{log:te,prefix:p}})}r.deleteShader(_),r.deleteShader(b),C=new fo(r,v),y=jy(r,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(v,Hy)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=b,this}var h_=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ff(e),t.set(e,n)),n}},ff=class{constructor(e){this.id=h_++,this.code=e,this.usedTimes=0}};function u_(i,e,t,n,r,s,o){let a=new jo,c=new uf,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,E,R,N,L){let U=N.fog,V=L.geometry,W=y.isMeshStandardMaterial?N.environment:null,te=(y.isMeshStandardMaterial?t:e).get(y.envMap||W),Y=te&&te.mapping===pa?te.image.height:null,re=m[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ce=se!==void 0?se.length:0,Ie=0;V.morphAttributes.position!==void 0&&(Ie=1),V.morphAttributes.normal!==void 0&&(Ie=2),V.morphAttributes.color!==void 0&&(Ie=3);let Ke,Ye,et,ne;if(re){let xt=Ui[re];Ke=xt.vertexShader,Ye=xt.fragmentShader}else Ke=y.vertexShader,Ye=y.fragmentShader,c.update(y),et=c.getVertexShaderID(y),ne=c.getFragmentShaderID(y);let K=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),me=L.isInstancedMesh===!0,he=L.isBatchedMesh===!0,Me=!!y.map,P=!!y.matcap,w=!!te,O=!!y.aoMap,q=!!y.lightMap,$=!!y.bumpMap,J=!!y.normalMap,ie=!!y.displacementMap,B=!!y.emissiveMap,fe=!!y.metalnessMap,le=!!y.roughnessMap,Ce=y.anisotropy>0,D=y.clearcoat>0,S=y.dispersion>0,F=y.iridescence>0,Z=y.sheen>0,ae=y.transmission>0,ee=Ce&&!!y.anisotropyMap,Re=D&&!!y.clearcoatMap,de=D&&!!y.clearcoatNormalMap,Ne=D&&!!y.clearcoatRoughnessMap,ze=F&&!!y.iridescenceMap,pe=F&&!!y.iridescenceThicknessMap,Te=Z&&!!y.sheenColorMap,He=Z&&!!y.sheenRoughnessMap,Fe=!!y.specularMap,Ee=!!y.specularColorMap,je=!!y.specularIntensityMap,z=ae&&!!y.transmissionMap,xe=ae&&!!y.thicknessMap,be=!!y.gradientMap,De=!!y.alphaMap,ge=y.alphaTest>0,oe=!!y.alphaHash,Be=!!y.extensions,Qe=er;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let wt={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:Ke,fragmentShader:Ye,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:ne,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:he,batchingColor:he&&L._colorsTexture!==null,instancing:me,instancingColor:me&&L.instanceColor!==null,instancingMorph:me&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Kr,alphaToCoverage:!!y.alphaToCoverage,map:Me,matcap:P,envMap:w,envMapMode:w&&te.mapping,envMapCubeUVHeight:Y,aoMap:O,lightMap:q,bumpMap:$,normalMap:J,displacementMap:f&&ie,emissiveMap:B,normalMapObjectSpace:J&&y.normalMapType===jp,normalMapTangentSpace:J&&y.normalMapType===$l,metalnessMap:fe,roughnessMap:le,anisotropy:Ce,anisotropyMap:ee,clearcoat:D,clearcoatMap:Re,clearcoatNormalMap:de,clearcoatRoughnessMap:Ne,dispersion:S,iridescence:F,iridescenceMap:ze,iridescenceThicknessMap:pe,sheen:Z,sheenColorMap:Te,sheenRoughnessMap:He,specularMap:Fe,specularColorMap:Ee,specularIntensityMap:je,transmission:ae,transmissionMap:z,thicknessMap:xe,gradientMap:be,opaque:y.transparent===!1&&y.blending===Zr&&y.alphaToCoverage===!1,alphaMap:De,alphaTest:ge,alphaHash:oe,combine:y.combine,mapUv:Me&&v(y.map.channel),aoMapUv:O&&v(y.aoMap.channel),lightMapUv:q&&v(y.lightMap.channel),bumpMapUv:$&&v(y.bumpMap.channel),normalMapUv:J&&v(y.normalMap.channel),displacementMapUv:ie&&v(y.displacementMap.channel),emissiveMapUv:B&&v(y.emissiveMap.channel),metalnessMapUv:fe&&v(y.metalnessMap.channel),roughnessMapUv:le&&v(y.roughnessMap.channel),anisotropyMapUv:ee&&v(y.anisotropyMap.channel),clearcoatMapUv:Re&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:He&&v(y.sheenRoughnessMap.channel),specularMapUv:Fe&&v(y.specularMap.channel),specularColorMapUv:Ee&&v(y.specularColorMap.channel),specularIntensityMapUv:je&&v(y.specularIntensityMap.channel),transmissionMapUv:z&&v(y.transmissionMap.channel),thicknessMapUv:xe&&v(y.thicknessMap.channel),alphaMapUv:De&&v(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(J||Ce),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Me||De),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:H,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ie,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Me&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:B&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Gt,flipSided:y.side===un,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Be&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&y.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function p(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)E.push(R),E.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(M(E,y),T(E,y),E.push(i.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function M(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function T(y,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),y.push(a.mask)}function g(y){let E=m[y.type],R;if(E){let N=Ui[E];R=lm.clone(N.uniforms)}else R=y.uniforms;return R}function _(y,E){let R;for(let N=0,L=u.length;N<L;N++){let U=u[N];if(U.cacheKey===E){R=U,++R.usedTimes;break}}return R===void 0&&(R=new l_(i,E,y,s),u.push(R)),R}function b(y){if(--y.usedTimes===0){let E=u.indexOf(y);u[E]=u[u.length-1],u.pop(),y.destroy()}}function A(y){c.remove(y)}function C(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:g,acquireProgram:_,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:C}}function f_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function d_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Im(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dm(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,m,v,x){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:x},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=x),e++,p}function a(h,f,d,m,v,x){let p=o(h,f,d,m,v,x);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(h,f,d,m,v,x){let p=o(h,f,d,m,v,x);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||d_),n.length>1&&n.sort(f||Im),r.length>1&&r.sort(f||Im)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function p_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Dm,i.set(n,[o])):r>=s.length?(o=new Dm,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function m_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new qe};break;case"SpotLight":t={position:new k,direction:new k,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function g_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var x_=0;function v_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y_(i){let e=new m_,t=g_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let r=new k,s=new vt,o=new vt;function a(l){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,m=0,v=0,x=0,p=0,M=0,T=0,g=0,_=0,b=0,A=0;l.sort(v_);for(let y=0,E=l.length;y<E;y++){let R=l[y],N=R.color,L=R.intensity,U=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=N.r*L,h+=N.g*L,f+=N.b*L;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],L);A++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,Y=t.get(R);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=W,d++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(N).multiplyScalar(L),W.distance=U,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[v]=W;let te=R.shadow;if(R.map&&(n.spotLightMap[_]=R.map,_++,te.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[v]=te.matrix,R.castShadow){let Y=t.get(R);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=V,g++}v++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(N).multiplyScalar(L),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[x]=W,x++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let te=R.shadow,Y=t.get(R);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,Y.shadowCameraNear=te.camera.near,Y.shadowCameraFar=te.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=R.shadow.matrix,T++}n.point[m]=W,m++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(L),W.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[p]=W,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==x||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==T||C.numSpotShadows!==g||C.numSpotMaps!==_||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=g+_-b,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=x,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=T,C.numSpotShadows=g,C.numSpotMaps=_,C.numLightProbes=A,n.version=x_++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0,x=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let T=l[p];if(T.isDirectionalLight){let g=n.directional[h];g.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(x),h++}else if(T.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(T.matrixWorld),g.position.applyMatrix4(x),g.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(x),d++}else if(T.isRectAreaLight){let g=n.rectArea[m];g.position.setFromMatrixPosition(T.matrixWorld),g.position.applyMatrix4(x),o.identity(),s.copy(T.matrixWorld),s.premultiply(x),o.extractRotation(s),g.halfWidth.set(T.width*.5,0,0),g.halfHeight.set(0,T.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),m++}else if(T.isPointLight){let g=n.point[f];g.position.setFromMatrixPosition(T.matrixWorld),g.position.applyMatrix4(x),f++}else if(T.isHemisphereLight){let g=n.hemi[v];g.direction.setFromMatrixPosition(T.matrixWorld),g.direction.transformDirection(x),v++}}}return{setup:a,setupView:c,state:n}}function Lm(i){let e=new y_(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function __(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Lm(i),e.set(r,[a])):s>=o.length?(a=new Lm(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`;function M_(i,e,t){let n=new to,r=new ke,s=new ke,o=new Ot,a=new Xc({depthPacking:Kp}),c=new qc,l={},u=t.maxTextureSize,h={[fi]:un,[un]:fi,[Gt]:Gt},f=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:b_,fragmentShader:S_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new yt;m.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ft(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let p=this.type;this.render=function(b,A,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;let y=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Qi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==Di&&this.type===Di,U=p===Di&&this.type!==Di;for(let V=0,W=b.length;V<W;V++){let te=b[V],Y=te.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let re=Y.getFrameExtents();if(r.multiply(re),s.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,Y.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,Y.mapSize.y=s.y)),Y.map===null||L===!0||U===!0){let ce=this.type!==Di?{minFilter:Nn,magFilter:Nn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ti(r.x,r.y,ce),Y.map.texture.name=te.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let se=Y.getViewportCount();for(let ce=0;ce<se;ce++){let Ie=Y.getViewport(ce);o.set(s.x*Ie.x,s.y*Ie.y,s.x*Ie.z,s.y*Ie.w),N.viewport(o),Y.updateMatrices(te,ce),n=Y.getFrustum(),g(A,C,Y.camera,te,this.type)}Y.isPointLightShadow!==!0&&this.type===Di&&M(Y,C),Y.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(y,E,R)};function M(b,A){let C=e.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ti(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,C,d,v,null)}function T(b,A,C,y){let E=null,R=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)E=R;else if(E=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=E.uuid,L=A.uuid,U=l[N];U===void 0&&(U={},l[N]=U);let V=U[L];V===void 0&&(V=E.clone(),U[L]=V,A.addEventListener("dispose",_)),E=V}if(E.visible=A.visible,E.wireframe=A.wireframe,y===Di?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:h[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=C}return E}function g(b,A,C,y,E){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Di)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let L=e.update(b),U=b.material;if(Array.isArray(U)){let V=L.groups;for(let W=0,te=V.length;W<te;W++){let Y=V[W],re=U[Y.materialIndex];if(re&&re.visible){let se=T(b,re,y,E);b.onBeforeShadow(i,b,A,C,L,se,Y),i.renderBufferDirect(C,null,L,se,b,Y),b.onAfterShadow(i,b,A,C,L,se,Y)}}}else if(U.visible){let V=T(b,U,y,E);b.onBeforeShadow(i,b,A,C,L,V,null),i.renderBufferDirect(C,null,L,V,b,null),b.onAfterShadow(i,b,A,C,L,V,null)}}let N=b.children;for(let L=0,U=N.length;L<U;L++)g(N[L],A,C,y,E)}function _(b){b.target.removeEventListener("dispose",_);for(let C in l){let y=l[C],E=b.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}var T_={[il]:rl,[sl]:cl,[ol]:ll,[Jr]:al,[rl]:il,[cl]:sl,[ll]:ol,[al]:Jr};function E_(i,e){function t(){let z=!1,xe=new Ot,be=null,De=new Ot(0,0,0,0);return{setMask:function(ge){be!==ge&&!z&&(i.colorMask(ge,ge,ge,ge),be=ge)},setLocked:function(ge){z=ge},setClear:function(ge,oe,Be,Qe,wt){wt===!0&&(ge*=Qe,oe*=Qe,Be*=Qe),xe.set(ge,oe,Be,Qe),De.equals(xe)===!1&&(i.clearColor(ge,oe,Be,Qe),De.copy(xe))},reset:function(){z=!1,be=null,De.set(-1,0,0,0)}}}function n(){let z=!1,xe=!1,be=null,De=null,ge=null;return{setReversed:function(oe){if(xe!==oe){let Be=e.get("EXT_clip_control");oe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),xe=oe;let Qe=ge;ge=null,this.setClear(Qe)}},getReversed:function(){return xe},setTest:function(oe){oe?K(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(oe){be!==oe&&!z&&(i.depthMask(oe),be=oe)},setFunc:function(oe){if(xe&&(oe=T_[oe]),De!==oe){switch(oe){case il:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=oe}},setLocked:function(oe){z=oe},setClear:function(oe){ge!==oe&&(xe&&(oe=1-oe),i.clearDepth(oe),ge=oe)},reset:function(){z=!1,be=null,De=null,ge=null,xe=!1}}}function r(){let z=!1,xe=null,be=null,De=null,ge=null,oe=null,Be=null,Qe=null,wt=null;return{setTest:function(xt){z||(xt?K(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(xt){xe!==xt&&!z&&(i.stencilMask(xt),xe=xt)},setFunc:function(xt,Xi,Mi){(be!==xt||De!==Xi||ge!==Mi)&&(i.stencilFunc(xt,Xi,Mi),be=xt,De=Xi,ge=Mi)},setOp:function(xt,Xi,Mi){(oe!==xt||Be!==Xi||Qe!==Mi)&&(i.stencilOp(xt,Xi,Mi),oe=xt,Be=Xi,Qe=Mi)},setLocked:function(xt){z=xt},setClear:function(xt){wt!==xt&&(i.clearStencil(xt),wt=xt)},reset:function(){z=!1,xe=null,be=null,De=null,ge=null,oe=null,Be=null,Qe=null,wt=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,v=!1,x=null,p=null,M=null,T=null,g=null,_=null,b=null,A=new qe(0,0,0),C=0,y=!1,E=null,R=null,N=null,L=null,U=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=te>=1):Y.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=te>=2);let re=null,se={},ce=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Ke=new Ot().fromArray(ce),Ye=new Ot().fromArray(Ie);function et(z,xe,be,De){let ge=new Uint8Array(4),oe=i.createTexture();i.bindTexture(z,oe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<be;Be++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(xe+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return oe}let ne={};ne[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Jr),$(!1),J(Nu),K(i.CULL_FACE),O(Qi);function K(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function H(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function me(z,xe){return h[z]!==xe?(i.bindFramebuffer(z,xe),h[z]=xe,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=xe),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function he(z,xe){let be=d,De=!1;if(z){be=f.get(xe),be===void 0&&(be=[],f.set(xe,be));let ge=z.textures;if(be.length!==ge.length||be[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Be=ge.length;oe<Be;oe++)be[oe]=i.COLOR_ATTACHMENT0+oe;be.length=ge.length,De=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,De=!0);De&&i.drawBuffers(be)}function Me(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let P={[yr]:i.FUNC_ADD,[Mp]:i.FUNC_SUBTRACT,[Tp]:i.FUNC_REVERSE_SUBTRACT};P[Ep]=i.MIN,P[wp]=i.MAX;let w={[Ap]:i.ZERO,[Cp]:i.ONE,[Rp]:i.SRC_COLOR,[Ec]:i.SRC_ALPHA,[Np]:i.SRC_ALPHA_SATURATE,[Lp]:i.DST_COLOR,[Ip]:i.DST_ALPHA,[Pp]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[Up]:i.ONE_MINUS_DST_COLOR,[Dp]:i.ONE_MINUS_DST_ALPHA,[Fp]:i.CONSTANT_COLOR,[kp]:i.ONE_MINUS_CONSTANT_COLOR,[Op]:i.CONSTANT_ALPHA,[Bp]:i.ONE_MINUS_CONSTANT_ALPHA};function O(z,xe,be,De,ge,oe,Be,Qe,wt,xt){if(z===Qi){v===!0&&(H(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),z!==Sp){if(z!==x||xt!==y){if((p!==yr||g!==yr)&&(i.blendEquation(i.FUNC_ADD),p=yr,g=yr),xt)switch(z){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ku:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,T=null,_=null,b=null,A.set(0,0,0),C=0,x=z,y=xt}return}ge=ge||xe,oe=oe||be,Be=Be||De,(xe!==p||ge!==g)&&(i.blendEquationSeparate(P[xe],P[ge]),p=xe,g=ge),(be!==M||De!==T||oe!==_||Be!==b)&&(i.blendFuncSeparate(w[be],w[De],w[oe],w[Be]),M=be,T=De,_=oe,b=Be),(Qe.equals(A)===!1||wt!==C)&&(i.blendColor(Qe.r,Qe.g,Qe.b,wt),A.copy(Qe),C=wt),x=z,y=!1}function q(z,xe){z.side===Gt?H(i.CULL_FACE):K(i.CULL_FACE);let be=z.side===un;xe&&(be=!be),$(be),z.blending===Zr&&z.transparent===!1?O(Qi):O(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let De=z.stencilWrite;a.setTest(De),De&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),B(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(z){E!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),E=z)}function J(z){z!==yp?(K(i.CULL_FACE),z!==R&&(z===Nu?i.cullFace(i.BACK):z===_p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),R=z}function ie(z){z!==N&&(W&&i.lineWidth(z),N=z)}function B(z,xe,be){z?(K(i.POLYGON_OFFSET_FILL),(L!==xe||U!==be)&&(i.polygonOffset(xe,be),L=xe,U=be)):H(i.POLYGON_OFFSET_FILL)}function fe(z){z?K(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function le(z){z===void 0&&(z=i.TEXTURE0+V-1),re!==z&&(i.activeTexture(z),re=z)}function Ce(z,xe,be){be===void 0&&(re===null?be=i.TEXTURE0+V-1:be=re);let De=se[be];De===void 0&&(De={type:void 0,texture:void 0},se[be]=De),(De.type!==z||De.texture!==xe)&&(re!==be&&(i.activeTexture(be),re=be),i.bindTexture(z,xe||ne[z]),De.type=z,De.texture=xe)}function D(){let z=se[re];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(z){Ke.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Ke.copy(z))}function He(z){Ye.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ye.copy(z))}function Fe(z,xe){let be=l.get(xe);be===void 0&&(be=new WeakMap,l.set(xe,be));let De=be.get(z);De===void 0&&(De=i.getUniformBlockIndex(xe,z.name),be.set(z,De))}function Ee(z,xe){let De=l.get(xe).get(z);c.get(xe)!==De&&(i.uniformBlockBinding(xe,De,z.__bindingPointIndex),c.set(xe,De))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},re=null,se={},h={},f=new WeakMap,d=[],m=null,v=!1,x=null,p=null,M=null,T=null,g=null,_=null,b=null,A=new qe(0,0,0),C=0,y=!1,E=null,R=null,N=null,L=null,U=null,Ke.set(0,0,i.canvas.width,i.canvas.height),Ye.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:H,bindFramebuffer:me,drawBuffers:he,useProgram:Me,setBlending:O,setMaterial:q,setFlipSided:$,setCullFace:J,setLineWidth:ie,setPolygonOffset:B,setScissorTest:fe,activeTexture:le,bindTexture:Ce,unbindTexture:D,compressedTexImage2D:S,compressedTexImage3D:F,texImage2D:ze,texImage3D:pe,updateUBOMapping:Fe,uniformBlockBinding:Ee,texStorage2D:de,texStorage3D:Ne,texSubImage2D:Z,texSubImage3D:ae,compressedTexSubImage2D:ee,compressedTexSubImage3D:Re,scissor:Te,viewport:He,reset:je}}function w_(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,S){return d?new OffscreenCanvas(D,S):Zs("canvas")}function v(D,S,F){let Z=1,ae=Ce(D);if((ae.width>F||ae.height>F)&&(Z=F/Math.max(ae.width,ae.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ee=Math.floor(Z*ae.width),Re=Math.floor(Z*ae.height);h===void 0&&(h=m(ee,Re));let de=S?m(ee,Re):h;return de.width=ee,de.height=Re,de.getContext("2d").drawImage(D,0,0,ee,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Re+")."),de}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),D;return D}function x(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(D,S,F,Z,ae=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ee=S;if(S===i.RED&&(F===i.FLOAT&&(ee=i.R32F),F===i.HALF_FLOAT&&(ee=i.R16F),F===i.UNSIGNED_BYTE&&(ee=i.R8)),S===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(ee=i.R8UI),F===i.UNSIGNED_SHORT&&(ee=i.R16UI),F===i.UNSIGNED_INT&&(ee=i.R32UI),F===i.BYTE&&(ee=i.R8I),F===i.SHORT&&(ee=i.R16I),F===i.INT&&(ee=i.R32I)),S===i.RG&&(F===i.FLOAT&&(ee=i.RG32F),F===i.HALF_FLOAT&&(ee=i.RG16F),F===i.UNSIGNED_BYTE&&(ee=i.RG8)),S===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(ee=i.RG8UI),F===i.UNSIGNED_SHORT&&(ee=i.RG16UI),F===i.UNSIGNED_INT&&(ee=i.RG32UI),F===i.BYTE&&(ee=i.RG8I),F===i.SHORT&&(ee=i.RG16I),F===i.INT&&(ee=i.RG32I)),S===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),F===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),F===i.UNSIGNED_INT&&(ee=i.RGB32UI),F===i.BYTE&&(ee=i.RGB8I),F===i.SHORT&&(ee=i.RGB16I),F===i.INT&&(ee=i.RGB32I)),S===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),F===i.UNSIGNED_INT&&(ee=i.RGBA32UI),F===i.BYTE&&(ee=i.RGBA8I),F===i.SHORT&&(ee=i.RGBA16I),F===i.INT&&(ee=i.RGBA32I)),S===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),S===i.RGBA){let Re=ae?Zo:ht.getTransfer(Z);F===i.FLOAT&&(ee=i.RGBA32F),F===i.HALF_FLOAT&&(ee=i.RGBA16F),F===i.UNSIGNED_BYTE&&(ee=Re===_t?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function g(D,S){let F;return D?S===null||S===Li||S===co?F=i.DEPTH24_STENCIL8:S===vi?F=i.DEPTH32F_STENCIL8:S===oo&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Li||S===co?F=i.DEPTH_COMPONENT24:S===vi?F=i.DEPTH_COMPONENT32F:S===oo&&(F=i.DEPTH_COMPONENT16),F}function _(D,S){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==Nn&&D.minFilter!==nn?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function b(D){let S=D.target;S.removeEventListener("dispose",b),C(S),S.isVideoTexture&&u.delete(S)}function A(D){let S=D.target;S.removeEventListener("dispose",A),E(S)}function C(D){let S=n.get(D);if(S.__webglInit===void 0)return;let F=D.source,Z=f.get(F);if(Z){let ae=Z[S.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&y(D),Object.keys(Z).length===0&&f.delete(F)}n.remove(D)}function y(D){let S=n.get(D);i.deleteTexture(S.__webglTexture);let F=D.source,Z=f.get(F);delete Z[S.__cacheKey],o.memory.textures--}function E(D){let S=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let ae=0;ae<S.__webglFramebuffer[Z].length;ae++)i.deleteFramebuffer(S.__webglFramebuffer[Z][ae]);else i.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[Z]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let F=D.textures;for(let Z=0,ae=F.length;Z<ae;Z++){let ee=n.get(F[Z]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(F[Z])}n.remove(D)}let R=0;function N(){R=0}function L(){let D=R;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),R+=1,D}function U(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function V(D,S){let F=n.get(D);if(D.isVideoTexture&&fe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&F.__version!==D.version){let Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(F,D,S);return}}else D.isExternalTexture&&(F.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+S)}function W(D,S){let F=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){ne(F,D,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+S)}function te(D,S){let F=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){ne(F,D,S);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+S)}function Y(D,S){let F=n.get(D);if(D.version>0&&F.__version!==D.version){K(F,D,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+S)}let re={[di]:i.REPEAT,[vr]:i.CLAMP_TO_EDGE,[wi]:i.MIRRORED_REPEAT},se={[Nn]:i.NEAREST,[Zp]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[fl]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},ce={[Qp]:i.NEVER,[sm]:i.ALWAYS,[em]:i.LESS,[qu]:i.LEQUAL,[tm]:i.EQUAL,[rm]:i.GEQUAL,[nm]:i.GREATER,[im]:i.NOTEQUAL};function Ie(D,S){if(S.type===vi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===nn||S.magFilter===fl||S.magFilter===ma||S.magFilter===wn||S.minFilter===nn||S.minFilter===fl||S.minFilter===ma||S.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,re[S.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,re[S.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,re[S.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,se[S.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,se[S.minFilter]),S.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ce[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nn||S.minFilter!==ma&&S.minFilter!==wn||S.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ke(D,S){let F=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",b));let Z=S.source,ae=f.get(Z);ae===void 0&&(ae={},f.set(Z,ae));let ee=U(S);if(ee!==D.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ae[ee].usedTimes++;let Re=ae[D.__cacheKey];Re!==void 0&&(ae[D.__cacheKey].usedTimes--,Re.usedTimes===0&&y(S)),D.__cacheKey=ee,D.__webglTexture=ae[ee].texture}return F}function Ye(D,S,F){return Math.floor(Math.floor(D/F)/S)}function et(D,S,F,Z){let ee=D.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,F,Z,S.data);else{ee.sort((pe,Te)=>pe.start-Te.start);let Re=0;for(let pe=1;pe<ee.length;pe++){let Te=ee[Re],He=ee[pe],Fe=Te.start+Te.count,Ee=Ye(He.start,S.width,4),je=Ye(Te.start,S.width,4);He.start<=Fe+1&&Ee===je&&Ye(He.start+He.count-1,S.width,4)===Ee?Te.count=Math.max(Te.count,He.start+He.count-Te.start):(++Re,ee[Re]=He)}ee.length=Re+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),ze=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let pe=0,Te=ee.length;pe<Te;pe++){let He=ee[pe],Fe=Math.floor(He.start/4),Ee=Math.ceil(He.count/4),je=Fe%S.width,z=Math.floor(Fe/S.width),xe=Ee,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,je),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,je,z,xe,be,F,Z,S.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,ze)}}function ne(D,S,F){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);let ae=Ke(D,S),ee=S.source;t.bindTexture(Z,D.__webglTexture,i.TEXTURE0+F);let Re=n.get(ee);if(ee.version!==Re.__version||ae===!0){t.activeTexture(i.TEXTURE0+F);let de=ht.getPrimaries(ht.workingColorSpace),Ne=S.colorSpace===yi?null:ht.getPrimaries(S.colorSpace),ze=S.colorSpace===yi||de===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let pe=v(S.image,!1,r.maxTextureSize);pe=le(S,pe);let Te=s.convert(S.format,S.colorSpace),He=s.convert(S.type),Fe=T(S.internalFormat,Te,He,S.colorSpace,S.isVideoTexture);Ie(Z,S);let Ee,je=S.mipmaps,z=S.isVideoTexture!==!0,xe=Re.__version===void 0||ae===!0,be=ee.dataReady,De=_(S,pe);if(S.isDepthTexture)Fe=g(S.format===lo,S.type),xe&&(z?t.texStorage2D(i.TEXTURE_2D,1,Fe,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Fe,pe.width,pe.height,0,Te,He,null));else if(S.isDataTexture)if(je.length>0){z&&xe&&t.texStorage2D(i.TEXTURE_2D,De,Fe,je[0].width,je[0].height);for(let ge=0,oe=je.length;ge<oe;ge++)Ee=je[ge],z?be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Te,He,Ee.data):t.texImage2D(i.TEXTURE_2D,ge,Fe,Ee.width,Ee.height,0,Te,He,Ee.data);S.generateMipmaps=!1}else z?(xe&&t.texStorage2D(i.TEXTURE_2D,De,Fe,pe.width,pe.height),be&&et(S,pe,Te,He)):t.texImage2D(i.TEXTURE_2D,0,Fe,pe.width,pe.height,0,Te,He,pe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Fe,je[0].width,je[0].height,pe.depth);for(let ge=0,oe=je.length;ge<oe;ge++)if(Ee=je[ge],S.format!==An)if(Te!==null)if(z){if(be)if(S.layerUpdates.size>0){let Be=Qu(Ee.width,Ee.height,S.format,S.type);for(let Qe of S.layerUpdates){let wt=Ee.data.subarray(Qe*Be/Ee.data.BYTES_PER_ELEMENT,(Qe+1)*Be/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Qe,Ee.width,Ee.height,1,Te,wt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ee.width,Ee.height,pe.depth,Te,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Fe,Ee.width,Ee.height,pe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ee.width,Ee.height,pe.depth,Te,He,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Fe,Ee.width,Ee.height,pe.depth,0,Te,He,Ee.data)}else{z&&xe&&t.texStorage2D(i.TEXTURE_2D,De,Fe,je[0].width,je[0].height);for(let ge=0,oe=je.length;ge<oe;ge++)Ee=je[ge],S.format!==An?Te!==null?z?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Te,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Fe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee.width,Ee.height,Te,He,Ee.data):t.texImage2D(i.TEXTURE_2D,ge,Fe,Ee.width,Ee.height,0,Te,He,Ee.data)}else if(S.isDataArrayTexture)if(z){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Fe,pe.width,pe.height,pe.depth),be)if(S.layerUpdates.size>0){let ge=Qu(pe.width,pe.height,S.format,S.type);for(let oe of S.layerUpdates){let Be=pe.data.subarray(oe*ge/pe.data.BYTES_PER_ELEMENT,(oe+1)*ge/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,pe.width,pe.height,1,Te,He,Be)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,He,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,pe.width,pe.height,pe.depth,0,Te,He,pe.data);else if(S.isData3DTexture)z?(xe&&t.texStorage3D(i.TEXTURE_3D,De,Fe,pe.width,pe.height,pe.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,He,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,pe.width,pe.height,pe.depth,0,Te,He,pe.data);else if(S.isFramebufferTexture){if(xe)if(z)t.texStorage2D(i.TEXTURE_2D,De,Fe,pe.width,pe.height);else{let ge=pe.width,oe=pe.height;for(let Be=0;Be<De;Be++)t.texImage2D(i.TEXTURE_2D,Be,Fe,ge,oe,0,Te,He,null),ge>>=1,oe>>=1}}else if(je.length>0){if(z&&xe){let ge=Ce(je[0]);t.texStorage2D(i.TEXTURE_2D,De,Fe,ge.width,ge.height)}for(let ge=0,oe=je.length;ge<oe;ge++)Ee=je[ge],z?be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Te,He,Ee):t.texImage2D(i.TEXTURE_2D,ge,Fe,Te,He,Ee);S.generateMipmaps=!1}else if(z){if(xe){let ge=Ce(pe);t.texStorage2D(i.TEXTURE_2D,De,Fe,ge.width,ge.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,He,pe)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Te,He,pe);x(S)&&p(Z),Re.__version=ee.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function K(D,S,F){if(S.image.length!==6)return;let Z=Ke(D,S),ae=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+F);let ee=n.get(ae);if(ae.version!==ee.__version||Z===!0){t.activeTexture(i.TEXTURE0+F);let Re=ht.getPrimaries(ht.workingColorSpace),de=S.colorSpace===yi?null:ht.getPrimaries(S.colorSpace),Ne=S.colorSpace===yi||Re===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ze=S.isCompressedTexture||S.image[0].isCompressedTexture,pe=S.image[0]&&S.image[0].isDataTexture,Te=[];for(let oe=0;oe<6;oe++)!ze&&!pe?Te[oe]=v(S.image[oe],!0,r.maxCubemapSize):Te[oe]=pe?S.image[oe].image:S.image[oe],Te[oe]=le(S,Te[oe]);let He=Te[0],Fe=s.convert(S.format,S.colorSpace),Ee=s.convert(S.type),je=T(S.internalFormat,Fe,Ee,S.colorSpace),z=S.isVideoTexture!==!0,xe=ee.__version===void 0||Z===!0,be=ae.dataReady,De=_(S,He);Ie(i.TEXTURE_CUBE_MAP,S);let ge;if(ze){z&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,je,He.width,He.height);for(let oe=0;oe<6;oe++){ge=Te[oe].mipmaps;for(let Be=0;Be<ge.length;Be++){let Qe=ge[Be];S.format!==An?Fe!==null?z?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,0,0,Qe.width,Qe.height,Fe,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,je,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,0,0,Qe.width,Qe.height,Fe,Ee,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be,je,Qe.width,Qe.height,0,Fe,Ee,Qe.data)}}}else{if(ge=S.mipmaps,z&&xe){ge.length>0&&De++;let oe=Ce(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,je,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(pe){z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Te[oe].width,Te[oe].height,Fe,Ee,Te[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,je,Te[oe].width,Te[oe].height,0,Fe,Ee,Te[oe].data);for(let Be=0;Be<ge.length;Be++){let wt=ge[Be].image[oe].image;z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,0,0,wt.width,wt.height,Fe,Ee,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,je,wt.width,wt.height,0,Fe,Ee,wt.data)}}else{z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Fe,Ee,Te[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,je,Fe,Ee,Te[oe]);for(let Be=0;Be<ge.length;Be++){let Qe=ge[Be];z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,0,0,Fe,Ee,Qe.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Be+1,je,Fe,Ee,Qe.image[oe])}}}x(S)&&p(i.TEXTURE_CUBE_MAP),ee.__version=ae.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function H(D,S,F,Z,ae,ee){let Re=s.convert(F.format,F.colorSpace),de=s.convert(F.type),Ne=T(F.internalFormat,Re,de,F.colorSpace),ze=n.get(S),pe=n.get(F);if(pe.__renderTarget=S,!ze.__hasExternalTextures){let Te=Math.max(1,S.width>>ee),He=Math.max(1,S.height>>ee);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ee,Ne,Te,He,S.depth,0,Re,de,null):t.texImage2D(ae,ee,Ne,Te,He,0,Re,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),B(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ae,pe.__webglTexture,0,ie(S)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ae,pe.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(D,S,F){if(i.bindRenderbuffer(i.RENDERBUFFER,D),S.depthBuffer){let Z=S.depthTexture,ae=Z&&Z.isDepthTexture?Z.type:null,ee=g(S.stencilBuffer,ae),Re=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=ie(S);B(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,ee,S.width,S.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ee,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,D)}else{let Z=S.textures;for(let ae=0;ae<Z.length;ae++){let ee=Z[ae],Re=s.convert(ee.format,ee.colorSpace),de=s.convert(ee.type),Ne=T(ee.internalFormat,Re,de,ee.colorSpace),ze=ie(S);F&&B(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Ne,S.width,S.height):B(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,Ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let ae=Z.__webglTexture,ee=ie(S);if(S.depthTexture.format===$s)B(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(S.depthTexture.format===lo)B(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Me(D){let S=n.get(D),F=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let Z=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let ae=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",ae)};Z.addEventListener("dispose",ae),S.__depthDisposeCallback=ae}S.__boundDepthTexture=Z}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let Z=D.texture.mipmaps;Z&&Z.length>0?he(S.__webglFramebuffer[0],D):he(S.__webglFramebuffer,D)}else if(F){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),me(S.__webglDepthbuffer[Z],D,!1);else{let ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ee)}}else{let Z=D.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),me(S.__webglDepthbuffer,D,!1);else{let ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function P(D,S,F){let Z=n.get(D);S!==void 0&&H(Z.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Me(D)}function w(D){let S=D.texture,F=n.get(D),Z=n.get(S);D.addEventListener("dispose",A);let ae=D.textures,ee=D.isWebGLCubeRenderTarget===!0,Re=ae.length>1;if(Re||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,o.memory.textures++),ee){F.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[de]=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)F.__webglFramebuffer[de][Ne]=i.createFramebuffer()}else F.__webglFramebuffer[de]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)F.__webglFramebuffer[de]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Re)for(let de=0,Ne=ae.length;de<Ne;de++){let ze=n.get(ae[de]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&B(D)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let de=0;de<ae.length;de++){let Ne=ae[de];F.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[de]);let ze=s.convert(Ne.format,Ne.colorSpace),pe=s.convert(Ne.type),Te=T(Ne.internalFormat,ze,pe,Ne.colorSpace,D.isXRRenderTarget===!0),He=ie(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Te,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,F.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),me(F.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)H(F.__webglFramebuffer[de][Ne],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne);else H(F.__webglFramebuffer[de],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);x(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let de=0,Ne=ae.length;de<Ne;de++){let ze=ae[de],pe=n.get(ze),Te=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Te=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,pe.__webglTexture),Ie(Te,ze),H(F.__webglFramebuffer,D,ze,i.COLOR_ATTACHMENT0+de,Te,0),x(ze)&&p(Te)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(de=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Z.__webglTexture),Ie(de,S),S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)H(F.__webglFramebuffer[Ne],D,S,i.COLOR_ATTACHMENT0,de,Ne);else H(F.__webglFramebuffer,D,S,i.COLOR_ATTACHMENT0,de,0);x(S)&&p(de),t.unbindTexture()}D.depthBuffer&&Me(D)}function O(D){let S=D.textures;for(let F=0,Z=S.length;F<Z;F++){let ae=S[F];if(x(ae)){let ee=M(D),Re=n.get(ae).__webglTexture;t.bindTexture(ee,Re),p(ee),t.unbindTexture()}}}let q=[],$=[];function J(D){if(D.samples>0){if(B(D)===!1){let S=D.textures,F=D.width,Z=D.height,ae=i.COLOR_BUFFER_BIT,ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(D),de=S.length>1;if(de)for(let ze=0;ze<S.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Ne=D.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ze=0;ze<S.length;ze++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ze]);let pe=n.get(S[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,F,Z,0,0,F,Z,ae,i.NEAREST),c===!0&&(q.length=0,$.length=0,q.push(i.COLOR_ATTACHMENT0+ze),D.depthBuffer&&D.resolveDepthBuffer===!1&&(q.push(ee),$.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let ze=0;ze<S.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ze]);let pe=n.get(S[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let S=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ie(D){return Math.min(r.maxSamples,D.samples)}function B(D){let S=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function fe(D){let S=o.render.frame;u.get(D)!==S&&(u.set(D,S),D.update())}function le(D,S){let F=D.colorSpace,Z=D.format,ae=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||F!==Kr&&F!==yi&&(ht.getTransfer(F)===_t?(Z!==An||ae!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function Ce(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=Y,this.rebindTextures=P,this.setupRenderTarget=w,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=H,this.useMultisampledRTT=B}function A_(i,e){function t(n,r=yi){let s,o=ht.getTransfer(r);if(n===xi)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return i.BYTE;if(n===zu)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===ao)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Wu)return i.RGB;if(n===An)return i.RGBA;if(n===$s)return i.DEPTH_COMPONENT;if(n===lo)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Xu)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===ga||n===xa||n===va||n===ya)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===bl||n===Sl||n===Ml)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===El||n===wl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Tl||n===El)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===wl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===Cl||n===Rl||n===Pl||n===Il||n===Dl||n===Ll||n===Ul||n===Nl||n===Fl||n===kl||n===Ol||n===Bl||n===zl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Al)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Gl||n===Hl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Vl)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===Yl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Wl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ql)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===co?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:C_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends ji{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",x=new df,p={},M=t.getContextAttributes(),T=null,g=null,_=[],b=[],A=new ke,C=null,y=new mn;y.viewport=new Ot;let E=new mn;E.viewport=new Ot;let R=[y,E],N=new nl,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let K=_[ne];return K===void 0&&(K=new Qs,_[ne]=K),K.getTargetRaySpace()},this.getControllerGrip=function(ne){let K=_[ne];return K===void 0&&(K=new Qs,_[ne]=K),K.getGripSpace()},this.getHand=function(ne){let K=_[ne];return K===void 0&&(K=new Qs,_[ne]=K),K.getHandSpace()};function V(ne){let K=b.indexOf(ne.inputSource);if(K===-1)return;let H=_[K];H!==void 0&&(H.update(ne.inputSource,ne.frame,l||o),H.dispatchEvent({type:ne.type,data:ne.inputSource}))}function W(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",te);for(let ne=0;ne<_.length;ne++){let K=b[ne];K!==null&&(b[ne]=null,_[ne].disconnect(K))}L=null,U=null,x.reset();for(let ne in p)delete p[ne];e.setRenderTarget(T),d=null,f=null,h=null,r=null,g=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",W),r.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,me=null,he=null;M.depth&&(he=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=M.stencil?lo:$s,me=M.stencil?co:Li);let Me={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Me),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),g=new ti(f.textureWidth,f.textureHeight,{format:An,type:xi,depthTexture:new Qr(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let H={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new ti(d.framebufferWidth,d.framebufferHeight,{format:An,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),et.setContext(r),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function te(ne){for(let K=0;K<ne.removed.length;K++){let H=ne.removed[K],me=b.indexOf(H);me>=0&&(b[me]=null,_[me].disconnect(H))}for(let K=0;K<ne.added.length;K++){let H=ne.added[K],me=b.indexOf(H);if(me===-1){for(let Me=0;Me<_.length;Me++)if(Me>=b.length){b.push(H),me=Me;break}else if(b[Me]===null){b[Me]=H,me=Me;break}if(me===-1)break}let he=_[me];he&&he.connect(H)}}let Y=new k,re=new k;function se(ne,K,H){Y.setFromMatrixPosition(K.matrixWorld),re.setFromMatrixPosition(H.matrixWorld);let me=Y.distanceTo(re),he=K.projectionMatrix.elements,Me=H.projectionMatrix.elements,P=he[14]/(he[10]-1),w=he[14]/(he[10]+1),O=(he[9]+1)/he[5],q=(he[9]-1)/he[5],$=(he[8]-1)/he[0],J=(Me[8]+1)/Me[0],ie=P*$,B=P*J,fe=me/(-$+J),le=fe*-$;if(K.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(le),ne.translateZ(fe),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),he[10]===-1)ne.projectionMatrix.copy(K.projectionMatrix),ne.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ce=P+fe,D=w+fe,S=ie-le,F=B+(me-le),Z=O*w/D*Ce,ae=q*w/D*Ce;ne.projectionMatrix.makePerspective(S,F,Z,ae,Ce,D),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function ce(ne,K){K===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(K.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let K=ne.near,H=ne.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(H=x.depthFar)),N.near=E.near=y.near=K,N.far=E.far=y.far=H,(L!==N.near||U!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,U=N.far),N.layers.mask=ne.layers.mask|6,y.layers.mask=N.layers.mask&3,E.layers.mask=N.layers.mask&5;let me=ne.parent,he=N.cameras;ce(N,me);for(let Me=0;Me<he.length;Me++)ce(he[Me],me);he.length===2?se(N,y,E):N.projectionMatrix.copy(y.projectionMatrix),Ie(ne,N,me)};function Ie(ne,K,H){H===null?ne.matrix.copy(K.matrixWorld):(ne.matrix.copy(H.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(K.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(K.projectionMatrix),ne.projectionMatrixInverse.copy(K.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Cc*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ne){c=ne,f!==null&&(f.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(ne){return p[ne]};let Ke=null;function Ye(ne,K){if(u=K.getViewerPose(l||o),m=K,u!==null){let H=u.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let me=!1;H.length!==N.cameras.length&&(N.cameras.length=0,me=!0);for(let w=0;w<H.length;w++){let O=H[w],q=null;if(d!==null)q=d.getViewport(O);else{let J=h.getViewSubImage(f,O);q=J.viewport,w===0&&(e.setRenderTargetTextures(g,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(g))}let $=R[w];$===void 0&&($=new mn,$.layers.enable(w),$.viewport=new Ot,R[w]=$),$.matrix.fromArray(O.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(O.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(q.x,q.y,q.width,q.height),w===0&&(N.matrix.copy($.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),me===!0&&N.cameras.push($)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let w=h.getDepthInformation(H[0]);w&&w.isValid&&w.texture&&x.init(w,r.renderState)}if(he&&he.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let w=0;w<H.length;w++){let O=H[w].camera;if(O){let q=p[O];q||(q=new sa,p[O]=q);let $=h.getCameraImage(O);q.sourceTexture=$}}}}for(let H=0;H<_.length;H++){let me=b[H],he=_[H];me!==null&&he!==void 0&&he.update(me,K,l||o)}Ke&&Ke(ne,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let et=new Um;et.setAnimationLoop(Ye),this.setAnimationLoop=function(ne){Ke=ne},this.dispose=function(){}}},us=new xn,P_=new vt;function I_(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Zu(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,M,T,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),h(x,p)):p.isMeshPhongMaterial?(s(x,p),u(x,p)):p.isMeshStandardMaterial?(s(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,g)):p.isMeshMatcapMaterial?(s(x,p),m(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),v(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,M,T):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===un&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===un&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let M=e.get(p),T=M.envMap,g=M.envMapRotation;T&&(x.envMap.value=T,us.copy(g),us.x*=-1,us.y*=-1,us.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),x.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(us)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,M,T){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=T*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,M){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){let M=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function D_(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,T){let g=T.program;n.uniformBlockBinding(M,g)}function l(M,T){let g=r[M.id];g===void 0&&(m(M),g=u(M),r[M.id]=g,M.addEventListener("dispose",x));let _=T.program;n.updateUBOMapping(M,_);let b=e.render.frame;s[M.id]!==b&&(f(M),s[M.id]=b)}function u(M){let T=h();M.__bindingPointIndex=T;let g=i.createBuffer(),_=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,g),g}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let T=r[M.id],g=M.uniforms,_=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,A=g.length;b<A;b++){let C=Array.isArray(g[b])?g[b]:[g[b]];for(let y=0,E=C.length;y<E;y++){let R=C[y];if(d(R,b,y,_)===!0){let N=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],U=0;for(let V=0;V<L.length;V++){let W=L[V],te=v(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,N+U,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,U),U+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,T,g,_){let b=M.value,A=T+"_"+g;if(_[A]===void 0)return typeof b=="number"||typeof b=="boolean"?_[A]=b:_[A]=b.clone(),!0;{let C=_[A];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return _[A]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function m(M){let T=M.uniforms,g=0,_=16;for(let A=0,C=T.length;A<C;A++){let y=Array.isArray(T[A])?T[A]:[T[A]];for(let E=0,R=y.length;E<R;E++){let N=y[E],L=Array.isArray(N.value)?N.value:[N.value];for(let U=0,V=L.length;U<V;U++){let W=L[U],te=v(W),Y=g%_,re=Y%te.boundary,se=Y+re;g+=re,se!==0&&_-se<te.storage&&(g+=_-se),N.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=g,g+=te.storage}}}let b=g%_;return b>0&&(g+=_-b),M.__size=g,M.__cache={},this}function v(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function x(M){let T=M.target;T.removeEventListener("dispose",x);let g=o.indexOf(T.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Ql=class{constructor(e={}){let{canvas:t=om(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),x=null,p=null,M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,_=!1;this._outputColorSpace=Lt;let b=0,A=0,C=null,y=-1,E=null,R=new Ot,N=new Ot,L=null,U=new qe(0),V=0,W=t.width,te=t.height,Y=1,re=null,se=null,ce=new Ot(0,0,W,te),Ie=new Ot(0,0,W,te),Ke=!1,Ye=new to,et=!1,ne=!1,K=new vt,H=new k,me=new Ot,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function P(){return C===null?Y:1}let w=n;function O(I,G){return t.getContext(I,G)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ge,!1),w===null){let G="webgl2";if(w=O(G,I),w===null)throw O(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let q,$,J,ie,B,fe,le,Ce,D,S,F,Z,ae,ee,Re,de,Ne,ze,pe,Te,He,Fe,Ee,je;function z(){q=new Jv(w),q.init(),Fe=new A_(w,q),$=new Hv(w,q,e,Fe),J=new E_(w,q),$.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),ie=new Qv(w),B=new f_,fe=new w_(w,q,J,B,$,Fe,ie),le=new Xv(g),Ce=new Zv(g),D=new s1(w),Ee=new Vv(w,D),S=new Kv(w,D,ie,Ee),F=new ty(w,S,D,ie),pe=new ey(w,$,fe),de=new Wv(B),Z=new u_(g,le,Ce,q,$,Ee,de),ae=new I_(g,B),ee=new p_,Re=new __(q),ze=new zv(g,le,Ce,J,F,d,c),Ne=new M_(g,F,$),je=new D_(w,ie,$,J),Te=new Gv(w,q,ie),He=new jv(w,q,ie),ie.programs=Z.programs,g.capabilities=$,g.extensions=q,g.properties=B,g.renderLists=ee,g.shadowMap=Ne,g.state=J,g.info=ie}z();let xe=new pf(g,w);this.xr=xe,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let I=q.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=q.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(I){I!==void 0&&(Y=I,this.setSize(W,te,!1))},this.getSize=function(I){return I.set(W,te)},this.setSize=function(I,G,j=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=I,te=G,t.width=Math.floor(I*Y),t.height=Math.floor(G*Y),j===!0&&(t.style.width=I+"px",t.style.height=G+"px"),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(W*Y,te*Y).floor()},this.setDrawingBufferSize=function(I,G,j){W=I,te=G,Y=j,t.width=Math.floor(I*j),t.height=Math.floor(G*j),this.setViewport(0,0,I,G)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(ce)},this.setViewport=function(I,G,j,Q){I.isVector4?ce.set(I.x,I.y,I.z,I.w):ce.set(I,G,j,Q),J.viewport(R.copy(ce).multiplyScalar(Y).round())},this.getScissor=function(I){return I.copy(Ie)},this.setScissor=function(I,G,j,Q){I.isVector4?Ie.set(I.x,I.y,I.z,I.w):Ie.set(I,G,j,Q),J.scissor(N.copy(Ie).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(I){J.setScissorTest(Ke=I)},this.setOpaqueSort=function(I){re=I},this.setTransparentSort=function(I){se=I},this.getClearColor=function(I){return I.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,j=!0){let Q=0;if(I){let X=!1;if(C!==null){let ve=C.texture.format;X=ve===yl||ve===vl||ve===xl}if(X){let ve=C.texture.type,Ae=ve===xi||ve===Li||ve===oo||ve===co||ve===pl||ve===ml,Oe=ze.getClearColor(),Le=ze.getClearAlpha(),Xe=Oe.r,$e=Oe.g,Ge=Oe.b;Ae?(m[0]=Xe,m[1]=$e,m[2]=Ge,m[3]=Le,w.clearBufferuiv(w.COLOR,0,m)):(v[0]=Xe,v[1]=$e,v[2]=Ge,v[3]=Le,w.clearBufferiv(w.COLOR,0,v))}else Q|=w.COLOR_BUFFER_BIT}G&&(Q|=w.DEPTH_BUFFER_BIT),j&&(Q|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ze.dispose(),ee.dispose(),Re.dispose(),B.dispose(),le.dispose(),Ce.dispose(),F.dispose(),Ee.dispose(),je.dispose(),Z.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Mi),xe.removeEventListener("sessionend",Pd),kr.stop()};function be(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let I=ie.autoReset,G=Ne.enabled,j=Ne.autoUpdate,Q=Ne.needsUpdate,X=Ne.type;z(),ie.autoReset=I,Ne.enabled=G,Ne.autoUpdate=j,Ne.needsUpdate=Q,Ne.type=X}function ge(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function oe(I){let G=I.target;G.removeEventListener("dispose",oe),Be(G)}function Be(I){Qe(I),B.remove(I)}function Qe(I){let G=B.get(I).programs;G!==void 0&&(G.forEach(function(j){Z.releaseProgram(j)}),I.isShaderMaterial&&Z.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,j,Q,X,ve){G===null&&(G=he);let Ae=X.isMesh&&X.matrixWorld.determinant()<0,Oe=G0(I,G,j,Q,X);J.setMaterial(Q,Ae);let Le=j.index,Xe=1;if(Q.wireframe===!0){if(Le=S.getWireframeAttribute(j),Le===void 0)return;Xe=2}let $e=j.drawRange,Ge=j.attributes.position,ct=$e.start*Xe,St=($e.start+$e.count)*Xe;ve!==null&&(ct=Math.max(ct,ve.start*Xe),St=Math.min(St,(ve.start+ve.count)*Xe)),Le!==null?(ct=Math.max(ct,0),St=Math.min(St,Le.count)):Ge!=null&&(ct=Math.max(ct,0),St=Math.min(St,Ge.count));let Bt=St-ct;if(Bt<0||Bt===1/0)return;Ee.setup(X,Q,Oe,j,Le);let Ct,Tt=Te;if(Le!==null&&(Ct=D.get(Le),Tt=He,Tt.setIndex(Ct)),X.isMesh)Q.wireframe===!0?(J.setLineWidth(Q.wireframeLinewidth*P()),Tt.setMode(w.LINES)):Tt.setMode(w.TRIANGLES);else if(X.isLine){let We=Q.linewidth;We===void 0&&(We=1),J.setLineWidth(We*P()),X.isLineSegments?Tt.setMode(w.LINES):X.isLineLoop?Tt.setMode(w.LINE_LOOP):Tt.setMode(w.LINE_STRIP)}else X.isPoints?Tt.setMode(w.POINTS):X.isSprite&&Tt.setMode(w.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))Tt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let We=X._multiDrawStarts,Ft=X._multiDrawCounts,ut=X._multiDrawCount,Vn=Le?D.get(Le).bytesPerElement:1,Rs=B.get(Q).currentProgram.getUniforms();for(let Gn=0;Gn<ut;Gn++)Rs.setValue(w,"_gl_DrawID",Gn),Tt.render(We[Gn]/Vn,Ft[Gn])}else if(X.isInstancedMesh)Tt.renderInstances(ct,Bt,X.count);else if(j.isInstancedBufferGeometry){let We=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ft=Math.min(j.instanceCount,We);Tt.renderInstances(ct,Bt,Ft)}else Tt.render(ct,Bt)};function wt(I,G,j){I.transparent===!0&&I.side===Gt&&I.forceSinglePass===!1?(I.side=un,I.needsUpdate=!0,Xa(I,G,j),I.side=fi,I.needsUpdate=!0,Xa(I,G,j),I.side=Gt):Xa(I,G,j)}this.compile=function(I,G,j=null){j===null&&(j=I),p=Re.get(j),p.init(G),T.push(p),j.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),I!==j&&I.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let Q=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){let Oe=ve[Ae];wt(Oe,j,X),Q.add(Oe)}else wt(ve,j,X),Q.add(ve)}),p=T.pop(),Q},this.compileAsync=function(I,G,j=null){let Q=this.compile(I,G,j);return new Promise(X=>{function ve(){if(Q.forEach(function(Ae){B.get(Ae).currentProgram.isReady()&&Q.delete(Ae)}),Q.size===0){X(I);return}setTimeout(ve,10)}q.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let xt=null;function Xi(I){xt&&xt(I)}function Mi(){kr.stop()}function Pd(){kr.start()}let kr=new Um;kr.setAnimationLoop(Xi),typeof self<"u"&&kr.setContext(self),this.setAnimationLoop=function(I){xt=I,xe.setAnimationLoop(I),I===null?kr.stop():kr.start()},xe.addEventListener("sessionstart",Mi),xe.addEventListener("sessionend",Pd),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(G),G=xe.getCamera()),I.isScene===!0&&I.onBeforeRender(g,I,G,C),p=Re.get(I,T.length),p.init(G),T.push(p),K.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ye.setFromProjectionMatrix(K,hi,G.reversedDepth),ne=this.localClippingEnabled,et=de.init(this.clippingPlanes,ne),x=ee.get(I,M.length),x.init(),M.push(x),xe.enabled===!0&&xe.isPresenting===!0){let ve=g.xr.getDepthSensingMesh();ve!==null&&Gh(ve,G,-1/0,g.sortObjects)}Gh(I,G,0,g.sortObjects),x.finish(),g.sortObjects===!0&&x.sort(re,se),Me=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Me&&ze.addToRenderList(x,I),this.info.render.frame++,et===!0&&de.beginShadows();let j=p.state.shadowsArray;Ne.render(j,I,G),et===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=x.opaque,X=x.transmissive;if(p.setupLights(),G.isArrayCamera){let ve=G.cameras;if(X.length>0)for(let Ae=0,Oe=ve.length;Ae<Oe;Ae++){let Le=ve[Ae];Dd(Q,X,I,Le)}Me&&ze.render(I);for(let Ae=0,Oe=ve.length;Ae<Oe;Ae++){let Le=ve[Ae];Id(x,I,Le,Le.viewport)}}else X.length>0&&Dd(Q,X,I,G),Me&&ze.render(I),Id(x,I,G);C!==null&&A===0&&(fe.updateMultisampleRenderTarget(C),fe.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(g,I,G),Ee.resetDefaultState(),y=-1,E=null,T.pop(),T.length>0?(p=T[T.length-1],et===!0&&de.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function Gh(I,G,j,Q){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Ye.intersectsSprite(I)){Q&&me.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);let Ae=F.update(I),Oe=I.material;Oe.visible&&x.push(I,Ae,Oe,j,me.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Ye.intersectsObject(I))){let Ae=F.update(I),Oe=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),me.copy(I.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),me.copy(Ae.boundingSphere.center)),me.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray(Oe)){let Le=Ae.groups;for(let Xe=0,$e=Le.length;Xe<$e;Xe++){let Ge=Le[Xe],ct=Oe[Ge.materialIndex];ct&&ct.visible&&x.push(I,Ae,ct,j,me.z,Ge)}}else Oe.visible&&x.push(I,Ae,Oe,j,me.z,null)}}let ve=I.children;for(let Ae=0,Oe=ve.length;Ae<Oe;Ae++)Gh(ve[Ae],G,j,Q)}function Id(I,G,j,Q){let X=I.opaque,ve=I.transmissive,Ae=I.transparent;p.setupLightsView(j),et===!0&&de.setGlobalState(g.clippingPlanes,j),Q&&J.viewport(R.copy(Q)),X.length>0&&Wa(X,G,j),ve.length>0&&Wa(ve,G,j),Ae.length>0&&Wa(Ae,G,j),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Dd(I,G,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new ti(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?ao:xi,minFilter:wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let ve=p.state.transmissionRenderTarget[Q.id],Ae=Q.viewport||R;ve.setSize(Ae.z*g.transmissionResolutionScale,Ae.w*g.transmissionResolutionScale);let Oe=g.getRenderTarget(),Le=g.getActiveCubeFace(),Xe=g.getActiveMipmapLevel();g.setRenderTarget(ve),g.getClearColor(U),V=g.getClearAlpha(),V<1&&g.setClearColor(16777215,.5),g.clear(),Me&&ze.render(j);let $e=g.toneMapping;g.toneMapping=er;let Ge=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),et===!0&&de.setGlobalState(g.clippingPlanes,Q),Wa(I,j,Q),fe.updateMultisampleRenderTarget(ve),fe.updateRenderTargetMipmap(ve),q.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let St=0,Bt=G.length;St<Bt;St++){let Ct=G[St],Tt=Ct.object,We=Ct.geometry,Ft=Ct.material,ut=Ct.group;if(Ft.side===Gt&&Tt.layers.test(Q.layers)){let Vn=Ft.side;Ft.side=un,Ft.needsUpdate=!0,Ld(Tt,j,Q,We,Ft,ut),Ft.side=Vn,Ft.needsUpdate=!0,ct=!0}}ct===!0&&(fe.updateMultisampleRenderTarget(ve),fe.updateRenderTargetMipmap(ve))}g.setRenderTarget(Oe,Le,Xe),g.setClearColor(U,V),Ge!==void 0&&(Q.viewport=Ge),g.toneMapping=$e}function Wa(I,G,j){let Q=G.isScene===!0?G.overrideMaterial:null;for(let X=0,ve=I.length;X<ve;X++){let Ae=I[X],Oe=Ae.object,Le=Ae.geometry,Xe=Ae.group,$e=Ae.material;$e.allowOverride===!0&&Q!==null&&($e=Q),Oe.layers.test(j.layers)&&Ld(Oe,G,j,Le,$e,Xe)}}function Ld(I,G,j,Q,X,ve){I.onBeforeRender(g,G,j,Q,X,ve),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(g,G,j,Q,I,ve),X.transparent===!0&&X.side===Gt&&X.forceSinglePass===!1?(X.side=un,X.needsUpdate=!0,g.renderBufferDirect(j,G,Q,X,I,ve),X.side=fi,X.needsUpdate=!0,g.renderBufferDirect(j,G,Q,X,I,ve),X.side=Gt):g.renderBufferDirect(j,G,Q,X,I,ve),I.onAfterRender(g,G,j,Q,X,ve)}function Xa(I,G,j){G.isScene!==!0&&(G=he);let Q=B.get(I),X=p.state.lights,ve=p.state.shadowsArray,Ae=X.state.version,Oe=Z.getParameters(I,X.state,ve,G,j),Le=Z.getProgramCacheKey(Oe),Xe=Q.programs;Q.environment=I.isMeshStandardMaterial?G.environment:null,Q.fog=G.fog,Q.envMap=(I.isMeshStandardMaterial?Ce:le).get(I.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,Xe===void 0&&(I.addEventListener("dispose",oe),Xe=new Map,Q.programs=Xe);let $e=Xe.get(Le);if($e!==void 0){if(Q.currentProgram===$e&&Q.lightsStateVersion===Ae)return Nd(I,Oe),$e}else Oe.uniforms=Z.getUniforms(I),I.onBeforeCompile(Oe,g),$e=Z.acquireProgram(Oe,Le),Xe.set(Le,$e),Q.uniforms=Oe.uniforms;let Ge=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ge.clippingPlanes=de.uniform),Nd(I,Oe),Q.needsLights=W0(I),Q.lightsStateVersion=Ae,Q.needsLights&&(Ge.ambientLightColor.value=X.state.ambient,Ge.lightProbe.value=X.state.probe,Ge.directionalLights.value=X.state.directional,Ge.directionalLightShadows.value=X.state.directionalShadow,Ge.spotLights.value=X.state.spot,Ge.spotLightShadows.value=X.state.spotShadow,Ge.rectAreaLights.value=X.state.rectArea,Ge.ltc_1.value=X.state.rectAreaLTC1,Ge.ltc_2.value=X.state.rectAreaLTC2,Ge.pointLights.value=X.state.point,Ge.pointLightShadows.value=X.state.pointShadow,Ge.hemisphereLights.value=X.state.hemi,Ge.directionalShadowMap.value=X.state.directionalShadowMap,Ge.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ge.spotShadowMap.value=X.state.spotShadowMap,Ge.spotLightMatrix.value=X.state.spotLightMatrix,Ge.spotLightMap.value=X.state.spotLightMap,Ge.pointShadowMap.value=X.state.pointShadowMap,Ge.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=$e,Q.uniformsList=null,$e}function Ud(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=fo.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function Nd(I,G){let j=B.get(I);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function G0(I,G,j,Q,X){G.isScene!==!0&&(G=he),fe.resetTextureUnits();let ve=G.fog,Ae=Q.isMeshStandardMaterial?G.environment:null,Oe=C===null?g.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Kr,Le=(Q.isMeshStandardMaterial?Ce:le).get(Q.envMap||Ae),Xe=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,$e=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ge=!!j.morphAttributes.position,ct=!!j.morphAttributes.normal,St=!!j.morphAttributes.color,Bt=er;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Bt=g.toneMapping);let Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Tt=Ct!==void 0?Ct.length:0,We=B.get(Q),Ft=p.state.lights;if(et===!0&&(ne===!0||I!==E)){let Tn=I===E&&Q.id===y;de.setState(Q,I,Tn)}let ut=!1;Q.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Ft.state.version||We.outputColorSpace!==Oe||X.isBatchedMesh&&We.batching===!1||!X.isBatchedMesh&&We.batching===!0||X.isBatchedMesh&&We.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&We.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&We.instancing===!1||!X.isInstancedMesh&&We.instancing===!0||X.isSkinnedMesh&&We.skinning===!1||!X.isSkinnedMesh&&We.skinning===!0||X.isInstancedMesh&&We.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&We.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&We.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&We.instancingMorph===!1&&X.morphTexture!==null||We.envMap!==Le||Q.fog===!0&&We.fog!==ve||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==de.numPlanes||We.numIntersection!==de.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==$e||We.morphTargets!==Ge||We.morphNormals!==ct||We.morphColors!==St||We.toneMapping!==Bt||We.morphTargetsCount!==Tt)&&(ut=!0):(ut=!0,We.__version=Q.version);let Vn=We.currentProgram;ut===!0&&(Vn=Xa(Q,G,X));let Rs=!1,Gn=!1,Lo=!1,kt=Vn.getUniforms(),Jn=We.uniforms;if(J.useProgram(Vn.program)&&(Rs=!0,Gn=!0,Lo=!0),Q.id!==y&&(y=Q.id,Gn=!0),Rs||E!==I){J.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),kt.setValue(w,"projectionMatrix",I.projectionMatrix),kt.setValue(w,"viewMatrix",I.matrixWorldInverse);let Dn=kt.map.cameraPosition;Dn!==void 0&&Dn.setValue(w,H.setFromMatrixPosition(I.matrixWorld)),$.logarithmicDepthBuffer&&kt.setValue(w,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&kt.setValue(w,"isOrthographic",I.isOrthographicCamera===!0),E!==I&&(E=I,Gn=!0,Lo=!0)}if(X.isSkinnedMesh){kt.setOptional(w,X,"bindMatrix"),kt.setOptional(w,X,"bindMatrixInverse");let Tn=X.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),kt.setValue(w,"boneTexture",Tn.boneTexture,fe))}X.isBatchedMesh&&(kt.setOptional(w,X,"batchingTexture"),kt.setValue(w,"batchingTexture",X._matricesTexture,fe),kt.setOptional(w,X,"batchingIdTexture"),kt.setValue(w,"batchingIdTexture",X._indirectTexture,fe),kt.setOptional(w,X,"batchingColorTexture"),X._colorsTexture!==null&&kt.setValue(w,"batchingColorTexture",X._colorsTexture,fe));let Kn=j.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&pe.update(X,j,Vn),(Gn||We.receiveShadow!==X.receiveShadow)&&(We.receiveShadow=X.receiveShadow,kt.setValue(w,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Jn.envMap.value=Le,Jn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&G.environment!==null&&(Jn.envMapIntensity.value=G.environmentIntensity),Gn&&(kt.setValue(w,"toneMappingExposure",g.toneMappingExposure),We.needsLights&&H0(Jn,Lo),ve&&Q.fog===!0&&ae.refreshFogUniforms(Jn,ve),ae.refreshMaterialUniforms(Jn,Q,Y,te,p.state.transmissionRenderTarget[I.id]),fo.upload(w,Ud(We),Jn,fe)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(fo.upload(w,Ud(We),Jn,fe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&kt.setValue(w,"center",X.center),kt.setValue(w,"modelViewMatrix",X.modelViewMatrix),kt.setValue(w,"normalMatrix",X.normalMatrix),kt.setValue(w,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Tn=Q.uniformsGroups;for(let Dn=0,Hh=Tn.length;Dn<Hh;Dn++){let Or=Tn[Dn];je.update(Or,Vn),je.bind(Or,Vn)}}return Vn}function H0(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function W0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,G,j){let Q=B.get(I);Q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),B.get(I.texture).__webglTexture=G,B.get(I.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let j=B.get(I);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};let X0=w.createFramebuffer();this.setRenderTarget=function(I,G=0,j=0){C=I,b=G,A=j;let Q=!0,X=null,ve=!1,Ae=!1;if(I){let Le=B.get(I);if(Le.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(w.FRAMEBUFFER,null),Q=!1;else if(Le.__webglFramebuffer===void 0)fe.setupRenderTarget(I);else if(Le.__hasExternalTextures)fe.rebindTextures(I,B.get(I.texture).__webglTexture,B.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ge=I.depthTexture;if(Le.__boundDepthTexture!==Ge){if(Ge!==null&&B.has(Ge)&&(I.width!==Ge.image.width||I.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(I)}}let Xe=I.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ae=!0);let $e=B.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($e[G])?X=$e[G][j]:X=$e[G],ve=!0):I.samples>0&&fe.useMultisampledRTT(I)===!1?X=B.get(I).__webglMultisampledFramebuffer:Array.isArray($e)?X=$e[j]:X=$e,R.copy(I.viewport),N.copy(I.scissor),L=I.scissorTest}else R.copy(ce).multiplyScalar(Y).floor(),N.copy(Ie).multiplyScalar(Y).floor(),L=Ke;if(j!==0&&(X=X0),J.bindFramebuffer(w.FRAMEBUFFER,X)&&Q&&J.drawBuffers(I,X),J.viewport(R),J.scissor(N),J.setScissorTest(L),ve){let Le=B.get(I.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,j)}else if(Ae){let Le=G;for(let Xe=0;Xe<I.textures.length;Xe++){let $e=B.get(I.textures[Xe]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Xe,$e.__webglTexture,j,Le)}}else if(I!==null&&j!==0){let Le=B.get(I.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Le.__webglTexture,j)}y=-1},this.readRenderTargetPixels=function(I,G,j,Q,X,ve,Ae,Oe=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=B.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){J.bindFramebuffer(w.FRAMEBUFFER,Le);try{let Xe=I.textures[Oe],$e=Xe.format,Ge=Xe.type;if(!$.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-Q&&j>=0&&j<=I.height-X&&(I.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Oe),w.readPixels(G,j,Q,X,Fe.convert($e),Fe.convert(Ge),ve))}finally{let Xe=C!==null?B.get(C).__webglFramebuffer:null;J.bindFramebuffer(w.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(I,G,j,Q,X,ve,Ae,Oe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=B.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le)if(G>=0&&G<=I.width-Q&&j>=0&&j<=I.height-X){J.bindFramebuffer(w.FRAMEBUFFER,Le);let Xe=I.textures[Oe],$e=Xe.format,Ge=Xe.type;if(!$.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,ct),w.bufferData(w.PIXEL_PACK_BUFFER,ve.byteLength,w.STREAM_READ),I.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Oe),w.readPixels(G,j,Q,X,Fe.convert($e),Fe.convert(Ge),0);let St=C!==null?B.get(C).__webglFramebuffer:null;J.bindFramebuffer(w.FRAMEBUFFER,St);let Bt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await am(w,Bt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,ct),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ve),w.deleteBuffer(ct),w.deleteSync(Bt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,j=0){let Q=Math.pow(2,-j),X=Math.floor(I.image.width*Q),ve=Math.floor(I.image.height*Q),Ae=G!==null?G.x:0,Oe=G!==null?G.y:0;fe.setTexture2D(I,0),w.copyTexSubImage2D(w.TEXTURE_2D,j,0,0,Ae,Oe,X,ve),J.unbindTexture()};let q0=w.createFramebuffer(),Y0=w.createFramebuffer();this.copyTextureToTexture=function(I,G,j=null,Q=null,X=0,ve=null){ve===null&&(X!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=X,X=0):ve=0);let Ae,Oe,Le,Xe,$e,Ge,ct,St,Bt,Ct=I.isCompressedTexture?I.mipmaps[ve]:I.image;if(j!==null)Ae=j.max.x-j.min.x,Oe=j.max.y-j.min.y,Le=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,$e=j.min.y,Ge=j.isBox3?j.min.z:0;else{let Kn=Math.pow(2,-X);Ae=Math.floor(Ct.width*Kn),Oe=Math.floor(Ct.height*Kn),I.isDataArrayTexture?Le=Ct.depth:I.isData3DTexture?Le=Math.floor(Ct.depth*Kn):Le=1,Xe=0,$e=0,Ge=0}Q!==null?(ct=Q.x,St=Q.y,Bt=Q.z):(ct=0,St=0,Bt=0);let Tt=Fe.convert(G.format),We=Fe.convert(G.type),Ft;G.isData3DTexture?(fe.setTexture3D(G,0),Ft=w.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(fe.setTexture2DArray(G,0),Ft=w.TEXTURE_2D_ARRAY):(fe.setTexture2D(G,0),Ft=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,G.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,G.unpackAlignment);let ut=w.getParameter(w.UNPACK_ROW_LENGTH),Vn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Rs=w.getParameter(w.UNPACK_SKIP_PIXELS),Gn=w.getParameter(w.UNPACK_SKIP_ROWS),Lo=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Ct.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ct.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Xe),w.pixelStorei(w.UNPACK_SKIP_ROWS,$e),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ge);let kt=I.isDataArrayTexture||I.isData3DTexture,Jn=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let Kn=B.get(I),Tn=B.get(G),Dn=B.get(Kn.__renderTarget),Hh=B.get(Tn.__renderTarget);J.bindFramebuffer(w.READ_FRAMEBUFFER,Dn.__webglFramebuffer),J.bindFramebuffer(w.DRAW_FRAMEBUFFER,Hh.__webglFramebuffer);for(let Or=0;Or<Le;Or++)kt&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,B.get(I).__webglTexture,X,Ge+Or),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,B.get(G).__webglTexture,ve,Bt+Or)),w.blitFramebuffer(Xe,$e,Ae,Oe,ct,St,Ae,Oe,w.DEPTH_BUFFER_BIT,w.NEAREST);J.bindFramebuffer(w.READ_FRAMEBUFFER,null),J.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(X!==0||I.isRenderTargetTexture||B.has(I)){let Kn=B.get(I),Tn=B.get(G);J.bindFramebuffer(w.READ_FRAMEBUFFER,q0),J.bindFramebuffer(w.DRAW_FRAMEBUFFER,Y0);for(let Dn=0;Dn<Le;Dn++)kt?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Kn.__webglTexture,X,Ge+Dn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Kn.__webglTexture,X),Jn?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Tn.__webglTexture,ve,Bt+Dn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Tn.__webglTexture,ve),X!==0?w.blitFramebuffer(Xe,$e,Ae,Oe,ct,St,Ae,Oe,w.COLOR_BUFFER_BIT,w.NEAREST):Jn?w.copyTexSubImage3D(Ft,ve,ct,St,Bt+Dn,Xe,$e,Ae,Oe):w.copyTexSubImage2D(Ft,ve,ct,St,Xe,$e,Ae,Oe);J.bindFramebuffer(w.READ_FRAMEBUFFER,null),J.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Jn?I.isDataTexture||I.isData3DTexture?w.texSubImage3D(Ft,ve,ct,St,Bt,Ae,Oe,Le,Tt,We,Ct.data):G.isCompressedArrayTexture?w.compressedTexSubImage3D(Ft,ve,ct,St,Bt,Ae,Oe,Le,Tt,Ct.data):w.texSubImage3D(Ft,ve,ct,St,Bt,Ae,Oe,Le,Tt,We,Ct):I.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ve,ct,St,Ae,Oe,Tt,We,Ct.data):I.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ve,ct,St,Ct.width,Ct.height,Tt,Ct.data):w.texSubImage2D(w.TEXTURE_2D,ve,ct,St,Ae,Oe,Tt,We,Ct);w.pixelStorei(w.UNPACK_ROW_LENGTH,ut),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Vn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Rs),w.pixelStorei(w.UNPACK_SKIP_ROWS,Gn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Lo),ve===0&&G.generateMipmaps&&w.generateMipmap(Ft),J.unbindTexture()},this.initRenderTarget=function(I){B.get(I).__webglFramebuffer===void 0&&fe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?fe.setTextureCube(I,0):I.isData3DTexture?fe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?fe.setTexture2DArray(I,0):fe.setTexture2D(I,0),J.unbindTexture()},this.resetState=function(){b=0,A=0,C=null,J.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function L_(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new ns(e.map(s=>new ke(...s)),32),n=new Ut({uniforms:i,vertexShader:`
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
   }`}),r=new Pi(t,n,48);return r.castShadow=!0,r}function U_(i){let e=new os().copy(new sn(1,1)),t=1392;e.setAttribute("source",new gi(new Float32Array(t*4),4)),e.setAttribute("kind",new gi(new Float32Array(t),1));let n=new Ut({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
   attribute vec4 source;
   attribute float kind;
   uniform float clock;
   varying vec2 v;
   varying vec4 data;
   void main(){
    vec3 p=source.xyz;
    float seed=source.w;
    float t=clock+seed;
    float age=0.;
    float theta=kind*43.14+seed;
    float r=fract(sin(theta)*231.12);
    vec2 size;
    v=uv;
    if(kind<0.){
     // The oldest smoke is highest and mostly dispersed.
     age=fract(t*.32-kind/12.);
     float drift=age*age;
     p+=vec3(drift*4.1+age*sin(theta+t*1.4)*.55,age*6.8+.42,age*cos(theta)*.74-drift*.68);
     size=vec2(.83+age*(3.3+1.13*r));
    }else if(kind>0.){
     age=fract(t*(.9+r*.64)+r);
     p+=vec3(.76*age*age+sin(theta+age*2.)*(.19+.42*age),age*(1.24+1.41*r),cos(theta)*.41);
     size=vec2(.012+.017*r,.042+.062*r);
    }else{
     size=vec2(2.55,2.56+.33*sin(t*7.)+.22*sin(t*17.));
     p.y+=size.y*.42;
    }
    vec4 mv=viewMatrix*vec4(p,1.);
    data=vec4(kind,age,seed, smoothstep(.75,2.5,-mv.z)*(1.-smoothstep(85.,156.,-mv.z)));
    mv.xy+=position.xy*size;
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`
   uniform sampler2D noiseMap;
   uniform float clock;
   varying vec2 v;
   varying vec4 data;
   void main(){
    float age=data.y;
    float t=clock+data.z;
    vec2 q=v-.5;
    if(data.x<0.){
     vec3 f=texture2D(noiseMap,v*.56+vec2(data.x*.23-t*.035,data.z-t*.082)).rgb;
     float d=length(q)+.37*(f.x-.5)+.089*(f.y-.5);
     float opacity=(1.-smoothstep(.4,.5,length(q)))*(1.-smoothstep(.13,.47,d))*(1.-age)*.48;
     vec3 smoke=mix(vec3(.021,.014,.012),vec3(.24,.19,.14),age+.33*(f.x-.5)+q.y*.54);
     smoke+=vec3(.51,.079,.004)*pow(1.-age,13.);
     gl_FragColor=vec4(smoke,opacity*data.w);
    }else if(data.x>0.){
     gl_FragColor=vec4(1.,.44,.04,(1.-age)*data.w*(1.-smoothstep(.14,.50,length(q))));
    }else{
     float y=v.y-.047;
     vec2 p=vec2(q.x,y);
     vec2 flow=vec2(p.x*1.91,p.y*.80-t*.79);
     vec2 warp=texture2D(noiseMap,flow*.58+data.z).rg-.5;
     float curl=texture2D(noiseMap,flow*.89+warp*.142+vec2(.27,t*.21)).x-.5;
     float detail=texture2D(noiseMap,flow*2.95+warp*.26).x-.5;
     float x=p.x-y*(.077+.054*sin(t*4.))+(curl*.47+warp.x*.3)*(.24+y);
     float fire=1.-abs(x)*5.1-y*1.41+(curl*1.36+detail*.48+warp.x*1.09)*(.44+y);
     float under=smoothstep(-.025,.038,y);
     float intensity=smoothstep(-.029,.375,fire)*under*(1.-smoothstep(.74,.91,y));
     float halo=smoothstep(.0,.06,v.y)*.44*exp(-5.6*length(vec2(q.x*1.48,y-.12)))*(1.-smoothstep(.35,.49,abs(q.x)));
     vec3 color=mix(vec3(1.,.045,.001),vec3(1.,.45,.01),smoothstep(.05,.63,fire));
     color=mix(color,vec3(1.,.982,.57),smoothstep(.42,.86,fire));
     gl_FragColor=vec4(color,max(intensity,halo)*data.w);
    }
    if(gl_FragColor.a<.004)discard;
    #include <colorspace_fragment>
   }`}),r=new ft(e,n);return r.renderOrder=3,r}function N_(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,c,l){a*=l/t,c*=l/t;let u=a|0,h=c|0,f=u+1&l-1,d=h+1&l-1,m=a-u,v=c-h;return m*=m*(3-2*m),v*=v*(3-2*v),(n[h*t+u]*(1-m)+n[h*t+f]*m)*(1-v)+(n[d*t+u]*(1-m)+n[d*t+f]*m)*v}for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=(a*t+c)*4;r[l]=255*(.51*s(c,a,8)+.26*s(c,a,16)+.14*s(c,a,32)+.06*s(c,a,64)+.03*s(c,a,128)),r[l+1]=255*s(c,a,64),r[l+2]=255*e(),r[l+3]=255}let o=new mi(r,t,t);return o.wrapS=o.wrapT=di,o.generateMipmaps=!0,o.magFilter=nn,o.minFilter=wn,o.needsUpdate=!0,o}function F_(i){let e=new Ut({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new Pi(new sn(4,4).rotateX(-Math.PI/2),e,48)}function Bm(i){let e={clock:{value:0},noiseMap:{value:N_()}},t=L_(e),n=U_(e),r=F_(e);for(let c of[t,n,r])c.frustumCulled=!1,i.add(c);let s=[];function o(c,l,u){for(let h=0;h<u;h++){let f=c+(h===2?-.82:h===1?.91:0),d=rt(f)+l*(At(f)+.5+(h===1?.37:h===2?.72:0)),m=Se(d,f),v=3.85*Math.sin(d*17.3+f*.8),x=new vt().makeRotationY(v).setPosition(d,m,-f),p=Se(d+.5,f)-Se(d-.5,f),M=Se(d,f-.5)-Se(d,f+.5),T=new vt().set(1,0,0,d,p,1,M,m+.055,0,0,1,-f,0,0,0,1);s.push({x:d,y:m,s:f,seed:v,drum:x,spill:T})}}for(let c of[6,28,43,57.5,102,125,173])o(c,-1,c===6||c===102?3:2);for(let c of[14.25,32,42,80,124,185])o(c,1,c===14.25?3:2);for(let c=298;c<Dt;c+=Math.round(145+55*Math.sin(c*8)))Math.abs(c-Math.round(c/1e3)*1e3)>25&&o(c,c%2?1:-1,c%3===1?3:2);for(let c=1e3;c<=Dt;c+=1e3)for(let l of[-1,1])o(c-4,l,2);s.sort((c,l)=>c.s-l.s);let a=-1/0;return(c,l,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(l.s-a)<8)return;a=l.s;let h=0,f=0,{source:d,kind:m}=n.geometry.attributes;for(let v of s){let{x,y:p,s:M,seed:T,drum:g,spill:_}=v;if(!(M<l.s-46)){if(M>l.s+168)break;t.setMatrixAt(h,g),r.setMatrixAt(h,_),h++;for(let b=-12;b<=16;b++)d.setXYZW(f,x,p+.99,-M,T),m.setX(f++,b)}}t.count=r.count=h,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=f,d.needsUpdate=m.needsUpdate=!0}}var{sin:ms,cos:th,PI:zm,min:sT,max:Ni}=Math,nh=k,k_=new nh(0,1,0);function O_(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(k_,n.normalize())}var Vm=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function Gm(i,e,t){let n=new nh,r=new nh,s=new nh,o=0,a=0,c=0,l=0,u=0,h=0,f,d=0,m=0,v=0;return(x,p)=>{if(!p&&f!==void 0)return;let M=Vm[x.suspension]||Vm[0],T=f===void 0||x.s<f-4||x.s>f+22;T&&(o=a=c=l=u=h=v=0,d=x.v,m=x.vy);let g=ye(p,0,.075),_=ms(x.yaw),b=th(x.yaw),A=ms(x.pitch),C=th(x.pitch),y=ms(x.roll),E=th(x.roll),R=ye((x.v-d)/Math.max(.001,g),-29,23),N=ye((x.vy-m)/Ni(.001,g),-10,24);d=x.v,m=x.vy,f=x.s;let L=E*b-y*A*_,U=-y*A*b-E*_,V=y*C,W=-y*b-E*A*_,te=-E*A*b+y*_,Y=E*C,re=0,se=0,ce=0;for(let P of e){let w=P.d*.931,O=P.z;P.baseX=x.x-O*C*_,P.baseS=x.s-O*C*b;let q=P.baseX+w*L+t*W,$=P.baseS+w*U+t*te,J=(Se(q+.22,$)-Se(q-.22,$))/.44,ie=(Se(q,$+.22)-Se(q,$-.22))/.44;P.radiusY=t/Math.sqrt(1+J*J+ie*ie),P.baseX+=J*P.radiusY,P.baseS+=ie*P.radiusY;let B=Se(q+J*P.radiusY,$+ie*P.radiusY);P.axisY=Ni(.55,Y-J*W-ie*te),P.axisX=V-J*L-ie*U,P.ground=(B-x.y+P.radiusY+O*A-w*V-t*Y)/P.axisY,P.bump=O<0?M.front:M.rear,P.contact??={x:0,s:0,y:0,gap:0,load:0};let fe=ye(x.v/14,0,1)*(.019*ms($*.438+q*.63)+.012*ms($*.882-q*1.27)),le=P.ground+fe;O<0?re+=le*.5:se+=le*.5,ce+=le*P.d*.25}let Ie=ye(1-x.air*9,0,1),Ye=ye((re-se)*.32,-.155,.155)*Ie+R*.00164*Ie,et=ye(ce*.8+x.steer*ye(x.v*.003,0,.103),-.16,.16)*Ie,ne=ye((re+se)*.47-N*.00275,-.071,.105)*Ie;!T&&x.land>v+.06&&(a-=x.land*(5.25+7*M.ride),l+=ye(re-se,-.3,.3)*x.land*3),v=x.land;let K=Math.max(1,Math.ceil(g*180)),H=g/K;for(let P=0;P<K;P++)a+=((ne-o)*M.rate-a*M.damping)*H,o+=a*H,l+=((Ye-c)*205-l*(14+M.damping*.42))*H,c+=l*H,h+=((et-u)*146-h*(10+M.damping*.39))*H,u+=h*H;let me=-.3,he=-.3;for(let P of e){P.bias=P.d*.93*ms(u)*th(c)-P.z*ms(c);let w=P.ground-P.bias-P.bump;P.z<0?me=Ni(me,w):he=Ni(he,w)}let Me=Ni(me,he);if(o<Me&&(o=Math.min(.33,Me),a<0)){let P=ye((he-me)/.14,-1,1);l+=a*P*.56/Math.abs(e[0].z),a*=.62*Math.abs(P)-.13}i.position.y=o+M.ride,i.rotation.set(c,0,u),i.updateMatrix();for(let P of e){let{w,d:O,z:q,lower:$,upper:J,spring:ie,sleeve:B,blade:fe}=P,le=o+P.bias,Ce=ye(P.ground-le,-M.drop,P.bump)-M.ride,D=Math.sqrt(Ni(.18,.682**2+.068**2-(Ce-.068)**2)),S=O*(D-.682)*P.axisX/P.axisY,F=ye(P.ground-le-S,-M.drop,P.bump);T&&(P.stroke=F,P.rate=0,P.spin=0);let Z=P.stroke;for(let Fe=0;Fe<K;Fe++)if(P.rate+=((-M.drop-P.stroke)*404-P.rate*M.shock)*H,P.stroke+=H*P.rate,P.stroke<=F){P.stroke=F,P.rate=ye((F-Z)/Ni(.001,g),-3,0);break}let ae=P.stroke-M.ride,ee=O*(.931+Math.sqrt(Ni(.18,.682**2+.068**2-(ae-.068)**2))-.682),Re=t+le+P.stroke,de=P.contact;de.x=P.baseX+ee*L+Re*W,de.s=P.baseS+ee*U+Re*te,de.y=Se(de.x,de.s),de.gap=Ni(0,x.y+ee*V+Re*Y-q*A-P.radiusY-de.y);let Ne=(P.stroke-Z)/Ni(.001,g),ze=1+P.stroke*2.6+Ne*.124;de.load=ye(ze,.03,2.15)*ye(1-de.gap/.018,0,1),P.spin=(P.spin-O*x.v*g/t)%(2*zm),w.position.set(ee,Re,q),w.rotation.set(P.spin,(O<0?zm:0)+(q<0?-x.steer*.37:0),O*ae*.196,"ZYX");let pe=(Fe,Ee,je,z,xe,be,De,ge=!1)=>{n.set(O*Ee,je,z).applyMatrix4(i.matrix),r.set(ee-O*xe,Re+be,q+De),O_(Fe,n,r,s,ge)};pe($,.159,.462,q,.09,-.054,0),pe(J,.291,.646,q,.128,.083,0),fe&&pe(fe,.555,.497,.417,.119,-.066,.048);let Te=q<0?-1:1,He=q<0?1.043:1.167;pe(ie,.596,He,q+Te*.136,.194,-.036,Te*.114),pe(B,.596,He,q+Te*.136,.194,-.036,Te*.114,!0)}}}function ih(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new yt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=Hm(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let m=Hm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Hm(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new at(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var it=2106155,Pt=1053979,rh=10266030,Mr=16774607,Fi=k,_f=new hn({vertexColors:!0,roughness:.58,metalness:.13}),qm=new rn({vertexColors:!0});function Zt(){let i=[];function e(s,o,a,c,l,u=0,h=0,f=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(h).rotateZ(f),s.translate(a,c,l);let d=new qe(o),m=new Float32Array(s.attributes.position.count*3);for(let v=0;v<m.length;v+=3)d.toArray(m,v);s.setAttribute("color",new at(m,3)),i.push(s)}function t(s,o,a,c,l,u,h,...f){e(new Ri(l,u,h),s,o,a,c,...f)}function n(s,o,a,c,l=7,u=o){let h=new Fi(...c).sub(new Fi(...a));e(new es(u,o,h.length(),l),s,...a.map((f,d)=>(f+c[d])/2),new Fn().setFromUnitVectors(new Fi(0,1,0),h.normalize()))}function r(s=_f){let o=new ft(ih(i),s);return o.castShadow=s===_f,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var gf=new Map,xf=new Map,Ym=["07","21","46","13","88"],xo=new hn({vertexColors:!0,metalness:.49,roughness:.35}),$m=new hn({vertexColors:!0,side:Gt,roughness:.28,metalness:.14}),Zm=new hn({vertexColors:!0,roughness:.94});var $t=2369322,Ve=4933961,go=1184535,It=12105391,{PI:pt,sin:Nt,cos:yn}=Math,B_=new Fi(0,1,0),mo={value:null};function z_(i){if(mo.value&&(!i||mo.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=oh(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let c=t()*s,l=t()*o,u=(t()*39+2)*o/512,h=r.createRadialGradient(c,l,0,c,l,u);h.addColorStop(0,"#9628008a"),h.addColorStop(1,"#3c200000"),r.fillStyle=h,r.fillRect(c-u,l-u,u*2,u*2)}for(let a=0;a<42e3;a++){let c=t()*s,l=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(c,l,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let c=t()*s,l=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(c,l),r.lineTo(c+t()**3*84+4,l+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=wi,n.colorSpace=yi,mo.value?.dispose(),mo.value=n}function Sa(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v3-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=mo,n.vertexShader=`varying vec3 vRaidPos;
`+n.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vRaidPos=position;
  `),n.fragmentShader=`varying vec3 vRaidPos; uniform sampler2D raidWearMap;
`+n.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 raidUV=vec2(vRaidPos.x+vRaidPos.z*.95,vRaidPos.y+vRaidPos.z*.146);
    vec3 grit=texture2D(raidWearMap,vec2(.23,.92)*raidUV+vec2(.5,0.)).rgb;
    vec3 fineGrit=texture2D(raidWearMap,raidUV.yx*vec2(.94,3.76)).rgb;
    grit.r=mix(grit.r,fineGrit.r,.14);
    grit.g+=fineGrit.g*.27;
    float patina=(.11+grit.r*.46+grit.g*.63)*${e.toFixed(2)};
    patina*=.17+.65*(1.-smoothstep(.53,1.59,vRaidPos.y));
    diffuseColor.rgb*=1.-grit.g*.21;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.344,.177,.076),min(.55,patina));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.54,.44),grit.b*.67);
  `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+patina*.49-grit.b*.24,.13,.97);
  `),i===$m&&(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 eye=normalize(vViewPosition);
    vec3 reflection=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
    float gloss=pow(1.-max(dot(normal,eye),0.),3.);
    float horizon=reflection.y+.035*sin(reflection.x*13.);
    vec3 tint=mix(vec3(.51,.275,.085),vec3(.63,.83,1.),smoothstep(-.07,.08,horizon));
    tint*=.28+.52*exp(-abs(horizon-.12)*3.8);
    outgoingLight+=tint*(.09+gloss*.48)*(1.-min(1.,patina*3.));
    #include <opaque_fragment>
  `))},t}var V_=Sa(_f,.76),Jm=Sa(xo,.58),G_=Sa($m,.69),H_=Sa(xo,.93),sh=Sa(new hn({vertexColors:!0,side:Gt,metalness:.83,roughness:.187}),.24),W_=sh.onBeforeCompile;sh.onBeforeCompile=i=>{W_(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var bf=new hn({vertexColors:!0,metalness:.21,roughness:.24});bf.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.19;
  #include <opaque_fragment>
 `)};function gs(i,e,t){let n=e.finish(t);return n.castShadow=t!==qm,i.add(n),n}function dt(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new yt;r.setAttribute("position",new lt(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function oh(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new ni(n);return r.colorSpace=Lt,r.anisotropy=4,r}function Wm(i,e,t,n,r,s,o,a=0,c=0){let l=new ft(new sn(s,o),new hn({map:e,roughness:.63}));if(a){let u=l.geometry.attributes.position;for(let h=0;h<u.count;h++)u.setY(h,u.getY(h)-u.getX(h)*Math.sign(a)*.087)}l.position.set(t,n,r),l.rotation.set(c,a,0,"YXZ"),l.receiveShadow=!0,i.add(l)}function X_(i,e){let t="#"+e.toString(16).padStart(6,"0");return oh(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,c=(u,h,f,d,m,v,x=v)=>{n.fillStyle=u,n.beginPath(),n.moveTo(h,f),n.lineTo(h+d,f-m),n.lineTo(h+d+x,f-m),n.lineTo(h+v,f),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),c("#19191c",-680,568,1320,604,710,774),c("#f4eadb",-225,484,569,285,160,0),c("#131518",-268,297,929,334,58,393),c("#f2e5c9",103,158,640,184,16,185),c("#14151a",96,538,829,323,95,203),c("#f4eadb",501,499,626,195,91,11),c("#1c1a19",658,525,632,491,43,94),c("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(Ym[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(Et[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let h of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,h,11,0,2*pt),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,h-1,8,0,2*pt),n.fill();let l=n.createLinearGradient(0,245,0,s);l.addColorStop(0,"rgba(53,35,26,0)"),l.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=l,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let h=a()*r,f=a()*s;n.beginPath(),n.moveTo(h,f),n.lineTo(h+a()**4*133,f-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let h=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,h,h*.6)}})}var vf,Km=Zm.clone();Km.onBeforeCompile=i=>{vf||(vf=oh(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(pt)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(pt/36)})),i.uniforms.tireArtwork={value:vf},i.uniforms.raidWearMap=mo,i.vertexShader=`varying vec3 vTire;
`+i.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  vTire=position;
 `),i.fragmentShader=`varying vec3 vTire;uniform sampler2D tireArtwork,raidWearMap;
`+i.fragmentShader.replace("#include <color_fragment>",`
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
 `)};function jm(i,e=!0){let t=i+(e?16777216:0);if(gf.has(t))return gf.get(t).clone();let n=new ui,r=Zt(),s=Zt(),o=Zt(),a=[[.196,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[.196,.128],[.196,-.128]];r.put(new ns(a.map(x=>new ke(...x)),e?48:24),2697001,0,0,0,0,0,-pt/2);let c=(x,p,M)=>{let T=[],g=x.length;for(let C of[0,1])for(let[y,E]of x){let R=C?.87:1.04;y=p+(y-p)*R,E=M+(E-M)*R;let N=.448-.86*Math.max(0,Math.abs(y)-.027)**2-5*Math.max(0,y-.109)**2-.041*(1-C);T.push(y,N*yn(E/.44),N*Nt(E/.44))}let _=new yt,b=[];for(let C=0;C<g;C++){let y=(C+1)%g;b.push(C,y,g+y,C,g+y,g+C),C>1&&b.push(g,g+C-1,g+C)}_.setAttribute("position",new lt(T,3)),_.setIndex(b);let A=_.toNonIndexed();return A.computeVertexNormals(),A},l=c([[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),u=c([[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),h=c([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),f=e?30:21;for(let x=0;x<f;x++){let p=x*2*pt/f;for(let M of[-1,1]){let T=p+(M===1?0:pt/f),g=(_,b,A)=>{let C=new Fn().setFromEuler(new xn(A,M<0?pt:0,0));o.put(_.clone(),b,0,0,0,C)};g(l,x%4===1?5260859:4340791,T),g(u,4209462,T+.058*M),e&&!(x%2)&&g(h,3617325,T-.035*M),(e||!(x%3))&&o.box(3552047,.153*M,.362*yn(T),.362*Nt(T),.018,.068,.032,T)}}s.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),s.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(s.put(new ln(.161,.009,6,36),1578777,.122,0,0,0,pt/2),s.put(new ln(.183,.013,6,36),3486258,.138,0,0,0,pt/2),s.put(new ln(.202,.006,6,44),It,.152,0,0,0,pt/2),s.bar(1775896,.032,[.16,0,0],[.171,0,0],16),s.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),s.bar(go,.094,[.096,0,0],[.125,0,0],16),s.bar(It,.048,[.125,0,0],[.162,0,0],12);for(let x=0;x<10;x++){let p=x*pt/5;if(s.box(4472376,.124,.13*yn(p),.13*Nt(p),.043,.134,.033,p),!!e){s.box(10062969,.147,.12*yn(p),.12*Nt(p),.007,.111,.009,p),s.bar(go,.01,[.097,.121*yn(p+.29),.121*Nt(p+.29)],[.102,.121*yn(p+.29),.121*Nt(p+.29)],7);for(let M of[0,.5]){let T=p+M*pt/5;s.bar(14931911,.007,[.151,.196*yn(T),.196*Nt(T)],[.164,.196*yn(T),.196*Nt(T)],5)}}}if(s.put(new ln(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,pt/2),e){r.put(new ln(.26,.006,4,36),6641740,.149,0,0,0,pt/2),r.put(new ln(.32,.005,4,36),5984840,.155,0,0,0,pt/2);for(let x=0;x<6;x++){let p=x*pt/3;s.bar(14538185,.011,[.126,.071*yn(p),.071*Nt(p)],[.151,.071*yn(p),.071*Nt(p)],6)}}let d=gs(n,r,Km),m=o.finish(Zm),v=d.geometry;return d.geometry=ih([v,m.geometry]),v.dispose(),m.geometry.dispose(),gs(n,s,xo),gf.set(t,n),n.clone()}function Xm(i,e,t,n,r,s,o,a,c){let l=a?.882:1.002,u=c?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,l+.086,1.003],[-1.752,.801,l+.081,.64,l+.019,l-.091]],h;for(let[m,v,x,p,M,T]of u){let g=(E,R)=>[E*r,R,m],_=c?(m-.574)/1.153:-m-.753,b=(E,R)=>g(p+(v-p)*E,M+(x-M)*E+R),A=.27+.32*_,C=.11-.083*_,y=[g(p,M),b(A-C,.023),b(A,.028),b(A+.036,.033),b(.721,.033),g(v-.044,x+.008),g(v-.016,x-.006),g(v+.002,x-.033),g(v+.006,T+.036),g(v+.003,T),g(v-.036,T-.012),g(p-.015,T-.014)];if(h){let E=[s,it,o===2?Ve:16378313,s,s,s,s,$t,Pt,it,Pt,it];for(let R=0;R<y.length;R++){let N=(R+1)%y.length;dt(i,E[R],h[R],y[R],y[N],h[N])}e.bar(Ve,.011,h[9],y[9],6),e.bar(o===2?It:16444624,.005,h[7],y[7],5),(c||_<.87)&&e.bar(Ve,.007,h[4],y[4],6)}else dt(i,$t,...y);if(e.bar(It,.01,g(v-.006,T+.032),g(v+.012,T+.032),6),_>.16&&_<.94){let[E,R,N]=y[4];e.bar(go,.016,[E,R-.004,N],[E,R+.003,N],9),e.bar(It,.009,[E,R+.002,N],[E,R+.009,N],6)}h=y}if(dt(i,s,...h),!c){dt(i,Pt,[r*.68,l+.051,-1.756],[r*.805,l+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let f=1.754;dt(i,it,[r*.462,1.209,f],[r*.77,1.253,f],[r*.961,1.231,f],[r*.922,1.092,f],[r*.682,1.029,f],[r*.46,1.107,f]),t.box(Pt,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let d=(m,v,x,p,M=.014,T=16720138)=>n.bar(T,M,[m*r,v,f+.01],[x*r,p,f+.01],7);if(d(.542,1.169,.898,1.202,.019),d(.898,1.202,.881,1.129,.018),a)d(.881,1.128,.716,1.077);else for(let m=0;m<4;m++)d(.65+.054*m,1.106+.005*m,.69+.054*m,1.11+.005*m,.011);for(let m=0;m<9;m++)n.box(16756096,r*(.566+.038*m),1.171+.00355*m,f+.03,.028,.009,.006,0,0,r*.096);d(.929,1.203,.912,1.149,.009,16747560),e.bar(Ve,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(Ve,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function q_(i){if(xf.has(i))return xf.get(i).clone();let e=new ui,t=Zt(),n=Zt(),r=Zt(),s=Zt(),o=i===2?15857147:Et[i]?.color??16278802,a=i===1||i===3,c=a?1.697:i===2?1.894:1.783,l=a?.69:.655,u=a?-.38:-.44,h=a?.64:.55,f=a?.774:.752,d=X_(i,o);t.box(Pt,0,.56,-.127,1.13,.25,2.64),t.box(Ve,0,.424,-.12,.94,.04,2.74),t.box($t,0,.823,.14,1.39,.446,1.53),t.box(it,0,.965,-.713,1.32,.22,.39),t.box(go,0,.837,.985,.891,.498,.83),t.bar(Ve,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(Ve,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(Ve,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(Ve,0,.579,1.447,.53,.367,.43),t.box(go,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let g of[-1,1]){let _=g*f,b=g*l;Xm(r,n,t,s,g,o,i,a,!1),i!==2&&Xm(r,n,t,s,g,o,i,a,!0),dt(r,Ve,[0,.384,1.351],[g*.384,.414,1.26],[g*.273,.521,1.796],[0,.508,1.808]),dt(r,$t,[0,.508,1.808],[g*.273,.521,1.796],[g*.406,.641,1.776],[0,.692,1.796]),dt(r,8682608,[0,.478,1.811],[g*.243,.497,1.81],[g*.34,.588,1.828],[0,.591,1.836]);for(let L=0;L<3;L++){let U=g*(.047+L*.081);n.bar(Pt,.024,[U,.541,1.811],[U,.548,1.832],8),n.bar(14538690,.012,[U,.541,1.832],[U,.545,1.838],6)}n.bar(Ve,.033,[g*.396,.61,1.843],[g*.58,.785,1.716],10),n.bar(Ve,.033,[g*.578,.782,1.72],[g*.578,.877,1.407],10),t.box(go,g*.217,.601,1.85,.089,.097,.072),n.bar(It,.019,[g*.157,.604,1.895],[g*.281,.604,1.895],8),t.put(new ln(.054,.013,6,16),i===2?15832074:14233612,g*.219,.551,1.892,.111);for(let L=0;L<3;L++)t.box(Pt,.111*g,.677+.021*L,1.809,.195,.012,.023);n.bar(Ve,.034,[.799*g,.502,-.714],[.799*g,.502,.718],8);for(let L of[-.737,.737])n.bar(Ve,.031,[.802*g,.503,L],[.613*g,.527,L*1.103],8);t.bar(it,.045,[_*.77,.52,-.882],[_,.53,.869]),t.bar(3618362,.036,[_,.537,-.96],[_,.538,.83]),t.bar(it,.035,[_,1.09,-.957],[b,c,u]),t.bar(it,.033,[b,c,u],[b,c,h]),t.bar(it,.035,[b,c,h],[_,.78,.76]),t.bar(it,.032,[b,c,h],[_*.84,1.11,1.415]),t.bar(it,.026,[b,c,h],[-b,1.017,.582]),t.bar(it,.021,[_,1.017,-.76],[_,1.15,.602]),t.bar(it,.024,[_*.82,1.196,.66],[_*.68,1.13,1.542]),dt(r,o,[_,.583,-.711],[_,.58,.572],[_,1.204,.735],[_,1.051,-.843]),dt(r,2763564,[_,.58,-.72],[_,.58,.592],[_*.71,.43,.73],[_*.71,.43,-.53]),dt(r,it,[_,1.06,-.83],[_,1.211,.742],[_*.82,1.113,.642],[_*.82,1.025,-.794]),dt(r,$t,[_,.59,.56],[_,1.206,.742],[_*.79,1.049,1.47]),Wm(e,d,_+g*.004,.876,-.029,1.129,.469,g*pt/2);for(let L=0;L<4;L++)n.bar(rh,.012,[_,.623,L*.335-.58],[_+g*.018,.623,L*.335-.58],6);let A=(L,U)=>{let V=l+(f-l)*U,W=u+(h-u)*L;return[V*g,c-.006-(c-1.071-L*.123)*U,W+(L*.732+(1-L)*-.915-W)*U]};for(let L=1;L<8;L++)t.bar(2500136,.01,A(L/8,0),A(L/8,1),5);for(let L=1;L<5;L++)t.bar(2434087,.011,A(0,L/5),A(1,L/5),5);t.bar(it,.025,[_,1.204,.713],[_*.896,c-.018,h]),t.bar(it,.032,[_,1.07,-.92],[_,1.084,-.756]),t.bar(it,.023,[_*.862,.869,1.152],[_,1.193,.591]),dt(r,$t,[_,.673,.561],[g*.795,1.22,.691],[g*.886,1.18,.928],[g*.807,.94,.861]);for(let L=0;L<4;L++)n.bar(Ve,.015,[g*(.776+L*.006),.919+L*.065,.638],[g*(.812+L*.021),.983+L*.065,.841],5);let C=a?.882:1.002;dt(r,o,[0,1.113,-.894],[_*.85,1.152,-.898],[_*.91,C+.036,-1.72],[0,C,-1.79]),dt(r,o,[_*.85,1.152,-.898],[_*.91,C+.036,-1.72],[.594*g,C+.055,-1.709],[.595*g,1.17,-.911]),dt(r,it,[0,1.124,-.903],[g*.235,1.143,-.9],[g*.163,C+.033,-1.71],[0,C+.022,-1.8]),dt(r,it,[_*.91,C+.036,-1.72],[0,C,-1.79],[0,C-.158,-1.783],[_*.91,C-.121,-1.741]),t.bar(it,.023,[0,1.103,-.909],[_,1.132,-.9]),dt(r,$t,[_*.845,1.152,-.898],[g,1.135,-1.084],[_,.599,-.691],[_,1.05,-.84]),dt(r,$t,[_*.92,C+.036,-1.72],[g*.36,C,-1.795],[g*.31,.658,-1.789],[g*.685,.867,-1.747]);let y=(L,U)=>[L*g,C+U,-1.855+.095*L];dt(r,Pt,y(.368,-.046),y(.81,.069),y(.761,-.038),y(.484,-.154)),n.bar(Ve,.015,y(.368,-.046),y(.81,.069),7),t.box(Pt,.591*g,C-.043,-1.729,.39,.124,.113,0,.109*g,.27*g),n.bar(Ve,.018,[.396*g,C-.139,-1.825],[.793*g,C-.037,-1.786],9);for(let L=0;L<3;L++){let U=.555+L*.084;t.bar(6314326,.03,[g*U,C-.073+L*.022,-1.764],[g*U,C-.073+L*.022,-1.803+.009*L],10),s.bar(16774874,.019,[g*U,C-.072+L*.022,-1.803+.009*L],[g*U,C-.072+L*.022,-1.812+.009*L],9)}let E=Math.atan((1.113-C)/.896),R=(L,U,V)=>[g*L,1.112-(1.113-C)*U+V,-.896-.894*U];t.bar(Ve,.014,R(.572,.03,.042),R(.591,.936,.037),7);for(let L of[.13,.802])n.bar(It,.028,R(.498,L,.027),R(.498,L,.037),12),t.bar(Pt,.017,R(.498,L,.036),R(.498,L,.042),10);t.box(it,...R(.372,.456,.025),.184,.029,.319,-E);for(let L=0;L<5;L++)n.box(Ve,...R(.372,.323+.066*L,.048),.16,.012,.041,-E-.358);if(s.bar(Mr,.011,y(.41,-.05),y(.758,.04),7),s.bar(Mr,.009,y(.759,.04),y(.724,-.027),7),s.bar(Mr,.009,y(.424,-.056),y(.489,-.124),7),dt(r,it,R(.537,.1,.057),R(.554,.83,.055),R(.272,.96,.045)),dt(r,Mr,R(.497,.742,.057),R(.527,.794,.058),R(.281,.96,.047)),t.bar(Ve,.037,[g*.529,.636,-1.816],[g*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?Mr:Ve,.043,[g*.62,.59,-1.79],[g*.44,.93,-1.95],9),n.bar(i===2?Mr:Ve,.043,[g*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new ln(.054,.014,6,13),15216141,g*.271,.59,-1.91,-.12)),i===1)for(let L=0;L<5;L++){let U=.425+.077*L;n.bar(Ve,.014,[g*U,C-.186+.027*L,-1.846],[g*(U+.05),C+.012+.026*L,-1.838],5)}i===3&&(dt(r,16775391,[g*.04,1.138,-.903],[g*.17,1.153,-.9],[g*.129,C+.049,-1.71],[g*.033,C+.034,-1.791]),n.bar(It,.04,[_*1.11,.571,-.705],[_*1.11,.55,.753],8)),t.bar(Pt,.021,[0,1.148,-.913],[f*g,1.148,-.913]),n.bar(Ve,.012,[g*.54,1.15,-.938],[g*.33,1.224,-.887]),t.bar(Pt,.013,[g*.063,1.172,-.915],[g*.64,1.273,-.845],6),t.bar(it,.017,[_,1.22,-.638],[_*1.22,1.29,-.71]),t.box(Pt,_*1.226,1.292,-.71,.161,.106,.09,0,-g*.214),n.box(rh,_*1.226,1.292,-.661,.125,.08,.01,0,-g*.214),t.box(1448734,.361*g,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*g,1.32,.384,.272,.456,.025,-.15),t.box(it,.365*g,1.131,.047,.42,.423,.311),t.put(new Ii(.166,16,12),g>0?Ve:$t,.345*g,1.407,.031),t.put(new Ii(.168,16,3,0,pt*2,.89,.184),o,.345*g,1.407,.031),n.put(new Ii(.169,16,3,0,pt*2,1.87,.087),It,.345*g,1.407,.031),t.box($t,.345*g,1.329,-.088,.179,.067,.114,.14),n.put(new Ii(.17,16,5,-.16,pt+.32,1.12,.67),2699835,.345*g,1.407,.031,0,pt,0);for(let L of[-1,1])t.bar(L===1?o:$t,.048,[g*.347+L*.16,1.274,.017],[g*.347+L*.137,1.141,-.382]);let N=new ts([new Fi(g*.321,.773,1.633),new Fi(g*.539,.811,1.691),new Fi(g*.62,1.16,1.412),new Fi(g*.568,1.321,1.104)]);t.put(new io(N,14,.017,5,!1),2632493,0,0,0);for(let L=0;L<3;L++){let U=N.getPoint(L*.27+.24),V=N.getTangent(L*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,U.clone().sub(V).toArray(),U.clone().add(V).toArray(),6)}t.bar(921876,.019,[_,1.046,-.826],[_,1.202,.737],8);for(let L of[-.64,.59]){n.box(Ve,_+g*.008,.813,L,.032,.171,.073);for(let U of[.762,.867])n.bar(It,.011,[_,U,L],[_+.029*g,U,L],6)}n.bar(9276035,.061,[_,1.121,.568],[_+.016*g,1.121,.568],14),t.bar(1645596,.043,[_+.016*g,1.121,.568],[_+.022*g,1.121,.568],12),n.box(8750212,_+.026*g,1.121,.568,.018,.013,.058);for(let L=0;L<6;L++){let U=L*.052;n.bar(L%2?11707281:7362629,.083,[g*(.336+U*.1),.87+U*.155,1.445+U],[g*(.338+U*.1),.873+U*.155,1.464+U],12)}for(let L=0;L<4;L++){let U=L*pt/2+.785;n.bar(15720647,.007,[g*.375+.078*yn(U),.931+.077*Nt(U),1.856],[g*.377+.078*yn(U),.934+.077*Nt(U),1.883],5)}n.bar(Ve,.061,[g*.414,.497,.417],[g*.62,.497,.417],10),n.bar(It,.024,[g*.616,.497,.417],[g*.65,.497,.417],6);for(let L of[-1,1]){let U=L*(a?1.37:1.327),V=U+L*.136,W=L<0?1.043:1.167;t.bar(it,.053,[g*.424,.666,U],[g*.538,W,V],8),n.bar(Ve,.036,[g*.53,W,V],[g*.675,W,V],9),n.bar(It,.022,[g*.676,W,V],[g*.703,W,V],6);for(let te of[-1,1])n.bar(Ve,.041,[g*.177,.462,U+.173*te],[g*.378,.685,U+.174*te],7)}n.bar(12956826,.046,[g*.563,.907,1.146],[g*.555,1.403,1.083],10);for(let L of[.965,1.35])t.box(it,.558*g,L,1.114,.122,.04,.13);t.bar(2697516,.03,[g*.53,.636,1.592],[g*.48,1.192,1.799]),t.bar(2697516,.03,[g*.421,1.162,1.807],[g*.413,1.36,1.04]),t.bar(it,.026,[g*.45,1.156,1.397],[g*.48,1.155,1.79]),n.bar(Ve,.03,[g*.223,.587,1.708],[g*.46,1.18,1.831]),n.bar(10718064,.079,[g*.327,.855,1.358],[g*.377,.934,1.862],14),n.bar(rh,.084,[g*.372,.929,1.826],[g*.377,.935,1.874],14),n.put(new ln(.078,.01,7,22),13351330,.377*g,.936,1.877,-.143,.077*g),t.bar(197638,.07,[g*.376,.935,1.871],[g*.378,.937,1.88],22)}let m=Zt();dt(m,7574687,[-f,1.135,-.928],[f,1.135,-.928],[l,c-.027,u-.025],[-l,c-.027,u-.025]);let v=m.finish(new hn({vertexColors:!0,side:Gt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,e.add(v),t.box(1514527,0,c-.092,u-.065,l*2,.098,.015,.666),t.bar(Pt,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new ln(.156,.017,7,24),Ve,-.356,1.184,-.39,-.395),t.bar(Ve,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box($t,0,1.203,-.715,1.323,.127,.163,-.247);for(let g of[-1,1])t.bar(11352092,.026,[g*.327,1.338,.349],[g*.327,1.105,.577]),t.box(o,g*.259,.668,-1.877,.103,.037,.062),t.box(it,g*.259,.661,-1.902,.047,.022,.031);t.box(Pt,0,.796,-1.724,.756,.304,.126);for(let g=0;g<5;g++)n.box(Ve,0,.695+.052*g,-1.795,.671,.016,.022);t.bar(it,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(it,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(it,.035,[-l,c,u],[l,c,u]),t.bar(it,.032,[-l,c,h],[l,c,h]),t.bar(it,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(it,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let g of[-1,1]){n.put(new ln(.179,.012,5,22),8880765,g*.245,1.365,.812);for(let _=0;_<8;_++){let b=_*pt/4;t.box(Ve,g*.245+.105*yn(b),1.365+.105*Nt(b),.801,.131,.052,.023,0,0,b+.29)}n.bar(2960946,.05,[g*.245,1.365,.81],[g*.245,1.365,.837],9)}t.box($t,0,1.362,.659,1.012,.556,.192,.104);for(let g=-8;g<=8;g++)n.box(Ve,g*.057,1.356,.77,.01,.478,.018,.104);for(let g=-4;g<=4;g++)t.box(Pt,0,1.36+.051*g,.784+.005*g,.956,.018,.014);t.box(it,0,c-.115,.701,1.285,.102,.061);for(let g of[-1,1])t.bar(it,.026,[l*g,c,h],[.593*g,c-.106,.701]),n.bar(Ve,.016,[l*g,c,h],[.591*g,c-.233,.692]);t.box($t,0,c-.044,(h+.701)/2,1.238,.115,.712-h);for(let g=-8;g<=8;g++)n.box(Ve,.065*g,c-.043,.715,.049,.014,.026);if(i===2&&t.box(it,0,c-.209,.711,1.129,.128,.036),a)for(let g of[-1,1])s.box(16719893,.489*g,c-.11,.737,.214,.065,.021),s.box(16759393,.283*g,c-.11,.737,.134,.038,.021);else{s.box(16719885,0,c-.121,.737,1.16,.047,.021);for(let g=-9;g<=9;g++)s.box(16747888,g*.059,c-.121,.752,.042,.017,.009)}let x=jm(o),p=a?.521:.239,M=a?1.51:1.659;x.rotation.set(p,0,pt/2),x.position.set(0,1.363,M),e.add(x);for(let g of[-1,1]){let _=i===0?14907172:i===2?15247927:o,b=(y,E,R)=>[y*g,1.363+E*yn(p)-R*Nt(p),M+E*Nt(p)+R*yn(p)],A=[g*.188,1.197,M-.464];for(let y of[b(.185,.118,-.422),b(.185,.168,-.352),b(.185,.168,.351),b(.185,.089,.414),b(.185,-.106,.415),[.185*g,.956,1.806]]){let[E,R,N]=A,[L,U,V]=y;n.box(_,E,(R+U)*.5,(N+V)*.5,.053,.012,Math.hypot(U-R,V-N)+.005,Math.atan2(R-U,V-N)),t.box(2631204,E+g*.013,(R+U)*.5,(N+V)*.5,.006,.014,Math.hypot(U-R,V-N)+.005,Math.atan2(R-U,V-N)),A=y}let C=b(.183,.183,.221);n.box(Ve,...C,.077,.028,.097,p);for(let y of[.179,.255])n.box(It,...b(.183,.208,y),.087,.015,.019,p);n.box(14140075,...b(.183,.215,.217),.036,.015,.057,p),n.bar(Ve,.026,[.277*g,1.151,M-.217],[.277*g,1.171,M+.221],8),n.bar(Ve,.022,[.277*g,1.171,M+.221],[g*.144,.942,1.791],8)}let T=oh(512,214,(g,_,b)=>{g.fillStyle="#191c1c",g.fillRect(0,0,_,b),g.fillStyle="#f7f1dc",g.font="italic 1000 195px sans-serif",g.textAlign="center",g.fillText("T"+Ym[i],_/2,178,459);let A=g.createLinearGradient(0,37,0,b);A.addColorStop(0,"#9b6b3e00"),A.addColorStop(1,"#8e5831ac"),g.fillStyle=A,g.fillRect(0,0,_,b),g.fillStyle="#dfab6c80";let C=191;for(let y=0;y<1985;y++)C=C*16807%2147483647,g.fillRect(C%_,b-(C%186)**2/187,1+y%4,2);for(let y of[17,_-17])for(let E of[17,b-17])g.fillStyle="#b8b1a7",g.beginPath(),g.arc(y,E,8,0,2*pt),g.fill()});t.box(it,0,.853,1.787,.495,.223,.085),Wm(e,T,0,.857,1.834,.472,.197),t.box(Pt,0,c+.004,(u+h)/2,l*2+.055,.035,h-u+.14),t.box(o,0,c+.035,(u+h)/2,l*2+.033,.029,h-u+.148);for(let g of[-1,1]){let _=[g*(l+.016),c+.049,u-.074],b=[g*(l+.016),c+.049,h+.074],A=[g*(l+.045),c+.011,u-.068],C=[g*(l+.045),c+.011,h+.068];dt(r,o,_,b,C,A),n.bar(Ve,.01,A,C,7);for(let y=0;y<4;y++){let E=u+y*(h-u)/3;n.bar(It,.01,[g*(l-.014),c+.049,E],[g*(l-.014),c+.055,E],6)}}for(let g of[-1,1])t.box($t,g*(l-.072),c+.051,(u+h)/2,.087,.009,h-u+.145),t.box(16181710,g*(l-.133),c+.051,(u+h)/2,.015,.006,h-u+.145),dt(r,it,[g*.41,c+.053,.453],[g*.29,c+.154,.518],[g*.29,c+.116,-.258],[g*.385,c+.054,-.341]),dt(r,Ve,[g*.29,c+.154,.518],[g*.29,c+.116,-.258],[0,c+.116,-.258],[0,c+.154,.518]),t.box(Pt,g*.49,c-.141,.71,.262,.153,.044);t.box(Pt,0,c+.064,.161,.58,.083,.744),t.box(Pt,0,c+.084,.557,.536,.098,.078);for(let g=0;g<4;g++)n.box(Ve,0,c+.061+g*.023,.598,.506,.011,.023,.412);t.box(it,0,c+.104,-.285,.492,.07,.157);for(let g of[-1,1]){n.bar(Ve,.043,[g*.122,c+.124,.038],[g*.122,c+.124,-.637],10);for(let _ of[-.573,-.479,-.39])n.bar(It,.048,[g*.122,c+.124,_],[g*.122,c+.124,_+.031],8);t.bar(Pt,.033,[g*.122,c+.124,-.635],[g*.122,c+.124,-.641],8)}t.box(Pt,0,c-.042,u-.114,1.083,.123,.127),n.bar(Ve,.014,[-.557,c+.023,u-.176],[.557,c+.023,u-.176],8);for(let g=0;g<6;g++){let _=(g-2.5)*.176;n.box(Ve,_,c-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,_,c-.042,u-.188,.14,.071,.012);for(let b=-1;b<=1;b++)s.box(i===0?16770197:Mr,_+b*.044,c-.042,u-.198,.033,.048,.011)}if(t.bar(Pt,.009,[.581,1.407,.677],[.604,c+.479,.907],5),s.bar(16738339,.013,[.604,c+.457,.903],[.604,c+.486,.909],5),i===2){for(let b=0;b<4;b++){let A=(b-1.5)*.268;t.bar(Pt,.131,[A,c+.149,u+.048],[A,c+.149,u-.128],16),n.bar(Mr,.129,[A,c+.149,u-.129],[A,c+.149,u-.148],16),s.bar(16772036,.108,[A,c+.149,u-.148],[A,c+.149,u-.157],16)}let g=Zt(),_=15199730;for(let b of[-1,1]){dt(g,_,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.965,1.22,1.667],[b*.752,1.34,1.601],[b*.481,1.315,1.63]),dt(g,12306386,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.811,1.38,.796],[b*.693,1.43,1.01],[b*.752,1.34,1.601]),dt(g,_,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.823,1.147,.826],[b*.9,1.081,1.533],[b*.882,1.075,1.718]),dt(g,It,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.763,1.022,1.65],[b*.524,1.047,1.691]),t.box(Pt,b*.699,1.216,1.748,.353,.115,.053,0,0,-b*.103),s.box(12000013,b*.699,1.216,1.778,.32,.062,.025,0,0,-b*.103);for(let A=-3;A<=3;A++){let C=.699+.043*A;s.box(16738120,b*C,1.216-.0044*A,1.795,.033,.037,.011,0,0,-b*.103)}for(let A of[1.078,1.337,1.587])n.bar(Ve,.012,[b*.937,1.196,A],[b*.991,1.196,A],6);g.bar(_,.035,[b*.476,1.16,1.787],[b*.33,.641,1.798],10),g.bar(_,.037,[b*.332,.628,1.811],[b*.493,.717,1.794],10),g.bar(_,.033,[b*.49,.714,1.793],[b*.78,1.112,1.717],10),g.bar(_,.028,[b*.684,c-.083,.71],[b*.541,1.297,1.561],10),g.bar(_,.034,[b*.692,c+.024,u],[b*.66,c+.036,h+.11],10),t.box(16757248,b*.244,.579,1.845,.083,.134,.037);for(let A of[-1,1])g.bar(_,.021,[b*.809,.561,A*.698],[b*.798,1.071,A*.718],8)}g.bar(_,.054,[-.364,.63,1.832],[.364,.63,1.832],14),g.bar(_,.036,[-.675,c+.027,.677],[.675,c+.027,.677],12),g.box(_,0,c+.018,.649,1.379,.061,.161),gs(e,g,sh)}if(i===4){for(let g of[-1,1])n.bar(Ve,.026,[g*.554,1.212,1.131],[g*.643,1.899,1.533],8),n.bar(Ve,.021,[g*.552,1.302,1.582],[g*.643,1.887,1.533],7),t.box($t,g*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,g*.974,1.944,1.571,.031,.029,.298,-.176);t.box($t,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return gs(e,t,V_),gs(e,n,Jm),gs(e,r,i===2?sh:G_),gs(e,s,qm),xf.set(i,e),e.clone()}var yf=new Map;function Y_(i,e){let t=i+(e?16777216:0);if(yf.has(t))return yf.get(t);let n=Zt(),r=Zt(),s=Zt(),o=Zt(),a=Zt(),c=[],l=e?144:72,u=9;for(let m=0;m<=l;m++){let v=m/l,x=v+.036*Nt(v*pt)-.012*Nt(2*pt*v),p=v*u*2*pt;c.push(new Fi(.069*yn(p),.117+.737*x,.069*Nt(p)))}let h=new qe(i).multiplyScalar(1.72);n.put(new io(new ts(c),l,.0165,e?7:5,!1),h,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let m of[.075,.846])n.bar(2631722,.088,[0,m,0],[0,m+.047,0],10),n.bar(16768170,.089,[0,m+.015,0],[0,m+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let m of[.059,.274,.321])a.bar(3882049,.055,[0,m,0],[0,m+.019,0],10);a.bar(It,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let f=(m,v,x,p)=>a.bar(p,x,[.12,m,0],[.12,m+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),f(.038,.293,.038,h),f(.072,.036,.041,$t),f(.131,.124,.0395,15984335),f(.173,.019,.041,It),f(.292,.034,.042,$t),f(.331,.014,.031,It),f(.345,.021,.015,i),a.bar(It,.014,[0,.033,0],[.12,.033,0],8);for(let m of[-1,1])r.bar(8618627,.036,[0,0,m*.184],[0,1,0],7),r.bar(It,.039,[0,0,m*.184],[0,.135,m*.159],7),s.bar(10197134,.027,[0,0,m*.156],[0,1,0],7),s.bar(h,.034,[0,.72,m*.044],[0,.91,m*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let m=0;m<5;m++)r.bar(2630954,.069,[0,.515+m*.061,0],[0,.569+m*.061,0],8,.045);r.bar(It,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(Ve,.042,[0,.84,-.128],[0,.84,.128],8);for(let m of[-1,1])r.bar(It,.026,[0,.84,.115*m],[0,.975,.012*m],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(It,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(Ve,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let m of[-1,1])o.box(h,.036*m,.59,0,.004,.46,.036);for(let m of[-1,1])o.box(8815225,0,.502,.052*m,.093,.876,.014);for(let m of[.045,.944])o.bar(Ve,.064,[-.056,m,0],[.056,m,0],8);let d=[r.finish(xo),s.finish(xo),n.finish(bf),a.finish(bf),o.finish(Jm)];for(let m of d)m.castShadow=!0;return yf.set(t,d),d}function $_(i){let e=[-1,1].map(s=>new es(.282,.282,2.52,16).rotateX(pt/2).translate(s*.377,.937,2.99)),t=ih(e);for(let s of e)s.dispose();let n=new Ut({transparent:!0,side:fi,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
   varying vec4 jet;
   varying vec3 ray;
   void main(){
    float d=sign(position.x);
    jet=vec4(position-vec3(.377*d,.937,1.88),d);
    vec4 mv=modelViewMatrix*vec4(position,1.);
    ray=mv.xyz*mat3(modelViewMatrix);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`
   uniform float time,thrust;
   varying vec4 jet;
   varying vec3 ray;
   const int STEPS=${i?16:8};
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
   }`}),r=new ft(t,n);return r.name="twin-exhaust",r.renderOrder=3,r}function Z_(){let e=new Float32Array(57),t=new Float32Array(19),n=new yt;n.setAttribute("position",new at(e,3).setUsage(kn)),n.setAttribute("phase",new at(t,1).setUsage(kn));let r=new Ut({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new jr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(c,l){let u=ye((38-c.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-l*10)),s.visible=a>.018,!!s.visible){o+=l,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let h=0;h<19;h++){let f=t[h]=(o*1.12+h/19)%1,d=.39+Nt(12.39*h)*(.021+f*.35);e[h*3]=d+Nt(o*3)*f*.25,e[h*3+1]=1.08+f*(1.67+.48*Nt(h*35.81)),e[h*3+2]=1.85+f*(.55+Math.min(5.3,c.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}function Qm(i,e=!1,t=null){let n=oi.includes(t)?t:oi[i];z_(e);let r=new ui,s=q_(i),o=[],a=[],c=new Fi,l=.448,u=i===2?15857147:Et[i].color,h=i===1||i===3?1.37:1.327;r.add(s);for(let y of[-1,1]){for(let U of[-h,h]){let V=jm(u,e),W=Y_(n,e),[te,Y,re,se,ce]=W.slice(0,U<0?4:5).map(Ie=>Ie.clone());se.scale.x=y,V.position.set(y*.93,l,U),V.rotation.y=y<0?pt:0,V.name=(U<0?"front":"rear")+(y<0?"-left":"-right"),re.name=V.name+"-spring",o.push({w:V,d:y,z:U,lower:te,upper:Y,spring:re,sleeve:se,blade:ce}),r.add(V,te,Y,re,se),ce&&r.add(ce)}let E=Zt();E.box(6579558,0,0,0,.082,.137,1.199),E.box(11247245,.046*y,-.066,0,.048,.033,1.187);for(let U of[-1,1])for(let V of[.16,.35,.547])E.bar(It,.012,[.053*y,.048,U*V],[.071*y,.048,U*V],6);for(let U=-1;U<=1;U++)E.box(Ve,.035*y,0,U*.508,.054,.139,.086);E.box(u,.051*y,0,0,.027,.037,.85);let R=E.finish(H_),N=Zt();R.castShadow=!0;for(let U of[-1,1])N.bar(rh,.027,[0,0,.38*U],[y,0,.38*U]);let L=N.finish(xo);R.position.set(y*.791,.633,0),L.position.set(y*.544,.635,0),L.scale.x=.25,a.push({head:R,shaft:L,d:y}),s.add(R,L)}let f=new ft(new es(.04,.04,1,6),new rn({color:16773009}));r.add(f);let d=$_(e);s.add(d),f.visible=d.visible=!1;let m=Z_();r.add(m.points);let v=i===1||i===3?1.697:i===2?1.894:1.783,x=Zt();for(let y of[-1,1])x.bar(16777215,.014,[y*.719,.629,1.59],[y*.719,1.202,1.55]),x.bar(16777215,.018,[y*.738,1.245,.709],[y*.671,v-.038,.605]),x.box(16777215,.859*y,.62,0,.011,.025,1.002);x.box(16777215,0,v-.028,.728,1.305,.033,.016);let p=x.finish(new rn({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:Sr}));p.visible=!1,s.add(p);let M=Gm(s,o,l),T=0,g=!1,_=1.8,b=2.35,A=0,C=0;return{group:r,tires:o,dispose(){for(let{head:y,shaft:E}of a)y.geometry.dispose(),E.geometry.dispose();for(let y of[d,f,m.points,p])y.geometry.dispose(),y.material.dispose();r.clear()},update(y,E){r.position.set(y.x,y.y,-y.s),r.rotation.set(y.pitch,-y.yaw,y.roll,"YXZ"),T+=E,y.shield>1&&!y.out&&(g=!0),(!y.shield||y.out)&&(g=!1),y.shot>C+.01&&(b=y.fury?.66:2.35),y.ram>A+.01&&(_=y.fury?.72:1.8),C=y.shot,A=y.ram,p.visible=!!(g||y.fury||y.hit>.28)&&!y.out,p.visible&&(p.material.color.setHex(y.hit>.28?16751927:y.fury&&(!g||Nt(T*5)>0)?16724e3:2018047),p.material.opacity=.76+.21*Nt(T*9.5)),m.update(y,E),M(y,E);for(let{head:R,shaft:N,d:L}of a){let U=y.dir===L&&y.ram>_-.46?2.6*Nt((_-y.ram)*6.82):0;R.position.x=L*(.791+U),N.scale.x=.251+U}if(d.visible=!!y.boost&&!y.out,d.visible){let R=d.material.uniforms;R.time.value=T,R.thrust.value=.86+.26*ye(y.v/78,0,1)+(y.nitro>0?.12:0)}if(f.visible=y.shot>b-.16,f.visible){f.material.color.setHex(y.fury?16729633:16773009);let R=c.set(y.dx,y.dy,-y.beam).applyQuaternion(r.quaternion.clone().invert());f.position.copy(R).multiplyScalar(.5),f.position.y+=1.91,f.scale.y=R.length(),f.quaternion.setFromUnitVectors(B_,R.normalize())}}}}var{sin:tr,cos:Er,PI:nr,abs:J_,max:xT,min:e0}=Math,vo={nitro:60671,repair:5177221,shield:4691199,fury:16738593},Cn=1712163,K_=2301983,j_=3222569,Tr=9407875,xs=4999235,Ma=8799273,ah=16759316;function ch(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new ni(n);return r.colorSpace=Lt,r.anisotropy=4,r}function Q_(){let i=ch((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,nr*2),e.fill())}});return i.wrapS=i.wrapT=di,new hn({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function eb(i,e){let t=Zt(),{box:n,bar:r,put:s}=t;function o(h,f,d,m){n(Cn,h,f,d,m,.22,.046);for(let v=0;v<5;v++)n(ah,h+m*(v-2)*.188,f,d+.027,m*.091,.236,.013,0,0,-.48)}function a(h,f,d,m,v,x,p=0,M=0){s(new ln(m,v,6,24),x,h,f,d,p,M)}if(i==="tires"){for(let h=0;h<3;h++){let f=h===2?.07:h===0?-.52:.53,d=h===2?.83:.23,m=h===2?.04:-.11,v=h===2?.57:nr*.5;a(f,d,m,.374,.156,K_,v);for(let x=0;x<20;x++){let p=2*nr*x/20,M=Er(p)*.52,T=tr(p)*.52,g=new Fn().setFromEuler(new xn(v,0,p));s(new Ri(.057,.111,.225),j_,f+M,d+T*Er(v),m+T*tr(v),g)}a(f,d-.102*tr(v),m+.102*Er(v),.295,.019,xs,v)}o(0,.29,.473,1.86);for(let h of[-1,1])n(Ma,.76*h,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let h=0;h<2;h++){let f=h===0?-.48:.46,d=h===0?-.17:.09,m=h===0?1.23:1.07;r(h===0?12334876:13976593,.419,[f,0,d],[f,m,d],24);for(let v of[.04,m*.31,m*.68,m-.02])a(f,v,d,.42,.023,xs,nr*.5);r(16768925,.422,[f,m*.38,d],[f,m*.61,d],24),r(Cn,.083,[f+.21,m,d],[f+.21,m+.036,d],10),n(Cn,f,.49*m,d+.428,.212,.212,.02,0,0,nr*.25),n(ah,f,.49*m,d+.442,.162,.162,.015,0,0,nr*.25),n(Cn,f,.51*m,d+.455,.042,.11,.012),n(Cn,f,.423*m,d+.455,.04,.034,.012);for(let v=0;v<12;v++)n(v%2?Ma:xs,f+.36*tr(v*.21),m*.21+.024*v,d+.415*Er(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(Ma,0,.46,0,1.48,.71,1.02,.04,0,.03),n(Cn,0,.19,.04,1.78,.23,1.13),n(xs,0,.77,0,1.61,.18,1.12);for(let h of[-1,1]){n(Cn,.52*h,.92,0,.56,.29,1.11,0,0,-.34*h);for(let f=0;f<4;f++){let d=f*.25-.39;r(Tr,.074,[.57*h,1.03,d],[.96*h,.69,d],8),r(xs,.077,[.96*h,.69,d],[.92*h,.41,d],8),r(Cn,.053,[.34*h,.78,d],[.34*h,1.18,d],8),r(Ma,.109,[.34*h,1.18,d],[.34*h,1.21,d],8)}for(let f=0;f<6;f++)n(f%2?Tr:Cn,.52*h,.75+f*.045,.578,.49,.027,.14,0,0,-.34*h)}for(let[h,f,d]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,d,[h,f,.51],[h,f,.646],16),a(h,f,.655,d-.021,.018,Tr),r(Tr,d*.32,[h,f,.66],[h,f,.705],8);r(Ma,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(xs,0,2,0,.08,4.28,.083),n(Cn,0,.27,0,.18,.61,.18),n(ah,0,.55,0,.19,.102,.19),n(Tr,0,4.17,0,1.23,.045,.075);else{let h=vo[i];n(Cn,0,.54,0,1.48,.94,1.11),n(h,0,.58,0,1.55,.71,1.165),n(xs,0,1.06,0,1.55,.124,1.14);for(let f of[-1,1]){n(Cn,0,.55,.586*f,.94,.538,.042),n(Cn,.767*f,.548,0,.09,.56,.68);for(let d of[-1,1])n(Cn,.65*f,.556,.5*d,.242,1.11,.24),n(Tr,.65*f,.873,.607*d,.146,.21,.054),r(Tr,.039,[f*.637,.238,.6*d],[f*.637,.238,.646*d],6);for(let d=-2;d<=2;d++)n(Tr,.627*f,1.15,d*.17,.165,.068,.112);n(Cn,0,.545+.484*f,0,1.625,.128,1.235)}}let c=t.finish(e).geometry,l=c.attributes.position,u=new Float32Array(l.count*2);for(let h=0;h<l.count;h++)u[2*h]=l.getX(h)+l.getZ(h)*.43,u[2*h+1]=l.getY(h)+l.getZ(h)*.69;return c.setAttribute("uv",new at(u,2)),c}function tb(i){let e="#"+(vo[i]??ah).toString(16).padStart(6,"0");return ch(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,c],l)=>l?t.lineTo(a,c):t.moveTo(a,c)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*nr),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function nb(i,e,t,n=!1){let r=new Pi(e,t,36);return r.instanceMatrix.setUsage(kn),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function ib(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new yt;o.setAttribute("position",new at(t,3)),o.setAttribute("color",new at(n,3));let a=new ra(o,new no({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Sr}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let c;return(l,u,h)=>{l!==c&&(c=l,r.length=0,s.clear());for(let d of l.list){let m=s.get(d.i)||[0,0],v=d.flash||0,x=d.hit||0;if(!l.test&&J_(d.s-u.s)<70&&(v>m[0]+.15||x>m[1]+.08)){let p=d.event>=4&&d.event<=7&&v>m[0],M=p?Object.values(vo)[d.event-4]:16747044;for(let T=0;T<42&&r.length<210;T++){let g=T%2?1:-1,_=Math.random;r.push({x:d.x+g*.92,y:d.y+.47+_()*.8,z:-d.s-.53,dx:g*(1+_()*10)+d.vx,dy:1+_()*9,dz:-d.v*(.32+_()*.81)+_()*6,life:.2+_()*.4,c:new qe(T%4?M:16776416)})}}s.set(d.i,[v,x])}let f=0;for(let d=0;d<r.length;d++){let m=r[d];if(m.life-=h,m.dy-=h*20,m.life<=0)continue;r[f]=m;let v=.006+.009*e0(1,m.life*5);m.x+=m.dx*h,m.y+=m.dy*h,m.z+=m.dz*h;let x=e0(1,m.life*5);t.set([m.x,m.y,m.z,m.x-m.dx*v,m.y-m.dy*v,m.z-m.dz*v],f*6),n.set([m.c.r*x*3,m.c.g*x*3,m.c.b*x*3,m.c.r*x*.1,m.c.g*x*.1,m.c.b*x*.1],f*6),f++}r.length=f,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function t0(i){let e={},t={},n=[],r=Q_(),s=new sn(1,1),o=(p,M,T=!1)=>{let g=nb(i,p,M,T);return n.push(g),g};for(let p of["tires","barrel","wreck","jump",...Object.keys(vo)])e[p]=o(eb(p,r),r,!0);for(let p of["jump","danger",...Object.keys(vo)])t[p]=o(s,new rn({map:tb(p),alphaTest:.37,side:Gt}));let a=ch((p,M)=>{let T=p.createLinearGradient(0,0,M,0);for(let[_,b]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])T.addColorStop(_,"rgba(255,255,255,"+b+")");p.fillStyle=T,p.fillRect(0,0,M,M),p.globalCompositeOperation="destination-in";let g=p.createLinearGradient(0,0,0,M);g.addColorStop(0,"#fff0"),g.addColorStop(1,"#ffff"),p.fillStyle=g,p.fillRect(0,0,M,M)}),c=ch((p,M)=>{let T=p.createRadialGradient(M/2,M/2,0,M/2,M/2,M/2);T.addColorStop(0,"#fff"),T.addColorStop(.39,"#ffffff6b"),T.addColorStop(.65,"#ffffff21"),T.addColorStop(1,"#ffffff00"),p.fillStyle=T,p.fillRect(0,0,M,M)});function l(p,M){return o(s,new rn({map:p,transparent:!0,opacity:M,blending:Sr,depthWrite:!1}))}let u=l(c,.85),h=l(a,.91),f=o(s,new rn({map:c,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d=new zt,m=new qe,v=ib(i);function x(p,M,T,g,_,b=1,A=1,C=0,y=0,E){d.position.set(M,T,g),d.rotation.set(C,_,y,"YXZ"),d.scale.set(b,A,1),d.updateMatrix(),E!==void 0&&p.setColorAt(p.count,m.setHex(E)),p.setMatrixAt(p.count++,d.matrix)}return(p,M,T)=>{for(let g of n)g.count=0;if(v(p,M,T),!p.test){for(let g=M.cursor||0;g<en.length;g++){let{x:_,s:b,kind:A}=en[g],C=b-M.s;if(C>196)break;if(C<0)continue;let y=Se(_,b),E=-Math.atan(Ln(b)),R=vo[A],N=-b,L=Er(E),U=tr(E),V=Math.atan(Se(_-U*.5,b+L*.5)-Se(_+U*.5,b-L*.5)),W=Math.atan(Se(_+L*.5,b+U*.5)-Se(_-L*.5,b-U*.5));x(e[A],_,y,N,E,1,1,V,W),x(f,_,y+.048,N,E,3.65,2.72,-nr*.5+V,W);let te=Math.atan2(M.x-_,C+9),Y=ye((C-30)/95,0,1),re=ye(C/9,.035,1);if(R){let se=1+.09*tr(p.t*6.3+g),ce=2.61+Y*1.16,Ie=(1.44+Y*1.5)*re;x(h,_,y+1.05+3.6*re,N,te,1.62*se*re,7.2*re,0,0,R),x(u,_,y+ce,N,te,Ie*2.9*se,Ie*2.9*se,0,0,R),x(t[A],_+.15*tr(te),y+ce,N+.15*Er(te),te,Ie,Ie),x(u,_,y+.075,N,E,4.5,4,-nr*.5+V,W,R),x(t[A],_+.654*tr(E),y+.547,N+.654*Er(E),E,.522,.522)}else{let se=(.92+1.32*Y)*re;x(t.danger,_,y+1.98+Y*.78,N,te,se,se)}}for(let[g,,_]of Qn){let b=g-_*.57;if(!(b<M.s-12||b>M.s+212))for(let A of[-1,1]){let C=rt(b)+A*(At(b)+.38),y=Se(C,b),E=-Math.atan(Ln(b-27))-.18*A;x(e.jump,C,y,-b,E),x(t.jump,C+.068*tr(E),y+2.82,-b+.068*Er(E),E,1.32,2.64)}}}for(let g of n)g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0))}}var{min:rb,max:Ta,abs:qn,sin:mt,cos:On,PI:hh}=Math,_i=i=>(i=ye(i,0,1),i*i*(3-2*i)),yo=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function sb(){let e=yo(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,c){o*=c/512,a*=c/512;let l=o|0,u=a|0,h=_i(o-l),f=_i(a-u),d=c-1,m=l&d,v=l+1&d,x=(u&d)*32,p=(u+1&d)*32;return(n[x+m]*(1-h)+n[x+v]*h)*(1-f)+(n[p+m]*(1-h)+n[p+v]*h)*f}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let c=(o*512+a)*4,l=r(a,o,4),u=r(a,o,16),h=r(a,o,32),f=(o*22+a*4)*hh*2/512+l*14+u*1.3+h*.62,d=(o*19+a*7)*hh*2/512+l*11+u*2.2,m=f+.31*On(f)+.33*mt(d-f);t[c]=e()*255,t[c+1]=ye(125+mt(m)*83+On(2*m+.7)*25+mt(d)*27,0,255),t[c+2]=(l*.57+u*.31+h*.12)*255,t[c+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,c=e()*512|0,l=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let h=-4;h<=4;h++)h*h+u*u*1.8<l*l&&(t[4*((c+u&511)*512+(a+h&511))+3]=h+u>.35*l?234:45+90*e())}let s=new mi(t,512,512,An);return s.wrapT=s.wrapS=di,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=nn,s.minFilter=wn,s.needsUpdate=!0,s}var ob=[.963,.963,1.036,.906,.897];function ab(i){let e=1.42*mt(.039*i)+.47*mt(.102*i);return[-2.65+e+.84*mt(.061*i),2.65+e-.76*mt(.084*i),-6.02+1.82*mt(.026*i+.9)+.63*mt(.124*i+.21),6.13+1.78*mt(.043*i+2.45)+.74*On(.112*i),3.6*mt(.031*i+.17)+.56*On(.106*i)]}function cb(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,c,l,u)=>ye(128+(t[a+l]-t[c+l])*u,0,255);for(let a=0;a<e;a++)for(let c=0;c<e;c++){let l=4*(a*e+c),u=4*(a*e+(c-1&r)),h=4*(a*e+(c+1&r)),f=4*((a-1&r)*e+c),d=4*((a+1&r)*e+c);n[l]=s(h,u,1,1.43),n[l+1]=s(d,f,1,1.43),n[l+2]=s(h,u,3,.72),n[l+3]=s(d,f,3,.72)}let o=new mi(n,e,e,An);return o.wrapS=o.wrapT=di,o.anisotropy=4,o.minFilter=wn,o.magFilter=nn,o.generateMipmaps=!0,o.needsUpdate=!0,o}function lb(i){let e=new hn({roughness:.97,vertexColors:!0}),t={value:0},n=cb(i),r=new rs().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=wi,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function n0(){let i=[],e=[],t=[],n=new Map;function r(l,u,h,f,d=1){let m=i.length/3,v=n.get(f);return v||(v=new qe(f),n.set(f,v)),i.push(l,u,h),e.push(v.r*d,v.g*d,v.b*d),m}function s(l,u,h,f){t.push(l,u,h,l,h,f)}function o(l,u,h,f,d,m=1,v=1){s(r(...l,d,m),r(...u,d,m),r(...h,d,v),r(...f,d,v))}function a(l,u,h,f,d,m,v){let x=l-f/2,p=l+f/2,M=h-m/2,T=h+m/2,g=u+d;o([x,u,T],[p,u,T],[p,g,T],[x,g,T],v,.77),o([p,u,T],[p,u,M],[p,g,M],[p,g,T],v,.77),o([p,u,M],[x,u,M],[x,g,M],[p,g,M],v,.77),o([x,u,M],[x,u,T],[x,g,T],[x,g,M],v,.77),o([x,g,T],[p,g,T],[p,g,M],[x,g,M],v)}function c(l){let u=new yt;u.setAttribute("position",new lt(i,3)),u.setAttribute("color",new lt(e,3)),u.setIndex(t),u.computeVertexNormals();let h=new ft(u,l);return h.castShadow=h.receiveShadow=!0,h}return{pt:r,quad:s,panel:o,post:a,finish:c,tri:(l,u,h)=>t.push(l,u,h)}}function bo(i,e,t,n){let r=Se(i,e);if(t<=27)return r;let s=.019*i+.012*e+.44*mt(.024*e-.013*i)+.15*mt(.038*i+.017*e)-1.22,o=.021*i-.028*e+.29*On(e*.052+i*.017),a=.058*i-.019*e+.81*mt(.018*i+.027*e),c=mt(s+.24*On(2*s)+.065*mt(a)),l=1.11-1.1*Math.sqrt(c*c+.012),u=mt(a*.73+mt(s)*1.23),h=1.08-1.07*Math.sqrt(u*u+.008),f=1.7+(1-.91*n)*(l*(20.8+7.6*On(o))+5.2*mt(o*.73)+2.3*mt(.041*i+.023*e)+h*(2.3+2.8*l));return r+_i((t-27)/39)*(f-r)}function*hb(i,e,t){let s=e/2,o=[];for(let M=-104;M<=104;M++){let T=qn(M),g=T-47,_=g-18,b=_-29;o.push(Math.sign(M)*(T<=40?T*.3:T<=47?12+(T-40)*.86:_<=0?18.02+.82*g+.049*g*g:b<=0?48.656+2.58*_+.026*_*_:145.342+4.09*b+.74*b*b+.239*b**3))}let a=new yt,c=209*(s+1),l=new Float32Array(c*3),u=new Float32Array(c*2),h=new Float32Array(c*4),f=new Float32Array(c),d=new Float32Array(c*3),m=new Uint16Array(s*208*6),v=0;for(let M=0;M<=s;M++){M%10===0&&(yield);let T=i+M*2,g=rt(T),_=At(T),b=fn(T),A=ab(T),C=T<500?46:1e3*Math.round(T/1e3),y=qn(T-C)<2.5&&C<=Dt;for(let E=0;E<209;E++){let R=o[E],N=qn(R),L=g+R,U=bo(L,T,N,b);if(N<_){let te=0;for(let Y=0;Y<5;Y++){let re=qn(qn(R-A[Y])-ob[Y]);te=Ta(te,_i(1-re/.48)*(Y<2?1:.66))}U-=.019*te*_i(_-N)}let V=M*209+E;for(let te=0;te<4;te++)h[V*4+te]=A[te];f[V]=A[4],l[3*V]=L,l[3*V+1]=U,l[3*V+2]=-T,u[2*V]=R,u[2*V+1]=_;let W=.962+.052*On(L*.19+T*.1)+.079*mt(U*.32+L*.04);if(N>16&&N<178&&b<.95){let te=0;for(let Y of[7,17,29]){let re=L+Y*.786,se=T+Y*.618,ce=bo(re,se,qn(re-rt(se)),fn(se))-U;te=Ta(te,_i((ce/Y-.411)/.215))}W*=1-.44*te*_i((N-16)/12)*_i((178-N)/60)}if(y){let te=qn(L-rt(C))-At(C)-1.38;W*=1-.64*_i(1-Math.hypot(te*.57,(T-C)*.48))}d[3*V]=(.887-.076*b)*W,d[3*V+1]=(.484+.226*b)*W,d[3*V+2]=(.219+.328*b)*W,M&&E&&(m[v++]=V-209-1,m[v++]=V-209,m[v++]=V,m[v++]=V-209-1,m[v++]=V,m[v++]=V-1)}}yield,a.setAttribute("position",new at(l,3)),a.setAttribute("uv",new at(u,2)),a.setAttribute("color",new at(d,3)),a.setAttribute("grooves",new at(h,4)),a.setAttribute("skid",new at(f,1)),a.setIndex(new at(m,1)),a.computeVertexNormals();for(let M of[0,s]){let T=i+M*2,g=fn(T);for(let _=0;_<209;_++){let b=M*209+_,A=l[b*3],C=(N,L)=>bo(N,L,qn(N-rt(L)),g),y=C(A-.65,T)-C(A+.65,T),E=C(A,T+.65)-C(A,T-.65),R=1/Math.hypot(y,1.3,E);a.attributes.normal.setXYZ(b,R*y,R*1.3,R*E)}}let x=a.attributes.normal.array;for(let M=0;M<x.length;M+=3){let T=.69*x[M]+.48*x[M+1]-.54*x[M+2],g=_i((.43-T)/.48);d[M]*=1-.42*g,d[M+1]*=1-.43*g,d[M+2]*=1-.21*g}let p=new ft(a,t);return p.receiveShadow=!0,p}function ub(i){let e=new ca({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
`+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vButte=position;
   float horizon=smoothstep(370.,512.,distance(cameraPosition.xz,position.xz));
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
   float rDist=distance(cameraPosition,vButte);
   float rHaze=clamp(.075+.87*smoothstep(85.,530.,rDist)+.19*(1.-smoothstep(6.,46.,vButte.y)),.085,.96);
   vec3 hazeColor=mix(vec3(.72,.469,.306),vec3(.516,.375,.308),smoothstep(9.,43.,vButte.y));
   gl_FragColor.rgb=mix(gl_FragColor.rgb,hazeColor,rHaze);
  `)},e}function fb(i,e,t,n,r,s){let a=e()*6,c=[],l=.32+.54*e(),u=.83+.68*e(),h=e()*.42;for(let p=0;p<34;p++){let M=a+2*hh*(p+.34*e())/34,T=e()**4,g=.93+.078*mt(5*M)+.058*On(7*M)+e()*.1-.17*T,_=.012*mt(M*3)+.03*e()-.08*T-h*_i((.46+mt(M))*.9);c.push([On(M)*g,mt(M)*g*u,_,.91+.15*e()-.51*T])}let f=.43+.19*e(),d=yo(t*713+n*831|0),m=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[f-.11,.9,10703669],[f-.05,.8,8404528],[f,.81,11757121],[f+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],v;for(let p=0;p<m.length;p++){let[M,T,g]=m[p],_=[],b=p>=2&&p<=6?d:e;for(let A=0;A<34;A++){let[C,y,E,R]=c[A],N=T*(1+Ta(0,M)*(l-.66))*(.96+.08*b())*s,L=r*(M+Ta(0,M)**2*E)+.34*(d()-.5);_.push(i.pt(t+C*N,L,n+y*N,g,R*(.84+d()*.32)))}if(p)for(let A=0;A<34;A++){let C=(A+1)%34;i.quad(v[C],v[A],_[A],_[C])}v=_}let x=i.pt(t,r*(.998-h*.2),n,13074515);for(let p=0;p<34;p++)i.tri(v[p],x,v[(p+1)%34])}function i0(i,e,t,n,r,s,o){let c=e()*6,l=s*(.5+e()*.78),u=i.pt(t,n+l,r,o),h;for(let f=0;f<5;f++){let d=c+f*2*hh/5,m=s*(.69+e()*.52),v=On(d)*m,x=mt(d)*m,p=i.pt(t+v,n-.31*s,r+x,o,.39);f||(h=p),i.pt(t+.61*v,n+l*(.56+.43*e()),r+.61*x,o,.97+e()*.23)}for(let f=0;f<5;f++){let d=h+f*2,m=h+(f+1)%5*2;i.quad(m,d,d+1,m+1),i.tri(m+1,d+1,u)}}function db(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,c=s*(.3+.76*e()),l=s*(.05+.84*e()),u=s*(.035+e()*.07),h=On(a)*l,f=mt(a)*l,d=o%3?12162891:8943681;i.tri(i.pt(t+h*.16-u,n-.09,r+f*.16,d,.3),i.pt(t+h*.16+u,n-.09,r+f*.16+u,d,.42),i.pt(t+h+.18*c,n+c,r+f,d,1.55))}}var bi=1384744,_o=16774104,ki=16733964,lh=6709849;function pb(i,e,t){let n=rt(e)+t*(At(e)+.3),r=Se(n,e),s=-e,o=(Ln(e+16)-Ln(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,_o),i.post(n,r+.79,s,.118,.31,.103,ki),i.post(n,r+.68,s,.111,.11,.105,bi),qn(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,lh);let a=Math.atan(Ln(e-16))+.22*t,c=(l,u,h=0)=>[n+l*On(a)-h*mt(a),r+u,s+l*mt(a)+h*On(a)];i.panel(c(-1.25,1.02),c(1.25,1.02),c(1.25,2.4),c(-1.25,2.4),_o),i.panel(c(-1.19,1.08,.012),c(1.19,1.08,.012),c(1.19,2.34,.012),c(-1.19,2.34,.012),bi);for(let l of[-.52,.52]){let u=l+t*.49,h=l+t*.06;i.panel(c(u,1.17,.023),c(h,1.17,.023),c(h-t*.57,1.71,.023),c(u-t*.57,1.71,.023),16763941),i.panel(c(u-t*.57,1.71,.023),c(h-t*.57,1.71,.023),c(h,2.25,.023),c(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,bi);let a=(u,h)=>{let f=ye((u-3.52)*1.42,0,1),d=ye((u-1.21)/3,0,1);return[n+t*(h?.85-f*f*.8:.018),r+u,s+.11*mt(4*d+e)*h]},c=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],l=[bi,_o,bi,ki,_o,ki,ki,ki,ki,ki];for(let u=1;u<c.length;u++){let h=c[u-1],f=c[u];i.panel(a(h,0),a(h,1),a(f,1),a(f,0),l[u-1])}}}function mb(i,e,t){let n=rt(e),r=Se(n,e),s=At(e)+1.38,o=Ta(r,Se(n-s,e),Se(n+s,e))+7.35,a=-e;for(let l of[-1,1]){let u=n+l*s,h=Se(u,e)-.13;i.post(u,h-.94,a,1.04,o-h+2.32,.81,bi),i.post(u,h-.94,a,1.39,1.19,1.19,bi),i.post(u,h-.94,a,1.13,1.38,.86,lh),i.post(u,h+.44,a,1.11,.84,.85,ki);for(let f=0;f<3;f++){let d=h+1.54+f*.66;i.panel([u-.51,d,a+.41],[u+.51,d+.41,a+.41],[u+.51,d+.72,a+.41],[u-.51,d+.31,a+.41],_o)}for(let f of[-1,1])i.post(u+f*.507,h,a+.394,.072,o-h+1.28,.068,10263968);for(let f of[-1,1]){let d=u+l*f*1.39;i.post(d,Se(d,e)-.7,a,.056,o-Se(d,e)+3.4,.056,lh),i.post(d,Se(d,e)-.7,a,.161,.884,.161,bi),i.panel([d,o+1.41,a],[d+l*1.53,o+1.16,a-.43],[d+l*1.53,o+2.11,a-.43],[d,o+2.7,a],f>0?ki:bi)}}i.post(n,o,a,2*s+1.05,1.91,1.04,bi),i.post(n,o-.11,a,2*s+1.05,.12,1.04,ki),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,lh),i.post(n,o-.17,a,2*s+.25,.07,.77,bi);for(let l of[-1,1])for(let u=0;u<7;u++)for(let h=0;h<5;h++)(u+h)%2===0&&i.post(n+l*(s-u*.36),o+.05+h*.36,a+.546,.36,.36,.04,_o);if(!t.has(e)){let l=document.createElement("canvas");l.width=1024,l.height=128;let u=l.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===Dt?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let h=new ni(l);h.colorSpace=Lt,h.anisotropy=4,t.set(e,new rn({map:h}))}let c=new ft(new sn(rb(13.5,2*s-5.3),1.69),t.get(e));return c.position.set(n,o+.945,a+.556),c}function Sf(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,c=7826526,l=12688498,u=Math.floor(n()*(o-2))+1,h=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],f;for(let d=0;d<=o;d++){let m=e+d*s,v=At(m)+r+.48*mt(d*.87),x=rt(m)+t*v,p=-m,M=bo(x,m,v,fn(m)),T=d===u||d===o,g=.92-.36*n()-(T?.83:0),_=t*(.21*n()+(T?.57:0)),b=h.map(([A,C])=>[x+_*C-t*(A+.08),M+g+C,p+.18*C]);if(T||(i.post(x,M-.81,p,.143,g+1.23,.171,a),i.post(x,M+g+.306,p,.167,.095,.197,l),i.post(x-t*.134,M+g-.034,p,.142,.068,.072,2696997)),d&&d!==u+1){let A=n()>.5;for(let C=1;C<b.length;C++){let y=C===9||C===4?a:A&&C>5?l:c;i.panel(f[C-1],b[C-1],b[C],f[C],y,.64+.31*n(),.75+.33*n())}}f=b}}function gb(i){let e=new hn({vertexColors:!0,roughness:.92,side:Gt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*xb(i,e,t,n,r){let s=n0(),o=yo(38708+i),a=!1,c=n0(),l=yo(i+9476),u=yo(8517+i),h=[],f=fn(i),d=i<2e3||i>5900&&i<8100,m=yo(11689+i*23);i>=0&&i<Dt&&f<.65&&(i===0?(Sf(c,19,1,m),Sf(c,74,-1,m)):m()<(d?.67:.32)&&Sf(c,i+7+m()*67,m()>.5?1:-1,m));for(let v of[-1,1]){for(let x=0;x<e;x+=12){let p=i+x;p>=0&&p<=Dt&&qn(p-46)>4&&qn(p-1e3*Math.round(p/1e3))>3&&pb(c,p,v)}if(yield,f<.5&&o()<(d?.81:.24)){let x=i+o()*e,p=rt(x)+v*(d?117+o()*65:146+o()*76),M=d?36+o()*38:18+o()*24,T=d?2+Math.floor(o()*3):2;for(let g=0;g<T;g++){let _=p+v*o()*25,b=-x+o()*90-45,A=g===0?34+o()*19:14+o()*19;fb(s,o,_,b,M*(1-g*.17)+o()*3,A),a=!0}}for(let x=0;x<48;x++){x%16===0&&(yield);let p=i+l()*e,M=At(p)+.78+l()**2*19,T=rt(p)+M*v,g=.11+l()**2*(M<At(p)+4?.29:.76);if(x%3===0&&f<.8){let _=2+l()*3;for(let b=0;b<_;b++){let A=T+l()-.5,C=p+l()-.5;db(c,l,A,bo(A,C,qn(A-rt(C)),fn(C))-.045,-C,.15+l()*.77)}}else if(f<.5||l()>.57){let _=1+l()*2.3;for(let b=0;b<_;b++){let A=T+l()-.5,C=p+l()-.5;i0(c,l,A,bo(A,C,qn(A-rt(C)),fn(C))-g*.21,-C,g,l()>.42?10049332:12748883),g*=.47}}}}if(f<.7)for(let v=0;v<28;v++){v===14&&(yield);let x=i+u()*e,p=(u()>.5?-1:1)*(At(x)-1.73+u()*5.26),M=.047+u()**2*.102,T=5+u()*12;for(let g=0;g<T;g++){let _=x+(u()-.5)*4.3,b=rt(_)+p+u()+u()-1,A=M*(.21+.81*u()**2);i0(c,u,b,Se(b,_)-A*.34,-_,A,u()>.41?9133888:11501914)}}for(let v=Math.ceil(i/1e3)*1e3;v<i+e;v+=1e3)v>=0&&v<=Dt&&h.push(mb(c,v===0?46:v,n));if(yield,a){let v=s.finish(r);v.castShadow=v.receiveShadow=!1,h.push(v),yield}return h.push(c.finish(t)),h}function r0(i){let e=sb(),t=lb(e),n=ub(e),r=gb(e),s=120,o=new Map,a=new Map,c=new Map;function*l(u){let h=u*s,f=yield*hb(h,s,t),d=yield*xb(h,s,r,a,n);return[f,...d]}return u=>{let h=Math.floor(u/s);for(let[f,d]of o)if(f<h-1||f>h+5){for(let m of d)i.remove(m),m.geometry.dispose();o.delete(f)}for(let f of c.keys())(f<h-1||f>h+5)&&c.delete(f);for(let f=h-1;f<=h+5;f++)if(!o.has(f)){c.has(f)||c.set(f,l(f));let d=c.get(f),m=d.next();if(f<=h+2)for(;!m.done;)m=d.next();if(m.done&&(o.set(f,m.value),i.add(...m.value),c.delete(f)),f>h+2)break}}}var{min:Ea,max:vb,abs:Mf,sin:uh,cos:yb,hypot:_b,random:Bn}=Math;function bb(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(c,l){let u=Math.floor(c),h=Math.floor(l),f=c-u,d=l-h;f=f*f*(3-2*f),d=d*d*(3-2*d);let m=u&255,v=u+1&255,x=(h&255)*256,p=(h+1&255)*256;return(s[x+m]*(1-f)+s[x+v]*f)*(1-d)+(s[p+m]*(1-f)+s[p+v]*f)*d}for(let c=0;c<256;c++)for(let l=0;l<256;l++){let u=(l-128)/128,h=(c-128)/128,f=0,d=.77,m=2*u+o(u*3,h*3)*.62,v=2*h+o(h*3,u*3)*.62;for(let M=0;M<6;M++){f+=d*(o(m+23,v+16)-.5),d*=.57;let T=m;m=m*1.61-v*1.23,v=T*1.23+v*1.61}let x=u*u+h*h,p=vb(0,1-x);t[c*256+l]=ye((p+f*.92-.19)*p*1.16,0,1)}for(let c=1;c<255;c++)for(let l=1;l<255;l++){let u=c*256+l,h=u*4;e[h]=ye(128+(t[u-1]-t[u+1])*860,0,255),e[h+1]=ye(128+(t[u-256]-t[u+256])*860,0,255),e[h+2]=r()*255,e[h+3]=t[u]*255}let a=new mi(e,256,256);return a.magFilter=nn,a.minFilter=wn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function s0(i,e,t){let n=t?9e3:1900,r=t?new yt:new os,s=t?at:gi,o=new s(new Float32Array(n*4),4).setUsage(kn),a=new s(new Float32Array(n*4),4).setUsage(kn),c=new s(new Float32Array(n*4),4).setUsage(kn);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",c),t?(r.setAttribute("position",new at(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new lt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let l=new Ut({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new jr(r,l):new ft(r,l);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let h=0,f=0;return{add(d,m,v,x,p,M,T,g,_,b,A){let C=h++%n;o.setXYZW(C,d,m,-v,e.clock.value-A),a.setXYZW(C,x,p,M,T),c.setXYZW(C,t?Bn()**.68:Bn(),g,_,b),f++},update(){if(!f)return;let d=Ea(n,h);t?r.setDrawRange(0,d):r.instanceCount=d;for(let m of[o,a,c])m.needsUpdate=!0;f=0},clear(){h=f=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function Sb(i,e){let n=new yt,r=new Uint16Array(2200*6),s=new at(new Float32Array(2200*12),3).setUsage(kn),o=new at(new Float32Array(2200*16),4).setUsage(kn);for(let f=0;f<2200;f++){let d=f*4;r.set([d,d+1,d+2,d+2,d+1,d+3],f*6)}n.setIndex(new at(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new Ut({transparent:!0,uniforms:e,depthWrite:!1,side:Gt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let c=new ft(n,a);c.frustumCulled=!1,c.renderOrder=1,i.add(c);let l=0,u=!1;function h(f,d,m,v){let x=d.x+m*.302*d.cy,p=d.s-m*.302*d.sy;s.setXYZ(f,x,Se(x,p)+.023,-p),o.setXYZW(f,m,d.travel,e.clock.value,v)}return{add(f,d,m){let v=l++%2200*4;h(v,f,-1,m),h(v+1,f,1,m),h(v+2,d,-1,m),h(v+3,d,1,m),u=!0},update(){u&&(n.setDrawRange(0,Ea(l,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){l=0,n.setDrawRange(0,0)}}}function o0(i){let e={cloud:{value:bb()},clock:{value:0},px:{value:720},pace:{value:new k},sun:{value:new k(42,29,-33).normalize()}},t=s0(i,e,!1),n=s0(i,e,!0),r=Sb(i,e),s=[],o=[],a=[],c=null;function l(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(h,f,d,m,v=h.i===0){if(f<=0)return;let x=h.land>.16&&h.land>(o[h.i]||0)+.055;o[h.i]=h.land;let p=uh(h.yaw),M=yb(h.yaw),T=h.model===1||h.model===3?1.37:1.327;v&&e.pace.value.set(h.vx,h.vy,-h.v*M);let g=ye((Mf(h.x-rt(h.s))-At(h.s)+2)/4,0,1),_=ye((h.vx-h.v*p)/6,-1,1),b=ye(Mf(_)+Mf(h.steer)*.42,0,1.35),C=ye(h.v/46,0,1.19)*(.86+g*.64+h.boost*.33+b*.44)*(1-fn(h.s)*.66);for(let y=0;y<4;y++){let E=m?.[y],R=h.i*4+y,N=E?.d??(y<2?-1:1),L=E?.z??(y%2?T:-T),U=L>0,V=E?.contact,W=V?.x??h.x+N*.93*M-L*p,te=V?.s??h.s-L*M-N*.93*p,Y=V?.y??Se(W,te),re=V?.load??1;if((V?V.gap>.052||re<=0:h.y-L*uh(h.pitch)+N*.93*uh(h.roll)-Y>.237)||h.v<1.6&&!x){s[R]=null;continue}let ce=s[R],Ie=ce?_b(te-ce.s,W-ce.x):0;(Ie>9||ce&&te<ce.s)&&(ce=null);let Ke=ce?ce.travel+Ie:0,Ye=(x||!ce&&(h.land>.135||re>1.48))&&e.clock.value-(a[R]??-1)>.16;Ye&&(a[R]=e.clock.value);let et=s[R]={x:W,s:te,sy:p,cy:M,travel:Ke,y:Y},ne=ye(.42+.58*re+.21*N*_,.33,1.38);ce&&Ie>.002&&r.add(ce,et,(U?.84:.34)*(.78+g*.29+b*.21)*ne);let K=(ce?Ie:Ea(h.v*f,.6))*ne,H=Ea(1.65,(U?1:.56)*C*ne),me=Math.floor(Bn()+K*(v?7.6:d?2.9:1.17)*(U?1:.42)+(Ye?v?18:d?9:4:0)),he=d?Math.floor(Bn()+K*(v?68:7)*(U?1:.24)*(1+b*.33)+(Ye?v?138:39:0)):0;for(let Me=0;Me<me+he;Me++){let P=Me>=me,w=P||Bn()<(v?.71:U?.52:.37),O=ce&&!Ye?Bn():0,q=(Bn()-.5)*.36,$=W+(ce?(ce.x-W)*O:0)+q*M,J=te+(ce?(ce.s-te)*O:0)-q*p,ie=Y+(ce?(ce.y-Y)*O:0),B=Bn(),fe=(Ye?1.85:.5+H)*(.32+.68*B),le=w?(.17+.38*B)*h.v:0,Ce=(N*(U?3.2:3.85)+(Bn()-.5)*4.2+_*2.9)*fe,D=(U?Bn()*6:Bn()*4-6)*fe-le,S=Ce*M-D*p,F=Ce*p+D*M,Z=(P?5.14:w?4.2:3.25)*fe+le*uh(h.pitch),ae=P?.23+.39*B:w?.29+.31*B:1.28+Bn()*.84,ee=P?.007+.025*Bn()**3:(w?.62:1.27)*(.64+Bn()*.66)*(Ye?1.38:1),Re=P?.91:(w?.81:v?.263:.323)*Ea(1.2,H+.14)*(d?1:1.18);(P?n:t).add($,ie+.095,J,S,Z,F,ae,ee,Re,+w,(Ye?0:O-1)*f)}}}return{emit:u,clear:l,update(h,f){c||(c=i.children.find(d=>d.isDirectionalLight)),c&&e.sun.value.subVectors(c.position,c.target.position).normalize(),e.clock.value+=h,e.px.value=f,t.update(),n.update(),r.update()}}}var{PI:Tf,sin:wr,cos:wa,abs:fh,random:Mb,max:Ar,min:vs}=Math,a0=k;function Tb(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new ni(t);return n.colorSpace=Lt,n}function Eb(i){let e=new rs().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let c=o.createLinearGradient(0,251,0,407);c.addColorStop(0,"#e2b184"),c.addColorStop(1,"#ae7855"),o.fillStyle=c,o.fillRect(0,252,1024,260);let l=new ni(s);l.mapping=so,l.colorSpace=Lt,i.environmentIntensity=.24,i.environment=l});e.colorSpace=Lt,e.wrapS=wi;let t=new Ut({side:un,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new ft(new Ii(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function wb(i){let e=new Qr(1,1,Li),t=new ti(1,1,{depthTexture:e,samples:0,colorSpace:Lt}),n=new eo,r=new ss(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new ke},focal:{value:0},motion:{value:0},seed:{value:0}},o=new Ut({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new ft(new sn(2,2),o)),(a,c,l,u)=>{let{width:h,height:f}=i.domElement,d=h*f>36e5?0:vs(2,i.capabilities?.maxSamples||0);t.samples!==d&&(t.dispose(),t.samples=d),t.setSize(h,f),s.px.value.set(1/h,1/f),s.focal.value=.5*f*c.projectionMatrix.elements[5],s.motion.value=l,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,c),i.setRenderTarget(null),i.render(n,r)}}function Ab(i,e){let t=new eo,n=new mn(63,1,.14,1500),r=Eb(t),s=r0(t),o=t0(t),a=o0(t),c=Bm(t);t.fog=new ia(16766629,.00345);let l=new fa(16771271,3.2);t.add(l,l.target,new ua(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=da,l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),l.shadow.normalBias=.014,l.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let u=Tb(64,E=>{let R=E.createRadialGradient(32,32,1,32,32,32);R.addColorStop(0,"#fff"),R.addColorStop(.55,"#ffffffb0"),R.addColorStop(1,"#ffffff00"),E.fillStyle=R,E.fillRect(0,0,64,64)}),h=new Pi(new sn(1,1).rotateX(-Tf/2),new rn({map:u,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),f=new zt;h.frustumCulled=!1,h.instanceMatrix.setUsage(kn),h.renderOrder=-1,t.add(h);let d=wb(e),m=[],v=0,x=0,p=0,M=0,T=1,g=!1,_=0;function b(E,R=0,N=!1){T=1,M=0,_=0,N!==g&&(g=N,l.shadow.mapSize.setScalar(vs(e.capabilities.maxTextureSize,N?4096:2048)),l.shadow.map?.dispose(),l.shadow.map=null);for(let L of m)t.remove(L.group,L.shade),L.shade.geometry.dispose(),L.shade.material.dispose(),L.dispose?.();a.clear(),p=x=v=0,m=E.list.map(L=>{let U=Qm(L.model,L.i===R,L.i===R?L.shockColor:null);return U.shade=new ft(new sn(3.8,5.85,5,8).rotateX(-Tf/2),new rn({color:4661526,map:u,depthWrite:!1,transparent:!0})),t.add(U.group,U.shade),U})}let A=new a0,C=new a0;function y(E,R,N,L,U=null){let V=innerWidth,W=innerHeight,te=vs(3840/V,2160/W,(e.capabilities.maxTextureSize||4096)/Ar(V,W)),Y=g||U?.capture?te:vs(Ar(1,devicePixelRatio),te)*T;(e.domElement.width!==Math.floor(V*Y)||e.domElement.height!==Math.floor(W*Y))&&e.setDrawingBufferSize(V,W,Y),s(R.s),o(E,R,N),c(E,R,N);let re=R.y,se=R.s,ce=R.x;l.position.set(ce+42,re+29,-se-33),l.target.position.set(ce,re,-se),h.count=0;for(let K of E.list){let H=m[K.i];if(H.group.visible=H.shade.visible=!K.out&&fh(K.s-se)<290&&(!K.done||K===R),!H.group.visible)continue;H.update(K,N);let me=Se(K.x,K.s),he=H.shade.geometry.attributes.position,Me=wr(K.yaw),P=wa(K.yaw);for(let w=0;w<he.count;w++){let O=he.getX(w),q=he.getZ(w);he.setY(w,Se(K.x+O*P-q*Me,K.s-O*Me-q*P)-me)}if(he.needsUpdate=!0,H.shade.position.set(K.x,me+.048,-K.s),H.shade.rotation.y=-K.yaw,H.shade.material.opacity=.73/(1+Ar(0,K.y-me)*2.5),fh(K.s-se)<50)for(let w of H.tires){let O=w.contact;if(!O||O.gap>.22)continue;let q=Math.sqrt(1-O.gap/.22)*(.86+.14*vs(O.load,1.6));f.position.set(O.x,O.y+.035,-O.s);let $=Math.atan2(Se(O.x,O.s+.38)-Se(O.x,O.s-.38),.76),J=Math.atan2(Se(O.x+.27,O.s)-Se(O.x-.27,O.s),.54);f.rotation.set($,-K.yaw-(w.z<0?K.steer*.37:0),J,"XZY"),f.scale.set(.69*q,1,.91*q),f.updateMatrix(),h.setMatrixAt(h.count++,f.matrix)}fh(K.s-se)<130&&a.emit(K,N,fh(K.s-se)<24,H.tires,K===R)}h.instanceMatrix.needsUpdate=!0,a.update(N,W*Y*.89);let Ie=1-Math.exp(-N*7);p+=(R.yaw*.78+Math.atan2(R.vx,Math.max(R.v,4))*.13-p)*Ie;let Ke=ye((R.v-10)/55,0,1);v+=(R.boost-v)*Ie;let Ye=L===1?13.1:10.36+.48*Ke+.29*v,et=L===1?6.07:3.98+.32*Ke,ne=.049*R.hit+.034*R.land;if(U){let K=U.angle-R.yaw,H=U.dist*Math.cos(U.elev),me=ce+H*wr(K),he=se-H*wa(K);n.position.set(me,Ar(re+1.05+U.dist*wr(U.elev),Se(me,he)+.22),-he),A.set(ce,re+1.03,-se)}else if(L===2)n.position.set(ce+8.93,re+1.33,-se+3.2+2.8*wr(E.t*1.12)),n.position.y=Ar(n.position.y,Se(n.position.x,-n.position.z)+.32),A.set(ce,re+1.03,-se+.55);else if(L===3){let K=ye(E.t/5.8,0,1),H=12+wr(Tf*K)*4;n.position.set(ce-H,Ar(Se(ce-H,se+18-35*K)+1.5,re+1.45),-se-18+35*K),A.set(ce,re+1.02,-se-.47)}else{let K=ce-Ye*wr(p),H=se-Ye*wa(p);n.position.set(K,Ar(re+et+.16*v,Se(K,H)+1.34),-H);let me=Se(ce+wr(p)*14,se+14*wa(p))-Se(ce,se);x+=(ye(me*.52,-1.12,1.07)-x)*Ie,A.set(ce+wr(p)*11,re+1.28+x,-se-11*wa(p))}U||(n.position.y+=ne*(Mb()-.5)*4),n.fov=U?34:L===3?23:L===2?40:(L===1?64:58)+Ke*8.5+v*5.5,n.aspect=V/W,n.updateProjectionMatrix(),n.lookAt(A),U||n.rotateZ(-R.steer*.022),r.position.copy(n.position),U||T>.72?d(t,n,U||L>=2?0:Ke*Ke*.009+v*.024,E.t):e.render(t,n),!g&&!U&&N>.001&&(M=M*.95+vs(.08,N)*.05,_++,_>42&&M>.031&&T>.53&&(T=Ar(.53,T*.84),_=0,M=.019),_>220&&M<.018&&T<1&&(T=vs(1,T/.84),_=0,M=.021))}return{quality:!0,reset:b,replay(){p=x=v=0,a.clear()},draw:y,project(E){return C.set(E.x,E.y+3,-E.s).project(n),C.z<1&&C.z>0?[(C.x+1)*innerWidth/2,(1-C.y)*innerHeight/2]:null}}}function c0(i){let e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!1,alpha:!1});return t?Ab(i,new Ql({canvas:e,context:t,antialias:!1,alpha:!1})):null}var Cr=i=>Math.floor(Math.max(i,0)/60)+":"+(Math.max(i,0)%60).toFixed(2).padStart(5,"0"),Ef=[];for(let i=60;i<Dt-35;i+=4){let e=Math.atan(Ln(i+44))-Math.atan(Ln(i-44));if(Math.abs(e)<.27)continue;let t=Ef.at(-1);t&&i-t.s<96&&Math.sign(t.bend)===Math.sign(e)?Math.abs(e)>Math.abs(t.bend)&&Object.assign(t,{s:i,bend:e}):Ef.push({s:i,bend:e})}function l0(i,e,t,n,r,s,o,a,c){let l=Math.min(2,devicePixelRatio),u=innerWidth,h=innerHeight;(i.width!==Math.round(u*l)||i.height!==Math.round(h*l))&&(i.width=Math.round(u*l),i.height=Math.round(h*l));let f=i.getContext("2d");f.setTransform(l,0,0,l,0,0),f.clearRect(0,0,u,h);let d=Math.min(u/1200,h/680,1.65),m=u/d,v=h/d,x="#ff721d",p="#fff4dc",M="#06131ce5",T="#43e2ee",g="#ff4331";f.scale(d,d);let _=(y,E,R,N,L=M)=>{f.fillStyle=L,f.fillRect(y,E,R,N)},b=(y,E,R,N=18,L=p,U="left",V="Head",W=1/0)=>{f.fillStyle=L,f.font=N+"px "+V,f.textAlign=U,f.textBaseline="middle",Number.isFinite(W)?f.fillText(y,E,R,W):f.fillText(y,E,R)};f.save();let A=f.createLinearGradient(0,0,0,v);if(A.addColorStop(0,"#00102391"),A.addColorStop(.22,"#00000000"),A.addColorStop(.72,"#00000000"),A.addColorStop(1,"#080e18bd"),_(0,0,m,v,A),n.hit>.05){let y=f.createRadialGradient(m/2,v/2,v*.31,m/2,v/2,m*.52);y.addColorStop(0,"#ff430000"),y.addColorStop(1,"rgba(255,40,0,"+n.hit*1.8+")"),_(0,0,m,v,y)}if(t.test)_(32,28,278,85),_(32,28,5,85,x),b("SAND TEST",52,56,30),b(["CHASE CAMERA","WIDE CAMERA","SIDE CAMERA","TELEPHOTO"][s],52,91,14,x,"left","Body"),b(r?"0.35\xD7":"1.0\xD7",285,57,23,T,"right"),_(32,116,278,32),b((En[n.suspension]||En[0]).name.toUpperCase()+"  /  SUSPENSION",52,132,16,T),_(32,v-105,637,73),b(c?[["cam","CAMERA"],["slow","SLOW"],["reset","REPLAY"],["hud","HUD"],["pause","EXIT"]].map(([y,E])=>c.name(y).toUpperCase()+" "+E).join("    "):"C   CAMERA      T   SLOW MOTION      R   REPLAY      H   HUD      P   PHOTO      ESC   EXIT",50,v-78,17),b("AUTO DRIVE     /     "+(n.land>.22?"IMPACT":n.air>.12?"AIRBORNE     "+Math.max(0,n.y-Se(n.x,n.s)).toFixed(1)+" M":"ON SAND"),50,v-50,13,x,"left","Body");else{let y=ko(t.list),E=y.indexOf(n)+1,R=t.royale,N=R?y.filter(H=>!H.out).length:t.list.length,L=R&&N>1?y[N-1]:null,U=L===n&&t.t>0&&!n.out,V=[],W=t.t<.7||s===2?[]:y.filter(H=>H!==n&&!H.out&&!H.done&&H.s>n.s+2&&H.s<n.s+65),te=H=>Math.hypot(H.x-n.x,H.s-n.s);W.sort((H,me)=>te(H)-te(me));for(let H of W){if(V.length>=3)break;let me=e.project(H);if(!me)continue;let he=me[0]/d,Me=me[1]/d;Me<138||Me>v-127||he<54||he>m-54||he<285&&Me<201||he>m-232&&Me<340||Math.abs(he-m/2)<192&&Me<Math.max(205,v*.23+48)||he<305&&Me>v-244||V.some(P=>Math.abs(P.x-he)<102&&Math.abs(P.y-Me)<31)||(V.push({x:he,y:Me}),f.globalAlpha=ye(1.5-(H.s-n.s)/50,.32,1),_(he-48,Me-24,96,22,"#09131bcc"),b(H.name,he,Me-13,13,H.bot?p:T,"center","Body",88),_(he-48,Me-2,96*H.hp/100,3,H.bot?x:T))}if(f.globalAlpha=1,_(32,28,201,70),_(32,28,5,70,U?g:x),b(E,92,64,46,p,"right"),b("/ "+(n.out?t.list.length:N),101,70,24,"#bfc5c2"),b("PLACE",101,46,12,x,"left","Body"),b("KOs",183,46,12,x,"left","Body"),b(n.kos,187,71,26),R){let H=Math.max(0,Math.ceil(t.nextCut-y[0].s)),me=H<=180,he=U?g:me?"#ffd761":x,Me=m/2-160;_(Me,28,320,70),_(Me,63,320,4,"#39454a"),_(Me,63,320*ye(1-H/1e3,0,1),4,he),b(L?"LAST DROPS IN":"ROYALE OVER",Me+15,46,19,p),L&&b(H+" M",Me+305,46,24,me||U?he:p,"right");let P=t.lastCut,w=qh[Yh(n.s)].toUpperCase()+"   /   "+(n.s/1e3).toFixed(2)+" KM",O=p;t.t<=0?w="ONE LIFE   /   LAST DRIVER WINS":U?(_(Me,67,320,31,"#a5291a"),w="LAST PLACE   /   PASS "+y[N-2].name.toUpperCase()):L&&E===N-1&&me?(O="#ffd761",w="HOLD POSITION   /   "+Math.max(0,Math.round(n.s-L.s))+" M CLEAR"):P&&t.t-P.t<2.6&&(w=P.name.toUpperCase()+" ELIMINATED",O="#ffd761"),b(w,m/2,83,16,O,"center")}else{b(qh[Yh(n.s)].toUpperCase(),m/2,39,25,p,"center");let H=340;_(m/2-H/2,59,H,6,M),_(m/2-H/2,59,H*n.s/Dt,6,x);for(let me=0;me<=6;me++)_(m/2-H/2+me*H/6,56,2,12,p);b((n.s/1e3).toFixed(2)+"  /  12 KM",m/2,85,15,p,"center","Body")}b(Cr(t.t),m-102,51,31,p,"right");let Y=!R&&t.splits?.latest;if(Y&&t.t-Y.at<4.2){let{delta:H,km:me,record:he}=Y,Me=H===null?p:he?"#72ffaf":"#ffc487",P=H===null?Cr(Y.at):Math.abs(H)<.005?"EVEN":(H>0?"+":"\u2212")+Math.abs(H).toFixed(2)+" s";_(m/2-107,103,214,35),b(me+" KM  /  "+(H===null?"SPLIT":"VS BEST"),m/2-95,121,14,p),b(P,m/2+95,121,21,Me,"right")}let re=["",g,g,g,T,"#68ff9c","#72acff","#ff8b42",g,g,T],se=["","TIRE PILE","ENGINE WRECK","FUEL DRUM","NITRO  +  FULL TANK","ARMOR REPAIRED","SHIELD ONLINE","FURY  \u2022  RAPID FIRE","HARD LANDING","COLLISION","CLEAN LANDING  \u2022  NITRO"],ce={nitro:T,repair:"#68ff9c",shield:"#72acff",fury:"#ff8b42"};if(_(32,101,201,31,M),R)b("ROYALE",49,117,16,x),b(N+" LEFT",215,117,18,p,"right");else{b("LIVES",49,117,13,p,"left","Body");for(let H=0;H<3;H++)_(111+H*35,112,30,9,n.lives>H?n.lives===1?g:x:"#485057")}let Ie=0;for(let[H,me,he,Me]of[["SHIELD",re[6],n.shield,8],["NITRO",T,n.nitro,4],["FURY",re[7],n.fury,8]]){if(!he||n.reboot||H==="SHIELD"&&he<=.96&&n.event!==6)continue;let P=v-153-Ie++*36;_(32,P,218,33),_(32,P+31,218*he/Me,2,me),b(H,47,P+16,18,me),b(he.toFixed(1)+" s",230,P+16,17,p,"right")}let Ke=Qn.find(([H])=>H>n.s);Ke&&Ke[0]-n.s<Math.max(150,n.v*3)&&n.air<.1&&(_(32,140,201,34,M),b("JUMP",49,157,17,"#ffd761"),b(Math.ceil((Ke[0]-n.s)/5)*5+" M",215,157,20,p,"right"));let Ye=m-102,et=228;f.save(),f.beginPath(),f.arc(Ye,et-52,71,0,Math.PI*2),f.clip(),_(Ye-72,et-125,144,145,"#081624ab"),f.translate(Ye,et),f.rotate(-n.yaw),f.beginPath();for(let H=-80;H<=320;H+=4)f.lineTo((rt(n.s+H)-n.x)*.55,-H*.55);f.strokeStyle="#d99758",f.lineWidth=11,f.stroke(),f.strokeStyle="#fbe9c6",f.lineWidth=2,f.stroke();for(let H=n.cursor;H<en.length&&en[H].s-n.s<238;H++){let me=en[H];_((me.x-n.x)*.55-2,(n.s-me.s)*.55-2,4,4,ce[me.kind]||g)}for(let H of t.list)H.out||(f.beginPath(),f.fillStyle=H===n?T:"#152839",f.arc((H.x-n.x)*.55,(n.s-H.s)*.55,H===n?5:3,0,7),f.fill());f.restore();let ne=Ef.find(H=>H.s>n.s+4);if(ne&&ne.s-n.s<210){let H=ne.s-n.s,he=H<Math.max(55,n.v*1.1)?x:p;_(Ye-74,259,148,49,M),f.save(),f.translate(Ye-48,285),f.scale(Math.sign(ne.bend),1),f.strokeStyle=he,f.lineWidth=3.5,f.lineCap="round",f.lineJoin="round",f.beginPath(),f.moveTo(-9,11),f.lineTo(-9,3),f.quadraticCurveTo(-9,-7,1,-7),f.lineTo(11,-7),f.moveTo(5,-13),f.lineTo(11,-7),f.lineTo(5,-1),f.stroke(),f.restore(),b((Math.abs(ne.bend)>.65?"HARD ":"")+(ne.bend>0?"RIGHT":"LEFT"),Ye-22,274,14,he),b(Math.round(H/5)*5+" M",Ye-22,293,19,p)}_(32,v-115,218,83),_(32,v-115,4,83,x);for(let[H,me,he,Me]of[[0,"ARMOR",n.hp,n.hp<35?g:x],[1,"NITRO",n.charge,T]]){let P=v-90+H*32;(!H||!n.boost)&&b(me,47,P,16),_(108,P-4,124,9,"#33434b"),_(108,P-4,124*he/100,9,Me)}if(n.boost&&(_(32,v-115,4,83,T),_(108,v-64,124*n.charge/100,2,"#eaffff"),b("BOOST",47,v-58,16,T)),t.t>=.7)for(let[H,me,he,Me]of[[-1,"Q","LEFT RAM",n.ram],[0,"SPACE","PULSE",n.shot],[1,"E","RIGHT RAM",n.ram]]){c&&(me=c.name(["ramL","fire","ramR"][H+1]).toUpperCase());let P=m/2+H*123,w=v-61;_(P-57,w-27,114,57),_(P-57,w+27,114*ye(1-Me/(n.fury?H?.72:.66:H?1.8:2.35),0,1),3,Me?g:x),b(Me?Me.toFixed(1)+" s":me,P,w-10,13,Me?g:x,"center","Body"),b(he,P,w+10,18,p,"center")}let K=n.reboot?"REPAIRING  "+n.reboot.toFixed(1):n.flash>0?se[n.event]:n.hit?"HIT!":Math.abs(n.x-rt(n.s))>At(n.s)?"DEEP SAND   \u2022   "+(c?c.name("reset").toUpperCase():"R")+" TO RECOVER":n.air>.45?"AIR  +"+n.air.toFixed(1)+" s":"";K&&(_(m/2-140,v*.23-20,280,40),b(K,m/2,v*.23,21,n.flash&&!n.reboot?re[n.event]:p,"center")),t.t<.7&&(f.shadowColor="#0006",f.shadowOffsetY=4,b(t.t>0?"GO!":Math.min(3,Math.ceil(-t.t)),m/2,v*.36,122,t.t>0?x:p,"center"),f.shadowOffsetY=0,_(m/2-255,v-87,510,58),b(c?(c.name("gas")+"  GAS      STICK  STEER      "+c.name("brake")+"  BRAKE      "+c.name("nitro")+"  NITRO").toUpperCase():"W  GAS      A / D  STEER      S  BRAKE      SHIFT  NITRO",m/2,v-58,17,p,"center"))}_(m-227,v-115,195,83),_(m-227,v-115,5,83,n.boost?T:x),b(Math.round(n.v*2.2369363),m-125,v-74,54,n.boost?T:p,"right"),b("MPH",m-115,v-86,17,p),b(Math.round(n.v*3.6)+" KM/H",m-115,v-59,14,"#cbdadd");let C=a??[15,25,35,46,56].filter(y=>n.v>y).length;b("G"+(C+1),m-49,v-86,18,n.boost?T:x,"right"),f.restore()}var Aa=(i,e=1)=>Math.max(0,Math.min(e,i)),Jt=(i,e,t,n=.045)=>i.setTargetAtTime(e,t,n),Ca=[15,25,35,46,56,78],h0=[1,1.12,.83,1.06,1.18],dh=class{constructor(){this.muted=!1,this.running=!1,this.previous=[],this.gear=0,this.nextShift=0,this.time=-1/0}resume(){if(!this.ctx){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;try{this.ctx=new e({latencyHint:"interactive"}),this.setup()}catch{this.ctx?.close(),this.bus=null,this.ctx=null;return}}this.ctx.resume().catch(()=>{}),this.running=!0,this.setMuted(this.muted)}setMuted(e){this.muted=!!e,this.bus&&Jt(this.bus.gain,this.muted||!this.running?0:.64,this.ctx.currentTime,.012)}stop(){this.running=!1,this.setMuted(this.muted),this.previous=[],this.time=-1/0,this.nextShift=0,this.gear=0}setup(){let e=this.ctx,t=e.createDynamicsCompressor();t.threshold.value=-15,t.knee.value=9,t.ratio.value=6,t.attack.value=.003,t.release.value=.13,this.bus=e.createGain(),this.bus.gain.value=0,this.bus.connect(t).connect(e.destination);let n=(c,l)=>{let u=e.createBuffer(1,c,e.sampleRate),h=u.getChannelData(0);for(let f=0;f<c;f++)h[f]=l(f/c);return u};this.noise=n(2*e.sampleRate,()=>2*Math.random()-1);let r=[.006,-.013,.082,-.025,-.035,.052,.013,-.043],s=[1,.75,.94,.69,.91,.81,.84,.74],o=n(Math.round(e.sampleRate*.32),c=>{let l=0,u=Math.floor(c*32);for(let h=u-2;h<=u+1;h++){let f=(h+32)%32,d=c*32-h-r[f%8]-.012*Math.sin(f*3.53429174);d>0&&(l+=s[f%8]*(Math.sin(d*5.8)*Math.exp(-2.75*d)+.28*Math.sin(d*19)*Math.exp(-4*d)+.15*Math.sin(d*38)*Math.exp(-7*d)))}return Math.tanh(2.65*(l-.125))}),a=(c,l,u,h=.7)=>{let f=e.createBufferSource(),d=e.createBiquadFilter(),m=e.createGain(),v=e.createStereoPanner();return m.gain.value=0,f.buffer=c,f.loop=!0,d.type=l,d.frequency.value=u,d.Q.value=h,f.connect(d).connect(m).connect(v).connect(this.bus),f.start(0,Math.random()*c.duration),{rate:f.playbackRate,cutoff:d.frequency,gain:m.gain,pan:v.pan}};this.engine=a(o,"lowpass",500),this.exhaust=a(o,"bandpass",145,1.2),this.intake=a(this.noise,"bandpass",600,.75),this.road=a(this.noise,"bandpass",1800,.58),this.wind=a(this.noise,"lowpass",480),this.jet=a(this.noise,"bandpass",1150,1.8),this.rival=a(o,"lowpass",600)}fx(e,t,n,r,s,o=0,a=0){if(!this.running||this.muted)return;let c=this.ctx,l=c.currentTime+a,u=e==="bandpass"||e==="lowpass",h=u?c.createBufferSource():c.createOscillator(),f=u?c.createBiquadFilter():h;u&&(h.buffer=this.noise,f.Q.value=.95,h.connect(f)),f.type=e,f.frequency.setValueAtTime(t,l),f.frequency.exponentialRampToValueAtTime(n,l+s);let d=c.createGain(),m=c.createStereoPanner();m.pan.value=Math.max(-1,Math.min(1,o)),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(r,l+.005),d.gain.exponentialRampToValueAtTime(1e-4,l+s),f.connect(d).connect(m).connect(this.bus),u?h.start(l,Math.random()):h.start(l),h.stop(l+s+.01)}update(e,t,n){if(!this.running||!e||!this.ctx)return;let r=this.ctx.currentTime;if((t.t<this.time-.25||!Number.isFinite(this.time))&&(this.previous=[],this.time=t.t-.01,this.gear=Ca.filter(p=>e.v>p).length,this.nextShift=r+.2),!t.test&&this.time<0&&Math.floor(t.t)>Math.floor(this.time)){let p=t.t>=0;this.fx("triangle",p?1260:810,p?1310:790,.29,p?.59:.26),this.fx("sine",p?123:89,50,.2,.22)}this.time=t.t;let s=this.previous[e.i],o=(e.v-(s?.v??e.v))/Math.max(.004,n),a=Aa(e.v/63),c=e.air>.08,l=Aa(.12+a*.53+o*.039+e.boost*.32);if(r>this.nextShift&&!c){let p=this.gear<Ca.length-1&&e.v>Ca[this.gear]?1:this.gear>0&&e.v<Ca[this.gear-1]-3?-1:0;p&&(this.gear+=p,this.nextShift=r+.34,this.fx("lowpass",720,180,.46,.16),this.fx("sine",114,58,.11,.11))}let u=r<this.nextShift-.22,f=Math.min(7500,1e3+Aa(e.v/Ca[this.gear],1.1)*5390+Math.sin(r*26)*34+Math.sin(r*12)*53+370*l+(c?650:0)+(t.t<0?Math.max(0,Math.sin(t.t*5))*910:0))/3e3*h0[e.model],d=e.reboot>0?.13:u?.37:1;Jt(this.engine.rate,f,r,.066),Jt(this.engine.gain,d*(.098+.092*l),r),Jt(this.engine.cutoff,380+l*1040+a*260,r),Jt(this.exhaust.rate,f*.503,r,.061),Jt(this.exhaust.cutoff,72+f*47,r),Jt(this.exhaust.gain,d*(.085+.117*l),r),Jt(this.intake.gain,d*(.04+.106*l),r),Jt(this.intake.cutoff,270+f*458,r);let m=Aa(Math.abs(e.vx-Math.sin(e.yaw)*e.v)/11+.24*Math.abs(e.steer));if(Jt(this.road.gain,c?0:.087*a+m*.14,r,.028),Jt(this.road.cutoff,590+a*1020+m*1090,r),Jt(this.road.pan,-e.steer*.45,r),Jt(this.wind.gain,.155*a*a+(c?.045:0),r),Jt(this.wind.cutoff,320+a*480,r),Jt(this.jet.gain,e.boost?.195:0,r),Jt(this.jet.cutoff,e.boost?2160:390,r,.27),s){if(e.flash>s.flash+.15)if(e.event>=4&&e.event<=7){let p=[770,490,360,175][e.event-4];this.fx("triangle",p,p*2.5,.24,.28),this.fx("bandpass",800,3e3,.2,.15)}else this.fx("lowpass",710,80,.59,.5),this.fx("bandpass",1800,360,.6,.24);if(e.boost&&!s.boost&&(this.fx("bandpass",320,3400,.51,.6),this.fx("sine",120,38,.16,.31)),e.land>s.land+.045){let p=Aa(e.land*2);this.fx("sine",125,38,.34*p,.33),this.fx("lowpass",2400,140,.91*p,.48),this.fx("bandpass",4400,790,.28*p,.66,-.32,.033),this.fx("bandpass",3400,640,.24*p,.73,.34,.046)}e.hit>s.hit+.1&&(this.fx("bandpass",3300,310,.86,.41),this.fx("triangle",203,37,.37,.37)),e.reboot>s.reboot+.2&&(this.fx("lowpass",4200,90,.92,.95),this.fx("sine",95,29,.36,.79))}let v,x=32;for(let p of t.list){let M=this.previous[p.i],T=Math.hypot(p.x-e.x,p.s-e.s);if(p.i!==e.i&&!p.done&&T<x&&(x=T,v=p),M&&T<35&&!p.done){let g=p.i===e.i?1:.46*(1-T/35),_=(p.x-e.x)/Math.max(4,T);if(p.shot>M.shot+.56&&(this.fx("triangle",690,54,.31*g,.25,_),this.fx("bandpass",5100,390,.61*g,.18,_),this.fx("sine",142,42,.24*g,.31,_)),p.ram>M.ram+.45){let b=p.i===e.i?p.dir*.68:_;this.fx("bandpass",370,3200,.42*g,.17,b),this.fx("triangle",142,41,.29*g,.2,b,.052),this.fx("bandpass",2800,340,.74*g,.24,b,.053)}}this.previous[p.i]={v:p.v,boost:p.boost,flash:p.flash,land:p.land,hit:p.hit,reboot:p.reboot,shot:p.shot,ram:p.ram}}if(Jt(this.rival.gain,v?.083*(1-x/32):0,r,.12),v){Jt(this.rival.pan,(v.x-e.x)/Math.max(4,x),r,.1);let p=(v.v-e.v)*Math.sign(e.s-v.s);Jt(this.rival.rate,(.42+v.v*.034)*h0[v.model]*(1+p/320),r,.12)}}};var u0=i=>"#"+(i.shockColor??oi[i.model]).toString(16).padStart(6,"0"),{abs:ph,cos:kT,sin:si,min:Oi,max:So,PI:mh,random:ri,floor:Pn}=Math,ot="#10171d",Yn="#37404a",Rn="#a6b0ac",Rr="#fff4d4",Pr="#ff4917",f0=Et.map(i=>"#"+i.color.toString(16).padStart(6,"0")),Ir=i=>{let e=si(i*834.127)*6173.54;return e-Pn(e)},d0=["07","21","46","13","88"];function p0(i){let e=document.createElement("canvas"),t=e.getContext("2d",{alpha:!1});i.replaceChildren(e);let n,r,s,o,a,c,l,u=0,h=!1,f,d,m,v=(P,w,O,q,$)=>{t.fillStyle=P,t.fillRect(w,O,q,$)};function x(P,...w){t.beginPath(),t.moveTo(w[0],w[1]);for(let O=2;O<w.length;O+=2)t.lineTo(w[O],w[O+1]);t.closePath(),t.fillStyle=P,t.fill()}function p(P,w,...O){t.beginPath(),t.moveTo(O[0],O[1]);for(let q=2;q<O.length;q+=2)t.lineTo(O[q],O[q+1]);t.lineWidth=w,t.strokeStyle=P,t.stroke()}function M(P,w,O,q,$=q){t.fillStyle=P,t.beginPath(),t.ellipse(w,O,q,$,0,0,2*mh),t.fill()}function T(P,w,O,q,$){t.save(),t.translate(w,O),t.scale(q/64,q/64),t.fillStyle=$,t.font="italic 900 64px Arial",t.textAlign="center",t.fillText(P,0,0),t.restore()}function g(P,w,...O){let q=t.createLinearGradient(0,P,0,w);return O.forEach(($,J)=>q.addColorStop(J/(O.length-1),$)),q}function _(){let P=document.createElement("canvas");P.width=P.height=96;let w=P.getContext("2d");for(let O=0;O<44;O++){let q=27+ri()*42,$=27+ri()*42,J=6+ri()*21,ie=w.createRadialGradient(q,$,0,q,$,J);ie.addColorStop(0,"#ffedc048"),ie.addColorStop(.6,"#ffcf8a20"),ie.addColorStop(1,"#ee994400"),w.fillStyle=ie,w.fillRect(q-J,$-J,J*2,J*2)}return P}let b=_(),A=new Image;A.src="sky.webp";let C=new Image,y;C.onload=()=>{let P=document.createElement("canvas");P.width=P.height=512;let w=P.getContext("2d");w.drawImage(C,0,0,512,512);let O=w.getImageData(0,0,512,512);for(let q=0;q<O.data.length;q+=4){let $=127+(O.data[q+1]-174)*2;O.data[q]=O.data[q+1]=O.data[q+2]=$}w.putImageData(O,0,0),y=t.createPattern(P,"repeat")},C.src="sand.webp";function E(){if(v(g(-r*.07,l+r*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,n,r),A.naturalWidth){let P=So(n*1.62,r*2.9),w=P*A.naturalHeight/A.naturalWidth,O=h?.1+.04*si(f.s*.007):ye(.08+u*.32,-.46,.46);t.drawImage(A,(n-P)*(.5+O),l-.844*w,P,w)}for(let P=0;P<3;P++){t.beginPath(),t.moveTo(0,r);for(let w=0;w<n+32;w+=32){let O=w/r+u*.83+(h?f.s*.007:f.x*.003);t.lineTo(w,l+r*(.024*P+.023+.023*si(O*6+P*5)+.013*si(O*17+1.3*P)))}t.lineTo(n,r),t.fillStyle=["#da985e","#c18149","#e6a35c"][P],t.fill()}v(g(l-.13*r,l+.1*r,"#ffcc8c00","#ffd19a38","#ffc67500"),0,l-.13*r,n,.23*r)}function R(P,w,O){if(h)return[n*.51+(O-f.s)*d,m+(f.y-w)*d,d];let q=O-a;if(q<=.28)return null;let $=s/q;return[n*.5+(P-o)*$-s*u,l+(c-w)*$,$]}function N(P){return!f||P.s<f.s-2||P.s>f.s+240?null:R(P.x,P.y+2.91,P.s)?.slice(0,2)||null}function L(P){let w=rt(P),O=At(P);for(let q of[-1,1]){let $=w+q*O,[J,ie,B]=R($,Se($,P),P);J<-B||J>n+B||(v(ot,J-.072*B,ie-1.8*B,.144*B,1.8*B),v(Rr,J-.085*B,ie-1.56*B,.17*B,.38*B),v(Pr,J-.085*B,ie-1.84*B,.17*B,.31*B),P%48===0&&(v(ot,J-.04*B,ie-4.9*B,.08*B,3.46*B),x(Pr,J,ie-4.9*B,J+q*B,ie-4.75*B,J+q*B,ie-2.5*B,J,ie-2.72*B),x(Rr,J,ie-4.26*B,J+q*B,ie-4.11*B,J+q*B,ie-3.46*B,J,ie-3.61*B)))}}function U(P){let w=rt(P),O=At(P)+1,[q,$,J]=R(w,Se(w,P),P);t.save(),t.translate(q,$),t.scale(J,J),v(ot,-O-.48,-9.8,O*2+.96,2.19),v(Pr,-O-.48,-7.76,O*2+.96,.18);for(let ie of[-1,1]){v(ot,ie*O-.48,-9.8,.96,11);for(let B=0;B<5;B++)v(Pr,ie*O-.48,-7+B*1.54,.96,.66);for(let B=0;B<7;B++)for(let fe=0;fe<4;fe++)(B+fe)%2&&v(Rr,ie*(O-.5*B)-.25,-9.8+fe*.51,.51,.51)}T(P===46?"DUST  RIOT":P===Dt?"FINISH":P/1e3+" KM",0,-8.12,1.71,Rr),t.restore()}let V=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450];function W(P){let w=rt(P),O=At(P),q=[];for(let $ of V){let J=ph($)<=16?$*O/16:$+Math.sign($)*(O-16),ie=w+J;q.push(R(ie,Se(ie,P),P))}return q}function te(P,w,O,q,$,J){let[ie,B,fe]=P[O],[le,Ce,D]=w[O];x(J,ie+fe*q,B,ie+fe*(q+$),B,le+D*(q+$),Ce+.65,le+D*q,Ce+.65)}function Y(P,w,O){let q=fn(P),$=rt(P),J=Se($,P+1)-Se($,P),ie=ye((P-f.s)/270,0,.79);for(let B=0;B<w.length-1;B++){let[fe,le]=w[B],[Ce,D]=w[B+1],[S,F]=O[B],[Z,ae]=O[B+1];if(So(fe,Ce,S,Z)<0||Oi(fe,Ce,S,Z)>n||Oi(le,D,F,ae)>r)continue;let ee=B>=6&&B<16,Re=(D-le)*(Ce-fe>0?1/(Ce-fe):0),de=ye(J*-.54+Re*.31+(ee?-.135:.003)+.032*si(B*.83+P*.034)+.03*Ir(P),-.3,.17),Ne="rgb("+Pn(236+de*121+q*3)+","+Pn(166+de*144+q*51+ie*24)+","+Pn(93+de*106+q*84+ie*40)+")";x(Ne,fe-.75,le-.35,Ce+.75,D-.35,Z+.75,ae+1,S-.75,F+1)}if(y&&P-f.s<28&&w[11][1]<r&&O[11][1]>0){let B=(w[11][2]+O[11][2])*.5,fe=So(.2,O[11][1]-w[11][1]);t.save(),t.beginPath();for(let[F,Z]of w)t.lineTo(F,Z);for(let F=O.length-1;F>=0;F--)t.lineTo(O[F][0],O[F][1]);t.clip(),t.globalCompositeOperation="overlay",t.globalAlpha=.52*(1-ye((P-f.s)/28,0,1));let le=n*.5-s*u-o%7*B,Ce=O[11][1]+P%7*fe,D=B*7/512,S=fe*7/512;t.translate(le,Ce),t.scale(D,S),v(y,-le/D,-Ce/S,n/D,r/S),t.restore()}if(P-f.s<95){for(let B of[8,11,14])for(let fe of[-1,1]){let le=1.02*fe+si(P*.023+B*.61)*.54;te(w,O,B,le,.42,"#64371f37"),te(w,O,B,le+.42,.081,"#ffe4a33f")}for(let B=0;B<(P-f.s<25?18:2);B++){let fe=7+Pn(Ir(P*3+B)*9),[le,Ce,D]=w[fe],S=Ir(P+11*B)*3-.6;v(B%2?"#793c2833":"#ffe1a659",le+S*D,Ce,.11*D+.1,.022*D+.35)}}if(P%5===0){let B=Ir(P+3)>.5?1:-1,fe=$+B*(At(P)+1+Ir(P+2)*18),[le,Ce,D]=R(fe,Se(fe,P),P),S=D*(.22+Ir(P)*1.25);le>-S&&le<n+S&&(M("#9f542a8c",le-S*.5,Ce,S*1.29,S*.18),x("#794736",le-S,Ce,le-.5*S,Ce-S*.71,le+S*.4,Ce-S*.82,le+S,Ce-.11*S,le+.47*S,Ce+S*.09),x("#c77d4f",le-.5*S,Ce-S*.71,le+.41*S,Ce-S*.83,le+S,Ce-.1*S,le-.03*S,Ce-.29*S))}P%16===0&&L(P),(P===46||P>0&&P<=Dt&&P%1e3===0)&&U(P)}function re(P){let w=R(P.x,P.y+2.08,P.s),O=R(P.x+P.dx,P.y+2.08+P.dy,P.s+P.beam);!w||!O||(p("#ff522495",6,w[0],w[1],O[0],O[1]),p("#fff9b4",2,w[0],w[1],O[0],O[1]),M("#ffe05a",O[0],O[1],O[2]*.38))}function se(P){let[w,O,q]=R(P.x,P.y,P.s),$=f0[P.model],J=Se(P.x,P.s),ie=R(P.x,J,P.s);if(w<-4*q||w>n+4*q||O<0||O>r+4*q)return;P.shot>2.18&&re(P),t.save(),t.translate(...ie.slice(0,2)),t.scale(q,q),t.globalAlpha=ye(.71-(P.y-J)*.11,.1,.7),M("#51291e",-.17,.015,1.87,.28),t.restore(),t.save(),t.translate(w,O),t.scale(q,q);let B=ye(P.roll,-.28,.28),fe=P.model===2?.21:P.model===1||P.model===3?-.12:0,le=ye((P.vx/So(8,P.v)-u)*.58,-.33,.33),Ce=.27*P.land*si(P.land*14)+.025*si(P.s*1.9)-Oi(.13,P.air*.7);for(let S of[-1,1]){t.save(),t.translate(S*1.24,-.53-B*S),t.rotate(-B*.55),v(ot,-.34,-.45,.68,.96),v(Yn,-.24,-.47,.49,.95);for(let F=0;F<10;F++){let Z=-.46+(P.s*.78+F*.1)%.98;x("#1a1a1e",-.35,Z,0,Z+.06,.35,Z,.35,Z+.064,0,Z+.117,-.35,Z+.064),p("#5f554a",.012,-.3,Z,0,Z+.06,.3,Z)}v("#c8995d6b",.26,-.41,.035,.82),t.restore(),p(ot,.083,S*.35,-.45,S*1.29,-.51-B*S,S*.67,-1.05),p(Rn,.033,S*.35,-.47,S*1.29,-.53-B*S),p(ot,.118,S*1.2,-.58-B*S,S*.76,-1.25+Ce);for(let F=0;F<7;F++){let Z=F/7;p(F%3?u0(P):Rn,.044,S*(1.14-.44*Z),-.58-B*S*(1-Z)-Z*(.65-Ce),S*(1.25-.44*Z),-.65-B*S*(1-Z)-Z*(.65-Ce))}}t.translate(0,Ce),t.rotate(-B);let D=-1.88-fe;v(ot,-.88,-1.17,1.76,.74),x($,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),x("#112934",-.83,-1.27,le-.69,D,le+.69,D,.83,-1.27),x("#275063",le-.67,D,le+.4,D,-.78,-1.28);for(let S of[-1,1])if(p(ot,.1,.86*S,-1.13,le+S*.68,D),p(ot,.065,-.66*S,-1.25,le+S*.62,D),p(Rn,.019,.89*S,-1.21,le+.71*S,D),v(ot,S*.83-.2,-1.15,.4,.22),v("#ff2312",S*.83-.16,-1.11,.32,.105),v("#ffc477",S*.83-.14,-1.1,.25,.026),M(Rn,S*.6,-.71,.133),M(ot,S*.6,-.71,.097),P.boost&&(x("#51e9ff",S*.69,-.7,S*.6,-.12+si(P.s)*.08,S*.49,-.7),x(Rr,S*.65,-.7,S*.6,-.32,S*.55,-.7)),P.ram>1.34&&P.dir===S){let F=S*(1+2.6*si((1.8-P.ram)*6.82));v(Yn,0,-.89,F,.16),v($,F-.19,-1.1,.38,.62)}v(ot,-.54,-1.23,1.08,.39);for(let S=-4;S<=4;S++)v(Rn,S*.107-.014,-1.17,.029,.27);if(v(Yn,-.84,-.61,1.68,.102),v(Rn,-.84,-.62,1.68,.028),v(ot,le-.82,D-.12,1.64,.17),v($,le-.8,D-.099,1.6,.084),v(Yn,le-.28,D-.36,.56,.27),v(ot,le-.21,D-.31,.42,.17),v(P.shot>0?Pr:"#51e6f2",le-.12,D-.24,.24,.061),[1,3,4].includes(P.model)){for(let S of[-1,1])v(S===1?Yn:ot,S*.72,-1.64,.084,.33);v(ot,-1.18,-1.76,2.36,.17),v($,-1.16,-1.75,2.32,.064)}v("#142535",-.28,-1.62,.56,.34),T(d0[P.model],0,-1.33,.33,Rr),p(Rn,.018,-.86,-1.37,-.22,-1.37),p("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let S of[-1,1]){p(ot,.032,S*.49,-.48,S*.79,-.78,S*1.11,-.78),p(Rn,.025,S*.53,-.48,S*.83,-.78),v("#e13a09",S*.84-.15,-1.04,.29,.032),v(Yn,le+S*.72-.06,D-.17,.12,.088);for(let F=0;F<4;F++)M(Rn,S*(.31+.08*F),-.53,.017)}if(p(ot,.022,.82,-1.29,.97,-2.72),x(Pr,.97,-2.72,1.51+si(P.s*.54)*.07,-2.49,.94,-2.38),P.model===0||P.model===2){t.save(),t.translate(0,-1.03),t.scale(1,.67);let S=g(-.5,.46,"#4f4842","#18181c","#352f2b");M(S,0,0,.49);for(let F=0;F<24;F++)t.rotate(mh/12),v(F%2?"#242429":"#393736",-.047,-.507,.093,.075);M(Yn,0,0,.31),M(ot,0,0,.253);for(let F=0;F<8;F++)t.rotate(mh/4),p(Rn,.023,0,0,0,.227);M("#676157",0,0,.112),M(ot,0,0,.059);for(let F of[-1,1])p("#a0804e",.04,-.42,F*.41,.42,-F*.41);t.restore()}P.hit>.29&&(t.globalAlpha=.3,v("#ff5d0a",-.91,-1.26,1.82,.61)),t.restore()}function ce(P){let[w,O,q]=R(P.x,P.y,P.s),$=f0[P.model];t.save(),t.translate(w,O),t.scale(q,q),t.rotate(-P.pitch);let J=.42*P.land*si(P.land*14);for(let ie of[-1,1]){let B=1.45*ie;p(ot,.12,B,-.58,ie*.62,-1.29+J);for(let fe=0;fe<7;fe++)p(fe%3?u0(P):Rn,.06,B-ie*(fe*.11),-.66-fe*(.1-J/7),B-ie*(fe*.11+.11),-.51-fe*(.1-J/7))}t.save(),t.translate(0,J),x(ot,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),x("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),p(ot,.07,-.59,-1.96,.24,-1.34),x($,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),x(ot,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),p(Rn,.06,-.91,-.69,.83,-.69),v($,-.86,-2.09,1.38,.092),v(Yn,-.42,-2.31,.59,.23),v(ot,0,-2.29,1.05,.126),v(Rr,1.93,-1.2,.209,.122),v(Pr,-1.91,-1.28,.14,.12),p(ot,.026,-1.41,-1.14,-1.55,-2.93),x(Pr,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),T(d0[P.model],-.21,-.94,.41,Rr),t.restore();for(let ie of[-1,1]){t.save(),t.translate(ie*1.45,-.56+Oi(.1,P.air)),t.rotate(P.s*1.7),M(ot,0,0,.58),M(Yn,0,0,.47),M(ot,0,0,.41),M($,0,0,.32),M(ot,0,0,.27);for(let B=0;B<18;B++)t.rotate(mh/9),v("#363338",-.079,-.61,.164,.08),B%2===0&&p(Rn,.028,0,0,0,.26);M($,0,0,.088),t.restore()}t.restore()}let Ie=[],Ke=[];function Ye(P,w){let O=P.land>.19&&P.land>(Ke[P.i]||0)+.035;if(Ke[P.i]=P.land,!w||P.v<2||P.air>.06)return;let q=ph(P.s-f.s)<16,$=(1-fn(P.s)*.52)*(.23+P.v/43+ph(P.steer)*.6),J=O?q?95:13:Pn(ri()+w*(q?122:25)*$);for(let ie=0;ie<J;ie++){let B=ri()>.5?1:-1,fe=q&&ri()<.69,le=(O?8.8:4.2*$)*ri(),Ce=P.x+B*1.23,D=P.s-1.38+ri()*.39;Ie.push({x:Ce,s:D,y:Se(Ce,D)+.15,vx:P.vx*.37+B*(1+le),vy:le*(fe?1:.38),vs:h?P.v*(O?.54:.34)-ri()*5:-ri()*3,t:0,r:fe?.014+ri()*.045:.72+ri()*.66,grit:fe})}}function et(P){let w=[];for(let O of Ie){if(O.t+=P,O.t>1.24||O.s<f.s-36||O.grit&&O.y<Se(O.x,O.s))continue;O.x+=O.vx*P,O.y+=O.vy*P,O.s+=O.vs*P,O.vy-=P*(O.grit?9.81:1.25);let q=R(O.x,O.y,O.s);if(!q||O.s>f.s+164)continue;w.push(O);let[$,J,ie]=q,B=ie*(O.r+(O.grit?0:O.t*2.51));J-B>r||$+B<0||$-B>n||(O.grit?(t.globalAlpha=.8*(1-O.t/1.24),M("#8a441e",$,J,Oi(2.2,B*.47),Oi(1.5,B*.3))):(t.globalAlpha=(1-O.t/1.24)**2*(h?.57:.42),t.drawImage(b,$-B,J-B,2*B,2*B)))}Ie=w,t.globalAlpha=1}function ne(P){let w=So(0,P.y-Se(P.x,P.s));d=Oi(n/10.6,r/(7.25+.8*w)),m=r*(.68-.36*ye(w/8,0,1)),l=r*.49-w*d*.29,E();let O=n/d;for(let q=Pn(P.s-O);q<=P.s+O;q++){let $=R(P.x,Se(P.x,q),q),J=R(P.x,Se(P.x,q+1),q+1),ie=($[1]-J[1])/d,B=ye(ie*1.9,-.75,.75);x("rgb("+Pn(232+22*B)+","+Pn(156+38*B)+","+Pn(75+31*B)+")",$[0]-.6,$[1],J[0]+.6,J[1],J[0]+.6,r,$[0]-.6,r),p("#ffdb8d",2,$[0],$[1],J[0],J[1]);for(let fe=1;fe<16;fe++){let le=Ir(q+fe*2.16);v(fe%2?"#893d272c":"#ffcd7888",$[0]+le*d,$[1]+(J[1]-$[1])*le+Ir(q*fe*.06)*r*.44,d*.062,1.6)}}if(y){t.save(),t.globalCompositeOperation="overlay",t.globalAlpha=.5;let q=d*8/512,$=P.s%8*d;t.translate(-$,m),t.scale(q,q*.43),v(y,$/q,0,n/q,(r-m)/(q*.43)),t.restore()}M("#59311d6e",n*.51,m+w*d,d*2.4,d*.092),ce(P)}function K(P){let w=R(P.x,Se(P.x,P.s),P.s);if(!w)return;let[O,q,$]=w;if(O<-$*3||O>n+$*3||q<-$*4)return;let J={nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[P.kind],ie=ye((P.s-f.s)*.014,1,2.5);if(t.save(),t.translate(O,q),t.scale($,$),M("#491c1088",0,.04,1.45,.22),J){v(J+"33",-.49,-6,.98,5),v(ot,-.8,-1.35,1.6,1.35);for(let B of[-1,1])v(Yn,B*.66-.07,-1.33,.14,1.28),v(J,B*.49-.035,-1.27,.07,1.16);v(J,-.81,-1.3,1.62,.14),M(ot,0,-2.4*ie,.75*ie),M(J,0,-2.4*ie,.68*ie),T({nitro:"N",repair:"+",shield:"S",fury:"F"}[P.kind],0,-2.09*ie,.87*ie,ot)}else{if(P.kind==="tires")for(let B=0;B<3;B++)v(B===1?"#38373a":ot,-.85,-.36*(B+1),1.7,.33),M(Yn,0,-.36*(B+1),.85,.079);else if(P.kind==="barrel"){v("#a44129",-.56,-1.24,1.12,1.24),M(Yn,0,-1.24,.56,.1);for(let B of[.3,.93])v(Rn,-.58,-B,1.16,.09)}else{v("#42342f",-1,-.94,2,.94),v(Yn,-.66,-1.22,1,.42);for(let B=-3;B<=3;B++)v(Rn,B*.19,-.87,.06,.74)}x("#ffc756",0,-2.83*ie,.73*ie,-1.53*ie,-.73*ie,-1.53*ie),T("!",0,-1.71*ie,.91*ie,ot)}t.restore()}function H(P){for(let w of[-1,1]){let O=rt(P.s)+w*At(P.s),q=R(O,Se(O,P.s),P.s);if(!q)continue;let[$,J,ie]=q;v(ot,$-.12*ie,J-4*ie,.24*ie,4*ie),v("#ffbb26",$-.65*ie,J-4*ie,1.3*ie,2.3*ie);for(let B of[3.8,3])p(ot,ie*.24,$-.54*ie,J-(B-.52)*ie,$,J-B*ie),p(ot,ie*.24,$,J-B*ie,$+.54*ie,J-(B-.52)*ie)}}function me(P,w,O){let q=O===3?18:O===1?13.8:10.25,$=O===3?2.68:O===1?6.18:4.15;s=O===3?Oi(n*1.66,r*2.18):Oi(n*.89,r*.93)*(1-w.v*.00155-w.boost*.041),o=w.x-q*u,a=w.s-q;let J=ye(w.pitch,-.25,.24)*.56;c=So(w.y+$-J*q,Se(o,a)+1.6),l=r*(O===3?.75:.787)-(c-w.y)*s/q,E();let ie=P.list.filter(le=>!le.out&&le.s>a+2.4&&le.s<f.s+278&&(!le.done||le===w)).sort((le,Ce)=>le.s-Ce.s);if(!P.test){for(let le=w.cursor;le<en.length&&en[le].s-w.s<210;le++)ie.push(en[le]);for(let[le,,Ce]of Qn){let D=le-Ce*.57;D>w.s-5&&D<w.s+212&&ie.push({kind:"jump",s:D})}ie.sort((le,Ce)=>le.s-Ce.s)}let B=Pn(w.s+280),fe=W(B);for(let le=B-1;le>a+.29;le--){let Ce=le-w.s,D=Ce>130?8:Ce>60?4:Ce>24?2:1;if(le%D&&le!==46)continue;let S=W(le);for(Y(le,fe,S),fe=S;ie.length&&ie[ie.length-1].s>=le;){let F=ie.pop();F.kind==="jump"?H(F):F.kind?K(F):se(F)}}}function he(P,w,O,q){n=innerWidth,r=innerHeight;let $=Oi(devicePixelRatio,1.6,2048/n);(e.width!==Pn(n*$)||e.height!==Pn(r*$))&&(e.width=Pn(n*$),e.height=Pn(r*$)),t.setTransform($,0,0,$,0,0),f=w,h=q===2,u+=(Math.tan(w.yaw*.89)-u)*(1-Math.exp(-O*7.2)),s=r*.91,t.save(),h?ne(w):me(P,w,q);for(let ie of P.list)!ie.out&&(!h||ie===w)&&ph(ie.s-w.s)<125&&Ye(ie,O);et(O);let J=t.createRadialGradient(n*.5,r*.48,r*.25,n*.5,r*.48,Math.hypot(n,r)*.55);J.addColorStop(0,"#06101d00"),J.addColorStop(1,"#07101c55"),v(J,0,0,n,r),t.restore()}function Me(){u=0,Ie=[],Ke=[],f=null}return{draw:he,project:N,reset:Me}}var wf=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Cb(e).buffer}};function Cb(i){let e=0;for(let r of i)e+=r.byteLength;let t=new Uint8Array(e),n=0;for(let r of i){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,n),n+=r.byteLength}return t}function Rf(i){return new Af(i).unpack()}function Pf(i){let e=new Cf,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Af=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,r="",s,o;for(;n<e;)s=t[n],s<160?(o=s,n++):(s^192)<32?(o=(s&31)<<6|t[n+1]&63,n+=2):(s^224)<16?(o=(s&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(s&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Cf=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>n(r+1)):n(r+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),r=e/2**n-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|n+1023<<20|s/o&1048575,c=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let o=t[s];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new wf,this._textEncoder=new TextEncoder}};var g0=!0,x0=!0;function Mo(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function Bi(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Ra("Unable to polyfill events");return}let r=i.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,c){if(a!==e)return s.apply(this,arguments);let l=u=>{let h=t(u);h&&(c.handleEvent?c.handleEvent(h):c(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),s.apply(this,[a,l])};let o=r.removeEventListener;r.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function v0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(g0=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function y0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(x0=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Ra(){if(typeof window=="object"){if(g0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function To(i,e){x0&&console.warn(i+" is deprecated, please use "+e+" instead.")}function _0(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(n){let r=parseInt(n.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Mo(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Mo(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Mo(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=Mo(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function m0(i){return Object.prototype.toString.call(i)==="[object Object]"}function Df(i){return m0(i)?Object.keys(i).reduce(function(e,t){let n=m0(i[t]),r=n?Df(i[t]):i[t],s=n&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):i}function If(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?If(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(r=>{If(i,i.get(r),t)})}))}function Lf(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&If(i,a,r)})}),r}var vh={};qa(vh,{fixNegotiationNeeded:()=>Bf,shimAddTrackRemoveTrack:()=>Of,shimAddTrackRemoveTrackWithNative:()=>S0,shimGetSendersWithDtmf:()=>Ff,shimGetUserMedia:()=>gh,shimMediaStream:()=>Uf,shimOnTrack:()=>Nf,shimPeerConnection:()=>xh,shimSenderReceiverGetStats:()=>kf});var b0=Ra;function gh(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof a[l]=="object"?a[l]:{ideal:a[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let h=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(u.ideal!==void 0){c.optional=c.optional||[];let f={};typeof u.ideal=="number"?(f[h("min",l)]=u.ideal,c.optional.push(f),f={},f[h("max",l)]=u.ideal,c.optional.push(f)):(f[h("",l)]=u.ideal,c.optional.push(f))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[h("",l)]=u.exact):["min","max"].forEach(f=>{u[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[h(f,l)]=u[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},r=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(u,h,f){h in u&&!(f in u)&&(u[f]=u[h],delete u[h])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(m=>m.kind==="videoinput");let d=f.find(m=>h.some(v=>m.label.toLowerCase().includes(v)));return!d&&f.length&&h.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=n(a.video),b0("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return b0("chrome: "+JSON.stringify(a)),c(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){r(a,u=>{t.webkitGetUserMedia(u,c,h=>{l&&l(s(h))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,l=>a(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(s(u))))}}}function Uf(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Nf(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):o={track:s.track};let a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.id):o={track:s};let a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Bi(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Ff(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=r.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],n.apply(this,[s]),s.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function kf(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let r=i.RTCPeerConnection.prototype.addTrack;r&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=r.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Lf(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let s=n.apply(this,[]);return s.forEach(o=>o._pc=this),s}),Bi(i,"track",r=>(r.receiver._pc=r.srcElement,r)),i.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(o=>Lf(o,s.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let r=arguments[0],s,o,a;return this.getSenders().forEach(c=>{c.track===r&&(s?a=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(o?a=!0:o=c),c.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function S0(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function Of(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return S0(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(d=>d.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let h=new i.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}n.apply(this,[u])};let r=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},i.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(v=>v===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[h.id];if(m)m.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let v=new i.MediaStream([u]);this._streams[h.id]=v,this._reverseStreams[v.id]=h,this.addStream(v)}return this.getSenders().find(v=>v.track===u)};function s(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],m=l._streams[d.id];h=h.replace(new RegExp(m.id,"g"),d.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function o(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],m=l._streams[d.id];h=h.replace(new RegExp(d.id,"g"),m.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){let u=i.RTCPeerConnection.prototype[l],h={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[m=>{let v=s(this,m);f[0].apply(null,[v])},m=>{f[1]&&f[1].apply(null,m)},arguments[2]]):u.apply(this,arguments).then(m=>s(this,m))}};i.RTCPeerConnection.prototype[l]=h[l]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:s(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(v=>u.track===v)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function xh(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]})}function Bf(i,e){e.version>102||Bi(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var bh={};qa(bh,{shimAddTransceiver:()=>qf,shimCreateAnswer:()=>Zf,shimCreateOffer:()=>$f,shimGetDisplayMedia:()=>M0,shimGetParameters:()=>Yf,shimGetStats:()=>Vf,shimGetUserMedia:()=>yh,shimOnTrack:()=>zf,shimPeerConnection:()=>_h,shimRTCDataChannel:()=>Xf,shimReceiverGetStats:()=>Hf,shimRemoveStream:()=>Wf,shimSenderGetStats:()=>Gf});function yh(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){To("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function M0(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function zf(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function _h(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]}))}function Vf(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[s||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,h)=>{c.set(h,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(o,a)}}function Gf(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Hf(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n}),Bi(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Wf(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){To("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function Xf(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function qf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(s){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Yf(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function $f(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Zf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Sh={};qa(Sh,{shimAudioContext:()=>id,shimCallbacksAPI:()=>jf,shimConstraints:()=>T0,shimCreateOfferLegacy:()=>nd,shimGetUserMedia:()=>Qf,shimLocalStreamsAPI:()=>Jf,shimRTCIceServerUrls:()=>ed,shimRemoteStreamsAPI:()=>Kf,shimTrackEventTransceiver:()=>td});function Jf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(r=>e.call(this,r,n)),n.getVideoTracks().forEach(r=>e.call(this,r,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function Kf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(s)>=0)return;n._remoteStreams.push(s);let o=new Event("addstream");o.stream=s,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function jf(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f},e.createAnswer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=n.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f};let a=function(c,l,u){let h=r.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h};e.setLocalDescription=a,a=function(c,l,u){let h=s.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.setRemoteDescription=a,a=function(c,l,u){let h=o.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.addIceCandidate=a}function Qf(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>n(T0(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,r,s){e.mediaDevices.getUserMedia(n).then(r,s)}.bind(e))}function T0(i){return i&&i.video!==void 0?Object.assign({},i,{video:Df(i.video)}):i}function ed(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,r){if(n&&n.iceServers){let s=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(To("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(n.iceServers[o])}n.iceServers=s}return new e(n,r)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function td(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function nd(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function id(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var od={};qa(od,{removeExtmapAllowMixed:()=>Eh,shimAddIceCandidateNullOrEmpty:()=>La,shimConnectionState:()=>Th,shimMaxMessageSize:()=>Ia,shimParameterlessSetLocalDescription:()=>Ua,shimRTCIceCandidate:()=>Pa,shimRTCIceCandidateRelayProtocol:()=>Mh,shimSendThrowTypeError:()=>Da});var Eo=Fd(sd());function Pa(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let r=new e(n),s=Eo.default.parseCandidate(n.candidate);for(let o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,Bi(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Mh(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Bi(i,"icecandidate",e=>{if(e.candidate){let t=Eo.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Ia(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=Eo.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let u=Eo.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},n=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},r=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=Eo.default.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=n(arguments[0]),l=r(c),u=s(arguments[0],c),h;l===0&&u===0?h=Number.POSITIVE_INFINITY:l===0||u===0?h=Math.max(l,u):h=Math.min(l,u);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return h}}),this._sctp=f}return o.apply(this,arguments)}}function Da(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let o=r.send;r.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let s=n.apply(this,arguments);return t(s,this),s},Bi(i,"datachannel",r=>(t(r.channel,r.target),r))}function Th(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Eh(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&r instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function La(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Ua(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var Rb=Fd(sd());function E0({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Ra,n=_0(i),r={browserDetails:n,commonShim:od,extractVersion:Mo,disableLog:v0,disableWarnings:y0,sdp:Rb};switch(n.browser){case"chrome":if(!vh||!xh||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=vh,La(i,n),Ua(i,n),gh(i,n),Uf(i,n),xh(i,n),Nf(i,n),Of(i,n),Ff(i,n),kf(i,n),Bf(i,n),Pa(i,n),Mh(i,n),Th(i,n),Ia(i,n),Da(i,n),Eh(i,n);break;case"firefox":if(!bh||!_h||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=bh,La(i,n),Ua(i,n),yh(i,n),_h(i,n),Vf(i,n),zf(i,n),Wf(i,n),Gf(i,n),Hf(i,n),Xf(i,n),qf(i,n),Yf(i,n),$f(i,n),Zf(i,n),Pa(i,n),Th(i,n),Ia(i,n),Da(i,n);break;case"safari":if(!Sh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Sh,La(i,n),Ua(i,n),ed(i,n),nd(i,n),jf(i,n),Jf(i,n),Kf(i,n),td(i,n),Qf(i,n),id(i,n),Pa(i,n),Mh(i,n),Ia(i,n),Da(i,n),Eh(i,n);break;default:t("Unsupported browser!");break}return r}var Pb=E0({window:typeof window>"u"?void 0:window}),ad=Pb;function _s(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var Ah=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,r=Math.ceil(n/this.chunkedMTU),s=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:s,data:c,total:r};t.push(l),o=a,s++}return this._dataCount++,t}}};function Ib(i){let e=0;for(let r of i)e+=r.byteLength;let t=new Uint8Array(e),n=0;for(let r of i)t.set(r,n),n+=r.byteLength;return t}var cd=ad.default||ad,Na=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return cd.browserDetails.browser}getVersion(){return cd.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=cd.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Db=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),A0=()=>Math.random().toString(36).slice(2),w0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},ld=class extends Ah{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(r){r.target&&t(r.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=w0,this.browser=Na.getBrowser(),this.browserVersion=Na.getVersion(),this.pack=Pf,this.unpack=Rf,this.supports=(function(){let t={browser:Na.isBrowserSupported(),webRTC:Na.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(w0),t.audioVideo=!0;let r;try{r=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!Na.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=Db,this.randomToken=A0}},zn=new ld,Lb="PeerJS: ";var hd=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[Lb,...t];for(let r in n)n[r]instanceof Error&&(n[r]="("+n[r].name+") "+n[r].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Ue=new hd,vd={},Ub=Object.prototype.hasOwnProperty,In="~";function ka(){}Object.create&&(ka.prototype=Object.create(null),new ka().__proto__||(In=!1));function Nb(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function C0(i,e,t,n,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new Nb(t,n||i,r),o=In?In+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],s]:i._events[o].push(s):(i._events[o]=s,i._eventsCount++),i}function wh(i,e){--i._eventsCount===0?i._events=new ka:delete i._events[e]}function bn(){this._events=new ka,this._eventsCount=0}bn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)Ub.call(t,n)&&e.push(In?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};bn.prototype.listeners=function(e){var t=In?In+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,s=n.length,o=new Array(s);r<s;r++)o[r]=n[r].fn;return o};bn.prototype.listenerCount=function(e){var t=In?In+e:e,n=this._events[t];return n?n.fn?1:n.length:0};bn.prototype.emit=function(e,t,n,r,s,o){var a=In?In+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,u,h;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,r),!0;case 5:return c.fn.call(c.context,t,n,r,s),!0;case 6:return c.fn.call(c.context,t,n,r,s,o),!0}for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];c.fn.apply(c.context,u)}else{var f=c.length,d;for(h=0;h<f;h++)switch(c[h].once&&this.removeListener(e,c[h].fn,void 0,!0),l){case 1:c[h].fn.call(c[h].context);break;case 2:c[h].fn.call(c[h].context,t);break;case 3:c[h].fn.call(c[h].context,t,n);break;case 4:c[h].fn.call(c[h].context,t,n,r);break;default:if(!u)for(d=1,u=new Array(l-1);d<l;d++)u[d-1]=arguments[d];c[h].fn.apply(c[h].context,u)}}return!0};bn.prototype.on=function(e,t,n){return C0(this,e,t,n,!1)};bn.prototype.once=function(e,t,n){return C0(this,e,t,n,!0)};bn.prototype.removeListener=function(e,t,n,r){var s=In?In+e:e;if(!this._events[s])return this;if(!t)return wh(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!n||o.context===n)&&wh(this,s);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||r&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[s]=c.length===1?c[0]:c:wh(this,s)}return this};bn.prototype.removeAllListeners=function(e){var t;return e?(t=In?In+e:e,this._events[t]&&wh(this,t)):(this._events=new ka,this._eventsCount=0),this};bn.prototype.off=bn.prototype.removeListener;bn.prototype.addListener=bn.prototype.on;bn.prefixed=In;bn.EventEmitter=bn;vd=bn;var bs={};_s(bs,"ConnectionType",()=>Lr);_s(bs,"PeerErrorType",()=>Ht);_s(bs,"BaseConnectionErrorType",()=>ud);_s(bs,"DataConnectionErrorType",()=>yd);_s(bs,"SerializationType",()=>Lh);_s(bs,"SocketEventType",()=>Dr);_s(bs,"ServerMessageType",()=>_n);var Lr=(function(i){return i.Data="data",i.Media="media",i})({}),Ht=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),ud=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),yd=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Lh=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Dr=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),_n=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),R0="1.5.5",fd=class extends vd.EventEmitter{constructor(e,t,n,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+r+"peerjs?key="+s}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+R0),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Ue.log("Server message received:",s)}catch{Ue.log("Invalid server message",r.data);return}this.emit(Dr.Message,s)},this._socket.onclose=r=>{this._disconnected||(Ue.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Dr.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ue.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ue.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:_n.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Dr.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Ch=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Lr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(n.label,r);n._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ue.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Ue.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ue.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:_n.Candidate,payload:{candidate:o.candidate,type:r,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ue.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(ud.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ue.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(ud.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ue.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ue.log("Listening for data channel"),e.ondatachannel=o=>{Ue.log("Received data channel");let a=o.channel;s.getConnection(t,n)._initializeDataChannel(a)},Ue.log("Listening for remote stream"),e.ontrack=o=>{Ue.log("Received remote stream");let a=o.streams[0],c=s.getConnection(t,n);if(c.type===Lr.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ue.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,r=this.connection.dataChannel;r&&(n=!!r.readyState&&r.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);Ue.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ue.log("Set localDescription:",n,`for:${this.connection.peer}`);let r={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Lr.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:_n.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Ht.WebRTC,r),Ue.log("Failed to setLocalDescription, ",r))}}catch(n){t.emitError(Ht.WebRTC,n),Ue.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();Ue.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ue.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:_n.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Ht.WebRTC,r),Ue.log("Failed to setLocalDescription, ",r)}}catch(n){t.emitError(Ht.WebRTC,n),Ue.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,r=this.connection.provider;Ue.log("Setting remote description",t);let s=this;try{await n.setRemoteDescription(t),Ue.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(Ht.WebRTC,o),Ue.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ue.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ue.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Ht.WebRTC,t),Ue.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ue.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ue.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Ue.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Rh=class extends vd.EventEmitter{emitError(e,t){Ue.error("Error:",t),this.emit("error",new dd(`${e}`,t))}},dd=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Ph=class extends Rh{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},Ih=class i extends Ph{static#e=this.ID_PREFIX="mc_";get type(){return Lr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||i.ID_PREFIX+zn.randomToken(),this._negotiator=new Ch(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ue.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ue.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ue.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case _n.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case _n.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Ue.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ue.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let r of n)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},pd=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${n}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",R0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ue.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==zn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===zn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ue.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Dh=class i extends Ph{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Lr.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||i.ID_PREFIX+A0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Ch(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ue.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ue.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ue.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(yd.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case _n.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case _n.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ue.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},Oa=class extends Dh{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Dh.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ue.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Fa=class extends Oa{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new Ah,this.serialization=Lh.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Rf(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let r=Ib(n.data);this._handleDataMessage({data:r})}}_send(e,t){let n=Pf(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ue.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},md=class extends Oa{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Lh.None}},gd=class extends Oa{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=zn.chunkedMTU){this.emitError(yd.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Lh.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var xd=class i extends Rh{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:md,json:gd,binary:Fa,"binary-utf8":Fa,default:Fa},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:zn.CLOUD_HOST,port:zn.CLOUD_PORT,path:"/",key:i.DEFAULT_KEY,token:zn.randomToken(),config:zn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==zn.CLOUD_HOST?this._options.secure=zn.isSecure():this._options.host==zn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ue.setLogFunction(this._options.logFunction),Ue.logLevel=this._options.debug||0,this._api=new pd(t),this._socket=this._createServerConnection(),!zn.supports.audioVideo&&!zn.supports.data){this._delayedAbort(Ht.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!zn.validateId(n)){this._delayedAbort(Ht.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Ht.ServerError,r))}_createServerConnection(){let e=new fd(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Dr.Message,t=>{this._handleMessage(t)}),e.on(Dr.Error,t=>{this._abort(Ht.SocketError,t)}),e.on(Dr.Disconnected,()=>{this.disconnected||(this.emitError(Ht.Network,"Lost connection to server."),this.disconnect())}),e.on(Dr.Close,()=>{this.disconnected||this._abort(Ht.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,r=e.src;switch(t){case _n.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case _n.Error:this._abort(Ht.ServerError,n.msg);break;case _n.IdTaken:this._abort(Ht.UnavailableID,`ID "${this.id}" is taken`);break;case _n.InvalidKey:this._abort(Ht.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case _n.Leave:Ue.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case _n.Expire:this.emitError(Ht.PeerUnavailable,`Could not connect to peer ${r}`);break;case _n.Offer:{let s=n.connectionId,o=this.getConnection(r,s);if(o&&(o.close(),Ue.warn(`Offer received for existing Connection ID:${s}`)),n.type===Lr.Media){let c=new Ih(r,this,{connectionId:s,_payload:n,metadata:n.metadata});o=c,this._addConnection(r,o),this.emit("call",c)}else if(n.type===Lr.Data){let c=new this._serializers[n.serialization](r,this,{connectionId:s,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(r,o),this.emit("connection",c)}else{Ue.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(s);for(let c of a)o.handleMessage(c);break}default:{if(!n){Ue.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=n.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):Ue.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ue.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ht.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Ue.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ht.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ue.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new Ih(e,this,{...n,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Ue.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let r of n)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ue.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ue.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ue.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ue.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ue.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Ht.ServerError,t))}};var P0=xd;var gt=i=>document.getElementById(i),Fb="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Uh=i=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>Fb[e%32]).join(""),D0=i=>typeof i=="string"?i.replace(/[^a-zA-Z0-9 _.-]/g,"").trim().slice(0,14):"",_d=i=>({name:D0(i?.name)||"Racer",model:Number.isInteger(i?.model)&&Et[i.model]?i.model:0}),Fh="x s y v vx vy yaw steer pitch roll air land charge boost hp hit shield shot ram dir beam dx dy kos done reboot reset bot cursor lives out nitro fury event flash".split(" "),kb=Fh.concat("cut"),bd=i=>i.royale?kb:Fh,Ob=Fh.indexOf("done"),Bb=Fh.indexOf("out"),I0=i=>({type:"frame",t:i.t,royale:!!i.royale,nextCut:i.nextCut||0,lastCut:i.lastCut?[i.lastCut.i,i.lastCut.s,i.lastCut.t]:null,data:i.list.map(e=>bd(i).map(t=>Math.round((e[t]??0)*1e3)))}),zb=i=>Number.isFinite(i.t)&&(!i.royale||Number.isInteger(i.nextCut)&&i.nextCut>=1e3&&i.nextCut<=12e3&&(i.lastCut===null||Array.isArray(i.lastCut)&&i.lastCut.length===3&&Number.isInteger(i.lastCut[0])&&i.lastCut[0]>=0&&i.lastCut[0]<10&&Number.isFinite(i.lastCut[1])&&Number.isFinite(i.lastCut[2])))&&Array.isArray(i.data)&&i.data.length>=2&&i.data.length<=10&&i.data.every(e=>Array.isArray(e)&&e.length===bd(i).length&&e.every(t=>Number.isSafeInteger(t)&&Math.abs(t)<1e9)),Vb="Keep this tab open until everyone finishes.",Gb={full:"All 10 seats are taken.",racing:"This race has already started.",left:"The host closed the room."},Nh=class{constructor({show:e,launch:t,quit:n,model:r,notice:s}){Object.assign(this,{show:e,launch:t,quit:n,model:r,notice:s}),globalThis.addEventListener?.("pagehide",()=>this.close())}open(e="",t=""){this.close(),this.show(`<h3><em></em>Multiplayer</h3>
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
      <p>Up to 10 drivers. Friends need access to the game and your room code. Online rooms use PeerJS and a direct browser connection.</p>`),gt("netInfo").textContent=e,e&&(gt("netInfo").style.color="#ff9657"),gt("driverName").value=this.name||"Driver "+Uh(3),gt("roomKey").value=t,gt("createRoom").onclick=()=>this.connect(!0,Uh(6)),gt("joinForm").onsubmit=n=>{n.preventDefault();let r=gt("roomKey").value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(r)){gt("netInfo").textContent="Enter the six-character code from your host.",gt("roomKey").focus();return}this.connect(!1,r)}}connect(e,t){this.name=D0(gt("driverName").value)||"Driver "+Uh(3);let n=_d({name:this.name,model:this.model()});this.close();let r=this.session={host:e,code:t,me:n,royale:e,seed:e?crypto.getRandomValues(new Uint32Array(1))[0]:0,id:e?"host":Uh(16),key:"dustriot-v3-"+t,links:new Map,drivers:[n],index:0,created:performance.now(),frames:[],pedals:[],keys:new Array(10).fill(0),acc:0,sendIn:0,status:"Connecting online\u2026"},s=globalThis.location?.protocol==="https:"?location.origin+location.pathname+"#room="+t:"";if(this.show(`<h3><em></em>${e?"Race room":"Join race"}</h3>
      <div class="line" style="flex-wrap:wrap"><div id="code" style="user-select:all"></div>
       <div style="display:flex;gap:6px;font-size:13px"><button id="copy">Copy code</button>
       ${s?'<button id="copyInvite" style="padding:10px">Copy invite</button>':""}</div>
      </div>
      ${e?'<div class="tabs" role="group" aria-label="Race mode" style="margin-top:14px;gap:8px"><button type="button" id="roomRoyale">Battle royale</button><button type="button" id="roomRace">Standard race</button></div>':'<h4 id="roomMode"></h4>'}
      <p id="modeHelp"></p>
      <p id="netStatus" role="status">Looking for the host\u2026</p>
      <div id="drivers"></div>
      <p id="netHelp"></p>
      ${e?'<button id="launchRoom" class="big primary">Start race</button>':""}`),gt("code")&&(gt("code").textContent=t),s&&gt("copyInvite")&&(gt("copyInvite").onclick=async o=>{let a=o.currentTarget;try{await navigator.clipboard.writeText(s),a.textContent="Copied"}catch{if(r!==this.session||r.sim)return;let c=gt("inviteUrl");c||(c=document.createElement("input"),c.id="inviteUrl",c.readOnly=!0,c.setAttribute("aria-label","Select and copy room link"),gt("netStatus").before(c)),c.value=s,c.select(),a.textContent="Ctrl / \u2318 C"}}),gt("copy").onclick=async o=>{let a=o.currentTarget;try{await navigator.clipboard.writeText(t),a.textContent="Copied"}catch{let c=document.createRange();c.selectNodeContents(gt("code"));let l=getSelection();l.removeAllRanges(),l.addRange(c),a.textContent="Ctrl / \u2318 C"}},e){for(let o of["roomRace","roomRoyale"])gt(o)&&(gt(o).onclick=()=>{r.sim||r!==this.session||(r.royale=o==="roomRoyale",this.roster(r))});gt("launchRoom").onclick=()=>{r.sim||r!==this.session||(this.roster(r,!0),this.begin(r))},this.roster(r)}r.timer=setInterval(()=>this.heartbeat(r),500);try{r.channel=new BroadcastChannel(r.key),r.channel.onmessage=({data:o})=>{if(r!==this.session||o?.to!==r.id||typeof o.from!="string")return;let a=o.from;e&&/^[A-Z2-9]{16}$/.test(a)&&o.body?.type==="hello"&&r.links.size<20&&!r.links.has(a)&&this.link(r,a,null);let c=r.links.get(a);c&&!c.conn&&this.receive(r,c,o.body)}}catch{}e?this.network(r):(r.channel&&this.link(r,"host",null),r.dial=setTimeout(()=>{!r.connected&&r===this.session&&this.network(r)},r.channel?650:0))}network(e){let t=()=>{e!==this.session||e.sim||(e.host?(e.status="Online unavailable. Only tabs in this browser can join.",!e.channel&&!e.links.size?this.open("Could not open a room. Try a different browser or network."):this.display(e)):e.connected||this.open("Room unreachable. Check the code and internet connection, then retry.",e.code))};try{let n=e.peer=new P0(e.host?e.key:void 0,{debug:0,secure:!0});n.on("error",r=>{if(e===this.session){if(e.host&&r.type==="unavailable-id"&&!e.sim)return this.open("That code is taken. Please create a new room.");(!e.host||!n.open)&&t()}}),n.on("disconnected",t),n.on("connection",r=>{if(e!==this.session||!e.host||e.links.size>=20){r.close();return}this.link(e,r.connectionId,r)}),n.on("open",()=>{if(e===this.session){if(e.host)e.status="Online room \u2022 Share the code with friends.",this.display(e);else if(!e.connected)try{let r=n.connect(e.key,{serialization:"json",reliable:!0});r?this.link(e,"host",r):t()}catch{t()}}})}catch{t()}}link(e,t,n){let r={id:t,conn:n,last:performance.now(),send:o=>{if(n){if(!n.open||o.type==="frame"&&n.dataChannel?.bufferedAmount>24e3)return;try{n.send(o)}catch{}}else e.channel.postMessage({from:e.id,to:t,body:o})}};e.links.set(t,r);let s=()=>{e.host||r.send({type:"hello",driver:e.me})};n?(n.on("open",s),n.on("data",o=>this.receive(e,r,o)),n.on("close",()=>this.drop(e,r)),n.on("error",()=>this.drop(e,r))):s()}receive(e,t,n){if(!(!n||e!==this.session||e.links.get(t.id)!==t)){if(t.last=performance.now(),n.type==="bye")return this.drop(e,t,Gb[n.reason]);if(e.host){if(n.type==="hello"&&!t.driver){if(e.sim||e.drivers.length>=10){t.send({type:"bye",reason:e.sim?"racing":"full"}),this.drop(e,t);return}t.driver=_d(n.driver),this.roster(e)}else if(e.sim&&t.driver&&n.type==="keys"&&Number.isInteger(n.mask)){e.keys[t.index]=n.mask&1023;let r=n.analog;e.pedals[t.index]=r&&[r.steer,r.gas,r.brake].every(Number.isFinite)?{steer:ye(r.steer,-1,1),gas:ye(r.gas,0,1),brake:ye(r.brake,0,1)}:null,t.inputAt=t.last}}else if(n.type==="room"&&(!e.sim||n.go&&n.rematch)&&Array.isArray(n.drivers)&&n.drivers.length<=10&&Number.isInteger(n.index)&&n.index>0&&n.index<n.drivers.length){if(n.royale===!0&&(!Number.isInteger(n.seed)||n.seed<0||n.seed>4294967295))return;e.royale=n.royale===!0,e.seed=n.seed>>>0,e.connected=!0,e.drivers=n.drivers.map(_d),e.index=n.index,e.status=t.conn?"Connected online":"Connected in this browser",n.go?this.begin(e):this.display(e)}else if(!e.host&&e.sim&&n.type==="frame"&&!!n.royale===e.royale&&zb(n)&&n.data.length===e.sim.list.length){let r=e.frames.at(-1);(!r||n.t>r.t)&&(e.frames.push(n),e.frames.length>12&&e.frames.shift())}}}roster(e,t=!1){let n=[...e.links.values()].filter(r=>r.driver);e.drivers=[e.me,...n.map(r=>r.driver)],n.forEach((r,s)=>{r.index=s+1,r.send({type:"room",drivers:e.drivers,index:r.index,go:t,rematch:t&&!!e.sim,royale:e.royale,seed:e.seed})}),t||this.display(e)}display(e){if(e.sim||e!==this.session||!gt("drivers"))return;if(gt("netStatus").textContent=e.status,e.host)for(let n of["roomRace","roomRoyale"]){let r=e.royale===(n==="roomRoyale"),s=gt(n);s.setAttribute("aria-pressed",String(r)),s.style.borderColor=r?"#ff8c42":"",s.style.color=r?"#ffae68":"",s.style.background=r?"#4d2b1c":""}else gt("roomMode").textContent=e.connected?e.royale?"Battle royale":"Standard race":"";let t=10-e.drivers.length;gt("modeHelp").textContent=!e.host&&!e.connected?"":e.royale?"One life. Last place is eliminated each time the leader clears a kilometre. "+(t?t+" AI rival"+(t===1?"":"s")+" fill"+(t===1?"s":"")+" the grid.":"All ten seats are filled."):"Three lives. Race your friends to the 12 km finish.",gt("drivers").innerHTML=`<h4>Drivers \u2022 ${e.drivers.length} / 10</h4>`+e.drivers.map((n,r)=>`<div class="line"><span>${n.name} <small>${r===e.index?"YOU":r===0?"HOST":""}</small></span><span style="color:#${Et[n.model].color.toString(16).padStart(6,"0")}">${Et[n.model].name}</span></div>`).join(""),gt("netHelp").textContent=e.host?Vb:"Waiting for the host to start the race.",e.host&&(gt("launchRoom").disabled=e.drivers.length<2,gt("launchRoom").style.opacity=e.drivers.length<2?.62:1,gt("launchRoom").textContent=e.drivers.length<2?"Waiting for drivers":e.royale?"Start battle royale":"Start race")}canReplay(){let e=this.session;return!!(e?.host&&e.sim&&[...e.links.values()].some(t=>t.driver)&&e.sim.list.every(t=>t.bot||t.done||t.out))}replay(){if(!this.canReplay())return;let e=this.session;e.seed=crypto.getRandomValues(new Uint32Array(1))[0],this.roster(e,!0),this.begin(e)}begin(e){e.acc=e.sendIn=0,e.lastMask=-1,e.frames=[],e.keys.fill(0),e.pedals=[],e.royale?e.sim=Ka(e.drivers[0].model,e.drivers,e.seed):e.sim=Ds(e.drivers),e.lastTick=performance.now(),e.host||e.frames.push(I0(e.sim)),this.launch(e.sim,e.index)}heartbeat(e){if(e!==this.session)return;let t=performance.now();if(!e.host&&!e.connected&&t-e.created>13e3)return this.open("The host did not answer. Check the room code or try a different network.",e.code);e.host&&!e.sim&&e.status.startsWith("Connecting")&&t-e.created>9e3&&(e.status="Still trying to connect online. Other tabs can join here.",this.display(e));for(let n of e.links.values()){if(t-n.last>14e3||e.host&&!n.driver&&t-n.last>6e3){this.drop(e,n);continue}e.host&&n.driver&&t-n.inputAt>1e3&&(e.keys[n.index]=0,e.pedals[n.index]=null),(e.host?n.driver:e.connected)&&n.send({type:"ping"})}if(e.host&&e.sim&&t-e.lastTick>270){let n=Math.min((t-e.lastTick)/1e3,1);e.lastTick=t,this.advance(e,0,n)}}tick(e,t,n,r=null){let s=this.session;if(!s||s.sim!==e)return;if(s.lastTick=performance.now(),s.host){this.advance(s,t,n,r);return}(t!==s.lastMask||s.lastTick-s.sent>(r||s.hadAnalog?32:160))&&(s.hadAnalog=!!r,s.links.get("host")?.send({type:"keys",mask:t,analog:r}),s.lastMask=t,s.sent=s.lastTick);let o=s.frames,a=o.at(-1),c=a.t-e.t;for(e.t=ye(e.t+n*ye(1+(c-.067)*3,.84,1.2),o[0].t,a.t);o.length>2&&o[1].t<=e.t;)o.shift();let l=o[0],u=o[1]||l,h=u===l?1:ye((e.t-l.t)/(u.t-l.t),0,1),f=h<.5?l:u;if(e.royale){e.nextCut=f.nextCut;let d=f.lastCut;e.lastCut=d?{i:d[0],name:e.list[d[0]].name,s:d[1],t:d[2]}:null}e.list.forEach((d,m)=>{let v=l.data[m],x=u.data[m],p=f.data[m][Ob]||f.data[m][Bb];bd(e).forEach((M,T)=>{let g=T<10&&!p?v[T]+(x[T]-v[T])*h:f.data[m][T];d[M]=M==="bot"||M==="cut"?!!g:g*.001})}),e.royale&&e.list[0].field&&(e.list[0].field.alive=e.list.reduce((d,m)=>d+ +!m.out,0))}advance(e,t,n,r=null){for(e.pedals[0]=r,e.keys[0]=t,e.acc+=Math.min(n,1);e.acc>=1/120;)ja(e.sim,e.keys,1/120,e.pedals),e.acc-=1/120;if(e.sendIn-=n,e.sendIn<=0){e.sendIn=Math.max(0,e.sendIn+.04);let s=I0(e.sim);for(let o of e.links.values())o.driver&&o.send(s)}}drop(e,t,n){e!==this.session||e.links.get(t.id)!==t||(e.links.delete(t.id),t.conn&&setTimeout(()=>t.conn.close(),160),e.host?t.driver&&(e.sim?(e.sim.list[t.index].bot=!0,this.notice(t.driver.name+" left. Autopilot engaged.")):this.roster(e)):e.sim?!e.sim.list[e.index].done&&!e.sim.list[e.index].out?this.quit(n||"Connection to host lost."):this.close():this.open(n||"Could not reach the host. Check the code and try again.",e.code))}close(){let e=this.session;if(e){this.session=null,clearInterval(e.timer),clearTimeout(e.dial);for(let t of e.links.values())t.send({type:"bye",reason:"left"});e.channel?.close(),e.peer&&setTimeout(()=>e.peer.destroy(),160)}}};var _e=i=>document.getElementById(i),Je=(i,e)=>_e(i).onclick=e,Hb={crown:'<path d="M3 6l5 5 4-8 4 8 5-5-2 11H5zM6 21h12"/>',pad:'<path d="M8 6h8q4 0 5 5l1 6c0 3-3 4-5 1l-2-3H9l-2 3c-2 3-5 2-5-1l1-6q1-5 5-5Z"/><path d="M6 10h4M8 8v4m7-1h.1m2.9-2h.1"/>',screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8m-4-3v3M6 9V8h2m8 6h2v-2"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',sand:'<path d="m1 18 8-12 5 7 3-4 6 9H1zm5-7 3 1 2-2"/>',music:'<path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="6" cy="17.5" rx="3.2" ry="2.7"/><ellipse cx="18" cy="14.5" rx="3.2" ry="2.7"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2c0-6 14-6 14 0v2M16 5c4 0 4 6 0 6m2 3c3 0 4 2 4 5"/>',flag:'<path d="M4 22V3c6-4 11 4 17 0v12c-6 4-11-4-17 0"/><path stroke="none" fill="currentColor" d="M4 3h5v4H4zm5 4h4v4H9zm4-3h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4zm-9-1h5v4H4z"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>'},Ed=i=>'<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+Hb[i]+"</svg>";document.querySelectorAll("[data-i]").forEach(i=>i.innerHTML=Ed(i.dataset.i));async function Wb(){let i=_e("title").getContext("2d");await document.fonts.load("400 400px Title"),i.clearRect(0,0,850,850);for(let n=0;n<2;n++){i.save(),i.font="400 425px Title, Impact, sans-serif";let r=n?"RIOT":"DUST",s=i.measureText(r),o=s.width,a=365/(s.actualBoundingBoxAscent||365);i.translate(n?17:53,n?785:396),i.transform((n?694:733)/o,0,-.145*a,a,0,0),i.fillStyle=n?"#ff6219":"#fff1cf",i.fillText(r,0,0),i.restore()}i.globalCompositeOperation="destination-out";let e=11,t=()=>(e=e*16807%2147483647)/2147483647;for(let n=0;n<21e3;n++){let r=t()*850,s=t()*850,o=t()**6*3+.18;i.fillStyle="rgba(0,0,0,"+(.25+t()*.75)+")",i.fillRect(r,s,o*(t()*2+1),o),n%270===0&&(i.beginPath(),i.moveTo(r,s),i.lineTo(r-t()*95,s+t()*8),i.lineTo(r+20,s+t()*3),i.fill())}i.globalCompositeOperation="source-over"}Wb();var Kt=0,Zn=new dh,on=!1,Sn=null,Pe=null,Si=0,sr=0,Ba=0,Gi=!1,Es=!1,ir=0,Wt=!1,$n=!1,Oh=0,wd=null,L0,an=_e("pop"),jt=new Audio,kh=["chase-a.mp3","chase-b.mp3"],Ao=["Chase Riffs  /  A","Chase Riffs  /  B"],Qt=0,Sd=.49,Vi=!1,Mn=i=>{clearTimeout(L0),_e("toast").textContent=i,_e("toast").hidden=!1,L0=setTimeout(()=>_e("toast").hidden=!0,2500)};function Fr(){!on&&Qt>=0&&jt.play().catch(i=>{i.name!=="AbortError"&&Mn("Audio paused. Open Soundtrack to play.")})}function rr(i){jt.pause(),Qt=i,i>=0&&(jt.src=kh[i],jt.currentTime=0),_e("music").title=i<0?"Music off":Ao[i]}jt.volume=Sd;jt.preload="metadata";rr(0);jt.onended=()=>{Qt<0||(rr(Qt===2?2:1-Qt),!$n&&(!Gi||_e("preview"))&&Fr(),Ss())};jt.onerror=()=>{Qt===2?(rr(0),Ss(),Mn("Cannot play this file. Try an MP3 or WAV.")):Mn("Track unavailable. Press B to switch.")};function Co(){_e("sound").innerHTML="<i>"+Ed(on?"mute":"volume")+"</i>",_e("sound").title=on?"Unmute":"Mute",jt.muted=on,Zn.setMuted(on),!on&&Pe&&!Gi&&Fr()}Co();Je("sound",()=>{on=!on,Co()});var za=Et.map((i,e)=>kd(e)),Md=i=>i%1e3?(i/1e3).toFixed(2):String(i/1e3);function Ha(){let i=za[Kt],e=Math.min(100,i.meters/120);or(`<h3><em></em>Suspension</h3><div class="line">${Et[Kt].name}<span>${Md(i.meters)} km raced</span></div>
 <div class="travel"><b><i style="width:${e}%"></i></b></div>
 <div class="finish"><h4>Shock color</h4><span id="coat" aria-live="polite">${Uo[i.paint]}</span></div>
 <div class="swatches" role="group" aria-label="Shock color">${Uo.map((t,n)=>`<button id="coat${n}" aria-label="${t}" title="${t}" style="--paint:#${oi[n].toString(16).padStart(6,"0")}" aria-pressed="${n===i.paint}"></button>`).join("")}</div>
 ${En.map((t,n)=>`<div class="shock"><div><h4>${t.name}</h4><small>${n?t.absorb*100+"% less landing damage \xB7 "+t.loss*100+"% less deep sand drag":"Standard travel and damping"}</small></div>
 <button id="try${n}" title="Preview in Sand Test">Test</button>
 <button id="fit${n}" aria-pressed="${n===i.fitted}" ${n>i.unlocked?"disabled":""}>${n>i.unlocked?"At "+Md(t.meters)+" km":n===i.fitted?"Fitted":"Fit"}</button></div>`).join("")}
 <p>Test any kit. Finish a race or get knocked out to unlock and fit upgrades. Online play uses stock shocks and keeps your color on this device.</p>
 <button class="big primary" id="doneKit">Garage</button>`),Uo.forEach((t,n)=>Je("coat"+n,()=>{i.finish(n),_e("coat").textContent=t,Uo.forEach((r,s)=>_e("coat"+s).setAttribute("aria-pressed",String(s===n)))})),En.forEach((t,n)=>{Je("try"+n,()=>{ws(!0,n),Pe.trial=!0}),Je("fit"+n,()=>{i.fit(n)&&(Hi(Kt),Ha())})}),Je("doneKit",Cs)}Je("tune",Ha);var N0="dr-royale-v1",F0;try{F0=JSON.parse(localStorage.getItem(N0))}catch{}var Ur=Et.map((i,e)=>{let t=F0?.[e];return{wins:Number.isSafeInteger(t?.wins)&&t.wins>0?t.wins:0,best:Number.isInteger(t?.best)&&t.best>=1&&t.best<=10?t.best:11}});function Xb(i,e,t){let n=Ur[i];n.best=Math.min(n.best,e),t&&n.wins++;try{localStorage.setItem(N0,JSON.stringify(Ur))}catch{}Hi(i)}function Hi(i){Kt=(i+5)%5,document.querySelectorAll(".pick").forEach((t,n)=>{t.classList.toggle("active",n===Kt),t.setAttribute("aria-pressed",n===Kt),t.querySelector(".trophy").hidden=!Ur[n].wins});let e=Et[Kt];_e("tune").innerHTML="Suspension<strong> \xB7 "+En[za[Kt].fitted].name+"</strong>",_e("stats").innerHTML=["Speed","Grip","Armor"].map((t,n)=>'<div class="measure">'+t+'<div class="bars">'+Array.from({length:7},(r,s)=>'<b class="'+(s<[Math.round((e.top-46)*.37),Math.round(e.grip*.87),Math.round(e.mass*4.4)][n]?"on":"")+'"></b>').join("")+"</div></div>").join("")}var k0=[.86,25.75,50.4,75.3,99.35];Et.forEach((i,e)=>{let t=document.createElement("button");t.className="pick",t.title=i.role+" \u2022 "+Math.round(i.top*2.23694)+" MPH",t.style.setProperty("--pos",k0[e]+"%"),t.innerHTML='<i class="pic"></i><i class="trophy" hidden title="Solo Battle Royale winner">'+Ed("crown")+"</i><span>"+i.name+"</span>",t.onclick=()=>e===Kt?Va(e):Hi(e),_e("cars").append(t)});Hi(0);var Cs=()=>{let i=wd;Do(),i?.()};function Do(){wd=null,an.open&&an.close(),_e("content").replaceChildren()}function or(i,e){_e("content").innerHTML=i,wd=e,sr=0,an.open||an.showModal()}_e("close").onclick=i=>{i.preventDefault(),Cs()};an.oncancel=i=>{i.preventDefault(),Ze.pending?Ze.pending=null:Cs()};an.onclick=i=>{if(i.target===an){let e=an.getBoundingClientRect();(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&Cs()}};var qb=["Riveted steel  \xB7  Twin recovery hooks","Slotted guards  \xB7  Cyan plate","Chrome armor  \xB7  Quad lamps","Twin stripes  \xB7  Alloy sliders","Rear spoiler  \xB7  Steel skid plate"];function Va(i){i=(i+5)%5;let e=Et[i],t=Kh(i);or("<h3><em></em>"+e.name+'</h3><div id="detail"><i class="pic" style="--pos:'+k0[i]+'%"></i></div><h4>'+qb[i]+'</h4><div class="line">'+e.role+"<span>"+Math.round(e.top*2.23694)+" MPH</span></div>"+(Ur[i].best<=10?'<div class="line">Solo royale \xB7 Best #'+Ur[i].best+"<span>"+Ur[i].wins+" wins</span></div>":"")+(t?'<div class="line">Solo best \xB7 12 km<span>'+Cr(t)+"</span></div>":"")+'<div class="browse"><button id="prev" aria-label="Previous buggy">\u2039</button><button id="take" class="primary">Select '+e.name+'</button><button id="next" aria-label="Next buggy">\u203A</button></div><button class="big" id="look">View in 3D</button>'),Je("look",()=>{Hi(i),ws(!0),Sn.quality?Ad(!0):Mn("3D inspection needs WebGL 2 \xB7 Showing Sand Test")}),Je("prev",()=>Va(i-1)),Je("next",()=>Va(i+1)),Je("take",()=>{Hi(i),Do()})}Je("inspect",()=>Va(Kt));var Ze=new Ya,zi=!1,wo=!1;try{zi=localStorage.getItem("dr-4k")==="on"}catch{}function Yb(){or(`<h3><em></em>Graphics</h3><p>Choose a render target for your next run. The display and GPU determine detail and frame rate.</p>
 <button class="big" id="auto" aria-pressed="${!zi}">Auto \xB7 Adaptive</button>
 <button class="big" id="ultra" aria-pressed="${zi}">Ultra \xB7 4K</button>
 <p>Auto adjusts resolution as you drive. Both modes use the high-detail player buggy in 3D. Ultra targets up to 3840 \xD7 2160 with sharper shadows. Use full screen on a 4K display for native detail. If driving feels slow, switch back to Auto.</p>`);for(let i of["auto","ultra"])Je(i,()=>{zi=i==="ultra";try{localStorage.setItem("dr-4k",zi?"on":"off")}catch{}_e("graphics").setAttribute("aria-pressed",zi),Cs()})}_e("graphics").setAttribute("aria-pressed",zi);Je("graphics",Yb);var Nr=i=>Math.round(i*100)+"%";function O0(){let i=_e("padStatus");if(!i)return;let e=Ze.g?Ze.g.id+(Ze.g.mapping==="standard"?"  \u2022  Standard":"  \u2022  Check mappings"):Ze.unsupported?"Gamepad access unavailable. Open the HTTPS game in a desktop browser.":"Press a controller button with this window active.";i.textContent!==e&&(i.textContent=e),i.classList.toggle("live",!!Ze.g);let t=Ze.state;for(let n of["gas","brake","steer"]){let r=t[n]||0;_e("meter-"+n).style.width=Nr(Math.abs(r)*(n==="steer"?.5:1)),n==="steer"&&(_e("meter-steer").style.left=Nr(.5+Math.min(0,r)*.5)),_e("read-"+n).textContent=Nr(r)}for(let[n]of cr){let r=_e("map-"+n),s=Ze.pending?.key===n;r.disabled=!Ze.g,r.classList.toggle("lit",(t[n]||0)>.12);let o=s?"Move input\u2026":Ze.name(n);r.textContent!==o&&(r.textContent=o)}_e("mapHint").textContent=Ze.pending?"Press the new button or move the stick or trigger fully. Esc cancels.":"Click a mapping to change it. Face buttons use physical positions. Choose Test inputs to try every button without leaving this screen."}function Ts(i,e="controls"){wo=!1;let t=`<div class="padRow"><div id="padStatus"></div><button id="tester">Test inputs</button></div>
 <div id="readings">${[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([r,s])=>"<div>"+s+' <b id="read-'+r+'"></b><div class="gauge"><i id="meter-'+r+'"></i></div></div>').join("")}</div>
 <p id="mapHint"></p><div class="grid-map">${cr.map(([r,s,o])=>"<div><span>"+s+"</span><kbd>"+o+'</kbd><button id="map-'+r+'"></button></div>').join("")}</div>
 <div class="tune"><label>Dead zone <b id="dz">${Nr(Ze.dead)}</b><input type="range" id="dead" min="0" max=".35" step=".01" value="${Ze.dead}"></label>
 <label>Steering <b id="sg">${Nr(Ze.gain)}</b><input type="range" id="gain" min=".5" max="1.6" step=".05" value="${Ze.gain}"></label><button id="defaultPad">Reset pad</button></div>
 <p>8BitDo Pro 2 \xB7 With Bluetooth connected, click in the game and press a button. If undetected, use X mode on Windows or D mode on macOS 13.2+ and pair again. In the garage press Select for the controller check. Use the D-pad to pick a buggy. Start or D-pad down enters Battle Royale. The bottom button starts a duel. D-pad up opens suspension upgrades. The top button inspects and the left button opens Sand Test. In menus, the bottom button selects and the right button goes back. A click or keypress may be needed for browser audio.</p><p>Press P in a solo race or Sand Test to freeze the action in 3D. Drag to rotate, scroll to zoom and save a photo up to 4K. Press P again to resume.</p>`,n=`<h4>Duel \xB7 Three lives \xB7 12 km</h4><p>Cross first or be the last driver running. A wreck costs one life. With lives left, your crew repairs you in 2.25 seconds. At zero you\u2019re out.</p>
 <h4>Battle Royale \xB7 V in the garage</h4><p>One life. Ten drivers. Last place drops out each time the leader crosses another kilometre. Wrecks count too. Stay alive and keep someone behind you. Win solo with all five buggies to collect their crowns.</p>
 <h4>Nitrous</h4><p>Hold Shift or the bottom face button while accelerating. A clean jump on the racing line restores up to 12% of your tank. Blue crates refill it and trigger four seconds of boost.</p>
 <h4>Suspension \xB7 U in the garage</h4><p>Pick a shock color for each buggy. Start on stock shocks. Unlock Sport after 3 km and Long travel after 12 km. Your distance counts when you finish or get eliminated.</p>
 <h4>Beat your best</h4><p>Each buggy has its own solo records on this device. At each kilometre, see how far ahead of or behind your best time you are. Only a full 12 km finish counts for your stage record.</p>
 <h4>Pick a line</h4><p>Follow the yellow chevrons to launch off crests. Approach straight and fast to clear debris. Dodge tires, engines and drums when you can\u2019t clear them. Deep sand slows you down. Use Recover to reset on the road.</p>
 <h4>Supply crates</h4><p>Drive through a crate to use it immediately. Each driver gets a separate chance to collect each supply.</p>
 ${[["#37eaff","Nitro","Full tank + 4 s auto boost"],["#73fb9f","Repair","Restore up to 50 armor"],["#69aaff","Shield","Block damage for 8 s"],["#ff8337","Fury","Faster pulses and rams for 8 s"]].map(([r,s,o])=>'<div class="line"><strong style="color:'+r+'">'+s+"</strong><span>"+o+"</span></div>").join("")}
 <h4>Combat</h4><p>Line up behind a rival to fire a pulse. Pull alongside to ram. Keep an eye on the weapon cooldowns and the armor meter. Try Sand Test to practice camera controls during an automatic jump.</p>`;if(or('<div id="guide"><h3><em></em>How to play</h3><div class="tabs"><button id="driveTab" aria-pressed="'+(e==="controls")+'">Controls</button><button id="surviveTab" aria-pressed="'+(e==="race")+'">Survival rules</button></div>'+(e==="controls"?t:n)+"</div>",()=>{Ze.pending=null,i?.()}),an.scrollTop=0,Je("driveTab",()=>Ts(i)),Je("surviveTab",()=>{Ze.pending=null,Ts(i,"race")}),e==="controls"){for(let[r]of cr)Je("map-"+r,()=>Ze.bind(r));for(let[r,s]of[["dead","dz"],["gain","sg"]])_e(r).oninput=o=>{Ze[r]=Number(o.target.value),_e(s).textContent=Nr(Ze[r]),Ze.g&&Ze.save()};Je("tester",()=>{wo=!wo,Ze.pending=null,_e("tester").textContent=wo?"End test":"Test inputs",_e("tester").setAttribute("aria-pressed",wo)}),Je("defaultPad",()=>{Ze.defaults(),Ts(i)}),O0()}}Je("controls",()=>Ts());function Ss(){if(_e("preview")){for(let[i,e]of["a","b","custom"].entries()){let t=_e(e);t.hidden=!Ao[i],t.textContent=(Qt===i?"\u25B6  ":"")+(Ao[i]||"")+["     \xB7   2:36","     \xB7   2:18",""][i],t.setAttribute("aria-pressed",Qt===i)}_e("muteAll").textContent=on?"Unmute game":"Mute game",_e("off").setAttribute("aria-pressed",Qt<0),_e("preview").textContent=jt.paused?"Play":"Pause"}}function B0(i){or('<h3><em></em>Soundtrack</h3><p>Pick a take to listen. Both play in rotation during a race. Press B to switch.</p><button class="big" id="a"></button><button class="big" id="b"></button><button class="big" id="custom" hidden></button><input type="file" id="file" accept="audio/*" hidden><div class="line mix"><button id="preview">Play</button><button id="off">Music off</button><button id="load">Load audio</button></div><p>Optional local audio loops on this device for the session.</p><label>Music level<input type="range" min="0" max="1" step=".01" id="level" value="'+Sd+'"></label><button class="big" id="muteAll"></button>',()=>{Wt||jt.pause(),i?.()});function e(t){on=!1,t!==Qt&&rr(t),Co(),Fr(),Ss()}Je("a",()=>e(0)),Je("b",()=>e(1)),Je("custom",()=>e(2)),Je("load",()=>_e("file").click()),_e("file").onchange=()=>{let t=_e("file").files[0];t&&(kh[2]&&URL.revokeObjectURL(kh[2]),kh[2]=URL.createObjectURL(t),Ao[2]=t.name.slice(0,24),rr(2),e(2))},Je("preview",()=>{jt.paused?e(Qt<0?0:Qt):jt.pause(),Ss()}),Je("off",()=>{rr(-1),Ss()}),_e("level").oninput=t=>jt.volume=Sd=Number(t.target.value),Je("muteAll",()=>{on=!on,Co(),Ss()}),Ss()}Je("music",()=>B0());Je("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Mn("Use your browser\u2019s full-screen shortcut.")}});var Wi=new Nh({show:i=>or(i,()=>Wi.close()),launch:(i,e)=>Cd(i,e,!0),quit:i=>{Po(),i&&Mn(i)},model:()=>Kt,notice:Mn});Je("friends",()=>{Zn.resume(),Zn.stop(),Wi.open()});var bt=null,Ms=null;function Ad(i=!1){if(!(Wt||!Pe||$n||bt)){if(!Sn.quality){Mn("Photo mode requires WebGL 2");return}Do(),Gi=!0,Zn.stop(),jt.pause(),sr=0,i&&Object.assign(Pe.list[0],{s:83,y:Se(0,83),v:0}),bt={angle:i?2.26:1.02,elev:i?.086:.18,dist:7.55*ye(1.45*innerHeight/innerWidth,1,2.1),studio:i},_e("viewport").classList.add("orbit"),_e("hud").hidden=_e("pause").hidden=!0,_e("subject").textContent=Et[Pe.list[Si].model].name,_e("exitPhoto").textContent=i?"Garage":"Resume",_e("photo").hidden=!1}}function Vh(){if(!bt)return;let i=bt.studio;Ms=bt=null,_e("viewport").classList.remove("orbit"),_e("photo").hidden=!0,_e("hud").hidden=_e("pause").hidden=Vi,i?Po():zh()}Je("exitPhoto",Vh);var Ro=_e("viewport");Ro.addEventListener("pointerdown",i=>{bt&&(Ms=[i.clientX,i.clientY],Ro.setPointerCapture(i.pointerId))});Ro.addEventListener("lostpointercapture",()=>Ms=null);Ro.addEventListener("pointermove",i=>{!bt||!Ms||(bt.angle-=(i.clientX-Ms[0])*.008,bt.elev=ye(bt.elev+(i.clientY-Ms[1])*.006,-.54,1.4),Ms=[i.clientX,i.clientY])});Ro.addEventListener("wheel",i=>{bt&&(i.preventDefault(),bt.dist=ye(bt.dist*Math.exp(i.deltaY*(i.deltaMode?.05:.001)),3.35,20))},{passive:!1});Je("shot",()=>{if(!bt)return;let i="Dust-Riot-"+Et[Pe.list[Si].model].name;Sn.draw(Pe,Pe.list[Si],0,ir,{...bt,capture:!0});let e=Ro.querySelector("canvas"),t=e.width+" \xD7 "+e.height;e.toBlob(n=>{if(!n){Mn("Image unavailable");return}let r=document.createElement("a");r.href=URL.createObjectURL(n),r.download=i+".jpg",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4),Mn("Photo \xB7 "+t)},"image/jpeg",.97)});function Po(){Do(),Pe=null,Zn.stop(),jt.pause(),sr=0,Wt=!1,Wi.close(),_e("play").hidden=!0,_e("garage").hidden=!1}function Cd(i,e=0,t=!1,n=null){Do(),document.activeElement?.blur(),Pe=i,Si=e,Wt=t,sr=0,Gi=$n=Es=!1,ir=i.test?2:0,Ba=0;let r=Pe.list[Si];if(r.suspension=t?0:n??za[r.model].fitted,r.shockColor=oi[za[r.model].paint],Pe.startAt=r.s,Vi=_e("hud").hidden=_e("pause").hidden=!1,_e("garage").hidden=!0,_e("play").hidden=!1,!Sn){try{Sn=c0(_e("viewport"))}catch{}Sn||(Sn=p0(_e("viewport")))}!t&&!Pe.test&&!Pe.royale&&(Pe.splits=Wd(Pe.list[Si].model)),Sn.reset(Pe,Si,zi),zi&&!Sn.quality&&Mn("4K unavailable \xB7 Basic graphics active"),Zn.resume(),jt.currentTime=0,Fr(),Oh=performance.now()}function ws(i=!1,e=null){Cd(Ds([{name:"You",model:Kt}],i),0,!1,e)}function Io(){Cd(Ka(Kt))}function Bh(){(Qt===0||Qt===1)&&rr(1-Qt),Pe.royale?Io():ws()}Je("royale",Io);Je("go",()=>ws());Je("test",()=>ws(!0));function zh(){Do(),Gi=!1,sr=0,Oh=performance.now(),Zn.resume(),Fr()}function As(){if(!(!Pe||$n)){if(bt){Vh();return}if(Pe.test){let i=Pe.trial;Po(),i&&Ha();return}Gi=!Wt,Gi&&(Zn.stop(),jt.pause()),or("<h3><em></em>"+(Wt?"Race menu":"Paused")+"</h3>"+(Wt?"<p>The race continues while this menu is open.</p>":"")+'<button class="big primary" id="resume">Resume</button><button class="big" id="mix">Soundtrack</button><button class="big" id="help">Controls</button>'+(Wt||!Sn.quality?"":'<button class="big" id="freeze">Photo mode \xB7 P</button>')+(Wt?"":'<button class="big" id="restart">Restart race</button>')+'<button class="big" id="quit">Leave race</button>',zh),_e("freeze")&&Je("freeze",()=>Ad()),Je("resume",zh),Je("mix",()=>B0(As)),Je("help",()=>Ts(As)),Je("quit",Po),Wt||Je("restart",Bh)}}Je("pause",As);function $b(i){$n=!0,Zn.stop(),jt.pause();let e="dust-riot-survival-time",t=!Pe.royale&&i.done&&i.s>=12e3,n=Pe.splits,r=n?.latest,s="";if(n&&r){let d=Kh(i.model),m=r.delta,v=m===null?"First time":Math.abs(m)<.005?"Matched best":Math.abs(m).toFixed(2)+" s "+(m<0?"faster":"behind");s='<div class="line">'+r.km+" km \xB7 "+Et[i.model].name+"<span>"+v+"</span></div>",d&&(s+='<div class="line">Solo best \xB7 '+Et[i.model].name+"<span>"+Cr(d)+"</span></div>"),n.improved&&(s+='<div class="line">Checkpoints improved<span>'+n.improved+" / 12</span></div>")}let o;if(t)try{o=Math.min(i.done,Number(localStorage.getItem(e))||1/0),localStorage.setItem(e,o)}catch{}let a=ko(Pe.list).indexOf(i)+1;if(Pe.royale&&!Wt){let d=!!i.done&&!i.out&&a===1;Xb(i.model,a,d);let m=Ur.filter(x=>x.wins>0).length,v=d?m===5?"All five crowns secured":"Take a new buggy to victory":i.cut?"Stay out of last place at the next cut":"Keep your armor up and look for green crates";s='<div class="line">Best finish \xB7 '+Et[i.model].name+"<span>#"+Ur[i.model].best+'</span></div><div class="line">Solo crowns<span>'+m+" / 5</span></div><p>"+v+"</p>"}let c=za[i.model],l=c.record(i.s-Pe.startAt);Hi(i.model);let u=En[c.unlocked+1],h=l?En[c.fitted].name+" fitted":u?Md(Math.ceil((u.meters-c.meters)/10)*10)+" km to "+u.name:"All kits unlocked";s+='<div class="line">Suspension<span style="color:#72e6ec">'+h+"</span></div>";let f=Pe.royale?i.out?i.cut?"Missed the cut":"Wrecked":"Royale winner":i.out?"Eliminated":t?a===1?"Victory":"Stage complete":"Last survivor";or("<h3><em></em>"+f+"</h3><h4>Place "+a+" / "+Pe.list.length+"  \xB7  "+Et[i.model].name+'</h4><div class="line">Time <span>'+Cr(i.out||i.done)+'</span></div><div class="line">Distance <span>'+(i.s/1e3).toFixed(2)+' km</span></div><div class="line">Lives left <span>'+i.lives+'</span></div><div class="line">Knockouts <span>'+i.kos+"</span></div>"+s+(o?'<div class="line">Overall best <span>'+Cr(o)+"</span></div>":"")+(Wt?"<p>"+(Wi.session?.host?"When all players finish, start another round in this room. Leaving closes it.":"Stay for a rematch or leave for the garage.")+'</p><button id="match" hidden class="big primary">Rematch</button><div id="ranks"></div>':'<button id="restart" class="big primary">Race again</button><button id="swap" class="big">Try '+Et[(Kt+1)%Et.length].name+"</button>")+'<button class="big" id="quit">Garage</button>',Po),Je("quit",Po),Wt&&Je("match",()=>Wi.replay()),Wt||(Je("restart",Bh),Je("swap",()=>{Hi(Kt+1),Bh()}),_e("restart").focus())}var Td={KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyF:4,ShiftLeft:8,ShiftRight:8,KeyQ:16,KeyE:32,Space:64,KeyA:128,ArrowLeft:128,KeyD:256,ArrowRight:256,KeyR:512};addEventListener("keydown",i=>{if(Ze.pending&&i.code==="Escape"){i.preventDefault(),Ze.pending=null;return}if(an.open&&_e("detail")&&(i.code==="ArrowLeft"||i.code==="ArrowRight")){i.preventDefault(),_e(i.code==="ArrowLeft"?"prev":"next").click();return}if(!(an.open||i.ctrlKey||i.altKey||i.metaKey)){if(!Pe){i.code==="ArrowLeft"||i.code==="ArrowRight"?(Hi(Kt+(i.code==="ArrowLeft"?-1:1)),document.activeElement?.blur()):i.code==="KeyV"&&!i.repeat?Io():i.code==="KeyU"&&!i.repeat?Ha():i.code==="Enter"&&document.activeElement===document.body&&Io();return}if(bt){!i.repeat&&(i.code==="KeyP"||i.code==="Escape")&&Vh();return}if(i.code==="KeyP"&&!i.repeat){Ad();return}Td[i.code]&&(i.preventDefault(),sr|=Td[i.code]),!i.repeat&&(i.code==="Escape"&&As(),i.code==="KeyC"&&(ir=(ir+1)%(Pe?.test?4:2)),i.code==="KeyM"&&(on=!on,Co(),Mn(on?"Muted":"Sound on")),i.code==="KeyB"&&(rr(Qt===0?1:0),Fr(),Vi||Mn(Ao[Qt])),i.code==="KeyH"&&(Vi=!Vi,_e("hud").hidden=_e("pause").hidden=Vi),Pe?.test&&i.code==="KeyR"&&Rd(),Pe?.test&&i.code==="KeyT"&&(Es=!Es))}});addEventListener("keyup",i=>sr&=~(Td[i.code]||0));addEventListener("blur",()=>{sr=0});document.addEventListener("visibilitychange",()=>{!bt&&document.hidden&&Pe&&!Wt&&!Pe.test&&!$n&&!an.open&&As()});function Rd(){let{trial:i,list:e}=Pe;Pe=Ds([{name:"You",model:Kt}],!0),Pe.trial=i,Pe.list[0].suspension=e[0].suspension,Pe.list[0].shockColor=e[0].shockColor,Sn.replay?Sn.replay():Sn.reset(Pe,Si,zi),Ba=0}var Ga=Od({pad:Ze,show:or,close:Cs,play:Io,remap:i=>Ts(i)});Je("checkPad",Ga.open);function z0(){if(Pe)return;let i=globalThis.location?.hash||"";i==="#controller"&&Ga.open();let e=i.match(/^#room=([a-z0-9]{6})$/i);e&&Wi.open("",e[1].toUpperCase())}addEventListener("hashchange",z0);document.body.hasAttribute("data-controller")?Ga.open():z0();function Zb(){let i=Ze.pending;if(Ze.poll(),(Ze.connected||Ze.lost)&&(_e("controls").classList.toggle("paired",!!Ze.g),_e("checkPad").classList.toggle("paired",!!Ze.g),_e("checkPad").title=Ze.g?"Controller check \xB7 "+Ze.g.id:"Controller check",Ze.lost&&Pe&&!Wt&&!Gi&&!$n&&!Pe.test&&!an.open&&As(),an.open||Mn(Ze.g?"Controller ready  \xB7  Start to race":"Controller disconnected  \xB7  Keyboard active"),_e("dead")&&(_e("dead").value=Ze.dead,_e("gain").value=Ze.gain,_e("dz").textContent=Nr(Ze.dead),_e("sg").textContent=Nr(Ze.gain))),Ga.tick()||(O0(),!Ze.g||i||document.hidden))return;let e=Ze.edges;if(bt){(e.back||e.menu||e.pause)&&Vh();return}if(an.open){if(_e("guide")&&wo)return;if(e.back){Cs();return}if(_e("detail")){(e.prev||e.next)&&_e(e.prev?"prev":"next").click(),(e.ok||e.menu)&&_e("take").click();return}if(e.menu&&$n&&Wt&&Wi.canReplay()){Wi.replay();return}if(e.menu&&$n&&_e("restart")){Bh();return}if(e.menu&&_e("resume")){zh();return}if(_e("guide")){(e.tabLeft||e.tabRight)&&_e(e.tabLeft?"driveTab":"surviveTab").click(),(e.up||e.down)&&(an.scrollTop+=e.up?-128:128);return}let t=Array.from(_e("content").querySelectorAll("button")).filter(r=>!r.hidden&&!r.disabled),n=t.indexOf(document.activeElement);if(!t.length)return;e.up||e.down||e.next||e.prev?(n=n<0?0:(n+(e.up||e.prev?-1:1)+t.length)%t.length,t[n].focus()):e.ok&&t[Math.max(0,n)].click();return}if(!Pe){if(e.reset){Ga.open();return}(e.next||e.prev)&&Hi(Kt+(e.prev?-1:1)),e.menu||e.down?Io():e.up?Ha():e.ok?ws():e.cam?Va(Kt):e.fire?ws(!0):e.back&&Ts();return}if(!$n){if(e.pause){As();return}e.cam&&(ir=(ir+1)%(Pe.test?4:2)),e.reset&&Pe.test&&Rd(),e.slow&&Pe.test&&(Es=!Es),e.hud&&(Vi=!Vi,_e("hud").hidden=_e("pause").hidden=Vi),e.mute&&(on=!on,Co(),Mn(on?"Muted":"Sound on")),e.song&&(rr(Qt===0?1:0),Fr(),Mn(Ao[Qt]))}}var U0=0;addEventListener("pointerdown",()=>{Pe&&!Gi&&!$n&&!an.open&&(Zn.resume(),Fr())});function V0(i){if(requestAnimationFrame(V0),Zb(),bt){if(!document.hidden){let s=[bt.angle,bt.elev,bt.dist,innerWidth,innerHeight,devicePixelRatio].join();(bt.key!==s||!bt.next||i>bt.next)&&(Sn.draw(Pe,Pe.list[Si],0,ir,bt),bt.key=s,bt.next=i+300)}return}if(!Pe||Gi||$n&&!Wt)return;let e=ye((i-Oh)*.001,0,.1)*(Es?.35:1);Oh=i;let[t,n]=an.open||document.hidden?[0,null]:Ze.combine(sr);if(Wt)Wi.tick(Pe,t,e,n);else{for(Ba+=e;Ba>=1/120;)ja(Pe,[t],1/120,[n]),Pe.splits?.update(Pe.list[Si].s,Pe.t),Ba-=1/120;Pe.test&&Pe.t>5.8&&Rd()}if(!Pe)return;if($n){i-U0>400&&_e("ranks")&&(U0=i,_e("match").hidden=!Wi.canReplay(),_e("ranks").innerHTML=ko(Pe.list).filter(s=>Pe.royale||!s.bot).map((s,o)=>'<div class="line">'+(Pe.royale?o+1+" \xB7 ":"")+s.name+"<span>"+(s.out?"OUT":s.done?Cr(s.done):(s.s/1e3).toFixed(2)+" km")+"</span></div>").join(""));return}let r=Pe.list[Si];Sn.draw(Pe,r,e,ir),Zn.update(r,Pe,e),Vi||l0(_e("hud"),Sn,Pe,r,Es,ir,Wt,Zn.ctx?Zn.gear:void 0,Ze.g?Ze:null),(r.done||r.out)&&$b(r)}requestAnimationFrame(V0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
