(()=>{var k1=Object.create;var gu=Object.defineProperty;var O1=Object.getOwnPropertyDescriptor;var B1=Object.getOwnPropertyNames;var z1=Object.getPrototypeOf,V1=Object.prototype.hasOwnProperty;var G1=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},bc=(n,e)=>{for(var t in e)gu(n,t,{get:e[t],enumerable:!0})},H1=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of B1(e))!V1.call(n,r)&&r!==t&&gu(n,r,{get:()=>e[r],enumerable:!(i=O1(e,r))||i.enumerable});return n};var gp=(n,e,t)=>(t=n!=null?k1(z1(n)):{},H1(e||!n||!n.__esModule?gu(t,"default",{value:n,enumerable:!0}):t,n));var kd=G1((ZT,Fd)=>{"use strict";var Me={};Me.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};Me.localCName=Me.generateIdentifier();Me.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};Me.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};Me.getDescription=function(n){let e=Me.splitSections(n);return e&&e[0]};Me.getMediaSections=function(n){let e=Me.splitSections(n);return e.shift(),e};Me.matchPrefix=function(n,e){return Me.splitLines(n).filter(t=>t.indexOf(e)===0)};Me.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};Me.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};Me.parseIceOptions=function(n){return n.substring(14).split(" ")};Me.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};Me.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};Me.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};Me.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};Me.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[r,...s]=t[i].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};Me.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(r=>{n.parameters[r]!==void 0?i.push(r+"="+n.parameters[r]):i.push(r)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};Me.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};Me.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};Me.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};Me.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};Me.getMid=function(n){let e=Me.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};Me.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};Me.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:Me.matchPrefix(n+e,"a=fingerprint:").map(Me.parseFingerprint)}};Me.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};Me.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};Me.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?Me.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};Me.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};Me.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};Me.getCryptoParameters=function(n,e){return Me.matchPrefix(n+e,"a=crypto:").map(Me.parseCryptoLine)};Me.getIceParameters=function(n,e){let t=Me.matchPrefix(n+e,"a=ice-ufrag:")[0],i=Me.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};Me.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};Me.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=Me.splitLines(n)[0].split(" ");e.profile=i[2];for(let s=3;s<i.length;s++){let o=i[s],a=Me.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=Me.parseRtpMap(a),l=Me.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=l.length?Me.parseFmtp(l[0]):{},c.rtcpFeedback=Me.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(Me.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}Me.matchPrefix(n,"a=extmap:").forEach(s=>{e.headerExtensions.push(Me.parseExtmap(s))});let r=Me.matchPrefix(n,"a=rtcp-fb:* ").map(Me.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(o=>{s.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||s.rtcpFeedback.push(o)})}),e};Me.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=Me.writeRtpMap(r),t+=Me.writeFmtp(r),t+=Me.writeRtcpFb(r)});let i=0;return e.codecs.forEach(r=>{r.maxptime>i&&(i=r.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=Me.writeExtmap(r)}),t};Me.parseRtpEncodingParameters=function(n){let e=[],t=Me.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=Me.matchPrefix(n,"a=ssrc:").map(h=>Me.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=s.length>0&&s[0].ssrc,a,c=Me.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:r?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=Me.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};Me.parseRtcpParameters=function(n){let e={},t=Me.matchPrefix(n,"a=ssrc:").map(s=>Me.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=Me.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=Me.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};Me.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};Me.parseMsid=function(n){let e,t=Me.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=Me.matchPrefix(n,"a=ssrc:").map(r=>Me.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};Me.parseSctpDescription=function(n){let e=Me.parseMLine(n),t=Me.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let r=Me.matchPrefix(n,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let s=Me.matchPrefix(n,"a=sctpmap:");if(s.length>0){let o=s[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};Me.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};Me.generateSessionId=function(){return Math.random().toString().substr(2,22)};Me.writeSessionBoilerplate=function(n,e,t){let i,r=e!==void 0?e:2;return n?i=n:i=Me.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};Me.getDirection=function(n,e){let t=Me.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?Me.getDirection(e):"sendrecv"};Me.getKind=function(n){return Me.splitLines(n)[0].split(" ")[0].substring(2)};Me.isRejected=function(n){return n.split(" ",2)[1]==="0"};Me.parseMLine=function(n){let t=Me.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};Me.parseOLine=function(n){let t=Me.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};Me.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=Me.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Fd=="object"&&(Fd.exports=Me)});var $s=["Originals","Dune Beetles","Apex","Raid"],xp=[["Riveted steel  \xB7  Twin recovery hooks","Slotted guards  \xB7  Cyan plate","Chrome armor  \xB7  Quad lamps","Twin stripes  \xB7  Alloy sliders","Rear spoiler  \xB7  Steel skid plate"],["Mirror chrome  \xB7  Blue coils","Obsidian  \xB7  Red coils","Brushed silver  \xB7  Gold coils","Copper  \xB7  Black trim","Midnight blue  \xB7  Ivory graphics"],["Champagne bronze  \xB7  Gold coils","Black carbon  \xB7  Blue coils","Polished chrome  \xB7  Red coils","Scarlet  \xB7  Gold coils","Pearl white  \xB7  Ultraviolet coils"],["Gunmetal  \xB7  Roof cargo and spare","Emerald  \xB7  Electric rally prototype","White and blue  \xB7  No. 09","Crimson  \xB7  Lightweight sprint coupe","Ice white  \xB7  Electric rally prototype"]],Zs=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]],xu=n=>Number.isInteger(n)&&n>=0&&n<$s.length?n:0,vu=(n,e)=>n*5+e,W1=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function vp(n){return[n,...W1.map(([e,t,i,r,s])=>n.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+i,acc:o.acc+r,grip:o.grip+s})))]}var mi=[16735235,40959,16759809,16716581,13511935,63642],oa=["Blaze orange","Electric blue","Rally gold","Signal red","Ultraviolet","Turbo mint"];var Cn=[{name:"Stock",meters:0,absorb:0,loss:0,grip:0},{name:"Sport",meters:3e3,absorb:.25,loss:.1,grip:.04},{name:"Long travel",meters:12e3,absorb:.5,loss:.2,grip:.08}];function ns(n){return n>=Cn[2].meters?2:n>=Cn[1].meters?1:0}function yp(n,e=n){let t="dr-suspension-v1-"+n,i;try{i=JSON.parse(localStorage.getItem(t))}catch{}let r=Number.isSafeInteger(i?.meters)&&i.meters>=0?i.meters:0,s=Number.isInteger(i?.fitted)&&i.fitted>=0&&i.fitted<=ns(r)?i.fitted:ns(r),o=Number.isInteger(i?.paint)&&mi[i.paint]?i.paint:e;function a(){try{localStorage.setItem(t,JSON.stringify({meters:r,fitted:s,paint:o}))}catch{}}return{get meters(){return r},get fitted(){return s},get unlocked(){return ns(r)},get paint(){return o},finish(c){Number.isInteger(c)&&mi[c]&&(o=c,a())},fit(c){return!Cn[c]||!Number.isInteger(c)||c>ns(r)?!1:(s=c,a(),!0)},record(c){let l=ns(r);r+=Number.isFinite(c)?Math.max(0,Math.floor(c)):0;let h=ns(r)>l;return h&&(s=ns(r)),a(),h}}}var wr=[["left","Steer left","Move the left stick left"],["right","Steer right","Move the left stick right"],["gas","Accelerate","Squeeze the right trigger"],["brake","Brake","Squeeze the left trigger"],["ramL","Ram left","Tap the left bumper"],["ramR","Ram right","Tap the right bumper"],["nitro","Nitro","Press the bottom face button"],["fire","Fire pulse","Press the left face button"],["hand","Handbrake","Press the right face button"],["cam","Camera","Press the top face button"]],yu=class{constructor(){this.armed=new Set,this.active=new Set,this.passed=new Set}sample(e){for(let[t]of wr){let i=t==="left"?-e.steer:t==="right"?e.steer:e[t];i<=.08?(this.active.delete(t)&&this.passed.add(t),this.armed.add(t)):this.armed.has(t)&&i>=.46&&this.active.add(t)}}},fn=n=>document.getElementById(n),Js=(n,e)=>{fn(n).textContent!==e&&(fn(n).textContent=e)};function X1(){let n=[["brake","ramL",53,"L"],["gas","ramR",277,"R"]].map(([t,i,r,s])=>'<g transform="translate('+r+' 2)"><rect id="shape-'+t+'" class="keycap" x="8" width="54" height="26" rx="9"/><text x="35" y="18">'+s+'2</text><rect id="shape-'+i+'" class="keycap" y="30" width="70" height="22" rx="8"/><text x="35" y="46">'+s+"1</text></g>").join(""),e=[["cam",315,80],["fire",284,111],["hand",346,111],["nitro",315,142]].map(([t,i,r])=>'<circle class="keycap" id="shape-'+t+'" cx="'+i+'" cy="'+r+'" r="15"/>').join("");return'<svg id="padArt" aria-hidden="true" viewBox="0 0 400 270"><defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#526473"/><stop offset=".46" stop-color="#2d404d"/><stop offset="1" stop-color="#12232f"/></linearGradient></defs>'+n+'<path d="M96 56H304Q360 47 375 113L394 221Q398 256 366 260Q345 264 333 242L296 188H104L67 242Q55 264 34 260Q2 256 6 221L25 113Q40 47 96 56Z" fill="url(#steel)" stroke="#71899a" stroke-width="2"/><circle cx="85" cy="111" r="48" fill="#0f1d27"/><path fill="#425662" stroke="#8398a6" d="M73 75H97V99H121V123H97V147H73V123H49V99H73Z"/><circle cx="315" cy="111" r="49" fill="#0f1d27"/>'+e+'<rect class="keycap" id="shape-reset" x="157" y="111" width="32" height="12" rx="6"/><rect class="keycap" id="shape-pause" x="211" y="111" width="32" height="12" rx="6"/><text x="173" y="102" style="font-size:10px">SELECT</text><text x="227" y="102" style="font-size:10px">START</text><circle cx="141" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><circle cx="259" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><path id="shape-left" d="m99 175-10 9 10 9z"/><path id="shape-right" d="m183 175 10 9-10 9z"/><circle class="keycap" id="steerStick" cx="141" cy="184" r="24"/><circle class="keycap" cx="259" cy="184" r="24"/></svg>'}function _p({pad:n,show:e,close:t,play:i,remap:r}){let s,o,a,c=!1,l=()=>{s=new yu,o="",a="",c=!1};function h(){l(),e('<section id="padCheck"><h3><em></em>Controller check</h3><div class="device"><i></i><span id="deviceName">Looking for input</span><select aria-label="Controller" id="devices" hidden></select></div><div class="padColumns"><div>'+X1()+'<div class="pcMeters">'+[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([d,x])=>"<div>"+x+' <b id="pcVal-'+d+'"></b><div class="gauge"><i id="pcBar-'+d+'"></i></div></div>').join("")+'</div><p id="lastInput"></p></div><div id="checklist">'+wr.map(([d,x])=>'<div id="step-'+d+'"><i></i><span>'+x+'</span><b id="binding-'+d+'"></b></div>').join("")+'</div></div><div id="pcCue" role="status"><strong id="pcCount"></strong><span id="nextMove"></span></div><div id="pcButtons"><button id="pcReset">Retest</button><button id="pcEdit">Remap</button><button id="pcGarage">Garage</button><button id="pcGo" class="primary">Battle Royale</button></div></section>'),fn("devices").onchange=d=>{n.select(Number(d.target.value)),l()},fn("pcReset").onclick=l,fn("pcEdit").onclick=()=>r(h),fn("pcGarage").onclick=t,fn("pcGo").onclick=i,fn("pop").scrollTop=0,u()}function u(){let d=n.g,x=n.state,v=d?d.index+" "+d.id:"";o!==v&&(l(),o=v);let g=fn("devices"),p=n.devices||[],M=JSON.stringify(p.map(E=>[E.index,E.id]));if(g.dataset.list!==M){g.dataset.list=M,g.replaceChildren(),g.hidden=p.length<2;for(let E of p){let R=document.createElement("option");R.value=E.index,R.textContent="Pad "+(E.index+1),R.selected=E.index===d?.index,g.append(R)}}fn("padCheck").classList.toggle("linked",!!d),Js("deviceName",d?d.id+"  \xB7  "+(d.mapping==="standard"?"Standard":"Check layout"):n.unsupported?"Controller access unavailable":"Waiting for controller"),d&&!document.hidden&&s.sample(x);let S=wr.find(([E])=>!s.passed.has(E)),m=s.passed.size,b=wr.find(([E])=>s.active.has(E)&&!s.passed.has(E));for(let[E]of wr){let R=fn("step-"+E),w=fn("shape-"+E),y=(x[E]||0)>.12;R.classList.toggle("done",s.passed.has(E)),R.classList.toggle("prompt",!!d&&S?.[0]===E),w.classList.toggle("moving",y),w.classList.toggle("target",!!d&&S?.[0]===E),Js("binding-"+E,n.name(E))}for(let E of["reset","pause"])fn("shape-"+E).classList.toggle("moving",(x[E]||0)>.5);fn("steerStick").setAttribute("cx",141+(x.steer||0)*13);for(let E of["steer","gas","brake"]){let R=x[E]||0,w=fn("pcBar-"+E);Js("pcVal-"+E,Math.round(R*100)+"%"),w.style.width=Math.abs(R)*(E==="steer"?50:100)+"%",E==="steer"&&(w.style.left=50+Math.min(R,0)*50+"%")}let _=wr.filter(([E])=>(x[E]||0)>.12).map(([,E])=>E);if(d){let E=Array.from(d.buttons).findIndex(R=>R.pressed||R.value>.25);if(E>=0)a="Button "+E;else if(!_.length){let R=Array.from(d.axes).findIndex(w=>Math.abs(w)>.6);R>=0&&(a="Axis "+R)}}Js("lastInput",d?_.length?_.join("  \xB7  "):a?"Last input  \xB7  "+a:"Inputs centered":"Keep this tab in front."),c=!!d&&!S,fn("pcCue").classList.toggle("complete",c),Js("pcCount",m+" / "+wr.length),Js("nextMove",d?c?"Controls verified. Press Start to race.":b?"Release the control to confirm.":s.armed.has(S[0])?n.custom[S[0]]!=null?"Use "+n.name(S[0])+" for "+S[1].toLowerCase()+".":S[2]+".":"Release the controls and center the stick.":n.unsupported?"Open the game directly in a desktop browser.":"Click here and tap a button on your Pro 2.")}function f(){return fn("padCheck")?(u(),!document.hidden&&n.g&&(c&&n.edges.menu?i():n.edges.reset&&!wr.some(([d])=>n.edges[d])&&t()),!0):!1}return{open:h,tick:f}}var Er=[["gas","Accelerate","W",7,"R2"],["brake","Brake","S",6,"L2"],["left","Steer left","A","a0-","Stick \u2190"],["right","Steer right","D","a0+","Stick \u2192"],["nitro","Nitro","Shift",0,"Bottom"],["hand","Handbrake","F",1,"Right"],["fire","Fire pulse","Space",2,"Left"],["ramL","Ram left","Q",4,"L1"],["ramR","Ram right","E",5,"R1"],["cam","Camera","C",3,"Top"],["reset","Recover / replay","R",8,"Select"],["pause","Pause / exit test","Esc",9,"Start"],["song","Next track","B",15,"D-pad \u2192"],["mute","Mute","M",14,"D-pad \u2190"],["hud","Toggle HUD","H",12,"D-pad \u2191"],["slow","Slow sand test","T",13,"D-pad \u2193"]],rs=n=>Math.min(1,Math.max(0,n||0)),is=(n,e)=>Number(n.axes[e])||0,ai=(n,e)=>rs(n.buttons[e]?.value??Number(n.buttons[e]?.pressed)),bp=n=>"dr-pad-3-"+n;function q1(n,e){return typeof e=="number"?ai(n,e):rs(typeof e=="string"?is(n,0)*(e==="a0-"?-1:1):(is(n,e.axis)-e.start)*e.sign/e.span)}var Sc=class{constructor(){this.g=null,this.custom={},this.dead=.12,this.gain=1,this.clear()}clear(){this.mask=0,this.analog=null,this.edges={},this.state={},this.lastButtons={},this.pending=null}save(){try{localStorage.setItem(bp(this.g.id),JSON.stringify({custom:this.custom,dead:this.dead,gain:this.gain}))}catch{}}defaults(){this.custom={},this.dead=.12,this.gain=1,this.save(),this.clear()}load(){this.custom={},this.dead=.12,this.gain=1;try{let e=JSON.parse(localStorage.getItem(bp(this.g.id)));e&&typeof e.custom=="object"&&e.custom&&(this.custom=e.custom,this.dead=rs(e.dead),this.gain=e.gain||1)}catch{}}name(e){let t=this.custom[e];return t==null?Er.find(i=>i[0]===e)?.[4]||"":typeof t=="string"?t==="a0-"?"Stick \u2190":"Stick \u2192":typeof t=="number"?"Btn "+t:"Axis "+t.axis+(t.sign<0?"\u2212":"+")}bind(e){this.g&&(this.pending={key:e,axes:Array.from(this.g.axes),buttons:Array.from(this.g.buttons,(t,i)=>ai(this.g,i))})}learn(){let e=this.pending,t=this.g,i;for(let r=0;r<t.buttons.length;r++)if(ai(t,r)>.55&&e.buttons[r]<.2){i=r;break}if(i==null)for(let r=0;r<t.axes.length;r++){let s=is(t,r),o=e.axes[r]||0,a=Math.sign(s-o);if(Math.abs(s-o)>.6){i={axis:r,start:o,sign:a,span:Math.max(.65,1-a*o)};break}}if(i!=null){let r=Er.find(([s,,,o])=>s!==e.key&&JSON.stringify(this.custom[s]??o)===JSON.stringify(i));r&&(this.custom[r[0]]=this.custom[e.key]??Er.find(s=>s[0]===e.key)[3]),this.custom[e.key]=i,this.pending=null,this.save(),this.suppress=!0}}select(e){let t=this.devices?.find(i=>i.index===e);t&&(this.preferred=t.id,this.slot=e)}poll(e){if(this.edges={},this.connected=this.lost=!1,e===void 0)try{e=globalThis.navigator?.getGamepads?.()}catch{e=null}this.unsupported=!e;let t=Array.from(e||[]).filter(h=>h&&h.connected!==!1);this.devices=t;let i=this.g,r=t.find(h=>h.id===this.preferred&&h.index===this.slot)||t.find(h=>h.id===this.preferred)||t.find(h=>/8bitdo|pro 2/i.test(h.id))||t.find(h=>h.index===i?.index&&h.id===i?.id)||t[0];if(!r){this.lost=!!i,this.g=null,i&&this.clear();return}this.g=r,(!i||r.index!==i.index||r.id!==i.id)&&(this.clear(),this.load(),this.connected=!0,this.suppress=!0),this.pending&&this.learn();let s={},o=this.lastButtons;for(let[h,,,u]of Er)s[h]=q1(r,this.custom[h]??u);let a=s.right-s.left,c=rs((Math.abs(a)-this.dead)/(1-this.dead));s.steer=Math.sign(a)*rs((c*.63+c*c*.37)*this.gain);for(let h of["gas","brake"])s[h]=rs((s[h]-.04)/.96);this.state=s;let l={...s,ok:ai(r,0),back:ai(r,1),menu:ai(r,9),tabLeft:ai(r,14),tabRight:ai(r,15),prev:+(ai(r,14)>.5||is(r,0)<-.65),next:+(ai(r,15)>.5||is(r,0)>.65),up:+(ai(r,12)>.5||is(r,1)<-.65),down:+(ai(r,13)>.5||is(r,1)>.65)};if(!this.pending&&!this.suppress)for(let h in l)l[h]>.5&&!(o[h]>.5)&&(this.edges[h]=!0);this.suppress=!1,this.lastButtons=l,this.mask=(s.gas?1:0)|(s.brake?2:0)|(s.hand>.5?4:0)|(s.nitro>.5?8:0)|(s.ramL>.5?16:0)|(s.ramR>.5?32:0)|(s.fire>.5?64:0)|(s.steer<0?128:s.steer>0?256:0)|(this.edges.reset?512:0),this.analog={gas:s.gas,brake:s.brake,steer:s.steer}}combine(e){if(!this.g||this.pending)return[e,null];let t=this.analog;return[e|this.mask,{gas:e&1?1:t.gas,brake:e&2?1:t.brake,steer:e&384?+!!(e&256)-+!!(e&128):t.steer}]}};var xi=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],ar=vp(xi),Ut=12e3,_u=["Red Basin","Knife Ridge","Salt Flats","The Narrows","Star Dunes","Sunset Run"],{sin:St,cos:ss,abs:Tt,atan:Ks,exp:jb,max:Fi,min:Ar}=Math,Pe=(n,e,t)=>Fi(e,Ar(n,t)),bu=n=>Pe(Math.floor(n/2e3),0,5);function gi(n){return n=Pe(n,0,1),n*n*(3-2*n)}var vi=n=>gi(Ar((n-3920)/260,(6110-n)/260)),At=n=>9.64+.55*St(n/131)+.32*St(n/64)+vi(n)*1.2-.79*gi(Ar((n-6e3)/250,(8050-n)/240)),as=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],Mc=new Float32Array(Ut+1);function Sp(n){if(!n||n===as.length-1)return 0;let[e,t]=as[n],[i,r]=as[n-1],[s,o]=as[n+1],a=(t-r)/(e-i),c=(o-t)/(s-e);return a*c<=0?0:2*a*c/(a+c)}for(let n=1;n<as.length;n++){let[e,t]=as[n-1],[i,r]=as[n],s=i-e,o=Sp(n-1)*s,a=Sp(n)*s;for(let c=e;c<=i;c++){let l=(c-e)/s;Mc[c]=t+(r-t)*gi(l)+l*(1-l)*(o*(1-l)-a*l)}}function ht(n){if(n<=0||n>=Ut)return 0;let e=Math.floor(n);return Mc[e]+(n-e)*(Mc[e+1]-Mc[e])}var kn=n=>(ht(n+2)-ht(n-2))*.25,ci=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],js=["tires","wreck","barrel","nitro","repair","shield","fury"],nn=[];function os(n,e,t){nn.push({s:n,x:ht(n)+e,kind:t})}os(65,-2.65,"nitro");os(65,2.65,"shield");for(let n=0;n<ci.length;n++){let[e]=ci[n],t=n%2?1:-1,i=ci[n+1]?.[0]??Ut,r=i-e,s=n===0?-2.65:n%4===2?0:t*2.45;if(os(e+25,s,js[n%3]),n%4===2&&os(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(n%3===0?3.1:1.8);os(o,-a,js[(n+1)%3]),os(o,a,js[3+[2,3,1,0,1,3][n%6]])}n+1<ci.length&&r>270&&os(i-76,-t*(n%4===1?.25:2.8),js[3+[0,2,1,3,2,0][n%6]])}nn.sort((n,e)=>n.s-e.s).forEach((n,e)=>{n.id=e});var Tc=new Float32Array(Ut+1);for(let[n,e,t]of ci)for(let i=-t;i<=t;i++)Tc[n+i]=e*.5*(1+ss(i*Math.PI/t));function Y1(n){let e=Math.floor(n);return(n>0&&n<Ut?Tc[e]+(n-e)*(Tc[e+1]-Tc[e]):0)+(1-vi(n))*(3.5*St(n*.011)+1.3*St(n*.023)+.28*St(n*.047))+.19*St(n*.031)}function Ce(n,e){let t=n-ht(e),i=Tt(t);if(i>=240)return 0;let r=1-vi(e),s=0;if(i<84){s=Y1(e)+r*(t*.019*St(e*.026)+.067*St(e*.095+n*.22)+.028*ss(e*.159-n*.16));let x=gi((i-At(e)+1.1)/51);if(x&&(s+=x*(13+8*St(e/48+n/26)+3*St(n/11+e/17)+6*ss(e/77-n/25))*(.4+.6*r)),i<=20)return s}let o=.019*n+.012*e+.44*St(.024*e-.013*n)+.15*St(.038*n+.017*e)-1.22,a=.021*n-.028*e+.29*ss(e*.052+n*.017),c=.058*n-.019*e+.81*St(.018*n+.027*e),l=St(o+.24*ss(2*o)+.065*St(c)),h=1.17-1.155*Math.sqrt(l*l+.025),u=St(c*.73+St(o)*1.23),f=1.1-1.09*Math.sqrt(u*u+.018),d=1.7+(.09+.91*r)*(h*(16.8+6.5*ss(a))+5.2*St(a*.73)+2.3*St(.041*n+.023*e)+f*(2.3+2.8*h));return i<84?s+gi((i-20)/64)*(d-s):d*(1-gi((i-120)/120))}var $1=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function Z1(n,e={},t=!1){let i=t?48:Math.floor(n/2)*7,r=t?0:n%2?2.65:-2.65;return{i:n,name:e.name||$1[n],model:e.model??n%5,bot:!e.name,x:r,s:i,y:Ce(r,i),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Qs(n=[],e=!1){let t=e?1:Pe(n.length,2,10),i=Array.from({length:t},(r,s)=>Z1(s,n[s],e));return t===2&&i[1].bot&&i[0].model===1&&(i[1].model=0),{t:e?0:-3.2,test:e,list:i}}var Mp=1e3;function wc(n=0,e=[],t){typeof e=="number"&&(t=e,e=[]),t??=Math.floor(Math.random()*4294967296);let i=e.length?e.slice(0,10):[{name:"You",model:n}],r=Qs(Array.from({length:10},(h,u)=>i[u]||{}));Object.assign(r,{royale:!0,seed:t>>>0,nextCut:Mp,lastCut:null});let s=r.seed;function o(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let a=[4,5,6,7,2,3,0,1,8,9],c=r.list.map(h=>h.model);for(let h=9;h>i.length;h--){let u=i.length+Math.floor(o()*(h-i.length+1)),f=c[h];c[h]=c[u],c[u]=f}let l={alive:10};for(let h of r.list){let u=a[h.i];h.s=Math.floor(u/2)*9,h.y=Ce(h.x,h.s),h.lives=1,h.shield=5,h.field=l,h.model=c[h.i],h.line=(u%2?1:-1)*(1.6+o()*3.8),h.pace=43+o()*11,h.phase=o()*Math.PI*2}return r}function Tp(n,e){n.out=Fi(.001,e),n.hp=n.lives=n.v=n.vx=n.vy=n.boost=n.fury=n.nitro=n.shield=0,n.field.alive--}function J1(n){let e=null,t=null;for(let i of n.list)i.out||((!e||i.s>e.s)&&(e=i),(!t||i.s<=t.s)&&(t=i));e!==t&&e.s>=n.nextCut&&(n.lastCut={name:t.name,i:t.i,t:n.t,s:n.nextCut},t.cut=!0,Tp(t,n.t),n.nextCut+=Mp)}function Su(n,e){n.event=e,n.flash=1.3}function aa(n,e,t,i,r=0){if(e.field?.alive===1||e.shield>0||e.reboot>0||e.done||e.out)return;let s=1/Math.sqrt(xi[e.model].mass);e.hp=Fi(0,e.hp-Math.round(t*s)),e.hit=.46,e.shield=e.field?1.8:.96,r&&Su(e,r),r!==8&&r!==9&&(e.vx+=i*7*s,e.v*=1-(n?.105:.22)*s),e.hp||(n&&n.kos++,e.lives--,e.v*=.38,e.shield=6,e.nitro=0,e.fury=0,e.boost=0,e.lives?e.reboot=2.25:e.field?Tp(e,e.raceTime):(e.out=Fi(.001,e.raceTime),e.v=e.vx=e.vy=0))}function K1(n){for(;n.cursor<nn.length&&nn[n.cursor].s<=n.s;){let e=nn[n.cursor++],t=js.indexOf(e.kind)+1;if(n.reboot||n.out||Tt(e.x-n.x)>(t<4?2.03:2.1))continue;let i=n.y-Ce(n.x,n.s);t<=3?i<1.12&&aa(null,n,[0,11,18,15][t],n.x>=e.x?.55:-.55,t):i<1.9&&(Su(n,t),t===4&&(n.charge=100,n.nitro=4),t===5&&(n.hp=Ar(100,n.hp+50)),t===6&&(n.shield=8),t===7&&(n.fury=8,n.shot=0,n.ram=0))}}function j1(n,e,t){if(t&48&&n.ram<=0){n.dir=t&16?-1:1,n.ram=n.fury?.72:1.8;for(let i of e)i!==n&&Tt(i.s-n.s)<5.3&&Tt(i.y-n.y)<2&&(i.x-n.x)*n.dir>0&&Tt(i.x-n.x)<6.5&&aa(n,i,n.fury?37:21,n.dir)}if(t&64&&n.shot<=0){let i=70,r=null;for(let s of e){let o=s.s-n.s;o>0&&o<i&&Tt(s.x-n.x-o*Math.tan(n.yaw))<3+o*.19&&!s.done&&!s.out&&!s.reboot&&(i=o,r=s)}n.shot=n.fury?.66:2.35,n.beam=i,n.dx=r?r.x-n.x:i*Math.tan(n.yaw),n.dy=r?r.y-n.y-.7:i*St(n.pitch),r&&aa(n,r,n.fury?23:12,Math.sign(n.dx)*.42)}}function Q1(n,e){let t=Tt(kn(n.s+48)-kn(n.s+8));if(e.royale){let a=e.front-n.s,c=Pe((10-n.field.alive)/8,0,1),l=n.pace+c*3.4+2.7*St(n.phase+e.t*.47)+Pe(a*.101,-8,13)-8*t,h=n.v<l?1:0;if(a>25&&n.charge>(n.boost?1:16)&&t<.32&&n.v<l+5&&(h|=9),e.t>13&&St(n.phase+e.t*.429)>.97-c*.09)for(let u of e.list)n===u||u.out||u.done||u.shield||(Tt(u.s-n.s)<4&&Tt(u.x-n.x)<6?h|=u.x<n.x?16:32:u.s>n.s&&u.s-n.s<39&&Tt(u.x-n.x-(u.s-n.s)*Math.tan(n.yaw))<3&&(h|=64));return h}let i=e.list.find(a=>!a.bot&&!a.out&&!a.done),r=i?i.s-n.s:0,s=55+2.8*St(n.i*29+e.t*.55)+Pe(r*.23,-16,17)-11*t,o=(n.v<s?1:0)|(r>16&&n.charge>(n.boost?1:18)&&t<.29?8:0);if(e.t>8&&St(n.i*6.8+e.t*.73)>.9)for(let a of e.list)n===a||a.out||a.done||(Tt(a.s-n.s)<4&&Tt(a.x-n.x)<6?o|=a.x<n.x?16:32:a.s>n.s&&a.s-n.s<34&&Tt(a.x-n.x-(a.s-n.s)*Math.tan(n.yaw))<2.8&&(o|=64));return o}function eg(n,e){let t=Pe(n.v*1.6,46,102);for(let i=n.cursor;i<nn.length;i++){let r=nn[i],s=r.s-n.s;if(r.s===65&&r.x<0)continue;if(s>t)break;let o=r.x-ht(r.s),a=o;if(js.indexOf(r.kind)<3){if(n.shield>s/Fi(1,n.v)||Tt(e-o)>2.3||n.v>43&&ci.some(c=>r.s===c[0]+25))continue;a=o<0?2.8:-2.8}else{if(r.kind==="repair"&&n.hp>86)continue;if(n.field&&Tt(e-o)>3.8&&r.kind!=="repair")continue}return e+(a-e)*gi((t-s)/(t*.6))}return e}function tg(n,e){n.x=ht(e),n.v*=.47,n.y=Ce(n.x,e),n.vy=0,n.yaw=Ks(kn(e)),n.vx=St(n.yaw)*n.v,n.steer=0,n.reset=3,n.air=0,n.pitch=n.roll=n.land=0}function Ec(n,e,t,i=[]){if(n.t+=t,n.t<0)return;let r=n.list;if(n.royale){n.front=0;for(let s of r)!s.bot&&!s.out&&(n.front=Fi(n.front,s.s));if(!n.front)for(let s of r)s.out||(n.front=Fi(n.front,s.s))}for(let s of r)s.raceTime=n.t;for(let s of r){if(s.done||s.out)continue;let o=n.test?1:s.bot?Q1(s,n):e[s.i]||0,a=(ar[n.series]||xi)[s.model],c=s.s,l=Cn[s.suspension]||Cn[0];for(let ce of["hit","land","ram","shot","shield","reset","fury","nitro","flash"])s[ce]=Fi(0,s[ce]-t);s.reboot>0&&(o=0,s.reboot=Fi(0,s.reboot-t),s.reboot||(s.hp=100)),o&512&&!s.reset&&tg(s,c);let h=s.x-ht(c),u=At(c),f=Tt(h)-u,d=gi((f+.8)/6),x=.22*d+.53*gi((f-4)/22),v=!n.test&&!s.bot&&!s.reboot?i[s.i]:null,g=v?Pe(v.gas||0,0,1):+!!(o&1),p=v?Pe(v.brake||0,0,1):+!!(o&2),M=o&4,S=s.nitro>0||o&8&&s.charge>.35&&g>0;s.boost=S?1:0;let m=(n.royale?n.front:r[0].s)-c,b=s.bot?5+(n.royale?12:24)*gi((m-18)/58):5;s.charge=Pe(s.charge+t*(s.nitro>0?0:S?-29:o&8?0:b),0,100),o&112&&j1(s,r,o);let _=Ce(s.x,c),E=s.y-_<.045&&s.air<.065,R=a.grip*(M?.46:1)*(E?1:.075)*(1-(.27-l.grip)*d),w=v?Pe(v.steer||0,-1,1):+!!(o&256)-+!!(o&128),y=Pe(s.v/10,0,1)*(1.22-.0065*s.v)*(M?1.42:1)*(1-.22*d);if(s.bot||n.test){let ce=Pe(s.v*.74,12,50),fe=n.test?0:n.royale?s.line+St(c/44+s.phase)*.64:(2.8*(s.i%2?1:-1)+St(s.s/44+s.i)*.47)*(1-.87*gi((Tt(r[0].s-c)-8)/20)),xe=Ks((ht(c+ce)+(n.test?0:eg(s,fe))-s.x)/ce);w=Pe((xe-s.yaw)*5,-1,1)}s.steer+=(w-s.steer)*t*(w?9:13),s.yaw=Pe(s.yaw+s.steer*t*y*(E?1:.38),-.94,.94);let C=St(s.yaw),I=ss(s.yaw),A=Pe((Ce(s.x+C,c+I)-Ce(s.x-C,c-I))*.5,-.88,.88),D=g*a.acc+(S?15+4*(1-Pe(s.v/45,0,1)):0)-p*29-(M?8:0)-A*9.81;s.v=Pe(s.v+t*((E?D:0)-a.acc*(s.v/a.top)**2-(g?0:1.6)-(E?x*s.v*(1-l.loss):0)-Tt(s.steer)*s.v*.05),0,78),s.vx+=(s.v*C-s.vx)*Ar(1,t*R);let B=s.v*I;s.x+=t*s.vx,s.s+=t*B;let z=Ce(s.x,s.s);if(s.vy-=t*9.81,s.y+=s.vy*t,s.y<=z){if(s.air>.14){let ce=Tt(s.vy-(z-_)/t);s.land=Pe(ce*.052,.08,.56),!n.test&&ce>11.8&&aa(null,s,Ar(12,4+(ce-11.8)*1.8)*(1-l.absorb),0,8),!n.test&&s.air>=.48&&s.v>18&&ce<=11.8&&s.charge<99&&Tt(s.x-ht(s.s))<At(s.s)&&Tt(s.yaw-Ks(kn(s.s)))<.31&&!s.hit&&(s.charge=Ar(100,s.charge+12),Su(s,10))}s.vy=(z-_)/t,s.y=z,s.air=0}else s.air+=t;let te=Ks((Ce(s.x+1.5*C,s.s+1.5*I)-Ce(s.x-1.5*C,s.s-1.5*I))/3),J=Ks((Ce(s.x+I,s.s-C)-Ce(s.x-I,s.s+C))*.5);s.pitch+=((s.air>.065?Ks(s.vy/Fi(B,1))*.85:te)-s.pitch)*t*10,s.roll+=(J+s.steer*.095-s.roll)*t*8,n.test||K1(s),!s.out&&s.s>=Ut&&(s.done=n.t,s.s=Ut,s.v=0)}for(let s of r)for(let o of r)if(s.i<o.i&&!s.done&&!s.out&&!o.done&&!o.out&&Tt(s.s-o.s)<4&&Tt(s.x-o.x)<2.42&&Tt(s.y-o.y)<1.65){let a=o.x-s.x,c=o.s-s.s,l=Math.sign(a)||1,h=Tt(c)<2.92?(s.vx-o.vx)*l:(s.v-o.v)*Math.sign(c);if(h>12)for(let u of[s,o])aa(null,u,Ar(10,h*.35),0,9);if(n.royale&&(s.out||o.out))continue;if(Tt(c)<2.92){let u=(2.42-Tt(a))*.52*l;s.x-=u,o.x+=u,(o.vx-s.vx)*l<0&&(s.vx-=l*2,o.vx+=l*2)}else{let u=c>0?o:s,f=c>0?s:o;if(f.v>u.v){let d=(f.v-u.v)*.58;f.v-=d,u.v+=d*.8}f.s-=t*2,f.vx+=(f.x>u.x?1:-1)*t*18}}if(n.royale&&J1(n),!n.test&&r.length>1){let s=null,o=0;for(let a of r)a.out||(s=a,o++);o===1&&!s.done&&(s.done=n.t,s.v=0)}}var ca=n=>n.slice().sort((e,t)=>e.out||t.out?e.out&&t.out?t.out-e.out:e.out?1:-1:e.done||t.done?e.done&&t.done?e.done-t.done:e.done?-1:1:t.s-e.s);var Tu=Ut/1e3,Mu=new Map;function wp(n){let e="dr-solo-km-v1-"+n;if(Mu.has(e))return Mu.get(e);let t;try{t=JSON.parse(localStorage.getItem(e))}catch{}let i=Array.from({length:Tu},(s,o)=>Number.isFinite(t?.[o])&&t[o]>0?t[o]:null),r={key:e,best:i};return Mu.set(e,r),r}var wu=n=>wp(n).best[Tu-1];function Ep(n){let{key:e,best:t}=wp(n),i=0,r=null,s=0;return{get improved(){return s},get latest(){return r},update(o,a){for(;i<Tu&&o>=(i+1)*1e3&&a>0;){let c=t[i],l=!c||a<c;if(l){c&&s++,t[i]=a;try{localStorage.setItem(e,JSON.stringify(t))}catch{}}r={km:++i,at:a,delta:c?a-c:null,record:l}}}}}var tm=0,hf=1,nm=2;var Oa=1,im=2,Hi=3,Mi=0,pn=1,Bt=2,mr=0,ds=1,Vr=2,uf=3,ff=4,rm=5,Fr=100,sm=101,om=102,am=103,cm=104,lm=200,hm=201,um=202,fm=203,Qc=204,el=205,dm=206,pm=207,mm=208,gm=209,xm=210,vm=211,ym=212,_m=213,bm=214,Il=0,Dl=1,Ll=2,ps=3,Ul=4,Nl=5,Fl=6,kl=7,Ol=0,Sm=1,Mm=2,gr=0,Tm=1,wm=2,Em=3,Am=4,Cm=5,Rm=6,Pm=7;var df=300,Ms=301,Ts=302,Eo=303,Bl=304,Ba=306,Ti=1e3,Nr=1001,Oi=1002,Bn=1003,Im=1004;var za=1005;var sn=1006,zl=1007;var Rn=1008;var Ci=1009,pf=1010,mf=1011,Ao=1012,Vl=1013,Wi=1014,Ri=1015,Co=1016,Gl=1017,Hl=1018,Ro=1020,gf=35902,xf=35899,vf=1021,yf=1022,Pn=1023,go=1026,Po=1027,Wl=1028,Xl=1029,_f=1030,ql=1031;var Yl=1033,Va=33776,Ga=33777,Ha=33778,Wa=33779,$l=35840,Zl=35841,Jl=35842,Kl=35843,jl=36196,Ql=37492,eh=37496,th=37808,nh=37809,ih=37810,rh=37811,sh=37812,oh=37813,ah=37814,ch=37815,lh=37816,hh=37817,uh=37818,fh=37819,dh=37820,ph=37821,mh=36492,gh=36494,xh=36495,vh=36283,yh=36284,_h=36285,bh=36286;var ya=2300,tl=2301,Kc=2302,ef=2400,tf=2401,nf=2402;var Dm=3200,Lm=3201;var Sh=0,Um=1,Pi="",Ct="srgb",ms="srgb-linear",_a="linear",yt="srgb";var fs=7680;var rf=519,Nm=512,Fm=513,km=514,bf=515,Om=516,Bm=517,zm=518,Vm=519,sf=35044,Hn=35048;var Sf="300 es",Si=2e3,ba=2001;var pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eu=Math.PI/180,nl=180/Math.PI;function Xa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function ng(n,e){return(n%e+e)%e}function Au(n,e,t){return(1-t)*n+t*e}function la(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function On(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],x=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==x){let g=1-a,p=c*f+l*d+h*x+u*v,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let b=Math.sqrt(S),_=Math.atan2(b,p*M);g=Math.sin(g*_)/b,a=Math.sin(a*_)/b}let m=a*M;if(c=c*g+f*m,l=l*g+d*m,h=h*g+x*m,u=u*g+v*m,g===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],x=s[o+3];return e[t]=a*x+h*u+c*d-l*f,e[t+1]=c*x+h*f+l*u-a*d,e[t+2]=l*x+h*d+a*f-c*u,e[t+3]=h*x-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),d=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"YZX":this._x=f*h*u+l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u-f*d*x;break;case"XZY":this._x=f*h*u-l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cu.copy(this).projectOnVector(e),this.sub(Cu)}reflect(e){return this.sub(Cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cu=new q,Ap=new zn,nt=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],x=i[8],v=r[0],g=r[3],p=r[6],M=r[1],S=r[4],m=r[7],b=r[2],_=r[5],E=r[8];return s[0]=o*v+a*M+c*b,s[3]=o*g+a*S+c*_,s[6]=o*p+a*m+c*E,s[1]=l*v+h*M+u*b,s[4]=l*g+h*S+u*_,s[7]=l*p+h*m+u*E,s[2]=f*v+d*M+x*b,s[5]=f*g+d*S+x*_,s[8]=f*p+d*m+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,x=t*u+i*f+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(a*i-r*o)*v,e[3]=f*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ru.makeScale(e,t)),this}rotate(e){return this.premultiply(Ru.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ru=new nt;function Mf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gm(){let n=xo("canvas");return n.style.display="block",n}var Cp={};function vo(n){n in Cp||(Cp[n]=!0,console.warn(n))}function Hm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Rp=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pp=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ig(){let n={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===yt&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(r.r=mo(r.r),r.g=mo(r.g),r.b=mo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pi?_a:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ms]:{primaries:e,whitePoint:i,transfer:_a,toXYZ:Rp,fromXYZ:Pp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Rp,fromXYZ:Pp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),n}var pt=ig();function dr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var eo,il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{eo===void 0&&(eo=xo("canvas")),eo.width=e.width,eo.height=e.height;let r=eo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=dr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(dr(t[i]/255)*255):t[i]=dr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rg=0,yo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Xa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Pu(r[o].image)):s.push(Pu(r[o]))}else s=Pu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Pu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sg=0,Iu=new q,_n=class n extends pr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Nr,r=Nr,s=sn,o=Rn,a=Pn,c=Ci,l=n.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Xa(),this.name="",this.source=new yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Iu).x}get height(){return this.source.getSize(Iu).y}get depth(){return this.source.getSize(Iu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case Nr:e.x=e.x<0?0:1;break;case Oi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case Nr:e.y=e.y<0?0:1;break;case Oi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=df;_n.DEFAULT_ANISOTROPY=1;var Ot=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],x=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,m=(d+1)/2,b=(p+1)/2,_=(h+f)/4,E=(u+v)/4,R=(x+g)/4;return S>m&&S>b?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=_/i,s=E/i):m>b?m<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),i=_/r,s=R/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=E/s,r=R/s),this.set(i,r,s,t),this}let M=Math.sqrt((g-x)*(g-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends pr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new _n(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new yo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends rl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sa=class extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends _n{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(s,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ac.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ac.copy(i.boundingBox)),Ac.applyMatrix4(e.matrixWorld),this.union(Ac)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),Cc.subVectors(this.max,ha),to.subVectors(e.a,ha),no.subVectors(e.b,ha),io.subVectors(e.c,ha),Cr.subVectors(no,to),Rr.subVectors(io,no),cs.subVectors(to,io);let t=[0,-Cr.z,Cr.y,0,-Rr.z,Rr.y,0,-cs.z,cs.y,Cr.z,0,-Cr.x,Rr.z,0,-Rr.x,cs.z,0,-cs.x,-Cr.y,Cr.x,0,-Rr.y,Rr.x,0,-cs.y,cs.x,0];return!Du(t,to,no,io,Cc)||(t=[1,0,0,0,1,0,0,0,1],!Du(t,to,no,io,Cc))?!1:(Rc.crossVectors(Cr,Rr),t=[Rc.x,Rc.y,Rc.z],Du(t,to,no,io,Cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new q,new q,new q,new q,new q,new q,new q,new q],yi=new q,Ac=new Bi,to=new q,no=new q,io=new q,Cr=new q,Rr=new q,cs=new q,ha=new q,Cc=new q,Rc=new q,ls=new q;function Du(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ls.fromArray(n,s);let a=r.x*Math.abs(ls.x)+r.y*Math.abs(ls.y)+r.z*Math.abs(ls.z),c=e.dot(ls),l=t.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var og=new Bi,ua=new q,Lu=new q,zi=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):og.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ua,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(Lu)),this.expandByPoint(ua.copy(e.center).sub(Lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lr=new q,Uu=new q,Pc=new q,Pr=new q,Nu=new q,Ic=new q,Fu=new q,_o=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lr.copy(this.origin).addScaledVector(this.direction,t),lr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Uu.copy(e).add(t).multiplyScalar(.5),Pc.copy(t).sub(e).normalize(),Pr.copy(this.origin).sub(Uu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Pc),a=Pr.dot(this.direction),c=-Pr.dot(Pc),l=Pr.lengthSq(),h=Math.abs(1-o*o),u,f,d,x;if(h>0)if(u=o*c-a,f=o*a-c,x=s*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Uu).addScaledVector(Pc,f),d}intersectSphere(e,t){lr.subVectors(e.center,this.origin);let i=lr.dot(this.direction),r=lr.dot(lr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,lr)!==null}intersectTriangle(e,t,i,r,s){Nu.subVectors(t,e),Ic.subVectors(i,e),Fu.crossVectors(Nu,Ic);let o=this.direction.dot(Fu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pr.subVectors(this.origin,e);let c=a*this.direction.dot(Ic.crossVectors(Pr,Ic));if(c<0)return null;let l=a*this.direction.dot(Nu.cross(Pr));if(l<0||c+l>o)return null;let h=-a*Pr.dot(Fu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class n{constructor(e,t,i,r,s,o,a,c,l,h,u,f,d,x,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,f,d,x,v,g)}set(e,t,i,r,s,o,a,c,l,h,u,f,d,x,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=x,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ro.setFromMatrixColumn(e,0).length(),s=1/ro.setFromMatrixColumn(e,1).length(),o=1/ro.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,x=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+x*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=x+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,x=l*h,v=l*u;t[0]=f+v*a,t[4]=x*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,x=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,x=a*h,v=a*u;t[0]=c*h,t[4]=x*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=x*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+x,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-x,t[2]=x*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ag,e,cg)}lookAt(e,t,i){let r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ir.crossVectors(i,Kn),Ir.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ir.crossVectors(i,Kn)),Ir.normalize(),Dc.crossVectors(Kn,Ir),r[0]=Ir.x,r[4]=Dc.x,r[8]=Kn.x,r[1]=Ir.y,r[5]=Dc.y,r[9]=Kn.y,r[2]=Ir.z,r[6]=Dc.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],x=i[2],v=i[6],g=i[10],p=i[14],M=i[3],S=i[7],m=i[11],b=i[15],_=r[0],E=r[4],R=r[8],w=r[12],y=r[1],C=r[5],I=r[9],A=r[13],D=r[2],B=r[6],z=r[10],te=r[14],J=r[3],ce=r[7],fe=r[11],xe=r[15];return s[0]=o*_+a*y+c*D+l*J,s[4]=o*E+a*C+c*B+l*ce,s[8]=o*R+a*I+c*z+l*fe,s[12]=o*w+a*A+c*te+l*xe,s[1]=h*_+u*y+f*D+d*J,s[5]=h*E+u*C+f*B+d*ce,s[9]=h*R+u*I+f*z+d*fe,s[13]=h*w+u*A+f*te+d*xe,s[2]=x*_+v*y+g*D+p*J,s[6]=x*E+v*C+g*B+p*ce,s[10]=x*R+v*I+g*z+p*fe,s[14]=x*w+v*A+g*te+p*xe,s[3]=M*_+S*y+m*D+b*J,s[7]=M*E+S*C+m*B+b*ce,s[11]=M*R+S*I+m*z+b*fe,s[15]=M*w+S*A+m*te+b*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],x=e[3],v=e[7],g=e[11],p=e[15];return x*(+s*c*u-r*l*u-s*a*f+i*l*f+r*a*d-i*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+g*(+t*l*u-t*a*d-s*o*u+i*o*d+s*a*h-i*l*h)+p*(-r*a*h-t*c*u+t*a*f+r*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],x=e[12],v=e[13],g=e[14],p=e[15],M=u*g*l-v*f*l+v*c*d-a*g*d-u*c*p+a*f*p,S=x*f*l-h*g*l-x*c*d+o*g*d+h*c*p-o*f*p,m=h*v*l-x*u*l+x*a*d-o*v*d-h*a*p+o*u*p,b=x*u*c-h*v*c-x*a*f+o*v*f+h*a*g-o*u*g,_=t*M+i*S+r*m+s*b;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return e[0]=M*E,e[1]=(v*f*s-u*g*s-v*r*d+i*g*d+u*r*p-i*f*p)*E,e[2]=(a*g*s-v*c*s+v*r*l-i*g*l-a*r*p+i*c*p)*E,e[3]=(u*c*s-a*f*s-u*r*l+i*f*l+a*r*d-i*c*d)*E,e[4]=S*E,e[5]=(h*g*s-x*f*s+x*r*d-t*g*d-h*r*p+t*f*p)*E,e[6]=(x*c*s-o*g*s-x*r*l+t*g*l+o*r*p-t*c*p)*E,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*E,e[8]=m*E,e[9]=(x*u*s-h*v*s-x*i*d+t*v*d+h*i*p-t*u*p)*E,e[10]=(o*v*s-x*a*s+x*i*l-t*v*l-o*i*p+t*a*p)*E,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*d-t*a*d)*E,e[12]=b*E,e[13]=(h*v*r-x*u*r+x*i*f-t*v*f-h*i*g+t*u*g)*E,e[14]=(x*a*r-o*v*r-x*i*c+t*v*c+o*i*g-t*a*g)*E,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*f+t*a*f)*E,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,x=s*u,v=o*h,g=o*u,p=a*u,M=c*l,S=c*h,m=c*u,b=i.x,_=i.y,E=i.z;return r[0]=(1-(v+p))*b,r[1]=(d+m)*b,r[2]=(x-S)*b,r[3]=0,r[4]=(d-m)*_,r[5]=(1-(f+p))*_,r[6]=(g+M)*_,r[7]=0,r[8]=(x+S)*E,r[9]=(g-M)*E,r[10]=(1-(f+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=ro.set(r[0],r[1],r[2]).length(),o=ro.set(r[4],r[5],r[6]).length(),a=ro.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],_i.copy(this);let l=1/s,h=1/o,u=1/a;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,t.setFromRotationMatrix(_i),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Si,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r),x,v;if(c)x=s/(o-s),v=o*s/(o-s);else if(a===Si)x=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ba)x=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Si,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r),x,v;if(c)x=1/(o-s),v=o/(o-s);else if(a===Si)x=-2/(o-s),v=-(o+s)/(o-s);else if(a===ba)x=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ro=new q,_i=new vt,ag=new q(0,0,0),cg=new q(1,1,1),Ir=new q,Dc=new q,Kn=new q,Ip=new vt,Dp=new zn,bn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ip,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dp.setFromEuler(this),this.setFromQuaternion(Dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lg=0,Lp=new q,so=new zn,hr=new vt,Lc=new q,fa=new q,hg=new q,ug=new zn,Up=new q(1,0,0),Np=new q(0,1,0),Fp=new q(0,0,1),kp={type:"added"},fg={type:"removed"},oo={type:"childadded",child:null},ku={type:"childremoved",child:null},Vt=class n extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new bn,i=new zn,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new nt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(Up,e)}rotateY(e){return this.rotateOnAxis(Np,e)}rotateZ(e){return this.rotateOnAxis(Fp,e)}translateOnAxis(e,t){return Lp.copy(e).applyQuaternion(this.quaternion),this.position.add(Lp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Up,e)}translateY(e){return this.translateOnAxis(Np,e)}translateZ(e){return this.translateOnAxis(Fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Lc.copy(e):Lc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(fa,Lc,this.up):hr.lookAt(Lc,fa,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),so.setFromRotationMatrix(hr),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kp),oo.child=e,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fg),ku.child=e,this.dispatchEvent(ku),ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kp),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Vt.DEFAULT_UP=new q(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new q,ur=new q,Ou=new q,fr=new q,ao=new q,co=new q,Op=new q,Bu=new q,zu=new q,Vu=new q,Gu=new Ot,Hu=new Ot,Wu=new Ot,Ur=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),bi.subVectors(e,t),r.cross(bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){bi.subVectors(r,t),ur.subVectors(i,t),Ou.subVectors(e,t);let o=bi.dot(bi),a=bi.dot(ur),c=bi.dot(Ou),l=ur.dot(ur),h=ur.dot(Ou),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,x=(o*h-a*c)*f;return s.set(1-d-x,x,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,fr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,fr.x),c.addScaledVector(o,fr.y),c.addScaledVector(a,fr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Gu.setScalar(0),Hu.setScalar(0),Wu.setScalar(0),Gu.fromBufferAttribute(e,t),Hu.fromBufferAttribute(e,i),Wu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Gu,s.x),o.addScaledVector(Hu,s.y),o.addScaledVector(Wu,s.z),o}static isFrontFacing(e,t,i,r){return bi.subVectors(i,t),ur.subVectors(e,t),bi.cross(ur).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),bi.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ao.subVectors(r,i),co.subVectors(s,i),Bu.subVectors(e,i);let c=ao.dot(Bu),l=co.dot(Bu);if(c<=0&&l<=0)return t.copy(i);zu.subVectors(e,r);let h=ao.dot(zu),u=co.dot(zu);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(ao,o);Vu.subVectors(e,s);let d=ao.dot(Vu),x=co.dot(Vu);if(x>=0&&d<=x)return t.copy(s);let v=d*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(i).addScaledVector(co,a);let g=h*x-d*u;if(g<=0&&u-h>=0&&d-x>=0)return Op.subVectors(s,r),a=(u-h)/(u-h+(d-x)),t.copy(r).addScaledVector(Op,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(i).addScaledVector(ao,o).addScaledVector(co,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Uc={h:0,s:0,l:0};function Xu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=pt.workingColorSpace){if(e=ng(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Xu(o,s,e+1/3),this.g=Xu(o,s,e),this.b=Xu(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let i=Wm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return pt.workingToColorSpace(vn.copy(this),e),Math.round(st(vn.r*255,0,255))*65536+Math.round(st(vn.g*255,0,255))*256+Math.round(st(vn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(vn.copy(this),t);let i=vn.r,r=vn.g,s=vn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Ct){pt.workingToColorSpace(vn.copy(this),e);let t=vn.r,i=vn.g,r=vn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Uc);let i=Au(Dr.h,Uc.h,t),r=Au(Dr.s,Uc.s,t),s=Au(Dr.l,Uc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Je;Je.NAMES=Wm;var dg=0,wi=class extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Xa(),this.name="",this.type="Material",this.blending=ds,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=el,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qc&&(i.blendSrc=this.blendSrc),this.blendDst!==el&&(i.blendDst=this.blendDst),this.blendEquation!==Fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},on=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new q,Nc=new Ve,pg=0,ot=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nc.fromBufferAttribute(this,t),Nc.applyMatrix3(e),this.setXY(t,Nc.x,Nc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=la(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=On(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=la(t,this.array)),t}setX(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=la(t,this.array)),t}setY(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=la(t,this.array)),t}setZ(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=la(t,this.array)),t}setW(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array),r=On(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array),r=On(r,this.array),s=On(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sf&&(e.usage=this.usage),e}};var Ta=class extends ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var wa=class extends ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var et=class extends ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},mg=0,li=new vt,qu=new Vt,lo=new q,jn=new Bi,da=new Bi,rn=new q,ct=class n extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?wa:Ta)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return qu.lookAt(e),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];da.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(jn.min,da.min),jn.expandByPoint(rn),rn.addVectors(jn.max,da.max),jn.expandByPoint(rn)):(jn.expandByPoint(da.min),jn.expandByPoint(da.max))}jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(rn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)rn.fromBufferAttribute(a,l),c&&(lo.fromBufferAttribute(e,l),rn.add(lo)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new q,c[R]=new q;let l=new q,h=new q,u=new q,f=new Ve,d=new Ve,x=new Ve,v=new q,g=new q;function p(R,w,y){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,w),x.fromBufferAttribute(s,y),h.sub(l),u.sub(l),d.sub(f),x.sub(f);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(C),a[R].add(v),a[w].add(v),a[y].add(v),c[R].add(g),c[w].add(g),c[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,w=M.length;R<w;++R){let y=M[R],C=y.start,I=y.count;for(let A=C,D=C+I;A<D;A+=3)p(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let S=new q,m=new q,b=new q,_=new q;function E(R){b.fromBufferAttribute(r,R),_.copy(b);let w=a[R];S.copy(w),S.sub(b.multiplyScalar(b.dot(w))).normalize(),m.crossVectors(_,w);let C=m.dot(c[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,C)}for(let R=0,w=M.length;R<w;++R){let y=M[R],C=y.start,I=y.count;for(let A=C,D=C+I;A<D;A+=3)E(e.getX(A+0)),E(e.getX(A+1)),E(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new q,s=new q,o=new q,a=new q,c=new q,l=new q,h=new q,u=new q;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,x=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[x++]=l[d++]}return new ot(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bp=new vt,hs=new _o,Fc=new zi,zp=new q,kc=new q,Oc=new q,Bc=new q,Yu=new q,zc=new q,Vp=new q,Vc=new q,dt=class extends Vt{constructor(e=new ct,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){zc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Yu.fromBufferAttribute(u,e),o?zc.addScaledVector(Yu,h):zc.addScaledVector(Yu.sub(t),h))}t.add(zc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(s),hs.copy(e.ray).recast(e.near),!(Fc.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Fc,zp)===null||hs.origin.distanceToSquared(zp)>(e.far-e.near)**2))&&(Bp.copy(s).invert(),hs.copy(e.ray).applyMatrix4(Bp),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let g=f[x],p=o[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let m=M,b=S;m<b;m+=3){let _=a.getX(m),E=a.getX(m+1),R=a.getX(m+2);r=Gc(this,p,e,i,l,h,u,_,E,R),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=x,p=v;g<p;g+=3){let M=a.getX(g),S=a.getX(g+1),m=a.getX(g+2);r=Gc(this,o,e,i,l,h,u,M,S,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let g=f[x],p=o[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let m=M,b=S;m<b;m+=3){let _=m,E=m+1,R=m+2;r=Gc(this,p,e,i,l,h,u,_,E,R),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=x,p=v;g<p;g+=3){let M=g,S=g+1,m=g+2;r=Gc(this,o,e,i,l,h,u,M,S,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function gg(n,e,t,i,r,s,o,a){let c;if(e.side===pn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Mi,a),c===null)return null;Vc.copy(a),Vc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Vc);return l<t.near||l>t.far?null:{distance:l,point:Vc.clone(),object:n}}function Gc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,kc),n.getVertexPosition(c,Oc),n.getVertexPosition(l,Bc);let h=gg(n,e,t,i,kc,Oc,Bc,Vp);if(h){let u=new q;Ur.getBarycoord(Vp,kc,Oc,Bc,u),r&&(h.uv=Ur.getInterpolatedAttribute(r,a,c,l,u,new Ve)),s&&(h.uv1=Ur.getInterpolatedAttribute(s,a,c,l,u,new Ve)),o&&(h.normal=Ur.getInterpolatedAttribute(o,a,c,l,u,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new q,materialIndex:0};Ur.getNormal(kc,Oc,Bc,f.normal),h.face=f,h.barycoord=u}return h}var Vi=class n extends ct{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,i,t,e,o,s,0),x("z","y","x",1,-1,i,t,-e,o,s,1),x("x","z","y",1,1,e,i,t,r,o,2),x("x","z","y",1,-1,e,i,-t,r,o,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function x(v,g,p,M,S,m,b,_,E,R,w){let y=m/E,C=b/R,I=m/2,A=b/2,D=_/2,B=E+1,z=R+1,te=0,J=0,ce=new q;for(let fe=0;fe<z;fe++){let xe=fe*C-A;for(let se=0;se<B;se++){let de=se*y-I;ce[v]=de*M,ce[g]=xe*S,ce[p]=D,l.push(ce.x,ce.y,ce.z),ce[v]=0,ce[g]=0,ce[p]=_>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(se/E),u.push(1-fe/R),te+=1}}for(let fe=0;fe<R;fe++)for(let xe=0;xe<E;xe++){let se=f+xe+B*fe,de=f+xe+B*(fe+1),be=f+(xe+1)+B*(fe+1),me=f+(xe+1)+B*fe;c.push(se,de,me),c.push(de,be,me),J+=6}a.addGroup(d,J,w),d+=J,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=ws(n[t]);for(let r in i)e[r]=i[r]}return e}function xg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Xm={clone:ws,merge:Sn},vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ea=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Lr=new q,Gp=new Ve,Hp=new Ve,yn=class extends Ea{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(Eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,Gp,Hp),t.subVectors(Hp,Gp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ho=-90,uo=1,ol=class extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yn(ho,uo,e,t);r.layers=this.layers,this.add(r);let s=new yn(ho,uo,e,t);s.layers=this.layers,this.add(s);let o=new yn(ho,uo,e,t);o.layers=this.layers,this.add(o);let a=new yn(ho,uo,e,t);a.layers=this.layers,this.add(a);let c=new yn(ho,uo,e,t);c.layers=this.layers,this.add(c);let l=new yn(ho,uo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Aa=class extends _n{constructor(e=[],t=Ms,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},al=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Aa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vi(5,5,5),s=new Nt({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:mr});s.uniforms.tEquirect.value=t;let o=new dt(r,s),a=t.minFilter;return t.minFilter===Rn&&(t.minFilter=sn),new ol(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},dn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ca=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var So=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ei=class extends _n{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Bn,h=Bn,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends ot{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fo=new vt,Wp=new vt,Hc=[],Xp=new Bi,bg=new vt,pa=new dt,ma=new zi,Gi=class extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,bg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fo),Xp.copy(e.boundingBox).applyMatrix4(fo),this.boundingBox.union(Xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fo),ma.copy(e.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(i),e.ray.intersectsSphere(ma)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,fo),Wp.multiplyMatrices(i,fo),pa.matrixWorld=Wp,pa.raycast(e,Hc);for(let o=0,a=Hc.length;o<a;o++){let c=Hc[o];c.instanceId=s,c.object=this,t.push(c)}Hc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ei(new Float32Array(r*this.count),r,this.count,Wl,Ri));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$u=new q,Sg=new q,Mg=new nt,ki=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=$u.subVectors(i,t).cross(Sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta($u),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mg.getNormalMatrix(e),r=this.coplanarPoint($u).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new zi,Tg=new Ve(.5,.5),Wc=new q,Mo=class{constructor(e=new ki,t=new ki,i=new ki,r=new ki,s=new ki,o=new ki){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Si,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],x=s[8],v=s[9],g=s[10],p=s[11],M=s[12],S=s[13],m=s[14],b=s[15];if(r[0].setComponents(l-o,d-h,p-x,b-M).normalize(),r[1].setComponents(l+o,d+h,p+x,b+M).normalize(),r[2].setComponents(l+a,d+u,p+v,b+S).normalize(),r[3].setComponents(l-a,d-u,p-v,b-S).normalize(),i)r[4].setComponents(c,f,g,m).normalize(),r[5].setComponents(l-c,d-f,p-g,b-m).normalize();else if(r[4].setComponents(l-c,d-f,p-g,b-m).normalize(),t===Si)r[5].setComponents(l+c,d+f,p+g,b+m).normalize();else if(t===ba)r[5].setComponents(c,f,g,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=Tg.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Wc.x=r.normal.x>0?e.max.x:e.min.x,Wc.y=r.normal.y>0?e.max.y:e.min.y,Wc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var To=class extends wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cl=new q,ll=new q,qp=new vt,ga=new _o,Xc=new zi,Zu=new q,Yp=new q,hl=class extends Vt{constructor(e=new ct,t=new To){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)cl.fromBufferAttribute(t,r-1),ll.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=cl.distanceTo(ll);e.setAttribute("lineDistance",new et(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xc.copy(i.boundingSphere),Xc.applyMatrix4(r),Xc.radius+=s,e.ray.intersectsSphere(Xc)===!1)return;qp.copy(r).invert(),ga.copy(e.ray).applyMatrix4(qp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let v=d,g=x-1;v<g;v+=l){let p=h.getX(v),M=h.getX(v+1),S=qc(this,e,ga,c,p,M,v);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(x-1),g=h.getX(d),p=qc(this,e,ga,c,v,g,x-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let v=d,g=x-1;v<g;v+=l){let p=qc(this,e,ga,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=qc(this,e,ga,c,x-1,d,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function qc(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(cl.fromBufferAttribute(a,r),ll.fromBufferAttribute(a,s),t.distanceSqToSegment(cl,ll,Zu,Yp)>i)return;Zu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Zu);if(!(l<e.near||l>e.far))return{distance:l,point:Yp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var $p=new q,Zp=new q,Ra=class extends hl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)$p.fromBufferAttribute(t,r),Zp.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+$p.distanceTo(Zp);e.setAttribute("lineDistance",new et(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ul=class extends wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jp=new vt,of=new _o,Yc=new zi,$c=new q,gs=class extends Vt{constructor(e=new ct,t=new ul){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(r),Yc.radius+=s,e.ray.intersectsSphere(Yc)===!1)return;Jp.copy(r).invert(),of.copy(e.ray).applyMatrix4(Jp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=f,v=d;x<v;x++){let g=l.getX(x);$c.fromBufferAttribute(u,g),Kp($c,g,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=f,v=d;x<v;x++)$c.fromBufferAttribute(u,x),Kp($c,x,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Kp(n,e,t,i,r,s,o){let a=of.distanceSqToPoint(n);if(a<t){let c=new q;of.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Vn=class extends _n{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xs=class extends _n{constructor(e,t,i=Wi,r,s,o,a=Bn,c=Bn,l,h=go,u=1){if(h!==go&&h!==Po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pa=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var vs=class n extends ct{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],x=0,v=[],g=i/2,p=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function M(){let m=new q,b=new q,_=0,E=(t-e)/i;for(let R=0;R<=s;R++){let w=[],y=R/s,C=y*(t-e)+e;for(let I=0;I<=r;I++){let A=I/r,D=A*c+a,B=Math.sin(D),z=Math.cos(D);b.x=C*B,b.y=-y*i+g,b.z=C*z,u.push(b.x,b.y,b.z),m.set(B,E,z).normalize(),f.push(m.x,m.y,m.z),d.push(A,1-y),w.push(x++)}v.push(w)}for(let R=0;R<r;R++)for(let w=0;w<s;w++){let y=v[w][R],C=v[w+1][R],I=v[w+1][R+1],A=v[w][R+1];(e>0||w!==0)&&(h.push(y,C,A),_+=3),(t>0||w!==s-1)&&(h.push(C,I,A),_+=3)}l.addGroup(p,_,0),p+=_}function S(m){let b=x,_=new Ve,E=new q,R=0,w=m===!0?e:t,y=m===!0?1:-1;for(let I=1;I<=r;I++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),x++;let C=x;for(let I=0;I<=r;I++){let D=I/r*c+a,B=Math.cos(D),z=Math.sin(D);E.x=w*z,E.y=g*y,E.z=w*B,u.push(E.x,E.y,E.z),f.push(0,y,0),_.x=B*.5+.5,_.y=z*.5*y+.5,d.push(_.x,_.y),x++}for(let I=0;I<r;I++){let A=b+I,D=C+I;m===!0?h.push(D,D+1,A):h.push(D+1,D,A),R+=3}l.addGroup(p,R,m===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ve:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new q,r=[],s=[],o=[],a=new q,c=new vt;for(let d=0;d<=e;d++){let x=d/e;r[d]=this.getTangentAt(x,new q)}s[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(st(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(st(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let x=1;x<=e;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],d*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ia=class extends ui{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ve){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends Ia{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wf(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Zc=new q,Ju=new wf,Ku=new wf,ju=new wf,Qn=class extends ui{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new q){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Zc.subVectors(r[0],r[1]).add(r[0]),l=Zc);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Zc.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Zc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),Ju.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,x,v,g),Ku.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,x,v,g),ju.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,x,v,g)}else this.curveType==="catmullrom"&&(Ju.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ku.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ju.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Ju.calc(c),Ku.calc(c),ju.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new q().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jp(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function wg(n,e){let t=1-n;return t*t*e}function Eg(n,e){return 2*(1-n)*n*e}function Ag(n,e){return n*n*e}function xa(n,e,t,i){return wg(n,e)+Eg(n,t)+Ag(n,i)}function Cg(n,e){let t=1-n;return t*t*t*e}function Rg(n,e){let t=1-n;return 3*t*t*n*e}function Pg(n,e){return 3*(1-n)*n*n*e}function Ig(n,e){return n*n*n*e}function va(n,e,t,i,r){return Cg(n,e)+Rg(n,t)+Pg(n,i)+Ig(n,r)}var dl=class extends ui{constructor(e=new Ve,t=new Ve,i=new Ve,r=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ve){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(va(e,r.x,s.x,o.x,a.x),va(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends ui{constructor(e=new q,t=new q,i=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(va(e,r.x,s.x,o.x,a.x),va(e,r.y,s.y,o.y,a.y),va(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends ui{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends ui{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends ui{constructor(e=new Ve,t=new Ve,i=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ve){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(xa(e,r.x,s.x,o.x),xa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends ui{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(xa(e,r.x,s.x,o.x),xa(e,r.y,s.y,o.y),xa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(jp(a,c.x,l.x,h.x,u.x),jp(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ve().fromArray(r))}return this}},Dg=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:Qn,CubicBezierCurve:dl,CubicBezierCurve3:pl,EllipseCurve:Ia,LineCurve:ml,LineCurve3:gl,QuadraticBezierCurve:xl,QuadraticBezierCurve3:Da,SplineCurve:vl});var kr=class n extends ct{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new q,f=new Ve,d=new q,x=new q,v=new q,g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(x)}for(let M=0;M<=t;M++){let S=i+M*h*r,m=Math.sin(S),b=Math.cos(S);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*m,u.y=e[_].y,u.z=e[_].x*b,o.push(u.x,u.y,u.z),f.x=M/t,f.y=_/(e.length-1),a.push(f.x,f.y);let E=c[3*_+0]*m,R=c[3*_+1],w=c[3*_+0]*b;l.push(E,R,w)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){let m=S+M*e.length,b=m,_=m+e.length,E=m+e.length+1,R=m+1;s.push(b,_,R),s.push(E,R,_)}this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var an=class n extends ct{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],x=[],v=[],g=[];for(let p=0;p<h;p++){let M=p*f-o;for(let S=0;S<l;S++){let m=S*u-s;x.push(m,-M,0),v.push(0,0,1),g.push(S/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let S=M+l*p,m=M+l*(p+1),b=M+1+l*(p+1),_=M+1+l*p;d.push(S,m,_),d.push(m,b,_)}this.setIndex(d),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gn=class n extends ct{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new q,f=new q,d=[],x=[],v=[],g=[];for(let p=0;p<=i;p++){let M=[],S=p/i,m=0;p===0&&o===0?m=.5/t:p===i&&c===Math.PI&&(m=-.5/t);for(let b=0;b<=t;b++){let _=b/t;u.x=-e*Math.cos(r+_*s)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(r+_*s)*Math.sin(o+S*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(_+m,1-S),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let S=h[p][M+1],m=h[p][M],b=h[p+1][M],_=h[p+1][M+1];(p!==0||o>0)&&d.push(S,m,_),(p!==i-1||c<Math.PI)&&d.push(m,b,_)}this.setIndex(d),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wt=class n extends ct{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new q,u=new q,f=new q;for(let d=0;d<=i;d++)for(let x=0;x<=r;x++){let v=x/r*s,g=d/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(x/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=r;x++){let v=(r+1)*d+x-1,g=(r+1)*(d-1)+x-1,p=(r+1)*(d-1)+x,M=(r+1)*d+x;o.push(v,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Or=class n extends ct{constructor(e=new Da(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,c=new q,l=new Ve,h=new q,u=[],f=[],d=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function v(){for(let S=0;S<t;S++)g(S);g(s===!1?t:0),M(),p()}function g(S){h=e.getPointAt(S/t,h);let m=o.normals[S],b=o.binormals[S];for(let _=0;_<=r;_++){let E=_/r*Math.PI*2,R=Math.sin(E),w=-Math.cos(E);c.x=w*m.x+R*b.x,c.y=w*m.y+R*b.y,c.z=w*m.z+R*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let m=1;m<=r;m++){let b=(r+1)*(S-1)+(m-1),_=(r+1)*S+(m-1),E=(r+1)*S+m,R=(r+1)*(S-1)+m;x.push(b,_,R),x.push(_,E,R)}}function M(){for(let S=0;S<=t;S++)for(let m=0;m<=r;m++)l.x=S/t,l.y=m/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Dg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Wt=class extends wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var La=class extends wi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yl=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_l=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Lg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ys=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends ys{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case tf:s=e,a=2*t-i;break;case nf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tf:o=e,c=2*i-t;break;case nf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-t)/(r-t),v=x*x,g=v*x,p=-f*g+2*f*v-f*x,M=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*x+1,S=(-1-d)*g+(1.5+d)*v+.5*x,m=d*g-d*v;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+M*o[l+b]+S*o[c+b]+m*o[u+b];return s}},Sl=class extends ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Ml=class extends ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jc(t,this.TimeBufferType),this.values=Jc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Jc(e.times,Array),values:Jc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case tl:t=this.InterpolantFactoryMethodLinear;break;case Kc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Lg(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Kc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let x=0;x!==i;++x){let v=t[u+x];if(v!==t[f+x]||v!==t[d+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=tl;var Br=class extends ei{constructor(e,t,i){super(e,t,i)}};Br.prototype.ValueTypeName="bool";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=ya;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}};Tl.prototype.ValueTypeName="color";var wl=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}};wl.prototype.ValueTypeName="number";var El=class extends ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)zn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ua=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends ei{constructor(e,t,i){super(e,t,i)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=ya;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends ei{constructor(e,t,i,r){super(e,t,i,r)}};Al.prototype.ValueTypeName="vector";var jc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Cl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],x=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qm=new Cl,wo=class{constructor(e){this.manager=e!==void 0?e:qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=new WeakMap,Rl=class extends wo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=jc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=po.get(o);u===void 0&&(u=[],po.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=xo("img");function c(){h(),t&&t(this);let u=po.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}po.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),jc.remove(`image:${e}`);let f=po.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(u)}po.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jc.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var _s=class extends wo{constructor(e){super(e)}load(e,t,i,r){let s=new _n,o=new Rl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Na=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Fa=class extends Na{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qu=new vt,Qp=new q,em=new q,af=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Qp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qp),em.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(em),t.updateMatrixWorld(),Qu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var bs=class extends Ea{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cf=class extends af{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new cf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ss=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Pl=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ef="\\[\\]\\.:\\/",Ug=new RegExp("["+Ef+"]","g"),Af="[^"+Ef+"]",Ng="[^"+Ef.replace("\\.","")+"]",Fg=/((?:WC+[\/:])*)/.source.replace("WC",Af),kg=/(WCOD+)?/.source.replace("WCOD",Ng),Og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Af),Bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Af),zg=new RegExp("^"+Fg+kg+Og+Bg+"$"),Vg=["material","materials","bones","map"],lf=class{constructor(e,t,i){let r=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ug,"")}static parseTrackName(e){let t=zg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Vg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=lf;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nS=new Float32Array(1);function Cf(n,e,t,i){let r=Gg(i);switch(t){case vf:return n*e;case Wl:return n*e/r.components*r.byteLength;case Xl:return n*e/r.components*r.byteLength;case _f:return n*e*2/r.components*r.byteLength;case ql:return n*e*2/r.components*r.byteLength;case yf:return n*e*3/r.components*r.byteLength;case Pn:return n*e*4/r.components*r.byteLength;case Yl:return n*e*4/r.components*r.byteLength;case Va:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Kl:return Math.max(n,16)*Math.max(e,8)/4;case $l:case Jl:return Math.max(n,8)*Math.max(e,8)/2;case jl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mh:case gh:case xh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vh:case yh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _h:case bh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gg(n){switch(n){case Ci:case pf:return{byteLength:1,components:1};case Ao:case mf:case Co:return{byteLength:2,components:1};case Gl:case Hl:return{byteLength:2,components:4};case Wi:case Vl:case Ri:return{byteLength:4,components:1};case gf:case xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function g0(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Zg(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],v=u[d];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let v=u[d];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kg=`#ifdef USE_ALPHAHASH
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
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nx=`#ifdef USE_AOMAP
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
#endif`,ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rx=`#ifdef USE_BATCHING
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
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,hx=`#ifdef USE_BUMPMAP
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yx=`#define PI 3.141592653589793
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
} // validated`,_x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bx=`vec3 transformedNormal = objectNormal;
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
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kx=`#ifdef USE_GRADIENTMAP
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
}`,Ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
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
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yx=`PhysicalMaterial material;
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
#endif`,$x=`struct PhysicalMaterial {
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
}`,Zx=`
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sv=`#if defined( USE_POINTS_UV )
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
#endif`,ov=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,av=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`#ifdef USE_MORPHTARGETS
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
#endif`,fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vv=`#ifdef USE_NORMALMAP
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
#endif`,yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uv=`float getShadowMask() {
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
}`,Nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fv=`#ifdef USE_SKINNING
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
#endif`,kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,Bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Wv=`#ifdef USE_TRANSMISSION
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jv=`uniform sampler2D t2D;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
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
}`,ny=`#if DEPTH_PACKING == 3200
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
}`,iy=`#define DISTANCE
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
}`,ry=`#define DISTANCE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,cy=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,fy=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,py=`#define MATCAP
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
}`,my=`#define NORMAL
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
}`,gy=`#define NORMAL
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
}`,xy=`#define PHONG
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
}`,vy=`#define PHONG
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
}`,yy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,by=`#define TOON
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
}`,Sy=`#define TOON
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
}`,My=`uniform float size;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ey=`uniform vec3 color;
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
}`,Ay=`uniform float rotation;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Jg,alphahash_pars_fragment:Kg,alphamap_fragment:jg,alphamap_pars_fragment:Qg,alphatest_fragment:ex,alphatest_pars_fragment:tx,aomap_fragment:nx,aomap_pars_fragment:ix,batching_pars_vertex:rx,batching_vertex:sx,begin_vertex:ox,beginnormal_vertex:ax,bsdfs:cx,iridescence_fragment:lx,bumpmap_pars_fragment:hx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:fx,clipping_planes_pars_vertex:dx,clipping_planes_vertex:px,color_fragment:mx,color_pars_fragment:gx,color_pars_vertex:xx,color_vertex:vx,common:yx,cube_uv_reflection_fragment:_x,defaultnormal_vertex:bx,displacementmap_pars_vertex:Sx,displacementmap_vertex:Mx,emissivemap_fragment:Tx,emissivemap_pars_fragment:wx,colorspace_fragment:Ex,colorspace_pars_fragment:Ax,envmap_fragment:Cx,envmap_common_pars_fragment:Rx,envmap_pars_fragment:Px,envmap_pars_vertex:Ix,envmap_physical_pars_fragment:Gx,envmap_vertex:Dx,fog_vertex:Lx,fog_pars_vertex:Ux,fog_fragment:Nx,fog_pars_fragment:Fx,gradientmap_pars_fragment:kx,lightmap_pars_fragment:Ox,lights_lambert_fragment:Bx,lights_lambert_pars_fragment:zx,lights_pars_begin:Vx,lights_toon_fragment:Hx,lights_toon_pars_fragment:Wx,lights_phong_fragment:Xx,lights_phong_pars_fragment:qx,lights_physical_fragment:Yx,lights_physical_pars_fragment:$x,lights_fragment_begin:Zx,lights_fragment_maps:Jx,lights_fragment_end:Kx,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:ev,logdepthbuf_vertex:tv,map_fragment:nv,map_pars_fragment:iv,map_particle_fragment:rv,map_particle_pars_fragment:sv,metalnessmap_fragment:ov,metalnessmap_pars_fragment:av,morphinstance_vertex:cv,morphcolor_vertex:lv,morphnormal_vertex:hv,morphtarget_pars_vertex:uv,morphtarget_vertex:fv,normal_fragment_begin:dv,normal_fragment_maps:pv,normal_pars_fragment:mv,normal_pars_vertex:gv,normal_vertex:xv,normalmap_pars_fragment:vv,clearcoat_normal_fragment_begin:yv,clearcoat_normal_fragment_maps:_v,clearcoat_pars_fragment:bv,iridescence_pars_fragment:Sv,opaque_fragment:Mv,packing:Tv,premultiplied_alpha_fragment:wv,project_vertex:Ev,dithering_fragment:Av,dithering_pars_fragment:Cv,roughnessmap_fragment:Rv,roughnessmap_pars_fragment:Pv,shadowmap_pars_fragment:Iv,shadowmap_pars_vertex:Dv,shadowmap_vertex:Lv,shadowmask_pars_fragment:Uv,skinbase_vertex:Nv,skinning_pars_vertex:Fv,skinning_vertex:kv,skinnormal_vertex:Ov,specularmap_fragment:Bv,specularmap_pars_fragment:zv,tonemapping_fragment:Vv,tonemapping_pars_fragment:Gv,transmission_fragment:Hv,transmission_pars_fragment:Wv,uv_pars_fragment:Xv,uv_pars_vertex:qv,uv_vertex:Yv,worldpos_vertex:$v,background_vert:Zv,background_frag:Jv,backgroundCube_vert:Kv,backgroundCube_frag:jv,cube_vert:Qv,cube_frag:ey,depth_vert:ty,depth_frag:ny,distanceRGBA_vert:iy,distanceRGBA_frag:ry,equirect_vert:sy,equirect_frag:oy,linedashed_vert:ay,linedashed_frag:cy,meshbasic_vert:ly,meshbasic_frag:hy,meshlambert_vert:uy,meshlambert_frag:fy,meshmatcap_vert:dy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:xy,meshphong_frag:vy,meshphysical_vert:yy,meshphysical_frag:_y,meshtoon_vert:by,meshtoon_frag:Sy,points_vert:My,points_frag:Ty,shadow_vert:wy,shadow_frag:Ey,sprite_vert:Ay,sprite_frag:Cy},Fe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Xi={basic:{uniforms:Sn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Sn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Sn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Sn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Sn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Je(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Sn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Sn([Fe.points,Fe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Sn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Sn([Fe.common,Fe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Sn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Sn([Fe.sprite,Fe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:Sn([Fe.common,Fe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:Sn([Fe.lights,Fe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Xi.physical={uniforms:Sn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Mh={r:0,b:0,g:0},Es=new bn,Ry=new vt;function Py(n,e,t,i,r,s,o){let a=new Je(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function x(S){let m=S.isScene===!0?S.background:null;return m&&m.isTexture&&(m=(S.backgroundBlurriness>0?t:e).get(m)),m}function v(S){let m=!1,b=x(S);b===null?p(a,c):b&&b.isColor&&(p(b,1),m=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,m){let b=x(m);b&&(b.isCubeTexture||b.mapping===Ba)?(h===void 0&&(h=new dt(new Vi(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:ws(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Es.copy(m.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(Es)),h.material.toneMapped=pt.getTransfer(b.colorSpace)!==yt,(u!==b||f!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new dt(new an(2,2),new Nt({name:"BackgroundMaterial",uniforms:ws(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=pt.getTransfer(b.colorSpace)!==yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,m){S.getRGB(Mh,Tf(n)),i.buffers.color.setClear(Mh.r,Mh.g,Mh.b,m,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,m=1){a.set(S),c=m,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:g,dispose:M}}function Iy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(y,C,I,A,D){let B=!1,z=u(A,I,C);s!==z&&(s=z,l(s.object)),B=d(y,A,I,D),B&&x(y,A,I,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,m(y,C,I,A),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,C,I){let A=I.wireframe===!0,D=i[y.id];D===void 0&&(D={},i[y.id]=D);let B=D[C.id];B===void 0&&(B={},D[C.id]=B);let z=B[A];return z===void 0&&(z=f(c()),B[A]=z),z}function f(y){let C=[],I=[],A=[];for(let D=0;D<t;D++)C[D]=0,I[D]=0,A[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:A,object:y,attributes:{},index:null}}function d(y,C,I,A){let D=s.attributes,B=C.attributes,z=0,te=I.getAttributes();for(let J in te)if(te[J].location>=0){let fe=D[J],xe=B[J];if(xe===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor)),fe===void 0||fe.attribute!==xe||xe&&fe.data!==xe.data)return!0;z++}return s.attributesNum!==z||s.index!==A}function x(y,C,I,A){let D={},B=C.attributes,z=0,te=I.getAttributes();for(let J in te)if(te[J].location>=0){let fe=B[J];fe===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(fe=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(fe=y.instanceColor));let xe={};xe.attribute=fe,fe&&fe.data&&(xe.data=fe.data),D[J]=xe,z++}s.attributes=D,s.attributesNum=z,s.index=A}function v(){let y=s.newAttributes;for(let C=0,I=y.length;C<I;C++)y[C]=0}function g(y){p(y,0)}function p(y,C){let I=s.newAttributes,A=s.enabledAttributes,D=s.attributeDivisors;I[y]=1,A[y]===0&&(n.enableVertexAttribArray(y),A[y]=1),D[y]!==C&&(n.vertexAttribDivisor(y,C),D[y]=C)}function M(){let y=s.newAttributes,C=s.enabledAttributes;for(let I=0,A=C.length;I<A;I++)C[I]!==y[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function S(y,C,I,A,D,B,z){z===!0?n.vertexAttribIPointer(y,C,I,D,B):n.vertexAttribPointer(y,C,I,A,D,B)}function m(y,C,I,A){v();let D=A.attributes,B=I.getAttributes(),z=C.defaultAttributeValues;for(let te in B){let J=B[te];if(J.location>=0){let ce=D[te];if(ce===void 0&&(te==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),te==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor)),ce!==void 0){let fe=ce.normalized,xe=ce.itemSize,se=e.get(ce);if(se===void 0)continue;let de=se.buffer,be=se.type,me=se.bytesPerElement,Z=be===n.INT||be===n.UNSIGNED_INT||ce.gpuType===Vl;if(ce.isInterleavedBufferAttribute){let W=ce.data,ae=W.stride,pe=ce.offset;if(W.isInstancedInterleavedBuffer){for(let ve=0;ve<J.locationSize;ve++)p(J.location+ve,W.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ve=0;ve<J.locationSize;ve++)g(J.location+ve);n.bindBuffer(n.ARRAY_BUFFER,de);for(let ve=0;ve<J.locationSize;ve++)S(J.location+ve,xe/J.locationSize,be,fe,ae*me,(pe+xe/J.locationSize*ve)*me,Z)}else{if(ce.isInstancedBufferAttribute){for(let W=0;W<J.locationSize;W++)p(J.location+W,ce.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let W=0;W<J.locationSize;W++)g(J.location+W);n.bindBuffer(n.ARRAY_BUFFER,de);for(let W=0;W<J.locationSize;W++)S(J.location+W,xe/J.locationSize,be,fe,xe*me,xe/J.locationSize*W*me,Z)}}else if(z!==void 0){let fe=z[te];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(J.location,fe);break;case 3:n.vertexAttrib3fv(J.location,fe);break;case 4:n.vertexAttrib4fv(J.location,fe);break;default:n.vertexAttrib1fv(J.location,fe)}}}}M()}function b(){R();for(let y in i){let C=i[y];for(let I in C){let A=C[I];for(let D in A)h(A[D].object),delete A[D];delete C[I]}delete i[y]}}function _(y){if(i[y.id]===void 0)return;let C=i[y.id];for(let I in C){let A=C[I];for(let D in A)h(A[D].object),delete A[D];delete C[I]}delete i[y.id]}function E(y){for(let C in i){let I=i[C];if(I[y.id]===void 0)continue;let A=I[y.id];for(let D in A)h(A[D].object),delete A[D];delete I[y.id]}}function R(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function Dy(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*f[v];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ly(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Pn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Co&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ci&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ri&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),m=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:m,vertexTextures:b,maxSamples:_}}function Uy(n){let e=this,t=null,i=0,r=!1,s=!1,o=new ki,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!r||x===null||x.length===0||s&&!g)s?h(null):l();else{let M=s?0:i,S=M*4,m=p.clippingState||null;c.value=m,m=h(x,f,S,d);for(let b=0;b!==S;++b)m[b]=t[b];p.clippingState=m,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,x){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,x!==!0||g===null){let p=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,m=d;S!==v;++S,m+=4)o.copy(u[S]).applyMatrix4(M,a),o.normal.toArray(g,m),g[m+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Ny(n){let e=new WeakMap;function t(o,a){return a===Eo?o.mapping=Ms:a===Bl&&(o.mapping=Ts),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Eo||a===Bl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new al(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Do=4,Ym=[.125,.215,.35,.446,.526,.582],Rs=20,Rf=new bs,$m=new Je,Pf=null,If=0,Df=0,Lf=!1,Cs=(1+Math.sqrt(5))/2,Io=1/Cs,Zm=[new q(-Cs,Io,0),new q(Cs,Io,0),new q(-Io,0,Cs),new q(Io,0,Cs),new q(0,Cs,-Io),new q(0,Cs,Io),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Fy=new q,Eh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Fy}=s;Pf=this._renderer.getRenderTarget(),If=this._renderer.getActiveCubeFace(),Df=this._renderer.getActiveMipmapLevel(),Lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pf,If,Df),this._renderer.xr.enabled=Lf,e.scissorTest=!1,Th(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ms||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pf=this._renderer.getRenderTarget(),If=this._renderer.getActiveCubeFace(),Df=this._renderer.getActiveMipmapLevel(),Lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Co,format:Pn,colorSpace:ms,depthBuffer:!1},r=Jm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jm(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ky(s)),this._blurMaterial=Oy(s,e,t)}return r}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,Rf)}_sceneToCubeUV(e,t,i,r,s){let c=new yn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor($m),u.toneMapping=gr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new on({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new dt(new Vi,v),p=!1,M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,p=!0):(v.color.copy($m),p=!0);for(let S=0;S<6;S++){let m=S%3;m===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[S],s.y,s.z)):m===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[S]));let b=this._cubeSize;Th(r,m*b,S>2?b:0,b,b),u.setRenderTarget(r),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ms||e.mapping===Ts;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Km());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Th(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Rf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Zm[(r-s-1)%Zm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Rs-1),v=s/x,g=isFinite(s)?1+Math.floor(h*v):Rs;g>Rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Rs}`);let p=[],M=0;for(let E=0;E<Rs;++E){let R=E/v,w=Math.exp(-R*R/2);p.push(w),E===0?M+=w:E<g&&(M+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=x,f.mipInt.value=S-i;let m=this._sizeLods[r],b=3*m*(r>S-Do?r-S+Do:0),_=4*(this._cubeSize-m);Th(t,b,_,3*m,2*m),c.setRenderTarget(t),c.render(u,Rf)}};function ky(n){let e=[],t=[],i=[],r=n,s=n-Do+1+Ym.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Do?c=Ym[o-n+Do-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,v=3,g=2,p=1,M=new Float32Array(v*x*d),S=new Float32Array(g*x*d),m=new Float32Array(p*x*d);for(let _=0;_<d;_++){let E=_%3*2/3-1,R=_>2?0:-1,w=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];M.set(w,v*x*_),S.set(f,g*x*_);let y=[_,_,_,_,_,_];m.set(y,p*x*_)}let b=new ct;b.setAttribute("position",new ot(M,v)),b.setAttribute("uv",new ot(S,g)),b.setAttribute("faceIndex",new ot(m,p)),e.push(b),r>Do&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jm(n,e,t){let i=new hi(n,e,t);return i.texture.mapping=Ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Th(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Oy(n,e,t){let i=new Float32Array(Rs),r=new q(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hf(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Km(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hf(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function jm(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Hf(){return`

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
	`}function By(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Eo||c===Bl,h=c===Ms||c===Ts;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Eh(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Eh(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function zy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&vo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Vy(n,e,t,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,x=u.attributes.position,v=0;if(d!==null){let M=d.array;v=d.version;for(let S=0,m=M.length;S<m;S+=3){let b=M[S+0],_=M[S+1],E=M[S+2];f.push(b,_,_,E,E,b)}}else if(x!==void 0){let M=x.array;v=x.version;for(let S=0,m=M.length/3-1;S<m;S+=3){let b=S+0,_=S+1,E=S+2;f.push(b,_,_,E,E,b)}}else return;let g=new(Mf(f)?wa:Ta)(f,1);g.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Gy(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function l(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,s,f*o,x),t.update(d,i,x))}function h(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,x);let g=0;for(let p=0;p<x;p++)g+=d[p];t.update(g,i,1)}function u(f,d,x,v){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,x);let p=0;for(let M=0;M<x;M++)p+=d[M]*v[M];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Wy(n,e,t){let i=new WeakMap,r=new Ot;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;d===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let m=a.attributes.position.count*S,b=1;m>e.maxTextureSize&&(b=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let _=new Float32Array(m*b*4*u),E=new Sa(_,m,b,u);E.type=Ri,E.needsUpdate=!0;let R=S*4;for(let y=0;y<u;y++){let C=g[y],I=p[y],A=M[y],D=m*b*4*y;for(let B=0;B<C.count;B++){let z=B*R;d===!0&&(r.fromBufferAttribute(C,B),_[D+z+0]=r.x,_[D+z+1]=r.y,_[D+z+2]=r.z,_[D+z+3]=0),x===!0&&(r.fromBufferAttribute(I,B),_[D+z+4]=r.x,_[D+z+5]=r.y,_[D+z+6]=r.z,_[D+z+7]=0),v===!0&&(r.fromBufferAttribute(A,B),_[D+z+8]=r.x,_[D+z+9]=r.y,_[D+z+10]=r.z,_[D+z+11]=A.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new Ve(m,b)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Xy(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var x0=new _n,Qm=new xs(1,1),v0=new Sa,y0=new sl,_0=new Aa,e0=[],t0=[],n0=new Float32Array(16),i0=new Float32Array(9),r0=new Float32Array(4);function Uo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=e0[r];if(s===void 0&&(s=new Float32Array(r),e0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ch(n,e){let t=t0[e];t===void 0&&(t=new Int32Array(e),t0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function Jy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;r0.set(i),n.uniformMatrix2fv(this.addr,!1,r0),Kt(t,i)}}function Ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;i0.set(i),n.uniformMatrix3fv(this.addr,!1,i0),Kt(t,i)}}function jy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;n0.set(i),n.uniformMatrix4fv(this.addr,!1,n0),Kt(t,i)}}function Qy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function i_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function a_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Qm.compareFunction=bf,s=Qm):s=x0,t.setTexture2D(e||s,r)}function c_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||y0,r)}function l_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||_0,r)}function h_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||v0,r)}function u_(n){switch(n){case 5126:return qy;case 35664:return Yy;case 35665:return $y;case 35666:return Zy;case 35674:return Jy;case 35675:return Ky;case 35676:return jy;case 5124:case 35670:return Qy;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return r_;case 36295:return s_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(n,e){n.uniform1fv(this.addr,e)}function d_(n,e){let t=Uo(e,this.size,2);n.uniform2fv(this.addr,t)}function p_(n,e){let t=Uo(e,this.size,3);n.uniform3fv(this.addr,t)}function m_(n,e){let t=Uo(e,this.size,4);n.uniform4fv(this.addr,t)}function g_(n,e){let t=Uo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function x_(n,e){let t=Uo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function v_(n,e){let t=Uo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y_(n,e){n.uniform1iv(this.addr,e)}function __(n,e){n.uniform2iv(this.addr,e)}function b_(n,e){n.uniform3iv(this.addr,e)}function S_(n,e){n.uniform4iv(this.addr,e)}function M_(n,e){n.uniform1uiv(this.addr,e)}function T_(n,e){n.uniform2uiv(this.addr,e)}function w_(n,e){n.uniform3uiv(this.addr,e)}function E_(n,e){n.uniform4uiv(this.addr,e)}function A_(n,e,t){let i=this.cache,r=e.length,s=Ch(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||x0,s[o])}function C_(n,e,t){let i=this.cache,r=e.length,s=Ch(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||y0,s[o])}function R_(n,e,t){let i=this.cache,r=e.length,s=Ch(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||_0,s[o])}function P_(n,e,t){let i=this.cache,r=e.length,s=Ch(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||v0,s[o])}function I_(n){switch(n){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return __;case 35668:case 35672:return b_;case 35669:case 35673:return S_;case 5125:return M_;case 36294:return T_;case 36295:return w_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return P_}}var Nf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},Ff=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}},kf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Uf=/(\w+)(\])?(\[|\.)?/g;function s0(n,e){n.seq.push(e),n.map[e.id]=e}function D_(n,e,t){let i=n.name,r=i.length;for(Uf.lastIndex=0;;){let s=Uf.exec(i),o=Uf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){s0(t,l===void 0?new Nf(a,n,e):new Ff(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new kf(a),s0(t,u)),t=u}}}var Lo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);D_(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function o0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var L_=37297,U_=0;function N_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var a0=new nt;function F_(n){pt._getMatrix(a0,pt.workingColorSpace,n);let e=`mat3( ${a0.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case _a:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function c0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+N_(n.getShaderSource(e),a)}else return s}function k_(n,e){let t=F_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O_(n,e){let t;switch(e){case Tm:t="Linear";break;case wm:t="Reinhard";break;case Em:t="Cineon";break;case Am:t="ACESFilmic";break;case Rm:t="AgX";break;case Pm:t="Neutral";break;case Cm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wh=new q;function B_(){pt.getLuminanceCoefficients(wh);let n=wh.x.toFixed(4),e=wh.y.toFixed(4),t=wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function V_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function qa(n){return n!==""}function l0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function h0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Of(n){return n.replace(H_,X_)}var W_=new Map;function X_(n,e){let t=it[e];if(t===void 0){let i=W_.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Of(t)}var q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(n){return n.replace(q_,Y_)}function Y_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function f0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function $_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===im?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function Z_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ms:case Ts:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ts&&(e="ENVMAP_MODE_REFRACTION"),e}function K_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ol:e="ENVMAP_BLENDING_MULTIPLY";break;case Sm:e="ENVMAP_BLENDING_MIX";break;case Mm:e="ENVMAP_BLENDING_ADD";break}return e}function j_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Q_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=$_(t),l=Z_(t),h=J_(t),u=K_(t),f=j_(t),d=z_(t),x=V_(s),v=r.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qa).join(`
`),p.length>0&&(p+=`
`)):(g=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),p=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gr?"#define TONE_MAPPING":"",t.toneMapping!==gr?it.tonemapping_pars_fragment:"",t.toneMapping!==gr?O_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,k_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),o=Of(o),o=l0(o,t),o=h0(o,t),a=Of(a),a=l0(a,t),a=h0(a,t),o=u0(o),a=u0(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=M+g+o,m=M+p+a,b=o0(r,r.VERTEX_SHADER,S),_=o0(r,r.FRAGMENT_SHADER,m);r.attachShader(v,b),r.attachShader(v,_),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(C){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(v)||"",A=r.getShaderInfoLog(b)||"",D=r.getShaderInfoLog(_)||"",B=I.trim(),z=A.trim(),te=D.trim(),J=!0,ce=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,b,_);else{let fe=c0(r,b,"vertex"),xe=c0(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+fe+`
`+xe)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||te==="")&&(ce=!1);ce&&(C.diagnostics={runnable:J,programLog:B,vertexShader:{log:z,prefix:g},fragmentShader:{log:te,prefix:p}})}r.deleteShader(b),r.deleteShader(_),R=new Lo(r,v),w=G_(r,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,L_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=_,this}var e2=0,Bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zf(e),t.set(e,i)),i}},zf=class{constructor(e){this.id=e2++,this.code=e,this.usedTimes=0}};function t2(n,e,t,i,r,s,o){let a=new Ma,c=new Bf,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,y,C,I,A){let D=I.fog,B=A.geometry,z=w.isMeshStandardMaterial?I.environment:null,te=(w.isMeshStandardMaterial?t:e).get(w.envMap||z),J=te&&te.mapping===Ba?te.image.height:null,ce=x[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let fe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,xe=fe!==void 0?fe.length:0,se=0;B.morphAttributes.position!==void 0&&(se=1),B.morphAttributes.normal!==void 0&&(se=2),B.morphAttributes.color!==void 0&&(se=3);let de,be,me,Z;if(ce){let xt=Xi[ce];de=xt.vertexShader,be=xt.fragmentShader}else de=w.vertexShader,be=w.fragmentShader,c.update(w),me=c.getVertexShaderID(w),Z=c.getFragmentShaderID(w);let W=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),pe=A.isInstancedMesh===!0,ve=A.isBatchedMesh===!0,ne=!!w.map,re=!!w.matcap,N=!!te,ye=!!w.aoMap,Se=!!w.lightMap,Ne=!!w.bumpMap,Le=!!w.normalMap,F=!!w.displacementMap,$=!!w.emissiveMap,G=!!w.metalnessMap,oe=!!w.roughnessMap,ge=w.anisotropy>0,P=w.clearcoat>0,T=w.dispersion>0,U=w.iridescence>0,k=w.sheen>0,V=w.transmission>0,O=ge&&!!w.anisotropyMap,Q=P&&!!w.clearcoatMap,H=P&&!!w.clearcoatNormalMap,ie=P&&!!w.clearcoatRoughnessMap,X=U&&!!w.iridescenceMap,K=U&&!!w.iridescenceThicknessMap,he=k&&!!w.sheenColorMap,Ue=k&&!!w.sheenRoughnessMap,De=!!w.specularMap,Ee=!!w.specularColorMap,Xe=!!w.specularIntensityMap,Y=V&&!!w.transmissionMap,Te=V&&!!w.thicknessMap,Re=!!w.gradientMap,Oe=!!w.alphaMap,we=w.alphaTest>0,_e=!!w.alphaHash,We=!!w.extensions,tt=gr;w.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(tt=n.toneMapping);let Et={shaderID:ce,shaderType:w.type,shaderName:w.name,vertexShader:de,fragmentShader:be,defines:w.defines,customVertexShaderID:me,customFragmentShaderID:Z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ve,batchingColor:ve&&A._colorsTexture!==null,instancing:pe,instancingColor:pe&&A.instanceColor!==null,instancingMorph:pe&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ms,alphaToCoverage:!!w.alphaToCoverage,map:ne,matcap:re,envMap:N,envMapMode:N&&te.mapping,envMapCubeUVHeight:J,aoMap:ye,lightMap:Se,bumpMap:Ne,normalMap:Le,displacementMap:f&&F,emissiveMap:$,normalMapObjectSpace:Le&&w.normalMapType===Um,normalMapTangentSpace:Le&&w.normalMapType===Sh,metalnessMap:G,roughnessMap:oe,anisotropy:ge,anisotropyMap:O,clearcoat:P,clearcoatMap:Q,clearcoatNormalMap:H,clearcoatRoughnessMap:ie,dispersion:T,iridescence:U,iridescenceMap:X,iridescenceThicknessMap:K,sheen:k,sheenColorMap:he,sheenRoughnessMap:Ue,specularMap:De,specularColorMap:Ee,specularIntensityMap:Xe,transmission:V,transmissionMap:Y,thicknessMap:Te,gradientMap:Re,opaque:w.transparent===!1&&w.blending===ds&&w.alphaToCoverage===!1,alphaMap:Oe,alphaTest:we,alphaHash:_e,combine:w.combine,mapUv:ne&&v(w.map.channel),aoMapUv:ye&&v(w.aoMap.channel),lightMapUv:Se&&v(w.lightMap.channel),bumpMapUv:Ne&&v(w.bumpMap.channel),normalMapUv:Le&&v(w.normalMap.channel),displacementMapUv:F&&v(w.displacementMap.channel),emissiveMapUv:$&&v(w.emissiveMap.channel),metalnessMapUv:G&&v(w.metalnessMap.channel),roughnessMapUv:oe&&v(w.roughnessMap.channel),anisotropyMapUv:O&&v(w.anisotropyMap.channel),clearcoatMapUv:Q&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:H&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:K&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:he&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(w.sheenRoughnessMap.channel),specularMapUv:De&&v(w.specularMap.channel),specularColorMapUv:Ee&&v(w.specularColorMap.channel),specularIntensityMapUv:Xe&&v(w.specularIntensityMap.channel),transmissionMapUv:Y&&v(w.transmissionMap.channel),thicknessMapUv:Te&&v(w.thicknessMap.channel),alphaMapUv:Oe&&v(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Le||ge),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!B.attributes.uv&&(ne||Oe),fog:!!D,useFog:w.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:A.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:se,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:ne&&w.map.isVideoTexture===!0&&pt.getTransfer(w.map.colorSpace)===yt,decodeVideoTextureEmissive:$&&w.emissiveMap.isVideoTexture===!0&&pt.getTransfer(w.emissiveMap.colorSpace)===yt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Bt,flipSided:w.side===pn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:We&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&w.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)y.push(C),y.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(M(y,w),S(y,w),y.push(n.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function S(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function m(w){let y=x[w.type],C;if(y){let I=Xi[y];C=Xm.clone(I.uniforms)}else C=w.uniforms;return C}function b(w,y){let C;for(let I=0,A=h.length;I<A;I++){let D=h[I];if(D.cacheKey===y){C=D,++C.usedTimes;break}}return C===void 0&&(C=new Q_(n,y,w,s),h.push(C)),C}function _(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:m,acquireProgram:b,releaseProgram:_,releaseShaderCache:E,programs:h,dispose:R}}function n2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function i2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function d0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function p0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,f,d,x,v,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:v,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,f,d,x,v,g){let p=o(u,f,d,x,v,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,x,v,g){let p=o(u,f,d,x,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||i2),i.length>1&&i.sort(f||d0),r.length>1&&r.sort(f||d0)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function r2(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new p0,n.set(i,[o])):r>=s.length?(o=new p0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function s2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Je};break;case"SpotLight":t={position:new q,direction:new q,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function o2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var a2=0;function c2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function l2(n){let e=new s2,t=o2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let r=new q,s=new vt,o=new vt;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,x=0,v=0,g=0,p=0,M=0,S=0,m=0,b=0,_=0,E=0;l.sort(c2);for(let w=0,y=l.length;w<y;w++){let C=l[w],I=C.color,A=C.intensity,D=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*A,u+=I.g*A,f+=I.b*A;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],A);E++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let te=C.shadow,J=t.get(C);J.shadowIntensity=te.intensity,J.shadowBias=te.bias,J.shadowNormalBias=te.normalBias,J.shadowRadius=te.radius,J.shadowMapSize=te.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=C.shadow.matrix,M++}i.directional[d]=z,d++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(I).multiplyScalar(A),z.distance=D,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[v]=z;let te=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,te.updateMatrices(C),C.castShadow&&_++),i.spotLightMatrix[v]=te.matrix,C.castShadow){let J=t.get(C);J.shadowIntensity=te.intensity,J.shadowBias=te.bias,J.shadowNormalBias=te.normalBias,J.shadowRadius=te.radius,J.shadowMapSize=te.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=B,m++}v++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(I).multiplyScalar(A),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=z,g++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let te=C.shadow,J=t.get(C);J.shadowIntensity=te.intensity,J.shadowBias=te.bias,J.shadowNormalBias=te.normalBias,J.shadowRadius=te.radius,J.shadowMapSize=te.mapSize,J.shadowCameraNear=te.camera.near,J.shadowCameraFar=te.camera.far,i.pointShadow[x]=J,i.pointShadowMap[x]=B,i.pointShadowMatrix[x]=C.shadow.matrix,S++}i.point[x]=z,x++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(A),z.groundColor.copy(C.groundColor).multiplyScalar(A),i.hemi[p]=z,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==S||R.numSpotShadows!==m||R.numSpotMaps!==b||R.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=m+b-_,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=E,R.directionalLength=d,R.pointLength=x,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=S,R.numSpotShadows=m,R.numSpotMaps=b,R.numLightProbes=E,i.version=a2++)}function c(l,h){let u=0,f=0,d=0,x=0,v=0,g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let S=l[p];if(S.isDirectionalLight){let m=i.directional[u];m.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),u++}else if(S.isSpotLight){let m=i.spot[d];m.position.setFromMatrixPosition(S.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let m=i.rectArea[x];m.position.setFromMatrixPosition(S.matrixWorld),m.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),m.halfWidth.set(S.width*.5,0,0),m.halfHeight.set(0,S.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let m=i.point[f];m.position.setFromMatrixPosition(S.matrixWorld),m.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let m=i.hemi[v];m.direction.setFromMatrixPosition(S.matrixWorld),m.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:i}}function m0(n){let e=new l2(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function h2(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new m0(n),e.set(r,[a])):s>=o.length?(a=new m0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var u2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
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
}`;function d2(n,e,t){let i=new Mo,r=new Ve,s=new Ve,o=new Ot,a=new yl({depthPacking:Lm}),c=new _l,l={},h=t.maxTextureSize,u={[Mi]:pn,[pn]:Mi,[Bt]:Bt},f=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:u2,fragmentShader:f2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new ct;x.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new dt(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let p=this.type;this.render=function(_,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let w=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(mr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let A=p!==Hi&&this.type===Hi,D=p===Hi&&this.type!==Hi;for(let B=0,z=_.length;B<z;B++){let te=_[B],J=te.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let ce=J.getFrameExtents();if(r.multiply(ce),s.copy(J.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ce.x),r.x=s.x*ce.x,J.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ce.y),r.y=s.y*ce.y,J.mapSize.y=s.y)),J.map===null||A===!0||D===!0){let xe=this.type!==Hi?{minFilter:Bn,magFilter:Bn}:{};J.map!==null&&J.map.dispose(),J.map=new hi(r.x,r.y,xe),J.map.texture.name=te.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let fe=J.getViewportCount();for(let xe=0;xe<fe;xe++){let se=J.getViewport(xe);o.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),I.viewport(o),J.updateMatrices(te,xe),i=J.getFrustum(),m(E,R,J.camera,te,this.type)}J.isPointLightShadow!==!0&&this.type===Hi&&M(J,R),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,y,C)};function M(_,E){let R=e.update(v);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new hi(r.x,r.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(E,null,R,f,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(E,null,R,d,v,null)}function S(_,E,R,w){let y=null,C=R.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)y=C;else if(y=R.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let I=y.uuid,A=E.uuid,D=l[I];D===void 0&&(D={},l[I]=D);let B=D[A];B===void 0&&(B=y.clone(),D[A]=B,E.addEventListener("dispose",b)),y=B}if(y.visible=E.visible,y.wireframe=E.wireframe,w===Hi?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=n.properties.get(y);I.light=R}return y}function m(_,E,R,w,y){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&y===Hi)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,_.matrixWorld);let A=e.update(_),D=_.material;if(Array.isArray(D)){let B=A.groups;for(let z=0,te=B.length;z<te;z++){let J=B[z],ce=D[J.materialIndex];if(ce&&ce.visible){let fe=S(_,ce,w,y);_.onBeforeShadow(n,_,E,R,A,fe,J),n.renderBufferDirect(R,null,A,fe,_,J),_.onAfterShadow(n,_,E,R,A,fe,J)}}}else if(D.visible){let B=S(_,D,w,y);_.onBeforeShadow(n,_,E,R,A,B,null),n.renderBufferDirect(R,null,A,B,_,null),_.onAfterShadow(n,_,E,R,A,B,null)}}let I=_.children;for(let A=0,D=I.length;A<D;A++)m(I[A],E,R,w,y)}function b(_){_.target.removeEventListener("dispose",b);for(let R in l){let w=l[R],y=_.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var p2={[Il]:Dl,[Ll]:Fl,[Ul]:kl,[ps]:Nl,[Dl]:Il,[Fl]:Ll,[kl]:Ul,[Nl]:ps};function m2(n,e){function t(){let Y=!1,Te=new Ot,Re=null,Oe=new Ot(0,0,0,0);return{setMask:function(we){Re!==we&&!Y&&(n.colorMask(we,we,we,we),Re=we)},setLocked:function(we){Y=we},setClear:function(we,_e,We,tt,Et){Et===!0&&(we*=tt,_e*=tt,We*=tt),Te.set(we,_e,We,tt),Oe.equals(Te)===!1&&(n.clearColor(we,_e,We,tt),Oe.copy(Te))},reset:function(){Y=!1,Re=null,Oe.set(-1,0,0,0)}}}function i(){let Y=!1,Te=!1,Re=null,Oe=null,we=null;return{setReversed:function(_e){if(Te!==_e){let We=e.get("EXT_clip_control");_e?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Te=_e;let tt=we;we=null,this.setClear(tt)}},getReversed:function(){return Te},setTest:function(_e){_e?W(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(_e){Re!==_e&&!Y&&(n.depthMask(_e),Re=_e)},setFunc:function(_e){if(Te&&(_e=p2[_e]),Oe!==_e){switch(_e){case Il:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Ll:n.depthFunc(n.LESS);break;case ps:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Oe=_e}},setLocked:function(_e){Y=_e},setClear:function(_e){we!==_e&&(Te&&(_e=1-_e),n.clearDepth(_e),we=_e)},reset:function(){Y=!1,Re=null,Oe=null,we=null,Te=!1}}}function r(){let Y=!1,Te=null,Re=null,Oe=null,we=null,_e=null,We=null,tt=null,Et=null;return{setTest:function(xt){Y||(xt?W(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(xt){Te!==xt&&!Y&&(n.stencilMask(xt),Te=xt)},setFunc:function(xt,or,Ni){(Re!==xt||Oe!==or||we!==Ni)&&(n.stencilFunc(xt,or,Ni),Re=xt,Oe=or,we=Ni)},setOp:function(xt,or,Ni){(_e!==xt||We!==or||tt!==Ni)&&(n.stencilOp(xt,or,Ni),_e=xt,We=or,tt=Ni)},setLocked:function(xt){Y=xt},setClear:function(xt){Et!==xt&&(n.clearStencil(xt),Et=xt)},reset:function(){Y=!1,Te=null,Re=null,Oe=null,we=null,_e=null,We=null,tt=null,Et=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],x=null,v=!1,g=null,p=null,M=null,S=null,m=null,b=null,_=null,E=new Je(0,0,0),R=0,w=!1,y=null,C=null,I=null,A=null,D=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,te=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(J)[1]),z=te>=1):J.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),z=te>=2);let ce=null,fe={},xe=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),de=new Ot().fromArray(xe),be=new Ot().fromArray(se);function me(Y,Te,Re,Oe){let we=new Uint8Array(4),_e=n.createTexture();n.bindTexture(Y,_e),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<Re;We++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(Te+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return _e}let Z={};Z[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(n.DEPTH_TEST),o.setFunc(ps),Ne(!1),Le(hf),W(n.CULL_FACE),ye(mr);function W(Y){h[Y]!==!0&&(n.enable(Y),h[Y]=!0)}function ae(Y){h[Y]!==!1&&(n.disable(Y),h[Y]=!1)}function pe(Y,Te){return u[Y]!==Te?(n.bindFramebuffer(Y,Te),u[Y]=Te,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Te),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function ve(Y,Te){let Re=d,Oe=!1;if(Y){Re=f.get(Te),Re===void 0&&(Re=[],f.set(Te,Re));let we=Y.textures;if(Re.length!==we.length||Re[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,We=we.length;_e<We;_e++)Re[_e]=n.COLOR_ATTACHMENT0+_e;Re.length=we.length,Oe=!0}}else Re[0]!==n.BACK&&(Re[0]=n.BACK,Oe=!0);Oe&&n.drawBuffers(Re)}function ne(Y){return x!==Y?(n.useProgram(Y),x=Y,!0):!1}let re={[Fr]:n.FUNC_ADD,[sm]:n.FUNC_SUBTRACT,[om]:n.FUNC_REVERSE_SUBTRACT};re[am]=n.MIN,re[cm]=n.MAX;let N={[lm]:n.ZERO,[hm]:n.ONE,[um]:n.SRC_COLOR,[Qc]:n.SRC_ALPHA,[xm]:n.SRC_ALPHA_SATURATE,[mm]:n.DST_COLOR,[dm]:n.DST_ALPHA,[fm]:n.ONE_MINUS_SRC_COLOR,[el]:n.ONE_MINUS_SRC_ALPHA,[gm]:n.ONE_MINUS_DST_COLOR,[pm]:n.ONE_MINUS_DST_ALPHA,[vm]:n.CONSTANT_COLOR,[ym]:n.ONE_MINUS_CONSTANT_COLOR,[_m]:n.CONSTANT_ALPHA,[bm]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(Y,Te,Re,Oe,we,_e,We,tt,Et,xt){if(Y===mr){v===!0&&(ae(n.BLEND),v=!1);return}if(v===!1&&(W(n.BLEND),v=!0),Y!==rm){if(Y!==g||xt!==w){if((p!==Fr||m!==Fr)&&(n.blendEquation(n.FUNC_ADD),p=Fr,m=Fr),xt)switch(Y){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFunc(n.ONE,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ff:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}M=null,S=null,b=null,_=null,E.set(0,0,0),R=0,g=Y,w=xt}return}we=we||Te,_e=_e||Re,We=We||Oe,(Te!==p||we!==m)&&(n.blendEquationSeparate(re[Te],re[we]),p=Te,m=we),(Re!==M||Oe!==S||_e!==b||We!==_)&&(n.blendFuncSeparate(N[Re],N[Oe],N[_e],N[We]),M=Re,S=Oe,b=_e,_=We),(tt.equals(E)===!1||Et!==R)&&(n.blendColor(tt.r,tt.g,tt.b,Et),E.copy(tt),R=Et),g=Y,w=!1}function Se(Y,Te){Y.side===Bt?ae(n.CULL_FACE):W(n.CULL_FACE);let Re=Y.side===pn;Te&&(Re=!Re),Ne(Re),Y.blending===ds&&Y.transparent===!1?ye(mr):ye(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let Oe=Y.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),$(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(Y){y!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),y=Y)}function Le(Y){Y!==tm?(W(n.CULL_FACE),Y!==C&&(Y===hf?n.cullFace(n.BACK):Y===nm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),C=Y}function F(Y){Y!==I&&(z&&n.lineWidth(Y),I=Y)}function $(Y,Te,Re){Y?(W(n.POLYGON_OFFSET_FILL),(A!==Te||D!==Re)&&(n.polygonOffset(Te,Re),A=Te,D=Re)):ae(n.POLYGON_OFFSET_FILL)}function G(Y){Y?W(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function oe(Y){Y===void 0&&(Y=n.TEXTURE0+B-1),ce!==Y&&(n.activeTexture(Y),ce=Y)}function ge(Y,Te,Re){Re===void 0&&(ce===null?Re=n.TEXTURE0+B-1:Re=ce);let Oe=fe[Re];Oe===void 0&&(Oe={type:void 0,texture:void 0},fe[Re]=Oe),(Oe.type!==Y||Oe.texture!==Te)&&(ce!==Re&&(n.activeTexture(Re),ce=Re),n.bindTexture(Y,Te||Z[Y]),Oe.type=Y,Oe.texture=Te)}function P(){let Y=fe[ce];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function U(){try{n.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function k(){try{n.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function V(){try{n.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function O(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Q(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function H(){try{n.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ie(){try{n.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function X(){try{n.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{n.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function he(Y){de.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),de.copy(Y))}function Ue(Y){be.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),be.copy(Y))}function De(Y,Te){let Re=l.get(Te);Re===void 0&&(Re=new WeakMap,l.set(Te,Re));let Oe=Re.get(Y);Oe===void 0&&(Oe=n.getUniformBlockIndex(Te,Y.name),Re.set(Y,Oe))}function Ee(Y,Te){let Oe=l.get(Te).get(Y);c.get(Te)!==Oe&&(n.uniformBlockBinding(Te,Oe,Y.__bindingPointIndex),c.set(Te,Oe))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ce=null,fe={},u={},f=new WeakMap,d=[],x=null,v=!1,g=null,p=null,M=null,S=null,m=null,b=null,_=null,E=new Je(0,0,0),R=0,w=!1,y=null,C=null,I=null,A=null,D=null,de.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:ae,bindFramebuffer:pe,drawBuffers:ve,useProgram:ne,setBlending:ye,setMaterial:Se,setFlipSided:Ne,setCullFace:Le,setLineWidth:F,setPolygonOffset:$,setScissorTest:G,activeTexture:oe,bindTexture:ge,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:U,texImage2D:X,texImage3D:K,updateUBOMapping:De,uniformBlockBinding:Ee,texStorage2D:H,texStorage3D:ie,texSubImage2D:k,texSubImage3D:V,compressedTexSubImage2D:O,compressedTexSubImage3D:Q,scissor:he,viewport:Ue,reset:Xe}}function g2(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,T){return d?new OffscreenCanvas(P,T):xo("canvas")}function v(P,T,U){let k=1,V=ge(P);if((V.width>U||V.height>U)&&(k=U/Math.max(V.width,V.height)),k<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let O=Math.floor(k*V.width),Q=Math.floor(k*V.height);u===void 0&&(u=x(O,Q));let H=T?x(O,Q):u;return H.width=O,H.height=Q,H.getContext("2d").drawImage(P,0,0,O,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+O+"x"+Q+")."),H}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,T,U,k,V=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let O=T;if(T===n.RED&&(U===n.FLOAT&&(O=n.R32F),U===n.HALF_FLOAT&&(O=n.R16F),U===n.UNSIGNED_BYTE&&(O=n.R8)),T===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(O=n.R8UI),U===n.UNSIGNED_SHORT&&(O=n.R16UI),U===n.UNSIGNED_INT&&(O=n.R32UI),U===n.BYTE&&(O=n.R8I),U===n.SHORT&&(O=n.R16I),U===n.INT&&(O=n.R32I)),T===n.RG&&(U===n.FLOAT&&(O=n.RG32F),U===n.HALF_FLOAT&&(O=n.RG16F),U===n.UNSIGNED_BYTE&&(O=n.RG8)),T===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(O=n.RG8UI),U===n.UNSIGNED_SHORT&&(O=n.RG16UI),U===n.UNSIGNED_INT&&(O=n.RG32UI),U===n.BYTE&&(O=n.RG8I),U===n.SHORT&&(O=n.RG16I),U===n.INT&&(O=n.RG32I)),T===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(O=n.RGB8UI),U===n.UNSIGNED_SHORT&&(O=n.RGB16UI),U===n.UNSIGNED_INT&&(O=n.RGB32UI),U===n.BYTE&&(O=n.RGB8I),U===n.SHORT&&(O=n.RGB16I),U===n.INT&&(O=n.RGB32I)),T===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),U===n.UNSIGNED_INT&&(O=n.RGBA32UI),U===n.BYTE&&(O=n.RGBA8I),U===n.SHORT&&(O=n.RGBA16I),U===n.INT&&(O=n.RGBA32I)),T===n.RGB&&(U===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(O=n.R11F_G11F_B10F)),T===n.RGBA){let Q=V?_a:pt.getTransfer(k);U===n.FLOAT&&(O=n.RGBA32F),U===n.HALF_FLOAT&&(O=n.RGBA16F),U===n.UNSIGNED_BYTE&&(O=Q===yt?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return(O===n.R16F||O===n.R32F||O===n.RG16F||O===n.RG32F||O===n.RGBA16F||O===n.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function m(P,T){let U;return P?T===null||T===Wi||T===Ro?U=n.DEPTH24_STENCIL8:T===Ri?U=n.DEPTH32F_STENCIL8:T===Ao&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wi||T===Ro?U=n.DEPTH_COMPONENT24:T===Ri?U=n.DEPTH_COMPONENT32F:T===Ao&&(U=n.DEPTH_COMPONENT16),U}function b(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Bn&&P.minFilter!==sn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function _(P){let T=P.target;T.removeEventListener("dispose",_),R(T),T.isVideoTexture&&h.delete(T)}function E(P){let T=P.target;T.removeEventListener("dispose",E),y(T)}function R(P){let T=i.get(P);if(T.__webglInit===void 0)return;let U=P.source,k=f.get(U);if(k){let V=k[T.__cacheKey];V.usedTimes--,V.usedTimes===0&&w(P),Object.keys(k).length===0&&f.delete(U)}i.remove(P)}function w(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let U=P.source,k=f.get(U);delete k[T.__cacheKey],o.memory.textures--}function y(P){let T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(T.__webglFramebuffer[k]))for(let V=0;V<T.__webglFramebuffer[k].length;V++)n.deleteFramebuffer(T.__webglFramebuffer[k][V]);else n.deleteFramebuffer(T.__webglFramebuffer[k]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[k])}else{if(Array.isArray(T.__webglFramebuffer))for(let k=0;k<T.__webglFramebuffer.length;k++)n.deleteFramebuffer(T.__webglFramebuffer[k]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let k=0;k<T.__webglColorRenderbuffer.length;k++)T.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[k]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let U=P.textures;for(let k=0,V=U.length;k<V;k++){let O=i.get(U[k]);O.__webglTexture&&(n.deleteTexture(O.__webglTexture),o.memory.textures--),i.remove(U[k])}i.remove(P)}let C=0;function I(){C=0}function A(){let P=C;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function D(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function B(P,T){let U=i.get(P);if(P.isVideoTexture&&G(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&U.__version!==P.version){let k=P.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(U,P,T);return}}else P.isExternalTexture&&(U.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+T)}function z(P,T){let U=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&U.__version!==P.version){Z(U,P,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+T)}function te(P,T){let U=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&U.__version!==P.version){Z(U,P,T);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+T)}function J(P,T){let U=i.get(P);if(P.version>0&&U.__version!==P.version){W(U,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+T)}let ce={[Ti]:n.REPEAT,[Nr]:n.CLAMP_TO_EDGE,[Oi]:n.MIRRORED_REPEAT},fe={[Bn]:n.NEAREST,[Im]:n.NEAREST_MIPMAP_NEAREST,[za]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[zl]:n.LINEAR_MIPMAP_NEAREST,[Rn]:n.LINEAR_MIPMAP_LINEAR},xe={[Nm]:n.NEVER,[Vm]:n.ALWAYS,[Fm]:n.LESS,[bf]:n.LEQUAL,[km]:n.EQUAL,[zm]:n.GEQUAL,[Om]:n.GREATER,[Bm]:n.NOTEQUAL};function se(P,T){if(T.type===Ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===sn||T.magFilter===zl||T.magFilter===za||T.magFilter===Rn||T.minFilter===sn||T.minFilter===zl||T.minFilter===za||T.minFilter===Rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ce[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ce[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ce[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,fe[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,fe[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Bn||T.minFilter!==za&&T.minFilter!==Rn||T.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function de(P,T){let U=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",_));let k=T.source,V=f.get(k);V===void 0&&(V={},f.set(k,V));let O=D(T);if(O!==P.__cacheKey){V[O]===void 0&&(V[O]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),V[O].usedTimes++;let Q=V[P.__cacheKey];Q!==void 0&&(V[P.__cacheKey].usedTimes--,Q.usedTimes===0&&w(T)),P.__cacheKey=O,P.__webglTexture=V[O].texture}return U}function be(P,T,U){return Math.floor(Math.floor(P/U)/T)}function me(P,T,U,k){let O=P.updateRanges;if(O.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,U,k,T.data);else{O.sort((K,he)=>K.start-he.start);let Q=0;for(let K=1;K<O.length;K++){let he=O[Q],Ue=O[K],De=he.start+he.count,Ee=be(Ue.start,T.width,4),Xe=be(he.start,T.width,4);Ue.start<=De+1&&Ee===Xe&&be(Ue.start+Ue.count-1,T.width,4)===Ee?he.count=Math.max(he.count,Ue.start+Ue.count-he.start):(++Q,O[Q]=Ue)}O.length=Q+1;let H=n.getParameter(n.UNPACK_ROW_LENGTH),ie=n.getParameter(n.UNPACK_SKIP_PIXELS),X=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let K=0,he=O.length;K<he;K++){let Ue=O[K],De=Math.floor(Ue.start/4),Ee=Math.ceil(Ue.count/4),Xe=De%T.width,Y=Math.floor(De/T.width),Te=Ee,Re=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(n.TEXTURE_2D,0,Xe,Y,Te,Re,U,k,T.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,H),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,X)}}function Z(P,T,U){let k=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(k=n.TEXTURE_3D);let V=de(P,T),O=T.source;t.bindTexture(k,P.__webglTexture,n.TEXTURE0+U);let Q=i.get(O);if(O.version!==Q.__version||V===!0){t.activeTexture(n.TEXTURE0+U);let H=pt.getPrimaries(pt.workingColorSpace),ie=T.colorSpace===Pi?null:pt.getPrimaries(T.colorSpace),X=T.colorSpace===Pi||H===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let K=v(T.image,!1,r.maxTextureSize);K=oe(T,K);let he=s.convert(T.format,T.colorSpace),Ue=s.convert(T.type),De=S(T.internalFormat,he,Ue,T.colorSpace,T.isVideoTexture);se(k,T);let Ee,Xe=T.mipmaps,Y=T.isVideoTexture!==!0,Te=Q.__version===void 0||V===!0,Re=O.dataReady,Oe=b(T,K);if(T.isDepthTexture)De=m(T.format===Po,T.type),Te&&(Y?t.texStorage2D(n.TEXTURE_2D,1,De,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,De,K.width,K.height,0,he,Ue,null));else if(T.isDataTexture)if(Xe.length>0){Y&&Te&&t.texStorage2D(n.TEXTURE_2D,Oe,De,Xe[0].width,Xe[0].height);for(let we=0,_e=Xe.length;we<_e;we++)Ee=Xe[we],Y?Re&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ee.width,Ee.height,he,Ue,Ee.data):t.texImage2D(n.TEXTURE_2D,we,De,Ee.width,Ee.height,0,he,Ue,Ee.data);T.generateMipmaps=!1}else Y?(Te&&t.texStorage2D(n.TEXTURE_2D,Oe,De,K.width,K.height),Re&&me(T,K,he,Ue)):t.texImage2D(n.TEXTURE_2D,0,De,K.width,K.height,0,he,Ue,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Y&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,De,Xe[0].width,Xe[0].height,K.depth);for(let we=0,_e=Xe.length;we<_e;we++)if(Ee=Xe[we],T.format!==Pn)if(he!==null)if(Y){if(Re)if(T.layerUpdates.size>0){let We=Cf(Ee.width,Ee.height,T.format,T.type);for(let tt of T.layerUpdates){let Et=Ee.data.subarray(tt*We/Ee.data.BYTES_PER_ELEMENT,(tt+1)*We/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,tt,Ee.width,Ee.height,1,he,Et)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ee.width,Ee.height,K.depth,he,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,De,Ee.width,Ee.height,K.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ee.width,Ee.height,K.depth,he,Ue,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,De,Ee.width,Ee.height,K.depth,0,he,Ue,Ee.data)}else{Y&&Te&&t.texStorage2D(n.TEXTURE_2D,Oe,De,Xe[0].width,Xe[0].height);for(let we=0,_e=Xe.length;we<_e;we++)Ee=Xe[we],T.format!==Pn?he!==null?Y?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,Ee.width,Ee.height,he,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,we,De,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Re&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ee.width,Ee.height,he,Ue,Ee.data):t.texImage2D(n.TEXTURE_2D,we,De,Ee.width,Ee.height,0,he,Ue,Ee.data)}else if(T.isDataArrayTexture)if(Y){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,De,K.width,K.height,K.depth),Re)if(T.layerUpdates.size>0){let we=Cf(K.width,K.height,T.format,T.type);for(let _e of T.layerUpdates){let We=K.data.subarray(_e*we/K.data.BYTES_PER_ELEMENT,(_e+1)*we/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,K.width,K.height,1,he,Ue,We)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,he,Ue,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,K.width,K.height,K.depth,0,he,Ue,K.data);else if(T.isData3DTexture)Y?(Te&&t.texStorage3D(n.TEXTURE_3D,Oe,De,K.width,K.height,K.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,he,Ue,K.data)):t.texImage3D(n.TEXTURE_3D,0,De,K.width,K.height,K.depth,0,he,Ue,K.data);else if(T.isFramebufferTexture){if(Te)if(Y)t.texStorage2D(n.TEXTURE_2D,Oe,De,K.width,K.height);else{let we=K.width,_e=K.height;for(let We=0;We<Oe;We++)t.texImage2D(n.TEXTURE_2D,We,De,we,_e,0,he,Ue,null),we>>=1,_e>>=1}}else if(Xe.length>0){if(Y&&Te){let we=ge(Xe[0]);t.texStorage2D(n.TEXTURE_2D,Oe,De,we.width,we.height)}for(let we=0,_e=Xe.length;we<_e;we++)Ee=Xe[we],Y?Re&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,he,Ue,Ee):t.texImage2D(n.TEXTURE_2D,we,De,he,Ue,Ee);T.generateMipmaps=!1}else if(Y){if(Te){let we=ge(K);t.texStorage2D(n.TEXTURE_2D,Oe,De,we.width,we.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Ue,K)}else t.texImage2D(n.TEXTURE_2D,0,De,he,Ue,K);g(T)&&p(k),Q.__version=O.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function W(P,T,U){if(T.image.length!==6)return;let k=de(P,T),V=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+U);let O=i.get(V);if(V.version!==O.__version||k===!0){t.activeTexture(n.TEXTURE0+U);let Q=pt.getPrimaries(pt.workingColorSpace),H=T.colorSpace===Pi?null:pt.getPrimaries(T.colorSpace),ie=T.colorSpace===Pi||Q===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let X=T.isCompressedTexture||T.image[0].isCompressedTexture,K=T.image[0]&&T.image[0].isDataTexture,he=[];for(let _e=0;_e<6;_e++)!X&&!K?he[_e]=v(T.image[_e],!0,r.maxCubemapSize):he[_e]=K?T.image[_e].image:T.image[_e],he[_e]=oe(T,he[_e]);let Ue=he[0],De=s.convert(T.format,T.colorSpace),Ee=s.convert(T.type),Xe=S(T.internalFormat,De,Ee,T.colorSpace),Y=T.isVideoTexture!==!0,Te=O.__version===void 0||k===!0,Re=V.dataReady,Oe=b(T,Ue);se(n.TEXTURE_CUBE_MAP,T);let we;if(X){Y&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,Xe,Ue.width,Ue.height);for(let _e=0;_e<6;_e++){we=he[_e].mipmaps;for(let We=0;We<we.length;We++){let tt=we[We];T.format!==Pn?De!==null?Y?Re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,0,0,tt.width,tt.height,De,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,Xe,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,0,0,tt.width,tt.height,De,Ee,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We,Xe,tt.width,tt.height,0,De,Ee,tt.data)}}}else{if(we=T.mipmaps,Y&&Te){we.length>0&&Oe++;let _e=ge(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,Xe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(K){Y?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,he[_e].width,he[_e].height,De,Ee,he[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Xe,he[_e].width,he[_e].height,0,De,Ee,he[_e].data);for(let We=0;We<we.length;We++){let Et=we[We].image[_e].image;Y?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,0,0,Et.width,Et.height,De,Ee,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,Xe,Et.width,Et.height,0,De,Ee,Et.data)}}else{Y?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,De,Ee,he[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Xe,De,Ee,he[_e]);for(let We=0;We<we.length;We++){let tt=we[We];Y?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,0,0,De,Ee,tt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,We+1,Xe,De,Ee,tt.image[_e])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),O.__version=V.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ae(P,T,U,k,V,O){let Q=s.convert(U.format,U.colorSpace),H=s.convert(U.type),ie=S(U.internalFormat,Q,H,U.colorSpace),X=i.get(T),K=i.get(U);if(K.__renderTarget=T,!X.__hasExternalTextures){let he=Math.max(1,T.width>>O),Ue=Math.max(1,T.height>>O);V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?t.texImage3D(V,O,ie,he,Ue,T.depth,0,Q,H,null):t.texImage2D(V,O,ie,he,Ue,0,Q,H,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,V,K.__webglTexture,0,F(T)):(V===n.TEXTURE_2D||V>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,V,K.__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(P,T,U){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let k=T.depthTexture,V=k&&k.isDepthTexture?k.type:null,O=m(T.stencilBuffer,V),Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=F(T);$(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,O,T.width,T.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,O,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,O,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,P)}else{let k=T.textures;for(let V=0;V<k.length;V++){let O=k[V],Q=s.convert(O.format,O.colorSpace),H=s.convert(O.type),ie=S(O.internalFormat,Q,H,O.colorSpace),X=F(T);U&&$(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,ie,T.width,T.height):$(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,ie,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ie,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=i.get(T.depthTexture);k.__renderTarget=T,(!k.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let V=k.__webglTexture,O=F(T);if(T.depthTexture.format===go)$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,V,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,V,0);else if(T.depthTexture.format===Po)$(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,V,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function ne(P){let T=i.get(P),U=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let k=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),k){let V=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,k.removeEventListener("dispose",V)};k.addEventListener("dispose",V),T.__depthDisposeCallback=V}T.__boundDepthTexture=k}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let k=P.texture.mipmaps;k&&k.length>0?ve(T.__webglFramebuffer[0],P):ve(T.__webglFramebuffer,P)}else if(U){T.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[k]),T.__webglDepthbuffer[k]===void 0)T.__webglDepthbuffer[k]=n.createRenderbuffer(),pe(T.__webglDepthbuffer[k],P,!1);else{let V=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=T.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,O)}}else{let k=P.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),pe(T.__webglDepthbuffer,P,!1);else{let V=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,O)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(P,T,U){let k=i.get(P);T!==void 0&&ae(k.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&ne(P)}function N(P){let T=P.texture,U=i.get(P),k=i.get(T);P.addEventListener("dispose",E);let V=P.textures,O=P.isWebGLCubeRenderTarget===!0,Q=V.length>1;if(Q||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=T.version,o.memory.textures++),O){U.__webglFramebuffer=[];for(let H=0;H<6;H++)if(T.mipmaps&&T.mipmaps.length>0){U.__webglFramebuffer[H]=[];for(let ie=0;ie<T.mipmaps.length;ie++)U.__webglFramebuffer[H][ie]=n.createFramebuffer()}else U.__webglFramebuffer[H]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){U.__webglFramebuffer=[];for(let H=0;H<T.mipmaps.length;H++)U.__webglFramebuffer[H]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(Q)for(let H=0,ie=V.length;H<ie;H++){let X=i.get(V[H]);X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&$(P)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let H=0;H<V.length;H++){let ie=V[H];U.__webglColorRenderbuffer[H]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[H]);let X=s.convert(ie.format,ie.colorSpace),K=s.convert(ie.type),he=S(ie.internalFormat,X,K,ie.colorSpace,P.isXRRenderTarget===!0),Ue=F(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,he,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,U.__webglColorRenderbuffer[H])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(U.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),se(n.TEXTURE_CUBE_MAP,T);for(let H=0;H<6;H++)if(T.mipmaps&&T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)ae(U.__webglFramebuffer[H][ie],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,ie);else ae(U.__webglFramebuffer[H],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){for(let H=0,ie=V.length;H<ie;H++){let X=V[H],K=i.get(X),he=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,K.__webglTexture),se(he,X),ae(U.__webglFramebuffer,P,X,n.COLOR_ATTACHMENT0+H,he,0),g(X)&&p(he)}t.unbindTexture()}else{let H=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,k.__webglTexture),se(H,T),T.mipmaps&&T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)ae(U.__webglFramebuffer[ie],P,T,n.COLOR_ATTACHMENT0,H,ie);else ae(U.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,H,0);g(T)&&p(H),t.unbindTexture()}P.depthBuffer&&ne(P)}function ye(P){let T=P.textures;for(let U=0,k=T.length;U<k;U++){let V=T[U];if(g(V)){let O=M(P),Q=i.get(V).__webglTexture;t.bindTexture(O,Q),p(O),t.unbindTexture()}}}let Se=[],Ne=[];function Le(P){if(P.samples>0){if($(P)===!1){let T=P.textures,U=P.width,k=P.height,V=n.COLOR_BUFFER_BIT,O=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=i.get(P),H=T.length>1;if(H)for(let X=0;X<T.length;X++)t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer);let ie=P.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let X=0;X<T.length;X++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(V|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(V|=n.STENCIL_BUFFER_BIT)),H){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Q.__webglColorRenderbuffer[X]);let K=i.get(T[X]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0)}n.blitFramebuffer(0,0,U,k,0,0,U,k,V,n.NEAREST),c===!0&&(Se.length=0,Ne.length=0,Se.push(n.COLOR_ATTACHMENT0+X),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Se.push(O),Ne.push(O),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),H)for(let X=0;X<T.length;X++){t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,Q.__webglColorRenderbuffer[X]);let K=i.get(T[X]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,K,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function F(P){return Math.min(r.maxSamples,P.samples)}function $(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function G(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function oe(P,T){let U=P.colorSpace,k=P.format,V=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||U!==ms&&U!==Pi&&(pt.getTransfer(U)===yt?(k!==Pn||V!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),T}function ge(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=te,this.setTextureCube=J,this.rebindTextures=re,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=$}function x2(n,e){function t(i,r=Pi){let s,o=pt.getTransfer(r);if(i===Ci)return n.UNSIGNED_BYTE;if(i===Gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pf)return n.BYTE;if(i===mf)return n.SHORT;if(i===Ao)return n.UNSIGNED_SHORT;if(i===Vl)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===Co)return n.HALF_FLOAT;if(i===vf)return n.ALPHA;if(i===yf)return n.RGB;if(i===Pn)return n.RGBA;if(i===go)return n.DEPTH_COMPONENT;if(i===Po)return n.DEPTH_STENCIL;if(i===Wl)return n.RED;if(i===Xl)return n.RED_INTEGER;if(i===_f)return n.RG;if(i===ql)return n.RG_INTEGER;if(i===Yl)return n.RGBA_INTEGER;if(i===Va||i===Ga||i===Ha||i===Wa)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Zl||i===Jl||i===Kl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===$l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Ql||i===eh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===jl||i===Ql)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===eh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===th||i===nh||i===ih||i===rh||i===sh||i===oh||i===ah||i===ch||i===lh||i===hh||i===uh||i===fh||i===dh||i===ph)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===th)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ih)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ah)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dh)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ph)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mh||i===gh||i===xh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===mh)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vh||i===yh||i===_h||i===bh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===vh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_h)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var v2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y2=`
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

}`,Vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Nt({vertexShader:v2,fragmentShader:y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gf=class extends pr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,x=null,v=typeof XRWebGLBinding<"u",g=new Vf,p={},M=t.getContextAttributes(),S=null,m=null,b=[],_=[],E=new Ve,R=null,w=new yn;w.viewport=new Ot;let y=new yn;y.viewport=new Ot;let C=[w,y],I=new Pl,A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let W=b[Z];return W===void 0&&(W=new bo,b[Z]=W),W.getTargetRaySpace()},this.getControllerGrip=function(Z){let W=b[Z];return W===void 0&&(W=new bo,b[Z]=W),W.getGripSpace()},this.getHand=function(Z){let W=b[Z];return W===void 0&&(W=new bo,b[Z]=W),W.getHandSpace()};function B(Z){let W=_.indexOf(Z.inputSource);if(W===-1)return;let ae=b[W];ae!==void 0&&(ae.update(Z.inputSource,Z.frame,l||o),ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",te);for(let Z=0;Z<b.length;Z++){let W=_[Z];W!==null&&(_[Z]=null,b[Z].disconnect(W))}A=null,D=null,g.reset();for(let Z in p)delete p[Z];e.setRenderTarget(S),d=null,f=null,u=null,r=null,m=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",z),r.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,pe=null,ve=null;M.depth&&(ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=M.stencil?Po:go,pe=M.stencil?Ro:Wi);let ne={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ne),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new hi(f.textureWidth,f.textureHeight,{format:Pn,type:Ci,depthTexture:new xs(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new hi(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(Z){for(let W=0;W<Z.removed.length;W++){let ae=Z.removed[W],pe=_.indexOf(ae);pe>=0&&(_[pe]=null,b[pe].disconnect(ae))}for(let W=0;W<Z.added.length;W++){let ae=Z.added[W],pe=_.indexOf(ae);if(pe===-1){for(let ne=0;ne<b.length;ne++)if(ne>=_.length){_.push(ae),pe=ne;break}else if(_[ne]===null){_[ne]=ae,pe=ne;break}if(pe===-1)break}let ve=b[pe];ve&&ve.connect(ae)}}let J=new q,ce=new q;function fe(Z,W,ae){J.setFromMatrixPosition(W.matrixWorld),ce.setFromMatrixPosition(ae.matrixWorld);let pe=J.distanceTo(ce),ve=W.projectionMatrix.elements,ne=ae.projectionMatrix.elements,re=ve[14]/(ve[10]-1),N=ve[14]/(ve[10]+1),ye=(ve[9]+1)/ve[5],Se=(ve[9]-1)/ve[5],Ne=(ve[8]-1)/ve[0],Le=(ne[8]+1)/ne[0],F=re*Ne,$=re*Le,G=pe/(-Ne+Le),oe=G*-Ne;if(W.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(oe),Z.translateZ(G),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ve[10]===-1)Z.projectionMatrix.copy(W.projectionMatrix),Z.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let ge=re+G,P=N+G,T=F-oe,U=$+(pe-oe),k=ye*N/P*ge,V=Se*N/P*ge;Z.projectionMatrix.makePerspective(T,U,k,V,ge,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function xe(Z,W){W===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(W.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let W=Z.near,ae=Z.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),I.near=y.near=w.near=W,I.far=y.far=w.far=ae,(A!==I.near||D!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),A=I.near,D=I.far),I.layers.mask=Z.layers.mask|6,w.layers.mask=I.layers.mask&3,y.layers.mask=I.layers.mask&5;let pe=Z.parent,ve=I.cameras;xe(I,pe);for(let ne=0;ne<ve.length;ne++)xe(ve[ne],pe);ve.length===2?fe(I,w,y):I.projectionMatrix.copy(w.projectionMatrix),se(Z,I,pe)};function se(Z,W,ae){ae===null?Z.matrix.copy(W.matrixWorld):(Z.matrix.copy(ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(W.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(W.projectionMatrix),Z.projectionMatrixInverse.copy(W.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=nl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Z){return p[Z]};let de=null;function be(Z,W){if(h=W.getViewerPose(l||o),x=W,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let pe=!1;ae.length!==I.cameras.length&&(I.cameras.length=0,pe=!0);for(let N=0;N<ae.length;N++){let ye=ae[N],Se=null;if(d!==null)Se=d.getViewport(ye);else{let Le=u.getViewSubImage(f,ye);Se=Le.viewport,N===0&&(e.setRenderTargetTextures(m,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(m))}let Ne=C[N];Ne===void 0&&(Ne=new yn,Ne.layers.enable(N),Ne.viewport=new Ot,C[N]=Ne),Ne.matrix.fromArray(ye.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(ye.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Se.x,Se.y,Se.width,Se.height),N===0&&(I.matrix.copy(Ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),pe===!0&&I.cameras.push(Ne)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let N=u.getDepthInformation(ae[0]);N&&N.isValid&&N.texture&&g.init(N,r.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let N=0;N<ae.length;N++){let ye=ae[N].camera;if(ye){let Se=p[ye];Se||(Se=new Pa,p[ye]=Se);let Ne=u.getCameraImage(ye);Se.sourceTexture=Ne}}}}for(let ae=0;ae<b.length;ae++){let pe=_[ae],ve=b[ae];pe!==null&&ve!==void 0&&ve.update(pe,W,l||o)}de&&de(Z,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),x=null}let me=new g0;me.setAnimationLoop(be),this.setAnimationLoop=function(Z){de=Z},this.dispose=function(){}}},As=new bn,_2=new vt;function b2(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Tf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,M,S,m){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,m)):p.isMeshMatcapMaterial?(s(g,p),x(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),S=M.envMap,m=M.envMapRotation;S&&(g.envMap.value=S,As.copy(m),As.x*=-1,As.y*=-1,As.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),g.envMapRotation.value.setFromMatrix4(_2.makeRotationFromEuler(As)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function S2(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){let m=S.program;i.uniformBlockBinding(M,m)}function l(M,S){let m=r[M.id];m===void 0&&(x(M),m=h(M),r[M.id]=m,M.addEventListener("dispose",g));let b=S.program;i.updateUBOMapping(M,b);let _=e.render.frame;s[M.id]!==_&&(f(M),s[M.id]=_)}function h(M){let S=u();M.__bindingPointIndex=S;let m=n.createBuffer(),b=M.__size,_=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,m),n.bufferData(n.UNIFORM_BUFFER,b,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,m),m}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let S=r[M.id],m=M.uniforms,b=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let _=0,E=m.length;_<E;_++){let R=Array.isArray(m[_])?m[_]:[m[_]];for(let w=0,y=R.length;w<y;w++){let C=R[w];if(d(C,_,w,b)===!0){let I=C.__offset,A=Array.isArray(C.value)?C.value:[C.value],D=0;for(let B=0;B<A.length;B++){let z=A[B],te=v(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,I+D,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,D),D+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,S,m,b){let _=M.value,E=S+"_"+m;if(b[E]===void 0)return typeof _=="number"||typeof _=="boolean"?b[E]=_:b[E]=_.clone(),!0;{let R=b[E];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return b[E]=_,!0}else if(R.equals(_)===!1)return R.copy(_),!0}return!1}function x(M){let S=M.uniforms,m=0,b=16;for(let E=0,R=S.length;E<R;E++){let w=Array.isArray(S[E])?S[E]:[S[E]];for(let y=0,C=w.length;y<C;y++){let I=w[y],A=Array.isArray(I.value)?I.value:[I.value];for(let D=0,B=A.length;D<B;D++){let z=A[D],te=v(z),J=m%b,ce=J%te.boundary,fe=J+ce;m+=ce,fe!==0&&b-fe<te.storage&&(m+=b-fe),I.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=m,m+=te.storage}}}let _=m%b;return _>0&&(m+=b-_),M.__size=m,M.__cache={},this}function v(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){let S=M.target;S.removeEventListener("dispose",g);let m=o.indexOf(S.__bindingPointIndex);o.splice(m,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Ah=class{constructor(e={}){let{canvas:t=Gm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,b=!1;this._outputColorSpace=Ct;let _=0,E=0,R=null,w=-1,y=null,C=new Ot,I=new Ot,A=null,D=new Je(0),B=0,z=t.width,te=t.height,J=1,ce=null,fe=null,xe=new Ot(0,0,z,te),se=new Ot(0,0,z,te),de=!1,be=new Mo,me=!1,Z=!1,W=new vt,ae=new q,pe=new Ot,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function re(){return R===null?J:1}let N=i;function ye(L,j){return t.getContext(L,j)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",we,!1),N===null){let j="webgl2";if(N=ye(j,L),N===null)throw ye(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Se,Ne,Le,F,$,G,oe,ge,P,T,U,k,V,O,Q,H,ie,X,K,he,Ue,De,Ee,Xe;function Y(){Se=new zy(N),Se.init(),De=new x2(N,Se),Ne=new Ly(N,Se,e,De),Le=new m2(N,Se),Ne.reversedDepthBuffer&&f&&Le.buffers.depth.setReversed(!0),F=new Hy(N),$=new n2,G=new g2(N,Se,Le,$,Ne,De,F),oe=new Ny(m),ge=new By(m),P=new Zg(N),Ee=new Iy(N,P),T=new Vy(N,P,F,Ee),U=new Xy(N,T,P,F),K=new Wy(N,Ne,G),H=new Uy($),k=new t2(m,oe,ge,Se,Ne,Ee,H),V=new b2(m,$),O=new r2,Q=new h2(Se),X=new Py(m,oe,ge,Le,U,d,c),ie=new d2(m,U,Ne),Xe=new S2(N,F,Ne,Le),he=new Dy(N,Se,F),Ue=new Gy(N,Se,F),F.programs=k.programs,m.capabilities=Ne,m.extensions=Se,m.properties=$,m.renderLists=O,m.shadowMap=ie,m.state=Le,m.info=F}Y();let Te=new Gf(m,N);this.xr=Te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let L=Se.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Se.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(L){L!==void 0&&(J=L,this.setSize(z,te,!1))},this.getSize=function(L){return L.set(z,te)},this.setSize=function(L,j,le=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=L,te=j,t.width=Math.floor(L*J),t.height=Math.floor(j*J),le===!0&&(t.style.width=L+"px",t.style.height=j+"px"),this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(z*J,te*J).floor()},this.setDrawingBufferSize=function(L,j,le){z=L,te=j,J=le,t.width=Math.floor(L*le),t.height=Math.floor(j*le),this.setViewport(0,0,L,j)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(xe)},this.setViewport=function(L,j,le,ue){L.isVector4?xe.set(L.x,L.y,L.z,L.w):xe.set(L,j,le,ue),Le.viewport(C.copy(xe).multiplyScalar(J).round())},this.getScissor=function(L){return L.copy(se)},this.setScissor=function(L,j,le,ue){L.isVector4?se.set(L.x,L.y,L.z,L.w):se.set(L,j,le,ue),Le.scissor(I.copy(se).multiplyScalar(J).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(L){Le.setScissorTest(de=L)},this.setOpaqueSort=function(L){ce=L},this.setTransparentSort=function(L){fe=L},this.getClearColor=function(L){return L.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(L=!0,j=!0,le=!0){let ue=0;if(L){let ee=!1;if(R!==null){let Ae=R.texture.format;ee=Ae===Yl||Ae===ql||Ae===Xl}if(ee){let Ae=R.texture.type,ke=Ae===Ci||Ae===Wi||Ae===Ao||Ae===Ro||Ae===Gl||Ae===Hl,He=X.getClearColor(),ze=X.getClearAlpha(),Ze=He.r,Ke=He.g,Ye=He.b;ke?(x[0]=Ze,x[1]=Ke,x[2]=Ye,x[3]=ze,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=Ze,v[1]=Ke,v[2]=Ye,v[3]=ze,N.clearBufferiv(N.COLOR,0,v))}else ue|=N.COLOR_BUFFER_BIT}j&&(ue|=N.DEPTH_BUFFER_BIT),le&&(ue|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),X.dispose(),O.dispose(),Q.dispose(),$.dispose(),oe.dispose(),ge.dispose(),U.dispose(),Ee.dispose(),Xe.dispose(),k.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Ni),Te.removeEventListener("sessionend",hp),es.stop()};function Re(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let L=F.autoReset,j=ie.enabled,le=ie.autoUpdate,ue=ie.needsUpdate,ee=ie.type;Y(),F.autoReset=L,ie.enabled=j,ie.autoUpdate=le,ie.needsUpdate=ue,ie.type=ee}function we(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function _e(L){let j=L.target;j.removeEventListener("dispose",_e),We(j)}function We(L){tt(L),$.remove(L)}function tt(L){let j=$.get(L).programs;j!==void 0&&(j.forEach(function(le){k.releaseProgram(le)}),L.isShaderMaterial&&k.releaseShaderCache(L))}this.renderBufferDirect=function(L,j,le,ue,ee,Ae){j===null&&(j=ve);let ke=ee.isMesh&&ee.matrixWorld.determinant()<0,He=I1(L,j,le,ue,ee);Le.setMaterial(ue,ke);let ze=le.index,Ze=1;if(ue.wireframe===!0){if(ze=T.getWireframeAttribute(le),ze===void 0)return;Ze=2}let Ke=le.drawRange,Ye=le.attributes.position,lt=Ke.start*Ze,bt=(Ke.start+Ke.count)*Ze;Ae!==null&&(lt=Math.max(lt,Ae.start*Ze),bt=Math.min(bt,(Ae.start+Ae.count)*Ze)),ze!==null?(lt=Math.max(lt,0),bt=Math.min(bt,ze.count)):Ye!=null&&(lt=Math.max(lt,0),bt=Math.min(bt,Ye.count));let zt=bt-lt;if(zt<0||zt===1/0)return;Ee.setup(ee,ue,He,le,ze);let Dt,Mt=he;if(ze!==null&&(Dt=P.get(ze),Mt=Ue,Mt.setIndex(Dt)),ee.isMesh)ue.wireframe===!0?(Le.setLineWidth(ue.wireframeLinewidth*re()),Mt.setMode(N.LINES)):Mt.setMode(N.TRIANGLES);else if(ee.isLine){let $e=ue.linewidth;$e===void 0&&($e=1),Le.setLineWidth($e*re()),ee.isLineSegments?Mt.setMode(N.LINES):ee.isLineLoop?Mt.setMode(N.LINE_LOOP):Mt.setMode(N.LINE_STRIP)}else ee.isPoints?Mt.setMode(N.POINTS):ee.isSprite&&Mt.setMode(N.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))Mt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let $e=ee._multiDrawStarts,Ft=ee._multiDrawCounts,mt=ee._multiDrawCount,Zn=ze?P.get(ze).bytesPerElement:1,Ys=$.get(ue).currentProgram.getUniforms();for(let Jn=0;Jn<mt;Jn++)Ys.setValue(N,"_gl_DrawID",Jn),Mt.render($e[Jn]/Zn,Ft[Jn])}else if(ee.isInstancedMesh)Mt.renderInstances(lt,zt,ee.count);else if(le.isInstancedBufferGeometry){let $e=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ft=Math.min(le.instanceCount,$e);Mt.renderInstances(lt,zt,Ft)}else Mt.render(lt,zt)};function Et(L,j,le){L.transparent===!0&&L.side===Bt&&L.forceSinglePass===!1?(L.side=pn,L.needsUpdate=!0,_c(L,j,le),L.side=Mi,L.needsUpdate=!0,_c(L,j,le),L.side=Bt):_c(L,j,le)}this.compile=function(L,j,le=null){le===null&&(le=L),p=Q.get(le),p.init(j),S.push(p),le.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),L!==le&&L.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let ue=new Set;return L.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ae=ee.material;if(Ae)if(Array.isArray(Ae))for(let ke=0;ke<Ae.length;ke++){let He=Ae[ke];Et(He,le,ee),ue.add(He)}else Et(Ae,le,ee),ue.add(Ae)}),p=S.pop(),ue},this.compileAsync=function(L,j,le=null){let ue=this.compile(L,j,le);return new Promise(ee=>{function Ae(){if(ue.forEach(function(ke){$.get(ke).currentProgram.isReady()&&ue.delete(ke)}),ue.size===0){ee(L);return}setTimeout(Ae,10)}Se.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let xt=null;function or(L){xt&&xt(L)}function Ni(){es.stop()}function hp(){es.start()}let es=new g0;es.setAnimationLoop(or),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(L){xt=L,Te.setAnimationLoop(L),L===null?es.stop():es.start()},Te.addEventListener("sessionstart",Ni),Te.addEventListener("sessionend",hp),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(j),j=Te.getCamera()),L.isScene===!0&&L.onBeforeRender(m,L,j,R),p=Q.get(L,S.length),p.init(j),S.push(p),W.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),be.setFromProjectionMatrix(W,Si,j.reversedDepth),Z=this.localClippingEnabled,me=H.init(this.clippingPlanes,Z),g=O.get(L,M.length),g.init(),M.push(g),Te.enabled===!0&&Te.isPresenting===!0){let Ae=m.xr.getDepthSensingMesh();Ae!==null&&pu(Ae,j,-1/0,m.sortObjects)}pu(L,j,0,m.sortObjects),g.finish(),m.sortObjects===!0&&g.sort(ce,fe),ne=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ne&&X.addToRenderList(g,L),this.info.render.frame++,me===!0&&H.beginShadows();let le=p.state.shadowsArray;ie.render(le,L,j),me===!0&&H.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=g.opaque,ee=g.transmissive;if(p.setupLights(),j.isArrayCamera){let Ae=j.cameras;if(ee.length>0)for(let ke=0,He=Ae.length;ke<He;ke++){let ze=Ae[ke];fp(ue,ee,L,ze)}ne&&X.render(L);for(let ke=0,He=Ae.length;ke<He;ke++){let ze=Ae[ke];up(g,L,ze,ze.viewport)}}else ee.length>0&&fp(ue,ee,L,j),ne&&X.render(L),up(g,L,j);R!==null&&E===0&&(G.updateMultisampleRenderTarget(R),G.updateRenderTargetMipmap(R)),L.isScene===!0&&L.onAfterRender(m,L,j),Ee.resetDefaultState(),w=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],me===!0&&H.setGlobalState(m.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function pu(L,j,le,ue){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)le=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(j);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||be.intersectsSprite(L)){ue&&pe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(W);let ke=U.update(L),He=L.material;He.visible&&g.push(L,ke,He,le,pe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||be.intersectsObject(L))){let ke=U.update(L),He=L.material;if(ue&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),pe.copy(L.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),pe.copy(ke.boundingSphere.center)),pe.applyMatrix4(L.matrixWorld).applyMatrix4(W)),Array.isArray(He)){let ze=ke.groups;for(let Ze=0,Ke=ze.length;Ze<Ke;Ze++){let Ye=ze[Ze],lt=He[Ye.materialIndex];lt&&lt.visible&&g.push(L,ke,lt,le,pe.z,Ye)}}else He.visible&&g.push(L,ke,He,le,pe.z,null)}}let Ae=L.children;for(let ke=0,He=Ae.length;ke<He;ke++)pu(Ae[ke],j,le,ue)}function up(L,j,le,ue){let ee=L.opaque,Ae=L.transmissive,ke=L.transparent;p.setupLightsView(le),me===!0&&H.setGlobalState(m.clippingPlanes,le),ue&&Le.viewport(C.copy(ue)),ee.length>0&&yc(ee,j,le),Ae.length>0&&yc(Ae,j,le),ke.length>0&&yc(ke,j,le),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function fp(L,j,le,ue){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ue.id]===void 0&&(p.state.transmissionRenderTarget[ue.id]=new hi(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?Co:Ci,minFilter:Rn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let Ae=p.state.transmissionRenderTarget[ue.id],ke=ue.viewport||C;Ae.setSize(ke.z*m.transmissionResolutionScale,ke.w*m.transmissionResolutionScale);let He=m.getRenderTarget(),ze=m.getActiveCubeFace(),Ze=m.getActiveMipmapLevel();m.setRenderTarget(Ae),m.getClearColor(D),B=m.getClearAlpha(),B<1&&m.setClearColor(16777215,.5),m.clear(),ne&&X.render(le);let Ke=m.toneMapping;m.toneMapping=gr;let Ye=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),p.setupLightsView(ue),me===!0&&H.setGlobalState(m.clippingPlanes,ue),yc(L,le,ue),G.updateMultisampleRenderTarget(Ae),G.updateRenderTargetMipmap(Ae),Se.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let bt=0,zt=j.length;bt<zt;bt++){let Dt=j[bt],Mt=Dt.object,$e=Dt.geometry,Ft=Dt.material,mt=Dt.group;if(Ft.side===Bt&&Mt.layers.test(ue.layers)){let Zn=Ft.side;Ft.side=pn,Ft.needsUpdate=!0,dp(Mt,le,ue,$e,Ft,mt),Ft.side=Zn,Ft.needsUpdate=!0,lt=!0}}lt===!0&&(G.updateMultisampleRenderTarget(Ae),G.updateRenderTargetMipmap(Ae))}m.setRenderTarget(He,ze,Ze),m.setClearColor(D,B),Ye!==void 0&&(ue.viewport=Ye),m.toneMapping=Ke}function yc(L,j,le){let ue=j.isScene===!0?j.overrideMaterial:null;for(let ee=0,Ae=L.length;ee<Ae;ee++){let ke=L[ee],He=ke.object,ze=ke.geometry,Ze=ke.group,Ke=ke.material;Ke.allowOverride===!0&&ue!==null&&(Ke=ue),He.layers.test(le.layers)&&dp(He,j,le,ze,Ke,Ze)}}function dp(L,j,le,ue,ee,Ae){L.onBeforeRender(m,j,le,ue,ee,Ae),L.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ee.onBeforeRender(m,j,le,ue,L,Ae),ee.transparent===!0&&ee.side===Bt&&ee.forceSinglePass===!1?(ee.side=pn,ee.needsUpdate=!0,m.renderBufferDirect(le,j,ue,ee,L,Ae),ee.side=Mi,ee.needsUpdate=!0,m.renderBufferDirect(le,j,ue,ee,L,Ae),ee.side=Bt):m.renderBufferDirect(le,j,ue,ee,L,Ae),L.onAfterRender(m,j,le,ue,ee,Ae)}function _c(L,j,le){j.isScene!==!0&&(j=ve);let ue=$.get(L),ee=p.state.lights,Ae=p.state.shadowsArray,ke=ee.state.version,He=k.getParameters(L,ee.state,Ae,j,le),ze=k.getProgramCacheKey(He),Ze=ue.programs;ue.environment=L.isMeshStandardMaterial?j.environment:null,ue.fog=j.fog,ue.envMap=(L.isMeshStandardMaterial?ge:oe).get(L.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,Ze===void 0&&(L.addEventListener("dispose",_e),Ze=new Map,ue.programs=Ze);let Ke=Ze.get(ze);if(Ke!==void 0){if(ue.currentProgram===Ke&&ue.lightsStateVersion===ke)return mp(L,He),Ke}else He.uniforms=k.getUniforms(L),L.onBeforeCompile(He,m),Ke=k.acquireProgram(He,ze),Ze.set(ze,Ke),ue.uniforms=He.uniforms;let Ye=ue.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ye.clippingPlanes=H.uniform),mp(L,He),ue.needsLights=L1(L),ue.lightsStateVersion=ke,ue.needsLights&&(Ye.ambientLightColor.value=ee.state.ambient,Ye.lightProbe.value=ee.state.probe,Ye.directionalLights.value=ee.state.directional,Ye.directionalLightShadows.value=ee.state.directionalShadow,Ye.spotLights.value=ee.state.spot,Ye.spotLightShadows.value=ee.state.spotShadow,Ye.rectAreaLights.value=ee.state.rectArea,Ye.ltc_1.value=ee.state.rectAreaLTC1,Ye.ltc_2.value=ee.state.rectAreaLTC2,Ye.pointLights.value=ee.state.point,Ye.pointLightShadows.value=ee.state.pointShadow,Ye.hemisphereLights.value=ee.state.hemi,Ye.directionalShadowMap.value=ee.state.directionalShadowMap,Ye.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ye.spotShadowMap.value=ee.state.spotShadowMap,Ye.spotLightMatrix.value=ee.state.spotLightMatrix,Ye.spotLightMap.value=ee.state.spotLightMap,Ye.pointShadowMap.value=ee.state.pointShadowMap,Ye.pointShadowMatrix.value=ee.state.pointShadowMatrix),ue.currentProgram=Ke,ue.uniformsList=null,Ke}function pp(L){if(L.uniformsList===null){let j=L.currentProgram.getUniforms();L.uniformsList=Lo.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function mp(L,j){let le=$.get(L);le.outputColorSpace=j.outputColorSpace,le.batching=j.batching,le.batchingColor=j.batchingColor,le.instancing=j.instancing,le.instancingColor=j.instancingColor,le.instancingMorph=j.instancingMorph,le.skinning=j.skinning,le.morphTargets=j.morphTargets,le.morphNormals=j.morphNormals,le.morphColors=j.morphColors,le.morphTargetsCount=j.morphTargetsCount,le.numClippingPlanes=j.numClippingPlanes,le.numIntersection=j.numClipIntersection,le.vertexAlphas=j.vertexAlphas,le.vertexTangents=j.vertexTangents,le.toneMapping=j.toneMapping}function I1(L,j,le,ue,ee){j.isScene!==!0&&(j=ve),G.resetTextureUnits();let Ae=j.fog,ke=ue.isMeshStandardMaterial?j.environment:null,He=R===null?m.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ms,ze=(ue.isMeshStandardMaterial?ge:oe).get(ue.envMap||ke),Ze=ue.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Ke=!!le.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ye=!!le.morphAttributes.position,lt=!!le.morphAttributes.normal,bt=!!le.morphAttributes.color,zt=gr;ue.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(zt=m.toneMapping);let Dt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Mt=Dt!==void 0?Dt.length:0,$e=$.get(ue),Ft=p.state.lights;if(me===!0&&(Z===!0||L!==y)){let An=L===y&&ue.id===w;H.setState(ue,L,An)}let mt=!1;ue.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Ft.state.version||$e.outputColorSpace!==He||ee.isBatchedMesh&&$e.batching===!1||!ee.isBatchedMesh&&$e.batching===!0||ee.isBatchedMesh&&$e.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&$e.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&$e.instancing===!1||!ee.isInstancedMesh&&$e.instancing===!0||ee.isSkinnedMesh&&$e.skinning===!1||!ee.isSkinnedMesh&&$e.skinning===!0||ee.isInstancedMesh&&$e.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&$e.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&$e.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&$e.instancingMorph===!1&&ee.morphTexture!==null||$e.envMap!==ze||ue.fog===!0&&$e.fog!==Ae||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==H.numPlanes||$e.numIntersection!==H.numIntersection)||$e.vertexAlphas!==Ze||$e.vertexTangents!==Ke||$e.morphTargets!==Ye||$e.morphNormals!==lt||$e.morphColors!==bt||$e.toneMapping!==zt||$e.morphTargetsCount!==Mt)&&(mt=!0):(mt=!0,$e.__version=ue.version);let Zn=$e.currentProgram;mt===!0&&(Zn=_c(ue,j,ee));let Ys=!1,Jn=!1,sa=!1,kt=Zn.getUniforms(),si=$e.uniforms;if(Le.useProgram(Zn.program)&&(Ys=!0,Jn=!0,sa=!0),ue.id!==w&&(w=ue.id,Jn=!0),Ys||y!==L){Le.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),kt.setValue(N,"projectionMatrix",L.projectionMatrix),kt.setValue(N,"viewMatrix",L.matrixWorldInverse);let Fn=kt.map.cameraPosition;Fn!==void 0&&Fn.setValue(N,ae.setFromMatrixPosition(L.matrixWorld)),Ne.logarithmicDepthBuffer&&kt.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&kt.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),y!==L&&(y=L,Jn=!0,sa=!0)}if(ee.isSkinnedMesh){kt.setOptional(N,ee,"bindMatrix"),kt.setOptional(N,ee,"bindMatrixInverse");let An=ee.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),kt.setValue(N,"boneTexture",An.boneTexture,G))}ee.isBatchedMesh&&(kt.setOptional(N,ee,"batchingTexture"),kt.setValue(N,"batchingTexture",ee._matricesTexture,G),kt.setOptional(N,ee,"batchingIdTexture"),kt.setValue(N,"batchingIdTexture",ee._indirectTexture,G),kt.setOptional(N,ee,"batchingColorTexture"),ee._colorsTexture!==null&&kt.setValue(N,"batchingColorTexture",ee._colorsTexture,G));let oi=le.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&K.update(ee,le,Zn),(Jn||$e.receiveShadow!==ee.receiveShadow)&&($e.receiveShadow=ee.receiveShadow,kt.setValue(N,"receiveShadow",ee.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(si.envMap.value=ze,si.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&j.environment!==null&&(si.envMapIntensity.value=j.environmentIntensity),Jn&&(kt.setValue(N,"toneMappingExposure",m.toneMappingExposure),$e.needsLights&&D1(si,sa),Ae&&ue.fog===!0&&V.refreshFogUniforms(si,Ae),V.refreshMaterialUniforms(si,ue,J,te,p.state.transmissionRenderTarget[L.id]),Lo.upload(N,pp($e),si,G)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Lo.upload(N,pp($e),si,G),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&kt.setValue(N,"center",ee.center),kt.setValue(N,"modelViewMatrix",ee.modelViewMatrix),kt.setValue(N,"normalMatrix",ee.normalMatrix),kt.setValue(N,"modelMatrix",ee.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let An=ue.uniformsGroups;for(let Fn=0,mu=An.length;Fn<mu;Fn++){let ts=An[Fn];Xe.update(ts,Zn),Xe.bind(ts,Zn)}}return Zn}function D1(L,j){L.ambientLightColor.needsUpdate=j,L.lightProbe.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function L1(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(L,j,le){let ue=$.get(L);ue.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),$.get(L.texture).__webglTexture=j,$.get(L.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:le,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,j){let le=$.get(L);le.__webglFramebuffer=j,le.__useDefaultFramebuffer=j===void 0};let U1=N.createFramebuffer();this.setRenderTarget=function(L,j=0,le=0){R=L,_=j,E=le;let ue=!0,ee=null,Ae=!1,ke=!1;if(L){let ze=$.get(L);if(ze.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(N.FRAMEBUFFER,null),ue=!1;else if(ze.__webglFramebuffer===void 0)G.setupRenderTarget(L);else if(ze.__hasExternalTextures)G.rebindTextures(L,$.get(L.texture).__webglTexture,$.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ye=L.depthTexture;if(ze.__boundDepthTexture!==Ye){if(Ye!==null&&$.has(Ye)&&(L.width!==Ye.image.width||L.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(L)}}let Ze=L.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(ke=!0);let Ke=$.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ke[j])?ee=Ke[j][le]:ee=Ke[j],Ae=!0):L.samples>0&&G.useMultisampledRTT(L)===!1?ee=$.get(L).__webglMultisampledFramebuffer:Array.isArray(Ke)?ee=Ke[le]:ee=Ke,C.copy(L.viewport),I.copy(L.scissor),A=L.scissorTest}else C.copy(xe).multiplyScalar(J).floor(),I.copy(se).multiplyScalar(J).floor(),A=de;if(le!==0&&(ee=U1),Le.bindFramebuffer(N.FRAMEBUFFER,ee)&&ue&&Le.drawBuffers(L,ee),Le.viewport(C),Le.scissor(I),Le.setScissorTest(A),Ae){let ze=$.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+j,ze.__webglTexture,le)}else if(ke){let ze=j;for(let Ze=0;Ze<L.textures.length;Ze++){let Ke=$.get(L.textures[Ze]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ze,Ke.__webglTexture,le,ze)}}else if(L!==null&&le!==0){let ze=$.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ze.__webglTexture,le)}w=-1},this.readRenderTargetPixels=function(L,j,le,ue,ee,Ae,ke,He=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=$.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(ze=ze[ke]),ze){Le.bindFramebuffer(N.FRAMEBUFFER,ze);try{let Ze=L.textures[He],Ke=Ze.format,Ye=Ze.type;if(!Ne.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=L.width-ue&&le>=0&&le<=L.height-ee&&(L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He),N.readPixels(j,le,ue,ee,De.convert(Ke),De.convert(Ye),Ae))}finally{let Ze=R!==null?$.get(R).__webglFramebuffer:null;Le.bindFramebuffer(N.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,j,le,ue,ee,Ae,ke,He=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=$.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(ze=ze[ke]),ze)if(j>=0&&j<=L.width-ue&&le>=0&&le<=L.height-ee){Le.bindFramebuffer(N.FRAMEBUFFER,ze);let Ze=L.textures[He],Ke=Ze.format,Ye=Ze.type;if(!Ne.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.bufferData(N.PIXEL_PACK_BUFFER,Ae.byteLength,N.STREAM_READ),L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He),N.readPixels(j,le,ue,ee,De.convert(Ke),De.convert(Ye),0);let bt=R!==null?$.get(R).__webglFramebuffer:null;Le.bindFramebuffer(N.FRAMEBUFFER,bt);let zt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Hm(N,zt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ae),N.deleteBuffer(lt),N.deleteSync(zt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,j=null,le=0){let ue=Math.pow(2,-le),ee=Math.floor(L.image.width*ue),Ae=Math.floor(L.image.height*ue),ke=j!==null?j.x:0,He=j!==null?j.y:0;G.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,le,0,0,ke,He,ee,Ae),Le.unbindTexture()};let N1=N.createFramebuffer(),F1=N.createFramebuffer();this.copyTextureToTexture=function(L,j,le=null,ue=null,ee=0,Ae=null){Ae===null&&(ee!==0?(vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=ee,ee=0):Ae=0);let ke,He,ze,Ze,Ke,Ye,lt,bt,zt,Dt=L.isCompressedTexture?L.mipmaps[Ae]:L.image;if(le!==null)ke=le.max.x-le.min.x,He=le.max.y-le.min.y,ze=le.isBox3?le.max.z-le.min.z:1,Ze=le.min.x,Ke=le.min.y,Ye=le.isBox3?le.min.z:0;else{let oi=Math.pow(2,-ee);ke=Math.floor(Dt.width*oi),He=Math.floor(Dt.height*oi),L.isDataArrayTexture?ze=Dt.depth:L.isData3DTexture?ze=Math.floor(Dt.depth*oi):ze=1,Ze=0,Ke=0,Ye=0}ue!==null?(lt=ue.x,bt=ue.y,zt=ue.z):(lt=0,bt=0,zt=0);let Mt=De.convert(j.format),$e=De.convert(j.type),Ft;j.isData3DTexture?(G.setTexture3D(j,0),Ft=N.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(G.setTexture2DArray(j,0),Ft=N.TEXTURE_2D_ARRAY):(G.setTexture2D(j,0),Ft=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,j.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,j.unpackAlignment);let mt=N.getParameter(N.UNPACK_ROW_LENGTH),Zn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ys=N.getParameter(N.UNPACK_SKIP_PIXELS),Jn=N.getParameter(N.UNPACK_SKIP_ROWS),sa=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Dt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Dt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ze),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye);let kt=L.isDataArrayTexture||L.isData3DTexture,si=j.isDataArrayTexture||j.isData3DTexture;if(L.isDepthTexture){let oi=$.get(L),An=$.get(j),Fn=$.get(oi.__renderTarget),mu=$.get(An.__renderTarget);Le.bindFramebuffer(N.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Le.bindFramebuffer(N.DRAW_FRAMEBUFFER,mu.__webglFramebuffer);for(let ts=0;ts<ze;ts++)kt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$.get(L).__webglTexture,ee,Ye+ts),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$.get(j).__webglTexture,Ae,zt+ts)),N.blitFramebuffer(Ze,Ke,ke,He,lt,bt,ke,He,N.DEPTH_BUFFER_BIT,N.NEAREST);Le.bindFramebuffer(N.READ_FRAMEBUFFER,null),Le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ee!==0||L.isRenderTargetTexture||$.has(L)){let oi=$.get(L),An=$.get(j);Le.bindFramebuffer(N.READ_FRAMEBUFFER,N1),Le.bindFramebuffer(N.DRAW_FRAMEBUFFER,F1);for(let Fn=0;Fn<ze;Fn++)kt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,oi.__webglTexture,ee,Ye+Fn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,oi.__webglTexture,ee),si?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,An.__webglTexture,Ae,zt+Fn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,An.__webglTexture,Ae),ee!==0?N.blitFramebuffer(Ze,Ke,ke,He,lt,bt,ke,He,N.COLOR_BUFFER_BIT,N.NEAREST):si?N.copyTexSubImage3D(Ft,Ae,lt,bt,zt+Fn,Ze,Ke,ke,He):N.copyTexSubImage2D(Ft,Ae,lt,bt,Ze,Ke,ke,He);Le.bindFramebuffer(N.READ_FRAMEBUFFER,null),Le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else si?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(Ft,Ae,lt,bt,zt,ke,He,ze,Mt,$e,Dt.data):j.isCompressedArrayTexture?N.compressedTexSubImage3D(Ft,Ae,lt,bt,zt,ke,He,ze,Mt,Dt.data):N.texSubImage3D(Ft,Ae,lt,bt,zt,ke,He,ze,Mt,$e,Dt):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ae,lt,bt,ke,He,Mt,$e,Dt.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ae,lt,bt,Dt.width,Dt.height,Mt,Dt.data):N.texSubImage2D(N.TEXTURE_2D,Ae,lt,bt,ke,He,Mt,$e,Dt);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Zn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ys),N.pixelStorei(N.UNPACK_SKIP_ROWS,Jn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,sa),Ae===0&&j.generateMipmaps&&N.generateMipmap(Ft),Le.unbindTexture()},this.initRenderTarget=function(L){$.get(L).__webglFramebuffer===void 0&&G.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?G.setTextureCube(L,0):L.isData3DTexture?G.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?G.setTexture2DArray(L,0):G.setTexture2D(L,0),Le.unbindTexture()},this.resetState=function(){_=0,E=0,R=null,Le.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};function M2(n){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new kr(e.map(s=>new Ve(...s)),32),i=new Nt({uniforms:n,vertexShader:`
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
   }`}),r=new Gi(t,i,48);return r.castShadow=!0,r}function T2(n){let e=new Ss().copy(new an(1,1)),t=1392;e.setAttribute("source",new Ai(new Float32Array(t*4),4)),e.setAttribute("kind",new Ai(new Float32Array(t),1));let i=new Nt({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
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
   }`}),r=new dt(e,i);return r.renderOrder=3,r}function w2(){let n=2156,e=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,t=256,i=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,c,l){a*=l/t,c*=l/t;let h=a|0,u=c|0,f=h+1&l-1,d=u+1&l-1,x=a-h,v=c-u;return x*=x*(3-2*x),v*=v*(3-2*v),(i[u*t+h]*(1-x)+i[u*t+f]*x)*(1-v)+(i[d*t+h]*(1-x)+i[d*t+f]*x)*v}for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=(a*t+c)*4;r[l]=255*(.51*s(c,a,8)+.26*s(c,a,16)+.14*s(c,a,32)+.06*s(c,a,64)+.03*s(c,a,128)),r[l+1]=255*s(c,a,64),r[l+2]=255*e(),r[l+3]=255}let o=new Ei(r,t,t);return o.wrapS=o.wrapT=Ti,o.generateMipmaps=!0,o.magFilter=sn,o.minFilter=Rn,o.needsUpdate=!0,o}function E2(n){let e=new Nt({uniforms:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new Gi(new an(4,4).rotateX(-Math.PI/2),e,48)}function b0(n){let e={clock:{value:0},noiseMap:{value:w2()}},t=M2(e),i=T2(e),r=E2(e);for(let c of[t,i,r])c.frustumCulled=!1,n.add(c);let s=[];function o(c,l,h){for(let u=0;u<h;u++){let f=c+(u===2?-.82:u===1?.91:0),d=ht(f)+l*(At(f)+.5+(u===1?.37:u===2?.72:0)),x=Ce(d,f),v=3.85*Math.sin(d*17.3+f*.8),g=new vt().makeRotationY(v).setPosition(d,x,-f),p=Ce(d+.5,f)-Ce(d-.5,f),M=Ce(d,f-.5)-Ce(d,f+.5),S=new vt().set(1,0,0,d,p,1,M,x+.055,0,0,1,-f,0,0,0,1);s.push({x:d,y:x,s:f,seed:v,drum:g,spill:S})}}for(let c of[6,28,43,57.5,102,125,173])o(c,-1,c===6||c===102?3:2);for(let c of[14.25,32,42,80,124,185])o(c,1,c===14.25?3:2);for(let c=298;c<Ut;c+=Math.round(145+55*Math.sin(c*8)))Math.abs(c-Math.round(c/1e3)*1e3)>25&&o(c,c%2?1:-1,c%3===1?3:2);for(let c=1e3;c<=Ut;c+=1e3)for(let l of[-1,1])o(c-4,l,2);s.sort((c,l)=>c.s-l.s);let a=-1/0;return(c,l,h)=>{if(h>0&&(e.clock.value+=h),Math.abs(l.s-a)<8)return;a=l.s;let u=0,f=0,{source:d,kind:x}=i.geometry.attributes;for(let v of s){let{x:g,y:p,s:M,seed:S,drum:m,spill:b}=v;if(!(M<l.s-46)){if(M>l.s+168)break;t.setMatrixAt(u,m),r.setMatrixAt(u,b),u++;for(let _=-12;_<=16;_++)d.setXYZW(f,g,p+.99,-M,S),x.setX(f++,_)}}t.count=r.count=u,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,i.geometry.instanceCount=f,d.needsUpdate=x.needsUpdate=!0}}var{PI:Rh,sin:Ya,cos:Oo,sqrt:M0,abs:A2,min:T0,max:Ph}=Math,No=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Bo(n,e){let t=0;for(;t<No.length-2&&No[t+1][0]<n;)t++;let i=No[t],r=No[t+1],s=No[t-1]||i,o=No[t+2]||r,a=r[0]-i[0],c=Ph(0,T0(1,(n-i[0])/a)),l=(r[e]-s[e])/(r[0]-s[0]),h=(o[e]-i[e])/(o[0]-i[0]);return i[e]+(r[e]-i[e])*c*c*(3-2*c)+a*c*(1-c)*(l*(1-c)-h*c)}function S0(n,e,t){let i=[],r=[],s=[];for(let a=0;a<=e;a++)for(let c=0;c<=n;c++){i.push(...t(c/n,a/e)),s.push(c/n,a/e);let l=a*(n+1)+c;a&&c&&r.push(l-n-2,l-1,l,l-n-2,l,l-n-1)}let o=new ct;return o.setAttribute("position",new et(i,3)),o.setAttribute("uv",new et(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Wn(n,e,t,i=0){let r=Bo(e,2),s=Bo(e,3),o=t>0?s*(1-.112*t)*M0(Ph(0,1-t**5)):s*(1+.13*t**3);return[n*(o+i),r+t*(t>0?Bo(e,1)-r:.746),e]}function $a(n,e,t=0){let i=Oo(e*Rh/2),r=Bo(n,2);return[Math.sign(e)*Bo(n,3)*(1-.112*i)*M0(Ph(0,1-i**5)),r+(Bo(n,1)-r)*i+t,n]}function ti(n,e){return Array.from({length:n+1},(t,i)=>e(i/n))}function Xt(n,e,t,i,r=6){let s=new Qn(i.map(o=>new q(...o)));n.put(new Or(s,r,t,6,!1),e,0,0,0)}function xr(n,e,t,i,r,s,o,a,c=0){n.put(new Gn(1,18,10).scale(s,o,a),e,t,i,r,c)}function Fo(n,e,t,i,r,s,o,a,c=0){let l=new wt(s,a,6,32).scale(1,o/s,1);n.put(l,e,t,i,r,c)}var cn=12630706,vr=14868958,In=921619,ko=2303272,Ii=4802631,C2=[13555164,1053466,10790828,14248740,1255760],R2=[47103,16721184,16763648,16759884,16773071],P2=["526","71","13","27","88"];function w0(n,{kit:e,metal:t,paint:i,lacquer:r,nickel:s,bulb:o,glass:a}){let c=new dn,l=e(),h=e(),u=e(),f=e(),d=e(),x=e(),v=C2[n],g=R2[n],p=n===1||n===4,M=n===1||n===3?1.37:1.327,S=(y,C,I,A,D)=>y.put(S0(I,A,D),C,0,0,0);S(l,v,32,54,(y,C)=>$a(-1.84+3.37*C,2*y-1));function m(y,C,I){S(d,1582127,C,I,y);for(let A of[D=>y(D,0),D=>y(D,1),D=>y(0,D),D=>y(1,D)]){let D=ti(12,A);Xt(u,In,.016,D,12),Xt(h,n===1?Ii:cn,.007,D.map(([B,z,te])=>[B*1.01,z+.011,te*1.007]),12)}}for(let y of[-1,1]){let C=y>0;m((I,A)=>{let D=2*I-1,B=2*A-1,z=C?1.164+.191*B*(1-.23*D**6)-.077*D*D:-.578+.171*B*(1-.14*D**8)+.108*D*D;return $a(z,D*(C?.367:.418)*(1-.068*B**6),.014)},24,10)}for(let y=-16;y<=16;y++){let C=y/16;Xt(u,In,.009,ti(4,I=>$a(1.391-.063*C*C+.095*I,C*.37,.009)),4)}Xt(h,cn,.009,ti(14,y=>$a(-1.836+1.03*y,0,.007)),18),u.box(In,0,.606,-.071,1.08,.347,2.95),u.box(ko,0,.993,.012,1.02,.477,2.87),h.box(Ii,0,.419,-.12,.91,.053,2.86),S(l,v,20,6,(y,C)=>{let I=2*y-1;return[I*(.253+.112*C),.908-.068*C+.036*(1-I*I),-1.843+.048*I*I-.026*C]}),u.box(In,0,.869,-1.691,.73,.154,.281),h.bar(cn,.057,[0,.993,-1.828],[0,.996,-1.86],24),u.bar(In,.047,[0,.996,-1.859],[0,.998,-1.863],24),h.bar(vr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),S(l,v,18,5,(y,C)=>{let I=$a(1.53,2*y-1);return[I[0],I[1]*(1-C)+C*1.083,1.527]});let b=document.createElement("canvas");b.width=1024,b.height=512;let _=b.getContext("2d");_.fillStyle=p?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(P2[n],0,13,972);let E=new Vn(b);E.colorSpace=Ct,E.anisotropy=8;let R=new Wt({map:E,side:Bt,alphaTest:.47,roughness:.41,metalness:.31});for(let y of[-1,1]){if(S(l,v,40,10,(D,B)=>{let z=-1.84+3.37*D,te=T0(1,Ph(0,(A2(z)-.61)/.48)),J=Wn(y,z,-B*(1-.74*te));return J[0]-=y*te*B*.116,J}),u.box(ko,y*.548,.773,-.126,.065,.504,2.456),Xt(u,ko,.022,ti(10,D=>Wn(y,-.587+1.15*D,-.97,.003)),11),Xt(h,cn,.009,ti(10,D=>Wn(y,-.587+1.15*D,-.915,.003)),11),n===2||n===3||n===4)for(let D=0;D<4;D++){let B=.054*D;Xt(u,In,.021,ti(5,z=>Wn(y,.409+B+(.338-B)*z,-.083-1.66*B,.024)),7),Xt(h,Ii,.008,ti(5,z=>Wn(y,.409+B+(.338-B)*z,-.055-1.66*B,.025)),7)}m((D,B)=>{let z=.045*(2*B-1)**6,te=-.675+.882*D+(.319*B+z)*(1-D)-z*D;return Wn(y,te,.064+.768*B-.025*(2*D-1)**8*(2*B-1),.013)},16,9),m((D,B)=>{let z=.067*(2*B-1)**6,te=.276+.698*D+(.048*B+z)*(1-D)-(.212*B*B+z)*D;return Wn(y,te,.069+.734*B-.07*D*D*B,.013)},16,9);let C=(D,B,z,te,J,ce,fe)=>S(f,D,24,2,(xe,se)=>Wn(y,B+z*xe,te+(J-te)*xe+ce*(se-.5)*(.2+.8*xe),fe));C(p?12501951:In,-.61,1.42,-.895,-.122,.29,.006),C(g,-.62,1.465,-.94,-.31,.067,.009),C(p?Ii:ko,-.448,1.221,-.944,-.458,.086,.006);let I=new dt(S0(14,7,(D,B)=>Wn(y,-.21-y*(D-.5)*.63,-.525+B*.453,.012)),R);I.receiveShadow=!0,c.add(I);for(let D of[-.66,.236])Xt(u,1512730,.006,ti(9,B=>Wn(y,D,-.964*B,.012)),9);Xt(h,p?Ii:cn,.009,ti(22,D=>Wn(y,-1.35+2.537*D,0,.005)),22),h.bar(vr,.018,Wn(y,.067,-.102,.034),Wn(y,.19,-.102,.04)),h.bar(cn,.014,Wn(y,-.51,.122),[.945*y,1.464,-.527]),xr(h,v,.971*y,1.48,-.527,.078,.061,.043),xr(d,7506578,.971*y,1.48,-.494,.066,.051,.012),h.bar(cn,.043,[y*.73,.512,-.757],[y*.73,.512,.757],12);for(let D of[-1,1]){let B=(z,te)=>{let J=(z-.5)*2.52,ce=.455+.523*te-.083*(2*z-1)**4;return[y*ce,.665+(.646-.082*te**4-.055*(1-te)**4)*Oo(J),D*(M+.628*Ya(J))]};S(l,v,26,10,B),Xt(h,p?Ii:cn,.012,ti(26,z=>B(z,1)),26),S(f,In,21,5,(z,te)=>{let J=B(z,te);return J[1]-=.021,J}),Xt(h,Ii,.014,ti(18,z=>B(z,.993)).map(([z,te,J])=>[z,te-.017,J]),18),Xt(u,In,.023,ti(26,z=>B(z,.02)),26);for(let z of[0,1])Xt(h,Ii,.014,ti(10,te=>B(z,te)),10);h.bar(Ii,.032,[y*.5,.785,D*M],[y*.62,D<0?1.073:1.178,D*(M+.119)])}let A=.737*y;xr(u,In,A,1.015,-1.718,.14,.133,.158),xr(l,v,A,1.045,-1.802,.193,.193,.193),xr(h,vr,A,1.05,-1.916,.181,.181,.094,.18),xr(d,1382174,A,1.057,-1.955,.153,.153,.071,.18),Fo(h,cn,A,1.051,-1.98,.165,.165,.013,.18),Fo(x,16775393,A,1.064,-2.001,.122,.122,.012,.18),x.bar(16775919,.009,[A-.096,1.07,-2.028],[A+.096,1.07,-2.028]),xr(u,In,A,1.017,1.722,.129,.126,.154,-.45),xr(l,v,A,1.037,1.806,.141,.182,.149,-.45),xr(u,3671045,A,1.059,1.948,.103,.166,.046,-.45),Fo(x,16717576,A,1.077,1.987,.072,.117,.012,-.45),Fo(x,16740676,A,1.08,1.991,.073,.117,.004,-.45)}h.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let y=-2;y<=2;y++)u.bar(In,.045,[y*.152,.727,-1.942],[y*.152,.762,-2.001],14),h.bar(cn,.012,[y*.152,.586,-1.837],[y*.152,.586,-1.886],6);Xt(h,cn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let y of[-1,1])Xt(h,cn,.034,[[y*.413,.472,-1.314],[y*.448,.497,-1.759],[y*.474,.813,-2.01],[y*.46,1.005,-2.01]],13);u.box(ko,0,.79,1.467,.94,.56,.22),h.box(7630694,0,.632,1.607,.614,.396,.263);for(let y=-5;y<=5;y++)h.box(cn,y*.047,.632,1.751,.012,.305,.042);let w=(y,C,I,A,D,B=24)=>y.bar(C,I,[0,.99,A],[0,.99,A+D],B);w(h,Ii,.284,1.47,.236),w(u,In,.257,1.694,.018),Fo(h,vr,0,.99,1.71,.27,.27,.014);for(let y=0;y<13;y++){let C=2*Rh*y/13;h.box(y%3?10392969:cn,.157*Oo(C),.99+.157*Ya(C),1.725,.19,.018,.055,.61,0,C+.165)}w(h,8749176,.094,1.705,.077),w(u,ko,.068,1.776,.011),w(h,vr,.041,1.78,.03,8);for(let y of[-1,1]){let C=y*.389;for(let I=0;I<4;I++){let A=Rh*(I+.5)/4;h.bar(vr,.013,[y*.269*Ya(A),.99+.269*Oo(A),1.707],[y*.269*Ya(A),.99+.269*Oo(A),1.734],6)}for(let I=0;I<2;I++){let A=C+y*.038*I;Xt(u,1315348,.013,[[A,.698,1.731],[y*.501,.812,1.668],[y*.509,1.036,1.535],[y*.291,1.091+.025*I,1.511]],10)}for(let I=0;I<5;I++)h.box(9997182,.077*y,.427+I*.037,1.748,.138,.012,.088);h.box(5854548,C,.731,1.595,.226,.245,.22);for(let I=0;I<6;I++)h.box(cn,C,.624+I*.041,1.606,.262,.013,.236);u.bar(In,.104,[C,1.034,1.564],[C,1.211,1.564],16);for(let I=0;I<16;I++){let A=I*Rh/8,D=C+.102*Ya(A),B=1.564+.102*Oo(A);h.bar(7893092,.008,[D,1.039,B],[D,1.215,B],5)}for(let I of[1.038,1.215])h.bar(vr,.115,[C,I,1.564],[C,I+.021,1.564],18);for(let I=0;I<2;I++){let A=y*(.427-.114*I);Xt(h,I?10583896:9926753,.04,[[A,.661,1.523],[A,.48,1.715],[A*.39,.453+.083*I,1.85],[A*.37,.645+.081*I,1.861],[C,.79,1.702],[C,.917,1.65]],22)}h.bar(7563614,.098,[C,.938,1.532],[y*.377,.937,1.877],20),Fo(h,vr,y*.377,.937,1.877,.092,.092,.012),u.bar(In,.084,[y*.377,.937,1.86],[y*.377,.937,1.881],20),Xt(h,cn,.034,[[y*.565,.795,1.345],[y*.531,.684,1.7],[y*.391,.463,1.941],[y*.27,.441,1.958],[0,.441,1.954]],13),h.bar(cn,.035,[y*.48,.503,1.341],[y*.34,.442,1.944]),Xt(h,vr,.028,[[y*.475,.588,1.822],[y*.362,.767,1.913],[y*.281,.79,1.925],[0,.79,1.932]],12),h.bar(Ii,.023,[y*.32,.791,1.925],[y*.359,.44,1.944]);for(let I=0;I<3;I++)h.bar(cn,.013,[y*.44,.505+I*.11,1.681],[y*.44,.515+I*.11,1.71],6)}for(let[y,C]of[[l,n===0?s:r],[h,t],[u,i],[f,r],[d,a],[x,o]]){let I=y.finish(C);I.castShadow=y!==x&&y!==f,c.add(I)}return c}function E0(n,{kit:e,metal:t,paint:i,lacquer:r,nickel:s,rubber:o,bulb:a,glass:c}){let l=new dn,h=e(),u=e(),f=e(),d=e(),x=e(),v=[12290396,3487805,15066335,12529691,15789798][n],g=[15255444,7567745,14276816,15556155,13750474][n],p=4472891,M=9733752,S=1053207,m=461068,b=1976886,_=n===1||n===3?1.37:1.327,{cos:E,sin:R,PI:w,abs:y}=Math,C=(me,Z,W)=>me+(Z-me)*W,I=(me,Z,W)=>me.map((ae,pe)=>C(ae,Z[pe],W));function A(me,Z,W,ae,pe=7){for(let ve=1;ve<ae.length;ve++)me.bar(Z,W,ae[ve-1],ae[ve],pe)}function D(me,Z,W,ae=!1){let pe=W[0].length,ve=[];for(let re=1;re<W.length;re++)for(let N=1;N<pe;N++){let ye=re*pe+N,Se=ye-pe;ve.push(Se-1,ye-1,ye,Se-1,ye,Se)}let ne=new ct;ne.setAttribute("position",new et(W.flat(2),3)),ne.setIndex(ae?ve.reverse():ve),ne.computeVertexNormals(),me.put(ne,Z,0,0,0)}function B(me,Z,...W){let ae=new ct,pe=[];for(let ve=2;ve<W.length;ve++)pe.push(...W[0],...W[ve-1],...W[ve]);ae.setAttribute("position",new et(pe,3)),ae.computeVertexNormals(),me.put(ae,Z,0,0,0)}function z(me,Z,W,ae,pe=!1){let ve=W[0].map((re,N)=>new Qn(W.map(ye=>new q(...ye[N])),!1,"catmullrom",.37)),ne=Array.from({length:ae+1},(re,N)=>ve.map(ye=>ye.getPoint(N/ae).toArray()));return D(me,Z,ne,pe),ne}function te(me,Z,W,ae,pe,ve=14){me.bar(Z,pe,W,ae,ve)}function J(me,Z,W,ae,pe,ve,ne=8){te(me,Z,[W,ae,pe],[W,ae,pe+Math.sign(pe)*.009],ve,ne)}f.box(S,0,.696,.048,1.31,.418,3.38),f.box(2500394,0,.47,.015,1.19,.079,3.16),f.box(m,0,.975,.08,1.45,.31,1.88);let ce=me=>1.984-.119*me*me,fe=me=>me<.22?.931:me<.43?.931-(me-.22)*.46:.835+(me-.43)*.24,xe=me=>1.218+.047*Math.exp(-110*(me-.71)**2)-.126*Math.max(0,me-.8)*3.8,se=e();for(let me=-15;me<=15;me++){let Z=me*.059;for(let W=0;W<7;W++){let ae=.825+.051*W,pe=Z+.0295*(W%2);if(y(pe)>.949||ae<fe(y(pe))+.023||ae>xe(y(pe))-.018)continue;let ve=Array.from({length:7},(ne,re)=>{let N=(re+.5)*w/3,ye=pe+.033*E(N);return[ye,ae+.032*R(N),ce(ye)-.008]});A(se,5460307,.0029,ve.slice(0,4),4)}}let de=.133;for(let me of[-1,1]){let ne=function(X,K,he,Ue,De,Ee){return z(X,K,ve.slice(he,Ue+1).map(Xe=>Xe.slice(De,Ee+1)),(Ue-he)*5,me<0)},Z=(X,K,he)=>[me*X,K,he],W=(X,K,...he)=>B(X,K,...he.map(([Ue,De,Ee])=>Z(Ue,De,Ee))),ae=(X,K,he,Ue)=>z(X,K,he.map(De=>De.map(Ee=>Z(...Ee))),Ue,me<0),pe=(X,K,he,...Ue)=>A(X,K,he,Ue.map(De=>Z(...De))),ve=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([X,K,he,Ue,De,Ee],Xe)=>{let Y=Xe===0?.18:Xe===14?-.06:0,Te=Z(0,K,X),Re=Z(he,Ue,X+Y*.48),Oe=Z(De,Ee,X+Y),we=I(Te,Re,.61);we[1]+=.008;let _e=I(Re,Oe,.43);return _e[1]+=Xe>4&&Xe<12?.038:.008,[Te,we,Re,_e,Oe]});ne(h,v,0,4,0,2),ne(h,v,0,4,2,4);let re=ne(x,b,4,7,0,4);ne(h,v,7,10,0,2);let N=ne(x,b,7,10,2,4);ne(h,v,10,14,0,4),A(u,p,.011,[...re,...N.slice(1)].map(X=>X.at(-1))),A(u,S,.018,ve[7].slice(2)),A(u,S,.025,ve.slice(7,11).map(X=>X[2])),A(u,g,.009,ve.slice(7,11).map(X=>X[2].map((K,he)=>he===1?K+.019:K)));for(let X=0;X<3;X++){let K=1.087+X*.026,he=-1.47+X*.111;pe(f,S,.014,[.111,K,he],[.288,K+.005,he])}W(x,m,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let X=0;X<8;X++){let K=.823+X*.101,he=1.506-(K-.823)*.259;pe(u,p,.014,[.126,he,K],[.343+X*.019,he-.01,K+.02])}let ye=ae(h,v,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);D(h,v,ye.map(([X])=>{let K=X[2],he=ve.findIndex(Xe=>Xe[4][2]>=K),Ue=he<0?ve.length-1:Math.max(1,he),De=ve[Ue-1][4],Ee=ve[Ue][4];return[I(De,Ee,(K-De[2])/(Ee[2]-De[2])),X]}),me>0);let Se=ye.map(X=>X[2]);A(u,g,.009,Se),D(h,2499361,Se.map(([X,K,he])=>[[X,K,he],[X-me*.032,K-.028,he],[X-me*.106,K-.036,he]]),me<0);for(let X of[-1,1]){f.box(S,me*.53,.748,X*_,.16,.363,.771),pe(u,p,.021,[.584,.87,X*_-.33],[.59,1.065,X*_],[.582,.87,X*_+.33]),pe(u,9010019,.021,[.597,.999,X*_],[.595,1.196,X*_]);for(let K=0;K<3;K++)pe(u,n===2?M:14127647,.013,[.527,1.036+K*.043,X*_],[.604,1.042+K*.043,X*_+.059],[.665,1.05+K*.043,X*_])}let Ne=[.953,1.078,-.643],Le=[.964,1.144,.02],F=[.996,1.191,.677],$=[.885,.626,-.713],G=[.929,.689,.526],oe=[.891,.572,.726],ge=[.938,1.068,.24],P=[.922,.728,-.21];W(h,v,Ne,Le,ge,P,$),W(h,v,Le,F,ge),W(h,v,F,oe,G),W(h,2434086,$,P,G,oe),W(h,v,Ne,$,[.698,.615,-.729],[.679,1.101,-.714]),W(h,v,F,[.664,1.157,.745],[.644,.596,.698],oe);let T=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],U=[ge,F,G,P];for(let X=0;X<4;X++)W(h,X===3?3749945:2368553,U[X],U[(X+1)%4],T[(X+1)%4],T[X]);W(x,m,...T);for(let X=0;X<4;X++)pe(u,p,.009,[.777,.819+X*.048,.23+X*.023],[.775,.819+X*.048,.495+X*.021]);W(h,S,$,oe,[.923,.45,.68],[.921,.458,-.692]),W(h,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),pe(u,p,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),u.box(M,me*.876,.494,0,.114,.091,1.346);for(let X=0;X<8;X++)u.bar(p,.014,Z(.932,.498,-.611+X*.17),Z(.946,.498,-.611+X*.17),6);pe(u,p,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let k=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let X=0;X<2;X++){let K=X?n+1:0;for(let he of["012345","12","01643","01623","5612","05623"][K]){let[Ue,De,Ee,Xe]=k[he],Y=(Te,Re)=>[.941+Re*.026,.833+.179*Re,-.425-me*((X-.5)*.121+(Te-.5)*.078+.026*Re)];pe(f,n===1?16770232:m,.018,Y(Ue,De),Y(Ee,Xe))}}let V=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let X=0;X<3;X++){let K=V[X],he=V[X+1];W(h,X===0?v:2368293,K,he,[he[0],.668,he[2]+.063],[K[0],.668,K[2]+.063]),pe(u,g,.008,K,he)}let O=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];W(h,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),pe(f,S,.024,...O);for(let X=0;X<3;X++){let K=I(O[0],O[1],X/3+.025),he=I(O[0],O[1],(X+1)/3-.006);pe(d,16774623,.013,[K[0],K[1],K[2]-.032],[he[0],he[1],he[2]-.032])}pe(d,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),W(h,S,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),W(h,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),pe(u,M,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let X=0;X<4;X++)pe(u,p,.012,[X*.081,.553,-1.953],[X*.081,.692,-2.046]);W(h,M,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),W(h,S,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let Q=[];for(let X=0;X<=24;X++){let K=X*.04,he=ce(K);Q.push([Z(K,xe(K),he-.021),Z(K,fe(K),he-.021)])}D(x,m,Q,me<0),A(u,p,.022,Q.map(X=>X[1])),A(u,g,.009,Q.map(X=>X[0]));let H=Array.from({length:17},(X,K)=>Z(.052*K,1.154+.003*R(K*.18),ce(.052*K)+.016));A(f,4196359,.029,H),A(d,16718603,.014,H.map(([X,K,he])=>[X,K,he+.022])),A(d,16738387,.005,H.map(([X,K,he])=>[X,K,he+.033]));let ie=Z(.851,1.063,1.942);te(u,S,Z(.851,1.063,1.84),ie,.105,28),d.put(new wt(.073,.009,7,32),16717830,ie[0],ie[1],ie[2]+.006),u.put(new wt(.095,.009,7,32),p,...ie),J(f,m,ie[0],ie[1],ie[2],.063,28),W(h,S,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),W(h,p,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),W(h,S,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),te(u,p,Z(de,.805,1.813),Z(de,.805,2.088),.104,28),te(f,m,Z(de,.805,2.088),Z(de,.805,2.102),.091,28),u.put(new wt(.097,.008,7,32),M,me*de,.805,2.1),W(h,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),pe(u,M,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),W(h,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let X of[.286,.476,.612]){let K=1.981-X*.081;W(h,p,[X,.682,K],[X,.417,K-.12],[X,.408,1.486],[X,.612,1.65]),pe(u,M,.011,[X,.674,K],[X,.412,K-.127])}for(let X=0;X<3;X++)J(u,S,me*(.079+X*.207),.687,1.999-.013*X,.012);W(h,M,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),J(u,p,me*.205,.594,1.98,.019)}let be=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let me of[-1,1])z(h,v,be.map(([Z,W,ae,pe])=>[[0,pe,Z],[me*(ae-.028),pe-.005,Z],[me*ae,pe-.024,Z],[me*(ae+.022),W,Z]]),12,me<0),B(x,m,[0,1.581,0],[0,1.655,0],[me*.14,1.65,0],[me*.17,1.629,0],[me*.188,1.581,0]);for(let me=-4;me<=4;me++)u.box(p,me*.029,1.61,-.003,.006,.037,.018);for(let[me,Z]of[[h,n===2?s:r],[u,t],[f,o],[se,i],[x,c],[d,a]]){let W=me.finish(Z);W.castShadow=Z!==a&&me!==se,l.add(W)}return l}var Wf=n=>[1.223,1.37,1.327,1.2295,1.327][n];function A0(n,{kit:e,metal:t,paint:i,lacquer:r,nickel:s,bulb:o,glass:a,tire:c}){let l=new dn,h=n===1||n===4,u=n===0,f=n===2,d=e(),x=e(),v=e(),g=e(),p=e(),M=e(),S=[5464426,1063218,16119803,13963809,14937846][n],m=[13168636,8974380,411851,15856107,35583][n],b=h?15398126:1384497,_=1250841,E=4277066,R=395531,w=12105130,y=1253930,C=Wf(n),{sin:I,cos:A,PI:D}=Math,B=(se,de,be)=>se.map((me,Z)=>me+(de[Z]-me)*be);function z(se,de,be,...me){for(let Z=1;Z<me.length;Z++)se.bar(de,be,me[Z-1],me[Z],7)}function te(se,de,be,me=!1){let Z=[],W=be[0].length;for(let pe=1;pe<be.length;pe++)for(let ve=1;ve<W;ve++){let ne=pe*W+ve;Z.push(ne-W-1,ne-1,ne,ne-W-1,ne,ne-W)}let ae=new ct;ae.setAttribute("position",new et(be.flat(2),3)),ae.setIndex(me?Z.reverse():Z),ae.computeVertexNormals(),se.put(ae,de,0,0,0)}function J(se,de,be,me=!1,Z=4){let W=be[0].map((ve,ne)=>new Qn(be.map(re=>new q(...re[ne])),!1,"catmullrom",.42)),ae=Z*(be.length-1),pe=Array.from({length:ae+1},(ve,ne)=>W.map(re=>re.getPoint(ne/ae).toArray()));return te(se,de,pe,me),pe}let ce=h?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];g.box(_,0,.762,0,1.27,.534,3.71),g.box(3093558,0,.479,0,1.2,.072,3.25),g.box(R,0,.937,.01,1.349,.344,1.676);let fe=ce[0][0],xe=ce[11][0];g.box(_,0,.851,fe+.123,1.507,.45,.293),g.box(_,0,.91,xe-.117,1.484,.572,.254),g.box(E,0,.582,fe+.18,1.126,.088,.544,.18);for(let se of[-1,1]){let de=(k,V,O)=>[k*se,V,O],be=(k,V,O,...Q)=>z(k,V,O,...Q.map(H=>de(...H))),me=(k,V,O,Q,H,ie)=>te(k,V,[[de(...O),de(...Q)],[de(...ie),de(...H)]],se<0),Z=ce.map(([k,V,O,Q,H,ie],X)=>{let K=X===0?.031:X===11?-.043:0;return[de(0,V,k),de(O*.59,V*.72+Q*.28+.006,k),de(O,Q,k+K*.46),de(O*.43+H*.57,Q*.51+ie*.49+.015,k+K*.76),de(H,ie,k+K)]}),W=(k,V,O,Q,H=0,ie=4)=>J(k,V,Z.slice(O,Q+1).map(X=>X.slice(H,ie+1)),se<0),ae=W(d,S,0,3),pe=W(v,y,3,5),ve=W(d,h?_:S,5,8,0,2),ne=W(v,659737,5,8,2,4),re=W(v,y,8,10,0,2);W(d,h?_:S,8,10,2,4),W(d,S,10,11),z(g,_,.013,...Z[3]),z(g,_,.016,...Z[5].slice(0,3)),z(g,_,.012,...Z[8].slice(0,3)),z(g,_,.012,...re.map(k=>k[2])),z(g,_,.02,...pe.map(k=>k[2])),z(g,_,.02,...ve.map(k=>k[2])),z(g,_,.021,...ne[ne.length-1]),z(g,_,.016,...ne[8]),z(g,_,.016,...ne.map(k=>k[2])),z(g,E,.007,...ae.map(k=>k[2]));let N=(k,V,O)=>te(d,S,[k,k.map(([Q,H,ie])=>[Q,O,V])]);if(N(Z[0],fe-.013,1.016),N(Z[11],xe+.012,h?1.12:1.057),h){let k=[...pe,...ve.slice(1),...re.slice(1)].map(V=>V[2]);z(g,E,.025,...k),z(M,m,.008,...k.map(([V,O,Q])=>[V+se*.012,O+.02,Q])),be(g,E,.028,[.655,1.466,-.399],[.919,1.512,-.48]),g.box(_,se*.933,1.517,-.482,.117,.062,.101)}else be(g,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),d.put(new Gn(1,12,7).scale(.1,.056,.057),f?_:S,se*.905,1.349,-.19),x.box(w,se*.91,1.35,-.143,.136,.066,.012,0,-se*.16);let ye=h?.931:.847,Se=h?1.32:1.17,Le=Z.map(k=>k[4]).map(([k,V,O])=>{let Q=Math.abs(O)<.793?ye:.635;return[[k,V,O],de(Q,V-.06,O),de(Q,.675,O),de(Q-.054,.548,O)]});J(d,S,Le,se<0,3);for(let k of[-1,1]){let V=[],O=[],Q=[],H=h?1.62:1.45;for(let ie=0;ie<=26;ie++){let X=H*(2*ie/26-1),K=C*k+(.647+Math.max(0,1.327-C)*Math.max(0,k*I(X)))*I(X),he=.62+.657*A(X),Ue=1.116+.046*A(X),De=.642+.179*A(X),Ee=.702+(h?.706:.604)*A(X);V.push([de(De-.043,Ee-.046,K),de(De+.015,Ee,K),de(.946,he+.055,K),de(Ue-.027,he+.007,K),de(Ue,he-.024,K)]),O.push([de(Ue,he-.023,K),de(Ue-.007,he-.06,K),de(Ue-.066,he-.065,K),de(.694,he-.088,K)]),Q.push(de(Ue,he-.024,K))}if(te(d,f?k<0?S:m:h?S:2106408,V,se<0),f&&k<0){let ie=V.slice(1,12).map((X,K)=>{let he=B(X[3],X[4],.11),Ue=B(X[2],X[3],.43+K*.048);return[he,Ue].map(([De,Ee,Xe])=>[De+.005*se,Ee+.006,Xe-.005])});te(M,m,ie,se<0)}te(d,R,O,se<0),z(g,_,.011,...Q);for(let ie=3;ie<25;ie+=5){let[X,K,he]=Q[ie];x.bar(w,.009,[X-.01*se,K,he],[X+.005*se,K,he],6)}}let F=(k,V,O=0)=>[ye+O+.025*(V-.646),V,k];me(d,S,F(-.764,.645),F(.763,.645),F(.763,Se),F(-.764,Se));let $=(k,V,O,Q,H,ie)=>{me(M,k,F(V,O,.006),F(V+ie,O,.006),F(Q+ie,H,.006),F(Q,H,.006))};if(h){for(let k=0;k<3;k++){let V=-.353+.088*k;$(k===2?b:m,V,.686,V+.192,1.244,.057),$(k===0?b:m,V+.539,.774,V+.67,1.112,.054)}me(M,m,F(-.255,.757,.009),F(.217,.907,.009),F(.245,1.007,.009),F(-.214,.866,.009)),me(M,b,F(.218,1.013,.009),F(.742,1.187,.009),F(.742,1.234,.009),F(.216,1.068,.009)),be(g,R,.013,F(-.524,1.304,.015),F(-.476,.671,.015),F(.614,.671,.015),F(.567,1.323,.015))}else if(f){me(M,m,F(-.71,.658,.01),F(.72,.658,.01),F(.72,.974,.01),F(-.71,.775,.01)),$(m,.301,.793,.609,1.169,.149),$(6471423,.236,.819,.526,1.169,.022),be(g,R,.007,F(.59,1.17,.013),F(.58,.676,.013),F(-.517,.676,.013),F(-.52,1.163,.013));for(let k=0;k<2;k++){let V=(Q,H)=>F(-.23-se*(Q+(k-.5)*.169+.024*H),1.003+H*.106,.018),O=(Q,H)=>[[-Q,-H*.67],[-Q,H*.67],[-Q*.53,H],[Q*.53,H],[Q,H*.67],[Q,-H*.67],[Q*.53,-H],[-Q*.53,-H],[-Q,-H*.67]].map(([ie,X])=>V(ie,k?.395+.606*X:X));te(M,R,[O(.071,1),O(.04,k?.55:.734)].map(Q=>Q.map(H=>de(...H)))),k&&me(M,R,V(.035,.171),V(.071,.171),V(.017,-1),V(-.022,-1))}g.box(R,se*.486,1.715,.176,.044,.121,.16),me(M,m,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),me(M,m,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{$(m,-.394,.659,-.067,1.172,.198),$(b,-.172,.659,.155,1.172,.039);for(let k=0;k<4;k++)$(R,-.702+k*.056,.73,-.643+k*.056,1.071,.036);be(g,R,.01,F(.616,1.2,.014),F(.615,.67,.014),F(-.504,.67,.014))}g.box(_,se*(ye+.018),Se-.063,.47,.026,.034,.153),be(g,_,.049,[ye,.58,-.708],[ye,.58,.707]),be(x,w,.014,[ye+.04,.574,-.695],[ye+.04,.574,.695]);let G=fe-.047,oe=h?1.102:1.056,ge=h?.626:.884,P=h?.178:.135,U=(h?[[.042,oe-.055],[.124,oe],[.323,oe-.013],[.388,oe-.096],[.319,ge+.054],[.226,ge],[.078,ge+.036]]:[[.028,oe-.023],[.088,oe],[.281,oe-.014],[.294,oe-.06],[.266,ge+.016],[.106,ge],[.031,ge+.037]]).map(([k,V])=>de(k,V,G));U.push(U[0]),te(d,R,[U,U.map(()=>de(P,(oe+ge)/2,G-.002))]),z(f?M:x,f?m:h?E:w,h||f?.02:.011,...U);for(let k=0;k<7;k++){let V=.07+k*(h?.041:.032);be(g,h?_:E,.007,[V,ge+.036,G-.006],[V,oe-.025,G-.006])}if(h){be(p,12124159,.016,[.433,1.092,G],[.78,1.122,fe-.017],[.88,1.165,-1.886]),be(p,m,.008,[.462,1.063,G],[.781,1.09,fe-.017]),be(g,_,.027,[.39,.668,G],[.725,.737,G],[.864,1.044,-1.928]);for(let k=0;k<3;k++)be(g,E,.013,[.473,.766+k*.052,G],[.689,.824+k*.052,G])}else if(f){me(M,R,[.313,.917,G-.012],[.715,.924,G+.006],[.796,1.084,G+.052],[.34,1.047,G-.01]),g.box(R,se*.529,.985,G,.378,.118,.036);for(let O of[.428,.588])x.bar(E,.043,de(O,.997,G-.022),de(O,.997,G-.027),20),g.bar(y,.032,de(O,.997,G-.028),de(O,.997,G-.031),16),p.bar(16773066,.012,de(O,.997,G-.032),de(O,.997,G-.033),12);for(let O of[.354,.515])be(p,16755466,.014,[O,1.005,G-.036],[O+.04,.956,G-.036],[O+.112,.961,G-.036],[O+.166,1.024,G-.036]);be(p,16759066,.009,[.34,1.017,G-.036],[.569,1.027,G-.036],[.732,1.041,G-.036]);let k=[[0,G-.056,.83,.584],[.46,G-.053,.849,.584],[.74,G-.029,.884,.598],[.87,G+.008,.922,.605],[1.013,G+.061,.979,.639],[1.12,G+.134,1.015,.703]],V=k.map(([O,Q,H,ie])=>[de(O,H+.023,Q+.084),de(O,H,Q),de(O,H-.057,Q-.016),de(O,H-.079,Q+.014)]);J(d,S,V,se<0),J(d,S,k.slice(3).map(([O,Q,H,ie])=>[de(O,H-.05,Q-.006),de(O,ie+.041,Q-.008),de(O,ie,Q-.025)]),se<0),J(g,R,k.map(([O,Q,H,ie])=>[de(O,ie+.035,Q+.074),de(O,ie+.031,Q-.056),de(O,ie,Q-.055),de(O,ie,Q+.13)]),se<0),me(M,R,[.514,.6,G-.021],[.873,.628,G+.001],[.867,.865,G+.015],[.548,.796,G-.02]);for(let O=0;O<8;O++)g.box(_,se*(.589+.027*O),.713,G-.022,.01,.15,.012);be(M,m,.017,[0,1.085,fe-.012],[.29,1.084,fe-.012],[.714,1.102,fe+.028],[.88,1.149,fe+.147]);for(let O of[.278,.578])x.bar(w,.017,de(O,1.161,-1.811),de(O,1.177,-1.811),14);d.box(S,se*.516,.701,fe-.057,.058,.23,.099,0,0,se*.126),d.box(S,se*.851,.718,fe-.057,.065,.246,.108,0,-se*.22,-se*.09),g.box(R,se*.245,.712,fe-.051,.489,.166,.02);for(let O=0;O<4;O++)g.box(E,se*.249,.65+.033*O,fe-.067,.391,.01,.014);be(M,m,.024,[.713,.868,G-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{J(d,S,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([k,V])=>{let O=fe+.317-V;return[de(k,.903,O+.031),de(k,.88,O),de(k,.853,O+.01),de(k,.848,O+.067)]}),se<0),g.box(R,se*.525,.985,fe-.036,.395,.157,.073);for(let k of[.444,.596])g.bar(E,.067,de(k,.989,G),de(k,.989,G-.034),18),p.put(new wt(.048,.008,5,22),16773070,se*k,.989,G-.037),p.bar(16774374,.022,de(k,.989,G-.034),de(k,.989,G-.039),12);p.box(16756524,se*.697,.984,G-.027,.025,.082,.014),be(g,_,.024,[.133,.675,G],[.733,.7,G]);for(let k=0;k<3;k++)be(g,E,.008,[.13,.75+k*.036,G],[.666,.75+k*.036,G])}if(f||be(x,w,.023,[.498,.533,fe+.386],[.599,.634,fe-.044],[.764,.684,fe-.038]),h){g.box(R,se*.558,.704,2.006,.228,.109,.065);for(let k of[.684,.715])be(x,w,.006,[.47,k,2.041],[.646,k,2.041]);p.box(11726591,se*.558,.739,2.041,.17,.008,.007)}else if(f)for(let k of[.487,.629])g.bar(R,.069,de(k,.714,1.858),de(k,.714,2.016),24),x.bar(w,.065,de(k,.714,2.015),de(k,.714,2.035),24),g.bar(R,.052,de(k,.714,2.035),de(k,.714,2.041),24);else be(g,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),be(x,w,.088,[.558,.714,1.931],[.558,.714,2.035]),be(g,R,.07,[.558,.714,2.03],[.558,.714,2.041]);g.put(new wt(.052,.014,6,14),16007439,se*.331,.55,1.974);for(let k of[.074,.224,.369])g.box(_,k*se,.528,1.819,.027,.133,.342,-.15);if(h){let k=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];be(g,_,.066,...k),be(p,16720392,.019,...k.map(([V,O,Q])=>[V,O,Q+.065])),be(p,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let V=0;V<5;V++)be(g,E,.015,[.084,.792+V*.063,2.014],[.603,.815+V*.063,2.014]);be(x,m,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),be(g,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(f)g.box(R,se*.566,1.081,1.93,.468,.159,.037),me(M,R,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),be(p,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),be(p,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),be(p,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),be(d,S,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),be(p,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),g.box(_,se*.422,1.707,.107,.052,.112,.094);else if(g.bar(R,.121,de(.63,1.075,1.83),de(.63,1.075,1.934),24),p.put(new wt(.088,.019,6,24),16718089,se*.63,1.075,1.943),p.box(16760183,se*.63,1.074,1.947,.104,.017,.013),!u){for(let V=0;V<4;V++)g.box(E,se*.214,.809+.046*V,1.924,.419,.012,.021);be(d,S,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(be(g,E,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),g.box(_,se*.913,1.554,1.881,.032,.145,.21,-.095),be(g,E,.031,[.73,.602,1.652],[.71,.658,u?2.286:1.995],[0,.658,u?2.286:1.995]),u){be(g,E,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),be(g,E,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let V of[.189,.784])be(g,E,.031,[.467,1.659,V],[.467,1.795,V]);for(let V of[1.79,1.931])be(g,_,.02,[.642,V,.061],[.642,V,.944]);for(let V of[.061,.33,.65,.944])be(g,_,.017,[.642,1.794,V],[.642,1.932,V]);g.box(6119492,.295*se,1.977,.521,.542,.342,.664),g.box(3159597,.295*se,2.086,.521,.558,.035,.688);for(let V of[.103,.263,.423])g.box(_,V*se,1.972,.521,.04,.367,.682);for(let V of[.241,.74])g.box(_,.298*se,1.974,V,.555,.37,.038);for(let V of[.324,.63])g.box(w,.581*se,2.078,V,.017,.074,.051)}}}if(f){g.box(R,0,1.79,.108,1.198,.114,.139);for(let se=-6;se<=6;se++)x.bar(w,.042,[se*.086,1.79,.03],[se*.086,1.79,.041],10),p.bar(14809087,.033,[se*.086,1.79,.021],[se*.086,1.79,.031],10);g.box(_,0,1.256,-.86,.667,.095,.611,.127),g.box(R,0,1.308,-1.168,.59,.065,.022),d.box(m,0,1.007,1.908,.683,.267,.058),g.box(R,0,.995,1.956,.598,.164,.034);for(let se=-1;se<=1;se++)x.box(E,0,.995+se*.041,1.978,.559,.009,.009)}if(h||(g.box(_,0,1.564,1.886,1.821,.045,.202,-.1),d.box(f?m:S,0,1.568,1.98,1.808,.042,.027),p.box(16718856,0,1.539,1.981,.515,.016,.013)),u){let se=c(3355444,!1,1,0);se.rotation.y=-D/2,se.position.set(0,1.004,2.028),l.add(se);for(let de of[1.79,1.931])for(let be of[.061,.944])g.bar(_,.019,[-.649,de,be],[.649,de,be]);g.box(_,0,1.853,.027,1.236,.098,.059);for(let de=-10;de<=10;de++)p.box(16772286,de*.054,1.858,-.004,.041,.053,.014)}for(let[se,de]of[[g,i],[d,r],[x,t],[v,a],[p,o],[M,r]]){let be=se.finish(de);be.castShadow=de!==o,be.receiveShadow=de!==o,f&&(be.scale.y=.927),l.add(be)}return l}var{sin:Ps,cos:Ih,PI:C0,min:iT,max:Yi}=Math,Dh=q,I2=new Dh(0,1,0);function D2(n,e,t,i,r=!1){n.position.copy(e),i.subVectors(t,e),r||(n.scale.y=i.length()),n.quaternion.setFromUnitVectors(I2,i.normalize())}var R0=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function P0(n,e,t){let i=new Dh,r=new Dh,s=new Dh,o=0,a=0,c=0,l=0,h=0,u=0,f,d=0,x=0,v=0;return(g,p)=>{if(!p&&f!==void 0)return;let M=R0[g.suspension]||R0[0],S=f===void 0||g.s<f-4||g.s>f+22;S&&(o=a=c=l=h=u=v=0,d=g.v,x=g.vy);let m=Pe(p,0,.075),b=Ps(g.yaw),_=Ih(g.yaw),E=Ps(g.pitch),R=Ih(g.pitch),w=Ps(g.roll),y=Ih(g.roll),C=Pe((g.v-d)/Math.max(.001,m),-29,23),I=Pe((g.vy-x)/Yi(.001,m),-10,24);d=g.v,x=g.vy,f=g.s;let A=y*_-w*E*b,D=-w*E*_-y*b,B=w*R,z=-w*_-y*E*b,te=-y*E*_+w*b,J=y*R,ce=0,fe=0,xe=0;for(let re of e){let N=re.d*.931,ye=re.z;re.baseX=g.x-ye*R*b,re.baseS=g.s-ye*R*_;let Se=re.baseX+N*A+t*z,Ne=re.baseS+N*D+t*te,Le=(Ce(Se+.22,Ne)-Ce(Se-.22,Ne))/.44,F=(Ce(Se,Ne+.22)-Ce(Se,Ne-.22))/.44;re.radiusY=t/Math.sqrt(1+Le*Le+F*F),re.baseX+=Le*re.radiusY,re.baseS+=F*re.radiusY;let $=Ce(Se+Le*re.radiusY,Ne+F*re.radiusY);re.axisY=Yi(.55,J-Le*z-F*te),re.axisX=B-Le*A-F*D,re.ground=($-g.y+re.radiusY+ye*E-N*B-t*J)/re.axisY,re.bump=ye<0?M.front:M.rear,re.contact??={x:0,s:0,y:0,gap:0,load:0};let G=Pe(g.v/14,0,1)*(.019*Ps(Ne*.438+Se*.63)+.012*Ps(Ne*.882-Se*1.27)),oe=re.ground+G;ye<0?ce+=oe*.5:fe+=oe*.5,xe+=oe*re.d*.25}let se=Pe(1-g.air*9,0,1),be=Pe((ce-fe)*.32,-.155,.155)*se+C*.00164*se,me=Pe(xe*.8+g.steer*Pe(g.v*.003,0,.103),-.16,.16)*se,Z=Pe((ce+fe)*.47-I*.00275,-.071,.105)*se;!S&&g.land>v+.06&&(a-=g.land*(5.25+7*M.ride),l+=Pe(ce-fe,-.3,.3)*g.land*3),v=g.land;let W=Math.max(1,Math.ceil(m*180)),ae=m/W;for(let re=0;re<W;re++)a+=((Z-o)*M.rate-a*M.damping)*ae,o+=a*ae,l+=((be-c)*205-l*(14+M.damping*.42))*ae,c+=l*ae,u+=((me-h)*146-u*(10+M.damping*.39))*ae,h+=u*ae;let pe=-.3,ve=-.3;for(let re of e){re.bias=re.d*.93*Ps(h)*Ih(c)-re.z*Ps(c);let N=re.ground-re.bias-re.bump;re.z<0?pe=Yi(pe,N):ve=Yi(ve,N)}let ne=Yi(pe,ve);if(o<ne&&(o=Math.min(.33,ne),a<0)){let re=Pe((ve-pe)/.14,-1,1);l+=a*re*.56/Math.abs(e[0].z),a*=.62*Math.abs(re)-.13}n.position.y=o+M.ride,n.rotation.set(c,0,h),n.updateMatrix();for(let re of e){let{w:N,d:ye,z:Se,lower:Ne,upper:Le,spring:F,sleeve:$,blade:G}=re,oe=o+re.bias,ge=Pe(re.ground-oe,-M.drop,re.bump)-M.ride,P=Math.sqrt(Yi(.18,.682**2+.068**2-(ge-.068)**2)),T=ye*(P-.682)*re.axisX/re.axisY,U=Pe(re.ground-oe-T,-M.drop,re.bump);S&&(re.stroke=U,re.rate=0,re.spin=0);let k=re.stroke;for(let De=0;De<W;De++)if(re.rate+=((-M.drop-re.stroke)*404-re.rate*M.shock)*ae,re.stroke+=ae*re.rate,re.stroke<=U){re.stroke=U,re.rate=Pe((U-k)/Yi(.001,m),-3,0);break}let V=re.stroke-M.ride,O=ye*(.931+Math.sqrt(Yi(.18,.682**2+.068**2-(V-.068)**2))-.682),Q=t+oe+re.stroke,H=re.contact;H.x=re.baseX+O*A+Q*z,H.s=re.baseS+O*D+Q*te,H.y=Ce(H.x,H.s),H.gap=Yi(0,g.y+O*B+Q*J-Se*E-re.radiusY-H.y);let ie=(re.stroke-k)/Yi(.001,m),X=1+re.stroke*2.6+ie*.124;H.load=Pe(X,.03,2.15)*Pe(1-H.gap/.018,0,1),re.spin=(re.spin-ye*g.v*m/t)%(2*C0),N.position.set(O,Q,Se),N.rotation.set(re.spin,(ye<0?C0:0)+(Se<0?-g.steer*.37:0),ye*V*.196,"ZYX");let K=(De,Ee,Xe,Y,Te,Re,Oe,we=!1)=>{i.set(ye*Ee,Xe,Y).applyMatrix4(n.matrix),r.set(O-ye*Te,Q+Re,Se+Oe),D2(De,i,r,s,we)};K(Ne,.159,.462,Se,.09,-.054,0),K(Le,.291,.646,Se,.128,.083,0),G&&K(G,.555,.497,.417,.119,-.066,.048);let he=Se<0?-1:1,Ue=Se<0?1.043:1.167;K(F,.596,Ue,Se+he*.136,.194,-.036,he*.114),K($,.596,Ue,Se+he*.136,.194,-.036,he*.114,!0)}}}function Lh(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new ct,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=I0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let x=I0(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function I0(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new ot(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let x=0;x<t;x++){let v=h.getComponent(f,x);a.setComponent(f+u,x,v)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var rt=2106155,Rt=1053979,Za=10266030,Gr=16774607,$i=q,Ja=new Wt({vertexColors:!0,roughness:.58,metalness:.13}),Kf=new on({vertexColors:!0});function qt(){let n=[];function e(s,o,a,c,l,h=0,u=0,f=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof h=="object"?s.applyQuaternion(h):s.rotateX(h).rotateY(u).rotateZ(f),s.translate(a,c,l);let d=new Je(o),x=new Float32Array(s.attributes.position.count*3);for(let v=0;v<x.length;v+=3)d.toArray(x,v);s.setAttribute("color",new ot(x,3)),n.push(s)}function t(s,o,a,c,l,h,u,...f){e(new Vi(l,h,u),s,o,a,c,...f)}function i(s,o,a,c,l=7,h=o){let u=new $i(...c).sub(new $i(...a));e(new vs(h,o,u.length(),l),s,...a.map((f,d)=>(f+c[d])/2),new zn().setFromUnitVectors(new $i(0,1,0),u.normalize()))}function r(s=Ja){let o=new dt(Lh(n),s);return o.castShadow=s===Ja,o.receiveShadow=!0,n=[],o}return{put:e,box:t,bar:i,finish:r}}var Xf=new Map,qf=new Map,U0=["07","21","46","13","88"],Zi=new Wt({vertexColors:!0,metalness:.72,roughness:.243}),N0=new Wt({vertexColors:!0,side:Bt,roughness:.208,metalness:.28}),jf=new Wt({vertexColors:!0,roughness:.94});var jt=2369322,qe=4933961,Vo=1184535,Pt=12105391,{PI:ft,sin:It,cos:ln}=Math,L2=new $i(0,1,0),zo={value:null};function U2(n){if(zo.value&&(!n||zo.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,i=Uh(n?4096:2048,n?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let c=t()*s,l=t()*o,h=(t()*39+2)*o/512,u=r.createRadialGradient(c,l,0,c,l,h);u.addColorStop(0,"#9628008a"),u.addColorStop(1,"#3c200000"),r.fillStyle=u,r.fillRect(c-h,l-h,h*2,h*2)}for(let a=0;a<42e3;a++){let c=t()*s,l=t()*o,h=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(c,l,h,h*.63)}for(let a=0;a<(n?1300:550);a++){let c=t()*s,l=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(c,l),r.lineTo(c+t()**3*84+4,l+t()*13-6),r.stroke()}});i.wrapS=i.wrapT=Oi,i.colorSpace=Pi,zo.value?.dispose(),zo.value=i}function Go(n,e){n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}Zi.onBeforeCompile=n=>Go(n,".95");function ja(n,e){let t=n.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=i=>{i.uniforms.raidWearMap=zo,i.vertexShader=`varying vec3 vRaidPos;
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
  `),(n===N0||n===Zi||n===Ja)&&Go(i,(n===Ja?".39":n===Zi?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var F0=ja(Ja,.76),k0=ja(Zi,.58),O0=ja(N0,.69),N2=ja(Zi,.93),Ka=ja(new Wt({vertexColors:!0,side:Bt,metalness:.83,roughness:.187}),.24),F2=Ka.onBeforeCompile;Ka.onBeforeCompile=n=>{F2(n),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Jf=new Wt({vertexColors:!0,metalness:.21,roughness:.24});Jf.onBeforeCompile=n=>{Go(n,".91"),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function Is(n,e,t){let i=e.finish(t);return i.castShadow=t!==Kf,n.add(i),i}function ut(n,e,...t){let i=[];for(let s=2;s<t.length;s++)i.push(...t[0],...t[s-1],...t[s]);let r=new ct;r.setAttribute("position",new et(i,3)),r.computeVertexNormals(),n.put(r,e,0,0,0)}function Uh(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let r=new Vn(i);return r.colorSpace=Ct,r.anisotropy=4,r}function D0(n,e,t,i,r,s,o,a=0,c=0){let l=new dt(new an(s,o),new Wt({map:e,roughness:.332,metalness:.12}));if(l.material.onBeforeCompile=h=>Go(h,".51"),a){let h=l.geometry.attributes.position;for(let u=0;u<h.count;u++)h.setY(u,h.getY(u)-h.getX(u)*Math.sign(a)*.087)}l.position.set(t,i,r),l.rotation.set(c,a,0,"YXZ"),l.receiveShadow=!0,n.add(l)}function k2(n,e){let t="#"+e.toString(16).padStart(6,"0");return Uh(1024,512,(i,r,s)=>{let o=221+n*211,a=()=>(o=o*16807%2147483647)/2147483647,c=(h,u,f,d,x,v,g=v)=>{i.fillStyle=h,i.beginPath(),i.moveTo(u,f),i.lineTo(u+d,f-x),i.lineTo(u+d+g,f-x),i.lineTo(u+v,f),i.fill()};i.fillStyle=t,i.fillRect(0,0,r,s),c("#19191c",-680,568,1320,604,710,774),c("#f4eadb",-225,484,569,285,160,0),c("#131518",-268,297,929,334,58,393),c("#f2e5c9",103,158,640,184,16,185),c("#14151a",96,538,829,323,95,203),c("#f4eadb",501,499,626,195,91,11),c("#1c1a19",658,525,632,491,43,94),c("#1b1915",791,488,537,471,41,54),i.save(),i.translate(497,253),i.transform(1,-.09,-.19,1,0,0),i.fillStyle="#161819",i.fillRect(-247,-184,497,359),i.fillStyle="#fff0cb",i.fillRect(-234,-173,468,335),i.fillStyle="#141719",i.textAlign="center",i.font="1000 372px Head, sans-serif",i.fillText(U0[n],0,128,432),i.restore(),i.fillStyle="#121415",i.fillRect(22,432,334,59),i.font="bold 37px sans-serif",i.fillStyle="#fff1dc",i.fillText(xi[n].name.toUpperCase()+"   /   SSV",36,475,304),i.fillStyle="#171717",i.fillRect(718,408,276,63),i.fillStyle="#fff3df",i.font="italic 900 50px Head, sans-serif",i.fillText("DUST RIOT",735,456,239);for(let h of[15,r-15])for(let u of[28,s-32])i.fillStyle="#201e1c",i.beginPath(),i.arc(h,u,11,0,2*ft),i.fill(),i.fillStyle="#b8b5af",i.beginPath(),i.arc(h-1,u-1,8,0,2*ft),i.fill();let l=i.createLinearGradient(0,245,0,s);l.addColorStop(0,"rgba(53,35,26,0)"),l.addColorStop(1,"rgba(88,53,33,.6)"),i.fillStyle=l,i.fillRect(0,0,r,s);for(let h=0;h<370;h++){i.strokeStyle=h%3?"#e2b98f55":"#211a17aa",i.lineWidth=a()**4*3+.6;let u=a()*r,f=a()*s;i.beginPath(),i.moveTo(u,f),i.lineTo(u+a()**4*133,f-13*a()),i.stroke()}i.fillStyle="rgba(255,219,171,.48)";for(let h=0;h<9200;h++){let u=a()**5*4+.5;i.fillRect(a()*r,s-s*a()**1.8,u,u*.6)}})}var Yf,B0=jf.clone();B0.onBeforeCompile=n=>{Yf||(Yf=Uh(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let i of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(i.length-1));for(let r of i)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(ft)}for(let i=0;i<72;i++)e.fillStyle=i%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(ft/36)})),n.uniforms.tireArtwork={value:Yf},n.uniforms.raidWearMap=zo,n.vertexShader=`varying vec3 vTire;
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
 `)};function O2(n,e,t,i){let r=e?.252:.21,s=e?.227:.17,o=i?48:24,a=14868441,c=3421754,l=1118743,h=(v,g)=>n.put(new kr(g.map(([p,M])=>new Ve(M,p)),o),v,0,0,0,0,0,-ft/2),u=(v,g,p,M,S=0,m=0,b=8)=>{let _=m*ln(S),E=m*It(S);n.bar(v,g,[p,_,E],[M,_,E],b)};u(l,r-.006,-.128,.049,0,0,o),u(7827819,s*.88,.049,.061,0,0,o),u(2697003,s*.64,.061,.068,0,0,o),h(c,[[.145,s],[.115,s-.006],[.046,s-.004]]),h(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let f=e?5:t?12:8,d=e?12302512:t?11118498:1579292,x=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let v=0;v<f;v++){let g=v*ft*2/f,p=ln(g),M=It(g),S=(m,b,_)=>[b,m*p-_*M,m*M+_*p];for(let m=1;m<x.length;m++){let[b,_,E]=x[m-1],[R,w,y]=x[m];if(ut(n,d,S(b,_,-E),S(R,w,-y),S(R,w,y),S(b,_,E)),!!i)for(let C of[-1,1]){let I=[S(b,_,E*C),S(R,w,y*C),S(R,w-.008,(y+.006)*C),S(b,_-.008,(E+.006)*C)],A=[I[3],I[2],S(R,w-.039,y*C),S(b,_-.039,E*C)];ut(n,e?a:t?13420997:c,...C>0?I:I.reverse()),ut(n,c,...C>0?A:A.reverse())}}i&&e&&ut(n,c,S(.094,.114,-.005),S(.18,.146,-.004),S(.219,.147,0),S(.18,.146,.004),S(.094,.114,.005))}if(u(d,e?.067:.085,.064,t?.127:.11,0,0,i?24:12),u(c,.039,.108,.141,0,0,i?20:10),u(t?a:l,.031,.14,.148,0,0,i?20:10),i){let v=e?5:6;for(let g=0;g<v;g++){let p=(g+.5)*2*ft/v;u(l,.012,.108,.128,p,.053,8),u(a,.008,.128,.139,p,.053,6)}for(let g=0;g<24;g++){let p=g*ft/12;u(l,.005,.061,.062,p,s*.785,6)}}if(!e)for(let v=0;v<(i?24:12);v++){let g=v*2*ft/(i?24:12);u(c,.008,.151,.156,g,.19,6),i&&u(a,.0055,.156,.161,g,.19,6)}}function Qf(n,e=!0,t=0,i=0){let r=t===2,s=t===1&&i===2,o=t?"race-"+t+"-"+s+"-"+e:n+(e?16777216:0);if(Xf.has(o))return Xf.get(o).clone();let a=new dn,c=qt(),l=qt(),h=qt(),u=r?.244:.196,f=[[u,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[u,.128],[u,-.128]];c.put(new kr(f.map(b=>new Ve(...b)),e?48:24),2697001,0,0,0,0,0,-ft/2);let d=(b,_,E)=>{let R=[],w=b.length;for(let A of[0,1])for(let[D,B]of b){let z=A?.87:1.04;D=_+(D-_)*z,B=E+(B-E)*z;let te=.448-.86*Math.max(0,Math.abs(D)-.027)**2-5*Math.max(0,D-.109)**2-.041*(1-A);R.push(D,te*ln(B/.44),te*It(B/.44))}let y=new ct,C=[];for(let A=0;A<w;A++){let D=(A+1)%w;C.push(A,D,w+D,A,w+D,w+A),A>1&&C.push(w,w+A-1,w+A)}y.setAttribute("position",new et(R,3)),y.setIndex(C);let I=y.toNonIndexed();return I.computeVertexNormals(),I},x=d(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),v=d(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),g=d([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),p=r?e?32:23:t===1?e?28:20:e?30:21;for(let b=0;b<p;b++){let _=b*2*ft/p;for(let E of[-1,1]){let R=_+(E===1?0:ft/p),w=(y,C,I)=>{let A=new zn().setFromEuler(new bn(I,E<0?ft:0,0));h.put(y.clone(),C,0,0,0,A)};w(x,b%4===1?5260859:4340791,R),w(v,4209462,R+.058*E),e&&!(b%2)&&w(g,3617325,R-.035*E),(e||!(b%3))&&h.box(3552047,.153*E,.362*ln(R),.362*It(R),.018,t===1?.092:.068,t===1?.046:.032,R)}}if(t)O2(l,r,s,e);else{l.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),l.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(l.put(new wt(.161,.009,6,36),1578777,.122,0,0,0,ft/2),l.put(new wt(.183,.013,6,36),3486258,.138,0,0,0,ft/2),l.put(new wt(.202,.006,6,44),Pt,.152,0,0,0,ft/2),l.bar(1775896,.032,[.16,0,0],[.171,0,0],16),l.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),l.bar(Vo,.094,[.096,0,0],[.125,0,0],16),l.bar(Pt,.048,[.125,0,0],[.162,0,0],12);for(let b=0;b<10;b++){let _=b*ft/5;if(l.box(4472376,.124,.13*ln(_),.13*It(_),.043,.134,.033,_),!!e){l.box(10062969,.147,.12*ln(_),.12*It(_),.007,.111,.009,_),l.bar(Vo,.01,[.097,.121*ln(_+.29),.121*It(_+.29)],[.102,.121*ln(_+.29),.121*It(_+.29)],7);for(let E of[0,.5]){let R=_+E*ft/5;l.bar(14931911,.007,[.151,.196*ln(R),.196*It(R)],[.164,.196*ln(R),.196*It(R)],5)}}}if(l.put(new wt(.191,.02,e?6:4,e?36:20),n,.14,0,0,0,ft/2),e){c.put(new wt(.26,.006,4,36),6641740,.149,0,0,0,ft/2),c.put(new wt(.32,.005,4,36),5984840,.155,0,0,0,ft/2);for(let b=0;b<6;b++){let _=b*ft/3;l.bar(14538185,.011,[.126,.071*ln(_),.071*It(_)],[.151,.071*ln(_),.071*It(_)],6)}}}let M=Is(a,c,B0),S=h.finish(jf),m=M.geometry;return M.geometry=Lh([m,S.geometry]),m.dispose(),S.geometry.dispose(),Is(a,l,Zi),Xf.set(o,a),a.clone()}function L0(n,e,t,i,r,s,o,a,c){let l=a?.882:1.002,h=c?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,l+.086,1.003],[-1.752,.801,l+.081,.64,l+.019,l-.091]],u;for(let[x,v,g,p,M,S]of h){let m=(y,C)=>[y*r,C,x],b=c?(x-.574)/1.153:-x-.753,_=(y,C)=>m(p+(v-p)*y,M+(g-M)*y+C),E=.27+.32*b,R=.11-.083*b,w=[m(p,M),_(E-R,.023),_(E,.028),_(E+.036,.033),_(.721,.033),m(v-.044,g+.008),m(v-.016,g-.006),m(v+.002,g-.033),m(v+.006,S+.036),m(v+.003,S),m(v-.036,S-.012),m(p-.015,S-.014)];if(u){let y=[s,rt,o===2?qe:16378313,s,s,s,s,jt,Rt,rt,Rt,rt];for(let C=0;C<w.length;C++){let I=(C+1)%w.length;ut(n,y[C],u[C],w[C],w[I],u[I])}e.bar(qe,.011,u[9],w[9],6),e.bar(o===2?Pt:16444624,.005,u[7],w[7],5),(c||b<.87)&&e.bar(qe,.007,u[4],w[4],6)}else ut(n,jt,...w);if(e.bar(Pt,.01,m(v-.006,S+.032),m(v+.012,S+.032),6),b>.16&&b<.94){let[y,C,I]=w[4];e.bar(Vo,.016,[y,C-.004,I],[y,C+.003,I],9),e.bar(Pt,.009,[y,C+.002,I],[y,C+.009,I],6)}u=w}if(ut(n,s,...u),!c){ut(n,Rt,[r*.68,l+.051,-1.756],[r*.805,l+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let f=1.754;ut(n,rt,[r*.462,1.209,f],[r*.77,1.253,f],[r*.961,1.231,f],[r*.922,1.092,f],[r*.682,1.029,f],[r*.46,1.107,f]),t.box(Rt,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let d=(x,v,g,p,M=.014,S=16720138)=>i.bar(S,M,[x*r,v,f+.01],[g*r,p,f+.01],7);if(d(.542,1.169,.898,1.202,.019),d(.898,1.202,.881,1.129,.018),a)d(.881,1.128,.716,1.077);else for(let x=0;x<4;x++)d(.65+.054*x,1.106+.005*x,.69+.054*x,1.11+.005*x,.011);for(let x=0;x<9;x++)i.box(16756096,r*(.566+.038*x),1.171+.00355*x,f+.03,.028,.009,.006,0,0,r*.096);d(.929,1.203,.912,1.149,.009,16747560),e.bar(qe,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(qe,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function z0(n){if(qf.has(n))return qf.get(n).clone();let e=new dn,t=qt(),i=qt(),r=qt(),s=qt(),o=n===2?15857147:xi[n]?.color??16278802,a=n===1||n===3,c=a?1.697:n===2?1.894:1.783,l=a?.69:.655,h=a?-.38:-.44,u=a?.64:.55,f=a?.774:.752,d=k2(n,o);t.box(Rt,0,.56,-.127,1.13,.25,2.64),t.box(qe,0,.424,-.12,.94,.04,2.74),t.box(jt,0,.823,.14,1.39,.446,1.53),t.box(rt,0,.965,-.713,1.32,.22,.39),t.box(Vo,0,.837,.985,.891,.498,.83),t.bar(qe,.167,[0,.569,1.178],[0,.569,1.702],12,.145),i.bar(qe,.117,[-.415,.554,1.335],[.415,.554,1.335],12),i.bar(qe,.033,[-.402,.611,1.842],[.402,.611,1.842],10),i.box(qe,0,.579,1.447,.53,.367,.43),t.box(Vo,0,.625,1.682,.471,.287,.063),i.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let m of[-1,1]){let b=m*f,_=m*l;L0(r,i,t,s,m,o,n,a,!1),n!==2&&L0(r,i,t,s,m,o,n,a,!0),ut(r,9998985,[0,.391,-1.327],[m*.46,.409,-1.344],[m*.367,.619,-1.879],[0,.618,-1.901]),i.bar(Pt,.014,[m*.371,.618,-1.882],[0,.618,-1.908],8);for(let A=0;A<3;A++){let D=m*(.056+.112*A);i.bar(qe,.014,[D,.597,-1.85],[D,.59,-1.871],6),i.bar(Za,.01,[D,.59,-1.87],[D,.582,-1.879],6),t.bar(Rt,.02,[D,.568,-1.785],[D,.506,-1.642],7)}for(let A=0;A<7;A++)i.box(7829881,m*(.021+A*.045),.798,-1.794,.008,.226,.008);ut(r,qe,[0,.384,1.351],[m*.384,.414,1.26],[m*.273,.521,1.796],[0,.508,1.808]),ut(r,jt,[0,.508,1.808],[m*.273,.521,1.796],[m*.406,.641,1.776],[0,.692,1.796]),ut(r,8682608,[0,.478,1.811],[m*.243,.497,1.81],[m*.34,.588,1.828],[0,.591,1.836]);for(let A=0;A<3;A++){let D=m*(.047+A*.081);i.bar(Rt,.024,[D,.541,1.811],[D,.548,1.832],8),i.bar(14538690,.012,[D,.541,1.832],[D,.545,1.838],6)}i.bar(qe,.033,[m*.396,.61,1.843],[m*.58,.785,1.716],10),i.bar(qe,.033,[m*.578,.782,1.72],[m*.578,.877,1.407],10),t.box(Vo,m*.217,.601,1.85,.089,.097,.072),i.bar(Pt,.019,[m*.157,.604,1.895],[m*.281,.604,1.895],8),t.put(new wt(.054,.013,6,16),n===2?15832074:14233612,m*.219,.551,1.892,.111);for(let A=0;A<3;A++)t.box(Rt,.111*m,.677+.021*A,1.809,.195,.012,.023);i.bar(qe,.034,[.799*m,.502,-.714],[.799*m,.502,.718],8);for(let A of[-.737,.737])i.bar(qe,.031,[.802*m,.503,A],[.613*m,.527,A*1.103],8);t.bar(rt,.045,[b*.77,.52,-.882],[b,.53,.869]),t.bar(3618362,.036,[b,.537,-.96],[b,.538,.83]),t.bar(rt,.035,[b,1.09,-.957],[_,c,h]),t.bar(rt,.033,[_,c,h],[_,c,u]),t.bar(rt,.035,[_,c,u],[b,.78,.76]),t.bar(rt,.032,[_,c,u],[b*.84,1.11,1.415]),t.bar(rt,.026,[_,c,u],[-_,1.017,.582]),t.bar(rt,.021,[b,1.017,-.76],[b,1.15,.602]),t.bar(rt,.024,[b*.82,1.196,.66],[b*.68,1.13,1.542]),ut(r,o,[b,.583,-.711],[b,.58,.572],[b,1.204,.735],[b,1.051,-.843]),ut(r,2763564,[b,.58,-.72],[b,.58,.592],[b*.71,.43,.73],[b*.71,.43,-.53]),ut(r,rt,[b,1.06,-.83],[b,1.211,.742],[b*.82,1.113,.642],[b*.82,1.025,-.794]),ut(r,jt,[b,.59,.56],[b,1.206,.742],[b*.79,1.049,1.47]),D0(e,d,b+m*.004,.876,-.029,1.129,.469,m*ft/2);for(let A=0;A<4;A++)i.bar(Za,.012,[b,.623,A*.335-.58],[b+m*.018,.623,A*.335-.58],6);let E=(A,D)=>{let B=l+(f-l)*D,z=h+(u-h)*A;return[B*m,c-.006-(c-1.071-A*.123)*D,z+(A*.732+(1-A)*-.915-z)*D]};for(let A=1;A<8;A++)t.bar(2500136,.01,E(A/8,0),E(A/8,1),5);for(let A=1;A<5;A++)t.bar(2434087,.011,E(0,A/5),E(1,A/5),5);t.bar(rt,.025,[b,1.204,.713],[b*.896,c-.018,u]),t.bar(rt,.032,[b,1.07,-.92],[b,1.084,-.756]),t.bar(rt,.023,[b*.862,.869,1.152],[b,1.193,.591]),ut(r,jt,[b,.673,.561],[m*.795,1.22,.691],[m*.886,1.18,.928],[m*.807,.94,.861]);for(let A=0;A<4;A++)i.bar(qe,.015,[m*(.776+A*.006),.919+A*.065,.638],[m*(.812+A*.021),.983+A*.065,.841],5);let R=a?.882:1.002;ut(r,o,[0,1.113,-.894],[b*.85,1.152,-.898],[b*.91,R+.036,-1.72],[0,R,-1.79]),ut(r,o,[b*.85,1.152,-.898],[b*.91,R+.036,-1.72],[.594*m,R+.055,-1.709],[.595*m,1.17,-.911]),ut(r,rt,[0,1.124,-.903],[m*.235,1.143,-.9],[m*.163,R+.033,-1.71],[0,R+.022,-1.8]),ut(r,rt,[b*.91,R+.036,-1.72],[0,R,-1.79],[0,R-.158,-1.783],[b*.91,R-.121,-1.741]),t.bar(rt,.023,[0,1.103,-.909],[b,1.132,-.9]),ut(r,jt,[b*.845,1.152,-.898],[m,1.135,-1.084],[b,.599,-.691],[b,1.05,-.84]),ut(r,jt,[b*.92,R+.036,-1.72],[m*.36,R,-1.795],[m*.31,.658,-1.789],[m*.685,.867,-1.747]);let w=(A,D)=>[A*m,R+D,-1.855+.095*A];ut(r,Rt,w(.368,-.046),w(.81,.069),w(.761,-.038),w(.484,-.154)),i.bar(qe,.015,w(.368,-.046),w(.81,.069),7),t.box(Rt,.591*m,R-.043,-1.729,.39,.124,.113,0,.109*m,.27*m),i.bar(qe,.018,[.396*m,R-.139,-1.825],[.793*m,R-.037,-1.786],9);for(let A=0;A<3;A++){let D=.555+A*.084;t.bar(6314326,.03,[m*D,R-.073+A*.022,-1.764],[m*D,R-.073+A*.022,-1.803+.009*A],10),s.bar(16774874,.019,[m*D,R-.072+A*.022,-1.803+.009*A],[m*D,R-.072+A*.022,-1.812+.009*A],9)}let y=Math.atan((1.113-R)/.896),C=(A,D,B)=>[m*A,1.112-(1.113-R)*D+B,-.896-.894*D];t.bar(qe,.014,C(.572,.03,.042),C(.591,.936,.037),7);for(let A of[.13,.802])i.bar(Pt,.028,C(.498,A,.027),C(.498,A,.037),12),t.bar(Rt,.017,C(.498,A,.036),C(.498,A,.042),10);t.box(rt,...C(.372,.456,.025),.184,.029,.319,-y);for(let A=0;A<5;A++)i.box(qe,...C(.372,.323+.066*A,.048),.16,.012,.041,-y-.358);if(s.bar(Gr,.011,w(.41,-.05),w(.758,.04),7),s.bar(Gr,.009,w(.759,.04),w(.724,-.027),7),s.bar(Gr,.009,w(.424,-.056),w(.489,-.124),7),ut(r,rt,C(.537,.1,.057),C(.554,.83,.055),C(.272,.96,.045)),ut(r,Gr,C(.497,.742,.057),C(.527,.794,.058),C(.281,.96,.047)),t.bar(qe,.037,[m*.529,.636,-1.816],[m*.39,.83,-1.863]),(n===0||n===2)&&(i.bar(n===2?Gr:qe,.043,[m*.62,.59,-1.79],[m*.44,.93,-1.95],9),i.bar(n===2?Gr:qe,.043,[m*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new wt(.054,.014,6,13),15216141,m*.271,.59,-1.91,-.12)),n===1)for(let A=0;A<5;A++){let D=.425+.077*A;i.bar(qe,.014,[m*D,R-.186+.027*A,-1.846],[m*(D+.05),R+.012+.026*A,-1.838],5)}n===3&&(ut(r,16775391,[m*.04,1.138,-.903],[m*.17,1.153,-.9],[m*.129,R+.049,-1.71],[m*.033,R+.034,-1.791]),i.bar(Pt,.04,[b*1.11,.571,-.705],[b*1.11,.55,.753],8)),t.bar(Rt,.021,[0,1.148,-.913],[f*m,1.148,-.913]),i.bar(qe,.012,[m*.54,1.15,-.938],[m*.33,1.224,-.887]),t.bar(Rt,.013,[m*.063,1.172,-.915],[m*.64,1.273,-.845],6),t.bar(rt,.017,[b,1.22,-.638],[b*1.22,1.29,-.71]),t.box(Rt,b*1.226,1.292,-.71,.161,.106,.09,0,-m*.214),i.box(Za,b*1.226,1.292,-.661,.125,.08,.01,0,-m*.214),t.box(1448734,.361*m,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*m,1.32,.384,.272,.456,.025,-.15),t.box(rt,.365*m,1.131,.047,.42,.423,.311),t.put(new Gn(.166,16,12),m>0?qe:jt,.345*m,1.407,.031),t.put(new Gn(.168,16,3,0,ft*2,.89,.184),o,.345*m,1.407,.031),i.put(new Gn(.169,16,3,0,ft*2,1.87,.087),Pt,.345*m,1.407,.031),t.box(jt,.345*m,1.329,-.088,.179,.067,.114,.14),i.put(new Gn(.17,16,5,-.16,ft+.32,1.12,.67),2699835,.345*m,1.407,.031,0,ft,0);for(let A of[-1,1])t.bar(A===1?o:jt,.048,[m*.347+A*.16,1.274,.017],[m*.347+A*.137,1.141,-.382]);let I=new Qn([new $i(m*.321,.773,1.633),new $i(m*.539,.811,1.691),new $i(m*.62,1.16,1.412),new $i(m*.568,1.321,1.104)]);t.put(new Or(I,14,.017,5,!1),2632493,0,0,0);for(let A=0;A<3;A++){let D=I.getPoint(A*.27+.24),B=I.getTangent(A*.27+.24).multiplyScalar(.018);i.bar(13420220,.021,D.clone().sub(B).toArray(),D.clone().add(B).toArray(),6)}t.bar(921876,.019,[b,1.046,-.826],[b,1.202,.737],8);for(let A of[-.64,.59]){i.box(qe,b+m*.008,.813,A,.032,.171,.073);for(let D of[.762,.867])i.bar(Pt,.011,[b,D,A],[b+.029*m,D,A],6)}i.bar(9276035,.061,[b,1.121,.568],[b+.016*m,1.121,.568],14),t.bar(1645596,.043,[b+.016*m,1.121,.568],[b+.022*m,1.121,.568],12),i.box(8750212,b+.026*m,1.121,.568,.018,.013,.058);for(let A=0;A<6;A++){let D=A*.052;i.bar(A%2?11707281:7362629,.083,[m*(.336+D*.1),.87+D*.155,1.445+D],[m*(.338+D*.1),.873+D*.155,1.464+D],12)}for(let A=0;A<4;A++){let D=A*ft/2+.785;i.bar(15720647,.007,[m*.375+.078*ln(D),.931+.077*It(D),1.856],[m*.377+.078*ln(D),.934+.077*It(D),1.883],5)}i.bar(qe,.061,[m*.414,.497,.417],[m*.62,.497,.417],10),i.bar(Pt,.024,[m*.616,.497,.417],[m*.65,.497,.417],6);for(let A of[-1,1]){let D=A*(a?1.37:1.327),B=D+A*.136,z=A<0?1.043:1.167;t.bar(rt,.053,[m*.424,.666,D],[m*.538,z,B],8),i.bar(qe,.036,[m*.53,z,B],[m*.675,z,B],9),i.bar(Pt,.022,[m*.676,z,B],[m*.703,z,B],6);for(let te of[-1,1])i.bar(qe,.041,[m*.177,.462,D+.173*te],[m*.378,.685,D+.174*te],7)}i.bar(12956826,.046,[m*.563,.907,1.146],[m*.555,1.403,1.083],10);for(let A of[.965,1.35])t.box(rt,.558*m,A,1.114,.122,.04,.13);t.bar(2697516,.03,[m*.53,.636,1.592],[m*.48,1.192,1.799]),t.bar(2697516,.03,[m*.421,1.162,1.807],[m*.413,1.36,1.04]),t.bar(rt,.026,[m*.45,1.156,1.397],[m*.48,1.155,1.79]),i.bar(qe,.03,[m*.223,.587,1.708],[m*.46,1.18,1.831]),i.bar(10718064,.079,[m*.327,.855,1.358],[m*.377,.934,1.862],14),i.bar(Za,.084,[m*.372,.929,1.826],[m*.377,.935,1.874],14),i.put(new wt(.078,.01,7,22),13351330,.377*m,.936,1.877,-.143,.077*m),t.bar(197638,.07,[m*.376,.935,1.871],[m*.378,.937,1.88],22)}let x=qt();ut(x,7574687,[-f,1.135,-.928],[f,1.135,-.928],[l,c-.027,h-.025],[-l,c-.027,h-.025]);let v=x.finish(new Wt({vertexColors:!0,side:Bt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,v.material.onBeforeCompile=m=>{Go(m,"3.8"),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(v),t.box(1514527,0,c-.092,h-.065,l*2,.098,.015,.666),t.bar(Rt,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new wt(.156,.017,7,24),qe,-.356,1.184,-.39,-.395),t.bar(qe,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(jt,0,1.203,-.715,1.323,.127,.163,-.247);for(let m of[-1,1])t.bar(11352092,.026,[m*.327,1.338,.349],[m*.327,1.105,.577]),t.box(o,m*.259,.668,-1.877,.103,.037,.062),t.box(rt,m*.259,.661,-1.902,.047,.022,.031);t.box(Rt,0,.796,-1.724,.756,.304,.126);for(let m=0;m<5;m++)i.box(qe,0,.695+.052*m,-1.795,.671,.016,.022);t.bar(rt,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(rt,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(rt,.035,[-l,c,h],[l,c,h]),t.bar(rt,.032,[-l,c,u],[l,c,u]),t.bar(rt,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(rt,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let m of[-1,1]){i.put(new wt(.179,.012,5,22),8880765,m*.245,1.365,.812);for(let b=0;b<8;b++){let _=b*ft/4;t.box(qe,m*.245+.105*ln(_),1.365+.105*It(_),.801,.131,.052,.023,0,0,_+.29)}i.bar(2960946,.05,[m*.245,1.365,.81],[m*.245,1.365,.837],9)}t.box(jt,0,1.362,.659,1.012,.556,.192,.104);for(let m=-8;m<=8;m++)i.box(qe,m*.057,1.356,.77,.01,.478,.018,.104);for(let m=-4;m<=4;m++)t.box(Rt,0,1.36+.051*m,.784+.005*m,.956,.018,.014);t.box(rt,0,c-.115,.701,1.285,.102,.061);for(let m of[-1,1])t.bar(rt,.026,[l*m,c,u],[.593*m,c-.106,.701]),i.bar(qe,.016,[l*m,c,u],[.591*m,c-.233,.692]);t.box(jt,0,c-.044,(u+.701)/2,1.238,.115,.712-u);for(let m=-8;m<=8;m++)i.box(qe,.065*m,c-.043,.715,.049,.014,.026);if(n===2&&t.box(rt,0,c-.209,.711,1.129,.128,.036),a)for(let m of[-1,1])s.box(16719893,.489*m,c-.11,.737,.214,.065,.021),s.box(16759393,.283*m,c-.11,.737,.134,.038,.021);else{s.box(16719885,0,c-.121,.737,1.16,.047,.021);for(let m=-9;m<=9;m++)s.box(16747888,m*.059,c-.121,.752,.042,.017,.009)}let g=Qf(o),p=a?.521:.239,M=a?1.51:1.659;g.rotation.set(p,0,ft/2),g.position.set(0,1.363,M),e.add(g);for(let m of[-1,1]){let b=n===0?14907172:n===2?15247927:o,_=(w,y,C)=>[w*m,1.363+y*ln(p)-C*It(p),M+y*It(p)+C*ln(p)],E=[m*.188,1.197,M-.464];for(let w of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*m,.956,1.806]]){let[y,C,I]=E,[A,D,B]=w;i.box(b,y,(C+D)*.5,(I+B)*.5,.053,.012,Math.hypot(D-C,B-I)+.005,Math.atan2(C-D,B-I)),t.box(2631204,y+m*.013,(C+D)*.5,(I+B)*.5,.006,.014,Math.hypot(D-C,B-I)+.005,Math.atan2(C-D,B-I)),E=w}let R=_(.183,.183,.221);i.box(qe,...R,.077,.028,.097,p);for(let w of[.179,.255])i.box(Pt,..._(.183,.208,w),.087,.015,.019,p);i.box(14140075,..._(.183,.215,.217),.036,.015,.057,p),i.bar(qe,.026,[.277*m,1.151,M-.217],[.277*m,1.171,M+.221],8),i.bar(qe,.022,[.277*m,1.171,M+.221],[m*.144,.942,1.791],8)}let S=Uh(512,214,(m,b,_)=>{m.fillStyle="#191c1c",m.fillRect(0,0,b,_),m.fillStyle="#f7f1dc",m.font="italic 1000 195px sans-serif",m.textAlign="center",m.fillText("T"+U0[n],b/2,178,459);let E=m.createLinearGradient(0,37,0,_);E.addColorStop(0,"#9b6b3e00"),E.addColorStop(1,"#8e5831ac"),m.fillStyle=E,m.fillRect(0,0,b,_),m.fillStyle="#dfab6c80";let R=191;for(let w=0;w<1985;w++)R=R*16807%2147483647,m.fillRect(R%b,_-(R%186)**2/187,1+w%4,2);for(let w of[17,b-17])for(let y of[17,_-17])m.fillStyle="#b8b1a7",m.beginPath(),m.arc(w,y,8,0,2*ft),m.fill()});t.box(rt,0,.853,1.787,.495,.223,.085),D0(e,S,0,.857,1.834,.472,.197),t.box(Rt,0,c+.004,(h+u)/2,l*2+.055,.035,u-h+.14),t.box(o,0,c+.035,(h+u)/2,l*2+.033,.029,u-h+.148);for(let m of[-1,1]){let b=[m*(l+.016),c+.049,h-.074],_=[m*(l+.016),c+.049,u+.074],E=[m*(l+.045),c+.011,h-.068],R=[m*(l+.045),c+.011,u+.068];ut(r,o,b,_,R,E),i.bar(qe,.01,E,R,7);for(let w=0;w<4;w++){let y=h+w*(u-h)/3;i.bar(Pt,.01,[m*(l-.014),c+.049,y],[m*(l-.014),c+.055,y],6)}}for(let m of[-1,1])t.box(jt,m*(l-.072),c+.051,(h+u)/2,.087,.009,u-h+.145),t.box(16181710,m*(l-.133),c+.051,(h+u)/2,.015,.006,u-h+.145),ut(r,rt,[m*.41,c+.053,.453],[m*.29,c+.154,.518],[m*.29,c+.116,-.258],[m*.385,c+.054,-.341]),ut(r,qe,[m*.29,c+.154,.518],[m*.29,c+.116,-.258],[0,c+.116,-.258],[0,c+.154,.518]),t.box(Rt,m*.49,c-.141,.71,.262,.153,.044);t.box(Rt,0,c+.064,.161,.58,.083,.744),t.box(Rt,0,c+.084,.557,.536,.098,.078);for(let m=0;m<4;m++)i.box(qe,0,c+.061+m*.023,.598,.506,.011,.023,.412);t.box(rt,0,c+.104,-.285,.492,.07,.157);for(let m of[-1,1]){i.bar(qe,.043,[m*.122,c+.124,.038],[m*.122,c+.124,-.637],10);for(let b of[-.573,-.479,-.39])i.bar(Pt,.048,[m*.122,c+.124,b],[m*.122,c+.124,b+.031],8);t.bar(Rt,.033,[m*.122,c+.124,-.635],[m*.122,c+.124,-.641],8)}t.box(Rt,0,c-.042,h-.114,1.083,.123,.127),i.bar(qe,.014,[-.557,c+.023,h-.176],[.557,c+.023,h-.176],8);for(let m=0;m<6;m++){let b=(m-2.5)*.176;i.box(qe,b,c-.042,h-.179,.153,.092,.012),s.box(n===0?16745472:11185840,b,c-.042,h-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(n===0?16770197:Gr,b+_*.044,c-.042,h-.198,.033,.048,.011)}if(t.bar(Rt,.009,[.581,1.407,.677],[.604,c+.479,.907],5),s.bar(16738339,.013,[.604,c+.457,.903],[.604,c+.486,.909],5),n===2){for(let _=0;_<4;_++){let E=(_-1.5)*.268;t.bar(Rt,.131,[E,c+.149,h+.048],[E,c+.149,h-.128],16),i.bar(Gr,.129,[E,c+.149,h-.129],[E,c+.149,h-.148],16),s.bar(16772036,.108,[E,c+.149,h-.148],[E,c+.149,h-.157],16)}let m=qt(),b=15199730;for(let _ of[-1,1]){ut(m,b,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),ut(m,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),ut(m,b,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),ut(m,Pt,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),t.box(Rt,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let E=-3;E<=3;E++){let R=.699+.043*E;s.box(16738120,_*R,1.216-.0044*E,1.795,.033,.037,.011,0,0,-_*.103)}for(let E of[1.078,1.337,1.587])i.bar(qe,.012,[_*.937,1.196,E],[_*.991,1.196,E],6);m.bar(b,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),m.bar(b,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),m.bar(b,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),m.bar(b,.028,[_*.684,c-.083,.71],[_*.541,1.297,1.561],10),m.bar(b,.034,[_*.692,c+.024,h],[_*.66,c+.036,u+.11],10),t.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let E of[-1,1])m.bar(b,.021,[_*.809,.561,E*.698],[_*.798,1.071,E*.718],8)}m.bar(b,.054,[-.364,.63,1.832],[.364,.63,1.832],14),m.bar(b,.036,[-.675,c+.027,.677],[.675,c+.027,.677],12),m.box(b,0,c+.018,.649,1.379,.061,.161),Is(e,m,Ka)}if(n===4){for(let m of[-1,1])i.bar(qe,.026,[m*.554,1.212,1.131],[m*.643,1.899,1.533],8),i.bar(qe,.021,[m*.552,1.302,1.582],[m*.643,1.887,1.533],7),t.box(jt,m*.974,1.941,1.56,.026,.201,.369,-.176),i.box(o,m*.974,1.944,1.571,.031,.029,.298,-.176);t.box(jt,0,1.923,1.556,1.94,.052,.312,-.163),i.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return Is(e,t,F0),Is(e,i,k0),Is(e,r,n===2?Ka:O0),Is(e,s,Kf),qf.set(n,e),e.clone()}var $f=new Map;function B2(n,e){let t=n+(e?16777216:0);if($f.has(t))return $f.get(t);let i=qt(),r=qt(),s=qt(),o=qt(),a=qt(),c=[],l=e?144:72,h=9;for(let x=0;x<=l;x++){let v=x/l,g=v+.036*It(v*ft)-.012*It(2*ft*v),p=v*h*2*ft;c.push(new $i(.069*ln(p),.117+.737*g,.069*It(p)))}let u=new Je(n).multiplyScalar(1.47);i.put(new Or(new Qn(c),l,.0165,e?7:5,!1),u,0,0,0),i.bar(15265269,.029,[0,0,0],[0,1,0],10),i.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let x of[.075,.846])i.bar(2631722,.088,[0,x,0],[0,x+.047,0],10),i.bar(16768170,.089,[0,x+.015,0],[0,x+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let x of[.059,.274,.321])a.bar(3882049,.055,[0,x,0],[0,x+.019,0],10);a.bar(Pt,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let f=(x,v,g,p)=>a.bar(p,g,[.12,x,0],[.12,x+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),f(.038,.293,.038,u),f(.072,.036,.041,jt),f(.131,.124,.0395,15984335),f(.173,.019,.041,Pt),f(.292,.034,.042,jt),f(.331,.014,.031,Pt),f(.345,.021,.015,n),a.bar(Pt,.014,[0,.033,0],[.12,.033,0],8);for(let x of[-1,1])r.bar(8618627,.036,[0,0,x*.184],[0,1,0],7),r.bar(Pt,.039,[0,0,x*.184],[0,.135,x*.159],7),s.bar(10197134,.027,[0,0,x*.156],[0,1,0],7),s.bar(u,.034,[0,.72,x*.044],[0,.91,x*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let x=0;x<5;x++)r.bar(2630954,.069,[0,.515+x*.061,0],[0,.569+x*.061,0],8,.045);r.bar(Pt,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(qe,.042,[0,.84,-.128],[0,.84,.128],8);for(let x of[-1,1])r.bar(Pt,.026,[0,.84,.115*x],[0,.975,.012*x],7);i.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),i.bar(Pt,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(qe,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let x of[-1,1])o.box(u,.036*x,.59,0,.004,.46,.036);for(let x of[-1,1])o.box(8815225,0,.502,.052*x,.093,.876,.014);for(let x of[.045,.944])o.bar(qe,.064,[-.056,x,0],[.056,x,0],8);let d=[r.finish(Zi),s.finish(Zi),i.finish(Jf),a.finish(Jf),o.finish(k0)];for(let x of d)x.castShadow=!0;return $f.set(t,d),d}function z2(n,e){let[t,i,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(l=>{let h=new vs(.282,.282,2.52,16).rotateX(ft/2).translate(l*t,i,r+1.11),u=new Float32Array(h.attributes.position.count).fill(l);return h.setAttribute("sideSign",new ot(u,1)),h}),o=Lh(s);for(let l of s)l.dispose();let a=new Nt({transparent:!0,side:Mi,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),c=new dt(o,a);return c.name="twin-exhaust",c.renderOrder=3,c}function V2(){let e=new Float32Array(57),t=new Float32Array(19),i=new ct;i.setAttribute("position",new ot(e,3).setUsage(Hn)),i.setAttribute("phase",new ot(t,1).setUsage(Hn));let r=new Nt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new gs(i,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(c,l){let h=Pe((38-c.hp)/32,0,1);if(a+=(h-a)*(1-Math.exp(-l*10)),s.visible=a>.018,!!s.visible){o+=l,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let u=0;u<19;u++){let f=t[u]=(o*1.12+u/19)%1,d=.39+It(12.39*u)*(.021+f*.35);e[u*3]=d+It(o*3)*f*.25,e[u*3+1]=1.08+f*(1.67+.48*It(u*35.81)),e[u*3+2]=1.85+f*(.55+Math.min(5.3,c.v*.163))}i.attributes.position.needsUpdate=i.attributes.phase.needsUpdate=!0}}}}var V0=new Wt({vertexColors:!0,metalness:.4,roughness:.136,side:Bt});V0.onBeforeCompile=n=>Go(n,".65");var G2=[z0,w0,E0,A0],Zf=new Map;function H2(n,e){if(!n)return z0(e);let t=n*5+e;if(!Zf.has(t)){let i=G2[n](e,{kit:qt,metal:Zi,paint:F0,lacquer:O0,nickel:Ka,rubber:jf,bulb:Kf,glass:V0,tire:Qf});Zf.set(t,i)}return Zf.get(t).clone()}function G0(n,e=!1,t=null,i=0){let r=mi.includes(t)?t:mi[Zs[i][n]];U2(e);let s=new dn,o=H2(i,n),a=[],c=[],l=new $i,h=.448,u=n===2?15857147:xi[n].color,f=i===3?Wf(n):n===1||n===3?1.37:1.327;s.add(o);for(let y of[-1,1]){for(let B of[-f,f]){let z=Qf(u,e,i,n),te=B2(r,e),[J,ce,fe,xe,se]=te.slice(0,B<0?4:5).map(de=>de.clone());xe.scale.x=y,z.position.set(y*.93,h,B),z.rotation.y=y<0?ft:0,z.name=(B<0?"front":"rear")+(y<0?"-left":"-right"),fe.name=z.name+"-spring",a.push({w:z,d:y,z:B,lower:J,upper:ce,spring:fe,sleeve:xe,blade:se}),s.add(z,J,ce,fe,xe),se&&s.add(se)}let C=qt();C.box(6579558,0,0,0,.082,.137,1.199),C.box(11247245,.046*y,-.066,0,.048,.033,1.187);for(let B of[-1,1])for(let z of[.16,.35,.547])C.bar(Pt,.012,[.053*y,.048,B*z],[.071*y,.048,B*z],6);for(let B=-1;B<=1;B++)C.box(qe,.035*y,0,B*.508,.054,.139,.086);C.box(i?r:u,.051*y,0,0,.027,.037,.85);let I=C.finish(N2),A=qt();I.castShadow=!0;for(let B of[-1,1])A.bar(Za,.027,[0,0,.38*B],[y,0,.38*B]);let D=A.finish(Zi);I.position.set(y*.791,.633,0),D.position.set(y*.544,.635,0),D.scale.x=.25,c.push({head:I,shaft:D,d:y}),o.add(I,D)}let d=new dt(new vs(.04,.04,1,6),new on({color:16773009}));s.add(d);let x=z2(e,i);i===3&&n===2&&(x.position.y=.714*(.927-1)),o.add(x),d.visible=x.visible=!1;let v=V2();s.add(v.points);let g=n===1||n===3?1.697:n===2?1.894:1.783,p=qt();for(let y of[-1,1])p.bar(16777215,.014,[y*.719,.629,1.59],[y*.719,1.202,1.55]),p.bar(16777215,.018,[y*.738,1.245,.709],[y*.671,g-.038,.605]),p.box(16777215,.859*y,.62,0,.011,.025,1.002);p.box(16777215,0,g-.028,.728,1.305,.033,.016);let M=p.finish(new on({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:Vr}));i===2&&M.scale.set(1.1,.88,1.12),M.visible=!1,o.add(M);let S=P0(o,a,h),m=0,b=!1,_=1.8,E=2.35,R=0,w=0;return{group:s,tires:a,dispose(){for(let{head:y,shaft:C}of c)y.geometry.dispose(),C.geometry.dispose();for(let y of[x,d,v.points,M])y.geometry.dispose(),y.material.dispose();s.clear()},update(y,C){s.position.set(y.x,y.y,-y.s),s.rotation.set(y.pitch,-y.yaw,y.roll,"YXZ"),m+=C,y.shield>1&&!y.out&&(b=!0),(!y.shield||y.out)&&(b=!1),y.shot>w+.01&&(E=y.fury?.66:2.35),y.ram>R+.01&&(_=y.fury?.72:1.8),w=y.shot,R=y.ram,M.visible=!!(b||y.fury||y.hit>.28)&&!y.out,M.visible&&(M.material.color.setHex(y.hit>.28?16751927:y.fury&&(!b||It(m*5)>0)?16724e3:2018047),M.material.opacity=.76+.21*It(m*9.5)),v.update(y,C),S(y,C);for(let{head:I,shaft:A,d:D}of c){let B=y.dir===D&&y.ram>_-.46?2.6*It((_-y.ram)*6.82):0;I.position.x=D*(.791+B),A.scale.x=.251+B}if(x.visible=!!y.boost&&!y.out,x.visible){let I=x.material.uniforms;I.time.value=m,I.thrust.value=.86+.26*Pe(y.v/78,0,1)+(y.nitro>0?.12:0)}if(d.visible=y.shot>E-.16,d.visible){d.material.color.setHex(y.fury?16729633:16773009);let I=l.set(y.dx,y.dy,-y.beam).applyQuaternion(s.quaternion.clone().invert());d.position.copy(I).multiplyScalar(.5),d.position.y+=1.91,d.scale.y=I.length(),d.quaternion.setFromUnitVectors(L2,I.normalize())}}}}var{sin:yr,cos:Wr,PI:_r,abs:W2,max:yT,min:H0}=Math,Ho={nitro:60671,repair:5177221,shield:4691199,fury:16738593},Dn=1712163,X2=2301983,q2=3222569,Hr=9407875,Ds=4999235,Qa=8799273,Nh=16759316;function Fh(n,e=256,t=e){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"),e,t);let r=new Vn(i);return r.colorSpace=Ct,r.anisotropy=4,r}function Y2(){let n=Fh((e,t)=>{let i=18,r=()=>(i=i*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,_r*2),e.fill())}});return n.wrapS=n.wrapT=Ti,new Wt({map:n,metalness:.24,roughness:.66,vertexColors:!0})}function $2(n,e){let t=qt(),{box:i,bar:r,put:s}=t;function o(u,f,d,x){i(Dn,u,f,d,x,.22,.046);for(let v=0;v<5;v++)i(Nh,u+x*(v-2)*.188,f,d+.027,x*.091,.236,.013,0,0,-.48)}function a(u,f,d,x,v,g,p=0,M=0){s(new wt(x,v,6,24),g,u,f,d,p,M)}if(n==="tires"){for(let u=0;u<3;u++){let f=u===2?.07:u===0?-.52:.53,d=u===2?.83:.23,x=u===2?.04:-.11,v=u===2?.57:_r*.5;a(f,d,x,.374,.156,X2,v);for(let g=0;g<20;g++){let p=2*_r*g/20,M=Wr(p)*.52,S=yr(p)*.52,m=new zn().setFromEuler(new bn(v,0,p));s(new Vi(.057,.111,.225),q2,f+M,d+S*Wr(v),x+S*yr(v),m)}a(f,d-.102*yr(v),x+.102*Wr(v),.295,.019,Ds,v)}o(0,.29,.473,1.86);for(let u of[-1,1])i(Qa,.76*u,.18,.44,.052,.54,.048)}else if(n==="barrel"){for(let u=0;u<2;u++){let f=u===0?-.48:.46,d=u===0?-.17:.09,x=u===0?1.23:1.07;r(u===0?12334876:13976593,.419,[f,0,d],[f,x,d],24);for(let v of[.04,x*.31,x*.68,x-.02])a(f,v,d,.42,.023,Ds,_r*.5);r(16768925,.422,[f,x*.38,d],[f,x*.61,d],24),r(Dn,.083,[f+.21,x,d],[f+.21,x+.036,d],10),i(Dn,f,.49*x,d+.428,.212,.212,.02,0,0,_r*.25),i(Nh,f,.49*x,d+.442,.162,.162,.015,0,0,_r*.25),i(Dn,f,.51*x,d+.455,.042,.11,.012),i(Dn,f,.423*x,d+.455,.04,.034,.012);for(let v=0;v<12;v++)i(v%2?Qa:Ds,f+.36*yr(v*.21),x*.21+.024*v,d+.415*Wr(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(n==="wreck"){i(Qa,0,.46,0,1.48,.71,1.02,.04,0,.03),i(Dn,0,.19,.04,1.78,.23,1.13),i(Ds,0,.77,0,1.61,.18,1.12);for(let u of[-1,1]){i(Dn,.52*u,.92,0,.56,.29,1.11,0,0,-.34*u);for(let f=0;f<4;f++){let d=f*.25-.39;r(Hr,.074,[.57*u,1.03,d],[.96*u,.69,d],8),r(Ds,.077,[.96*u,.69,d],[.92*u,.41,d],8),r(Dn,.053,[.34*u,.78,d],[.34*u,1.18,d],8),r(Qa,.109,[.34*u,1.18,d],[.34*u,1.21,d],8)}for(let f=0;f<6;f++)i(f%2?Hr:Dn,.52*u,.75+f*.045,.578,.49,.027,.14,0,0,-.34*u)}for(let[u,f,d]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,d,[u,f,.51],[u,f,.646],16),a(u,f,.655,d-.021,.018,Hr),r(Hr,d*.32,[u,f,.66],[u,f,.705],8);r(Qa,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(n==="jump")i(Ds,0,2,0,.08,4.28,.083),i(Dn,0,.27,0,.18,.61,.18),i(Nh,0,.55,0,.19,.102,.19),i(Hr,0,4.17,0,1.23,.045,.075);else{let u=Ho[n];i(Dn,0,.54,0,1.48,.94,1.11),i(u,0,.58,0,1.55,.71,1.165),i(Ds,0,1.06,0,1.55,.124,1.14);for(let f of[-1,1]){i(Dn,0,.55,.586*f,.94,.538,.042),i(Dn,.767*f,.548,0,.09,.56,.68);for(let d of[-1,1])i(Dn,.65*f,.556,.5*d,.242,1.11,.24),i(Hr,.65*f,.873,.607*d,.146,.21,.054),r(Hr,.039,[f*.637,.238,.6*d],[f*.637,.238,.646*d],6);for(let d=-2;d<=2;d++)i(Hr,.627*f,1.15,d*.17,.165,.068,.112);i(Dn,0,.545+.484*f,0,1.625,.128,1.235)}}let c=t.finish(e).geometry,l=c.attributes.position,h=new Float32Array(l.count*2);for(let u=0;u<l.count;u++)h[2*u]=l.getX(u)+l.getZ(u)*.43,h[2*u+1]=l.getY(u)+l.getZ(u)*.69;return c.setAttribute("uv",new ot(h,2)),c}function Z2(n){let e="#"+(Ho[n]??Nh).toString(16).padStart(6,"0");return Fh(t=>{function i(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,c],l)=>l?t.lineTo(a,c):t.moveTo(a,c)),t.closePath(),t.fill()}if(n==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])i([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(n==="danger"){i([[128,8],[253,230],[3,230]],"#161510"),i([[128,28],[236,220],[20,220]],e),i([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*_r),t.fill();let r="#fffdf5";if(n==="nitro"&&i([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),n==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),n==="shield"&&(i([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),i([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),n==="fury"){for(let s of[100,156])i([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,n==="jump"?512:256)}function J2(n,e,t,i=!1){let r=new Gi(e,t,36);return r.instanceMatrix.setUsage(Hn),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=i,r.visible=!1,n.add(r),r}function K2(n){let t=new Float32Array(1260),i=new Float32Array(1260),r=[],s=new Map,o=new ct;o.setAttribute("position",new ot(t,3)),o.setAttribute("color",new ot(i,3));let a=new Ra(o,new To({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Vr}));a.frustumCulled=!1,a.renderOrder=6,n.add(a);let c;return(l,h,u)=>{l!==c&&(c=l,r.length=0,s.clear());for(let d of l.list){let x=s.get(d.i)||[0,0],v=d.flash||0,g=d.hit||0;if(!l.test&&W2(d.s-h.s)<70&&(v>x[0]+.15||g>x[1]+.08)){let p=d.event>=4&&d.event<=7&&v>x[0],M=p?Object.values(Ho)[d.event-4]:16747044;for(let S=0;S<42&&r.length<210;S++){let m=S%2?1:-1,b=Math.random;r.push({x:d.x+m*.92,y:d.y+.47+b()*.8,z:-d.s-.53,dx:m*(1+b()*10)+d.vx,dy:1+b()*9,dz:-d.v*(.32+b()*.81)+b()*6,life:.2+b()*.4,c:new Je(S%4?M:16776416)})}}s.set(d.i,[v,g])}let f=0;for(let d=0;d<r.length;d++){let x=r[d];if(x.life-=u,x.dy-=u*20,x.life<=0)continue;r[f]=x;let v=.006+.009*H0(1,x.life*5);x.x+=x.dx*u,x.y+=x.dy*u,x.z+=x.dz*u;let g=H0(1,x.life*5);t.set([x.x,x.y,x.z,x.x-x.dx*v,x.y-x.dy*v,x.z-x.dz*v],f*6),i.set([x.c.r*g*3,x.c.g*g*3,x.c.b*g*3,x.c.r*g*.1,x.c.g*g*.1,x.c.b*g*.1],f*6),f++}r.length=f,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function W0(n){let e={},t={},i=[],r=Y2(),s=new an(1,1),o=(p,M,S=!1)=>{let m=J2(n,p,M,S);return i.push(m),m};for(let p of["tires","barrel","wreck","jump",...Object.keys(Ho)])e[p]=o($2(p,r),r,!0);for(let p of["jump","danger",...Object.keys(Ho)])t[p]=o(s,new on({map:Z2(p),alphaTest:.37,side:Bt}));let a=Fh((p,M)=>{let S=p.createLinearGradient(0,0,M,0);for(let[b,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])S.addColorStop(b,"rgba(255,255,255,"+_+")");p.fillStyle=S,p.fillRect(0,0,M,M),p.globalCompositeOperation="destination-in";let m=p.createLinearGradient(0,0,0,M);m.addColorStop(0,"#fff0"),m.addColorStop(1,"#ffff"),p.fillStyle=m,p.fillRect(0,0,M,M)}),c=Fh((p,M)=>{let S=p.createRadialGradient(M/2,M/2,0,M/2,M/2,M/2);S.addColorStop(0,"#fff"),S.addColorStop(.39,"#ffffff6b"),S.addColorStop(.65,"#ffffff21"),S.addColorStop(1,"#ffffff00"),p.fillStyle=S,p.fillRect(0,0,M,M)});function l(p,M){return o(s,new on({map:p,transparent:!0,opacity:M,blending:Vr,depthWrite:!1}))}let h=l(c,.85),u=l(a,.91),f=o(s,new on({map:c,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d=new Vt,x=new Je,v=K2(n);function g(p,M,S,m,b,_=1,E=1,R=0,w=0,y){d.position.set(M,S,m),d.rotation.set(R,b,w,"YXZ"),d.scale.set(_,E,1),d.updateMatrix(),y!==void 0&&p.setColorAt(p.count,x.setHex(y)),p.setMatrixAt(p.count++,d.matrix)}return(p,M,S)=>{for(let m of i)m.count=0;if(v(p,M,S),!p.test){for(let m=M.cursor||0;m<nn.length;m++){let{x:b,s:_,kind:E}=nn[m],R=_-M.s;if(R>196)break;if(R<0)continue;let w=Ce(b,_),y=-Math.atan(kn(_)),C=Ho[E],I=-_,A=Wr(y),D=yr(y),B=Math.atan(Ce(b-D*.5,_+A*.5)-Ce(b+D*.5,_-A*.5)),z=Math.atan(Ce(b+A*.5,_+D*.5)-Ce(b-A*.5,_-D*.5));g(e[E],b,w,I,y,1,1,B,z),g(f,b,w+.048,I,y,3.65,2.72,-_r*.5+B,z);let te=Math.atan2(M.x-b,R+9),J=Pe((R-30)/95,0,1),ce=Pe(R/9,.035,1);if(C){let fe=1+.09*yr(p.t*6.3+m),xe=2.61+J*1.16,se=(1.44+J*1.5)*ce;g(u,b,w+1.05+3.6*ce,I,te,1.62*fe*ce,7.2*ce,0,0,C),g(h,b,w+xe,I,te,se*2.9*fe,se*2.9*fe,0,0,C),g(t[E],b+.15*yr(te),w+xe,I+.15*Wr(te),te,se,se),g(h,b,w+.075,I,y,4.5,4,-_r*.5+B,z,C),g(t[E],b+.654*yr(y),w+.547,I+.654*Wr(y),y,.522,.522)}else{let fe=(.92+1.32*J)*ce;g(t.danger,b,w+1.98+J*.78,I,te,fe,fe)}}for(let[m,,b]of ci){let _=m-b*.57;if(!(_<M.s-12||_>M.s+212))for(let E of[-1,1]){let R=ht(_)+E*(At(_)+.38),w=Ce(R,_),y=-Math.atan(kn(_-27))-.18*E;g(e.jump,R,w,-_,y),g(t.jump,R+.068*yr(y),w+2.82,-_+.068*Wr(y),y,1.32,2.64)}}}for(let m of i)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0))}}var{min:j2,max:qo,abs:ni,sin:Gt,cos:Li,PI:Oh}=Math,fi=n=>(n=Pe(n,0,1),n*n*(3-2*n)),Wo=n=>()=>((n=Math.imul(1664525,n)+1013904223|0)>>>0)/4294967296;function Q2(){let e=Wo(45),t=new Uint8Array(512*512*4),i=Float32Array.from({length:1024},e);function r(o,a,c){o*=c/512,a*=c/512;let l=o|0,h=a|0,u=fi(o-l),f=fi(a-h),d=c-1,x=l&d,v=l+1&d,g=(h&d)*32,p=(h+1&d)*32;return(i[g+x]*(1-u)+i[g+v]*u)*(1-f)+(i[p+x]*(1-u)+i[p+v]*u)*f}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let c=(o*512+a)*4,l=r(a,o,4),h=r(a,o,16),u=r(a,o,32),f=(o*22+a*4)*Oh*2/512+l*14+h*1.3+u*.62,d=(o*19+a*7)*Oh*2/512+l*11+h*2.2,x=f+.31*Li(f)+.33*Gt(d-f);t[c]=e()*255,t[c+1]=Pe(125+Gt(x)*83+Li(2*x+.7)*25+Gt(d)*27,0,255),t[c+2]=(l*.57+h*.31+u*.12)*255,t[c+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,c=e()*512|0,l=.7+3.4*e()**6;for(let h=-4;h<=4;h++)for(let u=-4;u<=4;u++)u*u+h*h*1.8<l*l&&(t[4*((c+h&511)*512+(a+u&511))+3]=u+h>.35*l?234:45+90*e())}let s=new Ei(t,512,512,Pn);return s.wrapT=s.wrapS=Ti,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=sn,s.minFilter=Rn,s.needsUpdate=!0,s}var eb=[.963,.963,1.036,.906,.897];function tb(n){let e=1.42*Gt(.039*n)+.47*Gt(.102*n);return[-2.65+e+.84*Gt(.061*n),2.65+e-.76*Gt(.084*n),-6.02+1.82*Gt(.026*n+.9)+.63*Gt(.124*n+.21),6.13+1.78*Gt(.043*n+2.45)+.74*Li(.112*n),3.6*Gt(.031*n+.17)+.56*Li(.106*n)]}function nb(n){let{width:e,data:t}=n.image,i=new Uint8Array(e*e*4),r=e-1,s=(a,c,l,h)=>Pe(128+(t[a+l]-t[c+l])*h,0,255);for(let a=0;a<e;a++)for(let c=0;c<e;c++){let l=4*(a*e+c),h=4*(a*e+(c-1&r)),u=4*(a*e+(c+1&r)),f=4*((a-1&r)*e+c),d=4*((a+1&r)*e+c);i[l]=s(u,h,1,1.43),i[l+1]=s(d,f,1,1.43),i[l+2]=s(u,h,3,.72),i[l+3]=s(d,f,3,.72)}let o=new Ei(i,e,e,Pn);return o.wrapS=o.wrapT=Ti,o.anisotropy=4,o.minFilter=Rn,o.magFilter=sn,o.generateMipmaps=!0,o.needsUpdate=!0,o}function ib(n){let e=new Wt({roughness:.97,vertexColors:!0}),t={value:0},i=nb(n),r=new _s().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=Oi,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:n},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:i},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function X0(){let n=[],e=[],t=[],i=new Map;function r(l,h,u,f,d=1){let x=n.length/3,v=i.get(f);return v||(v=new Je(f),i.set(f,v)),n.push(l,h,u),e.push(v.r*d,v.g*d,v.b*d),x}function s(l,h,u,f){t.push(l,h,u,l,u,f)}function o(l,h,u,f,d,x=1,v=1){s(r(...l,d,x),r(...h,d,x),r(...u,d,v),r(...f,d,v))}function a(l,h,u,f,d,x,v){let g=l-f/2,p=l+f/2,M=u-x/2,S=u+x/2,m=h+d;o([g,h,S],[p,h,S],[p,m,S],[g,m,S],v,.77),o([p,h,S],[p,h,M],[p,m,M],[p,m,S],v,.77),o([p,h,M],[g,h,M],[g,m,M],[p,m,M],v,.77),o([g,h,M],[g,h,S],[g,m,S],[g,m,M],v,.77),o([g,m,S],[p,m,S],[p,m,M],[g,m,M],v)}function c(l){let h=new ct;h.setAttribute("position",new et(n,3)),h.setAttribute("color",new et(e,3)),h.setIndex(t),h.computeVertexNormals();let u=new dt(h,l);return u.castShadow=u.receiveShadow=!0,u}return{pt:r,quad:s,panel:o,post:a,finish:c,tri:(l,h,u)=>t.push(l,h,u)}}var Ki=[0];for(let n=1;n<=40;n++)Ki.push(n*.3);for(let n=1;n<=7;n++)Ki.push(12+n*6/7);for(let n=1;n<=72;n++)Ki.push(18+n*1.75);for(let n=1;n<=31;n++)Ki.push(144+n*2.4);for(let n=1;n<=6;n++)Ki.push(218.4+n*3.6);for(let n=1;n<=12;n++)Ki.push(240+8*2**n);Ki.unshift(...Ki.slice(1).reverse().map(n=>-n));function*rb(n,e,t){let i=Ki.length,r=e/2,s=new ct,o=i*(r+1),a=new Float32Array(o*3),c=new Float32Array(o*2),l=new Float32Array(o*4),h=new Float32Array(o),u=new Float32Array(o*3),f=new Uint16Array(r*(i-1)*6),d=0;for(let g=0;g<=r;g++){g%10===0&&(yield);let p=n+g*2,M=ht(p),S=At(p),m=vi(p),b=tb(p),_=p<500?46:1e3*Math.round(p/1e3),E=ni(p-_)<2.5&&_<=Ut;for(let R=0;R<i;R++){let w=Ki[R],y=ni(w),C=M+w,I=Ce(C,p);if(y<S){let B=0;for(let z=0;z<5;z++){let te=ni(ni(w-b[z])-eb[z]);B=qo(B,fi(1-te/.48)*(z<2?1:.66))}I-=.019*B*fi(S-y)}let A=g*i+R;for(let B=0;B<4;B++)l[A*4+B]=b[B];h[A]=b[4],a[3*A]=C,a[3*A+1]=I,a[3*A+2]=-p,c[2*A]=w,c[2*A+1]=S;let D=.962+(1-fi((y-156)/84))*(.052*Li(C*.19+p*.1)+.079*Gt(I*.32+C*.04));if(y>16&&y<178&&m<.95){let B=0;for(let z of[7,17,29]){let te=C+z*.786,J=p+z*.618,ce=Ce(te,J)-I;B=qo(B,fi((ce/z-.411)/.215))}D*=1-.44*B*fi((y-16)/12)*fi((178-y)/60)}if(E){let B=ni(C-ht(_))-At(_)-1.38;D*=1-.64*fi(1-Math.hypot(B*.57,(p-_)*.48))}if(u[3*A]=(.887-.076*m)*D,u[3*A+1]=(.484+.226*m)*D,u[3*A+2]=(.219+.328*m)*D,g&&R){let B=A-i-1,z=A-i,te=A-1,J=!1;if(y>13&&y<240){let ce=a[B*3+1]+I,fe=a[z*3+1]+a[te*3+1];if(ni(ce-fe)>.01){let xe=2*Ce((C+a[B*3])*.5,p-1);J=ni(ce-xe)>ni(fe-xe)}}J?(f[d++]=B,f[d++]=z,f[d++]=te,f[d++]=z,f[d++]=A,f[d++]=te):(f[d++]=B,f[d++]=z,f[d++]=A,f[d++]=B,f[d++]=A,f[d++]=te)}}}yield,s.setAttribute("position",new ot(a,3)),s.setAttribute("uv",new ot(c,2)),s.setAttribute("color",new ot(u,3)),s.setAttribute("grooves",new ot(l,4)),s.setAttribute("skid",new ot(h,1)),s.setIndex(new ot(f,1)),s.computeVertexNormals();for(let g of[0,r]){let p=n+g*2;for(let M=0;M<i;M++){let S=g*i+M,m=a[S*3],b=Ce(m-.65,p)-Ce(m+.65,p),_=Ce(m,p+.65)-Ce(m,p-.65),E=1/Math.hypot(b,1.3,_);s.attributes.normal.setXYZ(S,E*b,E*1.3,E*_)}}let x=s.attributes.normal.array;for(let g=0;g<x.length;g+=3){let p=.69*x[g]+.48*x[g+1]-.54*x[g+2],M=fi((.43-p)/.48);u[g]*=1-.42*M,u[g+1]*=1-.43*M,u[g+2]*=1-.21*M}let v=new dt(s,t);return v.receiveShadow=!0,v}function sb(n){let e=new La({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:n},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function ob(n,e,t,i,r,s){let a=e()*6,c=[],l=.32+.54*e(),h=.83+.68*e(),u=e()*.42;for(let p=0;p<34;p++){let M=a+2*Oh*(p+.34*e())/34,S=e()**4,m=.93+.078*Gt(5*M)+.058*Li(7*M)+e()*.1-.17*S,b=.012*Gt(M*3)+.03*e()-.08*S-u*fi((.46+Gt(M))*.9);c.push([Li(M)*m,Gt(M)*m*h,b,.91+.15*e()-.51*S])}let f=.43+.19*e(),d=Wo(t*713+i*831|0),x=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[f-.11,.9,10703669],[f-.05,.8,8404528],[f,.81,11757121],[f+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],v;for(let p=0;p<x.length;p++){let[M,S,m]=x[p],b=[],_=p>=2&&p<=6?d:e;for(let E=0;E<34;E++){let[R,w,y,C]=c[E],I=S*(1+qo(0,M)*(l-.66))*(.96+.08*_())*s,A=r*(M+qo(0,M)**2*y)+.34*(d()-.5);b.push(n.pt(t+R*I,A,i+w*I,m,C*(.84+d()*.32)))}if(p)for(let E=0;E<34;E++){let R=(E+1)%34;n.quad(v[R],v[E],b[E],b[R])}v=b}let g=n.pt(t,r*(.998-u*.2),i,13074515);for(let p=0;p<34;p++)n.tri(v[p],g,v[(p+1)%34])}function q0(n,e,t,i,r,s,o){let c=e()*6,l=s*(.5+e()*.78),h=n.pt(t,i+l,r,o),u;for(let f=0;f<5;f++){let d=c+f*2*Oh/5,x=s*(.69+e()*.52),v=Li(d)*x,g=Gt(d)*x,p=n.pt(t+v,i-.31*s,r+g,o,.39);f||(u=p),n.pt(t+.61*v,i+l*(.56+.43*e()),r+.61*g,o,.97+e()*.23)}for(let f=0;f<5;f++){let d=u+f*2,x=u+(f+1)%5*2;n.quad(x,d,d+1,x+1),n.tri(x+1,d+1,h)}}function ab(n,e,t,i,r,s){for(let o=0;o<16;o++){let a=o*2.4,c=s*(.3+.76*e()),l=s*(.05+.84*e()),h=s*(.035+e()*.07),u=Li(a)*l,f=Gt(a)*l,d=o%3?12162891:8943681;n.tri(n.pt(t+u*.16-h,i-.09,r+f*.16,d,.3),n.pt(t+u*.16+h,i-.09,r+f*.16+h,d,.42),n.pt(t+u+.18*c,i+c,r+f,d,1.55))}}var Di=1384744,Xo=16774104,Ji=16733964,kh=6709849;function cb(n,e,t){let i=ht(e)+t*(At(e)+.3),r=Ce(i,e),s=-e,o=(kn(e+16)-kn(e-16))/32;if(n.post(i,r-.61,s,.092,1.67,.084,Xo),n.post(i,r+.79,s,.118,.31,.103,Ji),n.post(i,r+.68,s,.111,.11,.105,Di),ni(o)>.0052&&Math.sign(o)===-t){n.post(i,r+.82,s,.084,1.14,.08,kh);let a=Math.atan(kn(e-16))+.22*t,c=(l,h,u=0)=>[i+l*Li(a)-u*Gt(a),r+h,s+l*Gt(a)+u*Li(a)];n.panel(c(-1.25,1.02),c(1.25,1.02),c(1.25,2.4),c(-1.25,2.4),Xo),n.panel(c(-1.19,1.08,.012),c(1.19,1.08,.012),c(1.19,2.34,.012),c(-1.19,2.34,.012),Di);for(let l of[-.52,.52]){let h=l+t*.49,u=l+t*.06;n.panel(c(h,1.17,.023),c(u,1.17,.023),c(u-t*.57,1.71,.023),c(h-t*.57,1.71,.023),16763941),n.panel(c(h-t*.57,1.71,.023),c(u-t*.57,1.71,.023),c(u,2.25,.023),c(h,2.25,.023),16763941)}}else if(e%60===0){n.post(i,r+.75,s,.056,3.52,.056,Di);let a=(h,u)=>{let f=Pe((h-3.52)*1.42,0,1),d=Pe((h-1.21)/3,0,1);return[i+t*(u?.85-f*f*.8:.018),r+h,s+.11*Gt(4*d+e)*u]},c=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],l=[Di,Xo,Di,Ji,Xo,Ji,Ji,Ji,Ji,Ji];for(let h=1;h<c.length;h++){let u=c[h-1],f=c[h];n.panel(a(u,0),a(u,1),a(f,1),a(f,0),l[h-1])}}}function lb(n,e,t){let i=ht(e),r=Ce(i,e),s=At(e)+1.38,o=qo(r,Ce(i-s,e),Ce(i+s,e))+7.35,a=-e;for(let l of[-1,1]){let h=i+l*s,u=Ce(h,e)-.13;n.post(h,u-.94,a,1.04,o-u+2.32,.81,Di),n.post(h,u-.94,a,1.39,1.19,1.19,Di),n.post(h,u-.94,a,1.13,1.38,.86,kh),n.post(h,u+.44,a,1.11,.84,.85,Ji);for(let f=0;f<3;f++){let d=u+1.54+f*.66;n.panel([h-.51,d,a+.41],[h+.51,d+.41,a+.41],[h+.51,d+.72,a+.41],[h-.51,d+.31,a+.41],Xo)}for(let f of[-1,1])n.post(h+f*.507,u,a+.394,.072,o-u+1.28,.068,10263968);for(let f of[-1,1]){let d=h+l*f*1.39;n.post(d,Ce(d,e)-.7,a,.056,o-Ce(d,e)+3.4,.056,kh),n.post(d,Ce(d,e)-.7,a,.161,.884,.161,Di),n.panel([d,o+1.41,a],[d+l*1.53,o+1.16,a-.43],[d+l*1.53,o+2.11,a-.43],[d,o+2.7,a],f>0?Ji:Di)}}n.post(i,o,a,2*s+1.05,1.91,1.04,Di),n.post(i,o-.11,a,2*s+1.05,.12,1.04,Ji),n.post(i,o+1.9,a,2*s+1.05,.08,1.04,kh),n.post(i,o-.17,a,2*s+.25,.07,.77,Di);for(let l of[-1,1])for(let h=0;h<7;h++)for(let u=0;u<5;u++)(h+u)%2===0&&n.post(i+l*(s-h*.36),o+.05+u*.36,a+.546,.36,.36,.04,Xo);if(!t.has(e)){let l=document.createElement("canvas");l.width=1024,l.height=128;let h=l.getContext("2d");h.fillStyle="#152128",h.fillRect(0,0,1024,128),h.fillStyle="#fff1d9",h.textBaseline="middle",h.textAlign="center",h.font="102px Head, sans-serif",h.fillText(e===46?"DUST RIOT   /   START":e===Ut?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let u=new Vn(l);u.colorSpace=Ct,u.anisotropy=4,t.set(e,new on({map:u}))}let c=new dt(new an(j2(13.5,2*s-5.3),1.69),t.get(e));return c.position.set(i,o+.945,a+.556),c}function ed(n,e,t,i){let r=9+i()*7,s=3.6+i()*1.4,o=4+Math.floor(i()*5),a=7554607,c=7826526,l=12688498,h=Math.floor(i()*(o-2))+1,u=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],f;for(let d=0;d<=o;d++){let x=e+d*s,v=At(x)+r+.48*Gt(d*.87),g=ht(x)+t*v,p=-x,M=Ce(g,x),S=d===h||d===o,m=.92-.36*i()-(S?.83:0),b=t*(.21*i()+(S?.57:0)),_=u.map(([E,R])=>[g+b*R-t*(E+.08),M+m+R,p+.18*R]);if(S||(n.post(g,M-.81,p,.143,m+1.23,.171,a),n.post(g,M+m+.306,p,.167,.095,.197,l),n.post(g-t*.134,M+m-.034,p,.142,.068,.072,2696997)),d&&d!==h+1){let E=i()>.5;for(let R=1;R<_.length;R++){let w=R===9||R===4?a:E&&R>5?l:c;n.panel(f[R-1],_[R-1],_[R],f[R],w,.64+.31*i(),.75+.33*i())}}f=_}}function hb(n){let e=new Wt({vertexColors:!0,roughness:.92,side:Bt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:n},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*ub(n,e,t,i,r){let s=X0(),o=Wo(38708+n),a=!1,c=X0(),l=Wo(n+9476),h=Wo(8517+n),u=[],f=vi(n),d=n<2e3||n>5900&&n<8100,x=Wo(11689+n*23);n>=0&&n<Ut&&f<.65&&(n===0?(ed(c,19,1,x),ed(c,74,-1,x)):x()<(d?.67:.32)&&ed(c,n+7+x()*67,x()>.5?1:-1,x));for(let v of[-1,1]){for(let g=0;g<e;g+=12){let p=n+g;p>=0&&p<=Ut&&ni(p-46)>4&&ni(p-1e3*Math.round(p/1e3))>3&&cb(c,p,v)}if(yield,f<.5&&o()<(d?.81:.24)){let g=n+o()*e,p=ht(g)+v*(d?164+o()*51:184+o()*65),M=d?41+o()*44:22+o()*26,S=d?2+Math.floor(o()*3):2;for(let m=0;m<S;m++){let b=p+v*o()*25,_=-g+o()*90-45,E=m===0?34+o()*19:14+o()*19;ob(s,o,b,_,M*(1-m*.17)+o()*3,E),a=!0}}for(let g=0;g<48;g++){g%16===0&&(yield);let p=n+l()*e,M=At(p)+.78+l()**2*19,S=ht(p)+M*v,m=.11+l()**2*(M<At(p)+4?.29:.76);if(g%3===0&&f<.8){let b=2+l()*3;for(let _=0;_<b;_++){let E=S+l()-.5,R=p+l()-.5;ab(c,l,E,Ce(E,R)-.045,-R,.15+l()*.77)}}else if(f<.5||l()>.57){let b=1+l()*2.3;for(let _=0;_<b;_++){let E=S+l()-.5,R=p+l()-.5;q0(c,l,E,Ce(E,R)-m*.21,-R,m,l()>.42?10049332:12748883),m*=.47}}}}if(f<.7)for(let v=0;v<28;v++){v===14&&(yield);let g=n+h()*e,p=(h()>.5?-1:1)*(At(g)-1.73+h()*5.26),M=.047+h()**2*.102,S=5+h()*12;for(let m=0;m<S;m++){let b=g+(h()-.5)*4.3,_=ht(b)+p+h()+h()-1,E=M*(.21+.81*h()**2);q0(c,h,_,Ce(_,b)-E*.34,-b,E,h()>.41?9133888:11501914)}}for(let v=Math.ceil(n/1e3)*1e3;v<n+e;v+=1e3)v>=0&&v<=Ut&&u.push(lb(c,v===0?46:v,i));if(yield,a){let v=s.finish(r);v.castShadow=v.receiveShadow=!1,u.push(v),yield}return u.push(c.finish(t)),u}function Y0(n){let e=Q2(),t=ib(e),i=sb(e),r=hb(e),s=120,o=new Map,a=new Map,c=new Map;function*l(h){let u=h*s,f=yield*rb(u,s,t),d=yield*ub(u,s,r,a,i);return[f,...d]}return(h,u=ht(h))=>{let f=Math.floor(h/s);for(let[v,g]of o)if(v<f-1||v>f+5){for(let p of g)n.remove(p),p.geometry.dispose();o.delete(v)}for(let v of c.keys())(v<f-1||v>f+5)&&c.delete(v);for(let v=f-1;v<=f+5;v++)if(!o.has(v)){c.has(v)||c.set(v,l(v));let g=c.get(v),p=g.next();if(v<=f+2)for(;!p.done;)p=g.next();if(p.done&&(o.set(v,p.value),n.add(...p.value),c.delete(v)),v>f+2)break}let d=u-ht(h),x=Math.sign(d)*qo(0,ni(d)-20)*fi((ni(d)-20)/20);for(let v of o.values())for(let g of v)g.material===i&&(g.position.x=x)}}var{min:ec,max:fb,abs:td,sin:Bh,cos:db,hypot:pb,random:Xn}=Math;function mb(){let e=new Uint8Array(262144),t=new Float32Array(256*256),i=42,r=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(c,l){let h=Math.floor(c),u=Math.floor(l),f=c-h,d=l-u;f=f*f*(3-2*f),d=d*d*(3-2*d);let x=h&255,v=h+1&255,g=(u&255)*256,p=(u+1&255)*256;return(s[g+x]*(1-f)+s[g+v]*f)*(1-d)+(s[p+x]*(1-f)+s[p+v]*f)*d}for(let c=0;c<256;c++)for(let l=0;l<256;l++){let h=(l-128)/128,u=(c-128)/128,f=0,d=.77,x=2*h+o(h*3,u*3)*.62,v=2*u+o(u*3,h*3)*.62;for(let M=0;M<6;M++){f+=d*(o(x+23,v+16)-.5),d*=.57;let S=x;x=x*1.61-v*1.23,v=S*1.23+v*1.61}let g=h*h+u*u,p=fb(0,1-g);t[c*256+l]=Pe((p+f*.92-.19)*p*1.16,0,1)}for(let c=1;c<255;c++)for(let l=1;l<255;l++){let h=c*256+l,u=h*4;e[u]=Pe(128+(t[h-1]-t[h+1])*860,0,255),e[u+1]=Pe(128+(t[h-256]-t[h+256])*860,0,255),e[u+2]=r()*255,e[u+3]=t[h]*255}let a=new Ei(e,256,256);return a.magFilter=sn,a.minFilter=Rn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function $0(n,e,t){let i=t?9e3:1900,r=t?new ct:new Ss,s=t?ot:Ai,o=new s(new Float32Array(i*4),4).setUsage(Hn),a=new s(new Float32Array(i*4),4).setUsage(Hn),c=new s(new Float32Array(i*4),4).setUsage(Hn);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",c),t?(r.setAttribute("position",new ot(new Float32Array(i*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new et([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let l=new Nt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),h=t?new gs(r,l):new dt(r,l);h.frustumCulled=!1,h.renderOrder=t?5:4,n.add(h);let u=0,f=0;return{add(d,x,v,g,p,M,S,m,b,_,E){let R=u++%i;o.setXYZW(R,d,x,-v,e.clock.value-E),a.setXYZW(R,g,p,M,S),c.setXYZW(R,t?Xn()**.68:Xn(),m,b,_),f++},update(){if(!f)return;let d=ec(i,u);t?r.setDrawRange(0,d):r.instanceCount=d;for(let x of[o,a,c])x.needsUpdate=!0;f=0},clear(){u=f=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function gb(n,e){let i=new ct,r=new Uint16Array(2200*6),s=new ot(new Float32Array(2200*12),3).setUsage(Hn),o=new ot(new Float32Array(2200*16),4).setUsage(Hn);for(let f=0;f<2200;f++){let d=f*4;r.set([d,d+1,d+2,d+2,d+1,d+3],f*6)}i.setIndex(new ot(r,1)),i.setAttribute("position",s),i.setAttribute("info",o),i.setDrawRange(0,0);let a=new Nt({transparent:!0,uniforms:e,depthWrite:!1,side:Bt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let c=new dt(i,a);c.frustumCulled=!1,c.renderOrder=1,n.add(c);let l=0,h=!1;function u(f,d,x,v){let g=d.x+x*.302*d.cy,p=d.s-x*.302*d.sy;s.setXYZ(f,g,Ce(g,p)+.023,-p),o.setXYZW(f,x,d.travel,e.clock.value,v)}return{add(f,d,x){let v=l++%2200*4;u(v,f,-1,x),u(v+1,f,1,x),u(v+2,d,-1,x),u(v+3,d,1,x),h=!0},update(){h&&(i.setDrawRange(0,ec(l,2200)*6),s.needsUpdate=o.needsUpdate=!0,h=!1)},clear(){l=0,i.setDrawRange(0,0)}}}function Z0(n){let e={cloud:{value:mb()},clock:{value:0},px:{value:720},pace:{value:new q},sun:{value:new q(42,29,-33).normalize()}},t=$0(n,e,!1),i=$0(n,e,!0),r=gb(n,e),s=[],o=[],a=[],c=null;function l(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),i.clear(),r.clear()}function h(u,f,d,x,v=u.i===0){if(f<=0)return;let g=u.land>.16&&u.land>(o[u.i]||0)+.055;o[u.i]=u.land;let p=Bh(u.yaw),M=db(u.yaw),S=u.model===1||u.model===3?1.37:1.327;v&&e.pace.value.set(u.vx,u.vy,-u.v*M);let m=Pe((td(u.x-ht(u.s))-At(u.s)+2)/4,0,1),b=Pe((u.vx-u.v*p)/6,-1,1),_=Pe(td(b)+td(u.steer)*.42,0,1.35),R=Pe(u.v/46,0,1.19)*(.86+m*.64+u.boost*.33+_*.44)*(1-vi(u.s)*.66);for(let w=0;w<4;w++){let y=x?.[w],C=u.i*4+w,I=y?.d??(w<2?-1:1),A=y?.z??(w%2?S:-S),D=A>0,B=y?.contact,z=B?.x??u.x+I*.93*M-A*p,te=B?.s??u.s-A*M-I*.93*p,J=B?.y??Ce(z,te),ce=B?.load??1;if((B?B.gap>.052||ce<=0:u.y-A*Bh(u.pitch)+I*.93*Bh(u.roll)-J>.237)||u.v<1.6&&!g){s[C]=null;continue}let xe=s[C],se=xe?pb(te-xe.s,z-xe.x):0;(se>9||xe&&te<xe.s)&&(xe=null);let de=xe?xe.travel+se:0,be=(g||!xe&&(u.land>.135||ce>1.48))&&e.clock.value-(a[C]??-1)>.16;be&&(a[C]=e.clock.value);let me=s[C]={x:z,s:te,sy:p,cy:M,travel:de,y:J},Z=Pe(.42+.58*ce+.21*I*b,.33,1.38);xe&&se>.002&&r.add(xe,me,(D?.84:.34)*(.78+m*.29+_*.21)*Z);let W=(xe?se:ec(u.v*f,.6))*Z,ae=ec(1.65,(D?1:.56)*R*Z),pe=Math.floor(Xn()+W*(v?7.6:d?2.9:1.17)*(D?1:.42)+(be?v?18:d?9:4:0)),ve=d?Math.floor(Xn()+W*(v?68:7)*(D?1:.24)*(1+_*.33)+(be?v?138:39:0)):0;for(let ne=0;ne<pe+ve;ne++){let re=ne>=pe,N=re||Xn()<(v?.71:D?.52:.37),ye=xe&&!be?Xn():0,Se=(Xn()-.5)*.36,Ne=z+(xe?(xe.x-z)*ye:0)+Se*M,Le=te+(xe?(xe.s-te)*ye:0)-Se*p,F=J+(xe?(xe.y-J)*ye:0),$=Xn(),G=(be?1.85:.5+ae)*(.32+.68*$),oe=N?(.17+.38*$)*u.v:0,ge=(I*(D?3.2:3.85)+(Xn()-.5)*4.2+b*2.9)*G,P=(D?Xn()*6:Xn()*4-6)*G-oe,T=ge*M-P*p,U=ge*p+P*M,k=(re?5.14:N?4.2:3.25)*G+oe*Bh(u.pitch),V=re?.23+.39*$:N?.29+.31*$:1.28+Xn()*.84,O=re?.007+.025*Xn()**3:(N?.62:1.27)*(.64+Xn()*.66)*(be?1.38:1),Q=re?.91:(N?.81:v?.263:.323)*ec(1.2,ae+.14)*(d?1:1.18);(re?i:t).add(Ne,F+.095,Le,T,k,U,V,O,Q,+N,(be?0:ye-1)*f)}}}return{emit:h,clear:l,update(u,f){c||(c=n.children.find(d=>d.isDirectionalLight)),c&&e.sun.value.subVectors(c.position,c.target.position).normalize(),e.clock.value+=u,e.px.value=f,t.update(),i.update(),r.update()}}}var{PI:nd,sin:Xr,cos:tc,abs:Yo,random:xb,max:ji,min:Ls}=Math,J0=q;function vb(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let i=new Vn(t);return i.colorSpace=Ct,i}function yb(n){let e=new _s().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let c=o.createLinearGradient(0,251,0,407);c.addColorStop(0,"#e2b184"),c.addColorStop(1,"#ae7855"),o.fillStyle=c,o.fillRect(0,252,1024,260);let l=new Vn(s);l.mapping=Eo,l.colorSpace=Ct,n.environmentIntensity=.24,n.environment=l});e.colorSpace=Ct,e.wrapS=Oi;let t=new Nt({side:pn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),i=new dt(new Gn(1120,44,28),t);return i.renderOrder=-10,i.frustumCulled=!1,n.add(i),i}function _b(n){let e=new xs(1,1,Wi),t=new hi(1,1,{depthTexture:e,samples:0,colorSpace:Ct}),i=new So,r=new bs(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Ve},focal:{value:0},motion:{value:0},seed:{value:0}},o=new Nt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return i.add(new dt(new an(2,2),o)),(a,c,l,h)=>{let{width:u,height:f}=n.domElement,d=u*f>36e5?0:Ls(2,n.capabilities?.maxSamples||0);t.samples!==d&&(t.dispose(),t.samples=d),t.setSize(u,f),s.px.value.set(1/u,1/f),s.focal.value=.5*f*c.projectionMatrix.elements[5],s.motion.value=l,s.seed.value=h%13,n.setRenderTarget(t),n.render(a,c),n.setRenderTarget(null),n.render(i,r)}}function bb(n,e){let t=new So,i=new yn(63,1,.14,1500),r=yb(t),s=Y0(t),o=W0(t),a=Z0(t),c=b0(t);t.fog=new Ca(16766629,.00345);let l=new ka(16771271,3.2);t.add(l,l.target,new Fa(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=Oa,l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),l.shadow.normalBias=.014,l.shadow.bias=-11e-5,n.replaceChildren(e.domElement);let h=vb(64,y=>{let C=y.createRadialGradient(32,32,1,32,32,32);C.addColorStop(0,"#fff"),C.addColorStop(.55,"#ffffffb0"),C.addColorStop(1,"#ffffff00"),y.fillStyle=C,y.fillRect(0,0,64,64)}),u=new Gi(new an(1,1).rotateX(-nd/2),new on({map:h,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),f=new Vt;u.frustumCulled=!1,u.instanceMatrix.setUsage(Hn),u.renderOrder=-1,t.add(u);let d=_b(e),x=[],v=0,g=0,p=0,M=0,S=1,m=!1,b=0;function _(y,C=0,I=!1){S=1,M=0,b=0,I!==m&&(m=I,l.shadow.mapSize.setScalar(Ls(e.capabilities.maxTextureSize,I?4096:2048)),l.shadow.map?.dispose(),l.shadow.map=null);for(let A of x)t.remove(A.group,A.shade),A.shade.geometry.dispose(),A.shade.material.dispose(),A.dispose?.();a.clear(),p=g=v=0,x=y.list.map(A=>{let D=G0(A.model,A.i===C,A.i===C?A.shockColor:null,y.series||0);return D.shade=new dt(new an(3.8,5.85,5,8).rotateX(-nd/2),new on({color:4661526,map:h,depthWrite:!1,transparent:!0})),t.add(D.group,D.shade),D})}let E=new J0,R=new J0;function w(y,C,I,A,D=null){let B=innerWidth,z=innerHeight,te=Ls(3840/B,2160/z,(e.capabilities.maxTextureSize||4096)/ji(B,z)),J=m||D?.capture?te:Ls(ji(1,devicePixelRatio),te)*S;(e.domElement.width!==Math.floor(B*J)||e.domElement.height!==Math.floor(z*J))&&e.setDrawingBufferSize(B,z,J),s(C.s,C.x),o(y,C,I),c(y,C,I);let ce=C.y,fe=C.s,xe=C.x;l.position.set(xe+42,ce+29,-fe-33),l.target.position.set(xe,ce,-fe),u.count=0;for(let W of y.list){let ae=x[W.i];if(ae.group.visible=ae.shade.visible=!W.out&&Yo(W.s-fe)<290&&Yo(W.x-xe)<290&&(!W.done||W===C),!ae.group.visible)continue;ae.update(W,I);let pe=Ce(W.x,W.s),ve=ae.shade.geometry.attributes.position,ne=Xr(W.yaw),re=tc(W.yaw);for(let N=0;N<ve.count;N++){let ye=ve.getX(N),Se=ve.getZ(N);ve.setY(N,Ce(W.x+ye*re-Se*ne,W.s-ye*ne-Se*re)-pe)}if(ve.needsUpdate=!0,ae.shade.position.set(W.x,pe+.048,-W.s),ae.shade.rotation.y=-W.yaw,ae.shade.material.opacity=.73/(1+ji(0,W.y-pe)*2.5),Yo(W.s-fe)<50)for(let N of ae.tires){let ye=N.contact;if(!ye||ye.gap>.22)continue;let Se=Math.sqrt(1-ye.gap/.22)*(.86+.14*Ls(ye.load,1.6));f.position.set(ye.x,ye.y+.035,-ye.s);let Ne=Math.atan2(Ce(ye.x,ye.s+.38)-Ce(ye.x,ye.s-.38),.76),Le=Math.atan2(Ce(ye.x+.27,ye.s)-Ce(ye.x-.27,ye.s),.54);f.rotation.set(Ne,-W.yaw-(N.z<0?W.steer*.37:0),Le,"XZY"),f.scale.set(.69*Se,1,.91*Se),f.updateMatrix(),u.setMatrixAt(u.count++,f.matrix)}Yo(W.s-fe)<130&&Yo(W.x-xe)<130&&a.emit(W,I,Yo(W.s-fe)<24,ae.tires,W===C)}u.instanceMatrix.needsUpdate=!0,a.update(I,z*J*.89);let se=1-Math.exp(-I*7);p+=(C.yaw*.78+Math.atan2(C.vx,Math.max(C.v,4))*.13-p)*se;let de=Pe((C.v-10)/55,0,1);v+=(C.boost-v)*se;let be=A===1?13.1:A===4?7.35+.49*de+.4*v:10.36+.48*de+.29*v,me=A===1?6.07:A===4?2.83+.25*de:3.98+.32*de,Z=.049*C.hit+.034*C.land;if(D){let W=D.angle-C.yaw,ae=D.dist*Math.cos(D.elev),pe=xe+ae*Xr(W),ve=fe-ae*tc(W);i.position.set(pe,ji(ce+1.05+D.dist*Xr(D.elev),Ce(pe,ve)+.22),-ve),E.set(xe,ce+1.03,-fe)}else if(A===2)i.position.set(xe+8.93,ce+1.33,-fe+3.2+2.8*Xr(y.t*1.12)),i.position.y=ji(i.position.y,Ce(i.position.x,-i.position.z)+.32),E.set(xe,ce+1.03,-fe+.55);else if(A===3){let W=Pe(y.t/5.8,0,1),ae=12+Xr(nd*W)*4;i.position.set(xe-ae,ji(Ce(xe-ae,fe+18-35*W)+1.5,ce+1.45),-fe-18+35*W),E.set(xe,ce+1.02,-fe-.47)}else{let W=xe-be*Xr(p),ae=fe-be*tc(p),pe=ji(ce+me+.16*v,Ce(W,ae)+1.34);for(let ne=2;ne<6;ne++){let re=ne/6,N=Ce(xe+re*(W-xe),fe+re*(ae-fe));pe=ji(pe,ce+1+(N+.48-ce-1)/re)}i.position.set(W,pe,-ae);let ve=Ce(xe+Xr(p)*14,fe+14*tc(p))-Ce(xe,fe);g+=(Pe(ve*.52,-1.12,1.07)-g)*se,E.set(xe+Xr(p)*11,ce+1.28+g-ji(0,pe-ce-me-.16*v)*11/be,-fe-11*tc(p))}D||(i.position.y+=Z*(xb()-.5)*4),i.fov=D?34:A===3?23:A===2?40:(A===1?64:A===4?54:58)+de*8.5+v*5.5,i.aspect=B/z,i.updateProjectionMatrix(),i.lookAt(E),D||i.rotateZ(-C.steer*.022),r.position.copy(i.position),D||S>.72?d(t,i,D||A===2||A===3?0:de*de*.009+v*.024,y.t):e.render(t,i),!m&&!D&&I>.001&&(M=M*.95+Ls(.08,I)*.05,b++,b>42&&M>.031&&S>.53&&(S=ji(.53,S*.84),b=0,M=.019),b>220&&M<.018&&S<1&&(S=Ls(1,S/.84),b=0,M=.021))}return{quality:!0,reset:_,replay(){p=g=v=0,a.clear()},draw:w,project(y){return R.set(y.x,y.y+3,-y.s).project(i),R.z<1&&R.z>0?[(R.x+1)*innerWidth/2,(1-R.y)*innerHeight/2]:null}}}function K0(n){let e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!1,alpha:!1});return t?bb(n,new Ah({canvas:e,context:t,antialias:!1,alpha:!1})):null}var qr=n=>Math.floor(Math.max(n,0)/60)+":"+(Math.max(n,0)%60).toFixed(2).padStart(5,"0"),id=[];for(let n=60;n<Ut-35;n+=4){let e=Math.atan(kn(n+44))-Math.atan(kn(n-44));if(Math.abs(e)<.27)continue;let t=id.at(-1);t&&n-t.s<96&&Math.sign(t.bend)===Math.sign(e)?Math.abs(e)>Math.abs(t.bend)&&Object.assign(t,{s:n,bend:e}):id.push({s:n,bend:e})}function j0(n,e,t,i,r,s,o,a,c){let l=Math.min(2,devicePixelRatio),h=innerWidth,u=innerHeight;(n.width!==Math.round(h*l)||n.height!==Math.round(u*l))&&(n.width=Math.round(h*l),n.height=Math.round(u*l));let f=n.getContext("2d");f.setTransform(l,0,0,l,0,0),f.clearRect(0,0,h,u);let d=Math.min(h/1200,u/680,1.65),x=h/d,v=u/d,g="#ff721d",p="#fff4dc",M="#06131ce5",S="#43e2ee",m="#ff4331";f.scale(d,d);let b=(w,y,C,I,A=M)=>{f.fillStyle=A,f.fillRect(w,y,C,I)},_=(w,y,C,I=18,A=p,D="left",B="Head",z=1/0)=>{f.fillStyle=A,f.font=I+"px "+B,f.textAlign=D,f.textBaseline="middle",Number.isFinite(z)?f.fillText(w,y,C,z):f.fillText(w,y,C)};f.save();let E=f.createLinearGradient(0,0,0,v);if(E.addColorStop(0,"#00102391"),E.addColorStop(.22,"#00000000"),E.addColorStop(.72,"#00000000"),E.addColorStop(1,"#080e18bd"),b(0,0,x,v,E),i.hit>.05){let w=f.createRadialGradient(x/2,v/2,v*.31,x/2,v/2,x*.52);w.addColorStop(0,"#ff430000"),w.addColorStop(1,"rgba(255,40,0,"+i.hit*1.8+")"),b(0,0,x,v,w)}if(t.test)b(32,28,278,85),b(32,28,5,85,g),_("SAND TEST",52,56,30),_(["CHASE CAMERA","WIDE CAMERA","SIDE CAMERA","TELEPHOTO"][s],52,91,14,g,"left","Body"),_(r?"0.35\xD7":"1.0\xD7",285,57,23,S,"right"),b(32,116,278,32),_((Cn[i.suspension]||Cn[0]).name.toUpperCase()+"  /  SUSPENSION",52,132,16,S),b(32,v-105,637,73),_(c?[["cam","CAMERA"],["slow","SLOW"],["reset","REPLAY"],["hud","HUD"],["pause","EXIT"]].map(([w,y])=>c.name(w).toUpperCase()+" "+y).join("    "):"C   CAMERA      T   SLOW MOTION      R   REPLAY      H   HUD      P   PHOTO      ESC   EXIT",50,v-78,17),_("AUTO DRIVE     /     "+(i.land>.22?"IMPACT":i.air>.12?"AIRBORNE     "+Math.max(0,i.y-Ce(i.x,i.s)).toFixed(1)+" M":"ON SAND"),50,v-50,13,g,"left","Body");else{let w=ca(t.list),y=w.indexOf(i)+1,C=t.royale,I=C?w.filter(ne=>!ne.out).length:t.list.length,A=C&&I>1?w[I-1]:null,D=A===i&&t.t>0&&!i.out,B=[],z=t.t<.7||s===2?[]:w.filter(ne=>ne!==i&&!ne.out&&!ne.done&&ne.s>i.s+2&&ne.s<i.s+65),te=ne=>Math.hypot(ne.x-i.x,ne.s-i.s);z.sort((ne,re)=>te(ne)-te(re));for(let ne of z){if(B.length>=3)break;let re=e.project(ne);if(!re)continue;let N=re[0]/d,ye=re[1]/d;ye<138||ye>v-127||N<54||N>x-54||N<285&&ye<201||N>x-232&&ye<340||Math.abs(N-x/2)<192&&ye<Math.max(205,v*.23+48)||N<305&&ye>v-244||B.some(Se=>Math.abs(Se.x-N)<102&&Math.abs(Se.y-ye)<31)||(B.push({x:N,y:ye}),f.globalAlpha=Pe(1.5-(ne.s-i.s)/50,.32,1),b(N-48,ye-24,96,22,"#09131bcc"),_(ne.name,N,ye-13,13,ne.bot?p:S,"center","Body",88),b(N-48,ye-2,96*ne.hp/100,3,ne.bot?g:S))}if(f.globalAlpha=1,b(32,28,201,70),b(32,28,5,70,D?m:g),_(y,92,64,46,p,"right"),_("/ "+(i.out?t.list.length:I),101,70,24,"#bfc5c2"),_("PLACE",101,46,12,g,"left","Body"),_("KOs",183,46,12,g,"left","Body"),_(i.kos,187,71,26),C){let ne=Math.max(0,Math.ceil(t.nextCut-w[0].s)),re=ne<=180,N=D?m:re?"#ffd761":g,ye=x/2-160;b(ye,28,320,70),b(ye,63,320,4,"#39454a"),b(ye,63,320*Pe(1-ne/1e3,0,1),4,N),_(A?"LAST DROPS IN":"ROYALE OVER",ye+15,46,19,p),A&&_(ne+" M",ye+305,46,24,re||D?N:p,"right");let Se=t.lastCut,Ne=_u[bu(i.s)].toUpperCase()+"   /   "+(i.s/1e3).toFixed(2)+" KM",Le=p;t.t<=0?Ne="ONE LIFE   /   LAST DRIVER WINS":D?(b(ye,67,320,31,"#a5291a"),Ne="LAST PLACE   /   PASS "+w[I-2].name.toUpperCase()):A&&y===I-1&&re?(Le="#ffd761",Ne="HOLD POSITION   /   "+Math.max(0,Math.round(i.s-A.s))+" M CLEAR"):Se&&t.t-Se.t<2.6&&(Ne=Se.name.toUpperCase()+" ELIMINATED",Le="#ffd761"),_(Ne,x/2,83,16,Le,"center")}else{_(_u[bu(i.s)].toUpperCase(),x/2,39,25,p,"center");let ne=340;b(x/2-ne/2,59,ne,6,M),b(x/2-ne/2,59,ne*i.s/Ut,6,g);for(let re=0;re<=6;re++)b(x/2-ne/2+re*ne/6,56,2,12,p);_((i.s/1e3).toFixed(2)+"  /  12 KM",x/2,85,15,p,"center","Body")}_(qr(t.t),x-102,51,31,p,"right");let J=!C&&t.splits?.latest;if(J&&t.t-J.at<4.2){let{delta:ne,km:re,record:N}=J,ye=ne===null?p:N?"#72ffaf":"#ffc487",Se=ne===null?qr(J.at):Math.abs(ne)<.005?"EVEN":(ne>0?"+":"\u2212")+Math.abs(ne).toFixed(2)+" s";b(x/2-107,103,214,35),_(re+" KM  /  "+(ne===null?"SPLIT":"VS BEST"),x/2-95,121,14,p),_(Se,x/2+95,121,21,ye,"right")}let ce=["",m,m,m,S,"#68ff9c","#72acff","#ff8b42",m,m,S],fe=["","TIRE PILE","ENGINE WRECK","FUEL DRUM","NITRO  +  FULL TANK","ARMOR REPAIRED","SHIELD ONLINE","FURY  \u2022  RAPID FIRE","HARD LANDING","COLLISION","CLEAN LANDING  \u2022  NITRO"],xe={nitro:S,repair:"#68ff9c",shield:"#72acff",fury:"#ff8b42"};if(b(32,101,201,31,M),C)_("ROYALE",49,117,16,g),_(I+" LEFT",215,117,18,p,"right");else{_("LIVES",49,117,13,p,"left","Body");for(let ne=0;ne<3;ne++)b(111+ne*35,112,30,9,i.lives>ne?i.lives===1?m:g:"#485057")}let se=0;for(let[ne,re,N,ye]of[["SHIELD",ce[6],i.shield,8],["NITRO",S,i.nitro,4],["FURY",ce[7],i.fury,8]]){if(!N||i.reboot||ne==="SHIELD"&&N<=.96&&i.event!==6)continue;let Se=v-153-se++*36;b(32,Se,218,33),b(32,Se+31,218*N/ye,2,re),_(ne,47,Se+16,18,re),_(N.toFixed(1)+" s",230,Se+16,17,p,"right")}let de=i.x-ht(i.s),be=Math.abs(de)-At(i.s),me=ci.find(([ne])=>ne>i.s);if(be<=0&&me&&me[0]-i.s<Math.max(150,i.v*3)&&i.air<.1&&(b(32,140,201,34,M),_("JUMP",49,157,17,"#ffd761"),_(Math.ceil((me[0]-i.s)/5)*5+" M",215,157,20,p,"right")),be>0){let ne=de>0?-1:1;b(32,140,201,58,M),b(32,140,4,58,"#ffd761"),f.save(),f.translate(60,169),f.scale(ne,1),f.strokeStyle="#ffd761",f.lineWidth=3.5,f.lineJoin="round",f.lineCap="round",f.beginPath(),f.moveTo(-10,0),f.lineTo(10,0),f.lineTo(1,-9),f.moveTo(10,0),f.lineTo(1,9),f.stroke(),f.restore(),_("OFF TRACK",86,158,19,"#ffd761"),_("TRAIL   "+Math.ceil(be)+" M",86,181,16,p)}let Z=Math.min(.55,49/Math.max(1,Math.abs(de))),W=x-102,ae=228;f.save(),f.beginPath(),f.arc(W,ae-52,71,0,Math.PI*2),f.clip(),b(W-72,ae-125,144,145,"#081624ab"),f.translate(W,ae),f.rotate(-i.yaw),f.beginPath();for(let ne=-22;ne<=80;ne++)f.lineTo((ht(i.s+ne*2.2/Z)-i.x)*Z,-ne*2.2);f.strokeStyle="#d99758",f.lineWidth=11,f.stroke(),f.strokeStyle="#fbe9c6",f.lineWidth=2,f.stroke();for(let ne=i.cursor;ne<nn.length&&nn[ne].s-i.s<238;ne++){let re=nn[ne];b((re.x-i.x)*Z-2,(i.s-re.s)*Z-2,4,4,xe[re.kind]||m)}for(let ne of t.list)ne.out||(f.beginPath(),f.fillStyle=ne===i?S:"#152839",f.arc((ne.x-i.x)*Z,(i.s-ne.s)*Z,ne===i?5:3,0,7),f.fill());f.restore();let pe=id.find(ne=>ne.s>i.s+4);if(be<=0&&pe&&pe.s-i.s<210){let ne=pe.s-i.s,N=ne<Math.max(55,i.v*1.1)?g:p;b(W-74,259,148,49,M),f.save(),f.translate(W-48,285),f.scale(Math.sign(pe.bend),1),f.strokeStyle=N,f.lineWidth=3.5,f.lineCap="round",f.lineJoin="round",f.beginPath(),f.moveTo(-9,11),f.lineTo(-9,3),f.quadraticCurveTo(-9,-7,1,-7),f.lineTo(11,-7),f.moveTo(5,-13),f.lineTo(11,-7),f.lineTo(5,-1),f.stroke(),f.restore(),_((Math.abs(pe.bend)>.65?"HARD ":"")+(pe.bend>0?"RIGHT":"LEFT"),W-22,274,14,N),_(Math.round(ne/5)*5+" M",W-22,293,19,p)}b(32,v-115,218,83),b(32,v-115,4,83,g);for(let[ne,re,N,ye]of[[0,"ARMOR",i.hp,i.hp<35?m:g],[1,"NITRO",i.charge,S]]){let Se=v-90+ne*32;(!ne||!i.boost)&&_(re,47,Se,16),b(108,Se-4,124,9,"#33434b"),b(108,Se-4,124*N/100,9,ye)}if(i.boost&&(b(32,v-115,4,83,S),b(108,v-64,124*i.charge/100,2,"#eaffff"),_("BOOST",47,v-58,16,S)),t.t>=.7)for(let[ne,re,N,ye]of[[-1,"Q","LEFT RAM",i.ram],[0,"SPACE","PULSE",i.shot],[1,"E","RIGHT RAM",i.ram]]){c&&(re=c.name(["ramL","fire","ramR"][ne+1]).toUpperCase());let Se=x/2+ne*123,Ne=v-61;b(Se-57,Ne-27,114,57),b(Se-57,Ne+27,114*Pe(1-ye/(i.fury?ne?.72:.66:ne?1.8:2.35),0,1),3,ye?m:g),_(ye?ye.toFixed(1)+" s":re,Se,Ne-10,13,ye?m:g,"center","Body"),_(N,Se,Ne+10,18,p,"center")}let ve=i.reboot?"REPAIRING  "+i.reboot.toFixed(1):i.flash>0?fe[i.event]:i.hit?"HIT!":i.air>.45?"AIR  +"+i.air.toFixed(1)+" s":"";ve&&(b(x/2-140,v*.23-20,280,40),_(ve,x/2,v*.23,21,i.flash&&!i.reboot?ce[i.event]:p,"center")),t.t<.7&&(f.shadowColor="#0006",f.shadowOffsetY=4,_(t.t>0?"GO!":Math.min(3,Math.ceil(-t.t)),x/2,v*.36,122,t.t>0?g:p,"center"),f.shadowOffsetY=0,b(x/2-255,v-87,510,58),_(c?(c.name("gas")+"  GAS      STICK  STEER      "+c.name("brake")+"  BRAKE      "+c.name("nitro")+"  NITRO").toUpperCase():"W  GAS      A / D  STEER      S  BRAKE      SHIFT  NITRO",x/2,v-58,17,p,"center"))}b(x-227,v-115,195,83),b(x-227,v-115,5,83,i.boost?S:g),_(Math.round(i.v*2.2369363),x-125,v-74,54,i.boost?S:p,"right"),_("MPH",x-115,v-86,17,p),_(Math.round(i.v*3.6)+" KM/H",x-115,v-59,14,"#cbdadd");let R=a??[15,25,35,46,56].filter(w=>i.v>w).length;_("G"+(R+1),x-49,v-86,18,i.boost?S:g,"right"),f.restore()}var nc=(n,e=1)=>Math.max(0,Math.min(e,n)),Qt=(n,e,t,i=.045)=>n.setTargetAtTime(e,t,i),ic=[15,25,35,46,56,78],Q0=[1,1.12,.83,1.06,1.18],zh=class{constructor(){this.muted=!1,this.running=!1,this.previous=[],this.gear=0,this.nextShift=0,this.time=-1/0}resume(){if(!this.ctx){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;try{this.ctx=new e({latencyHint:"interactive"}),this.setup()}catch{this.ctx?.close(),this.bus=null,this.ctx=null;return}}this.ctx.resume().catch(()=>{}),this.running=!0,this.setMuted(this.muted)}setMuted(e){this.muted=!!e,this.bus&&Qt(this.bus.gain,this.muted||!this.running?0:.64,this.ctx.currentTime,.012)}stop(){this.running=!1,this.setMuted(this.muted),this.previous=[],this.time=-1/0,this.nextShift=0,this.gear=0}setup(){let e=this.ctx,t=e.createDynamicsCompressor();t.threshold.value=-15,t.knee.value=9,t.ratio.value=6,t.attack.value=.003,t.release.value=.13,this.bus=e.createGain(),this.bus.gain.value=0,this.bus.connect(t).connect(e.destination);let i=(c,l)=>{let h=e.createBuffer(1,c,e.sampleRate),u=h.getChannelData(0);for(let f=0;f<c;f++)u[f]=l(f/c);return h};this.noise=i(2*e.sampleRate,()=>2*Math.random()-1);let r=[.006,-.013,.082,-.025,-.035,.052,.013,-.043],s=[1,.75,.94,.69,.91,.81,.84,.74],o=i(Math.round(e.sampleRate*.32),c=>{let l=0,h=Math.floor(c*32);for(let u=h-2;u<=h+1;u++){let f=(u+32)%32,d=c*32-u-r[f%8]-.012*Math.sin(f*3.53429174);d>0&&(l+=s[f%8]*(Math.sin(d*5.8)*Math.exp(-2.75*d)+.28*Math.sin(d*19)*Math.exp(-4*d)+.15*Math.sin(d*38)*Math.exp(-7*d)))}return Math.tanh(2.65*(l-.125))}),a=(c,l,h,u=.7)=>{let f=e.createBufferSource(),d=e.createBiquadFilter(),x=e.createGain(),v=e.createStereoPanner();return x.gain.value=0,f.buffer=c,f.loop=!0,d.type=l,d.frequency.value=h,d.Q.value=u,f.connect(d).connect(x).connect(v).connect(this.bus),f.start(0,Math.random()*c.duration),{rate:f.playbackRate,cutoff:d.frequency,gain:x.gain,pan:v.pan}};this.engine=a(o,"lowpass",500),this.exhaust=a(o,"bandpass",145,1.2),this.intake=a(this.noise,"bandpass",600,.75),this.road=a(this.noise,"bandpass",1800,.58),this.wind=a(this.noise,"lowpass",480),this.jet=a(this.noise,"bandpass",1150,1.8),this.rival=a(o,"lowpass",600)}fx(e,t,i,r,s,o=0,a=0){if(!this.running||this.muted)return;let c=this.ctx,l=c.currentTime+a,h=e==="bandpass"||e==="lowpass",u=h?c.createBufferSource():c.createOscillator(),f=h?c.createBiquadFilter():u;h&&(u.buffer=this.noise,f.Q.value=.95,u.connect(f)),f.type=e,f.frequency.setValueAtTime(t,l),f.frequency.exponentialRampToValueAtTime(i,l+s);let d=c.createGain(),x=c.createStereoPanner();x.pan.value=Math.max(-1,Math.min(1,o)),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(r,l+.005),d.gain.exponentialRampToValueAtTime(1e-4,l+s),f.connect(d).connect(x).connect(this.bus),h?u.start(l,Math.random()):u.start(l),u.stop(l+s+.01)}update(e,t,i){if(!this.running||!e||!this.ctx)return;let r=this.ctx.currentTime;if((t.t<this.time-.25||!Number.isFinite(this.time))&&(this.previous=[],this.time=t.t-.01,this.gear=ic.filter(p=>e.v>p).length,this.nextShift=r+.2),!t.test&&this.time<0&&Math.floor(t.t)>Math.floor(this.time)){let p=t.t>=0;this.fx("triangle",p?1260:810,p?1310:790,.29,p?.59:.26),this.fx("sine",p?123:89,50,.2,.22)}this.time=t.t;let s=this.previous[e.i],o=(e.v-(s?.v??e.v))/Math.max(.004,i),a=nc(e.v/63),c=e.air>.08,l=nc(.12+a*.53+o*.039+e.boost*.32);if(r>this.nextShift&&!c){let p=this.gear<ic.length-1&&e.v>ic[this.gear]?1:this.gear>0&&e.v<ic[this.gear-1]-3?-1:0;p&&(this.gear+=p,this.nextShift=r+.34,this.fx("lowpass",720,180,.46,.16),this.fx("sine",114,58,.11,.11))}let h=r<this.nextShift-.22,f=Math.min(7500,1e3+nc(e.v/ic[this.gear],1.1)*5390+Math.sin(r*26)*34+Math.sin(r*12)*53+370*l+(c?650:0)+(t.t<0?Math.max(0,Math.sin(t.t*5))*910:0))/3e3*Q0[e.model],d=e.reboot>0?.13:h?.37:1;Qt(this.engine.rate,f,r,.066),Qt(this.engine.gain,d*(.098+.092*l),r),Qt(this.engine.cutoff,380+l*1040+a*260,r),Qt(this.exhaust.rate,f*.503,r,.061),Qt(this.exhaust.cutoff,72+f*47,r),Qt(this.exhaust.gain,d*(.085+.117*l),r),Qt(this.intake.gain,d*(.04+.106*l),r),Qt(this.intake.cutoff,270+f*458,r);let x=nc(Math.abs(e.vx-Math.sin(e.yaw)*e.v)/11+.24*Math.abs(e.steer));if(Qt(this.road.gain,c?0:.087*a+x*.14,r,.028),Qt(this.road.cutoff,590+a*1020+x*1090,r),Qt(this.road.pan,-e.steer*.45,r),Qt(this.wind.gain,.155*a*a+(c?.045:0),r),Qt(this.wind.cutoff,320+a*480,r),Qt(this.jet.gain,e.boost?.195:0,r),Qt(this.jet.cutoff,e.boost?2160:390,r,.27),s){if(e.flash>s.flash+.15)if(e.event>=4&&e.event<=7){let p=[770,490,360,175][e.event-4];this.fx("triangle",p,p*2.5,.24,.28),this.fx("bandpass",800,3e3,.2,.15)}else this.fx("lowpass",710,80,.59,.5),this.fx("bandpass",1800,360,.6,.24);if(e.boost&&!s.boost&&(this.fx("bandpass",320,3400,.51,.6),this.fx("sine",120,38,.16,.31)),e.land>s.land+.045){let p=nc(e.land*2);this.fx("sine",125,38,.34*p,.33),this.fx("lowpass",2400,140,.91*p,.48),this.fx("bandpass",4400,790,.28*p,.66,-.32,.033),this.fx("bandpass",3400,640,.24*p,.73,.34,.046)}e.hit>s.hit+.1&&(this.fx("bandpass",3300,310,.86,.41),this.fx("triangle",203,37,.37,.37)),e.reboot>s.reboot+.2&&(this.fx("lowpass",4200,90,.92,.95),this.fx("sine",95,29,.36,.79))}let v,g=32;for(let p of t.list){let M=this.previous[p.i],S=Math.hypot(p.x-e.x,p.s-e.s);if(p.i!==e.i&&!p.done&&S<g&&(g=S,v=p),M&&S<35&&!p.done){let m=p.i===e.i?1:.46*(1-S/35),b=(p.x-e.x)/Math.max(4,S);if(p.shot>M.shot+.56&&(this.fx("triangle",690,54,.31*m,.25,b),this.fx("bandpass",5100,390,.61*m,.18,b),this.fx("sine",142,42,.24*m,.31,b)),p.ram>M.ram+.45){let _=p.i===e.i?p.dir*.68:b;this.fx("bandpass",370,3200,.42*m,.17,_),this.fx("triangle",142,41,.29*m,.2,_,.052),this.fx("bandpass",2800,340,.74*m,.24,_,.053)}}this.previous[p.i]={v:p.v,boost:p.boost,flash:p.flash,land:p.land,hit:p.hit,reboot:p.reboot,shot:p.shot,ram:p.ram}}if(Qt(this.rival.gain,v?.083*(1-g/32):0,r,.12),v){Qt(this.rival.pan,(v.x-e.x)/Math.max(4,g),r,.1);let p=(v.v-e.v)*Math.sign(e.s-v.s);Qt(this.rival.rate,(.42+v.v*.034)*Q0[v.model]*(1+p/320),r,.12)}}};var{abs:Us,cos:zT,sin:Yn,min:Qi,max:Ns,PI:Vh,random:di,floor:Un}=Math,at="#10171d",qn="#37404a",Ln="#a6b0ac",br="#fff4d4",Yr="#ff4917",e1=xi.map(n=>"#"+n.color.toString(16).padStart(6,"0")),$r=n=>{let e=Yn(n*834.127)*6173.54;return e-Un(e)},t1=["07","21","46","13","88"];function n1(n){let e=new Image,t=0,i=!1;e.onload=()=>{i=!0},e.src="rigs.webp";let r=F=>"#"+(F.shockColor??mi[Zs[t][F.model]]).toString(16).padStart(6,"0");function s(F,$){let G=$?1.06:1.23;a.drawImage(e,480*(t-1),280*(F.model+($?5:0)),480,280,-2.4*G,-2.65*G,4.8*G,2.8*G)}let o=document.createElement("canvas"),a=o.getContext("2d",{alpha:!1});n.replaceChildren(o);let c,l,h,u,f,d,x,v=0,g=!1,p,M,S,m=(F,$,G,oe,ge)=>{a.fillStyle=F,a.fillRect($,G,oe,ge)};function b(F,...$){a.beginPath(),a.moveTo($[0],$[1]);for(let G=2;G<$.length;G+=2)a.lineTo($[G],$[G+1]);a.closePath(),a.fillStyle=F,a.fill()}function _(F,$,...G){a.beginPath(),a.moveTo(G[0],G[1]);for(let oe=2;oe<G.length;oe+=2)a.lineTo(G[oe],G[oe+1]);a.lineWidth=$,a.strokeStyle=F,a.stroke()}function E(F,$,G,oe,ge=oe){a.fillStyle=F,a.beginPath(),a.ellipse($,G,oe,ge,0,0,2*Vh),a.fill()}function R(F,$,G,oe,ge){a.save(),a.translate($,G),a.scale(oe/64,oe/64),a.fillStyle=ge,a.font="italic 900 64px Arial",a.textAlign="center",a.fillText(F,0,0),a.restore()}function w(F,$,...G){let oe=a.createLinearGradient(0,F,0,$);return G.forEach((ge,P)=>oe.addColorStop(P/(G.length-1),ge)),oe}function y(){let F=document.createElement("canvas");F.width=F.height=96;let $=F.getContext("2d");for(let G=0;G<44;G++){let oe=27+di()*42,ge=27+di()*42,P=6+di()*21,T=$.createRadialGradient(oe,ge,0,oe,ge,P);T.addColorStop(0,"#ffedc048"),T.addColorStop(.6,"#ffcf8a20"),T.addColorStop(1,"#ee994400"),$.fillStyle=T,$.fillRect(oe-P,ge-P,P*2,P*2)}return F}let C=y(),I=new Image;I.src="sky.webp";let A=new Image,D;A.onload=()=>{let F=document.createElement("canvas");F.width=F.height=512;let $=F.getContext("2d");$.drawImage(A,0,0,512,512);let G=$.getImageData(0,0,512,512);for(let oe=0;oe<G.data.length;oe+=4){let ge=127+(G.data[oe+1]-174)*2;G.data[oe]=G.data[oe+1]=G.data[oe+2]=ge}$.putImageData(G,0,0),D=a.createPattern(F,"repeat")},A.src="sand.webp";function B(){if(m(w(-l*.07,x+l*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,c,l),I.naturalWidth){let F=Ns(c*1.62,l*2.9),$=F*I.naturalHeight/I.naturalWidth,G=g?.1+.04*Yn(p.s*.007):Pe(.08+v*.32,-.46,.46);a.drawImage(I,(c-F)*(.5+G),x-.844*$,F,$)}for(let F=0;F<3;F++){a.beginPath(),a.moveTo(0,l);for(let $=0;$<c+32;$+=32){let G=$/l+v*.83+(g?p.s*.007:p.x*.003);a.lineTo($,x+l*(.024*F+.023+.023*Yn(G*6+F*5)+.013*Yn(G*17+1.3*F)))}a.lineTo(c,l),a.fillStyle=["#da985e","#c18149","#e6a35c"][F],a.fill()}m(w(x-.13*l,x+.1*l,"#ffcc8c00","#ffd19a38","#ffc67500"),0,x-.13*l,c,.23*l)}function z(F,$,G){if(g)return[c*.51+(G-p.s)*M,S+(p.y-$)*M,M];let oe=G-f;if(oe<=.28)return null;let ge=h/oe;return[c*.5+(F-u)*ge-h*v,x+(d-$)*ge,ge]}function te(F){return!p||F.s<p.s-2||F.s>p.s+240?null:z(F.x,F.y+2.91,F.s)?.slice(0,2)||null}function J(F){let $=ht(F),G=At(F);for(let oe of[-1,1]){let ge=$+oe*G,[P,T,U]=z(ge,Ce(ge,F),F);P<-U||P>c+U||(m(at,P-.072*U,T-1.8*U,.144*U,1.8*U),m(br,P-.085*U,T-1.56*U,.17*U,.38*U),m(Yr,P-.085*U,T-1.84*U,.17*U,.31*U),F%48===0&&(m(at,P-.04*U,T-4.9*U,.08*U,3.46*U),b(Yr,P,T-4.9*U,P+oe*U,T-4.75*U,P+oe*U,T-2.5*U,P,T-2.72*U),b(br,P,T-4.26*U,P+oe*U,T-4.11*U,P+oe*U,T-3.46*U,P,T-3.61*U)))}}function ce(F){let $=ht(F),G=At(F)+1,[oe,ge,P]=z($,Ce($,F),F);a.save(),a.translate(oe,ge),a.scale(P,P),m(at,-G-.48,-9.8,G*2+.96,2.19),m(Yr,-G-.48,-7.76,G*2+.96,.18);for(let T of[-1,1]){m(at,T*G-.48,-9.8,.96,11);for(let U=0;U<5;U++)m(Yr,T*G-.48,-7+U*1.54,.96,.66);for(let U=0;U<7;U++)for(let k=0;k<4;k++)(U+k)%2&&m(br,T*(G-.5*U)-.25,-9.8+k*.51,.51,.51)}R(F===46?"DUST  RIOT":F===Ut?"FINISH":F/1e3+" KM",0,-8.12,1.71,br),a.restore()}let fe=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],xe=!1;function se(F){let $=ht(F),G=At(F),oe=[],ge=Us(p.x-$);for(let P of fe){let T=Us(P)<=16?P*G/16:P+Math.sign(P)*(G-16),U=$+(Us(P)===450?Math.sign(P)*Ns(450,ge+460):T);oe.push(z(U,Ce(U,F),F))}if(xe){let P=oe[22],T=oe[0],U=[];for(let k of[-1,1]){let V=[oe[11+k*5]];for(let O=14;O<=246;O+=8){let Q=$+k*O;V.push(z(Q,Ce(Q,F),F))}V.push(k<0?T:P),U.push(V)}oe.bands=U}return oe}function de(F,$,G,oe,ge,P){let[T,U,k]=F[G],[V,O,Q]=$[G];b(P,T+k*oe,U,T+k*(oe+ge),U,V+Q*(oe+ge),O+.65,V+Q*oe,O+.65)}function be(F,$,G){let oe=vi(F),ge=ht(F),P=Ce(ge,F+1)-Ce(ge,F),T=Pe((F-p.s)/270,0,.79);for(let U of $.bands?[-1,0,1]:[-1]){let k=U<0?$:$.bands[U],V=U<0?G:G.bands[U];for(let O=U<0&&$.bands?6:0;O<(U<0&&$.bands?16:k.length-1);O++){let[Q,H]=k[O],[ie,X]=k[O+1],[K,he]=V[O],[Ue,De]=V[O+1];if(Ns(Q,ie,K,Ue)<0||Qi(Q,ie,K,Ue)>c||Qi(H,X,he,De)>l)continue;let Ee=U<0&&O>=6&&O<16,Xe=ie===Q?0:(X-H)/(ie-Q),Y=Pe(P*-.54+Xe*.31+(Ee?-.135:.003)+.032*Yn(O*.83+F*.034)+.03*$r(F),-.3,.17),Te="rgb("+Un(236+Y*121+oe*3)+","+Un(166+Y*144+oe*51+T*24)+","+Un(93+Y*106+oe*84+T*40)+")";b(Te,Q-.75,H-.35,ie+.75,X-.35,Ue+.75,De+1,K-.75,he+1)}}if(D&&F-p.s<28&&$[11][1]<l&&G[11][1]>0){let U=($[11][2]+G[11][2])*.5,k=Ns(.2,G[11][1]-$[11][1]);a.save(),a.beginPath();for(let[ie,X]of $)a.lineTo(ie,X);for(let ie=G.length-1;ie>=0;ie--)a.lineTo(G[ie][0],G[ie][1]);a.clip(),a.globalCompositeOperation="overlay",a.globalAlpha=.52*(1-Pe((F-p.s)/28,0,1));let V=c*.5-h*v-u%7*U,O=G[11][1]+F%7*k,Q=U*7/512,H=k*7/512;a.translate(V,O),a.scale(Q,H),m(D,-V/Q,-O/H,c/Q,l/H),a.restore()}if(F-p.s<95){for(let U of[8,11,14])for(let k of[-1,1]){let V=1.02*k+Yn(F*.023+U*.61)*.54;de($,G,U,V,.42,"#64371f37"),de($,G,U,V+.42,.081,"#ffe4a33f")}for(let U=0;U<(F-p.s<25?18:2);U++){let k=7+Un($r(F*3+U)*9),[V,O,Q]=$[k],H=$r(F+11*U)*3-.6;m(U%2?"#793c2833":"#ffe1a659",V+H*Q,O,.11*Q+.1,.022*Q+.35)}}if(F%5===0){let U=$r(F+3)>.5?1:-1,k=ge+U*(At(F)+1+$r(F+2)*18),[V,O,Q]=z(k,Ce(k,F),F),H=Q*(.22+$r(F)*1.25);V>-H&&V<c+H&&(E("#9f542a8c",V-H*.5,O,H*1.29,H*.18),b("#794736",V-H,O,V-.5*H,O-H*.71,V+H*.4,O-H*.82,V+H,O-.11*H,V+.47*H,O+H*.09),b("#c77d4f",V-.5*H,O-H*.71,V+.41*H,O-H*.83,V+H,O-.1*H,V-.03*H,O-.29*H))}F%16===0&&J(F),(F===46||F>0&&F<=Ut&&F%1e3===0)&&ce(F)}function me(F){let $=z(F.x,F.y+2.08,F.s),G=z(F.x+F.dx,F.y+2.08+F.dy,F.s+F.beam);!$||!G||(_("#ff522495",6,$[0],$[1],G[0],G[1]),_("#fff9b4",2,$[0],$[1],G[0],G[1]),E("#ffe05a",G[0],G[1],G[2]*.38))}function Z(F){let[$,G,oe]=z(F.x,F.y,F.s),ge=e1[F.model],P=Ce(F.x,F.s),T=z(F.x,P,F.s);if($<-4*oe||$>c+4*oe||G<0||G>l+4*oe)return;F.shot>2.18&&me(F),a.save(),a.translate(...T.slice(0,2)),a.scale(oe,oe),a.globalAlpha=Pe(.71-(F.y-P)*.11,.1,.7),E("#51291e",-.17,.015,1.87,.28),a.restore(),a.save(),a.translate($,G),a.scale(oe,oe);let U=Pe(F.roll,-.28,.28),k=F.model===2?.21:F.model===1||F.model===3?-.12:0,V=Pe((F.vx/Ns(8,F.v)-v)*.58,-.33,.33),O=.27*F.land*Yn(F.land*14)+.025*Yn(F.s*1.9)-Qi(.13,F.air*.7);for(let H of[-1,1]){a.save(),a.translate(H*1.24,-.53-U*H),a.rotate(-U*.55),m(at,-.34,-.45,.68,.96),m(qn,-.24,-.47,.49,.95);for(let ie=0;ie<10;ie++){let X=-.46+(F.s*.78+ie*.1)%.98;b("#1a1a1e",-.35,X,0,X+.06,.35,X,.35,X+.064,0,X+.117,-.35,X+.064),_("#5f554a",.012,-.3,X,0,X+.06,.3,X)}m("#c8995d6b",.26,-.41,.035,.82),a.restore(),_(at,.083,H*.35,-.45,H*1.29,-.51-U*H,H*.67,-1.05),_(Ln,.033,H*.35,-.47,H*1.29,-.53-U*H),_(at,.118,H*1.2,-.58-U*H,H*.76,-1.25+O);for(let ie=0;ie<7;ie++){let X=ie/7;_(ie%3?r(F):Ln,.044,H*(1.14-.44*X),-.58-U*H*(1-X)-X*(.65-O),H*(1.25-.44*X),-.65-U*H*(1-X)-X*(.65-O))}}if(a.translate(0,O),a.rotate(-U),t&&i){s(F,!1);for(let H of[-1,1]){let ie=H*(t===1?.46:t===2?.164:.68);if(F.boost&&(b("#51e9ff",ie-.09,-.81,ie,.04+Yn(F.s)*.08,ie+.09,-.81),b(br,ie-.05,-.81,ie,-.32,ie+.05,-.81)),F.ram>1.34&&F.dir===H){let X=H*(1+2.6*Yn((1.8-F.ram)*6.82));m(qn,0,-.89,X,.16),m(ge,X-.19,-1.1,.38,.62)}}a.restore();return}let Q=-1.88-k;m(at,-.88,-1.17,1.76,.74),b(ge,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),b("#112934",-.83,-1.27,V-.69,Q,V+.69,Q,.83,-1.27),b("#275063",V-.67,Q,V+.4,Q,-.78,-1.28);for(let H of[-1,1])if(_(at,.1,.86*H,-1.13,V+H*.68,Q),_(at,.065,-.66*H,-1.25,V+H*.62,Q),_(Ln,.019,.89*H,-1.21,V+.71*H,Q),m(at,H*.83-.2,-1.15,.4,.22),m("#ff2312",H*.83-.16,-1.11,.32,.105),m("#ffc477",H*.83-.14,-1.1,.25,.026),E(Ln,H*.6,-.71,.133),E(at,H*.6,-.71,.097),F.boost&&(b("#51e9ff",H*.69,-.7,H*.6,-.12+Yn(F.s)*.08,H*.49,-.7),b(br,H*.65,-.7,H*.6,-.32,H*.55,-.7)),F.ram>1.34&&F.dir===H){let ie=H*(1+2.6*Yn((1.8-F.ram)*6.82));m(qn,0,-.89,ie,.16),m(ge,ie-.19,-1.1,.38,.62)}m(at,-.54,-1.23,1.08,.39);for(let H=-4;H<=4;H++)m(Ln,H*.107-.014,-1.17,.029,.27);if(m(qn,-.84,-.61,1.68,.102),m(Ln,-.84,-.62,1.68,.028),m(at,V-.82,Q-.12,1.64,.17),m(ge,V-.8,Q-.099,1.6,.084),m(qn,V-.28,Q-.36,.56,.27),m(at,V-.21,Q-.31,.42,.17),m(F.shot>0?Yr:"#51e6f2",V-.12,Q-.24,.24,.061),[1,3,4].includes(F.model)){for(let H of[-1,1])m(H===1?qn:at,H*.72,-1.64,.084,.33);m(at,-1.18,-1.76,2.36,.17),m(ge,-1.16,-1.75,2.32,.064)}m("#142535",-.28,-1.62,.56,.34),R(t1[F.model],0,-1.33,.33,br),_(Ln,.018,-.86,-1.37,-.22,-1.37),_("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let H of[-1,1]){_(at,.032,H*.49,-.48,H*.79,-.78,H*1.11,-.78),_(Ln,.025,H*.53,-.48,H*.83,-.78),m("#e13a09",H*.84-.15,-1.04,.29,.032),m(qn,V+H*.72-.06,Q-.17,.12,.088);for(let ie=0;ie<4;ie++)E(Ln,H*(.31+.08*ie),-.53,.017)}if(_(at,.022,.82,-1.29,.97,-2.72),b(Yr,.97,-2.72,1.51+Yn(F.s*.54)*.07,-2.49,.94,-2.38),F.model===0||F.model===2){a.save(),a.translate(0,-1.03),a.scale(1,.67);let H=w(-.5,.46,"#4f4842","#18181c","#352f2b");E(H,0,0,.49);for(let ie=0;ie<24;ie++)a.rotate(Vh/12),m(ie%2?"#242429":"#393736",-.047,-.507,.093,.075);E(qn,0,0,.31),E(at,0,0,.253);for(let ie=0;ie<8;ie++)a.rotate(Vh/4),_(Ln,.023,0,0,0,.227);E("#676157",0,0,.112),E(at,0,0,.059);for(let ie of[-1,1])_("#a0804e",.04,-.42,ie*.41,.42,-ie*.41);a.restore()}F.hit>.29&&(a.globalAlpha=.3,m("#ff5d0a",-.91,-1.26,1.82,.61)),a.restore()}function W(F){let[$,G,oe]=z(F.x,F.y,F.s),ge=e1[F.model];a.save(),a.translate($,G),a.scale(oe,oe),a.rotate(-F.pitch);let P=.42*F.land*Yn(F.land*14);for(let T of[-1,1]){let U=1.45*T;_(at,.12,U,-.58,T*.62,-1.29+P);for(let k=0;k<7;k++)_(k%3?r(F):Ln,.06,U-T*(k*.11),-.66-k*(.1-P/7),U-T*(k*.11+.11),-.51-k*(.1-P/7))}a.save(),a.translate(0,P),t&&i?s(F,!0):(b(at,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),b("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),_(at,.07,-.59,-1.96,.24,-1.34),b(ge,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),b(at,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),_(Ln,.06,-.91,-.69,.83,-.69),m(ge,-.86,-2.09,1.38,.092),m(qn,-.42,-2.31,.59,.23),m(at,0,-2.29,1.05,.126),m(br,1.93,-1.2,.209,.122),m(Yr,-1.91,-1.28,.14,.12),_(at,.026,-1.41,-1.14,-1.55,-2.93),b(Yr,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),R(t1[F.model],-.21,-.94,.41,br)),a.restore();for(let T of[-1,1]){a.save(),a.translate(T*1.45,-.56+Qi(.1,F.air)),a.rotate(F.s*1.7),E(at,0,0,.58),E(qn,0,0,.47),E(at,0,0,.41),E(ge,0,0,.32),E(at,0,0,.27);for(let U=0;U<18;U++)a.rotate(Vh/9),m("#363338",-.079,-.61,.164,.08),U%2===0&&_(Ln,.028,0,0,0,.26);E(ge,0,0,.088),a.restore()}a.restore()}let ae=[],pe=[];function ve(F,$){let G=F.land>.19&&F.land>(pe[F.i]||0)+.035;if(pe[F.i]=F.land,!$||F.v<2||F.air>.06)return;let oe=Us(F.s-p.s)<16,ge=(1-vi(F.s)*.52)*(.23+F.v/43+Us(F.steer)*.6),P=G?oe?95:13:Un(di()+$*(oe?122:25)*ge);for(let T=0;T<P;T++){let U=di()>.5?1:-1,k=oe&&di()<.69,V=(G?8.8:4.2*ge)*di(),O=F.x+U*1.23,Q=F.s-1.38+di()*.39;ae.push({x:O,s:Q,y:Ce(O,Q)+.15,vx:F.vx*.37+U*(1+V),vy:V*(k?1:.38),vs:g?F.v*(G?.54:.34)-di()*5:-di()*3,t:0,r:k?.014+di()*.045:.72+di()*.66,grit:k})}}function ne(F){let $=[];for(let G of ae){if(G.t+=F,G.t>1.24||G.s<p.s-36||G.grit&&G.y<Ce(G.x,G.s))continue;G.x+=G.vx*F,G.y+=G.vy*F,G.s+=G.vs*F,G.vy-=F*(G.grit?9.81:1.25);let oe=z(G.x,G.y,G.s);if(!oe||G.s>p.s+164)continue;$.push(G);let[ge,P,T]=oe,U=T*(G.r+(G.grit?0:G.t*2.51));P-U>l||ge+U<0||ge-U>c||(G.grit?(a.globalAlpha=.8*(1-G.t/1.24),E("#8a441e",ge,P,Qi(2.2,U*.47),Qi(1.5,U*.3))):(a.globalAlpha=(1-G.t/1.24)**2*(g?.57:.42),a.drawImage(C,ge-U,P-U,2*U,2*U)))}ae=$,a.globalAlpha=1}function re(F){let $=Ns(0,F.y-Ce(F.x,F.s));M=Qi(c/10.6,l/(7.25+.8*$)),S=l*(.68-.36*Pe($/8,0,1)),x=l*.49-$*M*.29,B();let G=c/M;for(let oe=Un(F.s-G);oe<=F.s+G;oe++){let ge=z(F.x,Ce(F.x,oe),oe),P=z(F.x,Ce(F.x,oe+1),oe+1),T=(ge[1]-P[1])/M,U=Pe(T*1.9,-.75,.75);b("rgb("+Un(232+22*U)+","+Un(156+38*U)+","+Un(75+31*U)+")",ge[0]-.6,ge[1],P[0]+.6,P[1],P[0]+.6,l,ge[0]-.6,l),_("#ffdb8d",2,ge[0],ge[1],P[0],P[1]);for(let k=1;k<16;k++){let V=$r(oe+k*2.16);m(k%2?"#893d272c":"#ffcd7888",ge[0]+V*M,ge[1]+(P[1]-ge[1])*V+$r(oe*k*.06)*l*.44,M*.062,1.6)}}if(D){a.save(),a.globalCompositeOperation="overlay",a.globalAlpha=.5;let oe=M*8/512,ge=F.s%8*M;a.translate(-ge,S),a.scale(oe,oe*.43),m(D,ge/oe,0,c/oe,(l-S)/(oe*.43)),a.restore()}E("#59311d6e",c*.51,S+$*M,M*2.4,M*.092),W(F)}function N(F){let $=z(F.x,Ce(F.x,F.s),F.s);if(!$)return;let[G,oe,ge]=$;if(G<-ge*3||G>c+ge*3||oe<-ge*4)return;let P={nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[F.kind],T=Pe((F.s-p.s)*.014,1,2.5);if(a.save(),a.translate(G,oe),a.scale(ge,ge),E("#491c1088",0,.04,1.45,.22),P){m(P+"33",-.49,-6,.98,5),m(at,-.8,-1.35,1.6,1.35);for(let U of[-1,1])m(qn,U*.66-.07,-1.33,.14,1.28),m(P,U*.49-.035,-1.27,.07,1.16);m(P,-.81,-1.3,1.62,.14),E(at,0,-2.4*T,.75*T),E(P,0,-2.4*T,.68*T),R({nitro:"N",repair:"+",shield:"S",fury:"F"}[F.kind],0,-2.09*T,.87*T,at)}else{if(F.kind==="tires")for(let U=0;U<3;U++)m(U===1?"#38373a":at,-.85,-.36*(U+1),1.7,.33),E(qn,0,-.36*(U+1),.85,.079);else if(F.kind==="barrel"){m("#a44129",-.56,-1.24,1.12,1.24),E(qn,0,-1.24,.56,.1);for(let U of[.3,.93])m(Ln,-.58,-U,1.16,.09)}else{m("#42342f",-1,-.94,2,.94),m(qn,-.66,-1.22,1,.42);for(let U=-3;U<=3;U++)m(Ln,U*.19,-.87,.06,.74)}b("#ffc756",0,-2.83*T,.73*T,-1.53*T,-.73*T,-1.53*T),R("!",0,-1.71*T,.91*T,at)}a.restore()}function ye(F){for(let $ of[-1,1]){let G=ht(F.s)+$*At(F.s),oe=z(G,Ce(G,F.s),F.s);if(!oe)continue;let[ge,P,T]=oe;m(at,ge-.12*T,P-4*T,.24*T,4*T),m("#ffbb26",ge-.65*T,P-4*T,1.3*T,2.3*T);for(let U of[3.8,3])_(at,T*.24,ge-.54*T,P-(U-.52)*T,ge,P-U*T),_(at,T*.24,ge,P-U*T,ge+.54*T,P-(U-.52)*T)}}function Se(F,$,G){let oe=G===3?18:G===1?13.8:G===4?7.8:10.25,ge=G===3?2.68:G===1?6.18:G===4?3.13:4.15;h=G===3?Qi(c*1.66,l*2.18):Qi(c*.89,l*.93)*(1-$.v*.00155-$.boost*.041),u=$.x-oe*v,f=$.s-oe;let P=Pe($.pitch,-.25,.24)*.56;d=Ns($.y+ge-P*oe,Ce(u,f)+1.6),x=l*(G===3?.75:.787)-(d-$.y)*h/oe,B();let T=F.list.filter(V=>!V.out&&V.s>f+2.4&&V.s<p.s+278&&(!V.done||V===$)).sort((V,O)=>V.s-O.s);if(!F.test){for(let V=$.cursor;V<nn.length&&nn[V].s-$.s<210;V++)T.push(nn[V]);for(let[V,,O]of ci){let Q=V-O*.57;Q>$.s-5&&Q<$.s+212&&T.push({kind:"jump",s:Q})}T.sort((V,O)=>V.s-O.s)}xe=Us($.x-ht($.s))>12;let U=Un($.s+280),k=se(U);for(let V=U-1;V>f+.29;V--){let O=V-$.s,Q=O>130?8:O>60?4:O>24?2:1;if(V%Q&&V!==46)continue;let H=se(V);for(be(V,k,H),k=H;T.length&&T[T.length-1].s>=V;){let ie=T.pop();ie.kind==="jump"?ye(ie):ie.kind?N(ie):Z(ie)}}}function Ne(F,$,G,oe){t=F.series||0,c=innerWidth,l=innerHeight;let ge=Qi(devicePixelRatio,1.6,2048/c);(o.width!==Un(c*ge)||o.height!==Un(l*ge))&&(o.width=Un(c*ge),o.height=Un(l*ge)),a.setTransform(ge,0,0,ge,0,0),p=$,g=oe===2,v+=(Math.tan($.yaw*.89)-v)*(1-Math.exp(-G*7.2)),h=l*.91,a.save(),g?re($):Se(F,$,oe);for(let T of F.list)!T.out&&(!g||T===$)&&Us(T.s-$.s)<125&&ve(T,G);ne(G);let P=a.createRadialGradient(c*.5,l*.48,l*.25,c*.5,l*.48,Math.hypot(c,l)*.55);P.addColorStop(0,"#06101d00"),P.addColorStop(1,"#07101c55"),m(P,0,0,c,l),a.restore()}function Le(){v=0,ae=[],pe=[],p=null}return{draw:Ne,project:te,reset:Le}}var rd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Sb(e).buffer}};function Sb(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function ad(n){return new sd(n).unpack()}function cd(n){let e=new od,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var sd=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",s,o;for(;i<e;)s=t[i],s<160?(o=s,i++):(s^192)<32?(o=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(o=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},od=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|i+1023<<20|s/o&1048575,c=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let o=t[s];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new rd,this._textEncoder=new TextEncoder}};var r1=!0,s1=!0;function $o(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function er(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){rc("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,c){if(a!==e)return s.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),s.apply(this,[a,l])};let o=r.removeEventListener;r.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function o1(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(r1=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function a1(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(s1=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function rc(){if(typeof window=="object"){if(r1)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Zo(n,e){s1&&console.warn(n+" is deprecated, please use "+e+" instead.")}function c1(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt($o(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt($o(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt($o(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=$o(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function i1(n){return Object.prototype.toString.call(n)==="[object Object]"}function hd(n){return i1(n)?Object.keys(n).reduce(function(e,t){let i=i1(n[t]),r=i?hd(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function ld(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?ld(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{ld(n,n.get(r),t)})}))}function ud(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&ld(n,a,r)})}),r}var Wh={};bc(Wh,{fixNegotiationNeeded:()=>xd,shimAddTrackRemoveTrack:()=>gd,shimAddTrackRemoveTrackWithNative:()=>h1,shimGetSendersWithDtmf:()=>pd,shimGetUserMedia:()=>Gh,shimMediaStream:()=>fd,shimOnTrack:()=>dd,shimPeerConnection:()=>Hh,shimSenderReceiverGetStats:()=>md});var l1=rc;function Gh(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},r=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(x=>x.kind==="videoinput");let d=f.find(x=>u.some(v=>x.label.toLowerCase().includes(v)));return!d&&f.length&&u.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=i(a.video),l1("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return l1("chrome: "+JSON.stringify(a)),c(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){r(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(s(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(s(h))))}}}function fd(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function dd(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):o={track:s.track};let a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.id):o={track:s};let a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else er(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function pd(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=r.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function md(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=r.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>ud(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let s=i.apply(this,[]);return s.forEach(o=>o._pc=this),s}),er(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(o=>ud(o,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],s,o,a;return this.getSenders().forEach(c=>{c.track===r&&(s?a=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(o?a=!0:o=c),c.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function h1(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function gd(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return h1(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(d=>d.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new n.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(v=>v===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let x=this._streams[u.id];if(x)x.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let v=new n.MediaStream([h]);this._streams[u.id]=v,this._reverseStreams[v.id]=u,this.addStream(v)}return this.getSenders().find(v=>v.track===h)};function s(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],x=l._streams[d.id];u=u.replace(new RegExp(x.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],x=l._streams[d.id];u=u.replace(new RegExp(d.id,"g"),x.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],u={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[x=>{let v=s(this,x);f[0].apply(null,[v])},x=>{f[1]&&f[1].apply(null,x)},arguments[2]]):h.apply(this,arguments).then(x=>s(this,x))}};n.RTCPeerConnection.prototype[l]=u[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:s(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(v=>h.track===v)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Hh(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function xd(n,e){e.version>102||er(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Yh={};bc(Yh,{shimAddTransceiver:()=>Td,shimCreateAnswer:()=>Ad,shimCreateOffer:()=>Ed,shimGetDisplayMedia:()=>u1,shimGetParameters:()=>wd,shimGetStats:()=>yd,shimGetUserMedia:()=>Xh,shimOnTrack:()=>vd,shimPeerConnection:()=>qh,shimRTCDataChannel:()=>Md,shimReceiverGetStats:()=>bd,shimRemoveStream:()=>Sd,shimSenderGetStats:()=>_d});function Xh(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){Zo("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function u1(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function vd(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function qh(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function yd(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function _d(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function bd(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),er(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Sd(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Zo("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Md(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Td(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(s){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function wd(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function Ed(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Ad(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var $h={};bc($h,{shimAudioContext:()=>Nd,shimCallbacksAPI:()=>Pd,shimConstraints:()=>f1,shimCreateOfferLegacy:()=>Ud,shimGetUserMedia:()=>Id,shimLocalStreamsAPI:()=>Cd,shimRTCIceServerUrls:()=>Dd,shimRemoteStreamsAPI:()=>Rd,shimTrackEventTransceiver:()=>Ld});function Cd(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function Rd(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);let o=new Event("addstream");o.stream=s,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function Pd(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function Id(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(f1(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}.bind(e))}function f1(n){return n&&n.video!==void 0?Object.assign({},n,{video:hd(n.video)}):n}function Dd(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let s=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(Zo("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(i.iceServers[o])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Ld(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Ud(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Nd(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Od={};bc(Od,{removeExtmapAllowMixed:()=>Kh,shimAddIceCandidateNullOrEmpty:()=>cc,shimConnectionState:()=>Jh,shimMaxMessageSize:()=>oc,shimParameterlessSetLocalDescription:()=>lc,shimRTCIceCandidate:()=>sc,shimRTCIceCandidateRelayProtocol:()=>Zh,shimSendThrowTypeError:()=>ac});var Jo=gp(kd());function sc(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),s=Jo.default.parseCandidate(i.candidate);for(let o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,er(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Zh(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||er(n,"icecandidate",e=>{if(e.candidate){let t=Jo.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function oc(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=Jo.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=Jo.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},r=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=Jo.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=r(c),h=s(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function ac(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let o=r.send;r.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let s=i.apply(this,arguments);return t(s,this),s},er(n,"datachannel",r=>(t(r.channel,r.target),r))}function Jh(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Kh(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function cc(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function lc(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var Mb=gp(kd());function d1({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=rc,i=c1(n),r={browserDetails:i,commonShim:Od,extractVersion:$o,disableLog:o1,disableWarnings:a1,sdp:Mb};switch(i.browser){case"chrome":if(!Wh||!Hh||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=Wh,cc(n,i),lc(n,i),Gh(n,i),fd(n,i),Hh(n,i),dd(n,i),gd(n,i),pd(n,i),md(n,i),xd(n,i),sc(n,i),Zh(n,i),Jh(n,i),oc(n,i),ac(n,i),Kh(n,i);break;case"firefox":if(!Yh||!qh||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=Yh,cc(n,i),lc(n,i),Xh(n,i),qh(n,i),yd(n,i),vd(n,i),Sd(n,i),_d(n,i),bd(n,i),Md(n,i),Td(n,i),wd(n,i),Ed(n,i),Ad(n,i),sc(n,i),Jh(n,i),oc(n,i),ac(n,i);break;case"safari":if(!$h||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=$h,cc(n,i),lc(n,i),Dd(n,i),Ud(n,i),Pd(n,i),Cd(n,i),Rd(n,i),Ld(n,i),Id(n,i),Nd(n,i),sc(n,i),Zh(n,i),oc(n,i),ac(n,i),Kh(n,i);break;default:t("Unsupported browser!");break}return r}var Tb=d1({window:typeof window>"u"?void 0:window}),Bd=Tb;function ks(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var Qh=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),s=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:s,data:c,total:r};t.push(l),o=a,s++}return this._dataCount++,t}}};function wb(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}var zd=Bd.default||Bd,hc=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return zd.browserDetails.browser}getVersion(){return zd.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=zd.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Eb=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),m1=()=>Math.random().toString(36).slice(2),p1={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Vd=class extends Qh{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=p1,this.browser=hc.getBrowser(),this.browserVersion=hc.getVersion(),this.pack=cd,this.unpack=ad,this.supports=(function(){let t={browser:hc.isBrowserSupported(),webRTC:hc.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(p1),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!hc.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=Eb,this.randomToken=m1}},$n=new Vd,Ab="PeerJS: ";var Gd=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[Ab,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Ge=new Gd,Jd={},Cb=Object.prototype.hasOwnProperty,Nn="~";function fc(){}Object.create&&(fc.prototype=Object.create(null),new fc().__proto__||(Nn=!1));function Rb(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function g1(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new Rb(t,i||n,r),o=Nn?Nn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],s]:n._events[o].push(s):(n._events[o]=s,n._eventsCount++),n}function jh(n,e){--n._eventsCount===0?n._events=new fc:delete n._events[e]}function Tn(){this._events=new fc,this._eventsCount=0}Tn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)Cb.call(t,i)&&e.push(Nn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Tn.prototype.listeners=function(e){var t=Nn?Nn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,o=new Array(s);r<s;r++)o[r]=i[r].fn;return o};Tn.prototype.listenerCount=function(e){var t=Nn?Nn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Tn.prototype.emit=function(e,t,i,r,s,o){var a=Nn?Nn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,r),!0;case 5:return c.fn.call(c.context,t,i,r,s),!0;case 6:return c.fn.call(c.context,t,i,r,s,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,d;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,i);break;case 4:c[u].fn.call(c[u].context,t,i,r);break;default:if(!h)for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c[u].fn.apply(c[u].context,h)}}return!0};Tn.prototype.on=function(e,t,i){return g1(this,e,t,i,!1)};Tn.prototype.once=function(e,t,i){return g1(this,e,t,i,!0)};Tn.prototype.removeListener=function(e,t,i,r){var s=Nn?Nn+e:e;if(!this._events[s])return this;if(!t)return jh(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!i||o.context===i)&&jh(this,s);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||r&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[s]=c.length===1?c[0]:c:jh(this,s)}return this};Tn.prototype.removeAllListeners=function(e){var t;return e?(t=Nn?Nn+e:e,this._events[t]&&jh(this,t)):(this._events=new fc,this._eventsCount=0),this};Tn.prototype.off=Tn.prototype.removeListener;Tn.prototype.addListener=Tn.prototype.on;Tn.prefixed=Nn;Tn.EventEmitter=Tn;Jd=Tn;var Os={};ks(Os,"ConnectionType",()=>Jr);ks(Os,"PeerErrorType",()=>Yt);ks(Os,"BaseConnectionErrorType",()=>Hd);ks(Os,"DataConnectionErrorType",()=>Kd);ks(Os,"SerializationType",()=>su);ks(Os,"SocketEventType",()=>Zr);ks(Os,"ServerMessageType",()=>Mn);var Jr=(function(n){return n.Data="data",n.Media="media",n})({}),Yt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Hd=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Kd=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),su=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Zr=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),Mn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),x1="1.5.5",Wd=class extends Jd.EventEmitter{constructor(e,t,i,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+x1),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Ge.log("Server message received:",s)}catch{Ge.log("Invalid server message",r.data);return}this.emit(Zr.Message,s)},this._socket.onclose=r=>{this._disconnected||(Ge.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Zr.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ge.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ge.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:Mn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Zr.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},eu=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Jr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ge.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Ge.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ge.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:Mn.Candidate,payload:{candidate:o.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ge.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Hd.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ge.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Hd.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ge.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ge.log("Listening for data channel"),e.ondatachannel=o=>{Ge.log("Received data channel");let a=o.channel;s.getConnection(t,i)._initializeDataChannel(a)},Ge.log("Listening for remote stream"),e.ontrack=o=>{Ge.log("Received remote stream");let a=o.streams[0],c=s.getConnection(t,i);if(c.type===Jr.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ge.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Ge.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ge.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Jr.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:Mn.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Yt.WebRTC,r),Ge.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(Yt.WebRTC,i),Ge.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Ge.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ge.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:Mn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Yt.WebRTC,r),Ge.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(Yt.WebRTC,i),Ge.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;Ge.log("Setting remote description",t);let s=this;try{await i.setRemoteDescription(t),Ge.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(Yt.WebRTC,o),Ge.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ge.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ge.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Yt.WebRTC,t),Ge.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ge.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ge.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ge.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},tu=class extends Jd.EventEmitter{emitError(e,t){Ge.error("Error:",t),this.emit("error",new Xd(`${e}`,t))}},Xd=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},nu=class extends tu{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},iu=class n extends nu{static#e=this.ID_PREFIX="mc_";get type(){return Jr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+$n.randomToken(),this._negotiator=new eu(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ge.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ge.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ge.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case Mn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case Mn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ge.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ge.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},qd=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${i}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",x1),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ge.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==$n.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===$n.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ge.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},ru=class n extends nu{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Jr.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+m1(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new eu(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ge.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ge.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ge.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Kd.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Mn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Mn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ge.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},dc=class extends ru{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>ru.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ge.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},uc=class extends dc{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Qh,this.serialization=su.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=ad(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=wb(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=cd(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ge.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Yd=class extends dc{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=su.None}},$d=class extends dc{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=$n.chunkedMTU){this.emitError(Kd.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=su.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Zd=class n extends tu{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Yd,json:$d,binary:uc,"binary-utf8":uc,default:uc},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:$n.CLOUD_HOST,port:$n.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:$n.randomToken(),config:$n.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==$n.CLOUD_HOST?this._options.secure=$n.isSecure():this._options.host==$n.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ge.setLogFunction(this._options.logFunction),Ge.logLevel=this._options.debug||0,this._api=new qd(t),this._socket=this._createServerConnection(),!$n.supports.audioVideo&&!$n.supports.data){this._delayedAbort(Yt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!$n.validateId(i)){this._delayedAbort(Yt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Yt.ServerError,r))}_createServerConnection(){let e=new Wd(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Zr.Message,t=>{this._handleMessage(t)}),e.on(Zr.Error,t=>{this._abort(Yt.SocketError,t)}),e.on(Zr.Disconnected,()=>{this.disconnected||(this.emitError(Yt.Network,"Lost connection to server."),this.disconnect())}),e.on(Zr.Close,()=>{this.disconnected||this._abort(Yt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case Mn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Mn.Error:this._abort(Yt.ServerError,i.msg);break;case Mn.IdTaken:this._abort(Yt.UnavailableID,`ID "${this.id}" is taken`);break;case Mn.InvalidKey:this._abort(Yt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Mn.Leave:Ge.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case Mn.Expire:this.emitError(Yt.PeerUnavailable,`Could not connect to peer ${r}`);break;case Mn.Offer:{let s=i.connectionId,o=this.getConnection(r,s);if(o&&(o.close(),Ge.warn(`Offer received for existing Connection ID:${s}`)),i.type===Jr.Media){let c=new iu(r,this,{connectionId:s,_payload:i,metadata:i.metadata});o=c,this._addConnection(r,o),this.emit("call",c)}else if(i.type===Jr.Data){let c=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(r,o),this.emit("connection",c)}else{Ge.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(s);for(let c of a)o.handleMessage(c);break}default:{if(!i){Ge.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=i.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):Ge.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ge.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Yt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ge.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Yt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ge.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new iu(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Ge.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ge.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ge.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ge.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ge.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ge.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Yt.ServerError,t))}};var v1=Zd;var gt=n=>document.getElementById(n),Pb="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",ou=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>Pb[e%32]).join(""),_1=n=>typeof n=="string"?n.replace(/[^a-zA-Z0-9 _.-]/g,"").trim().slice(0,14):"",jd=n=>({name:_1(n?.name)||"Racer",model:Number.isInteger(n?.model)&&xi[n.model]?n.model:0}),cu="x s y v vx vy yaw steer pitch roll air land charge boost hp hit shield shot ram dir beam dx dy kos done reboot reset bot cursor lives out nitro fury event flash".split(" "),Ib=cu.concat("cut"),Qd=n=>n.royale?Ib:cu,Db=cu.indexOf("done"),Lb=cu.indexOf("out"),y1=n=>({type:"frame",t:n.t,royale:!!n.royale,nextCut:n.nextCut||0,lastCut:n.lastCut?[n.lastCut.i,n.lastCut.s,n.lastCut.t]:null,data:n.list.map(e=>Qd(n).map(t=>Math.round((e[t]??0)*1e3)))}),Ub=n=>Number.isFinite(n.t)&&(!n.royale||Number.isInteger(n.nextCut)&&n.nextCut>=1e3&&n.nextCut<=12e3&&(n.lastCut===null||Array.isArray(n.lastCut)&&n.lastCut.length===3&&Number.isInteger(n.lastCut[0])&&n.lastCut[0]>=0&&n.lastCut[0]<10&&Number.isFinite(n.lastCut[1])&&Number.isFinite(n.lastCut[2])))&&Array.isArray(n.data)&&n.data.length>=2&&n.data.length<=10&&n.data.every(e=>Array.isArray(e)&&e.length===Qd(n).length&&e.every(t=>Number.isSafeInteger(t)&&Math.abs(t)<1e9)),Nb="Keep this tab open until everyone finishes.",Fb={full:"All 10 seats are taken.",racing:"This race has already started.",left:"The host closed the room."},au=class{constructor({show:e,launch:t,quit:i,model:r,series:s=()=>0,notice:o}){Object.assign(this,{show:e,launch:t,quit:i,model:r,series:s,notice:o}),globalThis.addEventListener?.("pagehide",()=>this.close())}open(e="",t=""){this.close(),this.show(`<h3><em></em>Multiplayer</h3>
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
      <p>Up to 10 drivers. The host picks the vehicle class in the garage. Each driver keeps their selected slot. Online rooms use PeerJS and a direct browser connection.</p>`),gt("netInfo").textContent=e,e&&(gt("netInfo").style.color="#ff9657"),gt("driverName").value=this.name||"Driver "+ou(3),gt("roomKey").value=t,gt("createRoom").onclick=()=>this.connect(!0,ou(6)),gt("joinForm").onsubmit=i=>{i.preventDefault();let r=gt("roomKey").value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(r)){gt("netInfo").textContent="Enter the six-character code from your host.",gt("roomKey").focus();return}this.connect(!1,r)}}connect(e,t){this.name=_1(gt("driverName").value)||"Driver "+ou(3);let i=jd({name:this.name,model:this.model()});this.close();let r=this.session={host:e,code:t,me:i,series:xu(this.series()),royale:e,seed:e?crypto.getRandomValues(new Uint32Array(1))[0]:0,id:e?"host":ou(16),key:"dustriot-v3-"+t,links:new Map,drivers:[i],index:0,created:performance.now(),frames:[],pedals:[],keys:new Array(10).fill(0),acc:0,sendIn:0,status:"Connecting online\u2026"},s=globalThis.location?.protocol==="https:"?location.origin+location.pathname+"#room="+t:"";if(this.show(`<h3><em></em>${e?"Race room":"Join race"}</h3>
      <div class="line" style="flex-wrap:wrap"><div id="code" style="user-select:all"></div>
       <div style="display:flex;gap:6px;font-size:13px"><button id="copy">Copy code</button>
       ${s?'<button id="copyInvite" style="padding:10px">Copy invite</button>':""}</div>
      </div>
      ${e?'<div class="tabs" role="group" aria-label="Race mode" style="margin-top:14px;gap:8px"><button type="button" id="roomRoyale">Battle royale</button><button type="button" id="roomRace">Standard race</button></div>':'<h4 id="roomMode"></h4>'}
      <p id="modeHelp"></p>
      <p id="netStatus" role="status">Looking for the host\u2026</p>
      <div id="drivers"></div>
      <p id="netHelp"></p>
      ${e?'<button id="launchRoom" class="big primary">Start race</button>':""}`),gt("code")&&(gt("code").textContent=t),s&&gt("copyInvite")&&(gt("copyInvite").onclick=async o=>{let a=o.currentTarget;try{await navigator.clipboard.writeText(s),a.textContent="Copied"}catch{if(r!==this.session||r.sim)return;let c=gt("inviteUrl");c||(c=document.createElement("input"),c.id="inviteUrl",c.readOnly=!0,c.setAttribute("aria-label","Select and copy room link"),gt("netStatus").before(c)),c.value=s,c.select(),a.textContent="Ctrl / \u2318 C"}}),gt("copy").onclick=async o=>{let a=o.currentTarget;try{await navigator.clipboard.writeText(t),a.textContent="Copied"}catch{let c=document.createRange();c.selectNodeContents(gt("code"));let l=getSelection();l.removeAllRanges(),l.addRange(c),a.textContent="Ctrl / \u2318 C"}},e){for(let o of["roomRace","roomRoyale"])gt(o)&&(gt(o).onclick=()=>{r.sim||r!==this.session||(r.royale=o==="roomRoyale",this.roster(r))});gt("launchRoom").onclick=()=>{r.sim||r!==this.session||(this.roster(r,!0),this.begin(r))},this.roster(r)}r.timer=setInterval(()=>this.heartbeat(r),500);try{r.channel=new BroadcastChannel(r.key),r.channel.onmessage=({data:o})=>{if(r!==this.session||o?.to!==r.id||typeof o.from!="string")return;let a=o.from;e&&/^[A-Z2-9]{16}$/.test(a)&&o.body?.type==="hello"&&r.links.size<20&&!r.links.has(a)&&this.link(r,a,null);let c=r.links.get(a);c&&!c.conn&&this.receive(r,c,o.body)}}catch{}e?this.network(r):(r.channel&&this.link(r,"host",null),r.dial=setTimeout(()=>{!r.connected&&r===this.session&&this.network(r)},r.channel?650:0))}network(e){let t=()=>{e!==this.session||e.sim||(e.host?(e.status="Online unavailable. Only tabs in this browser can join.",!e.channel&&!e.links.size?this.open("Could not open a room. Try a different browser or network."):this.display(e)):e.connected||this.open("Room unreachable. Check the code and internet connection, then retry.",e.code))};try{let i=e.peer=new v1(e.host?e.key:void 0,{debug:0,secure:!0});i.on("error",r=>{if(e===this.session){if(e.host&&r.type==="unavailable-id"&&!e.sim)return this.open("That code is taken. Please create a new room.");(!e.host||!i.open)&&t()}}),i.on("disconnected",t),i.on("connection",r=>{if(e!==this.session||!e.host||e.links.size>=20){r.close();return}this.link(e,r.connectionId,r)}),i.on("open",()=>{if(e===this.session){if(e.host)e.status="Online room \u2022 Share the code with friends.",this.display(e);else if(!e.connected)try{let r=i.connect(e.key,{serialization:"json",reliable:!0});r?this.link(e,"host",r):t()}catch{t()}}})}catch{t()}}link(e,t,i){let r={id:t,conn:i,last:performance.now(),send:o=>{if(i){if(!i.open||o.type==="frame"&&i.dataChannel?.bufferedAmount>24e3)return;try{i.send(o)}catch{}}else e.channel.postMessage({from:e.id,to:t,body:o})}};e.links.set(t,r);let s=()=>{e.host||r.send({type:"hello",driver:e.me})};i?(i.on("open",s),i.on("data",o=>this.receive(e,r,o)),i.on("close",()=>this.drop(e,r)),i.on("error",()=>this.drop(e,r))):s()}receive(e,t,i){if(!(!i||e!==this.session||e.links.get(t.id)!==t)){if(t.last=performance.now(),i.type==="bye")return this.drop(e,t,Fb[i.reason]);if(e.host){if(i.type==="hello"&&!t.driver){if(e.sim||e.drivers.length>=10){t.send({type:"bye",reason:e.sim?"racing":"full"}),this.drop(e,t);return}t.driver=jd(i.driver),this.roster(e)}else if(e.sim&&t.driver&&i.type==="keys"&&Number.isInteger(i.mask)){e.keys[t.index]=i.mask&1023;let r=i.analog;e.pedals[t.index]=r&&[r.steer,r.gas,r.brake].every(Number.isFinite)?{steer:Pe(r.steer,-1,1),gas:Pe(r.gas,0,1),brake:Pe(r.brake,0,1)}:null,t.inputAt=t.last}}else if(i.type==="room"&&(!e.sim||i.go&&i.rematch)&&Array.isArray(i.drivers)&&i.drivers.length<=10&&Number.isInteger(i.index)&&i.index>0&&i.index<i.drivers.length){if(i.royale===!0&&(!Number.isInteger(i.seed)||i.seed<0||i.seed>4294967295))return;e.royale=i.royale===!0,e.series=xu(i.series),e.seed=i.seed>>>0,e.connected=!0,e.drivers=i.drivers.map(jd),e.index=i.index,e.status=t.conn?"Connected online":"Connected in this browser",i.go?this.begin(e):this.display(e)}else if(!e.host&&e.sim&&i.type==="frame"&&!!i.royale===e.royale&&Ub(i)&&i.data.length===e.sim.list.length){let r=e.frames.at(-1);(!r||i.t>r.t)&&(e.frames.push(i),e.frames.length>12&&e.frames.shift())}}}roster(e,t=!1){let i=[...e.links.values()].filter(r=>r.driver);e.drivers=[e.me,...i.map(r=>r.driver)],i.forEach((r,s)=>{r.index=s+1,r.send({type:"room",series:e.series,drivers:e.drivers,index:r.index,go:t,rematch:t&&!!e.sim,royale:e.royale,seed:e.seed})}),t||this.display(e)}display(e){if(e.sim||e!==this.session||!gt("drivers"))return;if(gt("netStatus").textContent=e.status,e.host)for(let i of["roomRace","roomRoyale"]){let r=e.royale===(i==="roomRoyale"),s=gt(i);s.setAttribute("aria-pressed",String(r)),s.style.borderColor=r?"#ff8c42":"",s.style.color=r?"#ffae68":"",s.style.background=r?"#4d2b1c":""}else gt("roomMode").textContent=e.connected?e.royale?"Battle royale":"Standard race":"";let t=10-e.drivers.length;gt("modeHelp").textContent=!e.host&&!e.connected?"":e.royale?"One life. Last place is eliminated each time the leader clears a kilometre. "+(t?t+" AI rival"+(t===1?"":"s")+" fill"+(t===1?"s":"")+" the grid.":"All ten seats are filled."):"Three lives. Race your friends to the 12 km finish.",gt("drivers").innerHTML=`<h4>${$s[e.series]} \u2022 ${e.drivers.length} / 10</h4>`+e.drivers.map((i,r)=>`<div class="line"><span>${i.name} <small>${r===e.index?"YOU":r===0?"HOST":""}</small></span><span style="color:color-mix(in srgb,#${ar[e.series][i.model].color.toString(16).padStart(6,"0")} 57%,white)">${ar[e.series][i.model].name}</span></div>`).join(""),gt("netHelp").textContent=e.host?Nb:"Waiting for the host to start the race.",e.host&&(gt("launchRoom").disabled=e.drivers.length<2,gt("launchRoom").style.opacity=e.drivers.length<2?.62:1,gt("launchRoom").textContent=e.drivers.length<2?"Waiting for drivers":e.royale?"Start battle royale":"Start race")}canReplay(){let e=this.session;return!!(e?.host&&e.sim&&[...e.links.values()].some(t=>t.driver)&&e.sim.list.every(t=>t.bot||t.done||t.out))}replay(){if(!this.canReplay())return;let e=this.session;e.seed=crypto.getRandomValues(new Uint32Array(1))[0],this.roster(e,!0),this.begin(e)}begin(e){e.acc=e.sendIn=0,e.lastMask=-1,e.frames=[],e.keys.fill(0),e.pedals=[],e.royale?e.sim=wc(e.drivers[0].model,e.drivers,e.seed):e.sim=Qs(e.drivers),e.sim.series=e.series,e.lastTick=performance.now(),e.host||e.frames.push(y1(e.sim)),this.launch(e.sim,e.index)}heartbeat(e){if(e!==this.session)return;let t=performance.now();if(!e.host&&!e.connected&&t-e.created>13e3)return this.open("The host did not answer. Check the room code or try a different network.",e.code);e.host&&!e.sim&&e.status.startsWith("Connecting")&&t-e.created>9e3&&(e.status="Still trying to connect online. Other tabs can join here.",this.display(e));for(let i of e.links.values()){if(t-i.last>14e3||e.host&&!i.driver&&t-i.last>6e3){this.drop(e,i);continue}e.host&&i.driver&&t-i.inputAt>1e3&&(e.keys[i.index]=0,e.pedals[i.index]=null),(e.host?i.driver:e.connected)&&i.send({type:"ping"})}if(e.host&&e.sim&&t-e.lastTick>270){let i=Math.min((t-e.lastTick)/1e3,1);e.lastTick=t,this.advance(e,0,i)}}tick(e,t,i,r=null){let s=this.session;if(!s||s.sim!==e)return;if(s.lastTick=performance.now(),s.host){this.advance(s,t,i,r);return}(t!==s.lastMask||s.lastTick-s.sent>(r||s.hadAnalog?32:160))&&(s.hadAnalog=!!r,s.links.get("host")?.send({type:"keys",mask:t,analog:r}),s.lastMask=t,s.sent=s.lastTick);let o=s.frames,a=o.at(-1),c=a.t-e.t;for(e.t=Pe(e.t+i*Pe(1+(c-.067)*3,.84,1.2),o[0].t,a.t);o.length>2&&o[1].t<=e.t;)o.shift();let l=o[0],h=o[1]||l,u=h===l?1:Pe((e.t-l.t)/(h.t-l.t),0,1),f=u<.5?l:h;if(e.royale){e.nextCut=f.nextCut;let d=f.lastCut;e.lastCut=d?{i:d[0],name:e.list[d[0]].name,s:d[1],t:d[2]}:null}e.list.forEach((d,x)=>{let v=l.data[x],g=h.data[x],p=f.data[x][Db]||f.data[x][Lb];Qd(e).forEach((M,S)=>{let m=S<10&&!p?v[S]+(g[S]-v[S])*u:f.data[x][S];d[M]=M==="bot"||M==="cut"?!!m:m*.001})}),e.royale&&e.list[0].field&&(e.list[0].field.alive=e.list.reduce((d,x)=>d+ +!x.out,0))}advance(e,t,i,r=null){for(e.pedals[0]=r,e.keys[0]=t,e.acc+=Math.min(i,1);e.acc>=1/120;)Ec(e.sim,e.keys,1/120,e.pedals),e.acc-=1/120;if(e.sendIn-=i,e.sendIn<=0){e.sendIn=Math.max(0,e.sendIn+.04);let s=y1(e.sim);for(let o of e.links.values())o.driver&&o.send(s)}}drop(e,t,i){e!==this.session||e.links.get(t.id)!==t||(e.links.delete(t.id),t.conn&&setTimeout(()=>t.conn.close(),160),e.host?t.driver&&(e.sim?(e.sim.list[t.index].bot=!0,this.notice(t.driver.name+" left. Autopilot engaged.")):this.roster(e)):e.sim?!e.sim.list[e.index].done&&!e.sim.list[e.index].out?this.quit(i||"Connection to host lost."):this.close():this.open(i||"Could not reach the host. Check the code and try again.",e.code))}close(){let e=this.session;if(e){this.session=null,clearInterval(e.timer),clearTimeout(e.dial);for(let t of e.links.values())t.send({type:"bye",reason:"left"});e.channel?.close(),e.peer&&setTimeout(()=>e.peer.destroy(),160)}}};var Ie=n=>document.getElementById(n),Qe=(n,e)=>Ie(n).onclick=e,kb={crown:'<path d="M3 6l5 5 4-8 4 8 5-5-2 11H5zM6 21h12"/>',pad:'<path d="M8 6h8q4 0 5 5l1 6c0 3-3 4-5 1l-2-3H9l-2 3c-2 3-5 2-5-1l1-6q1-5 5-5Z"/><path d="M6 10h4M8 8v4m7-1h.1m2.9-2h.1"/>',screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8m-4-3v3M6 9V8h2m8 6h2v-2"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',sand:'<path d="m1 18 8-12 5 7 3-4 6 9H1zm5-7 3 1 2-2"/>',music:'<path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="6" cy="17.5" rx="3.2" ry="2.7"/><ellipse cx="18" cy="14.5" rx="3.2" ry="2.7"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2c0-6 14-6 14 0v2M16 5c4 0 4 6 0 6m2 3c3 0 4 2 4 5"/>',flag:'<path d="M4 22V3c6-4 11 4 17 0v12c-6 4-11-4-17 0"/><path stroke="none" fill="currentColor" d="M4 3h5v4H4zm5 4h4v4H9zm4-3h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4zm-9-1h5v4H4z"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>'},ip=n=>'<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+kb[n]+"</svg>";document.querySelectorAll("[data-i]").forEach(n=>n.innerHTML=ip(n.dataset.i));async function Ob(){let n=Ie("title").getContext("2d");await document.fonts.load("400 400px Title"),n.clearRect(0,0,850,850);for(let i=0;i<2;i++){n.save(),n.font="400 425px Title, Impact, sans-serif";let r=i?"RIOT":"DUST",s=n.measureText(r),o=s.width,a=365/(s.actualBoundingBoxAscent||365);n.translate(i?17:53,i?785:396),n.transform((i?694:733)/o,0,-.145*a,a,0,0),n.fillStyle=i?"#ff6219":"#fff1cf",n.fillText(r,0,0),n.restore()}n.globalCompositeOperation="destination-out";let e=11,t=()=>(e=e*16807%2147483647)/2147483647;for(let i=0;i<21e3;i++){let r=t()*850,s=t()*850,o=t()**6*3+.18;n.fillStyle="rgba(0,0,0,"+(.25+t()*.75)+")",n.fillRect(r,s,o*(t()*2+1),o),i%270===0&&(n.beginPath(),n.moveTo(r,s),n.lineTo(r-t()*95,s+t()*8),n.lineTo(r+20,s+t()*3),n.fill())}n.globalCompositeOperation="source-over"}Ob();var Zt=0,ri=new zh,hn=!1,wn=null,Be=null,Ui=0,Mr=0,pc=0,ir=!1,Gs=!1,pi=0,$t=!1,ii=!1,hu=0,rp=null,b1,un=Ie("pop"),en=new Audio,lu=["chase-a.mp3","chase-b.mp3"],jo=["Chase Riffs  /  A","Chase Riffs  /  B"],tn=0,ep=.49,nr=!1,mn=n=>{clearTimeout(b1),Ie("toast").textContent=n,Ie("toast").hidden=!1,b1=setTimeout(()=>Ie("toast").hidden=!0,2500)};function Qr(){!hn&&tn>=0&&en.play().catch(n=>{n.name!=="AbortError"&&mn("Audio paused. Open Soundtrack to play.")})}function Sr(n){en.pause(),tn=n,n>=0&&(en.src=lu[n],en.currentTime=0),Ie("music").title=n<0?"Music off":jo[n]}en.volume=ep;en.preload="metadata";Sr(0);en.onended=()=>{tn<0||(Sr(tn===2?2:1-tn),!ii&&(!ir||Ie("preview"))&&Qr(),Bs())};en.onerror=()=>{tn===2?(Sr(0),Bs(),mn("Cannot play this file. Try an MP3 or WAV.")):mn("Track unavailable. Press B to switch.")};function Qo(){Ie("sound").innerHTML="<i>"+ip(hn?"mute":"volume")+"</i>",Ie("sound").title=hn?"Unmute":"Mute",en.muted=hn,ri.setMuted(hn),!hn&&Be&&!ir&&Qr()}Qo();Qe("sound",()=>{hn=!hn,Qo()});var M1=ar.map((n,e)=>n.map((t,i)=>yp(vu(e,i),Zs[e][i]))),gn=1;try{let n=localStorage.getItem("dr-class");n!==null&&/^[0-3]$/.test(n)&&(gn=Number(n))}catch{}var En=ar[gn],ea=M1[gn],Hs=n=>vu(gn,n),tp=n=>n%1e3?(n/1e3).toFixed(2):String(n/1e3);function xc(){let n=ea[Zt],e=Math.min(100,n.meters/120);Tr(`<h3><em></em>Suspension</h3><div class="line">${En[Zt].name}<span>${tp(n.meters)} km raced</span></div>
 <div class="travel"><b><i style="width:${e}%"></i></b></div>
 <div class="finish"><h4>Shock color</h4><span id="coat" aria-live="polite">${oa[n.paint]}</span></div>
 <div class="swatches" role="group" aria-label="Shock color">${oa.map((t,i)=>`<button id="coat${i}" aria-label="${t}" title="${t}" style="--paint:#${mi[i].toString(16).padStart(6,"0")}" aria-pressed="${i===n.paint}"></button>`).join("")}</div>
 ${Cn.map((t,i)=>`<div class="shock"><div><h4>${t.name}</h4><small>${i?t.absorb*100+"% less landing damage \xB7 "+t.loss*100+"% less deep sand drag":"Standard travel and damping"}</small></div>
 <button id="try${i}" title="Preview in Sand Test">Test</button>
 <button id="fit${i}" aria-pressed="${i===n.fitted}" ${i>n.unlocked?"disabled":""}>${i>n.unlocked?"At "+tp(t.meters)+" km":i===n.fitted?"Fitted":"Fit"}</button></div>`).join("")}
 <p>Test any kit. Finish a race or get knocked out to unlock and fit upgrades. Online play uses stock shocks and keeps your color on this device.</p>
 <button class="big primary" id="doneKit">Garage</button>`),oa.forEach((t,i)=>Qe("coat"+i,()=>{n.finish(i),Ie("coat").textContent=t,oa.forEach((r,s)=>Ie("coat"+s).setAttribute("aria-pressed",String(s===i)))})),Cn.forEach((t,i)=>{Qe("try"+i,()=>{Ws(!0,i),Be.trial=!0}),Qe("fit"+i,()=>{n.fit(i)&&(rr(Zt),xc())})}),Qe("doneKit",qs)}Qe("tune",xc);var T1="dr-royale-v1",w1;try{w1=JSON.parse(localStorage.getItem(T1))}catch{}var sp=ar.flat().map((n,e)=>{let t=w1?.[e];return{wins:Number.isSafeInteger(t?.wins)&&t.wins>0?t.wins:0,best:Number.isInteger(t?.best)&&t.best>=1&&t.best<=10?t.best:11}}),Kr=sp.slice(Hs(0),Hs(0)+5);function Bb(n,e,t){let i=Kr[n];i.best=Math.min(i.best,e),t&&i.wins++;try{localStorage.setItem(T1,JSON.stringify(sp))}catch{}rr(n)}function rr(n){Zt=(n+5)%5,document.querySelectorAll(".pick").forEach((t,i)=>{t.classList.toggle("active",i===Zt),t.setAttribute("aria-pressed",i===Zt),t.querySelector(".trophy").hidden=!Kr[i].wins});let e=En[Zt];Ie("tune").innerHTML="Suspension<strong> \xB7 "+Cn[ea[Zt].fitted].name+"</strong>",Ie("stats").innerHTML=["Speed","Grip","Armor"].map((t,i)=>'<div class="measure">'+t+'<div class="bars">'+Array.from({length:7},(r,s)=>'<b class="'+(s<[Math.round((e.top-46)*.37),Math.round(e.grip*.87),Math.round(e.mass*4.4)][i]?"on":"")+'"></b>').join("")+"</div></div>").join("")}var op=[.86,25.75,50.4,75.3,99.35];En.forEach((n,e)=>{let t=document.createElement("button");t.className="pick",t.title=n.role+" \u2022 "+Math.round(n.top*2.23694)+" MPH",t.style.setProperty("--pos",op[e]+"%"),t.innerHTML='<i class="pic"></i><i class="trophy" hidden title="Solo Battle Royale winner">'+ip("crown")+"</i><span>"+n.name+"</span>",t.onclick=()=>e===Zt?mc(e):rr(e),Ie("cars").append(t)});function vc(n,e=!0){if(gn=n,En=ar[gn],ea=M1[gn],Kr=sp.slice(Hs(0),Hs(0)+5),e)try{localStorage.setItem("dr-class",String(n))}catch{}document.body.setAttribute("data-series",n),$s.forEach((t,i)=>Ie("class"+i).setAttribute("aria-pressed",String(i===n))),document.querySelectorAll(".pick").forEach((t,i)=>{t.querySelector("span").textContent=En[i].name,t.title=En[i].role+" \u2022 "+Math.round(En[i].top*2.23694)+" MPH",t.style.setProperty("--pos",n?i*25+"%":op[i]+"%")}),rr(Zt)}$s.forEach((n,e)=>Qe("class"+e,()=>vc(e)));vc(gn,!1);var qs=()=>{let n=rp;ra(),n?.()};function ra(){rp=null,un.open&&un.close(),Ie("content").replaceChildren()}function Tr(n,e){Ie("content").innerHTML=n,rp=e,Mr=0,un.open||un.showModal()}Ie("close").onclick=n=>{n.preventDefault(),qs()};un.oncancel=n=>{n.preventDefault(),je.pending?je.pending=null:qs()};un.onclick=n=>{if(n.target===un){let e=un.getBoundingClientRect();(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&qs()}};function mc(n){n=(n+5)%5;let e=En[n],t=wu(Hs(n));Tr("<h3><em></em>"+e.name+'</h3><div id="detail"><i class="pic" style="--pos:'+(gn?25*n:op[n])+'%"></i></div><h4>'+xp[gn][n]+'</h4><div class="line">'+e.role+"<span>"+Math.round(e.top*2.23694)+" MPH</span></div>"+(Kr[n].best<=10?'<div class="line">Solo royale \xB7 Best #'+Kr[n].best+"<span>"+Kr[n].wins+" wins</span></div>":"")+(t?'<div class="line">Solo best \xB7 12 km<span>'+qr(t)+"</span></div>":"")+'<div class="browse"><button id="prev" aria-label="Previous buggy">\u2039</button><button id="take" class="primary">Select '+e.name+'</button><button id="next" aria-label="Next buggy">\u203A</button></div><button class="big" id="look">View in 3D</button>'),Qe("look",()=>{rr(n),Ws(!0),wn.quality?ap(!0):mn("3D inspection needs WebGL 2 \xB7 Showing Sand Test")}),Qe("prev",()=>mc(n-1)),Qe("next",()=>mc(n+1)),Qe("take",()=>{rr(n),ra()})}Qe("inspect",()=>mc(Zt));var je=new Sc,tr=!1,Ko=!1;try{tr=localStorage.getItem("dr-4k")==="on"}catch{}function zb(){Tr(`<h3><em></em>Graphics</h3><p>Choose a render target for your next run. The display and GPU determine detail and frame rate.</p>
 <button class="big" id="auto" aria-pressed="${!tr}">Auto \xB7 Adaptive</button>
 <button class="big" id="ultra" aria-pressed="${tr}">Ultra \xB7 4K</button>
 <p>Auto adjusts resolution as you drive. Both modes use the high-detail player buggy in 3D. Ultra targets up to 3840 \xD7 2160 with sharper shadows. Use full screen on a 4K display for native detail. If driving feels slow, switch back to Auto.</p>`);for(let n of["auto","ultra"])Qe(n,()=>{tr=n==="ultra";try{localStorage.setItem("dr-4k",tr?"on":"off")}catch{}Ie("graphics").setAttribute("aria-pressed",tr),qs()})}Ie("graphics").setAttribute("aria-pressed",tr);Qe("graphics",zb);var jr=n=>Math.round(n*100)+"%";function E1(){let n=Ie("padStatus");if(!n)return;let e=je.g?je.g.id+(je.g.mapping==="standard"?"  \u2022  Standard":"  \u2022  Check mappings"):je.unsupported?"Gamepad access unavailable. Open the HTTPS game in a desktop browser.":"Press a controller button with this window active.";n.textContent!==e&&(n.textContent=e),n.classList.toggle("live",!!je.g);let t=je.state;for(let i of["gas","brake","steer"]){let r=t[i]||0;Ie("meter-"+i).style.width=jr(Math.abs(r)*(i==="steer"?.5:1)),i==="steer"&&(Ie("meter-steer").style.left=jr(.5+Math.min(0,r)*.5)),Ie("read-"+i).textContent=jr(r)}for(let[i]of Er){let r=Ie("map-"+i),s=je.pending?.key===i;r.disabled=!je.g,r.classList.toggle("lit",(t[i]||0)>.12);let o=s?"Move input\u2026":je.name(i);r.textContent!==o&&(r.textContent=o)}Ie("mapHint").textContent=je.pending?"Press the new button or move the stick or trigger fully. Esc cancels.":"Click a mapping to change it. Face buttons use physical positions. Choose Test inputs to try every button without leaving this screen."}function Vs(n,e="controls"){Ko=!1;let t=`<div class="padRow"><div id="padStatus"></div><button id="tester">Test inputs</button></div>
 <div id="readings">${[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([r,s])=>"<div>"+s+' <b id="read-'+r+'"></b><div class="gauge"><i id="meter-'+r+'"></i></div></div>').join("")}</div>
 <p id="mapHint"></p><div class="grid-map">${Er.map(([r,s,o])=>"<div><span>"+s+"</span><kbd>"+o+'</kbd><button id="map-'+r+'"></button></div>').join("")}</div>
 <div class="tune"><label>Dead zone <b id="dz">${jr(je.dead)}</b><input type="range" id="dead" min="0" max=".35" step=".01" value="${je.dead}"></label>
 <label>Steering <b id="sg">${jr(je.gain)}</b><input type="range" id="gain" min=".5" max="1.6" step=".05" value="${je.gain}"></label><button id="defaultPad">Reset pad</button></div>
 <p>8BitDo Pro 2 \xB7 With Bluetooth connected, click in the game and press a button. If undetected, use X mode on Windows or D mode on macOS 13.2+ and pair again. In the garage press Select for the controller check. Use the D-pad to pick a buggy. Tap the left and right bumpers or Q and E in the garage to switch classes. Start or D-pad down enters Battle Royale. The bottom button starts a duel. D-pad up opens suspension upgrades. The top button inspects and the left button opens Sand Test. In menus, the bottom button selects and the right button goes back. A click or keypress may be needed for browser audio.</p><p>Cycle chase, wide and close cameras with C or the top face button in a race. Press P in a solo race or Sand Test to freeze the action in 3D. Drag to rotate, scroll to zoom and save a photo up to 4K. Press P again to resume.</p>`,i=`<h4>Vehicle classes</h4><p>In the garage, switch classes with Q and E or the controller bumpers. Dune Beetles have extra grip. Apex trades grip for speed. Raid mixes expedition coupes and electric prototypes. Each vehicle has its own suspension, paint and records. Room hosts set the class for everyone.</p>
 <h4>Duel \xB7 Three lives \xB7 12 km</h4><p>Cross first or be the last driver running. A wreck costs one life. With lives left, your crew repairs you in 2.25 seconds. At zero you\u2019re out.</p>
 <h4>Battle Royale \xB7 V in the garage</h4><p>One life. Ten drivers. Last place drops out each time the leader crosses another kilometre. Wrecks count too. Stay alive and keep someone behind you. Win solo with all five buggies to collect their crowns.</p>
 <h4>Nitrous</h4><p>Hold Shift or the bottom face button while accelerating. A clean jump on the racing line restores up to 12% of your tank. Blue crates refill it and trigger four seconds of boost.</p>
 <h4>Suspension \xB7 U in the garage</h4><p>Pick a shock color for each buggy. Start on stock shocks. Unlock Sport after 3 km and Long travel after 12 km. Your distance counts when you finish or get eliminated.</p>
 <h4>Beat your best</h4><p>Each buggy has its own solo records on this device. At each kilometre, see how far ahead of or behind your best time you are. Only a full 12 km finish counts for your stage record.</p>
 <h4>Pick a line</h4><p>Follow the yellow chevrons to launch off crests. Approach straight and fast to clear debris. Dodge tires, engines and drums when you can\u2019t clear them. Cut through the dunes to dodge a wreck or shorten a bend. Deep sand costs speed. Follow the off-track arrow to rejoin anywhere. Press R or your Recover button only if you want a tow back onto the trail.</p>
 <h4>Supply crates</h4><p>Drive through a crate to use it immediately. Each driver gets a separate chance to collect each supply.</p>
 ${[["#37eaff","Nitro","Full tank + 4 s auto boost"],["#73fb9f","Repair","Restore up to 50 armor"],["#69aaff","Shield","Block damage for 8 s"],["#ff8337","Fury","Faster pulses and rams for 8 s"]].map(([r,s,o])=>'<div class="line"><strong style="color:'+r+'">'+s+"</strong><span>"+o+"</span></div>").join("")}
 <h4>Combat</h4><p>Line up behind a rival to fire a pulse. Pull alongside to ram. Keep an eye on the weapon cooldowns and the armor meter. Try Sand Test to practice camera controls during an automatic jump.</p>`;if(Tr('<div id="guide"><h3><em></em>How to play</h3><div class="tabs"><button id="driveTab" aria-pressed="'+(e==="controls")+'">Controls</button><button id="surviveTab" aria-pressed="'+(e==="race")+'">Survival rules</button></div>'+(e==="controls"?t:i)+"</div>",()=>{je.pending=null,n?.()}),un.scrollTop=0,Qe("driveTab",()=>Vs(n)),Qe("surviveTab",()=>{je.pending=null,Vs(n,"race")}),e==="controls"){for(let[r]of Er)Qe("map-"+r,()=>je.bind(r));for(let[r,s]of[["dead","dz"],["gain","sg"]])Ie(r).oninput=o=>{je[r]=Number(o.target.value),Ie(s).textContent=jr(je[r]),je.g&&je.save()};Qe("tester",()=>{Ko=!Ko,je.pending=null,Ie("tester").textContent=Ko?"End test":"Test inputs",Ie("tester").setAttribute("aria-pressed",Ko)}),Qe("defaultPad",()=>{je.defaults(),Vs(n)}),E1()}}Qe("controls",()=>Vs());function Bs(){if(Ie("preview")){for(let[n,e]of["a","b","custom"].entries()){let t=Ie(e);t.hidden=!jo[n],t.textContent=(tn===n?"\u25B6  ":"")+(jo[n]||"")+["     \xB7   2:36","     \xB7   2:18",""][n],t.setAttribute("aria-pressed",tn===n)}Ie("muteAll").textContent=hn?"Unmute game":"Mute game",Ie("off").setAttribute("aria-pressed",tn<0),Ie("preview").textContent=en.paused?"Play":"Pause"}}function A1(n){Tr('<h3><em></em>Soundtrack</h3><p>Pick a take to listen. Both play in rotation during a race. Press B to switch.</p><button class="big" id="a"></button><button class="big" id="b"></button><button class="big" id="custom" hidden></button><input type="file" id="file" accept="audio/*" hidden><div class="line mix"><button id="preview">Play</button><button id="off">Music off</button><button id="load">Load audio</button></div><p>Optional local audio loops on this device for the session.</p><label>Music level<input type="range" min="0" max="1" step=".01" id="level" value="'+ep+'"></label><button class="big" id="muteAll"></button>',()=>{$t||en.pause(),n?.()});function e(t){hn=!1,t!==tn&&Sr(t),Qo(),Qr(),Bs()}Qe("a",()=>e(0)),Qe("b",()=>e(1)),Qe("custom",()=>e(2)),Qe("load",()=>Ie("file").click()),Ie("file").onchange=()=>{let t=Ie("file").files[0];t&&(lu[2]&&URL.revokeObjectURL(lu[2]),lu[2]=URL.createObjectURL(t),jo[2]=t.name.slice(0,24),Sr(2),e(2))},Qe("preview",()=>{en.paused?e(tn<0?0:tn):en.pause(),Bs()}),Qe("off",()=>{Sr(-1),Bs()}),Ie("level").oninput=t=>en.volume=ep=Number(t.target.value),Qe("muteAll",()=>{hn=!hn,Qo(),Bs()}),Bs()}Qe("music",()=>A1());Qe("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{mn("Use your browser\u2019s full-screen shortcut.")}});var sr=new au({show:n=>Tr(n,()=>sr.close()),launch:(n,e)=>cp(n,e,!0),quit:n=>{na(),n&&mn(n)},model:()=>Zt,series:()=>gn,notice:mn});Qe("friends",()=>{ri.resume(),ri.stop(),sr.open()});var _t=null,zs=null;function ap(n=!1){if(!($t||!Be||ii||_t)){if(!wn.quality){mn("Photo mode requires WebGL 2");return}ra(),ir=!0,ri.stop(),en.pause(),Mr=0,n&&Object.assign(Be.list[0],{s:83,y:Ce(0,83),v:0}),_t={angle:n?2.26:1.02,elev:n?.086:.18,dist:7.55*Pe(1.45*innerHeight/innerWidth,1,2.1),studio:n},Ie("viewport").classList.add("orbit"),Ie("hud").hidden=Ie("pause").hidden=!0,Ie("subject").textContent=En[Be.list[Ui].model].name,Ie("exitPhoto").textContent=n?"Garage":"Resume",Ie("photo").hidden=!1}}function du(){if(!_t)return;let n=_t.studio;zs=_t=null,Ie("viewport").classList.remove("orbit"),Ie("photo").hidden=!0,Ie("hud").hidden=Ie("pause").hidden=nr,n?na():fu()}Qe("exitPhoto",du);var ta=Ie("viewport");ta.addEventListener("pointerdown",n=>{_t&&(zs=[n.clientX,n.clientY],ta.setPointerCapture(n.pointerId))});ta.addEventListener("lostpointercapture",()=>zs=null);ta.addEventListener("pointermove",n=>{!_t||!zs||(_t.angle-=(n.clientX-zs[0])*.008,_t.elev=Pe(_t.elev+(n.clientY-zs[1])*.006,-.54,1.4),zs=[n.clientX,n.clientY])});ta.addEventListener("wheel",n=>{_t&&(n.preventDefault(),_t.dist=Pe(_t.dist*Math.exp(n.deltaY*(n.deltaMode?.05:.001)),3.35,20))},{passive:!1});Qe("shot",()=>{if(!_t)return;let n="Dust-Riot-"+En[Be.list[Ui].model].name;wn.draw(Be,Be.list[Ui],0,pi,{..._t,capture:!0});let e=ta.querySelector("canvas"),t=e.width+" \xD7 "+e.height;e.toBlob(i=>{if(!i){mn("Image unavailable");return}let r=document.createElement("a");r.href=URL.createObjectURL(i),r.download=n+".jpg",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4),mn("Photo \xB7 "+t)},"image/jpeg",.97)});function na(){ra(),Be=null,ri.stop(),en.pause(),Mr=0,$t=!1,sr.close(),Ie("play").hidden=!0,Ie("garage").hidden=!1}function cp(n,e=0,t=!1,i=null){ra(),document.activeElement?.blur(),Be=n,Ui=e,$t=t,Mr=0,ir=ii=Gs=!1,pi=n.test?2:0,pc=0,t&&vc(n.series??0,!1),Be.series=gn;let r=Be.list[Ui];if(r.suspension=t?0:i??ea[r.model].fitted,r.shockColor=mi[ea[r.model].paint],Be.startAt=r.s,nr=Ie("hud").hidden=Ie("pause").hidden=!1,Ie("garage").hidden=!0,Ie("play").hidden=!1,!wn){try{wn=K0(Ie("viewport"))}catch{}wn||(wn=n1(Ie("viewport")))}!t&&!Be.test&&!Be.royale&&(Be.splits=Ep(Hs(Be.list[Ui].model))),wn.reset(Be,Ui,tr),tr&&!wn.quality&&mn("4K unavailable \xB7 Basic graphics active"),ri.resume(),en.currentTime=0,Qr(),hu=performance.now()}function Ws(n=!1,e=null){cp(Qs([{name:"You",model:Zt}],n),0,!1,e)}function ia(){cp(wc(Zt))}function uu(){(tn===0||tn===1)&&Sr(1-tn),Be.royale?ia():Ws()}Qe("royale",ia);Qe("go",()=>Ws());Qe("test",()=>Ws(!0));function fu(){ra(),ir=!1,Mr=0,hu=performance.now(),ri.resume(),Qr()}function Xs(){if(!(!Be||ii)){if(_t){du();return}if(Be.test){let n=Be.trial;na(),n&&xc();return}ir=!$t,ir&&(ri.stop(),en.pause()),Tr("<h3><em></em>"+($t?"Race menu":"Paused")+"</h3>"+($t?"<p>The race continues while this menu is open.</p>":"")+'<button class="big primary" id="resume">Resume</button><button class="big" id="mix">Soundtrack</button><button class="big" id="help">Controls</button>'+($t||!wn.quality?"":'<button class="big" id="freeze">Photo mode \xB7 P</button>')+($t?"":'<button class="big" id="restart">Restart race</button>')+'<button class="big" id="quit">Leave race</button>',fu),Ie("freeze")&&Qe("freeze",()=>ap()),Qe("resume",fu),Qe("mix",()=>A1(Xs)),Qe("help",()=>Vs(Xs)),Qe("quit",na),$t||Qe("restart",uu)}}Qe("pause",Xs);function Vb(n){ii=!0,ri.stop(),en.pause();let e="dust-riot-survival-time"+(gn?"-"+gn:""),t=!Be.royale&&n.done&&n.s>=12e3,i=Be.splits,r=i?.latest,s="";if(i&&r){let d=wu(Hs(n.model)),x=r.delta,v=x===null?"First time":Math.abs(x)<.005?"Matched best":Math.abs(x).toFixed(2)+" s "+(x<0?"faster":"behind");s='<div class="line">'+r.km+" km \xB7 "+En[n.model].name+"<span>"+v+"</span></div>",d&&(s+='<div class="line">Solo best \xB7 '+En[n.model].name+"<span>"+qr(d)+"</span></div>"),i.improved&&(s+='<div class="line">Checkpoints improved<span>'+i.improved+" / 12</span></div>")}let o;if(t)try{o=Math.min(n.done,Number(localStorage.getItem(e))||1/0),localStorage.setItem(e,o)}catch{}let a=ca(Be.list).indexOf(n)+1;if(Be.royale&&!$t){let d=!!n.done&&!n.out&&a===1;Bb(n.model,a,d);let x=Kr.filter(g=>g.wins>0).length,v=d?x===5?"All five crowns secured":"Take a new buggy to victory":n.cut?"Stay out of last place at the next cut":"Keep your armor up and look for green crates";s='<div class="line">Best finish \xB7 '+En[n.model].name+"<span>#"+Kr[n.model].best+'</span></div><div class="line">Solo crowns<span>'+x+" / 5</span></div><p>"+v+"</p>"}let c=ea[n.model],l=c.record(n.s-Be.startAt);rr(n.model);let h=Cn[c.unlocked+1],u=l?Cn[c.fitted].name+" fitted":h?tp(Math.ceil((h.meters-c.meters)/10)*10)+" km to "+h.name:"All kits unlocked";s+='<div class="line">Suspension<span style="color:#72e6ec">'+u+"</span></div>";let f=Be.royale?n.out?n.cut?"Missed the cut":"Wrecked":"Royale winner":n.out?"Eliminated":t?a===1?"Victory":"Stage complete":"Last survivor";Tr("<h3><em></em>"+f+"</h3><h4>Place "+a+" / "+Be.list.length+"  \xB7  "+En[n.model].name+'</h4><div class="line">Time <span>'+qr(n.out||n.done)+'</span></div><div class="line">Distance <span>'+(n.s/1e3).toFixed(2)+' km</span></div><div class="line">Lives left <span>'+n.lives+'</span></div><div class="line">Knockouts <span>'+n.kos+"</span></div>"+s+(o?'<div class="line">Overall best <span>'+qr(o)+"</span></div>":"")+($t?"<p>"+(sr.session?.host?"When all players finish, start another round in this room. Leaving closes it.":"Stay for a rematch or leave for the garage.")+'</p><button id="match" hidden class="big primary">Rematch</button><div id="ranks"></div>':'<button id="restart" class="big primary">Race again</button><button id="swap" class="big">Try '+En[(Zt+1)%En.length].name+"</button>")+'<button class="big" id="quit">Garage</button>',na),Qe("quit",na),$t&&Qe("match",()=>sr.replay()),$t||(Qe("restart",uu),Qe("swap",()=>{rr(Zt+1),uu()}),Ie("restart").focus())}var np={KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyF:4,ShiftLeft:8,ShiftRight:8,KeyQ:16,KeyE:32,Space:64,KeyA:128,ArrowLeft:128,KeyD:256,ArrowRight:256,KeyR:512};addEventListener("keydown",n=>{if(je.pending&&n.code==="Escape"){n.preventDefault(),je.pending=null;return}if(un.open&&Ie("detail")&&(n.code==="ArrowLeft"||n.code==="ArrowRight")){n.preventDefault(),Ie(n.code==="ArrowLeft"?"prev":"next").click();return}if(!(un.open||n.ctrlKey||n.altKey||n.metaKey)){if(!Be){n.code==="ArrowLeft"||n.code==="ArrowRight"?(rr(Zt+(n.code==="ArrowLeft"?-1:1)),document.activeElement?.blur()):(n.code==="KeyQ"||n.code==="KeyE")&&!n.repeat?vc((gn+(n.code==="KeyQ"?3:1))%4):n.code==="KeyV"&&!n.repeat?ia():n.code==="KeyU"&&!n.repeat?xc():n.code==="Enter"&&document.activeElement===document.body&&ia();return}if(_t){!n.repeat&&(n.code==="KeyP"||n.code==="Escape")&&du();return}if(n.code==="KeyP"&&!n.repeat){ap();return}np[n.code]&&(n.preventDefault(),Mr|=np[n.code]),!n.repeat&&(n.code==="Escape"&&Xs(),n.code==="KeyC"&&C1(),n.code==="KeyM"&&(hn=!hn,Qo(),mn(hn?"Muted":"Sound on")),n.code==="KeyB"&&(Sr(tn===0?1:0),Qr(),nr||mn(jo[tn])),n.code==="KeyH"&&(nr=!nr,Ie("hud").hidden=Ie("pause").hidden=nr),Be?.test&&n.code==="KeyR"&&lp(),Be?.test&&n.code==="KeyT"&&(Gs=!Gs))}});addEventListener("keyup",n=>Mr&=~(np[n.code]||0));addEventListener("blur",()=>{Mr=0});document.addEventListener("visibilitychange",()=>{!_t&&document.hidden&&Be&&!$t&&!Be.test&&!ii&&!un.open&&Xs()});function C1(){if(Be){if(Be.test){pi=(pi+1)%4;return}pi=pi===0?1:pi===1?4:0,mn(pi===4?"Close chase":pi===1?"Wide chase":"Chase")}}function lp(){let{trial:n,list:e}=Be;Be=Qs([{name:"You",model:Zt}],!0),Be.series=gn,Be.trial=n,Be.list[0].suspension=e[0].suspension,Be.list[0].shockColor=e[0].shockColor,wn.replay?wn.replay():wn.reset(Be,Ui,tr),pc=0}var gc=_p({pad:je,show:Tr,close:qs,play:ia,remap:n=>Vs(n)});Qe("checkPad",gc.open);function R1(){if(Be)return;let n=globalThis.location?.hash||"";n==="#controller"&&gc.open();let e=n.match(/^#room=([a-z0-9]{6})$/i);e&&sr.open("",e[1].toUpperCase())}addEventListener("hashchange",R1);document.body.hasAttribute("data-controller")?gc.open():R1();function Gb(){let n=je.pending;if(je.poll(),(je.connected||je.lost)&&(Ie("controls").classList.toggle("paired",!!je.g),Ie("checkPad").classList.toggle("paired",!!je.g),Ie("checkPad").title=je.g?"Controller check \xB7 "+je.g.id:"Controller check",je.lost&&Be&&!$t&&!ir&&!ii&&!Be.test&&!un.open&&Xs(),un.open||mn(je.g?"Controller ready  \xB7  Start to race":"Controller disconnected  \xB7  Keyboard active"),Ie("dead")&&(Ie("dead").value=je.dead,Ie("gain").value=je.gain,Ie("dz").textContent=jr(je.dead),Ie("sg").textContent=jr(je.gain))),gc.tick()||(E1(),!je.g||n||document.hidden))return;let e=je.edges;if(_t){(e.back||e.menu||e.pause)&&du();return}if(un.open){if(Ie("guide")&&Ko)return;if(e.back){qs();return}if(Ie("detail")){(e.prev||e.next)&&Ie(e.prev?"prev":"next").click(),(e.ok||e.menu)&&Ie("take").click();return}if(e.menu&&ii&&$t&&sr.canReplay()){sr.replay();return}if(e.menu&&ii&&Ie("restart")){uu();return}if(e.menu&&Ie("resume")){fu();return}if(Ie("guide")){(e.tabLeft||e.tabRight)&&Ie(e.tabLeft?"driveTab":"surviveTab").click(),(e.up||e.down)&&(un.scrollTop+=e.up?-128:128);return}let t=Array.from(Ie("content").querySelectorAll("button")).filter(r=>!r.hidden&&!r.disabled),i=t.indexOf(document.activeElement);if(!t.length)return;e.up||e.down||e.next||e.prev?(i=i<0?0:(i+(e.up||e.prev?-1:1)+t.length)%t.length,t[i].focus()):e.ok&&t[Math.max(0,i)].click();return}if(!Be){if(e.reset){gc.open();return}if(e.ramL||e.ramR){vc((gn+(e.ramL?3:1))%4);return}(e.next||e.prev)&&rr(Zt+(e.prev?-1:1)),e.menu||e.down?ia():e.up?xc():e.ok?Ws():e.cam?mc(Zt):e.fire?Ws(!0):e.back&&Vs();return}if(!ii){if(e.pause){Xs();return}e.cam&&C1(),e.reset&&Be.test&&lp(),e.slow&&Be.test&&(Gs=!Gs),e.hud&&(nr=!nr,Ie("hud").hidden=Ie("pause").hidden=nr),e.mute&&(hn=!hn,Qo(),mn(hn?"Muted":"Sound on")),e.song&&(Sr(tn===0?1:0),Qr(),mn(jo[tn]))}}var S1=0;addEventListener("pointerdown",()=>{Be&&!ir&&!ii&&!un.open&&(ri.resume(),Qr())});function P1(n){if(requestAnimationFrame(P1),Gb(),_t){if(!document.hidden){let s=[_t.angle,_t.elev,_t.dist,innerWidth,innerHeight,devicePixelRatio].join();(_t.key!==s||!_t.next||n>_t.next)&&(wn.draw(Be,Be.list[Ui],0,pi,_t),_t.key=s,_t.next=n+300)}return}if(!Be||ir||ii&&!$t)return;let e=Pe((n-hu)*.001,0,.1)*(Gs?.35:1);hu=n;let[t,i]=un.open||document.hidden?[0,null]:je.combine(Mr);if($t)sr.tick(Be,t,e,i);else{for(pc+=e;pc>=1/120;)Ec(Be,[t],1/120,[i]),Be.splits?.update(Be.list[Ui].s,Be.t),pc-=1/120;Be.test&&Be.t>5.8&&lp()}if(!Be)return;if(ii){n-S1>400&&Ie("ranks")&&(S1=n,Ie("match").hidden=!sr.canReplay(),Ie("ranks").innerHTML=ca(Be.list).filter(s=>Be.royale||!s.bot).map((s,o)=>'<div class="line">'+(Be.royale?o+1+" \xB7 ":"")+s.name+"<span>"+(s.out?"OUT":s.done?qr(s.done):(s.s/1e3).toFixed(2)+" km")+"</span></div>").join(""));return}let r=Be.list[Ui];wn.draw(Be,r,e,pi),ri.update(r,Be,e),nr||j0(Ie("hud"),wn,Be,r,Gs,pi,$t,ri.ctx?ri.gear:void 0,je.g?je:null),(r.done||r.out)&&Vb(r)}requestAnimationFrame(P1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
