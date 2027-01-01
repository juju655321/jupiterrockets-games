(()=>{var Sx=Object.create;var wf=Object.defineProperty;var Mx=Object.getOwnPropertyDescriptor;var Tx=Object.getOwnPropertyNames;var wx=Object.getPrototypeOf,Ex=Object.prototype.hasOwnProperty;var Ax=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},xl=(i,e)=>{for(var t in e)wf(i,t,{get:e[t],enumerable:!0})},Cx=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Tx(e))!Ex.call(i,r)&&r!==t&&wf(i,r,{get:()=>e[r],enumerable:!(n=Mx(e,r))||n.enumerable});return i};var F0=(i,e,t)=>(t=i!=null?Sx(wx(i)):{},Cx(e||!i||!i.__esModule?wf(t,"default",{value:i,enumerable:!0}):t,i));var i0=Ax((g5,n0)=>{"use strict";var Ee={};Ee.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};Ee.localCName=Ee.generateIdentifier();Ee.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};Ee.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};Ee.getDescription=function(i){let e=Ee.splitSections(i);return e&&e[0]};Ee.getMediaSections=function(i){let e=Ee.splitSections(i);return e.shift(),e};Ee.matchPrefix=function(i,e){return Ee.splitLines(i).filter(t=>t.indexOf(e)===0)};Ee.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};Ee.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};Ee.parseIceOptions=function(i){return i.substring(14).split(" ")};Ee.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};Ee.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};Ee.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};Ee.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};Ee.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[r,...s]=t[n].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};Ee.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(r=>{i.parameters[r]!==void 0?n.push(r+"="+i.parameters[r]):n.push(r)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};Ee.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};Ee.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};Ee.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};Ee.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};Ee.getMid=function(i){let e=Ee.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};Ee.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};Ee.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:Ee.matchPrefix(i+e,"a=fingerprint:").map(Ee.parseFingerprint)}};Ee.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};Ee.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};Ee.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?Ee.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};Ee.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};Ee.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};Ee.getCryptoParameters=function(i,e){return Ee.matchPrefix(i+e,"a=crypto:").map(Ee.parseCryptoLine)};Ee.getIceParameters=function(i,e){let t=Ee.matchPrefix(i+e,"a=ice-ufrag:")[0],n=Ee.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};Ee.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};Ee.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=Ee.splitLines(i)[0].split(" ");e.profile=n[2];for(let s=3;s<n.length;s++){let o=n[s],a=Ee.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let c=Ee.parseRtpMap(a),l=Ee.matchPrefix(i,"a=fmtp:"+o+" ");switch(c.parameters=l.length?Ee.parseFmtp(l[0]):{},c.rtcpFeedback=Ee.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(Ee.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}Ee.matchPrefix(i,"a=extmap:").forEach(s=>{e.headerExtensions.push(Ee.parseExtmap(s))});let r=Ee.matchPrefix(i,"a=rtcp-fb:* ").map(Ee.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(o=>{s.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||s.rtcpFeedback.push(o)})}),e};Ee.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=Ee.writeRtpMap(r),t+=Ee.writeFmtp(r),t+=Ee.writeRtcpFb(r)});let n=0;return e.codecs.forEach(r=>{r.maxptime>n&&(n=r.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=Ee.writeExtmap(r)}),t};Ee.parseRtpEncodingParameters=function(i){let e=[],t=Ee.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=Ee.matchPrefix(i,"a=ssrc:").map(h=>Ee.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=s.length>0&&s[0].ssrc,a,c=Ee.matchPrefix(i,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),n&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:r?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=Ee.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};Ee.parseRtcpParameters=function(i){let e={},t=Ee.matchPrefix(i,"a=ssrc:").map(s=>Ee.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=Ee.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let r=Ee.matchPrefix(i,"a=rtcp-mux");return e.mux=r.length>0,e};Ee.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};Ee.parseMsid=function(i){let e,t=Ee.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=Ee.matchPrefix(i,"a=ssrc:").map(r=>Ee.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};Ee.parseSctpDescription=function(i){let e=Ee.parseMLine(i),t=Ee.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let r=Ee.matchPrefix(i,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let s=Ee.matchPrefix(i,"a=sctpmap:");if(s.length>0){let o=s[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};Ee.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};Ee.generateSessionId=function(){return Math.random().toString().substr(2,22)};Ee.writeSessionBoilerplate=function(i,e,t){let n,r=e!==void 0?e:2;return i?n=i:n=Ee.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};Ee.getDirection=function(i,e){let t=Ee.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?Ee.getDirection(e):"sendrecv"};Ee.getKind=function(i){return Ee.splitLines(i)[0].split(" ")[0].substring(2)};Ee.isRejected=function(i){return i.split(" ",2)[1]==="0"};Ee.parseMLine=function(i){let t=Ee.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};Ee.parseOLine=function(i){let t=Ee.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};Ee.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=Ee.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof n0=="object"&&(n0.exports=Ee)});var bo=["Originals","Dune Beetles","Apex","Raid"],N0=[["Riveted steel  \xB7  Twin recovery hooks","Slotted guards  \xB7  Cyan plate","Chrome armor  \xB7  Quad lamps","Twin stripes  \xB7  Alloy sliders","Rear spoiler  \xB7  Steel skid plate"],["Mirror chrome  \xB7  Blue coils","Obsidian  \xB7  Red coils","Brushed silver  \xB7  Gold coils","Copper  \xB7  Black trim","Midnight blue  \xB7  Ivory graphics"],["Champagne bronze  \xB7  Gold coils","Black carbon  \xB7  Blue coils","Polished chrome  \xB7  Red coils","Scarlet  \xB7  Gold coils","Pearl white  \xB7  Ultraviolet coils"],["Gunmetal  \xB7  Roof cargo and spare","Emerald  \xB7  Electric rally prototype","White and blue  \xB7  No. 09","Crimson  \xB7  Lightweight sprint coupe","Ice white  \xB7  Electric rally prototype"]],So=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]],Ef=i=>Number.isInteger(i)&&i>=0&&i<bo.length?i:0,Af=(i,e)=>i*5+e,Rx=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function O0(i){return[i,...Rx.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var Fi=[16735235,40959,16759809,16716581,13511935,63642],qa=["Blaze orange","Electric blue","Rally gold","Signal red","Ultraviolet","Turbo mint"];var Wn=[{name:"Stock",meters:0,absorb:0,loss:0,grip:0},{name:"Sport",meters:3e3,absorb:.25,loss:.1,grip:.04},{name:"Long travel",meters:12e3,absorb:.5,loss:.2,grip:.08}];function Rs(i){return i>=Wn[2].meters?2:i>=Wn[1].meters?1:0}function B0(i,e=i){let t="dr-suspension-v1-"+i,n;try{n=JSON.parse(localStorage.getItem(t))}catch{}let r=Number.isSafeInteger(n?.meters)&&n.meters>=0?n.meters:0,s=Number.isInteger(n?.fitted)&&n.fitted>=0&&n.fitted<=Rs(r)?n.fitted:Rs(r),o=Number.isInteger(n?.paint)&&Fi[n.paint]?n.paint:e;function a(){try{localStorage.setItem(t,JSON.stringify({meters:r,fitted:s,paint:o}))}catch{}}return{get meters(){return r},get fitted(){return s},get unlocked(){return Rs(r)},get paint(){return o},finish(c){Number.isInteger(c)&&Fi[c]&&(o=c,a())},fit(c){return!Wn[c]||!Number.isInteger(c)||c>Rs(r)?!1:(s=c,a(),!0)},record(c){let l=Rs(r);r+=Number.isFinite(c)?Math.max(0,Math.floor(c)):0;let h=Rs(r)>l;return h&&(s=Rs(r)),a(),h}}}var Kr=[["left","Steer left","Move the left stick left"],["right","Steer right","Move the left stick right"],["gas","Accelerate","Squeeze the right trigger"],["brake","Brake","Squeeze the left trigger"],["ramL","Ram left","Tap the left bumper"],["ramR","Ram right","Tap the right bumper"],["nitro","Nitro","Press the bottom face button"],["fire","Fire twin guns","Press the left face button"],["hand","Handbrake","Press the right face button"],["cam","Camera","Press the top face button"]],Cf=class{constructor(){this.armed=new Set,this.active=new Set,this.passed=new Set}sample(e){for(let[t]of Kr){let n=t==="left"?-e.steer:t==="right"?e.steer:e[t];n<=.08?(this.active.delete(t)&&this.passed.add(t),this.armed.add(t)):this.armed.has(t)&&n>=.46&&this.active.add(t)}}},bn=i=>document.getElementById(i),Mo=(i,e)=>{bn(i).textContent!==e&&(bn(i).textContent=e)};function Px(){let i=[["brake","ramL",53,"L"],["gas","ramR",277,"R"]].map(([t,n,r,s])=>'<g transform="translate('+r+' 2)"><rect id="shape-'+t+'" class="keycap" x="8" width="54" height="26" rx="9"/><text x="35" y="18">'+s+'2</text><rect id="shape-'+n+'" class="keycap" y="30" width="70" height="22" rx="8"/><text x="35" y="46">'+s+"1</text></g>").join(""),e=[["cam",315,80],["fire",284,111],["hand",346,111],["nitro",315,142]].map(([t,n,r])=>'<circle class="keycap" id="shape-'+t+'" cx="'+n+'" cy="'+r+'" r="15"/>').join("");return'<svg id="padArt" aria-hidden="true" viewBox="0 0 400 270"><defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#526473"/><stop offset=".46" stop-color="#2d404d"/><stop offset="1" stop-color="#12232f"/></linearGradient></defs>'+i+'<path d="M96 56H304Q360 47 375 113L394 221Q398 256 366 260Q345 264 333 242L296 188H104L67 242Q55 264 34 260Q2 256 6 221L25 113Q40 47 96 56Z" fill="url(#steel)" stroke="#71899a" stroke-width="2"/><circle cx="85" cy="111" r="48" fill="#0f1d27"/><path fill="#425662" stroke="#8398a6" d="M73 75H97V99H121V123H97V147H73V123H49V99H73Z"/><circle cx="315" cy="111" r="49" fill="#0f1d27"/>'+e+'<rect class="keycap" id="shape-reset" x="157" y="111" width="32" height="12" rx="6"/><rect class="keycap" id="shape-pause" x="211" y="111" width="32" height="12" rx="6"/><text x="173" y="102" style="font-size:10px">SELECT</text><text x="227" y="102" style="font-size:10px">START</text><circle cx="141" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><circle cx="259" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><path id="shape-left" d="m99 175-10 9 10 9z"/><path id="shape-right" d="m183 175 10 9-10 9z"/><circle class="keycap" id="steerStick" cx="141" cy="184" r="24"/><circle class="keycap" cx="259" cy="184" r="24"/></svg>'}function z0({pad:i,show:e,close:t,play:n,remap:r}){let s,o,a,c=!1,l=()=>{s=new Cf,o="",a="",c=!1};function h(){l(),e('<section id="padCheck"><h3><em></em>Controller check</h3><div class="device"><i></i><span id="deviceName">Looking for input</span><select aria-label="Controller" id="devices" hidden></select></div><div class="padColumns"><div>'+Px()+'<div class="pcMeters">'+[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([d,g])=>"<div>"+g+' <b id="pcVal-'+d+'"></b><div class="gauge"><i id="pcBar-'+d+'"></i></div></div>').join("")+'</div><p id="lastInput"></p></div><div id="checklist">'+Kr.map(([d,g])=>'<div id="step-'+d+'"><i></i><span>'+g+'</span><b id="binding-'+d+'"></b></div>').join("")+'</div></div><div id="pcCue" role="status"><strong id="pcCount"></strong><span id="nextMove"></span></div><div id="pcButtons"><button id="pcReset">Retest</button><button id="pcEdit">Remap</button><button id="pcGarage">Garage</button><button id="pcGo" class="primary">Battle Royale</button></div></section>'),bn("devices").onchange=d=>{i.select(Number(d.target.value)),l()},bn("pcReset").onclick=l,bn("pcEdit").onclick=()=>r(h),bn("pcGarage").onclick=t,bn("pcGo").onclick=n,bn("pop").scrollTop=0,u()}function u(){let d=i.g,g=i.state,v=d?d.index+" "+d.id:"";o!==v&&(l(),o=v);let x=bn("devices"),p=i.devices||[],b=JSON.stringify(p.map(E=>[E.index,E.id]));if(x.dataset.list!==b){x.dataset.list=b,x.replaceChildren(),x.hidden=p.length<2;for(let E of p){let A=document.createElement("option");A.value=E.index,A.textContent="Pad "+(E.index+1),A.selected=E.index===d?.index,x.append(A)}}bn("padCheck").classList.toggle("linked",!!d),Mo("deviceName",d?d.id+"  \xB7  "+(d.mapping==="standard"?"Standard":"Check layout"):i.unsupported?"Controller access unavailable":"Waiting for controller"),d&&!document.hidden&&s.sample(g);let T=Kr.find(([E])=>!s.passed.has(E)),m=s.passed.size,y=Kr.find(([E])=>s.active.has(E)&&!s.passed.has(E));for(let[E]of Kr){let A=bn("step-"+E),w=bn("shape-"+E),S=(g[E]||0)>.12;A.classList.toggle("done",s.passed.has(E)),A.classList.toggle("prompt",!!d&&T?.[0]===E),w.classList.toggle("moving",S),w.classList.toggle("target",!!d&&T?.[0]===E),Mo("binding-"+E,i.name(E))}for(let E of["reset","pause"])bn("shape-"+E).classList.toggle("moving",(g[E]||0)>.5);bn("steerStick").setAttribute("cx",141+(g.steer||0)*13);for(let E of["steer","gas","brake"]){let A=g[E]||0,w=bn("pcBar-"+E);Mo("pcVal-"+E,Math.round(A*100)+"%"),w.style.width=Math.abs(A)*(E==="steer"?50:100)+"%",E==="steer"&&(w.style.left=50+Math.min(A,0)*50+"%")}let _=Kr.filter(([E])=>(g[E]||0)>.12).map(([,E])=>E);if(d){let E=Array.from(d.buttons).findIndex(A=>A.pressed||A.value>.25);if(E>=0)a="Button "+E;else if(!_.length){let A=Array.from(d.axes).findIndex(w=>Math.abs(w)>.6);A>=0&&(a="Axis "+A)}}Mo("lastInput",d?_.length?_.join("  \xB7  "):a?"Last input  \xB7  "+a:"Inputs centered":"Keep this tab in front."),c=!!d&&!T,bn("pcCue").classList.toggle("complete",c),Mo("pcCount",m+" / "+Kr.length),Mo("nextMove",d?c?"Controls verified. Press Start to race.":y?"Release the control to confirm.":s.armed.has(T[0])?i.custom[T[0]]!=null?"Use "+i.name(T[0])+" for "+T[1].toLowerCase()+".":T[2]+".":"Release the controls and center the stick.":i.unsupported?"Open the game directly in a desktop browser.":"Click here and tap a button on your Pro 2.")}function f(){return bn("padCheck")?(u(),!document.hidden&&i.g&&(c&&i.edges.menu?n():i.edges.reset&&!Kr.some(([d])=>i.edges[d])&&t()),!0):!1}return{open:h,tick:f}}var jr=[["gas","Accelerate","W",7,"R2"],["brake","Brake","S",6,"L2"],["left","Steer left","A","a0-","Stick \u2190"],["right","Steer right","D","a0+","Stick \u2192"],["nitro","Nitro","Shift",0,"Bottom"],["hand","Handbrake","F",1,"Right"],["fire","Fire twin guns","Space",2,"Left"],["ramL","Ram left","Q",4,"L1"],["ramR","Ram right","E",5,"R1"],["item","Use pickup","X",10,"L3"],["cam","Camera","C",3,"Top"],["reset","Recover / replay","R",8,"Select"],["pause","Pause / exit test","Esc",9,"Start"],["song","Next track","B",15,"D-pad \u2192"],["mute","Mute","M",14,"D-pad \u2190"],["hud","Toggle HUD","H",12,"D-pad \u2191"],["slow","Slow sand test","T",13,"D-pad \u2193"]],Is=i=>Math.min(1,Math.max(0,i||0)),Ps=(i,e)=>Number(i.axes[e])||0,Si=(i,e)=>Is(i.buttons[e]?.value??Number(i.buttons[e]?.pressed)),V0=i=>"dr-pad-3-"+i;function Ix(i,e){return typeof e=="number"?Si(i,e):Is(typeof e=="string"?Ps(i,0)*(e==="a0-"?-1:1):(Ps(i,e.axis)-e.start)*e.sign/e.span)}var vl=class{constructor(){this.g=null,this.custom={},this.dead=.12,this.gain=1,this.clear()}clear(){this.mask=0,this.analog=null,this.edges={},this.state={},this.lastButtons={},this.pending=null}save(){try{localStorage.setItem(V0(this.g.id),JSON.stringify({custom:this.custom,dead:this.dead,gain:this.gain}))}catch{}}defaults(){this.custom={},this.dead=.12,this.gain=1,this.save(),this.clear()}load(){this.custom={},this.dead=.12,this.gain=1;try{let e=JSON.parse(localStorage.getItem(V0(this.g.id)));e&&typeof e.custom=="object"&&e.custom&&(this.custom=e.custom,this.dead=Is(e.dead),this.gain=e.gain||1)}catch{}}name(e){let t=this.custom[e];return t==null?jr.find(n=>n[0]===e)?.[4]||"":typeof t=="string"?t==="a0-"?"Stick \u2190":"Stick \u2192":typeof t=="number"?"Btn "+t:"Axis "+t.axis+(t.sign<0?"\u2212":"+")}bind(e){this.g&&(this.pending={key:e,axes:Array.from(this.g.axes),buttons:Array.from(this.g.buttons,(t,n)=>Si(this.g,n))})}learn(){let e=this.pending,t=this.g,n;for(let r=0;r<t.buttons.length;r++)if(Si(t,r)>.55&&e.buttons[r]<.2){n=r;break}if(n==null)for(let r=0;r<t.axes.length;r++){let s=Ps(t,r),o=e.axes[r]||0,a=Math.sign(s-o);if(Math.abs(s-o)>.6){n={axis:r,start:o,sign:a,span:Math.max(.65,1-a*o)};break}}if(n!=null){let r=jr.find(([s,,,o])=>s!==e.key&&JSON.stringify(this.custom[s]??o)===JSON.stringify(n));r&&(this.custom[r[0]]=this.custom[e.key]??jr.find(s=>s[0]===e.key)[3]),this.custom[e.key]=n,this.pending=null,this.save(),this.suppress=!0}}select(e){let t=this.devices?.find(n=>n.index===e);t&&(this.preferred=t.id,this.slot=e)}poll(e){if(this.edges={},this.connected=this.lost=!1,e===void 0)try{e=globalThis.navigator?.getGamepads?.()}catch{e=null}this.unsupported=!e;let t=Array.from(e||[]).filter(h=>h&&h.connected!==!1);this.devices=t;let n=this.g,r=t.find(h=>h.id===this.preferred&&h.index===this.slot)||t.find(h=>h.id===this.preferred)||t.find(h=>/8bitdo|pro 2/i.test(h.id))||t.find(h=>h.index===n?.index&&h.id===n?.id)||t[0];if(!r){this.lost=!!n,this.g=null,n&&this.clear();return}this.g=r,(!n||r.index!==n.index||r.id!==n.id)&&(this.clear(),this.load(),this.connected=!0,this.suppress=!0),this.pending&&this.learn();let s={},o=this.lastButtons;for(let[h,,,u]of jr)s[h]=Ix(r,this.custom[h]??u);let a=s.right-s.left,c=Is((Math.abs(a)-this.dead)/(1-this.dead));s.steer=Math.sign(a)*Is((c*.63+c*c*.37)*this.gain);for(let h of["gas","brake"])s[h]=Is((s[h]-.04)/.96);this.state=s;let l={...s,ok:Si(r,0),back:Si(r,1),menu:Si(r,9),tabLeft:Si(r,14),tabRight:Si(r,15),prev:+(Si(r,14)>.5||Ps(r,0)<-.65),next:+(Si(r,15)>.5||Ps(r,0)>.65),up:+(Si(r,12)>.5||Ps(r,1)<-.65),down:+(Si(r,13)>.5||Ps(r,1)>.65)};if(!this.pending&&!this.suppress)for(let h in l)l[h]>.5&&!(o[h]>.5)&&(this.edges[h]=!0);this.suppress=!1,this.lastButtons=l,this.mask=(s.item>.5?1024:0)|(s.gas?1:0)|(s.brake?2:0)|(s.hand>.5?4:0)|(s.nitro>.5?8:0)|(s.ramL>.5?16:0)|(s.ramR>.5?32:0)|(s.fire>.5?64:0)|(s.steer<0?128:s.steer>0?256:0)|(this.edges.reset?512:0),this.analog={gas:s.gas,brake:s.brake,steer:s.steer}}combine(e){if(!this.g||this.pending)return[e,null];let t=this.analog;return[e|this.mask,{gas:e&1?1:t.gas,brake:e&2?1:t.brake,steer:e&384?+!!(e&256)-+!!(e&128):t.steer}]}};var Oi=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],Bi=O0(Oi),Vt=12e3,Rf=["Red Basin","Knife Ridge","Salt Flats","The Narrows","Star Dunes","Sunset Run"],{sin:Tt,cos:Cr,abs:mt,atan:To,exp:QS,max:li,min:Qr}=Math,Me=(i,e,t)=>li(e,Qr(i,t)),Pf=i=>Me(Math.floor(i/2e3),0,5);function Ni(i){return i=Me(i,0,1),i*i*(3-2*i)}var zi=i=>Ni(Qr((i-3920)/260,(6110-i)/260)),kt=i=>9.64+.55*Tt(i/131)+.32*Tt(i/64)+zi(i)*1.2-.79*Ni(Qr((i-6e3)/250,(8050-i)/240)),Ds=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],yl=new Float32Array(Vt+1);function G0(i){if(!i||i===Ds.length-1)return 0;let[e,t]=Ds[i],[n,r]=Ds[i-1],[s,o]=Ds[i+1],a=(t-r)/(e-n),c=(o-t)/(s-e);return a*c<=0?0:2*a*c/(a+c)}for(let i=1;i<Ds.length;i++){let[e,t]=Ds[i-1],[n,r]=Ds[i],s=n-e,o=G0(i-1)*s,a=G0(i)*s;for(let c=e;c<=n;c++){let l=(c-e)/s;yl[c]=t+(r-t)*Ni(l)+l*(1-l)*(o*(1-l)-a*l)}}function ht(i){if(i<=0||i>=Vt)return 0;let e=Math.floor(i);return yl[e]+(i-e)*(yl[e+1]-yl[e])}var ti=i=>(ht(i+2)-ht(i-2))*.25,ei=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],Ls=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],vt=[];function Rr(i,e,t){vt.push({s:i,x:ht(i)+e,kind:t})}Rr(65,-2.65,"nitro");Rr(65,2.65,"shield");for(let i=0;i<ei.length;i++){let[e]=ei[i],t=i%2?1:-1,n=ei[i+1]?.[0]??Vt,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(Rr(e+25,s,Ls[i%3]),i%4===2&&Rr(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);Rr(o,-a,Ls[(i+1)%3]),Rr(o,a,Ls[3+[2,3,1,0,1,3][i%6]])}i+1<ei.length&&r>270&&Rr(n-76,-t*(i%4===1?.25:2.8),Ls[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;vt.every(t=>mt(t.s-e)>14)&&ei.every(t=>mt(t[0]-e)>22)&&Rr(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(vt.some(r=>mt(r.s-n)<14)||ei.some(r=>n>=r[0]-13&&n<r[0]+48))){Rr(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}vt.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var _l=new Float32Array(Vt+1);for(let[i,e,t]of ei)for(let n=-t;n<=t;n++)_l[i+n]=e*.5*(1+Cr(n*Math.PI/t));function Dx(i){let e=Math.floor(i);return(i>0&&i<Vt?_l[e]+(i-e)*(_l[e+1]-_l[e]):0)+(1-zi(i))*(3.5*Tt(i*.011)+1.3*Tt(i*.023)+.28*Tt(i*.047))+.19*Tt(i*.031)}function _e(i,e){let t=i-ht(e),n=mt(t);if(n>=240)return 0;let r=1-zi(e),s=0;if(n<84){s=Dx(e)+r*(t*.019*Tt(e*.026)+.067*Tt(e*.095+i*.22)+.028*Cr(e*.159-i*.16));let g=Ni((n-kt(e)+1.1)/51);if(g&&(s+=g*(13+8*Tt(e/48+i/26)+3*Tt(i/11+e/17)+6*Cr(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*Tt(.024*e-.013*i)+.15*Tt(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*Cr(e*.052+i*.017),c=.058*i-.019*e+.81*Tt(.018*i+.027*e),l=Tt(o+.24*Cr(2*o)+.065*Tt(c)),h=1.17-1.155*Math.sqrt(l*l+.025),u=Tt(c*.73+Tt(o)*1.23),f=1.1-1.09*Math.sqrt(u*u+.018),d=1.7+(.09+.91*r)*(h*(16.8+6.5*Cr(a))+5.2*Tt(a*.73)+2.3*Tt(.041*i+.023*e)+f*(2.3+2.8*h));return n<84?s+Ni((n-20)/64)*(d-s):d*(1-Ni((n-120)/120))}var Lx=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function Ux(i,e={},t=!1){let n=t?48:Math.floor(i/2)*7,r=t?0:i%2?2.65:-2.65;return{i,name:e.name||Lx[i],model:e.model??i%5,bot:!e.name,x:r,s:n,y:_e(r,n),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:36,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function wo(i=[],e=!1){let t=e?1:Me(i.length,2,10),n=Array.from({length:t},(r,s)=>Ux(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n,spent:[]}}var H0=1e3;function Sl(i=0,e=[],t){typeof e=="number"&&(t=e,e=[]),t??=Math.floor(Math.random()*4294967296);let n=e.length?e.slice(0,10):[{name:"You",model:i}],r=wo(Array.from({length:10},(h,u)=>n[u]||{}));Object.assign(r,{royale:!0,seed:t>>>0,nextCut:H0,lastCut:null});let s=r.seed;function o(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let a=[4,5,6,7,2,3,0,1,8,9],c=r.list.map(h=>h.model);for(let h=9;h>n.length;h--){let u=n.length+Math.floor(o()*(h-n.length+1)),f=c[h];c[h]=c[u],c[u]=f}let l={alive:10};for(let h of r.list){let u=a[h.i];h.s=Math.floor(u/2)*9,h.y=_e(h.x,h.s),h.lives=1,h.shield=5,h.field=l,h.model=c[h.i],h.line=(u%2?1:-1)*(1.6+o()*3.8),h.pace=43+o()*11,h.phase=o()*Math.PI*2}return r}function W0(i,e){i.out=li(.001,e),i.hp=i.lives=i.v=i.vx=i.vy=i.boost=i.fury=i.nitro=i.shield=0,i.field.alive--}function kx(i){let e=null,t=null;for(let n of i.list)n.out||((!e||n.s>e.s)&&(e=n),(!t||n.s<=t.s)&&(t=n));e!==t&&e.s>=i.nextCut&&(i.lastCut={name:t.name,i:t.i,t:i.t,s:i.nextCut},t.cut=!0,W0(t,i.t),i.nextCut+=H0)}function bl(i,e){i.event=e,i.flash=1.3}function Us(i,e,t,n,r=0){if(e.field?.alive===1||e.shield>0||r===-1&&e.gunLock>0||e.reboot>0||e.done||e.out)return;let s=e.v,o=e.vx,a=1/Math.sqrt(Oi[e.model].mass);e.hp=li(0,e.hp-Math.round(t*a)),e.hit=.46,r!==-1&&(e.shield=e.field?1.8:.96),r===-1?(e.hit=.17,i.bot?e.shield=e.field?.78:1.35:e.gunLock=.27):r&&bl(e,r),r!==8&&r!==9&&r!==-1&&(e.vx+=n*7*a,e.v*=1-(i?.105:.22)*a),e.hp||(e.wreck++,e.launchV=s,e.launchX=o,i&&i!==e&&i.kos++,e.slot=e.ttl=e.jam=0,e.lives--,e.v*=.38,e.shield=6,e.nitro=0,e.fury=0,e.boost=0,e.lives?e.reboot=2.25:e.field?W0(e,e.raceTime):(e.out=li(.001,e.raceTime),e.v=e.vx=e.vy=0))}function If(i,e,t){if(i.spent.includes(e.id))return;i.spent.push(e.id);let n=_e(e.x,e.s);for(let r of i.list){let s=Math.hypot(r.x-e.x,r.s-e.s,(r.y-n)*1.6);s<7&&Us(t,r,s<2.2?23:17*(1-(s-2.2)/4.8)+3,r.x>=e.x?.55:-.55,3)}}function Fx(i,e){for(;i.cursor<vt.length&&vt[i.cursor].s<=i.s;){let t=vt[i.cursor++],n=Ls.indexOf(t.kind)+1;if(i.reboot||i.out||mt(t.x-i.x)>(n<4?2.03:2.1))continue;let r=i.y-_e(i.x,i.s);if(n===3)r<1.12&&If(e,t,null);else if(n<=2){if(r<1.12){let s=n===2&&mt(t.x-i.x)<1.12,o=s&&i.v>72?140:(n===2?18:11)+li(0,i.v-48)*(s?.67:.21);Us(null,i,o,i.x>=t.x?.55:-.55,n)}}else if(r<1.9){if(n>=8){if(i.slot||e.t-i.useT<.81)continue;i.slot=n-7,i.ttl=7,bl(i,n+3);continue}bl(i,n),n===4&&(i.charge=100,i.nitro=4),n===5&&(i.hp=Qr(100,i.hp+50)),n===6&&(i.shield=8),n===7&&(i.fury=8,i.shot=0,i.ammo=36,i.ram=0)}}}function X0(i,e,t){for(let n of i.list){if(i.t-n.fogT>4||n.fs<e.s-3||n.fs>t.s+2)continue;let r=Me((n.fs-e.s)/(t.s-e.s),0,1);if(mt(e.x+(t.x-e.x)*r-n.fx)<5.2)return!0}return!1}function Nx(i,e){if(e.use++,e.used=e.slot,e.slot=e.ttl=0,e.useT=i.t,e.ox=e.x,e.os=e.s,e.oy=e.y+1.74,e.used===1){let t=60,n=null;for(let r of i.list){let s=r.s-e.s;s>2&&s<t&&!r.out&&!r.reboot&&!r.done&&mt(r.x-e.x-s*Math.tan(e.yaw))<5+s*.22&&!X0(i,e,r)&&(n=r,t=s)}e.ts=n?n.s+.8*n.v*Cr(n.yaw):e.s+li(32,20+.8*e.v*Cr(e.yaw)),e.tx=n?n.x+.8*n.vx:e.x+(e.ts-e.s)*Math.tan(e.yaw),e.ty=_e(e.tx,e.ts)+.45}else if(e.used===2)for(let t of i.list)t===e||t.out||t.reboot||t.done||t.shield>0||Math.hypot(t.x-e.x,t.s-e.s)>25||(t.jam=1.65,t.v*=.8,t.boost=t.nitro=0);else e.fogT=i.t,e.fx=e.x,e.fs=e.s-2}function Ox(i,e){e.det=e.use;for(let t of i.list){let n=Math.hypot(t.x-e.tx,t.s-e.ts,t.y+.45-e.ty);n<10&&Us(e,t,(e.bot?15:46)*(1-.78*n/10),t.x>=e.tx?.9:-.9,14)}for(let t of vt)t.kind==="barrel"&&Math.hypot(t.x-e.tx,t.s-e.ts)<9&&If(i,t,e)}function Bx(i,e,t){let n=e.list;if(t&48&&i.ram<=0){i.dir=t&16?-1:1,i.ram=i.fury?.72:1.8;for(let r of n)r!==i&&mt(r.s-i.s)<5.3&&mt(r.y-i.y)<2&&(r.x-i.x)*i.dir>0&&mt(r.x-i.x)<6.5&&Us(i,r,i.bot?i.fury?25:16:i.fury?37:21,i.dir)}if(t&64&&i.shot<=0){let r=Math.tan(i.yaw),s=76,o=null,a=null;for(let l of n){let h=l.s-i.s;h>2.4&&h<s&&mt(l.x-i.x-h*r)<1.85+h*.132&&!l.done&&!l.out&&!l.reboot&&!X0(e,i,l)&&(s=h,o=l)}if(!e.test)for(let l=i.cursor;l<vt.length;l++){let h=vt[l],u=h.s-i.s;if(u>=s)break;if(u>2.3&&h.kind==="barrel"&&!e.spent.includes(l)&&mt(h.x-i.x-u*r)<1.36+u*.082){a=h,s=u,o=null;break}}i.round++,i.ammo--,i.shot=i.ammo?i.fury?.075:.108:i.fury?.75:1.65;let c=o||a;i.dx=c?c.x-i.x:r*s+Tt(i.round*43)*1.23,i.dy=o?o.y-i.y-.7:a?_e(a.x,a.s)-i.y-1.24:s*Tt(i.pitch)-2.9;for(let l=3;l<s;l+=1.4){let h=l/s;if(!(i.y+1.91+i.dy*h>_e(i.x+i.dx*h,i.s+l))){s=l,i.dx*=h,i.dy*=h,o=a=null;break}}i.beam=s,i.target=o?o.i:a?-2:-1,a&&If(e,a,i),o&&Us(i,o,i.bot?i.fury?10:6:i.fury?12:7,0,-1)}}function zx(i,e){let t=mt(ti(i.s+48)-ti(i.s+8));if(e.royale){let a=e.front-i.s,c=Me((10-i.field.alive)/8,0,1),l=i.pace+c*3.4+2.7*Tt(i.phase+e.t*.47)+Me(a*.101,-8,13)-8*t,h=i.v<l?1:0;if(a>25&&i.charge>(i.boost?1:16)&&t<.32&&i.v<l+5&&(h|=9),e.t>13&&Tt(i.phase+e.t*.429)>.97-c*.09)for(let u of e.list)i===u||u.out||u.done||u.shield||(mt(u.s-i.s)<4&&mt(u.x-i.x)<6?h|=u.x<i.x?16:32:u.s>i.s&&u.s-i.s<39&&mt(u.x-i.x-(u.s-i.s)*Math.tan(i.yaw))<3&&(h|=64));return h}let n=e.list.find(a=>!a.bot&&!a.out&&!a.done),r=n?n.s-i.s:0,s=55+2.8*Tt(i.i*29+e.t*.55)+Me(r*.23,-16,17)-11*t,o=(i.v<s?1:0)|(r>16&&i.charge>(i.boost?1:18)&&t<.29?8:0);if(e.t>8&&Tt(i.i*6.8+e.t*.73)>.9)for(let a of e.list)i===a||a.out||a.done||(mt(a.s-i.s)<4&&mt(a.x-i.x)<6?o|=a.x<i.x?16:32:a.s>i.s&&a.s-i.s<34&&mt(a.x-i.x-(a.s-i.s)*Math.tan(i.yaw))<2.8&&(o|=64));return o}function Vx(i,e,t){let n=Me(i.v*1.6,46,102);for(let r=i.cursor;r<vt.length;r++){let s=vt[r],o=s.s-i.s;if(s.kind==="barrel"&&t.includes(r)||Ls.indexOf(s.kind)>=7&&(i.slot||mt(e-s.x+ht(s.s))>2.7)||s.s===65&&s.x<0)continue;if(o>n)break;let a=s.x-ht(s.s),c=a;if(Ls.indexOf(s.kind)<3){if(i.shield>o/li(1,i.v)||mt(e-a)>2.3||i.v>43&&ei.some(l=>s.s===l[0]+25))continue;c=a<0?2.8:-2.8}else{if(s.kind==="repair"&&i.hp>86)continue;if(i.field&&mt(e-a)>3.8&&s.kind!=="repair")continue}return e+(c-e)*Ni((n-o)/(n*.6))}return e}function Gx(i,e){i.x=ht(e),i.v*=.47,i.y=_e(i.x,e),i.vy=0,i.yaw=To(ti(e)),i.vx=Tt(i.yaw)*i.v,i.steer=0,i.reset=3,i.air=0,i.pitch=i.roll=i.land=0}function Ml(i,e,t,n=[]){if(i.t+=t,i.t<0)return;let r=i.list;if(i.royale){i.front=0;for(let s of r)!s.bot&&!s.out&&(i.front=li(i.front,s.s));if(!i.front)for(let s of r)s.out||(i.front=li(i.front,s.s))}for(let s of r)s.raceTime=i.t;for(let s of r)s.used===1&&s.det!==s.use&&i.t-s.useT>=.8&&Ox(i,s);for(let s of r){if(s.done||s.out)continue;let o=i.test?1|e[s.i]&64:s.bot?zx(s,i):e[s.i]||0,a=(Bi[i.series]||Oi)[s.model],c=s.s,l=Wn[s.suspension]||Wn[0];for(let ce of["gunLock","ttl","jam","hit","land","ram","shot","shield","reset","fury","nitro","flash"])s[ce]=li(0,s[ce]-t);s.ttl||(s.slot=0);let h=!!(o&1024);s.slot&&!s.jam&&!s.reboot&&(h&&!s.held||s.bot&&s.ttl<5.7-s.i*.17)&&Nx(i,s),s.held=h,s.jam&&(o&=-121),!s.ammo&&!s.shot&&(s.ammo=36),s.reboot>0&&(o=0,s.reboot=li(0,s.reboot-t),s.reboot||(s.hp=100,s.ammo=36,s.shot=0)),o&512&&!s.reset&&Gx(s,c);let u=s.x-ht(c),f=kt(c),d=mt(u)-f,g=Ni((d+.8)/6),v=.22*g+.53*Ni((d-4)/22),x=!i.test&&!s.bot&&!s.reboot?n[s.i]:null,p=x?Me(x.gas||0,0,1):+!!(o&1),b=x?Me(x.brake||0,0,1):+!!(o&2),T=o&4,m=!s.jam&&(s.nitro>0||o&8&&s.charge>.35&&p>0);s.boost=m?1:0;let y=(i.royale?i.front:r[0].s)-c,_=s.bot?5+(i.royale?12:24)*Ni((y-18)/58):5;if(s.charge=Me(s.charge+t*(s.nitro>0?0:m?-29:o&8?0:_),0,100),o&112&&Bx(s,i,o),s.out)continue;let E=_e(s.x,c),A=s.y-E<.045&&s.air<.065,w=a.grip*(T?.46:1)*(A?1:.075)*(1-(.27-l.grip)*g),S=x?Me(x.steer||0,-1,1):+!!(o&256)-+!!(o&128),P=Me(s.v/10,0,1)*(1.22-.0065*s.v)*(T?1.42:1)*(1-.22*g);if(s.bot||i.test){let ce=Me(s.v*.74,12,50),fe=i.test?0:i.royale?s.line+Tt(c/44+s.phase)*.64:(2.8*(s.i%2?1:-1)+Tt(s.s/44+s.i)*.47)*(1-.87*Ni((mt(r[0].s-c)-8)/20)),se=To((ht(c+ce)+(i.test?0:Vx(s,fe,i.spent))-s.x)/ce);S=Me((se-s.yaw)*5,-1,1)}s.steer+=(S-s.steer)*t*(S?9:13),s.yaw=Me(s.yaw+s.steer*t*P*(A?1:.38),-.94,.94);let R=Tt(s.yaw),C=Cr(s.yaw),D=Me((_e(s.x+R,c+C)-_e(s.x-R,c-C))*.5,-.88,.88),B=p*a.acc*(s.jam?.28:1)+(m?15+4*(1-Me(s.v/45,0,1)):0)-b*29-(T?8:0)-D*9.81;s.v=Me(s.v+t*((A?B:0)-a.acc*(s.v/a.top)**2-(p?0:1.6)-(A?v*s.v*(1-l.loss):0)-mt(s.steer)*s.v*.05),0,78),s.vx+=(s.v*R-s.vx)*Qr(1,t*w);let L=s.v*C;s.x+=t*s.vx,s.s+=t*L;let J=_e(s.x,s.s);if(s.vy-=t*9.81,s.y+=s.vy*t,s.y<=J){if(s.air>.14){let ce=mt(s.vy-(J-E)/t);s.land=Me(ce*.052,.08,.56),!i.test&&ce>11.8&&Us(null,s,Qr(12,4+(ce-11.8)*1.8)*(1-l.absorb),0,8),!i.test&&s.air>=.48&&s.v>18&&ce<=11.8&&s.charge<99&&mt(s.x-ht(s.s))<kt(s.s)&&mt(s.yaw-To(ti(s.s)))<.31&&!s.hit&&(s.charge=Qr(100,s.charge+12),bl(s,10))}s.vy=(J-E)/t,s.y=J,s.air=0}else s.air+=t;let $=To((_e(s.x+1.5*R,s.s+1.5*C)-_e(s.x-1.5*R,s.s-1.5*C))/3),ae=To((_e(s.x+C,s.s-R)-_e(s.x-C,s.s+R))*.5);s.pitch+=((s.air>.065?To(s.vy/li(L,1))*.85:$)-s.pitch)*t*10,s.roll+=(ae+s.steer*.095-s.roll)*t*8,i.test||Fx(s,i),!s.out&&s.s>=Vt&&(s.done=i.t,s.s=Vt,s.v=0)}for(let s of r)for(let o of r)if(s.i<o.i&&!s.done&&!s.out&&!o.done&&!o.out&&!s.reboot&&!o.reboot&&mt(s.s-o.s)<4&&mt(s.x-o.x)<2.42&&mt(s.y-o.y)<1.65){let a=o.x-s.x,c=o.s-s.s,l=Math.sign(a)||1,h=mt(c)<2.92?(s.vx-o.vx)*l:(s.v-o.v)*Math.sign(c);if(h>12)for(let u of[s,o])Us(null,u,h>=65?140:Qr(72,h*.35+li(0,h-24)*1.55),0,9);if(s.out||o.out||s.reboot||o.reboot)continue;if(mt(c)<2.92){let u=(2.42-mt(a))*.52*l;s.x-=u,o.x+=u,(o.vx-s.vx)*l<0&&(s.vx-=l*2,o.vx+=l*2)}else{let u=c>0?o:s,f=c>0?s:o;if(f.v>u.v){let d=(f.v-u.v)*.58;f.v-=d,u.v+=d*.8}f.s-=t*2,f.vx+=(f.x>u.x?1:-1)*t*18}}if(i.royale&&kx(i),!i.test&&r.length>1){let s=null,o=0;for(let a of r)a.out||(s=a,o++);o===1&&!s.done&&(s.done=i.t,s.v=0)}}var Ya=i=>i.slice().sort((e,t)=>e.out||t.out?e.out&&t.out?t.out-e.out:e.out?1:-1:e.done||t.done?e.done&&t.done?e.done-t.done:e.done?-1:1:t.s-e.s);var Lf=Vt/1e3,Df=new Map;function q0(i){let e="dr-solo-km-v1-"+i;if(Df.has(e))return Df.get(e);let t;try{t=JSON.parse(localStorage.getItem(e))}catch{}let n=Array.from({length:Lf},(s,o)=>Number.isFinite(t?.[o])&&t[o]>0?t[o]:null),r={key:e,best:n};return Df.set(e,r),r}var Uf=i=>q0(i).best[Lf-1];function Y0(i){let{key:e,best:t}=q0(i),n=0,r=null,s=0;return{get improved(){return s},get latest(){return r},update(o,a){for(;n<Lf&&o>=(n+1)*1e3&&a>0;){let c=t[n],l=!c||a<c;if(l){c&&s++,t[n]=a;try{localStorage.setItem(e,JSON.stringify(t))}catch{}}r={km:++n,at:a,delta:c?a-c:null,record:l}}}}}var wm=0,yd=1,Em=2;var Cc=1,Am=2,ar=3,Xi=0,Tn=1,Ct=2,Or=0,zs=1,ii=2,_d=3,bd=4,Cm=5,cs=100,Rm=101,Pm=102,Im=103,Dm=104,Lm=200,Um=201,km=202,Fm=203,Ql=204,eh=205,Nm=206,Om=207,Bm=208,zm=209,Vm=210,Gm=211,Hm=212,Wm=213,Xm=214,Lh=0,Uh=1,kh=2,Vs=3,Fh=4,Nh=5,Oh=6,Bh=7,zh=0,qm=1,Ym=2,Br=0,$m=1,Zm=2,Jm=3,Km=4,jm=5,Qm=6,e1=7;var Sd=300,$s=301,Zs=302,ra=303,Vh=304,Rc=306,qn=1e3,os=1001,rr=1002,ni=1003,t1=1004;var Pc=1005;var jt=1006,Gh=1007;var wn=1008;var qi=1009,Md=1010,Td=1011,sa=1012,Hh=1013,cr=1014,Yi=1015,oa=1016,Wh=1017,Xh=1018,aa=1020,wd=35902,Ed=35899,Ad=1021,Cd=1022,Yn=1023,Xo=1026,ca=1027,qh=1028,Yh=1029,Rd=1030,$h=1031;var Zh=1033,Ic=33776,Dc=33777,Lc=33778,Uc=33779,Jh=35840,Kh=35841,jh=35842,Qh=35843,eu=36196,tu=37492,nu=37496,iu=37808,ru=37809,su=37810,ou=37811,au=37812,cu=37813,lu=37814,hu=37815,uu=37816,fu=37817,du=37818,pu=37819,mu=37820,gu=37821,xu=36492,vu=36494,yu=36495,_u=36283,bu=36284,Su=36285,Mu=36286;var ac=2300,th=2301,Kl=2302,ud=2400,fd=2401,dd=2402;var n1=3200,i1=3201;var Tu=0,r1=1,$i="",Dt="srgb",Gs="srgb-linear",cc="linear",Et="srgb";var Bs=7680;var pd=519,s1=512,o1=513,a1=514,Pd=515,c1=516,l1=517,h1=518,u1=519,nh=35044,Ht=35048;var Id="300 es",Wi=2e3,lc=2001;var Nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kf=Math.PI/180,ih=180/Math.PI;function as(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Hx(i,e){return(i%e+e)%e}function Ff(i,e,t){return(1-t)*i+t*e}function ir(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let x=1-a,p=c*f+l*d+h*g+u*v,b=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let y=Math.sqrt(T),_=Math.atan2(y,p*b);x=Math.sin(x*_)/y,a=Math.sin(a*_)/y}let m=a*b;if(c=c*x+f*m,l=l*x+d*m,h=h*x+g*m,u=u*x+v*m,x===1-a){let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),f=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nf.copy(this).projectOnVector(e),this.sub(Nf)}reflect(e){return this.sub(Nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nf=new X,$0=new dn,nt=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=r[0],x=r[3],p=r[6],b=r[1],T=r[4],m=r[7],y=r[2],_=r[5],E=r[8];return s[0]=o*v+a*b+c*y,s[3]=o*x+a*T+c*_,s[6]=o*p+a*m+c*E,s[1]=l*v+h*b+u*y,s[4]=l*x+h*T+u*_,s[7]=l*p+h*m+u*E,s[2]=f*v+d*b+g*y,s[5]=f*x+d*T+g*_,s[8]=f*p+d*m+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=t*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*l-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Of.makeScale(e,t)),this}rotate(e){return this.premultiply(Of.makeRotation(-e)),this}translate(e,t){return this.premultiply(Of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Of=new nt;function Dd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function f1(){let i=qo("canvas");return i.style.display="block",i}var Z0={};function Yo(i){i in Z0||(Z0[i]=!0,console.warn(i))}function d1(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var J0=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K0=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wx(){let i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=Fr(r.r),r.g=Fr(r.g),r.b=Fr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=Wo(r.r),r.g=Wo(r.g),r.b=Wo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?cc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Yo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Yo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:e,whitePoint:n,transfer:cc,toXYZ:J0,fromXYZ:K0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:J0,fromXYZ:K0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var gt=Wx();function Fr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Eo,rh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Eo===void 0&&(Eo=qo("canvas")),Eo.width=e.width,Eo.height=e.height;let r=Eo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Eo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Fr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fr(t[n]/255)*255):t[n]=Fr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xx=0,$o=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Bf(r[o].image)):s.push(Bf(r[o]))}else s=Bf(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Bf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qx=0,zf=new X,Dn=class i extends Nr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=os,r=os,s=jt,o=wn,a=Yn,c=qi,l=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=as(),this.name="",this.source=new $o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zf).x}get height(){return this.source.getSize(zf).y}get depth(){return this.source.getSize(zf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Sd;Dn.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],x=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,m=(d+1)/2,y=(p+1)/2,_=(h+f)/4,E=(u+v)/4,A=(g+x)/4;return T>m&&T>y?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=_/n,s=E/n):m>y?m<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),n=_/r,s=A/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=E/s,r=A/s),this.set(n,r,s,t),this}let b=Math.sqrt((x-g)*(x-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(x-g)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sh=class extends Nr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Dn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new $o(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends sh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hc=class extends Dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oh=class extends Dn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sr=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vi):Vi.fromBufferAttribute(s,o),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tl.copy(n.boundingBox)),Tl.applyMatrix4(e.matrixWorld),this.union(Tl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($a),wl.subVectors(this.max,$a),Ao.subVectors(e.a,$a),Co.subVectors(e.b,$a),Ro.subVectors(e.c,$a),es.subVectors(Co,Ao),ts.subVectors(Ro,Co),ks.subVectors(Ao,Ro);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-ks.z,ks.y,es.z,0,-es.x,ts.z,0,-ts.x,ks.z,0,-ks.x,-es.y,es.x,0,-ts.y,ts.x,0,-ks.y,ks.x,0];return!Vf(t,Ao,Co,Ro,wl)||(t=[1,0,0,0,1,0,0,0,1],!Vf(t,Ao,Co,Ro,wl))?!1:(El.crossVectors(es,ts),t=[El.x,El.y,El.z],Vf(t,Ao,Co,Ro,wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pr=[new X,new X,new X,new X,new X,new X,new X,new X],Vi=new X,Tl=new sr,Ao=new X,Co=new X,Ro=new X,es=new X,ts=new X,ks=new X,$a=new X,wl=new X,El=new X,Fs=new X;function Vf(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Fs.fromArray(i,s);let a=r.x*Math.abs(Fs.x)+r.y*Math.abs(Fs.y)+r.z*Math.abs(Fs.z),c=e.dot(Fs),l=t.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Yx=new sr,Za=new X,Gf=new X,or=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yx.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Za,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(Gf)),this.expandByPoint(Za.copy(e.center).sub(Gf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ir=new X,Hf=new X,Al=new X,ns=new X,Wf=new X,Cl=new X,Xf=new X,Zo=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ir.copy(this.origin).addScaledVector(this.direction,t),Ir.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Hf.copy(e).add(t).multiplyScalar(.5),Al.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Hf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Al),a=ns.dot(this.direction),c=-ns.dot(Al),l=ns.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Hf).addScaledVector(Al,f),d}intersectSphere(e,t){Ir.subVectors(e.center,this.origin);let n=Ir.dot(this.direction),r=Ir.dot(Ir)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ir)!==null}intersectTriangle(e,t,n,r,s){Wf.subVectors(t,e),Cl.subVectors(n,e),Xf.crossVectors(Wf,Cl);let o=this.direction.dot(Xf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let c=a*this.direction.dot(Cl.crossVectors(ns,Cl));if(c<0)return null;let l=a*this.direction.dot(Wf.cross(ns));if(l<0||c+l>o)return null;let h=-a*ns.dot(Xf);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,r,s,o,a,c,l,h,u,f,d,g,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,f,d,g,v,x)}set(e,t,n,r,s,o,a,c,l,h,u,f,d,g,v,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Po.setFromMatrixColumn(e,0).length(),s=1/Po.setFromMatrixColumn(e,1).length(),o=1/Po.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($x,e,Zx)}lookAt(e,t,n){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),is.crossVectors(n,hi),is.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),is.crossVectors(n,hi)),is.normalize(),Rl.crossVectors(hi,is),r[0]=is.x,r[4]=Rl.x,r[8]=hi.x,r[1]=is.y,r[5]=Rl.y,r[9]=hi.y,r[2]=is.z,r[6]=Rl.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],x=n[10],p=n[14],b=n[3],T=n[7],m=n[11],y=n[15],_=r[0],E=r[4],A=r[8],w=r[12],S=r[1],P=r[5],R=r[9],C=r[13],D=r[2],B=r[6],L=r[10],J=r[14],$=r[3],ae=r[7],ce=r[11],fe=r[15];return s[0]=o*_+a*S+c*D+l*$,s[4]=o*E+a*P+c*B+l*ae,s[8]=o*A+a*R+c*L+l*ce,s[12]=o*w+a*C+c*J+l*fe,s[1]=h*_+u*S+f*D+d*$,s[5]=h*E+u*P+f*B+d*ae,s[9]=h*A+u*R+f*L+d*ce,s[13]=h*w+u*C+f*J+d*fe,s[2]=g*_+v*S+x*D+p*$,s[6]=g*E+v*P+x*B+p*ae,s[10]=g*A+v*R+x*L+p*ce,s[14]=g*w+v*C+x*J+p*fe,s[3]=b*_+T*S+m*D+y*$,s[7]=b*E+T*P+m*B+y*ae,s[11]=b*A+T*R+m*L+y*ce,s[15]=b*w+T*C+m*J+y*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],x=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+x*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-r*a*h-t*c*u+t*a*f+r*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],x=e[14],p=e[15],b=u*x*l-v*f*l+v*c*d-a*x*d-u*c*p+a*f*p,T=g*f*l-h*x*l-g*c*d+o*x*d+h*c*p-o*f*p,m=h*v*l-g*u*l+g*a*d-o*v*d-h*a*p+o*u*p,y=g*u*c-h*v*c-g*a*f+o*v*f+h*a*x-o*u*x,_=t*b+n*T+r*m+s*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return e[0]=b*E,e[1]=(v*f*s-u*x*s-v*r*d+n*x*d+u*r*p-n*f*p)*E,e[2]=(a*x*s-v*c*s+v*r*l-n*x*l-a*r*p+n*c*p)*E,e[3]=(u*c*s-a*f*s-u*r*l+n*f*l+a*r*d-n*c*d)*E,e[4]=T*E,e[5]=(h*x*s-g*f*s+g*r*d-t*x*d-h*r*p+t*f*p)*E,e[6]=(g*c*s-o*x*s-g*r*l+t*x*l+o*r*p-t*c*p)*E,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*E,e[8]=m*E,e[9]=(g*u*s-h*v*s-g*n*d+t*v*d+h*n*p-t*u*p)*E,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*p+t*a*p)*E,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=y*E,e[13]=(h*v*r-g*u*r+g*n*f-t*v*f-h*n*x+t*u*x)*E,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*x-t*a*x)*E,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,v=o*h,x=o*u,p=a*u,b=c*l,T=c*h,m=c*u,y=n.x,_=n.y,E=n.z;return r[0]=(1-(v+p))*y,r[1]=(d+m)*y,r[2]=(g-T)*y,r[3]=0,r[4]=(d-m)*_,r[5]=(1-(f+p))*_,r[6]=(x+b)*_,r[7]=0,r[8]=(g+T)*E,r[9]=(x-b)*E,r[10]=(1-(f+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Po.set(r[0],r[1],r[2]).length(),o=Po.set(r[4],r[5],r[6]).length(),a=Po.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Gi.copy(this);let l=1/s,h=1/o,u=1/a;return Gi.elements[0]*=l,Gi.elements[1]*=l,Gi.elements[2]*=l,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=u,Gi.elements[9]*=u,Gi.elements[10]*=u,t.setFromRotationMatrix(Gi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Wi,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===Wi)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===lc)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Wi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===Wi)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===lc)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Po=new X,Gi=new ft,$x=new X(0,0,0),Zx=new X(1,1,1),is=new X,Rl=new X,hi=new X,j0=new ft,Q0=new dn,Ln=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return j0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(j0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Q0.setFromEuler(this),this.setFromQuaternion(Q0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var uc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jx=0,em=new X,Io=new dn,Dr=new ft,Pl=new X,Ja=new X,Kx=new X,jx=new dn,tm=new X(1,0,0),nm=new X(0,1,0),im=new X(0,0,1),rm={type:"added"},Qx={type:"removed"},Do={type:"childadded",child:null},qf={type:"childremoved",child:null},At=class i extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Ln,n=new dn,r=new X(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new nt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.multiply(Io),this}rotateOnWorldAxis(e,t){return Io.setFromAxisAngle(e,t),this.quaternion.premultiply(Io),this}rotateX(e){return this.rotateOnAxis(tm,e)}rotateY(e){return this.rotateOnAxis(nm,e)}rotateZ(e){return this.rotateOnAxis(im,e)}translateOnAxis(e,t){return em.copy(e).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tm,e)}translateY(e){return this.translateOnAxis(nm,e)}translateZ(e){return this.translateOnAxis(im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pl.copy(e):Pl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dr.lookAt(Ja,Pl,this.up):Dr.lookAt(Pl,Ja,this.up),this.quaternion.setFromRotationMatrix(Dr),r&&(Dr.extractRotation(r.matrixWorld),Io.setFromRotationMatrix(Dr),this.quaternion.premultiply(Io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rm),Do.child=e,this.dispatchEvent(Do),Do.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qx),qf.child=e,this.dispatchEvent(qf),qf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rm),Do.child=e,this.dispatchEvent(Do),Do.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,Kx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,jx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};At.DEFAULT_UP=new X(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=new X,Lr=new X,Yf=new X,Ur=new X,Lo=new X,Uo=new X,sm=new X,$f=new X,Zf=new X,Jf=new X,Kf=new wt,jf=new wt,Qf=new wt,kr=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hi.subVectors(e,t),r.cross(Hi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Hi.subVectors(r,t),Lr.subVectors(n,t),Yf.subVectors(e,t);let o=Hi.dot(Hi),a=Hi.dot(Lr),c=Hi.dot(Yf),l=Lr.dot(Lr),h=Lr.dot(Yf),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ur)===null?!1:Ur.x>=0&&Ur.y>=0&&Ur.x+Ur.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Ur)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ur.x),c.addScaledVector(o,Ur.y),c.addScaledVector(a,Ur.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Kf.setScalar(0),jf.setScalar(0),Qf.setScalar(0),Kf.fromBufferAttribute(e,t),jf.fromBufferAttribute(e,n),Qf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Kf,s.x),o.addScaledVector(jf,s.y),o.addScaledVector(Qf,s.z),o}static isFrontFacing(e,t,n,r){return Hi.subVectors(n,t),Lr.subVectors(e,t),Hi.cross(Lr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Lr.subVectors(this.a,this.b),Hi.cross(Lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Lo.subVectors(r,n),Uo.subVectors(s,n),$f.subVectors(e,n);let c=Lo.dot($f),l=Uo.dot($f);if(c<=0&&l<=0)return t.copy(n);Zf.subVectors(e,r);let h=Lo.dot(Zf),u=Uo.dot(Zf);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Lo,o);Jf.subVectors(e,s);let d=Lo.dot(Jf),g=Uo.dot(Jf);if(g>=0&&d<=g)return t.copy(s);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Uo,a);let x=h*g-d*u;if(x<=0&&u-h>=0&&d-g>=0)return sm.subVectors(s,r),a=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(sm,a);let p=1/(x+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Lo,o).addScaledVector(Uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},p1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Il={h:0,s:0,l:0};function ed(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gt.workingColorSpace){if(e=Hx(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ed(o,s,e+1/3),this.g=ed(o,s,e),this.b=ed(o,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Dt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=p1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}copyLinearToSRGB(e){return this.r=Wo(e.r),this.g=Wo(e.g),this.b=Wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return gt.workingToColorSpace(In.copy(this),e),Math.round(lt(In.r*255,0,255))*65536+Math.round(lt(In.g*255,0,255))*256+Math.round(lt(In.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(In.copy(this),t);let n=In.r,r=In.g,s=In.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Dt){gt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,r=In.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Il);let n=Ff(rs.h,Il.h,t),r=Ff(rs.s,Il.s,t),s=Ff(rs.l,Il.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Xe;Xe.NAMES=p1;var ev=0,wi=class extends Nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=as(),this.name="",this.type="Material",this.blending=zs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=eh,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ql&&(n.blendSrc=this.blendSrc),this.blendDst!==eh&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qt=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new X,Dl=new Oe,tv=0,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ir(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ir(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ir(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ir(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ir(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nh&&(e.usage=this.usage),e}};var fc=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dc=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},nv=0,Mi=new ft,td=new At,ko=new X,ui=new sr,Ka=new sr,fn=new X,st=class i extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dd(e)?dc:fc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return td.lookAt(e),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ko).negate(),this.translate(ko.x,ko.y,ko.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ka.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(ui.min,Ka.min),ui.expandByPoint(fn),fn.addVectors(ui.max,Ka.max),ui.expandByPoint(fn)):(ui.expandByPoint(Ka.min),ui.expandByPoint(Ka.max))}ui.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)fn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(fn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)fn.fromBufferAttribute(a,l),c&&(ko.fromBufferAttribute(e,l),fn.add(ko)),r=Math.max(r,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new X,c[A]=new X;let l=new X,h=new X,u=new X,f=new Oe,d=new Oe,g=new Oe,v=new X,x=new X;function p(A,w,S){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(v),a[w].add(v),a[S].add(v),c[A].add(x),c[w].add(x),c[S].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,w=b.length;A<w;++A){let S=b[A],P=S.start,R=S.count;for(let C=P,D=P+R;C<D;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let T=new X,m=new X,y=new X,_=new X;function E(A){y.fromBufferAttribute(r,A),_.copy(y);let w=a[A];T.copy(w),T.sub(y.multiplyScalar(y.dot(w))).normalize(),m.crossVectors(_,w);let P=m.dot(c[A])<0?-1:1;o.setXYZW(A,T.x,T.y,T.z,P)}for(let A=0,w=b.length;A<w;++A){let S=b[A],P=S.start,R=S.count;for(let C=P,D=P+R;C<D;C+=3)E(e.getX(C+0)),E(e.getX(C+1)),E(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new X,s=new X,o=new X,a=new X,c=new X,l=new X,h=new X,u=new X;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),x=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,x=c.length;v<x;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},om=new ft,Ns=new Zo,Ll=new or,am=new X,Ul=new X,kl=new X,Fl=new X,nd=new X,Nl=new X,cm=new X,Ol=new X,ot=class extends At{constructor(e=new st,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Nl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(nd.fromBufferAttribute(u,e),o?Nl.addScaledVector(nd,h):Nl.addScaledVector(nd.sub(t),h))}t.add(Nl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(s),Ns.copy(e.ray).recast(e.near),!(Ll.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Ll,am)===null||Ns.origin.distanceToSquared(am)>(e.far-e.near)**2))&&(om.copy(s).invert(),Ns.copy(e.ray).applyMatrix4(om),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let x=f[g],p=o[x.materialIndex],b=Math.max(x.start,d.start),T=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let m=b,y=T;m<y;m+=3){let _=a.getX(m),E=a.getX(m+1),A=a.getX(m+2);r=Bl(this,p,e,n,l,h,u,_,E,A),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let x=g,p=v;x<p;x+=3){let b=a.getX(x),T=a.getX(x+1),m=a.getX(x+2);r=Bl(this,o,e,n,l,h,u,b,T,m),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let x=f[g],p=o[x.materialIndex],b=Math.max(x.start,d.start),T=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let m=b,y=T;m<y;m+=3){let _=m,E=m+1,A=m+2;r=Bl(this,p,e,n,l,h,u,_,E,A),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let x=g,p=v;x<p;x+=3){let b=x,T=x+1,m=x+2;r=Bl(this,o,e,n,l,h,u,b,T,m),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function iv(i,e,t,n,r,s,o,a){let c;if(e.side===Tn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Xi,a),c===null)return null;Ol.copy(a),Ol.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ol);return l<t.near||l>t.far?null:{distance:l,point:Ol.clone(),object:i}}function Bl(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Ul),i.getVertexPosition(c,kl),i.getVertexPosition(l,Fl);let h=iv(i,e,t,n,Ul,kl,Fl,cm);if(h){let u=new X;kr.getBarycoord(cm,Ul,kl,Fl,u),r&&(h.uv=kr.getInterpolatedAttribute(r,a,c,l,u,new Oe)),s&&(h.uv1=kr.getInterpolatedAttribute(s,a,c,l,u,new Oe)),o&&(h.normal=kr.getInterpolatedAttribute(o,a,c,l,u,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new X,materialIndex:0};kr.getNormal(Ul,kl,Fl,f.normal),h.face=f,h.barycoord=u}return h}var Un=class i extends st{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function g(v,x,p,b,T,m,y,_,E,A,w){let S=m/E,P=y/A,R=m/2,C=y/2,D=_/2,B=E+1,L=A+1,J=0,$=0,ae=new X;for(let ce=0;ce<L;ce++){let fe=ce*P-C;for(let se=0;se<B;se++){let pe=se*S-R;ae[v]=pe*b,ae[x]=fe*T,ae[p]=D,l.push(ae.x,ae.y,ae.z),ae[v]=0,ae[x]=0,ae[p]=_>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(se/E),u.push(1-ce/A),J+=1}}for(let ce=0;ce<A;ce++)for(let fe=0;fe<E;fe++){let se=f+fe+B*ce,pe=f+fe+B*(ce+1),ge=f+(fe+1)+B*(ce+1),de=f+(fe+1)+B*ce;c.push(se,pe,de),c.push(pe,ge,de),$+=6}a.addGroup(d,$,w),d+=$,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=Js(i[t]);for(let r in n)e[r]=n[r]}return e}function rv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ld(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var m1={clone:Js,merge:kn},sv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sv,this.fragmentShader=ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=rv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pc=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new X,lm=new Oe,hm=new Oe,Sn=class extends pc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ih*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ih*2*Math.atan(Math.tan(kf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,lm,hm),t.subVectors(hm,lm)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fo=-90,No=1,ah=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sn(Fo,No,e,t);r.layers=this.layers,this.add(r);let s=new Sn(Fo,No,e,t);s.layers=this.layers,this.add(s);let o=new Sn(Fo,No,e,t);o.layers=this.layers,this.add(o);let a=new Sn(Fo,No,e,t);a.layers=this.layers,this.add(a);let c=new Sn(Fo,No,e,t);c.layers=this.layers,this.add(c);let l=new Sn(Fo,No,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===lc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},mc=class extends Dn{constructor(e=[],t=$s,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ch=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new mc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Un(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Or});s.uniforms.tEquirect.value=t;let o=new ot(r,s),a=t.minFilter;return t.minFilter===wn&&(t.minFilter=jt),new ah(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Zt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},av={type:"move"},Jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),p=this._getHandJoint(l,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(av)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gc=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ko=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xn=new X,jo=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ir(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ir(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ir(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ir(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ir(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array),s=It(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qo=class extends wi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oo,ja=new X,Bo=new X,zo=new X,Vo=new Oe,Qa=new Oe,g1=new ft,zl=new X,ec=new X,Vl=new X,um=new Oe,id=new Oe,fm=new Oe,vc=class extends At{constructor(e=new Qo){if(super(),this.isSprite=!0,this.type="Sprite",Oo===void 0){Oo=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xc(t,5);Oo.setIndex([0,1,2,0,2,3]),Oo.setAttribute("position",new jo(n,3,0,!1)),Oo.setAttribute("uv",new jo(n,2,3,!1))}this.geometry=Oo,this.material=e,this.center=new Oe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bo.setFromMatrixScale(this.matrixWorld),g1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bo.multiplyScalar(-zo.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Gl(zl.set(-.5,-.5,0),zo,o,Bo,r,s),Gl(ec.set(.5,-.5,0),zo,o,Bo,r,s),Gl(Vl.set(.5,.5,0),zo,o,Bo,r,s),um.set(0,0),id.set(1,0),fm.set(1,1);let a=e.ray.intersectTriangle(zl,ec,Vl,!1,ja);if(a===null&&(Gl(ec.set(-.5,.5,0),zo,o,Bo,r,s),id.set(0,1),a=e.ray.intersectTriangle(zl,Vl,ec,!1,ja),a===null))return;let c=e.ray.origin.distanceTo(ja);c<e.near||c>e.far||t.push({distance:c,point:ja.clone(),uv:kr.getInterpolation(ja,zl,ec,Vl,um,id,fm,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Gl(i,e,t,n,r,s){Vo.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Qa.x=s*Vo.x-r*Vo.y,Qa.y=r*Vo.x+s*Vo.y):Qa.copy(Vo),i.copy(e),i.x+=Qa.x,i.y+=Qa.y,i.applyMatrix4(g1)}var fi=class extends Dn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=ni,h=ni,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class extends rt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Go=new ft,dm=new ft,Hl=[],pm=new sr,cv=new ft,tc=new ot,nc=new or,Mn=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,cv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Go),pm.copy(e.boundingBox).applyMatrix4(Go),this.boundingBox.union(pm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Go),nc.copy(e.boundingSphere).applyMatrix4(Go),this.boundingSphere.union(nc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(tc.geometry=this.geometry,tc.material=this.material,tc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nc.copy(this.boundingSphere),nc.applyMatrix4(n),e.ray.intersectsSphere(nc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Go),dm.multiplyMatrices(n,Go),tc.matrixWorld=dm,tc.raycast(e,Hl);for(let o=0,a=Hl.length;o<a;o++){let c=Hl[o];c.instanceId=s,c.object=this,t.push(c)}Hl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fi(new Float32Array(r*this.count),r,this.count,qh,Yi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rd=new X,lv=new X,hv=new nt,nr=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rd.subVectors(n,t).cross(lv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rd),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hv.getNormalMatrix(e),r=this.coplanarPoint(rd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new or,uv=new Oe(.5,.5),Wl=new X,ea=class{constructor(e=new nr,t=new nr,n=new nr,r=new nr,s=new nr,o=new nr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wi,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],v=s[9],x=s[10],p=s[11],b=s[12],T=s[13],m=s[14],y=s[15];if(r[0].setComponents(l-o,d-h,p-g,y-b).normalize(),r[1].setComponents(l+o,d+h,p+g,y+b).normalize(),r[2].setComponents(l+a,d+u,p+v,y+T).normalize(),r[3].setComponents(l-a,d-u,p-v,y-T).normalize(),n)r[4].setComponents(c,f,x,m).normalize(),r[5].setComponents(l-c,d-f,p-x,y-m).normalize();else if(r[4].setComponents(l-c,d-f,p-x,y-m).normalize(),t===Wi)r[5].setComponents(l+c,d+f,p+x,y+m).normalize();else if(t===lc)r[5].setComponents(c,f,x,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=uv.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wl.x=r.normal.x>0?e.max.x:e.min.x,Wl.y=r.normal.y>0?e.max.y:e.min.y,Wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ta=class extends wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lh=new X,hh=new X,mm=new ft,ic=new Zo,Xl=new or,sd=new X,gm=new X,uh=class extends At{constructor(e=new st,t=new ta){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)lh.fromBufferAttribute(t,r-1),hh.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=lh.distanceTo(hh);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(r),Xl.radius+=s,e.ray.intersectsSphere(Xl)===!1)return;mm.copy(r).invert(),ic.copy(e.ray).applyMatrix4(mm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,x=g-1;v<x;v+=l){let p=h.getX(v),b=h.getX(v+1),T=ql(this,e,ic,c,p,b,v);T&&t.push(T)}if(this.isLineLoop){let v=h.getX(g-1),x=h.getX(d),p=ql(this,e,ic,c,v,x,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,x=g-1;v<x;v+=l){let p=ql(this,e,ic,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=ql(this,e,ic,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ql(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(lh.fromBufferAttribute(a,r),hh.fromBufferAttribute(a,s),t.distanceSqToSegment(lh,hh,sd,gm)>n)return;sd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(sd);if(!(l<e.near||l>e.far))return{distance:l,point:gm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var xm=new X,vm=new X,yc=class extends uh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)xm.fromBufferAttribute(t,r),vm.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+xm.distanceTo(vm);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fh=class extends wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ym=new ft,md=new Zo,Yl=new or,$l=new X,Hs=class extends At{constructor(e=new st,t=new fh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(r),Yl.radius+=s,e.ray.intersectsSphere(Yl)===!1)return;ym.copy(r).invert(),md.copy(e.ray).applyMatrix4(ym);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let x=l.getX(g);$l.fromBufferAttribute(u,x),_m($l,x,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)$l.fromBufferAttribute(u,g),_m($l,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function _m(i,e,t,n,r,s,o){let a=md.distanceSqToPoint(i);if(a<t){let c=new X;md.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var mn=class extends Dn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ws=class extends Dn{constructor(e,t,n=cr,r,s,o,a=ni,c=ni,l,h=Xo,u=1){if(h!==Xo&&h!==ca)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_c=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ls=class i extends st{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,v=[],x=n/2,p=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function b(){let m=new X,y=new X,_=0,E=(t-e)/n;for(let A=0;A<=s;A++){let w=[],S=A/s,P=S*(t-e)+e;for(let R=0;R<=r;R++){let C=R/r,D=C*c+a,B=Math.sin(D),L=Math.cos(D);y.x=P*B,y.y=-S*n+x,y.z=P*L,u.push(y.x,y.y,y.z),m.set(B,E,L).normalize(),f.push(m.x,m.y,m.z),d.push(C,1-S),w.push(g++)}v.push(w)}for(let A=0;A<r;A++)for(let w=0;w<s;w++){let S=v[w][A],P=v[w+1][A],R=v[w+1][A+1],C=v[w][A+1];(e>0||w!==0)&&(h.push(S,P,C),_+=3),(t>0||w!==s-1)&&(h.push(P,R,C),_+=3)}l.addGroup(p,_,0),p+=_}function T(m){let y=g,_=new Oe,E=new X,A=0,w=m===!0?e:t,S=m===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,x*S,0),f.push(0,S,0),d.push(.5,.5),g++;let P=g;for(let R=0;R<=r;R++){let D=R/r*c+a,B=Math.cos(D),L=Math.sin(D);E.x=w*L,E.y=x*S,E.z=w*B,u.push(E.x,E.y,E.z),f.push(0,S,0),_.x=B*.5+.5,_.y=L*.5*S+.5,d.push(_.x,_.y),g++}for(let R=0;R<r;R++){let C=y+R,D=P+R;m===!0?h.push(D,D+1,C):h.push(D+1,D,C),A+=3}l.addGroup(p,A,m===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Oe:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,r=[],s=[],o=[],a=new X,c=new ft;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new X)}s[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(lt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(lt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bc=class extends Ei{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Oe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dh=class extends bc{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ud(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Zl=new X,od=new Ud,ad=new Ud,cd=new Ud,di=class extends Ei{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Zl.subVectors(r[0],r[1]).add(r[0]),l=Zl);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Zl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Zl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),x<1e-4&&(x=v),od.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,x),ad.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,x),cd.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,x)}else this.curveType==="catmullrom"&&(od.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ad.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),cd.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(od.calc(c),ad.calc(c),cd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bm(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function fv(i,e){let t=1-i;return t*t*e}function dv(i,e){return 2*(1-i)*i*e}function pv(i,e){return i*i*e}function sc(i,e,t,n){return fv(i,e)+dv(i,t)+pv(i,n)}function mv(i,e){let t=1-i;return t*t*t*e}function gv(i,e){let t=1-i;return 3*t*t*i*e}function xv(i,e){return 3*(1-i)*i*i*e}function vv(i,e){return i*i*i*e}function oc(i,e,t,n,r){return mv(i,e)+gv(i,t)+xv(i,n)+vv(i,r)}var ph=class extends Ei{constructor(e=new Oe,t=new Oe,n=new Oe,r=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Oe){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(oc(e,r.x,s.x,o.x,a.x),oc(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mh=class extends Ei{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(oc(e,r.x,s.x,o.x,a.x),oc(e,r.y,s.y,o.y,a.y),oc(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gh=class extends Ei{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xh=class extends Ei{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends Ei{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(sc(e,r.x,s.x,o.x),sc(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends Ei{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(sc(e,r.x,s.x,o.x),sc(e,r.y,s.y,o.y),sc(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yh=class extends Ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(bm(a,c.x,l.x,h.x,u.x),bm(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Oe().fromArray(r))}return this}},yv=Object.freeze({__proto__:null,ArcCurve:dh,CatmullRomCurve3:di,CubicBezierCurve:ph,CubicBezierCurve3:mh,EllipseCurve:bc,LineCurve:gh,LineCurve3:xh,QuadraticBezierCurve:vh,QuadraticBezierCurve3:Sc,SplineCurve:yh});var hs=class i extends st{constructor(e=[new Oe(0,-.5),new Oe(.5,0),new Oe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=lt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new X,f=new Oe,d=new X,g=new X,v=new X,x=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:x=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-x,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:x=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-x,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let b=0;b<=t;b++){let T=n+b*h*r,m=Math.sin(T),y=Math.cos(T);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*m,u.y=e[_].y,u.z=e[_].x*y,o.push(u.x,u.y,u.z),f.x=b/t,f.y=_/(e.length-1),a.push(f.x,f.y);let E=c[3*_+0]*m,A=c[3*_+1],w=c[3*_+0]*y;l.push(E,A,w)}}for(let b=0;b<t;b++)for(let T=0;T<e.length-1;T++){let m=T+b*e.length,y=m,_=m+e.length,E=m+e.length+1,A=m+1;s.push(y,_,A),s.push(E,A,_)}this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Gt=class i extends st{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],v=[],x=[];for(let p=0;p<h;p++){let b=p*f-o;for(let T=0;T<l;T++){let m=T*u-s;g.push(m,-b,0),v.push(0,0,1),x.push(T/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let T=b+l*p,m=b+l*(p+1),y=b+1+l*(p+1),_=b+1+l*p;d.push(T,m,_),d.push(m,y,_)}this.setIndex(d),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var gn=class i extends st{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new X,f=new X,d=[],g=[],v=[],x=[];for(let p=0;p<=n;p++){let b=[],T=p/n,m=0;p===0&&o===0?m=.5/t:p===n&&c===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let _=y/t;u.x=-e*Math.cos(r+_*s)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(r+_*s)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),x.push(_+m,1-T),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let T=h[p][b+1],m=h[p][b],y=h[p+1][b],_=h[p+1][b+1];(p!==0||o>0)&&d.push(T,m,_),(p!==n-1||c<Math.PI)&&d.push(m,y,_)}this.setIndex(d),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var St=class i extends st{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new X,u=new X,f=new X;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let v=g/r*s,x=d/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(v),u.y=(e+t*Math.cos(x))*Math.sin(v),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let v=(r+1)*d+g-1,x=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,b=(r+1)*d+g;o.push(v,x,b),o.push(x,p,b)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var us=class i extends st{constructor(e=new Sc(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,c=new X,l=new Oe,h=new X,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function v(){for(let T=0;T<t;T++)x(T);x(s===!1?t:0),b(),p()}function x(T){h=e.getPointAt(T/t,h);let m=o.normals[T],y=o.binormals[T];for(let _=0;_<=r;_++){let E=_/r*Math.PI*2,A=Math.sin(E),w=-Math.cos(E);c.x=w*m.x+A*y.x,c.y=w*m.y+A*y.y,c.z=w*m.z+A*y.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let T=1;T<=t;T++)for(let m=1;m<=r;m++){let y=(r+1)*(T-1)+(m-1),_=(r+1)*T+(m-1),E=(r+1)*T+m,A=(r+1)*(T-1)+m;g.push(y,_,A),g.push(_,E,A)}}function b(){for(let T=0;T<=t;T++)for(let m=0;m<=r;m++)l.x=T/t,l.y=m/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new yv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Mt=class extends wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mc=class extends wi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_h=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bh=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _v(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sh=class extends Xs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case fd:s=e,a=2*t-n;break;case dd:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fd:o=e,c=2*n-t;break;case dd:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),v=g*g,x=v*g,p=-f*x+2*f*v-f*g,b=(1+f)*x+(-1.5-2*f)*v+(-.5+f)*g+1,T=(-1-d)*x+(1.5+d)*v+.5*g,m=d*x-d*v;for(let y=0;y!==a;++y)s[y]=p*o[h+y]+b*o[l+y]+T*o[c+y]+m*o[u+y];return s}},Mh=class extends Xs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Th=class extends Xs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jl(t,this.TimeBufferType),this.values=Jl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jl(e.times,Array),values:Jl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ac:t=this.InterpolantFactoryMethodDiscrete;break;case th:t=this.InterpolantFactoryMethodLinear;break;case Kl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ac;case this.InterpolantFactoryMethodLinear:return th;case this.InterpolantFactoryMethodSmooth:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&_v(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Kl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=th;var fs=class extends pi{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ac;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends pi{constructor(e,t,n,r){super(e,t,n,r)}};wh.prototype.ValueTypeName="color";var Eh=class extends pi{constructor(e,t,n,r){super(e,t,n,r)}};Eh.prototype.ValueTypeName="number";var Ah=class extends Xs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)dn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Tc=class extends pi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}};Tc.prototype.ValueTypeName="quaternion";Tc.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends pi{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ac;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ch=class extends pi{constructor(e,t,n,r){super(e,t,n,r)}};Ch.prototype.ValueTypeName="vector";var jl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Rh=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},x1=new Rh,na=class{constructor(e){this.manager=e!==void 0?e:x1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=new WeakMap,Ph=class extends na{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=jl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Ho.get(o);u===void 0&&(u=[],Ho.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=qo("img");function c(){h(),t&&t(this);let u=Ho.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ho.delete(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),jl.remove(`image:${e}`);let f=Ho.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Ho.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jl.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var qs=class extends na{constructor(e){super(e)}load(e,t,n,r){let s=new Dn,o=new Ph(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ia=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wc=class extends ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ld=new ft,Sm=new X,Mm=new X,Ih=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=qi,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Sm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sm),Mm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mm),t.updateMatrixWorld(),ld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ld,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Tm=new ft,rc=new X,hd=new X,gd=class extends Ih{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Oe(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),rc.setFromMatrixPosition(e.matrixWorld),n.position.copy(rc),hd.copy(n.position),hd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hd),n.updateMatrixWorld(),r.makeTranslation(-rc.x,-rc.y,-rc.z),Tm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tm,n.coordinateSystem,n.reversedDepth)}},Ec=class extends ia{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new gd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ys=class extends pc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xd=class extends Ih{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ac=class extends ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new xd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ai=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Dh=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var kd="\\[\\]\\.:\\/",bv=new RegExp("["+kd+"]","g"),Fd="[^"+kd+"]",Sv="[^"+kd.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",Fd),Tv=/(WCOD+)?/.source.replace("WCOD",Sv),wv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fd),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fd),Av=new RegExp("^"+Mv+Tv+wv+Ev+"$"),Cv=["material","materials","bones","map"],vd=class{constructor(e,t,n){let r=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bv,"")}static parseTrackName(e){let t=Av.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Cv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=vd;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);function Nd(i,e,t,n){let r=Rv(n);switch(t){case Ad:return i*e;case qh:return i*e/r.components*r.byteLength;case Yh:return i*e/r.components*r.byteLength;case Rd:return i*e*2/r.components*r.byteLength;case $h:return i*e*2/r.components*r.byteLength;case Cd:return i*e*3/r.components*r.byteLength;case Yn:return i*e*4/r.components*r.byteLength;case Zh:return i*e*4/r.components*r.byteLength;case Ic:case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kh:case Qh:return Math.max(i,16)*Math.max(e,8)/4;case Jh:case jh:return Math.max(i,8)*Math.max(e,8)/2;case eu:case tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ru:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case su:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ou:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case au:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case du:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xu:case vu:case yu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _u:case bu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Su:case Mu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rv(i){switch(i){case qi:case Md:return{byteLength:1,components:1};case sa:case Td:case oa:return{byteLength:2,components:1};case Wh:case Xh:return{byteLength:2,components:4};case cr:case Hh:case Yi:return{byteLength:4,components:1};case wd:case Ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function V1(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Uv(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var kv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fv=`#ifdef USE_ALPHAHASH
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
#endif`,Nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vv=`#ifdef USE_AOMAP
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
#endif`,Gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hv=`#ifdef USE_BATCHING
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
#endif`,Wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$v=`#ifdef USE_IRIDESCENCE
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
#endif`,Zv=`#ifdef USE_BUMPMAP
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
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ry=`#define PI 3.141592653589793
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
} // validated`,sy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,oy=`vec3 transformedNormal = objectNormal;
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
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",fy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_y=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,by=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sy=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ey=`uniform bool receiveShadow;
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
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dy=`PhysicalMaterial material;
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
#endif`,Ly=`struct PhysicalMaterial {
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
}`,Uy=`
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
#endif`,ky=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wy=`#if defined( USE_POINTS_UV )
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
#endif`,Xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$y=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ky=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i2=`#ifdef USE_NORMALMAP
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
#endif`,r2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y2=`float getShadowMask() {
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
}`,_2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b2=`#ifdef USE_SKINNING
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
#endif`,S2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M2=`#ifdef USE_SKINNING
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
#endif`,T2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C2=`#ifdef USE_TRANSMISSION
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
#endif`,R2=`#ifdef USE_TRANSMISSION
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
#endif`,P2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k2=`uniform sampler2D t2D;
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
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z2=`#include <common>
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
}`,V2=`#if DEPTH_PACKING == 3200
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
}`,G2=`#define DISTANCE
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
}`,H2=`#define DISTANCE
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
}`,W2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q2=`uniform float scale;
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
}`,Y2=`uniform vec3 diffuse;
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
}`,$2=`#include <common>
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
}`,Z2=`uniform vec3 diffuse;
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
}`,J2=`#define LAMBERT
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
}`,K2=`#define LAMBERT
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
}`,j2=`#define MATCAP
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
}`,Q2=`#define MATCAP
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
}`,e_=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,r_=`#define STANDARD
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
}`,s_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,a_=`#define TOON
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
}`,c_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,f_=`uniform float rotation;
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
}`,d_=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:kv,alphahash_pars_fragment:Fv,alphamap_fragment:Nv,alphamap_pars_fragment:Ov,alphatest_fragment:Bv,alphatest_pars_fragment:zv,aomap_fragment:Vv,aomap_pars_fragment:Gv,batching_pars_vertex:Hv,batching_vertex:Wv,begin_vertex:Xv,beginnormal_vertex:qv,bsdfs:Yv,iridescence_fragment:$v,bumpmap_pars_fragment:Zv,clipping_planes_fragment:Jv,clipping_planes_pars_fragment:Kv,clipping_planes_pars_vertex:jv,clipping_planes_vertex:Qv,color_fragment:ey,color_pars_fragment:ty,color_pars_vertex:ny,color_vertex:iy,common:ry,cube_uv_reflection_fragment:sy,defaultnormal_vertex:oy,displacementmap_pars_vertex:ay,displacementmap_vertex:cy,emissivemap_fragment:ly,emissivemap_pars_fragment:hy,colorspace_fragment:uy,colorspace_pars_fragment:fy,envmap_fragment:dy,envmap_common_pars_fragment:py,envmap_pars_fragment:my,envmap_pars_vertex:gy,envmap_physical_pars_fragment:Ay,envmap_vertex:xy,fog_vertex:vy,fog_pars_vertex:yy,fog_fragment:_y,fog_pars_fragment:by,gradientmap_pars_fragment:Sy,lightmap_pars_fragment:My,lights_lambert_fragment:Ty,lights_lambert_pars_fragment:wy,lights_pars_begin:Ey,lights_toon_fragment:Cy,lights_toon_pars_fragment:Ry,lights_phong_fragment:Py,lights_phong_pars_fragment:Iy,lights_physical_fragment:Dy,lights_physical_pars_fragment:Ly,lights_fragment_begin:Uy,lights_fragment_maps:ky,lights_fragment_end:Fy,logdepthbuf_fragment:Ny,logdepthbuf_pars_fragment:Oy,logdepthbuf_pars_vertex:By,logdepthbuf_vertex:zy,map_fragment:Vy,map_pars_fragment:Gy,map_particle_fragment:Hy,map_particle_pars_fragment:Wy,metalnessmap_fragment:Xy,metalnessmap_pars_fragment:qy,morphinstance_vertex:Yy,morphcolor_vertex:$y,morphnormal_vertex:Zy,morphtarget_pars_vertex:Jy,morphtarget_vertex:Ky,normal_fragment_begin:jy,normal_fragment_maps:Qy,normal_pars_fragment:e2,normal_pars_vertex:t2,normal_vertex:n2,normalmap_pars_fragment:i2,clearcoat_normal_fragment_begin:r2,clearcoat_normal_fragment_maps:s2,clearcoat_pars_fragment:o2,iridescence_pars_fragment:a2,opaque_fragment:c2,packing:l2,premultiplied_alpha_fragment:h2,project_vertex:u2,dithering_fragment:f2,dithering_pars_fragment:d2,roughnessmap_fragment:p2,roughnessmap_pars_fragment:m2,shadowmap_pars_fragment:g2,shadowmap_pars_vertex:x2,shadowmap_vertex:v2,shadowmask_pars_fragment:y2,skinbase_vertex:_2,skinning_pars_vertex:b2,skinning_vertex:S2,skinnormal_vertex:M2,specularmap_fragment:T2,specularmap_pars_fragment:w2,tonemapping_fragment:E2,tonemapping_pars_fragment:A2,transmission_fragment:C2,transmission_pars_fragment:R2,uv_pars_fragment:P2,uv_pars_vertex:I2,uv_vertex:D2,worldpos_vertex:L2,background_vert:U2,background_frag:k2,backgroundCube_vert:F2,backgroundCube_frag:N2,cube_vert:O2,cube_frag:B2,depth_vert:z2,depth_frag:V2,distanceRGBA_vert:G2,distanceRGBA_frag:H2,equirect_vert:W2,equirect_frag:X2,linedashed_vert:q2,linedashed_frag:Y2,meshbasic_vert:$2,meshbasic_frag:Z2,meshlambert_vert:J2,meshlambert_frag:K2,meshmatcap_vert:j2,meshmatcap_frag:Q2,meshnormal_vert:e_,meshnormal_frag:t_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:r_,meshphysical_frag:s_,meshtoon_vert:o_,meshtoon_frag:a_,points_vert:c_,points_frag:l_,shadow_vert:h_,shadow_frag:u_,sprite_vert:f_,sprite_frag:d_},ke={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},lr={basic:{uniforms:kn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:kn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:kn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:kn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:kn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:kn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:kn([ke.points,ke.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:kn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:kn([ke.common,ke.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:kn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:kn([ke.sprite,ke.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:kn([ke.common,ke.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:kn([ke.lights,ke.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};lr.physical={uniforms:kn([lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var wu={r:0,b:0,g:0},Ks=new Ln,p_=new ft;function m_(i,e,t,n,r,s,o){let a=new Xe(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(T){let m=T.isScene===!0?T.background:null;return m&&m.isTexture&&(m=(T.backgroundBlurriness>0?t:e).get(m)),m}function v(T){let m=!1,y=g(T);y===null?p(a,c):y&&y.isColor&&(p(y,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,m){let y=g(m);y&&(y.isCubeTexture||y.mapping===Rc)?(h===void 0&&(h=new ot(new Un(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Js(lr.backgroundCube.uniforms),vertexShader:lr.backgroundCube.vertexShader,fragmentShader:lr.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ks.copy(m.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(Ks)),h.material.toneMapped=gt.getTransfer(y.colorSpace)!==Et,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ot(new Gt(2,2),new bt({name:"BackgroundMaterial",uniforms:Js(lr.background.uniforms),vertexShader:lr.background.vertexShader,fragmentShader:lr.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=gt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,m){T.getRGB(wu,Ld(i)),n.buffers.color.setClear(wu.r,wu.g,wu.b,m,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,m=1){a.set(T),c=m,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:v,addToRenderList:x,dispose:b}}function g_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(S,P,R,C,D){let B=!1,L=u(C,R,P);s!==L&&(s=L,l(s.object)),B=d(S,C,R,D),B&&g(S,C,R,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,m(S,P,R,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,P,R){let C=R.wireframe===!0,D=n[S.id];D===void 0&&(D={},n[S.id]=D);let B=D[P.id];B===void 0&&(B={},D[P.id]=B);let L=B[C];return L===void 0&&(L=f(c()),B[C]=L),L}function f(S){let P=[],R=[],C=[];for(let D=0;D<t;D++)P[D]=0,R[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:C,object:S,attributes:{},index:null}}function d(S,P,R,C){let D=s.attributes,B=P.attributes,L=0,J=R.getAttributes();for(let $ in J)if(J[$].location>=0){let ce=D[$],fe=B[$];if(fe===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),ce===void 0||ce.attribute!==fe||fe&&ce.data!==fe.data)return!0;L++}return s.attributesNum!==L||s.index!==C}function g(S,P,R,C){let D={},B=P.attributes,L=0,J=R.getAttributes();for(let $ in J)if(J[$].location>=0){let ce=B[$];ce===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor));let fe={};fe.attribute=ce,ce&&ce.data&&(fe.data=ce.data),D[$]=fe,L++}s.attributes=D,s.attributesNum=L,s.index=C}function v(){let S=s.newAttributes;for(let P=0,R=S.length;P<R;P++)S[P]=0}function x(S){p(S,0)}function p(S,P){let R=s.newAttributes,C=s.enabledAttributes,D=s.attributeDivisors;R[S]=1,C[S]===0&&(i.enableVertexAttribArray(S),C[S]=1),D[S]!==P&&(i.vertexAttribDivisor(S,P),D[S]=P)}function b(){let S=s.newAttributes,P=s.enabledAttributes;for(let R=0,C=P.length;R<C;R++)P[R]!==S[R]&&(i.disableVertexAttribArray(R),P[R]=0)}function T(S,P,R,C,D,B,L){L===!0?i.vertexAttribIPointer(S,P,R,D,B):i.vertexAttribPointer(S,P,R,C,D,B)}function m(S,P,R,C){v();let D=C.attributes,B=R.getAttributes(),L=P.defaultAttributeValues;for(let J in B){let $=B[J];if($.location>=0){let ae=D[J];if(ae===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ae!==void 0){let ce=ae.normalized,fe=ae.itemSize,se=e.get(ae);if(se===void 0)continue;let pe=se.buffer,ge=se.type,de=se.bytesPerElement,q=ge===i.INT||ge===i.UNSIGNED_INT||ae.gpuType===Hh;if(ae.isInterleavedBufferAttribute){let K=ae.data,re=K.stride,oe=ae.offset;if(K.isInstancedInterleavedBuffer){for(let he=0;he<$.locationSize;he++)p($.location+he,K.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<$.locationSize;he++)x($.location+he);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let he=0;he<$.locationSize;he++)T($.location+he,fe/$.locationSize,ge,ce,re*de,(oe+fe/$.locationSize*he)*de,q)}else{if(ae.isInstancedBufferAttribute){for(let K=0;K<$.locationSize;K++)p($.location+K,ae.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let K=0;K<$.locationSize;K++)x($.location+K);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let K=0;K<$.locationSize;K++)T($.location+K,fe/$.locationSize,ge,ce,fe*de,fe/$.locationSize*K*de,q)}}else if(L!==void 0){let ce=L[J];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv($.location,ce);break;case 3:i.vertexAttrib3fv($.location,ce);break;case 4:i.vertexAttrib4fv($.location,ce);break;default:i.vertexAttrib1fv($.location,ce)}}}}b()}function y(){A();for(let S in n){let P=n[S];for(let R in P){let C=P[R];for(let D in C)h(C[D].object),delete C[D];delete P[R]}delete n[S]}}function _(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let R in P){let C=P[R];for(let D in C)h(C[D].object),delete C[D];delete P[R]}delete n[S.id]}function E(S){for(let P in n){let R=n[P];if(R[S.id]===void 0)continue;let C=R[S.id];for(let D in C)h(C[D].object),delete C[D];delete R[S.id]}}function A(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:x,disableUnusedAttributes:b}}function x_(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function v_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Yn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==qi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Yi&&!A)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:m,vertexTextures:y,maxSamples:_}}function y_(i){let e=this,t=null,n=0,r=!1,s=!1,o=new nr,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!x)s?h(null):l();else{let b=s?0:n,T=b*4,m=p.clippingState||null;c.value=m,m=h(g,f,T,d);for(let y=0;y!==T;++y)m[y]=t[y];p.clippingState=m,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=c.value,g!==!0||x===null){let p=d+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<p)&&(x=new Float32Array(p));for(let T=0,m=d;T!==v;++T,m+=4)o.copy(u[T]).applyMatrix4(b,a),o.normal.toArray(x,m),x[m+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function __(i){let e=new WeakMap;function t(o,a){return a===ra?o.mapping=$s:a===Vh&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ra||a===Vh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ch(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ha=4,v1=[.125,.215,.35,.446,.526,.582],eo=20,Od=new Ys,y1=new Xe,Bd=null,zd=0,Vd=0,Gd=!1,Qs=(1+Math.sqrt(5))/2,la=1/Qs,_1=[new X(-Qs,la,0),new X(Qs,la,0),new X(-la,0,Qs),new X(la,0,Qs),new X(0,Qs,-la),new X(0,Qs,la),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],b_=new X,Cu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=b_}=s;Bd=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Vd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=M1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bd,zd,Vd),this._renderer.xr.enabled=Gd,e.scissorTest=!1,Eu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bd=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Vd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:oa,format:Yn,colorSpace:Gs,depthBuffer:!1},r=b1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=b1(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S_(s)),this._blurMaterial=M_(s,e,t)}return r}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,Od)}_sceneToCubeUV(e,t,n,r,s){let c=new Sn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(y1),u.toneMapping=Br,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new Qt({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),x=new ot(new Un,v),p=!1,b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,p=!0):(v.color.copy(y1),p=!0);for(let T=0;T<6;T++){let m=T%3;m===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[T],s.y,s.z)):m===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[T]));let y=this._cubeSize;Eu(r,m*y,T>2?y:0,y,y),u.setRenderTarget(r),p&&u.render(x,c),u.render(e,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===$s||e.mapping===Zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=M1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Eu(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Od)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_1[(r-s-1)%_1.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ot(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*eo-1),v=s/g,x=isFinite(s)?1+Math.floor(h*v):eo;x>eo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${eo}`);let p=[],b=0;for(let E=0;E<eo;++E){let A=E/v,w=Math.exp(-A*A/2);p.push(w),E===0?b+=w:E<x&&(b+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;let m=this._sizeLods[r],y=3*m*(r>T-ha?r-T+ha:0),_=4*(this._cubeSize-m);Eu(t,y,_,3*m,2*m),c.setRenderTarget(t),c.render(u,Od)}};function S_(i){let e=[],t=[],n=[],r=i,s=i-ha+1+v1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-ha?c=v1[o-i+ha-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,x=2,p=1,b=new Float32Array(v*g*d),T=new Float32Array(x*g*d),m=new Float32Array(p*g*d);for(let _=0;_<d;_++){let E=_%3*2/3-1,A=_>2?0:-1,w=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];b.set(w,v*g*_),T.set(f,x*g*_);let S=[_,_,_,_,_,_];m.set(S,p*g*_)}let y=new st;y.setAttribute("position",new rt(b,v)),y.setAttribute("uv",new rt(T,x)),y.setAttribute("faceIndex",new rt(m,p)),e.push(y),r>ha&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function b1(i,e,t){let n=new Ti(i,e,t);return n.texture.mapping=Rc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function M_(i,e,t){let n=new Float32Array(eo),r=new X(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:eo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:jd(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function S1(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jd(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function M1(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function jd(){return`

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
	`}function T_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ra||c===Vh,h=c===$s||c===Zs;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Cu(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Cu(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function w_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Yo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function E_(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let T=0,m=b.length;T<m;T+=3){let y=b[T+0],_=b[T+1],E=b[T+2];f.push(y,_,_,E,E,y)}}else if(g!==void 0){let b=g.array;v=g.version;for(let T=0,m=b.length/3-1;T<m;T+=3){let y=T+0,_=T+1,E=T+2;f.push(y,_,_,E,E,y)}}else return;let x=new(Dd(f)?dc:fc)(f,1);x.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,x)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function A_(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let x=0;for(let p=0;p<g;p++)x+=d[p];t.update(x,n,1)}function u(f,d,g,v){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*v[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function C_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function R_(i,e,t){let n=new WeakMap,r=new wt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let m=a.attributes.position.count*T,y=1;m>e.maxTextureSize&&(y=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let _=new Float32Array(m*y*4*u),E=new hc(_,m,y,u);E.type=Yi,E.needsUpdate=!0;let A=T*4;for(let S=0;S<u;S++){let P=x[S],R=p[S],C=b[S],D=m*y*4*S;for(let B=0;B<P.count;B++){let L=B*A;d===!0&&(r.fromBufferAttribute(P,B),_[D+L+0]=r.x,_[D+L+1]=r.y,_[D+L+2]=r.z,_[D+L+3]=0),g===!0&&(r.fromBufferAttribute(R,B),_[D+L+4]=r.x,_[D+L+5]=r.y,_[D+L+6]=r.z,_[D+L+7]=0),v===!0&&(r.fromBufferAttribute(C,B),_[D+L+8]=r.x,_[D+L+9]=r.y,_[D+L+10]=r.z,_[D+L+11]=C.itemSize===4?r.w:1)}}f={count:u,texture:E,size:new Oe(m,y)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function P_(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var G1=new Dn,T1=new Ws(1,1),H1=new hc,W1=new oh,X1=new mc,w1=[],E1=[],A1=new Float32Array(16),C1=new Float32Array(9),R1=new Float32Array(4);function fa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=w1[r];if(s===void 0&&(s=new Float32Array(r),w1[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pu(i,e){let t=E1[e];t===void 0&&(t=new Int32Array(e),E1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function k_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;R1.set(n),i.uniformMatrix2fv(this.addr,!1,R1),on(t,n)}}function F_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;C1.set(n),i.uniformMatrix3fv(this.addr,!1,C1),on(t,n)}}function N_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;A1.set(n),i.uniformMatrix4fv(this.addr,!1,A1),on(t,n)}}function O_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function G_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function q_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(T1.compareFunction=Pd,s=T1):s=G1,t.setTexture2D(e||s,r)}function Y_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||W1,r)}function $_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||X1,r)}function Z_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||H1,r)}function J_(i){switch(i){case 5126:return I_;case 35664:return D_;case 35665:return L_;case 35666:return U_;case 35674:return k_;case 35675:return F_;case 35676:return N_;case 5124:case 35670:return O_;case 35667:case 35671:return B_;case 35668:case 35672:return z_;case 35669:case 35673:return V_;case 5125:return G_;case 36294:return H_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Z_}}function K_(i,e){i.uniform1fv(this.addr,e)}function j_(i,e){let t=fa(e,this.size,2);i.uniform2fv(this.addr,t)}function Q_(i,e){let t=fa(e,this.size,3);i.uniform3fv(this.addr,t)}function eb(i,e){let t=fa(e,this.size,4);i.uniform4fv(this.addr,t)}function tb(i,e){let t=fa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nb(i,e){let t=fa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ib(i,e){let t=fa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rb(i,e){i.uniform1iv(this.addr,e)}function sb(i,e){i.uniform2iv(this.addr,e)}function ob(i,e){i.uniform3iv(this.addr,e)}function ab(i,e){i.uniform4iv(this.addr,e)}function cb(i,e){i.uniform1uiv(this.addr,e)}function lb(i,e){i.uniform2uiv(this.addr,e)}function hb(i,e){i.uniform3uiv(this.addr,e)}function ub(i,e){i.uniform4uiv(this.addr,e)}function fb(i,e,t){let n=this.cache,r=e.length,s=Pu(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||G1,s[o])}function db(i,e,t){let n=this.cache,r=e.length,s=Pu(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||W1,s[o])}function pb(i,e,t){let n=this.cache,r=e.length,s=Pu(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||X1,s[o])}function mb(i,e,t){let n=this.cache,r=e.length,s=Pu(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||H1,s[o])}function gb(i){switch(i){case 5126:return K_;case 35664:return j_;case 35665:return Q_;case 35666:return eb;case 35674:return tb;case 35675:return nb;case 35676:return ib;case 5124:case 35670:return rb;case 35667:case 35671:return sb;case 35668:case 35672:return ob;case 35669:case 35673:return ab;case 5125:return cb;case 36294:return lb;case 36295:return hb;case 36296:return ub;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return pb;case 36289:case 36303:case 36311:case 36292:return mb}}var Wd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=J_(t.type)}},Xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gb(t.type)}},qd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Hd=/(\w+)(\])?(\[|\.)?/g;function P1(i,e){i.seq.push(e),i.map[e.id]=e}function xb(i,e,t){let n=i.name,r=n.length;for(Hd.lastIndex=0;;){let s=Hd.exec(n),o=Hd.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){P1(t,l===void 0?new Wd(a,i,e):new Xd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new qd(a),P1(t,u)),t=u}}}var ua=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);xb(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function I1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vb=37297,yb=0;function _b(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var D1=new nt;function bb(i){gt._getMatrix(D1,gt.workingColorSpace,i);let e=`mat3( ${D1.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case cc:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function L1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+_b(i.getShaderSource(e),a)}else return s}function Sb(i,e){let t=bb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mb(i,e){let t;switch(e){case $m:t="Linear";break;case Zm:t="Reinhard";break;case Jm:t="Cineon";break;case Km:t="ACESFilmic";break;case Qm:t="AgX";break;case e1:t="Neutral";break;case jm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Au=new X;function Tb(){gt.getLuminanceCoefficients(Au);let i=Au.x.toFixed(4),e=Au.y.toFixed(4),t=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kc).join(`
`)}function Eb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ab(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function kc(i){return i!==""}function U1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function k1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(i){return i.replace(Cb,Pb)}var Rb=new Map;function Pb(i,e){let t=at[e];if(t===void 0){let n=Rb.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yd(t)}var Ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F1(i){return i.replace(Ib,Db)}function Db(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function N1(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Lb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Am?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ar&&(e="SHADOWMAP_TYPE_VSM"),e}function Ub(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case Zs:e="ENVMAP_TYPE_CUBE";break;case Rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zs&&(e="ENVMAP_MODE_REFRACTION"),e}function Fb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zh:e="ENVMAP_BLENDING_MULTIPLY";break;case qm:e="ENVMAP_BLENDING_MIX";break;case Ym:e="ENVMAP_BLENDING_ADD";break}return e}function Nb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ob(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Lb(t),l=Ub(t),h=kb(t),u=Fb(t),f=Nb(t),d=wb(t),g=Eb(s),v=r.createProgram(),x,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kc).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kc).join(`
`),p.length>0&&(p+=`
`)):(x=[N1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kc).join(`
`),p=[N1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Br?"#define TONE_MAPPING":"",t.toneMapping!==Br?at.tonemapping_pars_fragment:"",t.toneMapping!==Br?Mb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Sb("linearToOutputTexel",t.outputColorSpace),Tb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kc).join(`
`)),o=Yd(o),o=U1(o,t),o=k1(o,t),a=Yd(a),a=U1(a,t),a=k1(a,t),o=F1(o),a=F1(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=b+x+o,m=b+p+a,y=I1(r,r.VERTEX_SHADER,T),_=I1(r,r.FRAGMENT_SHADER,m);r.attachShader(v,y),r.attachShader(v,_),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(P){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(v)||"",C=r.getShaderInfoLog(y)||"",D=r.getShaderInfoLog(_)||"",B=R.trim(),L=C.trim(),J=D.trim(),$=!0,ae=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,_);else{let ce=L1(r,y,"vertex"),fe=L1(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+ce+`
`+fe)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(L===""||J==="")&&(ae=!1);ae&&(P.diagnostics={runnable:$,programLog:B,vertexShader:{log:L,prefix:x},fragmentShader:{log:J,prefix:p}})}r.deleteShader(y),r.deleteShader(_),A=new ua(r,v),w=Ab(r,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,vb)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=_,this}var Bb=0,$d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zd(e),t.set(e,n)),n}},Zd=class{constructor(e){this.id=Bb++,this.code=e,this.usedTimes=0}};function zb(i,e,t,n,r,s,o){let a=new uc,c=new $d,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function x(w,S,P,R,C){let D=R.fog,B=C.geometry,L=w.isMeshStandardMaterial?R.environment:null,J=(w.isMeshStandardMaterial?t:e).get(w.envMap||L),$=J&&J.mapping===Rc?J.image.height:null,ae=g[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ce=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=ce!==void 0?ce.length:0,se=0;B.morphAttributes.position!==void 0&&(se=1),B.morphAttributes.normal!==void 0&&(se=2),B.morphAttributes.color!==void 0&&(se=3);let pe,ge,de,q;if(ae){let _t=lr[ae];pe=_t.vertexShader,ge=_t.fragmentShader}else pe=w.vertexShader,ge=w.fragmentShader,c.update(w),de=c.getVertexShaderID(w),q=c.getFragmentShaderID(w);let K=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),oe=C.isInstancedMesh===!0,he=C.isBatchedMesh===!0,j=!!w.map,Q=!!w.matcap,F=!!J,ve=!!w.aoMap,xe=!!w.lightMap,De=!!w.bumpMap,Re=!!w.normalMap,Ue=!!w.displacementMap,Ce=!!w.emissiveMap,Se=!!w.metalnessMap,Je=!!w.roughnessMap,z=w.anisotropy>0,I=w.clearcoat>0,M=w.dispersion>0,O=w.iridescence>0,U=w.sheen>0,V=w.transmission>0,N=z&&!!w.anisotropyMap,H=I&&!!w.clearcoatMap,ee=I&&!!w.clearcoatNormalMap,te=I&&!!w.clearcoatRoughnessMap,G=O&&!!w.iridescenceMap,Y=O&&!!w.iridescenceThicknessMap,W=U&&!!w.sheenColorMap,me=U&&!!w.sheenRoughnessMap,ye=!!w.specularMap,Ae=!!w.specularColorMap,We=!!w.specularIntensityMap,Z=V&&!!w.transmissionMap,we=V&&!!w.thicknessMap,Pe=!!w.gradientMap,Be=!!w.alphaMap,Te=w.alphaTest>0,be=!!w.alphaHash,He=!!w.extensions,tt=Br;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(tt=i.toneMapping);let Ut={shaderID:ae,shaderType:w.type,shaderName:w.name,vertexShader:pe,fragmentShader:ge,defines:w.defines,customVertexShaderID:de,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:he,batchingColor:he&&C._colorsTexture!==null,instancing:oe,instancingColor:oe&&C.instanceColor!==null,instancingMorph:oe&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Gs,alphaToCoverage:!!w.alphaToCoverage,map:j,matcap:Q,envMap:F,envMapMode:F&&J.mapping,envMapCubeUVHeight:$,aoMap:ve,lightMap:xe,bumpMap:De,normalMap:Re,displacementMap:f&&Ue,emissiveMap:Ce,normalMapObjectSpace:Re&&w.normalMapType===r1,normalMapTangentSpace:Re&&w.normalMapType===Tu,metalnessMap:Se,roughnessMap:Je,anisotropy:z,anisotropyMap:N,clearcoat:I,clearcoatMap:H,clearcoatNormalMap:ee,clearcoatRoughnessMap:te,dispersion:M,iridescence:O,iridescenceMap:G,iridescenceThicknessMap:Y,sheen:U,sheenColorMap:W,sheenRoughnessMap:me,specularMap:ye,specularColorMap:Ae,specularIntensityMap:We,transmission:V,transmissionMap:Z,thicknessMap:we,gradientMap:Pe,opaque:w.transparent===!1&&w.blending===zs&&w.alphaToCoverage===!1,alphaMap:Be,alphaTest:Te,alphaHash:be,combine:w.combine,mapUv:j&&v(w.map.channel),aoMapUv:ve&&v(w.aoMap.channel),lightMapUv:xe&&v(w.lightMap.channel),bumpMapUv:De&&v(w.bumpMap.channel),normalMapUv:Re&&v(w.normalMap.channel),displacementMapUv:Ue&&v(w.displacementMap.channel),emissiveMapUv:Ce&&v(w.emissiveMap.channel),metalnessMapUv:Se&&v(w.metalnessMap.channel),roughnessMapUv:Je&&v(w.roughnessMap.channel),anisotropyMapUv:N&&v(w.anisotropyMap.channel),clearcoatMapUv:H&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:W&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(w.sheenRoughnessMap.channel),specularMapUv:ye&&v(w.specularMap.channel),specularColorMapUv:Ae&&v(w.specularColorMap.channel),specularIntensityMapUv:We&&v(w.specularIntensityMap.channel),transmissionMapUv:Z&&v(w.transmissionMap.channel),thicknessMapUv:we&&v(w.thicknessMap.channel),alphaMapUv:Be&&v(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Re||z),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(j||Be),fog:!!D,useFog:w.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:C.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:se,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:j&&w.map.isVideoTexture===!0&&gt.getTransfer(w.map.colorSpace)===Et,decodeVideoTextureEmissive:Ce&&w.emissiveMap.isVideoTexture===!0&&gt.getTransfer(w.emissiveMap.colorSpace)===Et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ct,flipSided:w.side===Tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:He&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&w.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)S.push(P),S.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(b(S,w),T(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function b(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function T(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function m(w){let S=g[w.type],P;if(S){let R=lr[S];P=m1.clone(R.uniforms)}else P=w.uniforms;return P}function y(w,S){let P;for(let R=0,C=h.length;R<C;R++){let D=h[R];if(D.cacheKey===S){P=D,++P.usedTimes;break}}return P===void 0&&(P=new Ob(i,S,w,s),h.push(P)),P}function _(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function A(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:m,acquireProgram:y,releaseProgram:_,releaseShaderCache:E,programs:h,dispose:A}}function Vb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Gb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function O1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function B1(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,g,v,x){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:x},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=x),e++,p}function a(u,f,d,g,v,x){let p=o(u,f,d,g,v,x);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,g,v,x){let p=o(u,f,d,g,v,x);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Gb),n.length>1&&n.sort(f||O1),r.length>1&&r.sort(f||O1)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Hb(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new B1,i.set(n,[o])):r>=s.length?(o=new B1,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new Xe};break;case"SpotLight":t={position:new X,direction:new X,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function Xb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qb=0;function Yb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $b(i){let e=new Wb,t=Xb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let r=new X,s=new ft,o=new ft;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,x=0,p=0,b=0,T=0,m=0,y=0,_=0,E=0;l.sort(Yb);for(let w=0,S=l.length;w<S;w++){let P=l[w],R=P.color,C=P.intensity,D=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=R.r*C,u+=R.g*C,f+=R.b*C;else if(P.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(P.sh.coefficients[L],C);E++}else if(P.isDirectionalLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,$=t.get(P);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=P.shadow.matrix,b++}n.directional[d]=L,d++}else if(P.isSpotLight){let L=e.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(R).multiplyScalar(C),L.distance=D,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[v]=L;let J=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,J.updateMatrices(P),P.castShadow&&_++),n.spotLightMatrix[v]=J.matrix,P.castShadow){let $=t.get(P);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=B,m++}v++}else if(P.isRectAreaLight){let L=e.get(P);L.color.copy(R).multiplyScalar(C),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=L,x++}else if(P.isPointLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let J=P.shadow,$=t.get(P);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,$.shadowCameraNear=J.camera.near,$.shadowCameraFar=J.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=L,g++}else if(P.isHemisphereLight){let L=e.get(P);L.skyColor.copy(P.color).multiplyScalar(C),L.groundColor.copy(P.groundColor).multiplyScalar(C),n.hemi[p]=L,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==x||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==T||A.numSpotShadows!==m||A.numSpotMaps!==y||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=x,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=m+y-_,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=x,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=T,A.numSpotShadows=m,A.numSpotMaps=y,A.numLightProbes=E,n.version=qb++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,x=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let T=l[p];if(T.isDirectionalLight){let m=n.directional[u];m.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(x),u++}else if(T.isSpotLight){let m=n.spot[d];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(x),m.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(x),d++}else if(T.isRectAreaLight){let m=n.rectArea[g];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(x),o.identity(),s.copy(T.matrixWorld),s.premultiply(x),o.extractRotation(s),m.halfWidth.set(T.width*.5,0,0),m.halfHeight.set(0,T.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let m=n.point[f];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(x),f++}else if(T.isHemisphereLight){let m=n.hemi[v];m.direction.setFromMatrixPosition(T.matrixWorld),m.direction.transformDirection(x),v++}}}return{setup:a,setupView:c,state:n}}function z1(i){let e=new $b(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Zb(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new z1(i),e.set(r,[a])):s>=o.length?(a=new z1(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kb=`uniform sampler2D shadow_pass;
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
}`;function jb(i,e,t){let n=new ea,r=new Oe,s=new Oe,o=new wt,a=new _h({depthPacking:i1}),c=new bh,l={},h=t.maxTextureSize,u={[Xi]:Tn,[Tn]:Xi,[Ct]:Ct},f=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Jb,fragmentShader:Kb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new st;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ot(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let p=this.type;this.render=function(_,E,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Or),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==ar&&this.type===ar,D=p===ar&&this.type!==ar;for(let B=0,L=_.length;B<L;B++){let J=_[B],$=J.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let ae=$.getFrameExtents();if(r.multiply(ae),s.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ae.x),r.x=s.x*ae.x,$.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ae.y),r.y=s.y*ae.y,$.mapSize.y=s.y)),$.map===null||C===!0||D===!0){let fe=this.type!==ar?{minFilter:ni,magFilter:ni}:{};$.map!==null&&$.map.dispose(),$.map=new Ti(r.x,r.y,fe),$.map.texture.name=J.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let ce=$.getViewportCount();for(let fe=0;fe<ce;fe++){let se=$.getViewport(fe);o.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),R.viewport(o),$.updateMatrices(J,fe),n=$.getFrustum(),m(E,A,$.camera,J,this.type)}$.isPointLightShadow!==!0&&this.type===ar&&b($,A),$.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(w,S,P)};function b(_,E){let A=e.update(v);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Ti(r.x,r.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(E,null,A,d,v,null)}function T(_,E,A,w){let S=null,P=A.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)S=P;else if(S=A.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=S.uuid,C=E.uuid,D=l[R];D===void 0&&(D={},l[R]=D);let B=D[C];B===void 0&&(B=S.clone(),D[C]=B,E.addEventListener("dispose",y)),S=B}if(S.visible=E.visible,S.wireframe=E.wireframe,w===ar?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=i.properties.get(S);R.light=A}return S}function m(_,E,A,w,S){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===ar)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,_.matrixWorld);let C=e.update(_),D=_.material;if(Array.isArray(D)){let B=C.groups;for(let L=0,J=B.length;L<J;L++){let $=B[L],ae=D[$.materialIndex];if(ae&&ae.visible){let ce=T(_,ae,w,S);_.onBeforeShadow(i,_,E,A,C,ce,$),i.renderBufferDirect(A,null,C,ce,_,$),_.onAfterShadow(i,_,E,A,C,ce,$)}}}else if(D.visible){let B=T(_,D,w,S);_.onBeforeShadow(i,_,E,A,C,B,null),i.renderBufferDirect(A,null,C,B,_,null),_.onAfterShadow(i,_,E,A,C,B,null)}}let R=_.children;for(let C=0,D=R.length;C<D;C++)m(R[C],E,A,w,S)}function y(_){_.target.removeEventListener("dispose",y);for(let A in l){let w=l[A],S=_.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Qb={[Lh]:Uh,[kh]:Oh,[Fh]:Bh,[Vs]:Nh,[Uh]:Lh,[Oh]:kh,[Bh]:Fh,[Nh]:Vs};function e3(i,e){function t(){let Z=!1,we=new wt,Pe=null,Be=new wt(0,0,0,0);return{setMask:function(Te){Pe!==Te&&!Z&&(i.colorMask(Te,Te,Te,Te),Pe=Te)},setLocked:function(Te){Z=Te},setClear:function(Te,be,He,tt,Ut){Ut===!0&&(Te*=tt,be*=tt,He*=tt),we.set(Te,be,He,tt),Be.equals(we)===!1&&(i.clearColor(Te,be,He,tt),Be.copy(we))},reset:function(){Z=!1,Pe=null,Be.set(-1,0,0,0)}}}function n(){let Z=!1,we=!1,Pe=null,Be=null,Te=null;return{setReversed:function(be){if(we!==be){let He=e.get("EXT_clip_control");be?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),we=be;let tt=Te;Te=null,this.setClear(tt)}},getReversed:function(){return we},setTest:function(be){be?K(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(be){Pe!==be&&!Z&&(i.depthMask(be),Pe=be)},setFunc:function(be){if(we&&(be=Qb[be]),Be!==be){switch(be){case Lh:i.depthFunc(i.NEVER);break;case Uh:i.depthFunc(i.ALWAYS);break;case kh:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Fh:i.depthFunc(i.EQUAL);break;case Nh:i.depthFunc(i.GEQUAL);break;case Oh:i.depthFunc(i.GREATER);break;case Bh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=be}},setLocked:function(be){Z=be},setClear:function(be){Te!==be&&(we&&(be=1-be),i.clearDepth(be),Te=be)},reset:function(){Z=!1,Pe=null,Be=null,Te=null,we=!1}}}function r(){let Z=!1,we=null,Pe=null,Be=null,Te=null,be=null,He=null,tt=null,Ut=null;return{setTest:function(_t){Z||(_t?K(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(_t){we!==_t&&!Z&&(i.stencilMask(_t),we=_t)},setFunc:function(_t,Ar,tr){(Pe!==_t||Be!==Ar||Te!==tr)&&(i.stencilFunc(_t,Ar,tr),Pe=_t,Be=Ar,Te=tr)},setOp:function(_t,Ar,tr){(be!==_t||He!==Ar||tt!==tr)&&(i.stencilOp(_t,Ar,tr),be=_t,He=Ar,tt=tr)},setLocked:function(_t){Z=_t},setClear:function(_t){Ut!==_t&&(i.clearStencil(_t),Ut=_t)},reset:function(){Z=!1,we=null,Pe=null,Be=null,Te=null,be=null,He=null,tt=null,Ut=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,x=null,p=null,b=null,T=null,m=null,y=null,_=null,E=new Xe(0,0,0),A=0,w=!1,S=null,P=null,R=null,C=null,D=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,J=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec($)[1]),L=J>=1):$.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),L=J>=2);let ae=null,ce={},fe=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),pe=new wt().fromArray(fe),ge=new wt().fromArray(se);function de(Z,we,Pe,Be){let Te=new Uint8Array(4),be=i.createTexture();i.bindTexture(Z,be),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Pe;He++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(we+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return be}let q={};q[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Vs),De(!1),Re(yd),K(i.CULL_FACE),ve(Or);function K(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function re(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function oe(Z,we){return u[Z]!==we?(i.bindFramebuffer(Z,we),u[Z]=we,Z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=we),Z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=we),!0):!1}function he(Z,we){let Pe=d,Be=!1;if(Z){Pe=f.get(we),Pe===void 0&&(Pe=[],f.set(we,Pe));let Te=Z.textures;if(Pe.length!==Te.length||Pe[0]!==i.COLOR_ATTACHMENT0){for(let be=0,He=Te.length;be<He;be++)Pe[be]=i.COLOR_ATTACHMENT0+be;Pe.length=Te.length,Be=!0}}else Pe[0]!==i.BACK&&(Pe[0]=i.BACK,Be=!0);Be&&i.drawBuffers(Pe)}function j(Z){return g!==Z?(i.useProgram(Z),g=Z,!0):!1}let Q={[cs]:i.FUNC_ADD,[Rm]:i.FUNC_SUBTRACT,[Pm]:i.FUNC_REVERSE_SUBTRACT};Q[Im]=i.MIN,Q[Dm]=i.MAX;let F={[Lm]:i.ZERO,[Um]:i.ONE,[km]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[Vm]:i.SRC_ALPHA_SATURATE,[Bm]:i.DST_COLOR,[Nm]:i.DST_ALPHA,[Fm]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[zm]:i.ONE_MINUS_DST_COLOR,[Om]:i.ONE_MINUS_DST_ALPHA,[Gm]:i.CONSTANT_COLOR,[Hm]:i.ONE_MINUS_CONSTANT_COLOR,[Wm]:i.CONSTANT_ALPHA,[Xm]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(Z,we,Pe,Be,Te,be,He,tt,Ut,_t){if(Z===Or){v===!0&&(re(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),Z!==Cm){if(Z!==x||_t!==w){if((p!==cs||m!==cs)&&(i.blendEquation(i.FUNC_ADD),p=cs,m=cs),_t)switch(Z){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFunc(i.ONE,i.ONE);break;case _d:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _d:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}b=null,T=null,y=null,_=null,E.set(0,0,0),A=0,x=Z,w=_t}return}Te=Te||we,be=be||Pe,He=He||Be,(we!==p||Te!==m)&&(i.blendEquationSeparate(Q[we],Q[Te]),p=we,m=Te),(Pe!==b||Be!==T||be!==y||He!==_)&&(i.blendFuncSeparate(F[Pe],F[Be],F[be],F[He]),b=Pe,T=Be,y=be,_=He),(tt.equals(E)===!1||Ut!==A)&&(i.blendColor(tt.r,tt.g,tt.b,Ut),E.copy(tt),A=Ut),x=Z,w=!1}function xe(Z,we){Z.side===Ct?re(i.CULL_FACE):K(i.CULL_FACE);let Pe=Z.side===Tn;we&&(Pe=!Pe),De(Pe),Z.blending===zs&&Z.transparent===!1?ve(Or):ve(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),s.setMask(Z.colorWrite);let Be=Z.stencilWrite;a.setTest(Be),Be&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Ce(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(Z){S!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),S=Z)}function Re(Z){Z!==wm?(K(i.CULL_FACE),Z!==P&&(Z===yd?i.cullFace(i.BACK):Z===Em?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),P=Z}function Ue(Z){Z!==R&&(L&&i.lineWidth(Z),R=Z)}function Ce(Z,we,Pe){Z?(K(i.POLYGON_OFFSET_FILL),(C!==we||D!==Pe)&&(i.polygonOffset(we,Pe),C=we,D=Pe)):re(i.POLYGON_OFFSET_FILL)}function Se(Z){Z?K(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Je(Z){Z===void 0&&(Z=i.TEXTURE0+B-1),ae!==Z&&(i.activeTexture(Z),ae=Z)}function z(Z,we,Pe){Pe===void 0&&(ae===null?Pe=i.TEXTURE0+B-1:Pe=ae);let Be=ce[Pe];Be===void 0&&(Be={type:void 0,texture:void 0},ce[Pe]=Be),(Be.type!==Z||Be.texture!==we)&&(ae!==Pe&&(i.activeTexture(Pe),ae=Pe),i.bindTexture(Z,we||q[Z]),Be.type=Z,Be.texture=we)}function I(){let Z=ce[ae];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function U(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function V(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function N(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function H(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ee(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function te(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function G(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Y(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function W(Z){pe.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),pe.copy(Z))}function me(Z){ge.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),ge.copy(Z))}function ye(Z,we){let Pe=l.get(we);Pe===void 0&&(Pe=new WeakMap,l.set(we,Pe));let Be=Pe.get(Z);Be===void 0&&(Be=i.getUniformBlockIndex(we,Z.name),Pe.set(Z,Be))}function Ae(Z,we){let Be=l.get(we).get(Z);c.get(we)!==Be&&(i.uniformBlockBinding(we,Be,Z.__bindingPointIndex),c.set(we,Be))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,ce={},u={},f=new WeakMap,d=[],g=null,v=!1,x=null,p=null,b=null,T=null,m=null,y=null,_=null,E=new Xe(0,0,0),A=0,w=!1,S=null,P=null,R=null,C=null,D=null,pe.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:re,bindFramebuffer:oe,drawBuffers:he,useProgram:j,setBlending:ve,setMaterial:xe,setFlipSided:De,setCullFace:Re,setLineWidth:Ue,setPolygonOffset:Ce,setScissorTest:Se,activeTexture:Je,bindTexture:z,unbindTexture:I,compressedTexImage2D:M,compressedTexImage3D:O,texImage2D:G,texImage3D:Y,updateUBOMapping:ye,uniformBlockBinding:Ae,texStorage2D:ee,texStorage3D:te,texSubImage2D:U,texSubImage3D:V,compressedTexSubImage2D:N,compressedTexSubImage3D:H,scissor:W,viewport:me,reset:We}}function t3(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,M){return d?new OffscreenCanvas(I,M):qo("canvas")}function v(I,M,O){let U=1,V=z(I);if((V.width>O||V.height>O)&&(U=O/Math.max(V.width,V.height)),U<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let N=Math.floor(U*V.width),H=Math.floor(U*V.height);u===void 0&&(u=g(N,H));let ee=M?g(N,H):u;return ee.width=N,ee.height=H,ee.getContext("2d").drawImage(I,0,0,N,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+N+"x"+H+")."),ee}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),I;return I}function x(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,M,O,U,V=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let N=M;if(M===i.RED&&(O===i.FLOAT&&(N=i.R32F),O===i.HALF_FLOAT&&(N=i.R16F),O===i.UNSIGNED_BYTE&&(N=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(N=i.R8UI),O===i.UNSIGNED_SHORT&&(N=i.R16UI),O===i.UNSIGNED_INT&&(N=i.R32UI),O===i.BYTE&&(N=i.R8I),O===i.SHORT&&(N=i.R16I),O===i.INT&&(N=i.R32I)),M===i.RG&&(O===i.FLOAT&&(N=i.RG32F),O===i.HALF_FLOAT&&(N=i.RG16F),O===i.UNSIGNED_BYTE&&(N=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(N=i.RG8UI),O===i.UNSIGNED_SHORT&&(N=i.RG16UI),O===i.UNSIGNED_INT&&(N=i.RG32UI),O===i.BYTE&&(N=i.RG8I),O===i.SHORT&&(N=i.RG16I),O===i.INT&&(N=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(N=i.RGB8UI),O===i.UNSIGNED_SHORT&&(N=i.RGB16UI),O===i.UNSIGNED_INT&&(N=i.RGB32UI),O===i.BYTE&&(N=i.RGB8I),O===i.SHORT&&(N=i.RGB16I),O===i.INT&&(N=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),O===i.UNSIGNED_INT&&(N=i.RGBA32UI),O===i.BYTE&&(N=i.RGBA8I),O===i.SHORT&&(N=i.RGBA16I),O===i.INT&&(N=i.RGBA32I)),M===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),M===i.RGBA){let H=V?cc:gt.getTransfer(U);O===i.FLOAT&&(N=i.RGBA32F),O===i.HALF_FLOAT&&(N=i.RGBA16F),O===i.UNSIGNED_BYTE&&(N=H===Et?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function m(I,M){let O;return I?M===null||M===cr||M===aa?O=i.DEPTH24_STENCIL8:M===Yi?O=i.DEPTH32F_STENCIL8:M===sa&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===cr||M===aa?O=i.DEPTH_COMPONENT24:M===Yi?O=i.DEPTH_COMPONENT32F:M===sa&&(O=i.DEPTH_COMPONENT16),O}function y(I,M){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==ni&&I.minFilter!==jt?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function _(I){let M=I.target;M.removeEventListener("dispose",_),A(M),M.isVideoTexture&&h.delete(M)}function E(I){let M=I.target;M.removeEventListener("dispose",E),S(M)}function A(I){let M=n.get(I);if(M.__webglInit===void 0)return;let O=I.source,U=f.get(O);if(U){let V=U[M.__cacheKey];V.usedTimes--,V.usedTimes===0&&w(I),Object.keys(U).length===0&&f.delete(O)}n.remove(I)}function w(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let O=I.source,U=f.get(O);delete U[M.__cacheKey],o.memory.textures--}function S(I){let M=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(M.__webglFramebuffer[U]))for(let V=0;V<M.__webglFramebuffer[U].length;V++)i.deleteFramebuffer(M.__webglFramebuffer[U][V]);else i.deleteFramebuffer(M.__webglFramebuffer[U]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[U])}else{if(Array.isArray(M.__webglFramebuffer))for(let U=0;U<M.__webglFramebuffer.length;U++)i.deleteFramebuffer(M.__webglFramebuffer[U]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let U=0;U<M.__webglColorRenderbuffer.length;U++)M.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[U]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=I.textures;for(let U=0,V=O.length;U<V;U++){let N=n.get(O[U]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),o.memory.textures--),n.remove(O[U])}n.remove(I)}let P=0;function R(){P=0}function C(){let I=P;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),P+=1,I}function D(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function B(I,M){let O=n.get(I);if(I.isVideoTexture&&Se(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&O.__version!==I.version){let U=I.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,I,M);return}}else I.isExternalTexture&&(O.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function L(I,M){let O=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){q(O,I,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function J(I,M){let O=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){q(O,I,M);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function $(I,M){let O=n.get(I);if(I.version>0&&O.__version!==I.version){K(O,I,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}let ae={[qn]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[rr]:i.MIRRORED_REPEAT},ce={[ni]:i.NEAREST,[t1]:i.NEAREST_MIPMAP_NEAREST,[Pc]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Gh]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},fe={[s1]:i.NEVER,[u1]:i.ALWAYS,[o1]:i.LESS,[Pd]:i.LEQUAL,[a1]:i.EQUAL,[h1]:i.GEQUAL,[c1]:i.GREATER,[l1]:i.NOTEQUAL};function se(I,M){if(M.type===Yi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===jt||M.magFilter===Gh||M.magFilter===Pc||M.magFilter===wn||M.minFilter===jt||M.minFilter===Gh||M.minFilter===Pc||M.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ae[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ae[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ae[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ce[M.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ce[M.minFilter]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ni||M.minFilter!==Pc&&M.minFilter!==wn||M.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function pe(I,M){let O=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",_));let U=M.source,V=f.get(U);V===void 0&&(V={},f.set(U,V));let N=D(M);if(N!==I.__cacheKey){V[N]===void 0&&(V[N]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),V[N].usedTimes++;let H=V[I.__cacheKey];H!==void 0&&(V[I.__cacheKey].usedTimes--,H.usedTimes===0&&w(M)),I.__cacheKey=N,I.__webglTexture=V[N].texture}return O}function ge(I,M,O){return Math.floor(Math.floor(I/O)/M)}function de(I,M,O,U){let N=I.updateRanges;if(N.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,O,U,M.data);else{N.sort((Y,W)=>Y.start-W.start);let H=0;for(let Y=1;Y<N.length;Y++){let W=N[H],me=N[Y],ye=W.start+W.count,Ae=ge(me.start,M.width,4),We=ge(W.start,M.width,4);me.start<=ye+1&&Ae===We&&ge(me.start+me.count-1,M.width,4)===Ae?W.count=Math.max(W.count,me.start+me.count-W.start):(++H,N[H]=me)}N.length=H+1;let ee=i.getParameter(i.UNPACK_ROW_LENGTH),te=i.getParameter(i.UNPACK_SKIP_PIXELS),G=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Y=0,W=N.length;Y<W;Y++){let me=N[Y],ye=Math.floor(me.start/4),Ae=Math.ceil(me.count/4),We=ye%M.width,Z=Math.floor(ye/M.width),we=Ae,Pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(i.TEXTURE_2D,0,We,Z,we,Pe,O,U,M.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ee),i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,G)}}function q(I,M,O){let U=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(U=i.TEXTURE_3D);let V=pe(I,M),N=M.source;t.bindTexture(U,I.__webglTexture,i.TEXTURE0+O);let H=n.get(N);if(N.version!==H.__version||V===!0){t.activeTexture(i.TEXTURE0+O);let ee=gt.getPrimaries(gt.workingColorSpace),te=M.colorSpace===$i?null:gt.getPrimaries(M.colorSpace),G=M.colorSpace===$i||ee===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let Y=v(M.image,!1,r.maxTextureSize);Y=Je(M,Y);let W=s.convert(M.format,M.colorSpace),me=s.convert(M.type),ye=T(M.internalFormat,W,me,M.colorSpace,M.isVideoTexture);se(U,M);let Ae,We=M.mipmaps,Z=M.isVideoTexture!==!0,we=H.__version===void 0||V===!0,Pe=N.dataReady,Be=y(M,Y);if(M.isDepthTexture)ye=m(M.format===ca,M.type),we&&(Z?t.texStorage2D(i.TEXTURE_2D,1,ye,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,ye,Y.width,Y.height,0,W,me,null));else if(M.isDataTexture)if(We.length>0){Z&&we&&t.texStorage2D(i.TEXTURE_2D,Be,ye,We[0].width,We[0].height);for(let Te=0,be=We.length;Te<be;Te++)Ae=We[Te],Z?Pe&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,W,me,Ae.data):t.texImage2D(i.TEXTURE_2D,Te,ye,Ae.width,Ae.height,0,W,me,Ae.data);M.generateMipmaps=!1}else Z?(we&&t.texStorage2D(i.TEXTURE_2D,Be,ye,Y.width,Y.height),Pe&&de(M,Y,W,me)):t.texImage2D(i.TEXTURE_2D,0,ye,Y.width,Y.height,0,W,me,Y.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Z&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ye,We[0].width,We[0].height,Y.depth);for(let Te=0,be=We.length;Te<be;Te++)if(Ae=We[Te],M.format!==Yn)if(W!==null)if(Z){if(Pe)if(M.layerUpdates.size>0){let He=Nd(Ae.width,Ae.height,M.format,M.type);for(let tt of M.layerUpdates){let Ut=Ae.data.subarray(tt*He/Ae.data.BYTES_PER_ELEMENT,(tt+1)*He/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,tt,Ae.width,Ae.height,1,W,Ut)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,Y.depth,W,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,ye,Ae.width,Ae.height,Y.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,Y.depth,W,me,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,ye,Ae.width,Ae.height,Y.depth,0,W,me,Ae.data)}else{Z&&we&&t.texStorage2D(i.TEXTURE_2D,Be,ye,We[0].width,We[0].height);for(let Te=0,be=We.length;Te<be;Te++)Ae=We[Te],M.format!==Yn?W!==null?Z?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,W,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,ye,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?Pe&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,W,me,Ae.data):t.texImage2D(i.TEXTURE_2D,Te,ye,Ae.width,Ae.height,0,W,me,Ae.data)}else if(M.isDataArrayTexture)if(Z){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ye,Y.width,Y.height,Y.depth),Pe)if(M.layerUpdates.size>0){let Te=Nd(Y.width,Y.height,M.format,M.type);for(let be of M.layerUpdates){let He=Y.data.subarray(be*Te/Y.data.BYTES_PER_ELEMENT,(be+1)*Te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,Y.width,Y.height,1,W,me,He)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,W,me,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,Y.width,Y.height,Y.depth,0,W,me,Y.data);else if(M.isData3DTexture)Z?(we&&t.texStorage3D(i.TEXTURE_3D,Be,ye,Y.width,Y.height,Y.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,W,me,Y.data)):t.texImage3D(i.TEXTURE_3D,0,ye,Y.width,Y.height,Y.depth,0,W,me,Y.data);else if(M.isFramebufferTexture){if(we)if(Z)t.texStorage2D(i.TEXTURE_2D,Be,ye,Y.width,Y.height);else{let Te=Y.width,be=Y.height;for(let He=0;He<Be;He++)t.texImage2D(i.TEXTURE_2D,He,ye,Te,be,0,W,me,null),Te>>=1,be>>=1}}else if(We.length>0){if(Z&&we){let Te=z(We[0]);t.texStorage2D(i.TEXTURE_2D,Be,ye,Te.width,Te.height)}for(let Te=0,be=We.length;Te<be;Te++)Ae=We[Te],Z?Pe&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,W,me,Ae):t.texImage2D(i.TEXTURE_2D,Te,ye,W,me,Ae);M.generateMipmaps=!1}else if(Z){if(we){let Te=z(Y);t.texStorage2D(i.TEXTURE_2D,Be,ye,Te.width,Te.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,W,me,Y)}else t.texImage2D(i.TEXTURE_2D,0,ye,W,me,Y);x(M)&&p(U),H.__version=N.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function K(I,M,O){if(M.image.length!==6)return;let U=pe(I,M),V=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+O);let N=n.get(V);if(V.version!==N.__version||U===!0){t.activeTexture(i.TEXTURE0+O);let H=gt.getPrimaries(gt.workingColorSpace),ee=M.colorSpace===$i?null:gt.getPrimaries(M.colorSpace),te=M.colorSpace===$i||H===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let G=M.isCompressedTexture||M.image[0].isCompressedTexture,Y=M.image[0]&&M.image[0].isDataTexture,W=[];for(let be=0;be<6;be++)!G&&!Y?W[be]=v(M.image[be],!0,r.maxCubemapSize):W[be]=Y?M.image[be].image:M.image[be],W[be]=Je(M,W[be]);let me=W[0],ye=s.convert(M.format,M.colorSpace),Ae=s.convert(M.type),We=T(M.internalFormat,ye,Ae,M.colorSpace),Z=M.isVideoTexture!==!0,we=N.__version===void 0||U===!0,Pe=V.dataReady,Be=y(M,me);se(i.TEXTURE_CUBE_MAP,M);let Te;if(G){Z&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,We,me.width,me.height);for(let be=0;be<6;be++){Te=W[be].mipmaps;for(let He=0;He<Te.length;He++){let tt=Te[He];M.format!==Yn?ye!==null?Z?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,0,0,tt.width,tt.height,ye,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,We,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,0,0,tt.width,tt.height,ye,Ae,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He,We,tt.width,tt.height,0,ye,Ae,tt.data)}}}else{if(Te=M.mipmaps,Z&&we){Te.length>0&&Be++;let be=z(W[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,We,be.width,be.height)}for(let be=0;be<6;be++)if(Y){Z?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,W[be].width,W[be].height,ye,Ae,W[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,We,W[be].width,W[be].height,0,ye,Ae,W[be].data);for(let He=0;He<Te.length;He++){let Ut=Te[He].image[be].image;Z?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,0,0,Ut.width,Ut.height,ye,Ae,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,We,Ut.width,Ut.height,0,ye,Ae,Ut.data)}}else{Z?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ye,Ae,W[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,We,ye,Ae,W[be]);for(let He=0;He<Te.length;He++){let tt=Te[He];Z?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,0,0,ye,Ae,tt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,He+1,We,ye,Ae,tt.image[be])}}}x(M)&&p(i.TEXTURE_CUBE_MAP),N.__version=V.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function re(I,M,O,U,V,N){let H=s.convert(O.format,O.colorSpace),ee=s.convert(O.type),te=T(O.internalFormat,H,ee,O.colorSpace),G=n.get(M),Y=n.get(O);if(Y.__renderTarget=M,!G.__hasExternalTextures){let W=Math.max(1,M.width>>N),me=Math.max(1,M.height>>N);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?t.texImage3D(V,N,te,W,me,M.depth,0,H,ee,null):t.texImage2D(V,N,te,W,me,0,H,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Ce(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,V,Y.__webglTexture,0,Ue(M)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,V,Y.__webglTexture,N),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(I,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let U=M.depthTexture,V=U&&U.isDepthTexture?U.type:null,N=m(M.stencilBuffer,V),H=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=Ue(M);Ce(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,N,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,N,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,N,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,I)}else{let U=M.textures;for(let V=0;V<U.length;V++){let N=U[V],H=s.convert(N.format,N.colorSpace),ee=s.convert(N.type),te=T(N.internalFormat,H,ee,N.colorSpace),G=Ue(M);O&&Ce(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,G,te,M.width,M.height):Ce(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,te,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(I,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(M.depthTexture);U.__renderTarget=M,(!U.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);let V=U.__webglTexture,N=Ue(M);if(M.depthTexture.format===Xo)Ce(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(M.depthTexture.format===ca)Ce(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function j(I){let M=n.get(I),O=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let U=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),U){let V=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,U.removeEventListener("dispose",V)};U.addEventListener("dispose",V),M.__depthDisposeCallback=V}M.__boundDepthTexture=U}if(I.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let U=I.texture.mipmaps;U&&U.length>0?he(M.__webglFramebuffer[0],I):he(M.__webglFramebuffer,I)}else if(O){M.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[U]),M.__webglDepthbuffer[U]===void 0)M.__webglDepthbuffer[U]=i.createRenderbuffer(),oe(M.__webglDepthbuffer[U],I,!1);else{let V=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=M.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,N)}}else{let U=I.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),oe(M.__webglDepthbuffer,I,!1);else{let V=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,N)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(I,M,O){let U=n.get(I);M!==void 0&&re(U.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&j(I)}function F(I){let M=I.texture,O=n.get(I),U=n.get(M);I.addEventListener("dispose",E);let V=I.textures,N=I.isWebGLCubeRenderTarget===!0,H=V.length>1;if(H||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=M.version,o.memory.textures++),N){O.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ee]=[];for(let te=0;te<M.mipmaps.length;te++)O.__webglFramebuffer[ee][te]=i.createFramebuffer()}else O.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ee=0;ee<M.mipmaps.length;ee++)O.__webglFramebuffer[ee]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(H)for(let ee=0,te=V.length;ee<te;ee++){let G=n.get(V[ee]);G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Ce(I)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ee=0;ee<V.length;ee++){let te=V[ee];O.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ee]);let G=s.convert(te.format,te.colorSpace),Y=s.convert(te.type),W=T(te.internalFormat,G,Y,te.colorSpace,I.isXRRenderTarget===!0),me=Ue(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,W,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,O.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(O.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(N){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),se(i.TEXTURE_CUBE_MAP,M);for(let ee=0;ee<6;ee++)if(M.mipmaps&&M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)re(O.__webglFramebuffer[ee][te],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else re(O.__webglFramebuffer[ee],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);x(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(H){for(let ee=0,te=V.length;ee<te;ee++){let G=V[ee],Y=n.get(G),W=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(W=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,Y.__webglTexture),se(W,G),re(O.__webglFramebuffer,I,G,i.COLOR_ATTACHMENT0+ee,W,0),x(G)&&p(W)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,U.__webglTexture),se(ee,M),M.mipmaps&&M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)re(O.__webglFramebuffer[te],I,M,i.COLOR_ATTACHMENT0,ee,te);else re(O.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,ee,0);x(M)&&p(ee),t.unbindTexture()}I.depthBuffer&&j(I)}function ve(I){let M=I.textures;for(let O=0,U=M.length;O<U;O++){let V=M[O];if(x(V)){let N=b(I),H=n.get(V).__webglTexture;t.bindTexture(N,H),p(N),t.unbindTexture()}}}let xe=[],De=[];function Re(I){if(I.samples>0){if(Ce(I)===!1){let M=I.textures,O=I.width,U=I.height,V=i.COLOR_BUFFER_BIT,N=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=n.get(I),ee=M.length>1;if(ee)for(let G=0;G<M.length;G++)t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer);let te=I.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let G=0;G<M.length;G++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,H.__webglColorRenderbuffer[G]);let Y=n.get(M[G]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,O,U,0,0,O,U,V,i.NEAREST),c===!0&&(xe.length=0,De.length=0,xe.push(i.COLOR_ATTACHMENT0+G),I.depthBuffer&&I.resolveDepthBuffer===!1&&(xe.push(N),De.push(N),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let G=0;G<M.length;G++){t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,H.__webglColorRenderbuffer[G]);let Y=n.get(M[G]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,Y,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ue(I){return Math.min(r.maxSamples,I.samples)}function Ce(I){let M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Se(I){let M=o.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function Je(I,M){let O=I.colorSpace,U=I.format,V=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||O!==Gs&&O!==$i&&(gt.getTransfer(O)===Et?(U!==Yn||V!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function z(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=B,this.setTexture2DArray=L,this.setTexture3D=J,this.setTextureCube=$,this.rebindTextures=Q,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ce}function n3(i,e){function t(n,r=$i){let s,o=gt.getTransfer(r);if(n===qi)return i.UNSIGNED_BYTE;if(n===Wh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ed)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Md)return i.BYTE;if(n===Td)return i.SHORT;if(n===sa)return i.UNSIGNED_SHORT;if(n===Hh)return i.INT;if(n===cr)return i.UNSIGNED_INT;if(n===Yi)return i.FLOAT;if(n===oa)return i.HALF_FLOAT;if(n===Ad)return i.ALPHA;if(n===Cd)return i.RGB;if(n===Yn)return i.RGBA;if(n===Xo)return i.DEPTH_COMPONENT;if(n===ca)return i.DEPTH_STENCIL;if(n===qh)return i.RED;if(n===Yh)return i.RED_INTEGER;if(n===Rd)return i.RG;if(n===$h)return i.RG_INTEGER;if(n===Zh)return i.RGBA_INTEGER;if(n===Ic||n===Dc||n===Lc||n===Uc)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ic)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ic)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jh||n===Kh||n===jh||n===Qh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Jh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eu||n===tu||n===nu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===eu||n===tu)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===iu||n===ru||n===su||n===ou||n===au||n===cu||n===lu||n===hu||n===uu||n===fu||n===du||n===pu||n===mu||n===gu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===iu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ru)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===su)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ou)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===au)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===du)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xu||n===vu||n===yu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xu)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_u||n===bu||n===Su||n===Mu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_u)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Su)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===aa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var i3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r3=`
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

}`,Jd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:i3,fragmentShader:r3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kd=class extends Nr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",x=new Jd,p={},b=t.getContextAttributes(),T=null,m=null,y=[],_=[],E=new Oe,A=null,w=new Sn;w.viewport=new wt;let S=new Sn;S.viewport=new wt;let P=[w,S],R=new Dh,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=y[q];return K===void 0&&(K=new Jo,y[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=y[q];return K===void 0&&(K=new Jo,y[q]=K),K.getGripSpace()},this.getHand=function(q){let K=y[q];return K===void 0&&(K=new Jo,y[q]=K),K.getHandSpace()};function B(q){let K=_.indexOf(q.inputSource);if(K===-1)return;let re=y[K];re!==void 0&&(re.update(q.inputSource,q.frame,l||o),re.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",J);for(let q=0;q<y.length;q++){let K=_[q];K!==null&&(_[q]=null,y[q].disconnect(K))}C=null,D=null,x.reset();for(let q in p)delete p[q];e.setRenderTarget(T),d=null,f=null,u=null,r=null,m=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",L),r.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,oe=null,he=null;b.depth&&(he=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=b.stencil?ca:Xo,oe=b.stencil?aa:cr);let j={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(j),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new Ti(f.textureWidth,f.textureHeight,{format:Yn,type:qi,depthTexture:new Ws(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Ti(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(q){for(let K=0;K<q.removed.length;K++){let re=q.removed[K],oe=_.indexOf(re);oe>=0&&(_[oe]=null,y[oe].disconnect(re))}for(let K=0;K<q.added.length;K++){let re=q.added[K],oe=_.indexOf(re);if(oe===-1){for(let j=0;j<y.length;j++)if(j>=_.length){_.push(re),oe=j;break}else if(_[j]===null){_[j]=re,oe=j;break}if(oe===-1)break}let he=y[oe];he&&he.connect(re)}}let $=new X,ae=new X;function ce(q,K,re){$.setFromMatrixPosition(K.matrixWorld),ae.setFromMatrixPosition(re.matrixWorld);let oe=$.distanceTo(ae),he=K.projectionMatrix.elements,j=re.projectionMatrix.elements,Q=he[14]/(he[10]-1),F=he[14]/(he[10]+1),ve=(he[9]+1)/he[5],xe=(he[9]-1)/he[5],De=(he[8]-1)/he[0],Re=(j[8]+1)/j[0],Ue=Q*De,Ce=Q*Re,Se=oe/(-De+Re),Je=Se*-De;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Je),q.translateZ(Se),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),he[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let z=Q+Se,I=F+Se,M=Ue-Je,O=Ce+(oe-Je),U=ve*F/I*z,V=xe*F/I*z;q.projectionMatrix.makePerspective(M,O,U,V,z,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function fe(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let K=q.near,re=q.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(re=x.depthFar)),R.near=S.near=w.near=K,R.far=S.far=w.far=re,(C!==R.near||D!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,D=R.far),R.layers.mask=q.layers.mask|6,w.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let oe=q.parent,he=R.cameras;fe(R,oe);for(let j=0;j<he.length;j++)fe(he[j],oe);he.length===2?ce(R,w,S):R.projectionMatrix.copy(w.projectionMatrix),se(q,R,oe)};function se(q,K,re){re===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(re.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ih*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(q){return p[q]};let pe=null;function ge(q,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let re=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let oe=!1;re.length!==R.cameras.length&&(R.cameras.length=0,oe=!0);for(let F=0;F<re.length;F++){let ve=re[F],xe=null;if(d!==null)xe=d.getViewport(ve);else{let Re=u.getViewSubImage(f,ve);xe=Re.viewport,F===0&&(e.setRenderTargetTextures(m,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(m))}let De=P[F];De===void 0&&(De=new Sn,De.layers.enable(F),De.viewport=new wt,P[F]=De),De.matrix.fromArray(ve.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(ve.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(xe.x,xe.y,xe.width,xe.height),F===0&&(R.matrix.copy(De.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),oe===!0&&R.cameras.push(De)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let F=u.getDepthInformation(re[0]);F&&F.isValid&&F.texture&&x.init(F,r.renderState)}if(he&&he.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let F=0;F<re.length;F++){let ve=re[F].camera;if(ve){let xe=p[ve];xe||(xe=new _c,p[ve]=xe);let De=u.getCameraImage(ve);xe.sourceTexture=De}}}}for(let re=0;re<y.length;re++){let oe=_[re],he=y[re];oe!==null&&he!==void 0&&he.update(oe,K,l||o)}pe&&pe(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let de=new V1;de.setAnimationLoop(ge),this.setAnimationLoop=function(q){pe=q},this.dispose=function(){}}},js=new Ln,s3=new ft;function o3(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Ld(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,b,T,m){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),u(x,p)):p.isMeshPhongMaterial?(s(x,p),h(x,p)):p.isMeshStandardMaterial?(s(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,m)):p.isMeshMatcapMaterial?(s(x,p),g(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),v(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,b,T):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Tn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Tn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let b=e.get(p),T=b.envMap,m=b.envMapRotation;T&&(x.envMap.value=T,js.copy(m),js.x*=-1,js.y*=-1,js.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),x.envMapRotation.value.setFromMatrix4(s3.makeRotationFromEuler(js)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,b,T){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*b,x.scale.value=T*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,b){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){let b=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function a3(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,T){let m=T.program;n.uniformBlockBinding(b,m)}function l(b,T){let m=r[b.id];m===void 0&&(g(b),m=h(b),r[b.id]=m,b.addEventListener("dispose",x));let y=T.program;n.updateUBOMapping(b,y);let _=e.render.frame;s[b.id]!==_&&(f(b),s[b.id]=_)}function h(b){let T=u();b.__bindingPointIndex=T;let m=i.createBuffer(),y=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,y,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,m),m}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let T=r[b.id],m=b.uniforms,y=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let _=0,E=m.length;_<E;_++){let A=Array.isArray(m[_])?m[_]:[m[_]];for(let w=0,S=A.length;w<S;w++){let P=A[w];if(d(P,_,w,y)===!0){let R=P.__offset,C=Array.isArray(P.value)?P.value:[P.value],D=0;for(let B=0;B<C.length;B++){let L=C[B],J=v(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,R+D,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,D),D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,T,m,y){let _=b.value,E=T+"_"+m;if(y[E]===void 0)return typeof _=="number"||typeof _=="boolean"?y[E]=_:y[E]=_.clone(),!0;{let A=y[E];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return y[E]=_,!0}else if(A.equals(_)===!1)return A.copy(_),!0}return!1}function g(b){let T=b.uniforms,m=0,y=16;for(let E=0,A=T.length;E<A;E++){let w=Array.isArray(T[E])?T[E]:[T[E]];for(let S=0,P=w.length;S<P;S++){let R=w[S],C=Array.isArray(R.value)?R.value:[R.value];for(let D=0,B=C.length;D<B;D++){let L=C[D],J=v(L),$=m%y,ae=$%J.boundary,ce=$+ae;m+=ae,ce!==0&&y-ce<J.storage&&(m+=y-ce),R.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=m,m+=J.storage}}}let _=m%y;return _>0&&(m+=y-_),b.__size=m,b.__cache={},this}function v(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function x(b){let T=b.target;T.removeEventListener("dispose",x);let m=o.indexOf(T.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Ru=class{constructor(e={}){let{canvas:t=f1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),x=null,p=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Br,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,y=!1;this._outputColorSpace=Dt;let _=0,E=0,A=null,w=-1,S=null,P=new wt,R=new wt,C=null,D=new Xe(0),B=0,L=t.width,J=t.height,$=1,ae=null,ce=null,fe=new wt(0,0,L,J),se=new wt(0,0,L,J),pe=!1,ge=new ea,de=!1,q=!1,K=new ft,re=new X,oe=new wt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function Q(){return A===null?$:1}let F=n;function ve(k,ne){return t.getContext(k,ne)}try{let k={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Te,!1),F===null){let ne="webgl2";if(F=ve(ne,k),F===null)throw ve(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let xe,De,Re,Ue,Ce,Se,Je,z,I,M,O,U,V,N,H,ee,te,G,Y,W,me,ye,Ae,We;function Z(){xe=new w_(F),xe.init(),ye=new n3(F,xe),De=new v_(F,xe,e,ye),Re=new e3(F,xe),De.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),Ue=new C_(F),Ce=new Vb,Se=new t3(F,xe,Re,Ce,De,ye,Ue),Je=new __(m),z=new T_(m),I=new Uv(F),Ae=new g_(F,I),M=new E_(F,I,Ue,Ae),O=new P_(F,M,I,Ue),Y=new R_(F,De,Se),ee=new y_(Ce),U=new zb(m,Je,z,xe,De,Ae,ee),V=new o3(m,Ce),N=new Hb,H=new Zb(xe),G=new m_(m,Je,z,Re,O,d,c),te=new jb(m,O,De),We=new a3(F,Ue,De,Re),W=new x_(F,xe,Ue),me=new A_(F,xe,Ue),Ue.programs=U.programs,m.capabilities=De,m.extensions=xe,m.properties=Ce,m.renderLists=N,m.shadowMap=te,m.state=Re,m.info=Ue}Z();let we=new Kd(m,F);this.xr=we,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let k=xe.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=xe.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(k){k!==void 0&&($=k,this.setSize(L,J,!1))},this.getSize=function(k){return k.set(L,J)},this.setSize=function(k,ne,le=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=k,J=ne,t.width=Math.floor(k*$),t.height=Math.floor(ne*$),le===!0&&(t.style.width=k+"px",t.style.height=ne+"px"),this.setViewport(0,0,k,ne)},this.getDrawingBufferSize=function(k){return k.set(L*$,J*$).floor()},this.setDrawingBufferSize=function(k,ne,le){L=k,J=ne,$=le,t.width=Math.floor(k*le),t.height=Math.floor(ne*le),this.setViewport(0,0,k,ne)},this.getCurrentViewport=function(k){return k.copy(P)},this.getViewport=function(k){return k.copy(fe)},this.setViewport=function(k,ne,le,ue){k.isVector4?fe.set(k.x,k.y,k.z,k.w):fe.set(k,ne,le,ue),Re.viewport(P.copy(fe).multiplyScalar($).round())},this.getScissor=function(k){return k.copy(se)},this.setScissor=function(k,ne,le,ue){k.isVector4?se.set(k.x,k.y,k.z,k.w):se.set(k,ne,le,ue),Re.scissor(R.copy(se).multiplyScalar($).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(k){Re.setScissorTest(pe=k)},this.setOpaqueSort=function(k){ae=k},this.setTransparentSort=function(k){ce=k},this.getClearColor=function(k){return k.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(k=!0,ne=!0,le=!0){let ue=0;if(k){let ie=!1;if(A!==null){let Ie=A.texture.format;ie=Ie===Zh||Ie===$h||Ie===Yh}if(ie){let Ie=A.texture.type,Ne=Ie===qi||Ie===cr||Ie===sa||Ie===aa||Ie===Wh||Ie===Xh,Ge=G.getClearColor(),ze=G.getClearAlpha(),Ze=Ge.r,Ke=Ge.g,Ye=Ge.b;Ne?(g[0]=Ze,g[1]=Ke,g[2]=Ye,g[3]=ze,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=Ze,v[1]=Ke,v[2]=Ye,v[3]=ze,F.clearBufferiv(F.COLOR,0,v))}else ue|=F.COLOR_BUFFER_BIT}ne&&(ue|=F.DEPTH_BUFFER_BIT),le&&(ue|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),G.dispose(),N.dispose(),H.dispose(),Ce.dispose(),Je.dispose(),z.dispose(),O.dispose(),Ae.dispose(),We.dispose(),U.dispose(),we.dispose(),we.removeEventListener("sessionstart",tr),we.removeEventListener("sessionend",P0),As.stop()};function Pe(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let k=Ue.autoReset,ne=te.enabled,le=te.autoUpdate,ue=te.needsUpdate,ie=te.type;Z(),Ue.autoReset=k,te.enabled=ne,te.autoUpdate=le,te.needsUpdate=ue,te.type=ie}function Te(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function be(k){let ne=k.target;ne.removeEventListener("dispose",be),He(ne)}function He(k){tt(k),Ce.remove(k)}function tt(k){let ne=Ce.get(k).programs;ne!==void 0&&(ne.forEach(function(le){U.releaseProgram(le)}),k.isShaderMaterial&&U.releaseShaderCache(k))}this.renderBufferDirect=function(k,ne,le,ue,ie,Ie){ne===null&&(ne=he);let Ne=ie.isMesh&&ie.matrixWorld.determinant()<0,Ge=gx(k,ne,le,ue,ie);Re.setMaterial(ue,Ne);let ze=le.index,Ze=1;if(ue.wireframe===!0){if(ze=M.getWireframeAttribute(le),ze===void 0)return;Ze=2}let Ke=le.drawRange,Ye=le.attributes.position,ut=Ke.start*Ze,Pt=(Ke.start+Ke.count)*Ze;Ie!==null&&(ut=Math.max(ut,Ie.start*Ze),Pt=Math.min(Pt,(Ie.start+Ie.count)*Ze)),ze!==null?(ut=Math.max(ut,0),Pt=Math.min(Pt,ze.count)):Ye!=null&&(ut=Math.max(ut,0),Pt=Math.min(Pt,Ye.count));let Yt=Pt-ut;if(Yt<0||Yt===1/0)return;Ae.setup(ie,ue,Ge,le,ze);let Bt,Lt=W;if(ze!==null&&(Bt=I.get(ze),Lt=me,Lt.setIndex(Bt)),ie.isMesh)ue.wireframe===!0?(Re.setLineWidth(ue.wireframeLinewidth*Q()),Lt.setMode(F.LINES)):Lt.setMode(F.TRIANGLES);else if(ie.isLine){let $e=ue.linewidth;$e===void 0&&($e=1),Re.setLineWidth($e*Q()),ie.isLineSegments?Lt.setMode(F.LINES):ie.isLineLoop?Lt.setMode(F.LINE_LOOP):Lt.setMode(F.LINE_STRIP)}else ie.isPoints?Lt.setMode(F.POINTS):ie.isSprite&&Lt.setMode(F.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Yo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Lt.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let $e=ie._multiDrawStarts,Xt=ie._multiDrawCounts,xt=ie._multiDrawCount,ai=ze?I.get(ze).bytesPerElement:1,_o=Ce.get(ue).currentProgram.getUniforms();for(let ci=0;ci<xt;ci++)_o.setValue(F,"_gl_DrawID",ci),Lt.render($e[ci]/ai,Xt[ci])}else if(ie.isInstancedMesh)Lt.renderInstances(ut,Yt,ie.count);else if(le.isInstancedBufferGeometry){let $e=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Xt=Math.min(le.instanceCount,$e);Lt.renderInstances(ut,Yt,Xt)}else Lt.render(ut,Yt)};function Ut(k,ne,le){k.transparent===!0&&k.side===Ct&&k.forceSinglePass===!1?(k.side=Tn,k.needsUpdate=!0,gl(k,ne,le),k.side=Xi,k.needsUpdate=!0,gl(k,ne,le),k.side=Ct):gl(k,ne,le)}this.compile=function(k,ne,le=null){le===null&&(le=k),p=H.get(le),p.init(ne),T.push(p),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ne.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),k!==le&&k.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ne.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),p.setupLights();let ue=new Set;return k.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ie=ie.material;if(Ie)if(Array.isArray(Ie))for(let Ne=0;Ne<Ie.length;Ne++){let Ge=Ie[Ne];Ut(Ge,le,ie),ue.add(Ge)}else Ut(Ie,le,ie),ue.add(Ie)}),p=T.pop(),ue},this.compileAsync=function(k,ne,le=null){let ue=this.compile(k,ne,le);return new Promise(ie=>{function Ie(){if(ue.forEach(function(Ne){Ce.get(Ne).currentProgram.isReady()&&ue.delete(Ne)}),ue.size===0){ie(k);return}setTimeout(Ie,10)}xe.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let _t=null;function Ar(k){_t&&_t(k)}function tr(){As.stop()}function P0(){As.start()}let As=new V1;As.setAnimationLoop(Ar),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(k){_t=k,we.setAnimationLoop(k),k===null?As.stop():As.start()},we.addEventListener("sessionstart",tr),we.addEventListener("sessionend",P0),this.render=function(k,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(ne),ne=we.getCamera()),k.isScene===!0&&k.onBeforeRender(m,k,ne,A),p=H.get(k,T.length),p.init(ne),T.push(p),K.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),ge.setFromProjectionMatrix(K,Wi,ne.reversedDepth),q=this.localClippingEnabled,de=ee.init(this.clippingPlanes,q),x=N.get(k,b.length),x.init(),b.push(x),we.enabled===!0&&we.isPresenting===!0){let Ie=m.xr.getDepthSensingMesh();Ie!==null&&Mf(Ie,ne,-1/0,m.sortObjects)}Mf(k,ne,0,m.sortObjects),x.finish(),m.sortObjects===!0&&x.sort(ae,ce),j=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,j&&G.addToRenderList(x,k),this.info.render.frame++,de===!0&&ee.beginShadows();let le=p.state.shadowsArray;te.render(le,k,ne),de===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=x.opaque,ie=x.transmissive;if(p.setupLights(),ne.isArrayCamera){let Ie=ne.cameras;if(ie.length>0)for(let Ne=0,Ge=Ie.length;Ne<Ge;Ne++){let ze=Ie[Ne];D0(ue,ie,k,ze)}j&&G.render(k);for(let Ne=0,Ge=Ie.length;Ne<Ge;Ne++){let ze=Ie[Ne];I0(x,k,ze,ze.viewport)}}else ie.length>0&&D0(ue,ie,k,ne),j&&G.render(k),I0(x,k,ne);A!==null&&E===0&&(Se.updateMultisampleRenderTarget(A),Se.updateRenderTargetMipmap(A)),k.isScene===!0&&k.onAfterRender(m,k,ne),Ae.resetDefaultState(),w=-1,S=null,T.pop(),T.length>0?(p=T[T.length-1],de===!0&&ee.setGlobalState(m.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function Mf(k,ne,le,ue){if(k.visible===!1)return;if(k.layers.test(ne.layers)){if(k.isGroup)le=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(ne);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||ge.intersectsSprite(k)){ue&&oe.setFromMatrixPosition(k.matrixWorld).applyMatrix4(K);let Ne=O.update(k),Ge=k.material;Ge.visible&&x.push(k,Ne,Ge,le,oe.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||ge.intersectsObject(k))){let Ne=O.update(k),Ge=k.material;if(ue&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),oe.copy(k.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),oe.copy(Ne.boundingSphere.center)),oe.applyMatrix4(k.matrixWorld).applyMatrix4(K)),Array.isArray(Ge)){let ze=Ne.groups;for(let Ze=0,Ke=ze.length;Ze<Ke;Ze++){let Ye=ze[Ze],ut=Ge[Ye.materialIndex];ut&&ut.visible&&x.push(k,Ne,ut,le,oe.z,Ye)}}else Ge.visible&&x.push(k,Ne,Ge,le,oe.z,null)}}let Ie=k.children;for(let Ne=0,Ge=Ie.length;Ne<Ge;Ne++)Mf(Ie[Ne],ne,le,ue)}function I0(k,ne,le,ue){let ie=k.opaque,Ie=k.transmissive,Ne=k.transparent;p.setupLightsView(le),de===!0&&ee.setGlobalState(m.clippingPlanes,le),ue&&Re.viewport(P.copy(ue)),ie.length>0&&ml(ie,ne,le),Ie.length>0&&ml(Ie,ne,le),Ne.length>0&&ml(Ne,ne,le),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function D0(k,ne,le,ue){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ue.id]===void 0&&(p.state.transmissionRenderTarget[ue.id]=new Ti(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?oa:qi,minFilter:wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let Ie=p.state.transmissionRenderTarget[ue.id],Ne=ue.viewport||P;Ie.setSize(Ne.z*m.transmissionResolutionScale,Ne.w*m.transmissionResolutionScale);let Ge=m.getRenderTarget(),ze=m.getActiveCubeFace(),Ze=m.getActiveMipmapLevel();m.setRenderTarget(Ie),m.getClearColor(D),B=m.getClearAlpha(),B<1&&m.setClearColor(16777215,.5),m.clear(),j&&G.render(le);let Ke=m.toneMapping;m.toneMapping=Br;let Ye=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),p.setupLightsView(ue),de===!0&&ee.setGlobalState(m.clippingPlanes,ue),ml(k,le,ue),Se.updateMultisampleRenderTarget(Ie),Se.updateRenderTargetMipmap(Ie),xe.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Pt=0,Yt=ne.length;Pt<Yt;Pt++){let Bt=ne[Pt],Lt=Bt.object,$e=Bt.geometry,Xt=Bt.material,xt=Bt.group;if(Xt.side===Ct&&Lt.layers.test(ue.layers)){let ai=Xt.side;Xt.side=Tn,Xt.needsUpdate=!0,L0(Lt,le,ue,$e,Xt,xt),Xt.side=ai,Xt.needsUpdate=!0,ut=!0}}ut===!0&&(Se.updateMultisampleRenderTarget(Ie),Se.updateRenderTargetMipmap(Ie))}m.setRenderTarget(Ge,ze,Ze),m.setClearColor(D,B),Ye!==void 0&&(ue.viewport=Ye),m.toneMapping=Ke}function ml(k,ne,le){let ue=ne.isScene===!0?ne.overrideMaterial:null;for(let ie=0,Ie=k.length;ie<Ie;ie++){let Ne=k[ie],Ge=Ne.object,ze=Ne.geometry,Ze=Ne.group,Ke=Ne.material;Ke.allowOverride===!0&&ue!==null&&(Ke=ue),Ge.layers.test(le.layers)&&L0(Ge,ne,le,ze,Ke,Ze)}}function L0(k,ne,le,ue,ie,Ie){k.onBeforeRender(m,ne,le,ue,ie,Ie),k.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),ie.onBeforeRender(m,ne,le,ue,k,Ie),ie.transparent===!0&&ie.side===Ct&&ie.forceSinglePass===!1?(ie.side=Tn,ie.needsUpdate=!0,m.renderBufferDirect(le,ne,ue,ie,k,Ie),ie.side=Xi,ie.needsUpdate=!0,m.renderBufferDirect(le,ne,ue,ie,k,Ie),ie.side=Ct):m.renderBufferDirect(le,ne,ue,ie,k,Ie),k.onAfterRender(m,ne,le,ue,ie,Ie)}function gl(k,ne,le){ne.isScene!==!0&&(ne=he);let ue=Ce.get(k),ie=p.state.lights,Ie=p.state.shadowsArray,Ne=ie.state.version,Ge=U.getParameters(k,ie.state,Ie,ne,le),ze=U.getProgramCacheKey(Ge),Ze=ue.programs;ue.environment=k.isMeshStandardMaterial?ne.environment:null,ue.fog=ne.fog,ue.envMap=(k.isMeshStandardMaterial?z:Je).get(k.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&k.envMap===null?ne.environmentRotation:k.envMapRotation,Ze===void 0&&(k.addEventListener("dispose",be),Ze=new Map,ue.programs=Ze);let Ke=Ze.get(ze);if(Ke!==void 0){if(ue.currentProgram===Ke&&ue.lightsStateVersion===Ne)return k0(k,Ge),Ke}else Ge.uniforms=U.getUniforms(k),k.onBeforeCompile(Ge,m),Ke=U.acquireProgram(Ge,ze),Ze.set(ze,Ke),ue.uniforms=Ge.uniforms;let Ye=ue.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ye.clippingPlanes=ee.uniform),k0(k,Ge),ue.needsLights=vx(k),ue.lightsStateVersion=Ne,ue.needsLights&&(Ye.ambientLightColor.value=ie.state.ambient,Ye.lightProbe.value=ie.state.probe,Ye.directionalLights.value=ie.state.directional,Ye.directionalLightShadows.value=ie.state.directionalShadow,Ye.spotLights.value=ie.state.spot,Ye.spotLightShadows.value=ie.state.spotShadow,Ye.rectAreaLights.value=ie.state.rectArea,Ye.ltc_1.value=ie.state.rectAreaLTC1,Ye.ltc_2.value=ie.state.rectAreaLTC2,Ye.pointLights.value=ie.state.point,Ye.pointLightShadows.value=ie.state.pointShadow,Ye.hemisphereLights.value=ie.state.hemi,Ye.directionalShadowMap.value=ie.state.directionalShadowMap,Ye.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ye.spotShadowMap.value=ie.state.spotShadowMap,Ye.spotLightMatrix.value=ie.state.spotLightMatrix,Ye.spotLightMap.value=ie.state.spotLightMap,Ye.pointShadowMap.value=ie.state.pointShadowMap,Ye.pointShadowMatrix.value=ie.state.pointShadowMatrix),ue.currentProgram=Ke,ue.uniformsList=null,Ke}function U0(k){if(k.uniformsList===null){let ne=k.currentProgram.getUniforms();k.uniformsList=ua.seqWithValue(ne.seq,k.uniforms)}return k.uniformsList}function k0(k,ne){let le=Ce.get(k);le.outputColorSpace=ne.outputColorSpace,le.batching=ne.batching,le.batchingColor=ne.batchingColor,le.instancing=ne.instancing,le.instancingColor=ne.instancingColor,le.instancingMorph=ne.instancingMorph,le.skinning=ne.skinning,le.morphTargets=ne.morphTargets,le.morphNormals=ne.morphNormals,le.morphColors=ne.morphColors,le.morphTargetsCount=ne.morphTargetsCount,le.numClippingPlanes=ne.numClippingPlanes,le.numIntersection=ne.numClipIntersection,le.vertexAlphas=ne.vertexAlphas,le.vertexTangents=ne.vertexTangents,le.toneMapping=ne.toneMapping}function gx(k,ne,le,ue,ie){ne.isScene!==!0&&(ne=he),Se.resetTextureUnits();let Ie=ne.fog,Ne=ue.isMeshStandardMaterial?ne.environment:null,Ge=A===null?m.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Gs,ze=(ue.isMeshStandardMaterial?z:Je).get(ue.envMap||Ne),Ze=ue.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Ke=!!le.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ye=!!le.morphAttributes.position,ut=!!le.morphAttributes.normal,Pt=!!le.morphAttributes.color,Yt=Br;ue.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Yt=m.toneMapping);let Bt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Lt=Bt!==void 0?Bt.length:0,$e=Ce.get(ue),Xt=p.state.lights;if(de===!0&&(q===!0||k!==S)){let Hn=k===S&&ue.id===w;ee.setState(ue,k,Hn)}let xt=!1;ue.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Xt.state.version||$e.outputColorSpace!==Ge||ie.isBatchedMesh&&$e.batching===!1||!ie.isBatchedMesh&&$e.batching===!0||ie.isBatchedMesh&&$e.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&$e.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&$e.instancing===!1||!ie.isInstancedMesh&&$e.instancing===!0||ie.isSkinnedMesh&&$e.skinning===!1||!ie.isSkinnedMesh&&$e.skinning===!0||ie.isInstancedMesh&&$e.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&$e.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&$e.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&$e.instancingMorph===!1&&ie.morphTexture!==null||$e.envMap!==ze||ue.fog===!0&&$e.fog!==Ie||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ee.numPlanes||$e.numIntersection!==ee.numIntersection)||$e.vertexAlphas!==Ze||$e.vertexTangents!==Ke||$e.morphTargets!==Ye||$e.morphNormals!==ut||$e.morphColors!==Pt||$e.toneMapping!==Yt||$e.morphTargetsCount!==Lt)&&(xt=!0):(xt=!0,$e.__version=ue.version);let ai=$e.currentProgram;xt===!0&&(ai=gl(ue,ne,ie));let _o=!1,ci=!1,Xa=!1,qt=ai.getUniforms(),_i=$e.uniforms;if(Re.useProgram(ai.program)&&(_o=!0,ci=!0,Xa=!0),ue.id!==w&&(w=ue.id,ci=!0),_o||S!==k){Re.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),qt.setValue(F,"projectionMatrix",k.projectionMatrix),qt.setValue(F,"viewMatrix",k.matrixWorldInverse);let Qn=qt.map.cameraPosition;Qn!==void 0&&Qn.setValue(F,re.setFromMatrixPosition(k.matrixWorld)),De.logarithmicDepthBuffer&&qt.setValue(F,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&qt.setValue(F,"isOrthographic",k.isOrthographicCamera===!0),S!==k&&(S=k,ci=!0,Xa=!0)}if(ie.isSkinnedMesh){qt.setOptional(F,ie,"bindMatrix"),qt.setOptional(F,ie,"bindMatrixInverse");let Hn=ie.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),qt.setValue(F,"boneTexture",Hn.boneTexture,Se))}ie.isBatchedMesh&&(qt.setOptional(F,ie,"batchingTexture"),qt.setValue(F,"batchingTexture",ie._matricesTexture,Se),qt.setOptional(F,ie,"batchingIdTexture"),qt.setValue(F,"batchingIdTexture",ie._indirectTexture,Se),qt.setOptional(F,ie,"batchingColorTexture"),ie._colorsTexture!==null&&qt.setValue(F,"batchingColorTexture",ie._colorsTexture,Se));let bi=le.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&Y.update(ie,le,ai),(ci||$e.receiveShadow!==ie.receiveShadow)&&($e.receiveShadow=ie.receiveShadow,qt.setValue(F,"receiveShadow",ie.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(_i.envMap.value=ze,_i.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&ne.environment!==null&&(_i.envMapIntensity.value=ne.environmentIntensity),ci&&(qt.setValue(F,"toneMappingExposure",m.toneMappingExposure),$e.needsLights&&xx(_i,Xa),Ie&&ue.fog===!0&&V.refreshFogUniforms(_i,Ie),V.refreshMaterialUniforms(_i,ue,$,J,p.state.transmissionRenderTarget[k.id]),ua.upload(F,U0($e),_i,Se)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(ua.upload(F,U0($e),_i,Se),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&qt.setValue(F,"center",ie.center),qt.setValue(F,"modelViewMatrix",ie.modelViewMatrix),qt.setValue(F,"normalMatrix",ie.normalMatrix),qt.setValue(F,"modelMatrix",ie.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Hn=ue.uniformsGroups;for(let Qn=0,Tf=Hn.length;Qn<Tf;Qn++){let Cs=Hn[Qn];We.update(Cs,ai),We.bind(Cs,ai)}}return ai}function xx(k,ne){k.ambientLightColor.needsUpdate=ne,k.lightProbe.needsUpdate=ne,k.directionalLights.needsUpdate=ne,k.directionalLightShadows.needsUpdate=ne,k.pointLights.needsUpdate=ne,k.pointLightShadows.needsUpdate=ne,k.spotLights.needsUpdate=ne,k.spotLightShadows.needsUpdate=ne,k.rectAreaLights.needsUpdate=ne,k.hemisphereLights.needsUpdate=ne}function vx(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(k,ne,le){let ue=Ce.get(k);ue.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),Ce.get(k.texture).__webglTexture=ne,Ce.get(k.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:le,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,ne){let le=Ce.get(k);le.__webglFramebuffer=ne,le.__useDefaultFramebuffer=ne===void 0};let yx=F.createFramebuffer();this.setRenderTarget=function(k,ne=0,le=0){A=k,_=ne,E=le;let ue=!0,ie=null,Ie=!1,Ne=!1;if(k){let ze=Ce.get(k);if(ze.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(F.FRAMEBUFFER,null),ue=!1;else if(ze.__webglFramebuffer===void 0)Se.setupRenderTarget(k);else if(ze.__hasExternalTextures)Se.rebindTextures(k,Ce.get(k.texture).__webglTexture,Ce.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Ye=k.depthTexture;if(ze.__boundDepthTexture!==Ye){if(Ye!==null&&Ce.has(Ye)&&(k.width!==Ye.image.width||k.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(k)}}let Ze=k.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ne=!0);let Ke=Ce.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Ke[ne])?ie=Ke[ne][le]:ie=Ke[ne],Ie=!0):k.samples>0&&Se.useMultisampledRTT(k)===!1?ie=Ce.get(k).__webglMultisampledFramebuffer:Array.isArray(Ke)?ie=Ke[le]:ie=Ke,P.copy(k.viewport),R.copy(k.scissor),C=k.scissorTest}else P.copy(fe).multiplyScalar($).floor(),R.copy(se).multiplyScalar($).floor(),C=pe;if(le!==0&&(ie=yx),Re.bindFramebuffer(F.FRAMEBUFFER,ie)&&ue&&Re.drawBuffers(k,ie),Re.viewport(P),Re.scissor(R),Re.setScissorTest(C),Ie){let ze=Ce.get(k.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ze.__webglTexture,le)}else if(Ne){let ze=ne;for(let Ze=0;Ze<k.textures.length;Ze++){let Ke=Ce.get(k.textures[Ze]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ze,Ke.__webglTexture,le,ze)}}else if(k!==null&&le!==0){let ze=Ce.get(k.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ze.__webglTexture,le)}w=-1},this.readRenderTargetPixels=function(k,ne,le,ue,ie,Ie,Ne,Ge=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ce.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ne!==void 0&&(ze=ze[Ne]),ze){Re.bindFramebuffer(F.FRAMEBUFFER,ze);try{let Ze=k.textures[Ge],Ke=Ze.format,Ye=Ze.type;if(!De.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=k.width-ue&&le>=0&&le<=k.height-ie&&(k.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ge),F.readPixels(ne,le,ue,ie,ye.convert(Ke),ye.convert(Ye),Ie))}finally{let Ze=A!==null?Ce.get(A).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(k,ne,le,ue,ie,Ie,Ne,Ge=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ce.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ne!==void 0&&(ze=ze[Ne]),ze)if(ne>=0&&ne<=k.width-ue&&le>=0&&le<=k.height-ie){Re.bindFramebuffer(F.FRAMEBUFFER,ze);let Ze=k.textures[Ge],Ke=Ze.format,Ye=Ze.type;if(!De.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.bufferData(F.PIXEL_PACK_BUFFER,Ie.byteLength,F.STREAM_READ),k.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ge),F.readPixels(ne,le,ue,ie,ye.convert(Ke),ye.convert(Ye),0);let Pt=A!==null?Ce.get(A).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,Pt);let Yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await d1(F,Yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ie),F.deleteBuffer(ut),F.deleteSync(Yt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,ne=null,le=0){let ue=Math.pow(2,-le),ie=Math.floor(k.image.width*ue),Ie=Math.floor(k.image.height*ue),Ne=ne!==null?ne.x:0,Ge=ne!==null?ne.y:0;Se.setTexture2D(k,0),F.copyTexSubImage2D(F.TEXTURE_2D,le,0,0,Ne,Ge,ie,Ie),Re.unbindTexture()};let _x=F.createFramebuffer(),bx=F.createFramebuffer();this.copyTextureToTexture=function(k,ne,le=null,ue=null,ie=0,Ie=null){Ie===null&&(ie!==0?(Yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=ie,ie=0):Ie=0);let Ne,Ge,ze,Ze,Ke,Ye,ut,Pt,Yt,Bt=k.isCompressedTexture?k.mipmaps[Ie]:k.image;if(le!==null)Ne=le.max.x-le.min.x,Ge=le.max.y-le.min.y,ze=le.isBox3?le.max.z-le.min.z:1,Ze=le.min.x,Ke=le.min.y,Ye=le.isBox3?le.min.z:0;else{let bi=Math.pow(2,-ie);Ne=Math.floor(Bt.width*bi),Ge=Math.floor(Bt.height*bi),k.isDataArrayTexture?ze=Bt.depth:k.isData3DTexture?ze=Math.floor(Bt.depth*bi):ze=1,Ze=0,Ke=0,Ye=0}ue!==null?(ut=ue.x,Pt=ue.y,Yt=ue.z):(ut=0,Pt=0,Yt=0);let Lt=ye.convert(ne.format),$e=ye.convert(ne.type),Xt;ne.isData3DTexture?(Se.setTexture3D(ne,0),Xt=F.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(Se.setTexture2DArray(ne,0),Xt=F.TEXTURE_2D_ARRAY):(Se.setTexture2D(ne,0),Xt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,ne.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,ne.unpackAlignment);let xt=F.getParameter(F.UNPACK_ROW_LENGTH),ai=F.getParameter(F.UNPACK_IMAGE_HEIGHT),_o=F.getParameter(F.UNPACK_SKIP_PIXELS),ci=F.getParameter(F.UNPACK_SKIP_ROWS),Xa=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Bt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Bt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ye);let qt=k.isDataArrayTexture||k.isData3DTexture,_i=ne.isDataArrayTexture||ne.isData3DTexture;if(k.isDepthTexture){let bi=Ce.get(k),Hn=Ce.get(ne),Qn=Ce.get(bi.__renderTarget),Tf=Ce.get(Hn.__renderTarget);Re.bindFramebuffer(F.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,Tf.__webglFramebuffer);for(let Cs=0;Cs<ze;Cs++)qt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(k).__webglTexture,ie,Ye+Cs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(ne).__webglTexture,Ie,Yt+Cs)),F.blitFramebuffer(Ze,Ke,Ne,Ge,ut,Pt,Ne,Ge,F.DEPTH_BUFFER_BIT,F.NEAREST);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ie!==0||k.isRenderTargetTexture||Ce.has(k)){let bi=Ce.get(k),Hn=Ce.get(ne);Re.bindFramebuffer(F.READ_FRAMEBUFFER,_x),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,bx);for(let Qn=0;Qn<ze;Qn++)qt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bi.__webglTexture,ie,Ye+Qn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bi.__webglTexture,ie),_i?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Hn.__webglTexture,Ie,Yt+Qn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Hn.__webglTexture,Ie),ie!==0?F.blitFramebuffer(Ze,Ke,Ne,Ge,ut,Pt,Ne,Ge,F.COLOR_BUFFER_BIT,F.NEAREST):_i?F.copyTexSubImage3D(Xt,Ie,ut,Pt,Yt+Qn,Ze,Ke,Ne,Ge):F.copyTexSubImage2D(Xt,Ie,ut,Pt,Ze,Ke,Ne,Ge);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _i?k.isDataTexture||k.isData3DTexture?F.texSubImage3D(Xt,Ie,ut,Pt,Yt,Ne,Ge,ze,Lt,$e,Bt.data):ne.isCompressedArrayTexture?F.compressedTexSubImage3D(Xt,Ie,ut,Pt,Yt,Ne,Ge,ze,Lt,Bt.data):F.texSubImage3D(Xt,Ie,ut,Pt,Yt,Ne,Ge,ze,Lt,$e,Bt):k.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ie,ut,Pt,Ne,Ge,Lt,$e,Bt.data):k.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ie,ut,Pt,Bt.width,Bt.height,Lt,Bt.data):F.texSubImage2D(F.TEXTURE_2D,Ie,ut,Pt,Ne,Ge,Lt,$e,Bt);F.pixelStorei(F.UNPACK_ROW_LENGTH,xt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ai),F.pixelStorei(F.UNPACK_SKIP_PIXELS,_o),F.pixelStorei(F.UNPACK_SKIP_ROWS,ci),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Xa),Ie===0&&ne.generateMipmaps&&F.generateMipmap(Xt),Re.unbindTexture()},this.initRenderTarget=function(k){Ce.get(k).__webglFramebuffer===void 0&&Se.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Se.setTextureCube(k,0):k.isData3DTexture?Se.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Se.setTexture2DArray(k,0):Se.setTexture2D(k,0),Re.unbindTexture()},this.resetState=function(){_=0,E=0,A=null,Re.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var da;function c3(){if(da)return da;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let c=s+n()*55,l=o+n()*47,h=3+n()*4.7,u=e.createRadialGradient(c,l,0,c,l,5*h);u.addColorStop(0,"#ff0000"),u.addColorStop(.18,"#ff0000"),u.addColorStop(.206,"#481100"),u.addColorStop(.238,"#460000"),u.addColorStop(1,"#000"),e.fillStyle=u,e.fillRect(c-h*5,l-h*5,h*10,h*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(c,l,h*1.15,1.13,2.97),e.stroke();for(let f=0;f<8;f++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let d=n()*6.28,g=h+n()*8;e.moveTo(c+g*Math.cos(d),l+g*Math.sin(d)),e.lineTo(c+(g+5)*Math.cos(d),l+(g+3)*Math.sin(d)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let c=s+n()*40,l=o+n()*26,h=19+n()*98;e.moveTo(c,l),e.lineTo(c+h*.3,l-7),e.lineTo(c+h,l-h*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let c=0;c<12;c++){let l=c*Math.PI/6,h=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let u=1;u<6;u++)l+=(n()-.5)*.25,e.lineTo(o+u*h*Math.cos(l),a+u*h*Math.sin(l));e.stroke()}for(let c=0;c<5;c++)e.beginPath(),e.arc(o,a,5+c*6,c*.84,c*.84+1+n()*2),e.stroke()}return da=new mn(i),da.wrapS=da.wrapT=qn,da}var Qd=new WeakMap;function l3(i,e,t){if(Qd.has(i))return Qd.get(i);let n=[i],r=c3();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,c)=>{i.onBeforeCompile(a,c),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
`+a.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    scarPoint=position;
    float fold=smoothstep(.68,1.52,position.z)*smoothstep(.12,.81,-position.x)*smoothstep(.76,1.22,position.y);
    transformed+=vec3(.053,-.092,-.098)*fold*max(0.,stage-1.);
   `),a.fragmentShader=`varying vec3 scarPoint; uniform float stage; uniform sampler2D scarMap;
`+a.fragmentShader.replace("#include <opaque_fragment>",`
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
   `)},n.push(o)}return Qd.set(i,n),n}var pa;function h3(i){if(pa)return pa.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,c,l,h)=>{let u=new st;u.setAttribute("position",new et([...o,...a,...c,...l],3)),u.setIndex([0,1,2,0,2,3]),u.computeVertexNormals(),e.put(u,h,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,c,l]=n[o],h=[[a,c+.06,l-.021],[a,c+.044,l],[a+(o===4?.042:0),c-.031,l],[a,c-.049,l-.012]];if(s)for(let u=0;u<3;u++)r(s[u],h[u],h[u+1],s[u+1],u===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,c,l],[a,c,l+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,c+.029,l+.003],[a+.038,c-.027,l+.006]),s=h}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),pa=e.finish(new Mt({vertexColors:!0,side:Ct,metalness:.51,roughness:.41})),pa.castShadow=!0,pa.name="Torn armor",pa.clone()}function q1(i,e,t,n,r,s){let o=[];for(let f of i.children)!f.isMesh||f.material.map||o.push({node:f,slots:l3(f.material,f.material===r,f.material===s)});let a=h3(n),[c,l,h]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(c,l,h),i.add(a),a.visible=!1;let u=0;return function(d,g,v){let x=d<=26?3:d<=53?2:d<=80?1:0;if(x!==u){for(let p=0;p<o.length;p++)o[p].node.material=o[p].slots[x];a.visible=x>=2,u=x}if(a.visible){let p=.037*Math.sin(g*18)+.059*Math.min(1,v/37)*Math.sin(g*33);a.rotation.set(-.16+p,.24+p,x===3?.92+p:.26+p)}}}var Fc=new X;function Ci(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Fc.copy(e),Fc[n]=0,Fc.normalize();let l=.5*o/(o+a),h=1-Fc.angleTo(i)/c;return Math.sign(Fc[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Iu=class i extends Un{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new X,l=new X,h=new X(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,v=new X,x=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[b+0]=Ci(v,l,"z","y",s,n),d[b+1]=1-Ci(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),d[b+0]=1-Ci(v,l,"z","y",s,n),d[b+1]=1-Ci(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),d[b+0]=1-Ci(v,l,"x","z",s,e),d[b+1]=Ci(v,l,"z","x",s,n);break;case 3:v.set(0,-1,0),d[b+0]=1-Ci(v,l,"x","z",s,e),d[b+1]=1-Ci(v,l,"z","x",s,n);break;case 4:v.set(0,0,1),d[b+0]=1-Ci(v,l,"x","y",s,e),d[b+1]=1-Ci(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),d[b+0]=Ci(v,l,"x","y",s,e),d[b+1]=1-Ci(v,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var zr=X,Zi=8947068,Ri=1250583,ma=3290426,tp=13155755,Nc=14062910,Y1=16767614,$1=.866,Du=-.756,Z1=[1.66,1.74,1.58,1.66],ep=new Map,Oc,np,J1,K1,j1;function u3(i,e,t){if(!ep.has(t)){let n=i(),r=Z1[t];for(let o of[-1,1]){let a=o*$1;n.box(ma,a,r-.137,Du,.224,.068,.489),n.box(Zi,a,r-.177,Du,.209,.024,.472);for(let c of[-1,1]){let l=Du+c*.16;n.bar(ma,.036,[o*.615,1.014,l+.087*c],[a,r-.181,l],8),n.bar(Ri,.032,[o*.645,1.023,l-.13*c],[a,r-.195,l],8),n.bar(Zi,.023,[o*.747,1.188,l],[a,r-.184,l],7),n.box(Ri,a,r-.093,l,.211,.045,.055),n.bar(tp,.018,[a+o*.109,r-.136,l],[a+o*.123,r-.136,l],6)}}let s=n.finish(e);s.castShadow=!0,ep.set(t,s)}return ep.get(t).clone()}function f3(i,e){if(Oc)return;let t=i(),n=(u,f,d,g,v=12,x=f)=>t.bar(u,f,[0,0,d],[0,0,g],v,x);t.put(new Iu(.193,.184,.623,1,.023),ma,0,0,-.046),t.box(Ri,0,.088,-.059,.118,.043,.532),t.box(Zi,0,.111,-.084,.07,.009,.452),t.box(Ri,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(Ri,0,.011,.268,.139,.12,.045),t.box(Zi,0,.015,.292,.11,.087,.012),t.box(Ri,0,.013,.301,.073,.049,.008),t.box(Nc,0,.009,.306,.05,.013,.005),t.box(Zi,.1,0,-.026,.019,.104,.238),t.box(Ri,.112,.003,-.029,.01,.081,.19),t.box(Nc,.117,-.024,-.026,.006,.013,.139),t.box(ma,-.125,.013,.005,.071,.138,.308);for(let u=0;u<6;u++){let f=u*.051-.123;t.bar(Nc,.018,[-.137,.093,f],[-.068,.093,f],6),t.box(Ri,-.117,.099,f,.023,.028,.027)}for(let u of[-1,1]){for(let f of[.187,-.252])t.bar(tp,.014,[u*.099,.025,f],[u*.108,.025,f],6);t.box(Zi,u*.098,.063,-.052,.01,.013,.52),t.box(Ri,u*.084,-.064,-.099,.037,.051,.448)}n(Zi,.083,-.348,-.407),n(Ri,.078,-.408,-.869);for(let u=0;u<8;u++)n(u===0?Zi:ma,.087,-.429-.054*u,-.46-.054*u,10);n(Zi,.087,-.866,-.93,10,.056),n(ma,.044,-.928,-1.361),n(tp,.049,-1.021,-1.059),n(Ri,.066,-1.34,-1.539),n(Zi,.07,-1.337,-1.374),n(Nc,.071,-1.38,-1.397),n(Zi,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let u=0;u<4;u++)t.box(Ri,0,0,-1.418-u*.033,.137,.045,.018);Oc=t.finish(e),Oc.castShadow=!0,Oc.name="Riot pod";let r=i();r.bar(Nc,.024,[0,-.059,0],[0,.051,0],8),r.bar(Y1,.026,[0,-.063,0],[0,-.055,0],8),r.bar(Y1,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),np=r.finish(new Mt({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let u=0;u<10;u++){let f=2.4*u,d=.135+.21*(u%3)/2;s.bar(u%2?16740886:16757813,.085,[0,0,-.08],[d*Math.cos(f),d*Math.sin(f),-.31-.13*(u%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),J1=s.finish(new Qt({vertexColors:!0,transparent:!0,blending:ii,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),c=a.createRadialGradient(32,32,0,32,32,32);for(let[u,f]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])c.addColorStop(u,f);a.fillStyle=c,a.fillRect(0,0,64,64);let l=new mn(o);l.colorSpace=Dt,K1=new vc(new Qo({map:l,blending:ii,depthWrite:!1,toneMapped:!1}));let h=i();h.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),h.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),j1=h.finish(new Qt({vertexColors:!0,transparent:!0,blending:ii,depthWrite:!1,toneMapped:!1,side:Ct}))}function Q1(i,e,t,n,r){f3(n,r),e.add(u3(n,r,t));let s=[-1,1].map(E=>{let A=new Zt,w=Oc.clone(),S=J1.clone(),P=K1.clone();return A.position.set(E*$1,Z1[t],Du),A.rotation.order="YXZ",w.scale.x=E,A.add(w),e.add(A),w.add(S,P),S.position.z=-1.566,P.position.z=-1.82,S.visible=P.visible=!1,{d:E,pivot:A,gun:w,spark:S,glow:P,age:5,gain:1}}),o=Array.from({length:14},()=>({life:0,p:new zr,v:new zr,spin:0})),a=new Mn(np.geometry,np.material,o.length);a.name="Spent brass",a.frustumCulled=!1,a.instanceMatrix.setUsage(Ht);let c=j1.clone(),l=new At,h=new zr(0,1,0);c.visible=a.visible=!1,i.add(a,c);let u=0,f=0,d=1,g=0,v=new dn,x=new zr,p=new zr,b=new zr,T=new zr,m=new zr,y=new zr;function _(E,A){let w=E.round||0,S=w>u&&!E.out&&!E.reboot;if(w<u||E.reboot||E.out){d=1;for(let R of o)R.life=0;for(let R of s)R.age=1}u=w,d+=A,v.copy(i.quaternion).invert(),S&&(d=0,b.set(E.dx,1.91+E.dy,-E.beam).add(i.position),p.copy(b).sub(i.position).applyQuaternion(v).sub(e.position).applyQuaternion(l.quaternion.copy(e.quaternion).invert()));for(let R of s){let{pivot:C,gun:D,d:B,glow:L,spark:J}=R;if(R.age+=A,S){let ae=m.copy(p).sub(C.position),ce=Math.max(3,-ae.z);C.rotation.y=Me(-Math.atan2(ae.x,ce),-.2,.2),C.rotation.x=Me(Math.atan2(ae.y,ce),-.107,.158)}else if(d>.19){let ae=Math.exp(-A*10);C.rotation.y*=ae,C.rotation.x*=ae}if(S&&B===(w%2?1:-1)){R.age=0,R.gain=.73+Math.random()*.59,J.rotation.z=Math.random()*6.28;let ae=o[f++%o.length];ae.life=1,ae.spin=14+Math.random()*26,ae.p.set(.15*B,.023,-.032).applyQuaternion(C.quaternion).add(C.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),ae.v.set(B*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),ae.v.x+=E.vx,ae.v.z-=E.v*Math.cos(E.yaw),ae.v.y+=E.vy,T.set(0,0,-1.49).applyQuaternion(C.quaternion).add(C.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),x.copy(b).sub(T),g=x.length(),x.normalize()}D.position.z=.081*Math.exp(-R.age*26);let $=Math.max(0,1-R.age*16)*R.gain;J.visible=L.visible=$>0,$>0&&(J.scale.setScalar($),L.scale.setScalar(1.32*$))}let P=Me(d/.078,0,1);if(c.visible=P<1&&g>.3,c.visible){let R=Math.min(g,.5+P*g),C=Math.max(0,R-Math.min(4.15,g*.32));c.position.copy(T).addScaledVector(x,(R+C)*.5).sub(i.position).applyQuaternion(v),c.scale.set(1,R-C,1),c.quaternion.setFromUnitVectors(h,y.copy(x).applyQuaternion(v))}a.count=0;for(let R of o)if(R.life>0){let C=S&&R===o[(f-1)%o.length]?0:A;if(R.life-=C,R.p.addScaledVector(R.v,C),R.v.multiplyScalar(Math.exp(-.44*C)),R.v.y-=9.81*C,R.p.y<=_e(R.p.x,-R.p.z)){R.life=0;continue}l.position.copy(R.p).sub(i.position).applyQuaternion(v),l.rotation.set(R.life*R.spin,R.life*17,R.life*9),l.scale.setScalar(Math.min(1,Math.max(0,5*R.life))),l.updateMatrix(),a.setMatrixAt(a.count++,l.matrix)}a.visible=a.count>0,a.visible&&(a.instanceMatrix.needsUpdate=!0)}return{update:_,dispose(){a.dispose()}}}var{PI:Lu,sin:Bc,cos:ya,sqrt:tg,abs:d3,min:ng,max:Uu}=Math,ga=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function _a(i,e){let t=0;for(;t<ga.length-2&&ga[t+1][0]<i;)t++;let n=ga[t],r=ga[t+1],s=ga[t-1]||n,o=ga[t+2]||r,a=r[0]-n[0],c=Uu(0,ng(1,(i-n[0])/a)),l=(r[e]-s[e])/(r[0]-s[0]),h=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*c*c*(3-2*c)+a*c*(1-c)*(l*(1-c)-h*c)}function eg(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let c=0;c<=i;c++){n.push(...t(c/i,a/e)),s.push(c/i,a/e);let l=a*(i+1)+c;a&&c&&r.push(l-i-2,l-1,l,l-i-2,l,l-i-1)}let o=new st;return o.setAttribute("position",new et(n,3)),o.setAttribute("uv",new et(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function ri(i,e,t,n=0){let r=_a(e,2),s=_a(e,3),o=t>0?s*(1-.112*t)*tg(Uu(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?_a(e,1)-r:.746),e]}function zc(i,e,t=0){let n=ya(e*Lu/2),r=_a(i,2);return[Math.sign(e)*_a(i,3)*(1-.112*n)*tg(Uu(0,1-n**5)),r+(_a(i,1)-r)*n+t,i]}function mi(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function en(i,e,t,n,r=6){let s=new di(n.map(o=>new X(...o)));i.put(new us(s,r,t,6,!1),e,0,0,0)}function Vr(i,e,t,n,r,s,o,a,c=0){i.put(new gn(1,18,10).scale(s,o,a),e,t,n,r,c)}function xa(i,e,t,n,r,s,o,a,c=0){let l=new St(s,a,6,32).scale(1,o/s,1);i.put(l,e,t,n,r,c)}var xn=12630706,Gr=14868958,$n=921619,va=2303272,Ji=4802631,p3=[13555164,1053466,10790828,14248740,1255760],m3=[47103,16721184,16763648,16759884,16773071],g3=["526","71","13","27","88"];function ig(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let c=new Zt,l=e(),h=e(),u=e(),f=e(),d=e(),g=e(),v=p3[i],x=m3[i],p=i===1||i===4,b=i===1||i===3?1.37:1.327,T=(S,P,R,C,D)=>S.put(eg(R,C,D),P,0,0,0);T(l,v,32,54,(S,P)=>zc(-1.84+3.37*P,2*S-1));function m(S,P,R){T(d,1582127,P,R,S);for(let C of[D=>S(D,0),D=>S(D,1),D=>S(0,D),D=>S(1,D)]){let D=mi(12,C);en(u,$n,.016,D,12),en(h,i===1?Ji:xn,.007,D.map(([B,L,J])=>[B*1.01,L+.011,J*1.007]),12)}}for(let S of[-1,1]){let P=S>0;m((R,C)=>{let D=2*R-1,B=2*C-1,L=P?1.164+.191*B*(1-.23*D**6)-.077*D*D:-.578+.171*B*(1-.14*D**8)+.108*D*D;return zc(L,D*(P?.367:.418)*(1-.068*B**6),.014)},24,10)}for(let S=-16;S<=16;S++){let P=S/16;en(u,$n,.009,mi(4,R=>zc(1.391-.063*P*P+.095*R,P*.37,.009)),4)}en(h,xn,.009,mi(14,S=>zc(-1.836+1.03*S,0,.007)),18),u.box($n,0,.606,-.071,1.08,.347,2.95),u.box(va,0,.993,.012,1.02,.477,2.87),h.box(Ji,0,.419,-.12,.91,.053,2.86),T(l,v,20,6,(S,P)=>{let R=2*S-1;return[R*(.253+.112*P),.908-.068*P+.036*(1-R*R),-1.843+.048*R*R-.026*P]}),u.box($n,0,.869,-1.691,.73,.154,.281),h.bar(xn,.057,[0,.993,-1.828],[0,.996,-1.86],24),u.bar($n,.047,[0,.996,-1.859],[0,.998,-1.863],24),h.bar(Gr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),T(l,v,18,5,(S,P)=>{let R=zc(1.53,2*S-1);return[R[0],R[1]*(1-P)+P*1.083,1.527]});let y=document.createElement("canvas");y.width=1024,y.height=512;let _=y.getContext("2d");_.fillStyle=p?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(g3[i],0,13,972);let E=new mn(y);E.colorSpace=Dt,E.anisotropy=8;let A=new Mt({map:E,side:Ct,alphaTest:.47,roughness:.41,metalness:.31});for(let S of[-1,1]){if(T(l,v,40,10,(D,B)=>{let L=-1.84+3.37*D,J=ng(1,Uu(0,(d3(L)-.61)/.48)),$=ri(S,L,-B*(1-.74*J));return $[0]-=S*J*B*.116,$}),u.box(va,S*.548,.773,-.126,.065,.504,2.456),en(u,va,.022,mi(10,D=>ri(S,-.587+1.15*D,-.97,.003)),11),en(h,xn,.009,mi(10,D=>ri(S,-.587+1.15*D,-.915,.003)),11),i===2||i===3||i===4)for(let D=0;D<4;D++){let B=.054*D;en(u,$n,.021,mi(5,L=>ri(S,.409+B+(.338-B)*L,-.083-1.66*B,.024)),7),en(h,Ji,.008,mi(5,L=>ri(S,.409+B+(.338-B)*L,-.055-1.66*B,.025)),7)}m((D,B)=>{let L=.045*(2*B-1)**6,J=-.675+.882*D+(.319*B+L)*(1-D)-L*D;return ri(S,J,.064+.768*B-.025*(2*D-1)**8*(2*B-1),.013)},16,9),m((D,B)=>{let L=.067*(2*B-1)**6,J=.276+.698*D+(.048*B+L)*(1-D)-(.212*B*B+L)*D;return ri(S,J,.069+.734*B-.07*D*D*B,.013)},16,9);let P=(D,B,L,J,$,ae,ce)=>T(f,D,24,2,(fe,se)=>ri(S,B+L*fe,J+($-J)*fe+ae*(se-.5)*(.2+.8*fe),ce));P(p?12501951:$n,-.61,1.42,-.895,-.122,.29,.006),P(x,-.62,1.465,-.94,-.31,.067,.009),P(p?Ji:va,-.448,1.221,-.944,-.458,.086,.006);let R=new ot(eg(14,7,(D,B)=>ri(S,-.21-S*(D-.5)*.63,-.525+B*.453,.012)),A);R.receiveShadow=!0,c.add(R);for(let D of[-.66,.236])en(u,1512730,.006,mi(9,B=>ri(S,D,-.964*B,.012)),9);en(h,p?Ji:xn,.009,mi(22,D=>ri(S,-1.35+2.537*D,0,.005)),22),h.bar(Gr,.018,ri(S,.067,-.102,.034),ri(S,.19,-.102,.04)),h.bar(xn,.014,ri(S,-.51,.122),[.945*S,1.464,-.527]),Vr(h,v,.971*S,1.48,-.527,.078,.061,.043),Vr(d,7506578,.971*S,1.48,-.494,.066,.051,.012),h.bar(xn,.043,[S*.73,.512,-.757],[S*.73,.512,.757],12);for(let D of[-1,1]){let B=(L,J)=>{let $=(L-.5)*2.52,ae=.455+.523*J-.083*(2*L-1)**4;return[S*ae,.665+(.646-.082*J**4-.055*(1-J)**4)*ya($),D*(b+.628*Bc($))]};T(l,v,26,10,B),en(h,p?Ji:xn,.012,mi(26,L=>B(L,1)),26),T(f,$n,21,5,(L,J)=>{let $=B(L,J);return $[1]-=.021,$}),en(h,Ji,.014,mi(18,L=>B(L,.993)).map(([L,J,$])=>[L,J-.017,$]),18),en(u,$n,.023,mi(26,L=>B(L,.02)),26);for(let L of[0,1])en(h,Ji,.014,mi(10,J=>B(L,J)),10);h.bar(Ji,.032,[S*.5,.785,D*b],[S*.62,D<0?1.073:1.178,D*(b+.119)])}let C=.737*S;Vr(u,$n,C,1.015,-1.718,.14,.133,.158),Vr(l,v,C,1.045,-1.802,.193,.193,.193),Vr(h,Gr,C,1.05,-1.916,.181,.181,.094,.18),Vr(d,1382174,C,1.057,-1.955,.153,.153,.071,.18),xa(h,xn,C,1.051,-1.98,.165,.165,.013,.18),xa(g,16775393,C,1.064,-2.001,.122,.122,.012,.18),g.bar(16775919,.009,[C-.096,1.07,-2.028],[C+.096,1.07,-2.028]),Vr(u,$n,C,1.017,1.722,.129,.126,.154,-.45),Vr(l,v,C,1.037,1.806,.141,.182,.149,-.45),Vr(u,3671045,C,1.059,1.948,.103,.166,.046,-.45),xa(g,16717576,C,1.077,1.987,.072,.117,.012,-.45),xa(g,16740676,C,1.08,1.991,.073,.117,.004,-.45)}h.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let S=-2;S<=2;S++)u.bar($n,.045,[S*.152,.727,-1.942],[S*.152,.762,-2.001],14),h.bar(xn,.012,[S*.152,.586,-1.837],[S*.152,.586,-1.886],6);en(h,xn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let S of[-1,1])en(h,xn,.034,[[S*.413,.472,-1.314],[S*.448,.497,-1.759],[S*.474,.813,-2.01],[S*.46,1.005,-2.01]],13);u.box(va,0,.79,1.467,.94,.56,.22),h.box(7630694,0,.632,1.607,.614,.396,.263);for(let S=-5;S<=5;S++)h.box(xn,S*.047,.632,1.751,.012,.305,.042);let w=(S,P,R,C,D,B=24)=>S.bar(P,R,[0,.99,C],[0,.99,C+D],B);w(h,Ji,.284,1.47,.236),w(u,$n,.257,1.694,.018),xa(h,Gr,0,.99,1.71,.27,.27,.014);for(let S=0;S<13;S++){let P=2*Lu*S/13;h.box(S%3?10392969:xn,.157*ya(P),.99+.157*Bc(P),1.725,.19,.018,.055,.61,0,P+.165)}w(h,8749176,.094,1.705,.077),w(u,va,.068,1.776,.011),w(h,Gr,.041,1.78,.03,8);for(let S of[-1,1]){let P=S*.389;for(let R=0;R<4;R++){let C=Lu*(R+.5)/4;h.bar(Gr,.013,[S*.269*Bc(C),.99+.269*ya(C),1.707],[S*.269*Bc(C),.99+.269*ya(C),1.734],6)}for(let R=0;R<2;R++){let C=P+S*.038*R;en(u,1315348,.013,[[C,.698,1.731],[S*.501,.812,1.668],[S*.509,1.036,1.535],[S*.291,1.091+.025*R,1.511]],10)}for(let R=0;R<5;R++)h.box(9997182,.077*S,.427+R*.037,1.748,.138,.012,.088);h.box(5854548,P,.731,1.595,.226,.245,.22);for(let R=0;R<6;R++)h.box(xn,P,.624+R*.041,1.606,.262,.013,.236);u.bar($n,.104,[P,1.034,1.564],[P,1.211,1.564],16);for(let R=0;R<16;R++){let C=R*Lu/8,D=P+.102*Bc(C),B=1.564+.102*ya(C);h.bar(7893092,.008,[D,1.039,B],[D,1.215,B],5)}for(let R of[1.038,1.215])h.bar(Gr,.115,[P,R,1.564],[P,R+.021,1.564],18);for(let R=0;R<2;R++){let C=S*(.427-.114*R);en(h,R?10583896:9926753,.04,[[C,.661,1.523],[C,.48,1.715],[C*.39,.453+.083*R,1.85],[C*.37,.645+.081*R,1.861],[P,.79,1.702],[P,.917,1.65]],22)}h.bar(7563614,.098,[P,.938,1.532],[S*.377,.937,1.877],20),xa(h,Gr,S*.377,.937,1.877,.092,.092,.012),u.bar($n,.084,[S*.377,.937,1.86],[S*.377,.937,1.881],20),en(h,xn,.034,[[S*.565,.795,1.345],[S*.531,.684,1.7],[S*.391,.463,1.941],[S*.27,.441,1.958],[0,.441,1.954]],13),h.bar(xn,.035,[S*.48,.503,1.341],[S*.34,.442,1.944]),en(h,Gr,.028,[[S*.475,.588,1.822],[S*.362,.767,1.913],[S*.281,.79,1.925],[0,.79,1.932]],12),h.bar(Ji,.023,[S*.32,.791,1.925],[S*.359,.44,1.944]);for(let R=0;R<3;R++)h.bar(xn,.013,[S*.44,.505+R*.11,1.681],[S*.44,.515+R*.11,1.71],6)}for(let[S,P]of[[l,i===0?s:r],[h,t],[u,n],[f,r],[d,a],[g,o]]){let R=S.finish(P);R.castShadow=S!==g&&S!==f,c.add(R)}return c}function rg(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:c}){let l=new Zt,h=e(),u=e(),f=e(),d=e(),g=e(),v=[12290396,3487805,15066335,12529691,15789798][i],x=[15255444,7567745,14276816,15556155,13750474][i],p=4472891,b=9733752,T=1053207,m=461068,y=1976886,_=i===1||i===3?1.37:1.327,{cos:E,sin:A,PI:w,abs:S}=Math,P=(de,q,K)=>de+(q-de)*K,R=(de,q,K)=>de.map((re,oe)=>P(re,q[oe],K));function C(de,q,K,re,oe=7){for(let he=1;he<re.length;he++)de.bar(q,K,re[he-1],re[he],oe)}function D(de,q,K,re=!1){let oe=K[0].length,he=[];for(let Q=1;Q<K.length;Q++)for(let F=1;F<oe;F++){let ve=Q*oe+F,xe=ve-oe;he.push(xe-1,ve-1,ve,xe-1,ve,xe)}let j=new st;j.setAttribute("position",new et(K.flat(2),3)),j.setIndex(re?he.reverse():he),j.computeVertexNormals(),de.put(j,q,0,0,0)}function B(de,q,...K){let re=new st,oe=[];for(let he=2;he<K.length;he++)oe.push(...K[0],...K[he-1],...K[he]);re.setAttribute("position",new et(oe,3)),re.computeVertexNormals(),de.put(re,q,0,0,0)}function L(de,q,K,re,oe=!1){let he=K[0].map((Q,F)=>new di(K.map(ve=>new X(...ve[F])),!1,"catmullrom",.37)),j=Array.from({length:re+1},(Q,F)=>he.map(ve=>ve.getPoint(F/re).toArray()));return D(de,q,j,oe),j}function J(de,q,K,re,oe,he=14){de.bar(q,oe,K,re,he)}function $(de,q,K,re,oe,he,j=8){J(de,q,[K,re,oe],[K,re,oe+Math.sign(oe)*.009],he,j)}f.box(T,0,.696,.048,1.31,.418,3.38),f.box(2500394,0,.47,.015,1.19,.079,3.16),f.box(m,0,.975,.08,1.45,.31,1.88);let ae=de=>1.984-.119*de*de,ce=de=>de<.22?.931:de<.43?.931-(de-.22)*.46:.835+(de-.43)*.24,fe=de=>1.218+.047*Math.exp(-110*(de-.71)**2)-.126*Math.max(0,de-.8)*3.8,se=e();for(let de=-15;de<=15;de++){let q=de*.059;for(let K=0;K<7;K++){let re=.825+.051*K,oe=q+.0295*(K%2);if(S(oe)>.949||re<ce(S(oe))+.023||re>fe(S(oe))-.018)continue;let he=Array.from({length:7},(j,Q)=>{let F=(Q+.5)*w/3,ve=oe+.033*E(F);return[ve,re+.032*A(F),ae(ve)-.008]});C(se,5460307,.0029,he.slice(0,4),4)}}let pe=.133;for(let de of[-1,1]){let j=function(G,Y,W,me,ye,Ae){return L(G,Y,he.slice(W,me+1).map(We=>We.slice(ye,Ae+1)),(me-W)*5,de<0)},q=(G,Y,W)=>[de*G,Y,W],K=(G,Y,...W)=>B(G,Y,...W.map(([me,ye,Ae])=>q(me,ye,Ae))),re=(G,Y,W,me)=>L(G,Y,W.map(ye=>ye.map(Ae=>q(...Ae))),me,de<0),oe=(G,Y,W,...me)=>C(G,Y,W,me.map(ye=>q(...ye))),he=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([G,Y,W,me,ye,Ae],We)=>{let Z=We===0?.18:We===14?-.06:0,we=q(0,Y,G),Pe=q(W,me,G+Z*.48),Be=q(ye,Ae,G+Z),Te=R(we,Pe,.61);Te[1]+=.008;let be=R(Pe,Be,.43);return be[1]+=We>4&&We<12?.038:.008,[we,Te,Pe,be,Be]});j(h,v,0,4,0,2),j(h,v,0,4,2,4);let Q=j(g,y,4,7,0,4);j(h,v,7,10,0,2);let F=j(g,y,7,10,2,4);j(h,v,10,14,0,4),C(u,p,.011,[...Q,...F.slice(1)].map(G=>G.at(-1))),C(u,T,.018,he[7].slice(2)),C(u,T,.025,he.slice(7,11).map(G=>G[2])),C(u,x,.009,he.slice(7,11).map(G=>G[2].map((Y,W)=>W===1?Y+.019:Y)));for(let G=0;G<3;G++){let Y=1.087+G*.026,W=-1.47+G*.111;oe(f,T,.014,[.111,Y,W],[.288,Y+.005,W])}K(g,m,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let G=0;G<8;G++){let Y=.823+G*.101,W=1.506-(Y-.823)*.259;oe(u,p,.014,[.126,W,Y],[.343+G*.019,W-.01,Y+.02])}let ve=re(h,v,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);D(h,v,ve.map(([G])=>{let Y=G[2],W=he.findIndex(We=>We[4][2]>=Y),me=W<0?he.length-1:Math.max(1,W),ye=he[me-1][4],Ae=he[me][4];return[R(ye,Ae,(Y-ye[2])/(Ae[2]-ye[2])),G]}),de>0);let xe=ve.map(G=>G[2]);C(u,x,.009,xe),D(h,2499361,xe.map(([G,Y,W])=>[[G,Y,W],[G-de*.032,Y-.028,W],[G-de*.106,Y-.036,W]]),de<0);for(let G of[-1,1]){f.box(T,de*.53,.748,G*_,.16,.363,.771),oe(u,p,.021,[.584,.87,G*_-.33],[.59,1.065,G*_],[.582,.87,G*_+.33]),oe(u,9010019,.021,[.597,.999,G*_],[.595,1.196,G*_]);for(let Y=0;Y<3;Y++)oe(u,i===2?b:14127647,.013,[.527,1.036+Y*.043,G*_],[.604,1.042+Y*.043,G*_+.059],[.665,1.05+Y*.043,G*_])}let De=[.953,1.078,-.643],Re=[.964,1.144,.02],Ue=[.996,1.191,.677],Ce=[.885,.626,-.713],Se=[.929,.689,.526],Je=[.891,.572,.726],z=[.938,1.068,.24],I=[.922,.728,-.21];K(h,v,De,Re,z,I,Ce),K(h,v,Re,Ue,z),K(h,v,Ue,Je,Se),K(h,2434086,Ce,I,Se,Je),K(h,v,De,Ce,[.698,.615,-.729],[.679,1.101,-.714]),K(h,v,Ue,[.664,1.157,.745],[.644,.596,.698],Je);let M=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],O=[z,Ue,Se,I];for(let G=0;G<4;G++)K(h,G===3?3749945:2368553,O[G],O[(G+1)%4],M[(G+1)%4],M[G]);K(g,m,...M);for(let G=0;G<4;G++)oe(u,p,.009,[.777,.819+G*.048,.23+G*.023],[.775,.819+G*.048,.495+G*.021]);K(h,T,Ce,Je,[.923,.45,.68],[.921,.458,-.692]),K(h,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),oe(u,p,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),u.box(b,de*.876,.494,0,.114,.091,1.346);for(let G=0;G<8;G++)u.bar(p,.014,q(.932,.498,-.611+G*.17),q(.946,.498,-.611+G*.17),6);oe(u,p,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let U=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let G=0;G<2;G++){let Y=G?i+1:0;for(let W of["012345","12","01643","01623","5612","05623"][Y]){let[me,ye,Ae,We]=U[W],Z=(we,Pe)=>[.941+Pe*.026,.833+.179*Pe,-.425-de*((G-.5)*.121+(we-.5)*.078+.026*Pe)];oe(f,i===1?16770232:m,.018,Z(me,ye),Z(Ae,We))}}let V=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let G=0;G<3;G++){let Y=V[G],W=V[G+1];K(h,G===0?v:2368293,Y,W,[W[0],.668,W[2]+.063],[Y[0],.668,Y[2]+.063]),oe(u,x,.008,Y,W)}let N=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];K(h,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),oe(f,T,.024,...N);for(let G=0;G<3;G++){let Y=R(N[0],N[1],G/3+.025),W=R(N[0],N[1],(G+1)/3-.006);oe(d,16774623,.013,[Y[0],Y[1],Y[2]-.032],[W[0],W[1],W[2]-.032])}oe(d,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),K(h,T,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),K(h,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),oe(u,b,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let G=0;G<4;G++)oe(u,p,.012,[G*.081,.553,-1.953],[G*.081,.692,-2.046]);K(h,b,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),K(h,T,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let H=[];for(let G=0;G<=24;G++){let Y=G*.04,W=ae(Y);H.push([q(Y,fe(Y),W-.021),q(Y,ce(Y),W-.021)])}D(g,m,H,de<0),C(u,p,.022,H.map(G=>G[1])),C(u,x,.009,H.map(G=>G[0]));let ee=Array.from({length:17},(G,Y)=>q(.052*Y,1.154+.003*A(Y*.18),ae(.052*Y)+.016));C(f,4196359,.029,ee),C(d,16718603,.014,ee.map(([G,Y,W])=>[G,Y,W+.022])),C(d,16738387,.005,ee.map(([G,Y,W])=>[G,Y,W+.033]));let te=q(.851,1.063,1.942);J(u,T,q(.851,1.063,1.84),te,.105,28),d.put(new St(.073,.009,7,32),16717830,te[0],te[1],te[2]+.006),u.put(new St(.095,.009,7,32),p,...te),$(f,m,te[0],te[1],te[2],.063,28),K(h,T,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),K(h,p,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),K(h,T,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),J(u,p,q(pe,.805,1.813),q(pe,.805,2.088),.104,28),J(f,m,q(pe,.805,2.088),q(pe,.805,2.102),.091,28),u.put(new St(.097,.008,7,32),b,de*pe,.805,2.1),K(h,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),oe(u,b,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),K(h,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let G of[.286,.476,.612]){let Y=1.981-G*.081;K(h,p,[G,.682,Y],[G,.417,Y-.12],[G,.408,1.486],[G,.612,1.65]),oe(u,b,.011,[G,.674,Y],[G,.412,Y-.127])}for(let G=0;G<3;G++)$(u,T,de*(.079+G*.207),.687,1.999-.013*G,.012);K(h,b,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),$(u,p,de*.205,.594,1.98,.019)}let ge=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let de of[-1,1])L(h,v,ge.map(([q,K,re,oe])=>[[0,oe,q],[de*(re-.028),oe-.005,q],[de*re,oe-.024,q],[de*(re+.022),K,q]]),12,de<0),B(g,m,[0,1.581,0],[0,1.655,0],[de*.14,1.65,0],[de*.17,1.629,0],[de*.188,1.581,0]);for(let de=-4;de<=4;de++)u.box(p,de*.029,1.61,-.003,.006,.037,.018);for(let[de,q]of[[h,i===2?s:r],[u,t],[f,o],[se,n],[g,c],[d,a]]){let K=de.finish(q);K.castShadow=q!==a&&de!==se,l.add(K)}return l}var ip=i=>[1.223,1.37,1.327,1.2295,1.327][i];function sg(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:c}){let l=new Zt,h=i===1||i===4,u=i===0,f=i===2,d=e(),g=e(),v=e(),x=e(),p=e(),b=e(),T=[5464426,1063218,16119803,13963809,14937846][i],m=[13168636,8974380,411851,15856107,35583][i],y=h?15398126:1384497,_=1250841,E=4277066,A=395531,w=12105130,S=1253930,P=ip(i),{sin:R,cos:C,PI:D}=Math,B=(se,pe,ge)=>se.map((de,q)=>de+(pe[q]-de)*ge);function L(se,pe,ge,...de){for(let q=1;q<de.length;q++)se.bar(pe,ge,de[q-1],de[q],7)}function J(se,pe,ge,de=!1){let q=[],K=ge[0].length;for(let oe=1;oe<ge.length;oe++)for(let he=1;he<K;he++){let j=oe*K+he;q.push(j-K-1,j-1,j,j-K-1,j,j-K)}let re=new st;re.setAttribute("position",new et(ge.flat(2),3)),re.setIndex(de?q.reverse():q),re.computeVertexNormals(),se.put(re,pe,0,0,0)}function $(se,pe,ge,de=!1,q=4){let K=ge[0].map((he,j)=>new di(ge.map(Q=>new X(...Q[j])),!1,"catmullrom",.42)),re=q*(ge.length-1),oe=Array.from({length:re+1},(he,j)=>K.map(Q=>Q.getPoint(j/re).toArray()));return J(se,pe,oe,de),oe}let ae=h?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];x.box(_,0,.762,0,1.27,.534,3.71),x.box(3093558,0,.479,0,1.2,.072,3.25),x.box(A,0,.937,.01,1.349,.344,1.676);let ce=ae[0][0],fe=ae[11][0];x.box(_,0,.851,ce+.123,1.507,.45,.293),x.box(_,0,.91,fe-.117,1.484,.572,.254),x.box(E,0,.582,ce+.18,1.126,.088,.544,.18);for(let se of[-1,1]){let pe=(U,V,N)=>[U*se,V,N],ge=(U,V,N,...H)=>L(U,V,N,...H.map(ee=>pe(...ee))),de=(U,V,N,H,ee,te)=>J(U,V,[[pe(...N),pe(...H)],[pe(...te),pe(...ee)]],se<0),q=ae.map(([U,V,N,H,ee,te],G)=>{let Y=G===0?.031:G===11?-.043:0;return[pe(0,V,U),pe(N*.59,V*.72+H*.28+.006,U),pe(N,H,U+Y*.46),pe(N*.43+ee*.57,H*.51+te*.49+.015,U+Y*.76),pe(ee,te,U+Y)]}),K=(U,V,N,H,ee=0,te=4)=>$(U,V,q.slice(N,H+1).map(G=>G.slice(ee,te+1)),se<0),re=K(d,T,0,3),oe=K(v,S,3,5),he=K(d,h?_:T,5,8,0,2),j=K(v,659737,5,8,2,4),Q=K(v,S,8,10,0,2);K(d,h?_:T,8,10,2,4),K(d,T,10,11),L(x,_,.013,...q[3]),L(x,_,.016,...q[5].slice(0,3)),L(x,_,.012,...q[8].slice(0,3)),L(x,_,.012,...Q.map(U=>U[2])),L(x,_,.02,...oe.map(U=>U[2])),L(x,_,.02,...he.map(U=>U[2])),L(x,_,.021,...j[j.length-1]),L(x,_,.016,...j[8]),L(x,_,.016,...j.map(U=>U[2])),L(x,E,.007,...re.map(U=>U[2]));let F=(U,V,N)=>J(d,T,[U,U.map(([H,ee,te])=>[H,N,V])]);if(F(q[0],ce-.013,1.016),F(q[11],fe+.012,h?1.12:1.057),h){let U=[...oe,...he.slice(1),...Q.slice(1)].map(V=>V[2]);L(x,E,.025,...U),L(b,m,.008,...U.map(([V,N,H])=>[V+se*.012,N+.02,H])),ge(x,E,.028,[.655,1.466,-.399],[.919,1.512,-.48]),x.box(_,se*.933,1.517,-.482,.117,.062,.101)}else ge(x,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),d.put(new gn(1,12,7).scale(.1,.056,.057),f?_:T,se*.905,1.349,-.19),g.box(w,se*.91,1.35,-.143,.136,.066,.012,0,-se*.16);let ve=h?.931:.847,xe=h?1.32:1.17,Re=q.map(U=>U[4]).map(([U,V,N])=>{let H=Math.abs(N)<.793?ve:.635;return[[U,V,N],pe(H,V-.06,N),pe(H,.675,N),pe(H-.054,.548,N)]});$(d,T,Re,se<0,3);for(let U of[-1,1]){let V=[],N=[],H=[],ee=h?1.62:1.45;for(let te=0;te<=26;te++){let G=ee*(2*te/26-1),Y=P*U+(.647+Math.max(0,1.327-P)*Math.max(0,U*R(G)))*R(G),W=.62+.657*C(G),me=1.116+.046*C(G),ye=.642+.179*C(G),Ae=.702+(h?.706:.604)*C(G);V.push([pe(ye-.043,Ae-.046,Y),pe(ye+.015,Ae,Y),pe(.946,W+.055,Y),pe(me-.027,W+.007,Y),pe(me,W-.024,Y)]),N.push([pe(me,W-.023,Y),pe(me-.007,W-.06,Y),pe(me-.066,W-.065,Y),pe(.694,W-.088,Y)]),H.push(pe(me,W-.024,Y))}if(J(d,f?U<0?T:m:h?T:2106408,V,se<0),f&&U<0){let te=V.slice(1,12).map((G,Y)=>{let W=B(G[3],G[4],.11),me=B(G[2],G[3],.43+Y*.048);return[W,me].map(([ye,Ae,We])=>[ye+.005*se,Ae+.006,We-.005])});J(b,m,te,se<0)}J(d,A,N,se<0),L(x,_,.011,...H);for(let te=3;te<25;te+=5){let[G,Y,W]=H[te];g.bar(w,.009,[G-.01*se,Y,W],[G+.005*se,Y,W],6)}}let Ue=(U,V,N=0)=>[ve+N+.025*(V-.646),V,U];de(d,T,Ue(-.764,.645),Ue(.763,.645),Ue(.763,xe),Ue(-.764,xe));let Ce=(U,V,N,H,ee,te)=>{de(b,U,Ue(V,N,.006),Ue(V+te,N,.006),Ue(H+te,ee,.006),Ue(H,ee,.006))};if(h){for(let U=0;U<3;U++){let V=-.353+.088*U;Ce(U===2?y:m,V,.686,V+.192,1.244,.057),Ce(U===0?y:m,V+.539,.774,V+.67,1.112,.054)}de(b,m,Ue(-.255,.757,.009),Ue(.217,.907,.009),Ue(.245,1.007,.009),Ue(-.214,.866,.009)),de(b,y,Ue(.218,1.013,.009),Ue(.742,1.187,.009),Ue(.742,1.234,.009),Ue(.216,1.068,.009)),ge(x,A,.013,Ue(-.524,1.304,.015),Ue(-.476,.671,.015),Ue(.614,.671,.015),Ue(.567,1.323,.015))}else if(f){de(b,m,Ue(-.71,.658,.01),Ue(.72,.658,.01),Ue(.72,.974,.01),Ue(-.71,.775,.01)),Ce(m,.301,.793,.609,1.169,.149),Ce(6471423,.236,.819,.526,1.169,.022),ge(x,A,.007,Ue(.59,1.17,.013),Ue(.58,.676,.013),Ue(-.517,.676,.013),Ue(-.52,1.163,.013));for(let U=0;U<2;U++){let V=(H,ee)=>Ue(-.23-se*(H+(U-.5)*.169+.024*ee),1.003+ee*.106,.018),N=(H,ee)=>[[-H,-ee*.67],[-H,ee*.67],[-H*.53,ee],[H*.53,ee],[H,ee*.67],[H,-ee*.67],[H*.53,-ee],[-H*.53,-ee],[-H,-ee*.67]].map(([te,G])=>V(te,U?.395+.606*G:G));J(b,A,[N(.071,1),N(.04,U?.55:.734)].map(H=>H.map(ee=>pe(...ee)))),U&&de(b,A,V(.035,.171),V(.071,.171),V(.017,-1),V(-.022,-1))}x.box(A,se*.486,1.715,.176,.044,.121,.16),de(b,m,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),de(b,m,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Ce(m,-.394,.659,-.067,1.172,.198),Ce(y,-.172,.659,.155,1.172,.039);for(let U=0;U<4;U++)Ce(A,-.702+U*.056,.73,-.643+U*.056,1.071,.036);ge(x,A,.01,Ue(.616,1.2,.014),Ue(.615,.67,.014),Ue(-.504,.67,.014))}x.box(_,se*(ve+.018),xe-.063,.47,.026,.034,.153),ge(x,_,.049,[ve,.58,-.708],[ve,.58,.707]),ge(g,w,.014,[ve+.04,.574,-.695],[ve+.04,.574,.695]);let Se=ce-.047,Je=h?1.102:1.056,z=h?.626:.884,I=h?.178:.135,O=(h?[[.042,Je-.055],[.124,Je],[.323,Je-.013],[.388,Je-.096],[.319,z+.054],[.226,z],[.078,z+.036]]:[[.028,Je-.023],[.088,Je],[.281,Je-.014],[.294,Je-.06],[.266,z+.016],[.106,z],[.031,z+.037]]).map(([U,V])=>pe(U,V,Se));O.push(O[0]),J(d,A,[O,O.map(()=>pe(I,(Je+z)/2,Se-.002))]),L(f?b:g,f?m:h?E:w,h||f?.02:.011,...O);for(let U=0;U<7;U++){let V=.07+U*(h?.041:.032);ge(x,h?_:E,.007,[V,z+.036,Se-.006],[V,Je-.025,Se-.006])}if(h){ge(p,12124159,.016,[.433,1.092,Se],[.78,1.122,ce-.017],[.88,1.165,-1.886]),ge(p,m,.008,[.462,1.063,Se],[.781,1.09,ce-.017]),ge(x,_,.027,[.39,.668,Se],[.725,.737,Se],[.864,1.044,-1.928]);for(let U=0;U<3;U++)ge(x,E,.013,[.473,.766+U*.052,Se],[.689,.824+U*.052,Se])}else if(f){de(b,A,[.313,.917,Se-.012],[.715,.924,Se+.006],[.796,1.084,Se+.052],[.34,1.047,Se-.01]),x.box(A,se*.529,.985,Se,.378,.118,.036);for(let N of[.428,.588])g.bar(E,.043,pe(N,.997,Se-.022),pe(N,.997,Se-.027),20),x.bar(S,.032,pe(N,.997,Se-.028),pe(N,.997,Se-.031),16),p.bar(16773066,.012,pe(N,.997,Se-.032),pe(N,.997,Se-.033),12);for(let N of[.354,.515])ge(p,16755466,.014,[N,1.005,Se-.036],[N+.04,.956,Se-.036],[N+.112,.961,Se-.036],[N+.166,1.024,Se-.036]);ge(p,16759066,.009,[.34,1.017,Se-.036],[.569,1.027,Se-.036],[.732,1.041,Se-.036]);let U=[[0,Se-.056,.83,.584],[.46,Se-.053,.849,.584],[.74,Se-.029,.884,.598],[.87,Se+.008,.922,.605],[1.013,Se+.061,.979,.639],[1.12,Se+.134,1.015,.703]],V=U.map(([N,H,ee,te])=>[pe(N,ee+.023,H+.084),pe(N,ee,H),pe(N,ee-.057,H-.016),pe(N,ee-.079,H+.014)]);$(d,T,V,se<0),$(d,T,U.slice(3).map(([N,H,ee,te])=>[pe(N,ee-.05,H-.006),pe(N,te+.041,H-.008),pe(N,te,H-.025)]),se<0),$(x,A,U.map(([N,H,ee,te])=>[pe(N,te+.035,H+.074),pe(N,te+.031,H-.056),pe(N,te,H-.055),pe(N,te,H+.13)]),se<0),de(b,A,[.514,.6,Se-.021],[.873,.628,Se+.001],[.867,.865,Se+.015],[.548,.796,Se-.02]);for(let N=0;N<8;N++)x.box(_,se*(.589+.027*N),.713,Se-.022,.01,.15,.012);ge(b,m,.017,[0,1.085,ce-.012],[.29,1.084,ce-.012],[.714,1.102,ce+.028],[.88,1.149,ce+.147]);for(let N of[.278,.578])g.bar(w,.017,pe(N,1.161,-1.811),pe(N,1.177,-1.811),14);d.box(T,se*.516,.701,ce-.057,.058,.23,.099,0,0,se*.126),d.box(T,se*.851,.718,ce-.057,.065,.246,.108,0,-se*.22,-se*.09),x.box(A,se*.245,.712,ce-.051,.489,.166,.02);for(let N=0;N<4;N++)x.box(E,se*.249,.65+.033*N,ce-.067,.391,.01,.014);ge(b,m,.024,[.713,.868,Se-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{$(d,T,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([U,V])=>{let N=ce+.317-V;return[pe(U,.903,N+.031),pe(U,.88,N),pe(U,.853,N+.01),pe(U,.848,N+.067)]}),se<0),x.box(A,se*.525,.985,ce-.036,.395,.157,.073);for(let U of[.444,.596])x.bar(E,.067,pe(U,.989,Se),pe(U,.989,Se-.034),18),p.put(new St(.048,.008,5,22),16773070,se*U,.989,Se-.037),p.bar(16774374,.022,pe(U,.989,Se-.034),pe(U,.989,Se-.039),12);p.box(16756524,se*.697,.984,Se-.027,.025,.082,.014),ge(x,_,.024,[.133,.675,Se],[.733,.7,Se]);for(let U=0;U<3;U++)ge(x,E,.008,[.13,.75+U*.036,Se],[.666,.75+U*.036,Se])}if(f||ge(g,w,.023,[.498,.533,ce+.386],[.599,.634,ce-.044],[.764,.684,ce-.038]),h){x.box(A,se*.558,.704,2.006,.228,.109,.065);for(let U of[.684,.715])ge(g,w,.006,[.47,U,2.041],[.646,U,2.041]);p.box(11726591,se*.558,.739,2.041,.17,.008,.007)}else if(f)for(let U of[.487,.629])x.bar(A,.069,pe(U,.714,1.858),pe(U,.714,2.016),24),g.bar(w,.065,pe(U,.714,2.015),pe(U,.714,2.035),24),x.bar(A,.052,pe(U,.714,2.035),pe(U,.714,2.041),24);else ge(x,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),ge(g,w,.088,[.558,.714,1.931],[.558,.714,2.035]),ge(x,A,.07,[.558,.714,2.03],[.558,.714,2.041]);x.put(new St(.052,.014,6,14),16007439,se*.331,.55,1.974);for(let U of[.074,.224,.369])x.box(_,U*se,.528,1.819,.027,.133,.342,-.15);if(h){let U=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];ge(x,_,.066,...U),ge(p,16720392,.019,...U.map(([V,N,H])=>[V,N,H+.065])),ge(p,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let V=0;V<5;V++)ge(x,E,.015,[.084,.792+V*.063,2.014],[.603,.815+V*.063,2.014]);ge(g,m,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),ge(x,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(f)x.box(A,se*.566,1.081,1.93,.468,.159,.037),de(b,A,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),ge(p,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),ge(p,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),ge(p,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),ge(d,T,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),ge(p,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),x.box(_,se*.422,1.707,.107,.052,.112,.094);else if(x.bar(A,.121,pe(.63,1.075,1.83),pe(.63,1.075,1.934),24),p.put(new St(.088,.019,6,24),16718089,se*.63,1.075,1.943),p.box(16760183,se*.63,1.074,1.947,.104,.017,.013),!u){for(let V=0;V<4;V++)x.box(E,se*.214,.809+.046*V,1.924,.419,.012,.021);ge(d,T,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(ge(x,E,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),x.box(_,se*.913,1.554,1.881,.032,.145,.21,-.095),ge(x,E,.031,[.73,.602,1.652],[.71,.658,u?2.286:1.995],[0,.658,u?2.286:1.995]),u){ge(x,E,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),ge(x,E,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let V of[.189,.784])ge(x,E,.031,[.467,1.659,V],[.467,1.795,V]);for(let V of[1.79,1.931])ge(x,_,.02,[.642,V,.061],[.642,V,.944]);for(let V of[.061,.33,.65,.944])ge(x,_,.017,[.642,1.794,V],[.642,1.932,V]);x.box(6119492,.295*se,1.977,.521,.542,.342,.664),x.box(3159597,.295*se,2.086,.521,.558,.035,.688);for(let V of[.103,.263,.423])x.box(_,V*se,1.972,.521,.04,.367,.682);for(let V of[.241,.74])x.box(_,.298*se,1.974,V,.555,.37,.038);for(let V of[.324,.63])x.box(w,.581*se,2.078,V,.017,.074,.051)}}}if(f){x.box(A,0,1.79,.108,1.198,.114,.139);for(let se=-6;se<=6;se++)g.bar(w,.042,[se*.086,1.79,.03],[se*.086,1.79,.041],10),p.bar(14809087,.033,[se*.086,1.79,.021],[se*.086,1.79,.031],10);x.box(_,0,1.256,-.86,.667,.095,.611,.127),x.box(A,0,1.308,-1.168,.59,.065,.022),d.box(m,0,1.007,1.908,.683,.267,.058),x.box(A,0,.995,1.956,.598,.164,.034);for(let se=-1;se<=1;se++)g.box(E,0,.995+se*.041,1.978,.559,.009,.009)}if(h||(x.box(_,0,1.564,1.886,1.821,.045,.202,-.1),d.box(f?m:T,0,1.568,1.98,1.808,.042,.027),p.box(16718856,0,1.539,1.981,.515,.016,.013)),u){let se=c(3355444,!1,1,0);se.rotation.y=-D/2,se.position.set(0,1.004,2.028),l.add(se);for(let pe of[1.79,1.931])for(let ge of[.061,.944])x.bar(_,.019,[-.649,pe,ge],[.649,pe,ge]);x.box(_,0,1.853,.027,1.236,.098,.059);for(let pe=-10;pe<=10;pe++)p.box(16772286,pe*.054,1.858,-.004,.041,.053,.014)}for(let[se,pe]of[[x,n],[d,r],[g,t],[v,a],[p,o],[b,r]]){let ge=se.finish(pe);ge.castShadow=pe!==o,ge.receiveShadow=pe!==o,f&&(ge.scale.y=.927),l.add(ge)}return l}var{sin:to,cos:ku,PI:og,min:sw,max:hr}=Math,Fu=X,x3=new Fu(0,1,0);function v3(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(x3,n.normalize())}var ag=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function cg(i,e,t){let n=new Fu,r=new Fu,s=new Fu,o=0,a=0,c=0,l=0,h=0,u=0,f,d=0,g=0,v=0;return(x,p)=>{if(!p&&f!==void 0)return;let b=ag[x.suspension]||ag[0],T=f===void 0||x.s<f-4||x.s>f+22;T&&(o=a=c=l=h=u=v=0,d=x.v,g=x.vy);let m=Me(p,0,.075),y=to(x.yaw),_=ku(x.yaw),E=to(x.pitch),A=ku(x.pitch),w=to(x.roll),S=ku(x.roll),P=Me((x.v-d)/Math.max(.001,m),-29,23),R=Me((x.vy-g)/hr(.001,m),-10,24);d=x.v,g=x.vy,f=x.s;let C=S*_-w*E*y,D=-w*E*_-S*y,B=w*A,L=-w*_-S*E*y,J=-S*E*_+w*y,$=S*A,ae=0,ce=0,fe=0;for(let Q of e){let F=Q.d*.931,ve=Q.z;Q.baseX=x.x-ve*A*y,Q.baseS=x.s-ve*A*_;let xe=Q.baseX+F*C+t*L,De=Q.baseS+F*D+t*J,Re=(_e(xe+.22,De)-_e(xe-.22,De))/.44,Ue=(_e(xe,De+.22)-_e(xe,De-.22))/.44;Q.radiusY=t/Math.sqrt(1+Re*Re+Ue*Ue),Q.baseX+=Re*Q.radiusY,Q.baseS+=Ue*Q.radiusY;let Ce=_e(xe+Re*Q.radiusY,De+Ue*Q.radiusY);Q.axisY=hr(.55,$-Re*L-Ue*J),Q.axisX=B-Re*C-Ue*D,Q.ground=(Ce-x.y+Q.radiusY+ve*E-F*B-t*$)/Q.axisY,Q.bump=ve<0?b.front:b.rear,Q.contact??={x:0,s:0,y:0,gap:0,load:0};let Se=Me(x.v/14,0,1)*(.019*to(De*.438+xe*.63)+.012*to(De*.882-xe*1.27)),Je=Q.ground+Se;ve<0?ae+=Je*.5:ce+=Je*.5,fe+=Je*Q.d*.25}let se=Me(1-x.air*9,0,1),ge=Me((ae-ce)*.32,-.155,.155)*se+P*.00164*se,de=Me(fe*.8+x.steer*Me(x.v*.003,0,.103),-.16,.16)*se,q=Me((ae+ce)*.47-R*.00275,-.071,.105)*se;!T&&x.land>v+.06&&(a-=x.land*(5.25+7*b.ride),l+=Me(ae-ce,-.3,.3)*x.land*3),v=x.land;let K=Math.max(1,Math.ceil(m*180)),re=m/K;for(let Q=0;Q<K;Q++)a+=((q-o)*b.rate-a*b.damping)*re,o+=a*re,l+=((ge-c)*205-l*(14+b.damping*.42))*re,c+=l*re,u+=((de-h)*146-u*(10+b.damping*.39))*re,h+=u*re;let oe=-.3,he=-.3;for(let Q of e){Q.bias=Q.d*.93*to(h)*ku(c)-Q.z*to(c);let F=Q.ground-Q.bias-Q.bump;Q.z<0?oe=hr(oe,F):he=hr(he,F)}let j=hr(oe,he);if(o<j&&(o=Math.min(.33,j),a<0)){let Q=Me((he-oe)/.14,-1,1);l+=a*Q*.56/Math.abs(e[0].z),a*=.62*Math.abs(Q)-.13}i.position.y=o+b.ride,i.rotation.set(c,0,h),i.updateMatrix();for(let Q of e){let{w:F,d:ve,z:xe,lower:De,upper:Re,spring:Ue,sleeve:Ce,blade:Se}=Q,Je=o+Q.bias,z=Me(Q.ground-Je,-b.drop,Q.bump)-b.ride,I=Math.sqrt(hr(.18,.682**2+.068**2-(z-.068)**2)),M=ve*(I-.682)*Q.axisX/Q.axisY,O=Me(Q.ground-Je-M,-b.drop,Q.bump);T&&(Q.stroke=O,Q.rate=0,Q.spin=0);let U=Q.stroke;for(let ye=0;ye<K;ye++)if(Q.rate+=((-b.drop-Q.stroke)*404-Q.rate*b.shock)*re,Q.stroke+=re*Q.rate,Q.stroke<=O){Q.stroke=O,Q.rate=Me((O-U)/hr(.001,m),-3,0);break}let V=Q.stroke-b.ride,N=ve*(.931+Math.sqrt(hr(.18,.682**2+.068**2-(V-.068)**2))-.682),H=t+Je+Q.stroke,ee=Q.contact;ee.x=Q.baseX+N*C+H*L,ee.s=Q.baseS+N*D+H*J,ee.y=_e(ee.x,ee.s),ee.gap=hr(0,x.y+N*B+H*$-xe*E-Q.radiusY-ee.y);let te=(Q.stroke-U)/hr(.001,m),G=1+Q.stroke*2.6+te*.124;ee.load=Me(G,.03,2.15)*Me(1-ee.gap/.018,0,1),Q.spin=(Q.spin-ve*x.v*m/t)%(2*og),F.position.set(N,H,xe),F.rotation.set(Q.spin,(ve<0?og:0)+(xe<0?-x.steer*.37:0),ve*V*.196,"ZYX");let Y=(ye,Ae,We,Z,we,Pe,Be,Te=!1)=>{n.set(ve*Ae,We,Z).applyMatrix4(i.matrix),r.set(N-ve*we,H+Pe,xe+Be),v3(ye,n,r,s,Te)};Y(De,.159,.462,xe,.09,-.054,0),Y(Re,.291,.646,xe,.128,.083,0),Se&&Y(Se,.555,.497,.417,.119,-.066,.048);let W=xe<0?-1:1,me=xe<0?1.043:1.167;Y(Ue,.596,me,xe+W*.136,.194,-.036,W*.114),Y(Ce,.596,me,xe+W*.136,.194,-.036,W*.114,!0)}}}function ba(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new st,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=lg(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let g=lg(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function lg(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new rt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var ct=2106155,Ft=1053979,Vc=10266030,ps=16774607,ms=X,Gc=new Mt({vertexColors:!0,roughness:.58,metalness:.13}),Nu=new Qt({vertexColors:!0});function Wt(){let i=[];function e(s,o,a,c,l,h=0,u=0,f=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof h=="object"?s.applyQuaternion(h):s.rotateX(h).rotateY(u).rotateZ(f),s.translate(a,c,l);let d=new Xe(o),g=new Float32Array(s.attributes.position.count*3);for(let v=0;v<g.length;v+=3)d.toArray(g,v);s.setAttribute("color",new rt(g,3)),i.push(s)}function t(s,o,a,c,l,h,u,...f){e(new Un(l,h,u),s,o,a,c,...f)}function n(s,o,a,c,l=7,h=o){let u=new ms(...c).sub(new ms(...a));e(new ls(h,o,u.length(),l),s,...a.map((f,d)=>(f+c[d])/2),new dn().setFromUnitVectors(new ms(0,1,0),u.normalize()))}function r(s=Gc){let o=new ot(ba(i),s);return o.castShadow=s===Gc,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var rp=new Map,sp=new Map,fg=["07","21","46","13","88"],ur=new Mt({vertexColors:!0,metalness:.72,roughness:.243}),dg=new Mt({vertexColors:!0,side:Ct,roughness:.208,metalness:.28}),hp=new Mt({vertexColors:!0,roughness:.94});var an=2369322,qe=4933961,Ma=1184535,Nt=12105391,{PI:pt,sin:Ot,cos:vn}=Math,Sa={value:null};function y3(i){if(Sa.value&&(!i||Sa.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=Ou(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let c=t()*s,l=t()*o,h=(t()*39+2)*o/512,u=r.createRadialGradient(c,l,0,c,l,h);u.addColorStop(0,"#9628008a"),u.addColorStop(1,"#3c200000"),r.fillStyle=u,r.fillRect(c-h,l-h,h*2,h*2)}for(let a=0;a<42e3;a++){let c=t()*s,l=t()*o,h=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(c,l,h,h*.63)}for(let a=0;a<(i?1300:550);a++){let c=t()*s,l=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(c,l),r.lineTo(c+t()**3*84+4,l+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=rr,n.colorSpace=$i,Sa.value?.dispose(),Sa.value=n}function Ta(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}ur.onBeforeCompile=i=>Ta(i,".95");function Wc(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=Sa,n.vertexShader=`varying vec3 vRaidPos;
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
    float patina=(.027+grit.r*.43+grit.g*.63)*${e.toFixed(2)};
    patina*=.17+.65*(1.-smoothstep(.53,1.59,vRaidPos.y));
    diffuseColor.rgb*=1.-grit.g*.21;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.344,.177,.076),min(.55,patina));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.54,.44),grit.b*.67);
  `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+patina*.49-grit.b*.24,.13,.97);
  `),(i===dg||i===ur||i===Gc)&&Ta(n,(i===Gc?".39":i===ur?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var up=Wc(Gc,.76),pg=Wc(ur,.58),mg=Wc(dg,.69),_3=Wc(ur,.93),Hc=Wc(new Mt({vertexColors:!0,side:Ct,metalness:.83,roughness:.187}),.24),b3=Hc.onBeforeCompile;Hc.onBeforeCompile=i=>{b3(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var lp=new Mt({vertexColors:!0,metalness:.21,roughness:.24});lp.onBeforeCompile=i=>{Ta(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function no(i,e,t){let n=e.finish(t);return n.castShadow=t!==Nu,i.add(n),n}function dt(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new st;r.setAttribute("position",new et(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function Ou(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new mn(n);return r.colorSpace=Dt,r.anisotropy=4,r}function hg(i,e,t,n,r,s,o,a=0,c=0){let l=new ot(new Gt(s,o),new Mt({map:e,roughness:.332,metalness:.12}));if(l.material.onBeforeCompile=h=>Ta(h,".51"),a){let h=l.geometry.attributes.position;for(let u=0;u<h.count;u++)h.setY(u,h.getY(u)-h.getX(u)*Math.sign(a)*.087)}l.position.set(t,n,r),l.rotation.set(c,a,0,"YXZ"),l.receiveShadow=!0,i.add(l)}function S3(i,e){let t="#"+e.toString(16).padStart(6,"0");return Ou(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,c=(h,u,f,d,g,v,x=v)=>{n.fillStyle=h,n.beginPath(),n.moveTo(u,f),n.lineTo(u+d,f-g),n.lineTo(u+d+x,f-g),n.lineTo(u+v,f),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),c("#19191c",-680,568,1320,604,710,774),c("#f4eadb",-225,484,569,285,160,0),c("#131518",-268,297,929,334,58,393),c("#f2e5c9",103,158,640,184,16,185),c("#14151a",96,538,829,323,95,203),c("#f4eadb",501,499,626,195,91,11),c("#1c1a19",658,525,632,491,43,94),c("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(fg[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(Oi[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let h of[15,r-15])for(let u of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(h,u,11,0,2*pt),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(h-1,u-1,8,0,2*pt),n.fill();let l=n.createLinearGradient(0,245,0,s);l.addColorStop(0,"rgba(53,35,26,0)"),l.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=l,n.fillRect(0,0,r,s);for(let h=0;h<370;h++){n.strokeStyle=h%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let u=a()*r,f=a()*s;n.beginPath(),n.moveTo(u,f),n.lineTo(u+a()**4*133,f-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let h=0;h<9200;h++){let u=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,u,u*.6)}})}var op,gg=hp.clone();gg.onBeforeCompile=i=>{op||(op=Ou(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(pt)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(pt/36)})),i.uniforms.tireArtwork={value:op},i.uniforms.raidWearMap=Sa,i.vertexShader=`varying vec3 vTire;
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
 `)};function M3(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,c=3421754,l=1118743,h=(v,x)=>i.put(new hs(x.map(([p,b])=>new Oe(b,p)),o),v,0,0,0,0,0,-pt/2),u=(v,x,p,b,T=0,m=0,y=8)=>{let _=m*vn(T),E=m*Ot(T);i.bar(v,x,[p,_,E],[b,_,E],y)};u(l,r-.006,-.128,.049,0,0,o),u(7827819,s*.88,.049,.061,0,0,o),u(2697003,s*.64,.061,.068,0,0,o),h(c,[[.145,s],[.115,s-.006],[.046,s-.004]]),h(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let f=e?5:t?12:8,d=e?12302512:t?11118498:1579292,g=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let v=0;v<f;v++){let x=v*pt*2/f,p=vn(x),b=Ot(x),T=(m,y,_)=>[y,m*p-_*b,m*b+_*p];for(let m=1;m<g.length;m++){let[y,_,E]=g[m-1],[A,w,S]=g[m];if(dt(i,d,T(y,_,-E),T(A,w,-S),T(A,w,S),T(y,_,E)),!!n)for(let P of[-1,1]){let R=[T(y,_,E*P),T(A,w,S*P),T(A,w-.008,(S+.006)*P),T(y,_-.008,(E+.006)*P)],C=[R[3],R[2],T(A,w-.039,S*P),T(y,_-.039,E*P)];dt(i,e?a:t?13420997:c,...P>0?R:R.reverse()),dt(i,c,...P>0?C:C.reverse())}}n&&e&&dt(i,c,T(.094,.114,-.005),T(.18,.146,-.004),T(.219,.147,0),T(.18,.146,.004),T(.094,.114,.005))}if(u(d,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),u(c,.039,.108,.141,0,0,n?20:10),u(t?a:l,.031,.14,.148,0,0,n?20:10),n){let v=e?5:6;for(let x=0;x<v;x++){let p=(x+.5)*2*pt/v;u(l,.012,.108,.128,p,.053,8),u(a,.008,.128,.139,p,.053,6)}for(let x=0;x<24;x++){let p=x*pt/12;u(l,.005,.061,.062,p,s*.785,6)}}if(!e)for(let v=0;v<(n?24:12);v++){let x=v*2*pt/(n?24:12);u(c,.008,.151,.156,x,.19,6),n&&u(a,.0055,.156,.161,x,.19,6)}}function fp(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(rp.has(o))return rp.get(o).clone();let a=new Zt,c=Wt(),l=Wt(),h=Wt(),u=r?.244:.196,f=[[u,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[u,.128],[u,-.128]];c.put(new hs(f.map(y=>new Oe(...y)),e?48:24),2697001,0,0,0,0,0,-pt/2);let d=(y,_,E)=>{let A=[],w=y.length;for(let C of[0,1])for(let[D,B]of y){let L=C?.87:1.04;D=_+(D-_)*L,B=E+(B-E)*L;let J=.448-.86*Math.max(0,Math.abs(D)-.027)**2-5*Math.max(0,D-.109)**2-.041*(1-C);A.push(D,J*vn(B/.44),J*Ot(B/.44))}let S=new st,P=[];for(let C=0;C<w;C++){let D=(C+1)%w;P.push(C,D,w+D,C,w+D,w+C),C>1&&P.push(w,w+C-1,w+C)}S.setAttribute("position",new et(A,3)),S.setIndex(P);let R=S.toNonIndexed();return R.computeVertexNormals(),R},g=d(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),v=d(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),x=d([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),p=r?e?32:23:t===1?e?28:20:e?30:21;for(let y=0;y<p;y++){let _=y*2*pt/p;for(let E of[-1,1]){let A=_+(E===1?0:pt/p),w=(S,P,R)=>{let C=new dn().setFromEuler(new Ln(R,E<0?pt:0,0));h.put(S.clone(),P,0,0,0,C)};w(g,y%4===1?5260859:4340791,A),w(v,4209462,A+.058*E),e&&!(y%2)&&w(x,3617325,A-.035*E),(e||!(y%3))&&h.box(3552047,.153*E,.362*vn(A),.362*Ot(A),.018,t===1?.092:.068,t===1?.046:.032,A)}}if(t)M3(l,r,s,e);else{l.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),l.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(l.put(new St(.161,.009,6,36),1578777,.122,0,0,0,pt/2),l.put(new St(.183,.013,6,36),3486258,.138,0,0,0,pt/2),l.put(new St(.202,.006,6,44),Nt,.152,0,0,0,pt/2),l.bar(1775896,.032,[.16,0,0],[.171,0,0],16),l.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),l.bar(Ma,.094,[.096,0,0],[.125,0,0],16),l.bar(Nt,.048,[.125,0,0],[.162,0,0],12);for(let y=0;y<10;y++){let _=y*pt/5;if(l.box(4472376,.124,.13*vn(_),.13*Ot(_),.043,.134,.033,_),!!e){l.box(10062969,.147,.12*vn(_),.12*Ot(_),.007,.111,.009,_),l.bar(Ma,.01,[.097,.121*vn(_+.29),.121*Ot(_+.29)],[.102,.121*vn(_+.29),.121*Ot(_+.29)],7);for(let E of[0,.5]){let A=_+E*pt/5;l.bar(14931911,.007,[.151,.196*vn(A),.196*Ot(A)],[.164,.196*vn(A),.196*Ot(A)],5)}}}if(l.put(new St(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,pt/2),e){c.put(new St(.26,.006,4,36),6641740,.149,0,0,0,pt/2),c.put(new St(.32,.005,4,36),5984840,.155,0,0,0,pt/2);for(let y=0;y<6;y++){let _=y*pt/3;l.bar(14538185,.011,[.126,.071*vn(_),.071*Ot(_)],[.151,.071*vn(_),.071*Ot(_)],6)}}}let b=no(a,c,gg),T=h.finish(hp),m=b.geometry;return b.geometry=ba([m,T.geometry]),m.dispose(),T.geometry.dispose(),no(a,l,ur),rp.set(o,a),a.clone()}function ug(i,e,t,n,r,s,o,a,c){let l=a?.882:1.002,h=c?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,l+.086,1.003],[-1.752,.801,l+.081,.64,l+.019,l-.091]],u;for(let[g,v,x,p,b,T]of h){let m=(S,P)=>[S*r,P,g],y=c?(g-.574)/1.153:-g-.753,_=(S,P)=>m(p+(v-p)*S,b+(x-b)*S+P),E=.27+.32*y,A=.11-.083*y,w=[m(p,b),_(E-A,.023),_(E,.028),_(E+.036,.033),_(.721,.033),m(v-.044,x+.008),m(v-.016,x-.006),m(v+.002,x-.033),m(v+.006,T+.036),m(v+.003,T),m(v-.036,T-.012),m(p-.015,T-.014)];if(u){let S=[s,ct,o===2?qe:16378313,s,s,s,s,an,Ft,ct,Ft,ct];for(let P=0;P<w.length;P++){let R=(P+1)%w.length;dt(i,S[P],u[P],w[P],w[R],u[R])}e.bar(qe,.011,u[9],w[9],6),e.bar(o===2?Nt:16444624,.005,u[7],w[7],5),(c||y<.87)&&e.bar(qe,.007,u[4],w[4],6)}else dt(i,an,...w);if(e.bar(Nt,.01,m(v-.006,T+.032),m(v+.012,T+.032),6),y>.16&&y<.94){let[S,P,R]=w[4];e.bar(Ma,.016,[S,P-.004,R],[S,P+.003,R],9),e.bar(Nt,.009,[S,P+.002,R],[S,P+.009,R],6)}u=w}if(dt(i,s,...u),!c){dt(i,Ft,[r*.68,l+.051,-1.756],[r*.805,l+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let f=1.754;dt(i,ct,[r*.462,1.209,f],[r*.77,1.253,f],[r*.961,1.231,f],[r*.922,1.092,f],[r*.682,1.029,f],[r*.46,1.107,f]),t.box(Ft,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let d=(g,v,x,p,b=.014,T=16720138)=>n.bar(T,b,[g*r,v,f+.01],[x*r,p,f+.01],7);if(d(.542,1.169,.898,1.202,.019),d(.898,1.202,.881,1.129,.018),a)d(.881,1.128,.716,1.077);else for(let g=0;g<4;g++)d(.65+.054*g,1.106+.005*g,.69+.054*g,1.11+.005*g,.011);for(let g=0;g<9;g++)n.box(16756096,r*(.566+.038*g),1.171+.00355*g,f+.03,.028,.009,.006,0,0,r*.096);d(.929,1.203,.912,1.149,.009,16747560),e.bar(qe,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(qe,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function xg(i){if(sp.has(i))return sp.get(i).clone();let e=new Zt,t=Wt(),n=Wt(),r=Wt(),s=Wt(),o=i===2?15857147:Oi[i]?.color??16278802,a=i===1||i===3,c=a?1.697:i===2?1.894:1.783,l=a?.69:.655,h=a?-.38:-.44,u=a?.64:.55,f=a?.774:.752,d=S3(i,o);t.box(Ft,0,.56,-.127,1.13,.25,2.64),t.box(qe,0,.424,-.12,.94,.04,2.74),t.box(an,0,.823,.14,1.39,.446,1.53),t.box(ct,0,.965,-.713,1.32,.22,.39),t.box(Ma,0,.837,.985,.891,.498,.83),t.bar(qe,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(qe,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(qe,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(qe,0,.579,1.447,.53,.367,.43),t.box(Ma,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let m of[-1,1]){let y=m*f,_=m*l;ug(r,n,t,s,m,o,i,a,!1),i!==2&&ug(r,n,t,s,m,o,i,a,!0),dt(r,9998985,[0,.391,-1.327],[m*.46,.409,-1.344],[m*.367,.619,-1.879],[0,.618,-1.901]),n.bar(Nt,.014,[m*.371,.618,-1.882],[0,.618,-1.908],8);for(let C=0;C<3;C++){let D=m*(.056+.112*C);n.bar(qe,.014,[D,.597,-1.85],[D,.59,-1.871],6),n.bar(Vc,.01,[D,.59,-1.87],[D,.582,-1.879],6),t.bar(Ft,.02,[D,.568,-1.785],[D,.506,-1.642],7)}for(let C=0;C<7;C++)n.box(7829881,m*(.021+C*.045),.798,-1.794,.008,.226,.008);dt(r,qe,[0,.384,1.351],[m*.384,.414,1.26],[m*.273,.521,1.796],[0,.508,1.808]),dt(r,an,[0,.508,1.808],[m*.273,.521,1.796],[m*.406,.641,1.776],[0,.692,1.796]),dt(r,8682608,[0,.478,1.811],[m*.243,.497,1.81],[m*.34,.588,1.828],[0,.591,1.836]);for(let C=0;C<3;C++){let D=m*(.047+C*.081);n.bar(Ft,.024,[D,.541,1.811],[D,.548,1.832],8),n.bar(14538690,.012,[D,.541,1.832],[D,.545,1.838],6)}n.bar(qe,.033,[m*.396,.61,1.843],[m*.58,.785,1.716],10),n.bar(qe,.033,[m*.578,.782,1.72],[m*.578,.877,1.407],10),t.box(Ma,m*.217,.601,1.85,.089,.097,.072),n.bar(Nt,.019,[m*.157,.604,1.895],[m*.281,.604,1.895],8),t.put(new St(.054,.013,6,16),i===2?15832074:14233612,m*.219,.551,1.892,.111);for(let C=0;C<3;C++)t.box(Ft,.111*m,.677+.021*C,1.809,.195,.012,.023);n.bar(qe,.034,[.799*m,.502,-.714],[.799*m,.502,.718],8);for(let C of[-.737,.737])n.bar(qe,.031,[.802*m,.503,C],[.613*m,.527,C*1.103],8);t.bar(ct,.045,[y*.77,.52,-.882],[y,.53,.869]),t.bar(3618362,.036,[y,.537,-.96],[y,.538,.83]),t.bar(ct,.035,[y,1.09,-.957],[_,c,h]),t.bar(ct,.033,[_,c,h],[_,c,u]),t.bar(ct,.035,[_,c,u],[y,.78,.76]),t.bar(ct,.032,[_,c,u],[y*.84,1.11,1.415]),t.bar(ct,.026,[_,c,u],[-_,1.017,.582]),t.bar(ct,.021,[y,1.017,-.76],[y,1.15,.602]),t.bar(ct,.024,[y*.82,1.196,.66],[y*.68,1.13,1.542]),dt(r,o,[y,.583,-.711],[y,.58,.572],[y,1.204,.735],[y,1.051,-.843]),dt(r,2763564,[y,.58,-.72],[y,.58,.592],[y*.71,.43,.73],[y*.71,.43,-.53]),dt(r,ct,[y,1.06,-.83],[y,1.211,.742],[y*.82,1.113,.642],[y*.82,1.025,-.794]),dt(r,an,[y,.59,.56],[y,1.206,.742],[y*.79,1.049,1.47]),hg(e,d,y+m*.004,.876,-.029,1.129,.469,m*pt/2);for(let C=0;C<4;C++)n.bar(Vc,.012,[y,.623,C*.335-.58],[y+m*.018,.623,C*.335-.58],6);let E=(C,D)=>{let B=l+(f-l)*D,L=h+(u-h)*C;return[B*m,c-.006-(c-1.071-C*.123)*D,L+(C*.732+(1-C)*-.915-L)*D]};for(let C=1;C<8;C++)t.bar(2500136,.01,E(C/8,0),E(C/8,1),5);for(let C=1;C<5;C++)t.bar(2434087,.011,E(0,C/5),E(1,C/5),5);t.bar(ct,.025,[y,1.204,.713],[y*.896,c-.018,u]),t.bar(ct,.032,[y,1.07,-.92],[y,1.084,-.756]),t.bar(ct,.023,[y*.862,.869,1.152],[y,1.193,.591]),dt(r,an,[y,.673,.561],[m*.795,1.22,.691],[m*.886,1.18,.928],[m*.807,.94,.861]);for(let C=0;C<4;C++)n.bar(qe,.015,[m*(.776+C*.006),.919+C*.065,.638],[m*(.812+C*.021),.983+C*.065,.841],5);let A=a?.882:1.002;dt(r,o,[0,1.113,-.894],[y*.85,1.152,-.898],[y*.91,A+.036,-1.72],[0,A,-1.79]),dt(r,o,[y*.85,1.152,-.898],[y*.91,A+.036,-1.72],[.594*m,A+.055,-1.709],[.595*m,1.17,-.911]),dt(r,ct,[0,1.124,-.903],[m*.235,1.143,-.9],[m*.163,A+.033,-1.71],[0,A+.022,-1.8]),dt(r,ct,[y*.91,A+.036,-1.72],[0,A,-1.79],[0,A-.158,-1.783],[y*.91,A-.121,-1.741]),t.bar(ct,.023,[0,1.103,-.909],[y,1.132,-.9]),dt(r,an,[y*.845,1.152,-.898],[m,1.135,-1.084],[y,.599,-.691],[y,1.05,-.84]),dt(r,an,[y*.92,A+.036,-1.72],[m*.36,A,-1.795],[m*.31,.658,-1.789],[m*.685,.867,-1.747]);let w=(C,D)=>[C*m,A+D,-1.855+.095*C];dt(r,Ft,w(.368,-.046),w(.81,.069),w(.761,-.038),w(.484,-.154)),n.bar(qe,.015,w(.368,-.046),w(.81,.069),7),t.box(Ft,.591*m,A-.043,-1.729,.39,.124,.113,0,.109*m,.27*m),n.bar(qe,.018,[.396*m,A-.139,-1.825],[.793*m,A-.037,-1.786],9);for(let C=0;C<3;C++){let D=.555+C*.084;t.bar(6314326,.03,[m*D,A-.073+C*.022,-1.764],[m*D,A-.073+C*.022,-1.803+.009*C],10),s.bar(16774874,.019,[m*D,A-.072+C*.022,-1.803+.009*C],[m*D,A-.072+C*.022,-1.812+.009*C],9)}let S=Math.atan((1.113-A)/.896),P=(C,D,B)=>[m*C,1.112-(1.113-A)*D+B,-.896-.894*D];t.bar(qe,.014,P(.572,.03,.042),P(.591,.936,.037),7);for(let C of[.13,.802])n.bar(Nt,.028,P(.498,C,.027),P(.498,C,.037),12),t.bar(Ft,.017,P(.498,C,.036),P(.498,C,.042),10);t.box(ct,...P(.372,.456,.025),.184,.029,.319,-S);for(let C=0;C<5;C++)n.box(qe,...P(.372,.323+.066*C,.048),.16,.012,.041,-S-.358);if(s.bar(ps,.011,w(.41,-.05),w(.758,.04),7),s.bar(ps,.009,w(.759,.04),w(.724,-.027),7),s.bar(ps,.009,w(.424,-.056),w(.489,-.124),7),dt(r,ct,P(.537,.1,.057),P(.554,.83,.055),P(.272,.96,.045)),dt(r,ps,P(.497,.742,.057),P(.527,.794,.058),P(.281,.96,.047)),t.bar(qe,.037,[m*.529,.636,-1.816],[m*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?ps:qe,.043,[m*.62,.59,-1.79],[m*.44,.93,-1.95],9),n.bar(i===2?ps:qe,.043,[m*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new St(.054,.014,6,13),15216141,m*.271,.59,-1.91,-.12)),i===1)for(let C=0;C<5;C++){let D=.425+.077*C;n.bar(qe,.014,[m*D,A-.186+.027*C,-1.846],[m*(D+.05),A+.012+.026*C,-1.838],5)}i===3&&(dt(r,16775391,[m*.04,1.138,-.903],[m*.17,1.153,-.9],[m*.129,A+.049,-1.71],[m*.033,A+.034,-1.791]),n.bar(Nt,.04,[y*1.11,.571,-.705],[y*1.11,.55,.753],8)),t.bar(Ft,.021,[0,1.148,-.913],[f*m,1.148,-.913]),n.bar(qe,.012,[m*.54,1.15,-.938],[m*.33,1.224,-.887]),t.bar(Ft,.013,[m*.063,1.172,-.915],[m*.64,1.273,-.845],6),t.bar(ct,.017,[y,1.22,-.638],[y*1.22,1.29,-.71]),t.box(Ft,y*1.226,1.292,-.71,.161,.106,.09,0,-m*.214),n.box(Vc,y*1.226,1.292,-.661,.125,.08,.01,0,-m*.214),t.box(1448734,.361*m,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*m,1.32,.384,.272,.456,.025,-.15),t.box(ct,.365*m,1.131,.047,.42,.423,.311),t.put(new gn(.166,16,12),m>0?qe:an,.345*m,1.407,.031),t.put(new gn(.168,16,3,0,pt*2,.89,.184),o,.345*m,1.407,.031),n.put(new gn(.169,16,3,0,pt*2,1.87,.087),Nt,.345*m,1.407,.031),t.box(an,.345*m,1.329,-.088,.179,.067,.114,.14),n.put(new gn(.17,16,5,-.16,pt+.32,1.12,.67),2699835,.345*m,1.407,.031,0,pt,0);for(let C of[-1,1])t.bar(C===1?o:an,.048,[m*.347+C*.16,1.274,.017],[m*.347+C*.137,1.141,-.382]);let R=new di([new ms(m*.321,.773,1.633),new ms(m*.539,.811,1.691),new ms(m*.62,1.16,1.412),new ms(m*.568,1.321,1.104)]);t.put(new us(R,14,.017,5,!1),2632493,0,0,0);for(let C=0;C<3;C++){let D=R.getPoint(C*.27+.24),B=R.getTangent(C*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,D.clone().sub(B).toArray(),D.clone().add(B).toArray(),6)}t.bar(921876,.019,[y,1.046,-.826],[y,1.202,.737],8);for(let C of[-.64,.59]){n.box(qe,y+m*.008,.813,C,.032,.171,.073);for(let D of[.762,.867])n.bar(Nt,.011,[y,D,C],[y+.029*m,D,C],6)}n.bar(9276035,.061,[y,1.121,.568],[y+.016*m,1.121,.568],14),t.bar(1645596,.043,[y+.016*m,1.121,.568],[y+.022*m,1.121,.568],12),n.box(8750212,y+.026*m,1.121,.568,.018,.013,.058);for(let C=0;C<6;C++){let D=C*.052;n.bar(C%2?11707281:7362629,.083,[m*(.336+D*.1),.87+D*.155,1.445+D],[m*(.338+D*.1),.873+D*.155,1.464+D],12)}for(let C=0;C<4;C++){let D=C*pt/2+.785;n.bar(15720647,.007,[m*.375+.078*vn(D),.931+.077*Ot(D),1.856],[m*.377+.078*vn(D),.934+.077*Ot(D),1.883],5)}n.bar(qe,.061,[m*.414,.497,.417],[m*.62,.497,.417],10),n.bar(Nt,.024,[m*.616,.497,.417],[m*.65,.497,.417],6);for(let C of[-1,1]){let D=C*(a?1.37:1.327),B=D+C*.136,L=C<0?1.043:1.167;t.bar(ct,.053,[m*.424,.666,D],[m*.538,L,B],8),n.bar(qe,.036,[m*.53,L,B],[m*.675,L,B],9),n.bar(Nt,.022,[m*.676,L,B],[m*.703,L,B],6);for(let J of[-1,1])n.bar(qe,.041,[m*.177,.462,D+.173*J],[m*.378,.685,D+.174*J],7)}n.bar(12956826,.046,[m*.563,.907,1.146],[m*.555,1.403,1.083],10);for(let C of[.965,1.35])t.box(ct,.558*m,C,1.114,.122,.04,.13);t.bar(2697516,.03,[m*.53,.636,1.592],[m*.48,1.192,1.799]),t.bar(2697516,.03,[m*.421,1.162,1.807],[m*.413,1.36,1.04]),t.bar(ct,.026,[m*.45,1.156,1.397],[m*.48,1.155,1.79]),n.bar(qe,.03,[m*.223,.587,1.708],[m*.46,1.18,1.831]),n.bar(10718064,.079,[m*.327,.855,1.358],[m*.377,.934,1.862],14),n.bar(Vc,.084,[m*.372,.929,1.826],[m*.377,.935,1.874],14),n.put(new St(.078,.01,7,22),13351330,.377*m,.936,1.877,-.143,.077*m),t.bar(197638,.07,[m*.376,.935,1.871],[m*.378,.937,1.88],22)}let g=Wt();dt(g,7574687,[-f,1.135,-.928],[f,1.135,-.928],[l,c-.027,h-.025],[-l,c-.027,h-.025]);let v=g.finish(new Mt({vertexColors:!0,side:Ct,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,v.material.onBeforeCompile=m=>{Ta(m,"3.8"),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(v),t.box(1514527,0,c-.092,h-.065,l*2,.098,.015,.666),t.bar(Ft,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new St(.156,.017,7,24),qe,-.356,1.184,-.39,-.395),t.bar(qe,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(an,0,1.203,-.715,1.323,.127,.163,-.247);for(let m of[-1,1])t.bar(11352092,.026,[m*.327,1.338,.349],[m*.327,1.105,.577]),t.box(o,m*.259,.668,-1.877,.103,.037,.062),t.box(ct,m*.259,.661,-1.902,.047,.022,.031);t.box(Ft,0,.796,-1.724,.756,.304,.126);for(let m=0;m<5;m++)n.box(qe,0,.695+.052*m,-1.795,.671,.016,.022);t.bar(ct,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(ct,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(ct,.035,[-l,c,h],[l,c,h]),t.bar(ct,.032,[-l,c,u],[l,c,u]),t.bar(ct,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(ct,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let m of[-1,1]){n.put(new St(.179,.012,5,22),8880765,m*.245,1.365,.812);for(let y=0;y<8;y++){let _=y*pt/4;t.box(qe,m*.245+.105*vn(_),1.365+.105*Ot(_),.801,.131,.052,.023,0,0,_+.29)}n.bar(2960946,.05,[m*.245,1.365,.81],[m*.245,1.365,.837],9)}t.box(an,0,1.362,.659,1.012,.556,.192,.104);for(let m=-8;m<=8;m++)n.box(qe,m*.057,1.356,.77,.01,.478,.018,.104);for(let m=-4;m<=4;m++)t.box(Ft,0,1.36+.051*m,.784+.005*m,.956,.018,.014);t.box(ct,0,c-.115,.701,1.285,.102,.061);for(let m of[-1,1])t.bar(ct,.026,[l*m,c,u],[.593*m,c-.106,.701]),n.bar(qe,.016,[l*m,c,u],[.591*m,c-.233,.692]);t.box(an,0,c-.044,(u+.701)/2,1.238,.115,.712-u);for(let m=-8;m<=8;m++)n.box(qe,.065*m,c-.043,.715,.049,.014,.026);if(i===2&&t.box(ct,0,c-.209,.711,1.129,.128,.036),a)for(let m of[-1,1])s.box(16719893,.489*m,c-.11,.737,.214,.065,.021),s.box(16759393,.283*m,c-.11,.737,.134,.038,.021);else{s.box(16719885,0,c-.121,.737,1.16,.047,.021);for(let m=-9;m<=9;m++)s.box(16747888,m*.059,c-.121,.752,.042,.017,.009)}let x=fp(o),p=a?.521:.239,b=a?1.51:1.659;x.rotation.set(p,0,pt/2),x.position.set(0,1.363,b),e.add(x);for(let m of[-1,1]){let y=i===0?14907172:i===2?15247927:o,_=(w,S,P)=>[w*m,1.363+S*vn(p)-P*Ot(p),b+S*Ot(p)+P*vn(p)],E=[m*.188,1.197,b-.464];for(let w of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*m,.956,1.806]]){let[S,P,R]=E,[C,D,B]=w;n.box(y,S,(P+D)*.5,(R+B)*.5,.053,.012,Math.hypot(D-P,B-R)+.005,Math.atan2(P-D,B-R)),t.box(2631204,S+m*.013,(P+D)*.5,(R+B)*.5,.006,.014,Math.hypot(D-P,B-R)+.005,Math.atan2(P-D,B-R)),E=w}let A=_(.183,.183,.221);n.box(qe,...A,.077,.028,.097,p);for(let w of[.179,.255])n.box(Nt,..._(.183,.208,w),.087,.015,.019,p);n.box(14140075,..._(.183,.215,.217),.036,.015,.057,p),n.bar(qe,.026,[.277*m,1.151,b-.217],[.277*m,1.171,b+.221],8),n.bar(qe,.022,[.277*m,1.171,b+.221],[m*.144,.942,1.791],8)}let T=Ou(512,214,(m,y,_)=>{m.fillStyle="#191c1c",m.fillRect(0,0,y,_),m.fillStyle="#f7f1dc",m.font="italic 1000 195px sans-serif",m.textAlign="center",m.fillText("T"+fg[i],y/2,178,459);let E=m.createLinearGradient(0,37,0,_);E.addColorStop(0,"#9b6b3e00"),E.addColorStop(1,"#8e5831ac"),m.fillStyle=E,m.fillRect(0,0,y,_),m.fillStyle="#dfab6c80";let A=191;for(let w=0;w<1985;w++)A=A*16807%2147483647,m.fillRect(A%y,_-(A%186)**2/187,1+w%4,2);for(let w of[17,y-17])for(let S of[17,_-17])m.fillStyle="#b8b1a7",m.beginPath(),m.arc(w,S,8,0,2*pt),m.fill()});t.box(ct,0,.853,1.787,.495,.223,.085),hg(e,T,0,.857,1.834,.472,.197),t.box(Ft,0,c+.004,(h+u)/2,l*2+.055,.035,u-h+.14),t.box(o,0,c+.035,(h+u)/2,l*2+.033,.029,u-h+.148);for(let m of[-1,1]){let y=[m*(l+.016),c+.049,h-.074],_=[m*(l+.016),c+.049,u+.074],E=[m*(l+.045),c+.011,h-.068],A=[m*(l+.045),c+.011,u+.068];dt(r,o,y,_,A,E),n.bar(qe,.01,E,A,7);for(let w=0;w<4;w++){let S=h+w*(u-h)/3;n.bar(Nt,.01,[m*(l-.014),c+.049,S],[m*(l-.014),c+.055,S],6)}}for(let m of[-1,1])t.box(an,m*(l-.072),c+.051,(h+u)/2,.087,.009,u-h+.145),t.box(16181710,m*(l-.133),c+.051,(h+u)/2,.015,.006,u-h+.145),dt(r,ct,[m*.41,c+.053,.453],[m*.29,c+.154,.518],[m*.29,c+.116,-.258],[m*.385,c+.054,-.341]),dt(r,qe,[m*.29,c+.154,.518],[m*.29,c+.116,-.258],[0,c+.116,-.258],[0,c+.154,.518]),t.box(Ft,m*.49,c-.141,.71,.262,.153,.044);t.box(Ft,0,c+.064,.161,.58,.083,.744),t.box(Ft,0,c+.084,.557,.536,.098,.078);for(let m=0;m<4;m++)n.box(qe,0,c+.061+m*.023,.598,.506,.011,.023,.412);t.box(ct,0,c+.104,-.285,.492,.07,.157);for(let m of[-1,1]){n.bar(qe,.043,[m*.122,c+.124,.038],[m*.122,c+.124,-.637],10);for(let y of[-.573,-.479,-.39])n.bar(Nt,.048,[m*.122,c+.124,y],[m*.122,c+.124,y+.031],8);t.bar(Ft,.033,[m*.122,c+.124,-.635],[m*.122,c+.124,-.641],8)}t.box(Ft,0,c-.042,h-.114,1.083,.123,.127),n.bar(qe,.014,[-.557,c+.023,h-.176],[.557,c+.023,h-.176],8);for(let m=0;m<6;m++){let y=(m-2.5)*.176;n.box(qe,y,c-.042,h-.179,.153,.092,.012),s.box(i===0?16745472:11185840,y,c-.042,h-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(i===0?16770197:ps,y+_*.044,c-.042,h-.198,.033,.048,.011)}if(t.bar(Ft,.009,[.581,1.407,.677],[.604,c+.479,.907],5),s.bar(16738339,.013,[.604,c+.457,.903],[.604,c+.486,.909],5),i===2){for(let _=0;_<4;_++){let E=(_-1.5)*.268;t.bar(Ft,.131,[E,c+.149,h+.048],[E,c+.149,h-.128],16),n.bar(ps,.129,[E,c+.149,h-.129],[E,c+.149,h-.148],16),s.bar(16772036,.108,[E,c+.149,h-.148],[E,c+.149,h-.157],16)}let m=Wt(),y=15199730;for(let _ of[-1,1]){dt(m,y,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),dt(m,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),dt(m,y,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),dt(m,Nt,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),t.box(Ft,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let E=-3;E<=3;E++){let A=.699+.043*E;s.box(16738120,_*A,1.216-.0044*E,1.795,.033,.037,.011,0,0,-_*.103)}for(let E of[1.078,1.337,1.587])n.bar(qe,.012,[_*.937,1.196,E],[_*.991,1.196,E],6);m.bar(y,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),m.bar(y,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),m.bar(y,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),m.bar(y,.028,[_*.684,c-.083,.71],[_*.541,1.297,1.561],10),m.bar(y,.034,[_*.692,c+.024,h],[_*.66,c+.036,u+.11],10),t.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let E of[-1,1])m.bar(y,.021,[_*.809,.561,E*.698],[_*.798,1.071,E*.718],8)}m.bar(y,.054,[-.364,.63,1.832],[.364,.63,1.832],14),m.bar(y,.036,[-.675,c+.027,.677],[.675,c+.027,.677],12),m.box(y,0,c+.018,.649,1.379,.061,.161),no(e,m,Hc)}if(i===4){for(let m of[-1,1])n.bar(qe,.026,[m*.554,1.212,1.131],[m*.643,1.899,1.533],8),n.bar(qe,.021,[m*.552,1.302,1.582],[m*.643,1.887,1.533],7),t.box(an,m*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,m*.974,1.944,1.571,.031,.029,.298,-.176);t.box(an,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return no(e,t,up),no(e,n,pg),no(e,r,i===2?Hc:mg),no(e,s,Nu),sp.set(i,e),e.clone()}var ap=new Map;function T3(i,e){let t=i+(e?16777216:0);if(ap.has(t))return ap.get(t);let n=Wt(),r=Wt(),s=Wt(),o=Wt(),a=Wt(),c=[],l=e?144:72,h=9;for(let g=0;g<=l;g++){let v=g/l,x=v+.036*Ot(v*pt)-.012*Ot(2*pt*v),p=v*h*2*pt;c.push(new ms(.069*vn(p),.117+.737*x,.069*Ot(p)))}let u=new Xe(i).multiplyScalar(1.47);n.put(new us(new di(c),l,.0165,e?7:5,!1),u,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let g of[.075,.846])n.bar(2631722,.088,[0,g,0],[0,g+.047,0],10),n.bar(16768170,.089,[0,g+.015,0],[0,g+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let g of[.059,.274,.321])a.bar(3882049,.055,[0,g,0],[0,g+.019,0],10);a.bar(Nt,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let f=(g,v,x,p)=>a.bar(p,x,[.12,g,0],[.12,g+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),f(.038,.293,.038,u),f(.072,.036,.041,an),f(.131,.124,.0395,15984335),f(.173,.019,.041,Nt),f(.292,.034,.042,an),f(.331,.014,.031,Nt),f(.345,.021,.015,i),a.bar(Nt,.014,[0,.033,0],[.12,.033,0],8);for(let g of[-1,1])r.bar(8618627,.036,[0,0,g*.184],[0,1,0],7),r.bar(Nt,.039,[0,0,g*.184],[0,.135,g*.159],7),s.bar(10197134,.027,[0,0,g*.156],[0,1,0],7),s.bar(u,.034,[0,.72,g*.044],[0,.91,g*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let g=0;g<5;g++)r.bar(2630954,.069,[0,.515+g*.061,0],[0,.569+g*.061,0],8,.045);r.bar(Nt,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(qe,.042,[0,.84,-.128],[0,.84,.128],8);for(let g of[-1,1])r.bar(Nt,.026,[0,.84,.115*g],[0,.975,.012*g],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(Nt,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(qe,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let g of[-1,1])o.box(u,.036*g,.59,0,.004,.46,.036);for(let g of[-1,1])o.box(8815225,0,.502,.052*g,.093,.876,.014);for(let g of[.045,.944])o.bar(qe,.064,[-.056,g,0],[.056,g,0],8);let d=[r.finish(ur),s.finish(ur),n.finish(lp),a.finish(lp),o.finish(pg)];for(let g of d)g.castShadow=!0;return ap.set(t,d),d}function w3(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(l=>{let h=new ls(.282,.282,2.52,16).rotateX(pt/2).translate(l*t,n,r+1.11),u=new Float32Array(h.attributes.position.count).fill(l);return h.setAttribute("sideSign",new rt(u,1)),h}),o=ba(s);for(let l of s)l.dispose();let a=new bt({transparent:!0,side:Xi,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
   attribute float sideSign;
   varying vec4 jet;
   varying vec3 ray;
   void main(){
    float d=sideSign;
    jet=vec4(position-vec3(${t}*d,${n},${r}),d);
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
   }`}),c=new ot(o,a);return c.name="twin-exhaust",c.renderOrder=3,c}function E3(){let e=new Float32Array(57),t=new Float32Array(19),n=new st;n.setAttribute("position",new rt(e,3).setUsage(Ht)),n.setAttribute("phase",new rt(t,1).setUsage(Ht));let r=new bt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Hs(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(c,l){let h=Me((38-c.hp)/32,0,1);if(a+=(h-a)*(1-Math.exp(-l*10)),s.visible=a>.018,!!s.visible){o+=l,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let u=0;u<19;u++){let f=t[u]=(o*1.12+u/19)%1,d=.39+Ot(12.39*u)*(.021+f*.35);e[u*3]=d+Ot(o*3)*f*.25,e[u*3+1]=1.08+f*(1.67+.48*Ot(u*35.81)),e[u*3+2]=1.85+f*(.55+Math.min(5.3,c.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var dp=new Mt({vertexColors:!0,metalness:.4,roughness:.136,side:Ct});dp.onBeforeCompile=i=>Ta(i,".65");var A3=[xg,ig,rg,sg],cp=new Map;function C3(i,e){if(!i)return xg(e);let t=i*5+e;if(!cp.has(t)){let n=A3[i](e,{kit:Wt,metal:ur,paint:up,lacquer:mg,nickel:Hc,rubber:hp,bulb:Nu,glass:dp,tire:fp});cp.set(t,n)}return cp.get(t).clone()}function vg(i,e=!1,t=null,n=0){let r=Fi.includes(t)?t:Fi[So[n][i]];y3(e);let s=new Zt,o=C3(n,i),a=[],c=[],l=.448,h=i===2?15857147:Oi[i].color,u=n===3?ip(i):i===1||i===3?1.37:1.327;s.add(o);let f=q1(o,n,i,Wt,dp,Nu);for(let A of[-1,1]){for(let C of[-u,u]){let D=fp(h,e,n,i),B=T3(r,e),[L,J,$,ae,ce]=B.slice(0,C<0?4:5).map(fe=>fe.clone());ae.scale.x=A,D.position.set(A*.93,l,C),D.rotation.y=A<0?pt:0,D.name=(C<0?"front":"rear")+(A<0?"-left":"-right"),$.name=D.name+"-spring",a.push({w:D,d:A,z:C,lower:L,upper:J,spring:$,sleeve:ae,blade:ce}),s.add(D,L,J,$,ae),ce&&s.add(ce)}let w=Wt();w.box(6579558,0,0,0,.082,.137,1.199),w.box(11247245,.046*A,-.066,0,.048,.033,1.187);for(let C of[-1,1])for(let D of[.16,.35,.547])w.bar(Nt,.012,[.053*A,.048,C*D],[.071*A,.048,C*D],6);for(let C=-1;C<=1;C++)w.box(qe,.035*A,0,C*.508,.054,.139,.086);w.box(n?r:h,.051*A,0,0,.027,.037,.85);let S=w.finish(_3),P=Wt();S.castShadow=!0;for(let C of[-1,1])P.bar(Vc,.027,[0,0,.38*C],[A,0,.38*C]);let R=P.finish(ur);S.position.set(A*.791,.633,0),R.position.set(A*.544,.635,0),R.scale.x=.25,c.push({head:S,shaft:R,d:A}),o.add(S,R)}let d=Q1(s,o,n,Wt,up),g=w3(e,n);n===3&&i===2&&(g.position.y=.714*(.927-1)),o.add(g),g.visible=!1;let v=E3();s.add(v.points);let x=i===1||i===3?1.697:i===2?1.894:1.783,p=Wt();for(let A of[-1,1])p.bar(16777215,.014,[A*.719,.629,1.59],[A*.719,1.202,1.55]),p.bar(16777215,.018,[A*.738,1.245,.709],[A*.671,x-.038,.605]),p.box(16777215,.859*A,.62,0,.011,.025,1.002);p.box(16777215,0,x-.028,.728,1.305,.033,.016);let b=p.finish(new Qt({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:ii}));n===2&&b.scale.set(1.1,.88,1.12),b.visible=!1,o.add(b);let T=cg(o,a,l),m=0,y=!1,_=1.8,E=0;return{group:s,tires:a,dispose(){for(let{head:A,shaft:w}of c)A.geometry.dispose(),w.geometry.dispose();d.dispose();for(let A of[g,v.points,b])A.geometry.dispose(),A.material.dispose();s.clear()},update(A,w){s.position.set(A.x,A.y,-A.s),s.rotation.set(A.pitch,-A.yaw,A.roll,"YXZ"),m+=w,A.shield>1&&!A.out&&(y=!0),(!A.shield||A.out)&&(y=!1),A.ram>E+.01&&(_=A.fury?.72:1.8),E=A.ram,b.visible=!!(y||A.fury||A.hit>.28)&&!A.out,b.visible&&(b.material.color.setHex(A.hit>.28?16751927:A.fury&&(!y||Ot(m*5)>0)?16724e3:2018047),b.material.opacity=.76+.21*Ot(m*9.5)),f(A.hp,m,A.v),v.update(A,w),T(A,w);for(let{head:S,shaft:P,d:R}of c){let C=A.dir===R&&A.ram>_-.46?2.6*Ot((_-A.ram)*6.82):0;S.position.x=R*(.791+C),P.scale.x=.251+C}if(g.visible=!!A.boost&&!A.out,g.visible){let S=g.material.uniforms;S.time.value=m,S.thrust.value=.86+.26*Me(A.v/78,0,1)+(A.nitro>0?.12:0)}d.update(A,w)}}}var{sin:gs,cos:io,PI:pp,max:Mw,min:R3}=Math,Bu=2*pp;function P3(i){let e=Wt(),t=2499110,n=16747275,r=9865850;e.put(new gn(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new St(.198,.023,6,16),n,0,a*.155,0,pp/2);for(let c=0;c<10;c++){let l=c*Bu/10;e.box(c%2?n:13127692,.235*gs(l),.069*a,.235*io(l),.126,.113,.039,0,l,0)}}e.put(new St(.248,.012,6,16),16771968,0,0,0,pp/2);let s=new Mt({vertexColors:!0,roughness:.36,metalness:.32}),o=new Mn(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Ht),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function I3(i){let e=new Ai().copy(new Gt(2,2)),t=2600,n=f=>{let d=new pn(new Float32Array(t*4),4);return d.setUsage(Ht),e.setAttribute(f,d),d},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new bt({transparent:!0,depthWrite:!1,side:Ct,vertexShader:`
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
   }`}),c=new ot(e,a);c.frustumCulled=!1,c.visible=!1,c.renderOrder=7,i.add(c);let l=0;function h(f,d,g,v,x,p,b,T,m){l>=t||T<.01||(r.setXYZW(l,f,d,g,b),s.setXYZW(l,v,x,p,T),o.setXYZW(l++,m.r,m.g,m.b,1))}function u(){if(c.visible=l>0,e.instanceCount=l,l)for(let f of[r,s,o])f.clearUpdateRanges(),f.addUpdateRange(0,l*4),f.needsUpdate=!0;l=0}return{segment:h,flush:u}}function yg(i){let e=P3(i),t=new At,{segment:n,flush:r}=I3(i),s=new Xe(16738568),o=new Xe(16760103),a=new Xe(8659455),c=new Xe(11953663);function l(g,v){let x=g.tx-g.ox,p=g.ty-g.oy,b=g.ts-g.os,T=g.ox+v*x,m=g.oy+v*p+20*v*(1-v),y=-g.os-v*b;t.position.set(T,m,y),t.rotation.set(13*v,7*v+g.i,9*v),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let _=T,E=m,A=y;for(let S=1;S<=15;S++){let P=v-S*.009;if(P<0)break;let R=g.ox+P*x,C=g.oy+P*p+20*P*(1-P),D=-g.os-P*b;if(n(_,E,A,R,C,D,.25-.009*S,1-S/16,S<5?o:s),S%2===0){let B=P*54+g.i;n(R,C,D,R+gs(B)*.2,C+.22*io(B),D+.27,.048,1-S/16,o)}_=R,E=C,A=D}let w=1.24+2*(1-v);for(let S=0;S<=36;S++){let P=Bu*(S/36+v*.19),R=g.tx+w*gs(P),C=-g.ts+w*io(P),D=_e(R,-C)+.13;S%9>0&&n(_,E,A,R,D,C,.12,.66+.24*gs(v*35),s),_=R,E=D,A=C}}function h(g,v){let x=25*(1-(1-v)**2),p=1-v*v,b,T,m;for(let y=0;y<=88;y++){let _=Bu*y/88,E=g.ox+x*gs(_),A=-g.os+x*io(_),w=_e(E,-A)+.43+.21*io(23*_+v*39)+.12*gs(33*_-v*27);y&&(n(b,T,m,E,w,A,.44,p,a),n(b,T+.18,m,E,w+.18,A,1.79,p*.21,c)),b=E,T=w,m=A}}function u(g,v,x){let p=Math.floor(v*21)+g.i*107;for(let b=0;b<3;b++){let T,m,y;for(let _=0;_<=10;_++){let E=p*19+_*9+b*8,A=1.37+.21*io(E*5.54),w=_/10*2.74+b*Bu/3+p,S=g.x+gs(w)*A,P=-g.s+io(w)*A*1.46,R=g.y+1.27+.69*gs(E*4.31);_&&n(T,m,y,S,R,P,.116,x,b===2?c:a),T=S,m=R,y=P}}}function f(){e.visible=!1,e.count=0,r()}function d(g,v,x){e.count=0;for(let p of g.list){if(p.jam>0&&!p.out&&!p.reboot&&u(p,g.t,R3(1,p.jam*4)),!p.used)continue;let b=g.t-p.useT;b>=0&&b<.8&&(p.used===1&&e.count<10&&l(p,Me(b/.8,0,1)),p.used===2&&b<.6&&h(p,b/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return f(),{update:d,reset:f}}var{sin:fr,cos:dr,exp:mp,min:Hr,max:Xc,PI:zu}=Math;function D3(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let c=Float32Array.from({length:o*o},r);for(let l=0;l<512*512;l++){let h=l%512*o/512,u=Math.floor(l/512)*o/512,f=h|0,d=u|0,g=(f+1)%o,v=(d+1)%o;h-=f,u-=d,h=h*h*(3-2*h),u=u*u*(3-2*u),e[l]+=a*((1-u)*((1-h)*c[o*d+f]+h*c[o*d+g])+u*((1-h)*c[o*v+f]+h*c[o*v+g]))}}for(let o=0;o<512*512;o++){let a=o%512,c=o-a,l=512*512-1;t[4*o]=Hr(255,e[o]*255),t[4*o+1]=Hr(255,Xc(0,128+1190*(e[c+(a+512-1)%512]-e[c+(a+1)%512]))),t[4*o+2]=Hr(255,Xc(0,128+1190*(e[o-512&l]-e[o+512&l]))),t[4*o+3]=Hr(255,Xc(0,128+430*(e[o-512*6&l]-e[o+512*6&l])))}let s=new fi(t,512,512);return s.wrapS=s.wrapT=qn,s.generateMipmaps=!0,s.magFilter=jt,s.minFilter=wn,s.needsUpdate=!0,s}function L3(i){let t=new Ai().copy(new Gt(2,2)),n=new pn(new Float32Array(380*4),4).setUsage(Ht),r=new pn(new Float32Array(380*4),4).setUsage(Ht);t.setAttribute("place",n),t.setAttribute("state",r);let s=new bt({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
    float angle=state.z*71.+state.y*(fract(state.z*27.)-.5)*1.35;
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
     vec2 uv=spin*(q*(.36-.071*r2)-vec2(0.,.103*age))+seed;
     vec4 warp=texture2D(cloud,uv*.74-vec2(.02,.043)*age);
     vec2 roll=(warp.ra-.5)*vec2(.21,.057);
     vec4 shape=texture2D(cloud,uv+roll+vec2(.02,.063)*age);
     vec4 fine=texture2D(cloud,uv*3.1+roll*.75-vec2(.014,.092)*age);
     float f=shape.r-.5+.52*(warp.r-.5)+.35*(fine.r-.5)+.09*(fine.a-.5);
     float depth=.685-r2+f*.98;
     float alpha=smoothstep(-.16,.28,depth)*(1.-smoothstep(.63,1.,r2))*attr.w;
     if(alpha<.004)discard;
     float light=clamp(.42+.38*q.y+.21*q.x+dot(spin*vec2(.34,.48),shape.gb-.5)+f*.42+.18*(warp.a-.5),.0,1.);
     vec3 color;
     if(heat<0.){
      color=mix(vec3(.22,.09,.041),vec3(.99,.663,.36),light);
      alpha*=smoothstep(-.1,.68,depth);
     }else if(heat>3.5){
      color=mix(vec3(.009,.011,.014),vec3(.25,.244,.224),light*light);
      color+=vec3(.115,.098,.083)*smoothstep(.4,.83,r2)*light;
     }else{
      color=mix(vec3(.009,.006,.005),vec3(.159,.129,.115),light*light);
      float t=heat*(1.03-.53*r2-.16*q.y)+f*.94-.046+.135*(shape.a-.5);
      color+=vec3(.45,.064,.004)*heat*heat;
      color=mix(color,vec3(.97,.045,.001),smoothstep(.13,.44,t));
      color=mix(color,vec3(1.,.42,.008),smoothstep(.37,.65,t));
      color=mix(color,vec3(1.,.98,.75),smoothstep(.62,1.04,t));
     }
     gl_FragColor=vec4(color,alpha);
    }
    #include <colorspace_fragment>
   }`});return{mesh:new ot(t,s),position:n,data:r,capacity:380}}function U3(){let e=new Ai().copy(new Gt(1,1)),t=new pn(new Float32Array(1500*4),4).setUsage(Ht),n=new pn(new Float32Array(1500*4),4).setUsage(Ht);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new bt({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:ii,vertexShader:`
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
   }`});return{mesh:new ot(e,s),capacity:1500,start:t,velocity:n,clock:r}}function _g(i){let e=D3(),t=L3(e),n=U3(),r=t.mesh,s=n.mesh,o=new Mn(new Un(1,1,1),new Mt({roughness:.44,metalness:.55}),108),a=new Mn(new Gt(1,1).rotateX(-zu/2),new bt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),c=[a,o,r,s];for(let R of c)R.frustumCulled=!1,i.add(R);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let l=R=>Array.from({length:R},()=>({life:0})),h=l(t.capacity),u=l(108),f=l(16),d=[],g=new At,v=new Xe,x=new ft,p=0,b=0,T=0,m=0,y=0,_=0,E=!1,A=0;function w(){p=b=T=m=y=_=A=0,E=!1;for(let R of[h,u,f])for(let C of R)C.life=0;for(let R of c)R.visible=!1}w();function S(R,C,D,B=0,L="wreck",J=1,$=6645609){let ae=-D,ce=L==="wreck",fe=ce||L==="drum",se=L==="sand",pe=L==="crash",ge=ce?1:fe?.66:pe?.51:.21,de=J*93211+R*91+D*357|0,q=()=>((de=Math.imul(de,1664525)+1013904223|0)>>>0)/4294967296,K=Hr(72,Xc(0,B));function re(oe,he,j,Q,F,ve,xe,De,Re,Ue=0){let Ce=h[Re===4?220+_++%160:b++%220];Ce.x=oe,Ce.y=he,Ce.z=j,Ce.dx=Q,Ce.dy=F,Ce.dz=ve,Ce.r=xe,Ce.life=De,Ce.heat=Re,Ce.t=p+Ue,Ce.seed=q()}if(L==="smoke"){for(let oe=0;oe<16;oe++){let he=oe*2.4,j=oe<5?.32:1.53,Q=oe<8?0:(oe-7)*.155;re(R+dr(he)*j,C+q()*1.52,ae+fr(he)*j,dr(he)*5.3,.26+q()*.44,fr(he)*4,2.25+q()*.83,4-Q,4,Q)}return}if(fe){let oe=_e(R,D),he=f[y++%f.length];he.x=R,he.y=oe+.047,he.z=ae,he.t=p,he.life=10,he.size=ge*13,he.dx=_e(R+.5,D)-_e(R-.5,D),he.dz=_e(R,D-.5)-_e(R,D+.5);for(let j=0;j<16;j++){let Q=j*2.4,F=ge*(j<6?.33:.86),ve=2+q()*4;re(R+dr(Q)*F,C+q()*.43,ae+fr(Q)*F,dr(Q)*F*8,ve,fr(Q)*F*8-K*.29,ge*(1.56+1.42*q()),2.35+q()*1.75,.85+q()*.62,q()*.105)}for(let j=0;j<15;j++){let Q=j*2*zu/15,F=ge*(12+q()*11);re(R,oe+.41,ae,dr(Q)*F,q()*.93,fr(Q)*F,1.44+q()*1.37,1.26+q()*.53,-1)}for(let j=0;j<7;j++){let Q=j*2.4;re(R+dr(Q)*ge,oe+.23,ae+fr(Q)*ge,dr(Q),1.5+q(),fr(Q)-1,ge*(.89+.53*q()),1.9,.84+.27*q(),.19*j)}re(R,C,ae,0,1,-K*.28,7*ge,.42,3);for(let j=0;j<17;j++){let Q=u[m++%u.length],F=q()*zu*2,ve=4+q()*13;Q.x=R+dr(F)*ge,Q.y=C,Q.z=ae+fr(F)*ge,Q.vx=dr(F)*ve,Q.vy=3+q()*13,Q.vz=fr(F)*ve-K*.55,Q.spin=5+q()*19,Q.width=ge*(.08+q()*.25),Q.length=ge*(.17+q()*.67),Q.tint=j%3?3419689:$,Q.life=2+q()*1.7,Q.age=0}}else{for(let oe=0;oe<(pe?4:2);oe++)re(R,C,ae,(q()-.5)*6,1+q()*2,(q()-.5)*6-K*.28,ge*(1.9+q()),.38+q()*.34,se?-.1:.51);se||re(R,C,ae,0,0,-K*.54,pe?1.6:.77,.104,3)}for(let oe=0;oe<(fe?176:pe?40:se?0:10);oe++){let he=q()*2*zu,j=(fe?9:3)+q()*(fe?29:13),Q=T++%n.capacity;n.start.setXYZW(Q,R,C,ae,p);let F=fe&&oe%4===0;n.velocity.setXYZW(Q,dr(he)*j*(F?.31:1),(q()-.13)*(F?10:fe?24:10),(fr(he)*j-K*.44)*(F?.31:1),F?1.5+q()*1.4:(fe?.37:.14)+q()*(fe?.93:.27)),E=!0,A=Xc(A,p+(fe?2.91:.42))}}function P(R,C){p+=R,n.clock.value=p;let D=C.position;d.length=0;for(let L of h){let J=p-L.t;if(!L.life||J<0||J>=L.life)continue;let $=(1-mp(-3.6*J))*.278;L.px=L.x+L.dx*$+J*J*(L.heat===4?.047:.42),L.pz=L.z+L.dz*$,L.py=L.y+L.dy*(L.heat<0?$:J*.71+.29*$),L.distance=(D.x-L.px)**2+(D.y-L.py)**2+(D.z-L.pz)**2,d.push(L)}d.sort((L,J)=>J.distance-L.distance);let B=0;for(let L of d){let J=p-L.t,$=J/L.life,ae=L.heat===3,ce=L.r*(ae?.82+$:.21+.66*(1-mp(-12*J))+.54*$),fe=ae?(1-$)**2:L.heat===4?.86*(1-$**6):.96*(1-$*$)*(L.heat<0?.79:1),se=L.heat>=3||L.heat<0?L.heat:L.heat*(1-Hr(1,J*.97))**1.39;t.position.setXYZW(B,L.px,L.py,L.pz,ce),t.data.setXYZW(B++,se,J,L.seed,fe)}r.geometry.instanceCount=B,r.visible=B>0,B&&(t.position.needsUpdate=t.data.needsUpdate=!0),E&&(s.geometry.instanceCount=Hr(n.capacity,T),n.velocity.needsUpdate=n.start.needsUpdate=!0,E=!1),s.visible=p<A,B=0;for(let L of u){if(!L.life||L.age>=L.life)continue;L.age+=R,L.x+=L.vx*R,L.z+=L.vz*R,L.y+=R*(L.vy-7*R),L.vy-=14*R;let J=_e(L.x,-L.z)+.037;R>0&&L.y<J&&(L.y=J,L.vy*=-.21,L.vx*=.63,L.vz*=.63,L.spin*=.8);let $=L.spin*L.age,ae=Hr(1,(L.life-L.age)*3);g.position.set(L.x,L.y,L.z),g.rotation.set($,$*.71,$*.45),g.scale.set(L.width*ae,.026*ae,L.length*ae),g.updateMatrix(),o.setMatrixAt(B,g.matrix),o.setColorAt(B++,v.setHex(L.tint))}o.count=B,o.visible=B>0,B&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0),B=0;for(let L of f){let J=p-L.t;if(!L.life||J>=L.life)continue;let $=L.size;x.set($,0,0,L.x,$*L.dx,1,$*L.dz,L.y,0,0,$,L.z,0,0,0,1),a.setMatrixAt(B,x),a.setColorAt(B++,v.setRGB(mp(-J*3.4),Hr(1,L.life-J),0))}a.count=B,a.visible=B>0,B&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:w,burst:S,update:P}}var Nn=X,Yc=1/120,wa=2567477,Pi=1053206,Ea=1841945,Vu=12039341,ro=5264481,pr=16737552,gp=16772038,k3=332580,Mg=[];function yp(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new Xe(e),a=new Float32Array(s.attributes.position.count*3);for(let c=0;c<a.length;c+=3)o.toArray(a,c);s.setAttribute("color",new rt(a,3)),Mg.push(s)}function Jt(i,e,t,n,r,s,o){yp(new gn(1,12,8).scale(r,s,o),i,e,t,n)}function mr(i,e,t,n,r,s,o,a=0){yp(new Un(r,s,o).rotateZ(a),i,e,t,n)}function cn(i,e,t,n,r,s=1,o=1){yp(new ls(t,n,r,12).scale(s,1,o),i,0,e,0)}function Aa(){return ba(Mg.splice(0))}function F3(){cn(wa,.05,.221,.162,.48,1,.755),Jt(wa,0,.211,0,.223,.139,.158),Jt(Pi,0,-.185,0,.192,.146,.139),cn(Ea,-.11,.187,.194,.088,1,.78),cn(ro,.276,.186,.219,.083,1,.75),cn(Pi,.343,.116,.154,.105,1,.94),mr(Ea,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)mr(ro,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])Jt(pr,.202*o,.256,.006,.114,.101,.127),Jt(Pi,.208*o,.231,.012,.114,.085,.128),mr(pr,o*.105,.1,-.147,.056,.41,.031,-o*.257),mr(pr,o*.102,.117,.151,.053,.396,.036,-o*.275),mr(Vu,o*.106,.067,-.17,.072,.055,.014),mr(Vu,o*.145,.26,.168,.044,.038,.011),mr(Pi,o*.169,-.131,0,.065,.12,.158);mr(Vu,0,-.107,-.145,.083,.075,.025);let i=Aa();Jt(gp,0,.005,0,.156,.173,.17),Jt(Pi,0,-.112,0,.131,.056,.148),Jt(pr,0,-.081,-.046,.156,.07,.167),Jt(k3,0,.012,-.066,.164,.088,.147),Jt(4093333,0,.048,-.109,.138,.018,.101),Jt(Pi,0,.064,-.056,.171,.028,.163),mr(Pi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])Jt(Pi,o*.151,.008,-.035,.025,.044,.041),Jt(Vu,o*.164,.008,-.035,.018,.025,.023),Jt(pr,o*.069,.011,.071,.043,.16,.094);let e=Aa();cn(wa,0,.093,.074,.304),cn(pr,.082,.099,.096,.095),cn(gp,.02,.089,.087,.021),Jt(Ea,0,-.15,0,.087,.086,.085);let t=Aa();cn(wa,0,.081,.058,.294),cn(ro,.038,.086,.076,.149),cn(pr,-.063,.076,.073,.038),cn(Pi,-.105,.069,.071,.05),Jt(Pi,0,-.196,0,.071,.096,.067),Jt(pr,0,-.178,.036,.063,.066,.036),Jt(Pi,0,-.197,-.053,.05,.049,.039);let n=Aa();cn(wa,0,.119,.092,.43,1,1.055),cn(ro,.038,.12,.109,.143),cn(pr,-.063,.108,.105,.031),Jt(Ea,0,-.206,0,.1,.108,.106),Jt(ro,0,-.203,-.067,.096,.107,.065);let r=Aa();cn(wa,0,.093,.065,.42),cn(Ea,-.061,.096,.071,.302),cn(gp,.081,.101,.099,.029),cn(pr,.042,.099,.098,.035);for(let o of[-.02,-.092])cn(ro,o,.092,.088,.023);Jt(Ea,0,-.215,-.053,.087,.082,.155),mr(Pi,0,-.265,-.053,.157,.046,.284),Jt(ro,0,-.211,-.152,.082,.054,.069);let s=Aa();return[i,e,t,n,r,s,t,n,r,s]}var Xr=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],Tg=[];function gi(i,e,t,n=t){Tg.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)gi(i,e,new Nn(...Xr[i]).distanceTo(new Nn(...Xr[e])));for(let i=0;i<2;i++){gi(i,4,.312,.325),gi(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,c)=>{let l=new Nn(s,o,a).setLength(c).add(new Nn(...Xr[r]));gi(r,Xr.length,c),Xr.push(l.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),gi(i,t+1,.235,.586),gi(i+2,t+3,.33,.849),gi(1-i,t,.398,.751),gi(i,t+2,.537,.918),gi(3-i,t+2,.36,.687),gi(4,t+1,.219,2),gi(4,t,.218,2)}gi(7,11,.211,1.19);gi(8,12,.196,1.91);var N3=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Gu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],En=new Nn,Ca=new Nn,Ra=new Nn;function O3(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];En.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(En),r.y-=18.8*Yc*Yc}for(let n=0;n<6;n++){for(let[r,s,o,a]of Tg){let c=e[r],l=e[s],h=En.subVectors(c,l).length();if(h<1e-8||h>=o&&h<=a)continue;let u=(Me(h,o,a)/h-1)/(Gu[r]+Gu[s]);c.addScaledVector(En,u*Gu[r]),l.addScaledVector(En,-u*Gu[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,c=_e(o,a),l=c+N3[r]-s.y;if(l<=0)continue;Ra.set(c-_e(o+.08,a),.08,c-_e(o,a-.08)).normalize(),En.subVectors(s,t[r]);let h=Math.min(0,En.dot(Ra));s.addScaledVector(Ra,Math.min(l,.24)*Ra.y),En.addScaledVector(Ra,-h).multiplyScalar(Math.max(0,.986+h*6.1)),t[r].copy(s).sub(En).addScaledVector(Ra,h*.24)}}}var qc=new Nn,Wr=new Nn,Hu=new Nn,xp=new Nn,vp=new Nn,bg=new ft;function Sg(i){let{p:e,group:t}=i,n=t.children;xp.lerpVectors(e[0],e[1],.5),vp.lerpVectors(e[2],e[3],.5),qc.subVectors(e[1],e[0]).normalize(),Wr.subVectors(xp,vp).normalize(),Hu.crossVectors(qc,Wr).normalize(),qc.crossVectors(Wr,Hu).normalize(),n[0].position.lerpVectors(xp,vp,.542),n[0].quaternion.setFromRotationMatrix(bg.makeBasis(qc,Wr,Hu)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){Wr.subVectors(e[o],e[a]).normalize(),Ca.crossVectors(Wr,Hu),Ca.lengthSq()<.01&&Ca.crossVectors(Wr,qc),Ca.normalize(),En.crossVectors(Ca,Wr),n[s].quaternion.setFromRotationMatrix(bg.makeBasis(Ca,Wr,En)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function wg(i){let e,t=[];function n(){e??=F3();let a=new Zt;a.name="Rally driver";let c=new Mt({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let l of e){let h=new ot(l,c);h.castShadow=h.receiveShadow=!0,a.add(h)}return i.add(a),{group:a,material:c,p:Xr.map(()=>new Nn),old:Xr.map(()=>new Nn)}}function r(){for(let a of t)a.group.visible=!1}function s(a,c,l,h,u,f,d){let g=t.find(b=>!b.group.visible);g||(t.length<10?(g=n(),t.push(g)):g=t.reduce((b,T)=>b.age>T.age?b:T)),g.age=g.acc=0,g.group.visible=!0,g.material.opacity=1,g.material.color.setHex(d??16777215).lerp(new Xe(16777215),.81);let v=f&1?1:-1,x=new Nn((f&4?-1:1)*(5.8+f%11*.127),v*2.9,-v*4.71),p=new Nn(v*9.4+Me(u,-12,12)*.23,12.45,-Math.max(4,h*.637));for(let b=0;b<Xr.length;b++){let T=g.p[b].fromArray(Xr[b]);En.crossVectors(x,T).add(p),(b===6||b===10)&&(En.y+=3,En.x+=(b===6?-1:1)*1.48),(b===8||b===12)&&(En.y-=1.33,En.z+=b===8?-2:2),T.x+=a+v*.426,T.y+=c+1.65,T.z-=l,g.old[b].copy(T).addScaledVector(En,-Yc)}Sg(g)}function o(a){if(!(a<=0)){for(let c of t)if(c.group.visible){if(c.age+=a,c.age>4.3){c.group.visible=!1;continue}for(c.material.opacity=Me((4.3-c.age)*2,0,1),c.acc+=Math.min(a,.25);c.acc>=Yc;)O3(c),c.acc-=Yc;Sg(c)}}}return{launch:s,update:o,reset:r}}function Eg(i){let e=_g(i),t=wg(i),n=yg(i),r=new Ec(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,c=0,l=new dn,h=new X;function u(){o=[],a=0,c=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function f(p,b,T,m,y){let _=y/(1+.05*m);_>r.intensity&&(r.position.set(p,b,-T),r.intensity=_),c=Math.max(c,Math.min(1,_/310)/(1+m*.06))}function d(p,b,T,m){for(s=p,r.intensity*=Math.exp(-m*6),c*=Math.exp(-m*6.5);a<p.spent.length;a++){let y=vt[p.spent[a]],_=Math.hypot(y.x-b.x,y.s-b.s);if(_>112)continue;let E=_e(y.x,y.s)+.74;e.burst(y.x,E,y.s,0,"drum",y.id+207,14498067),f(y.x,E+1.1,y.s,_,224)}for(let y of p.list){let _=o[y.i]??={round:0,wreck:0,hit:0},E=T[y.i],A=Math.hypot(y.x-b.x,y.s-b.s),w=Bi[p.series||0][y.model].color;if(y.det&&(_.det||0)<y.det&&Math.hypot(y.tx-b.x,y.ts-b.s)<115&&(e.burst(y.tx,y.ty,y.ts,0,"wreck",y.i*3041+y.det,15307558),f(y.tx,y.ty+1.56,y.ts,Math.hypot(y.tx-b.x,y.ts-b.s),346)),_.det=y.det,y.fogT>=0&&y.fogT!==_.fog&&A<110&&p.t-y.fogT<4&&e.burst(y.fx,_e(y.fx,y.fs)+.75,y.fs,0,"smoke",y.i*471+y.use,3421751),_.fog=y.fogT,_.round<y.round&&A<100){let S=y.target>=0?p.list[y.target]:null;if(S){let P=S.x+Math.sin(y.round*14)*.56,R=S.s-1.82;e.burst(P,S.y+1.07+.23*Math.sin(y.round*2),R,S.v,"hit",y.round,w)}else if(y.target===-1){let P=y.x+y.dx,R=y.s+y.beam,C=_e(P,R);y.y+1.91+y.dy<C+.25&&e.burst(P,C+.08,R,0,"sand",y.round,w)}A<18&&f(y.x+(y.round%2?1:-1)*.86,y.y+1.73,y.s+2.3,A,7)}if(_.wreck<y.wreck&&A<160&&(y.reboot||y.out)){let S=113*y.i+244*y.wreck+Math.round(y.s*3);E.update(y,0);let P=S&1?1:-1;_.toss={x:y.x,y:y.y,s:y.s,age:0,v:y.launchV*Math.cos(y.yaw),vx:y.launchX,sign:P,base:E.group.quaternion.clone()},e.burst(y.x,y.y+1,y.s,y.launchV,"wreck",S,w),t.launch(y.x,y.y,y.s,y.launchV,y.launchX,S,w),f(y.x,y.y+1.85,y.s,A,462)}else y.hit>_.hit+.22&&A<80&&!y.out&&!y.reboot&&y.event!==3&&e.burst(y.x,y.y+.7,y.s+1.17,y.v,"crash",y.i+Math.floor(p.t*16),w);_.hit=y.hit,_.wreck=y.wreck,_.round=y.round,!y.out&&!y.reboot&&(_.toss=null)}}function g(p,b,T){let m=o[p.i].toss;if(!m||m.age>=3.5)return!1;let y=m.age=Math.min(3.5,m.age+T),_=(1-Math.exp(-y*1.78))*.39,E=m.x+_*(m.vx-9*m.sign),A=m.s+_*m.v,w=_e(E,A),S=y<1.16?7.6*y*(1.16-y):y<1.66?5.7*(y-1.16)*(1.66-y):0,P=Math.PI*Math.min(1,y/.99)+.32*Math.sin((y-.99)*12)*Math.exp(-3*Math.abs(y-.99)),R=w+Math.max(0,m.y-w)*(1-Me(y*2,0,1))+S+.92+.27*Math.abs(Math.sin(P));return l.setFromEuler(b.group.rotation.set(-.46*Math.sin(Math.min(y/1.45,1)*Math.PI),-m.sign*_*2,m.sign*P,"YXZ")),b.group.quaternion.copy(m.base).multiply(l),h.set(0,.92,0).applyQuaternion(b.group.quaternion),b.group.position.set(E,R,-A).sub(h),b.group.visible=b.shade.visible=!0,b.shade.position.set(E,w+.06,-A),b.shade.material.opacity=.63/(1+S),y>=1.16&&!m.contact&&(m.contact=!0,e.burst(E,w+.42,A,0,"crash",p.i,7957847)),m.cx=E,m.cy=R,m.cs=A,!0}function v(p,b,T){let m=o[p.i]?.toss;if(!m)return!1;let y=m.age,_=Me(y*1.6,0,1),E=m.cx+m.sign*(6.5+_*8.5),A=m.cs-12.8+_*17+Math.min(y,1.9)*2.6;return b.position.set(E,Math.max(_e(E,A)+1.4,m.cy+3.4),-A),T.set(m.cx+m.sign*Math.min(y*5,3.5),m.cy+.94,-m.cs-1.4),!0}function x(p,b){n.update(s,p,b),e.update(p,b),t.update(p)}return{reset:u,step:d,tumble:g,follow:v,update:x,get shake(){return c}}}function B3(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new hs(e.map(s=>new Oe(...s)),32),n=new bt({uniforms:i,vertexShader:`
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
   }`}),r=new Mn(t,n,48);return r.castShadow=!0,r}function z3(i){let e=new Ai().copy(new Gt(1,1)),t=1392;e.setAttribute("source",new pn(new Float32Array(t*4),4)),e.setAttribute("kind",new pn(new Float32Array(t),1));let n=new bt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new ot(e,n);return r.renderOrder=3,r}function V3(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,c,l){a*=l/t,c*=l/t;let h=a|0,u=c|0,f=h+1&l-1,d=u+1&l-1,g=a-h,v=c-u;return g*=g*(3-2*g),v*=v*(3-2*v),(n[u*t+h]*(1-g)+n[u*t+f]*g)*(1-v)+(n[d*t+h]*(1-g)+n[d*t+f]*g)*v}for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=(a*t+c)*4;r[l]=255*(.51*s(c,a,8)+.26*s(c,a,16)+.14*s(c,a,32)+.06*s(c,a,64)+.03*s(c,a,128)),r[l+1]=255*s(c,a,64),r[l+2]=255*e(),r[l+3]=255*(.7*s(c,a,16)+.3*s(c,a,32))}let o=new fi(r,t,t);return o.wrapS=o.wrapT=qn,o.generateMipmaps=!0,o.magFilter=jt,o.minFilter=wn,o.needsUpdate=!0,o}function G3(i){let e=new bt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new Mn(new Gt(4,4).rotateX(-Math.PI/2),e,48)}function Ag(i){let e={clock:{value:0},noiseMap:{value:V3()}},t=B3(e),n=z3(e),r=G3(e);for(let c of[t,n,r])c.frustumCulled=!1,i.add(c);let s=[];function o(c,l,h){for(let u=0;u<h;u++){let f=c+(u===2?-.82:u===1?.91:0),d=ht(f)+l*(kt(f)+.5+(u===1?.37:u===2?.72:0)),g=_e(d,f),v=3.85*Math.sin(d*17.3+f*.8),x=new ft().makeRotationY(v).setPosition(d,g,-f),p=_e(d+.5,f)-_e(d-.5,f),b=_e(d,f-.5)-_e(d,f+.5),T=new ft().set(1,0,0,d,p,1,b,g+.055,0,0,1,-f,0,0,0,1);s.push({x:d,y:g,s:f,seed:v,drum:x,spill:T})}}for(let c of[6,28,43,57.5,102,125,173])o(c,-1,c===6||c===102?3:2);for(let c of[14.25,32,42,80,124,185])o(c,1,c===14.25?3:2);for(let c=298;c<Vt;c+=Math.round(145+55*Math.sin(c*8)))Math.abs(c-Math.round(c/1e3)*1e3)>25&&o(c,c%2?1:-1,c%3===1?3:2);for(let c=1e3;c<=Vt;c+=1e3)for(let l of[-1,1])o(c-4,l,2);s.sort((c,l)=>c.s-l.s);let a=-1/0;return(c,l,h)=>{if(h>0&&(e.clock.value+=h),Math.abs(l.s-a)<8)return;a=l.s;let u=0,f=0,{source:d,kind:g}=n.geometry.attributes;for(let v of s){let{x,y:p,s:b,seed:T,drum:m,spill:y}=v;if(!(b<l.s-46)){if(b>l.s+168)break;t.setMatrixAt(u,m),r.setMatrixAt(u,y),u++;for(let _=-12;_<=16;_++)d.setXYZW(f,x,p+.99,-b,T),g.setX(f++,_)}}t.count=r.count=u,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=f,d.needsUpdate=g.needsUpdate=!0}}var{sin:Yr,cos:xs,PI:Di,abs:H3,max:Bw,min:Cg}=Math,Ii={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},W3={4:Ii.nitro,5:Ii.repair,6:Ii.shield,7:Ii.fury,11:Ii.bomb,12:Ii.emp,13:Ii.smoke},On=1712163,X3=2301983,q3=3222569,qr=9407875,so=4999235,$c=8799273,Wu=16759316;function Xu(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new mn(n);return r.colorSpace=Dt,r.anisotropy=4,r}function Y3(){let i=Xu((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,Di*2),e.fill())}});return i.wrapS=i.wrapT=qn,new Mt({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function $3(i,e){let t=Wt(),{box:n,bar:r,put:s}=t;function o(u,f,d,g){n(On,u,f,d,g,.22,.046);for(let v=0;v<5;v++)n(Wu,u+g*(v-2)*.188,f,d+.027,g*.091,.236,.013,0,0,-.48)}function a(u,f,d,g,v,x,p=0,b=0){s(new St(g,v,6,24),x,u,f,d,p,b)}if(i==="tires"){for(let u=0;u<3;u++){let f=u===2?.07:u===0?-.52:.53,d=u===2?.83:.23,g=u===2?.04:-.11,v=u===2?.57:Di*.5;a(f,d,g,.374,.156,X3,v);for(let x=0;x<20;x++){let p=2*Di*x/20,b=xs(p)*.52,T=Yr(p)*.52,m=new dn().setFromEuler(new Ln(v,0,p));s(new Un(.057,.111,.225),q3,f+b,d+T*xs(v),g+T*Yr(v),m)}a(f,d-.102*Yr(v),g+.102*xs(v),.295,.019,so,v)}o(0,.29,.473,1.86);for(let u of[-1,1])n($c,.76*u,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let u=0;u<2;u++){let f=u===0?-.48:.46,d=u===0?-.17:.09,g=u===0?1.23:1.07;r(u===0?12334876:13976593,.419,[f,0,d],[f,g,d],24);for(let v of[.04,g*.31,g*.68,g-.02])a(f,v,d,.42,.023,so,Di*.5);r(16768925,.422,[f,g*.38,d],[f,g*.61,d],24),r(On,.083,[f+.21,g,d],[f+.21,g+.036,d],10),n(On,f,.49*g,d+.428,.212,.212,.02,0,0,Di*.25),n(Wu,f,.49*g,d+.442,.162,.162,.015,0,0,Di*.25),n(On,f,.51*g,d+.455,.042,.11,.012),n(On,f,.423*g,d+.455,.04,.034,.012);for(let v=0;v<12;v++)n(v%2?$c:so,f+.36*Yr(v*.21),g*.21+.024*v,d+.415*xs(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n($c,0,.46,0,1.48,.71,1.02,.04,0,.03),n(On,0,.19,.04,1.78,.23,1.13),n(so,0,.77,0,1.61,.18,1.12);for(let u of[-1,1]){n(On,.52*u,.92,0,.56,.29,1.11,0,0,-.34*u);for(let f=0;f<4;f++){let d=f*.25-.39;r(qr,.074,[.57*u,1.03,d],[.96*u,.69,d],8),r(so,.077,[.96*u,.69,d],[.92*u,.41,d],8),r(On,.053,[.34*u,.78,d],[.34*u,1.18,d],8),r($c,.109,[.34*u,1.18,d],[.34*u,1.21,d],8)}for(let f=0;f<6;f++)n(f%2?qr:On,.52*u,.75+f*.045,.578,.49,.027,.14,0,0,-.34*u)}for(let[u,f,d]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,d,[u,f,.51],[u,f,.646],16),a(u,f,.655,d-.021,.018,qr),r(qr,d*.32,[u,f,.66],[u,f,.705],8);r($c,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(so,0,2,0,.08,4.28,.083),n(On,0,.27,0,.18,.61,.18),n(Wu,0,.55,0,.19,.102,.19),n(qr,0,4.17,0,1.23,.045,.075);else{let u=Ii[i],f=i==="smoke"||i==="emp"||i==="bomb";if(n(On,0,.54,0,1.48,.94,1.11),f){n(3490643,0,.574,0,1.46,.612,1.192);for(let d of[-1,1]){r(qr,.027,[.352*d,1.09,0],[.352*d,1.24,0]);for(let g=0;g<3;g++)n(u,.66*d,.429+g*.093,.627,.134,.05,.025,0,0,d*.25);for(let g of[.253,.848])n(u,0,g,.614*d,1.068,.039,.026)}r(On,.04,[-.37,1.237,0],[.37,1.237,0])}n(u,0,.58,0,1.55,.71,1.165),n(so,0,1.06,0,1.55,.124,1.14);for(let d of[-1,1]){n(On,0,.55,.586*d,.94,.538,.042),n(On,.767*d,.548,0,.09,.56,.68);for(let g of[-1,1])n(On,.65*d,.556,.5*g,.242,1.11,.24),n(qr,.65*d,.873,.607*g,.146,.21,.054),r(qr,.039,[d*.637,.238,.6*g],[d*.637,.238,.646*g],6);for(let g=-2;g<=2;g++)n(qr,.627*d,1.15,g*.17,.165,.068,.112);n(On,0,.545+.484*d,0,1.625,.128,1.235)}}let c=t.finish(e).geometry,l=c.attributes.position,h=new Float32Array(l.count*2);for(let u=0;u<l.count;u++)h[2*u]=l.getX(u)+l.getZ(u)*.43,h[2*u+1]=l.getY(u)+l.getZ(u)*.69;return c.setAttribute("uv",new rt(h,2)),c}function Z3(i){let e="#"+(Ii[i]??Wu).toString(16).padStart(6,"0");return Xu(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,c],l)=>l?t.lineTo(a,c):t.moveTo(a,c)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*Di),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,c,l)=>{t.fillStyle=l,t.beginPath(),t.arc(o,a,c,0,2*Di),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?Di:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*Di),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function J3(i,e,t,n=!1){let r=new Mn(e,t,64);return r.instanceMatrix.setUsage(Ht),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function K3(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new st;o.setAttribute("position",new rt(t,3)),o.setAttribute("color",new rt(n,3));let a=new yc(o,new ta({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ii}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let c;return(l,h,u)=>{l!==c&&(c=l,r.length=0,s.clear());for(let d of l.list){let g=s.get(d.i)||[0,0],v=d.flash||0,x=d.hit||0;if(!l.test&&H3(d.s-h.s)<70&&(v>g[0]+.15||x>g[1]+.08)){let p=v>g[0]&&W3[d.event]||16747044;for(let b=0;b<42&&r.length<210;b++){let T=b%2?1:-1,m=Math.random;r.push({x:d.x+T*.92,y:d.y+.47+m()*.8,z:-d.s-.53,dx:T*(1+m()*10)+d.vx,dy:1+m()*9,dz:-d.v*(.32+m()*.81)+m()*6,life:.2+m()*.4,c:new Xe(b%4?p:16776416)})}}s.set(d.i,[v,x])}let f=0;for(let d=0;d<r.length;d++){let g=r[d];if(g.life-=u,g.dy-=u*20,g.life<=0)continue;r[f]=g;let v=.006+.009*Cg(1,g.life*5);g.x+=g.dx*u,g.y+=g.dy*u,g.z+=g.dz*u;let x=Cg(1,g.life*5);t.set([g.x,g.y,g.z,g.x-g.dx*v,g.y-g.dy*v,g.z-g.dz*v],f*6),n.set([g.c.r*x*3,g.c.g*x*3,g.c.b*x*3,g.c.r*x*.1,g.c.g*x*.1,g.c.b*x*.1],f*6),f++}r.length=f,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function Rg(i){let e={},t={},n=[],r=Y3(),s=new Gt(1,1),o=(p,b,T=!1)=>{let m=J3(i,p,b,T);return n.push(m),m};for(let p of["tires","barrel","wreck","jump",...Object.keys(Ii)])e[p]=o($3(p,r),r,!0);for(let p of["jump","danger",...Object.keys(Ii)])t[p]=o(s,new Qt({map:Z3(p),alphaTest:.37,side:Ct}));let a=Xu((p,b)=>{let T=p.createLinearGradient(0,0,b,0);for(let[y,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])T.addColorStop(y,"rgba(255,255,255,"+_+")");p.fillStyle=T,p.fillRect(0,0,b,b),p.globalCompositeOperation="destination-in";let m=p.createLinearGradient(0,0,0,b);m.addColorStop(0,"#fff0"),m.addColorStop(1,"#ffff"),p.fillStyle=m,p.fillRect(0,0,b,b)}),c=Xu((p,b)=>{let T=p.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);T.addColorStop(0,"#fff"),T.addColorStop(.39,"#ffffff6b"),T.addColorStop(.65,"#ffffff21"),T.addColorStop(1,"#ffffff00"),p.fillStyle=T,p.fillRect(0,0,b,b)});function l(p,b){return o(s,new Qt({map:p,transparent:!0,opacity:b,blending:ii,depthWrite:!1}))}let h=l(c,.85),u=l(a,.91),f=o(s,new Qt({map:c,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d=new At,g=new Xe,v=K3(i);function x(p,b,T,m,y,_=1,E=1,A=0,w=0,S){d.position.set(b,T,m),d.rotation.set(A,y,w,"YXZ"),d.scale.set(_,E,1),d.updateMatrix(),S!==void 0&&p.setColorAt(p.count,g.setHex(S)),p.setMatrixAt(p.count++,d.matrix)}return(p,b,T)=>{for(let m of n)m.count=0;if(v(p,b,T),!p.test){for(let m=b.cursor||0;m<vt.length;m++){let{x:y,s:_,kind:E}=vt[m],A=_-b.s;if(A>196)break;if(A<0||E==="barrel"&&p.spent.includes(m))continue;let w=_e(y,_),S=-Math.atan(ti(_)),P=Ii[E],R=-_,C=xs(S),D=Yr(S),B=Math.atan(_e(y-D*.5,_+C*.5)-_e(y+D*.5,_-C*.5)),L=Math.atan(_e(y+C*.5,_+D*.5)-_e(y-C*.5,_-D*.5));x(e[E],y,w,R,S,1,1,B,L),x(f,y,w+.048,R,S,3.65,2.72,-Di*.5+B,L);let J=Math.atan2(b.x-y,A+9),$=Me((A-30)/95,0,1),ae=Me(A/9,.035,1);if(P){let ce=1+.09*Yr(p.t*6.3+m),fe=2.61+$*1.16,se=(1.44+$*1.5)*ae;x(u,y,w+1.05+3.6*ae,R,J,1.62*ce*ae,7.2*ae,0,0,P),x(h,y,w+fe,R,J,se*2.9*ce,se*2.9*ce,0,0,P),x(t[E],y+.15*Yr(J),w+fe,R+.15*xs(J),J,se,se),x(h,y,w+.075,R,S,4.5,4,-Di*.5+B,L,P),x(t[E],y+.654*Yr(S),w+.547,R+.654*xs(S),S,.522,.522)}else{let ce=(.92+1.32*$)*ae;x(t.danger,y,w+1.98+$*.78,R,J,ce,ce)}}for(let[m,,y]of ei){let _=m-y*.57;if(!(_<b.s-12||_>b.s+212))for(let E of[-1,1]){let A=ht(_)+E*(kt(_)+.38),w=_e(A,_),S=-Math.atan(ti(_-27))-.18*E;x(e.jump,A,w,-_,S),x(t.jump,A+.068*Yr(S),w+2.82,-_+.068*xs(S),S,1.32,2.64)}}}for(let m of n)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0))}}var{min:j3,max:Da,abs:xi,sin:$t,cos:ji,PI:Yu}=Math,Li=i=>(i=Me(i,0,1),i*i*(3-2*i)),Pa=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function Q3(){let e=Pa(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,c){o*=c/512,a*=c/512;let l=o|0,h=a|0,u=Li(o-l),f=Li(a-h),d=c-1,g=l&d,v=l+1&d,x=(h&d)*32,p=(h+1&d)*32;return(n[x+g]*(1-u)+n[x+v]*u)*(1-f)+(n[p+g]*(1-u)+n[p+v]*u)*f}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let c=(o*512+a)*4,l=r(a,o,4),h=r(a,o,16),u=r(a,o,32),f=(o*22+a*4)*Yu*2/512+l*14+h*1.3+u*.62,d=(o*19+a*7)*Yu*2/512+l*11+h*2.2,g=f+.31*ji(f)+.33*$t(d-f);t[c]=e()*255,t[c+1]=Me(125+$t(g)*83+ji(2*g+.7)*25+$t(d)*27,0,255),t[c+2]=(l*.57+h*.31+u*.12)*255,t[c+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,c=e()*512|0,l=.7+3.4*e()**6;for(let h=-4;h<=4;h++)for(let u=-4;u<=4;u++)u*u+h*h*1.8<l*l&&(t[4*((c+h&511)*512+(a+u&511))+3]=u+h>.35*l?234:45+90*e())}let s=new fi(t,512,512,Yn);return s.wrapT=s.wrapS=qn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=jt,s.minFilter=wn,s.needsUpdate=!0,s}var eS=[.963,.963,1.036,.906,.897];function tS(i){let e=1.42*$t(.039*i)+.47*$t(.102*i);return[-2.65+e+.84*$t(.061*i),2.65+e-.76*$t(.084*i),-6.02+1.82*$t(.026*i+.9)+.63*$t(.124*i+.21),6.13+1.78*$t(.043*i+2.45)+.74*ji(.112*i),3.6*$t(.031*i+.17)+.56*ji(.106*i)]}function nS(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,c,l,h)=>Me(128+(t[a+l]-t[c+l])*h,0,255);for(let a=0;a<e;a++)for(let c=0;c<e;c++){let l=4*(a*e+c),h=4*(a*e+(c-1&r)),u=4*(a*e+(c+1&r)),f=4*((a-1&r)*e+c),d=4*((a+1&r)*e+c);n[l]=s(u,h,1,1.43),n[l+1]=s(d,f,1,1.43),n[l+2]=s(u,h,3,.72),n[l+3]=s(d,f,3,.72)}let o=new fi(n,e,e,Yn);return o.wrapS=o.wrapT=qn,o.anisotropy=4,o.minFilter=wn,o.magFilter=jt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function iS(i){let e=new Mt({roughness:.97,vertexColors:!0}),t={value:0},n=nS(i),r=new qs().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=rr,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function Pg(){let i=[],e=[],t=[],n=new Map;function r(l,h,u,f,d=1){let g=i.length/3,v=n.get(f);return v||(v=new Xe(f),n.set(f,v)),i.push(l,h,u),e.push(v.r*d,v.g*d,v.b*d),g}function s(l,h,u,f){t.push(l,h,u,l,u,f)}function o(l,h,u,f,d,g=1,v=1){s(r(...l,d,g),r(...h,d,g),r(...u,d,v),r(...f,d,v))}function a(l,h,u,f,d,g,v){let x=l-f/2,p=l+f/2,b=u-g/2,T=u+g/2,m=h+d;o([x,h,T],[p,h,T],[p,m,T],[x,m,T],v,.77),o([p,h,T],[p,h,b],[p,m,b],[p,m,T],v,.77),o([p,h,b],[x,h,b],[x,m,b],[p,m,b],v,.77),o([x,h,b],[x,h,T],[x,m,T],[x,m,b],v,.77),o([x,m,T],[p,m,T],[p,m,b],[x,m,b],v)}function c(l){let h=new st;h.setAttribute("position",new et(i,3)),h.setAttribute("color",new et(e,3)),h.setIndex(t),h.computeVertexNormals();let u=new ot(h,l);return u.castShadow=u.receiveShadow=!0,u}return{pt:r,quad:s,panel:o,post:a,finish:c,tri:(l,h,u)=>t.push(l,h,u)}}var xr=[0];for(let i=1;i<=40;i++)xr.push(i*.3);for(let i=1;i<=7;i++)xr.push(12+i*6/7);for(let i=1;i<=72;i++)xr.push(18+i*1.75);for(let i=1;i<=31;i++)xr.push(144+i*2.4);for(let i=1;i<=6;i++)xr.push(218.4+i*3.6);for(let i=1;i<=12;i++)xr.push(240+8*2**i);xr.unshift(...xr.slice(1).reverse().map(i=>-i));function*rS(i,e,t){let n=xr.length,r=e/2,s=new st,o=n*(r+1),a=new Float32Array(o*3),c=new Float32Array(o*2),l=new Float32Array(o*4),h=new Float32Array(o),u=new Float32Array(o*3),f=new Uint16Array(r*(n-1)*6),d=0;for(let x=0;x<=r;x++){x%10===0&&(yield);let p=i+x*2,b=ht(p),T=kt(p),m=zi(p),y=tS(p),_=p<500?46:1e3*Math.round(p/1e3),E=xi(p-_)<2.5&&_<=Vt;for(let A=0;A<n;A++){let w=xr[A],S=xi(w),P=b+w,R=_e(P,p);if(S<T){let B=0;for(let L=0;L<5;L++){let J=xi(xi(w-y[L])-eS[L]);B=Da(B,Li(1-J/.48)*(L<2?1:.66))}R-=.019*B*Li(T-S)}let C=x*n+A;for(let B=0;B<4;B++)l[C*4+B]=y[B];h[C]=y[4],a[3*C]=P,a[3*C+1]=R,a[3*C+2]=-p,c[2*C]=w,c[2*C+1]=T;let D=.962+(1-Li((S-156)/84))*(.052*ji(P*.19+p*.1)+.079*$t(R*.32+P*.04));if(S>16&&S<178&&m<.95){let B=0;for(let L of[7,17,29]){let J=P+L*.786,$=p+L*.618,ae=_e(J,$)-R;B=Da(B,Li((ae/L-.411)/.215))}D*=1-.44*B*Li((S-16)/12)*Li((178-S)/60)}if(E){let B=xi(P-ht(_))-kt(_)-1.38;D*=1-.64*Li(1-Math.hypot(B*.57,(p-_)*.48))}if(u[3*C]=(.887-.076*m)*D,u[3*C+1]=(.484+.226*m)*D,u[3*C+2]=(.219+.328*m)*D,x&&A){let B=C-n-1,L=C-n,J=C-1,$=!1;if(S>13&&S<240){let ae=a[B*3+1]+R,ce=a[L*3+1]+a[J*3+1];if(xi(ae-ce)>.01){let fe=2*_e((P+a[B*3])*.5,p-1);$=xi(ae-fe)>xi(ce-fe)}}$?(f[d++]=B,f[d++]=L,f[d++]=J,f[d++]=L,f[d++]=C,f[d++]=J):(f[d++]=B,f[d++]=L,f[d++]=C,f[d++]=B,f[d++]=C,f[d++]=J)}}}yield,s.setAttribute("position",new rt(a,3)),s.setAttribute("uv",new rt(c,2)),s.setAttribute("color",new rt(u,3)),s.setAttribute("grooves",new rt(l,4)),s.setAttribute("skid",new rt(h,1)),s.setIndex(new rt(f,1)),s.computeVertexNormals();for(let x of[0,r]){let p=i+x*2;for(let b=0;b<n;b++){let T=x*n+b,m=a[T*3],y=_e(m-.65,p)-_e(m+.65,p),_=_e(m,p+.65)-_e(m,p-.65),E=1/Math.hypot(y,1.3,_);s.attributes.normal.setXYZ(T,E*y,E*1.3,E*_)}}let g=s.attributes.normal.array;for(let x=0;x<g.length;x+=3){let p=.69*g[x]+.48*g[x+1]-.54*g[x+2],b=Li((.43-p)/.48);u[x]*=1-.42*b,u[x+1]*=1-.43*b,u[x+2]*=1-.21*b}let v=new ot(s,t);return v.receiveShadow=!0,v}function sS(i){let e=new Mc({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function oS(i,e,t,n,r,s){let a=e()*6,c=[],l=.32+.54*e(),h=.83+.68*e(),u=e()*.42;for(let p=0;p<34;p++){let b=a+2*Yu*(p+.34*e())/34,T=e()**4,m=.93+.078*$t(5*b)+.058*ji(7*b)+e()*.1-.17*T,y=.012*$t(b*3)+.03*e()-.08*T-u*Li((.46+$t(b))*.9);c.push([ji(b)*m,$t(b)*m*h,y,.91+.15*e()-.51*T])}let f=.43+.19*e(),d=Pa(t*713+n*831|0),g=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[f-.11,.9,10703669],[f-.05,.8,8404528],[f,.81,11757121],[f+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],v;for(let p=0;p<g.length;p++){let[b,T,m]=g[p],y=[],_=p>=2&&p<=6?d:e;for(let E=0;E<34;E++){let[A,w,S,P]=c[E],R=T*(1+Da(0,b)*(l-.66))*(.96+.08*_())*s,C=r*(b+Da(0,b)**2*S)+.34*(d()-.5);y.push(i.pt(t+A*R,C,n+w*R,m,P*(.84+d()*.32)))}if(p)for(let E=0;E<34;E++){let A=(E+1)%34;i.quad(v[A],v[E],y[E],y[A])}v=y}let x=i.pt(t,r*(.998-u*.2),n,13074515);for(let p=0;p<34;p++)i.tri(v[p],x,v[(p+1)%34])}function Ig(i,e,t,n,r,s,o){let c=e()*6,l=s*(.5+e()*.78),h=i.pt(t,n+l,r,o),u;for(let f=0;f<5;f++){let d=c+f*2*Yu/5,g=s*(.69+e()*.52),v=ji(d)*g,x=$t(d)*g,p=i.pt(t+v,n-.31*s,r+x,o,.39);f||(u=p),i.pt(t+.61*v,n+l*(.56+.43*e()),r+.61*x,o,.97+e()*.23)}for(let f=0;f<5;f++){let d=u+f*2,g=u+(f+1)%5*2;i.quad(g,d,d+1,g+1),i.tri(g+1,d+1,h)}}function aS(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,c=s*(.3+.76*e()),l=s*(.05+.84*e()),h=s*(.035+e()*.07),u=ji(a)*l,f=$t(a)*l,d=o%3?12162891:8943681;i.tri(i.pt(t+u*.16-h,n-.09,r+f*.16,d,.3),i.pt(t+u*.16+h,n-.09,r+f*.16+h,d,.42),i.pt(t+u+.18*c,n+c,r+f,d,1.55))}}var Ki=1384744,Ia=16774104,gr=16733964,qu=6709849;function cS(i,e,t){let n=ht(e)+t*(kt(e)+.3),r=_e(n,e),s=-e,o=(ti(e+16)-ti(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,Ia),i.post(n,r+.79,s,.118,.31,.103,gr),i.post(n,r+.68,s,.111,.11,.105,Ki),xi(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,qu);let a=Math.atan(ti(e-16))+.22*t,c=(l,h,u=0)=>[n+l*ji(a)-u*$t(a),r+h,s+l*$t(a)+u*ji(a)];i.panel(c(-1.25,1.02),c(1.25,1.02),c(1.25,2.4),c(-1.25,2.4),Ia),i.panel(c(-1.19,1.08,.012),c(1.19,1.08,.012),c(1.19,2.34,.012),c(-1.19,2.34,.012),Ki);for(let l of[-.52,.52]){let h=l+t*.49,u=l+t*.06;i.panel(c(h,1.17,.023),c(u,1.17,.023),c(u-t*.57,1.71,.023),c(h-t*.57,1.71,.023),16763941),i.panel(c(h-t*.57,1.71,.023),c(u-t*.57,1.71,.023),c(u,2.25,.023),c(h,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,Ki);let a=(h,u)=>{let f=Me((h-3.52)*1.42,0,1),d=Me((h-1.21)/3,0,1);return[n+t*(u?.85-f*f*.8:.018),r+h,s+.11*$t(4*d+e)*u]},c=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],l=[Ki,Ia,Ki,gr,Ia,gr,gr,gr,gr,gr];for(let h=1;h<c.length;h++){let u=c[h-1],f=c[h];i.panel(a(u,0),a(u,1),a(f,1),a(f,0),l[h-1])}}}function lS(i,e,t){let n=ht(e),r=_e(n,e),s=kt(e)+1.38,o=Da(r,_e(n-s,e),_e(n+s,e))+7.35,a=-e;for(let l of[-1,1]){let h=n+l*s,u=_e(h,e)-.13;i.post(h,u-.94,a,1.04,o-u+2.32,.81,Ki),i.post(h,u-.94,a,1.39,1.19,1.19,Ki),i.post(h,u-.94,a,1.13,1.38,.86,qu),i.post(h,u+.44,a,1.11,.84,.85,gr);for(let f=0;f<3;f++){let d=u+1.54+f*.66;i.panel([h-.51,d,a+.41],[h+.51,d+.41,a+.41],[h+.51,d+.72,a+.41],[h-.51,d+.31,a+.41],Ia)}for(let f of[-1,1])i.post(h+f*.507,u,a+.394,.072,o-u+1.28,.068,10263968);for(let f of[-1,1]){let d=h+l*f*1.39;i.post(d,_e(d,e)-.7,a,.056,o-_e(d,e)+3.4,.056,qu),i.post(d,_e(d,e)-.7,a,.161,.884,.161,Ki),i.panel([d,o+1.41,a],[d+l*1.53,o+1.16,a-.43],[d+l*1.53,o+2.11,a-.43],[d,o+2.7,a],f>0?gr:Ki)}}i.post(n,o,a,2*s+1.05,1.91,1.04,Ki),i.post(n,o-.11,a,2*s+1.05,.12,1.04,gr),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,qu),i.post(n,o-.17,a,2*s+.25,.07,.77,Ki);for(let l of[-1,1])for(let h=0;h<7;h++)for(let u=0;u<5;u++)(h+u)%2===0&&i.post(n+l*(s-h*.36),o+.05+u*.36,a+.546,.36,.36,.04,Ia);if(!t.has(e)){let l=document.createElement("canvas");l.width=1024,l.height=128;let h=l.getContext("2d");h.fillStyle="#152128",h.fillRect(0,0,1024,128),h.fillStyle="#fff1d9",h.textBaseline="middle",h.textAlign="center",h.font="102px Head, sans-serif",h.fillText(e===46?"DUST RIOT   /   START":e===Vt?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let u=new mn(l);u.colorSpace=Dt,u.anisotropy=4,t.set(e,new Qt({map:u}))}let c=new ot(new Gt(j3(13.5,2*s-5.3),1.69),t.get(e));return c.position.set(n,o+.945,a+.556),c}function _p(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,c=7826526,l=12688498,h=Math.floor(n()*(o-2))+1,u=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],f;for(let d=0;d<=o;d++){let g=e+d*s,v=kt(g)+r+.48*$t(d*.87),x=ht(g)+t*v,p=-g,b=_e(x,g),T=d===h||d===o,m=.92-.36*n()-(T?.83:0),y=t*(.21*n()+(T?.57:0)),_=u.map(([E,A])=>[x+y*A-t*(E+.08),b+m+A,p+.18*A]);if(T||(i.post(x,b-.81,p,.143,m+1.23,.171,a),i.post(x,b+m+.306,p,.167,.095,.197,l),i.post(x-t*.134,b+m-.034,p,.142,.068,.072,2696997)),d&&d!==h+1){let E=n()>.5;for(let A=1;A<_.length;A++){let w=A===9||A===4?a:E&&A>5?l:c;i.panel(f[A-1],_[A-1],_[A],f[A],w,.64+.31*n(),.75+.33*n())}}f=_}}function hS(i){let e=new Mt({vertexColors:!0,roughness:.92,side:Ct});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*uS(i,e,t,n,r){let s=Pg(),o=Pa(38708+i),a=!1,c=Pg(),l=Pa(i+9476),h=Pa(8517+i),u=[],f=zi(i),d=i<2e3||i>5900&&i<8100,g=Pa(11689+i*23);i>=0&&i<Vt&&f<.65&&(i===0?(_p(c,19,1,g),_p(c,74,-1,g)):g()<(d?.67:.32)&&_p(c,i+7+g()*67,g()>.5?1:-1,g));for(let v of[-1,1]){for(let x=0;x<e;x+=12){let p=i+x;p>=0&&p<=Vt&&xi(p-46)>4&&xi(p-1e3*Math.round(p/1e3))>3&&cS(c,p,v)}if(yield,f<.5&&o()<(d?.81:.24)){let x=i+o()*e,p=ht(x)+v*(d?164+o()*51:184+o()*65),b=d?41+o()*44:22+o()*26,T=d?2+Math.floor(o()*3):2;for(let m=0;m<T;m++){let y=p+v*o()*25,_=-x+o()*90-45,E=m===0?34+o()*19:14+o()*19;oS(s,o,y,_,b*(1-m*.17)+o()*3,E),a=!0}}for(let x=0;x<48;x++){x%16===0&&(yield);let p=i+l()*e,b=kt(p)+.78+l()**2*19,T=ht(p)+b*v,m=.11+l()**2*(b<kt(p)+4?.29:.76);if(x%3===0&&f<.8){let y=2+l()*3;for(let _=0;_<y;_++){let E=T+l()-.5,A=p+l()-.5;aS(c,l,E,_e(E,A)-.045,-A,.15+l()*.77)}}else if(f<.5||l()>.57){let y=1+l()*2.3;for(let _=0;_<y;_++){let E=T+l()-.5,A=p+l()-.5;Ig(c,l,E,_e(E,A)-m*.21,-A,m,l()>.42?10049332:12748883),m*=.47}}}}if(f<.7)for(let v=0;v<28;v++){v===14&&(yield);let x=i+h()*e,p=(h()>.5?-1:1)*(kt(x)-1.73+h()*5.26),b=.047+h()**2*.102,T=5+h()*12;for(let m=0;m<T;m++){let y=x+(h()-.5)*4.3,_=ht(y)+p+h()+h()-1,E=b*(.21+.81*h()**2);Ig(c,h,_,_e(_,y)-E*.34,-y,E,h()>.41?9133888:11501914)}}for(let v=Math.ceil(i/1e3)*1e3;v<i+e;v+=1e3)v>=0&&v<=Vt&&u.push(lS(c,v===0?46:v,n));if(yield,a){let v=s.finish(r);v.castShadow=v.receiveShadow=!1,u.push(v),yield}return u.push(c.finish(t)),u}function Dg(i){let e=Q3(),t=iS(e),n=sS(e),r=hS(e),s=120,o=new Map,a=new Map,c=new Map;function*l(h){let u=h*s,f=yield*rS(u,s,t),d=yield*uS(u,s,r,a,n);return[f,...d]}return(h,u=ht(h))=>{let f=Math.floor(h/s);for(let[v,x]of o)if(v<f-1||v>f+5){for(let p of x)i.remove(p),p.geometry.dispose();o.delete(v)}for(let v of c.keys())(v<f-1||v>f+5)&&c.delete(v);for(let v=f-1;v<=f+5;v++)if(!o.has(v)){c.has(v)||c.set(v,l(v));let x=c.get(v),p=x.next();if(v<=f+2)for(;!p.done;)p=x.next();if(p.done&&(o.set(v,p.value),i.add(...p.value),c.delete(v)),v>f+2)break}let d=u-ht(h),g=Math.sign(d)*Da(0,xi(d)-20)*Li((xi(d)-20)/20);for(let v of o.values())for(let x of v)x.material===n&&(x.position.x=g)}}var{min:Zc,max:fS,abs:bp,sin:$u,cos:dS,hypot:pS,random:si}=Math;function mS(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(c,l){let h=Math.floor(c),u=Math.floor(l),f=c-h,d=l-u;f=f*f*(3-2*f),d=d*d*(3-2*d);let g=h&255,v=h+1&255,x=(u&255)*256,p=(u+1&255)*256;return(s[x+g]*(1-f)+s[x+v]*f)*(1-d)+(s[p+g]*(1-f)+s[p+v]*f)*d}for(let c=0;c<256;c++)for(let l=0;l<256;l++){let h=(l-128)/128,u=(c-128)/128,f=0,d=.77,g=2*h+o(h*3,u*3)*.62,v=2*u+o(u*3,h*3)*.62;for(let b=0;b<6;b++){f+=d*(o(g+23,v+16)-.5),d*=.57;let T=g;g=g*1.61-v*1.23,v=T*1.23+v*1.61}let x=h*h+u*u,p=fS(0,1-x);t[c*256+l]=Me((p+f*.92-.19)*p*1.16,0,1)}for(let c=1;c<255;c++)for(let l=1;l<255;l++){let h=c*256+l,u=h*4;e[u]=Me(128+(t[h-1]-t[h+1])*860,0,255),e[u+1]=Me(128+(t[h-256]-t[h+256])*860,0,255),e[u+2]=r()*255,e[u+3]=t[h]*255}let a=new fi(e,256,256);return a.magFilter=jt,a.minFilter=wn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function Lg(i,e,t){let n=t?9e3:1900,r=t?new st:new Ai,s=t?rt:pn,o=new s(new Float32Array(n*4),4).setUsage(Ht),a=new s(new Float32Array(n*4),4).setUsage(Ht),c=new s(new Float32Array(n*4),4).setUsage(Ht);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",c),t?(r.setAttribute("position",new rt(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new et([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let l=new bt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),h=t?new Hs(r,l):new ot(r,l);h.frustumCulled=!1,h.renderOrder=t?5:4,i.add(h);let u=0,f=0;return{add(d,g,v,x,p,b,T,m,y,_,E){let A=u++%n;o.setXYZW(A,d,g,-v,e.clock.value-E),a.setXYZW(A,x,p,b,T),c.setXYZW(A,t?si()**.68:si(),m,y,_),f++},update(){if(!f)return;let d=Zc(n,u);t?r.setDrawRange(0,d):r.instanceCount=d;for(let g of[o,a,c])g.needsUpdate=!0;f=0},clear(){u=f=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function gS(i,e){let n=new st,r=new Uint16Array(2200*6),s=new rt(new Float32Array(2200*12),3).setUsage(Ht),o=new rt(new Float32Array(2200*16),4).setUsage(Ht);for(let f=0;f<2200;f++){let d=f*4;r.set([d,d+1,d+2,d+2,d+1,d+3],f*6)}n.setIndex(new rt(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new bt({transparent:!0,uniforms:e,depthWrite:!1,side:Ct,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let c=new ot(n,a);c.frustumCulled=!1,c.renderOrder=1,i.add(c);let l=0,h=!1;function u(f,d,g,v){let x=d.x+g*.302*d.cy,p=d.s-g*.302*d.sy;s.setXYZ(f,x,_e(x,p)+.023,-p),o.setXYZW(f,g,d.travel,e.clock.value,v)}return{add(f,d,g){let v=l++%2200*4;u(v,f,-1,g),u(v+1,f,1,g),u(v+2,d,-1,g),u(v+3,d,1,g),h=!0},update(){h&&(n.setDrawRange(0,Zc(l,2200)*6),s.needsUpdate=o.needsUpdate=!0,h=!1)},clear(){l=0,n.setDrawRange(0,0)}}}function Ug(i){let e={cloud:{value:mS()},clock:{value:0},px:{value:720},pace:{value:new X},sun:{value:new X(42,29,-33).normalize()}},t=Lg(i,e,!1),n=Lg(i,e,!0),r=gS(i,e),s=[],o=[],a=[],c=null;function l(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function h(u,f,d,g,v=u.i===0){if(f<=0)return;let x=u.land>.16&&u.land>(o[u.i]||0)+.055;o[u.i]=u.land;let p=$u(u.yaw),b=dS(u.yaw),T=u.model===1||u.model===3?1.37:1.327;v&&e.pace.value.set(u.vx,u.vy,-u.v*b);let m=Me((bp(u.x-ht(u.s))-kt(u.s)+2)/4,0,1),y=Me((u.vx-u.v*p)/6,-1,1),_=Me(bp(y)+bp(u.steer)*.42,0,1.35),A=Me(u.v/46,0,1.19)*(.86+m*.64+u.boost*.33+_*.44)*(1-zi(u.s)*.66);for(let w=0;w<4;w++){let S=g?.[w],P=u.i*4+w,R=S?.d??(w<2?-1:1),C=S?.z??(w%2?T:-T),D=C>0,B=S?.contact,L=B?.x??u.x+R*.93*b-C*p,J=B?.s??u.s-C*b-R*.93*p,$=B?.y??_e(L,J),ae=B?.load??1;if((B?B.gap>.052||ae<=0:u.y-C*$u(u.pitch)+R*.93*$u(u.roll)-$>.237)||u.v<1.6&&!x){s[P]=null;continue}let fe=s[P],se=fe?pS(J-fe.s,L-fe.x):0;(se>9||fe&&J<fe.s)&&(fe=null);let pe=fe?fe.travel+se:0,ge=(x||!fe&&(u.land>.135||ae>1.48))&&e.clock.value-(a[P]??-1)>.16;ge&&(a[P]=e.clock.value);let de=s[P]={x:L,s:J,sy:p,cy:b,travel:pe,y:$},q=Me(.42+.58*ae+.21*R*y,.33,1.38);fe&&se>.002&&r.add(fe,de,(D?.84:.34)*(.78+m*.29+_*.21)*q);let K=(fe?se:Zc(u.v*f,.6))*q,re=Zc(1.65,(D?1:.56)*A*q),oe=Math.floor(si()+K*(v?7.6:d?2.9:1.17)*(D?1:.42)+(ge?v?18:d?9:4:0)),he=d?Math.floor(si()+K*(v?68:7)*(D?1:.24)*(1+_*.33)+(ge?v?138:39:0)):0;for(let j=0;j<oe+he;j++){let Q=j>=oe,F=Q||si()<(v?.71:D?.52:.37),ve=fe&&!ge?si():0,xe=(si()-.5)*.36,De=L+(fe?(fe.x-L)*ve:0)+xe*b,Re=J+(fe?(fe.s-J)*ve:0)-xe*p,Ue=$+(fe?(fe.y-$)*ve:0),Ce=si(),Se=(ge?1.85:.5+re)*(.32+.68*Ce),Je=F?(.17+.38*Ce)*u.v:0,z=(R*(D?3.2:3.85)+(si()-.5)*4.2+y*2.9)*Se,I=(D?si()*6:si()*4-6)*Se-Je,M=z*b-I*p,O=z*p+I*b,U=(Q?5.14:F?4.2:3.25)*Se+Je*$u(u.pitch),V=Q?.23+.39*Ce:F?.29+.31*Ce:1.28+si()*.84,N=Q?.007+.025*si()**3:(F?.62:1.27)*(.64+si()*.66)*(ge?1.38:1),H=Q?.91:(F?.81:v?.263:.323)*Zc(1.2,re+.14)*(d?1:1.18);(Q?n:t).add(De,Ue+.095,Re,M,U,O,V,N,H,+F,(ge?0:ve-1)*f)}}}return{emit:h,clear:l,update(u,f){c||(c=i.children.find(d=>d.isDirectionalLight)),c&&e.sun.value.subVectors(c.position,c.target.position).normalize(),e.clock.value+=u,e.px.value=f,t.update(),n.update(),r.update()}}}var{PI:Sp,sin:vs,cos:Jc,abs:La,random:xS,max:vr,min:oo}=Math,kg=X;function vS(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new mn(t);return n.colorSpace=Dt,n}function yS(i){let e=new qs().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let c=o.createLinearGradient(0,251,0,407);c.addColorStop(0,"#e2b184"),c.addColorStop(1,"#ae7855"),o.fillStyle=c,o.fillRect(0,252,1024,260);let l=new mn(s);l.mapping=ra,l.colorSpace=Dt,i.environmentIntensity=.24,i.environment=l});e.colorSpace=Dt,e.wrapS=rr;let t=new bt({side:Tn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new ot(new gn(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function _S(i){let e=new Ws(1,1,cr),t=new Ti(1,1,{depthTexture:e,samples:0,colorSpace:Dt}),n=new Ko,r=new Ys(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Oe},focal:{value:0},motion:{value:0},seed:{value:0}},o=new bt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new ot(new Gt(2,2),o)),(a,c,l,h)=>{let{width:u,height:f}=i.domElement,d=u*f>36e5?0:oo(2,i.capabilities?.maxSamples||0);t.samples!==d&&(t.dispose(),t.samples=d),t.setSize(u,f),s.px.value.set(1/u,1/f),s.focal.value=.5*f*c.projectionMatrix.elements[5],s.motion.value=l,s.seed.value=h%13,i.setRenderTarget(t),i.render(a,c),i.setRenderTarget(null),i.render(n,r)}}function bS(i,e){let t=new Ko,n=new Sn(63,1,.14,1500),r=yS(t),s=Dg(t),o=Rg(t),a=Ug(t),c=Ag(t);t.fog=new gc(16766629,.00345);let l=new Ac(16771271,3.2);t.add(l,l.target,new wc(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=Cc,l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),l.shadow.normalBias=.014,l.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let h=vS(64,P=>{let R=P.createRadialGradient(32,32,1,32,32,32);R.addColorStop(0,"#fff"),R.addColorStop(.55,"#ffffffb0"),R.addColorStop(1,"#ffffff00"),P.fillStyle=R,P.fillRect(0,0,64,64)}),u=new Mn(new Gt(1,1).rotateX(-Sp/2),new Qt({map:h,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),f=new At;u.frustumCulled=!1,u.instanceMatrix.setUsage(Ht),u.renderOrder=-1,t.add(u);let d=_S(e),g=Eg(t),v=[],x=0,p=0,b=0,T=0,m=1,y=!1,_=0;function E(P,R=0,C=!1){m=1,T=0,_=0,C!==y&&(y=C,l.shadow.mapSize.setScalar(oo(e.capabilities.maxTextureSize,C?4096:2048)),l.shadow.map?.dispose(),l.shadow.map=null);for(let D of v)t.remove(D.group,D.shade),D.shade.geometry.dispose(),D.shade.material.dispose(),D.dispose?.();g.reset(),a.clear(),b=p=x=0,v=P.list.map(D=>{let B=vg(D.model,D.i===R,D.i===R?D.shockColor:null,P.series||0);return B.shade=new ot(new Gt(3.8,5.85,5,8).rotateX(-Sp/2),new Qt({color:4661526,map:h,depthWrite:!1,transparent:!0})),t.add(B.group,B.shade),B})}let A=new kg,w=new kg;function S(P,R,C,D,B=null){let L=innerWidth,J=innerHeight,$=oo(3840/L,2160/J,(e.capabilities.maxTextureSize||4096)/vr(L,J)),ae=y||B?.capture?$:oo(vr(1,devicePixelRatio),$)*m;(e.domElement.width!==Math.floor(L*ae)||e.domElement.height!==Math.floor(J*ae))&&e.setDrawingBufferSize(L,J,ae),s(R.s,R.x),o(P,R,C),c(P,R,C);let ce=R.y,fe=R.s,se=R.x;l.position.set(se+42,ce+29,-fe-33),l.target.position.set(se,ce,-fe),g.step(P,R,v,C),u.count=0;for(let re of P.list){let oe=v[re.i];if(oe.group.visible=oe.shade.visible=!re.out&&La(re.s-fe)<290&&La(re.x-se)<290&&(!re.done||re===R),re.reboot||re.out){oe.group.visible=oe.shade.visible=!1,g.tumble(re,oe,C);continue}if(!oe.group.visible)continue;oe.update(re,C);let he=_e(re.x,re.s),j=oe.shade.geometry.attributes.position,Q=vs(re.yaw),F=Jc(re.yaw);for(let ve=0;ve<j.count;ve++){let xe=j.getX(ve),De=j.getZ(ve);j.setY(ve,_e(re.x+xe*F-De*Q,re.s-xe*Q-De*F)-he)}if(j.needsUpdate=!0,oe.shade.position.set(re.x,he+.048,-re.s),oe.shade.rotation.y=-re.yaw,oe.shade.material.opacity=.73/(1+vr(0,re.y-he)*2.5),La(re.s-fe)<50)for(let ve of oe.tires){let xe=ve.contact;if(!xe||xe.gap>.22)continue;let De=Math.sqrt(1-xe.gap/.22)*(.86+.14*oo(xe.load,1.6));f.position.set(xe.x,xe.y+.035,-xe.s);let Re=Math.atan2(_e(xe.x,xe.s+.38)-_e(xe.x,xe.s-.38),.76),Ue=Math.atan2(_e(xe.x+.27,xe.s)-_e(xe.x-.27,xe.s),.54);f.rotation.set(Re,-re.yaw-(ve.z<0?re.steer*.37:0),Ue,"XZY"),f.scale.set(.69*De,1,.91*De),f.updateMatrix(),u.setMatrixAt(u.count++,f.matrix)}La(re.s-fe)<130&&La(re.x-se)<130&&a.emit(re,C,La(re.s-fe)<24,oe.tires,re===R)}u.instanceMatrix.needsUpdate=!0,a.update(C,J*ae*.89);let pe=1-Math.exp(-C*7);b+=(R.yaw*.78+Math.atan2(R.vx,Math.max(R.v,4))*.13-b)*pe;let ge=Me((R.v-10)/55,0,1);x+=(R.boost-x)*pe;let de=D===1?13.1:D===4?7.35+.49*ge+.4*x:10.36+.48*ge+.29*x,q=D===1?6.07:D===4?2.83+.25*ge:3.98+.32*ge,K=.091*g.shake+.049*R.hit+.034*R.land;if(B){let re=B.angle-R.yaw,oe=B.dist*Math.cos(B.elev),he=se+oe*vs(re),j=fe-oe*Jc(re);n.position.set(he,vr(ce+1.05+B.dist*vs(B.elev),_e(he,j)+.22),-j),A.set(se,ce+1.03,-fe)}else if(D===2)n.position.set(se+8.93,ce+1.33,-fe+3.2+2.8*vs(P.t*1.12)),n.position.y=vr(n.position.y,_e(n.position.x,-n.position.z)+.32),A.set(se,ce+1.03,-fe+.55);else if(D===3){let re=Me(P.t/5.8,0,1),oe=12+vs(Sp*re)*4;n.position.set(se-oe,vr(_e(se-oe,fe+18-35*re)+1.5,ce+1.45),-fe-18+35*re),A.set(se,ce+1.02,-fe-.47)}else{let re=se-de*vs(b),oe=fe-de*Jc(b),he=vr(ce+q+.16*x,_e(re,oe)+1.34);for(let Q=2;Q<6;Q++){let F=Q/6,ve=_e(se+F*(re-se),fe+F*(oe-fe));he=vr(he,ce+1+(ve+.48-ce-1)/F)}n.position.set(re,he,-oe);let j=_e(se+vs(b)*14,fe+14*Jc(b))-_e(se,fe);p+=(Me(j*.52,-1.12,1.07)-p)*pe,A.set(se+vs(b)*11,ce+1.28+p-vr(0,he-ce-q-.16*x)*11/de,-fe-11*Jc(b))}B||g.follow(R,n,A),B||(n.position.y+=K*(xS()-.5)*4),n.fov=B?34:D===3?23:D===2?40:(D===1?64:D===4?54:58)+ge*8.5+x*5.5,n.aspect=L/J,n.updateProjectionMatrix(),n.lookAt(A),B||n.rotateZ(-R.steer*.022),r.position.copy(n.position),g.update(C,n),B||m>.72?d(t,n,B||D===2||D===3?0:ge*ge*.009+x*.024,P.t):e.render(t,n),!y&&!B&&C>.001&&(T=T*.95+oo(.08,C)*.05,_++,_>42&&T>.031&&m>.53&&(m=vr(.53,m*.84),_=0,T=.019),_>220&&T<.018&&m<1&&(m=oo(1,m/.84),_=0,T=.021))}return{quality:!0,reset:E,replay(){b=p=x=0,g.reset(),a.clear()},draw:S,project(P){return w.set(P.x,P.y+3,-P.s).project(n),w.z<1&&w.z>0?[(w.x+1)*innerWidth/2,(1-w.y)*innerHeight/2]:null}}}function Fg(i){let e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!1,alpha:!1});return t?bS(i,new Ru({canvas:e,context:t,antialias:!1,alpha:!1})):null}var ys=i=>Math.floor(Math.max(i,0)/60)+":"+(Math.max(i,0)%60).toFixed(2).padStart(5,"0"),Mp=[];for(let i=60;i<Vt-35;i+=4){let e=Math.atan(ti(i+44))-Math.atan(ti(i-44));if(Math.abs(e)<.27)continue;let t=Mp.at(-1);t&&i-t.s<96&&Math.sign(t.bend)===Math.sign(e)?Math.abs(e)>Math.abs(t.bend)&&Object.assign(t,{s:i,bend:e}):Mp.push({s:i,bend:e})}function Ng(i,e,t,n,r,s,o,a,c){let l=Math.min(2,devicePixelRatio),h=innerWidth,u=innerHeight;(i.width!==Math.round(h*l)||i.height!==Math.round(u*l))&&(i.width=Math.round(h*l),i.height=Math.round(u*l));let f=i.getContext("2d");f.setTransform(l,0,0,l,0,0),f.clearRect(0,0,h,u);let d=Math.min(h/1200,u/680,1.65),g=h/d,v=u/d,x="#ff721d",p="#fff4dc",b="#06131ce5",T="#43e2ee",m="#ff4331";f.scale(d,d);let y=(w,S,P,R,C=b)=>{f.fillStyle=C,f.fillRect(w,S,P,R)},_=(w,S,P,R=18,C=p,D="left",B="Head",L=1/0)=>{f.fillStyle=C,f.font=R+"px "+B,f.textAlign=D,f.textBaseline="middle",Number.isFinite(L)?f.fillText(w,S,P,L):f.fillText(w,S,P)};f.save();let E=f.createLinearGradient(0,0,0,v);if(E.addColorStop(0,"#00102391"),E.addColorStop(.22,"#00000000"),E.addColorStop(.72,"#00000000"),E.addColorStop(1,"#080e18bd"),y(0,0,g,v,E),n.hit>.05){let w=f.createRadialGradient(g/2,v/2,v*.31,g/2,v/2,g*.52);w.addColorStop(0,"#ff430000"),w.addColorStop(1,"rgba(255,40,0,"+n.hit*1.8+")"),y(0,0,g,v,w)}if(t.test)y(32,28,278,85),y(32,28,5,85,x),_("SAND TEST",52,56,30),_(["CHASE CAMERA","WIDE CAMERA","SIDE CAMERA","TELEPHOTO"][s],52,91,14,x,"left","Body"),_(r?"0.35\xD7":"1.0\xD7",285,57,23,T,"right"),y(32,116,278,32),_((Wn[n.suspension]||Wn[0]).name.toUpperCase()+"  /  SUSPENSION",52,132,16,T),y(32,151,278,32),_((c?c.name("fire").toUpperCase():"SPACE")+"   HOLD TO FIRE     /     "+(n.ammo?n.ammo+" RDS":"RELOAD"),52,167,15,x,"left","Body"),y(32,v-105,637,73),_(c?[["cam","CAMERA"],["slow","SLOW"],["reset","REPLAY"],["hud","HUD"],["pause","EXIT"]].map(([w,S])=>c.name(w).toUpperCase()+" "+S).join("    "):"C   CAMERA      T   SLOW MOTION      R   REPLAY      H   HUD      P   PHOTO      ESC   EXIT",50,v-78,17),_("AUTO DRIVE     /     "+(n.land>.22?"IMPACT":n.air>.12?"AIRBORNE     "+Math.max(0,n.y-_e(n.x,n.s)).toFixed(1)+" M":"ON SAND"),50,v-50,13,x,"left","Body");else{let w=Ya(t.list),S=w.indexOf(n)+1,P=t.royale,R=P?w.filter(j=>!j.out).length:t.list.length,C=P&&R>1?w[R-1]:null,D=C===n&&t.t>0&&!n.out,B=[],L=t.t<.7||s===2?[]:w.filter(j=>j!==n&&!j.out&&!j.done&&!j.reboot&&j.s>n.s+2&&j.s<n.s+65),J=j=>Math.hypot(j.x-n.x,j.s-n.s);L.sort((j,Q)=>J(j)-J(Q));for(let j of L){if(B.length>=3)break;let Q=e.project(j);if(!Q)continue;let F=Q[0]/d,ve=Q[1]/d;ve<138||ve>v-127||F<54||F>g-54||F<285&&ve<201||F>g-232&&ve<340||Math.abs(F-g/2)<192&&ve<Math.max(205,v*.23+48)||F<305&&ve>v-244||B.some(xe=>Math.abs(xe.x-F)<102&&Math.abs(xe.y-ve)<31)||(B.push({x:F,y:ve}),f.globalAlpha=Me(1.5-(j.s-n.s)/50,.32,1),j.i===n.target&&n.shot>.012&&n.ammo&&(y(F-54,ve-24,3,25,x),y(F+51,ve-24,3,25,x)),y(F-48,ve-24,96,22,"#09131bcc"),_(j.name,F,ve-13,13,j.bot?p:T,"center","Body",88),y(F-48,ve-2,96*j.hp/100,3,j.bot?x:T))}if(f.globalAlpha=1,y(32,28,201,70),y(32,28,5,70,D?m:x),_(S,92,64,46,p,"right"),_("/ "+(n.out?t.list.length:R),101,70,24,"#bfc5c2"),_("PLACE",101,46,12,x,"left","Body"),_("KOs",183,46,12,x,"left","Body"),_(n.kos,187,71,26),P){let j=Math.max(0,Math.ceil(t.nextCut-w[0].s)),Q=j<=180,F=D?m:Q?"#ffd761":x,ve=g/2-160;y(ve,28,320,70),y(ve,63,320,4,"#39454a"),y(ve,63,320*Me(1-j/1e3,0,1),4,F),_(C?"LAST DROPS IN":"ROYALE OVER",ve+15,46,19,p),C&&_(j+" M",ve+305,46,24,Q||D?F:p,"right");let xe=t.lastCut,De=Rf[Pf(n.s)].toUpperCase()+"   /   "+(n.s/1e3).toFixed(2)+" KM",Re=p;t.t<=0?De="ONE LIFE   /   LAST DRIVER WINS":D?(y(ve,67,320,31,"#a5291a"),De="LAST PLACE   /   PASS "+w[R-2].name.toUpperCase()):C&&S===R-1&&Q?(Re="#ffd761",De="HOLD POSITION   /   "+Math.max(0,Math.round(n.s-C.s))+" M CLEAR"):xe&&t.t-xe.t<2.6&&(De=xe.name.toUpperCase()+" ELIMINATED",Re="#ffd761"),_(De,g/2,83,16,Re,"center")}else{_(Rf[Pf(n.s)].toUpperCase(),g/2,39,25,p,"center");let j=340;y(g/2-j/2,59,j,6,b),y(g/2-j/2,59,j*n.s/Vt,6,x);for(let Q=0;Q<=6;Q++)y(g/2-j/2+Q*j/6,56,2,12,p);_((n.s/1e3).toFixed(2)+"  /  12 KM",g/2,85,15,p,"center","Body")}_(ys(t.t),g-102,51,31,p,"right");let $=!P&&t.splits?.latest;if($&&t.t-$.at<4.2){let{delta:j,km:Q,record:F}=$,ve=j===null?p:F?"#72ffaf":"#ffc487",xe=j===null?ys($.at):Math.abs(j)<.005?"EVEN":(j>0?"+":"\u2212")+Math.abs(j).toFixed(2)+" s";y(g/2-107,103,214,35),_(Q+" KM  /  "+(j===null?"SPLIT":"VS BEST"),g/2-95,121,14,p),_(xe,g/2+95,121,21,ve,"right")}let ae=["",m,m,m,T,"#68ff9c","#72acff","#ff8b42",m,m,T,"#ff912c","#d89cff","#d6e5ef",m],ce=["","TIRE PILE","ENGINE WRECK","FUEL DRUM","NITRO  +  FULL TANK","ARMOR REPAIRED","SHIELD ONLINE","FURY  \u2022  RAPID FIRE","HARD LANDING","COLLISION","CLEAN LANDING  \u2022  NITRO","BOMB READY","EMP READY","SMOKE READY","BLAST DAMAGE"],fe={bomb:"#ffa53b",emp:"#da9aff",smoke:"#d9efff",nitro:T,repair:"#68ff9c",shield:"#72acff",fury:"#ff8b42"};if(y(32,101,201,31,b),P)_("ROYALE",49,117,16,x),_(R+" LEFT",215,117,18,p,"right");else{_("LIVES",49,117,13,p,"left","Body");for(let j=0;j<3;j++)y(111+j*35,112,30,9,n.lives>j?n.lives===1?m:x:"#485057")}let se=0;for(let[j,Q,F,ve]of[["SHIELD",ae[6],n.shield,8],["NITRO",T,n.nitro,4],["FURY",ae[7],n.fury,8]]){if(!F||n.reboot||j==="SHIELD"&&F<=.96&&n.event!==6)continue;let xe=v-153-se++*36;y(32,xe,218,33),y(32,xe+31,218*F/ve,2,Q),_(j,47,xe+16,18,Q),_(F.toFixed(1)+" s",230,xe+16,17,p,"right")}let pe=n.x-ht(n.s),ge=Math.abs(pe)-kt(n.s),de=ei.find(([j])=>j>n.s);if(ge<=0&&de&&de[0]-n.s<Math.max(150,n.v*3)&&n.air<.1&&(y(32,140,201,34,b),_("JUMP",49,157,17,"#ffd761"),_(Math.ceil((de[0]-n.s)/5)*5+" M",215,157,20,p,"right")),ge>0){let j=pe>0?-1:1;y(32,140,201,58,b),y(32,140,4,58,"#ffd761"),f.save(),f.translate(60,169),f.scale(j,1),f.strokeStyle="#ffd761",f.lineWidth=3.5,f.lineJoin="round",f.lineCap="round",f.beginPath(),f.moveTo(-10,0),f.lineTo(10,0),f.lineTo(1,-9),f.moveTo(10,0),f.lineTo(1,9),f.stroke(),f.restore(),_("OFF TRACK",86,158,19,"#ffd761"),_("TRAIL   "+Math.ceil(ge)+" M",86,181,16,p)}let q=Math.min(.55,49/Math.max(1,Math.abs(pe))),K=g-102,re=228;f.save(),f.beginPath(),f.arc(K,re-52,71,0,Math.PI*2),f.clip(),y(K-72,re-125,144,145,"#081624ab"),f.translate(K,re),f.rotate(-n.yaw),f.beginPath();for(let j=-22;j<=80;j++)f.lineTo((ht(n.s+j*2.2/q)-n.x)*q,-j*2.2);f.strokeStyle="#d99758",f.lineWidth=11,f.stroke(),f.strokeStyle="#fbe9c6",f.lineWidth=2,f.stroke();for(let j=n.cursor;j<vt.length&&vt[j].s-n.s<238;j++){let Q=vt[j];t.spent.includes(j)||y((Q.x-n.x)*q-2,(n.s-Q.s)*q-2,4,4,fe[Q.kind]||m)}for(let j of t.list)j.out||(f.beginPath(),f.fillStyle=j===n?T:"#152839",f.arc((j.x-n.x)*q,(n.s-j.s)*q,j===n?5:3,0,7),f.fill());f.restore();let oe=Mp.find(j=>j.s>n.s+4);if(ge<=0&&oe&&oe.s-n.s<210){let j=oe.s-n.s,F=j<Math.max(55,n.v*1.1)?x:p;y(K-74,259,148,49,b),f.save(),f.translate(K-48,285),f.scale(Math.sign(oe.bend),1),f.strokeStyle=F,f.lineWidth=3.5,f.lineCap="round",f.lineJoin="round",f.beginPath(),f.moveTo(-9,11),f.lineTo(-9,3),f.quadraticCurveTo(-9,-7,1,-7),f.lineTo(11,-7),f.moveTo(5,-13),f.lineTo(11,-7),f.lineTo(5,-1),f.stroke(),f.restore(),_((Math.abs(oe.bend)>.65?"HARD ":"")+(oe.bend>0?"RIGHT":"LEFT"),K-22,274,14,F),_(Math.round(j/5)*5+" M",K-22,293,19,p)}y(32,v-115,218,83),y(32,v-115,4,83,x);for(let[j,Q,F,ve]of[[0,"ARMOR",n.hp,n.hp<35?m:x],[1,"NITRO",n.charge,T]]){let xe=v-90+j*32;(!j||!n.boost)&&_(Q,47,xe,16),y(108,xe-4,124,9,"#33434b"),y(108,xe-4,124*F/100,9,ve)}if(n.boost&&(y(32,v-115,4,83,T),y(108,v-64,124*n.charge/100,2,"#eaffff"),_("BOOST",47,v-58,16,T)),n.slot||n.jam){let j=n.jam?m:ae[10+n.slot],Q=g/2,F=v-117;y(Q-134,F-18,268,37),y(Q-134,F+16,268*(n.jam?n.jam/1.65:n.ttl/7),3,j);let ve=c?c.name("item").toUpperCase():"X";_(n.jam?"EMP   /   OFFLINE":ve+"    "+["","BOMB","EMP","SMOKE"][n.slot],Q-121,F,19,j),_((n.jam||n.ttl).toFixed(1)+" s",Q+121,F,17,p,"right")}if(t.t>=.7)for(let[j,Q,F,ve]of[[-1,"Q","LEFT RAM",n.ram],[0,"SPACE","GUNS",n.shot],[1,"E","RIGHT RAM",n.ram]]){c&&(Q=c.name(["ramL","fire","ramR"][j+1]).toUpperCase());let xe=g/2+j*123,De=v-61;if(!j){let Re=!n.ammo;y(xe-60,De-27,120,57);let Ue=Re?1-n.shot/(n.fury?.75:1.65):n.ammo/36;y(xe-60,De+27,120*Me(Ue,0,1),3,Re?m:x),_(Re?"RELOADING":Q+"   HOLD",xe,De-10,12,Re?m:x,"center","Body",113),_(Re?n.shot.toFixed(1)+" s":"TWIN MG   "+String(n.ammo).padStart(2,"0"),xe,De+10,18,p,"center");continue}y(xe-57,De-27,114,57),y(xe-57,De+27,114*Me(1-ve/(n.fury?.72:1.8),0,1),3,ve?m:x),_(ve?ve.toFixed(1)+" s":Q,xe,De-10,13,ve?m:x,"center","Body"),_(F,xe,De+10,18,p,"center")}let he=n.out&&!n.cut?"WRECKED":n.reboot?"REPAIRING  "+n.reboot.toFixed(1):n.flash>0?ce[n.event]:n.hit?"HIT!":n.air>.45?"AIR  +"+n.air.toFixed(1)+" s":"";he&&(y(g/2-140,v*.23-20,280,40),_(he,g/2,v*.23,21,n.flash&&!n.reboot?ae[n.event]:p,"center")),t.t<.7&&(f.shadowColor="#0006",f.shadowOffsetY=4,_(t.t>0?"GO!":Math.min(3,Math.ceil(-t.t)),g/2,v*.36,122,t.t>0?x:p,"center"),f.shadowOffsetY=0,y(g/2-255,v-87,510,58),_(c?(c.name("gas")+"  GAS      STICK  STEER      "+c.name("brake")+"  BRAKE      "+c.name("nitro")+"  NITRO").toUpperCase():"W  GAS      A / D  STEER      S  BRAKE      SHIFT  NITRO",g/2,v-58,17,p,"center"))}y(g-227,v-115,195,83),y(g-227,v-115,5,83,n.boost?T:x),_(Math.round(n.v*2.2369363),g-125,v-74,54,n.boost?T:p,"right"),_("MPH",g-115,v-86,17,p),_(Math.round(n.v*3.6)+" KM/H",g-115,v-59,14,"#cbdadd");let A=a??[15,25,35,46,56].filter(w=>n.v>w).length;_("G"+(A+1),g-49,v-86,18,n.boost?T:x,"right"),f.restore()}var Kc=(i,e=1)=>Math.max(0,Math.min(e,i)),ln=(i,e,t,n=.045)=>i.setTargetAtTime(e,t,n),jc=[15,25,35,46,56,78],Og=[1,1.12,.83,1.06,1.18],Zu=class{constructor(){this.muted=!1,this.running=!1,this.previous=[],this.gear=0,this.nextShift=0,this.time=-1/0}resume(){if(!this.ctx){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;try{this.ctx=new e({latencyHint:"interactive"}),this.setup()}catch{this.ctx?.close(),this.bus=null,this.ctx=null;return}}this.ctx.resume().catch(()=>{}),this.running=!0,this.setMuted(this.muted)}setMuted(e){this.muted=!!e,this.bus&&ln(this.bus.gain,this.muted||!this.running?0:.64,this.ctx.currentTime,.012)}stop(){this.running=!1,this.setMuted(this.muted),this.previous=[],this.time=-1/0,this.nextShift=0,this.gear=0}setup(){let e=this.ctx,t=e.createDynamicsCompressor();t.threshold.value=-15,t.knee.value=9,t.ratio.value=6,t.attack.value=.003,t.release.value=.13,this.bus=e.createGain(),this.bus.gain.value=0,this.bus.connect(t).connect(e.destination);let n=(c,l)=>{let h=e.createBuffer(1,c,e.sampleRate),u=h.getChannelData(0);for(let f=0;f<c;f++)u[f]=l(f/c);return h};this.noise=n(2*e.sampleRate,()=>2*Math.random()-1);let r=[.006,-.013,.082,-.025,-.035,.052,.013,-.043],s=[1,.75,.94,.69,.91,.81,.84,.74],o=n(Math.round(e.sampleRate*.32),c=>{let l=0,h=Math.floor(c*32);for(let u=h-2;u<=h+1;u++){let f=(u+32)%32,d=c*32-u-r[f%8]-.012*Math.sin(f*3.53429174);d>0&&(l+=s[f%8]*(Math.sin(d*5.8)*Math.exp(-2.75*d)+.28*Math.sin(d*19)*Math.exp(-4*d)+.15*Math.sin(d*38)*Math.exp(-7*d)))}return Math.tanh(2.65*(l-.125))}),a=(c,l,h,u=.7)=>{let f=e.createBufferSource(),d=e.createBiquadFilter(),g=e.createGain(),v=e.createStereoPanner();return g.gain.value=0,f.buffer=c,f.loop=!0,d.type=l,d.frequency.value=h,d.Q.value=u,f.connect(d).connect(g).connect(v).connect(this.bus),f.start(0,Math.random()*c.duration),{rate:f.playbackRate,cutoff:d.frequency,gain:g.gain,pan:v.pan}};this.engine=a(o,"lowpass",500),this.exhaust=a(o,"bandpass",145,1.2),this.intake=a(this.noise,"bandpass",600,.75),this.road=a(this.noise,"bandpass",1800,.58),this.wind=a(this.noise,"lowpass",480),this.jet=a(this.noise,"bandpass",1150,1.8),this.rival=a(o,"lowpass",600)}fx(e,t,n,r,s,o=0,a=0){if(!this.running||this.muted)return;let c=this.ctx,l=c.currentTime+a,h=e==="bandpass"||e==="lowpass",u=h?c.createBufferSource():c.createOscillator(),f=h?c.createBiquadFilter():u;h&&(u.buffer=this.noise,f.Q.value=.95,u.connect(f)),f.type=e,f.frequency.setValueAtTime(t,l),f.frequency.exponentialRampToValueAtTime(n,l+s);let d=c.createGain(),g=c.createStereoPanner();g.pan.value=Math.max(-1,Math.min(1,o)),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(r,l+.005),d.gain.exponentialRampToValueAtTime(1e-4,l+s),f.connect(d).connect(g).connect(this.bus),h?u.start(l,Math.random()):u.start(l),u.stop(l+s+.01)}explosion(e,t,n){let r=(n?1:.73)/(1+e*.028);this.fx("lowpass",5800,154,1.36*r,.63,t),this.fx("sine",126,27,.74*r,.94,t,.013),this.fx("lowpass",740,67,1.61*r,1.97,t,.062),this.fx("bandpass",4400,480,.57*r,1.11,-t*.65,.159),this.fx("lowpass",1700,132,.63*r,1.76,t,.32)}update(e,t,n){if(!this.running||!e||!this.ctx)return;let r=this.ctx.currentTime;if((t.t<this.time-.25||!Number.isFinite(this.time))&&(this.previous=[],this.time=t.t-.01,this.gear=jc.filter(p=>e.v>p).length,this.nextShift=r+.2),!t.test&&this.time<0&&Math.floor(t.t)>Math.floor(this.time)){let p=t.t>=0;this.fx("triangle",p?1260:810,p?1310:790,.29,p?.59:.26),this.fx("sine",p?123:89,50,.2,.22)}this.time=t.t;let s=this.previous[e.i],o=(e.v-(s?.v??e.v))/Math.max(.004,n),a=Kc(e.v/63),c=e.air>.08,l=Kc(.12+a*.53+o*.039+e.boost*.32);if(r>this.nextShift&&!c){let p=this.gear<jc.length-1&&e.v>jc[this.gear]?1:this.gear>0&&e.v<jc[this.gear-1]-3?-1:0;p&&(this.gear+=p,this.nextShift=r+.34,this.fx("lowpass",720,180,.46,.16),this.fx("sine",114,58,.11,.11))}let h=r<this.nextShift-.22,f=Math.min(7500,1e3+Kc(e.v/jc[this.gear],1.1)*5390+Math.sin(r*26)*34+Math.sin(r*12)*53+370*l+(c?650:0)+(t.t<0?Math.max(0,Math.sin(t.t*5))*910:0))/3e3*Og[e.model],d=e.reboot>0?.13:h?.37:1;ln(this.engine.rate,f,r,.066),ln(this.engine.gain,d*(.098+.092*l),r),ln(this.engine.cutoff,380+l*1040+a*260,r),ln(this.exhaust.rate,f*.503,r,.061),ln(this.exhaust.cutoff,72+f*47,r),ln(this.exhaust.gain,d*(.085+.117*l),r),ln(this.intake.gain,d*(.04+.106*l),r),ln(this.intake.cutoff,270+f*458,r);let g=Kc(Math.abs(e.vx-Math.sin(e.yaw)*e.v)/11+.24*Math.abs(e.steer));if(ln(this.road.gain,c?0:.087*a+g*.14,r,.028),ln(this.road.cutoff,590+a*1020+g*1090,r),ln(this.road.pan,-e.steer*.45,r),ln(this.wind.gain,.155*a*a+(c?.045:0),r),ln(this.wind.cutoff,320+a*480,r),ln(this.jet.gain,e.boost?.195:0,r),ln(this.jet.cutoff,e.boost?2160:390,r,.27),s){if(e.flash>s.flash+.15)if(e.event>=4&&e.event<=7){let p=[770,490,360,175][e.event-4];this.fx("triangle",p,p*2.5,.24,.28),this.fx("bandpass",800,3e3,.2,.15)}else this.fx("lowpass",710,80,.59,.5),this.fx("bandpass",1800,360,.6,.24);if(e.boost&&!s.boost&&(this.fx("bandpass",320,3400,.51,.6),this.fx("sine",120,38,.16,.31)),e.land>s.land+.045){let p=Kc(e.land*2);this.fx("sine",125,38,.34*p,.33),this.fx("lowpass",2400,140,.91*p,.48),this.fx("bandpass",4400,790,.28*p,.66,-.32,.033),this.fx("bandpass",3400,640,.24*p,.73,.34,.046)}e.hit>s.hit+.1&&(this.fx("bandpass",3300,310,.86,.41),this.fx("triangle",203,37,.37,.37)),e.reboot>s.reboot+.2&&(this.fx("lowpass",4200,90,.92,.95),this.fx("sine",95,29,.36,.79))}for(t!==this.race&&(this.race=t,this.drums=0);this.drums<t.spent.length;){let p=vt[t.spent[this.drums++]],b=Math.hypot(e.x-p.x,e.s-p.s);b<100&&this.explosion(b,(p.x-e.x)/Math.max(4,b),!1)}let v,x=32;for(let p of t.list){let b=this.previous[p.i],T=Math.hypot(p.x-e.x,p.s-e.s);if(p.i!==e.i&&!p.out&&!p.done&&T<x&&(x=T,v=p),p.det>(b?.det||0)){let m=Math.hypot(p.tx-e.x,p.ts-e.s);m<100&&this.explosion(m,(p.tx-e.x)/Math.max(4,m),!0)}if(p.use>(b?.use||0)&&T<45){let m=.63/(1+T*.07);p.used===1&&this.fx("lowpass",2500,110,m,.41),p.used===2&&(this.fx("sawtooth",1240,41,m*.18,.53),this.fx("bandpass",6100,130,m,.72)),p.used===3&&this.fx("bandpass",5600,980,m,1.76)}if(p.wreck>(b?.wreck||0)&&T<95&&this.explosion(T,(p.x-e.x)/Math.max(4,T),!0),b&&T<55&&!p.done){let m=p.i===e.i?1:.46*(1-T/55),y=(p.x-e.x)/Math.max(4,T);if(p.round>b.round){let _=p.round%2?1:-1,E=y+_*.24,A=.94+Math.random()*.12;if(this.fx("bandpass",5630*A,650,.94*m,.096,E),this.fx("lowpass",2800*A,190,.84*m,.29,E,.004),this.fx("sine",190*A,50,.34*m,.128,E),this.fx("bandpass",820,290,.36*m,.42,-E,.068),p===e&&(this.fx("bandpass",8100,4200,.117,.071,_*.87,.048),!p.ammo))for(let w of[.11,.23,.52])this.fx("bandpass",2250,660,.32,.13,.3,w)}if(p===e&&!b.ammo&&p.ammo&&this.fx("bandpass",4700,290,.4,.147,.42),p.ram>b.ram+.45){let _=p.i===e.i?p.dir*.68:y;this.fx("bandpass",370,3200,.42*m,.17,_),this.fx("triangle",142,41,.29*m,.2,_,.052),this.fx("bandpass",2800,340,.74*m,.24,_,.053)}}this.previous[p.i]={use:p.use,det:p.det,round:p.round,ammo:p.ammo,wreck:p.wreck,v:p.v,boost:p.boost,flash:p.flash,land:p.land,hit:p.hit,reboot:p.reboot,shot:p.shot,ram:p.ram}}if(ln(this.rival.gain,v?.083*(1-x/32):0,r,.12),v){ln(this.rival.pan,(v.x-e.x)/Math.max(4,x),r,.1);let p=(v.v-e.v)*Math.sign(e.s-v.s);ln(this.rival.rate,(.42+v.v*.034)*Og[v.model]*(1+p/320),r,.12)}}};var{abs:ao,cos:SS,sin:Jn,min:Qi,max:_s,PI:Qc,random:Ui,floor:Kn}=Math,it="#10171d",Zn="#37404a",An="#a6b0ac",yr="#fff4d4",bs="#ff4917",Bg=Oi.map(i=>"#"+i.color.toString(16).padStart(6,"0")),_r=i=>{let e=Jn(i*834.127)*6173.54;return e-Kn(e)},zg=["07","21","46","13","88"];function Vg(i){let e=new Image,t=0,n=!1;e.onload=()=>{n=!0},e.src="rigs.webp";let r=z=>"#"+(z.shockColor??Fi[So[t][z.model]]).toString(16).padStart(6,"0");function s(z,I){let M=I?1.06:1.23;a.drawImage(e,480*(t-1),280*(z.model+(I?5:0)),480,280,-2.4*M,-2.65*M,4.8*M,2.8*M)}let o=document.createElement("canvas"),a=o.getContext("2d",{alpha:!1});i.replaceChildren(o);let c,l,h,u,f,d,g,v=0,x=!1,p,b,T,m=(z,I,M,O,U)=>{a.fillStyle=z,a.fillRect(I,M,O,U)};function y(z,...I){a.beginPath(),a.moveTo(I[0],I[1]);for(let M=2;M<I.length;M+=2)a.lineTo(I[M],I[M+1]);a.closePath(),a.fillStyle=z,a.fill()}function _(z,I,...M){a.beginPath(),a.moveTo(M[0],M[1]);for(let O=2;O<M.length;O+=2)a.lineTo(M[O],M[O+1]);a.lineWidth=I,a.strokeStyle=z,a.stroke()}function E(z,I,M,O,U=O){a.fillStyle=z,a.beginPath(),a.ellipse(I,M,O,U,0,0,2*Qc),a.fill()}function A(z,I,M,O,U){a.save(),a.translate(I,M),a.scale(O/64,O/64),a.fillStyle=U,a.font="italic 900 64px Arial",a.textAlign="center",a.fillText(z,0,0),a.restore()}function w(z,I,...M){let O=a.createLinearGradient(0,z,0,I);return M.forEach((U,V)=>O.addColorStop(V/(M.length-1),U)),O}function S(){let z=document.createElement("canvas");z.width=z.height=96;let I=z.getContext("2d");for(let M=0;M<44;M++){let O=27+Ui()*42,U=27+Ui()*42,V=6+Ui()*21,N=I.createRadialGradient(O,U,0,O,U,V);N.addColorStop(0,"#ffedc048"),N.addColorStop(.6,"#ffcf8a20"),N.addColorStop(1,"#ee994400"),I.fillStyle=N,I.fillRect(O-V,U-V,V*2,V*2)}return z}let P=S(),R=new Image;R.src="sky.webp";let C=new Image,D;C.onload=()=>{let z=document.createElement("canvas");z.width=z.height=512;let I=z.getContext("2d");I.drawImage(C,0,0,512,512);let M=I.getImageData(0,0,512,512);for(let O=0;O<M.data.length;O+=4){let U=127+(M.data[O+1]-174)*2;M.data[O]=M.data[O+1]=M.data[O+2]=U}I.putImageData(M,0,0),D=a.createPattern(z,"repeat")},C.src="sand.webp";function B(){if(m(w(-l*.07,g+l*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,c,l),R.naturalWidth){let z=_s(c*1.62,l*2.9),I=z*R.naturalHeight/R.naturalWidth,M=x?.1+.04*Jn(p.s*.007):Me(.08+v*.32,-.46,.46);a.drawImage(R,(c-z)*(.5+M),g-.844*I,z,I)}for(let z=0;z<3;z++){a.beginPath(),a.moveTo(0,l);for(let I=0;I<c+32;I+=32){let M=I/l+v*.83+(x?p.s*.007:p.x*.003);a.lineTo(I,g+l*(.024*z+.023+.023*Jn(M*6+z*5)+.013*Jn(M*17+1.3*z)))}a.lineTo(c,l),a.fillStyle=["#da985e","#c18149","#e6a35c"][z],a.fill()}m(w(g-.13*l,g+.1*l,"#ffcc8c00","#ffd19a38","#ffc67500"),0,g-.13*l,c,.23*l)}function L(z,I,M){if(x)return[c*.51+(M-p.s)*b,T+(p.y-I)*b,b];let O=M-f;if(O<=.28)return null;let U=h/O;return[c*.5+(z-u)*U-h*v,g+(d-I)*U,U]}function J(z){return!p||z.s<p.s-2||z.s>p.s+240?null:L(z.x,z.y+2.91,z.s)?.slice(0,2)||null}function $(z){let I=ht(z),M=kt(z);for(let O of[-1,1]){let U=I+O*M,[V,N,H]=L(U,_e(U,z),z);V<-H||V>c+H||(m(it,V-.072*H,N-1.8*H,.144*H,1.8*H),m(yr,V-.085*H,N-1.56*H,.17*H,.38*H),m(bs,V-.085*H,N-1.84*H,.17*H,.31*H),z%48===0&&(m(it,V-.04*H,N-4.9*H,.08*H,3.46*H),y(bs,V,N-4.9*H,V+O*H,N-4.75*H,V+O*H,N-2.5*H,V,N-2.72*H),y(yr,V,N-4.26*H,V+O*H,N-4.11*H,V+O*H,N-3.46*H,V,N-3.61*H)))}}function ae(z){let I=ht(z),M=kt(z)+1,[O,U,V]=L(I,_e(I,z),z);a.save(),a.translate(O,U),a.scale(V,V),m(it,-M-.48,-9.8,M*2+.96,2.19),m(bs,-M-.48,-7.76,M*2+.96,.18);for(let N of[-1,1]){m(it,N*M-.48,-9.8,.96,11);for(let H=0;H<5;H++)m(bs,N*M-.48,-7+H*1.54,.96,.66);for(let H=0;H<7;H++)for(let ee=0;ee<4;ee++)(H+ee)%2&&m(yr,N*(M-.5*H)-.25,-9.8+ee*.51,.51,.51)}A(z===46?"DUST  RIOT":z===Vt?"FINISH":z/1e3+" KM",0,-8.12,1.71,yr),a.restore()}let ce=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],fe=!1;function se(z){let I=ht(z),M=kt(z),O=[],U=ao(p.x-I);for(let V of ce){let N=ao(V)<=16?V*M/16:V+Math.sign(V)*(M-16),H=I+(ao(V)===450?Math.sign(V)*_s(450,U+460):N);O.push(L(H,_e(H,z),z))}if(fe){let V=O[22],N=O[0],H=[];for(let ee of[-1,1]){let te=[O[11+ee*5]];for(let G=14;G<=246;G+=8){let Y=I+ee*G;te.push(L(Y,_e(Y,z),z))}te.push(ee<0?N:V),H.push(te)}O.bands=H}return O}function pe(z,I,M,O,U,V){let[N,H,ee]=z[M],[te,G,Y]=I[M];y(V,N+ee*O,H,N+ee*(O+U),H,te+Y*(O+U),G+.65,te+Y*O,G+.65)}function ge(z,I,M){let O=zi(z),U=ht(z),V=_e(U,z+1)-_e(U,z),N=Me((z-p.s)/270,0,.79);for(let H of I.bands?[-1,0,1]:[-1]){let ee=H<0?I:I.bands[H],te=H<0?M:M.bands[H];for(let G=H<0&&I.bands?6:0;G<(H<0&&I.bands?16:ee.length-1);G++){let[Y,W]=ee[G],[me,ye]=ee[G+1],[Ae,We]=te[G],[Z,we]=te[G+1];if(_s(Y,me,Ae,Z)<0||Qi(Y,me,Ae,Z)>c||Qi(W,ye,We,we)>l)continue;let Pe=H<0&&G>=6&&G<16,Be=me===Y?0:(ye-W)/(me-Y),Te=Me(V*-.54+Be*.31+(Pe?-.135:.003)+.032*Jn(G*.83+z*.034)+.03*_r(z),-.3,.17),be="rgb("+Kn(236+Te*121+O*3)+","+Kn(166+Te*144+O*51+N*24)+","+Kn(93+Te*106+O*84+N*40)+")";y(be,Y-.75,W-.35,me+.75,ye-.35,Z+.75,we+1,Ae-.75,We+1)}}if(D&&z-p.s<28&&I[11][1]<l&&M[11][1]>0){let H=(I[11][2]+M[11][2])*.5,ee=_s(.2,M[11][1]-I[11][1]);a.save(),a.beginPath();for(let[me,ye]of I)a.lineTo(me,ye);for(let me=M.length-1;me>=0;me--)a.lineTo(M[me][0],M[me][1]);a.clip(),a.globalCompositeOperation="overlay",a.globalAlpha=.52*(1-Me((z-p.s)/28,0,1));let te=c*.5-h*v-u%7*H,G=M[11][1]+z%7*ee,Y=H*7/512,W=ee*7/512;a.translate(te,G),a.scale(Y,W),m(D,-te/Y,-G/W,c/Y,l/W),a.restore()}if(z-p.s<95){for(let H of[8,11,14])for(let ee of[-1,1]){let te=1.02*ee+Jn(z*.023+H*.61)*.54;pe(I,M,H,te,.42,"#64371f37"),pe(I,M,H,te+.42,.081,"#ffe4a33f")}for(let H=0;H<(z-p.s<25?18:2);H++){let ee=7+Kn(_r(z*3+H)*9),[te,G,Y]=I[ee],W=_r(z+11*H)*3-.6;m(H%2?"#793c2833":"#ffe1a659",te+W*Y,G,.11*Y+.1,.022*Y+.35)}}if(z%5===0){let H=_r(z+3)>.5?1:-1,ee=U+H*(kt(z)+1+_r(z+2)*18),[te,G,Y]=L(ee,_e(ee,z),z),W=Y*(.22+_r(z)*1.25);te>-W&&te<c+W&&(E("#9f542a8c",te-W*.5,G,W*1.29,W*.18),y("#794736",te-W,G,te-.5*W,G-W*.71,te+W*.4,G-W*.82,te+W,G-.11*W,te+.47*W,G+W*.09),y("#c77d4f",te-.5*W,G-W*.71,te+.41*W,G-W*.83,te+W,G-.1*W,te-.03*W,G-.29*W))}z%16===0&&$(z),(z===46||z>0&&z<=Vt&&z%1e3===0)&&ae(z)}let de=[],q=[],K=0;function re(z){let I=z.round%2?1:-1,M=L(z.x+I*.98,z.y+1.77,z.s+1.26),O=L(z.x+z.dx,z.y+1.91+z.dy,z.s+z.beam);!M||!O||(_("#ff9424af",4,M[0],M[1],O[0],O[1]),_("#fff9b4",1.6,M[0],M[1],O[0],O[1]),E("#ffe05a",M[0],M[1],M[2]*.22),E(yr,M[0],M[1],M[2]*.13))}function oe(z,I){for(;K<z.spent.length;){let M=vt[z.spent[K++]];q.push({x:M.x,s:M.s,y:_e(M.x,M.s),t:0})}for(let M of z.list){let O=de[M.i]??={};if(M.wreck&&O.wreck!==M.wreck&&q.push({x:M.x,s:M.s,y:M.y,t:0,driver:!0}),M.det&&O.det!==M.det&&q.push({x:M.tx,s:M.ts,y:M.ty,t:0}),M.use&&O.use!==M.use&&M.used!==1&&q.push({x:M.ox,s:M.os,y:M.oy,t:0,kind:M.used}),M.used===1&&z.t-M.useT<.8){let U=Me((z.t-M.useT)/.8,0,1),V=L(M.ox+U*(M.tx-M.ox),M.oy+U*(M.ty-M.oy)+20*U*(1-U),M.os+U*(M.ts-M.os));V&&(E(it,V[0],V[1],V[2]*.24),E("#ff7821",V[0],V[1],V[2]*.17))}O.wreck=M.wreck,O.det=M.det,O.use=M.use}for(let M=q.length-1;M>=0;M--){let O=q[M],U=O.t+=I,V=O.kind===3?4:O.kind===2?.65:2.2;if(U>V){q.splice(M,1);continue}let N=L(O.x,O.y,O.s);if(!N)continue;let[H,ee,te]=N;if(a.save(),a.translate(H,ee),a.scale(te,te),a.globalAlpha=Me((V-U)*1.7,0,1),O.kind===2)a.beginPath(),a.ellipse(0,0,22*U,4*U,0,0,Qc*2),a.lineWidth=.145,a.strokeStyle="#de92ff",a.stroke();else{for(let G=0;G<16;G++){let Y=(1+_r(23*G))*Qi(1,.2+4*U),W=SS(G*2.4)*Y*1.2,me=-Y*(1+.6*Jn(G))-U*2,ye=a.createRadialGradient(W,me,0,W,me,Y*1.8);!O.kind&&U<.5+.18*_r(G)?(ye.addColorStop(0,"#fffadc"),ye.addColorStop(.38,"#ffb911"),ye.addColorStop(.72,"#fc4300bd")):(ye.addColorStop(0,"#26242bd9"),ye.addColorStop(.51,"#504b49b3")),ye.addColorStop(1,"#52453700"),E(ye,W,me,Y*1.8)}if(O.driver){a.translate(6*U,-1.3-_s(0,U*(10-6*U))),a.rotate(U*6),_(it,.36,0,-.3,0,.37),E(An,0,-.57,.22);for(let G of[-1,1])_(it,.145,0,-.21,G*.52,-.36,G*.73,.06),_(Zn,.18,0,.27,G*.32,.61,G*.46,1.02)}}a.restore()}}function he(z){let[I,M,O]=L(z.x,z.y,z.s),U=Bg[z.model],V=_e(z.x,z.s),N=L(z.x,V,z.s);if(I<-4*O||I>c+4*O||M<0||M>l+4*O)return;z.round&&(z.shot>.047&&z.ammo||!z.ammo&&z.shot>(z.fury?.68:1.58))&&re(z),a.save(),a.translate(...N.slice(0,2)),a.scale(O,O),a.globalAlpha=Me(.71-(z.y-V)*.11,.1,.7),E("#51291e",-.17,.015,1.87,.28),a.restore(),a.save(),a.translate(I,M),a.scale(O,O);let H=Me(z.roll,-.28,.28),ee=z.model===2?.21:z.model===1||z.model===3?-.12:0,te=Me((z.vx/_s(8,z.v)-v)*.58,-.33,.33),G=.27*z.land*Jn(z.land*14)+.025*Jn(z.s*1.9)-Qi(.13,z.air*.7);for(let W of[-1,1]){a.save(),a.translate(W*1.24,-.53-H*W),a.rotate(-H*.55),m(it,-.34,-.45,.68,.96),m(Zn,-.24,-.47,.49,.95);for(let me=0;me<10;me++){let ye=-.46+(z.s*.78+me*.1)%.98;y("#1a1a1e",-.35,ye,0,ye+.06,.35,ye,.35,ye+.064,0,ye+.117,-.35,ye+.064),_("#5f554a",.012,-.3,ye,0,ye+.06,.3,ye)}m("#c8995d6b",.26,-.41,.035,.82),a.restore(),_(it,.083,W*.35,-.45,W*1.29,-.51-H*W,W*.67,-1.05),_(An,.033,W*.35,-.47,W*1.29,-.53-H*W),_(it,.118,W*1.2,-.58-H*W,W*.76,-1.25+G);for(let me=0;me<7;me++){let ye=me/7;_(me%3?r(z):An,.044,W*(1.14-.44*ye),-.58-H*W*(1-ye)-ye*(.65-G),W*(1.25-.44*ye),-.65-H*W*(1-ye)-ye*(.65-G))}}a.translate(0,G),a.rotate(-H);for(let W of[-1,1])m(it,W*1.04-.115,-1.91,.23,.59),m(An,W*1.04-.089,-1.87,.178,.08),m("#cf8e27",W*1.04-.035,-1.7,.07,.037);if(t&&n){s(z,!1);for(let W of[-1,1]){let me=W*(t===1?.46:t===2?.164:.68);if(z.boost&&(y("#51e9ff",me-.09,-.81,me,.04+Jn(z.s)*.08,me+.09,-.81),y(yr,me-.05,-.81,me,-.32,me+.05,-.81)),z.ram>1.34&&z.dir===W){let ye=W*(1+2.6*Jn((1.8-z.ram)*6.82));m(Zn,0,-.89,ye,.16),m(U,ye-.19,-1.1,.38,.62)}}a.restore();return}let Y=-1.88-ee;m(it,-.88,-1.17,1.76,.74),y(U,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),y("#112934",-.83,-1.27,te-.69,Y,te+.69,Y,.83,-1.27),y("#275063",te-.67,Y,te+.4,Y,-.78,-1.28);for(let W of[-1,1])if(_(it,.1,.86*W,-1.13,te+W*.68,Y),_(it,.065,-.66*W,-1.25,te+W*.62,Y),_(An,.019,.89*W,-1.21,te+.71*W,Y),m(it,W*.83-.2,-1.15,.4,.22),m("#ff2312",W*.83-.16,-1.11,.32,.105),m("#ffc477",W*.83-.14,-1.1,.25,.026),E(An,W*.6,-.71,.133),E(it,W*.6,-.71,.097),z.boost&&(y("#51e9ff",W*.69,-.7,W*.6,-.12+Jn(z.s)*.08,W*.49,-.7),y(yr,W*.65,-.7,W*.6,-.32,W*.55,-.7)),z.ram>1.34&&z.dir===W){let me=W*(1+2.6*Jn((1.8-z.ram)*6.82));m(Zn,0,-.89,me,.16),m(U,me-.19,-1.1,.38,.62)}m(it,-.54,-1.23,1.08,.39);for(let W=-4;W<=4;W++)m(An,W*.107-.014,-1.17,.029,.27);if(m(Zn,-.84,-.61,1.68,.102),m(An,-.84,-.62,1.68,.028),m(it,te-.82,Y-.12,1.64,.17),m(U,te-.8,Y-.099,1.6,.084),m(Zn,te-.28,Y-.36,.56,.27),m(it,te-.21,Y-.31,.42,.17),m(z.ammo?"#51e6f2":bs,te-.12,Y-.24,.24,.061),[1,3,4].includes(z.model)){for(let W of[-1,1])m(W===1?Zn:it,W*.72,-1.64,.084,.33);m(it,-1.18,-1.76,2.36,.17),m(U,-1.16,-1.75,2.32,.064)}m("#142535",-.28,-1.62,.56,.34),A(zg[z.model],0,-1.33,.33,yr),_(An,.018,-.86,-1.37,-.22,-1.37),_("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let W of[-1,1]){_(it,.032,W*.49,-.48,W*.79,-.78,W*1.11,-.78),_(An,.025,W*.53,-.48,W*.83,-.78),m("#e13a09",W*.84-.15,-1.04,.29,.032),m(Zn,te+W*.72-.06,Y-.17,.12,.088);for(let me=0;me<4;me++)E(An,W*(.31+.08*me),-.53,.017)}if(_(it,.022,.82,-1.29,.97,-2.72),y(bs,.97,-2.72,1.51+Jn(z.s*.54)*.07,-2.49,.94,-2.38),z.model===0||z.model===2){a.save(),a.translate(0,-1.03),a.scale(1,.67);let W=w(-.5,.46,"#4f4842","#18181c","#352f2b");E(W,0,0,.49);for(let me=0;me<24;me++)a.rotate(Qc/12),m(me%2?"#242429":"#393736",-.047,-.507,.093,.075);E(Zn,0,0,.31),E(it,0,0,.253);for(let me=0;me<8;me++)a.rotate(Qc/4),_(An,.023,0,0,0,.227);E("#676157",0,0,.112),E(it,0,0,.059);for(let me of[-1,1])_("#a0804e",.04,-.42,me*.41,.42,-me*.41);a.restore()}z.hit>.29&&(a.globalAlpha=.3,m("#ff5d0a",-.91,-1.26,1.82,.61)),a.restore()}function j(z){let[I,M,O]=L(z.x,z.y,z.s),U=Bg[z.model];a.save(),a.translate(I,M),a.scale(O,O),a.rotate(-z.pitch);let V=.42*z.land*Jn(z.land*14);for(let N of[-1,1]){let H=1.45*N;_(it,.12,H,-.58,N*.62,-1.29+V);for(let ee=0;ee<7;ee++)_(ee%3?r(z):An,.06,H-N*(ee*.11),-.66-ee*(.1-V/7),H-N*(ee*.11+.11),-.51-ee*(.1-V/7))}a.save(),a.translate(0,V),t&&n?s(z,!0):(y(it,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),y("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),_(it,.07,-.59,-1.96,.24,-1.34),y(U,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),y(it,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),_(An,.06,-.91,-.69,.83,-.69),m(U,-.86,-2.09,1.38,.092),m(Zn,-.42,-2.31,.59,.23),m(it,0,-2.29,1.05,.126),m(yr,1.93,-1.2,.209,.122),m(bs,-1.91,-1.28,.14,.12),_(it,.026,-1.41,-1.14,-1.55,-2.93),y(bs,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),A(zg[z.model],-.21,-.94,.41,yr)),a.restore();for(let N of[-1,1]){a.save(),a.translate(N*1.45,-.56+Qi(.1,z.air)),a.rotate(z.s*1.7),E(it,0,0,.58),E(Zn,0,0,.47),E(it,0,0,.41),E(U,0,0,.32),E(it,0,0,.27);for(let H=0;H<18;H++)a.rotate(Qc/9),m("#363338",-.079,-.61,.164,.08),H%2===0&&_(An,.028,0,0,0,.26);E(U,0,0,.088),a.restore()}a.restore()}let Q=[],F=[];function ve(z,I){let M=z.land>.19&&z.land>(F[z.i]||0)+.035;if(F[z.i]=z.land,!I||z.v<2||z.air>.06)return;let O=ao(z.s-p.s)<16,U=(1-zi(z.s)*.52)*(.23+z.v/43+ao(z.steer)*.6),V=M?O?95:13:Kn(Ui()+I*(O?122:25)*U);for(let N=0;N<V;N++){let H=Ui()>.5?1:-1,ee=O&&Ui()<.69,te=(M?8.8:4.2*U)*Ui(),G=z.x+H*1.23,Y=z.s-1.38+Ui()*.39;Q.push({x:G,s:Y,y:_e(G,Y)+.15,vx:z.vx*.37+H*(1+te),vy:te*(ee?1:.38),vs:x?z.v*(M?.54:.34)-Ui()*5:-Ui()*3,t:0,r:ee?.014+Ui()*.045:.72+Ui()*.66,grit:ee})}}function xe(z){let I=[];for(let M of Q){if(M.t+=z,M.t>1.24||M.s<p.s-36||M.grit&&M.y<_e(M.x,M.s))continue;M.x+=M.vx*z,M.y+=M.vy*z,M.s+=M.vs*z,M.vy-=z*(M.grit?9.81:1.25);let O=L(M.x,M.y,M.s);if(!O||M.s>p.s+164)continue;I.push(M);let[U,V,N]=O,H=N*(M.r+(M.grit?0:M.t*2.51));V-H>l||U+H<0||U-H>c||(M.grit?(a.globalAlpha=.8*(1-M.t/1.24),E("#8a441e",U,V,Qi(2.2,H*.47),Qi(1.5,H*.3))):(a.globalAlpha=(1-M.t/1.24)**2*(x?.57:.42),a.drawImage(P,U-H,V-H,2*H,2*H)))}Q=I,a.globalAlpha=1}function De(z){let I=_s(0,z.y-_e(z.x,z.s));b=Qi(c/10.6,l/(7.25+.8*I)),T=l*(.68-.36*Me(I/8,0,1)),g=l*.49-I*b*.29,B();let M=c/b;for(let O=Kn(z.s-M);O<=z.s+M;O++){let U=L(z.x,_e(z.x,O),O),V=L(z.x,_e(z.x,O+1),O+1),N=(U[1]-V[1])/b,H=Me(N*1.9,-.75,.75);y("rgb("+Kn(232+22*H)+","+Kn(156+38*H)+","+Kn(75+31*H)+")",U[0]-.6,U[1],V[0]+.6,V[1],V[0]+.6,l,U[0]-.6,l),_("#ffdb8d",2,U[0],U[1],V[0],V[1]);for(let ee=1;ee<16;ee++){let te=_r(O+ee*2.16);m(ee%2?"#893d272c":"#ffcd7888",U[0]+te*b,U[1]+(V[1]-U[1])*te+_r(O*ee*.06)*l*.44,b*.062,1.6)}}if(D){a.save(),a.globalCompositeOperation="overlay",a.globalAlpha=.5;let O=b*8/512,U=z.s%8*b;a.translate(-U,T),a.scale(O,O*.43),m(D,U/O,0,c/O,(l-T)/(O*.43)),a.restore()}E("#59311d6e",c*.51,T+I*b,b*2.4,b*.092),j(z)}function Re(z){let I=L(z.x,_e(z.x,z.s),z.s);if(!I)return;let[M,O,U]=I;if(M<-U*3||M>c+U*3||O<-U*4)return;let V={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[z.kind],N=Me((z.s-p.s)*.014,1,2.5);if(a.save(),a.translate(M,O),a.scale(U,U),E("#491c1088",0,.04,1.45,.22),V){m(V+"33",-.49,-6,.98,5),m(it,-.8,-1.35,1.6,1.35);for(let H of[-1,1])m(Zn,H*.66-.07,-1.33,.14,1.28),m(V,H*.49-.035,-1.27,.07,1.16);m(V,-.81,-1.3,1.62,.14),E(it,0,-2.4*N,.75*N),E(V,0,-2.4*N,.68*N),A({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[z.kind],0,-2.09*N,.87*N,it)}else{if(z.kind==="tires")for(let H=0;H<3;H++)m(H===1?"#38373a":it,-.85,-.36*(H+1),1.7,.33),E(Zn,0,-.36*(H+1),.85,.079);else if(z.kind==="barrel"){m("#a44129",-.56,-1.24,1.12,1.24),E(Zn,0,-1.24,.56,.1);for(let H of[.3,.93])m(An,-.58,-H,1.16,.09)}else{m("#42342f",-1,-.94,2,.94),m(Zn,-.66,-1.22,1,.42);for(let H=-3;H<=3;H++)m(An,H*.19,-.87,.06,.74)}y("#ffc756",0,-2.83*N,.73*N,-1.53*N,-.73*N,-1.53*N),A("!",0,-1.71*N,.91*N,it)}a.restore()}function Ue(z){for(let I of[-1,1]){let M=ht(z.s)+I*kt(z.s),O=L(M,_e(M,z.s),z.s);if(!O)continue;let[U,V,N]=O;m(it,U-.12*N,V-4*N,.24*N,4*N),m("#ffbb26",U-.65*N,V-4*N,1.3*N,2.3*N);for(let H of[3.8,3])_(it,N*.24,U-.54*N,V-(H-.52)*N,U,V-H*N),_(it,N*.24,U,V-H*N,U+.54*N,V-(H-.52)*N)}}function Ce(z,I,M){let O=M===3?18:M===1?13.8:M===4?7.8:10.25,U=M===3?2.68:M===1?6.18:M===4?3.13:4.15;h=M===3?Qi(c*1.66,l*2.18):Qi(c*.89,l*.93)*(1-I.v*.00155-I.boost*.041),u=I.x-O*v,f=I.s-O;let V=Me(I.pitch,-.25,.24)*.56;d=_s(I.y+U-V*O,_e(u,f)+1.6),g=l*(M===3?.75:.787)-(d-I.y)*h/O,B();let N=z.list.filter(te=>!te.out&&!te.reboot&&te.s>f+2.4&&te.s<p.s+278&&(!te.done||te===I)).sort((te,G)=>te.s-G.s);if(!z.test){for(let te=I.cursor;te<vt.length&&vt[te].s-I.s<210;te++)z.spent.includes(te)||N.push(vt[te]);for(let[te,,G]of ei){let Y=te-G*.57;Y>I.s-5&&Y<I.s+212&&N.push({kind:"jump",s:Y})}N.sort((te,G)=>te.s-G.s)}fe=ao(I.x-ht(I.s))>12;let H=Kn(I.s+280),ee=se(H);for(let te=H-1;te>f+.29;te--){let G=te-I.s,Y=G>130?8:G>60?4:G>24?2:1;if(te%Y&&te!==46)continue;let W=se(te);for(ge(te,ee,W),ee=W;N.length&&N[N.length-1].s>=te;){let me=N.pop();me.kind==="jump"?Ue(me):me.kind?Re(me):he(me)}}}function Se(z,I,M,O){t=z.series||0,c=innerWidth,l=innerHeight;let U=Qi(devicePixelRatio,1.6,2048/c);(o.width!==Kn(c*U)||o.height!==Kn(l*U))&&(o.width=Kn(c*U),o.height=Kn(l*U)),a.setTransform(U,0,0,U,0,0),p=I,x=O===2,v+=(Math.tan(I.yaw*.89)-v)*(1-Math.exp(-M*7.2)),h=l*.91,a.save(),x?De(I):Ce(z,I,O);for(let N of z.list)!N.out&&!N.reboot&&(!x||N===I)&&ao(N.s-I.s)<125&&ve(N,M);xe(M),x||oe(z,M);let V=a.createRadialGradient(c*.5,l*.48,l*.25,c*.5,l*.48,Math.hypot(c,l)*.55);V.addColorStop(0,"#06101d00"),V.addColorStop(1,"#07101c55"),m(V,0,0,c,l),a.restore()}function Je(){de.length=q.length=K=0,v=0,Q=[],F=[],p=null}return{draw:Se,project:J,reset:Je}}var Tp=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return MS(e).buffer}};function MS(i){let e=0;for(let r of i)e+=r.byteLength;let t=new Uint8Array(e),n=0;for(let r of i){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,n),n+=r.byteLength}return t}function Ap(i){return new wp(i).unpack()}function Cp(i){let e=new Ep,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var wp=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,r="",s,o;for(;n<e;)s=t[n],s<160?(o=s,n++):(s^192)<32?(o=(s&31)<<6|t[n+1]&63,n+=2):(s^224)<16?(o=(s&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(s&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Ep=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>n(r+1)):n(r+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),r=e/2**n-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|n+1023<<20|s/o&1048575,c=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let o=t[s];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Tp,this._textEncoder=new TextEncoder}};var Hg=!0,Wg=!0;function Ua(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function br(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){el("Unable to polyfill events");return}let r=i.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,c){if(a!==e)return s.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),s.apply(this,[a,l])};let o=r.removeEventListener;r.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function Xg(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Hg=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function qg(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Wg=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function el(){if(typeof window=="object"){if(Hg)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function ka(i,e){Wg&&console.warn(i+" is deprecated, please use "+e+" instead.")}function Yg(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(n){let r=parseInt(n.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Ua(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Ua(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Ua(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=Ua(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Gg(i){return Object.prototype.toString.call(i)==="[object Object]"}function Pp(i){return Gg(i)?Object.keys(i).reduce(function(e,t){let n=Gg(i[t]),r=n?Pp(i[t]):i[t],s=n&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):i}function Rp(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Rp(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(r=>{Rp(i,i.get(r),t)})}))}function Ip(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Rp(i,a,r)})}),r}var ju={};xl(ju,{fixNegotiationNeeded:()=>Np,shimAddTrackRemoveTrack:()=>Fp,shimAddTrackRemoveTrackWithNative:()=>Zg,shimGetSendersWithDtmf:()=>Up,shimGetUserMedia:()=>Ju,shimMediaStream:()=>Dp,shimOnTrack:()=>Lp,shimPeerConnection:()=>Ku,shimSenderReceiverGetStats:()=>kp});var $g=el;function Ju(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},r=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(g=>g.kind==="videoinput");let d=f.find(g=>u.some(v=>g.label.toLowerCase().includes(v)));return!d&&f.length&&u.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=n(a.video),$g("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return $g("chrome: "+JSON.stringify(a)),c(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){r(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(s(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(s(h))))}}}function Dp(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Lp(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):o={track:s.track};let a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.id):o={track:s};let a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else br(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Up(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=r.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],n.apply(this,[s]),s.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function kp(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let r=i.RTCPeerConnection.prototype.addTrack;r&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=r.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Ip(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let s=n.apply(this,[]);return s.forEach(o=>o._pc=this),s}),br(i,"track",r=>(r.receiver._pc=r.srcElement,r)),i.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(o=>Ip(o,s.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let r=arguments[0],s,o,a;return this.getSenders().forEach(c=>{c.track===r&&(s?a=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(o?a=!0:o=c),c.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Zg(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function Fp(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Zg(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(d=>d.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};let r=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(v=>v===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let v=new i.MediaStream([h]);this._streams[u.id]=v,this._reverseStreams[v.id]=u,this.addStream(v)}return this.getSenders().find(v=>v.track===h)};function s(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],g=l._streams[d.id];u=u.replace(new RegExp(g.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],g=l._streams[d.id];u=u.replace(new RegExp(d.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=i.RTCPeerConnection.prototype[l],u={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{let v=s(this,g);f[0].apply(null,[v])},g=>{f[1]&&f[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>s(this,g))}};i.RTCPeerConnection.prototype[l]=u[l]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:s(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(v=>h.track===v)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Ku(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]})}function Np(i,e){e.version>102||br(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var tf={};xl(tf,{shimAddTransceiver:()=>Wp,shimCreateAnswer:()=>Yp,shimCreateOffer:()=>qp,shimGetDisplayMedia:()=>Jg,shimGetParameters:()=>Xp,shimGetStats:()=>Bp,shimGetUserMedia:()=>Qu,shimOnTrack:()=>Op,shimPeerConnection:()=>ef,shimRTCDataChannel:()=>Hp,shimReceiverGetStats:()=>Vp,shimRemoveStream:()=>Gp,shimSenderGetStats:()=>zp});function Qu(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){ka("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Jg(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Op(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ef(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]}))}function Bp(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[s||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function zp(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Vp(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n}),br(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Gp(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){ka("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function Hp(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function Wp(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(s){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Xp(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function qp(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Yp(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var nf={};xl(nf,{shimAudioContext:()=>t0,shimCallbacksAPI:()=>Jp,shimConstraints:()=>Kg,shimCreateOfferLegacy:()=>e0,shimGetUserMedia:()=>Kp,shimLocalStreamsAPI:()=>$p,shimRTCIceServerUrls:()=>jp,shimRemoteStreamsAPI:()=>Zp,shimTrackEventTransceiver:()=>Qp});function $p(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(r=>e.call(this,r,n)),n.getVideoTracks().forEach(r=>e.call(this,r,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function Zp(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(s)>=0)return;n._remoteStreams.push(s);let o=new Event("addstream");o.stream=s,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function Jp(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=n.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function Kp(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>n(Kg(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,r,s){e.mediaDevices.getUserMedia(n).then(r,s)}.bind(e))}function Kg(i){return i&&i.video!==void 0?Object.assign({},i,{video:Pp(i.video)}):i}function jp(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,r){if(n&&n.iceServers){let s=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(ka("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(n.iceServers[o])}n.iceServers=s}return new e(n,r)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Qp(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function e0(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function t0(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var r0={};xl(r0,{removeExtmapAllowMixed:()=>of,shimAddIceCandidateNullOrEmpty:()=>rl,shimConnectionState:()=>sf,shimMaxMessageSize:()=>nl,shimParameterlessSetLocalDescription:()=>sl,shimRTCIceCandidate:()=>tl,shimRTCIceCandidateRelayProtocol:()=>rf,shimSendThrowTypeError:()=>il});var Fa=F0(i0());function tl(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let r=new e(n),s=Fa.default.parseCandidate(n.candidate);for(let o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,br(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function rf(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||br(i,"icecandidate",e=>{if(e.candidate){let t=Fa.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function nl(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=Fa.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=Fa.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},r=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=Fa.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=n(arguments[0]),l=r(c),h=s(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function il(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let o=r.send;r.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let s=n.apply(this,arguments);return t(s,this),s},br(i,"datachannel",r=>(t(r.channel,r.target),r))}function sf(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function of(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&r instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function rl(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function sl(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var TS=F0(i0());function jg({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=el,n=Yg(i),r={browserDetails:n,commonShim:r0,extractVersion:Ua,disableLog:Xg,disableWarnings:qg,sdp:TS};switch(n.browser){case"chrome":if(!ju||!Ku||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=ju,rl(i,n),sl(i,n),Ju(i,n),Dp(i,n),Ku(i,n),Lp(i,n),Fp(i,n),Up(i,n),kp(i,n),Np(i,n),tl(i,n),rf(i,n),sf(i,n),nl(i,n),il(i,n),of(i,n);break;case"firefox":if(!tf||!ef||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=tf,rl(i,n),sl(i,n),Qu(i,n),ef(i,n),Bp(i,n),Op(i,n),Gp(i,n),zp(i,n),Vp(i,n),Hp(i,n),Wp(i,n),Xp(i,n),qp(i,n),Yp(i,n),tl(i,n),sf(i,n),nl(i,n),il(i,n);break;case"safari":if(!nf||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=nf,rl(i,n),sl(i,n),jp(i,n),e0(i,n),Jp(i,n),$p(i,n),Zp(i,n),Qp(i,n),Kp(i,n),t0(i,n),tl(i,n),rf(i,n),nl(i,n),il(i,n),of(i,n);break;default:t("Unsupported browser!");break}return r}var wS=jg({window:typeof window>"u"?void 0:window}),s0=wS;function lo(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var cf=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,r=Math.ceil(n/this.chunkedMTU),s=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:s,data:c,total:r};t.push(l),o=a,s++}return this._dataCount++,t}}};function ES(i){let e=0;for(let r of i)e+=r.byteLength;let t=new Uint8Array(e),n=0;for(let r of i)t.set(r,n),n+=r.byteLength;return t}var o0=s0.default||s0,ol=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return o0.browserDetails.browser}getVersion(){return o0.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=o0.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},AS=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),ex=()=>Math.random().toString(36).slice(2),Qg={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},a0=class extends cf{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(r){r.target&&t(r.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Qg,this.browser=ol.getBrowser(),this.browserVersion=ol.getVersion(),this.pack=Cp,this.unpack=Ap,this.supports=(function(){let t={browser:ol.isBrowserSupported(),webRTC:ol.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(Qg),t.audioVideo=!0;let r;try{r=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!ol.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=AS,this.randomToken=ex}},oi=new a0,CS="PeerJS: ";var c0=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[CS,...t];for(let r in n)n[r]instanceof Error&&(n[r]="("+n[r].name+") "+n[r].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Ve=new c0,g0={},RS=Object.prototype.hasOwnProperty,jn="~";function cl(){}Object.create&&(cl.prototype=Object.create(null),new cl().__proto__||(jn=!1));function PS(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function tx(i,e,t,n,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new PS(t,n||i,r),o=jn?jn+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],s]:i._events[o].push(s):(i._events[o]=s,i._eventsCount++),i}function af(i,e){--i._eventsCount===0?i._events=new cl:delete i._events[e]}function zn(){this._events=new cl,this._eventsCount=0}zn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)RS.call(t,n)&&e.push(jn?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};zn.prototype.listeners=function(e){var t=jn?jn+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,s=n.length,o=new Array(s);r<s;r++)o[r]=n[r].fn;return o};zn.prototype.listenerCount=function(e){var t=jn?jn+e:e,n=this._events[t];return n?n.fn?1:n.length:0};zn.prototype.emit=function(e,t,n,r,s,o){var a=jn?jn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,r),!0;case 5:return c.fn.call(c.context,t,n,r,s),!0;case 6:return c.fn.call(c.context,t,n,r,s,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,d;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,n);break;case 4:c[u].fn.call(c[u].context,t,n,r);break;default:if(!h)for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c[u].fn.apply(c[u].context,h)}}return!0};zn.prototype.on=function(e,t,n){return tx(this,e,t,n,!1)};zn.prototype.once=function(e,t,n){return tx(this,e,t,n,!0)};zn.prototype.removeListener=function(e,t,n,r){var s=jn?jn+e:e;if(!this._events[s])return this;if(!t)return af(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!n||o.context===n)&&af(this,s);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||r&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[s]=c.length===1?c[0]:c:af(this,s)}return this};zn.prototype.removeAllListeners=function(e){var t;return e?(t=jn?jn+e:e,this._events[t]&&af(this,t)):(this._events=new cl,this._eventsCount=0),this};zn.prototype.off=zn.prototype.removeListener;zn.prototype.addListener=zn.prototype.on;zn.prefixed=jn;zn.EventEmitter=zn;g0=zn;var ho={};lo(ho,"ConnectionType",()=>Ms);lo(ho,"PeerErrorType",()=>tn);lo(ho,"BaseConnectionErrorType",()=>l0);lo(ho,"DataConnectionErrorType",()=>x0);lo(ho,"SerializationType",()=>pf);lo(ho,"SocketEventType",()=>Ss);lo(ho,"ServerMessageType",()=>Bn);var Ms=(function(i){return i.Data="data",i.Media="media",i})({}),tn=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),l0=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),x0=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),pf=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Ss=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),Bn=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),nx="1.5.5",h0=class extends g0.EventEmitter{constructor(e,t,n,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+r+"peerjs?key="+s}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+nx),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Ve.log("Server message received:",s)}catch{Ve.log("Invalid server message",r.data);return}this.emit(Ss.Message,s)},this._socket.onclose=r=>{this._disconnected||(Ve.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Ss.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ve.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ve.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:Bn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Ss.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},lf=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Ms.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(n.label,r);n._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ve.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Ve.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ve.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:Bn.Candidate,payload:{candidate:o.candidate,type:r,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ve.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(l0.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ve.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(l0.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ve.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ve.log("Listening for data channel"),e.ondatachannel=o=>{Ve.log("Received data channel");let a=o.channel;s.getConnection(t,n)._initializeDataChannel(a)},Ve.log("Listening for remote stream"),e.ontrack=o=>{Ve.log("Received remote stream");let a=o.streams[0],c=s.getConnection(t,n);if(c.type===Ms.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ve.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,r=this.connection.dataChannel;r&&(n=!!r.readyState&&r.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);Ve.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ve.log("Set localDescription:",n,`for:${this.connection.peer}`);let r={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Ms.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:Bn.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(tn.WebRTC,r),Ve.log("Failed to setLocalDescription, ",r))}}catch(n){t.emitError(tn.WebRTC,n),Ve.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();Ve.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ve.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:Bn.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(tn.WebRTC,r),Ve.log("Failed to setLocalDescription, ",r)}}catch(n){t.emitError(tn.WebRTC,n),Ve.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,r=this.connection.provider;Ve.log("Setting remote description",t);let s=this;try{await n.setRemoteDescription(t),Ve.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(tn.WebRTC,o),Ve.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ve.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ve.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(tn.WebRTC,t),Ve.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ve.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ve.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Ve.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},hf=class extends g0.EventEmitter{emitError(e,t){Ve.error("Error:",t),this.emit("error",new u0(`${e}`,t))}},u0=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},uf=class extends hf{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},ff=class i extends uf{static#e=this.ID_PREFIX="mc_";get type(){return Ms.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||i.ID_PREFIX+oi.randomToken(),this._negotiator=new lf(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ve.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ve.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ve.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case Bn.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case Bn.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Ve.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ve.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let r of n)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},f0=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${n}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",nx),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ve.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==oi.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===oi.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ve.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},df=class i extends uf{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Ms.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||i.ID_PREFIX+ex(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new lf(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ve.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ve.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ve.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(x0.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Bn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Bn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ve.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},ll=class extends df{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>df.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ve.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},al=class extends ll{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new cf,this.serialization=pf.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Ap(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let r=ES(n.data);this._handleDataMessage({data:r})}}_send(e,t){let n=Cp(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ve.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},d0=class extends ll{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=pf.None}},p0=class extends ll{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=oi.chunkedMTU){this.emitError(x0.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=pf.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var m0=class i extends hf{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:d0,json:p0,binary:al,"binary-utf8":al,default:al},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:oi.CLOUD_HOST,port:oi.CLOUD_PORT,path:"/",key:i.DEFAULT_KEY,token:oi.randomToken(),config:oi.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==oi.CLOUD_HOST?this._options.secure=oi.isSecure():this._options.host==oi.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ve.setLogFunction(this._options.logFunction),Ve.logLevel=this._options.debug||0,this._api=new f0(t),this._socket=this._createServerConnection(),!oi.supports.audioVideo&&!oi.supports.data){this._delayedAbort(tn.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!oi.validateId(n)){this._delayedAbort(tn.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(tn.ServerError,r))}_createServerConnection(){let e=new h0(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Ss.Message,t=>{this._handleMessage(t)}),e.on(Ss.Error,t=>{this._abort(tn.SocketError,t)}),e.on(Ss.Disconnected,()=>{this.disconnected||(this.emitError(tn.Network,"Lost connection to server."),this.disconnect())}),e.on(Ss.Close,()=>{this.disconnected||this._abort(tn.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,r=e.src;switch(t){case Bn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Bn.Error:this._abort(tn.ServerError,n.msg);break;case Bn.IdTaken:this._abort(tn.UnavailableID,`ID "${this.id}" is taken`);break;case Bn.InvalidKey:this._abort(tn.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Bn.Leave:Ve.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case Bn.Expire:this.emitError(tn.PeerUnavailable,`Could not connect to peer ${r}`);break;case Bn.Offer:{let s=n.connectionId,o=this.getConnection(r,s);if(o&&(o.close(),Ve.warn(`Offer received for existing Connection ID:${s}`)),n.type===Ms.Media){let c=new ff(r,this,{connectionId:s,_payload:n,metadata:n.metadata});o=c,this._addConnection(r,o),this.emit("call",c)}else if(n.type===Ms.Data){let c=new this._serializers[n.serialization](r,this,{connectionId:s,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(r,o),this.emit("connection",c)}else{Ve.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(s);for(let c of a)o.handleMessage(c);break}default:{if(!n){Ve.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=n.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):Ve.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ve.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(tn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Ve.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(tn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ve.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new ff(e,this,{...n,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Ve.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let r of n)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ve.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ve.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ve.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ve.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ve.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(tn.ServerError,t))}};var ix=m0;var yt=i=>document.getElementById(i),IS="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",mf=i=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>IS[e%32]).join(""),sx=i=>typeof i=="string"?i.replace(/[^a-zA-Z0-9 _.-]/g,"").trim().slice(0,14):"",v0=i=>({name:sx(i?.name)||"Racer",model:Number.isInteger(i?.model)&&Oi[i.model]?i.model:0}),xf="x s y v vx vy yaw steer pitch roll air land charge boost hp hit shield shot ram dir beam dx dy kos done reboot reset bot cursor lives out nitro fury event flash round ammo target wreck launchV launchX slot ttl jam use used useT det ox oy os tx ty ts fogT fx fs".split(" "),DS=xf.concat("cut"),y0=i=>i.royale?DS:xf,LS=xf.indexOf("done"),US=xf.indexOf("out"),rx=i=>({type:"frame",spent:i.spent.slice(),t:i.t,royale:!!i.royale,nextCut:i.nextCut||0,lastCut:i.lastCut?[i.lastCut.i,i.lastCut.s,i.lastCut.t]:null,data:i.list.map(e=>y0(i).map(t=>Math.round((e[t]??0)*1e3)))}),kS=i=>Number.isFinite(i.t)&&Array.isArray(i.spent)&&i.spent.length<=vt.length&&i.spent.every(e=>Number.isInteger(e)&&vt[e]?.kind==="barrel")&&(!i.royale||Number.isInteger(i.nextCut)&&i.nextCut>=1e3&&i.nextCut<=12e3&&(i.lastCut===null||Array.isArray(i.lastCut)&&i.lastCut.length===3&&Number.isInteger(i.lastCut[0])&&i.lastCut[0]>=0&&i.lastCut[0]<10&&Number.isFinite(i.lastCut[1])&&Number.isFinite(i.lastCut[2])))&&Array.isArray(i.data)&&i.data.length>=2&&i.data.length<=10&&i.data.every(e=>Array.isArray(e)&&e.length===y0(i).length&&e.every(t=>Number.isSafeInteger(t)&&Math.abs(t)<1e9)),FS="Keep this tab open until everyone finishes.",NS={full:"All 10 seats are taken.",racing:"This race has already started.",left:"The host closed the room."},gf=class{constructor({show:e,launch:t,quit:n,model:r,series:s=()=>0,notice:o}){Object.assign(this,{show:e,launch:t,quit:n,model:r,series:s,notice:o}),globalThis.addEventListener?.("pagehide",()=>this.close())}open(e="",t=""){this.close(),this.show(`<h3><em></em>Multiplayer</h3>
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
      <p>Up to 10 drivers. The host picks the vehicle class in the garage. Each driver keeps their selected slot. Online rooms use PeerJS and a direct browser connection.</p>`),yt("netInfo").textContent=e,e&&(yt("netInfo").style.color="#ff9657"),yt("driverName").value=this.name||"Driver "+mf(3),yt("roomKey").value=t,yt("createRoom").onclick=()=>this.connect(!0,mf(6)),yt("joinForm").onsubmit=n=>{n.preventDefault();let r=yt("roomKey").value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(r)){yt("netInfo").textContent="Enter the six-character code from your host.",yt("roomKey").focus();return}this.connect(!1,r)}}connect(e,t){this.name=sx(yt("driverName").value)||"Driver "+mf(3);let n=v0({name:this.name,model:this.model()});this.close();let r=this.session={host:e,code:t,me:n,series:Ef(this.series()),royale:e,seed:e?crypto.getRandomValues(new Uint32Array(1))[0]:0,id:e?"host":mf(16),key:"dustriot-v4-"+t,links:new Map,drivers:[n],index:0,created:performance.now(),frames:[],pedals:[],keys:new Array(10).fill(0),acc:0,sendIn:0,status:"Connecting online\u2026"},s=globalThis.location?.protocol==="https:"?location.origin+location.pathname+"#room="+t:"";if(this.show(`<h3><em></em>${e?"Race room":"Join race"}</h3>
      <div class="line" style="flex-wrap:wrap"><div id="code" style="user-select:all"></div>
       <div style="display:flex;gap:6px;font-size:13px"><button id="copy">Copy code</button>
       ${s?'<button id="copyInvite" style="padding:10px">Copy invite</button>':""}</div>
      </div>
      ${e?'<div class="tabs" role="group" aria-label="Race mode" style="margin-top:14px;gap:8px"><button type="button" id="roomRoyale">Battle royale</button><button type="button" id="roomRace">Standard race</button></div>':'<h4 id="roomMode"></h4>'}
      <p id="modeHelp"></p>
      <p id="netStatus" role="status">Looking for the host\u2026</p>
      <div id="drivers"></div>
      <p id="netHelp"></p>
      ${e?'<button id="launchRoom" class="big primary">Start race</button>':""}`),yt("code")&&(yt("code").textContent=t),s&&yt("copyInvite")&&(yt("copyInvite").onclick=async o=>{let a=o.currentTarget;try{await navigator.clipboard.writeText(s),a.textContent="Copied"}catch{if(r!==this.session||r.sim)return;let c=yt("inviteUrl");c||(c=document.createElement("input"),c.id="inviteUrl",c.readOnly=!0,c.setAttribute("aria-label","Select and copy room link"),yt("netStatus").before(c)),c.value=s,c.select(),a.textContent="Ctrl / \u2318 C"}}),yt("copy").onclick=async o=>{let a=o.currentTarget;try{await navigator.clipboard.writeText(t),a.textContent="Copied"}catch{let c=document.createRange();c.selectNodeContents(yt("code"));let l=getSelection();l.removeAllRanges(),l.addRange(c),a.textContent="Ctrl / \u2318 C"}},e){for(let o of["roomRace","roomRoyale"])yt(o)&&(yt(o).onclick=()=>{r.sim||r!==this.session||(r.royale=o==="roomRoyale",this.roster(r))});yt("launchRoom").onclick=()=>{r.sim||r!==this.session||(this.roster(r,!0),this.begin(r))},this.roster(r)}r.timer=setInterval(()=>this.heartbeat(r),500);try{r.channel=new BroadcastChannel(r.key),r.channel.onmessage=({data:o})=>{if(r!==this.session||o?.to!==r.id||typeof o.from!="string")return;let a=o.from;e&&/^[A-Z2-9]{16}$/.test(a)&&o.body?.type==="hello"&&r.links.size<20&&!r.links.has(a)&&this.link(r,a,null);let c=r.links.get(a);c&&!c.conn&&this.receive(r,c,o.body)}}catch{}e?this.network(r):(r.channel&&this.link(r,"host",null),r.dial=setTimeout(()=>{!r.connected&&r===this.session&&this.network(r)},r.channel?650:0))}network(e){let t=()=>{e!==this.session||e.sim||(e.host?(e.status="Online unavailable. Only tabs in this browser can join.",!e.channel&&!e.links.size?this.open("Could not open a room. Try a different browser or network."):this.display(e)):e.connected||this.open("Room unreachable. Check the code and internet connection, then retry.",e.code))};try{let n=e.peer=new ix(e.host?e.key:void 0,{debug:0,secure:!0});n.on("error",r=>{if(e===this.session){if(e.host&&r.type==="unavailable-id"&&!e.sim)return this.open("That code is taken. Please create a new room.");(!e.host||!n.open)&&t()}}),n.on("disconnected",t),n.on("connection",r=>{if(e!==this.session||!e.host||e.links.size>=20){r.close();return}this.link(e,r.connectionId,r)}),n.on("open",()=>{if(e===this.session){if(e.host)e.status="Online room \u2022 Share the code with friends.",this.display(e);else if(!e.connected)try{let r=n.connect(e.key,{serialization:"json",reliable:!0});r?this.link(e,"host",r):t()}catch{t()}}})}catch{t()}}link(e,t,n){let r={id:t,conn:n,last:performance.now(),send:o=>{if(n){if(!n.open||o.type==="frame"&&n.dataChannel?.bufferedAmount>24e3)return;try{n.send(o)}catch{}}else e.channel.postMessage({from:e.id,to:t,body:o})}};e.links.set(t,r);let s=()=>{e.host||r.send({type:"hello",driver:e.me})};n?(n.on("open",s),n.on("data",o=>this.receive(e,r,o)),n.on("close",()=>this.drop(e,r)),n.on("error",()=>this.drop(e,r))):s()}receive(e,t,n){if(!(!n||e!==this.session||e.links.get(t.id)!==t)){if(t.last=performance.now(),n.type==="bye")return this.drop(e,t,NS[n.reason]);if(e.host){if(n.type==="hello"&&!t.driver){if(e.sim||e.drivers.length>=10){t.send({type:"bye",reason:e.sim?"racing":"full"}),this.drop(e,t);return}t.driver=v0(n.driver),this.roster(e)}else if(e.sim&&t.driver&&n.type==="keys"&&Number.isInteger(n.mask)){e.keys[t.index]=n.mask&2047;let r=n.analog;e.pedals[t.index]=r&&[r.steer,r.gas,r.brake].every(Number.isFinite)?{steer:Me(r.steer,-1,1),gas:Me(r.gas,0,1),brake:Me(r.brake,0,1)}:null,t.inputAt=t.last}}else if(n.type==="room"&&(!e.sim||n.go&&n.rematch)&&Array.isArray(n.drivers)&&n.drivers.length<=10&&Number.isInteger(n.index)&&n.index>0&&n.index<n.drivers.length){if(n.royale===!0&&(!Number.isInteger(n.seed)||n.seed<0||n.seed>4294967295))return;e.royale=n.royale===!0,e.series=Ef(n.series),e.seed=n.seed>>>0,e.connected=!0,e.drivers=n.drivers.map(v0),e.index=n.index,e.status=t.conn?"Connected online":"Connected in this browser",n.go?this.begin(e):this.display(e)}else if(!e.host&&e.sim&&n.type==="frame"&&!!n.royale===e.royale&&kS(n)&&n.data.length===e.sim.list.length){let r=e.frames.at(-1);(!r||n.t>r.t)&&(e.frames.push(n),e.frames.length>12&&e.frames.shift())}}}roster(e,t=!1){let n=[...e.links.values()].filter(r=>r.driver);e.drivers=[e.me,...n.map(r=>r.driver)],n.forEach((r,s)=>{r.index=s+1,r.send({type:"room",series:e.series,drivers:e.drivers,index:r.index,go:t,rematch:t&&!!e.sim,royale:e.royale,seed:e.seed})}),t||this.display(e)}display(e){if(e.sim||e!==this.session||!yt("drivers"))return;if(yt("netStatus").textContent=e.status,e.host)for(let n of["roomRace","roomRoyale"]){let r=e.royale===(n==="roomRoyale"),s=yt(n);s.setAttribute("aria-pressed",String(r)),s.style.borderColor=r?"#ff8c42":"",s.style.color=r?"#ffae68":"",s.style.background=r?"#4d2b1c":""}else yt("roomMode").textContent=e.connected?e.royale?"Battle royale":"Standard race":"";let t=10-e.drivers.length;yt("modeHelp").textContent=!e.host&&!e.connected?"":e.royale?"One life. Last place is eliminated each time the leader clears a kilometre. "+(t?t+" AI rival"+(t===1?"":"s")+" fill"+(t===1?"s":"")+" the grid.":"All ten seats are filled."):"Three lives. Race your friends to the 12 km finish.",yt("drivers").innerHTML=`<h4>${bo[e.series]} \u2022 ${e.drivers.length} / 10</h4>`+e.drivers.map((n,r)=>`<div class="line"><span>${n.name} <small>${r===e.index?"YOU":r===0?"HOST":""}</small></span><span style="color:color-mix(in srgb,#${Bi[e.series][n.model].color.toString(16).padStart(6,"0")} 57%,white)">${Bi[e.series][n.model].name}</span></div>`).join(""),yt("netHelp").textContent=e.host?FS:"Waiting for the host to start the race.",e.host&&(yt("launchRoom").disabled=e.drivers.length<2,yt("launchRoom").style.opacity=e.drivers.length<2?.62:1,yt("launchRoom").textContent=e.drivers.length<2?"Waiting for drivers":e.royale?"Start battle royale":"Start race")}canReplay(){let e=this.session;return!!(e?.host&&e.sim&&[...e.links.values()].some(t=>t.driver)&&e.sim.list.every(t=>t.bot||t.done||t.out))}replay(){if(!this.canReplay())return;let e=this.session;e.seed=crypto.getRandomValues(new Uint32Array(1))[0],this.roster(e,!0),this.begin(e)}begin(e){e.acc=e.sendIn=0,e.lastMask=-1,e.frames=[],e.keys.fill(0),e.pedals=[],e.royale?e.sim=Sl(e.drivers[0].model,e.drivers,e.seed):e.sim=wo(e.drivers),e.sim.series=e.series,e.lastTick=performance.now(),e.host||e.frames.push(rx(e.sim)),this.launch(e.sim,e.index)}heartbeat(e){if(e!==this.session)return;let t=performance.now();if(!e.host&&!e.connected&&t-e.created>13e3)return this.open("The host did not answer. Check the room code or try a different network.",e.code);e.host&&!e.sim&&e.status.startsWith("Connecting")&&t-e.created>9e3&&(e.status="Still trying to connect online. Other tabs can join here.",this.display(e));for(let n of e.links.values()){if(t-n.last>14e3||e.host&&!n.driver&&t-n.last>6e3){this.drop(e,n);continue}e.host&&n.driver&&t-n.inputAt>1e3&&(e.keys[n.index]=0,e.pedals[n.index]=null),(e.host?n.driver:e.connected)&&n.send({type:"ping"})}if(e.host&&e.sim&&t-e.lastTick>270){let n=Math.min((t-e.lastTick)/1e3,1);e.lastTick=t,this.advance(e,0,n)}}tick(e,t,n,r=null){let s=this.session;if(!s||s.sim!==e)return;if(s.lastTick=performance.now(),s.host){this.advance(s,t,n,r);return}(t!==s.lastMask||s.lastTick-s.sent>(r||s.hadAnalog?32:160))&&(s.hadAnalog=!!r,s.links.get("host")?.send({type:"keys",mask:t,analog:r}),s.lastMask=t,s.sent=s.lastTick);let o=s.frames,a=o.at(-1),c=a.t-e.t;for(e.t=Me(e.t+n*Me(1+(c-.067)*3,.84,1.2),o[0].t,a.t);o.length>2&&o[1].t<=e.t;)o.shift();let l=o[0],h=o[1]||l,u=h===l?1:Me((e.t-l.t)/(h.t-l.t),0,1),f=u<.5?l:h;if(e.spent=f.spent,e.royale){e.nextCut=f.nextCut;let d=f.lastCut;e.lastCut=d?{i:d[0],name:e.list[d[0]].name,s:d[1],t:d[2]}:null}e.list.forEach((d,g)=>{let v=l.data[g],x=h.data[g],p=f.data[g][LS]||f.data[g][US];y0(e).forEach((b,T)=>{let m=T<10&&!p?v[T]+(x[T]-v[T])*u:f.data[g][T];d[b]=b==="bot"||b==="cut"?!!m:m*.001})}),e.royale&&e.list[0].field&&(e.list[0].field.alive=e.list.reduce((d,g)=>d+ +!g.out,0))}advance(e,t,n,r=null){for(e.pedals[0]=r,e.keys[0]=t,e.acc+=Math.min(n,1);e.acc>=1/120;)Ml(e.sim,e.keys,1/120,e.pedals),e.acc-=1/120;if(e.sendIn-=n,e.sendIn<=0){e.sendIn=Math.max(0,e.sendIn+.04);let s=rx(e.sim);for(let o of e.links.values())o.driver&&o.send(s)}}drop(e,t,n){e!==this.session||e.links.get(t.id)!==t||(e.links.delete(t.id),t.conn&&setTimeout(()=>t.conn.close(),160),e.host?t.driver&&(e.sim?(e.sim.list[t.index].bot=!0,this.notice(t.driver.name+" left. Autopilot engaged.")):this.roster(e)):e.sim?!e.sim.list[e.index].done&&!e.sim.list[e.index].out?this.quit(n||"Connection to host lost."):this.close():this.open(n||"Could not reach the host. Check the code and try again.",e.code))}close(){let e=this.session;if(e){this.session=null,clearInterval(e.timer),clearTimeout(e.dial);for(let t of e.links.values())t.send({type:"bye",reason:"left"});e.channel?.close(),e.peer&&setTimeout(()=>e.peer.destroy(),160)}}};var Le=i=>document.getElementById(i),Qe=(i,e)=>Le(i).onclick=e,OS={crown:'<path d="M3 6l5 5 4-8 4 8 5-5-2 11H5zM6 21h12"/>',pad:'<path d="M8 6h8q4 0 5 5l1 6c0 3-3 4-5 1l-2-3H9l-2 3c-2 3-5 2-5-1l1-6q1-5 5-5Z"/><path d="M6 10h4M8 8v4m7-1h.1m2.9-2h.1"/>',screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8m-4-3v3M6 9V8h2m8 6h2v-2"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',sand:'<path d="m1 18 8-12 5 7 3-4 6 9H1zm5-7 3 1 2-2"/>',music:'<path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="6" cy="17.5" rx="3.2" ry="2.7"/><ellipse cx="18" cy="14.5" rx="3.2" ry="2.7"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2c0-6 14-6 14 0v2M16 5c4 0 4 6 0 6m2 3c3 0 4 2 4 5"/>',flag:'<path d="M4 22V3c6-4 11 4 17 0v12c-6 4-11-4-17 0"/><path stroke="none" fill="currentColor" d="M4 3h5v4H4zm5 4h4v4H9zm4-3h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4zm-9-1h5v4H4z"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>'},M0=i=>'<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+OS[i]+"</svg>";document.querySelectorAll("[data-i]").forEach(i=>i.innerHTML=M0(i.dataset.i));async function BS(){let i=Le("title").getContext("2d");await document.fonts.load("400 400px Title"),i.clearRect(0,0,850,850);for(let n=0;n<2;n++){i.save(),i.font="400 425px Title, Impact, sans-serif";let r=n?"RIOT":"DUST",s=i.measureText(r),o=s.width,a=365/(s.actualBoundingBoxAscent||365);i.translate(n?17:53,n?785:396),i.transform((n?694:733)/o,0,-.145*a,a,0,0),i.fillStyle=n?"#ff6219":"#fff1cf",i.fillText(r,0,0),i.restore()}i.globalCompositeOperation="destination-out";let e=11,t=()=>(e=e*16807%2147483647)/2147483647;for(let n=0;n<21e3;n++){let r=t()*850,s=t()*850,o=t()**6*3+.18;i.fillStyle="rgba(0,0,0,"+(.25+t()*.75)+")",i.fillRect(r,s,o*(t()*2+1),o),n%270===0&&(i.beginPath(),i.moveTo(r,s),i.lineTo(r-t()*95,s+t()*8),i.lineTo(r+20,s+t()*3),i.fill())}i.globalCompositeOperation="source-over"}BS();var rn=0,yi=new Zu,yn=!1,Vn=null,Fe=null,er=0,Zr=0,hl=0,Tr=!1,mo=!1,ki=0,nn=!1,vi=!1,yf=0,T0=null,ox,_n=Le("pop"),hn=new Audio,vf=["chase-a.mp3","chase-b.mp3"],Oa=["Chase Riffs  /  A","Chase Riffs  /  B"],un=0,_0=.49,Mr=!1,Cn=i=>{clearTimeout(ox),Le("toast").textContent=i,Le("toast").hidden=!1,ox=setTimeout(()=>Le("toast").hidden=!0,2500)};function Es(){!yn&&un>=0&&hn.play().catch(i=>{i.name!=="AbortError"&&Cn("Audio paused. Open Soundtrack to play.")})}function $r(i){hn.pause(),un=i,i>=0&&(hn.src=vf[i],hn.currentTime=0),Le("music").title=i<0?"Music off":Oa[i]}hn.volume=_0;hn.preload="metadata";$r(0);hn.onended=()=>{un<0||($r(un===2?2:1-un),!vi&&(!Tr||Le("preview"))&&Es(),uo())};hn.onerror=()=>{un===2?($r(0),uo(),Cn("Cannot play this file. Try an MP3 or WAV.")):Cn("Track unavailable. Press B to switch.")};function Ba(){Le("sound").innerHTML="<i>"+M0(yn?"mute":"volume")+"</i>",Le("sound").title=yn?"Unmute":"Mute",hn.muted=yn,yi.setMuted(yn),!yn&&Fe&&!Tr&&Es()}Ba();Qe("sound",()=>{yn=!yn,Ba()});var cx=Bi.map((i,e)=>i.map((t,n)=>B0(Af(e,n),So[e][n]))),Rn=1;try{let i=localStorage.getItem("dr-class");i!==null&&/^[0-3]$/.test(i)&&(Rn=Number(i))}catch{}var Gn=Bi[Rn],za=cx[Rn],go=i=>Af(Rn,i),b0=i=>i%1e3?(i/1e3).toFixed(2):String(i/1e3);function dl(){let i=za[rn],e=Math.min(100,i.meters/120);Jr(`<h3><em></em>Suspension</h3><div class="line">${Gn[rn].name}<span>${b0(i.meters)} km raced</span></div>
 <div class="travel"><b><i style="width:${e}%"></i></b></div>
 <div class="finish"><h4>Shock color</h4><span id="coat" aria-live="polite">${qa[i.paint]}</span></div>
 <div class="swatches" role="group" aria-label="Shock color">${qa.map((t,n)=>`<button id="coat${n}" aria-label="${t}" title="${t}" style="--paint:#${Fi[n].toString(16).padStart(6,"0")}" aria-pressed="${n===i.paint}"></button>`).join("")}</div>
 ${Wn.map((t,n)=>`<div class="shock"><div><h4>${t.name}</h4><small>${n?t.absorb*100+"% less landing damage \xB7 "+t.loss*100+"% less deep sand drag":"Standard travel and damping"}</small></div>
 <button id="try${n}" title="Preview in Sand Test">Test</button>
 <button id="fit${n}" aria-pressed="${n===i.fitted}" ${n>i.unlocked?"disabled":""}>${n>i.unlocked?"At "+b0(t.meters)+" km":n===i.fitted?"Fitted":"Fit"}</button></div>`).join("")}
 <p>Test any kit. Finish a race or get knocked out to unlock and fit upgrades. Online play uses stock shocks and keeps your color on this device.</p>
 <button class="big primary" id="doneKit">Garage</button>`),qa.forEach((t,n)=>Qe("coat"+n,()=>{i.finish(n),Le("coat").textContent=t,qa.forEach((r,s)=>Le("coat"+s).setAttribute("aria-pressed",String(s===n)))})),Wn.forEach((t,n)=>{Qe("try"+n,()=>{xo(!0,n),Fe.trial=!0}),Qe("fit"+n,()=>{i.fit(n)&&(wr(rn),dl())})}),Qe("doneKit",yo)}Qe("tune",dl);var lx="dr-royale-v1",hx;try{hx=JSON.parse(localStorage.getItem(lx))}catch{}var w0=Bi.flat().map((i,e)=>{let t=hx?.[e];return{wins:Number.isSafeInteger(t?.wins)&&t.wins>0?t.wins:0,best:Number.isInteger(t?.best)&&t.best>=1&&t.best<=10?t.best:11}}),Ts=w0.slice(go(0),go(0)+5);function zS(i,e,t){let n=Ts[i];n.best=Math.min(n.best,e),t&&n.wins++;try{localStorage.setItem(lx,JSON.stringify(w0))}catch{}wr(i)}function wr(i){rn=(i+5)%5,document.querySelectorAll(".pick").forEach((t,n)=>{t.classList.toggle("active",n===rn),t.setAttribute("aria-pressed",n===rn),t.querySelector(".trophy").hidden=!Ts[n].wins});let e=Gn[rn];Le("tune").innerHTML="Suspension<strong> \xB7 "+Wn[za[rn].fitted].name+"</strong>",Le("stats").innerHTML=["Speed","Grip","Armor"].map((t,n)=>'<div class="measure">'+t+'<div class="bars">'+Array.from({length:7},(r,s)=>'<b class="'+(s<[Math.round((e.top-46)*.37),Math.round(e.grip*.87),Math.round(e.mass*4.4)][n]?"on":"")+'"></b>').join("")+"</div></div>").join("")}var E0=[.86,25.75,50.4,75.3,99.35];Gn.forEach((i,e)=>{let t=document.createElement("button");t.className="pick",t.title=i.role+" \u2022 "+Math.round(i.top*2.23694)+" MPH",t.style.setProperty("--pos",E0[e]+"%"),t.innerHTML='<i class="pic"></i><i class="trophy" hidden title="Solo Battle Royale winner">'+M0("crown")+"</i><span>"+i.name+"</span>",t.onclick=()=>e===rn?ul(e):wr(e),Le("cars").append(t)});function pl(i,e=!0){if(Rn=i,Gn=Bi[Rn],za=cx[Rn],Ts=w0.slice(go(0),go(0)+5),e)try{localStorage.setItem("dr-class",String(i))}catch{}document.body.setAttribute("data-series",i),bo.forEach((t,n)=>Le("class"+n).setAttribute("aria-pressed",String(n===i))),document.querySelectorAll(".pick").forEach((t,n)=>{t.querySelector("span").textContent=Gn[n].name,t.title=Gn[n].role+" \u2022 "+Math.round(Gn[n].top*2.23694)+" MPH",t.style.setProperty("--pos",i?n*25+"%":E0[n]+"%")}),wr(rn)}bo.forEach((i,e)=>Qe("class"+e,()=>pl(e)));pl(Rn,!1);var yo=()=>{let i=T0;Wa(),i?.()};function Wa(){T0=null,_n.open&&_n.close(),Le("content").replaceChildren()}function Jr(i,e){Le("content").innerHTML=i,T0=e,Zr=0,_n.open||_n.showModal()}Le("close").onclick=i=>{i.preventDefault(),yo()};_n.oncancel=i=>{i.preventDefault(),je.pending?je.pending=null:yo()};_n.onclick=i=>{if(i.target===_n){let e=_n.getBoundingClientRect();(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&yo()}};function ul(i){i=(i+5)%5;let e=Gn[i],t=Uf(go(i));Jr("<h3><em></em>"+e.name+'</h3><div id="detail"><i class="pic" style="--pos:'+(Rn?25*i:E0[i])+'%"></i></div><h4>'+N0[Rn][i]+'</h4><div class="line">'+e.role+"<span>"+Math.round(e.top*2.23694)+" MPH</span></div>"+(Ts[i].best<=10?'<div class="line">Solo royale \xB7 Best #'+Ts[i].best+"<span>"+Ts[i].wins+" wins</span></div>":"")+(t?'<div class="line">Solo best \xB7 12 km<span>'+ys(t)+"</span></div>":"")+'<div class="browse"><button id="prev" aria-label="Previous buggy">\u2039</button><button id="take" class="primary">Select '+e.name+'</button><button id="next" aria-label="Next buggy">\u203A</button></div><button class="big" id="look">View in 3D</button>'),Qe("look",()=>{wr(i),xo(!0),Vn.quality?A0(!0):Cn("3D inspection needs WebGL 2 \xB7 Showing Sand Test")}),Qe("prev",()=>ul(i-1)),Qe("next",()=>ul(i+1)),Qe("take",()=>{wr(i),Wa()})}Qe("inspect",()=>ul(rn));var je=new vl,Sr=!1,Na=!1;try{Sr=localStorage.getItem("dr-4k")==="on"}catch{}function VS(){Jr(`<h3><em></em>Graphics</h3><p>Choose a render target for your next run. The display and GPU determine detail and frame rate.</p>
 <button class="big" id="auto" aria-pressed="${!Sr}">Auto \xB7 Adaptive</button>
 <button class="big" id="ultra" aria-pressed="${Sr}">Ultra \xB7 4K</button>
 <p>Auto adjusts resolution as you drive. Both modes use the high-detail player buggy in 3D. Ultra targets up to 3840 \xD7 2160 with sharper shadows. Use full screen on a 4K display for native detail. If driving feels slow, switch back to Auto.</p>`);for(let i of["auto","ultra"])Qe(i,()=>{Sr=i==="ultra";try{localStorage.setItem("dr-4k",Sr?"on":"off")}catch{}Le("graphics").setAttribute("aria-pressed",Sr),yo()})}Le("graphics").setAttribute("aria-pressed",Sr);Qe("graphics",VS);var ws=i=>Math.round(i*100)+"%";function ux(){let i=Le("padStatus");if(!i)return;let e=je.g?je.g.id+(je.g.mapping==="standard"?"  \u2022  Standard":"  \u2022  Check mappings"):je.unsupported?"Gamepad access unavailable. Open the HTTPS game in a desktop browser.":"Press a controller button with this window active.";i.textContent!==e&&(i.textContent=e),i.classList.toggle("live",!!je.g);let t=je.state;for(let n of["gas","brake","steer"]){let r=t[n]||0;Le("meter-"+n).style.width=ws(Math.abs(r)*(n==="steer"?.5:1)),n==="steer"&&(Le("meter-steer").style.left=ws(.5+Math.min(0,r)*.5)),Le("read-"+n).textContent=ws(r)}for(let[n]of jr){let r=Le("map-"+n),s=je.pending?.key===n;r.disabled=!je.g,r.classList.toggle("lit",(t[n]||0)>.12);let o=s?"Move input\u2026":je.name(n);r.textContent!==o&&(r.textContent=o)}Le("mapHint").textContent=je.pending?"Press the new button or move the stick or trigger fully. Esc cancels.":"Click a mapping to change it. Face buttons use physical positions. Choose Test inputs to try every button without leaving this screen."}function po(i,e="controls"){Na=!1;let t=`<div class="padRow"><div id="padStatus"></div><button id="tester">Test inputs</button></div>
 <div id="readings">${[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([r,s])=>"<div>"+s+' <b id="read-'+r+'"></b><div class="gauge"><i id="meter-'+r+'"></i></div></div>').join("")}</div>
 <p id="mapHint"></p><div class="grid-map">${jr.map(([r,s,o])=>"<div><span>"+s+"</span><kbd>"+o+'</kbd><button id="map-'+r+'"></button></div>').join("")}</div>
 <div class="tune"><label>Dead zone <b id="dz">${ws(je.dead)}</b><input type="range" id="dead" min="0" max=".35" step=".01" value="${je.dead}"></label>
 <label>Steering <b id="sg">${ws(je.gain)}</b><input type="range" id="gain" min=".5" max="1.6" step=".05" value="${je.gain}"></label><button id="defaultPad">Reset pad</button></div>
 <p>8BitDo Pro 2 \xB7 With Bluetooth connected, click in the game and press a button. If undetected, use X mode on Windows or D mode on macOS 13.2+ and pair again. In the garage press Select for the controller check. Use the D-pad to pick a buggy. Tap the left and right bumpers or Q and E in the garage to switch classes. Start or D-pad down enters Battle Royale. The bottom button starts a duel. D-pad up opens suspension upgrades. The top button inspects and the left button opens Sand Test. In menus, the bottom button selects and the right button goes back. A click or keypress may be needed for browser audio.</p><p>Cycle chase, wide and close cameras with C or the top face button in a race. Press P in a solo race or Sand Test to freeze the action in 3D. Drag to rotate, scroll to zoom and save a photo up to 4K. Press P again to resume.</p>`,n=`<h4>Vehicle classes</h4><p>In the garage, switch classes with Q and E or the controller bumpers. Dune Beetles have extra grip. Apex trades grip for speed. Raid mixes expedition coupes and electric prototypes. Each vehicle has its own suspension, paint and records. Room hosts set the class for everyone.</p>
 <h4>Duel \xB7 Three lives \xB7 12 km</h4><p>Cross first or be the last driver running. A wreck costs one life. With lives left, your crew repairs you in 2.25 seconds. At zero you\u2019re out.</p>
 <h4>Battle Royale \xB7 V in the garage</h4><p>One life. Ten drivers. Last place drops out each time the leader crosses another kilometre. Wrecks count too. Stay alive and keep someone behind you. Win solo with all five buggies to collect their crowns.</p>
 <h4>Nitrous</h4><p>Hold Shift or the bottom face button while accelerating. A clean jump on the racing line restores up to 12% of your tank. Blue crates refill it and trigger four seconds of boost.</p>
 <h4>Suspension \xB7 U in the garage</h4><p>Pick a shock color for each buggy. Start on stock shocks. Unlock Sport after 3 km and Long travel after 12 km. Your distance counts when you finish or get eliminated.</p>
 <h4>Beat your best</h4><p>Each buggy has its own solo records on this device. At each kilometre, see how far ahead of or behind your best time you are. Only a full 12 km finish counts for your stage record.</p>
 <h4>Pick a line</h4><p>Follow the yellow chevrons to launch off crests. Approach straight and fast to clear debris. Dodge tires, engines and drums when you can\u2019t clear them. Cut through the dunes to dodge a wreck or shorten a bend. Deep sand costs speed. Follow the off-track arrow to rejoin anywhere. Press R or your Recover button only if you want a tow back onto the trail.</p>
 <h4>Supply crates</h4><p>Drive through a crate to use it immediately. Each driver gets a separate chance to collect each supply.</p>
 ${[["#37eaff","Nitro","Full tank + 4 s auto boost"],["#73fb9f","Repair","Restore up to 50 armor"],["#69aaff","Shield","Block damage for 8 s"],["#ff8337","Fury","Faster guns and rams for 8 s"]].map(([r,s,o])=>'<div class="line"><strong style="color:'+r+'">'+s+"</strong><span>"+o+"</span></div>").join("")}
 <h4>Special weapons</h4><p>Drive through a marked crate to carry one item for seven seconds. Press X or click the left stick to use it. A bomb arcs toward a rival ahead and explodes on landing. EMP cuts power and weapons within 25 m for 1.65 seconds. Smoke breaks targeting behind you for four seconds.</p>
 <h4>Combat</h4><p>Hold Space or the left face button for twin guns. Aim down the road at a rival or a red fuel drum. Each belt holds 36 rounds and reloads automatically. Keep clear of exploding drums. Ram alongside with Q or E. A wreck throws the driver clear when armor runs out. You can fire during Sand Test too.</p>`;if(Jr('<div id="guide"><h3><em></em>How to play</h3><div class="tabs"><button id="driveTab" aria-pressed="'+(e==="controls")+'">Controls</button><button id="surviveTab" aria-pressed="'+(e==="race")+'">Survival rules</button></div>'+(e==="controls"?t:n)+"</div>",()=>{je.pending=null,i?.()}),_n.scrollTop=0,Qe("driveTab",()=>po(i)),Qe("surviveTab",()=>{je.pending=null,po(i,"race")}),e==="controls"){for(let[r]of jr)Qe("map-"+r,()=>je.bind(r));for(let[r,s]of[["dead","dz"],["gain","sg"]])Le(r).oninput=o=>{je[r]=Number(o.target.value),Le(s).textContent=ws(je[r]),je.g&&je.save()};Qe("tester",()=>{Na=!Na,je.pending=null,Le("tester").textContent=Na?"End test":"Test inputs",Le("tester").setAttribute("aria-pressed",Na)}),Qe("defaultPad",()=>{je.defaults(),po(i)}),ux()}}Qe("controls",()=>po());function uo(){if(Le("preview")){for(let[i,e]of["a","b","custom"].entries()){let t=Le(e);t.hidden=!Oa[i],t.textContent=(un===i?"\u25B6  ":"")+(Oa[i]||"")+["     \xB7   2:36","     \xB7   2:18",""][i],t.setAttribute("aria-pressed",un===i)}Le("muteAll").textContent=yn?"Unmute game":"Mute game",Le("off").setAttribute("aria-pressed",un<0),Le("preview").textContent=hn.paused?"Play":"Pause"}}function fx(i){Jr('<h3><em></em>Soundtrack</h3><p>Pick a take to listen. Both play in rotation during a race. Press B to switch.</p><button class="big" id="a"></button><button class="big" id="b"></button><button class="big" id="custom" hidden></button><input type="file" id="file" accept="audio/*" hidden><div class="line mix"><button id="preview">Play</button><button id="off">Music off</button><button id="load">Load audio</button></div><p>Optional local audio loops on this device for the session.</p><label>Music level<input type="range" min="0" max="1" step=".01" id="level" value="'+_0+'"></label><button class="big" id="muteAll"></button>',()=>{nn||hn.pause(),i?.()});function e(t){yn=!1,t!==un&&$r(t),Ba(),Es(),uo()}Qe("a",()=>e(0)),Qe("b",()=>e(1)),Qe("custom",()=>e(2)),Qe("load",()=>Le("file").click()),Le("file").onchange=()=>{let t=Le("file").files[0];t&&(vf[2]&&URL.revokeObjectURL(vf[2]),vf[2]=URL.createObjectURL(t),Oa[2]=t.name.slice(0,24),$r(2),e(2))},Qe("preview",()=>{hn.paused?e(un<0?0:un):hn.pause(),uo()}),Qe("off",()=>{$r(-1),uo()}),Le("level").oninput=t=>hn.volume=_0=Number(t.target.value),Qe("muteAll",()=>{yn=!yn,Ba(),uo()}),uo()}Qe("music",()=>fx());Qe("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Cn("Use your browser\u2019s full-screen shortcut.")}});var Er=new gf({show:i=>Jr(i,()=>Er.close()),launch:(i,e)=>C0(i,e,!0),quit:i=>{Ga(),i&&Cn(i)},model:()=>rn,series:()=>Rn,notice:Cn});Qe("friends",()=>{yi.resume(),yi.stop(),Er.open()});var Rt=null,fo=null;function A0(i=!1){if(!(nn||!Fe||vi||Rt)){if(!Vn.quality){Cn("Photo mode requires WebGL 2");return}Wa(),Tr=!0,yi.stop(),hn.pause(),Zr=0,i&&Object.assign(Fe.list[0],{s:83,y:_e(0,83),v:0}),Rt={angle:i?2.26:1.02,elev:i?.086:.18,dist:7.55*Me(1.45*innerHeight/innerWidth,1,2.1),studio:i},Le("viewport").classList.add("orbit"),Le("hud").hidden=Le("pause").hidden=!0,Le("subject").textContent=Gn[Fe.list[er].model].name,Le("exitPhoto").textContent=i?"Garage":"Resume",Le("photo").hidden=!1}}function Sf(){if(!Rt)return;let i=Rt.studio;fo=Rt=null,Le("viewport").classList.remove("orbit"),Le("photo").hidden=!0,Le("hud").hidden=Le("pause").hidden=Mr,i?Ga():bf()}Qe("exitPhoto",Sf);var Va=Le("viewport");Va.addEventListener("pointerdown",i=>{Rt&&(fo=[i.clientX,i.clientY],Va.setPointerCapture(i.pointerId))});Va.addEventListener("lostpointercapture",()=>fo=null);Va.addEventListener("pointermove",i=>{!Rt||!fo||(Rt.angle-=(i.clientX-fo[0])*.008,Rt.elev=Me(Rt.elev+(i.clientY-fo[1])*.006,-.54,1.4),fo=[i.clientX,i.clientY])});Va.addEventListener("wheel",i=>{Rt&&(i.preventDefault(),Rt.dist=Me(Rt.dist*Math.exp(i.deltaY*(i.deltaMode?.05:.001)),3.35,20))},{passive:!1});Qe("shot",()=>{if(!Rt)return;let i="Dust-Riot-"+Gn[Fe.list[er].model].name;Vn.draw(Fe,Fe.list[er],0,ki,{...Rt,capture:!0});let e=Va.querySelector("canvas"),t=e.width+" \xD7 "+e.height;e.toBlob(n=>{if(!n){Cn("Image unavailable");return}let r=document.createElement("a");r.href=URL.createObjectURL(n),r.download=i+".jpg",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4),Cn("Photo \xB7 "+t)},"image/jpeg",.97)});function Ga(){Wa(),Fe=null,yi.stop(),hn.pause(),Zr=0,nn=!1,Er.close(),Le("play").hidden=!0,Le("garage").hidden=!1}function C0(i,e=0,t=!1,n=null){Wa(),document.activeElement?.blur(),Fe=i,er=e,nn=t,Zr=0,Tr=vi=mo=!1,ki=i.test?2:0,hl=0,t&&pl(i.series??0,!1),Fe.series=Rn;let r=Fe.list[er];if(r.suspension=t?0:n??za[r.model].fitted,r.shockColor=Fi[za[r.model].paint],Fe.startAt=r.s,Mr=Le("hud").hidden=Le("pause").hidden=!1,Le("garage").hidden=!0,Le("play").hidden=!1,!Vn){try{Vn=Fg(Le("viewport"))}catch{}Vn||(Vn=Vg(Le("viewport")))}!t&&!Fe.test&&!Fe.royale&&(Fe.splits=Y0(go(Fe.list[er].model))),Vn.reset(Fe,er,Sr),Sr&&!Vn.quality&&Cn("4K unavailable \xB7 Basic graphics active"),yi.resume(),hn.currentTime=0,Es(),yf=performance.now()}function xo(i=!1,e=null){C0(wo([{name:"You",model:rn}],i),0,!1,e)}function Ha(){C0(Sl(rn))}function _f(){(un===0||un===1)&&$r(1-un),Fe.royale?Ha():xo()}Qe("royale",Ha);Qe("go",()=>xo());Qe("test",()=>xo(!0));function bf(){Wa(),Tr=!1,Zr=0,yf=performance.now(),yi.resume(),Es()}function vo(){if(!(!Fe||vi)){if(Rt){Sf();return}if(Fe.test){let i=Fe.trial;Ga(),i&&dl();return}Tr=!nn,Tr&&(yi.stop(),hn.pause()),Jr("<h3><em></em>"+(nn?"Race menu":"Paused")+"</h3>"+(nn?"<p>The race continues while this menu is open.</p>":"")+'<button class="big primary" id="resume">Resume</button><button class="big" id="mix">Soundtrack</button><button class="big" id="help">Controls</button>'+(nn||!Vn.quality?"":'<button class="big" id="freeze">Photo mode \xB7 P</button>')+(nn?"":'<button class="big" id="restart">Restart race</button>')+'<button class="big" id="quit">Leave race</button>',bf),Le("freeze")&&Qe("freeze",()=>A0()),Qe("resume",bf),Qe("mix",()=>fx(vo)),Qe("help",()=>po(vo)),Qe("quit",Ga),nn||Qe("restart",_f)}}Qe("pause",vo);function GS(i){vi=!0,yi.stop(),hn.pause();let e="dust-riot-survival-time"+(Rn?"-"+Rn:""),t=!Fe.royale&&i.done&&i.s>=12e3,n=Fe.splits,r=n?.latest,s="";if(n&&r){let d=Uf(go(i.model)),g=r.delta,v=g===null?"First time":Math.abs(g)<.005?"Matched best":Math.abs(g).toFixed(2)+" s "+(g<0?"faster":"behind");s='<div class="line">'+r.km+" km \xB7 "+Gn[i.model].name+"<span>"+v+"</span></div>",d&&(s+='<div class="line">Solo best \xB7 '+Gn[i.model].name+"<span>"+ys(d)+"</span></div>"),n.improved&&(s+='<div class="line">Checkpoints improved<span>'+n.improved+" / 12</span></div>")}let o;if(t)try{o=Math.min(i.done,Number(localStorage.getItem(e))||1/0),localStorage.setItem(e,o)}catch{}let a=Ya(Fe.list).indexOf(i)+1;if(Fe.royale&&!nn){let d=!!i.done&&!i.out&&a===1;zS(i.model,a,d);let g=Ts.filter(x=>x.wins>0).length,v=d?g===5?"All five crowns secured":"Take a new buggy to victory":i.cut?"Stay out of last place at the next cut":"Keep your armor up and look for green crates";s='<div class="line">Best finish \xB7 '+Gn[i.model].name+"<span>#"+Ts[i.model].best+'</span></div><div class="line">Solo crowns<span>'+g+" / 5</span></div><p>"+v+"</p>"}let c=za[i.model],l=c.record(i.s-Fe.startAt);wr(i.model);let h=Wn[c.unlocked+1],u=l?Wn[c.fitted].name+" fitted":h?b0(Math.ceil((h.meters-c.meters)/10)*10)+" km to "+h.name:"All kits unlocked";s+='<div class="line">Suspension<span style="color:#72e6ec">'+u+"</span></div>";let f=Fe.royale?i.out?i.cut?"Missed the cut":"Wrecked":"Royale winner":i.out?"Eliminated":t?a===1?"Victory":"Stage complete":"Last survivor";Jr("<h3><em></em>"+f+"</h3><h4>Place "+a+" / "+Fe.list.length+"  \xB7  "+Gn[i.model].name+'</h4><div class="line">Time <span>'+ys(i.out||i.done)+'</span></div><div class="line">Distance <span>'+(i.s/1e3).toFixed(2)+' km</span></div><div class="line">Lives left <span>'+i.lives+'</span></div><div class="line">Knockouts <span>'+i.kos+"</span></div>"+s+(o?'<div class="line">Overall best <span>'+ys(o)+"</span></div>":"")+(nn?"<p>"+(Er.session?.host?"When all players finish, start another round in this room. Leaving closes it.":"Stay for a rematch or leave for the garage.")+'</p><button id="match" hidden class="big primary">Rematch</button><div id="ranks"></div>':'<button id="restart" class="big primary">Race again</button><button id="swap" class="big">Try '+Gn[(rn+1)%Gn.length].name+"</button>")+'<button class="big" id="quit">Garage</button>',Ga),Qe("quit",Ga),nn&&Qe("match",()=>Er.replay()),nn||(Qe("restart",_f),Qe("swap",()=>{wr(rn+1),_f()}),Le("restart").focus())}var S0={KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyF:4,ShiftLeft:8,ShiftRight:8,KeyQ:16,KeyE:32,Space:64,KeyA:128,ArrowLeft:128,KeyD:256,ArrowRight:256,KeyR:512,KeyX:1024};addEventListener("keydown",i=>{if(je.pending&&i.code==="Escape"){i.preventDefault(),je.pending=null;return}if(_n.open&&Le("detail")&&(i.code==="ArrowLeft"||i.code==="ArrowRight")){i.preventDefault(),Le(i.code==="ArrowLeft"?"prev":"next").click();return}if(!(_n.open||i.ctrlKey||i.altKey||i.metaKey)){if(!Fe){i.code==="ArrowLeft"||i.code==="ArrowRight"?(wr(rn+(i.code==="ArrowLeft"?-1:1)),document.activeElement?.blur()):(i.code==="KeyQ"||i.code==="KeyE")&&!i.repeat?pl((Rn+(i.code==="KeyQ"?3:1))%4):i.code==="KeyV"&&!i.repeat?Ha():i.code==="KeyU"&&!i.repeat?dl():i.code==="Enter"&&document.activeElement===document.body&&Ha();return}if(Rt){!i.repeat&&(i.code==="KeyP"||i.code==="Escape")&&Sf();return}if(i.code==="KeyP"&&!i.repeat){A0();return}S0[i.code]&&(i.preventDefault(),Zr|=S0[i.code]),!i.repeat&&(i.code==="Escape"&&vo(),i.code==="KeyC"&&dx(),i.code==="KeyM"&&(yn=!yn,Ba(),Cn(yn?"Muted":"Sound on")),i.code==="KeyB"&&($r(un===0?1:0),Es(),Mr||Cn(Oa[un])),i.code==="KeyH"&&(Mr=!Mr,Le("hud").hidden=Le("pause").hidden=Mr),Fe?.test&&i.code==="KeyR"&&R0(),Fe?.test&&i.code==="KeyT"&&(mo=!mo))}});addEventListener("keyup",i=>Zr&=~(S0[i.code]||0));addEventListener("blur",()=>{Zr=0});document.addEventListener("visibilitychange",()=>{!Rt&&document.hidden&&Fe&&!nn&&!Fe.test&&!vi&&!_n.open&&vo()});function dx(){if(Fe){if(Fe.test){ki=(ki+1)%4;return}ki=ki===0?1:ki===1?4:0,Cn(ki===4?"Close chase":ki===1?"Wide chase":"Chase")}}function R0(){let{trial:i,list:e}=Fe;Fe=wo([{name:"You",model:rn}],!0),Fe.series=Rn,Fe.trial=i,Fe.list[0].suspension=e[0].suspension,Fe.list[0].shockColor=e[0].shockColor,Vn.replay?Vn.replay():Vn.reset(Fe,er,Sr),hl=0}var fl=z0({pad:je,show:Jr,close:yo,play:Ha,remap:i=>po(i)});Qe("checkPad",fl.open);function px(){if(Fe)return;let i=globalThis.location?.hash||"";i==="#controller"&&fl.open();let e=i.match(/^#room=([a-z0-9]{6})$/i);e&&Er.open("",e[1].toUpperCase())}addEventListener("hashchange",px);document.body.hasAttribute("data-controller")?fl.open():px();function HS(){let i=je.pending;if(je.poll(),(je.connected||je.lost)&&(Le("controls").classList.toggle("paired",!!je.g),Le("checkPad").classList.toggle("paired",!!je.g),Le("checkPad").title=je.g?"Controller check \xB7 "+je.g.id:"Controller check",je.lost&&Fe&&!nn&&!Tr&&!vi&&!Fe.test&&!_n.open&&vo(),_n.open||Cn(je.g?"Controller ready  \xB7  Start to race":"Controller disconnected  \xB7  Keyboard active"),Le("dead")&&(Le("dead").value=je.dead,Le("gain").value=je.gain,Le("dz").textContent=ws(je.dead),Le("sg").textContent=ws(je.gain))),fl.tick()||(ux(),!je.g||i||document.hidden))return;let e=je.edges;if(Rt){(e.back||e.menu||e.pause)&&Sf();return}if(_n.open){if(Le("guide")&&Na)return;if(e.back){yo();return}if(Le("detail")){(e.prev||e.next)&&Le(e.prev?"prev":"next").click(),(e.ok||e.menu)&&Le("take").click();return}if(e.menu&&vi&&nn&&Er.canReplay()){Er.replay();return}if(e.menu&&vi&&Le("restart")){_f();return}if(e.menu&&Le("resume")){bf();return}if(Le("guide")){(e.tabLeft||e.tabRight)&&Le(e.tabLeft?"driveTab":"surviveTab").click(),(e.up||e.down)&&(_n.scrollTop+=e.up?-128:128);return}let t=Array.from(Le("content").querySelectorAll("button")).filter(r=>!r.hidden&&!r.disabled),n=t.indexOf(document.activeElement);if(!t.length)return;e.up||e.down||e.next||e.prev?(n=n<0?0:(n+(e.up||e.prev?-1:1)+t.length)%t.length,t[n].focus()):e.ok&&t[Math.max(0,n)].click();return}if(!Fe){if(e.reset){fl.open();return}if(e.ramL||e.ramR){pl((Rn+(e.ramL?3:1))%4);return}(e.next||e.prev)&&wr(rn+(e.prev?-1:1)),e.menu||e.down?Ha():e.up?dl():e.ok?xo():e.cam?ul(rn):e.fire?xo(!0):e.back&&po();return}if(!vi){if(e.pause){vo();return}e.cam&&dx(),e.reset&&Fe.test&&R0(),e.slow&&Fe.test&&(mo=!mo),e.hud&&(Mr=!Mr,Le("hud").hidden=Le("pause").hidden=Mr),e.mute&&(yn=!yn,Ba(),Cn(yn?"Muted":"Sound on")),e.song&&($r(un===0?1:0),Es(),Cn(Oa[un]))}}var ax=0;addEventListener("pointerdown",()=>{Fe&&!Tr&&!vi&&!_n.open&&(yi.resume(),Es())});function mx(i){if(requestAnimationFrame(mx),HS(),Rt){if(!document.hidden){let s=[Rt.angle,Rt.elev,Rt.dist,innerWidth,innerHeight,devicePixelRatio].join();(Rt.key!==s||!Rt.next||i>Rt.next)&&(Vn.draw(Fe,Fe.list[er],0,ki,Rt),Rt.key=s,Rt.next=i+300)}return}if(!Fe||Tr||vi&&!nn)return;let e=Me((i-yf)*.001,0,.1)*(mo?.35:1);yf=i;let[t,n]=_n.open||document.hidden?[0,null]:je.combine(Zr);if(nn)Er.tick(Fe,t,e,n);else{for(hl+=e;hl>=1/120;)Ml(Fe,[t],1/120,[n]),Fe.splits?.update(Fe.list[er].s,Fe.t),hl-=1/120;Fe.test&&Fe.t>5.8&&R0()}if(!Fe)return;if(vi){i-ax>400&&Le("ranks")&&(ax=i,Le("match").hidden=!Er.canReplay(),Le("ranks").innerHTML=Ya(Fe.list).filter(s=>Fe.royale||!s.bot).map((s,o)=>'<div class="line">'+(Fe.royale?o+1+" \xB7 ":"")+s.name+"<span>"+(s.out?"OUT":s.done?ys(s.done):(s.s/1e3).toFixed(2)+" km")+"</span></div>").join(""));return}let r=Fe.list[er];Vn.draw(Fe,r,e,ki),yi.update(r,Fe,e),Mr||Ng(Le("hud"),Vn,Fe,r,mo,ki,nn,yi.ctx?yi.gear:void 0,je.g?je:null),(r.done||r.out)&&(Fe.endDelay===void 0&&(Fe.endDelay=r.out&&r.wreck&&!r.cut||r.done&&Fe.list.some(s=>s.wreck&&s.out&&!s.cut&&Math.abs(s.out-r.done)<.15)?2.18:0),Fe.endDelay-=e,Fe.endDelay<=0&&GS(r))}requestAnimationFrame(mx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
