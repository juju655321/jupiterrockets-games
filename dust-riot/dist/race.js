(()=>{var B0=Object.create;var Fh=Object.defineProperty;var z0=Object.getOwnPropertyDescriptor;var V0=Object.getOwnPropertyNames;var G0=Object.getPrototypeOf,H0=Object.prototype.hasOwnProperty;var W0=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},za=(i,e)=>{for(var t in e)Fh(i,t,{get:e[t],enumerable:!0})},X0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of V0(e))!H0.call(i,r)&&r!==t&&Fh(i,r,{get:()=>e[r],enumerable:!(n=z0(e,r))||n.enumerable});return i};var Cd=(i,e,t)=>(t=i!=null?B0(G0(i)):{},X0(e||!i||!i.__esModule?Fh(t,"default",{value:i,enumerable:!0}):t,i));var Kf=W0((CT,Jf)=>{"use strict";var ce={};ce.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ce.localCName=ce.generateIdentifier();ce.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};ce.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};ce.getDescription=function(i){let e=ce.splitSections(i);return e&&e[0]};ce.getMediaSections=function(i){let e=ce.splitSections(i);return e.shift(),e};ce.matchPrefix=function(i,e){return ce.splitLines(i).filter(t=>t.indexOf(e)===0)};ce.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};ce.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};ce.parseIceOptions=function(i){return i.substring(14).split(" ")};ce.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ce.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};ce.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ce.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};ce.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[r,...s]=t[n].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};ce.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(r=>{i.parameters[r]!==void 0?n.push(r+"="+i.parameters[r]):n.push(r)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};ce.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ce.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};ce.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};ce.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ce.getMid=function(i){let e=ce.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};ce.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ce.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:ce.matchPrefix(i+e,"a=fingerprint:").map(ce.parseFingerprint)}};ce.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};ce.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ce.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?ce.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};ce.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ce.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};ce.getCryptoParameters=function(i,e){return ce.matchPrefix(i+e,"a=crypto:").map(ce.parseCryptoLine)};ce.getIceParameters=function(i,e){let t=ce.matchPrefix(i+e,"a=ice-ufrag:")[0],n=ce.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};ce.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};ce.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=ce.splitLines(i)[0].split(" ");e.profile=n[2];for(let s=3;s<n.length;s++){let o=n[s],a=ce.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let c=ce.parseRtpMap(a),l=ce.matchPrefix(i,"a=fmtp:"+o+" ");switch(c.parameters=l.length?ce.parseFmtp(l[0]):{},c.rtcpFeedback=ce.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(ce.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}ce.matchPrefix(i,"a=extmap:").forEach(s=>{e.headerExtensions.push(ce.parseExtmap(s))});let r=ce.matchPrefix(i,"a=rtcp-fb:* ").map(ce.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(o=>{s.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||s.rtcpFeedback.push(o)})}),e};ce.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=ce.writeRtpMap(r),t+=ce.writeFmtp(r),t+=ce.writeRtcpFb(r)});let n=0;return e.codecs.forEach(r=>{r.maxptime>n&&(n=r.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=ce.writeExtmap(r)}),t};ce.parseRtpEncodingParameters=function(i){let e=[],t=ce.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=ce.matchPrefix(i,"a=ssrc:").map(h=>ce.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=s.length>0&&s[0].ssrc,a,c=ce.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:r?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=ce.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};ce.parseRtcpParameters=function(i){let e={},t=ce.matchPrefix(i,"a=ssrc:").map(s=>ce.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=ce.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let r=ce.matchPrefix(i,"a=rtcp-mux");return e.mux=r.length>0,e};ce.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};ce.parseMsid=function(i){let e,t=ce.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=ce.matchPrefix(i,"a=ssrc:").map(r=>ce.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};ce.parseSctpDescription=function(i){let e=ce.parseMLine(i),t=ce.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let r=ce.matchPrefix(i,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let s=ce.matchPrefix(i,"a=sctpmap:");if(s.length>0){let o=s[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};ce.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ce.generateSessionId=function(){return Math.random().toString().substr(2,22)};ce.writeSessionBoilerplate=function(i,e,t){let n,r=e!==void 0?e:2;return i?n=i:n=ce.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ce.getDirection=function(i,e){let t=ce.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?ce.getDirection(e):"sendrecv"};ce.getKind=function(i){return ce.splitLines(i)[0].split(" ")[0].substring(2)};ce.isRejected=function(i){return i.split(" ",2)[1]==="0"};ce.parseMLine=function(i){let t=ce.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ce.parseOLine=function(i){let t=ce.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ce.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=ce.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Jf=="object"&&(Jf.exports=ce)});var Tn=[{name:"Stock",meters:0,absorb:0,loss:0,grip:0},{name:"Sport",meters:3e3,absorb:.25,loss:.1,grip:.04},{name:"Long travel",meters:12e3,absorb:.5,loss:.2,grip:.08}];function Fr(i){return i>=Tn[2].meters?2:i>=Tn[1].meters?1:0}function Rd(i){let e="dr-suspension-v1-"+i,t;try{t=JSON.parse(localStorage.getItem(e))}catch{}let n=Number.isSafeInteger(t?.meters)&&t.meters>=0?t.meters:0,r=Number.isInteger(t?.fitted)&&t.fitted>=0&&t.fitted<=Fr(n)?t.fitted:Fr(n);function s(){try{localStorage.setItem(e,JSON.stringify({meters:n,fitted:r}))}catch{}}return{get meters(){return n},get fitted(){return r},get unlocked(){return Fr(n)},fit(o){return!Tn[o]||!Number.isInteger(o)||o>Fr(n)?!1:(r=o,s(),!0)},record(o){let a=Fr(n);n+=Number.isFinite(o)?Math.max(0,Math.floor(o)):0;let c=Fr(n)>a;return c&&(r=Fr(n)),s(),c}}}var rr=[["left","Steer left","Move the left stick left"],["right","Steer right","Move the left stick right"],["gas","Accelerate","Squeeze the right trigger"],["brake","Brake","Squeeze the left trigger"],["ramL","Ram left","Tap the left bumper"],["ramR","Ram right","Tap the right bumper"],["nitro","Nitro","Press the bottom face button"],["fire","Fire pulse","Press the left face button"],["hand","Handbrake","Press the right face button"],["cam","Camera","Press the top face button"]],kh=class{constructor(){this.armed=new Set,this.active=new Set,this.passed=new Set}sample(e){for(let[t]of rr){let n=t==="left"?-e.steer:t==="right"?e.steer:e[t];n<=.08?(this.active.delete(t)&&this.passed.add(t),this.armed.add(t)):this.armed.has(t)&&n>=.46&&this.active.add(t)}}},on=i=>document.getElementById(i),Es=(i,e)=>{on(i).textContent!==e&&(on(i).textContent=e)};function q0(){let i=[["brake","ramL",53,"L"],["gas","ramR",277,"R"]].map(([t,n,r,s])=>'<g transform="translate('+r+' 2)"><rect id="shape-'+t+'" class="keycap" x="8" width="54" height="26" rx="9"/><text x="35" y="18">'+s+'2</text><rect id="shape-'+n+'" class="keycap" y="30" width="70" height="22" rx="8"/><text x="35" y="46">'+s+"1</text></g>").join(""),e=[["cam",315,80],["fire",284,111],["hand",346,111],["nitro",315,142]].map(([t,n,r])=>'<circle class="keycap" id="shape-'+t+'" cx="'+n+'" cy="'+r+'" r="15"/>').join("");return'<svg id="padArt" aria-hidden="true" viewBox="0 0 400 270"><defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#526473"/><stop offset=".46" stop-color="#2d404d"/><stop offset="1" stop-color="#12232f"/></linearGradient></defs>'+i+'<path d="M96 56H304Q360 47 375 113L394 221Q398 256 366 260Q345 264 333 242L296 188H104L67 242Q55 264 34 260Q2 256 6 221L25 113Q40 47 96 56Z" fill="url(#steel)" stroke="#71899a" stroke-width="2"/><circle cx="85" cy="111" r="48" fill="#0f1d27"/><path fill="#425662" stroke="#8398a6" d="M73 75H97V99H121V123H97V147H73V123H49V99H73Z"/><circle cx="315" cy="111" r="49" fill="#0f1d27"/>'+e+'<rect class="keycap" id="shape-reset" x="157" y="111" width="32" height="12" rx="6"/><rect class="keycap" id="shape-pause" x="211" y="111" width="32" height="12" rx="6"/><text x="173" y="102" style="font-size:10px">SELECT</text><text x="227" y="102" style="font-size:10px">START</text><circle cx="141" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><circle cx="259" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><path id="shape-left" d="m99 175-10 9 10 9z"/><path id="shape-right" d="m183 175 10 9-10 9z"/><circle class="keycap" id="steerStick" cx="141" cy="184" r="24"/><circle class="keycap" cx="259" cy="184" r="24"/></svg>'}function Pd({pad:i,show:e,close:t,play:n,remap:r}){let s,o,a,c=!1,l=()=>{s=new kh,o="",a="",c=!1};function h(){l(),e('<section id="padCheck"><h3><em></em>Controller check</h3><div class="device"><i></i><span id="deviceName">Looking for input</span><select aria-label="Controller" id="devices" hidden></select></div><div class="padColumns"><div>'+q0()+'<div class="pcMeters">'+[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([d,m])=>"<div>"+m+' <b id="pcVal-'+d+'"></b><div class="gauge"><i id="pcBar-'+d+'"></i></div></div>').join("")+'</div><p id="lastInput"></p></div><div id="checklist">'+rr.map(([d,m])=>'<div id="step-'+d+'"><i></i><span>'+m+'</span><b id="binding-'+d+'"></b></div>').join("")+'</div></div><div id="pcCue" role="status"><strong id="pcCount"></strong><span id="nextMove"></span></div><div id="pcButtons"><button id="pcReset">Retest</button><button id="pcEdit">Remap</button><button id="pcGarage">Garage</button><button id="pcGo" class="primary">Battle Royale</button></div></section>'),on("devices").onchange=d=>{i.select(Number(d.target.value)),l()},on("pcReset").onclick=l,on("pcEdit").onclick=()=>r(h),on("pcGarage").onclick=t,on("pcGo").onclick=n,on("pop").scrollTop=0,u()}function u(){let d=i.g,m=i.state,x=d?d.index+" "+d.id:"";o!==x&&(l(),o=x);let v=on("devices"),p=i.devices||[],M=JSON.stringify(p.map(E=>[E.index,E.id]));if(v.dataset.list!==M){v.dataset.list=M,v.replaceChildren(),v.hidden=p.length<2;for(let E of p){let A=document.createElement("option");A.value=E.index,A.textContent="Pad "+(E.index+1),A.selected=E.index===d?.index,v.append(A)}}on("padCheck").classList.toggle("linked",!!d),Es("deviceName",d?d.id+"  \xB7  "+(d.mapping==="standard"?"Standard":"Check layout"):i.unsupported?"Controller access unavailable":"Waiting for controller"),d&&!document.hidden&&s.sample(m);let S=rr.find(([E])=>!s.passed.has(E)),g=s.passed.size,_=rr.find(([E])=>s.active.has(E)&&!s.passed.has(E));for(let[E]of rr){let A=on("step-"+E),T=on("shape-"+E),w=(m[E]||0)>.12;A.classList.toggle("done",s.passed.has(E)),A.classList.toggle("prompt",!!d&&S?.[0]===E),T.classList.toggle("moving",w),T.classList.toggle("target",!!d&&S?.[0]===E),Es("binding-"+E,i.name(E))}for(let E of["reset","pause"])on("shape-"+E).classList.toggle("moving",(m[E]||0)>.5);on("steerStick").setAttribute("cx",141+(m.steer||0)*13);for(let E of["steer","gas","brake"]){let A=m[E]||0,T=on("pcBar-"+E);Es("pcVal-"+E,Math.round(A*100)+"%"),T.style.width=Math.abs(A)*(E==="steer"?50:100)+"%",E==="steer"&&(T.style.left=50+Math.min(A,0)*50+"%")}let b=rr.filter(([E])=>(m[E]||0)>.12).map(([,E])=>E);if(d){let E=Array.from(d.buttons).findIndex(A=>A.pressed||A.value>.25);if(E>=0)a="Button "+E;else if(!b.length){let A=Array.from(d.axes).findIndex(T=>Math.abs(T)>.6);A>=0&&(a="Axis "+A)}}Es("lastInput",d?b.length?b.join("  \xB7  "):a?"Last input  \xB7  "+a:"Inputs centered":"Keep this tab in front."),c=!!d&&!S,on("pcCue").classList.toggle("complete",c),Es("pcCount",g+" / "+rr.length),Es("nextMove",d?c?"Controls verified. Press Start to race.":_?"Release the control to confirm.":s.armed.has(S[0])?i.custom[S[0]]!=null?"Use "+i.name(S[0])+" for "+S[1].toLowerCase()+".":S[2]+".":"Release the controls and center the stick.":i.unsupported?"Open the game directly in a desktop browser.":"Click here and tap a button on your Pro 2.")}function f(){return on("padCheck")?(u(),!document.hidden&&i.g&&(c&&i.edges.menu?n():i.edges.reset&&!rr.some(([d])=>i.edges[d])&&t()),!0):!1}return{open:h,tick:f}}var sr=[["gas","Accelerate","W",7,"R2"],["brake","Brake","S",6,"L2"],["left","Steer left","A","a0-","Stick \u2190"],["right","Steer right","D","a0+","Stick \u2192"],["nitro","Nitro","Shift",0,"Bottom"],["hand","Handbrake","F",1,"Right"],["fire","Fire pulse","Space",2,"Left"],["ramL","Ram left","Q",4,"L1"],["ramR","Ram right","E",5,"R1"],["cam","Camera","C",3,"Top"],["reset","Recover / replay","R",8,"Select"],["pause","Pause / exit test","Esc",9,"Start"],["song","Next track","B",15,"D-pad \u2192"],["mute","Mute","M",14,"D-pad \u2190"],["hud","Toggle HUD","H",12,"D-pad \u2191"],["slow","Slow sand test","T",13,"D-pad \u2193"]],Or=i=>Math.min(1,Math.max(0,i||0)),kr=(i,e)=>Number(i.axes[e])||0,jn=(i,e)=>Or(i.buttons[e]?.value??Number(i.buttons[e]?.pressed)),Id=i=>"dr-pad-3-"+i;function Y0(i,e){return typeof e=="number"?jn(i,e):Or(typeof e=="string"?kr(i,0)*(e==="a0-"?-1:1):(kr(i,e.axis)-e.start)*e.sign/e.span)}var Va=class{constructor(){this.g=null,this.custom={},this.dead=.12,this.gain=1,this.clear()}clear(){this.mask=0,this.analog=null,this.edges={},this.state={},this.lastButtons={},this.pending=null}save(){try{localStorage.setItem(Id(this.g.id),JSON.stringify({custom:this.custom,dead:this.dead,gain:this.gain}))}catch{}}defaults(){this.custom={},this.dead=.12,this.gain=1,this.save(),this.clear()}load(){this.custom={},this.dead=.12,this.gain=1;try{let e=JSON.parse(localStorage.getItem(Id(this.g.id)));e&&typeof e.custom=="object"&&e.custom&&(this.custom=e.custom,this.dead=Or(e.dead),this.gain=e.gain||1)}catch{}}name(e){let t=this.custom[e];return t==null?sr.find(n=>n[0]===e)?.[4]||"":typeof t=="string"?t==="a0-"?"Stick \u2190":"Stick \u2192":typeof t=="number"?"Btn "+t:"Axis "+t.axis+(t.sign<0?"\u2212":"+")}bind(e){this.g&&(this.pending={key:e,axes:Array.from(this.g.axes),buttons:Array.from(this.g.buttons,(t,n)=>jn(this.g,n))})}learn(){let e=this.pending,t=this.g,n;for(let r=0;r<t.buttons.length;r++)if(jn(t,r)>.55&&e.buttons[r]<.2){n=r;break}if(n==null)for(let r=0;r<t.axes.length;r++){let s=kr(t,r),o=e.axes[r]||0,a=Math.sign(s-o);if(Math.abs(s-o)>.6){n={axis:r,start:o,sign:a,span:Math.max(.65,1-a*o)};break}}if(n!=null){let r=sr.find(([s,,,o])=>s!==e.key&&JSON.stringify(this.custom[s]??o)===JSON.stringify(n));r&&(this.custom[r[0]]=this.custom[e.key]??sr.find(s=>s[0]===e.key)[3]),this.custom[e.key]=n,this.pending=null,this.save(),this.suppress=!0}}select(e){let t=this.devices?.find(n=>n.index===e);t&&(this.preferred=t.id,this.slot=e)}poll(e){if(this.edges={},this.connected=this.lost=!1,e===void 0)try{e=globalThis.navigator?.getGamepads?.()}catch{e=null}this.unsupported=!e;let t=Array.from(e||[]).filter(h=>h&&h.connected!==!1);this.devices=t;let n=this.g,r=t.find(h=>h.id===this.preferred&&h.index===this.slot)||t.find(h=>h.id===this.preferred)||t.find(h=>/8bitdo|pro 2/i.test(h.id))||t.find(h=>h.index===n?.index&&h.id===n?.id)||t[0];if(!r){this.lost=!!n,this.g=null,n&&this.clear();return}this.g=r,(!n||r.index!==n.index||r.id!==n.id)&&(this.clear(),this.load(),this.connected=!0,this.suppress=!0),this.pending&&this.learn();let s={},o=this.lastButtons;for(let[h,,,u]of sr)s[h]=Y0(r,this.custom[h]??u);let a=s.right-s.left,c=Or((Math.abs(a)-this.dead)/(1-this.dead));s.steer=Math.sign(a)*Or((c*.63+c*c*.37)*this.gain);for(let h of["gas","brake"])s[h]=Or((s[h]-.04)/.96);this.state=s;let l={...s,ok:jn(r,0),back:jn(r,1),menu:jn(r,9),tabLeft:jn(r,14),tabRight:jn(r,15),prev:+(jn(r,14)>.5||kr(r,0)<-.65),next:+(jn(r,15)>.5||kr(r,0)>.65),up:+(jn(r,12)>.5||kr(r,1)<-.65),down:+(jn(r,13)>.5||kr(r,1)>.65)};if(!this.pending&&!this.suppress)for(let h in l)l[h]>.5&&!(o[h]>.5)&&(this.edges[h]=!0);this.suppress=!1,this.lastButtons=l,this.mask=(s.gas?1:0)|(s.brake?2:0)|(s.hand>.5?4:0)|(s.nitro>.5?8:0)|(s.ramL>.5?16:0)|(s.ramR>.5?32:0)|(s.fire>.5?64:0)|(s.steer<0?128:s.steer>0?256:0)|(this.edges.reset?512:0),this.analog={gas:s.gas,brake:s.brake,steer:s.steer}}combine(e){if(!this.g||this.pending)return[e,null];let t=this.analog;return[e|this.mask,{gas:e&1?1:t.gas,brake:e&2?1:t.brake,steer:e&384?+!!(e&256)-+!!(e&128):t.steer}]}};var Tt=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],It=12e3,Oh=["Red Basin","Knife Ridge","Salt Flats","The Narrows","Star Dunes","Sunset Run"],{sin:qt,cos:Wa,abs:St,atan:Po,exp:qb,max:Ti,min:or}=Math,Se=(i,e,t)=>Ti(e,or(i,t)),Bh=i=>Se(Math.floor(i/2e3),0,5);function ar(i){return i=Se(i,0,1),i*i*(3-2*i)}var dn=i=>ar(or((i-3920)/260,(6110-i)/260)),Ct=i=>9.64+.55*qt(i/131)+.32*qt(i/64)+dn(i)*1.2-.79*ar(or((i-6e3)/250,(8050-i)/240)),zr=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],Ga=new Float32Array(It+1);function Dd(i){if(!i||i===zr.length-1)return 0;let[e,t]=zr[i],[n,r]=zr[i-1],[s,o]=zr[i+1],a=(t-r)/(e-n),c=(o-t)/(s-e);return a*c<=0?0:2*a*c/(a+c)}for(let i=1;i<zr.length;i++){let[e,t]=zr[i-1],[n,r]=zr[i],s=n-e,o=Dd(i-1)*s,a=Dd(i)*s;for(let c=e;c<=n;c++){let l=(c-e)/s;Ga[c]=t+(r-t)*ar(l)+l*(1-l)*(o*(1-l)-a*l)}}function it(i){if(i<=0||i>=It)return 0;let e=Math.floor(i);return Ga[e]+(i-e)*(Ga[e+1]-Ga[e])}var Ln=i=>(it(i+2)-it(i-2))*.25,Qn=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],ws=["tires","wreck","barrel","nitro","repair","shield","fury"],en=[];function Br(i,e,t){en.push({s:i,x:it(i)+e,kind:t})}Br(65,-2.65,"nitro");Br(65,2.65,"shield");for(let i=0;i<Qn.length;i++){let[e]=Qn[i],t=i%2?1:-1,n=Qn[i+1]?.[0]??It,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(Br(e+25,s,ws[i%3]),i%4===2&&Br(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);Br(o,-a,ws[(i+1)%3]),Br(o,a,ws[3+[2,3,1,0,1,3][i%6]])}i+1<Qn.length&&r>270&&Br(n-76,-t*(i%4===1?.25:2.8),ws[3+[0,2,1,3,2,0][i%6]])}en.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var Ha=new Float32Array(It+1);for(let[i,e,t]of Qn)for(let n=-t;n<=t;n++)Ha[i+n]=e*.5*(1+Wa(n*Math.PI/t));function $0(i){let e=Math.floor(i);return(i>0&&i<It?Ha[e]+(i-e)*(Ha[e+1]-Ha[e]):0)+(1-dn(i))*(3.5*qt(i*.011)+1.3*qt(i*.023)+.28*qt(i*.047))+.19*qt(i*.031)}function Ce(i,e){let t=i-it(e),n=St(t),r=1-dn(e),s=ar((n-Ct(e)+1.1)/51),o=$0(e)+r*(t*.019*qt(e*.026)+.067*qt(e*.095+i*.22)+.028*Wa(e*.159-i*.16));return s===0?o:o+s*(13+8*qt(e/48+i/26)+3*qt(i/11+e/17)+6*Wa(e/77-i/25))*(.4+.6*r)}var Z0=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function J0(i,e={},t=!1){let n=t?48:Math.floor(i/2)*7,r=t?0:i%2?2.65:-2.65;return{i,name:e.name||Z0[i],model:e.model??i%5,bot:!e.name,x:r,s:n,y:Ce(r,n),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function As(i=[],e=!1){let t=e?1:Se(i.length,2,10),n=Array.from({length:t},(r,s)=>J0(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n}}var Ld=1e3;function Xa(i=0,e=[],t){typeof e=="number"&&(t=e,e=[]),t??=Math.floor(Math.random()*4294967296);let n=e.length?e.slice(0,10):[{name:"You",model:i}],r=As(Array.from({length:10},(h,u)=>n[u]||{}));Object.assign(r,{royale:!0,seed:t>>>0,nextCut:Ld,lastCut:null});let s=r.seed;function o(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let a=[4,5,6,7,2,3,0,1,8,9],c=r.list.map(h=>h.model);for(let h=9;h>n.length;h--){let u=n.length+Math.floor(o()*(h-n.length+1)),f=c[h];c[h]=c[u],c[u]=f}let l={alive:10};for(let h of r.list){let u=a[h.i];h.s=Math.floor(u/2)*9,h.y=Ce(h.x,h.s),h.lives=1,h.shield=5,h.field=l,h.model=c[h.i],h.line=(u%2?1:-1)*(1.6+o()*3.8),h.pace=43+o()*11,h.phase=o()*Math.PI*2}return r}function Ud(i,e){i.out=Ti(.001,e),i.hp=i.lives=i.v=i.vx=i.vy=i.boost=i.fury=i.nitro=i.shield=0,i.field.alive--}function K0(i){let e=null,t=null;for(let n of i.list)n.out||((!e||n.s>e.s)&&(e=n),(!t||n.s<=t.s)&&(t=n));e!==t&&e.s>=i.nextCut&&(i.lastCut={name:t.name,i:t.i,t:i.t,s:i.nextCut},t.cut=!0,Ud(t,i.t),i.nextCut+=Ld)}function zh(i,e){i.event=e,i.flash=1.3}function Io(i,e,t,n,r=0){if(e.field?.alive===1||e.shield>0||e.reboot>0||e.done||e.out)return;let s=1/Math.sqrt(Tt[e.model].mass);e.hp=Ti(0,e.hp-Math.round(t*s)),e.hit=.46,e.shield=e.field?1.8:.96,r&&zh(e,r),r!==8&&r!==9&&(e.vx+=n*7*s,e.v*=1-(i?.105:.22)*s),e.hp||(i&&i.kos++,e.lives--,e.v*=.38,e.shield=6,e.nitro=0,e.fury=0,e.boost=0,e.lives?e.reboot=2.25:e.field?Ud(e,e.raceTime):(e.out=Ti(.001,e.raceTime),e.v=e.vx=e.vy=0))}function j0(i){for(;i.cursor<en.length&&en[i.cursor].s<=i.s;){let e=en[i.cursor++],t=ws.indexOf(e.kind)+1;if(i.reboot||i.out||St(e.x-i.x)>(t<4?2.03:2.1))continue;let n=i.y-Ce(i.x,i.s);t<=3?n<1.12&&Io(null,i,[0,11,18,15][t],i.x>=e.x?.55:-.55,t):n<1.9&&(zh(i,t),t===4&&(i.charge=100,i.nitro=4),t===5&&(i.hp=or(100,i.hp+50)),t===6&&(i.shield=8),t===7&&(i.fury=8,i.shot=0,i.ram=0))}}function Q0(i,e,t){if(t&48&&i.ram<=0){i.dir=t&16?-1:1,i.ram=i.fury?.72:1.8;for(let n of e)n!==i&&St(n.s-i.s)<5.3&&St(n.y-i.y)<2&&(n.x-i.x)*i.dir>0&&St(n.x-i.x)<6.5&&Io(i,n,i.fury?37:21,i.dir)}if(t&64&&i.shot<=0){let n=70,r=null;for(let s of e){let o=s.s-i.s;o>0&&o<n&&St(s.x-i.x-o*Math.tan(i.yaw))<3+o*.19&&!s.done&&!s.out&&!s.reboot&&(n=o,r=s)}i.shot=i.fury?.66:2.35,i.beam=n,i.dx=r?r.x-i.x:n*Math.tan(i.yaw),i.dy=r?r.y-i.y-.7:n*qt(i.pitch),r&&Io(i,r,i.fury?23:12,Math.sign(i.dx)*.42)}}function eg(i,e){let t=St(Ln(i.s+48)-Ln(i.s+8));if(e.royale){let a=e.front-i.s,c=Se((10-i.field.alive)/8,0,1),l=i.pace+c*3.4+2.7*qt(i.phase+e.t*.47)+Se(a*.101,-8,13)-8*t,h=i.v<l?1:0;if(a>25&&i.charge>(i.boost?1:16)&&t<.32&&i.v<l+5&&(h|=9),e.t>13&&qt(i.phase+e.t*.429)>.97-c*.09)for(let u of e.list)i===u||u.out||u.done||u.shield||(St(u.s-i.s)<4&&St(u.x-i.x)<6?h|=u.x<i.x?16:32:u.s>i.s&&u.s-i.s<39&&St(u.x-i.x-(u.s-i.s)*Math.tan(i.yaw))<3&&(h|=64));return h}let n=e.list.find(a=>!a.bot&&!a.out&&!a.done),r=n?n.s-i.s:0,s=55+2.8*qt(i.i*29+e.t*.55)+Se(r*.23,-16,17)-11*t,o=(i.v<s?1:0)|(r>16&&i.charge>(i.boost?1:18)&&t<.29?8:0);if(e.t>8&&qt(i.i*6.8+e.t*.73)>.9)for(let a of e.list)i===a||a.out||a.done||(St(a.s-i.s)<4&&St(a.x-i.x)<6?o|=a.x<i.x?16:32:a.s>i.s&&a.s-i.s<34&&St(a.x-i.x-(a.s-i.s)*Math.tan(i.yaw))<2.8&&(o|=64));return o}function tg(i,e){let t=Se(i.v*1.6,46,102);for(let n=i.cursor;n<en.length;n++){let r=en[n],s=r.s-i.s;if(r.s===65&&r.x<0)continue;if(s>t)break;let o=r.x-it(r.s),a=o;if(ws.indexOf(r.kind)<3){if(i.shield>s/Ti(1,i.v)||St(e-o)>2.3||i.v>43&&Qn.some(c=>r.s===c[0]+25))continue;a=o<0?2.8:-2.8}else{if(r.kind==="repair"&&i.hp>86)continue;if(i.field&&St(e-o)>3.8&&r.kind!=="repair")continue}return e+(a-e)*ar((t-s)/(t*.6))}return e}function ng(i,e){i.x=it(e),i.v*=.47,i.y=Ce(i.x,e),i.vy=0,i.yaw=Po(Ln(e)),i.vx=qt(i.yaw)*i.v,i.steer=0,i.reset=3,i.air=0}function qa(i,e,t,n=[]){if(i.t+=t,i.t<0)return;let r=i.list;if(i.royale){i.front=0;for(let s of r)!s.bot&&!s.out&&(i.front=Ti(i.front,s.s));if(!i.front)for(let s of r)s.out||(i.front=Ti(i.front,s.s))}for(let s of r)s.raceTime=i.t;for(let s of r){if(s.done||s.out)continue;let o=i.test?1:s.bot?eg(s,i):e[s.i]||0,a=Tt[s.model],c=s.s,l=Tn[s.suspension]||Tn[0];for(let B of["hit","land","ram","shot","shield","reset","fury","nitro","flash"])s[B]=Ti(0,s[B]-t);s.reboot>0&&(o=0,s.reboot=Ti(0,s.reboot-t),s.reboot||(s.hp=100)),(o&512&&!s.reset||St(s.x-it(c))>27)&&ng(s,c);let h=s.x-it(c),u=Ct(c),f=ar((St(h)-u+.8)/6),d=!i.test&&!s.bot&&!s.reboot?n[s.i]:null,m=d?Se(d.gas||0,0,1):+!!(o&1),x=d?Se(d.brake||0,0,1):+!!(o&2),v=o&4,p=s.nitro>0||o&8&&s.charge>.35&&m>0;s.boost=p?1:0;let M=(i.royale?i.front:r[0].s)-c,S=s.bot?5+(i.royale?12:24)*ar((M-18)/58):5;s.charge=Se(s.charge+t*(s.nitro>0?0:p?-29:o&8?0:S),0,100),o&112&&Q0(s,r,o);let g=Ce(s.x,c),_=s.y-g<.045&&s.air<.065,b=a.grip*(v?.46:1)*(_?1:.075)*(1-(.27-l.grip)*f),E=d?Se(d.steer||0,-1,1):+!!(o&256)-+!!(o&128),A=Se(s.v/10,0,1)*(1.22-.0065*s.v)*(v?1.42:1)*(1-.22*f);if(s.bot||i.test){let B=Se(s.v*.74,12,50),W=i.test?0:i.royale?s.line+qt(c/44+s.phase)*.64:(2.8*(s.i%2?1:-1)+qt(s.s/44+s.i)*.47)*(1-.87*ar((St(r[0].s-c)-8)/20)),X=Po((it(c+B)+(i.test?0:tg(s,W))-s.x)/B);E=Se((X-s.yaw)*5,-1,1)}s.steer+=(E-s.steer)*t*(E?9:13),s.yaw=Se(s.yaw+s.steer*t*A*(_?1:.38),-.94,.94);let T=(Ce(s.x,c+1)-Ce(s.x,c-1))*.5,w=m*a.acc+(p?15+4*(1-Se(s.v/45,0,1)):0)-x*29-(v?8:0)-T*9.81;s.v=Se(s.v+t*((_?w:0)-a.acc*(s.v/a.top)**2-(m?0:1.6)-f*s.v*.84*(1-l.loss)-St(s.steer)*s.v*.05),0,78),s.vx+=(s.v*qt(s.yaw)-s.vx)*or(1,t*b);let D=s.v*Wa(s.yaw);s.x+=t*s.vx,s.s+=t*D;let R=Ce(s.x,s.s);if(s.vy-=t*9.81,s.y+=s.vy*t,s.y<=R){if(s.air>.14){let B=St(s.vy-(R-g)/t);s.land=Se(B*.052,.08,.56),!i.test&&B>11.8&&Io(null,s,or(12,4+(B-11.8)*1.8)*(1-l.absorb),0,8),!i.test&&s.air>=.48&&s.v>18&&B<=11.8&&s.charge<99&&St(s.x-it(s.s))<Ct(s.s)&&St(s.yaw-Po(Ln(s.s)))<.31&&!s.hit&&(s.charge=or(100,s.charge+12),zh(s,10))}s.vy=(R-g)/t,s.y=R,s.air=0}else s.air+=t;let U=Po((Ce(s.x,s.s+1.5)-Ce(s.x,s.s-1.5))/3);s.pitch+=((s.air>.065?Po(s.vy/Ti(D,1))*.85:U)-s.pitch)*t*10,s.roll+=((Ce(s.x+1,s.s)-Ce(s.x-1,s.s))*.5+s.steer*.095-s.roll)*t*8,i.test||j0(s),!s.out&&s.s>=It&&(s.done=i.t,s.s=It,s.v=0)}for(let s of r)for(let o of r)if(s.i<o.i&&!s.done&&!s.out&&!o.done&&!o.out&&St(s.s-o.s)<4&&St(s.x-o.x)<2.42&&St(s.y-o.y)<1.65){let a=o.x-s.x,c=o.s-s.s,l=Math.sign(a)||1,h=St(c)<2.92?(s.vx-o.vx)*l:(s.v-o.v)*Math.sign(c);if(h>12)for(let u of[s,o])Io(null,u,or(10,h*.35),0,9);if(i.royale&&(s.out||o.out))continue;if(St(c)<2.92){let u=(2.42-St(a))*.52*l;s.x-=u,o.x+=u,(o.vx-s.vx)*l<0&&(s.vx-=l*2,o.vx+=l*2)}else{let u=c>0?o:s,f=c>0?s:o;if(f.v>u.v){let d=(f.v-u.v)*.58;f.v-=d,u.v+=d*.8}f.s-=t*2,f.vx+=(f.x>u.x?1:-1)*t*18}}if(i.royale&&K0(i),!i.test&&r.length>1){let s=null,o=0;for(let a of r)a.out||(s=a,o++);o===1&&!s.done&&(s.done=i.t,s.v=0)}}var Do=i=>i.slice().sort((e,t)=>e.out||t.out?e.out&&t.out?t.out-e.out:e.out?1:-1:e.done||t.done?e.done&&t.done?e.done-t.done:e.done?-1:1:t.s-e.s);var Gh=It/1e3,Vh=new Map;function Nd(i){let e="dr-solo-km-v1-"+i;if(Vh.has(e))return Vh.get(e);let t;try{t=JSON.parse(localStorage.getItem(e))}catch{}let n=Array.from({length:Gh},(s,o)=>Number.isFinite(t?.[o])&&t[o]>0?t[o]:null),r={key:e,best:n};return Vh.set(e,r),r}var Hh=i=>Nd(i).best[Gh-1];function Fd(i){let{key:e,best:t}=Nd(i),n=0,r=null,s=0;return{get improved(){return s},get latest(){return r},update(o,a){for(;n<Gh&&o>=(n+1)*1e3&&a>0;){let c=t[n],l=!c||a<c;if(l){c&&s++,t[n]=a;try{localStorage.setItem(e,JSON.stringify(t))}catch{}}r={km:++n,at:a,delta:c?a-c:null,record:l}}}}}var up=0,Au=1,fp=2;var ca=1,dp=2,Pi=3,fi=0,fn=1,Gt=2,Zi=0,qr=1,br=2,Cu=3,Ru=4,pp=5,gr=100,mp=101,gp=102,xp=103,vp=104,_p=200,yp=201,bp=202,Sp=203,_c=204,yc=205,Mp=206,Tp=207,Ep=208,wp=209,Ap=210,Cp=211,Rp=212,Pp=213,Ip=214,Kc=0,jc=1,Qc=2,Yr=3,el=4,tl=5,nl=6,il=7,rl=0,Dp=1,Lp=2,Ji=0,Up=1,Np=2,Fp=3,kp=4,Op=5,Bp=6,zp=7;var Pu=300,rs=301,ss=302,eo=303,sl=304,la=306,di=1e3,mr=1001,wi=1002,Nn=1003,Vp=1004;var ha=1005;var nn=1006,ol=1007;var wn=1008;var xi=1009,Iu=1010,Du=1011,to=1012,al=1013,Ii=1014,vi=1015,no=1016,cl=1017,ll=1018,io=1020,Lu=35902,Uu=35899,Nu=1021,Fu=1022,An=1023,Hs=1026,ro=1027,hl=1028,ul=1029,ku=1030,fl=1031;var dl=1033,ua=33776,fa=33777,da=33778,pa=33779,pl=35840,ml=35841,gl=35842,xl=35843,vl=36196,_l=37492,yl=37496,bl=37808,Sl=37809,Ml=37810,Tl=37811,El=37812,wl=37813,Al=37814,Cl=37815,Rl=37816,Pl=37817,Il=37818,Dl=37819,Ll=37820,Ul=37821,Nl=36492,Fl=36494,kl=36495,Ol=36283,Bl=36284,zl=36285,Vl=36286;var Ho=2300,bc=2301,xc=2302,vu=2400,_u=2401,yu=2402;var Gp=3200,Hp=3201;var Gl=0,Wp=1,_i="",Dt="srgb",$r="srgb-linear",Wo="linear",vt="srgb";var Xr=7680;var bu=519,Xp=512,qp=513,Yp=514,Ou=515,$p=516,Zp=517,Jp=518,Kp=519,Su=35044,ri=35048;var Bu="300 es",hi=2e3,Xo=2001;var $i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wh=Math.PI/180,Sc=180/Math.PI;function ma(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function ig(i,e){return(i%e+e)%e}function Xh(i,e,t){return(1-t)*i+t*e}function Lo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ne=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let v=1-a,p=c*f+l*d+h*m+u*x,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let _=Math.sqrt(S),b=Math.atan2(_,p*M);v=Math.sin(v*b)/_,a=Math.sin(a*b)/_}let g=a*M;if(c=c*v+f*g,l=l*v+d*g,h=h*v+m*g,u=u*v+x*g,v===1-a){let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qh.copy(this).projectOnVector(e),this.sub(qh)}reflect(e){return this.sub(qh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qh=new F,kd=new En,et=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=r[0],v=r[3],p=r[6],M=r[1],S=r[4],g=r[7],_=r[2],b=r[5],E=r[8];return s[0]=o*x+a*M+c*_,s[3]=o*v+a*S+c*b,s[6]=o*p+a*g+c*E,s[1]=l*x+h*M+u*_,s[4]=l*v+h*S+u*b,s[7]=l*p+h*g+u*E,s[2]=f*x+d*M+m*_,s[5]=f*v+d*S+m*b,s[8]=f*p+d*g+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,m=t*u+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(r*l-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yh.makeScale(e,t)),this}rotate(e){return this.premultiply(Yh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yh=new et;function zu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jp(){let i=Ws("canvas");return i.style.display="block",i}var Od={};function Xs(i){i in Od||(Od[i]=!0,console.warn(i))}function Qp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Bd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rg(){let i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=Gs(r.r),r.g=Gs(r.g),r.b=Gs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_i?Wo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:e,whitePoint:n,transfer:Wo,toXYZ:Bd,fromXYZ:zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Bd,fromXYZ:zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var ht=rg();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,Mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cs===void 0&&(Cs=Ws("canvas")),Cs.width=e.width,Cs.height=e.height;let r=Cs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sg=0,qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push($h(r[o].image)):s.push($h(r[o]))}else s=$h(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function $h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var og=0,Zh=new F,xn=class i extends $i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mr,r=mr,s=nn,o=wn,a=An,c=xi,l=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=ma(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case mr:e.x=e.x<0?0:1;break;case wi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case mr:e.y=e.y<0?0:1;break;case wi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Pu;xn.DEFAULT_ANISOTROPY=1;var Ft=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],v=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+v)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,g=(d+1)/2,_=(p+1)/2,b=(h+f)/4,E=(u+x)/4,A=(m+v)/4;return S>g&&S>_?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=b/n,s=E/n):g>_?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=b/r,s=A/r):_<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),n=E/s,r=A/s),this.set(n,r,s,t),this}let M=Math.sqrt((v-m)*(v-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(v-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new xn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Tc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qo=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ec=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(s,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Uo),$a.subVectors(this.max,Uo),Rs.subVectors(e.a,Uo),Ps.subVectors(e.b,Uo),Is.subVectors(e.c,Uo),cr.subVectors(Ps,Rs),lr.subVectors(Is,Ps),Vr.subVectors(Rs,Is);let t=[0,-cr.z,cr.y,0,-lr.z,lr.y,0,-Vr.z,Vr.y,cr.z,0,-cr.x,lr.z,0,-lr.x,Vr.z,0,-Vr.x,-cr.y,cr.x,0,-lr.y,lr.x,0,-Vr.y,Vr.x,0];return!Jh(t,Rs,Ps,Is,$a)||(t=[1,0,0,0,1,0,0,0,1],!Jh(t,Rs,Ps,Is,$a))?!1:(Za.crossVectors(cr,lr),t=[Za.x,Za.y,Za.z],Jh(t,Rs,Ps,Is,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new F,new F,new F,new F,new F,new F,new F,new F],ai=new F,Ya=new Ai,Rs=new F,Ps=new F,Is=new F,cr=new F,lr=new F,Vr=new F,Uo=new F,$a=new F,Za=new F,Gr=new F;function Jh(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Gr.fromArray(i,s);let a=r.x*Math.abs(Gr.x)+r.y*Math.abs(Gr.y)+r.z*Math.abs(Gr.z),c=e.dot(Gr),l=t.dot(Gr),h=n.dot(Gr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ag=new Ai,No=new F,Kh=new F,Ci=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ag.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(No,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Kh)),this.expandByPoint(No.copy(e.center).sub(Kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hi=new F,jh=new F,Ja=new F,hr=new F,Qh=new F,Ka=new F,eu=new F,Ys=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){jh.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),hr.copy(this.origin).sub(jh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ja),a=hr.dot(this.direction),c=-hr.dot(Ja),l=hr.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(jh).addScaledVector(Ja,f),d}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),r=Hi.dot(Hi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,r,s){Qh.subVectors(t,e),Ka.subVectors(n,e),eu.crossVectors(Qh,Ka);let o=this.direction.dot(eu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hr.subVectors(this.origin,e);let c=a*this.direction.dot(Ka.crossVectors(hr,Ka));if(c<0)return null;let l=a*this.direction.dot(Qh.cross(hr));if(l<0||c+l>o)return null;let h=-a*hr.dot(eu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class i{constructor(e,t,n,r,s,o,a,c,l,h,u,f,d,m,x,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,f,d,m,x,v)}set(e,t,n,r,s,o,a,c,l,h,u,f,d,m,x,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ds.setFromMatrixColumn(e,0).length(),s=1/Ds.setFromMatrixColumn(e,1).length(),o=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cg,e,lg)}lookAt(e,t,n){let r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ur.crossVectors(n,Vn),ur.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ur.crossVectors(n,Vn)),ur.normalize(),ja.crossVectors(Vn,ur),r[0]=ur.x,r[4]=ja.x,r[8]=Vn.x,r[1]=ur.y,r[5]=ja.y,r[9]=Vn.y,r[2]=ur.z,r[6]=ja.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],v=n[10],p=n[14],M=n[3],S=n[7],g=n[11],_=n[15],b=r[0],E=r[4],A=r[8],T=r[12],w=r[1],D=r[5],R=r[9],U=r[13],B=r[2],W=r[6],X=r[10],ee=r[14],z=r[3],ie=r[7],he=r[11],se=r[15];return s[0]=o*b+a*w+c*B+l*z,s[4]=o*E+a*D+c*W+l*ie,s[8]=o*A+a*R+c*X+l*he,s[12]=o*T+a*U+c*ee+l*se,s[1]=h*b+u*w+f*B+d*z,s[5]=h*E+u*D+f*W+d*ie,s[9]=h*A+u*R+f*X+d*he,s[13]=h*T+u*U+f*ee+d*se,s[2]=m*b+x*w+v*B+p*z,s[6]=m*E+x*D+v*W+p*ie,s[10]=m*A+x*R+v*X+p*he,s[14]=m*T+x*U+v*ee+p*se,s[3]=M*b+S*w+g*B+_*z,s[7]=M*E+S*D+g*W+_*ie,s[11]=M*A+S*R+g*X+_*he,s[15]=M*T+S*U+g*ee+_*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],v=e[11],p=e[15];return m*(+s*c*u-r*l*u-s*a*f+n*l*f+r*a*d-n*c*d)+x*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+v*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-r*a*h-t*c*u+t*a*f+r*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],v=e[14],p=e[15],M=u*v*l-x*f*l+x*c*d-a*v*d-u*c*p+a*f*p,S=m*f*l-h*v*l-m*c*d+o*v*d+h*c*p-o*f*p,g=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,_=m*u*c-h*x*c-m*a*f+o*x*f+h*a*v-o*u*v,b=t*M+n*S+r*g+s*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=M*E,e[1]=(x*f*s-u*v*s-x*r*d+n*v*d+u*r*p-n*f*p)*E,e[2]=(a*v*s-x*c*s+x*r*l-n*v*l-a*r*p+n*c*p)*E,e[3]=(u*c*s-a*f*s-u*r*l+n*f*l+a*r*d-n*c*d)*E,e[4]=S*E,e[5]=(h*v*s-m*f*s+m*r*d-t*v*d-h*r*p+t*f*p)*E,e[6]=(m*c*s-o*v*s-m*r*l+t*v*l+o*r*p-t*c*p)*E,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*E,e[8]=g*E,e[9]=(m*u*s-h*x*s-m*n*d+t*x*d+h*n*p-t*u*p)*E,e[10]=(o*x*s-m*a*s+m*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=_*E,e[13]=(h*x*r-m*u*r+m*n*f-t*x*f-h*n*v+t*u*v)*E,e[14]=(m*a*r-o*x*r-m*n*c+t*x*c+o*n*v-t*a*v)*E,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,m=s*u,x=o*h,v=o*u,p=a*u,M=c*l,S=c*h,g=c*u,_=n.x,b=n.y,E=n.z;return r[0]=(1-(x+p))*_,r[1]=(d+g)*_,r[2]=(m-S)*_,r[3]=0,r[4]=(d-g)*b,r[5]=(1-(f+p))*b,r[6]=(v+M)*b,r[7]=0,r[8]=(m+S)*E,r[9]=(v-M)*E,r[10]=(1-(f+x))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ds.set(r[0],r[1],r[2]).length(),o=Ds.set(r[4],r[5],r[6]).length(),a=Ds.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ci.copy(this);let l=1/s,h=1/o,u=1/a;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=hi,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),m,x;if(c)m=s/(o-s),x=o*s/(o-s);else if(a===hi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Xo)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=hi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),m,x;if(c)m=1/(o-s),x=o/(o-s);else if(a===hi)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===Xo)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ds=new F,ci=new gt,cg=new F(0,0,0),lg=new F(1,1,1),ur=new F,ja=new F,Vn=new F,Vd=new gt,Gd=new En,an=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hg=0,Hd=new F,Ls=new En,Wi=new gt,Qa=new F,Fo=new F,ug=new F,fg=new En,Wd=new F(1,0,0),Xd=new F(0,1,0),qd=new F(0,0,1),Yd={type:"added"},dg={type:"removed"},Us={type:"childadded",child:null},tu={type:"childremoved",child:null},Vt=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new an,n=new En,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new et}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(Wd,e)}rotateY(e){return this.rotateOnAxis(Xd,e)}rotateZ(e){return this.rotateOnAxis(qd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wd,e)}translateY(e){return this.translateOnAxis(Xd,e)}translateZ(e){return this.translateOnAxis(qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Fo,Qa,this.up):Wi.lookAt(Qa,Fo,this.up),this.quaternion.setFromRotationMatrix(Wi),r&&(Wi.extractRotation(r.matrixWorld),Ls.setFromRotationMatrix(Wi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yd),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dg),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yd),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Vt.DEFAULT_UP=new F(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new F,Xi=new F,nu=new F,qi=new F,Ns=new F,Fs=new F,$d=new F,iu=new F,ru=new F,su=new F,ou=new Ft,au=new Ft,cu=new Ft,pr=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),li.subVectors(e,t),r.cross(li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){li.subVectors(r,t),Xi.subVectors(n,t),nu.subVectors(e,t);let o=li.dot(li),a=li.dot(Xi),c=li.dot(nu),l=Xi.dot(Xi),h=Xi.dot(nu),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,qi.x),c.addScaledVector(o,qi.y),c.addScaledVector(a,qi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return ou.setScalar(0),au.setScalar(0),cu.setScalar(0),ou.fromBufferAttribute(e,t),au.fromBufferAttribute(e,n),cu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ou,s.x),o.addScaledVector(au,s.y),o.addScaledVector(cu,s.z),o}static isFrontFacing(e,t,n,r){return li.subVectors(n,t),Xi.subVectors(e,t),li.cross(Xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),li.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ns.subVectors(r,n),Fs.subVectors(s,n),iu.subVectors(e,n);let c=Ns.dot(iu),l=Fs.dot(iu);if(c<=0&&l<=0)return t.copy(n);ru.subVectors(e,r);let h=Ns.dot(ru),u=Fs.dot(ru);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ns,o);su.subVectors(e,s);let d=Ns.dot(su),m=Fs.dot(su);if(m>=0&&d<=m)return t.copy(s);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Fs,a);let v=h*m-d*u;if(v<=0&&u-h>=0&&d-m>=0)return $d.subVectors(s,r),a=(u-h)/(u-h+(d-m)),t.copy(r).addScaledVector($d,a);let p=1/(v+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},ec={h:0,s:0,l:0};function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=ig(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=lu(o,s,e+1/3),this.g=lu(o,s,e),this.b=lu(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Dt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=em[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return ht.workingToColorSpace(mn.copy(this),e),Math.round(rt(mn.r*255,0,255))*65536+Math.round(rt(mn.g*255,0,255))*256+Math.round(rt(mn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(mn.copy(this),t);let n=mn.r,r=mn.g,s=mn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Dt){ht.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,r=mn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+t,fr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fr),e.getHSL(ec);let n=Xh(fr.h,ec.h,t),r=Xh(fr.s,ec.s,t),s=Xh(fr.l,ec.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ye;Ye.NAMES=em;var pg=0,pi=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=qr,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=yc,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_c&&(n.blendSrc=this.blendSrc),this.blendDst!==yc&&(n.blendDst=this.blendDst),this.blendEquation!==gr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cn=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new F,tc=new Ne,mg=0,at=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tc.fromBufferAttribute(this,t),tc.applyMatrix3(e),this.setXY(t,tc.x,tc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Lo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Un(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array),r=Un(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array),r=Un(r,this.array),s=Un(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Su&&(e.usage=this.usage),e}};var $o=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zo=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},gg=0,ei=new gt,hu=new Vt,ks=new F,Gn=new Ai,ko=new Ai,tn=new F,xt=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zu(e)?Zo:$o)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ko.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Gn.min,ko.min),Gn.expandByPoint(tn),tn.addVectors(Gn.max,ko.max),Gn.expandByPoint(tn)):(Gn.expandByPoint(ko.min),Gn.expandByPoint(ko.max))}Gn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(tn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(ks.fromBufferAttribute(e,l),tn.add(ks)),r=Math.max(r,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new F,c[A]=new F;let l=new F,h=new F,u=new F,f=new Ne,d=new Ne,m=new Ne,x=new F,v=new F;function p(A,T,w){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,w),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,T),m.fromBufferAttribute(s,w),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(D),v.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),a[A].add(x),a[T].add(x),a[w].add(x),c[A].add(v),c[T].add(v),c[w].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,T=M.length;A<T;++A){let w=M[A],D=w.start,R=w.count;for(let U=D,B=D+R;U<B;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new F,g=new F,_=new F,b=new F;function E(A){_.fromBufferAttribute(r,A),b.copy(_);let T=a[A];S.copy(T),S.sub(_.multiplyScalar(_.dot(T))).normalize(),g.crossVectors(b,T);let D=g.dot(c[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,D)}for(let A=0,T=M.length;A<T;++A){let w=M[A],D=w.start,R=w.count;for(let U=D,B=D+R;U<B;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,v=c.length;x<v;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new at(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zd=new gt,Hr=new Ys,nc=new Ci,Jd=new F,ic=new F,rc=new F,sc=new F,uu=new F,oc=new F,Kd=new F,ac=new F,ft=class extends Vt{constructor(e=new xt,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){oc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(uu.fromBufferAttribute(u,e),o?oc.addScaledVector(uu,h):oc.addScaledVector(uu.sub(t),h))}t.add(oc)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(s),Hr.copy(e.ray).recast(e.near),!(nc.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(nc,Jd)===null||Hr.origin.distanceToSquared(Jd)>(e.far-e.near)**2))&&(Zd.copy(s).invert(),Hr.copy(e.ray).applyMatrix4(Zd),!(n.boundingBox!==null&&Hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let v=f[m],p=o[v.materialIndex],M=Math.max(v.start,d.start),S=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let g=M,_=S;g<_;g+=3){let b=a.getX(g),E=a.getX(g+1),A=a.getX(g+2);r=cc(this,p,e,n,l,h,u,b,E,A),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let v=m,p=x;v<p;v+=3){let M=a.getX(v),S=a.getX(v+1),g=a.getX(v+2);r=cc(this,o,e,n,l,h,u,M,S,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let v=f[m],p=o[v.materialIndex],M=Math.max(v.start,d.start),S=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let g=M,_=S;g<_;g+=3){let b=g,E=g+1,A=g+2;r=cc(this,p,e,n,l,h,u,b,E,A),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let v=m,p=x;v<p;v+=3){let M=v,S=v+1,g=v+2;r=cc(this,o,e,n,l,h,u,M,S,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function xg(i,e,t,n,r,s,o,a){let c;if(e.side===fn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===fi,a),c===null)return null;ac.copy(a),ac.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ac);return l<t.near||l>t.far?null:{distance:l,point:ac.clone(),object:i}}function cc(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,ic),i.getVertexPosition(c,rc),i.getVertexPosition(l,sc);let h=xg(i,e,t,n,ic,rc,sc,Kd);if(h){let u=new F;pr.getBarycoord(Kd,ic,rc,sc,u),r&&(h.uv=pr.getInterpolatedAttribute(r,a,c,l,u,new Ne)),s&&(h.uv1=pr.getInterpolatedAttribute(s,a,c,l,u,new Ne)),o&&(h.normal=pr.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new F,materialIndex:0};pr.getNormal(ic,rc,sc,f.normal),h.face=f,h.barycoord=u}return h}var Ri=class i extends xt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function m(x,v,p,M,S,g,_,b,E,A,T){let w=g/E,D=_/A,R=g/2,U=_/2,B=b/2,W=E+1,X=A+1,ee=0,z=0,ie=new F;for(let he=0;he<X;he++){let se=he*D-U;for(let De=0;De<W;De++){let Ge=De*w-R;ie[x]=Ge*M,ie[v]=se*S,ie[p]=B,l.push(ie.x,ie.y,ie.z),ie[x]=0,ie[v]=0,ie[p]=b>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(De/E),u.push(1-he/A),ee+=1}}for(let he=0;he<A;he++)for(let se=0;se<E;se++){let De=f+se+W*he,Ge=f+se+W*(he+1),He=f+(se+1)+W*(he+1),Me=f+(se+1)+W*he;c.push(De,Ge,Me),c.push(Ge,He,Me),z+=6}a.addGroup(d,z,T),d+=z,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=os(i[t]);for(let r in n)e[r]=n[r]}return e}function vg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var tm={clone:os,merge:vn},_g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jo=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},dr=new F,jd=new Ne,Qd=new Ne,gn=class extends Jo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(Wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dr.x,dr.y).multiplyScalar(-e/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dr.x,dr.y).multiplyScalar(-e/dr.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Qd),t.subVectors(Qd,jd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wh*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,Bs=1,wc=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gn(Os,Bs,e,t);r.layers=this.layers,this.add(r);let s=new gn(Os,Bs,e,t);s.layers=this.layers,this.add(s);let o=new gn(Os,Bs,e,t);o.layers=this.layers,this.add(o);let a=new gn(Os,Bs,e,t);a.layers=this.layers,this.add(a);let c=new gn(Os,Bs,e,t);c.layers=this.layers,this.add(c);let l=new gn(Os,Bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ko=class extends xn{constructor(e=[],t=rs,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ac=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ko(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ri(5,5,5),s=new Lt({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Zi});s.uniforms.tEquirect.value=t;let o=new ft(r,s),a=t.minFilter;return t.minFilter===wn&&(t.minFilter=nn),new wc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ui=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bg={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let v=t.getJointPose(x,n),p=this._getHandJoint(l,x);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zs=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var mi=class extends xn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Nn,h=Nn,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class extends at{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zs=new gt,ep=new gt,lc=[],tp=new Ai,Sg=new gt,Oo=new ft,Bo=new Ci,xr=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),tp.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(tp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Bo.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(n),e.ray.intersectsSphere(Bo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,zs),ep.multiplyMatrices(n,zs),Oo.matrixWorld=ep,Oo.raycast(e,lc);for(let o=0,a=lc.length;o<a;o++){let c=lc[o];c.instanceId=s,c.object=this,t.push(c)}lc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(r*this.count),r,this.count,hl,vi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fu=new F,Mg=new F,Tg=new et,Ei=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fu.subVectors(n,t).cross(Mg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tg.getNormalMatrix(e),r=this.coplanarPoint(fu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wr=new Ci,Eg=new Ne(.5,.5),hc=new F,Js=class{constructor(e=new Ei,t=new Ei,n=new Ei,r=new Ei,s=new Ei,o=new Ei){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],x=s[9],v=s[10],p=s[11],M=s[12],S=s[13],g=s[14],_=s[15];if(r[0].setComponents(l-o,d-h,p-m,_-M).normalize(),r[1].setComponents(l+o,d+h,p+m,_+M).normalize(),r[2].setComponents(l+a,d+u,p+x,_+S).normalize(),r[3].setComponents(l-a,d-u,p-x,_-S).normalize(),n)r[4].setComponents(c,f,v,g).normalize(),r[5].setComponents(l-c,d-f,p-v,_-g).normalize();else if(r[4].setComponents(l-c,d-f,p-v,_-g).normalize(),t===hi)r[5].setComponents(l+c,d+f,p+v,_+g).normalize();else if(t===Xo)r[5].setComponents(c,f,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){Wr.center.set(0,0,0);let t=Eg.distanceTo(e.center);return Wr.radius=.7071067811865476+t,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hc.x=r.normal.x>0?e.max.x:e.min.x,hc.y=r.normal.y>0?e.max.y:e.min.y,hc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ks=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cc=new F,Rc=new F,np=new gt,zo=new Ys,uc=new Ci,du=new F,ip=new F,Pc=class extends Vt{constructor(e=new xt,t=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Cc.fromBufferAttribute(t,r-1),Rc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Cc.distanceTo(Rc);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(r),uc.radius+=s,e.ray.intersectsSphere(uc)===!1)return;np.copy(r).invert(),zo.copy(e.ray).applyMatrix4(np);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,v=m-1;x<v;x+=l){let p=h.getX(x),M=h.getX(x+1),S=fc(this,e,zo,c,p,M,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(m-1),v=h.getX(d),p=fc(this,e,zo,c,x,v,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,v=m-1;x<v;x+=l){let p=fc(this,e,zo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=fc(this,e,zo,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function fc(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Cc.fromBufferAttribute(a,r),Rc.fromBufferAttribute(a,s),t.distanceSqToSegment(Cc,Rc,du,ip)>n)return;du.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(du);if(!(l<e.near||l>e.far))return{distance:l,point:ip.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var rp=new F,sp=new F,Qo=class extends Pc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)rp.fromBufferAttribute(t,r),sp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+rp.distanceTo(sp);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ic=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},op=new gt,Mu=new Ys,dc=new Ci,pc=new F,Zr=class extends Vt{constructor(e=new xt,t=new Ic){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(r),dc.radius+=s,e.ray.intersectsSphere(dc)===!1)return;op.copy(r).invert(),Mu.copy(e.ray).applyMatrix4(op);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let v=l.getX(m);pc.fromBufferAttribute(u,v),ap(pc,v,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)pc.fromBufferAttribute(u,m),ap(pc,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ap(i,e,t,n,r,s,o){let a=Mu.distanceSqToPoint(i);if(a<t){let c=new F;Mu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ni=class extends xn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jr=class extends xn{constructor(e,t,n=Ii,r,s,o,a=Nn,c=Nn,l,h=Hs,u=1){if(h!==Hs&&h!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ea=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Kr=class i extends xt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,x=[],v=n/2,p=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function M(){let g=new F,_=new F,b=0,E=(t-e)/n;for(let A=0;A<=s;A++){let T=[],w=A/s,D=w*(t-e)+e;for(let R=0;R<=r;R++){let U=R/r,B=U*c+a,W=Math.sin(B),X=Math.cos(B);_.x=D*W,_.y=-w*n+v,_.z=D*X,u.push(_.x,_.y,_.z),g.set(W,E,X).normalize(),f.push(g.x,g.y,g.z),d.push(U,1-w),T.push(m++)}x.push(T)}for(let A=0;A<r;A++)for(let T=0;T<s;T++){let w=x[T][A],D=x[T+1][A],R=x[T+1][A+1],U=x[T][A+1];(e>0||T!==0)&&(h.push(w,D,U),b+=3),(t>0||T!==s-1)&&(h.push(D,R,U),b+=3)}l.addGroup(p,b,0),p+=b}function S(g){let _=m,b=new Ne,E=new F,A=0,T=g===!0?e:t,w=g===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,v*w,0),f.push(0,w,0),d.push(.5,.5),m++;let D=m;for(let R=0;R<=r;R++){let B=R/r*c+a,W=Math.cos(B),X=Math.sin(B);E.x=T*X,E.y=v*w,E.z=T*W,u.push(E.x,E.y,E.z),f.push(0,w,0),b.x=W*.5+.5,b.y=X*.5*w+.5,d.push(b.x,b.y),m++}for(let R=0;R<r;R++){let U=_+R,B=D+R;g===!0?h.push(B,B+1,U):h.push(B+1,B,U),A+=3}l.addGroup(p,A,g===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ne:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],s=[],o=[],a=new F,c=new gt;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(rt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(rt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ta=class extends ii{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ne){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dc=class extends ta{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var mc=new F,pu=new Gu,mu=new Gu,gu=new Gu,jr=class extends ii{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(mc.subVectors(r[0],r[1]).add(r[0]),l=mc);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(mc.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=mc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),v<1e-4&&(v=x),pu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,v),mu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,v),gu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,v)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),mu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),gu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(pu.calc(c),mu.calc(c),gu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cp(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function wg(i,e){let t=1-i;return t*t*e}function Ag(i,e){return 2*(1-i)*i*e}function Cg(i,e){return i*i*e}function Vo(i,e,t,n){return wg(i,e)+Ag(i,t)+Cg(i,n)}function Rg(i,e){let t=1-i;return t*t*t*e}function Pg(i,e){let t=1-i;return 3*t*t*i*e}function Ig(i,e){return 3*(1-i)*i*i*e}function Dg(i,e){return i*i*i*e}function Go(i,e,t,n,r){return Rg(i,e)+Pg(i,t)+Ig(i,n)+Dg(i,r)}var Lc=class extends ii{constructor(e=new Ne,t=new Ne,n=new Ne,r=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Go(e,r.x,s.x,o.x,a.x),Go(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uc=class extends ii{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Go(e,r.x,s.x,o.x,a.x),Go(e,r.y,s.y,o.y,a.y),Go(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nc=class extends ii{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends ii{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends ii{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Vo(e,r.x,s.x,o.x),Vo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends ii{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Vo(e,r.x,s.x,o.x),Vo(e,r.y,s.y,o.y),Vo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oc=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(cp(a,c.x,l.x,h.x,u.x),cp(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ne().fromArray(r))}return this}},Lg=Object.freeze({__proto__:null,ArcCurve:Dc,CatmullRomCurve3:jr,CubicBezierCurve:Lc,CubicBezierCurve3:Uc,EllipseCurve:ta,LineCurve:Nc,LineCurve3:Fc,QuadraticBezierCurve:kc,QuadraticBezierCurve3:na,SplineCurve:Oc});var Qr=class i extends xt{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new F,f=new Ne,d=new F,m=new F,x=new F,v=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:v=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-v,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:v=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-v,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let M=0;M<=t;M++){let S=n+M*h*r,g=Math.sin(S),_=Math.cos(S);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*g,u.y=e[b].y,u.z=e[b].x*_,o.push(u.x,u.y,u.z),f.x=M/t,f.y=b/(e.length-1),a.push(f.x,f.y);let E=c[3*b+0]*g,A=c[3*b+1],T=c[3*b+0]*_;l.push(E,A,T)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){let g=S+M*e.length,_=g,b=g+e.length,E=g+e.length+1,A=g+1;s.push(_,b,A),s.push(E,A,b)}this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ln=class i extends xt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],v=[];for(let p=0;p<h;p++){let M=p*f-o;for(let S=0;S<l;S++){let g=S*u-s;m.push(g,-M,0),x.push(0,0,1),v.push(S/a),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let S=M+l*p,g=M+l*(p+1),_=M+1+l*(p+1),b=M+1+l*p;d.push(S,g,b),d.push(g,_,b)}this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var vr=class i extends xt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new F,f=new F,d=[],m=[],x=[],v=[];for(let p=0;p<=n;p++){let M=[],S=p/n,g=0;p===0&&o===0?g=.5/t:p===n&&c===Math.PI&&(g=-.5/t);for(let _=0;_<=t;_++){let b=_/t;u.x=-e*Math.cos(r+b*s)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(r+b*s)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),v.push(b+g,1-S),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let S=h[p][M+1],g=h[p][M],_=h[p+1][M],b=h[p+1][M+1];(p!==0||o>0)&&d.push(S,g,b),(p!==n-1||c<Math.PI)&&d.push(g,_,b)}this.setIndex(d),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hn=class i extends xt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new F,u=new F,f=new F;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let x=m/r*s,v=d/n*Math.PI*2;u.x=(e+t*Math.cos(v))*Math.cos(x),u.y=(e+t*Math.cos(v))*Math.sin(x),u.z=t*Math.sin(v),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let x=(r+1)*d+m-1,v=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,M=(r+1)*d+m;o.push(x,v,M),o.push(v,p,M)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var js=class i extends xt{constructor(e=new na(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new Ne,h=new F,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function x(){for(let S=0;S<t;S++)v(S);v(s===!1?t:0),M(),p()}function v(S){h=e.getPointAt(S/t,h);let g=o.normals[S],_=o.binormals[S];for(let b=0;b<=r;b++){let E=b/r*Math.PI*2,A=Math.sin(E),T=-Math.cos(E);c.x=T*g.x+A*_.x,c.y=T*g.y+A*_.y,c.z=T*g.z+A*_.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let g=1;g<=r;g++){let _=(r+1)*(S-1)+(g-1),b=(r+1)*S+(g-1),E=(r+1)*S+g,A=(r+1)*(S-1)+g;m.push(_,b,A),m.push(b,E,A)}}function M(){for(let S=0;S<=t;S++)for(let g=0;g<=r;g++)l.x=S/t,l.y=g/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Lg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var un=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ia=class extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bc=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zc=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ug(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var es=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends es{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:s=e,a=2*t-n;break;case yu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _u:o=e,c=2*n-t;break;case yu:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),x=m*m,v=x*m,p=-f*v+2*f*x-f*m,M=(1+f)*v+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-d)*v+(1.5+d)*x+.5*m,g=d*v-d*x;for(let _=0;_!==a;++_)s[_]=p*o[h+_]+M*o[l+_]+S*o[c+_]+g*o[u+_];return s}},Gc=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Hc=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gc(t,this.TimeBufferType),this.values=gc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gc(e.times,Array),values:gc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ho:t=this.InterpolantFactoryMethodDiscrete;break;case bc:t=this.InterpolantFactoryMethodLinear;break;case xc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return bc;case this.InterpolantFactoryMethodSmooth:return xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Ug(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=bc;var _r=class extends Hn{constructor(e,t,n){super(e,t,n)}};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Ho;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};Wc.prototype.ValueTypeName="color";var Xc=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};Xc.prototype.ValueTypeName="number";var qc=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)En.slerpFlat(s,0,o,l-a,o,l,c);return s}},ra=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends Hn{constructor(e,t,n){super(e,t,n)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=Ho;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};Yc.prototype.ValueTypeName="vector";var vc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$c=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nm=new $c,Qs=class{constructor(e){this.manager=e!==void 0?e:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=new WeakMap,Zc=class extends Qs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=vc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Vs.get(o);u===void 0&&(u=[],Vs.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=Ws("img");function c(){h(),t&&t(this);let u=Vs.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Vs.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),vc.remove(`image:${e}`);let f=Vs.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Vs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vc.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var ts=class extends Qs{constructor(e){super(e)}load(e,t,n,r){let s=new xn,o=new Zc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},sa=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},oa=class extends sa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xu=new gt,lp=new F,hp=new F,Tu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;lp.setFromMatrixPosition(e.matrixWorld),t.position.copy(lp),hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hp),t.updateMatrixWorld(),xu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ns=class extends Jo{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eu=class extends Tu{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Eu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var is=class extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Jc=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Hu="\\[\\]\\.:\\/",Ng=new RegExp("["+Hu+"]","g"),Wu="[^"+Hu+"]",Fg="[^"+Hu.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Wu),Og=/(WCOD+)?/.source.replace("WCOD",Fg),Bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),Vg=new RegExp("^"+kg+Og+Bg+zg+"$"),Gg=["material","materials","bones","map"],wu=class{constructor(e,t,n){let r=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(e){let t=Vg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Gg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=wu;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jb=new Float32Array(1);function Xu(i,e,t,n){let r=Hg(n);switch(t){case Nu:return i*e;case hl:return i*e/r.components*r.byteLength;case ul:return i*e/r.components*r.byteLength;case ku:return i*e*2/r.components*r.byteLength;case fl:return i*e*2/r.components*r.byteLength;case Fu:return i*e*3/r.components*r.byteLength;case An:return i*e*4/r.components*r.byteLength;case dl:return i*e*4/r.components*r.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:case xl:return Math.max(i,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(e,8)/2;case vl:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Fl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hg(i){switch(i){case xi:case Iu:return{byteLength:1,components:1};case to:case Du:case no:return{byteLength:2,components:1};case cl:case ll:return{byteLength:2,components:4};case Ii:case al:case vi:return{byteLength:4,components:1};case Lu:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function wm(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Jg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,Qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i1=`#ifdef USE_AOMAP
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
#endif`,r1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h1=`#ifdef USE_IRIDESCENCE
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
#endif`,u1=`#ifdef USE_BUMPMAP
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y1=`#define PI 3.141592653589793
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
} // validated`,b1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S1=`vec3 transformedNormal = objectNormal;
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
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A1="gl_FragColor = linearToOutputTexel( gl_FragColor );",C1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G1=`uniform bool receiveShadow;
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
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,W1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$1=`PhysicalMaterial material;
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
#endif`,Z1=`struct PhysicalMaterial {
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
}`,J1=`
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`#include <common>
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
}`,iv=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,pv=`#define MATCAP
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
}`,mv=`#define MATCAP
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
}`,gv=`#define NORMAL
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
}`,xv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,bv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,Mv=`#define TOON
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
}`,Tv=`uniform float size;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Av=`uniform vec3 color;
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
}`,Cv=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Kg,alphahash_pars_fragment:jg,alphamap_fragment:Qg,alphamap_pars_fragment:e1,alphatest_fragment:t1,alphatest_pars_fragment:n1,aomap_fragment:i1,aomap_pars_fragment:r1,batching_pars_vertex:s1,batching_vertex:o1,begin_vertex:a1,beginnormal_vertex:c1,bsdfs:l1,iridescence_fragment:h1,bumpmap_pars_fragment:u1,clipping_planes_fragment:f1,clipping_planes_pars_fragment:d1,clipping_planes_pars_vertex:p1,clipping_planes_vertex:m1,color_fragment:g1,color_pars_fragment:x1,color_pars_vertex:v1,color_vertex:_1,common:y1,cube_uv_reflection_fragment:b1,defaultnormal_vertex:S1,displacementmap_pars_vertex:M1,displacementmap_vertex:T1,emissivemap_fragment:E1,emissivemap_pars_fragment:w1,colorspace_fragment:A1,colorspace_pars_fragment:C1,envmap_fragment:R1,envmap_common_pars_fragment:P1,envmap_pars_fragment:I1,envmap_pars_vertex:D1,envmap_physical_pars_fragment:H1,envmap_vertex:L1,fog_vertex:U1,fog_pars_vertex:N1,fog_fragment:F1,fog_pars_fragment:k1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:B1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:V1,lights_pars_begin:G1,lights_toon_fragment:W1,lights_toon_pars_fragment:X1,lights_phong_fragment:q1,lights_phong_pars_fragment:Y1,lights_physical_fragment:$1,lights_physical_pars_fragment:Z1,lights_fragment_begin:J1,lights_fragment_maps:K1,lights_fragment_end:j1,logdepthbuf_fragment:Q1,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:rx,map_particle_fragment:sx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:cx,morphinstance_vertex:lx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:fx,morphtarget_vertex:dx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:vx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:bx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:Mx,opaque_fragment:Tx,packing:Ex,premultiplied_alpha_fragment:wx,project_vertex:Ax,dithering_fragment:Cx,dithering_pars_fragment:Rx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Lx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Nx,skinbase_vertex:Fx,skinning_pars_vertex:kx,skinning_vertex:Ox,skinnormal_vertex:Bx,specularmap_fragment:zx,specularmap_pars_fragment:Vx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Hx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:$x,worldpos_vertex:Zx,background_vert:Jx,background_frag:Kx,backgroundCube_vert:jx,backgroundCube_frag:Qx,cube_vert:ev,cube_frag:tv,depth_vert:nv,depth_frag:iv,distanceRGBA_vert:rv,distanceRGBA_frag:sv,equirect_vert:ov,equirect_frag:av,linedashed_vert:cv,linedashed_frag:lv,meshbasic_vert:hv,meshbasic_frag:uv,meshlambert_vert:fv,meshlambert_frag:dv,meshmatcap_vert:pv,meshmatcap_frag:mv,meshnormal_vert:gv,meshnormal_frag:xv,meshphong_vert:vv,meshphong_frag:_v,meshphysical_vert:yv,meshphysical_frag:bv,meshtoon_vert:Sv,meshtoon_frag:Mv,points_vert:Tv,points_frag:Ev,shadow_vert:wv,shadow_frag:Av,sprite_vert:Cv,sprite_frag:Rv},Te={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Di={basic:{uniforms:vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:vn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:vn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ye(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:vn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:vn([Te.points,Te.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:vn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:vn([Te.common,Te.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:vn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:vn([Te.sprite,Te.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:vn([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:vn([Te.lights,Te.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Di.physical={uniforms:vn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Hl={r:0,b:0,g:0},as=new an,Pv=new gt;function Iv(i,e,t,n,r,s,o){let a=new Ye(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function m(S){let g=S.isScene===!0?S.background:null;return g&&g.isTexture&&(g=(S.backgroundBlurriness>0?t:e).get(g)),g}function x(S){let g=!1,_=m(S);_===null?p(a,c):_&&_.isColor&&(p(_,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,g){let _=m(g);_&&(_.isCubeTexture||_.mapping===la)?(h===void 0&&(h=new ft(new Ri(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:os(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),as.copy(g.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(as)),h.material.toneMapped=ht.getTransfer(_.colorSpace)!==vt,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ft(new ln(2,2),new Lt({name:"BackgroundMaterial",uniforms:os(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=ht.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,g){S.getRGB(Hl,Vu(i)),n.buffers.color.setClear(Hl.r,Hl.g,Hl.b,g,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,g=1){a.set(S),c=g,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:x,addToRenderList:v,dispose:M}}function Dv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(w,D,R,U,B){let W=!1,X=u(U,R,D);s!==X&&(s=X,l(s.object)),W=d(w,U,R,B),W&&m(w,U,R,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,g(w,D,R,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,D,R){let U=R.wireframe===!0,B=n[w.id];B===void 0&&(B={},n[w.id]=B);let W=B[D.id];W===void 0&&(W={},B[D.id]=W);let X=W[U];return X===void 0&&(X=f(c()),W[U]=X),X}function f(w){let D=[],R=[],U=[];for(let B=0;B<t;B++)D[B]=0,R[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:R,attributeDivisors:U,object:w,attributes:{},index:null}}function d(w,D,R,U){let B=s.attributes,W=D.attributes,X=0,ee=R.getAttributes();for(let z in ee)if(ee[z].location>=0){let he=B[z],se=W[z];if(se===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(se=w.instanceColor)),he===void 0||he.attribute!==se||se&&he.data!==se.data)return!0;X++}return s.attributesNum!==X||s.index!==U}function m(w,D,R,U){let B={},W=D.attributes,X=0,ee=R.getAttributes();for(let z in ee)if(ee[z].location>=0){let he=W[z];he===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(he=w.instanceColor));let se={};se.attribute=he,he&&he.data&&(se.data=he.data),B[z]=se,X++}s.attributes=B,s.attributesNum=X,s.index=U}function x(){let w=s.newAttributes;for(let D=0,R=w.length;D<R;D++)w[D]=0}function v(w){p(w,0)}function p(w,D){let R=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;R[w]=1,U[w]===0&&(i.enableVertexAttribArray(w),U[w]=1),B[w]!==D&&(i.vertexAttribDivisor(w,D),B[w]=D)}function M(){let w=s.newAttributes,D=s.enabledAttributes;for(let R=0,U=D.length;R<U;R++)D[R]!==w[R]&&(i.disableVertexAttribArray(R),D[R]=0)}function S(w,D,R,U,B,W,X){X===!0?i.vertexAttribIPointer(w,D,R,B,W):i.vertexAttribPointer(w,D,R,U,B,W)}function g(w,D,R,U){x();let B=U.attributes,W=R.getAttributes(),X=D.defaultAttributeValues;for(let ee in W){let z=W[ee];if(z.location>=0){let ie=B[ee];if(ie===void 0&&(ee==="instanceMatrix"&&w.instanceMatrix&&(ie=w.instanceMatrix),ee==="instanceColor"&&w.instanceColor&&(ie=w.instanceColor)),ie!==void 0){let he=ie.normalized,se=ie.itemSize,De=e.get(ie);if(De===void 0)continue;let Ge=De.buffer,He=De.type,Me=De.bytesPerElement,$=He===i.INT||He===i.UNSIGNED_INT||ie.gpuType===al;if(ie.isInterleavedBufferAttribute){let re=ie.data,q=re.stride,_e=ie.offset;if(re.isInstancedInterleavedBuffer){for(let le=0;le<z.locationSize;le++)p(z.location+le,re.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<z.locationSize;le++)v(z.location+le);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let le=0;le<z.locationSize;le++)S(z.location+le,se/z.locationSize,He,he,q*Me,(_e+se/z.locationSize*le)*Me,$)}else{if(ie.isInstancedBufferAttribute){for(let re=0;re<z.locationSize;re++)p(z.location+re,ie.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let re=0;re<z.locationSize;re++)v(z.location+re);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let re=0;re<z.locationSize;re++)S(z.location+re,se/z.locationSize,He,he,se*Me,se/z.locationSize*re*Me,$)}}else if(X!==void 0){let he=X[ee];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(z.location,he);break;case 3:i.vertexAttrib3fv(z.location,he);break;case 4:i.vertexAttrib4fv(z.location,he);break;default:i.vertexAttrib1fv(z.location,he)}}}}M()}function _(){A();for(let w in n){let D=n[w];for(let R in D){let U=D[R];for(let B in U)h(U[B].object),delete U[B];delete D[R]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;let D=n[w.id];for(let R in D){let U=D[R];for(let B in U)h(U[B].object),delete U[B];delete D[R]}delete n[w.id]}function E(w){for(let D in n){let R=n[D];if(R[w.id]===void 0)continue;let U=R[w.id];for(let B in U)h(U[B].object),delete U[B];delete R[w.id]}}function A(){T(),o=!0,s!==r&&(s=r,l(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:v,disableUnusedAttributes:M}}function Lv(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Uv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==An&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===no&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==xi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==vi&&!A)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:g,vertexTextures:_,maxSamples:b}}function Nv(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Ei,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,v=u.clipShadows,p=i.get(u);if(!r||m===null||m.length===0||s&&!v)s?h(null):l();else{let M=s?0:n,S=M*4,g=p.clippingState||null;c.value=g,g=h(m,f,S,d);for(let _=0;_!==S;++_)g[_]=t[_];p.clippingState=g,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,v=null;if(x!==0){if(v=c.value,m!==!0||v===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(v===null||v.length<p)&&(v=new Float32Array(p));for(let S=0,g=d;S!==x;++S,g+=4)o.copy(u[S]).applyMatrix4(M,a),o.normal.toArray(v,g),v[g+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function Fv(i){let e=new WeakMap;function t(o,a){return a===eo?o.mapping=rs:a===sl&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===eo||a===sl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ac(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var oo=4,im=[.125,.215,.35,.446,.526,.582],hs=20,qu=new ns,rm=new Ye,Yu=null,$u=0,Zu=0,Ju=!1,ls=(1+Math.sqrt(5))/2,so=1/ls,sm=[new F(-ls,so,0),new F(ls,so,0),new F(-so,0,ls),new F(so,0,ls),new F(0,ls,-so),new F(0,ls,so),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],kv=new F,ql=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=kv}=s;Yu=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yu,$u,Zu),this._renderer.xr.enabled=Ju,e.scissorTest=!1,Wl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yu=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:no,format:An,colorSpace:$r,depthBuffer:!1},r=om(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=om(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ov(s)),this._blurMaterial=Bv(s,e,t)}return r}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,qu)}_sceneToCubeUV(e,t,n,r,s){let c=new gn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(rm),u.toneMapping=Ji,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new cn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),v=new ft(new Ri,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(rm),p=!0);for(let S=0;S<6;S++){let g=S%3;g===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[S],s.y,s.z)):g===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[S]));let _=this._cubeSize;Wl(r,g*_,S>2?_:0,_,_),u.setRenderTarget(r),p&&u.render(v,c),u.render(e,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===rs||e.mapping===ss;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=am());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Wl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,qu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=sm[(r-s-1)%sm.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ft(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*hs-1),x=s/m,v=isFinite(s)?1+Math.floor(h*x):hs;v>hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${hs}`);let p=[],M=0;for(let E=0;E<hs;++E){let A=E/x,T=Math.exp(-A*A/2);p.push(T),E===0?M+=T:E<v&&(M+=2*T)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;f.envMap.value=e.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-n;let g=this._sizeLods[r],_=3*g*(r>S-oo?r-S+oo:0),b=4*(this._cubeSize-g);Wl(t,_,b,3*g,2*g),c.setRenderTarget(t),c.render(u,qu)}};function Ov(i){let e=[],t=[],n=[],r=i,s=i-oo+1+im.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-oo?c=im[o-i+oo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,v=2,p=1,M=new Float32Array(x*m*d),S=new Float32Array(v*m*d),g=new Float32Array(p*m*d);for(let b=0;b<d;b++){let E=b%3*2/3-1,A=b>2?0:-1,T=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];M.set(T,x*m*b),S.set(f,v*m*b);let w=[b,b,b,b,b,b];g.set(w,p*m*b)}let _=new xt;_.setAttribute("position",new at(M,x)),_.setAttribute("uv",new at(S,v)),_.setAttribute("faceIndex",new at(g,p)),e.push(_),r>oo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function om(i,e,t){let n=new ti(i,e,t);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Bv(i,e,t){let n=new Float32Array(hs),r=new F(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:af(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function am(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:af(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function cm(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function af(){return`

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
	`}function zv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===eo||c===sl,h=c===rs||c===ss;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ql(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new ql(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Vv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Xs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Gv(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let S=0,g=M.length;S<g;S+=3){let _=M[S+0],b=M[S+1],E=M[S+2];f.push(_,b,b,E,E,_)}}else if(m!==void 0){let M=m.array;x=m.version;for(let S=0,g=M.length/3-1;S<g;S+=3){let _=S+0,b=S+1,E=S+2;f.push(_,b,b,E,E,_)}}else return;let v=new(zu(f)?Zo:$o)(f,1);v.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,v)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Hv(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let v=0;for(let p=0;p<m;p++)v+=d[p];t.update(v,n,1)}function u(f,d,m,x){if(m===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*x[M];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Xv(i,e,t){let n=new WeakMap,r=new Ft;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let T=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let g=a.attributes.position.count*S,_=1;g>e.maxTextureSize&&(_=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let b=new Float32Array(g*_*4*u),E=new qo(b,g,_,u);E.type=vi,E.needsUpdate=!0;let A=S*4;for(let w=0;w<u;w++){let D=v[w],R=p[w],U=M[w],B=g*_*4*w;for(let W=0;W<D.count;W++){let X=W*A;d===!0&&(r.fromBufferAttribute(D,W),b[B+X+0]=r.x,b[B+X+1]=r.y,b[B+X+2]=r.z,b[B+X+3]=0),m===!0&&(r.fromBufferAttribute(R,W),b[B+X+4]=r.x,b[B+X+5]=r.y,b[B+X+6]=r.z,b[B+X+7]=0),x===!0&&(r.fromBufferAttribute(U,W),b[B+X+8]=r.x,b[B+X+9]=r.y,b[B+X+10]=r.z,b[B+X+11]=U.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new Ne(g,_)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function qv(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Am=new xn,lm=new Jr(1,1),Cm=new qo,Rm=new Ec,Pm=new Ko,hm=[],um=[],fm=new Float32Array(16),dm=new Float32Array(9),pm=new Float32Array(4);function co(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=hm[r];if(s===void 0&&(s=new Float32Array(r),hm[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $l(i,e){let t=um[e];t===void 0&&(t=new Int32Array(e),um[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;pm.set(n),i.uniformMatrix2fv(this.addr,!1,pm),$t(t,n)}}function jv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;dm.set(n),i.uniformMatrix3fv(this.addr,!1,dm),$t(t,n)}}function Qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,n))return;fm.set(n),i.uniformMatrix4fv(this.addr,!1,fm),$t(t,n)}}function e_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function r_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function c_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(lm.compareFunction=Ou,s=lm):s=Am,t.setTexture2D(e||s,r)}function l_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Rm,r)}function h_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Pm,r)}function u_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Cm,r)}function f_(i){switch(i){case 5126:return Yv;case 35664:return $v;case 35665:return Zv;case 35666:return Jv;case 35674:return Kv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return r_;case 36294:return s_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function d_(i,e){i.uniform1fv(this.addr,e)}function p_(i,e){let t=co(e,this.size,2);i.uniform2fv(this.addr,t)}function m_(i,e){let t=co(e,this.size,3);i.uniform3fv(this.addr,t)}function g_(i,e){let t=co(e,this.size,4);i.uniform4fv(this.addr,t)}function x_(i,e){let t=co(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function v_(i,e){let t=co(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function __(i,e){let t=co(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function y_(i,e){i.uniform1iv(this.addr,e)}function b_(i,e){i.uniform2iv(this.addr,e)}function S_(i,e){i.uniform3iv(this.addr,e)}function M_(i,e){i.uniform4iv(this.addr,e)}function T_(i,e){i.uniform1uiv(this.addr,e)}function E_(i,e){i.uniform2uiv(this.addr,e)}function w_(i,e){i.uniform3uiv(this.addr,e)}function A_(i,e){i.uniform4uiv(this.addr,e)}function C_(i,e,t){let n=this.cache,r=e.length,s=$l(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Am,s[o])}function R_(i,e,t){let n=this.cache,r=e.length,s=$l(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Rm,s[o])}function P_(i,e,t){let n=this.cache,r=e.length,s=$l(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Pm,s[o])}function I_(i,e,t){let n=this.cache,r=e.length,s=$l(t,r);Yt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Cm,s[o])}function D_(i){switch(i){case 5126:return d_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return v_;case 35676:return __;case 5124:case 35670:return y_;case 35667:case 35671:return b_;case 35668:case 35672:return S_;case 35669:case 35673:return M_;case 5125:return T_;case 36294:return E_;case 36295:return w_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}var ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=f_(t.type)}},Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D_(t.type)}},ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function mm(i,e){i.seq.push(e),i.map[e.id]=e}function L_(i,e,t){let n=i.name,r=n.length;for(Ku.lastIndex=0;;){let s=Ku.exec(n),o=Ku.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){mm(t,l===void 0?new ju(a,i,e):new Qu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ef(a),mm(t,u)),t=u}}}var ao=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);L_(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function gm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var U_=37297,N_=0;function F_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var xm=new et;function k_(i){ht._getMatrix(xm,ht.workingColorSpace,i);let e=`mat3( ${xm.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Wo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+F_(i.getShaderSource(e),a)}else return s}function O_(i,e){let t=k_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function B_(i,e){let t;switch(e){case Up:t="Linear";break;case Np:t="Reinhard";break;case Fp:t="Cineon";break;case kp:t="ACESFilmic";break;case Bp:t="AgX";break;case zp:t="Neutral";break;case Op:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new F;function z_(){ht.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function G_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ga(i){return i!==""}function _m(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ym(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W_=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(i){return i.replace(W_,q_)}var X_=new Map;function q_(i,e){let t=nt[e];if(t===void 0){let n=X_.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return tf(t)}var Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bm(i){return i.replace(Y_,$_)}function $_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Z_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ca?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===dp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function J_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case ss:e="ENVMAP_TYPE_CUBE";break;case la:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ss&&(e="ENVMAP_MODE_REFRACTION"),e}function j_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rl:e="ENVMAP_BLENDING_MULTIPLY";break;case Dp:e="ENVMAP_BLENDING_MIX";break;case Lp:e="ENVMAP_BLENDING_ADD";break}return e}function Q_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ey(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Z_(t),l=J_(t),h=K_(t),u=j_(t),f=Q_(t),d=V_(t),m=G_(s),x=r.createProgram(),v,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ga).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(v=[Sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[Sm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?nt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?B_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),o=tf(o),o=_m(o,t),o=ym(o,t),a=tf(a),a=_m(a,t),a=ym(a,t),o=bm(o),a=bm(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=M+v+o,g=M+p+a,_=gm(r,r.VERTEX_SHADER,S),b=gm(r,r.FRAGMENT_SHADER,g);r.attachShader(x,_),r.attachShader(x,b),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(D){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",U=r.getShaderInfoLog(_)||"",B=r.getShaderInfoLog(b)||"",W=R.trim(),X=U.trim(),ee=B.trim(),z=!0,ie=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,_,b);else{let he=vm(r,_,"vertex"),se=vm(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+he+`
`+se)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||ee==="")&&(ie=!1);ie&&(D.diagnostics={runnable:z,programLog:W,vertexShader:{log:X,prefix:v},fragmentShader:{log:ee,prefix:p}})}r.deleteShader(_),r.deleteShader(b),A=new ao(r,x),T=H_(r,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(x,U_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=b,this}var ty=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rf(e),t.set(e,n)),n}},rf=class{constructor(e){this.id=ty++,this.code=e,this.usedTimes=0}};function ny(i,e,t,n,r,s,o){let a=new Yo,c=new nf,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function v(T,w,D,R,U){let B=R.fog,W=U.geometry,X=T.isMeshStandardMaterial?R.environment:null,ee=(T.isMeshStandardMaterial?t:e).get(T.envMap||X),z=ee&&ee.mapping===la?ee.image.height:null,ie=m[T.type];T.precision!==null&&(d=r.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,se=he!==void 0?he.length:0,De=0;W.morphAttributes.position!==void 0&&(De=1),W.morphAttributes.normal!==void 0&&(De=2),W.morphAttributes.color!==void 0&&(De=3);let Ge,He,Me,$;if(ie){let mt=Di[ie];Ge=mt.vertexShader,He=mt.fragmentShader}else Ge=T.vertexShader,He=T.fragmentShader,c.update(T),Me=c.getVertexShaderID(T),$=c.getFragmentShaderID(T);let re=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),_e=U.isInstancedMesh===!0,le=U.isBatchedMesh===!0,ye=!!T.map,L=!!T.matcap,C=!!ee,H=!!T.aoMap,Y=!!T.lightMap,Z=!!T.bumpMap,Q=!!T.normalMap,ne=!!T.displacementMap,O=!!T.emissiveMap,pe=!!T.metalnessMap,ue=!!T.roughnessMap,Re=T.anisotropy>0,I=T.clearcoat>0,y=T.dispersion>0,N=T.iridescence>0,J=T.sheen>0,ae=T.transmission>0,te=Re&&!!T.anisotropyMap,Be=I&&!!T.clearcoatMap,xe=I&&!!T.clearcoatNormalMap,ke=I&&!!T.clearcoatRoughnessMap,ze=N&&!!T.iridescenceMap,me=N&&!!T.iridescenceThicknessMap,Ae=J&&!!T.sheenColorMap,Ze=J&&!!T.sheenRoughnessMap,Ve=!!T.specularMap,Ee=!!T.specularColorMap,tt=!!T.specularIntensityMap,k=ae&&!!T.transmissionMap,ge=ae&&!!T.thicknessMap,be=!!T.gradientMap,Le=!!T.alphaMap,fe=T.alphaTest>0,oe=!!T.alphaHash,Oe=!!T.extensions,Qe=Ji;T.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let At={shaderID:ie,shaderType:T.type,shaderName:T.name,vertexShader:Ge,fragmentShader:He,defines:T.defines,customVertexShaderID:Me,customFragmentShaderID:$,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:le,batchingColor:le&&U._colorsTexture!==null,instancing:_e,instancingColor:_e&&U.instanceColor!==null,instancingMorph:_e&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:$r,alphaToCoverage:!!T.alphaToCoverage,map:ye,matcap:L,envMap:C,envMapMode:C&&ee.mapping,envMapCubeUVHeight:z,aoMap:H,lightMap:Y,bumpMap:Z,normalMap:Q,displacementMap:f&&ne,emissiveMap:O,normalMapObjectSpace:Q&&T.normalMapType===Wp,normalMapTangentSpace:Q&&T.normalMapType===Gl,metalnessMap:pe,roughnessMap:ue,anisotropy:Re,anisotropyMap:te,clearcoat:I,clearcoatMap:Be,clearcoatNormalMap:xe,clearcoatRoughnessMap:ke,dispersion:y,iridescence:N,iridescenceMap:ze,iridescenceThicknessMap:me,sheen:J,sheenColorMap:Ae,sheenRoughnessMap:Ze,specularMap:Ve,specularColorMap:Ee,specularIntensityMap:tt,transmission:ae,transmissionMap:k,thicknessMap:ge,gradientMap:be,opaque:T.transparent===!1&&T.blending===qr&&T.alphaToCoverage===!1,alphaMap:Le,alphaTest:fe,alphaHash:oe,combine:T.combine,mapUv:ye&&x(T.map.channel),aoMapUv:H&&x(T.aoMap.channel),lightMapUv:Y&&x(T.lightMap.channel),bumpMapUv:Z&&x(T.bumpMap.channel),normalMapUv:Q&&x(T.normalMap.channel),displacementMapUv:ne&&x(T.displacementMap.channel),emissiveMapUv:O&&x(T.emissiveMap.channel),metalnessMapUv:pe&&x(T.metalnessMap.channel),roughnessMapUv:ue&&x(T.roughnessMap.channel),anisotropyMapUv:te&&x(T.anisotropyMap.channel),clearcoatMapUv:Be&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(T.sheenRoughnessMap.channel),specularMapUv:Ve&&x(T.specularMap.channel),specularColorMapUv:Ee&&x(T.specularColorMap.channel),specularIntensityMapUv:tt&&x(T.specularIntensityMap.channel),transmissionMapUv:k&&x(T.transmissionMap.channel),thicknessMapUv:ge&&x(T.thicknessMap.channel),alphaMapUv:Le&&x(T.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Q||Re),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(ye||Le),fog:!!B,useFog:T.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:De,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:ye&&T.map.isVideoTexture===!0&&ht.getTransfer(T.map.colorSpace)===vt,decodeVideoTextureEmissive:O&&T.emissiveMap.isVideoTexture===!0&&ht.getTransfer(T.emissiveMap.colorSpace)===vt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Gt,flipSided:T.side===fn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Oe&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&T.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function p(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let D in T.defines)w.push(D),w.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(M(w,T),S(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function M(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function S(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function g(T){let w=m[T.type],D;if(w){let R=Di[w];D=tm.clone(R.uniforms)}else D=T.uniforms;return D}function _(T,w){let D;for(let R=0,U=h.length;R<U;R++){let B=h[R];if(B.cacheKey===w){D=B,++D.usedTimes;break}}return D===void 0&&(D=new ey(i,w,T,s),h.push(D)),D}function b(T){if(--T.usedTimes===0){let w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function E(T){c.remove(T)}function A(){c.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:g,acquireProgram:_,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:A}}function iy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function ry(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Mm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tm(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,m,x,v){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:v},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=v),e++,p}function a(u,f,d,m,x,v){let p=o(u,f,d,m,x,v);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,m,x,v){let p=o(u,f,d,m,x,v);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||ry),n.length>1&&n.sort(f||Mm),r.length>1&&r.sort(f||Mm)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function sy(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Tm,i.set(n,[o])):r>=s.length?(o=new Tm,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function oy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ye};break;case"SpotLight":t={position:new F,direction:new F,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function ay(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cy=0;function ly(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hy(i){let e=new oy,t=ay(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let r=new F,s=new gt,o=new gt;function a(l){let h=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,m=0,x=0,v=0,p=0,M=0,S=0,g=0,_=0,b=0,E=0;l.sort(ly);for(let T=0,w=l.length;T<w;T++){let D=l[T],R=D.color,U=D.intensity,B=D.distance,W=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=R.r*U,u+=R.g*U,f+=R.b*U;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],U);E++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,z=t.get(D);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=D.shadow.matrix,M++}n.directional[d]=X,d++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(R).multiplyScalar(U),X.distance=B,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[x]=X;let ee=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,ee.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[x]=ee.matrix,D.castShadow){let z=t.get(D);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=W,g++}x++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(R).multiplyScalar(U),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=X,v++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let ee=D.shadow,z=t.get(D);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,z.shadowCameraNear=ee.camera.near,z.shadowCameraFar=ee.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=D.shadow.matrix,S++}n.point[m]=X,m++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(U),X.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[p]=X,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==v||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==S||A.numSpotShadows!==g||A.numSpotMaps!==_||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=v,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=g+_-b,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,A.directionalLength=d,A.pointLength=m,A.spotLength=x,A.rectAreaLength=v,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=S,A.numSpotShadows=g,A.numSpotMaps=_,A.numLightProbes=E,n.version=cy++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,v=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let S=l[p];if(S.isDirectionalLight){let g=n.directional[u];g.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(v),u++}else if(S.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(v),g.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(v),d++}else if(S.isRectAreaLight){let g=n.rectArea[m];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(v),o.identity(),s.copy(S.matrixWorld),s.premultiply(v),o.extractRotation(s),g.halfWidth.set(S.width*.5,0,0),g.halfHeight.set(0,S.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let g=n.point[f];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(v),f++}else if(S.isHemisphereLight){let g=n.hemi[x];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(v),x++}}}return{setup:a,setupView:c,state:n}}function Em(i){let e=new hy(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function uy(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Em(i),e.set(r,[a])):s>=o.length?(a=new Em(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
}`;function py(i,e,t){let n=new Js,r=new Ne,s=new Ne,o=new Ft,a=new Bc({depthPacking:Hp}),c=new zc,l={},h=t.maxTextureSize,u={[fi]:fn,[fn]:fi,[Gt]:Gt},f=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:fy,fragmentShader:dy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new xt;m.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let p=this.type;this.render=function(b,E,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;let T=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Zi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let U=p!==Pi&&this.type===Pi,B=p===Pi&&this.type!==Pi;for(let W=0,X=b.length;W<X;W++){let ee=b[W],z=ee.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let ie=z.getFrameExtents();if(r.multiply(ie),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ie.x),r.x=s.x*ie.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ie.y),r.y=s.y*ie.y,z.mapSize.y=s.y)),z.map===null||U===!0||B===!0){let se=this.type!==Pi?{minFilter:Nn,magFilter:Nn}:{};z.map!==null&&z.map.dispose(),z.map=new ti(r.x,r.y,se),z.map.texture.name=ee.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let he=z.getViewportCount();for(let se=0;se<he;se++){let De=z.getViewport(se);o.set(s.x*De.x,s.y*De.y,s.x*De.z,s.y*De.w),R.viewport(o),z.updateMatrices(ee,se),n=z.getFrustum(),g(E,A,z.camera,ee,this.type)}z.isPointLightShadow!==!0&&this.type===Pi&&M(z,A),z.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(T,w,D)};function M(b,E){let A=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ti(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,A,d,x,null)}function S(b,E,A,T){let w=null,D=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)w=D;else if(w=A.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=w.uuid,U=E.uuid,B=l[R];B===void 0&&(B={},l[R]=B);let W=B[U];W===void 0&&(W=w.clone(),B[U]=W,E.addEventListener("dispose",_)),w=W}if(w.visible=E.visible,w.wireframe=E.wireframe,T===Pi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=A}return w}function g(b,E,A,T,w){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Pi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let U=e.update(b),B=b.material;if(Array.isArray(B)){let W=U.groups;for(let X=0,ee=W.length;X<ee;X++){let z=W[X],ie=B[z.materialIndex];if(ie&&ie.visible){let he=S(b,ie,T,w);b.onBeforeShadow(i,b,E,A,U,he,z),i.renderBufferDirect(A,null,U,he,b,z),b.onAfterShadow(i,b,E,A,U,he,z)}}}else if(B.visible){let W=S(b,B,T,w);b.onBeforeShadow(i,b,E,A,U,W,null),i.renderBufferDirect(A,null,U,W,b,null),b.onAfterShadow(i,b,E,A,U,W,null)}}let R=b.children;for(let U=0,B=R.length;U<B;U++)g(R[U],E,A,T,w)}function _(b){b.target.removeEventListener("dispose",_);for(let A in l){let T=l[A],w=b.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var my={[Kc]:jc,[Qc]:nl,[el]:il,[Yr]:tl,[jc]:Kc,[nl]:Qc,[il]:el,[tl]:Yr};function gy(i,e){function t(){let k=!1,ge=new Ft,be=null,Le=new Ft(0,0,0,0);return{setMask:function(fe){be!==fe&&!k&&(i.colorMask(fe,fe,fe,fe),be=fe)},setLocked:function(fe){k=fe},setClear:function(fe,oe,Oe,Qe,At){At===!0&&(fe*=Qe,oe*=Qe,Oe*=Qe),ge.set(fe,oe,Oe,Qe),Le.equals(ge)===!1&&(i.clearColor(fe,oe,Oe,Qe),Le.copy(ge))},reset:function(){k=!1,be=null,Le.set(-1,0,0,0)}}}function n(){let k=!1,ge=!1,be=null,Le=null,fe=null;return{setReversed:function(oe){if(ge!==oe){let Oe=e.get("EXT_clip_control");oe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ge=oe;let Qe=fe;fe=null,this.setClear(Qe)}},getReversed:function(){return ge},setTest:function(oe){oe?re(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(oe){be!==oe&&!k&&(i.depthMask(oe),be=oe)},setFunc:function(oe){if(ge&&(oe=my[oe]),Le!==oe){switch(oe){case Kc:i.depthFunc(i.NEVER);break;case jc:i.depthFunc(i.ALWAYS);break;case Qc:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=oe}},setLocked:function(oe){k=oe},setClear:function(oe){fe!==oe&&(ge&&(oe=1-oe),i.clearDepth(oe),fe=oe)},reset:function(){k=!1,be=null,Le=null,fe=null,ge=!1}}}function r(){let k=!1,ge=null,be=null,Le=null,fe=null,oe=null,Oe=null,Qe=null,At=null;return{setTest:function(mt){k||(mt?re(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(mt){ge!==mt&&!k&&(i.stencilMask(mt),ge=mt)},setFunc:function(mt,Vi,Mi){(be!==mt||Le!==Vi||fe!==Mi)&&(i.stencilFunc(mt,Vi,Mi),be=mt,Le=Vi,fe=Mi)},setOp:function(mt,Vi,Mi){(oe!==mt||Oe!==Vi||Qe!==Mi)&&(i.stencilOp(mt,Vi,Mi),oe=mt,Oe=Vi,Qe=Mi)},setLocked:function(mt){k=mt},setClear:function(mt){At!==mt&&(i.clearStencil(mt),At=mt)},reset:function(){k=!1,ge=null,be=null,Le=null,fe=null,oe=null,Oe=null,Qe=null,At=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,v=null,p=null,M=null,S=null,g=null,_=null,b=null,E=new Ye(0,0,0),A=0,T=!1,w=null,D=null,R=null,U=null,B=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ee=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(z)[1]),X=ee>=1):z.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),X=ee>=2);let ie=null,he={},se=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Ge=new Ft().fromArray(se),He=new Ft().fromArray(De);function Me(k,ge,be,Le){let fe=new Uint8Array(4),oe=i.createTexture();i.bindTexture(k,oe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<be;Oe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ge+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return oe}let $={};$[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(Yr),Z(!1),Q(Au),re(i.CULL_FACE),H(Zi);function re(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function q(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function _e(k,ge){return u[k]!==ge?(i.bindFramebuffer(k,ge),u[k]=ge,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function le(k,ge){let be=d,Le=!1;if(k){be=f.get(ge),be===void 0&&(be=[],f.set(ge,be));let fe=k.textures;if(be.length!==fe.length||be[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Oe=fe.length;oe<Oe;oe++)be[oe]=i.COLOR_ATTACHMENT0+oe;be.length=fe.length,Le=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Le=!0);Le&&i.drawBuffers(be)}function ye(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let L={[gr]:i.FUNC_ADD,[mp]:i.FUNC_SUBTRACT,[gp]:i.FUNC_REVERSE_SUBTRACT};L[xp]=i.MIN,L[vp]=i.MAX;let C={[_p]:i.ZERO,[yp]:i.ONE,[bp]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[Ap]:i.SRC_ALPHA_SATURATE,[Ep]:i.DST_COLOR,[Mp]:i.DST_ALPHA,[Sp]:i.ONE_MINUS_SRC_COLOR,[yc]:i.ONE_MINUS_SRC_ALPHA,[wp]:i.ONE_MINUS_DST_COLOR,[Tp]:i.ONE_MINUS_DST_ALPHA,[Cp]:i.CONSTANT_COLOR,[Rp]:i.ONE_MINUS_CONSTANT_COLOR,[Pp]:i.CONSTANT_ALPHA,[Ip]:i.ONE_MINUS_CONSTANT_ALPHA};function H(k,ge,be,Le,fe,oe,Oe,Qe,At,mt){if(k===Zi){x===!0&&(q(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),k!==pp){if(k!==v||mt!==T){if((p!==gr||g!==gr)&&(i.blendEquation(i.FUNC_ADD),p=gr,g=gr),mt)switch(k){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case br:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,S=null,_=null,b=null,E.set(0,0,0),A=0,v=k,T=mt}return}fe=fe||ge,oe=oe||be,Oe=Oe||Le,(ge!==p||fe!==g)&&(i.blendEquationSeparate(L[ge],L[fe]),p=ge,g=fe),(be!==M||Le!==S||oe!==_||Oe!==b)&&(i.blendFuncSeparate(C[be],C[Le],C[oe],C[Oe]),M=be,S=Le,_=oe,b=Oe),(Qe.equals(E)===!1||At!==A)&&(i.blendColor(Qe.r,Qe.g,Qe.b,At),E.copy(Qe),A=At),v=k,T=!1}function Y(k,ge){k.side===Gt?q(i.CULL_FACE):re(i.CULL_FACE);let be=k.side===fn;ge&&(be=!be),Z(be),k.blending===qr&&k.transparent===!1?H(Zi):H(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let Le=k.stencilWrite;a.setTest(Le),Le&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),O(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function Q(k){k!==up?(re(i.CULL_FACE),k!==D&&(k===Au?i.cullFace(i.BACK):k===fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),D=k}function ne(k){k!==R&&(X&&i.lineWidth(k),R=k)}function O(k,ge,be){k?(re(i.POLYGON_OFFSET_FILL),(U!==ge||B!==be)&&(i.polygonOffset(ge,be),U=ge,B=be)):q(i.POLYGON_OFFSET_FILL)}function pe(k){k?re(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function ue(k){k===void 0&&(k=i.TEXTURE0+W-1),ie!==k&&(i.activeTexture(k),ie=k)}function Re(k,ge,be){be===void 0&&(ie===null?be=i.TEXTURE0+W-1:be=ie);let Le=he[be];Le===void 0&&(Le={type:void 0,texture:void 0},he[be]=Le),(Le.type!==k||Le.texture!==ge)&&(ie!==be&&(i.activeTexture(be),ie=be),i.bindTexture(k,ge||$[k]),Le.type=k,Le.texture=ge)}function I(){let k=he[ie];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(k){Ge.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ge.copy(k))}function Ze(k){He.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),He.copy(k))}function Ve(k,ge){let be=l.get(ge);be===void 0&&(be=new WeakMap,l.set(ge,be));let Le=be.get(k);Le===void 0&&(Le=i.getUniformBlockIndex(ge,k.name),be.set(k,Le))}function Ee(k,ge){let Le=l.get(ge).get(k);c.get(ge)!==Le&&(i.uniformBlockBinding(ge,Le,k.__bindingPointIndex),c.set(ge,Le))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,he={},u={},f=new WeakMap,d=[],m=null,x=!1,v=null,p=null,M=null,S=null,g=null,_=null,b=null,E=new Ye(0,0,0),A=0,T=!1,w=null,D=null,R=null,U=null,B=null,Ge.set(0,0,i.canvas.width,i.canvas.height),He.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:q,bindFramebuffer:_e,drawBuffers:le,useProgram:ye,setBlending:H,setMaterial:Y,setFlipSided:Z,setCullFace:Q,setLineWidth:ne,setPolygonOffset:O,setScissorTest:pe,activeTexture:ue,bindTexture:Re,unbindTexture:I,compressedTexImage2D:y,compressedTexImage3D:N,texImage2D:ze,texImage3D:me,updateUBOMapping:Ve,uniformBlockBinding:Ee,texStorage2D:xe,texStorage3D:ke,texSubImage2D:J,texSubImage3D:ae,compressedTexSubImage2D:te,compressedTexSubImage3D:Be,scissor:Ae,viewport:Ze,reset:tt}}function xy(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,y){return d?new OffscreenCanvas(I,y):Ws("canvas")}function x(I,y,N){let J=1,ae=Re(I);if((ae.width>N||ae.height>N)&&(J=N/Math.max(ae.width,ae.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let te=Math.floor(J*ae.width),Be=Math.floor(J*ae.height);u===void 0&&(u=m(te,Be));let xe=y?m(te,Be):u;return xe.width=te,xe.height=Be,xe.getContext("2d").drawImage(I,0,0,te,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+te+"x"+Be+")."),xe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),I;return I}function v(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,y,N,J,ae=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let te=y;if(y===i.RED&&(N===i.FLOAT&&(te=i.R32F),N===i.HALF_FLOAT&&(te=i.R16F),N===i.UNSIGNED_BYTE&&(te=i.R8)),y===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(te=i.R8UI),N===i.UNSIGNED_SHORT&&(te=i.R16UI),N===i.UNSIGNED_INT&&(te=i.R32UI),N===i.BYTE&&(te=i.R8I),N===i.SHORT&&(te=i.R16I),N===i.INT&&(te=i.R32I)),y===i.RG&&(N===i.FLOAT&&(te=i.RG32F),N===i.HALF_FLOAT&&(te=i.RG16F),N===i.UNSIGNED_BYTE&&(te=i.RG8)),y===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(te=i.RG8UI),N===i.UNSIGNED_SHORT&&(te=i.RG16UI),N===i.UNSIGNED_INT&&(te=i.RG32UI),N===i.BYTE&&(te=i.RG8I),N===i.SHORT&&(te=i.RG16I),N===i.INT&&(te=i.RG32I)),y===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(te=i.RGB8UI),N===i.UNSIGNED_SHORT&&(te=i.RGB16UI),N===i.UNSIGNED_INT&&(te=i.RGB32UI),N===i.BYTE&&(te=i.RGB8I),N===i.SHORT&&(te=i.RGB16I),N===i.INT&&(te=i.RGB32I)),y===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),N===i.UNSIGNED_INT&&(te=i.RGBA32UI),N===i.BYTE&&(te=i.RGBA8I),N===i.SHORT&&(te=i.RGBA16I),N===i.INT&&(te=i.RGBA32I)),y===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),y===i.RGBA){let Be=ae?Wo:ht.getTransfer(J);N===i.FLOAT&&(te=i.RGBA32F),N===i.HALF_FLOAT&&(te=i.RGBA16F),N===i.UNSIGNED_BYTE&&(te=Be===vt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function g(I,y){let N;return I?y===null||y===Ii||y===io?N=i.DEPTH24_STENCIL8:y===vi?N=i.DEPTH32F_STENCIL8:y===to&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ii||y===io?N=i.DEPTH_COMPONENT24:y===vi?N=i.DEPTH_COMPONENT32F:y===to&&(N=i.DEPTH_COMPONENT16),N}function _(I,y){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Nn&&I.minFilter!==nn?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function b(I){let y=I.target;y.removeEventListener("dispose",b),A(y),y.isVideoTexture&&h.delete(y)}function E(I){let y=I.target;y.removeEventListener("dispose",E),w(y)}function A(I){let y=n.get(I);if(y.__webglInit===void 0)return;let N=I.source,J=f.get(N);if(J){let ae=J[y.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&T(I),Object.keys(J).length===0&&f.delete(N)}n.remove(I)}function T(I){let y=n.get(I);i.deleteTexture(y.__webglTexture);let N=I.source,J=f.get(N);delete J[y.__cacheKey],o.memory.textures--}function w(I){let y=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let ae=0;ae<y.__webglFramebuffer[J].length;ae++)i.deleteFramebuffer(y.__webglFramebuffer[J][ae]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let N=I.textures;for(let J=0,ae=N.length;J<ae;J++){let te=n.get(N[J]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(N[J])}n.remove(I)}let D=0;function R(){D=0}function U(){let I=D;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),D+=1,I}function B(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function W(I,y){let N=n.get(I);if(I.isVideoTexture&&pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&N.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(N,I,y);return}}else I.isExternalTexture&&(N.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+y)}function X(I,y){let N=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&N.__version!==I.version){$(N,I,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+y)}function ee(I,y){let N=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&N.__version!==I.version){$(N,I,y);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+y)}function z(I,y){let N=n.get(I);if(I.version>0&&N.__version!==I.version){re(N,I,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+y)}let ie={[di]:i.REPEAT,[mr]:i.CLAMP_TO_EDGE,[wi]:i.MIRRORED_REPEAT},he={[Nn]:i.NEAREST,[Vp]:i.NEAREST_MIPMAP_NEAREST,[ha]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},se={[Xp]:i.NEVER,[Kp]:i.ALWAYS,[qp]:i.LESS,[Ou]:i.LEQUAL,[Yp]:i.EQUAL,[Jp]:i.GEQUAL,[$p]:i.GREATER,[Zp]:i.NOTEQUAL};function De(I,y){if(y.type===vi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===nn||y.magFilter===ol||y.magFilter===ha||y.magFilter===wn||y.minFilter===nn||y.minFilter===ol||y.minFilter===ha||y.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ie[y.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ie[y.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ie[y.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,he[y.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,he[y.minFilter]),y.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,se[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Nn||y.minFilter!==ha&&y.minFilter!==wn||y.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ge(I,y){let N=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",b));let J=y.source,ae=f.get(J);ae===void 0&&(ae={},f.set(J,ae));let te=B(y);if(te!==I.__cacheKey){ae[te]===void 0&&(ae[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),ae[te].usedTimes++;let Be=ae[I.__cacheKey];Be!==void 0&&(ae[I.__cacheKey].usedTimes--,Be.usedTimes===0&&T(y)),I.__cacheKey=te,I.__webglTexture=ae[te].texture}return N}function He(I,y,N){return Math.floor(Math.floor(I/N)/y)}function Me(I,y,N,J){let te=I.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,N,J,y.data);else{te.sort((me,Ae)=>me.start-Ae.start);let Be=0;for(let me=1;me<te.length;me++){let Ae=te[Be],Ze=te[me],Ve=Ae.start+Ae.count,Ee=He(Ze.start,y.width,4),tt=He(Ae.start,y.width,4);Ze.start<=Ve+1&&Ee===tt&&He(Ze.start+Ze.count-1,y.width,4)===Ee?Ae.count=Math.max(Ae.count,Ze.start+Ze.count-Ae.start):(++Be,te[Be]=Ze)}te.length=Be+1;let xe=i.getParameter(i.UNPACK_ROW_LENGTH),ke=i.getParameter(i.UNPACK_SKIP_PIXELS),ze=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let me=0,Ae=te.length;me<Ae;me++){let Ze=te[me],Ve=Math.floor(Ze.start/4),Ee=Math.ceil(Ze.count/4),tt=Ve%y.width,k=Math.floor(Ve/y.width),ge=Ee,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,tt,k,ge,be,N,J,y.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,ze)}}function $(I,y,N){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);let ae=Ge(I,y),te=y.source;t.bindTexture(J,I.__webglTexture,i.TEXTURE0+N);let Be=n.get(te);if(te.version!==Be.__version||ae===!0){t.activeTexture(i.TEXTURE0+N);let xe=ht.getPrimaries(ht.workingColorSpace),ke=y.colorSpace===_i?null:ht.getPrimaries(y.colorSpace),ze=y.colorSpace===_i||xe===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let me=x(y.image,!1,r.maxTextureSize);me=ue(y,me);let Ae=s.convert(y.format,y.colorSpace),Ze=s.convert(y.type),Ve=S(y.internalFormat,Ae,Ze,y.colorSpace,y.isVideoTexture);De(J,y);let Ee,tt=y.mipmaps,k=y.isVideoTexture!==!0,ge=Be.__version===void 0||ae===!0,be=te.dataReady,Le=_(y,me);if(y.isDepthTexture)Ve=g(y.format===ro,y.type),ge&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ve,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Ve,me.width,me.height,0,Ae,Ze,null));else if(y.isDataTexture)if(tt.length>0){k&&ge&&t.texStorage2D(i.TEXTURE_2D,Le,Ve,tt[0].width,tt[0].height);for(let fe=0,oe=tt.length;fe<oe;fe++)Ee=tt[fe],k?be&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ee.width,Ee.height,Ae,Ze,Ee.data):t.texImage2D(i.TEXTURE_2D,fe,Ve,Ee.width,Ee.height,0,Ae,Ze,Ee.data);y.generateMipmaps=!1}else k?(ge&&t.texStorage2D(i.TEXTURE_2D,Le,Ve,me.width,me.height),be&&Me(y,me,Ae,Ze)):t.texImage2D(i.TEXTURE_2D,0,Ve,me.width,me.height,0,Ae,Ze,me.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){k&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ve,tt[0].width,tt[0].height,me.depth);for(let fe=0,oe=tt.length;fe<oe;fe++)if(Ee=tt[fe],y.format!==An)if(Ae!==null)if(k){if(be)if(y.layerUpdates.size>0){let Oe=Xu(Ee.width,Ee.height,y.format,y.type);for(let Qe of y.layerUpdates){let At=Ee.data.subarray(Qe*Oe/Ee.data.BYTES_PER_ELEMENT,(Qe+1)*Oe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Qe,Ee.width,Ee.height,1,Ae,At)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Ee.width,Ee.height,me.depth,Ae,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Ve,Ee.width,Ee.height,me.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Ee.width,Ee.height,me.depth,Ae,Ze,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Ve,Ee.width,Ee.height,me.depth,0,Ae,Ze,Ee.data)}else{k&&ge&&t.texStorage2D(i.TEXTURE_2D,Le,Ve,tt[0].width,tt[0].height);for(let fe=0,oe=tt.length;fe<oe;fe++)Ee=tt[fe],y.format!==An?Ae!==null?k?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Ve,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?be&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ee.width,Ee.height,Ae,Ze,Ee.data):t.texImage2D(i.TEXTURE_2D,fe,Ve,Ee.width,Ee.height,0,Ae,Ze,Ee.data)}else if(y.isDataArrayTexture)if(k){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ve,me.width,me.height,me.depth),be)if(y.layerUpdates.size>0){let fe=Xu(me.width,me.height,y.format,y.type);for(let oe of y.layerUpdates){let Oe=me.data.subarray(oe*fe/me.data.BYTES_PER_ELEMENT,(oe+1)*fe/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,me.width,me.height,1,Ae,Ze,Oe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ae,Ze,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,me.width,me.height,me.depth,0,Ae,Ze,me.data);else if(y.isData3DTexture)k?(ge&&t.texStorage3D(i.TEXTURE_3D,Le,Ve,me.width,me.height,me.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ae,Ze,me.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,me.width,me.height,me.depth,0,Ae,Ze,me.data);else if(y.isFramebufferTexture){if(ge)if(k)t.texStorage2D(i.TEXTURE_2D,Le,Ve,me.width,me.height);else{let fe=me.width,oe=me.height;for(let Oe=0;Oe<Le;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,Ve,fe,oe,0,Ae,Ze,null),fe>>=1,oe>>=1}}else if(tt.length>0){if(k&&ge){let fe=Re(tt[0]);t.texStorage2D(i.TEXTURE_2D,Le,Ve,fe.width,fe.height)}for(let fe=0,oe=tt.length;fe<oe;fe++)Ee=tt[fe],k?be&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ae,Ze,Ee):t.texImage2D(i.TEXTURE_2D,fe,Ve,Ae,Ze,Ee);y.generateMipmaps=!1}else if(k){if(ge){let fe=Re(me);t.texStorage2D(i.TEXTURE_2D,Le,Ve,fe.width,fe.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ze,me)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ae,Ze,me);v(y)&&p(J),Be.__version=te.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function re(I,y,N){if(y.image.length!==6)return;let J=Ge(I,y),ae=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+N);let te=n.get(ae);if(ae.version!==te.__version||J===!0){t.activeTexture(i.TEXTURE0+N);let Be=ht.getPrimaries(ht.workingColorSpace),xe=y.colorSpace===_i?null:ht.getPrimaries(y.colorSpace),ke=y.colorSpace===_i||Be===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ze=y.isCompressedTexture||y.image[0].isCompressedTexture,me=y.image[0]&&y.image[0].isDataTexture,Ae=[];for(let oe=0;oe<6;oe++)!ze&&!me?Ae[oe]=x(y.image[oe],!0,r.maxCubemapSize):Ae[oe]=me?y.image[oe].image:y.image[oe],Ae[oe]=ue(y,Ae[oe]);let Ze=Ae[0],Ve=s.convert(y.format,y.colorSpace),Ee=s.convert(y.type),tt=S(y.internalFormat,Ve,Ee,y.colorSpace),k=y.isVideoTexture!==!0,ge=te.__version===void 0||J===!0,be=ae.dataReady,Le=_(y,Ze);De(i.TEXTURE_CUBE_MAP,y);let fe;if(ze){k&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,tt,Ze.width,Ze.height);for(let oe=0;oe<6;oe++){fe=Ae[oe].mipmaps;for(let Oe=0;Oe<fe.length;Oe++){let Qe=fe[Oe];y.format!==An?Ve!==null?k?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Oe,0,0,Qe.width,Qe.height,Ve,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Oe,tt,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Oe,0,0,Qe.width,Qe.height,Ve,Ee,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Oe,tt,Qe.width,Qe.height,0,Ve,Ee,Qe.data)}}}else{if(fe=y.mipmaps,k&&ge){fe.length>0&&Le++;let oe=Re(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,tt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(me){k?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ae[oe].width,Ae[oe].height,Ve,Ee,Ae[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,tt,Ae[oe].width,Ae[oe].height,0,Ve,Ee,Ae[oe].data);for(let Oe=0;Oe<fe.length;Oe++){let At=fe[Oe].image[oe].image;k?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Oe+1,0,0,At.width,At.height,Ve,Ee,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Oe+1,tt,At.width,At.height,0,Ve,Ee,At.data)}}else{k?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ve,Ee,Ae[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,tt,Ve,Ee,Ae[oe]);for(let Oe=0;Oe<fe.length;Oe++){let Qe=fe[Oe];k?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Oe+1,0,0,Ve,Ee,Qe.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Oe+1,tt,Ve,Ee,Qe.image[oe])}}}v(y)&&p(i.TEXTURE_CUBE_MAP),te.__version=ae.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function q(I,y,N,J,ae,te){let Be=s.convert(N.format,N.colorSpace),xe=s.convert(N.type),ke=S(N.internalFormat,Be,xe,N.colorSpace),ze=n.get(y),me=n.get(N);if(me.__renderTarget=y,!ze.__hasExternalTextures){let Ae=Math.max(1,y.width>>te),Ze=Math.max(1,y.height>>te);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,te,ke,Ae,Ze,y.depth,0,Be,xe,null):t.texImage2D(ae,te,ke,Ae,Ze,0,Be,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),O(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ae,me.__webglTexture,0,ne(y)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ae,me.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(I,y,N){if(i.bindRenderbuffer(i.RENDERBUFFER,I),y.depthBuffer){let J=y.depthTexture,ae=J&&J.isDepthTexture?J.type:null,te=g(y.stencilBuffer,ae),Be=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=ne(y);O(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,te,y.width,y.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,te,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,te,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,I)}else{let J=y.textures;for(let ae=0;ae<J.length;ae++){let te=J[ae],Be=s.convert(te.format,te.colorSpace),xe=s.convert(te.type),ke=S(te.internalFormat,Be,xe,te.colorSpace),ze=ne(y);N&&O(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,ke,y.width,y.height):O(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,ke,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ke,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(I,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);let ae=J.__webglTexture,te=ne(y);if(y.depthTexture.format===Hs)O(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(y.depthTexture.format===ro)O(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function ye(I){let y=n.get(I),N=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",ae)};J.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=J}if(I.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?le(y.__webglFramebuffer[0],I):le(y.__webglFramebuffer,I)}else if(N){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),_e(y.__webglDepthbuffer[J],I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,te)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),_e(y.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function L(I,y,N){let J=n.get(I);y!==void 0&&q(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&ye(I)}function C(I){let y=I.texture,N=n.get(I),J=n.get(y);I.addEventListener("dispose",E);let ae=I.textures,te=I.isWebGLCubeRenderTarget===!0,Be=ae.length>1;if(Be||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,o.memory.textures++),te){N.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[xe]=[];for(let ke=0;ke<y.mipmaps.length;ke++)N.__webglFramebuffer[xe][ke]=i.createFramebuffer()}else N.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let xe=0;xe<y.mipmaps.length;xe++)N.__webglFramebuffer[xe]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Be)for(let xe=0,ke=ae.length;xe<ke;xe++){let ze=n.get(ae[xe]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&O(I)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let xe=0;xe<ae.length;xe++){let ke=ae[xe];N.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[xe]);let ze=s.convert(ke.format,ke.colorSpace),me=s.convert(ke.type),Ae=S(ke.internalFormat,ze,me,ke.colorSpace,I.isXRRenderTarget===!0),Ze=ne(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ae,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,N.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(N.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),De(i.TEXTURE_CUBE_MAP,y);for(let xe=0;xe<6;xe++)if(y.mipmaps&&y.mipmaps.length>0)for(let ke=0;ke<y.mipmaps.length;ke++)q(N.__webglFramebuffer[xe][ke],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke);else q(N.__webglFramebuffer[xe],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);v(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let xe=0,ke=ae.length;xe<ke;xe++){let ze=ae[xe],me=n.get(ze),Ae=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ae=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,me.__webglTexture),De(Ae,ze),q(N.__webglFramebuffer,I,ze,i.COLOR_ATTACHMENT0+xe,Ae,0),v(ze)&&p(Ae)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,J.__webglTexture),De(xe,y),y.mipmaps&&y.mipmaps.length>0)for(let ke=0;ke<y.mipmaps.length;ke++)q(N.__webglFramebuffer[ke],I,y,i.COLOR_ATTACHMENT0,xe,ke);else q(N.__webglFramebuffer,I,y,i.COLOR_ATTACHMENT0,xe,0);v(y)&&p(xe),t.unbindTexture()}I.depthBuffer&&ye(I)}function H(I){let y=I.textures;for(let N=0,J=y.length;N<J;N++){let ae=y[N];if(v(ae)){let te=M(I),Be=n.get(ae).__webglTexture;t.bindTexture(te,Be),p(te),t.unbindTexture()}}}let Y=[],Z=[];function Q(I){if(I.samples>0){if(O(I)===!1){let y=I.textures,N=I.width,J=I.height,ae=i.COLOR_BUFFER_BIT,te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(I),xe=y.length>1;if(xe)for(let ze=0;ze<y.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let ke=I.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let ze=0;ze<y.length;ze++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[ze]);let me=n.get(y[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,N,J,0,0,N,J,ae,i.NEAREST),c===!0&&(Y.length=0,Z.length=0,Y.push(i.COLOR_ATTACHMENT0+ze),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Y.push(te),Z.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let ze=0;ze<y.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Be.__webglColorRenderbuffer[ze]);let me=n.get(y[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ne(I){return Math.min(r.maxSamples,I.samples)}function O(I){let y=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function pe(I){let y=o.render.frame;h.get(I)!==y&&(h.set(I,y),I.update())}function ue(I,y){let N=I.colorSpace,J=I.format,ae=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||N!==$r&&N!==_i&&(ht.getTransfer(N)===vt?(J!==An||ae!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),y}function Re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=R,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=ee,this.setTextureCube=z,this.rebindTextures=L,this.setupRenderTarget=C,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=q,this.useMultisampledRTT=O}function vy(i,e){function t(n,r=_i){let s,o=ht.getTransfer(r);if(n===xi)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Iu)return i.BYTE;if(n===Du)return i.SHORT;if(n===to)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===no)return i.HALF_FLOAT;if(n===Nu)return i.ALPHA;if(n===Fu)return i.RGB;if(n===An)return i.RGBA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===ro)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===ku)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===_l||n===yl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vl||n===_l)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===yl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bl||n===Sl||n===Ml||n===Tl||n===El||n===wl||n===Al||n===Cl||n===Rl||n===Pl||n===Il||n===Dl||n===Ll||n===Ul)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Fl||n===kl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Nl)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===Bl||n===zl||n===Vl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ol)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:_y,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},of=class extends $i{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",v=new sf,p={},M=t.getContextAttributes(),S=null,g=null,_=[],b=[],E=new Ne,A=null,T=new gn;T.viewport=new Ft;let w=new gn;w.viewport=new Ft;let D=[T,w],R=new Jc,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=_[$];return re===void 0&&(re=new $s,_[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=_[$];return re===void 0&&(re=new $s,_[$]=re),re.getGripSpace()},this.getHand=function($){let re=_[$];return re===void 0&&(re=new $s,_[$]=re),re.getHandSpace()};function W($){let re=b.indexOf($.inputSource);if(re===-1)return;let q=_[re];q!==void 0&&(q.update($.inputSource,$.frame,l||o),q.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",ee);for(let $=0;$<_.length;$++){let re=b[$];re!==null&&(b[$]=null,_[$].disconnect(re))}U=null,B=null,v.reset();for(let $ in p)delete p[$];e.setRenderTarget(S),d=null,f=null,u=null,r=null,g=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",X),r.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,_e=null,le=null;M.depth&&(le=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=M.stencil?ro:Hs,_e=M.stencil?io:Ii);let ye={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ye),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),g=new ti(f.textureWidth,f.textureHeight,{format:An,type:xi,depthTexture:new Jr(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,q),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new ti(d.framebufferWidth,d.framebufferHeight,{format:An,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Me.setContext(r),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ee($){for(let re=0;re<$.removed.length;re++){let q=$.removed[re],_e=b.indexOf(q);_e>=0&&(b[_e]=null,_[_e].disconnect(q))}for(let re=0;re<$.added.length;re++){let q=$.added[re],_e=b.indexOf(q);if(_e===-1){for(let ye=0;ye<_.length;ye++)if(ye>=b.length){b.push(q),_e=ye;break}else if(b[ye]===null){b[ye]=q,_e=ye;break}if(_e===-1)break}let le=_[_e];le&&le.connect(q)}}let z=new F,ie=new F;function he($,re,q){z.setFromMatrixPosition(re.matrixWorld),ie.setFromMatrixPosition(q.matrixWorld);let _e=z.distanceTo(ie),le=re.projectionMatrix.elements,ye=q.projectionMatrix.elements,L=le[14]/(le[10]-1),C=le[14]/(le[10]+1),H=(le[9]+1)/le[5],Y=(le[9]-1)/le[5],Z=(le[8]-1)/le[0],Q=(ye[8]+1)/ye[0],ne=L*Z,O=L*Q,pe=_e/(-Z+Q),ue=pe*-Z;if(re.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ue),$.translateZ(pe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),le[10]===-1)$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Re=L+pe,I=C+pe,y=ne-ue,N=O+(_e-ue),J=H*C/I*Re,ae=Y*C/I*Re;$.projectionMatrix.makePerspective(y,N,J,ae,Re,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function se($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let re=$.near,q=$.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(q=v.depthFar)),R.near=w.near=T.near=re,R.far=w.far=T.far=q,(U!==R.near||B!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),U=R.near,B=R.far),R.layers.mask=$.layers.mask|6,T.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let _e=$.parent,le=R.cameras;se(R,_e);for(let ye=0;ye<le.length;ye++)se(le[ye],_e);le.length===2?he(R,T,w):R.projectionMatrix.copy(T.projectionMatrix),De($,R,_e)};function De($,re,q){q===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(q.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Sc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function($){return p[$]};let Ge=null;function He($,re){if(h=re.getViewerPose(l||o),m=re,h!==null){let q=h.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let _e=!1;q.length!==R.cameras.length&&(R.cameras.length=0,_e=!0);for(let C=0;C<q.length;C++){let H=q[C],Y=null;if(d!==null)Y=d.getViewport(H);else{let Q=u.getViewSubImage(f,H);Y=Q.viewport,C===0&&(e.setRenderTargetTextures(g,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(g))}let Z=D[C];Z===void 0&&(Z=new gn,Z.layers.enable(C),Z.viewport=new Ft,D[C]=Z),Z.matrix.fromArray(H.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(H.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Y.x,Y.y,Y.width,Y.height),C===0&&(R.matrix.copy(Z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),_e===!0&&R.cameras.push(Z)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let C=u.getDepthInformation(q[0]);C&&C.isValid&&C.texture&&v.init(C,r.renderState)}if(le&&le.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<q.length;C++){let H=q[C].camera;if(H){let Y=p[H];Y||(Y=new ea,p[H]=Y);let Z=u.getCameraImage(H);Y.sourceTexture=Z}}}}for(let q=0;q<_.length;q++){let _e=b[q],le=_[q];_e!==null&&le!==void 0&&le.update(_e,re,l||o)}Ge&&Ge($,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),m=null}let Me=new wm;Me.setAnimationLoop(He),this.setAnimationLoop=function($){Ge=$},this.dispose=function(){}}},cs=new an,by=new gt;function Sy(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,Vu(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function r(v,p,M,S,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(v,p):p.isMeshToonMaterial?(s(v,p),u(v,p)):p.isMeshPhongMaterial?(s(v,p),h(v,p)):p.isMeshStandardMaterial?(s(v,p),f(v,p),p.isMeshPhysicalMaterial&&d(v,p,g)):p.isMeshMatcapMaterial?(s(v,p),m(v,p)):p.isMeshDepthMaterial?s(v,p):p.isMeshDistanceMaterial?(s(v,p),x(v,p)):p.isMeshNormalMaterial?s(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?c(v,p,M,S):p.isSpriteMaterial?l(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===fn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===fn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let M=e.get(p),S=M.envMap,g=M.envMapRotation;S&&(v.envMap.value=S,cs.copy(g),cs.x*=-1,cs.y*=-1,cs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),v.envMapRotation.value.setFromMatrix4(by.makeRotationFromEuler(cs)),v.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,M,S){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*M,v.scale.value=S*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function l(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function u(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function d(v,p,M){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,p){p.matcap&&(v.matcap.value=p.matcap)}function x(v,p){let M=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function My(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){let g=S.program;n.uniformBlockBinding(M,g)}function l(M,S){let g=r[M.id];g===void 0&&(m(M),g=h(M),r[M.id]=g,M.addEventListener("dispose",v));let _=S.program;n.updateUBOMapping(M,_);let b=e.render.frame;s[M.id]!==b&&(f(M),s[M.id]=b)}function h(M){let S=u();M.__bindingPointIndex=S;let g=i.createBuffer(),_=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,g),g}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let S=r[M.id],g=M.uniforms,_=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,E=g.length;b<E;b++){let A=Array.isArray(g[b])?g[b]:[g[b]];for(let T=0,w=A.length;T<w;T++){let D=A[T];if(d(D,b,T,_)===!0){let R=D.__offset,U=Array.isArray(D.value)?D.value:[D.value],B=0;for(let W=0;W<U.length;W++){let X=U[W],ee=x(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,R+B,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,B),B+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,S,g,_){let b=M.value,E=S+"_"+g;if(_[E]===void 0)return typeof b=="number"||typeof b=="boolean"?_[E]=b:_[E]=b.clone(),!0;{let A=_[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return _[E]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function m(M){let S=M.uniforms,g=0,_=16;for(let E=0,A=S.length;E<A;E++){let T=Array.isArray(S[E])?S[E]:[S[E]];for(let w=0,D=T.length;w<D;w++){let R=T[w],U=Array.isArray(R.value)?R.value:[R.value];for(let B=0,W=U.length;B<W;B++){let X=U[B],ee=x(X),z=g%_,ie=z%ee.boundary,he=z+ie;g+=ie,he!==0&&_-he<ee.storage&&(g+=_-he),R.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=g,g+=ee.storage}}}let b=g%_;return b>0&&(g+=_-b),M.__size=g,M.__cache={},this}function x(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function v(M){let S=M.target;S.removeEventListener("dispose",v);let g=o.indexOf(S.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Yl=class{constructor(e={}){let{canvas:t=jp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),v=null,p=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,_=!1;this._outputColorSpace=Dt;let b=0,E=0,A=null,T=-1,w=null,D=new Ft,R=new Ft,U=null,B=new Ye(0),W=0,X=t.width,ee=t.height,z=1,ie=null,he=null,se=new Ft(0,0,X,ee),De=new Ft(0,0,X,ee),Ge=!1,He=new Js,Me=!1,$=!1,re=new gt,q=new F,_e=new Ft,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function L(){return A===null?z:1}let C=n;function H(P,V){return t.getContext(P,V)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",fe,!1),C===null){let V="webgl2";if(C=H(V,P),C===null)throw H(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Y,Z,Q,ne,O,pe,ue,Re,I,y,N,J,ae,te,Be,xe,ke,ze,me,Ae,Ze,Ve,Ee,tt;function k(){Y=new Vv(C),Y.init(),Ve=new vy(C,Y),Z=new Uv(C,Y,e,Ve),Q=new gy(C,Y),Z.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),ne=new Wv(C),O=new iy,pe=new xy(C,Y,Q,O,Z,Ve,ne),ue=new Fv(g),Re=new zv(g),I=new Jg(C),Ee=new Dv(C,I),y=new Gv(C,I,ne,Ee),N=new qv(C,y,I,ne),me=new Xv(C,Z,pe),xe=new Nv(O),J=new ny(g,ue,Re,Y,Z,Ee,xe),ae=new Sy(g,O),te=new sy,Be=new uy(Y),ze=new Iv(g,ue,Re,Q,N,d,c),ke=new py(g,N,Z),tt=new My(C,ne,Z,Q),Ae=new Lv(C,Y,ne),Ze=new Hv(C,Y,ne),ne.programs=J.programs,g.capabilities=Z,g.extensions=Y,g.properties=O,g.renderLists=te,g.shadowMap=ke,g.state=Q,g.info=ne}k();let ge=new of(g,C);this.xr=ge,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let P=Y.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Y.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(X,ee,!1))},this.getSize=function(P){return P.set(X,ee)},this.setSize=function(P,V,K=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=P,ee=V,t.width=Math.floor(P*z),t.height=Math.floor(V*z),K===!0&&(t.style.width=P+"px",t.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(X*z,ee*z).floor()},this.setDrawingBufferSize=function(P,V,K){X=P,ee=V,z=K,t.width=Math.floor(P*K),t.height=Math.floor(V*K),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(D)},this.getViewport=function(P){return P.copy(se)},this.setViewport=function(P,V,K,j){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,V,K,j),Q.viewport(D.copy(se).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(De)},this.setScissor=function(P,V,K,j){P.isVector4?De.set(P.x,P.y,P.z,P.w):De.set(P,V,K,j),Q.scissor(R.copy(De).multiplyScalar(z).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(P){Q.setScissorTest(Ge=P)},this.setOpaqueSort=function(P){ie=P},this.setTransparentSort=function(P){he=P},this.getClearColor=function(P){return P.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,K=!0){let j=0;if(P){let G=!1;if(A!==null){let de=A.texture.format;G=de===dl||de===fl||de===ul}if(G){let de=A.texture.type,we=de===xi||de===Ii||de===to||de===io||de===cl||de===ll,Fe=ze.getClearColor(),Pe=ze.getClearAlpha(),qe=Fe.r,Je=Fe.g,We=Fe.b;we?(m[0]=qe,m[1]=Je,m[2]=We,m[3]=Pe,C.clearBufferuiv(C.COLOR,0,m)):(x[0]=qe,x[1]=Je,x[2]=We,x[3]=Pe,C.clearBufferiv(C.COLOR,0,x))}else j|=C.COLOR_BUFFER_BIT}V&&(j|=C.DEPTH_BUFFER_BIT),K&&(j|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ze.dispose(),te.dispose(),Be.dispose(),O.dispose(),ue.dispose(),Re.dispose(),N.dispose(),Ee.dispose(),tt.dispose(),J.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Mi),ge.removeEventListener("sessionend",Sd),Ur.stop()};function be(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let P=ne.autoReset,V=ke.enabled,K=ke.autoUpdate,j=ke.needsUpdate,G=ke.type;k(),ne.autoReset=P,ke.enabled=V,ke.autoUpdate=K,ke.needsUpdate=j,ke.type=G}function fe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function oe(P){let V=P.target;V.removeEventListener("dispose",oe),Oe(V)}function Oe(P){Qe(P),O.remove(P)}function Qe(P){let V=O.get(P).programs;V!==void 0&&(V.forEach(function(K){J.releaseProgram(K)}),P.isShaderMaterial&&J.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,K,j,G,de){V===null&&(V=le);let we=G.isMesh&&G.matrixWorld.determinant()<0,Fe=L0(P,V,K,j,G);Q.setMaterial(j,we);let Pe=K.index,qe=1;if(j.wireframe===!0){if(Pe=y.getWireframeAttribute(K),Pe===void 0)return;qe=2}let Je=K.drawRange,We=K.attributes.position,ct=Je.start*qe,bt=(Je.start+Je.count)*qe;de!==null&&(ct=Math.max(ct,de.start*qe),bt=Math.min(bt,(de.start+de.count)*qe)),Pe!==null?(ct=Math.max(ct,0),bt=Math.min(bt,Pe.count)):We!=null&&(ct=Math.max(ct,0),bt=Math.min(bt,We.count));let Ot=bt-ct;if(Ot<0||Ot===1/0)return;Ee.setup(G,j,Fe,K,Pe);let Rt,Mt=Ae;if(Pe!==null&&(Rt=I.get(Pe),Mt=Ze,Mt.setIndex(Rt)),G.isMesh)j.wireframe===!0?(Q.setLineWidth(j.wireframeLinewidth*L()),Mt.setMode(C.LINES)):Mt.setMode(C.TRIANGLES);else if(G.isLine){let Xe=j.linewidth;Xe===void 0&&(Xe=1),Q.setLineWidth(Xe*L()),G.isLineSegments?Mt.setMode(C.LINES):G.isLineLoop?Mt.setMode(C.LINE_LOOP):Mt.setMode(C.LINE_STRIP)}else G.isPoints?Mt.setMode(C.POINTS):G.isSprite&&Mt.setMode(C.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))Mt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Xe=G._multiDrawStarts,Ut=G._multiDrawCounts,ut=G._multiDrawCount,Bn=Pe?I.get(Pe).bytesPerElement:1,Ts=O.get(j).currentProgram.getUniforms();for(let zn=0;zn<ut;zn++)Ts.setValue(C,"_gl_DrawID",zn),Mt.render(Xe[zn]/Bn,Ut[zn])}else if(G.isInstancedMesh)Mt.renderInstances(ct,Ot,G.count);else if(K.isInstancedBufferGeometry){let Xe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ut=Math.min(K.instanceCount,Xe);Mt.renderInstances(ct,Ot,Ut)}else Mt.render(ct,Ot)};function At(P,V,K){P.transparent===!0&&P.side===Gt&&P.forceSinglePass===!1?(P.side=fn,P.needsUpdate=!0,Ba(P,V,K),P.side=fi,P.needsUpdate=!0,Ba(P,V,K),P.side=Gt):Ba(P,V,K)}this.compile=function(P,V,K=null){K===null&&(K=P),p=Be.get(K),p.init(V),S.push(p),K.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),P!==K&&P.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let j=new Set;return P.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let de=G.material;if(de)if(Array.isArray(de))for(let we=0;we<de.length;we++){let Fe=de[we];At(Fe,K,G),j.add(Fe)}else At(de,K,G),j.add(de)}),p=S.pop(),j},this.compileAsync=function(P,V,K=null){let j=this.compile(P,V,K);return new Promise(G=>{function de(){if(j.forEach(function(we){O.get(we).currentProgram.isReady()&&j.delete(we)}),j.size===0){G(P);return}setTimeout(de,10)}Y.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let mt=null;function Vi(P){mt&&mt(P)}function Mi(){Ur.stop()}function Sd(){Ur.start()}let Ur=new wm;Ur.setAnimationLoop(Vi),typeof self<"u"&&Ur.setContext(self),this.setAnimationLoop=function(P){mt=P,ge.setAnimationLoop(P),P===null?Ur.stop():Ur.start()},ge.addEventListener("sessionstart",Mi),ge.addEventListener("sessionend",Sd),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(V),V=ge.getCamera()),P.isScene===!0&&P.onBeforeRender(g,P,V,A),p=Be.get(P,S.length),p.init(V),S.push(p),re.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),He.setFromProjectionMatrix(re,hi,V.reversedDepth),$=this.localClippingEnabled,Me=xe.init(this.clippingPlanes,$),v=te.get(P,M.length),v.init(),M.push(v),ge.enabled===!0&&ge.isPresenting===!0){let de=g.xr.getDepthSensingMesh();de!==null&&Uh(de,V,-1/0,g.sortObjects)}Uh(P,V,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort(ie,he),ye=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ye&&ze.addToRenderList(v,P),this.info.render.frame++,Me===!0&&xe.beginShadows();let K=p.state.shadowsArray;ke.render(K,P,V),Me===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=v.opaque,G=v.transmissive;if(p.setupLights(),V.isArrayCamera){let de=V.cameras;if(G.length>0)for(let we=0,Fe=de.length;we<Fe;we++){let Pe=de[we];Td(j,G,P,Pe)}ye&&ze.render(P);for(let we=0,Fe=de.length;we<Fe;we++){let Pe=de[we];Md(v,P,Pe,Pe.viewport)}}else G.length>0&&Td(j,G,P,V),ye&&ze.render(P),Md(v,P,V);A!==null&&E===0&&(pe.updateMultisampleRenderTarget(A),pe.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(g,P,V),Ee.resetDefaultState(),T=-1,w=null,S.pop(),S.length>0?(p=S[S.length-1],Me===!0&&xe.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function Uh(P,V,K,j){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||He.intersectsSprite(P)){j&&_e.setFromMatrixPosition(P.matrixWorld).applyMatrix4(re);let we=N.update(P),Fe=P.material;Fe.visible&&v.push(P,we,Fe,K,_e.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||He.intersectsObject(P))){let we=N.update(P),Fe=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),_e.copy(P.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),_e.copy(we.boundingSphere.center)),_e.applyMatrix4(P.matrixWorld).applyMatrix4(re)),Array.isArray(Fe)){let Pe=we.groups;for(let qe=0,Je=Pe.length;qe<Je;qe++){let We=Pe[qe],ct=Fe[We.materialIndex];ct&&ct.visible&&v.push(P,we,ct,K,_e.z,We)}}else Fe.visible&&v.push(P,we,Fe,K,_e.z,null)}}let de=P.children;for(let we=0,Fe=de.length;we<Fe;we++)Uh(de[we],V,K,j)}function Md(P,V,K,j){let G=P.opaque,de=P.transmissive,we=P.transparent;p.setupLightsView(K),Me===!0&&xe.setGlobalState(g.clippingPlanes,K),j&&Q.viewport(D.copy(j)),G.length>0&&Oa(G,V,K),de.length>0&&Oa(de,V,K),we.length>0&&Oa(we,V,K),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Td(P,V,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new ti(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?no:xi,minFilter:wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let de=p.state.transmissionRenderTarget[j.id],we=j.viewport||D;de.setSize(we.z*g.transmissionResolutionScale,we.w*g.transmissionResolutionScale);let Fe=g.getRenderTarget(),Pe=g.getActiveCubeFace(),qe=g.getActiveMipmapLevel();g.setRenderTarget(de),g.getClearColor(B),W=g.getClearAlpha(),W<1&&g.setClearColor(16777215,.5),g.clear(),ye&&ze.render(K);let Je=g.toneMapping;g.toneMapping=Ji;let We=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Me===!0&&xe.setGlobalState(g.clippingPlanes,j),Oa(P,K,j),pe.updateMultisampleRenderTarget(de),pe.updateRenderTargetMipmap(de),Y.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let bt=0,Ot=V.length;bt<Ot;bt++){let Rt=V[bt],Mt=Rt.object,Xe=Rt.geometry,Ut=Rt.material,ut=Rt.group;if(Ut.side===Gt&&Mt.layers.test(j.layers)){let Bn=Ut.side;Ut.side=fn,Ut.needsUpdate=!0,Ed(Mt,K,j,Xe,Ut,ut),Ut.side=Bn,Ut.needsUpdate=!0,ct=!0}}ct===!0&&(pe.updateMultisampleRenderTarget(de),pe.updateRenderTargetMipmap(de))}g.setRenderTarget(Fe,Pe,qe),g.setClearColor(B,W),We!==void 0&&(j.viewport=We),g.toneMapping=Je}function Oa(P,V,K){let j=V.isScene===!0?V.overrideMaterial:null;for(let G=0,de=P.length;G<de;G++){let we=P[G],Fe=we.object,Pe=we.geometry,qe=we.group,Je=we.material;Je.allowOverride===!0&&j!==null&&(Je=j),Fe.layers.test(K.layers)&&Ed(Fe,V,K,Pe,Je,qe)}}function Ed(P,V,K,j,G,de){P.onBeforeRender(g,V,K,j,G,de),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),G.onBeforeRender(g,V,K,j,P,de),G.transparent===!0&&G.side===Gt&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,g.renderBufferDirect(K,V,j,G,P,de),G.side=fi,G.needsUpdate=!0,g.renderBufferDirect(K,V,j,G,P,de),G.side=Gt):g.renderBufferDirect(K,V,j,G,P,de),P.onAfterRender(g,V,K,j,G,de)}function Ba(P,V,K){V.isScene!==!0&&(V=le);let j=O.get(P),G=p.state.lights,de=p.state.shadowsArray,we=G.state.version,Fe=J.getParameters(P,G.state,de,V,K),Pe=J.getProgramCacheKey(Fe),qe=j.programs;j.environment=P.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(P.isMeshStandardMaterial?Re:ue).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,qe===void 0&&(P.addEventListener("dispose",oe),qe=new Map,j.programs=qe);let Je=qe.get(Pe);if(Je!==void 0){if(j.currentProgram===Je&&j.lightsStateVersion===we)return Ad(P,Fe),Je}else Fe.uniforms=J.getUniforms(P),P.onBeforeCompile(Fe,g),Je=J.acquireProgram(Fe,Pe),qe.set(Pe,Je),j.uniforms=Fe.uniforms;let We=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(We.clippingPlanes=xe.uniform),Ad(P,Fe),j.needsLights=N0(P),j.lightsStateVersion=we,j.needsLights&&(We.ambientLightColor.value=G.state.ambient,We.lightProbe.value=G.state.probe,We.directionalLights.value=G.state.directional,We.directionalLightShadows.value=G.state.directionalShadow,We.spotLights.value=G.state.spot,We.spotLightShadows.value=G.state.spotShadow,We.rectAreaLights.value=G.state.rectArea,We.ltc_1.value=G.state.rectAreaLTC1,We.ltc_2.value=G.state.rectAreaLTC2,We.pointLights.value=G.state.point,We.pointLightShadows.value=G.state.pointShadow,We.hemisphereLights.value=G.state.hemi,We.directionalShadowMap.value=G.state.directionalShadowMap,We.directionalShadowMatrix.value=G.state.directionalShadowMatrix,We.spotShadowMap.value=G.state.spotShadowMap,We.spotLightMatrix.value=G.state.spotLightMatrix,We.spotLightMap.value=G.state.spotLightMap,We.pointShadowMap.value=G.state.pointShadowMap,We.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=Je,j.uniformsList=null,Je}function wd(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=ao.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Ad(P,V){let K=O.get(P);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function L0(P,V,K,j,G){V.isScene!==!0&&(V=le),pe.resetTextureUnits();let de=V.fog,we=j.isMeshStandardMaterial?V.environment:null,Fe=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:$r,Pe=(j.isMeshStandardMaterial?Re:ue).get(j.envMap||we),qe=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Je=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),We=!!K.morphAttributes.position,ct=!!K.morphAttributes.normal,bt=!!K.morphAttributes.color,Ot=Ji;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ot=g.toneMapping);let Rt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Mt=Rt!==void 0?Rt.length:0,Xe=O.get(j),Ut=p.state.lights;if(Me===!0&&($===!0||P!==w)){let Mn=P===w&&j.id===T;xe.setState(j,P,Mn)}let ut=!1;j.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Ut.state.version||Xe.outputColorSpace!==Fe||G.isBatchedMesh&&Xe.batching===!1||!G.isBatchedMesh&&Xe.batching===!0||G.isBatchedMesh&&Xe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Xe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Xe.instancing===!1||!G.isInstancedMesh&&Xe.instancing===!0||G.isSkinnedMesh&&Xe.skinning===!1||!G.isSkinnedMesh&&Xe.skinning===!0||G.isInstancedMesh&&Xe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Xe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Xe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Xe.instancingMorph===!1&&G.morphTexture!==null||Xe.envMap!==Pe||j.fog===!0&&Xe.fog!==de||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==xe.numPlanes||Xe.numIntersection!==xe.numIntersection)||Xe.vertexAlphas!==qe||Xe.vertexTangents!==Je||Xe.morphTargets!==We||Xe.morphNormals!==ct||Xe.morphColors!==bt||Xe.toneMapping!==Ot||Xe.morphTargetsCount!==Mt)&&(ut=!0):(ut=!0,Xe.__version=j.version);let Bn=Xe.currentProgram;ut===!0&&(Bn=Ba(j,V,G));let Ts=!1,zn=!1,Ro=!1,Nt=Bn.getUniforms(),Jn=Xe.uniforms;if(Q.useProgram(Bn.program)&&(Ts=!0,zn=!0,Ro=!0),j.id!==T&&(T=j.id,zn=!0),Ts||w!==P){Q.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Nt.setValue(C,"projectionMatrix",P.projectionMatrix),Nt.setValue(C,"viewMatrix",P.matrixWorldInverse);let Dn=Nt.map.cameraPosition;Dn!==void 0&&Dn.setValue(C,q.setFromMatrixPosition(P.matrixWorld)),Z.logarithmicDepthBuffer&&Nt.setValue(C,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Nt.setValue(C,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,zn=!0,Ro=!0)}if(G.isSkinnedMesh){Nt.setOptional(C,G,"bindMatrix"),Nt.setOptional(C,G,"bindMatrixInverse");let Mn=G.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Nt.setValue(C,"boneTexture",Mn.boneTexture,pe))}G.isBatchedMesh&&(Nt.setOptional(C,G,"batchingTexture"),Nt.setValue(C,"batchingTexture",G._matricesTexture,pe),Nt.setOptional(C,G,"batchingIdTexture"),Nt.setValue(C,"batchingIdTexture",G._indirectTexture,pe),Nt.setOptional(C,G,"batchingColorTexture"),G._colorsTexture!==null&&Nt.setValue(C,"batchingColorTexture",G._colorsTexture,pe));let Kn=K.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&me.update(G,K,Bn),(zn||Xe.receiveShadow!==G.receiveShadow)&&(Xe.receiveShadow=G.receiveShadow,Nt.setValue(C,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Jn.envMap.value=Pe,Jn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(Jn.envMapIntensity.value=V.environmentIntensity),zn&&(Nt.setValue(C,"toneMappingExposure",g.toneMappingExposure),Xe.needsLights&&U0(Jn,Ro),de&&j.fog===!0&&ae.refreshFogUniforms(Jn,de),ae.refreshMaterialUniforms(Jn,j,z,ee,p.state.transmissionRenderTarget[P.id]),ao.upload(C,wd(Xe),Jn,pe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ao.upload(C,wd(Xe),Jn,pe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Nt.setValue(C,"center",G.center),Nt.setValue(C,"modelViewMatrix",G.modelViewMatrix),Nt.setValue(C,"normalMatrix",G.normalMatrix),Nt.setValue(C,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Mn=j.uniformsGroups;for(let Dn=0,Nh=Mn.length;Dn<Nh;Dn++){let Nr=Mn[Dn];tt.update(Nr,Bn),tt.bind(Nr,Bn)}}return Bn}function U0(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function N0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,V,K){let j=O.get(P);j.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),O.get(P.texture).__webglTexture=V,O.get(P.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){let K=O.get(P);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0};let F0=C.createFramebuffer();this.setRenderTarget=function(P,V=0,K=0){A=P,b=V,E=K;let j=!0,G=null,de=!1,we=!1;if(P){let Pe=O.get(P);if(Pe.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(C.FRAMEBUFFER,null),j=!1;else if(Pe.__webglFramebuffer===void 0)pe.setupRenderTarget(P);else if(Pe.__hasExternalTextures)pe.rebindTextures(P,O.get(P.texture).__webglTexture,O.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let We=P.depthTexture;if(Pe.__boundDepthTexture!==We){if(We!==null&&O.has(We)&&(P.width!==We.image.width||P.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(P)}}let qe=P.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(we=!0);let Je=O.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Je[V])?G=Je[V][K]:G=Je[V],de=!0):P.samples>0&&pe.useMultisampledRTT(P)===!1?G=O.get(P).__webglMultisampledFramebuffer:Array.isArray(Je)?G=Je[K]:G=Je,D.copy(P.viewport),R.copy(P.scissor),U=P.scissorTest}else D.copy(se).multiplyScalar(z).floor(),R.copy(De).multiplyScalar(z).floor(),U=Ge;if(K!==0&&(G=F0),Q.bindFramebuffer(C.FRAMEBUFFER,G)&&j&&Q.drawBuffers(P,G),Q.viewport(D),Q.scissor(R),Q.setScissorTest(U),de){let Pe=O.get(P.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pe.__webglTexture,K)}else if(we){let Pe=V;for(let qe=0;qe<P.textures.length;qe++){let Je=O.get(P.textures[qe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+qe,Je.__webglTexture,K,Pe)}}else if(P!==null&&K!==0){let Pe=O.get(P.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pe.__webglTexture,K)}T=-1},this.readRenderTargetPixels=function(P,V,K,j,G,de,we,Fe=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=O.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe){Q.bindFramebuffer(C.FRAMEBUFFER,Pe);try{let qe=P.textures[Fe],Je=qe.format,We=qe.type;if(!Z.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-j&&K>=0&&K<=P.height-G&&(P.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Fe),C.readPixels(V,K,j,G,Ve.convert(Je),Ve.convert(We),de))}finally{let qe=A!==null?O.get(A).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(P,V,K,j,G,de,we,Fe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=O.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe)if(V>=0&&V<=P.width-j&&K>=0&&K<=P.height-G){Q.bindFramebuffer(C.FRAMEBUFFER,Pe);let qe=P.textures[Fe],Je=qe.format,We=qe.type;if(!Z.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ct),C.bufferData(C.PIXEL_PACK_BUFFER,de.byteLength,C.STREAM_READ),P.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Fe),C.readPixels(V,K,j,G,Ve.convert(Je),Ve.convert(We),0);let bt=A!==null?O.get(A).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,bt);let Ot=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Qp(C,Ot,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ct),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,de),C.deleteBuffer(ct),C.deleteSync(Ot),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,K=0){let j=Math.pow(2,-K),G=Math.floor(P.image.width*j),de=Math.floor(P.image.height*j),we=V!==null?V.x:0,Fe=V!==null?V.y:0;pe.setTexture2D(P,0),C.copyTexSubImage2D(C.TEXTURE_2D,K,0,0,we,Fe,G,de),Q.unbindTexture()};let k0=C.createFramebuffer(),O0=C.createFramebuffer();this.copyTextureToTexture=function(P,V,K=null,j=null,G=0,de=null){de===null&&(G!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=G,G=0):de=0);let we,Fe,Pe,qe,Je,We,ct,bt,Ot,Rt=P.isCompressedTexture?P.mipmaps[de]:P.image;if(K!==null)we=K.max.x-K.min.x,Fe=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,qe=K.min.x,Je=K.min.y,We=K.isBox3?K.min.z:0;else{let Kn=Math.pow(2,-G);we=Math.floor(Rt.width*Kn),Fe=Math.floor(Rt.height*Kn),P.isDataArrayTexture?Pe=Rt.depth:P.isData3DTexture?Pe=Math.floor(Rt.depth*Kn):Pe=1,qe=0,Je=0,We=0}j!==null?(ct=j.x,bt=j.y,Ot=j.z):(ct=0,bt=0,Ot=0);let Mt=Ve.convert(V.format),Xe=Ve.convert(V.type),Ut;V.isData3DTexture?(pe.setTexture3D(V,0),Ut=C.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(pe.setTexture2DArray(V,0),Ut=C.TEXTURE_2D_ARRAY):(pe.setTexture2D(V,0),Ut=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,V.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,V.unpackAlignment);let ut=C.getParameter(C.UNPACK_ROW_LENGTH),Bn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ts=C.getParameter(C.UNPACK_SKIP_PIXELS),zn=C.getParameter(C.UNPACK_SKIP_ROWS),Ro=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Rt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Rt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,qe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Je),C.pixelStorei(C.UNPACK_SKIP_IMAGES,We);let Nt=P.isDataArrayTexture||P.isData3DTexture,Jn=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){let Kn=O.get(P),Mn=O.get(V),Dn=O.get(Kn.__renderTarget),Nh=O.get(Mn.__renderTarget);Q.bindFramebuffer(C.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,Nh.__webglFramebuffer);for(let Nr=0;Nr<Pe;Nr++)Nt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,O.get(P).__webglTexture,G,We+Nr),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,O.get(V).__webglTexture,de,Ot+Nr)),C.blitFramebuffer(qe,Je,we,Fe,ct,bt,we,Fe,C.DEPTH_BUFFER_BIT,C.NEAREST);Q.bindFramebuffer(C.READ_FRAMEBUFFER,null),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(G!==0||P.isRenderTargetTexture||O.has(P)){let Kn=O.get(P),Mn=O.get(V);Q.bindFramebuffer(C.READ_FRAMEBUFFER,k0),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,O0);for(let Dn=0;Dn<Pe;Dn++)Nt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Kn.__webglTexture,G,We+Dn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Kn.__webglTexture,G),Jn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Mn.__webglTexture,de,Ot+Dn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Mn.__webglTexture,de),G!==0?C.blitFramebuffer(qe,Je,we,Fe,ct,bt,we,Fe,C.COLOR_BUFFER_BIT,C.NEAREST):Jn?C.copyTexSubImage3D(Ut,de,ct,bt,Ot+Dn,qe,Je,we,Fe):C.copyTexSubImage2D(Ut,de,ct,bt,qe,Je,we,Fe);Q.bindFramebuffer(C.READ_FRAMEBUFFER,null),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Jn?P.isDataTexture||P.isData3DTexture?C.texSubImage3D(Ut,de,ct,bt,Ot,we,Fe,Pe,Mt,Xe,Rt.data):V.isCompressedArrayTexture?C.compressedTexSubImage3D(Ut,de,ct,bt,Ot,we,Fe,Pe,Mt,Rt.data):C.texSubImage3D(Ut,de,ct,bt,Ot,we,Fe,Pe,Mt,Xe,Rt):P.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,de,ct,bt,we,Fe,Mt,Xe,Rt.data):P.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,de,ct,bt,Rt.width,Rt.height,Mt,Rt.data):C.texSubImage2D(C.TEXTURE_2D,de,ct,bt,we,Fe,Mt,Xe,Rt);C.pixelStorei(C.UNPACK_ROW_LENGTH,ut),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Bn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ts),C.pixelStorei(C.UNPACK_SKIP_ROWS,zn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ro),de===0&&V.generateMipmaps&&C.generateMipmap(Ut),Q.unbindTexture()},this.initRenderTarget=function(P){O.get(P).__webglFramebuffer===void 0&&pe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?pe.setTextureCube(P,0):P.isData3DTexture?pe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?pe.setTexture2DArray(P,0):pe.setTexture2D(P,0),Q.unbindTexture()},this.resetState=function(){b=0,E=0,A=null,Q.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function Ty(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new Qr(e.map(s=>new Ne(...s)),32),n=new Lt({uniforms:i,vertexShader:`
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
   }`}),r=new xr(t,n,48);return r.castShadow=!0,r}function Ey(i){let e=new is().copy(new ln(1,1)),t=1392;e.setAttribute("source",new gi(new Float32Array(t*4),4)),e.setAttribute("kind",new gi(new Float32Array(t),1));let n=new Lt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new ft(e,n);return r.renderOrder=3,r}function wy(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,c,l){a*=l/t,c*=l/t;let h=a|0,u=c|0,f=h+1&l-1,d=u+1&l-1,m=a-h,x=c-u;return m*=m*(3-2*m),x*=x*(3-2*x),(n[u*t+h]*(1-m)+n[u*t+f]*m)*(1-x)+(n[d*t+h]*(1-m)+n[d*t+f]*m)*x}for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=(a*t+c)*4;r[l]=255*(.51*s(c,a,8)+.26*s(c,a,16)+.14*s(c,a,32)+.06*s(c,a,64)+.03*s(c,a,128)),r[l+1]=255*s(c,a,64),r[l+2]=255*e(),r[l+3]=255}let o=new mi(r,t,t);return o.wrapS=o.wrapT=di,o.generateMipmaps=!0,o.magFilter=nn,o.minFilter=wn,o.needsUpdate=!0,o}function Ay(i){let e=new Lt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new xr(new ln(4,4).rotateX(-Math.PI/2),e,48)}function Im(i){let e={clock:{value:0},noiseMap:{value:wy()}},t=Ty(e),n=Ey(e),r=Ay(e);for(let c of[t,n,r])c.frustumCulled=!1,i.add(c);let s=[];function o(c,l,h){for(let u=0;u<h;u++){let f=c+(u===2?-.82:u===1?.91:0),d=it(f)+l*(Ct(f)+.5+(u===1?.37:u===2?.72:0)),m=Ce(d,f),x=3.85*Math.sin(d*17.3+f*.8),v=new gt().makeRotationY(x).setPosition(d,m,-f),p=Ce(d+.5,f)-Ce(d-.5,f),M=Ce(d,f-.5)-Ce(d,f+.5),S=new gt().set(1,0,0,d,p,1,M,m+.055,0,0,1,-f,0,0,0,1);s.push({x:d,y:m,s:f,seed:x,drum:v,spill:S})}}for(let c of[6,28,43,57.5,102,125,173])o(c,-1,c===6||c===102?3:2);for(let c of[14.25,32,42,80,124,185])o(c,1,c===14.25?3:2);for(let c=298;c<It;c+=Math.round(145+55*Math.sin(c*8)))Math.abs(c-Math.round(c/1e3)*1e3)>25&&o(c,c%2?1:-1,c%3===1?3:2);for(let c=1e3;c<=It;c+=1e3)for(let l of[-1,1])o(c-4,l,2);s.sort((c,l)=>c.s-l.s);let a=-1/0;return(c,l,h)=>{if(h>0&&(e.clock.value+=h),Math.abs(l.s-a)<8)return;a=l.s;let u=0,f=0,{source:d,kind:m}=n.geometry.attributes;for(let x of s){let{x:v,y:p,s:M,seed:S,drum:g,spill:_}=x;if(!(M<l.s-46)){if(M>l.s+168)break;t.setMatrixAt(u,g),r.setMatrixAt(u,_),u++;for(let b=-12;b<=16;b++)d.setXYZW(f,v,p+.99,-M,S),m.setX(f++,b)}}t.count=r.count=u,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=f,d.needsUpdate=m.needsUpdate=!0}}function Zl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new xt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Dm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=Dm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Dm(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new at(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var st=2106155,kt=1053979,Jl=10266030,ho=16774607,Wn=F,ff=new un({vertexColors:!0,roughness:.58,metalness:.13}),Fm=new cn({vertexColors:!0});function Zt(){let i=[];function e(s,o,a,c,l,h=0,u=0,f=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof h=="object"?s.applyQuaternion(h):s.rotateX(h).rotateY(u).rotateZ(f),s.translate(a,c,l);let d=new Ye(o),m=new Float32Array(s.attributes.position.count*3);for(let x=0;x<m.length;x+=3)d.toArray(m,x);s.setAttribute("color",new at(m,3)),i.push(s)}function t(s,o,a,c,l,h,u,...f){e(new Ri(l,h,u),s,o,a,c,...f)}function n(s,o,a,c,l=7,h=o){let u=new Wn(...c).sub(new Wn(...a));e(new Kr(h,o,u.length(),l),s,...a.map((f,d)=>(f+c[d])/2),new En().setFromUnitVectors(new Wn(0,1,0),u.normalize()))}function r(s=ff){let o=new ft(Zl(i),s);return o.castShadow=s===ff,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var cf=new Map,lf=new Map,km=["07","21","46","13","88"],fs=new un({vertexColors:!0,metalness:.49,roughness:.35}),Om=new un({vertexColors:!0,side:Gt,roughness:.28,metalness:.14}),Bm=new un({vertexColors:!0,roughness:.94});var Cn=2369322,$e=4933961,xa=1184535,Ht=12105391,{PI:_t,sin:wt,cos:Bt}=Math,zm=new Wn(0,1,0),uo={value:null};function Cy(i){if(uo.value&&(!i||uo.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=jl(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let c=t()*s,l=t()*o,h=(t()*39+2)*o/512,u=r.createRadialGradient(c,l,0,c,l,h);u.addColorStop(0,"#9628008a"),u.addColorStop(1,"#3c200000"),r.fillStyle=u,r.fillRect(c-h,l-h,h*2,h*2)}for(let a=0;a<42e3;a++){let c=t()*s,l=t()*o,h=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(c,l,h,h*.63)}for(let a=0;a<(i?1300:550);a++){let c=t()*s,l=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(c,l),r.lineTo(c+t()**3*84+4,l+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=wi,n.colorSpace=_i,uo.value?.dispose(),uo.value=n}function va(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v3-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=uo,n.vertexShader=`varying vec3 vRaidPos;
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
  `),i===Om&&(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 eye=normalize(vViewPosition);
    vec3 reflection=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
    float gloss=pow(1.-max(dot(normal,eye),0.),3.);
    float horizon=reflection.y+.035*sin(reflection.x*13.);
    vec3 tint=mix(vec3(.51,.275,.085),vec3(.63,.83,1.),smoothstep(-.07,.08,horizon));
    tint*=.28+.52*exp(-abs(horizon-.12)*3.8);
    outgoingLight+=tint*(.09+gloss*.48)*(1.-min(1.,patina*3.));
    #include <opaque_fragment>
  `))},t}var Ry=va(ff,.76),Vm=va(fs,.58),Py=va(Om,.69),Iy=va(fs,.93),Kl=va(new un({vertexColors:!0,side:Gt,metalness:.83,roughness:.187}),.24),Dy=Kl.onBeforeCompile;Kl.onBeforeCompile=i=>{Dy(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Ly=new un({vertexColors:!0,metalness:.185,roughness:.27});function us(i,e,t){let n=e.finish(t);return n.castShadow=t!==Fm,i.add(n),n}function Et(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new xt;r.setAttribute("position",new lt(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function jl(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new ni(n);return r.colorSpace=Dt,r.anisotropy=4,r}function Lm(i,e,t,n,r,s,o,a=0,c=0){let l=new ft(new ln(s,o),new un({map:e,roughness:.63}));l.position.set(t,n,r),l.rotation.set(c,a,0,"YXZ"),l.receiveShadow=!0,i.add(l)}function Uy(i,e){let t="#"+e.toString(16).padStart(6,"0");return jl(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,c=(h,u,f,d,m)=>{n.fillStyle=h,n.beginPath(),n.moveTo(u,f),n.lineTo(u+d,f-m),n.lineTo(u+d+68,f-m),n.lineTo(u+73,f),n.fill()};n.fillStyle="#11161a",n.fillRect(0,0,r,s);for(let h=-3;h<35;h++)c("#272728",h*42,510,285,510);n.fillStyle=t,n.fillRect(655,0,370,s);for(let h=-6;h<14;h++)c(h<8?t:h%2?"#e7e3d9":"#171616",h*82,s,412,s);n.fillStyle="#11161a",n.fillRect(0,60,r,328),n.fillStyle="#fff2d3",n.fillRect(34,78,398,290),n.fillStyle="#11161a",n.textAlign="center",n.font="italic 1000 302px sans-serif",n.fillText(km[i],223,331,352),n.textAlign="left",n.fillStyle="#fff9ec",n.font="italic 1000 135px sans-serif",n.fillText("DUST RIOT",459,245,537),n.fillStyle=t,n.font="bold 52px sans-serif",n.fillText("R A L L Y   / /   4 \xD7 4",468,322,505),n.fillStyle="#121415",n.fillRect(28,400,296,62),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(Tt[i].name.toUpperCase()+"   /   SSV",43,444,262),n.fillStyle="#eda32d",n.fillRect(716,397,212,41),n.fillStyle="#171719",n.font="bold 27px sans-serif",n.fillText("LIFT POINT   \u25BE",724,429,194);for(let h of[15,r-15])for(let u of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(h,u,11,0,2*_t),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(h-1,u-1,8,0,2*_t),n.fill();let l=n.createLinearGradient(0,245,0,s);l.addColorStop(0,"rgba(53,35,26,0)"),l.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=l,n.fillRect(0,0,r,s),n.fillStyle="rgba(255,219,171,.32)";for(let h=0;h<9200;h++){let u=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,u,u*.6)}})}var hf,Gm=Bm.clone();Gm.onBeforeCompile=i=>{hf||(hf=jl(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(_t)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(_t/36)})),i.uniforms.tireArtwork={value:hf},i.uniforms.raidWearMap=uo,i.vertexShader=`varying vec3 vTire;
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
  float tint=(.025+fines.r*.34+fines.g*.69)*(.29+.46*side+.58*face)*cavity;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.212,.111),min(.46,tint));
  diffuseColor.rgb*=mix(.56,1.,max(side,face));
  diffuseColor.rgb+=rubberInk*vec3(.46,.41,.32)*smoothstep(.12,.15,vTire.x);
 `)};function Hm(i,e=!0){let t=i+(e?16777216:0);if(cf.has(t))return cf.get(t).clone();let n=new ui,r=Zt(),s=Zt(),o=Zt(),a=[[.196,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[.196,.128],[.196,-.128]];r.put(new Qr(a.map(v=>new Ne(...v)),e?48:24),2697001,0,0,0,0,0,-_t/2);let c=(v,p,M)=>{let S=[],g=v.length;for(let A of[0,1])for(let[T,w]of v){let D=A?.87:1.04;T=p+(T-p)*D,w=M+(w-M)*D;let R=.448-.63*T*T-4*Math.max(0,T-.104)**2-.041*(1-A);S.push(T,R*Bt(w/.44),R*wt(w/.44))}let _=new xt,b=[];for(let A=0;A<g;A++){let T=(A+1)%g;b.push(A,T,g+T,A,g+T,g+A),A>1&&b.push(g,g+A-1,g+A)}_.setAttribute("position",new lt(S,3)),_.setIndex(b);let E=_.toNonIndexed();return E.computeVertexNormals(),E},l=c([[-.017,-.015],[.027,.031],[.069,.022],[.078,-.007],[.031,-.029]],.034,0),h=c([[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),u=c([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),f=e?28:20;for(let v=0;v<f;v++){let p=v*2*_t/f;for(let M of[-1,1]){let S=p+(M===1?0:_t/f);if(!e){let _=new En().setFromEuler(new an(S,.168*M,0));o.box(4537911,M*.059,.424*Bt(S),.424*wt(S),.158,.046,.079,_),o.box(3814706,M*.133,.384*Bt(S),.384*wt(S),.055,.071,.056,S);continue}let g=(_,b,E)=>{let A=new En().setFromEuler(new an(E,M<0?_t:0,0));o.put(_.clone(),b,0,0,0,A)};g(l,v%4===1?5260859:4340791,S),g(h,4209462,S+.058*M),v%2||g(u,3617325,S-.035*M),o.box(3552047,.153*M,.362*Bt(S),.362*wt(S),.018,.068,.032,S)}}s.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),s.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(s.put(new hn(.161,.009,6,36),1578777,.122,0,0,0,_t/2),s.put(new hn(.183,.013,6,36),3486258,.138,0,0,0,_t/2),s.put(new hn(.202,.006,6,44),Ht,.152,0,0,0,_t/2),s.bar(1775896,.032,[.16,0,0],[.171,0,0],16),s.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),s.bar(xa,.094,[.096,0,0],[.125,0,0],16),s.bar(Ht,.048,[.125,0,0],[.162,0,0],12);for(let v=0;v<10;v++){let p=v*_t/5;if(s.box(4472376,.124,.13*Bt(p),.13*wt(p),.043,.134,.033,p),!!e){s.box(10062969,.147,.12*Bt(p),.12*wt(p),.007,.111,.009,p),s.bar(xa,.01,[.097,.121*Bt(p+.29),.121*wt(p+.29)],[.102,.121*Bt(p+.29),.121*wt(p+.29)],7);for(let M of[0,.5]){let S=p+M*_t/5;s.bar(14931911,.007,[.151,.196*Bt(S),.196*wt(S)],[.164,.196*Bt(S),.196*wt(S)],5)}}}if(s.put(new hn(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,_t/2),e){r.put(new hn(.26,.006,4,36),6641740,.149,0,0,0,_t/2),r.put(new hn(.32,.005,4,36),5984840,.155,0,0,0,_t/2);for(let v=0;v<6;v++){let p=v*_t/3;s.bar(14538185,.011,[.126,.071*Bt(p),.071*wt(p)],[.151,.071*Bt(p),.071*wt(p)],6)}}let d=us(n,r,Gm),m=o.finish(Bm),x=d.geometry;return d.geometry=Zl([x,m.geometry]),x.dispose(),m.geometry.dispose(),us(n,s,fs),cf.set(t,n),n.clone()}function Um(i,e,t,n,r,s,o,a,c){let l=a?.882:1.002,h=c?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,l+.086,1.003],[-1.752,.801,l+.081,.64,l+.019,l-.091]],u;for(let[m,x,v,p,M,S]of h){let g=(b,E)=>[b*r,E,m],_=[g(p,M),g(.32*p+.68*x,v-.012),g(x-.046,v),g(x,v-.045),g(x+.006,S+.021),g(x+.003,S),g(x-.036,S-.012),g(p-.015,S-.014)];if(u){let b=[s,s,s,Cn,kt,st,kt,st];for(let E=0;E<_.length;E++){let A=(E+1)%_.length;Et(i,b[E],u[E],_[E],_[A],u[A])}e.bar($e,.011,u[5],_[5],6),e.bar(o===2?Ht:16444624,.005,u[3],_[3],5)}else Et(i,Cn,..._);e.bar(Ht,.01,g(x-.006,S+.032),g(x+.012,S+.032),6),u=_}if(Et(i,s,...u),!c){Et(i,kt,[r*.68,l+.051,-1.756],[r*.805,l+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let f=1.754;Et(i,st,[r*.462,1.209,f],[r*.77,1.253,f],[r*.961,1.231,f],[r*.922,1.092,f],[r*.682,1.029,f],[r*.46,1.107,f]),t.box(kt,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let d=(m,x,v,p,M=.014,S=16720138)=>n.bar(S,M,[m*r,x,f+.01],[v*r,p,f+.01],7);if(d(.542,1.169,.898,1.202,.019),d(.898,1.202,.881,1.129,.018),a)d(.881,1.128,.716,1.077);else for(let m=0;m<4;m++)d(.65+.054*m,1.106+.005*m,.69+.054*m,1.11+.005*m,.011);for(let m=0;m<9;m++)n.box(16756096,r*(.566+.038*m),1.171+.00355*m,f+.03,.028,.009,.006,0,0,r*.096);d(.929,1.203,.912,1.149,.009,16747560),e.bar($e,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar($e,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function Ny(i){if(lf.has(i))return lf.get(i).clone();let e=new ui,t=Zt(),n=Zt(),r=Zt(),s=Zt(),o=i===2?15857147:Tt[i]?.color??16278802,a=i===1||i===3,c=a?1.697:i===2?1.894:1.783,l=a?.69:.655,h=a?-.38:-.44,u=a?.64:.55,f=a?.774:.752,d=Uy(i,o);t.box(kt,0,.56,-.127,1.13,.25,2.64),t.box($e,0,.424,-.12,.94,.04,2.74),t.box(Cn,0,.823,.14,1.39,.446,1.53),t.box(st,0,.965,-.713,1.32,.22,.39),t.box(xa,0,.837,.985,.891,.498,.83),t.bar($e,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar($e,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar($e,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box($e,0,.579,1.447,.53,.367,.43),t.box(xa,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let g of[-1,1]){let _=g*f,b=g*l;Um(r,n,t,s,g,o,i,a,!1),i!==2&&Um(r,n,t,s,g,o,i,a,!0),Et(r,$e,[0,.384,1.351],[g*.384,.414,1.26],[g*.273,.521,1.796],[0,.508,1.808]),Et(r,Cn,[0,.508,1.808],[g*.273,.521,1.796],[g*.406,.641,1.776],[0,.692,1.796]),n.bar($e,.033,[g*.396,.61,1.843],[g*.58,.785,1.716],10),n.bar($e,.033,[g*.578,.782,1.72],[g*.578,.877,1.407],10),t.box(xa,g*.217,.601,1.85,.089,.097,.072),n.bar(Ht,.019,[g*.157,.604,1.895],[g*.281,.604,1.895],8),t.put(new hn(.054,.013,6,16),i===2?15832074:14233612,g*.219,.551,1.892,.111);for(let R=0;R<3;R++)t.box(kt,.111*g,.677+.021*R,1.809,.195,.012,.023);n.bar($e,.034,[.799*g,.502,-.714],[.799*g,.502,.718],8);for(let R of[-.737,.737])n.bar($e,.031,[.802*g,.503,R],[.613*g,.527,R*1.103],8);t.bar(st,.045,[_*.77,.52,-.882],[_,.53,.869]),t.bar(3618362,.036,[_,.537,-.96],[_,.538,.83]),t.bar(st,.035,[_,1.09,-.957],[b,c,h]),t.bar(st,.033,[b,c,h],[b,c,u]),t.bar(st,.035,[b,c,u],[_,.78,.76]),t.bar(st,.032,[b,c,u],[_*.84,1.11,1.415]),t.bar(st,.026,[b,c,u],[-b,1.017,.582]),t.bar(st,.021,[_,1.017,-.76],[_,1.15,.602]),t.bar(st,.024,[_*.82,1.196,.66],[_*.68,1.13,1.542]),Et(r,o,[_,.583,-.711],[_,.58,.572],[_,1.204,.735],[_,1.051,-.843]),Et(r,2763564,[_,.58,-.72],[_,.58,.592],[_*.71,.43,.73],[_*.71,.43,-.53]),Et(r,st,[_,1.06,-.83],[_,1.211,.742],[_*.82,1.113,.642],[_*.82,1.025,-.794]),Et(r,Cn,[_,.59,.56],[_,1.206,.742],[_*.79,1.049,1.47]),Lm(e,d,_+g*.004,.849,-.029,1.066,.472,g*_t/2);for(let R=0;R<4;R++)n.bar(Jl,.012,[_,.623,R*.335-.58],[_+g*.018,.623,R*.335-.58],6);let E=(R,U)=>{let B=l+(f-l)*U,W=h+(u-h)*R;return[B*g,c-.006-(c-1.071-R*.123)*U,W+(R*.732+(1-R)*-.915-W)*U]};for(let R=1;R<8;R++)t.bar(2500136,.01,E(R/8,0),E(R/8,1),5);for(let R=1;R<5;R++)t.bar(2434087,.011,E(0,R/5),E(1,R/5),5);t.bar(st,.025,[_,1.204,.713],[_*.896,c-.018,u]),t.bar(st,.032,[_,1.07,-.92],[_,1.084,-.756]),t.bar(st,.023,[_*.862,.869,1.152],[_,1.193,.591]),Et(r,Cn,[_,.673,.561],[g*.795,1.22,.691],[g*.886,1.18,.928],[g*.807,.94,.861]);for(let R=0;R<4;R++)n.bar($e,.015,[g*(.776+R*.006),.919+R*.065,.638],[g*(.812+R*.021),.983+R*.065,.841],5);let A=a?.882:1.002;Et(r,o,[0,1.113,-.894],[_*.85,1.152,-.898],[_*.91,A+.036,-1.72],[0,A,-1.79]),Et(r,o,[_*.85,1.152,-.898],[_*.91,A+.036,-1.72],[.594*g,A+.055,-1.709],[.595*g,1.17,-.911]),Et(r,st,[0,1.124,-.903],[g*.235,1.143,-.9],[g*.163,A+.033,-1.71],[0,A+.022,-1.8]),Et(r,st,[_*.91,A+.036,-1.72],[0,A,-1.79],[0,A-.158,-1.783],[_*.91,A-.121,-1.741]),t.bar(st,.023,[0,1.103,-.909],[_,1.132,-.9]),Et(r,Cn,[_*.845,1.152,-.898],[g,1.135,-1.084],[_,.599,-.691],[_,1.05,-.84]),Et(r,Cn,[_*.92,A+.036,-1.72],[g*.36,A,-1.795],[g*.31,.658,-1.789],[g*.685,.867,-1.747]),t.box(kt,.591*g,A-.043,-1.729,.425,.157,.113,0,.109*g,.27*g),n.bar($e,.018,[.396*g,A-.139,-1.825],[.793*g,A-.037,-1.786],9);for(let R=0;R<3;R++){let U=.555+R*.084;t.bar(6314326,.03,[g*U,A-.073+R*.022,-1.764],[g*U,A-.073+R*.022,-1.803+.009*R],10),s.bar(16774874,.019,[g*U,A-.072+R*.022,-1.803+.009*R],[g*U,A-.072+R*.022,-1.812+.009*R],9)}let T=Math.atan((1.113-A)/.896),w=(R,U,B)=>[g*R,1.112-(1.113-A)*U+B,-.896-.894*U];t.bar($e,.014,w(.572,.03,.042),w(.591,.936,.037),7);for(let R of[.13,.802])n.bar(Ht,.028,w(.498,R,.027),w(.498,R,.037),12),t.bar(kt,.017,w(.498,R,.036),w(.498,R,.042),10);t.box(st,...w(.372,.456,.025),.184,.029,.319,-T);for(let R=0;R<5;R++)n.box($e,...w(.372,.323+.066*R,.048),.16,.012,.041,-T-.358);if(s.box(ho,.603*g,A-.022,-1.79,.366,.028,.025,0,.109*g,.27*g),s.box(ho,.44*g,A-.105,-1.814,.047,.094,.022,0,0,.27*g),t.bar($e,.037,[g*.529,.636,-1.816],[g*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?ho:$e,.043,[g*.62,.59,-1.79],[g*.44,.93,-1.95],9),n.bar(i===2?ho:$e,.043,[g*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new hn(.054,.014,6,13),15216141,g*.271,.59,-1.91,-.12)),i===1)for(let R=0;R<5;R++){let U=.425+.077*R;n.bar($e,.014,[g*U,A-.186+.027*R,-1.846],[g*(U+.05),A+.012+.026*R,-1.838],5)}i===3&&(Et(r,16775391,[g*.04,1.138,-.903],[g*.17,1.153,-.9],[g*.129,A+.049,-1.71],[g*.033,A+.034,-1.791]),n.bar(Ht,.04,[_*1.11,.571,-.705],[_*1.11,.55,.753],8)),t.bar(kt,.021,[0,1.148,-.913],[f*g,1.148,-.913]),n.bar($e,.012,[g*.54,1.15,-.938],[g*.33,1.224,-.887]),t.bar(kt,.013,[g*.063,1.172,-.915],[g*.64,1.273,-.845],6),t.bar(st,.017,[_,1.22,-.638],[_*1.22,1.29,-.71]),t.box(kt,_*1.226,1.292,-.71,.161,.106,.09,0,-g*.214),n.box(Jl,_*1.226,1.292,-.661,.125,.08,.01,0,-g*.214),t.box(1448734,.361*g,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*g,1.32,.384,.272,.456,.025,-.15),t.box(st,.365*g,1.131,.047,.42,.423,.311),t.put(new vr(.166,16,12),g>0?14867921:13222840,.345*g,1.407,.031),n.put(new vr(.17,16,5,-.16,_t+.32,1.12,.67),2699835,.345*g,1.407,.031,0,_t,0);for(let R of[-1,1])t.bar(R===1?o:Cn,.048,[g*.347+R*.16,1.274,.017],[g*.347+R*.137,1.141,-.382]);let D=new jr([new Wn(g*.321,.773,1.633),new Wn(g*.539,.811,1.691),new Wn(g*.62,1.16,1.412),new Wn(g*.568,1.321,1.104)]);t.put(new js(D,14,.017,5,!1),2632493,0,0,0);for(let R=0;R<3;R++){let U=D.getPoint(R*.27+.24),B=D.getTangent(R*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,U.clone().sub(B).toArray(),U.clone().add(B).toArray(),6)}t.bar(921876,.019,[_,1.046,-.826],[_,1.202,.737],8);for(let R of[-.64,.59]){n.box($e,_+g*.008,.813,R,.032,.171,.073);for(let U of[.762,.867])n.bar(Ht,.011,[_,U,R],[_+.029*g,U,R],6)}n.bar(9276035,.061,[_,1.121,.568],[_+.016*g,1.121,.568],14),t.bar(1645596,.043,[_+.016*g,1.121,.568],[_+.022*g,1.121,.568],12),n.box(8750212,_+.026*g,1.121,.568,.018,.013,.058);for(let R=0;R<6;R++){let U=R*.052;n.bar(R%2?11707281:7362629,.083,[g*(.336+U*.1),.87+U*.155,1.445+U],[g*(.338+U*.1),.873+U*.155,1.464+U],12)}for(let R=0;R<4;R++){let U=R*_t/2+.785;n.bar(15720647,.007,[g*.375+.078*Bt(U),.931+.077*wt(U),1.856],[g*.377+.078*Bt(U),.934+.077*wt(U),1.883],5)}n.bar($e,.061,[g*.414,.497,.417],[g*.62,.497,.417],10),n.bar(Ht,.024,[g*.616,.497,.417],[g*.65,.497,.417],6);for(let R of[-1,1]){let U=R*(a?1.37:1.327),B=U+R*.136,W=R<0?1.043:1.167;t.bar(st,.053,[g*.424,.666,U],[g*.538,W,B],8),n.bar($e,.036,[g*.53,W,B],[g*.675,W,B],9),n.bar(Ht,.022,[g*.676,W,B],[g*.703,W,B],6);for(let X of[-1,1])n.bar($e,.041,[g*.177,.462,U+.173*X],[g*.378,.685,U+.174*X],7)}n.bar(12956826,.046,[g*.563,.907,1.146],[g*.555,1.403,1.083],10);for(let R of[.965,1.35])t.box(st,.558*g,R,1.114,.122,.04,.13);t.bar(2697516,.03,[g*.53,.636,1.592],[g*.48,1.192,1.799]),t.bar(2697516,.03,[g*.421,1.162,1.807],[g*.413,1.36,1.04]),t.bar(st,.026,[g*.45,1.156,1.397],[g*.48,1.155,1.79]),n.bar($e,.03,[g*.223,.587,1.708],[g*.46,1.18,1.831]),n.bar(10718064,.079,[g*.327,.855,1.358],[g*.377,.934,1.862],14),n.bar(Jl,.084,[g*.372,.929,1.826],[g*.377,.935,1.874],14),n.put(new hn(.078,.01,7,22),13351330,.377*g,.936,1.877,-.143,.077*g),t.bar(197638,.07,[g*.376,.935,1.871],[g*.378,.937,1.88],22)}let m=Zt();Et(m,7574687,[-f,1.135,-.928],[f,1.135,-.928],[l,c-.027,h-.025],[-l,c-.027,h-.025]);let x=m.finish(new un({vertexColors:!0,side:Gt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));x.material.forceSinglePass=!0,e.add(x),t.box(1514527,0,c-.092,h-.065,l*2,.098,.015,.666),t.bar(kt,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new hn(.156,.017,7,24),$e,-.356,1.184,-.39,-.395),t.bar($e,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(Cn,0,1.203,-.715,1.323,.127,.163,-.247);for(let g of[-1,1])t.bar(11352092,.026,[g*.327,1.338,.349],[g*.327,1.105,.577]),t.box(o,g*.259,.668,-1.877,.103,.037,.062),t.box(st,g*.259,.661,-1.902,.047,.022,.031);t.box(kt,0,.796,-1.724,.756,.304,.126);for(let g=0;g<5;g++)n.box($e,0,.695+.052*g,-1.795,.671,.016,.022);t.bar(st,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(st,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(st,.035,[-l,c,h],[l,c,h]),t.bar(st,.032,[-l,c,u],[l,c,u]),t.bar(st,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(st,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let g of[-1,1]){n.put(new hn(.179,.012,5,22),8880765,g*.245,1.365,.812);for(let _=0;_<8;_++){let b=_*_t/4;t.box($e,g*.245+.105*Bt(b),1.365+.105*wt(b),.801,.131,.052,.023,0,0,b+.29)}n.bar(2960946,.05,[g*.245,1.365,.81],[g*.245,1.365,.837],9)}t.box(Cn,0,1.362,.659,1.012,.556,.192,.104);for(let g=-8;g<=8;g++)n.box($e,g*.057,1.356,.77,.01,.478,.018,.104);for(let g=-4;g<=4;g++)t.box(kt,0,1.36+.051*g,.784+.005*g,.956,.018,.014);t.box(st,0,c-.115,.701,1.285,.102,.061);for(let g of[-1,1])t.bar(st,.026,[l*g,c,u],[.593*g,c-.106,.701]),n.bar($e,.016,[l*g,c,u],[.591*g,c-.233,.692]);t.box(Cn,0,c-.044,(u+.701)/2,1.238,.115,.712-u);for(let g=-8;g<=8;g++)n.box($e,.065*g,c-.043,.715,.049,.014,.026);if(i===2&&t.box(st,0,c-.209,.711,1.129,.128,.036),a)for(let g of[-1,1])s.box(16719893,.489*g,c-.11,.737,.214,.065,.021),s.box(16759393,.283*g,c-.11,.737,.134,.038,.021);else{s.box(16719885,0,c-.121,.737,1.16,.047,.021);for(let g=-9;g<=9;g++)s.box(16747888,g*.059,c-.121,.752,.042,.017,.009)}let v=Hm(o),p=a?.521:.239,M=a?1.51:1.659;v.rotation.set(p,0,_t/2),v.position.set(0,1.363,M),e.add(v);for(let g of[-1,1]){let b=(T,w,D)=>[T*g,1.363+w*Bt(p)-D*wt(p),M+w*wt(p)+D*Bt(p)],E=[g*.188,1.197,M-.464];for(let T of[b(.185,.118,-.422),b(.185,.168,-.352),b(.185,.168,.351),b(.185,.089,.414),b(.185,-.106,.415),[.185*g,.956,1.806]]){let[w,D,R]=E,[U,B,W]=T;n.box(13463857,w,(D+B)*.5,(R+W)*.5,.053,.012,Math.hypot(B-D,W-R)+.005,Math.atan2(D-B,W-R)),E=T}let A=b(.183,.183,.221);n.box($e,...A,.077,.028,.097,p);for(let T of[.179,.255])n.box(Ht,...b(.183,.208,T),.087,.015,.019,p);n.box(14140075,...b(.183,.215,.217),.036,.015,.057,p),n.bar($e,.026,[.277*g,1.151,M-.217],[.277*g,1.171,M+.221],8),n.bar($e,.022,[.277*g,1.171,M+.221],[g*.144,.942,1.791],8)}let S=jl(512,214,(g,_,b)=>{g.fillStyle="#191c1c",g.fillRect(0,0,_,b),g.fillStyle="#f7f1dc",g.font="italic 1000 195px sans-serif",g.textAlign="center",g.fillText("T"+km[i],_/2,178,459);let E=g.createLinearGradient(0,37,0,b);E.addColorStop(0,"#9b6b3e00"),E.addColorStop(1,"#8e5831ac"),g.fillStyle=E,g.fillRect(0,0,_,b),g.fillStyle="#dfab6c80";let A=191;for(let T=0;T<1985;T++)A=A*16807%2147483647,g.fillRect(A%_,b-(A%186)**2/187,1+T%4,2);for(let T of[17,_-17])for(let w of[17,b-17])g.fillStyle="#b8b1a7",g.beginPath(),g.arc(T,w,8,0,2*_t),g.fill()});t.box(st,0,.853,1.787,.495,.223,.085),Lm(e,S,0,.857,1.834,.472,.197),t.box(kt,0,c+.004,(h+u)/2,l*2+.055,.035,u-h+.14),t.box(o,0,c+.035,(h+u)/2,l*2+.033,.029,u-h+.148);for(let g of[-1,1]){let _=[g*(l+.016),c+.049,h-.074],b=[g*(l+.016),c+.049,u+.074],E=[g*(l+.045),c+.011,h-.068],A=[g*(l+.045),c+.011,u+.068];Et(r,o,_,b,A,E),n.bar($e,.01,E,A,7);for(let T=0;T<4;T++){let w=h+T*(u-h)/3;n.bar(Ht,.01,[g*(l-.014),c+.049,w],[g*(l-.014),c+.055,w],6)}}for(let g of[-1,1])t.box(Cn,g*(l-.072),c+.051,(h+u)/2,.087,.009,u-h+.145),t.box(16181710,g*(l-.133),c+.051,(h+u)/2,.015,.006,u-h+.145),Et(r,st,[g*.41,c+.053,.453],[g*.29,c+.154,.518],[g*.29,c+.116,-.258],[g*.385,c+.054,-.341]),Et(r,$e,[g*.29,c+.154,.518],[g*.29,c+.116,-.258],[0,c+.116,-.258],[0,c+.154,.518]),t.box(kt,g*.49,c-.141,.71,.262,.153,.044);t.box(kt,0,c+.064,.161,.58,.083,.744),t.box(kt,0,c+.084,.557,.536,.098,.078);for(let g=0;g<4;g++)n.box($e,0,c+.061+g*.023,.598,.506,.011,.023,.412);t.box(st,0,c+.104,-.285,.492,.07,.157);for(let g of[-1,1]){n.bar($e,.043,[g*.122,c+.124,.038],[g*.122,c+.124,-.637],10);for(let _ of[-.573,-.479,-.39])n.bar(Ht,.048,[g*.122,c+.124,_],[g*.122,c+.124,_+.031],8);t.bar(kt,.033,[g*.122,c+.124,-.635],[g*.122,c+.124,-.641],8)}t.box(kt,0,c-.046,h-.078,1.187,.078,.088);for(let g=-11;g<=11;g++)s.box(ho,g*.049,c-.046,h-.126,.038,.043,.02);if(t.bar(kt,.009,[.581,1.407,.677],[.604,c+.479,.907],5),s.bar(16738339,.013,[.604,c+.457,.903],[.604,c+.486,.909],5),i===2){for(let b=0;b<4;b++){let E=(b-1.5)*.268;t.bar(kt,.131,[E,c+.149,h+.048],[E,c+.149,h-.128],16),n.bar(ho,.129,[E,c+.149,h-.129],[E,c+.149,h-.148],16),s.bar(16772036,.108,[E,c+.149,h-.148],[E,c+.149,h-.157],16)}let g=Zt(),_=15199730;for(let b of[-1,1]){Et(g,_,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.965,1.22,1.667],[b*.752,1.34,1.601],[b*.481,1.315,1.63]),Et(g,12306386,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.811,1.38,.796],[b*.693,1.43,1.01],[b*.752,1.34,1.601]),Et(g,_,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.823,1.147,.826],[b*.9,1.081,1.533],[b*.882,1.075,1.718]),Et(g,Ht,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.763,1.022,1.65],[b*.524,1.047,1.691]),t.box(kt,b*.699,1.216,1.748,.353,.115,.053,0,0,-b*.103),s.box(12000013,b*.699,1.216,1.778,.32,.062,.025,0,0,-b*.103);for(let E=-3;E<=3;E++){let A=.699+.043*E;s.box(16738120,b*A,1.216-.0044*E,1.795,.033,.037,.011,0,0,-b*.103)}for(let E of[1.078,1.337,1.587])n.bar($e,.012,[b*.937,1.196,E],[b*.991,1.196,E],6);g.bar(_,.035,[b*.476,1.16,1.787],[b*.33,.641,1.798],10),g.bar(_,.037,[b*.332,.628,1.811],[b*.493,.717,1.794],10),g.bar(_,.033,[b*.49,.714,1.793],[b*.78,1.112,1.717],10),g.bar(_,.028,[b*.684,c-.083,.71],[b*.541,1.297,1.561],10),g.bar(_,.034,[b*.692,c+.024,h],[b*.66,c+.036,u+.11],10),t.box(16757248,b*.244,.579,1.845,.083,.134,.037);for(let E of[-1,1])g.bar(_,.021,[b*.809,.561,E*.698],[b*.798,1.071,E*.718],8)}g.bar(_,.054,[-.364,.63,1.832],[.364,.63,1.832],14),g.bar(_,.036,[-.675,c+.027,.677],[.675,c+.027,.677],12),g.box(_,0,c+.018,.649,1.379,.061,.161),us(e,g,Kl)}if(i===4){for(let g of[-1,1])n.bar($e,.026,[g*.554,1.212,1.131],[g*.643,1.899,1.533],8),n.bar($e,.021,[g*.552,1.302,1.582],[g*.643,1.887,1.533],7),t.box(Cn,g*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,g*.974,1.944,1.571,.031,.029,.298,-.176);t.box(Cn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return us(e,t,Ry),us(e,n,Vm),us(e,r,i===2?Kl:Py),us(e,s,Fm),lf.set(i,e),e.clone()}var uf=new Map;function Fy(i,e){let t=i+(e?16777216:0);if(uf.has(t))return uf.get(t);let n=Zt(),r=Zt(),s=Zt(),o=Zt(),a=Zt(),c=[],l=e?128:64,h=e?10:8;for(let d=0;d<=l;d++){let m=d/l,x=m*h*2*_t;c.push(new Wn(.068*Bt(x),.118+.745*m,.068*wt(x)))}let u=new Ye(i).lerp(new Ye(16768114),.12).multiplyScalar(1.82);n.put(new js(new jr(c),l,.015,e?7:4,!1),u,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let d of[.075,.846])n.bar($e,.083,[0,d,0],[0,d+.047,0],10),n.bar(16766867,.0835,[0,d+.015,0],[0,d+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let d of[.059,.274,.321])a.bar(3882049,.055,[0,d,0],[0,d+.019,0],10);a.bar(Ht,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);for(let d of[-1,1])r.bar(5722955,.034,[0,0,d*.184],[0,1,0],7),r.bar(Ht,.039,[0,0,d*.184],[0,.135,d*.159],7),s.bar(8026486,.026,[0,0,d*.156],[0,1,0],7),s.bar(12629153,.031,[0,.72,d*.044],[0,.91,d*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let d=0;d<5;d++)r.bar(2630954,.069,[0,.515+d*.061,0],[0,.569+d*.061,0],8,.045);r.bar(Ht,.021,[0,.934,-.108],[0,.934,.108],8),r.bar($e,.042,[0,.84,-.128],[0,.84,.128],8);for(let d of[-1,1])r.bar(Ht,.026,[0,.84,.115*d],[0,.975,.012*d],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(Ht,.019,[-.063,.023,0],[.063,.023,0],8),s.bar($e,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let d of[-1,1])o.box(8815225,0,.502,.052*d,.093,.876,.014);for(let d of[.045,.944])o.bar($e,.064,[-.056,d,0],[.056,d,0],8);let f=[r.finish(fs),s.finish(fs),n.finish(Ly),a.finish(fs),o.finish(Vm)];for(let d of f)d.castShadow=!0;return uf.set(t,f),f}function ky(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(zm,n.normalize())}var Nm=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function Oy(i,e,t){let n=new Wn,r=new Wn,s=new Wn,o=0,a=0,c=0,l=0,h=0,u=0,f,d=0,m=0;return(x,v)=>{if(!v&&f!==void 0)return;let p=Nm[x.suspension]||Nm[0],M=f===void 0||x.s<f-4||x.s>f+22;M&&(o=a=c=l=h=u=m=0,d=x.v);let S=Se(v,0,.075),g=wt(x.yaw),_=Bt(x.yaw),b=wt(x.pitch),E=Bt(x.pitch),A=wt(x.roll),T=Bt(x.roll),w=Se((x.v-d)/Math.max(.001,S),-29,23);d=x.v,f=x.s;let D=0,R=0;for(let se of e){let De=se.d*.93,Ge=se.z,He=De*T,Me=Ge*E+De*A*b,$=Ce(x.x+He*_-Me*g,x.s-Me*_-He*g);se.ground=($-x.y+Ge*b-De*A*E)/Math.max(.65,E*T),se.bump=Ge<0?p.front:p.rear,Ge<0?D+=se.ground*.5:R+=se.ground*.5}let U=Se(1-x.air*9,0,1),W=Se((D-R)*.32,-.128,.128)*U+w*.00164*U,X=x.steer*Se(x.v*.001,0,.042)*U,ee=Se((D+R)*.37,-.045,.105)*U;x.land>m+.06&&(a-=x.land*(5.25+7*p.ride),l+=Se(D-R,-.3,.3)*x.land*3),m=x.land;let z=Math.max(1,Math.ceil(S*180)),ie=S/z;for(let se=0;se<z;se++)a+=((ee-o)*p.rate-a*p.damping)*ie,o+=a*ie,l+=((W-c)*205-l*(14+p.damping*.42))*ie,c+=l*ie,u+=((X-h)*146-u*(10+p.damping*.39))*ie,h+=u*ie;let he=-.3;for(let se of e)se.bias=se.d*.93*h-se.z*c,he=Math.max(he,se.ground-se.bias-se.bump-.015);o<he&&(o=Math.min(.33,he),a<0&&(a*=-.13)),i.position.y=o+p.ride,i.rotation.set(c,0,h),i.updateMatrix();for(let se of e){let{w:De,d:Ge,z:He,lower:Me,upper:$,spring:re,sleeve:q,blade:_e}=se,le=o+se.bias,ye=Se(se.ground-le,-p.drop,se.bump);M&&(se.stroke=ye,se.rate=0,se.spin=0);for(let ne=0;ne<z;ne++)se.rate+=((ye-se.stroke)*489-se.rate*p.shock)*ie,se.stroke=Se(se.stroke+ie*se.rate,-p.drop,se.bump),se.stroke<ye-.009&&(se.stroke=ye-.009,se.rate=Math.max(0,se.rate));let L=se.stroke-p.ride,C=Ge*(.931+Math.sqrt(Math.max(.18,.682**2+.068**2-(L-.068)**2))-.682),H=t+le+se.stroke;se.spin=(se.spin-Ge*x.v*S/t)%(2*_t),De.position.set(C,H,He),De.rotation.set(se.spin,(Ge<0?_t:0)+(He<0?-x.steer*.37:0),Ge*L*.196,"ZYX");let Y=(ne,O,pe,ue,Re,I,y,N=!1)=>{n.set(Ge*O,pe,ue).applyMatrix4(i.matrix),r.set(C-Ge*Re,H+I,He+y),ky(ne,n,r,s,N)};Y(Me,.159,.462,He,.09,-.054,0),Y($,.291,.646,He,.128,.083,0),_e&&Y(_e,.555,.497,.417,.119,-.066,.048);let Z=He<0?-1:1,Q=He<0?1.043:1.167;Y(re,.596,Q,He+Z*.136,.194,-.036,Z*.114),Y(q,.596,Q,He+Z*.136,.194,-.036,Z*.114,!0)}}}function By(i){let e=[-1,1].map(s=>new Kr(.282,.282,2.52,16).rotateX(_t/2).translate(s*.377,.937,2.99)),t=Zl(e);for(let s of e)s.dispose();let n=new Lt({transparent:!0,side:fi,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),r=new ft(t,n);return r.name="twin-exhaust",r.renderOrder=3,r}function zy(){let e=new Float32Array(57),t=new Float32Array(19),n=new xt;n.setAttribute("position",new at(e,3).setUsage(ri)),n.setAttribute("phase",new at(t,1).setUsage(ri));let r=new Lt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Zr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(c,l){let h=Se((38-c.hp)/32,0,1);if(a+=(h-a)*(1-Math.exp(-l*10)),s.visible=a>.018,!!s.visible){o+=l,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let u=0;u<19;u++){let f=t[u]=(o*1.12+u/19)%1,d=.39+wt(12.39*u)*(.021+f*.35);e[u*3]=d+wt(o*3)*f*.25,e[u*3+1]=1.08+f*(1.67+.48*wt(u*35.81)),e[u*3+2]=1.85+f*(.55+Math.min(5.3,c.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}function Wm(i,e=!1){Cy(e);let t=new ui,n=Ny(i),r=[],s=[],o=new Wn,a=.448,c=i===2?15857147:Tt[i].color,l=i===1||i===3?1.37:1.327;t.add(n);for(let E of[-1,1]){for(let R of[-l,l]){let U=Hm(c,e),B=Fy(i===2?16758016:c,e),[W,X,ee,z,ie]=B.slice(0,R<0?4:5).map(he=>he.clone());U.position.set(E*.93,a,R),U.rotation.y=E<0?_t:0,U.name=(R<0?"front":"rear")+(E<0?"-left":"-right"),ee.name=U.name+"-spring",r.push({w:U,d:E,z:R,lower:W,upper:X,spring:ee,sleeve:z,blade:ie}),t.add(U,W,X,ee,z),ie&&t.add(ie)}let A=Zt();A.box(6579558,0,0,0,.082,.137,1.199),A.box(11247245,.046*E,-.066,0,.048,.033,1.187);for(let R of[-1,1])for(let U of[.16,.35,.547])A.bar(Ht,.012,[.053*E,.048,R*U],[.071*E,.048,R*U],6);for(let R=-1;R<=1;R++)A.box($e,.035*E,0,R*.508,.054,.139,.086);A.box(c,.051*E,0,0,.027,.037,.85);let T=A.finish(Iy),w=Zt();T.castShadow=!0;for(let R of[-1,1])w.bar(Jl,.027,[0,0,.38*R],[E,0,.38*R]);let D=w.finish(fs);T.position.set(E*.791,.633,0),D.position.set(E*.544,.635,0),D.scale.x=.25,s.push({head:T,shaft:D,d:E}),n.add(T,D)}let h=new ft(new Kr(.04,.04,1,6),new cn({color:16773009}));t.add(h);let u=By(e);n.add(u),h.visible=u.visible=!1;let f=zy();t.add(f.points);let d=i===1||i===3?1.697:i===2?1.894:1.783,m=Zt();for(let E of[-1,1])m.bar(16777215,.014,[E*.719,.629,1.59],[E*.719,1.202,1.55]),m.bar(16777215,.018,[E*.738,1.245,.709],[E*.671,d-.038,.605]),m.box(16777215,.859*E,.62,0,.011,.025,1.002);m.box(16777215,0,d-.028,.728,1.305,.033,.016);let x=m.finish(new cn({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:br}));x.visible=!1,n.add(x);let v=Oy(n,r,a),p=0,M=!1,S=1.8,g=2.35,_=0,b=0;return{group:t,dispose(){for(let{head:E,shaft:A}of s)E.geometry.dispose(),A.geometry.dispose();for(let E of[u,h,f.points,x])E.geometry.dispose(),E.material.dispose();t.clear()},update(E,A){t.position.set(E.x,E.y,-E.s),t.rotation.set(E.pitch,-E.yaw,E.roll,"YXZ"),p+=A,E.shield>1&&!E.out&&(M=!0),(!E.shield||E.out)&&(M=!1),E.shot>b+.01&&(g=E.fury?.66:2.35),E.ram>_+.01&&(S=E.fury?.72:1.8),b=E.shot,_=E.ram,x.visible=!!(M||E.fury||E.hit>.28)&&!E.out,x.visible&&(x.material.color.setHex(E.hit>.28?16751927:E.fury&&(!M||wt(p*5)>0)?16724e3:2018047),x.material.opacity=.76+.21*wt(p*9.5)),f.update(E,A),v(E,A);for(let{head:T,shaft:w,d:D}of s){let R=E.dir===D&&E.ram>S-.46?2.6*wt((S-E.ram)*6.82):0;T.position.x=D*(.791+R),w.scale.x=.251+R}if(u.visible=!!E.boost&&!E.out,u.visible){let T=u.material.uniforms;T.time.value=p,T.thrust.value=.86+.26*Se(E.v/78,0,1)+(E.nitro>0?.12:0)}if(h.visible=E.shot>g-.16,h.visible){h.material.color.setHex(E.fury?16729633:16773009);let T=o.set(E.dx,E.dy,-E.beam).applyQuaternion(t.quaternion.clone().invert());h.position.copy(T).multiplyScalar(.5),h.position.y+=1.91,h.scale.y=T.length(),h.quaternion.setFromUnitVectors(zm,T.normalize())}}}}var{sin:Ki,cos:Mr,PI:ji,abs:Vy,max:eT,min:Xm}=Math,fo={nitro:60671,repair:5177221,shield:4691199,fury:16738593},Rn=1712163,Gy=2301983,Hy=3222569,Sr=9407875,ds=4999235,_a=8799273,Ql=16759316;function eh(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new ni(n);return r.colorSpace=Dt,r.anisotropy=4,r}function Wy(){let i=eh((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,ji*2),e.fill())}});return i.wrapS=i.wrapT=di,new un({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function Xy(i,e){let t=Zt(),{box:n,bar:r,put:s}=t;function o(u,f,d,m){n(Rn,u,f,d,m,.22,.046);for(let x=0;x<5;x++)n(Ql,u+m*(x-2)*.188,f,d+.027,m*.091,.236,.013,0,0,-.48)}function a(u,f,d,m,x,v,p=0,M=0){s(new hn(m,x,6,24),v,u,f,d,p,M)}if(i==="tires"){for(let u=0;u<3;u++){let f=u===2?.07:u===0?-.52:.53,d=u===2?.83:.23,m=u===2?.04:-.11,x=u===2?.57:ji*.5;a(f,d,m,.374,.156,Gy,x);for(let v=0;v<20;v++){let p=2*ji*v/20,M=Mr(p)*.52,S=Ki(p)*.52,g=new En().setFromEuler(new an(x,0,p));s(new Ri(.057,.111,.225),Hy,f+M,d+S*Mr(x),m+S*Ki(x),g)}a(f,d-.102*Ki(x),m+.102*Mr(x),.295,.019,ds,x)}o(0,.29,.473,1.86);for(let u of[-1,1])n(_a,.76*u,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let u=0;u<2;u++){let f=u===0?-.48:.46,d=u===0?-.17:.09,m=u===0?1.23:1.07;r(u===0?12334876:13976593,.419,[f,0,d],[f,m,d],24);for(let x of[.04,m*.31,m*.68,m-.02])a(f,x,d,.42,.023,ds,ji*.5);r(16768925,.422,[f,m*.38,d],[f,m*.61,d],24),r(Rn,.083,[f+.21,m,d],[f+.21,m+.036,d],10),n(Rn,f,.49*m,d+.428,.212,.212,.02,0,0,ji*.25),n(Ql,f,.49*m,d+.442,.162,.162,.015,0,0,ji*.25),n(Rn,f,.51*m,d+.455,.042,.11,.012),n(Rn,f,.423*m,d+.455,.04,.034,.012);for(let x=0;x<12;x++)n(x%2?_a:ds,f+.36*Ki(x*.21),m*.21+.024*x,d+.415*Mr(x*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(_a,0,.46,0,1.48,.71,1.02,.04,0,.03),n(Rn,0,.19,.04,1.78,.23,1.13),n(ds,0,.77,0,1.61,.18,1.12);for(let u of[-1,1]){n(Rn,.52*u,.92,0,.56,.29,1.11,0,0,-.34*u);for(let f=0;f<4;f++){let d=f*.25-.39;r(Sr,.074,[.57*u,1.03,d],[.96*u,.69,d],8),r(ds,.077,[.96*u,.69,d],[.92*u,.41,d],8),r(Rn,.053,[.34*u,.78,d],[.34*u,1.18,d],8),r(_a,.109,[.34*u,1.18,d],[.34*u,1.21,d],8)}for(let f=0;f<6;f++)n(f%2?Sr:Rn,.52*u,.75+f*.045,.578,.49,.027,.14,0,0,-.34*u)}for(let[u,f,d]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,d,[u,f,.51],[u,f,.646],16),a(u,f,.655,d-.021,.018,Sr),r(Sr,d*.32,[u,f,.66],[u,f,.705],8);r(_a,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(ds,0,2,0,.08,4.28,.083),n(Rn,0,.27,0,.18,.61,.18),n(Ql,0,.55,0,.19,.102,.19),n(Sr,0,4.17,0,1.23,.045,.075);else{let u=fo[i];n(Rn,0,.54,0,1.48,.94,1.11),n(u,0,.58,0,1.55,.71,1.165),n(ds,0,1.06,0,1.55,.124,1.14);for(let f of[-1,1]){n(Rn,0,.55,.586*f,.94,.538,.042),n(Rn,.767*f,.548,0,.09,.56,.68);for(let d of[-1,1])n(Rn,.65*f,.556,.5*d,.242,1.11,.24),n(Sr,.65*f,.873,.607*d,.146,.21,.054),r(Sr,.039,[f*.637,.238,.6*d],[f*.637,.238,.646*d],6);for(let d=-2;d<=2;d++)n(Sr,.627*f,1.15,d*.17,.165,.068,.112);n(Rn,0,.545+.484*f,0,1.625,.128,1.235)}}let c=t.finish(e).geometry,l=c.attributes.position,h=new Float32Array(l.count*2);for(let u=0;u<l.count;u++)h[2*u]=l.getX(u)+l.getZ(u)*.43,h[2*u+1]=l.getY(u)+l.getZ(u)*.69;return c.setAttribute("uv",new at(h,2)),c}function qy(i){let e="#"+(fo[i]??Ql).toString(16).padStart(6,"0");return eh(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,c],l)=>l?t.lineTo(a,c):t.moveTo(a,c)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*ji),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function Yy(i,e,t,n=!1){let r=new xr(e,t,36);return r.instanceMatrix.setUsage(ri),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function $y(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new xt;o.setAttribute("position",new at(t,3)),o.setAttribute("color",new at(n,3));let a=new Qo(o,new Ks({vertexColors:!0,transparent:!0,depthWrite:!1,blending:br}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let c;return(l,h,u)=>{l!==c&&(c=l,r.length=0,s.clear());for(let d of l.list){let m=s.get(d.i)||[0,0],x=d.flash||0,v=d.hit||0;if(!l.test&&Vy(d.s-h.s)<70&&(x>m[0]+.15||v>m[1]+.08)){let p=d.event>=4&&d.event<=7&&x>m[0],M=p?Object.values(fo)[d.event-4]:16747044;for(let S=0;S<42&&r.length<210;S++){let g=S%2?1:-1,_=Math.random;r.push({x:d.x+g*.92,y:d.y+.47+_()*.8,z:-d.s-.53,dx:g*(1+_()*10)+d.vx,dy:1+_()*9,dz:-d.v*(.32+_()*.81)+_()*6,life:.2+_()*.4,c:new Ye(S%4?M:16776416)})}}s.set(d.i,[x,v])}let f=0;for(let d=0;d<r.length;d++){let m=r[d];if(m.life-=u,m.dy-=u*20,m.life<=0)continue;r[f]=m;let x=.006+.009*Xm(1,m.life*5);m.x+=m.dx*u,m.y+=m.dy*u,m.z+=m.dz*u;let v=Xm(1,m.life*5);t.set([m.x,m.y,m.z,m.x-m.dx*x,m.y-m.dy*x,m.z-m.dz*x],f*6),n.set([m.c.r*v*3,m.c.g*v*3,m.c.b*v*3,m.c.r*v*.1,m.c.g*v*.1,m.c.b*v*.1],f*6),f++}r.length=f,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function qm(i){let e={},t={},n=[],r=Wy(),s=new ln(1,1),o=(p,M,S=!1)=>{let g=Yy(i,p,M,S);return n.push(g),g};for(let p of["tires","barrel","wreck","jump",...Object.keys(fo)])e[p]=o(Xy(p,r),r,!0);for(let p of["jump","danger",...Object.keys(fo)])t[p]=o(s,new cn({map:qy(p),alphaTest:.37,side:Gt}));let a=eh((p,M)=>{let S=p.createLinearGradient(0,0,M,0);for(let[_,b]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])S.addColorStop(_,"rgba(255,255,255,"+b+")");p.fillStyle=S,p.fillRect(0,0,M,M),p.globalCompositeOperation="destination-in";let g=p.createLinearGradient(0,0,0,M);g.addColorStop(0,"#fff0"),g.addColorStop(1,"#ffff"),p.fillStyle=g,p.fillRect(0,0,M,M)}),c=eh((p,M)=>{let S=p.createRadialGradient(M/2,M/2,0,M/2,M/2,M/2);S.addColorStop(0,"#fff"),S.addColorStop(.39,"#ffffff6b"),S.addColorStop(.65,"#ffffff21"),S.addColorStop(1,"#ffffff00"),p.fillStyle=S,p.fillRect(0,0,M,M)});function l(p,M){return o(s,new cn({map:p,transparent:!0,opacity:M,blending:br,depthWrite:!1}))}let h=l(c,.85),u=l(a,.91),f=o(s,new cn({map:c,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d=new Vt,m=new Ye,x=$y(i);function v(p,M,S,g,_,b=1,E=1,A=0,T=0,w){d.position.set(M,S,g),d.rotation.set(A,_,T,"YXZ"),d.scale.set(b,E,1),d.updateMatrix(),w!==void 0&&p.setColorAt(p.count,m.setHex(w)),p.setMatrixAt(p.count++,d.matrix)}return(p,M,S)=>{for(let g of n)g.count=0;if(x(p,M,S),!p.test){for(let g=M.cursor||0;g<en.length;g++){let{x:_,s:b,kind:E}=en[g],A=b-M.s;if(A>196)break;if(A<0)continue;let T=Ce(_,b),w=-Math.atan(Ln(b)),D=fo[E],R=-b,U=Mr(w),B=Ki(w),W=Math.atan(Ce(_-B*.5,b+U*.5)-Ce(_+B*.5,b-U*.5)),X=Math.atan(Ce(_+U*.5,b+B*.5)-Ce(_-U*.5,b-B*.5));v(e[E],_,T,R,w,1,1,W,X),v(f,_,T+.048,R,w,3.65,2.72,-ji*.5+W,X);let ee=Math.atan2(M.x-_,A+9),z=Se((A-30)/95,0,1),ie=Se(A/9,.035,1);if(D){let he=1+.09*Ki(p.t*6.3+g),se=2.61+z*1.16,De=(1.44+z*1.5)*ie;v(u,_,T+1.05+3.6*ie,R,ee,1.62*he*ie,7.2*ie,0,0,D),v(h,_,T+se,R,ee,De*2.9*he,De*2.9*he,0,0,D),v(t[E],_+.15*Ki(ee),T+se,R+.15*Mr(ee),ee,De,De),v(h,_,T+.075,R,w,4.5,4,-ji*.5+W,X,D),v(t[E],_+.654*Ki(w),T+.547,R+.654*Mr(w),w,.522,.522)}else{let he=(.92+1.32*z)*ie;v(t.danger,_,T+1.98+z*.78,R,ee,he,he)}}for(let[g,,_]of Qn){let b=g-_*.57;if(!(b<M.s-12||b>M.s+212))for(let E of[-1,1]){let A=it(b)+E*(Ct(b)+.38),T=Ce(A,b),w=-Math.atan(Ln(b-27))-.18*E;v(e.jump,A,T,-b,w),v(t.jump,A+.068*Ki(w),T+2.82,-b+.068*Mr(w),w,1.32,2.64)}}}for(let g of n)g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0))}}var{min:Zy,max:ya,abs:Xn,sin:dt,cos:Fn,PI:nh}=Math,yi=i=>(i=Se(i,0,1),i*i*(3-2*i)),po=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function Jy(){let e=po(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,c){o*=c/512,a*=c/512;let l=o|0,h=a|0,u=yi(o-l),f=yi(a-h),d=c-1,m=l&d,x=l+1&d,v=(h&d)*32,p=(h+1&d)*32;return(n[v+m]*(1-u)+n[v+x]*u)*(1-f)+(n[p+m]*(1-u)+n[p+x]*u)*f}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let c=(o*512+a)*4,l=r(a,o,4),h=r(a,o,16),u=r(a,o,32),f=(o*22+a*4)*nh*2/512+l*14+h*1.3+u*.62,d=(o*19+a*7)*nh*2/512+l*11+h*2.2,m=f+.31*Fn(f)+.33*dt(d-f);t[c]=e()*255,t[c+1]=Se(125+dt(m)*83+Fn(2*m+.7)*25+dt(d)*27,0,255),t[c+2]=(l*.57+h*.31+u*.12)*255,t[c+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,c=e()*512|0,l=.7+3.4*e()**6;for(let h=-4;h<=4;h++)for(let u=-4;u<=4;u++)u*u+h*h*1.8<l*l&&(t[4*((c+h&511)*512+(a+u&511))+3]=u+h>.35*l?234:45+90*e())}let s=new mi(t,512,512,An);return s.wrapT=s.wrapS=di,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=nn,s.minFilter=wn,s.needsUpdate=!0,s}var Ky=[.963,.963,1.036,.906,.897];function jy(i){let e=1.42*dt(.039*i)+.47*dt(.102*i);return[-2.65+e+.84*dt(.061*i),2.65+e-.76*dt(.084*i),-6.02+1.82*dt(.026*i+.9)+.63*dt(.124*i+.21),6.13+1.78*dt(.043*i+2.45)+.74*Fn(.112*i),3.6*dt(.031*i+.17)+.56*Fn(.106*i)]}function Qy(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,c,l,h)=>Se(128+(t[a+l]-t[c+l])*h,0,255);for(let a=0;a<e;a++)for(let c=0;c<e;c++){let l=4*(a*e+c),h=4*(a*e+(c-1&r)),u=4*(a*e+(c+1&r)),f=4*((a-1&r)*e+c),d=4*((a+1&r)*e+c);n[l]=s(u,h,1,1.43),n[l+1]=s(d,f,1,1.43),n[l+2]=s(u,h,3,.72),n[l+3]=s(d,f,3,.72)}let o=new mi(n,e,e,An);return o.wrapS=o.wrapT=di,o.anisotropy=4,o.minFilter=wn,o.magFilter=nn,o.generateMipmaps=!0,o.needsUpdate=!0,o}function eb(i){let e=new un({roughness:.97,vertexColors:!0}),t={value:0},n=Qy(i),r=new ts().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=wi,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function Ym(){let i=[],e=[],t=[],n=new Map;function r(l,h,u,f,d=1){let m=i.length/3,x=n.get(f);return x||(x=new Ye(f),n.set(f,x)),i.push(l,h,u),e.push(x.r*d,x.g*d,x.b*d),m}function s(l,h,u,f){t.push(l,h,u,l,u,f)}function o(l,h,u,f,d,m=1,x=1){s(r(...l,d,m),r(...h,d,m),r(...u,d,x),r(...f,d,x))}function a(l,h,u,f,d,m,x){let v=l-f/2,p=l+f/2,M=u-m/2,S=u+m/2,g=h+d;o([v,h,S],[p,h,S],[p,g,S],[v,g,S],x,.77),o([p,h,S],[p,h,M],[p,g,M],[p,g,S],x,.77),o([p,h,M],[v,h,M],[v,g,M],[p,g,M],x,.77),o([v,h,M],[v,h,S],[v,g,S],[v,g,M],x,.77),o([v,g,S],[p,g,S],[p,g,M],[v,g,M],x)}function c(l){let h=new xt;h.setAttribute("position",new lt(i,3)),h.setAttribute("color",new lt(e,3)),h.setIndex(t),h.computeVertexNormals();let u=new ft(h,l);return u.castShadow=u.receiveShadow=!0,u}return{pt:r,quad:s,panel:o,post:a,finish:c,tri:(l,h,u)=>t.push(l,h,u)}}function go(i,e,t,n){let r=Ce(i,e);if(t<=27)return r;let s=.019*i+.012*e+.44*dt(.024*e-.013*i)+.15*dt(.038*i+.017*e)-1.22,o=.021*i-.028*e+.29*Fn(e*.052+i*.017),a=.058*i-.019*e+.81*dt(.018*i+.027*e),c=dt(s+.24*Fn(2*s)+.065*dt(a)),l=1.11-1.1*Math.sqrt(c*c+.012),h=dt(a*.73+dt(s)*1.23),u=1.08-1.07*Math.sqrt(h*h+.008),f=1.7+(1-.91*n)*(l*(15.4+5.9*Fn(o))+4.7*dt(o*.73)+2.3*dt(.041*i+.023*e)+u*(1.9+2.1*l));return r+yi((t-27)/39)*(f-r)}function*tb(i,e,t){let s=e/2,o=[];for(let M=-104;M<=104;M++){let S=Xn(M),g=S-47,_=g-18,b=_-29;o.push(Math.sign(M)*(S<=40?S*.3:S<=47?12+(S-40)*.86:_<=0?18.02+.82*g+.049*g*g:b<=0?48.656+2.58*_+.026*_*_:145.342+4.09*b+.74*b*b+.239*b**3))}let a=new xt,c=209*(s+1),l=new Float32Array(c*3),h=new Float32Array(c*2),u=new Float32Array(c*4),f=new Float32Array(c),d=new Float32Array(c*3),m=new Uint16Array(s*208*6),x=0;for(let M=0;M<=s;M++){M%10===0&&(yield);let S=i+M*2,g=it(S),_=Ct(S),b=dn(S),E=jy(S),A=S<500?46:1e3*Math.round(S/1e3),T=Xn(S-A)<2.5&&A<=It;for(let w=0;w<209;w++){let D=o[w],R=Xn(D),U=g+D,B=go(U,S,R,b);if(R<_){let ee=0;for(let z=0;z<5;z++){let ie=Xn(Xn(D-E[z])-Ky[z]);ee=ya(ee,yi(1-ie/.48)*(z<2?1:.66))}B-=.019*ee*yi(_-R)}let W=M*209+w;for(let ee=0;ee<4;ee++)u[W*4+ee]=E[ee];f[W]=E[4],l[3*W]=U,l[3*W+1]=B,l[3*W+2]=-S,h[2*W]=D,h[2*W+1]=_;let X=.962+.052*Fn(U*.19+S*.1)+.079*dt(B*.32+U*.04);if(R>16&&R<178&&b<.95){let ee=0;for(let z of[7,17,29]){let ie=U+z*.786,he=S+z*.618,se=go(ie,he,Xn(ie-it(he)),dn(he))-B;ee=ya(ee,yi((se/z-.411)/.215))}X*=1-.44*ee*yi((R-16)/12)*yi((178-R)/60)}if(T){let ee=Xn(U-it(A))-Ct(A)-1.38;X*=1-.64*yi(1-Math.hypot(ee*.57,(S-A)*.48))}d[3*W]=(.887-.076*b)*X,d[3*W+1]=(.484+.226*b)*X,d[3*W+2]=(.219+.328*b)*X,M&&w&&(m[x++]=W-209-1,m[x++]=W-209,m[x++]=W,m[x++]=W-209-1,m[x++]=W,m[x++]=W-1)}}yield,a.setAttribute("position",new at(l,3)),a.setAttribute("uv",new at(h,2)),a.setAttribute("color",new at(d,3)),a.setAttribute("grooves",new at(u,4)),a.setAttribute("skid",new at(f,1)),a.setIndex(new at(m,1)),a.computeVertexNormals();for(let M of[0,s]){let S=i+M*2,g=dn(S);for(let _=0;_<209;_++){let b=M*209+_,E=l[b*3],A=(R,U)=>go(R,U,Xn(R-it(U)),g),T=A(E-.65,S)-A(E+.65,S),w=A(E,S+.65)-A(E,S-.65),D=1/Math.hypot(T,1.3,w);a.attributes.normal.setXYZ(b,D*T,D*1.3,D*w)}}let v=a.attributes.normal.array;for(let M=0;M<v.length;M+=3){let S=.69*v[M]+.48*v[M+1]-.54*v[M+2],g=yi((.43-S)/.48);d[M]*=1-.42*g,d[M+1]*=1-.43*g,d[M+2]*=1-.21*g}let p=new ft(a,t);return p.receiveShadow=!0,p}function nb(i){let e=new ia({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function ib(i,e,t,n,r,s){let a=e()*6,c=[],l=.32+.54*e(),h=.83+.68*e(),u=e()*.42;for(let p=0;p<34;p++){let M=a+2*nh*(p+.34*e())/34,S=e()**4,g=.93+.078*dt(5*M)+.058*Fn(7*M)+e()*.1-.17*S,_=.012*dt(M*3)+.03*e()-.08*S-u*yi((.46+dt(M))*.9);c.push([Fn(M)*g,dt(M)*g*h,_,.91+.15*e()-.51*S])}let f=.43+.19*e(),d=po(t*713+n*831|0),m=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[f-.11,.9,10703669],[f-.05,.8,8404528],[f,.81,11757121],[f+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],x;for(let p=0;p<m.length;p++){let[M,S,g]=m[p],_=[],b=p>=2&&p<=6?d:e;for(let E=0;E<34;E++){let[A,T,w,D]=c[E],R=S*(1+ya(0,M)*(l-.66))*(.96+.08*b())*s,U=r*(M+ya(0,M)**2*w)+.34*(d()-.5);_.push(i.pt(t+A*R,U,n+T*R,g,D*(.84+d()*.32)))}if(p)for(let E=0;E<34;E++){let A=(E+1)%34;i.quad(x[A],x[E],_[E],_[A])}x=_}let v=i.pt(t,r*(.998-u*.2),n,13074515);for(let p=0;p<34;p++)i.tri(x[p],v,x[(p+1)%34])}function $m(i,e,t,n,r,s,o){let c=e()*6,l=s*(.5+e()*.78),h=i.pt(t,n+l,r,o),u;for(let f=0;f<5;f++){let d=c+f*2*nh/5,m=s*(.69+e()*.52),x=Fn(d)*m,v=dt(d)*m,p=i.pt(t+x,n-.31*s,r+v,o,.39);f||(u=p),i.pt(t+.61*x,n+l*(.56+.43*e()),r+.61*v,o,.97+e()*.23)}for(let f=0;f<5;f++){let d=u+f*2,m=u+(f+1)%5*2;i.quad(m,d,d+1,m+1),i.tri(m+1,d+1,h)}}function rb(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,c=s*(.3+.76*e()),l=s*(.05+.84*e()),h=s*(.035+e()*.07),u=Fn(a)*l,f=dt(a)*l,d=o%3?12162891:8943681;i.tri(i.pt(t+u*.16-h,n-.09,r+f*.16,d,.3),i.pt(t+u*.16+h,n-.09,r+f*.16+h,d,.42),i.pt(t+u+.18*c,n+c,r+f,d,1.55))}}var bi=1384744,mo=16774104,Li=16733964,th=6709849;function sb(i,e,t){let n=it(e)+t*(Ct(e)+.3),r=Ce(n,e),s=-e,o=(Ln(e+16)-Ln(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,mo),i.post(n,r+.79,s,.118,.31,.103,Li),i.post(n,r+.68,s,.111,.11,.105,bi),Xn(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,th);let a=Math.atan(Ln(e-16))+.22*t,c=(l,h,u=0)=>[n+l*Fn(a)-u*dt(a),r+h,s+l*dt(a)+u*Fn(a)];i.panel(c(-1.25,1.02),c(1.25,1.02),c(1.25,2.4),c(-1.25,2.4),mo),i.panel(c(-1.19,1.08,.012),c(1.19,1.08,.012),c(1.19,2.34,.012),c(-1.19,2.34,.012),bi);for(let l of[-.52,.52]){let h=l+t*.49,u=l+t*.06;i.panel(c(h,1.17,.023),c(u,1.17,.023),c(u-t*.57,1.71,.023),c(h-t*.57,1.71,.023),16763941),i.panel(c(h-t*.57,1.71,.023),c(u-t*.57,1.71,.023),c(u,2.25,.023),c(h,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,bi);let a=(h,u)=>{let f=Se((h-3.52)*1.42,0,1),d=Se((h-1.21)/3,0,1);return[n+t*(u?.85-f*f*.8:.018),r+h,s+.11*dt(4*d+e)*u]},c=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],l=[bi,mo,bi,Li,mo,Li,Li,Li,Li,Li];for(let h=1;h<c.length;h++){let u=c[h-1],f=c[h];i.panel(a(u,0),a(u,1),a(f,1),a(f,0),l[h-1])}}}function ob(i,e,t){let n=it(e),r=Ce(n,e),s=Ct(e)+1.38,o=ya(r,Ce(n-s,e),Ce(n+s,e))+7.35,a=-e;for(let l of[-1,1]){let h=n+l*s,u=Ce(h,e)-.13;i.post(h,u-.94,a,1.04,o-u+2.32,.81,bi),i.post(h,u-.94,a,1.39,1.19,1.19,bi),i.post(h,u-.94,a,1.13,1.38,.86,th),i.post(h,u+.44,a,1.11,.84,.85,Li);for(let f=0;f<3;f++){let d=u+1.54+f*.66;i.panel([h-.51,d,a+.41],[h+.51,d+.41,a+.41],[h+.51,d+.72,a+.41],[h-.51,d+.31,a+.41],mo)}for(let f of[-1,1])i.post(h+f*.507,u,a+.394,.072,o-u+1.28,.068,10263968);for(let f of[-1,1]){let d=h+l*f*1.39;i.post(d,Ce(d,e)-.7,a,.056,o-Ce(d,e)+3.4,.056,th),i.post(d,Ce(d,e)-.7,a,.161,.884,.161,bi),i.panel([d,o+1.41,a],[d+l*1.53,o+1.16,a-.43],[d+l*1.53,o+2.11,a-.43],[d,o+2.7,a],f>0?Li:bi)}}i.post(n,o,a,2*s+1.05,1.91,1.04,bi),i.post(n,o-.11,a,2*s+1.05,.12,1.04,Li),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,th),i.post(n,o-.17,a,2*s+.25,.07,.77,bi);for(let l of[-1,1])for(let h=0;h<7;h++)for(let u=0;u<5;u++)(h+u)%2===0&&i.post(n+l*(s-h*.36),o+.05+u*.36,a+.546,.36,.36,.04,mo);if(!t.has(e)){let l=document.createElement("canvas");l.width=1024,l.height=128;let h=l.getContext("2d");h.fillStyle="#152128",h.fillRect(0,0,1024,128),h.fillStyle="#fff1d9",h.textBaseline="middle",h.textAlign="center",h.font="102px Head, sans-serif",h.fillText(e===46?"DUST RIOT   /   START":e===It?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let u=new ni(l);u.colorSpace=Dt,u.anisotropy=4,t.set(e,new cn({map:u}))}let c=new ft(new ln(Zy(13.5,2*s-5.3),1.69),t.get(e));return c.position.set(n,o+.945,a+.556),c}function df(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,c=7826526,l=12688498,h=Math.floor(n()*(o-2))+1,u=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],f;for(let d=0;d<=o;d++){let m=e+d*s,x=Ct(m)+r+.48*dt(d*.87),v=it(m)+t*x,p=-m,M=go(v,m,x,dn(m)),S=d===h||d===o,g=.92-.36*n()-(S?.83:0),_=t*(.21*n()+(S?.57:0)),b=u.map(([E,A])=>[v+_*A-t*(E+.08),M+g+A,p+.18*A]);if(S||(i.post(v,M-.81,p,.143,g+1.23,.171,a),i.post(v,M+g+.306,p,.167,.095,.197,l),i.post(v-t*.134,M+g-.034,p,.142,.068,.072,2696997)),d&&d!==h+1){let E=n()>.5;for(let A=1;A<b.length;A++){let T=A===9||A===4?a:E&&A>5?l:c;i.panel(f[A-1],b[A-1],b[A],f[A],T,.64+.31*n(),.75+.33*n())}}f=b}}function ab(i){let e=new un({vertexColors:!0,roughness:.92,side:Gt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*cb(i,e,t,n,r){let s=Ym(),o=po(38708+i),a=!1,c=Ym(),l=po(i+9476),h=po(8517+i),u=[],f=dn(i),d=i<2e3||i>5900&&i<8100,m=po(11689+i*23);i>=0&&i<It&&f<.65&&(i===0?(df(c,19,1,m),df(c,74,-1,m)):m()<(d?.67:.32)&&df(c,i+7+m()*67,m()>.5?1:-1,m));for(let x of[-1,1]){for(let v=0;v<e;v+=12){let p=i+v;p>=0&&p<=It&&Xn(p-46)>4&&Xn(p-1e3*Math.round(p/1e3))>3&&sb(c,p,x)}if(yield,f<.5&&o()<(d?.81:.24)){let v=i+o()*e,p=it(v)+x*(d?117+o()*65:146+o()*76),M=d?36+o()*38:18+o()*24,S=d?2+Math.floor(o()*3):2;for(let g=0;g<S;g++){let _=p+x*o()*25,b=-v+o()*90-45,E=g===0?34+o()*19:14+o()*19;ib(s,o,_,b,M*(1-g*.17)+o()*3,E),a=!0}}for(let v=0;v<48;v++){v%16===0&&(yield);let p=i+l()*e,M=Ct(p)+.78+l()**2*19,S=it(p)+M*x,g=.11+l()**2*(M<Ct(p)+4?.29:.76);if(v%3===0&&f<.8){let _=2+l()*3;for(let b=0;b<_;b++){let E=S+l()-.5,A=p+l()-.5;rb(c,l,E,go(E,A,Xn(E-it(A)),dn(A))-.045,-A,.15+l()*.77)}}else if(f<.5||l()>.57){let _=1+l()*2.3;for(let b=0;b<_;b++){let E=S+l()-.5,A=p+l()-.5;$m(c,l,E,go(E,A,Xn(E-it(A)),dn(A))-g*.21,-A,g,l()>.42?10049332:12748883),g*=.47}}}}if(f<.7)for(let x=0;x<28;x++){x===14&&(yield);let v=i+h()*e,p=(h()>.5?-1:1)*(Ct(v)-1.73+h()*5.26),M=.047+h()**2*.102,S=5+h()*12;for(let g=0;g<S;g++){let _=v+(h()-.5)*4.3,b=it(_)+p+h()+h()-1,E=M*(.21+.81*h()**2);$m(c,h,b,Ce(b,_)-E*.34,-_,E,h()>.41?9133888:11501914)}}for(let x=Math.ceil(i/1e3)*1e3;x<i+e;x+=1e3)x>=0&&x<=It&&u.push(ob(c,x===0?46:x,n));if(yield,a){let x=s.finish(r);x.castShadow=x.receiveShadow=!1,u.push(x),yield}return u.push(c.finish(t)),u}function Zm(i){let e=Jy(),t=eb(e),n=nb(e),r=ab(e),s=120,o=new Map,a=new Map,c=new Map;function*l(h){let u=h*s,f=yield*tb(u,s,t),d=yield*cb(u,s,r,a,n);return[f,...d]}return h=>{let u=Math.floor(h/s);for(let[f,d]of o)if(f<u-1||f>u+5){for(let m of d)i.remove(m),m.geometry.dispose();o.delete(f)}for(let f of c.keys())(f<u-1||f>u+5)&&c.delete(f);for(let f=u-1;f<=u+5;f++)if(!o.has(f)){c.has(f)||c.set(f,l(f));let d=c.get(f),m=d.next();if(f<=u+2)for(;!m.done;)m=d.next();if(m.done&&(o.set(f,m.value),i.add(...m.value),c.delete(f)),f>u+2)break}}}var{min:ih,max:lb,abs:pf,sin:mf,cos:hb,hypot:ub,random:qn}=Math;function fb(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(c,l){let h=Math.floor(c),u=Math.floor(l),f=c-h,d=l-u;f=f*f*(3-2*f),d=d*d*(3-2*d);let m=h&255,x=h+1&255,v=(u&255)*256,p=(u+1&255)*256;return(s[v+m]*(1-f)+s[v+x]*f)*(1-d)+(s[p+m]*(1-f)+s[p+x]*f)*d}for(let c=0;c<256;c++)for(let l=0;l<256;l++){let h=(l-128)/128,u=(c-128)/128,f=0,d=.77,m=2*h+o(h*3,u*3)*.62,x=2*u+o(u*3,h*3)*.62;for(let M=0;M<6;M++){f+=d*(o(m+23,x+16)-.5),d*=.57;let S=m;m=m*1.61-x*1.23,x=S*1.23+x*1.61}let v=h*h+u*u,p=lb(0,1-v);t[c*256+l]=Se((p+f*.92-.19)*p*1.16,0,1)}for(let c=1;c<255;c++)for(let l=1;l<255;l++){let h=c*256+l,u=h*4;e[u]=Se(128+(t[h-1]-t[h+1])*860,0,255),e[u+1]=Se(128+(t[h-256]-t[h+256])*860,0,255),e[u+2]=r()*255,e[u+3]=t[h]*255}let a=new mi(e,256,256);return a.magFilter=nn,a.minFilter=wn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function Jm(i,e,t){let n=t?6600:1760,r=t?new xt:new is,s=t?at:gi,o=new s(new Float32Array(n*4),4).setUsage(ri),a=new s(new Float32Array(n*4),4).setUsage(ri),c=new s(new Float32Array(n*4),4).setUsage(ri);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",c),t?(r.setAttribute("position",new at(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new lt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let l=new Lt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
   attribute vec4 spawn,launch,state;
   uniform vec3 sun;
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
    float size=px*state.y/max(.25,-mv.z);
    gl_PointSize=clamp(size,1.,9.);
    float a=(1.-life*life)*smoothstep(.12,1.4,size)*smoothstep(.9,4.,-mv.z);
    pigment=vec4(mix(vec3(.155,.058,.022),vec3(.99,.61,.31),r*r),a*state.z);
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
    float d=abs(q.x)+abs(q.y*.77);
    if(d>.59)discard;
    gl_FragColor=vec4(pigment.rgb*(1.-q.y*.75+q.x*.34),pigment.a);
   `:`
    vec4 field=texture2D(cloud,uvP);
    float alpha=field.a*pigment.a;
    if(alpha<.004)discard;
    vec2 norm=field.rg-.502;
    float lit=1.+dot(illum,norm)*.69+(field.b-.5)*.09;
    gl_FragColor=vec4(pigment.rgb*lit,alpha);
   `}
   #include <colorspace_fragment>
   }`}),h=t?new Zr(r,l):new ft(r,l);h.frustumCulled=!1,h.renderOrder=t?5:4,i.add(h);let u=0,f=0;return{add(d,m,x,v,p,M,S,g,_,b,E){let A=u++%n;o.setXYZW(A,d,m,-x,e.clock.value-E),a.setXYZW(A,v,p,M,S),c.setXYZW(A,qn(),g,_,b),f++},update(){if(!f)return;let d=ih(n,u);t?r.setDrawRange(0,d):r.instanceCount=d;for(let m of[o,a,c])m.needsUpdate=!0;f=0},clear(){u=f=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function db(i,e){let n=new xt,r=new Uint16Array(2200*6),s=new at(new Float32Array(2200*12),3).setUsage(ri),o=new at(new Float32Array(2200*16),4).setUsage(ri);for(let f=0;f<2200;f++){let d=f*4;r.set([d,d+1,d+2,d+2,d+1,d+3],f*6)}n.setIndex(new at(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new Lt({transparent:!0,uniforms:e,depthWrite:!1,side:Gt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let c=new ft(n,a);c.frustumCulled=!1,c.renderOrder=1,i.add(c);let l=0,h=!1;function u(f,d,m,x){let v=d.x+m*.302*d.cy,p=d.s-m*.302*d.sy;s.setXYZ(f,v,Ce(v,p)+.023,-p),o.setXYZW(f,m,d.travel,e.clock.value,x)}return{add(f,d,m){let x=l++%2200*4;u(x,f,-1,m),u(x+1,f,1,m),u(x+2,d,-1,m),u(x+3,d,1,m),h=!0},update(){h&&(n.setDrawRange(0,ih(l,2200)*6),s.needsUpdate=o.needsUpdate=!0,h=!1)},clear(){l=0,n.setDrawRange(0,0)}}}function Km(i){let e={cloud:{value:fb()},clock:{value:0},px:{value:720},sun:{value:new F(42,29,-33).normalize()}},t=Jm(i,e,!1),n=Jm(i,e,!0),r=db(i,e),s=[],o=[],a=null;function c(){s.length=o.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function l(h,u,f){if(u<=0)return;let d=h.land>.16&&h.land>(o[h.i]||0)+.055;o[h.i]=h.land;let m=mf(h.yaw),x=hb(h.yaw),v=h.model===1||h.model===3?1.37:1.327,p=Se((pf(h.x-it(h.s))-Ct(h.s)+2)/4,0,1),M=Se(pf(h.vx-h.v*m)/6+pf(h.steer)*.55,0,1.4),S=Se(h.v/46,.08,1.19)*(.86+p*.64+h.boost*.33+M*.44)*(1-dn(h.s)*.66);for(let g=0;g<4;g++){let _=g>=2,b=g%2?1:-1,E=_?v:-v,A=h.i*4+g,T=h.x+b*.93*x-E*m,w=h.s-E*x-b*.93*m,D=Ce(T,w),R=h.y-E*mf(h.pitch)+b*.93*mf(h.roll)-D;if(h.v<1.6||R>.237){s[A]=null;continue}let U=s[A],B=U?ub(w-U.s,T-U.x):0;(B>9||U&&w<U.s)&&(U=null);let W=U?U.travel+B:0,X=d||!U&&h.land>.135,ee=s[A]={x:T,s:w,sy:m,cy:x,travel:W,y:D};U&&B>.002&&r.add(U,ee,(_?.84:.34)*(.78+p*.29+M*.21));let z=U?B:ih(h.v*u,.6),ie=(_?1:.52)*S,he=Math.floor(qn()+z*(f?3.4:1.17)*(_?1:.42)+(X?f?12:4:0)),se=f?Math.floor(qn()+z*(_?13:4)*(1+M*.35)+(X?84:0)):0;for(let De=0;De<he+se;De++){let Ge=De>=he,He=Ge||qn()<(_?.52:.37),Me=U?qn():0,$=(qn()-.5)*.32,re=T+(U?(U.x-T)*Me:0)+$*x,q=w+(U?(U.s-w)*Me:0)-$*m,_e=D+(U?(U.y-D)*Me:0),le=qn(),ye=(X?1.85:1)*(.53+ie)*(.32+.68*le),L=(b*(_?1.6:2.3)+(qn()-.5)*3.3)*ye+h.vx*.12,C=(_?qn()*8-.8:qn()*4-8)*ye,H=L*x-C*m,Y=L*m+C*x,Z=(Ge?4.14:He?3.6:3.85)*ye,Q=Ge?.24+.55*le:He?.33+.35*le:1.32+qn()*.9,ne=Ge?.006+.024*qn()**3:(He?.79:1.28)*(.64+qn()*.66)*(X?1.38:1),O=Ge?.79:(He?.79:.334)*ih(1.35,ie+.14)*(f?1:1.18);(Ge?n:t).add(re,_e+.11,q,H,Z,Y,Q,ne,O,+He,(X?0:Me-1)*u)}}}return{emit:l,clear:c,update(h,u){a||(a=i.children.find(f=>f.isDirectionalLight)),a&&e.sun.value.subVectors(a.position,a.target.position).normalize(),e.clock.value+=h,e.px.value=u,t.update(),n.update(),r.update()}}}var{PI:jm,sin:Tr,cos:ba,abs:gf,random:pb,max:Er,min:xo}=Math,Qm=F;function mb(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new ni(t);return n.colorSpace=Dt,n}function gb(i){let e=new ts().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let c=o.createLinearGradient(0,251,0,407);c.addColorStop(0,"#e2b184"),c.addColorStop(1,"#ae7855"),o.fillStyle=c,o.fillRect(0,252,1024,260);let l=new ni(s);l.mapping=eo,l.colorSpace=Dt,i.environmentIntensity=.24,i.environment=l});e.colorSpace=Dt,e.wrapS=wi;let t=new Lt({side:fn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new ft(new vr(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function xb(i){let e=new Jr(1,1,Ii),t=new ti(1,1,{depthTexture:e,samples:0,colorSpace:Dt}),n=new Zs,r=new ns(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Ne},focal:{value:0},motion:{value:0},seed:{value:0}},o=new Lt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new ft(new ln(2,2),o)),(a,c,l,h)=>{let{width:u,height:f}=i.domElement,d=u*f>36e5?0:xo(2,i.capabilities?.maxSamples||0);t.samples!==d&&(t.dispose(),t.samples=d),t.setSize(u,f),s.px.value.set(1/u,1/f),s.focal.value=.5*f*c.projectionMatrix.elements[5],s.motion.value=l,s.seed.value=h%13,i.setRenderTarget(t),i.render(a,c),i.setRenderTarget(null),i.render(n,r)}}function vb(i,e){let t=new Zs,n=new gn(63,1,.14,1500),r=gb(t),s=Zm(t),o=qm(t),a=Km(t),c=Im(t);t.fog=new jo(16766629,.00345);let l=new aa(16771271,3.2);t.add(l,l.target,new oa(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=ca,l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),l.shadow.normalBias=.014,l.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let h=mb(64,A=>{let T=A.createRadialGradient(32,32,1,32,32,32);T.addColorStop(0,"#fff"),T.addColorStop(.55,"#ffffffb0"),T.addColorStop(1,"#ffffff00"),A.fillStyle=T,A.fillRect(0,0,64,64)}),u=xb(e),f=[],d=0,m=0,x=0,v=0,p=1,M=!1,S=0;function g(A,T=0,w=!1){p=1,v=0,S=0,w!==M&&(M=w,l.shadow.mapSize.setScalar(xo(e.capabilities.maxTextureSize,w?4096:2048)),l.shadow.map?.dispose(),l.shadow.map=null);for(let D of f)t.remove(D.group,D.shade),D.shade.geometry.dispose(),D.shade.material.dispose(),D.dispose?.();a.clear(),x=m=d=0,f=A.list.map(D=>{let R=Wm(D.model,D.i===T);return R.shade=new ft(new ln(3.8,5.85,5,8).rotateX(-jm/2),new cn({color:4661526,map:h,depthWrite:!1,transparent:!0})),t.add(R.group,R.shade),R})}let _=new Qm,b=new Qm;function E(A,T,w,D,R=null){let U=innerWidth,B=innerHeight,W=xo(3840/U,2160/B,(e.capabilities.maxTextureSize||4096)/Er(U,B)),X=M||R?.capture?W:xo(Er(1,devicePixelRatio),W)*p;(e.domElement.width!==Math.floor(U*X)||e.domElement.height!==Math.floor(B*X))&&e.setDrawingBufferSize(U,B,X),s(T.s),o(A,T,w),c(A,T,w);let ee=T.y,z=T.s,ie=T.x;l.position.set(ie+42,ee+29,-z-33),l.target.position.set(ie,ee,-z);for(let Me of A.list){let $=f[Me.i];if($.group.visible=$.shade.visible=!Me.out&&gf(Me.s-z)<290&&(!Me.done||Me===T),!$.group.visible)continue;$.update(Me,w);let re=Ce(Me.x,Me.s),q=$.shade.geometry.attributes.position,_e=Tr(Me.yaw),le=ba(Me.yaw);for(let ye=0;ye<q.count;ye++){let L=q.getX(ye),C=q.getZ(ye);q.setY(ye,Ce(Me.x+L*le-C*_e,Me.s-L*_e-C*le)-re)}q.needsUpdate=!0,$.shade.position.set(Me.x,re+.048,-Me.s),$.shade.rotation.y=-Me.yaw,$.shade.material.opacity=.8/(1+Er(0,Me.y-re)*.92),gf(Me.s-z)<130&&a.emit(Me,w,gf(Me.s-z)<24)}a.update(w,B*X*.89);let he=1-Math.exp(-w*7);x+=(T.yaw*.78+Math.atan2(T.vx,Math.max(T.v,4))*.13-x)*he;let se=Se((T.v-10)/55,0,1);d+=(T.boost-d)*he;let De=D===1?12.25:9.48+.46*se+.29*d,Ge=D===1?5.77:3.73+.31*se,He=.049*T.hit+.034*T.land;if(R){let Me=R.angle-T.yaw,$=R.dist*Math.cos(R.elev),re=ie+$*Tr(Me),q=z-$*ba(Me);n.position.set(re,Er(ee+1.05+R.dist*Tr(R.elev),Ce(re,q)+.22),-q),_.set(ie,ee+1.03,-z)}else if(D===2)n.position.set(ie+8.4,ee+1.33,-z+3.2+2.8*Tr(A.t*1.12)),n.position.y=Er(n.position.y,Ce(n.position.x,-n.position.z)+.32),_.set(ie,ee+1.03,-z+.55);else if(D===3){let Me=Se(A.t/5.8,0,1),$=12+Tr(jm*Me)*4;n.position.set(ie-$,Er(Ce(ie-$,z+18-35*Me)+1.5,ee+1.45),-z-18+35*Me),_.set(ie,ee+1.02,-z-.47)}else{let Me=ie-De*Tr(x),$=z-De*ba(x);n.position.set(Me,Er(ee+Ge+.16*d,Ce(Me,$)+1.34),-$);let re=Ce(ie+Tr(x)*14,z+14*ba(x))-Ce(ie,z);m+=(Se(re*.52,-1.12,1.07)-m)*he,_.set(ie+Tr(x)*10,ee+1.13+m,-z-10*ba(x))}R||(n.position.y+=He*(pb()-.5)*4),n.fov=R?34:D===3?23:D===2?39:(D===1?63:56)+se*8.5+d*5.5,n.aspect=U/B,n.updateProjectionMatrix(),n.lookAt(_),R||n.rotateZ(-T.steer*.022),r.position.copy(n.position),R||p>.72?u(t,n,R||D>=2?0:se*se*.009+d*.024,A.t):e.render(t,n),!M&&!R&&w>.001&&(v=v*.95+xo(.08,w)*.05,S++,S>42&&v>.031&&p>.53&&(p=Er(.53,p*.84),S=0,v=.019),S>220&&v<.018&&p<1&&(p=xo(1,p/.84),S=0,v=.021))}return{quality:!0,reset:g,replay(){x=m=d=0,a.clear()},draw:E,project(A){return b.set(A.x,A.y+3,-A.s).project(n),b.z<1&&b.z>0?[(b.x+1)*innerWidth/2,(1-b.y)*innerHeight/2]:null}}}function e0(i){let e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!1,alpha:!1});return t?vb(i,new Yl({canvas:e,context:t,antialias:!1,alpha:!1})):null}var wr=i=>Math.floor(Math.max(i,0)/60)+":"+(Math.max(i,0)%60).toFixed(2).padStart(5,"0"),xf=[];for(let i=60;i<It-35;i+=4){let e=Math.atan(Ln(i+44))-Math.atan(Ln(i-44));if(Math.abs(e)<.27)continue;let t=xf.at(-1);t&&i-t.s<96&&Math.sign(t.bend)===Math.sign(e)?Math.abs(e)>Math.abs(t.bend)&&Object.assign(t,{s:i,bend:e}):xf.push({s:i,bend:e})}function t0(i,e,t,n,r,s,o,a,c){let l=Math.min(2,devicePixelRatio),h=innerWidth,u=innerHeight;(i.width!==Math.round(h*l)||i.height!==Math.round(u*l))&&(i.width=Math.round(h*l),i.height=Math.round(u*l));let f=i.getContext("2d");f.setTransform(l,0,0,l,0,0),f.clearRect(0,0,h,u);let d=Math.min(h/1200,u/680,1.65),m=h/d,x=u/d,v="#ff721d",p="#fff4dc",M="#06131ce5",S="#43e2ee",g="#ff4331";f.scale(d,d);let _=(T,w,D,R,U=M)=>{f.fillStyle=U,f.fillRect(T,w,D,R)},b=(T,w,D,R=18,U=p,B="left",W="Head",X=1/0)=>{f.fillStyle=U,f.font=R+"px "+W,f.textAlign=B,f.textBaseline="middle",Number.isFinite(X)?f.fillText(T,w,D,X):f.fillText(T,w,D)};f.save();let E=f.createLinearGradient(0,0,0,x);if(E.addColorStop(0,"#00102391"),E.addColorStop(.22,"#00000000"),E.addColorStop(.72,"#00000000"),E.addColorStop(1,"#080e18bd"),_(0,0,m,x,E),n.hit>.05){let T=f.createRadialGradient(m/2,x/2,x*.31,m/2,x/2,m*.52);T.addColorStop(0,"#ff430000"),T.addColorStop(1,"rgba(255,40,0,"+n.hit*1.8+")"),_(0,0,m,x,T)}if(t.test)_(32,28,278,85),_(32,28,5,85,v),b("SAND TEST",52,56,30),b(["CHASE CAMERA","WIDE CAMERA","SIDE CAMERA","TELEPHOTO"][s],52,91,14,v,"left","Body"),b(r?"0.35\xD7":"1.0\xD7",285,57,23,S,"right"),_(32,116,278,32),b((Tn[n.suspension]||Tn[0]).name.toUpperCase()+"  /  SUSPENSION",52,132,16,S),_(32,x-105,637,73),b(c?[["cam","CAMERA"],["slow","SLOW"],["reset","REPLAY"],["hud","HUD"],["pause","EXIT"]].map(([T,w])=>c.name(T).toUpperCase()+" "+w).join("    "):"C   CAMERA      T   SLOW MOTION      R   REPLAY      H   HUD      P   PHOTO      ESC   EXIT",50,x-78,17),b("AUTO DRIVE     /     "+(n.land>.22?"IMPACT":n.air>.12?"AIRBORNE     "+Math.max(0,n.y-Ce(n.x,n.s)).toFixed(1)+" M":"ON SAND"),50,x-50,13,v,"left","Body");else{let T=Do(t.list),w=T.indexOf(n)+1,D=t.royale,R=D?T.filter(q=>!q.out).length:t.list.length,U=D&&R>1?T[R-1]:null,B=U===n&&t.t>0&&!n.out,W=[],X=t.t<.7||s===2?[]:T.filter(q=>q!==n&&!q.out&&!q.done&&q.s>n.s+2&&q.s<n.s+65),ee=q=>Math.hypot(q.x-n.x,q.s-n.s);X.sort((q,_e)=>ee(q)-ee(_e));for(let q of X){if(W.length>=3)break;let _e=e.project(q);if(!_e)continue;let le=_e[0]/d,ye=_e[1]/d;ye<138||ye>x-127||le<54||le>m-54||le<285&&ye<201||le>m-232&&ye<340||Math.abs(le-m/2)<192&&ye<Math.max(205,x*.23+48)||le<305&&ye>x-244||W.some(L=>Math.abs(L.x-le)<102&&Math.abs(L.y-ye)<31)||(W.push({x:le,y:ye}),f.globalAlpha=Se(1.5-(q.s-n.s)/50,.32,1),_(le-48,ye-24,96,22,"#09131bcc"),b(q.name,le,ye-13,13,q.bot?p:S,"center","Body",88),_(le-48,ye-2,96*q.hp/100,3,q.bot?v:S))}if(f.globalAlpha=1,_(32,28,201,70),_(32,28,5,70,B?g:v),b(w,92,64,46,p,"right"),b("/ "+(n.out?t.list.length:R),101,70,24,"#bfc5c2"),b("PLACE",101,46,12,v,"left","Body"),b("KOs",183,46,12,v,"left","Body"),b(n.kos,187,71,26),D){let q=Math.max(0,Math.ceil(t.nextCut-T[0].s)),_e=q<=180,le=B?g:_e?"#ffd761":v,ye=m/2-160;_(ye,28,320,70),_(ye,63,320,4,"#39454a"),_(ye,63,320*Se(1-q/1e3,0,1),4,le),b(U?"LAST DROPS IN":"ROYALE OVER",ye+15,46,19,p),U&&b(q+" M",ye+305,46,24,_e||B?le:p,"right");let L=t.lastCut,C=Oh[Bh(n.s)].toUpperCase()+"   /   "+(n.s/1e3).toFixed(2)+" KM",H=p;t.t<=0?C="ONE LIFE   /   LAST DRIVER WINS":B?(_(ye,67,320,31,"#a5291a"),C="LAST PLACE   /   PASS "+T[R-2].name.toUpperCase()):U&&w===R-1&&_e?(H="#ffd761",C="HOLD POSITION   /   "+Math.max(0,Math.round(n.s-U.s))+" M CLEAR"):L&&t.t-L.t<2.6&&(C=L.name.toUpperCase()+" ELIMINATED",H="#ffd761"),b(C,m/2,83,16,H,"center")}else{b(Oh[Bh(n.s)].toUpperCase(),m/2,39,25,p,"center");let q=340;_(m/2-q/2,59,q,6,M),_(m/2-q/2,59,q*n.s/It,6,v);for(let _e=0;_e<=6;_e++)_(m/2-q/2+_e*q/6,56,2,12,p);b((n.s/1e3).toFixed(2)+"  /  12 KM",m/2,85,15,p,"center","Body")}b(wr(t.t),m-102,51,31,p,"right");let z=!D&&t.splits?.latest;if(z&&t.t-z.at<4.2){let{delta:q,km:_e,record:le}=z,ye=q===null?p:le?"#72ffaf":"#ffc487",L=q===null?wr(z.at):Math.abs(q)<.005?"EVEN":(q>0?"+":"\u2212")+Math.abs(q).toFixed(2)+" s";_(m/2-107,103,214,35),b(_e+" KM  /  "+(q===null?"SPLIT":"VS BEST"),m/2-95,121,14,p),b(L,m/2+95,121,21,ye,"right")}let ie=["",g,g,g,S,"#68ff9c","#72acff","#ff8b42",g,g,S],he=["","TIRE PILE","ENGINE WRECK","FUEL DRUM","NITRO  +  FULL TANK","ARMOR REPAIRED","SHIELD ONLINE","FURY  \u2022  RAPID FIRE","HARD LANDING","COLLISION","CLEAN LANDING  \u2022  NITRO"],se={nitro:S,repair:"#68ff9c",shield:"#72acff",fury:"#ff8b42"};if(_(32,101,201,31,M),D)b("ROYALE",49,117,16,v),b(R+" LEFT",215,117,18,p,"right");else{b("LIVES",49,117,13,p,"left","Body");for(let q=0;q<3;q++)_(111+q*35,112,30,9,n.lives>q?n.lives===1?g:v:"#485057")}let De=0;for(let[q,_e,le,ye]of[["SHIELD",ie[6],n.shield,8],["NITRO",S,n.nitro,4],["FURY",ie[7],n.fury,8]]){if(!le||n.reboot||q==="SHIELD"&&le<=.96&&n.event!==6)continue;let L=x-153-De++*36;_(32,L,218,33),_(32,L+31,218*le/ye,2,_e),b(q,47,L+16,18,_e),b(le.toFixed(1)+" s",230,L+16,17,p,"right")}let Ge=Qn.find(([q])=>q>n.s);Ge&&Ge[0]-n.s<Math.max(150,n.v*3)&&n.air<.1&&(_(32,140,201,34,M),b("JUMP",49,157,17,"#ffd761"),b(Math.ceil((Ge[0]-n.s)/5)*5+" M",215,157,20,p,"right"));let He=m-102,Me=228;f.save(),f.beginPath(),f.arc(He,Me-52,71,0,Math.PI*2),f.clip(),_(He-72,Me-125,144,145,"#081624ab"),f.translate(He,Me),f.rotate(-n.yaw),f.beginPath();for(let q=-80;q<=320;q+=4)f.lineTo((it(n.s+q)-n.x)*.55,-q*.55);f.strokeStyle="#d99758",f.lineWidth=11,f.stroke(),f.strokeStyle="#fbe9c6",f.lineWidth=2,f.stroke();for(let q=n.cursor;q<en.length&&en[q].s-n.s<238;q++){let _e=en[q];_((_e.x-n.x)*.55-2,(n.s-_e.s)*.55-2,4,4,se[_e.kind]||g)}for(let q of t.list)q.out||(f.beginPath(),f.fillStyle=q===n?S:"#152839",f.arc((q.x-n.x)*.55,(n.s-q.s)*.55,q===n?5:3,0,7),f.fill());f.restore();let $=xf.find(q=>q.s>n.s+4);if($&&$.s-n.s<210){let q=$.s-n.s,le=q<Math.max(55,n.v*1.1)?v:p;_(He-74,259,148,49,M),f.save(),f.translate(He-48,285),f.scale(Math.sign($.bend),1),f.strokeStyle=le,f.lineWidth=3.5,f.lineCap="round",f.lineJoin="round",f.beginPath(),f.moveTo(-9,11),f.lineTo(-9,3),f.quadraticCurveTo(-9,-7,1,-7),f.lineTo(11,-7),f.moveTo(5,-13),f.lineTo(11,-7),f.lineTo(5,-1),f.stroke(),f.restore(),b((Math.abs($.bend)>.65?"HARD ":"")+($.bend>0?"RIGHT":"LEFT"),He-22,274,14,le),b(Math.round(q/5)*5+" M",He-22,293,19,p)}_(32,x-115,218,83),_(32,x-115,4,83,v);for(let[q,_e,le,ye]of[[0,"ARMOR",n.hp,n.hp<35?g:v],[1,"NITRO",n.charge,S]]){let L=x-90+q*32;(!q||!n.boost)&&b(_e,47,L,16),_(108,L-4,124,9,"#33434b"),_(108,L-4,124*le/100,9,ye)}if(n.boost&&(_(32,x-115,4,83,S),_(108,x-64,124*n.charge/100,2,"#eaffff"),b("BOOST",47,x-58,16,S)),t.t>=.7)for(let[q,_e,le,ye]of[[-1,"Q","LEFT RAM",n.ram],[0,"SPACE","PULSE",n.shot],[1,"E","RIGHT RAM",n.ram]]){c&&(_e=c.name(["ramL","fire","ramR"][q+1]).toUpperCase());let L=m/2+q*123,C=x-61;_(L-57,C-27,114,57),_(L-57,C+27,114*Se(1-ye/(n.fury?q?.72:.66:q?1.8:2.35),0,1),3,ye?g:v),b(ye?ye.toFixed(1)+" s":_e,L,C-10,13,ye?g:v,"center","Body"),b(le,L,C+10,18,p,"center")}let re=n.reboot?"REPAIRING  "+n.reboot.toFixed(1):n.flash>0?he[n.event]:n.hit?"HIT!":Math.abs(n.x-it(n.s))>Ct(n.s)?"DEEP SAND   \u2022   "+(c?c.name("reset").toUpperCase():"R")+" TO RECOVER":n.air>.45?"AIR  +"+n.air.toFixed(1)+" s":"";re&&(_(m/2-140,x*.23-20,280,40),b(re,m/2,x*.23,21,n.flash&&!n.reboot?ie[n.event]:p,"center")),t.t<.7&&(f.shadowColor="#0006",f.shadowOffsetY=4,b(t.t>0?"GO!":Math.min(3,Math.ceil(-t.t)),m/2,x*.36,122,t.t>0?v:p,"center"),f.shadowOffsetY=0,_(m/2-255,x-87,510,58),b(c?(c.name("gas")+"  GAS      STICK  STEER      "+c.name("brake")+"  BRAKE      "+c.name("nitro")+"  NITRO").toUpperCase():"W  GAS      A / D  STEER      S  BRAKE      SHIFT  NITRO",m/2,x-58,17,p,"center"))}_(m-227,x-115,195,83),_(m-227,x-115,5,83,n.boost?S:v),b(Math.round(n.v*2.2369363),m-125,x-74,54,n.boost?S:p,"right"),b("MPH",m-115,x-86,17,p),b(Math.round(n.v*3.6)+" KM/H",m-115,x-59,14,"#cbdadd");let A=a??[15,25,35,46,56].filter(T=>n.v>T).length;b("G"+(A+1),m-49,x-86,18,n.boost?S:v,"right"),f.restore()}var Sa=(i,e=1)=>Math.max(0,Math.min(e,i)),Jt=(i,e,t,n=.045)=>i.setTargetAtTime(e,t,n),Ma=[15,25,35,46,56,78],n0=[1,1.12,.83,1.06,1.18],rh=class{constructor(){this.muted=!1,this.running=!1,this.previous=[],this.gear=0,this.nextShift=0,this.time=-1/0}resume(){if(!this.ctx){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;try{this.ctx=new e({latencyHint:"interactive"}),this.setup()}catch{this.ctx?.close(),this.bus=null,this.ctx=null;return}}this.ctx.resume().catch(()=>{}),this.running=!0,this.setMuted(this.muted)}setMuted(e){this.muted=!!e,this.bus&&Jt(this.bus.gain,this.muted||!this.running?0:.64,this.ctx.currentTime,.012)}stop(){this.running=!1,this.setMuted(this.muted),this.previous=[],this.time=-1/0,this.nextShift=0,this.gear=0}setup(){let e=this.ctx,t=e.createDynamicsCompressor();t.threshold.value=-15,t.knee.value=9,t.ratio.value=6,t.attack.value=.003,t.release.value=.13,this.bus=e.createGain(),this.bus.gain.value=0,this.bus.connect(t).connect(e.destination);let n=(c,l)=>{let h=e.createBuffer(1,c,e.sampleRate),u=h.getChannelData(0);for(let f=0;f<c;f++)u[f]=l(f/c);return h};this.noise=n(2*e.sampleRate,()=>2*Math.random()-1);let r=[.006,-.013,.082,-.025,-.035,.052,.013,-.043],s=[1,.75,.94,.69,.91,.81,.84,.74],o=n(Math.round(e.sampleRate*.32),c=>{let l=0,h=Math.floor(c*32);for(let u=h-2;u<=h+1;u++){let f=(u+32)%32,d=c*32-u-r[f%8]-.012*Math.sin(f*3.53429174);d>0&&(l+=s[f%8]*(Math.sin(d*5.8)*Math.exp(-2.75*d)+.28*Math.sin(d*19)*Math.exp(-4*d)+.15*Math.sin(d*38)*Math.exp(-7*d)))}return Math.tanh(2.65*(l-.125))}),a=(c,l,h,u=.7)=>{let f=e.createBufferSource(),d=e.createBiquadFilter(),m=e.createGain(),x=e.createStereoPanner();return m.gain.value=0,f.buffer=c,f.loop=!0,d.type=l,d.frequency.value=h,d.Q.value=u,f.connect(d).connect(m).connect(x).connect(this.bus),f.start(0,Math.random()*c.duration),{rate:f.playbackRate,cutoff:d.frequency,gain:m.gain,pan:x.pan}};this.engine=a(o,"lowpass",500),this.exhaust=a(o,"bandpass",145,1.2),this.intake=a(this.noise,"bandpass",600,.75),this.road=a(this.noise,"bandpass",1800,.58),this.wind=a(this.noise,"lowpass",480),this.jet=a(this.noise,"bandpass",1150,1.8),this.rival=a(o,"lowpass",600)}fx(e,t,n,r,s,o=0,a=0){if(!this.running||this.muted)return;let c=this.ctx,l=c.currentTime+a,h=e==="bandpass"||e==="lowpass",u=h?c.createBufferSource():c.createOscillator(),f=h?c.createBiquadFilter():u;h&&(u.buffer=this.noise,f.Q.value=.95,u.connect(f)),f.type=e,f.frequency.setValueAtTime(t,l),f.frequency.exponentialRampToValueAtTime(n,l+s);let d=c.createGain(),m=c.createStereoPanner();m.pan.value=Math.max(-1,Math.min(1,o)),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(r,l+.005),d.gain.exponentialRampToValueAtTime(1e-4,l+s),f.connect(d).connect(m).connect(this.bus),h?u.start(l,Math.random()):u.start(l),u.stop(l+s+.01)}update(e,t,n){if(!this.running||!e||!this.ctx)return;let r=this.ctx.currentTime;if((t.t<this.time-.25||!Number.isFinite(this.time))&&(this.previous=[],this.time=t.t-.01,this.gear=Ma.filter(p=>e.v>p).length,this.nextShift=r+.2),!t.test&&this.time<0&&Math.floor(t.t)>Math.floor(this.time)){let p=t.t>=0;this.fx("triangle",p?1260:810,p?1310:790,.29,p?.59:.26),this.fx("sine",p?123:89,50,.2,.22)}this.time=t.t;let s=this.previous[e.i],o=(e.v-(s?.v??e.v))/Math.max(.004,n),a=Sa(e.v/63),c=e.air>.08,l=Sa(.12+a*.53+o*.039+e.boost*.32);if(r>this.nextShift&&!c){let p=this.gear<Ma.length-1&&e.v>Ma[this.gear]?1:this.gear>0&&e.v<Ma[this.gear-1]-3?-1:0;p&&(this.gear+=p,this.nextShift=r+.34,this.fx("lowpass",720,180,.46,.16),this.fx("sine",114,58,.11,.11))}let h=r<this.nextShift-.22,f=Math.min(7500,1e3+Sa(e.v/Ma[this.gear],1.1)*5390+Math.sin(r*26)*34+Math.sin(r*12)*53+370*l+(c?650:0)+(t.t<0?Math.max(0,Math.sin(t.t*5))*910:0))/3e3*n0[e.model],d=e.reboot>0?.13:h?.37:1;Jt(this.engine.rate,f,r,.066),Jt(this.engine.gain,d*(.098+.092*l),r),Jt(this.engine.cutoff,380+l*1040+a*260,r),Jt(this.exhaust.rate,f*.503,r,.061),Jt(this.exhaust.cutoff,72+f*47,r),Jt(this.exhaust.gain,d*(.085+.117*l),r),Jt(this.intake.gain,d*(.04+.106*l),r),Jt(this.intake.cutoff,270+f*458,r);let m=Sa(Math.abs(e.vx-Math.sin(e.yaw)*e.v)/11+.24*Math.abs(e.steer));if(Jt(this.road.gain,c?0:.087*a+m*.14,r,.028),Jt(this.road.cutoff,590+a*1020+m*1090,r),Jt(this.road.pan,-e.steer*.45,r),Jt(this.wind.gain,.155*a*a+(c?.045:0),r),Jt(this.wind.cutoff,320+a*480,r),Jt(this.jet.gain,e.boost?.195:0,r),Jt(this.jet.cutoff,e.boost?2160:390,r,.27),s){if(e.flash>s.flash+.15)if(e.event>=4&&e.event<=7){let p=[770,490,360,175][e.event-4];this.fx("triangle",p,p*2.5,.24,.28),this.fx("bandpass",800,3e3,.2,.15)}else this.fx("lowpass",710,80,.59,.5),this.fx("bandpass",1800,360,.6,.24);if(e.boost&&!s.boost&&(this.fx("bandpass",320,3400,.51,.6),this.fx("sine",120,38,.16,.31)),e.land>s.land+.045){let p=Sa(e.land*2);this.fx("sine",125,38,.34*p,.33),this.fx("lowpass",2400,140,.91*p,.48),this.fx("bandpass",4400,790,.28*p,.66,-.32,.033),this.fx("bandpass",3400,640,.24*p,.73,.34,.046)}e.hit>s.hit+.1&&(this.fx("bandpass",3300,310,.86,.41),this.fx("triangle",203,37,.37,.37)),e.reboot>s.reboot+.2&&(this.fx("lowpass",4200,90,.92,.95),this.fx("sine",95,29,.36,.79))}let x,v=32;for(let p of t.list){let M=this.previous[p.i],S=Math.hypot(p.x-e.x,p.s-e.s);if(p.i!==e.i&&!p.done&&S<v&&(v=S,x=p),M&&S<35&&!p.done){let g=p.i===e.i?1:.46*(1-S/35),_=(p.x-e.x)/Math.max(4,S);if(p.shot>M.shot+.56&&(this.fx("triangle",690,54,.31*g,.25,_),this.fx("bandpass",5100,390,.61*g,.18,_),this.fx("sine",142,42,.24*g,.31,_)),p.ram>M.ram+.45){let b=p.i===e.i?p.dir*.68:_;this.fx("bandpass",370,3200,.42*g,.17,b),this.fx("triangle",142,41,.29*g,.2,b,.052),this.fx("bandpass",2800,340,.74*g,.24,b,.053)}}this.previous[p.i]={v:p.v,boost:p.boost,flash:p.flash,land:p.land,hit:p.hit,reboot:p.reboot,shot:p.shot,ram:p.ram}}if(Jt(this.rival.gain,x?.083*(1-v/32):0,r,.12),x){Jt(this.rival.pan,(x.x-e.x)/Math.max(4,v),r,.1);let p=(x.v-e.v)*Math.sign(e.s-x.s);Jt(this.rival.rate,(.42+x.v*.034)*n0[x.model]*(1+p/320),r,.12)}}};var{abs:sh,cos:_T,sin:oi,min:Ui,max:vo,PI:oh,random:si,floor:Pn}=Math,ot="#10171d",Yn="#37404a",kn="#a6b0ac",Qi="#fff4d4",Ar="#ff4917",i0=Tt.map(i=>"#"+i.color.toString(16).padStart(6,"0")),Cr=i=>{let e=oi(i*834.127)*6173.54;return e-Pn(e)},r0=["07","21","46","13","88"];function s0(i){let e=document.createElement("canvas"),t=e.getContext("2d",{alpha:!1});i.replaceChildren(e);let n,r,s,o,a,c,l,h=0,u=!1,f,d,m,x=(L,C,H,Y,Z)=>{t.fillStyle=L,t.fillRect(C,H,Y,Z)};function v(L,...C){t.beginPath(),t.moveTo(C[0],C[1]);for(let H=2;H<C.length;H+=2)t.lineTo(C[H],C[H+1]);t.closePath(),t.fillStyle=L,t.fill()}function p(L,C,...H){t.beginPath(),t.moveTo(H[0],H[1]);for(let Y=2;Y<H.length;Y+=2)t.lineTo(H[Y],H[Y+1]);t.lineWidth=C,t.strokeStyle=L,t.stroke()}function M(L,C,H,Y,Z=Y){t.fillStyle=L,t.beginPath(),t.ellipse(C,H,Y,Z,0,0,2*oh),t.fill()}function S(L,C,H,Y,Z){t.save(),t.translate(C,H),t.scale(Y/64,Y/64),t.fillStyle=Z,t.font="italic 900 64px Arial",t.textAlign="center",t.fillText(L,0,0),t.restore()}function g(L,C,...H){let Y=t.createLinearGradient(0,L,0,C);return H.forEach((Z,Q)=>Y.addColorStop(Q/(H.length-1),Z)),Y}function _(){let L=document.createElement("canvas");L.width=L.height=96;let C=L.getContext("2d");for(let H=0;H<44;H++){let Y=27+si()*42,Z=27+si()*42,Q=6+si()*21,ne=C.createRadialGradient(Y,Z,0,Y,Z,Q);ne.addColorStop(0,"#ffedc048"),ne.addColorStop(.6,"#ffcf8a20"),ne.addColorStop(1,"#ee994400"),C.fillStyle=ne,C.fillRect(Y-Q,Z-Q,Q*2,Q*2)}return L}let b=_(),E=new Image;E.src="sky.webp";let A=new Image,T;A.onload=()=>{let L=document.createElement("canvas");L.width=L.height=512;let C=L.getContext("2d");C.drawImage(A,0,0,512,512);let H=C.getImageData(0,0,512,512);for(let Y=0;Y<H.data.length;Y+=4){let Z=127+(H.data[Y+1]-174)*2;H.data[Y]=H.data[Y+1]=H.data[Y+2]=Z}C.putImageData(H,0,0),T=t.createPattern(L,"repeat")},A.src="sand.webp";function w(){if(x(g(-r*.07,l+r*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,n,r),E.naturalWidth){let L=vo(n*1.62,r*2.9),C=L*E.naturalHeight/E.naturalWidth,H=u?.1+.04*oi(f.s*.007):Se(.08+h*.32,-.46,.46);t.drawImage(E,(n-L)*(.5+H),l-.844*C,L,C)}for(let L=0;L<3;L++){t.beginPath(),t.moveTo(0,r);for(let C=0;C<n+32;C+=32){let H=C/r+h*.83+(u?f.s*.007:f.x*.003);t.lineTo(C,l+r*(.024*L+.023+.023*oi(H*6+L*5)+.013*oi(H*17+1.3*L)))}t.lineTo(n,r),t.fillStyle=["#da985e","#c18149","#e6a35c"][L],t.fill()}x(g(l-.13*r,l+.1*r,"#ffcc8c00","#ffd19a38","#ffc67500"),0,l-.13*r,n,.23*r)}function D(L,C,H){if(u)return[n*.51+(H-f.s)*d,m+(f.y-C)*d,d];let Y=H-a;if(Y<=.28)return null;let Z=s/Y;return[n*.5+(L-o)*Z-s*h,l+(c-C)*Z,Z]}function R(L){return!f||L.s<f.s-2||L.s>f.s+240?null:D(L.x,L.y+2.91,L.s)?.slice(0,2)||null}function U(L){let C=it(L),H=Ct(L);for(let Y of[-1,1]){let Z=C+Y*H,[Q,ne,O]=D(Z,Ce(Z,L),L);Q<-O||Q>n+O||(x(ot,Q-.072*O,ne-1.8*O,.144*O,1.8*O),x(Qi,Q-.085*O,ne-1.56*O,.17*O,.38*O),x(Ar,Q-.085*O,ne-1.84*O,.17*O,.31*O),L%48===0&&(x(ot,Q-.04*O,ne-4.9*O,.08*O,3.46*O),v(Ar,Q,ne-4.9*O,Q+Y*O,ne-4.75*O,Q+Y*O,ne-2.5*O,Q,ne-2.72*O),v(Qi,Q,ne-4.26*O,Q+Y*O,ne-4.11*O,Q+Y*O,ne-3.46*O,Q,ne-3.61*O)))}}function B(L){let C=it(L),H=Ct(L)+1,[Y,Z,Q]=D(C,Ce(C,L),L);t.save(),t.translate(Y,Z),t.scale(Q,Q),x(ot,-H-.48,-9.8,H*2+.96,2.19),x(Ar,-H-.48,-7.76,H*2+.96,.18);for(let ne of[-1,1]){x(ot,ne*H-.48,-9.8,.96,11);for(let O=0;O<5;O++)x(Ar,ne*H-.48,-7+O*1.54,.96,.66);for(let O=0;O<7;O++)for(let pe=0;pe<4;pe++)(O+pe)%2&&x(Qi,ne*(H-.5*O)-.25,-9.8+pe*.51,.51,.51)}S(L===46?"DUST  RIOT":L===It?"FINISH":L/1e3+" KM",0,-8.12,1.71,Qi),t.restore()}let W=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450];function X(L){let C=it(L),H=Ct(L),Y=[];for(let Z of W){let Q=sh(Z)<=16?Z*H/16:Z+Math.sign(Z)*(H-16),ne=C+Q;Y.push(D(ne,Ce(ne,L),L))}return Y}function ee(L,C,H,Y,Z,Q){let[ne,O,pe]=L[H],[ue,Re,I]=C[H];v(Q,ne+pe*Y,O,ne+pe*(Y+Z),O,ue+I*(Y+Z),Re+.65,ue+I*Y,Re+.65)}function z(L,C,H){let Y=dn(L),Z=it(L),Q=Ce(Z,L+1)-Ce(Z,L),ne=Se((L-f.s)/270,0,.79);for(let O=0;O<C.length-1;O++){let[pe,ue]=C[O],[Re,I]=C[O+1],[y,N]=H[O],[J,ae]=H[O+1];if(vo(pe,Re,y,J)<0||Ui(pe,Re,y,J)>n||Ui(ue,I,N,ae)>r)continue;let te=O>=6&&O<16,Be=(I-ue)*(Re-pe>0?1/(Re-pe):0),xe=Se(Q*-.54+Be*.31+(te?-.135:.003)+.032*oi(O*.83+L*.034)+.03*Cr(L),-.3,.17),ke="rgb("+Pn(236+xe*121+Y*3)+","+Pn(166+xe*144+Y*51+ne*24)+","+Pn(93+xe*106+Y*84+ne*40)+")";v(ke,pe-.75,ue-.35,Re+.75,I-.35,J+.75,ae+1,y-.75,N+1)}if(T&&L-f.s<28&&C[11][1]<r&&H[11][1]>0){let O=(C[11][2]+H[11][2])*.5,pe=vo(.2,H[11][1]-C[11][1]);t.save(),t.beginPath();for(let[N,J]of C)t.lineTo(N,J);for(let N=H.length-1;N>=0;N--)t.lineTo(H[N][0],H[N][1]);t.clip(),t.globalCompositeOperation="overlay",t.globalAlpha=.52*(1-Se((L-f.s)/28,0,1));let ue=n*.5-s*h-o%7*O,Re=H[11][1]+L%7*pe,I=O*7/512,y=pe*7/512;t.translate(ue,Re),t.scale(I,y),x(T,-ue/I,-Re/y,n/I,r/y),t.restore()}if(L-f.s<95){for(let O of[8,11,14])for(let pe of[-1,1]){let ue=1.02*pe+oi(L*.023+O*.61)*.54;ee(C,H,O,ue,.42,"#64371f37"),ee(C,H,O,ue+.42,.081,"#ffe4a33f")}for(let O=0;O<(L-f.s<25?18:2);O++){let pe=7+Pn(Cr(L*3+O)*9),[ue,Re,I]=C[pe],y=Cr(L+11*O)*3-.6;x(O%2?"#793c2833":"#ffe1a659",ue+y*I,Re,.11*I+.1,.022*I+.35)}}if(L%5===0){let O=Cr(L+3)>.5?1:-1,pe=Z+O*(Ct(L)+1+Cr(L+2)*18),[ue,Re,I]=D(pe,Ce(pe,L),L),y=I*(.22+Cr(L)*1.25);ue>-y&&ue<n+y&&(M("#9f542a8c",ue-y*.5,Re,y*1.29,y*.18),v("#794736",ue-y,Re,ue-.5*y,Re-y*.71,ue+y*.4,Re-y*.82,ue+y,Re-.11*y,ue+.47*y,Re+y*.09),v("#c77d4f",ue-.5*y,Re-y*.71,ue+.41*y,Re-y*.83,ue+y,Re-.1*y,ue-.03*y,Re-.29*y))}L%16===0&&U(L),(L===46||L>0&&L<=It&&L%1e3===0)&&B(L)}function ie(L){let C=D(L.x,L.y+2.08,L.s),H=D(L.x+L.dx,L.y+2.08+L.dy,L.s+L.beam);!C||!H||(p("#ff522495",6,C[0],C[1],H[0],H[1]),p("#fff9b4",2,C[0],C[1],H[0],H[1]),M("#ffe05a",H[0],H[1],H[2]*.38))}function he(L){let[C,H,Y]=D(L.x,L.y,L.s),Z=i0[L.model],Q=Ce(L.x,L.s),ne=D(L.x,Q,L.s);if(C<-4*Y||C>n+4*Y||H<0||H>r+4*Y)return;L.shot>2.18&&ie(L),t.save(),t.translate(...ne.slice(0,2)),t.scale(Y,Y),t.globalAlpha=Se(.71-(L.y-Q)*.11,.1,.7),M("#51291e",-.17,.015,1.87,.28),t.restore(),t.save(),t.translate(C,H),t.scale(Y,Y);let O=Se(L.roll,-.28,.28),pe=L.model===2?.21:L.model===1||L.model===3?-.12:0,ue=Se((L.vx/vo(8,L.v)-h)*.58,-.33,.33),Re=.27*L.land*oi(L.land*14)+.025*oi(L.s*1.9)-Ui(.13,L.air*.7);for(let y of[-1,1]){t.save(),t.translate(y*1.24,-.53-O*y),t.rotate(-O*.55),x(ot,-.34,-.45,.68,.96),x(Yn,-.24,-.47,.49,.95);for(let N=0;N<10;N++){let J=-.46+(L.s*.78+N*.1)%.98;v("#1a1a1e",-.35,J,0,J+.06,.35,J,.35,J+.064,0,J+.117,-.35,J+.064),p("#5f554a",.012,-.3,J,0,J+.06,.3,J)}x("#c8995d6b",.26,-.41,.035,.82),t.restore(),p(ot,.083,y*.35,-.45,y*1.29,-.51-O*y,y*.67,-1.05),p(kn,.033,y*.35,-.47,y*1.29,-.53-O*y),p(ot,.118,y*1.2,-.58-O*y,y*.76,-1.25+Re);for(let N=0;N<7;N++){let J=N/7;p(N%2?Qi:Z,.038,y*(1.14-.44*J),-.58-O*y*(1-J)-J*(.65-Re),y*(1.25-.44*J),-.65-O*y*(1-J)-J*(.65-Re))}}t.translate(0,Re),t.rotate(-O);let I=-1.88-pe;x(ot,-.88,-1.17,1.76,.74),v(Z,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),v("#112934",-.83,-1.27,ue-.69,I,ue+.69,I,.83,-1.27),v("#275063",ue-.67,I,ue+.4,I,-.78,-1.28);for(let y of[-1,1])if(p(ot,.1,.86*y,-1.13,ue+y*.68,I),p(ot,.065,-.66*y,-1.25,ue+y*.62,I),p(kn,.019,.89*y,-1.21,ue+.71*y,I),x(ot,y*.83-.2,-1.15,.4,.22),x("#ff2312",y*.83-.16,-1.11,.32,.105),x("#ffc477",y*.83-.14,-1.1,.25,.026),M(kn,y*.6,-.71,.133),M(ot,y*.6,-.71,.097),L.boost&&(v("#51e9ff",y*.69,-.7,y*.6,-.12+oi(L.s)*.08,y*.49,-.7),v(Qi,y*.65,-.7,y*.6,-.32,y*.55,-.7)),L.ram>1.34&&L.dir===y){let N=y*(1+2.6*oi((1.8-L.ram)*6.82));x(Yn,0,-.89,N,.16),x(Z,N-.19,-1.1,.38,.62)}x(ot,-.54,-1.23,1.08,.39);for(let y=-4;y<=4;y++)x(kn,y*.107-.014,-1.17,.029,.27);if(x(Yn,-.84,-.61,1.68,.102),x(kn,-.84,-.62,1.68,.028),x(ot,ue-.82,I-.12,1.64,.17),x(Z,ue-.8,I-.099,1.6,.084),x(Yn,ue-.28,I-.36,.56,.27),x(ot,ue-.21,I-.31,.42,.17),x(L.shot>0?Ar:"#51e6f2",ue-.12,I-.24,.24,.061),[1,3,4].includes(L.model)){for(let y of[-1,1])x(y===1?Yn:ot,y*.72,-1.64,.084,.33);x(ot,-1.18,-1.76,2.36,.17),x(Z,-1.16,-1.75,2.32,.064)}x("#142535",-.28,-1.62,.56,.34),S(r0[L.model],0,-1.33,.33,Qi),p(kn,.018,-.86,-1.37,-.22,-1.37),p("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let y of[-1,1]){p(ot,.032,y*.49,-.48,y*.79,-.78,y*1.11,-.78),p(kn,.025,y*.53,-.48,y*.83,-.78),x("#e13a09",y*.84-.15,-1.04,.29,.032),x(Yn,ue+y*.72-.06,I-.17,.12,.088);for(let N=0;N<4;N++)M(kn,y*(.31+.08*N),-.53,.017)}if(p(ot,.022,.82,-1.29,.97,-2.72),v(Ar,.97,-2.72,1.51+oi(L.s*.54)*.07,-2.49,.94,-2.38),L.model===0||L.model===2){t.save(),t.translate(0,-1.03),t.scale(1,.67);let y=g(-.5,.46,"#4f4842","#18181c","#352f2b");M(y,0,0,.49);for(let N=0;N<24;N++)t.rotate(oh/12),x(N%2?"#242429":"#393736",-.047,-.507,.093,.075);M(Yn,0,0,.31),M(ot,0,0,.253);for(let N=0;N<8;N++)t.rotate(oh/4),p(kn,.023,0,0,0,.227);M("#676157",0,0,.112),M(ot,0,0,.059);for(let N of[-1,1])p("#a0804e",.04,-.42,N*.41,.42,-N*.41);t.restore()}L.hit>.29&&(t.globalAlpha=.3,x("#ff5d0a",-.91,-1.26,1.82,.61)),t.restore()}function se(L){let[C,H,Y]=D(L.x,L.y,L.s),Z=i0[L.model];t.save(),t.translate(C,H),t.scale(Y,Y),t.rotate(-L.pitch);let Q=.42*L.land*oi(L.land*14);for(let ne of[-1,1]){let O=1.45*ne;p(ot,.12,O,-.58,ne*.62,-1.29+Q);for(let pe=0;pe<7;pe++)p(pe%2?Z:kn,.06,O-ne*(pe*.11),-.66-pe*(.1-Q/7),O-ne*(pe*.11+.11),-.51-pe*(.1-Q/7))}t.save(),t.translate(0,Q),v(ot,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),v("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),p(ot,.07,-.59,-1.96,.24,-1.34),v(Z,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),v(ot,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),p(kn,.06,-.91,-.69,.83,-.69),x(Z,-.86,-2.09,1.38,.092),x(Yn,-.42,-2.31,.59,.23),x(ot,0,-2.29,1.05,.126),x(Qi,1.93,-1.2,.209,.122),x(Ar,-1.91,-1.28,.14,.12),p(ot,.026,-1.41,-1.14,-1.55,-2.93),v(Ar,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),S(r0[L.model],-.21,-.94,.41,Qi),t.restore();for(let ne of[-1,1]){t.save(),t.translate(ne*1.45,-.56+Ui(.1,L.air)),t.rotate(L.s*1.7),M(ot,0,0,.58),M(Yn,0,0,.47),M(ot,0,0,.41),M(Z,0,0,.32),M(ot,0,0,.27);for(let O=0;O<18;O++)t.rotate(oh/9),x("#363338",-.079,-.61,.164,.08),O%2===0&&p(kn,.028,0,0,0,.26);M(Z,0,0,.088),t.restore()}t.restore()}let De=[],Ge=[];function He(L,C){let H=L.land>.19&&L.land>(Ge[L.i]||0)+.035;if(Ge[L.i]=L.land,!C||L.v<2||L.air>.06)return;let Y=sh(L.s-f.s)<16,Z=(1-dn(L.s)*.52)*(.23+L.v/43+sh(L.steer)*.6),Q=H?Y?95:13:Pn(si()+C*(Y?122:25)*Z);for(let ne=0;ne<Q;ne++){let O=si()>.5?1:-1,pe=Y&&si()<.69,ue=(H?8.8:4.2*Z)*si(),Re=L.x+O*1.23,I=L.s-1.38+si()*.39;De.push({x:Re,s:I,y:Ce(Re,I)+.15,vx:L.vx*.37+O*(1+ue),vy:ue*(pe?1:.38),vs:u?L.v*(H?.54:.34)-si()*5:-si()*3,t:0,r:pe?.014+si()*.045:.72+si()*.66,grit:pe})}}function Me(L){let C=[];for(let H of De){if(H.t+=L,H.t>1.24||H.s<f.s-36||H.grit&&H.y<Ce(H.x,H.s))continue;H.x+=H.vx*L,H.y+=H.vy*L,H.s+=H.vs*L,H.vy-=L*(H.grit?9.81:1.25);let Y=D(H.x,H.y,H.s);if(!Y||H.s>f.s+164)continue;C.push(H);let[Z,Q,ne]=Y,O=ne*(H.r+(H.grit?0:H.t*2.51));Q-O>r||Z+O<0||Z-O>n||(H.grit?(t.globalAlpha=.8*(1-H.t/1.24),M("#8a441e",Z,Q,Ui(2.2,O*.47),Ui(1.5,O*.3))):(t.globalAlpha=(1-H.t/1.24)**2*(u?.57:.42),t.drawImage(b,Z-O,Q-O,2*O,2*O)))}De=C,t.globalAlpha=1}function $(L){let C=vo(0,L.y-Ce(L.x,L.s));d=Ui(n/10,r/(6.8+.8*C)),m=r*(.68-.36*Se(C/8,0,1)),l=r*.49-C*d*.29,w();let H=n/d;for(let Y=Pn(L.s-H);Y<=L.s+H;Y++){let Z=D(L.x,Ce(L.x,Y),Y),Q=D(L.x,Ce(L.x,Y+1),Y+1),ne=(Z[1]-Q[1])/d,O=Se(ne*1.9,-.75,.75);v("rgb("+Pn(232+22*O)+","+Pn(156+38*O)+","+Pn(75+31*O)+")",Z[0]-.6,Z[1],Q[0]+.6,Q[1],Q[0]+.6,r,Z[0]-.6,r),p("#ffdb8d",2,Z[0],Z[1],Q[0],Q[1]);for(let pe=1;pe<16;pe++){let ue=Cr(Y+pe*2.16);x(pe%2?"#893d272c":"#ffcd7888",Z[0]+ue*d,Z[1]+(Q[1]-Z[1])*ue+Cr(Y*pe*.06)*r*.44,d*.062,1.6)}}if(T){t.save(),t.globalCompositeOperation="overlay",t.globalAlpha=.5;let Y=d*8/512,Z=L.s%8*d;t.translate(-Z,m),t.scale(Y,Y*.43),x(T,Z/Y,0,n/Y,(r-m)/(Y*.43)),t.restore()}M("#59311d6e",n*.51,m+C*d,d*2.4,d*.092),se(L)}function re(L){let C=D(L.x,Ce(L.x,L.s),L.s);if(!C)return;let[H,Y,Z]=C;if(H<-Z*3||H>n+Z*3||Y<-Z*4)return;let Q={nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[L.kind],ne=Se((L.s-f.s)*.014,1,2.5);if(t.save(),t.translate(H,Y),t.scale(Z,Z),M("#491c1088",0,.04,1.45,.22),Q){x(Q+"33",-.49,-6,.98,5),x(ot,-.8,-1.35,1.6,1.35);for(let O of[-1,1])x(Yn,O*.66-.07,-1.33,.14,1.28),x(Q,O*.49-.035,-1.27,.07,1.16);x(Q,-.81,-1.3,1.62,.14),M(ot,0,-2.4*ne,.75*ne),M(Q,0,-2.4*ne,.68*ne),S({nitro:"N",repair:"+",shield:"S",fury:"F"}[L.kind],0,-2.09*ne,.87*ne,ot)}else{if(L.kind==="tires")for(let O=0;O<3;O++)x(O===1?"#38373a":ot,-.85,-.36*(O+1),1.7,.33),M(Yn,0,-.36*(O+1),.85,.079);else if(L.kind==="barrel"){x("#a44129",-.56,-1.24,1.12,1.24),M(Yn,0,-1.24,.56,.1);for(let O of[.3,.93])x(kn,-.58,-O,1.16,.09)}else{x("#42342f",-1,-.94,2,.94),x(Yn,-.66,-1.22,1,.42);for(let O=-3;O<=3;O++)x(kn,O*.19,-.87,.06,.74)}v("#ffc756",0,-2.83*ne,.73*ne,-1.53*ne,-.73*ne,-1.53*ne),S("!",0,-1.71*ne,.91*ne,ot)}t.restore()}function q(L){for(let C of[-1,1]){let H=it(L.s)+C*Ct(L.s),Y=D(H,Ce(H,L.s),L.s);if(!Y)continue;let[Z,Q,ne]=Y;x(ot,Z-.12*ne,Q-4*ne,.24*ne,4*ne),x("#ffbb26",Z-.65*ne,Q-4*ne,1.3*ne,2.3*ne);for(let O of[3.8,3])p(ot,ne*.24,Z-.54*ne,Q-(O-.52)*ne,Z,Q-O*ne),p(ot,ne*.24,Z,Q-O*ne,Z+.54*ne,Q-(O-.52)*ne)}}function _e(L,C,H){let Y=H===3?18:H===1?12.9:9.2,Z=H===3?2.68:H===1?5.82:3.9;s=H===3?Ui(n*1.66,r*2.18):Ui(n*.89,r*.93)*(1-C.v*.00155-C.boost*.041),o=C.x-Y*h,a=C.s-Y;let Q=Se(C.pitch,-.25,.24)*.56;c=vo(C.y+Z-Q*Y,Ce(o,a)+1.6),l=r*(H===3?.75:.787)-(c-C.y)*s/Y,w();let ne=L.list.filter(ue=>!ue.out&&ue.s>a+2.4&&ue.s<f.s+278&&(!ue.done||ue===C)).sort((ue,Re)=>ue.s-Re.s);if(!L.test){for(let ue=C.cursor;ue<en.length&&en[ue].s-C.s<210;ue++)ne.push(en[ue]);for(let[ue,,Re]of Qn){let I=ue-Re*.57;I>C.s-5&&I<C.s+212&&ne.push({kind:"jump",s:I})}ne.sort((ue,Re)=>ue.s-Re.s)}let O=Pn(C.s+280),pe=X(O);for(let ue=O-1;ue>a+.29;ue--){let Re=ue-C.s,I=Re>130?8:Re>60?4:Re>24?2:1;if(ue%I&&ue!==46)continue;let y=X(ue);for(z(ue,pe,y),pe=y;ne.length&&ne[ne.length-1].s>=ue;){let N=ne.pop();N.kind==="jump"?q(N):N.kind?re(N):he(N)}}}function le(L,C,H,Y){n=innerWidth,r=innerHeight;let Z=Ui(devicePixelRatio,1.6,2048/n);(e.width!==Pn(n*Z)||e.height!==Pn(r*Z))&&(e.width=Pn(n*Z),e.height=Pn(r*Z)),t.setTransform(Z,0,0,Z,0,0),f=C,u=Y===2,h+=(Math.tan(C.yaw*.89)-h)*(1-Math.exp(-H*7.2)),s=r*.91,t.save(),u?$(C):_e(L,C,Y);for(let ne of L.list)!ne.out&&(!u||ne===C)&&sh(ne.s-C.s)<125&&He(ne,H);Me(H);let Q=t.createRadialGradient(n*.5,r*.48,r*.25,n*.5,r*.48,Math.hypot(n,r)*.55);Q.addColorStop(0,"#06101d00"),Q.addColorStop(1,"#07101c55"),x(Q,0,0,n,r),t.restore()}function ye(){h=0,De=[],Ge=[],f=null}return{draw:le,project:R,reset:ye}}var vf=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return _b(e).buffer}};function _b(i){let e=0;for(let r of i)e+=r.byteLength;let t=new Uint8Array(e),n=0;for(let r of i){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,n),n+=r.byteLength}return t}function bf(i){return new _f(i).unpack()}function Sf(i){let e=new yf,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var _f=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,r="",s,o;for(;n<e;)s=t[n],s<160?(o=s,n++):(s^192)<32?(o=(s&31)<<6|t[n+1]&63,n+=2):(s^224)<16?(o=(s&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(s&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},yf=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>n(r+1)):n(r+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),r=e/2**n-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|n+1023<<20|s/o&1048575,c=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let o=t[s];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new vf,this._textEncoder=new TextEncoder}};var a0=!0,c0=!0;function _o(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function Ni(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Ta("Unable to polyfill events");return}let r=i.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,c){if(a!==e)return s.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),s.apply(this,[a,l])};let o=r.removeEventListener;r.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function l0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(a0=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function h0(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(c0=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Ta(){if(typeof window=="object"){if(a0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function yo(i,e){c0&&console.warn(i+" is deprecated, please use "+e+" instead.")}function u0(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(n){let r=parseInt(n.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(_o(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(_o(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(_o(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=_o(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function o0(i){return Object.prototype.toString.call(i)==="[object Object]"}function Tf(i){return o0(i)?Object.keys(i).reduce(function(e,t){let n=o0(i[t]),r=n?Tf(i[t]):i[t],s=n&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):i}function Mf(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Mf(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(r=>{Mf(i,i.get(r),t)})}))}function Ef(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Mf(i,a,r)})}),r}var lh={};za(lh,{fixNegotiationNeeded:()=>If,shimAddTrackRemoveTrack:()=>Pf,shimAddTrackRemoveTrackWithNative:()=>d0,shimGetSendersWithDtmf:()=>Cf,shimGetUserMedia:()=>ah,shimMediaStream:()=>wf,shimOnTrack:()=>Af,shimPeerConnection:()=>ch,shimSenderReceiverGetStats:()=>Rf});var f0=Ta;function ah(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},r=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(m=>m.kind==="videoinput");let d=f.find(m=>u.some(x=>m.label.toLowerCase().includes(x)));return!d&&f.length&&u.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=n(a.video),f0("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return f0("chrome: "+JSON.stringify(a)),c(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){r(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(s(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(s(h))))}}}function wf(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Af(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):o={track:s.track};let a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.id):o={track:s};let a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ni(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Cf(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=r.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],n.apply(this,[s]),s.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Rf(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let r=i.RTCPeerConnection.prototype.addTrack;r&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=r.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Ef(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let s=n.apply(this,[]);return s.forEach(o=>o._pc=this),s}),Ni(i,"track",r=>(r.receiver._pc=r.srcElement,r)),i.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(o=>Ef(o,s.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let r=arguments[0],s,o,a;return this.getSenders().forEach(c=>{c.track===r&&(s?a=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(o?a=!0:o=c),c.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function d0(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function Pf(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return d0(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(d=>d.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let r=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(x=>x===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[u.id];if(m)m.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new i.MediaStream([h]);this._streams[u.id]=x,this._reverseStreams[x.id]=u,this.addStream(x)}return this.getSenders().find(x=>x.track===h)};function s(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],m=l._streams[d.id];u=u.replace(new RegExp(m.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],m=l._streams[d.id];u=u.replace(new RegExp(d.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],u={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[m=>{let x=s(this,m);f[0].apply(null,[x])},m=>{f[1]&&f[1].apply(null,m)},arguments[2]]):h.apply(this,arguments).then(m=>s(this,m))}};i.RTCPeerConnection.prototype[l]=u[l]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:s(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(x=>h.track===x)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function ch(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]})}function If(i,e){e.version>102||Ni(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var fh={};za(fh,{shimAddTransceiver:()=>Of,shimCreateAnswer:()=>Vf,shimCreateOffer:()=>zf,shimGetDisplayMedia:()=>p0,shimGetParameters:()=>Bf,shimGetStats:()=>Lf,shimGetUserMedia:()=>hh,shimOnTrack:()=>Df,shimPeerConnection:()=>uh,shimRTCDataChannel:()=>kf,shimReceiverGetStats:()=>Nf,shimRemoveStream:()=>Ff,shimSenderGetStats:()=>Uf});function hh(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){yo("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function p0(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Df(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function uh(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]}))}function Lf(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[s||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function Uf(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Nf(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n}),Ni(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Ff(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){yo("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function kf(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function Of(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(s){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Bf(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function zf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Vf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var dh={};za(dh,{shimAudioContext:()=>Zf,shimCallbacksAPI:()=>Wf,shimConstraints:()=>m0,shimCreateOfferLegacy:()=>$f,shimGetUserMedia:()=>Xf,shimLocalStreamsAPI:()=>Gf,shimRTCIceServerUrls:()=>qf,shimRemoteStreamsAPI:()=>Hf,shimTrackEventTransceiver:()=>Yf});function Gf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(r=>e.call(this,r,n)),n.getVideoTracks().forEach(r=>e.call(this,r,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function Hf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(s)>=0)return;n._remoteStreams.push(s);let o=new Event("addstream");o.stream=s,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function Wf(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=n.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function Xf(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>n(m0(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,r,s){e.mediaDevices.getUserMedia(n).then(r,s)}.bind(e))}function m0(i){return i&&i.video!==void 0?Object.assign({},i,{video:Tf(i.video)}):i}function qf(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,r){if(n&&n.iceServers){let s=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(yo("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(n.iceServers[o])}n.iceServers=s}return new e(n,r)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Yf(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function $f(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Zf(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var jf={};za(jf,{removeExtmapAllowMixed:()=>gh,shimAddIceCandidateNullOrEmpty:()=>Ca,shimConnectionState:()=>mh,shimMaxMessageSize:()=>wa,shimParameterlessSetLocalDescription:()=>Ra,shimRTCIceCandidate:()=>Ea,shimRTCIceCandidateRelayProtocol:()=>ph,shimSendThrowTypeError:()=>Aa});var bo=Cd(Kf());function Ea(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let r=new e(n),s=bo.default.parseCandidate(n.candidate);for(let o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,Ni(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function ph(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Ni(i,"icecandidate",e=>{if(e.candidate){let t=bo.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function wa(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=bo.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=bo.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},r=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=bo.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=n(arguments[0]),l=r(c),h=s(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function Aa(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let o=r.send;r.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let s=n.apply(this,arguments);return t(s,this),s},Ni(i,"datachannel",r=>(t(r.channel,r.target),r))}function mh(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function gh(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&r instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function Ca(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Ra(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var yb=Cd(Kf());function g0({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Ta,n=u0(i),r={browserDetails:n,commonShim:jf,extractVersion:_o,disableLog:l0,disableWarnings:h0,sdp:yb};switch(n.browser){case"chrome":if(!lh||!ch||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=lh,Ca(i,n),Ra(i,n),ah(i,n),wf(i,n),ch(i,n),Af(i,n),Pf(i,n),Cf(i,n),Rf(i,n),If(i,n),Ea(i,n),ph(i,n),mh(i,n),wa(i,n),Aa(i,n),gh(i,n);break;case"firefox":if(!fh||!uh||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=fh,Ca(i,n),Ra(i,n),hh(i,n),uh(i,n),Lf(i,n),Df(i,n),Ff(i,n),Uf(i,n),Nf(i,n),kf(i,n),Of(i,n),Bf(i,n),zf(i,n),Vf(i,n),Ea(i,n),mh(i,n),wa(i,n),Aa(i,n);break;case"safari":if(!dh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=dh,Ca(i,n),Ra(i,n),qf(i,n),$f(i,n),Wf(i,n),Gf(i,n),Hf(i,n),Yf(i,n),Xf(i,n),Zf(i,n),Ea(i,n),ph(i,n),wa(i,n),Aa(i,n),gh(i,n);break;default:t("Unsupported browser!");break}return r}var bb=g0({window:typeof window>"u"?void 0:window}),Qf=bb;function ms(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var vh=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,r=Math.ceil(n/this.chunkedMTU),s=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:s,data:c,total:r};t.push(l),o=a,s++}return this._dataCount++,t}}};function Sb(i){let e=0;for(let r of i)e+=r.byteLength;let t=new Uint8Array(e),n=0;for(let r of i)t.set(r,n),n+=r.byteLength;return t}var ed=Qf.default||Qf,Pa=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return ed.browserDetails.browser}getVersion(){return ed.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=ed.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Mb=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),v0=()=>Math.random().toString(36).slice(2),x0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},td=class extends vh{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(r){r.target&&t(r.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=x0,this.browser=Pa.getBrowser(),this.browserVersion=Pa.getVersion(),this.pack=Sf,this.unpack=bf,this.supports=(function(){let t={browser:Pa.isBrowserSupported(),webRTC:Pa.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(x0),t.audioVideo=!0;let r;try{r=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!Pa.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=Mb,this.randomToken=v0}},On=new td,Tb="PeerJS: ";var nd=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[Tb,...t];for(let r in n)n[r]instanceof Error&&(n[r]="("+n[r].name+") "+n[r].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Ue=new nd,hd={},Eb=Object.prototype.hasOwnProperty,In="~";function Da(){}Object.create&&(Da.prototype=Object.create(null),new Da().__proto__||(In=!1));function wb(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function _0(i,e,t,n,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new wb(t,n||i,r),o=In?In+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],s]:i._events[o].push(s):(i._events[o]=s,i._eventsCount++),i}function xh(i,e){--i._eventsCount===0?i._events=new Da:delete i._events[e]}function yn(){this._events=new Da,this._eventsCount=0}yn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)Eb.call(t,n)&&e.push(In?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};yn.prototype.listeners=function(e){var t=In?In+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,s=n.length,o=new Array(s);r<s;r++)o[r]=n[r].fn;return o};yn.prototype.listenerCount=function(e){var t=In?In+e:e,n=this._events[t];return n?n.fn?1:n.length:0};yn.prototype.emit=function(e,t,n,r,s,o){var a=In?In+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,r),!0;case 5:return c.fn.call(c.context,t,n,r,s),!0;case 6:return c.fn.call(c.context,t,n,r,s,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,d;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,n);break;case 4:c[u].fn.call(c[u].context,t,n,r);break;default:if(!h)for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c[u].fn.apply(c[u].context,h)}}return!0};yn.prototype.on=function(e,t,n){return _0(this,e,t,n,!1)};yn.prototype.once=function(e,t,n){return _0(this,e,t,n,!0)};yn.prototype.removeListener=function(e,t,n,r){var s=In?In+e:e;if(!this._events[s])return this;if(!t)return xh(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!n||o.context===n)&&xh(this,s);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||r&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[s]=c.length===1?c[0]:c:xh(this,s)}return this};yn.prototype.removeAllListeners=function(e){var t;return e?(t=In?In+e:e,this._events[t]&&xh(this,t)):(this._events=new Da,this._eventsCount=0),this};yn.prototype.off=yn.prototype.removeListener;yn.prototype.addListener=yn.prototype.on;yn.prefixed=In;yn.EventEmitter=yn;hd=yn;var gs={};ms(gs,"ConnectionType",()=>Pr);ms(gs,"PeerErrorType",()=>Wt);ms(gs,"BaseConnectionErrorType",()=>id);ms(gs,"DataConnectionErrorType",()=>ud);ms(gs,"SerializationType",()=>Th);ms(gs,"SocketEventType",()=>Rr);ms(gs,"ServerMessageType",()=>_n);var Pr=(function(i){return i.Data="data",i.Media="media",i})({}),Wt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),id=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),ud=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Th=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Rr=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),_n=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),y0="1.5.5",rd=class extends hd.EventEmitter{constructor(e,t,n,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+r+"peerjs?key="+s}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+y0),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Ue.log("Server message received:",s)}catch{Ue.log("Invalid server message",r.data);return}this.emit(Rr.Message,s)},this._socket.onclose=r=>{this._disconnected||(Ue.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Rr.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ue.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ue.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:_n.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Rr.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},_h=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Pr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(n.label,r);n._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ue.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Ue.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ue.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:_n.Candidate,payload:{candidate:o.candidate,type:r,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ue.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(id.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ue.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(id.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ue.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ue.log("Listening for data channel"),e.ondatachannel=o=>{Ue.log("Received data channel");let a=o.channel;s.getConnection(t,n)._initializeDataChannel(a)},Ue.log("Listening for remote stream"),e.ontrack=o=>{Ue.log("Received remote stream");let a=o.streams[0],c=s.getConnection(t,n);if(c.type===Pr.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ue.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,r=this.connection.dataChannel;r&&(n=!!r.readyState&&r.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);Ue.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ue.log("Set localDescription:",n,`for:${this.connection.peer}`);let r={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Pr.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:_n.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Wt.WebRTC,r),Ue.log("Failed to setLocalDescription, ",r))}}catch(n){t.emitError(Wt.WebRTC,n),Ue.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();Ue.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ue.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:_n.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Wt.WebRTC,r),Ue.log("Failed to setLocalDescription, ",r)}}catch(n){t.emitError(Wt.WebRTC,n),Ue.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,r=this.connection.provider;Ue.log("Setting remote description",t);let s=this;try{await n.setRemoteDescription(t),Ue.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(Wt.WebRTC,o),Ue.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ue.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ue.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Wt.WebRTC,t),Ue.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ue.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ue.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Ue.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},yh=class extends hd.EventEmitter{emitError(e,t){Ue.error("Error:",t),this.emit("error",new sd(`${e}`,t))}},sd=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},bh=class extends yh{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},Sh=class i extends bh{static#e=this.ID_PREFIX="mc_";get type(){return Pr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||i.ID_PREFIX+On.randomToken(),this._negotiator=new _h(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ue.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ue.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ue.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case _n.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case _n.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Ue.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ue.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let r of n)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},od=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${n}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",y0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ue.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==On.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===On.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ue.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Mh=class i extends bh{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Pr.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||i.ID_PREFIX+v0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new _h(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ue.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ue.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ue.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(ud.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case _n.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case _n.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ue.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},La=class extends Mh{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Mh.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ue.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Ia=class extends La{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new vh,this.serialization=Th.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=bf(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let r=Sb(n.data);this._handleDataMessage({data:r})}}_send(e,t){let n=Sf(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ue.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},ad=class extends La{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Th.None}},cd=class extends La{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=On.chunkedMTU){this.emitError(ud.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Th.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var ld=class i extends yh{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:ad,json:cd,binary:Ia,"binary-utf8":Ia,default:Ia},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:On.CLOUD_HOST,port:On.CLOUD_PORT,path:"/",key:i.DEFAULT_KEY,token:On.randomToken(),config:On.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==On.CLOUD_HOST?this._options.secure=On.isSecure():this._options.host==On.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ue.setLogFunction(this._options.logFunction),Ue.logLevel=this._options.debug||0,this._api=new od(t),this._socket=this._createServerConnection(),!On.supports.audioVideo&&!On.supports.data){this._delayedAbort(Wt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!On.validateId(n)){this._delayedAbort(Wt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Wt.ServerError,r))}_createServerConnection(){let e=new rd(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Rr.Message,t=>{this._handleMessage(t)}),e.on(Rr.Error,t=>{this._abort(Wt.SocketError,t)}),e.on(Rr.Disconnected,()=>{this.disconnected||(this.emitError(Wt.Network,"Lost connection to server."),this.disconnect())}),e.on(Rr.Close,()=>{this.disconnected||this._abort(Wt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,r=e.src;switch(t){case _n.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case _n.Error:this._abort(Wt.ServerError,n.msg);break;case _n.IdTaken:this._abort(Wt.UnavailableID,`ID "${this.id}" is taken`);break;case _n.InvalidKey:this._abort(Wt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case _n.Leave:Ue.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case _n.Expire:this.emitError(Wt.PeerUnavailable,`Could not connect to peer ${r}`);break;case _n.Offer:{let s=n.connectionId,o=this.getConnection(r,s);if(o&&(o.close(),Ue.warn(`Offer received for existing Connection ID:${s}`)),n.type===Pr.Media){let c=new Sh(r,this,{connectionId:s,_payload:n,metadata:n.metadata});o=c,this._addConnection(r,o),this.emit("call",c)}else if(n.type===Pr.Data){let c=new this._serializers[n.serialization](r,this,{connectionId:s,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(r,o),this.emit("connection",c)}else{Ue.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(s);for(let c of a)o.handleMessage(c);break}default:{if(!n){Ue.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=n.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):Ue.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ue.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Wt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Ue.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Wt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ue.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new Sh(e,this,{...n,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Ue.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let r of n)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ue.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ue.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ue.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ue.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ue.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Wt.ServerError,t))}};var b0=ld;var pt=i=>document.getElementById(i),Ab="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Eh=i=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>Ab[e%32]).join(""),M0=i=>typeof i=="string"?i.replace(/[^a-zA-Z0-9 _.-]/g,"").trim().slice(0,14):"",fd=i=>({name:M0(i?.name)||"Racer",model:Number.isInteger(i?.model)&&Tt[i.model]?i.model:0}),Ah="x s y v vx vy yaw steer pitch roll air land charge boost hp hit shield shot ram dir beam dx dy kos done reboot reset bot cursor lives out nitro fury event flash".split(" "),Cb=Ah.concat("cut"),dd=i=>i.royale?Cb:Ah,Rb=Ah.indexOf("done"),Pb=Ah.indexOf("out"),S0=i=>({type:"frame",t:i.t,royale:!!i.royale,nextCut:i.nextCut||0,lastCut:i.lastCut?[i.lastCut.i,i.lastCut.s,i.lastCut.t]:null,data:i.list.map(e=>dd(i).map(t=>Math.round((e[t]??0)*1e3)))}),Ib=i=>Number.isFinite(i.t)&&(!i.royale||Number.isInteger(i.nextCut)&&i.nextCut>=1e3&&i.nextCut<=12e3&&(i.lastCut===null||Array.isArray(i.lastCut)&&i.lastCut.length===3&&Number.isInteger(i.lastCut[0])&&i.lastCut[0]>=0&&i.lastCut[0]<10&&Number.isFinite(i.lastCut[1])&&Number.isFinite(i.lastCut[2])))&&Array.isArray(i.data)&&i.data.length>=2&&i.data.length<=10&&i.data.every(e=>Array.isArray(e)&&e.length===dd(i).length&&e.every(t=>Number.isSafeInteger(t)&&Math.abs(t)<1e9)),Db="Keep this tab open until everyone finishes.",Lb={full:"All 10 seats are taken.",racing:"This race has already started.",left:"The host closed the room."},wh=class{constructor({show:e,launch:t,quit:n,model:r,notice:s}){Object.assign(this,{show:e,launch:t,quit:n,model:r,notice:s}),globalThis.addEventListener?.("pagehide",()=>this.close())}open(e="",t=""){this.close(),this.show(`<h3><em></em>Multiplayer</h3>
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
      <p>Up to 10 drivers. Friends need access to the game and your room code. Online rooms use PeerJS and a direct browser connection.</p>`),pt("netInfo").textContent=e,e&&(pt("netInfo").style.color="#ff9657"),pt("driverName").value=this.name||"Driver "+Eh(3),pt("roomKey").value=t,pt("createRoom").onclick=()=>this.connect(!0,Eh(6)),pt("joinForm").onsubmit=n=>{n.preventDefault();let r=pt("roomKey").value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(r)){pt("netInfo").textContent="Enter the six-character code from your host.",pt("roomKey").focus();return}this.connect(!1,r)}}connect(e,t){this.name=M0(pt("driverName").value)||"Driver "+Eh(3);let n=fd({name:this.name,model:this.model()});this.close();let r=this.session={host:e,code:t,me:n,royale:e,seed:e?crypto.getRandomValues(new Uint32Array(1))[0]:0,id:e?"host":Eh(16),key:"dustriot-v3-"+t,links:new Map,drivers:[n],index:0,created:performance.now(),frames:[],pedals:[],keys:new Array(10).fill(0),acc:0,sendIn:0,status:"Connecting online\u2026"},s=globalThis.location?.protocol==="https:"?location.origin+location.pathname+"#room="+t:"";if(this.show(`<h3><em></em>${e?"Race room":"Join race"}</h3>
      <div class="line" style="flex-wrap:wrap"><div id="code" style="user-select:all"></div>
       <div style="display:flex;gap:6px;font-size:13px"><button id="copy">Copy code</button>
       ${s?'<button id="copyInvite" style="padding:10px">Copy invite</button>':""}</div>
      </div>
      ${e?'<div class="tabs" role="group" aria-label="Race mode" style="margin-top:14px;gap:8px"><button type="button" id="roomRoyale">Battle royale</button><button type="button" id="roomRace">Standard race</button></div>':'<h4 id="roomMode"></h4>'}
      <p id="modeHelp"></p>
      <p id="netStatus" role="status">Looking for the host\u2026</p>
      <div id="drivers"></div>
      <p id="netHelp"></p>
      ${e?'<button id="launchRoom" class="big primary">Start race</button>':""}`),pt("code")&&(pt("code").textContent=t),s&&pt("copyInvite")&&(pt("copyInvite").onclick=async o=>{let a=o.currentTarget;try{await navigator.clipboard.writeText(s),a.textContent="Copied"}catch{if(r!==this.session||r.sim)return;let c=pt("inviteUrl");c||(c=document.createElement("input"),c.id="inviteUrl",c.readOnly=!0,c.setAttribute("aria-label","Select and copy room link"),pt("netStatus").before(c)),c.value=s,c.select(),a.textContent="Ctrl / \u2318 C"}}),pt("copy").onclick=async o=>{let a=o.currentTarget;try{await navigator.clipboard.writeText(t),a.textContent="Copied"}catch{let c=document.createRange();c.selectNodeContents(pt("code"));let l=getSelection();l.removeAllRanges(),l.addRange(c),a.textContent="Ctrl / \u2318 C"}},e){for(let o of["roomRace","roomRoyale"])pt(o)&&(pt(o).onclick=()=>{r.sim||r!==this.session||(r.royale=o==="roomRoyale",this.roster(r))});pt("launchRoom").onclick=()=>{r.sim||r!==this.session||(this.roster(r,!0),this.begin(r))},this.roster(r)}r.timer=setInterval(()=>this.heartbeat(r),500);try{r.channel=new BroadcastChannel(r.key),r.channel.onmessage=({data:o})=>{if(r!==this.session||o?.to!==r.id||typeof o.from!="string")return;let a=o.from;e&&/^[A-Z2-9]{16}$/.test(a)&&o.body?.type==="hello"&&r.links.size<20&&!r.links.has(a)&&this.link(r,a,null);let c=r.links.get(a);c&&!c.conn&&this.receive(r,c,o.body)}}catch{}e?this.network(r):(r.channel&&this.link(r,"host",null),r.dial=setTimeout(()=>{!r.connected&&r===this.session&&this.network(r)},r.channel?650:0))}network(e){let t=()=>{e!==this.session||e.sim||(e.host?(e.status="Online unavailable. Only tabs in this browser can join.",!e.channel&&!e.links.size?this.open("Could not open a room. Try a different browser or network."):this.display(e)):e.connected||this.open("Room unreachable. Check the code and internet connection, then retry.",e.code))};try{let n=e.peer=new b0(e.host?e.key:void 0,{debug:0,secure:!0});n.on("error",r=>{if(e===this.session){if(e.host&&r.type==="unavailable-id"&&!e.sim)return this.open("That code is taken. Please create a new room.");(!e.host||!n.open)&&t()}}),n.on("disconnected",t),n.on("connection",r=>{if(e!==this.session||!e.host||e.links.size>=20){r.close();return}this.link(e,r.connectionId,r)}),n.on("open",()=>{if(e===this.session){if(e.host)e.status="Online room \u2022 Share the code with friends.",this.display(e);else if(!e.connected)try{let r=n.connect(e.key,{serialization:"json",reliable:!0});r?this.link(e,"host",r):t()}catch{t()}}})}catch{t()}}link(e,t,n){let r={id:t,conn:n,last:performance.now(),send:o=>{if(n){if(!n.open||o.type==="frame"&&n.dataChannel?.bufferedAmount>24e3)return;try{n.send(o)}catch{}}else e.channel.postMessage({from:e.id,to:t,body:o})}};e.links.set(t,r);let s=()=>{e.host||r.send({type:"hello",driver:e.me})};n?(n.on("open",s),n.on("data",o=>this.receive(e,r,o)),n.on("close",()=>this.drop(e,r)),n.on("error",()=>this.drop(e,r))):s()}receive(e,t,n){if(!(!n||e!==this.session||e.links.get(t.id)!==t)){if(t.last=performance.now(),n.type==="bye")return this.drop(e,t,Lb[n.reason]);if(e.host){if(n.type==="hello"&&!t.driver){if(e.sim||e.drivers.length>=10){t.send({type:"bye",reason:e.sim?"racing":"full"}),this.drop(e,t);return}t.driver=fd(n.driver),this.roster(e)}else if(e.sim&&t.driver&&n.type==="keys"&&Number.isInteger(n.mask)){e.keys[t.index]=n.mask&1023;let r=n.analog;e.pedals[t.index]=r&&[r.steer,r.gas,r.brake].every(Number.isFinite)?{steer:Se(r.steer,-1,1),gas:Se(r.gas,0,1),brake:Se(r.brake,0,1)}:null,t.inputAt=t.last}}else if(n.type==="room"&&(!e.sim||n.go&&n.rematch)&&Array.isArray(n.drivers)&&n.drivers.length<=10&&Number.isInteger(n.index)&&n.index>0&&n.index<n.drivers.length){if(n.royale===!0&&(!Number.isInteger(n.seed)||n.seed<0||n.seed>4294967295))return;e.royale=n.royale===!0,e.seed=n.seed>>>0,e.connected=!0,e.drivers=n.drivers.map(fd),e.index=n.index,e.status=t.conn?"Connected online":"Connected in this browser",n.go?this.begin(e):this.display(e)}else if(!e.host&&e.sim&&n.type==="frame"&&!!n.royale===e.royale&&Ib(n)&&n.data.length===e.sim.list.length){let r=e.frames.at(-1);(!r||n.t>r.t)&&(e.frames.push(n),e.frames.length>12&&e.frames.shift())}}}roster(e,t=!1){let n=[...e.links.values()].filter(r=>r.driver);e.drivers=[e.me,...n.map(r=>r.driver)],n.forEach((r,s)=>{r.index=s+1,r.send({type:"room",drivers:e.drivers,index:r.index,go:t,rematch:t&&!!e.sim,royale:e.royale,seed:e.seed})}),t||this.display(e)}display(e){if(e.sim||e!==this.session||!pt("drivers"))return;if(pt("netStatus").textContent=e.status,e.host)for(let n of["roomRace","roomRoyale"]){let r=e.royale===(n==="roomRoyale"),s=pt(n);s.setAttribute("aria-pressed",String(r)),s.style.borderColor=r?"#ff8c42":"",s.style.color=r?"#ffae68":"",s.style.background=r?"#4d2b1c":""}else pt("roomMode").textContent=e.connected?e.royale?"Battle royale":"Standard race":"";let t=10-e.drivers.length;pt("modeHelp").textContent=!e.host&&!e.connected?"":e.royale?"One life. Last place is eliminated each time the leader clears a kilometre. "+(t?t+" AI rival"+(t===1?"":"s")+" fill"+(t===1?"s":"")+" the grid.":"All ten seats are filled."):"Three lives. Race your friends to the 12 km finish.",pt("drivers").innerHTML=`<h4>Drivers \u2022 ${e.drivers.length} / 10</h4>`+e.drivers.map((n,r)=>`<div class="line"><span>${n.name} <small>${r===e.index?"YOU":r===0?"HOST":""}</small></span><span style="color:#${Tt[n.model].color.toString(16).padStart(6,"0")}">${Tt[n.model].name}</span></div>`).join(""),pt("netHelp").textContent=e.host?Db:"Waiting for the host to start the race.",e.host&&(pt("launchRoom").disabled=e.drivers.length<2,pt("launchRoom").style.opacity=e.drivers.length<2?.62:1,pt("launchRoom").textContent=e.drivers.length<2?"Waiting for drivers":e.royale?"Start battle royale":"Start race")}canReplay(){let e=this.session;return!!(e?.host&&e.sim&&[...e.links.values()].some(t=>t.driver)&&e.sim.list.every(t=>t.bot||t.done||t.out))}replay(){if(!this.canReplay())return;let e=this.session;e.seed=crypto.getRandomValues(new Uint32Array(1))[0],this.roster(e,!0),this.begin(e)}begin(e){e.acc=e.sendIn=0,e.lastMask=-1,e.frames=[],e.keys.fill(0),e.pedals=[],e.royale?e.sim=Xa(e.drivers[0].model,e.drivers,e.seed):e.sim=As(e.drivers),e.lastTick=performance.now(),e.host||e.frames.push(S0(e.sim)),this.launch(e.sim,e.index)}heartbeat(e){if(e!==this.session)return;let t=performance.now();if(!e.host&&!e.connected&&t-e.created>13e3)return this.open("The host did not answer. Check the room code or try a different network.",e.code);e.host&&!e.sim&&e.status.startsWith("Connecting")&&t-e.created>9e3&&(e.status="Still trying to connect online. Other tabs can join here.",this.display(e));for(let n of e.links.values()){if(t-n.last>14e3||e.host&&!n.driver&&t-n.last>6e3){this.drop(e,n);continue}e.host&&n.driver&&t-n.inputAt>1e3&&(e.keys[n.index]=0,e.pedals[n.index]=null),(e.host?n.driver:e.connected)&&n.send({type:"ping"})}if(e.host&&e.sim&&t-e.lastTick>270){let n=Math.min((t-e.lastTick)/1e3,1);e.lastTick=t,this.advance(e,0,n)}}tick(e,t,n,r=null){let s=this.session;if(!s||s.sim!==e)return;if(s.lastTick=performance.now(),s.host){this.advance(s,t,n,r);return}(t!==s.lastMask||s.lastTick-s.sent>(r||s.hadAnalog?32:160))&&(s.hadAnalog=!!r,s.links.get("host")?.send({type:"keys",mask:t,analog:r}),s.lastMask=t,s.sent=s.lastTick);let o=s.frames,a=o.at(-1),c=a.t-e.t;for(e.t=Se(e.t+n*Se(1+(c-.067)*3,.84,1.2),o[0].t,a.t);o.length>2&&o[1].t<=e.t;)o.shift();let l=o[0],h=o[1]||l,u=h===l?1:Se((e.t-l.t)/(h.t-l.t),0,1),f=u<.5?l:h;if(e.royale){e.nextCut=f.nextCut;let d=f.lastCut;e.lastCut=d?{i:d[0],name:e.list[d[0]].name,s:d[1],t:d[2]}:null}e.list.forEach((d,m)=>{let x=l.data[m],v=h.data[m],p=f.data[m][Rb]||f.data[m][Pb];dd(e).forEach((M,S)=>{let g=S<10&&!p?x[S]+(v[S]-x[S])*u:f.data[m][S];d[M]=M==="bot"||M==="cut"?!!g:g*.001})}),e.royale&&e.list[0].field&&(e.list[0].field.alive=e.list.reduce((d,m)=>d+ +!m.out,0))}advance(e,t,n,r=null){for(e.pedals[0]=r,e.keys[0]=t,e.acc+=Math.min(n,1);e.acc>=1/120;)qa(e.sim,e.keys,1/120,e.pedals),e.acc-=1/120;if(e.sendIn-=n,e.sendIn<=0){e.sendIn=Math.max(0,e.sendIn+.04);let s=S0(e.sim);for(let o of e.links.values())o.driver&&o.send(s)}}drop(e,t,n){e!==this.session||e.links.get(t.id)!==t||(e.links.delete(t.id),t.conn&&setTimeout(()=>t.conn.close(),160),e.host?t.driver&&(e.sim?(e.sim.list[t.index].bot=!0,this.notice(t.driver.name+" left. Autopilot engaged.")):this.roster(e)):e.sim?!e.sim.list[e.index].done&&!e.sim.list[e.index].out?this.quit(n||"Connection to host lost."):this.close():this.open(n||"Could not reach the host. Check the code and try again.",e.code))}close(){let e=this.session;if(e){this.session=null,clearInterval(e.timer),clearTimeout(e.dial);for(let t of e.links.values())t.send({type:"bye",reason:"left"});e.channel?.close(),e.peer&&setTimeout(()=>e.peer.destroy(),160)}}};var ve=i=>document.getElementById(i),je=(i,e)=>ve(i).onclick=e,Ub={crown:'<path d="M3 6l5 5 4-8 4 8 5-5-2 11H5zM6 21h12"/>',pad:'<path d="M8 6h8q4 0 5 5l1 6c0 3-3 4-5 1l-2-3H9l-2 3c-2 3-5 2-5-1l1-6q1-5 5-5Z"/><path d="M6 10h4M8 8v4m7-1h.1m2.9-2h.1"/>',screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8m-4-3v3M6 9V8h2m8 6h2v-2"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',sand:'<path d="m1 18 8-12 5 7 3-4 6 9H1zm5-7 3 1 2-2"/>',music:'<path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="6" cy="17.5" rx="3.2" ry="2.7"/><ellipse cx="18" cy="14.5" rx="3.2" ry="2.7"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2c0-6 14-6 14 0v2M16 5c4 0 4 6 0 6m2 3c3 0 4 2 4 5"/>',flag:'<path d="M4 22V3c6-4 11 4 17 0v12c-6 4-11-4-17 0"/><path stroke="none" fill="currentColor" d="M4 3h5v4H4zm5 4h4v4H9zm4-3h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4zm-9-1h5v4H4z"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>'},xd=i=>'<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+Ub[i]+"</svg>";document.querySelectorAll("[data-i]").forEach(i=>i.innerHTML=xd(i.dataset.i));async function Nb(){let i=ve("title").getContext("2d");await document.fonts.load("400 400px Title"),i.clearRect(0,0,850,850);for(let n=0;n<2;n++){i.save(),i.font="400 425px Title, Impact, sans-serif";let r=n?"RIOT":"DUST",s=i.measureText(r),o=s.width,a=365/(s.actualBoundingBoxAscent||365);i.translate(n?17:53,n?785:396),i.transform((n?694:733)/o,0,-.145*a,a,0,0),i.fillStyle=n?"#ff6219":"#fff1cf",i.fillText(r,0,0),i.restore()}i.globalCompositeOperation="destination-out";let e=11,t=()=>(e=e*16807%2147483647)/2147483647;for(let n=0;n<21e3;n++){let r=t()*850,s=t()*850,o=t()**6*3+.18;i.fillStyle="rgba(0,0,0,"+(.25+t()*.75)+")",i.fillRect(r,s,o*(t()*2+1),o),n%270===0&&(i.beginPath(),i.moveTo(r,s),i.lineTo(r-t()*95,s+t()*8),i.lineTo(r+20,s+t()*3),i.fill())}i.globalCompositeOperation="source-over"}Nb();var Kt=0,Zn=new rh,rn=!1,bn=null,Ie=null,Si=0,nr=0,Ua=0,Oi=!1,ys=!1,er=0,Xt=!1,$n=!1,Rh=0,vd=null,T0,sn=ve("pop"),jt=new Audio,Ch=["chase-a.mp3","chase-b.mp3"],Mo=["Chase Riffs  /  A","Chase Riffs  /  B"],Qt=0,pd=.49,ki=!1,Sn=i=>{clearTimeout(T0),ve("toast").textContent=i,ve("toast").hidden=!1,T0=setTimeout(()=>ve("toast").hidden=!0,2500)};function Lr(){!rn&&Qt>=0&&jt.play().catch(i=>{i.name!=="AbortError"&&Sn("Audio paused. Open Soundtrack to play.")})}function tr(i){jt.pause(),Qt=i,i>=0&&(jt.src=Ch[i],jt.currentTime=0),ve("music").title=i<0?"Music off":Mo[i]}jt.volume=pd;jt.preload="metadata";tr(0);jt.onended=()=>{Qt<0||(tr(Qt===2?2:1-Qt),!$n&&(!Oi||ve("preview"))&&Lr(),xs())};jt.onerror=()=>{Qt===2?(tr(0),xs(),Sn("Cannot play this file. Try an MP3 or WAV.")):Sn("Track unavailable. Press B to switch.")};function To(){ve("sound").innerHTML="<i>"+xd(rn?"mute":"volume")+"</i>",ve("sound").title=rn?"Unmute":"Mute",jt.muted=rn,Zn.setMuted(rn),!rn&&Ie&&!Oi&&Lr()}To();je("sound",()=>{rn=!rn,To()});var Dh=Tt.map((i,e)=>Rd(e)),md=i=>i%1e3?(i/1e3).toFixed(2):String(i/1e3);function ka(){let i=Dh[Kt],e=Math.min(100,i.meters/120);ir(`<h3><em></em>Suspension</h3><div class="line">${Tt[Kt].name}<span>${md(i.meters)} km raced</span></div>
 <div class="travel"><b><i style="width:${e}%"></i></b></div>
 <p>Race this buggy to unlock new shocks. Finish or get knocked out to bank your distance. New kits fit automatically.</p>
 ${Tn.map((t,n)=>`<div class="shock"><div><h4>${t.name}</h4><small>${n?t.absorb*100+"% less landing damage \xB7 "+t.loss*100+"% less deep sand drag":"Standard travel and damping"}</small></div>
 <button id="try${n}" title="Preview in Sand Test">Test</button>
 <button id="fit${n}" aria-pressed="${n===i.fitted}" ${n>i.unlocked?"disabled":""}>${n>i.unlocked?"At "+md(t.meters)+" km":n===i.fitted?"Fitted":"Fit"}</button></div>`).join("")}
 <p>Try any kit in Sand Test. Multiplayer uses stock suspension for everyone. Online races still earn distance.</p>
 <button class="big primary" id="doneKit">Garage</button>`),Tn.forEach((t,n)=>{je("try"+n,()=>{bs(!0,n),Ie.trial=!0}),je("fit"+n,()=>{i.fit(n)&&(Bi(Kt),ka())})}),je("doneKit",Ms)}je("tune",ka);var w0="dr-royale-v1",A0;try{A0=JSON.parse(localStorage.getItem(w0))}catch{}var Ir=Tt.map((i,e)=>{let t=A0?.[e];return{wins:Number.isSafeInteger(t?.wins)&&t.wins>0?t.wins:0,best:Number.isInteger(t?.best)&&t.best>=1&&t.best<=10?t.best:11}});function Fb(i,e,t){let n=Ir[i];n.best=Math.min(n.best,e),t&&n.wins++;try{localStorage.setItem(w0,JSON.stringify(Ir))}catch{}Bi(i)}function Bi(i){Kt=(i+5)%5,document.querySelectorAll(".pick").forEach((t,n)=>{t.classList.toggle("active",n===Kt),t.setAttribute("aria-pressed",n===Kt),t.querySelector(".trophy").hidden=!Ir[n].wins});let e=Tt[Kt];ve("tune").innerHTML="Suspension<strong> \xB7 "+Tn[Dh[Kt].fitted].name+"</strong>",ve("stats").innerHTML=["Speed","Grip","Armor"].map((t,n)=>'<div class="measure">'+t+'<div class="bars">'+Array.from({length:7},(r,s)=>'<b class="'+(s<[Math.round((e.top-46)*.37),Math.round(e.grip*.87),Math.round(e.mass*4.4)][n]?"on":"")+'"></b>').join("")+"</div></div>").join("")}var C0=[.86,25.75,50.4,75.3,99.35];Tt.forEach((i,e)=>{let t=document.createElement("button");t.className="pick",t.title=i.role+" \u2022 "+Math.round(i.top*2.23694)+" MPH",t.style.setProperty("--pos",C0[e]+"%"),t.innerHTML='<i class="pic"></i><i class="trophy" hidden title="Solo Battle Royale winner">'+xd("crown")+"</i><span>"+i.name+"</span>",t.onclick=()=>e===Kt?Na(e):Bi(e),ve("cars").append(t)});Bi(0);var Ms=()=>{let i=vd;Co(),i?.()};function Co(){vd=null,sn.open&&sn.close(),ve("content").replaceChildren()}function ir(i,e){ve("content").innerHTML=i,vd=e,nr=0,sn.open||sn.showModal()}ve("close").onclick=i=>{i.preventDefault(),Ms()};sn.oncancel=i=>{i.preventDefault(),Ke.pending?Ke.pending=null:Ms()};sn.onclick=i=>{if(i.target===sn){let e=sn.getBoundingClientRect();(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&Ms()}};var kb=["Riveted steel  \xB7  Twin recovery hooks","Slotted guards  \xB7  Cyan plate","Chrome armor  \xB7  Quad lamps","Twin stripes  \xB7  Alloy sliders","Rear spoiler  \xB7  Steel skid plate"];function Na(i){i=(i+5)%5;let e=Tt[i],t=Hh(i);ir("<h3><em></em>"+e.name+'</h3><div id="detail"><i class="pic" style="--pos:'+C0[i]+'%"></i></div><h4>'+kb[i]+'</h4><div class="line">'+e.role+"<span>"+Math.round(e.top*2.23694)+" MPH</span></div>"+(Ir[i].best<=10?'<div class="line">Solo royale \xB7 Best #'+Ir[i].best+"<span>"+Ir[i].wins+" wins</span></div>":"")+(t?'<div class="line">Solo best \xB7 12 km<span>'+wr(t)+"</span></div>":"")+'<div class="browse"><button id="prev" aria-label="Previous buggy">\u2039</button><button id="take" class="primary">Select '+e.name+'</button><button id="next" aria-label="Next buggy">\u203A</button></div><button class="big" id="look">View in 3D</button>'),je("look",()=>{Bi(i),bs(!0),bn.quality?_d(!0):Sn("3D inspection needs WebGL 2 \xB7 Showing Sand Test")}),je("prev",()=>Na(i-1)),je("next",()=>Na(i+1)),je("take",()=>{Bi(i),Co()})}je("inspect",()=>Na(Kt));var Ke=new Va,Fi=!1,So=!1;try{Fi=localStorage.getItem("dr-4k")==="on"}catch{}function Ob(){ir(`<h3><em></em>Graphics</h3><p>Choose a render target for your next run. The display and GPU determine detail and frame rate.</p>
 <button class="big" id="auto" aria-pressed="${!Fi}">Auto \xB7 Adaptive</button>
 <button class="big" id="ultra" aria-pressed="${Fi}">Ultra \xB7 4K</button>
 <p>Auto adjusts resolution as you drive. Both modes use the high-detail player buggy in 3D. Ultra targets up to 3840 \xD7 2160 with sharper shadows. Use full screen on a 4K display for native detail. If driving feels slow, switch back to Auto.</p>`);for(let i of["auto","ultra"])je(i,()=>{Fi=i==="ultra";try{localStorage.setItem("dr-4k",Fi?"on":"off")}catch{}ve("graphics").setAttribute("aria-pressed",Fi),Ms()})}ve("graphics").setAttribute("aria-pressed",Fi);je("graphics",Ob);var Dr=i=>Math.round(i*100)+"%";function R0(){let i=ve("padStatus");if(!i)return;let e=Ke.g?Ke.g.id+(Ke.g.mapping==="standard"?"  \u2022  Standard":"  \u2022  Check mappings"):Ke.unsupported?"Gamepad access unavailable. Open the HTTPS game in a desktop browser.":"Press a controller button with this window active.";i.textContent!==e&&(i.textContent=e),i.classList.toggle("live",!!Ke.g);let t=Ke.state;for(let n of["gas","brake","steer"]){let r=t[n]||0;ve("meter-"+n).style.width=Dr(Math.abs(r)*(n==="steer"?.5:1)),n==="steer"&&(ve("meter-steer").style.left=Dr(.5+Math.min(0,r)*.5)),ve("read-"+n).textContent=Dr(r)}for(let[n]of sr){let r=ve("map-"+n),s=Ke.pending?.key===n;r.disabled=!Ke.g,r.classList.toggle("lit",(t[n]||0)>.12);let o=s?"Move input\u2026":Ke.name(n);r.textContent!==o&&(r.textContent=o)}ve("mapHint").textContent=Ke.pending?"Press the new button or move the stick or trigger fully. Esc cancels.":"Click a mapping to change it. Face buttons use physical positions. Choose Test inputs to try every button without leaving this screen."}function _s(i,e="controls"){So=!1;let t=`<div class="padRow"><div id="padStatus"></div><button id="tester">Test inputs</button></div>
 <div id="readings">${[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([r,s])=>"<div>"+s+' <b id="read-'+r+'"></b><div class="gauge"><i id="meter-'+r+'"></i></div></div>').join("")}</div>
 <p id="mapHint"></p><div class="grid-map">${sr.map(([r,s,o])=>"<div><span>"+s+"</span><kbd>"+o+'</kbd><button id="map-'+r+'"></button></div>').join("")}</div>
 <div class="tune"><label>Dead zone <b id="dz">${Dr(Ke.dead)}</b><input type="range" id="dead" min="0" max=".35" step=".01" value="${Ke.dead}"></label>
 <label>Steering <b id="sg">${Dr(Ke.gain)}</b><input type="range" id="gain" min=".5" max="1.6" step=".05" value="${Ke.gain}"></label><button id="defaultPad">Reset pad</button></div>
 <p>8BitDo Pro 2 \xB7 With Bluetooth connected, click in the game and press a button. If undetected, use X mode on Windows or D mode on macOS 13.2+ and pair again. In the garage press Select for the controller check. Use the D-pad to pick a buggy. Start or D-pad down enters Battle Royale. The bottom button starts a duel. D-pad up opens suspension upgrades. The top button inspects and the left button opens Sand Test. In menus, the bottom button selects and the right button goes back. A click or keypress may be needed for browser audio.</p><p>Press P in a solo race or Sand Test to freeze the action in 3D. Drag to rotate, scroll to zoom and save a photo up to 4K. Press P again to resume.</p>`,n=`<h4>Duel \xB7 Three lives \xB7 12 km</h4><p>Cross first or be the last driver running. A wreck costs one life. With lives left, your crew repairs you in 2.25 seconds. At zero you\u2019re out.</p>
 <h4>Battle Royale \xB7 V in the garage</h4><p>One life. Ten drivers. Last place drops out each time the leader crosses another kilometre. Wrecks count too. Stay alive and keep someone behind you. Win solo with all five buggies to collect their crowns.</p>
 <h4>Nitrous</h4><p>Hold Shift or the bottom face button while accelerating. A clean jump on the racing line restores up to 12% of your tank. Blue crates refill it and trigger four seconds of boost.</p>
 <h4>Suspension \xB7 U in the garage</h4><p>Each buggy starts on stock shocks. Unlock Sport after 3 km and Long travel after 12 km. Your distance counts when you finish or get eliminated.</p>
 <h4>Beat your best</h4><p>Each buggy has its own solo records on this device. At each kilometre, see how far ahead of or behind your best time you are. Only a full 12 km finish counts for your stage record.</p>
 <h4>Pick a line</h4><p>Follow the yellow chevrons to launch off crests. Approach straight and fast to clear debris. Dodge tires, engines and drums when you can\u2019t clear them. Deep sand slows you down. Use Recover to reset on the road.</p>
 <h4>Supply crates</h4><p>Drive through a crate to use it immediately. Each driver gets a separate chance to collect each supply.</p>
 ${[["#37eaff","Nitro","Full tank + 4 s auto boost"],["#73fb9f","Repair","Restore up to 50 armor"],["#69aaff","Shield","Block damage for 8 s"],["#ff8337","Fury","Faster pulses and rams for 8 s"]].map(([r,s,o])=>'<div class="line"><strong style="color:'+r+'">'+s+"</strong><span>"+o+"</span></div>").join("")}
 <h4>Combat</h4><p>Line up behind a rival to fire a pulse. Pull alongside to ram. Keep an eye on the weapon cooldowns and the armor meter. Try Sand Test to practice camera controls during an automatic jump.</p>`;if(ir('<div id="guide"><h3><em></em>How to play</h3><div class="tabs"><button id="driveTab" aria-pressed="'+(e==="controls")+'">Controls</button><button id="surviveTab" aria-pressed="'+(e==="race")+'">Survival rules</button></div>'+(e==="controls"?t:n)+"</div>",()=>{Ke.pending=null,i?.()}),sn.scrollTop=0,je("driveTab",()=>_s(i)),je("surviveTab",()=>{Ke.pending=null,_s(i,"race")}),e==="controls"){for(let[r]of sr)je("map-"+r,()=>Ke.bind(r));for(let[r,s]of[["dead","dz"],["gain","sg"]])ve(r).oninput=o=>{Ke[r]=Number(o.target.value),ve(s).textContent=Dr(Ke[r]),Ke.g&&Ke.save()};je("tester",()=>{So=!So,Ke.pending=null,ve("tester").textContent=So?"End test":"Test inputs",ve("tester").setAttribute("aria-pressed",So)}),je("defaultPad",()=>{Ke.defaults(),_s(i)}),R0()}}je("controls",()=>_s());function xs(){if(ve("preview")){for(let[i,e]of["a","b","custom"].entries()){let t=ve(e);t.hidden=!Mo[i],t.textContent=(Qt===i?"\u25B6  ":"")+(Mo[i]||"")+["     \xB7   2:36","     \xB7   2:18",""][i],t.setAttribute("aria-pressed",Qt===i)}ve("muteAll").textContent=rn?"Unmute game":"Mute game",ve("off").setAttribute("aria-pressed",Qt<0),ve("preview").textContent=jt.paused?"Play":"Pause"}}function P0(i){ir('<h3><em></em>Soundtrack</h3><p>Pick a take to listen. Both play in rotation during a race. Press B to switch.</p><button class="big" id="a"></button><button class="big" id="b"></button><button class="big" id="custom" hidden></button><input type="file" id="file" accept="audio/*" hidden><div class="line mix"><button id="preview">Play</button><button id="off">Music off</button><button id="load">Load audio</button></div><p>Optional local audio loops on this device for the session.</p><label>Music level<input type="range" min="0" max="1" step=".01" id="level" value="'+pd+'"></label><button class="big" id="muteAll"></button>',()=>{Xt||jt.pause(),i?.()});function e(t){rn=!1,t!==Qt&&tr(t),To(),Lr(),xs()}je("a",()=>e(0)),je("b",()=>e(1)),je("custom",()=>e(2)),je("load",()=>ve("file").click()),ve("file").onchange=()=>{let t=ve("file").files[0];t&&(Ch[2]&&URL.revokeObjectURL(Ch[2]),Ch[2]=URL.createObjectURL(t),Mo[2]=t.name.slice(0,24),tr(2),e(2))},je("preview",()=>{jt.paused?e(Qt<0?0:Qt):jt.pause(),xs()}),je("off",()=>{tr(-1),xs()}),ve("level").oninput=t=>jt.volume=pd=Number(t.target.value),je("muteAll",()=>{rn=!rn,To(),xs()}),xs()}je("music",()=>P0());je("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Sn("Use your browser\u2019s full-screen shortcut.")}});var zi=new wh({show:i=>ir(i,()=>zi.close()),launch:(i,e)=>yd(i,e,!0),quit:i=>{wo(),i&&Sn(i)},model:()=>Kt,notice:Sn});je("friends",()=>{Zn.resume(),Zn.stop(),zi.open()});var yt=null,vs=null;function _d(i=!1){if(!(Xt||!Ie||$n||yt)){if(!bn.quality){Sn("Photo mode requires WebGL 2");return}Co(),Oi=!0,Zn.stop(),jt.pause(),nr=0,i&&Object.assign(Ie.list[0],{s:83,y:Ce(0,83),v:0}),yt={angle:i?2.26:1.02,elev:i?.086:.18,dist:7.55*Se(1.45*innerHeight/innerWidth,1,2.1),studio:i},ve("viewport").classList.add("orbit"),ve("hud").hidden=ve("pause").hidden=!0,ve("subject").textContent=Tt[Ie.list[Si].model].name,ve("exitPhoto").textContent=i?"Garage":"Resume",ve("photo").hidden=!1}}function Lh(){if(!yt)return;let i=yt.studio;vs=yt=null,ve("viewport").classList.remove("orbit"),ve("photo").hidden=!0,ve("hud").hidden=ve("pause").hidden=ki,i?wo():Ih()}je("exitPhoto",Lh);var Eo=ve("viewport");Eo.addEventListener("pointerdown",i=>{yt&&(vs=[i.clientX,i.clientY],Eo.setPointerCapture(i.pointerId))});Eo.addEventListener("lostpointercapture",()=>vs=null);Eo.addEventListener("pointermove",i=>{!yt||!vs||(yt.angle-=(i.clientX-vs[0])*.008,yt.elev=Se(yt.elev+(i.clientY-vs[1])*.006,-.54,1.4),vs=[i.clientX,i.clientY])});Eo.addEventListener("wheel",i=>{yt&&(i.preventDefault(),yt.dist=Se(yt.dist*Math.exp(i.deltaY*(i.deltaMode?.05:.001)),3.35,20))},{passive:!1});je("shot",()=>{if(!yt)return;let i="Dust-Riot-"+Tt[Ie.list[Si].model].name;bn.draw(Ie,Ie.list[Si],0,er,{...yt,capture:!0});let e=Eo.querySelector("canvas"),t=e.width+" \xD7 "+e.height;e.toBlob(n=>{if(!n){Sn("Image unavailable");return}let r=document.createElement("a");r.href=URL.createObjectURL(n),r.download=i+".jpg",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4),Sn("Photo \xB7 "+t)},"image/jpeg",.97)});function wo(){Co(),Ie=null,Zn.stop(),jt.pause(),nr=0,Xt=!1,zi.close(),ve("play").hidden=!0,ve("garage").hidden=!1}function yd(i,e=0,t=!1,n=null){Co(),document.activeElement?.blur(),Ie=i,Si=e,Xt=t,nr=0,Oi=$n=ys=!1,er=i.test?2:0,Ua=0;let r=Ie.list[Si];if(r.suspension=t?0:n??Dh[r.model].fitted,Ie.startAt=r.s,ki=ve("hud").hidden=ve("pause").hidden=!1,ve("garage").hidden=!0,ve("play").hidden=!1,!bn){try{bn=e0(ve("viewport"))}catch{}bn||(bn=s0(ve("viewport")))}!t&&!Ie.test&&!Ie.royale&&(Ie.splits=Fd(Ie.list[Si].model)),bn.reset(Ie,Si,Fi),Fi&&!bn.quality&&Sn("4K unavailable \xB7 Basic graphics active"),Zn.resume(),jt.currentTime=0,Lr(),Rh=performance.now()}function bs(i=!1,e=null){yd(As([{name:"You",model:Kt}],i),0,!1,e)}function Ao(){yd(Xa(Kt))}function Ph(){(Qt===0||Qt===1)&&tr(1-Qt),Ie.royale?Ao():bs()}je("royale",Ao);je("go",()=>bs());je("test",()=>bs(!0));function Ih(){Co(),Oi=!1,nr=0,Rh=performance.now(),Zn.resume(),Lr()}function Ss(){if(!(!Ie||$n)){if(yt){Lh();return}if(Ie.test){let i=Ie.trial;wo(),i&&ka();return}Oi=!Xt,Oi&&(Zn.stop(),jt.pause()),ir("<h3><em></em>"+(Xt?"Race menu":"Paused")+"</h3>"+(Xt?"<p>The race continues while this menu is open.</p>":"")+'<button class="big primary" id="resume">Resume</button><button class="big" id="mix">Soundtrack</button><button class="big" id="help">Controls</button>'+(Xt||!bn.quality?"":'<button class="big" id="freeze">Photo mode \xB7 P</button>')+(Xt?"":'<button class="big" id="restart">Restart race</button>')+'<button class="big" id="quit">Leave race</button>',Ih),ve("freeze")&&je("freeze",()=>_d()),je("resume",Ih),je("mix",()=>P0(Ss)),je("help",()=>_s(Ss)),je("quit",wo),Xt||je("restart",Ph)}}je("pause",Ss);function Bb(i){$n=!0,Zn.stop(),jt.pause();let e="dust-riot-survival-time",t=!Ie.royale&&i.done&&i.s>=12e3,n=Ie.splits,r=n?.latest,s="";if(n&&r){let d=Hh(i.model),m=r.delta,x=m===null?"First time":Math.abs(m)<.005?"Matched best":Math.abs(m).toFixed(2)+" s "+(m<0?"faster":"behind");s='<div class="line">'+r.km+" km \xB7 "+Tt[i.model].name+"<span>"+x+"</span></div>",d&&(s+='<div class="line">Solo best \xB7 '+Tt[i.model].name+"<span>"+wr(d)+"</span></div>"),n.improved&&(s+='<div class="line">Checkpoints improved<span>'+n.improved+" / 12</span></div>")}let o;if(t)try{o=Math.min(i.done,Number(localStorage.getItem(e))||1/0),localStorage.setItem(e,o)}catch{}let a=Do(Ie.list).indexOf(i)+1;if(Ie.royale&&!Xt){let d=!!i.done&&!i.out&&a===1;Fb(i.model,a,d);let m=Ir.filter(v=>v.wins>0).length,x=d?m===5?"All five crowns secured":"Take a new buggy to victory":i.cut?"Stay out of last place at the next cut":"Keep your armor up and look for green crates";s='<div class="line">Best finish \xB7 '+Tt[i.model].name+"<span>#"+Ir[i.model].best+'</span></div><div class="line">Solo crowns<span>'+m+" / 5</span></div><p>"+x+"</p>"}let c=Dh[i.model],l=c.record(i.s-Ie.startAt);Bi(i.model);let h=Tn[c.unlocked+1],u=l?Tn[c.fitted].name+" fitted":h?md(Math.ceil((h.meters-c.meters)/10)*10)+" km to "+h.name:"All kits unlocked";s+='<div class="line">Suspension<span style="color:#72e6ec">'+u+"</span></div>";let f=Ie.royale?i.out?i.cut?"Missed the cut":"Wrecked":"Royale winner":i.out?"Eliminated":t?a===1?"Victory":"Stage complete":"Last survivor";ir("<h3><em></em>"+f+"</h3><h4>Place "+a+" / "+Ie.list.length+"  \xB7  "+Tt[i.model].name+'</h4><div class="line">Time <span>'+wr(i.out||i.done)+'</span></div><div class="line">Distance <span>'+(i.s/1e3).toFixed(2)+' km</span></div><div class="line">Lives left <span>'+i.lives+'</span></div><div class="line">Knockouts <span>'+i.kos+"</span></div>"+s+(o?'<div class="line">Overall best <span>'+wr(o)+"</span></div>":"")+(Xt?"<p>"+(zi.session?.host?"When all players finish, start another round in this room. Leaving closes it.":"Stay for a rematch or leave for the garage.")+'</p><button id="match" hidden class="big primary">Rematch</button><div id="ranks"></div>':'<button id="restart" class="big primary">Race again</button><button id="swap" class="big">Try '+Tt[(Kt+1)%Tt.length].name+"</button>")+'<button class="big" id="quit">Garage</button>',wo),je("quit",wo),Xt&&je("match",()=>zi.replay()),Xt||(je("restart",Ph),je("swap",()=>{Bi(Kt+1),Ph()}),ve("restart").focus())}var gd={KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyF:4,ShiftLeft:8,ShiftRight:8,KeyQ:16,KeyE:32,Space:64,KeyA:128,ArrowLeft:128,KeyD:256,ArrowRight:256,KeyR:512};addEventListener("keydown",i=>{if(Ke.pending&&i.code==="Escape"){i.preventDefault(),Ke.pending=null;return}if(sn.open&&ve("detail")&&(i.code==="ArrowLeft"||i.code==="ArrowRight")){i.preventDefault(),ve(i.code==="ArrowLeft"?"prev":"next").click();return}if(!(sn.open||i.ctrlKey||i.altKey||i.metaKey)){if(!Ie){i.code==="ArrowLeft"||i.code==="ArrowRight"?(Bi(Kt+(i.code==="ArrowLeft"?-1:1)),document.activeElement?.blur()):i.code==="KeyV"&&!i.repeat?Ao():i.code==="KeyU"&&!i.repeat?ka():i.code==="Enter"&&document.activeElement===document.body&&Ao();return}if(yt){!i.repeat&&(i.code==="KeyP"||i.code==="Escape")&&Lh();return}if(i.code==="KeyP"&&!i.repeat){_d();return}gd[i.code]&&(i.preventDefault(),nr|=gd[i.code]),!i.repeat&&(i.code==="Escape"&&Ss(),i.code==="KeyC"&&(er=(er+1)%(Ie?.test?4:2)),i.code==="KeyM"&&(rn=!rn,To(),Sn(rn?"Muted":"Sound on")),i.code==="KeyB"&&(tr(Qt===0?1:0),Lr(),ki||Sn(Mo[Qt])),i.code==="KeyH"&&(ki=!ki,ve("hud").hidden=ve("pause").hidden=ki),Ie?.test&&i.code==="KeyR"&&bd(),Ie?.test&&i.code==="KeyT"&&(ys=!ys))}});addEventListener("keyup",i=>nr&=~(gd[i.code]||0));addEventListener("blur",()=>{nr=0});document.addEventListener("visibilitychange",()=>{!yt&&document.hidden&&Ie&&!Xt&&!Ie.test&&!$n&&!sn.open&&Ss()});function bd(){let{trial:i,list:e}=Ie;Ie=As([{name:"You",model:Kt}],!0),Ie.trial=i,Ie.list[0].suspension=e[0].suspension,bn.replay?bn.replay():bn.reset(Ie,Si,Fi),Ua=0}var Fa=Pd({pad:Ke,show:ir,close:Ms,play:Ao,remap:i=>_s(i)});je("checkPad",Fa.open);function I0(){if(Ie)return;let i=globalThis.location?.hash||"";i==="#controller"&&Fa.open();let e=i.match(/^#room=([a-z0-9]{6})$/i);e&&zi.open("",e[1].toUpperCase())}addEventListener("hashchange",I0);document.body.hasAttribute("data-controller")?Fa.open():I0();function zb(){let i=Ke.pending;if(Ke.poll(),(Ke.connected||Ke.lost)&&(ve("controls").classList.toggle("paired",!!Ke.g),ve("checkPad").classList.toggle("paired",!!Ke.g),ve("checkPad").title=Ke.g?"Controller check \xB7 "+Ke.g.id:"Controller check",Ke.lost&&Ie&&!Xt&&!Oi&&!$n&&!Ie.test&&!sn.open&&Ss(),sn.open||Sn(Ke.g?"Controller ready  \xB7  Start to race":"Controller disconnected  \xB7  Keyboard active"),ve("dead")&&(ve("dead").value=Ke.dead,ve("gain").value=Ke.gain,ve("dz").textContent=Dr(Ke.dead),ve("sg").textContent=Dr(Ke.gain))),Fa.tick()||(R0(),!Ke.g||i||document.hidden))return;let e=Ke.edges;if(yt){(e.back||e.menu||e.pause)&&Lh();return}if(sn.open){if(ve("guide")&&So)return;if(e.back){Ms();return}if(ve("detail")){(e.prev||e.next)&&ve(e.prev?"prev":"next").click(),(e.ok||e.menu)&&ve("take").click();return}if(e.menu&&$n&&Xt&&zi.canReplay()){zi.replay();return}if(e.menu&&$n&&ve("restart")){Ph();return}if(e.menu&&ve("resume")){Ih();return}if(ve("guide")){(e.tabLeft||e.tabRight)&&ve(e.tabLeft?"driveTab":"surviveTab").click(),(e.up||e.down)&&(sn.scrollTop+=e.up?-128:128);return}let t=Array.from(ve("content").querySelectorAll("button")).filter(r=>!r.hidden&&!r.disabled),n=t.indexOf(document.activeElement);if(!t.length)return;e.up||e.down||e.next||e.prev?(n=n<0?0:(n+(e.up||e.prev?-1:1)+t.length)%t.length,t[n].focus()):e.ok&&t[Math.max(0,n)].click();return}if(!Ie){if(e.reset){Fa.open();return}(e.next||e.prev)&&Bi(Kt+(e.prev?-1:1)),e.menu||e.down?Ao():e.up?ka():e.ok?bs():e.cam?Na(Kt):e.fire?bs(!0):e.back&&_s();return}if(!$n){if(e.pause){Ss();return}e.cam&&(er=(er+1)%(Ie.test?4:2)),e.reset&&Ie.test&&bd(),e.slow&&Ie.test&&(ys=!ys),e.hud&&(ki=!ki,ve("hud").hidden=ve("pause").hidden=ki),e.mute&&(rn=!rn,To(),Sn(rn?"Muted":"Sound on")),e.song&&(tr(Qt===0?1:0),Lr(),Sn(Mo[Qt]))}}var E0=0;addEventListener("pointerdown",()=>{Ie&&!Oi&&!$n&&!sn.open&&(Zn.resume(),Lr())});function D0(i){if(requestAnimationFrame(D0),zb(),yt){if(!document.hidden){let s=[yt.angle,yt.elev,yt.dist,innerWidth,innerHeight,devicePixelRatio].join();(yt.key!==s||!yt.next||i>yt.next)&&(bn.draw(Ie,Ie.list[Si],0,er,yt),yt.key=s,yt.next=i+300)}return}if(!Ie||Oi||$n&&!Xt)return;let e=Se((i-Rh)*.001,0,.1)*(ys?.35:1);Rh=i;let[t,n]=sn.open||document.hidden?[0,null]:Ke.combine(nr);if(Xt)zi.tick(Ie,t,e,n);else{for(Ua+=e;Ua>=1/120;)qa(Ie,[t],1/120,[n]),Ie.splits?.update(Ie.list[Si].s,Ie.t),Ua-=1/120;Ie.test&&Ie.t>5.8&&bd()}if(!Ie)return;if($n){i-E0>400&&ve("ranks")&&(E0=i,ve("match").hidden=!zi.canReplay(),ve("ranks").innerHTML=Do(Ie.list).filter(s=>Ie.royale||!s.bot).map((s,o)=>'<div class="line">'+(Ie.royale?o+1+" \xB7 ":"")+s.name+"<span>"+(s.out?"OUT":s.done?wr(s.done):(s.s/1e3).toFixed(2)+" km")+"</span></div>").join(""));return}let r=Ie.list[Si];bn.draw(Ie,r,e,er),Zn.update(r,Ie,e),ki||t0(ve("hud"),bn,Ie,r,ys,er,Xt,Zn.ctx?Zn.gear:void 0,Ke.g?Ke:null),(r.done||r.out)&&Bb(r)}requestAnimationFrame(D0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
