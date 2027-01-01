(()=>{var n2=Object.create;var qf=Object.defineProperty;var i2=Object.getOwnPropertyDescriptor;var r2=Object.getOwnPropertyNames;var s2=Object.getPrototypeOf,o2=Object.prototype.hasOwnProperty;var a2=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Nl=(i,e)=>{for(var t in e)qf(i,t,{get:e[t],enumerable:!0})},c2=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of r2(e))!o2.call(i,r)&&r!==t&&qf(i,r,{get:()=>e[r],enumerable:!(n=i2(e,r))||n.enumerable});return i};var am=(i,e,t)=>(t=i!=null?n2(s2(i)):{},c2(e||!i||!i.__esModule?qf(t,"default",{value:i,enumerable:!0}):t,i));var A0=a2((ME,E0)=>{"use strict";var De={};De.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};De.localCName=De.generateIdentifier();De.splitLines=function(i){return i.trim().split(`
`).map(e=>e.trim())};De.splitSections=function(i){return i.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};De.getDescription=function(i){let e=De.splitSections(i);return e&&e[0]};De.getMediaSections=function(i){let e=De.splitSections(i);return e.shift(),e};De.matchPrefix=function(i,e){return De.splitLines(i).filter(t=>t.indexOf(e)===0)};De.parseCandidate=function(i){let e;i.indexOf("a=candidate:")===0?e=i.substring(12).split(" "):e=i.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};De.writeCandidate=function(i){let e=[];e.push(i.foundation);let t=i.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(i.protocol.toUpperCase()),e.push(i.priority),e.push(i.address||i.ip),e.push(i.port);let n=i.type;return e.push("typ"),e.push(n),n!=="host"&&i.relatedAddress&&i.relatedPort!==void 0&&(e.push("raddr"),e.push(i.relatedAddress),e.push("rport"),e.push(i.relatedPort)),i.tcpType&&i.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(i.tcpType)),(i.usernameFragment||i.ufrag)&&(e.push("ufrag"),e.push(i.usernameFragment||i.ufrag)),"candidate:"+e.join(" ")};De.parseIceOptions=function(i){return i.substring(14).split(" ")};De.parseRtpMap=function(i){let e=i.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};De.writeRtpMap=function(i){let e=i.payloadType;i.preferredPayloadType!==void 0&&(e=i.preferredPayloadType);let t=i.channels||i.numChannels||1;return"a=rtpmap:"+e+" "+i.name+"/"+i.clockRate+(t!==1?"/"+t:"")+`\r
`};De.parseExtmap=function(i){let e=i.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};De.writeExtmap=function(i){return"a=extmap:"+(i.id||i.preferredId)+(i.direction&&i.direction!=="sendrecv"?"/"+i.direction:"")+" "+i.uri+(i.attributes?" "+i.attributes:"")+`\r
`};De.parseFmtp=function(i){let e={},t=i.substring(i.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[r,...s]=t[n].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};De.writeFmtp=function(i){let e="",t=i.payloadType;if(i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.parameters&&Object.keys(i.parameters).length){let n=[];Object.keys(i.parameters).forEach(r=>{i.parameters[r]!==void 0?n.push(r+"="+i.parameters[r]):n.push(r)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};De.parseRtcpFb=function(i){let e=i.substring(i.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};De.writeRtcpFb=function(i){let e="",t=i.payloadType;return i.preferredPayloadType!==void 0&&(t=i.preferredPayloadType),i.rtcpFeedback&&i.rtcpFeedback.length&&i.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};De.parseSsrcMedia=function(i){let e=i.indexOf(" "),t={ssrc:parseInt(i.substring(7,e),10)},n=i.indexOf(":",e);return n>-1?(t.attribute=i.substring(e+1,n),t.value=i.substring(n+1)):t.attribute=i.substring(e+1),t};De.parseSsrcGroup=function(i){let e=i.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};De.getMid=function(i){let e=De.matchPrefix(i,"a=mid:")[0];if(e)return e.substring(6)};De.parseFingerprint=function(i){let e=i.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};De.getDtlsParameters=function(i,e){return{role:"auto",fingerprints:De.matchPrefix(i+e,"a=fingerprint:").map(De.parseFingerprint)}};De.writeDtlsParameters=function(i,e){let t="a=setup:"+e+`\r
`;return i.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};De.parseCryptoLine=function(i){let e=i.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};De.writeCryptoLine=function(i){return"a=crypto:"+i.tag+" "+i.cryptoSuite+" "+(typeof i.keyParams=="object"?De.writeCryptoKeyParams(i.keyParams):i.keyParams)+(i.sessionParams?" "+i.sessionParams.join(" "):"")+`\r
`};De.parseCryptoKeyParams=function(i){if(i.indexOf("inline:")!==0)return null;let e=i.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};De.writeCryptoKeyParams=function(i){return i.keyMethod+":"+i.keySalt+(i.lifeTime?"|"+i.lifeTime:"")+(i.mkiValue&&i.mkiLength?"|"+i.mkiValue+":"+i.mkiLength:"")};De.getCryptoParameters=function(i,e){return De.matchPrefix(i+e,"a=crypto:").map(De.parseCryptoLine)};De.getIceParameters=function(i,e){let t=De.matchPrefix(i+e,"a=ice-ufrag:")[0],n=De.matchPrefix(i+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};De.writeIceParameters=function(i){let e="a=ice-ufrag:"+i.usernameFragment+`\r
a=ice-pwd:`+i.password+`\r
`;return i.iceLite&&(e+=`a=ice-lite\r
`),e};De.parseRtpParameters=function(i){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=De.splitLines(i)[0].split(" ");e.profile=n[2];for(let s=3;s<n.length;s++){let o=n[s],a=De.matchPrefix(i,"a=rtpmap:"+o+" ")[0];if(a){let c=De.parseRtpMap(a),l=De.matchPrefix(i,"a=fmtp:"+o+" ");switch(c.parameters=l.length?De.parseFmtp(l[0]):{},c.rtcpFeedback=De.matchPrefix(i,"a=rtcp-fb:"+o+" ").map(De.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}De.matchPrefix(i,"a=extmap:").forEach(s=>{e.headerExtensions.push(De.parseExtmap(s))});let r=De.matchPrefix(i,"a=rtcp-fb:* ").map(De.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(o=>{s.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||s.rtcpFeedback.push(o)})}),e};De.writeRtpDescription=function(i,e){let t="";t+="m="+i+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=De.writeRtpMap(r),t+=De.writeFmtp(r),t+=De.writeRtcpFb(r)});let n=0;return e.codecs.forEach(r=>{r.maxptime>n&&(n=r.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=De.writeExtmap(r)}),t};De.parseRtpEncodingParameters=function(i){let e=[],t=De.parseRtpParameters(i),n=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=De.matchPrefix(i,"a=ssrc:").map(u=>De.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),o=s.length>0&&s[0].ssrc,a,c=De.matchPrefix(i,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let h={ssrc:o,codecPayloadType:parseInt(u.parameters.apt,10)};o&&a&&(h.rtx={ssrc:a}),e.push(h),n&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:o,mechanism:r?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&o&&e.push({ssrc:o});let l=De.matchPrefix(i,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};De.parseRtcpParameters=function(i){let e={},t=De.matchPrefix(i,"a=ssrc:").map(s=>De.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=De.matchPrefix(i,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let r=De.matchPrefix(i,"a=rtcp-mux");return e.mux=r.length>0,e};De.writeRtcpParameters=function(i){let e="";return i.reducedSize&&(e+=`a=rtcp-rsize\r
`),i.mux&&(e+=`a=rtcp-mux\r
`),i.ssrc!==void 0&&i.cname&&(e+="a=ssrc:"+i.ssrc+" cname:"+i.cname+`\r
`),e};De.parseMsid=function(i){let e,t=De.matchPrefix(i,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=De.matchPrefix(i,"a=ssrc:").map(r=>De.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};De.parseSctpDescription=function(i){let e=De.parseMLine(i),t=De.matchPrefix(i,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let r=De.matchPrefix(i,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let s=De.matchPrefix(i,"a=sctpmap:");if(s.length>0){let o=s[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:n}}};De.writeSctpDescription=function(i,e){let t=[];return i.protocol!=="DTLS/SCTP"?t=["m="+i.kind+" 9 "+i.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+i.kind+" 9 "+i.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};De.generateSessionId=function(){return Math.random().toString().substr(2,22)};De.writeSessionBoilerplate=function(i,e,t){let n,r=e!==void 0?e:2;return i?n=i:n=De.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};De.getDirection=function(i,e){let t=De.splitLines(i);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?De.getDirection(e):"sendrecv"};De.getKind=function(i){return De.splitLines(i)[0].split(" ")[0].substring(2)};De.isRejected=function(i){return i.split(" ",2)[1]==="0"};De.parseMLine=function(i){let t=De.splitLines(i)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};De.parseOLine=function(i){let t=De.matchPrefix(i,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};De.isValidSDP=function(i){if(typeof i!="string"||i.length===0)return!1;let e=De.splitLines(i);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof E0=="object"&&(E0.exports=De)});var l2=["twin","heavy","rocket","twin","heavy"],jt=i=>l2[i]||"twin";var ss=i=>jt(i.model)==="rocket"?1:36;function Xi(i){return jt(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}function Ol(i){return jt(i.model)==="rocket"?i.fury>0?2.2:3.2:Xi(i)===1?1.65:1.15}var u2=[0,.108,.073,.038],h2=[0,.173,.108,.05];function cm(i){let e=Xi(i);i.round++,e<3&&i.ammo--,i.shot=i.ammo?(jt(i.model)==="heavy"?h2:u2)[e]:Ol(i)}function lm(i){if(i.fury=8,i.ram=0,jt(i.model)==="rocket"){i.shot=Math.min(i.shot,Ol(i));return}i.mgLevel=Math.min(3,i.mgLevel+1),i.shot=0,i.ammo=ss(i)}function um(i){let e=Xi(i);return(jt(i.model)==="heavy"?[0,11,13,15]:[0,7,9,11])[e]*(i.bot?.7:1)}var Uo=["Originals","Dune Beetles","Apex","Raid"],hm=[["Riveted steel  \xB7  Twin recovery hooks","Slotted guards  \xB7  Cyan plate","Chrome armor  \xB7  Quad lamps","Twin stripes  \xB7  Alloy sliders","Rear spoiler  \xB7  Steel skid plate"],["Mirror chrome  \xB7  Blue coils","Obsidian  \xB7  Red coils","Brushed silver  \xB7  Gold coils","Copper  \xB7  Black trim","Midnight blue  \xB7  Ivory graphics"],["Champagne bronze  \xB7  Gold coils","Black carbon  \xB7  Blue coils","Polished chrome  \xB7  Red coils","Scarlet  \xB7  Gold coils","Pearl white  \xB7  Ultraviolet coils"],["Gunmetal  \xB7  Roof cargo and spare","Emerald  \xB7  Electric rally prototype","White and blue  \xB7  No. 09","Crimson  \xB7  Lightweight sprint coupe","Ice white  \xB7  Electric rally prototype"]],ko=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]],Yf=i=>Number.isInteger(i)&&i>=0&&i<Uo.length?i:0,$f=(i,e)=>i*5+e,f2=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function fm(i){return[i,...f2.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var qi=[16735235,40959,16759809,16716581,13511935,63642],hc=["Blaze orange","Electric blue","Rally gold","Signal red","Ultraviolet","Turbo mint"];var $n=[{name:"Stock",meters:0,absorb:0,loss:0,grip:0},{name:"Sport",meters:3e3,absorb:.25,loss:.1,grip:.04},{name:"Long travel",meters:12e3,absorb:.5,loss:.2,grip:.08}];function zs(i){return i>=$n[2].meters?2:i>=$n[1].meters?1:0}function dm(i,e=i){let t="dr-suspension-v1-"+i,n;try{n=JSON.parse(localStorage.getItem(t))}catch{}let r=Number.isSafeInteger(n?.meters)&&n.meters>=0?n.meters:0,s=Number.isInteger(n?.fitted)&&n.fitted>=0&&n.fitted<=zs(r)?n.fitted:zs(r),o=Number.isInteger(n?.paint)&&qi[n.paint]?n.paint:e;function a(){try{localStorage.setItem(t,JSON.stringify({meters:r,fitted:s,paint:o}))}catch{}}return{get meters(){return r},get fitted(){return s},get unlocked(){return zs(r)},get paint(){return o},finish(c){Number.isInteger(c)&&qi[c]&&(o=c,a())},fit(c){return!$n[c]||!Number.isInteger(c)||c>zs(r)?!1:(s=c,a(),!0)},record(c){let l=zs(r);r+=Number.isFinite(c)?Math.max(0,Math.floor(c)):0;let u=zs(r)>l;return u&&(s=zs(r)),a(),u}}}var os=[["left","Steer left","Move the left stick left"],["right","Steer right","Move the left stick right"],["gas","Accelerate","Squeeze the right trigger"],["brake","Brake","Squeeze the left trigger"],["ramL","Ram left","Tap the left bumper"],["ramR","Ram right","Tap the right bumper"],["nitro","Nitro","Press the bottom face button"],["fire","Fire mounted weapon","Press the left face button"],["hand","Handbrake","Press the right face button"],["cam","Camera","Press the top face button"]],Zf=class{constructor(){this.armed=new Set,this.active=new Set,this.passed=new Set}sample(e){for(let[t]of os){let n=t==="left"?-e.steer:t==="right"?e.steer:e[t];n<=.08?(this.active.delete(t)&&this.passed.add(t),this.armed.add(t)):this.armed.has(t)&&n>=.46&&this.active.add(t)}}},An=i=>document.getElementById(i),Fo=(i,e)=>{An(i).textContent!==e&&(An(i).textContent=e)};function d2(){let i=[["brake","ramL",53,"L"],["gas","ramR",277,"R"]].map(([t,n,r,s])=>'<g transform="translate('+r+' 2)"><rect id="shape-'+t+'" class="keycap" x="8" width="54" height="26" rx="9"/><text x="35" y="18">'+s+'2</text><rect id="shape-'+n+'" class="keycap" y="30" width="70" height="22" rx="8"/><text x="35" y="46">'+s+"1</text></g>").join(""),e=[["cam",315,80],["fire",284,111],["hand",346,111],["nitro",315,142]].map(([t,n,r])=>'<circle class="keycap" id="shape-'+t+'" cx="'+n+'" cy="'+r+'" r="15"/>').join("");return'<svg id="padArt" aria-hidden="true" viewBox="0 0 400 270"><defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#526473"/><stop offset=".46" stop-color="#2d404d"/><stop offset="1" stop-color="#12232f"/></linearGradient></defs>'+i+'<path d="M96 56H304Q360 47 375 113L394 221Q398 256 366 260Q345 264 333 242L296 188H104L67 242Q55 264 34 260Q2 256 6 221L25 113Q40 47 96 56Z" fill="url(#steel)" stroke="#71899a" stroke-width="2"/><circle cx="85" cy="111" r="48" fill="#0f1d27"/><path fill="#425662" stroke="#8398a6" d="M73 75H97V99H121V123H97V147H73V123H49V99H73Z"/><circle cx="315" cy="111" r="49" fill="#0f1d27"/>'+e+'<rect class="keycap" id="shape-reset" x="157" y="111" width="32" height="12" rx="6"/><rect class="keycap" id="shape-pause" x="211" y="111" width="32" height="12" rx="6"/><text x="173" y="102" style="font-size:10px">SELECT</text><text x="227" y="102" style="font-size:10px">START</text><circle cx="141" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><circle cx="259" cy="184" r="39" fill="#061019" stroke="#657987" stroke-width="3"/><path id="shape-left" d="m99 175-10 9 10 9z"/><path id="shape-right" d="m183 175 10 9-10 9z"/><circle class="keycap" id="steerStick" cx="141" cy="184" r="24"/><circle class="keycap" id="shape-crew" cx="259" cy="184" r="24"/></svg>'}function pm({pad:i,show:e,close:t,play:n,remap:r}){let s,o,a,c=!1,l=()=>{s=new Zf,o="",a="",c=!1};function u(){l(),e('<section id="padCheck"><h3><em></em>Controller check</h3><div class="device"><i></i><span id="deviceName">Looking for input</span><select aria-label="Controller" id="devices" hidden></select></div><div class="padColumns"><div>'+d2()+'<div class="pcMeters">'+[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([d,x])=>"<div>"+x+' <b id="pcVal-'+d+'"></b><div class="gauge"><i id="pcBar-'+d+'"></i></div></div>').join("")+'</div><p id="lastInput"></p></div><div id="checklist">'+os.map(([d,x])=>'<div id="step-'+d+'"><i></i><span>'+x+'</span><b id="binding-'+d+'"></b></div>').join("")+'</div></div><div id="pcCue" role="status"><strong id="pcCount"></strong><span id="nextMove"></span></div><p>42 repair track \xB7 From the garage, press '+i.name("crew")+' to open. On the track use L1 to deploy or recall, Start to pilot and R2 to hammer.</p><div id="pcButtons"><button id="pcReset">Retest</button><button id="pcEdit">Remap</button><button id="pcGarage">Garage</button><button id="pcGo" class="primary">Battle Royale</button></div></section>'),An("devices").onchange=d=>{i.select(Number(d.target.value)),l()},An("pcReset").onclick=l,An("pcEdit").onclick=()=>r(u),An("pcGarage").onclick=t,An("pcGo").onclick=n,An("pop").scrollTop=0,h()}function h(){let d=i.g,x=i.state,y=d?d.index+" "+d.id:"";o!==y&&(l(),o=y);let m=An("devices"),p=i.devices||[],M=JSON.stringify(p.map(E=>[E.index,E.id]));if(m.dataset.list!==M){m.dataset.list=M,m.replaceChildren(),m.hidden=p.length<2;for(let E of p){let A=document.createElement("option");A.value=E.index,A.textContent="Pad "+(E.index+1),A.selected=E.index===d?.index,m.append(A)}}An("padCheck").classList.toggle("linked",!!d),Fo("deviceName",d?d.id+"  \xB7  "+(d.mapping==="standard"?"Standard":"Check layout"):i.unsupported?"Controller access unavailable":"Waiting for controller"),d&&!document.hidden&&s.sample(x);let T=os.find(([E])=>!s.passed.has(E)),g=s.passed.size,v=os.find(([E])=>s.active.has(E)&&!s.passed.has(E));for(let[E]of os){let A=An("step-"+E),b=An("shape-"+E),_=(x[E]||0)>.12;A.classList.toggle("done",s.passed.has(E)),A.classList.toggle("prompt",!!d&&T?.[0]===E),b.classList.toggle("moving",_),b.classList.toggle("target",!!d&&T?.[0]===E),Fo("binding-"+E,i.name(E))}for(let E of["reset","pause","crew"])An("shape-"+E).classList.toggle("moving",(x[E]||0)>.5);An("steerStick").setAttribute("cx",141+(x.steer||0)*13);for(let E of["steer","gas","brake"]){let A=x[E]||0,b=An("pcBar-"+E);Fo("pcVal-"+E,Math.round(A*100)+"%"),b.style.width=Math.abs(A)*(E==="steer"?50:100)+"%",E==="steer"&&(b.style.left=50+Math.min(A,0)*50+"%")}let S=os.filter(([E])=>(x[E]||0)>.12).map(([,E])=>E);if(d){let E=Array.from(d.buttons).findIndex(A=>A.pressed||A.value>.25);if(E>=0)a="Button "+E;else if(!S.length){let A=Array.from(d.axes).findIndex(b=>Math.abs(b)>.6);A>=0&&(a="Axis "+A)}}Fo("lastInput",d?S.length?S.join("  \xB7  "):a?"Last input  \xB7  "+a:"Inputs centered":"Keep this tab in front."),c=!!d&&!T,An("pcCue").classList.toggle("complete",c),Fo("pcCount",g+" / "+os.length),Fo("nextMove",d?c?"Controls verified. Press Start to race.":v?"Release the control to confirm.":s.armed.has(T[0])?i.custom[T[0]]!=null?"Use "+i.name(T[0])+" for "+T[1].toLowerCase()+".":T[2]+".":"Release the controls and center the stick.":i.unsupported?"Open the game directly in a desktop browser.":"Click here and tap a button on your Pro 2.")}function f(){return An("padCheck")?(h(),!document.hidden&&i.g&&(c&&i.edges.menu?n():i.edges.reset&&!os.some(([d])=>i.edges[d])&&t()),!0):!1}return{open:u,tick:f}}var as=[["gas","Accelerate","W",7,"R2"],["brake","Brake","S",6,"L2"],["left","Steer left","A","a0-","Stick \u2190"],["right","Steer right","D","a0+","Stick \u2192"],["nitro","Nitro","Shift",0,"Bottom"],["hand","Handbrake","F",1,"Right"],["fire","Fire mounted weapon","Space",2,"Left"],["ramL","Ram left","Q",4,"L1"],["ramR","Ram right","E",5,"R1"],["item","Use pickup","X",10,"L3"],["cam","Camera","C",3,"Top"],["reset","Recover / replay","R",8,"Select"],["pause","Pause / exit test","Esc",9,"Start"],["song","Next track","B",15,"D-pad \u2192"],["mute","Mute","M",14,"D-pad \u2190"],["hud","Toggle HUD","H",12,"D-pad \u2191"],["slow","Slow sand test","T",13,"D-pad \u2193"],["crew","42 track \xB7 Garage","G",11,"R3"]],Gs=i=>Math.min(1,Math.max(0,i||0)),Vs=(i,e)=>Number(i.axes[e])||0,Ri=(i,e)=>Gs(i.buttons[e]?.value??Number(i.buttons[e]?.pressed)),mm=i=>"dr-pad-3-"+i;function p2(i,e){return typeof e=="number"?Ri(i,e):Gs(typeof e=="string"?Vs(i,0)*(e==="a0-"?-1:1):(Vs(i,e.axis)-e.start)*e.sign/e.span)}var Bl=class{constructor(){this.g=null,this.custom={},this.dead=.12,this.gain=1,this.clear()}clear(){this.mask=0,this.analog=null,this.edges={},this.state={},this.lastButtons={},this.pending=null}save(){try{localStorage.setItem(mm(this.g.id),JSON.stringify({custom:this.custom,dead:this.dead,gain:this.gain}))}catch{}}defaults(){this.custom={},this.dead=.12,this.gain=1,this.save(),this.clear()}load(){this.custom={},this.dead=.12,this.gain=1;try{let e=JSON.parse(localStorage.getItem(mm(this.g.id)));e&&typeof e.custom=="object"&&e.custom&&(this.custom=e.custom,this.dead=Gs(e.dead),this.gain=e.gain||1)}catch{}}name(e){let t=this.custom[e];return t==null?as.find(n=>n[0]===e)?.[4]||"":typeof t=="string"?t==="a0-"?"Stick \u2190":"Stick \u2192":typeof t=="number"?"Btn "+t:"Axis "+t.axis+(t.sign<0?"\u2212":"+")}bind(e){this.g&&(this.pending={key:e,axes:Array.from(this.g.axes),buttons:Array.from(this.g.buttons,(t,n)=>Ri(this.g,n))})}learn(){let e=this.pending,t=this.g,n;for(let r=0;r<t.buttons.length;r++)if(Ri(t,r)>.55&&e.buttons[r]<.2){n=r;break}if(n==null)for(let r=0;r<t.axes.length;r++){let s=Vs(t,r),o=e.axes[r]||0,a=Math.sign(s-o);if(Math.abs(s-o)>.6){n={axis:r,start:o,sign:a,span:Math.max(.65,1-a*o)};break}}if(n!=null){let r=as.find(([s,,,o])=>s!==e.key&&JSON.stringify(this.custom[s]??o)===JSON.stringify(n));r&&(this.custom[r[0]]=this.custom[e.key]??as.find(s=>s[0]===e.key)[3]),this.custom[e.key]=n,this.pending=null,this.save(),this.suppress=!0}}select(e){let t=this.devices?.find(n=>n.index===e);t&&(this.preferred=t.id,this.slot=e)}poll(e){if(this.edges={},this.connected=this.lost=!1,e===void 0)try{e=globalThis.navigator?.getGamepads?.()}catch{e=null}this.unsupported=!e;let t=Array.from(e||[]).filter(u=>u&&u.connected!==!1);this.devices=t;let n=this.g,r=t.find(u=>u.id===this.preferred&&u.index===this.slot)||t.find(u=>u.id===this.preferred)||t.find(u=>/8bitdo|pro 2/i.test(u.id))||t.find(u=>u.index===n?.index&&u.id===n?.id)||t[0];if(!r){this.lost=!!n,this.g=null,n&&this.clear();return}this.g=r,(!n||r.index!==n.index||r.id!==n.id)&&(this.clear(),this.load(),this.connected=!0,this.suppress=!0),this.pending&&this.learn();let s={},o=this.lastButtons;for(let[u,,,h]of as)s[u]=p2(r,this.custom[u]??h);let a=s.right-s.left,c=Gs((Math.abs(a)-this.dead)/(1-this.dead));s.steer=Math.sign(a)*Gs((c*.63+c*c*.37)*this.gain);for(let u of["gas","brake"])s[u]=Gs((s[u]-.04)/.96);this.state=s;let l={...s,ok:Ri(r,0),back:Ri(r,1),menu:Ri(r,9),tabLeft:Ri(r,14),tabRight:Ri(r,15),prev:+(Ri(r,14)>.5||Vs(r,0)<-.65),next:+(Ri(r,15)>.5||Vs(r,0)>.65),up:+(Ri(r,12)>.5||Vs(r,1)<-.65),down:+(Ri(r,13)>.5||Vs(r,1)>.65)};if(!this.pending&&!this.suppress)for(let u in l)l[u]>.5&&!(o[u]>.5)&&(this.edges[u]=!0);this.suppress=!1,this.lastButtons=l,this.mask=(s.item>.5?1024:0)|(s.gas?1:0)|(s.brake?2:0)|(s.hand>.5?4:0)|(s.nitro>.5?8:0)|(s.ramL>.5?16:0)|(s.ramR>.5?32:0)|(s.fire>.5?64:0)|(s.steer<0?128:s.steer>0?256:0)|(this.edges.reset?512:0),this.analog={gas:s.gas,brake:s.brake,steer:s.steer}}combine(e){if(!this.g||this.pending)return[e,null];let t=this.analog;return[e|this.mask,{gas:e&1?1:t.gas,brake:e&2?1:t.brake,steer:e&384?+!!(e&256)-+!!(e&128):t.steer}]}};var Zi=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],Ji=fm(Zi),Wt=12e3,Jf=["Red Basin","Knife Ridge","Salt Flats","The Narrows","Star Dunes","Sunset Run"],{sin:Mt,cos:Yi,abs:dt,atan:No,exp:$M,max:gi,min:cs}=Math,Re=(i,e,t)=>gi(e,cs(i,t)),Kf=i=>Re(Math.floor(i/2e3),0,5);function $i(i){return i=Re(i,0,1),i*i*(3-2*i)}var Ki=i=>$i(cs((i-3920)/260,(6110-i)/260)),Ot=i=>9.64+.55*Mt(i/131)+.32*Mt(i/64)+Ki(i)*1.2-.79*$i(cs((i-6e3)/250,(8050-i)/240)),Hs=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],zl=new Float32Array(Wt+1);function gm(i){if(!i||i===Hs.length-1)return 0;let[e,t]=Hs[i],[n,r]=Hs[i-1],[s,o]=Hs[i+1],a=(t-r)/(e-n),c=(o-t)/(s-e);return a*c<=0?0:2*a*c/(a+c)}for(let i=1;i<Hs.length;i++){let[e,t]=Hs[i-1],[n,r]=Hs[i],s=n-e,o=gm(i-1)*s,a=gm(i)*s;for(let c=e;c<=n;c++){let l=(c-e)/s;zl[c]=t+(r-t)*$i(l)+l*(1-l)*(o*(1-l)-a*l)}}function ut(i){if(i<=0||i>=Wt)return 0;let e=Math.floor(i);return zl[e]+(i-e)*(zl[e+1]-zl[e])}var oi=i=>(ut(i+2)-ut(i-2))*.25,Zn=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],Ws=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],xt=[];function Pi(i,e,t){xt.push({s:i,x:ut(i)+e,kind:t})}Pi(65,-2.65,"nitro");Pi(65,2.65,"shield");for(let i=0;i<Zn.length;i++){let[e]=Zn[i],t=i%2?1:-1,n=Zn[i+1]?.[0]??Wt,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(Pi(e+25,s,Ws[i%3]),i%4===2&&Pi(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);Pi(o,-a,Ws[(i+1)%3]),Pi(o,a,Ws[3+[2,3,1,0,1,3][i%6]])}i+1<Zn.length&&r>270&&Pi(n-76,-t*(i%4===1?.25:2.8),Ws[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;xt.every(t=>dt(t.s-e)>14)&&Zn.every(t=>dt(t[0]-e)>22)&&Pi(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(xt.some(r=>dt(r.s-n)<14)||Zn.some(r=>n>=r[0]-13&&n<r[0]+48))){Pi(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Pi(87,-1.2,"fury");Pi(245,0,"fury");var fc=xt.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,e)=>i-e);for(let i=1;i<fc.length;i++){let e=Math.round((fc[i]+fc[i-1])/2);if(!(fc[i]-fc[i-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let n=e+t;if(!(xt.some(r=>dt(r.s-n)<18)||Zn.some(r=>n>=r[0]-15&&n<r[0]+70))){Pi(n,0,"fury");break}}}xt.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var Vl=new Float32Array(Wt+1);for(let[i,e,t]of Zn)for(let n=-t;n<=t;n++)Vl[i+n]=e*.5*(1+Yi(n*Math.PI/t));function m2(i){let e=Math.floor(i);return(i>0&&i<Wt?Vl[e]+(i-e)*(Vl[e+1]-Vl[e]):0)+(1-Ki(i))*(3.5*Mt(i*.011)+1.3*Mt(i*.023)+.28*Mt(i*.047))+.19*Mt(i*.031)}function ye(i,e){let t=i-ut(e),n=dt(t);if(n>=240)return 0;let r=1-Ki(e),s=0;if(n<84){s=m2(e)+r*(t*.019*Mt(e*.026)+.067*Mt(e*.095+i*.22)+.028*Yi(e*.159-i*.16));let x=$i((n-Ot(e)+1.1)/51);if(x&&(s+=x*(13+8*Mt(e/48+i/26)+3*Mt(i/11+e/17)+6*Yi(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*Mt(.024*e-.013*i)+.15*Mt(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*Yi(e*.052+i*.017),c=.058*i-.019*e+.81*Mt(.018*i+.027*e),l=Mt(o+.24*Yi(2*o)+.065*Mt(c)),u=1.17-1.155*Math.sqrt(l*l+.025),h=Mt(c*.73+Mt(o)*1.23),f=1.1-1.09*Math.sqrt(h*h+.018),d=1.7+(.09+.91*r)*(u*(16.8+6.5*Yi(a))+5.2*Mt(a*.73)+2.3*Mt(.041*i+.023*e)+f*(2.3+2.8*u));return n<84?s+$i((n-20)/64)*(d-s):d*(1-$i((n-120)/120))}var g2=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function x2(i,e={},t=!1){let n=e.model??i%5,r=t?48:Math.floor(i/2)*7,s=t?0:i%2?2.65:-2.65;return{i,name:e.name||g2[i],model:n,bot:!e.name,x:s,s:r,y:ye(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:ss({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Oo(i=[],e=!1){let t=e?1:Re(i.length,2,10),n=Array.from({length:t},(r,s)=>x2(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n,spent:[]}}var xm=1e3;function Hl(i=0,e=[],t){typeof e=="number"&&(t=e,e=[]),t??=Math.floor(Math.random()*4294967296);let n=e.length?e.slice(0,10):[{name:"You",model:i}],r=Oo(Array.from({length:10},(u,h)=>n[h]||{}));Object.assign(r,{royale:!0,seed:t>>>0,nextCut:xm,lastCut:null});let s=r.seed;function o(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let a=[4,5,6,7,2,3,0,1,8,9],c=r.list.map(u=>u.model);for(let u=9;u>n.length;u--){let h=n.length+Math.floor(o()*(u-n.length+1)),f=c[u];c[u]=c[h],c[h]=f}let l={alive:10};for(let u of r.list){let h=a[u.i];u.s=Math.floor(h/2)*9,u.y=ye(u.x,u.s),u.lives=1,u.shield=5,u.field=l,u.model=c[u.i],u.ammo=ss(u),u.line=(h%2?1:-1)*(1.6+o()*3.8),u.pace=43+o()*11,u.phase=o()*Math.PI*2}return r}function vm(i,e){i.out=gi(.001,e),i.hp=i.lives=i.v=i.vx=i.vy=i.boost=i.fury=i.nitro=i.shield=0,i.field.alive--}function v2(i){let e=null,t=null;for(let n of i.list)n.out||((!e||n.s>e.s)&&(e=n),(!t||n.s<=t.s)&&(t=n));e!==t&&e.s>=i.nextCut&&(i.lastCut={name:t.name,i:t.i,t:i.t,s:i.nextCut},t.cut=!0,vm(t,i.t),i.nextCut+=xm)}function Gl(i,e){i.event=e,i.flash=1.3}function ls(i,e,t,n,r=0){if(e.field?.alive===1||e.shield>0||r===-1&&e.gunLock>0||e.reboot>0||e.done||e.out)return;let s=e.v,o=e.vx,a=1/Math.sqrt(Zi[e.model].mass);e.hp=gi(0,e.hp-Math.round(t*a)),e.hit=.46,r!==-1&&(e.shield=e.field?1.8:.96),r===-1?(e.hit=.17,i.bot?e.shield=e.field?.78:1.35:e.gunLock=Xi(i)===3?.18:.27):r&&Gl(e,r),r!==8&&r!==9&&r!==-1&&(e.vx+=n*7*a,e.v*=1-(i?.105:.22)*a),e.hp||(e.wreck++,e.launchV=s,e.launchX=o,i&&i!==e&&i.kos++,e.slot=e.ttl=e.jam=0,e.lives--,e.v*=.38,e.shield=6,e.nitro=0,e.fury=0,e.boost=0,e.lives?e.reboot=2.25:e.field?vm(e,e.raceTime):(e.out=gi(.001,e.raceTime),e.v=e.vx=e.vy=0))}function Wl(i,e,t){if(i.spent.includes(e.id))return;i.spent.push(e.id);let n=ye(e.x,e.s);for(let r of i.list){let s=Math.hypot(r.x-e.x,r.s-e.s,(r.y-n)*1.6);s<7&&ls(t,r,s<2.2?23:17*(1-(s-2.2)/4.8)+3,r.x>=e.x?.55:-.55,3)}}function y2(i,e){for(;i.cursor<xt.length&&xt[i.cursor].s<=i.s;){let t=xt[i.cursor++],n=Ws.indexOf(t.kind)+1;if(i.reboot||i.out||dt(t.x-i.x)>(n<4?2.03:2.1))continue;let r=i.y-ye(i.x,i.s);if(n===3)r<1.12&&Wl(e,t,null);else if(n<=2){if(r<1.12){let s=n===2&&dt(t.x-i.x)<1.12,o=s&&i.v>72?140:(n===2?18:11)+gi(0,i.v-48)*(s?.67:.21);ls(null,i,o,i.x>=t.x?.55:-.55,n)}}else if(r<1.9){if(n>=8){if(i.slot||e.t-i.useT<.81)continue;i.slot=n-7,i.ttl=7,Gl(i,n+3);continue}Gl(i,n),n===4&&(i.charge=100,i.nitro=4),n===5&&(i.hp=cs(100,i.hp+50)),n===6&&(i.shield=8),n===7&&lm(i)}}}function ym(i,e,t){for(let n of i.list){if(i.t-n.fogT>4||n.fs<e.s-3||n.fs>t.s+2)continue;let r=Re((n.fs-e.s)/(t.s-e.s),0,1);if(dt(e.x+(t.x-e.x)*r-n.fx)<5.2)return!0}return!1}function _2(i,e){if(e.use++,e.used=e.slot,e.slot=e.ttl=0,e.useT=i.t,e.ox=e.x,e.os=e.s,e.oy=e.y+1.74,e.used===1){let t=60,n=null;for(let r of i.list){let s=r.s-e.s;s>2&&s<t&&!r.out&&!r.reboot&&!r.done&&dt(r.x-e.x-s*Math.tan(e.yaw))<5+s*.22&&!ym(i,e,r)&&(n=r,t=s)}e.ts=n?n.s+.8*n.v*Yi(n.yaw):e.s+gi(32,20+.8*e.v*Yi(e.yaw)),e.tx=n?n.x+.8*n.vx:e.x+(e.ts-e.s)*Math.tan(e.yaw),e.ty=ye(e.tx,e.ts)+.45}else if(e.used===2)for(let t of i.list)t===e||t.out||t.reboot||t.done||t.shield>0||Math.hypot(t.x-e.x,t.s-e.s)>25||(t.jam=1.65,t.v*=.8,t.boost=t.nitro=0);else e.fogT=i.t,e.fx=e.x,e.fs=e.s-2}function b2(i,e){e.det=e.use;for(let t of i.list){let n=Math.hypot(t.x-e.tx,t.s-e.ts,t.y+.45-e.ty);n<10&&ls(e,t,(e.bot?15:46)*(1-.78*n/10),t.x>=e.tx?.9:-.9,14)}for(let t of xt)t.kind==="barrel"&&Math.hypot(t.x-e.tx,t.s-e.ts)<9&&Wl(i,t,e)}function S2(i,e,t,n){e.rocketT=i.t,e.rx=e.x+2.3*Mt(e.yaw),e.rs=e.s+2.3*Yi(e.yaw),e.ry=e.y+1.7,e.ex=e.x+e.dx+(t?t.vx*.32:0),e.es=e.s+e.beam+(t?t.v*Yi(t.yaw)*.32:0),e.ey=ye(e.ex,e.es)+(t?1.1:n?.6:.12);let r=Math.ceil(Math.hypot(e.ex-e.rx,e.es-e.rs));for(let s=1;s<r;s++){let o=s/r,a=e.rx+(e.ex-e.rx)*o,c=e.rs+(e.es-e.rs)*o,l=ye(a,c);if(!(e.ry+(e.ey-e.ry)*o>l)){e.ex=a,e.es=c,e.ey=l,e.target=-1;break}}}function M2(i,e){if(e.exploded=e.round,!i.test){for(let t of i.list){if(t===e)continue;let n=Math.hypot(t.x-e.ex,t.s-e.es,t.y+1-e.ey);n<9&&ls(e,t,(e.bot?17:48)*(1-.85*n/9),t.x>=e.ex?.9:-.9,14)}for(let t of xt)t.kind==="barrel"&&Math.hypot(t.x-e.ex,t.s-e.es)<8&&Wl(i,t,e)}}function T2(i,e,t){let n=e.list;if(t&48&&i.ram<=0){i.dir=t&16?-1:1,i.ram=i.fury?.72:1.8;for(let r of n)r!==i&&dt(r.s-i.s)<5.3&&dt(r.y-i.y)<2&&(r.x-i.x)*i.dir>0&&dt(r.x-i.x)<6.5&&ls(i,r,i.bot?i.fury?25:16:i.fury?37:21,i.dir)}if(t&64&&i.shot<=0){let r=Math.tan(i.yaw),s=76,o=null,a=null;for(let l of n){let u=l.s-i.s;u>2.4&&u<s&&dt(l.x-i.x-u*r)<1.85+u*.132&&!l.done&&!l.out&&!l.reboot&&!ym(e,i,l)&&(s=u,o=l)}if(!e.test)for(let l=i.cursor;l<xt.length;l++){let u=xt[l],h=u.s-i.s;if(h>=s)break;if(h>2.3&&u.kind==="barrel"&&!e.spent.includes(l)&&dt(u.x-i.x-h*r)<1.36+h*.082){a=u,s=h,o=null;break}}cm(i);let c=o||a;i.dx=c?c.x-i.x:r*s+Mt(i.round*43)*1.23,i.dy=o?o.y-i.y-.7:a?ye(a.x,a.s)-i.y-1.24:s*Mt(i.pitch)-2.9;for(let l=3;l<s;l+=1.4){let u=l/s;if(!(i.y+1.91+i.dy*u>ye(i.x+i.dx*u,i.s+l))){s=l,i.dx*=u,i.dy*=u,o=a=null;break}}if(i.beam=s,i.target=o?o.i:a?-2:-1,jt(i.model)==="rocket")return S2(e,i,o,a);a&&Wl(e,a,i),o&&ls(i,o,um(i),0,-1)}}function w2(i,e){let t=dt(oi(i.s+48)-oi(i.s+8));if(e.royale){let a=e.front-i.s,c=Re((10-i.field.alive)/8,0,1),l=i.pace+c*3.4+2.7*Mt(i.phase+e.t*.47)+Re(a*.101,-8,13)-8*t,u=i.v<l?1:0;if(a>25&&i.charge>(i.boost?1:16)&&t<.32&&i.v<l+5&&(u|=9),e.t>13&&Mt(i.phase+e.t*.429)>.97-c*.09)for(let h of e.list)i===h||h.out||h.done||h.shield||(dt(h.s-i.s)<4&&dt(h.x-i.x)<6?u|=h.x<i.x?16:32:h.s>i.s&&h.s-i.s<39&&dt(h.x-i.x-(h.s-i.s)*Math.tan(i.yaw))<3&&(u|=64));return u}let n=e.list.find(a=>!a.bot&&!a.out&&!a.done),r=n?n.s-i.s:0,s=55+2.8*Mt(i.i*29+e.t*.55)+Re(r*.23,-16,17)-11*t,o=(i.v<s?1:0)|(r>16&&i.charge>(i.boost?1:18)&&t<.29?8:0);if(e.t>8&&Mt(i.i*6.8+e.t*.73)>.9)for(let a of e.list)i===a||a.out||a.done||(dt(a.s-i.s)<4&&dt(a.x-i.x)<6?o|=a.x<i.x?16:32:a.s>i.s&&a.s-i.s<34&&dt(a.x-i.x-(a.s-i.s)*Math.tan(i.yaw))<2.8&&(o|=64));return o}function E2(i,e,t){let n=Re(i.v*1.6,46,102);for(let r=i.cursor;r<xt.length;r++){let s=xt[r],o=s.s-i.s;if(s.kind==="barrel"&&t.includes(r)||Ws.indexOf(s.kind)>=7&&(i.slot||dt(e-s.x+ut(s.s))>2.7)||s.s===65&&s.x<0)continue;if(o>n)break;let a=s.x-ut(s.s),c=a;if(Ws.indexOf(s.kind)<3){if(i.shield>o/gi(1,i.v)||dt(e-a)>2.3||i.v>43&&Zn.some(l=>s.s===l[0]+25))continue;c=a<0?2.8:-2.8}else{if(s.kind==="repair"&&i.hp>86)continue;if(i.field&&dt(e-a)>3.8&&s.kind!=="repair")continue}return e+(c-e)*$i((n-o)/(n*.6))}return e}function A2(i,e){i.x=ut(e),i.v*=.47,i.y=ye(i.x,e),i.vy=0,i.yaw=No(oi(e)),i.vx=Mt(i.yaw)*i.v,i.steer=0,i.reset=3,i.air=0,i.pitch=i.roll=i.land=0}function Xl(i,e,t,n=[]){if(i.t+=t,i.t<0)return;let r=i.list;if(i.royale){i.front=0;for(let s of r)!s.bot&&!s.out&&(i.front=gi(i.front,s.s));if(!i.front)for(let s of r)s.out||(i.front=gi(i.front,s.s))}for(let s of r)s.raceTime=i.t;for(let s of r)s.rocketT>=0&&s.exploded!==s.round&&i.t-s.rocketT>=.32&&M2(i,s);for(let s of r)s.used===1&&s.det!==s.use&&i.t-s.useT>=.8&&b2(i,s);for(let s of r){if(s.done||s.out)continue;let o=i.test?1|e[s.i]&64:s.bot?w2(s,i):e[s.i]||0,a=(Ji[i.series]||Zi)[s.model],c=s.s,l=$n[s.suspension]||$n[0];for(let ie of["gunLock","ttl","jam","hit","land","ram","shot","shield","reset","fury","nitro","flash"])s[ie]=gi(0,s[ie]-t);!s.fury&&s.mgLevel===3&&(s.mgLevel=2),s.ttl||(s.slot=0);let u=!!(o&1024);s.slot&&!s.jam&&!s.reboot&&(u&&!s.held||s.bot&&s.ttl<5.7-s.i*.17)&&_2(i,s),s.held=u,s.jam&&(o&=-121),!s.ammo&&!s.shot&&(s.ammo=ss(s)),s.reboot>0&&(o=0,s.reboot=gi(0,s.reboot-t),s.reboot||(s.hp=100,s.ammo=ss(s),s.shot=0)),o&512&&!s.reset&&A2(s,c);let h=s.x-ut(c),f=Ot(c),d=dt(h)-f,x=$i((d+.8)/6),y=.22*x+.53*$i((d-4)/22),m=!i.test&&!s.bot&&!s.reboot?n[s.i]:null,p=m?Re(m.gas||0,0,1):+!!(o&1),M=m?Re(m.brake||0,0,1):+!!(o&2),T=o&4,g=!s.jam&&(s.nitro>0||o&8&&s.charge>.35&&p>0);s.boost=g?1:0;let v=(i.royale?i.front:r[0].s)-c,S=s.bot?5+(i.royale?12:24)*$i((v-18)/58):5;if(s.charge=Re(s.charge+t*(s.nitro>0?0:g?-29:o&8?0:S),0,100),o&112&&T2(s,i,o),s.out)continue;let E=ye(s.x,c),A=s.y-E<.045&&s.air<.065,b=a.grip*(T?.46:1)*(A?1:.075)*(1-(.27-l.grip)*x),_=m?Re(m.steer||0,-1,1):+!!(o&256)-+!!(o&128),I=Re(s.v/10,0,1)*(1.22-.0065*s.v)*(T?1.42:1)*(1-.22*x);if(s.bot||i.test){let ie=Re(s.v*.74,12,50),le=i.test?0:i.royale?s.line+Mt(c/44+s.phase)*.64:(2.8*(s.i%2?1:-1)+Mt(s.s/44+s.i)*.47)*(1-.87*$i((dt(r[0].s-c)-8)/20)),se=No((ut(c+ie)+(i.test?0:E2(s,le,i.spent))-s.x)/ie);_=Re((se-s.yaw)*5,-1,1)}s.steer+=(_-s.steer)*t*(_?9:13),s.yaw=Re(s.yaw+s.steer*t*I*(A?1:.38),-.94,.94);let D=Mt(s.yaw),w=Yi(s.yaw),R=Re((ye(s.x+D,c+w)-ye(s.x-D,c-w))*.5,-.88,.88),O=p*a.acc*(s.jam?.28:1)+(g?15+4*(1-Re(s.v/45,0,1)):0)-M*29-(T?8:0)-R*9.81;s.v=Re(s.v+t*((A?O:0)-a.acc*(s.v/a.top)**2-(p?0:1.6)-(A?y*s.v*(1-l.loss):0)-dt(s.steer)*s.v*.05),0,78),s.vx+=(s.v*D-s.vx)*cs(1,t*b);let B=s.v*w;s.x+=t*s.vx,s.s+=t*B;let j=ye(s.x,s.s);if(s.vy-=t*9.81,s.y+=s.vy*t,s.y<=j){if(s.air>.14){let ie=dt(s.vy-(j-E)/t);s.land=Re(ie*.052,.08,.56),!i.test&&ie>11.8&&ls(null,s,cs(12,4+(ie-11.8)*1.8)*(1-l.absorb),0,8),!i.test&&s.air>=.48&&s.v>18&&ie<=11.8&&s.charge<99&&dt(s.x-ut(s.s))<Ot(s.s)&&dt(s.yaw-No(oi(s.s)))<.31&&!s.hit&&(s.charge=cs(100,s.charge+12),Gl(s,10))}s.vy=(j-E)/t,s.y=j,s.air=0}else s.air+=t;let J=No((ye(s.x+1.5*D,s.s+1.5*w)-ye(s.x-1.5*D,s.s-1.5*w))/3),ge=No((ye(s.x+w,s.s-D)-ye(s.x-w,s.s+D))*.5);s.pitch+=((s.air>.065?No(s.vy/gi(B,1))*.85:J)-s.pitch)*t*10,s.roll+=(ge+s.steer*.095-s.roll)*t*8,i.test||y2(s,i),!s.out&&s.s>=Wt&&(s.done=i.t,s.s=Wt,s.v=0)}for(let s of r)for(let o of r)if(s.i<o.i&&!s.done&&!s.out&&!o.done&&!o.out&&!s.reboot&&!o.reboot&&dt(s.s-o.s)<4&&dt(s.x-o.x)<2.42&&dt(s.y-o.y)<1.65){let a=o.x-s.x,c=o.s-s.s,l=Math.sign(a)||1,u=dt(c)<2.92?(s.vx-o.vx)*l:(s.v-o.v)*Math.sign(c);if(u>12)for(let h of[s,o])ls(null,h,u>=65?140:cs(72,u*.35+gi(0,u-24)*1.55),0,9);if(s.out||o.out||s.reboot||o.reboot)continue;if(dt(c)<2.92){let h=(2.42-dt(a))*.52*l;s.x-=h,o.x+=h,(o.vx-s.vx)*l<0&&(s.vx-=l*2,o.vx+=l*2)}else{let h=c>0?o:s,f=c>0?s:o;if(f.v>h.v){let d=(f.v-h.v)*.58;f.v-=d,h.v+=d*.8}f.s-=t*2,f.vx+=(f.x>h.x?1:-1)*t*18}}if(i.royale&&v2(i),!i.test&&r.length>1){let s=null,o=0;for(let a of r)a.out||(s=a,o++);o===1&&!s.done&&(s.done=i.t,s.v=0)}}var dc=i=>i.slice().sort((e,t)=>e.out||t.out?e.out&&t.out?t.out-e.out:e.out?1:-1:e.done||t.done?e.done&&t.done?e.done-t.done:e.done?-1:1:t.s-e.s);var Qf=Wt/1e3,jf=new Map;function _m(i){let e="dr-solo-km-v1-"+i;if(jf.has(e))return jf.get(e);let t;try{t=JSON.parse(localStorage.getItem(e))}catch{}let n=Array.from({length:Qf},(s,o)=>Number.isFinite(t?.[o])&&t[o]>0?t[o]:null),r={key:e,best:n};return jf.set(e,r),r}var ed=i=>_m(i).best[Qf-1];function bm(i){let{key:e,best:t}=_m(i),n=0,r=null,s=0;return{get improved(){return s},get latest(){return r},update(o,a){for(;n<Qf&&o>=(n+1)*1e3&&a>0;){let c=t[n],l=!c||a<c;if(l){c&&s++,t[n]=a;try{localStorage.setItem(e,JSON.stringify(t))}catch{}}r={km:++n,at:a,delta:c?a-c:null,record:l}}}}}var Qm=0,Bd=1,e1=2;var $c=1,t1=2,vr=3,nr=0,Rn=1,_t=2,Xr=0,Ks=1,li=2,zd=3,Vd=4,n1=5,vs=100,i1=101,r1=102,s1=103,o1=104,a1=200,c1=201,l1=202,u1=203,bu=204,Su=205,h1=206,f1=207,d1=208,p1=209,m1=210,g1=211,x1=212,v1=213,y1=214,eh=0,th=1,nh=2,js=3,ih=4,rh=5,sh=6,oh=7,ah=0,_1=1,b1=2,qr=0,S1=1,M1=2,T1=3,w1=4,E1=5,A1=6,C1=7;var Gd=300,ro=301,so=302,va=303,ch=304,Zc=306,Kn=1e3,gs=1001,mr=1002,ai=1003,R1=1004;var Jc=1005;var rn=1006,lh=1007;var Pn=1008;var ir=1009,Hd=1010,Wd=1011,ya=1012,uh=1013,yr=1014,rr=1015,_a=1016,hh=1017,fh=1018,ba=1020,Xd=35902,qd=35899,Yd=1021,$d=1022,jn=1023,ra=1026,Sa=1027,dh=1028,ph=1029,Zd=1030,mh=1031;var gh=1033,Kc=33776,jc=33777,Qc=33778,el=33779,xh=35840,vh=35841,yh=35842,_h=35843,bh=36196,Sh=37492,Mh=37496,Th=37808,wh=37809,Eh=37810,Ah=37811,Ch=37812,Rh=37813,Ph=37814,Ih=37815,Dh=37816,Lh=37817,Uh=37818,kh=37819,Fh=37820,Nh=37821,Oh=36492,Bh=36494,zh=36495,Vh=36283,Gh=36284,Hh=36285,Wh=36286;var Ac=2300,Mu=2301,yu=2302,Id=2400,Dd=2401,Ld=2402;var P1=3200,I1=3201;var Xh=0,D1=1,sr="",Ut="srgb",Qs="srgb-linear",Cc="linear",Ct="srgb";var Js=7680;var Ud=519,L1=512,U1=513,k1=514,Jd=515,F1=516,N1=517,O1=518,B1=519,Tu=35044,kt=35048;var Kd="300 es",tr=2e3,Rc=2001;var Hr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var td=Math.PI/180,wu=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function C2(i,e){return(i%e+e)%e}function nd(i,e,t){return(1-t)*i+t*e}function pr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],x=s[o+2],y=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=y;return}if(h!==y||c!==f||l!==d||u!==x){let m=1-a,p=c*f+l*d+u*x+h*y,M=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let v=Math.sqrt(T),S=Math.atan2(v,p*M);m=Math.sin(m*S)/v,a=Math.sin(a*S)/v}let g=a*M;if(c=c*m+f*g,l=l*m+d*g,u=u*m+x*g,h=h*m+y*g,m===1-a){let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],x=s[o+3];return e[t]=a*x+u*h+c*d-l*f,e[t+1]=c*x+u*f+l*h-a*d,e[t+2]=l*x+u*d+a*f-c*h,e[t+3]=u*x-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"YZX":this._x=f*u*h+l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h-f*d*x;break;case"XZY":this._x=f*u*h-l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return id.copy(this).projectOnVector(e),this.sub(id)}reflect(e){return this.sub(id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},id=new G,Sm=new en,st=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],x=n[8],y=r[0],m=r[3],p=r[6],M=r[1],T=r[4],g=r[7],v=r[2],S=r[5],E=r[8];return s[0]=o*y+a*M+c*v,s[3]=o*m+a*T+c*S,s[6]=o*p+a*g+c*E,s[1]=l*y+u*M+h*v,s[4]=l*m+u*T+h*S,s[7]=l*p+u*g+h*E,s[2]=f*y+d*M+x*v,s[5]=f*m+d*T+x*S,s[8]=f*p+d*g+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,x=t*h+n*f+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=h*y,e[1]=(r*l-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=f*y,e[4]=(u*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rd.makeScale(e,t)),this}rotate(e){return this.premultiply(rd.makeRotation(-e)),this}translate(e,t){return this.premultiply(rd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rd=new st;function jd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function z1(){let i=sa("canvas");return i.style.display="block",i}var Mm={};function oa(i){i in Mm||(Mm[i]=!0,console.warn(i))}function V1(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Tm=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wm=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R2(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ct&&(r.r=Gr(r.r),r.g=Gr(r.g),r.b=Gr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(r.r=ia(r.r),r.g=ia(r.g),r.b=ia(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===sr?Cc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return oa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return oa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:e,whitePoint:n,transfer:Cc,toXYZ:Tm,fromXYZ:wm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Tm,fromXYZ:wm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var vt=R2();function Gr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bo,Eu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bo===void 0&&(Bo=sa("canvas")),Bo.width=e.width,Bo.height=e.height;let r=Bo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Bo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Gr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gr(t[n]/255)*255):t[n]=Gr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P2=0,aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sd(r[o].image)):s.push(sd(r[o]))}else s=sd(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function sd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var I2=0,od=new G,Nn=class i extends Hr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gs,r=gs,s=rn,o=Pn,a=jn,c=ir,l=i.DEFAULT_ANISOTROPY,u=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=xs(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(od).x}get height(){return this.source.getSize(od).y}get depth(){return this.source.getSize(od).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Gd;Nn.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],x=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,g=(d+1)/2,v=(p+1)/2,S=(u+f)/4,E=(h+y)/4,A=(x+m)/4;return T>g&&T>v?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=S/n,s=E/n):g>v?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=S/r,s=A/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=E/s,r=A/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-x)*(m-x)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(h-y)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Au=class extends Hr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Nn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new aa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends Au{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pc=class extends Nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ai,this.minFilter=ai,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cu=class extends Nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ai,this.minFilter=ai,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(s,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ql.copy(n.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pc),Yl.subVectors(this.max,pc),zo.subVectors(e.a,pc),Vo.subVectors(e.b,pc),Go.subVectors(e.c,pc),us.subVectors(Vo,zo),hs.subVectors(Go,Vo),qs.subVectors(zo,Go);let t=[0,-us.z,us.y,0,-hs.z,hs.y,0,-qs.z,qs.y,us.z,0,-us.x,hs.z,0,-hs.x,qs.z,0,-qs.x,-us.y,us.x,0,-hs.y,hs.x,0,-qs.y,qs.x,0];return!ad(t,zo,Vo,Go,Yl)||(t=[1,0,0,0,1,0,0,0,1],!ad(t,zo,Vo,Go,Yl))?!1:($l.crossVectors(us,hs),t=[$l.x,$l.y,$l.z],ad(t,zo,Vo,Go,Yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fr=[new G,new G,new G,new G,new G,new G,new G,new G],ji=new G,ql=new gr,zo=new G,Vo=new G,Go=new G,us=new G,hs=new G,qs=new G,pc=new G,Yl=new G,$l=new G,Ys=new G;function ad(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ys.fromArray(i,s);let a=r.x*Math.abs(Ys.x)+r.y*Math.abs(Ys.y)+r.z*Math.abs(Ys.z),c=e.dot(Ys),l=t.dot(Ys),u=n.dot(Ys);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var D2=new gr,mc=new G,cd=new G,xr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):D2.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mc.subVectors(e,this.center);let t=mc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(mc,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mc.copy(e.center).add(cd)),this.expandByPoint(mc.copy(e.center).sub(cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nr=new G,ld=new G,Zl=new G,fs=new G,ud=new G,Jl=new G,hd=new G,ca=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nr.copy(this.origin).addScaledVector(this.direction,t),Nr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ld.copy(e).add(t).multiplyScalar(.5),Zl.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(ld);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Zl),a=fs.dot(this.direction),c=-fs.dot(Zl),l=fs.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*c-a,f=o*a-c,x=s*u,h>=0)if(f>=-x)if(f<=x){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-x?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=x?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ld).addScaledVector(Zl,f),d}intersectSphere(e,t){Nr.subVectors(e.center,this.origin);let n=Nr.dot(this.direction),r=Nr.dot(Nr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Nr)!==null}intersectTriangle(e,t,n,r,s){ud.subVectors(t,e),Jl.subVectors(n,e),hd.crossVectors(ud,Jl);let o=this.direction.dot(hd),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,e);let c=a*this.direction.dot(Jl.crossVectors(fs,Jl));if(c<0)return null;let l=a*this.direction.dot(ud.cross(fs));if(l<0||c+l>o)return null;let u=-a*fs.dot(hd);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,d,x,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,d,x,y,m)}set(e,t,n,r,s,o,a,c,l,u,h,f,d,x,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=x,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ho.setFromMatrixColumn(e,0).length(),s=1/Ho.setFromMatrixColumn(e,1).length(),o=1/Ho.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,x=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+x*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=x+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,x=l*u,y=l*h;t[0]=f+y*a,t[4]=x*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-x,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,x=l*u,y=l*h;t[0]=f-y*a,t[4]=-o*h,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,x=a*u,y=a*h;t[0]=c*u,t[4]=x*l-d,t[8]=f*l+y,t[1]=c*h,t[5]=y*l+f,t[9]=d*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,x=a*c,y=a*l;t[0]=c*u,t[4]=y-f*h,t[8]=x*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+x,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*c,d=o*l,x=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-x,t[2]=x*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L2,e,U2)}lookAt(e,t,n){let r=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),ds.crossVectors(n,xi),ds.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),ds.crossVectors(n,xi)),ds.normalize(),Kl.crossVectors(xi,ds),r[0]=ds.x,r[4]=Kl.x,r[8]=xi.x,r[1]=ds.y,r[5]=Kl.y,r[9]=xi.y,r[2]=ds.z,r[6]=Kl.z,r[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],x=n[2],y=n[6],m=n[10],p=n[14],M=n[3],T=n[7],g=n[11],v=n[15],S=r[0],E=r[4],A=r[8],b=r[12],_=r[1],I=r[5],D=r[9],w=r[13],R=r[2],O=r[6],B=r[10],j=r[14],J=r[3],ge=r[7],ie=r[11],le=r[15];return s[0]=o*S+a*_+c*R+l*J,s[4]=o*E+a*I+c*O+l*ge,s[8]=o*A+a*D+c*B+l*ie,s[12]=o*b+a*w+c*j+l*le,s[1]=u*S+h*_+f*R+d*J,s[5]=u*E+h*I+f*O+d*ge,s[9]=u*A+h*D+f*B+d*ie,s[13]=u*b+h*w+f*j+d*le,s[2]=x*S+y*_+m*R+p*J,s[6]=x*E+y*I+m*O+p*ge,s[10]=x*A+y*D+m*B+p*ie,s[14]=x*b+y*w+m*j+p*le,s[3]=M*S+T*_+g*R+v*J,s[7]=M*E+T*I+g*O+v*ge,s[11]=M*A+T*D+g*B+v*ie,s[15]=M*b+T*w+g*j+v*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],x=e[3],y=e[7],m=e[11],p=e[15];return x*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+y*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+m*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],x=e[12],y=e[13],m=e[14],p=e[15],M=h*m*l-y*f*l+y*c*d-a*m*d-h*c*p+a*f*p,T=x*f*l-u*m*l-x*c*d+o*m*d+u*c*p-o*f*p,g=u*y*l-x*h*l+x*a*d-o*y*d-u*a*p+o*h*p,v=x*h*c-u*y*c-x*a*f+o*y*f+u*a*m-o*h*m,S=t*M+n*T+r*g+s*v;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=M*E,e[1]=(y*f*s-h*m*s-y*r*d+n*m*d+h*r*p-n*f*p)*E,e[2]=(a*m*s-y*c*s+y*r*l-n*m*l-a*r*p+n*c*p)*E,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*E,e[4]=T*E,e[5]=(u*m*s-x*f*s+x*r*d-t*m*d-u*r*p+t*f*p)*E,e[6]=(x*c*s-o*m*s-x*r*l+t*m*l+o*r*p-t*c*p)*E,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*d+t*c*d)*E,e[8]=g*E,e[9]=(x*h*s-u*y*s-x*n*d+t*y*d+u*n*p-t*h*p)*E,e[10]=(o*y*s-x*a*s+x*n*l-t*y*l-o*n*p+t*a*p)*E,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*E,e[12]=v*E,e[13]=(u*y*r-x*h*r+x*n*f-t*y*f-u*n*m+t*h*m)*E,e[14]=(x*a*r-o*y*r-x*n*c+t*y*c+o*n*m-t*a*m)*E,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,x=s*h,y=o*u,m=o*h,p=a*h,M=c*l,T=c*u,g=c*h,v=n.x,S=n.y,E=n.z;return r[0]=(1-(y+p))*v,r[1]=(d+g)*v,r[2]=(x-T)*v,r[3]=0,r[4]=(d-g)*S,r[5]=(1-(f+p))*S,r[6]=(m+M)*S,r[7]=0,r[8]=(x+T)*E,r[9]=(m-M)*E,r[10]=(1-(f+y))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ho.set(r[0],r[1],r[2]).length(),o=Ho.set(r[4],r[5],r[6]).length(),a=Ho.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qi.copy(this);let l=1/s,u=1/o,h=1/a;return Qi.elements[0]*=l,Qi.elements[1]*=l,Qi.elements[2]*=l,Qi.elements[4]*=u,Qi.elements[5]*=u,Qi.elements[6]*=u,Qi.elements[8]*=h,Qi.elements[9]*=h,Qi.elements[10]*=h,t.setFromRotationMatrix(Qi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=tr,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),x,y;if(c)x=s/(o-s),y=o*s/(o-s);else if(a===tr)x=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Rc)x=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=tr,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),x,y;if(c)x=1/(o-s),y=o/(o-s);else if(a===tr)x=-2/(o-s),y=-(o+s)/(o-s);else if(a===Rc)x=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ho=new G,Qi=new pt,L2=new G(0,0,0),U2=new G(1,1,1),ds=new G,Kl=new G,xi=new G,Em=new pt,Am=new en,On=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Em,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Am.setFromEuler(this),this.setFromQuaternion(Am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Ic=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},k2=0,Cm=new G,Wo=new en,Or=new pt,jl=new G,gc=new G,F2=new G,N2=new en,Rm=new G(1,0,0),Pm=new G(0,1,0),Im=new G(0,0,1),Dm={type:"added"},O2={type:"removed"},Xo={type:"childadded",child:null},fd={type:"childremoved",child:null},Rt=class i extends Hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k2++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new On,n=new en,r=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new st}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wo.setFromAxisAngle(e,t),this.quaternion.multiply(Wo),this}rotateOnWorldAxis(e,t){return Wo.setFromAxisAngle(e,t),this.quaternion.premultiply(Wo),this}rotateX(e){return this.rotateOnAxis(Rm,e)}rotateY(e){return this.rotateOnAxis(Pm,e)}rotateZ(e){return this.rotateOnAxis(Im,e)}translateOnAxis(e,t){return Cm.copy(e).applyQuaternion(this.quaternion),this.position.add(Cm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rm,e)}translateY(e){return this.translateOnAxis(Pm,e)}translateZ(e){return this.translateOnAxis(Im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jl.copy(e):jl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Or.lookAt(gc,jl,this.up):Or.lookAt(jl,gc,this.up),this.quaternion.setFromRotationMatrix(Or),r&&(Or.extractRotation(r.matrixWorld),Wo.setFromRotationMatrix(Or),this.quaternion.premultiply(Wo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dm),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O2),fd.child=e,this.dispatchEvent(fd),fd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Or.multiply(e.parent.matrixWorld)),e.applyMatrix4(Or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dm),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,e,F2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,N2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Rt.DEFAULT_UP=new G(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var er=new G,Br=new G,dd=new G,zr=new G,qo=new G,Yo=new G,Lm=new G,pd=new G,md=new G,gd=new G,xd=new At,vd=new At,yd=new At,Vr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),er.subVectors(e,t),r.cross(er);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){er.subVectors(r,t),Br.subVectors(n,t),dd.subVectors(e,t);let o=er.dot(er),a=er.dot(Br),c=er.dot(dd),l=Br.dot(Br),u=Br.dot(dd),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,x=(o*u-a*c)*f;return s.set(1-d-x,x,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zr)===null?!1:zr.x>=0&&zr.y>=0&&zr.x+zr.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,zr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,zr.x),c.addScaledVector(o,zr.y),c.addScaledVector(a,zr.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return xd.setScalar(0),vd.setScalar(0),yd.setScalar(0),xd.fromBufferAttribute(e,t),vd.fromBufferAttribute(e,n),yd.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(xd,s.x),o.addScaledVector(vd,s.y),o.addScaledVector(yd,s.z),o}static isFrontFacing(e,t,n,r){return er.subVectors(n,t),Br.subVectors(e,t),er.cross(Br).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return er.subVectors(this.c,this.b),Br.subVectors(this.a,this.b),er.cross(Br).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;qo.subVectors(r,n),Yo.subVectors(s,n),pd.subVectors(e,n);let c=qo.dot(pd),l=Yo.dot(pd);if(c<=0&&l<=0)return t.copy(n);md.subVectors(e,r);let u=qo.dot(md),h=Yo.dot(md);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(qo,o);gd.subVectors(e,s);let d=qo.dot(gd),x=Yo.dot(gd);if(x>=0&&d<=x)return t.copy(s);let y=d*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(Yo,a);let m=u*x-d*h;if(m<=0&&h-u>=0&&d-x>=0)return Lm.subVectors(s,r),a=(h-u)/(h-u+(d-x)),t.copy(r).addScaledVector(Lm,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(n).addScaledVector(qo,o).addScaledVector(Yo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},G1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Ql={h:0,s:0,l:0};function _d(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vt.workingColorSpace){if(e=C2(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=_d(o,s,e+1/3),this.g=_d(o,s,e),this.b=_d(o,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ut){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=G1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return vt.workingToColorSpace(Fn.copy(this),e),Math.round(lt(Fn.r*255,0,255))*65536+Math.round(lt(Fn.g*255,0,255))*256+Math.round(lt(Fn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,r=Fn.g,s=Fn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Ut){vt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,r=Fn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(Ql);let n=nd(ps.h,Ql.h,t),r=nd(ps.s,Ql.s,t),s=nd(ps.l,Ql.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new We;We.NAMES=G1;var B2=0,Li=class extends Hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B2++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=Ks,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bu,this.blendDst=Su,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==nr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bu&&(n.blendSrc=this.blendSrc),this.blendDst!==Su&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ud&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Jt=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new G,eu=new Be,z2=0,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eu.fromBufferAttribute(this,t),eu.applyMatrix3(e),this.setXY(t,eu.x,eu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),r=Lt(r,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tu&&(e.usage=this.usage),e}};var Dc=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lc=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},V2=0,Ii=new pt,bd=new Rt,$o=new G,vi=new gr,xc=new gr,xn=new G,nt=class i extends Hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V2++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jd(e)?Lc:Dc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,n){return Ii.makeTranslation(e,t,n),this.applyMatrix4(Ii),this}scale(e,t,n){return Ii.makeScale(e,t,n),this.applyMatrix4(Ii),this}lookAt(e){return bd.lookAt(e),bd.updateMatrix(),this.applyMatrix4(bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($o).negate(),this.translate($o.x,$o.y,$o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];vi.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];xc.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(vi.min,xc.min),vi.expandByPoint(xn),xn.addVectors(vi.max,xc.max),vi.expandByPoint(xn)):(vi.expandByPoint(xc.min),vi.expandByPoint(xc.max))}vi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)xn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(xn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)xn.fromBufferAttribute(a,l),c&&($o.fromBufferAttribute(e,l),xn.add($o)),r=Math.max(r,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new G,c[A]=new G;let l=new G,u=new G,h=new G,f=new Be,d=new Be,x=new Be,y=new G,m=new G;function p(A,b,_){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,_),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,b),x.fromBufferAttribute(s,_),u.sub(l),h.sub(l),d.sub(f),x.sub(f);let I=1/(d.x*x.y-x.x*d.y);isFinite(I)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(I),a[A].add(y),a[b].add(y),a[_].add(y),c[A].add(m),c[b].add(m),c[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,b=M.length;A<b;++A){let _=M[A],I=_.start,D=_.count;for(let w=I,R=I+D;w<R;w+=3)p(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let T=new G,g=new G,v=new G,S=new G;function E(A){v.fromBufferAttribute(r,A),S.copy(v);let b=a[A];T.copy(b),T.sub(v.multiplyScalar(v.dot(b))).normalize(),g.crossVectors(S,b);let I=g.dot(c[A])<0?-1:1;o.setXYZW(A,T.x,T.y,T.z,I)}for(let A=0,b=M.length;A<b;++A){let _=M[A],I=_.start,D=_.count;for(let w=I,R=I+D;w<R;w+=3)E(e.getX(w+0)),E(e.getX(w+1)),E(e.getX(w+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new G,s=new G,o=new G,a=new G,c=new G,l=new G,u=new G,h=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,x=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*u;for(let p=0;p<u;p++)f[x++]=l[d++]}return new rt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Um=new pt,$s=new ca,tu=new xr,km=new G,nu=new G,iu=new G,ru=new G,Sd=new G,su=new G,Fm=new G,ou=new G,ot=class extends Rt{constructor(e=new nt,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){su.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Sd.fromBufferAttribute(h,e),o?su.addScaledVector(Sd,u):su.addScaledVector(Sd.sub(t),u))}t.add(su)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(s),$s.copy(e.ray).recast(e.near),!(tu.containsPoint($s.origin)===!1&&($s.intersectSphere(tu,km)===null||$s.origin.distanceToSquared(km)>(e.far-e.near)**2))&&(Um.copy(s).invert(),$s.copy(e.ray).applyMatrix4(Um),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let m=f[x],p=o[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let g=M,v=T;g<v;g+=3){let S=a.getX(g),E=a.getX(g+1),A=a.getX(g+2);r=au(this,p,e,n,l,u,h,S,E,A),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=x,p=y;m<p;m+=3){let M=a.getX(m),T=a.getX(m+1),g=a.getX(m+2);r=au(this,o,e,n,l,u,h,M,T,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let m=f[x],p=o[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let g=M,v=T;g<v;g+=3){let S=g,E=g+1,A=g+2;r=au(this,p,e,n,l,u,h,S,E,A),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=x,p=y;m<p;m+=3){let M=m,T=m+1,g=m+2;r=au(this,o,e,n,l,u,h,M,T,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function G2(i,e,t,n,r,s,o,a){let c;if(e.side===Rn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===nr,a),c===null)return null;ou.copy(a),ou.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ou);return l<t.near||l>t.far?null:{distance:l,point:ou.clone(),object:i}}function au(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,nu),i.getVertexPosition(c,iu),i.getVertexPosition(l,ru);let u=G2(i,e,t,n,nu,iu,ru,Fm);if(u){let h=new G;Vr.getBarycoord(Fm,nu,iu,ru,h),r&&(u.uv=Vr.getInterpolatedAttribute(r,a,c,l,h,new Be)),s&&(u.uv1=Vr.getInterpolatedAttribute(s,a,c,l,h,new Be)),o&&(u.normal=Vr.getInterpolatedAttribute(o,a,c,l,h,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new G,materialIndex:0};Vr.getNormal(nu,iu,ru,f.normal),u.face=f,u.barycoord=h}return u}var ci=class i extends nt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function x(y,m,p,M,T,g,v,S,E,A,b){let _=g/E,I=v/A,D=g/2,w=v/2,R=S/2,O=E+1,B=A+1,j=0,J=0,ge=new G;for(let ie=0;ie<B;ie++){let le=ie*I-w;for(let se=0;se<O;se++){let ee=se*_-D;ge[y]=ee*M,ge[m]=le*T,ge[p]=R,l.push(ge.x,ge.y,ge.z),ge[y]=0,ge[m]=0,ge[p]=S>0?1:-1,u.push(ge.x,ge.y,ge.z),h.push(se/E),h.push(1-ie/A),j+=1}}for(let ie=0;ie<A;ie++)for(let le=0;le<E;le++){let se=f+le+O*ie,ee=f+le+O*(ie+1),Se=f+(le+1)+O*(ie+1),he=f+(le+1)+O*ie;c.push(se,ee,he),c.push(ee,Se,he),J+=6}a.addGroup(d,J,b),d+=J,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function oo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=oo(i[t]);for(let r in n)e[r]=n[r]}return e}function H2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var H1={clone:oo,merge:Bn},W2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W2,this.fragmentShader=X2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=H2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Uc=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=tr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new G,Nm=new Be,Om=new Be,Cn=class extends Uc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(td*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wu*2*Math.atan(Math.tan(td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,Nm,Om),t.subVectors(Om,Nm)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(td*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zo=-90,Jo=1,Ru=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cn(Zo,Jo,e,t);r.layers=this.layers,this.add(r);let s=new Cn(Zo,Jo,e,t);s.layers=this.layers,this.add(s);let o=new Cn(Zo,Jo,e,t);o.layers=this.layers,this.add(o);let a=new Cn(Zo,Jo,e,t);a.layers=this.layers,this.add(a);let c=new Cn(Zo,Jo,e,t);c.layers=this.layers,this.add(c);let l=new Cn(Zo,Jo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===tr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Rc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},kc=class extends Nn{constructor(e=[],t=ro,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pu=class extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new kc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ci(5,5,5),s=new Tt({name:"CubemapFromEquirect",uniforms:oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Xr});s.uniforms.tEquirect.value=t;let o=new ot(r,s),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=rn),new Ru(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Qt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},q2={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fc=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ua=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jn=new G,ha=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),r=Lt(r,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fa=class extends Li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ko,vc=new G,jo=new G,Qo=new G,ea=new Be,yc=new Be,W1=new pt,cu=new G,_c=new G,lu=new G,Bm=new Be,Md=new Be,zm=new Be,Oc=class extends Rt{constructor(e=new fa){if(super(),this.isSprite=!0,this.type="Sprite",Ko===void 0){Ko=new nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nc(t,5);Ko.setIndex([0,1,2,0,2,3]),Ko.setAttribute("position",new ha(n,3,0,!1)),Ko.setAttribute("uv",new ha(n,2,3,!1))}this.geometry=Ko,this.material=e,this.center=new Be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jo.setFromMatrixScale(this.matrixWorld),W1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jo.multiplyScalar(-Qo.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;uu(cu.set(-.5,-.5,0),Qo,o,jo,r,s),uu(_c.set(.5,-.5,0),Qo,o,jo,r,s),uu(lu.set(.5,.5,0),Qo,o,jo,r,s),Bm.set(0,0),Md.set(1,0),zm.set(1,1);let a=e.ray.intersectTriangle(cu,_c,lu,!1,vc);if(a===null&&(uu(_c.set(-.5,.5,0),Qo,o,jo,r,s),Md.set(0,1),a=e.ray.intersectTriangle(cu,lu,_c,!1,vc),a===null))return;let c=e.ray.origin.distanceTo(vc);c<e.near||c>e.far||t.push({distance:c,point:vc.clone(),uv:Vr.getInterpolation(vc,cu,_c,lu,Bm,Md,zm,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function uu(i,e,t,n,r,s){ea.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(yc.x=s*ea.x-r*ea.y,yc.y=r*ea.x+s*ea.y):yc.copy(ea),i.copy(e),i.x+=yc.x,i.y+=yc.y,i.applyMatrix4(W1)}var yi=class extends Nn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=ai,u=ai,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class extends rt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ta=new pt,Vm=new pt,hu=[],Gm=new gr,Y2=new pt,bc=new ot,Sc=new xr,yn=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Y2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ta),Gm.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(Gm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ta),Sc.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(Sc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bc.geometry=this.geometry,bc.material=this.material,bc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(n),e.ray.intersectsSphere(Sc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ta),Vm.multiplyMatrices(n,ta),bc.matrixWorld=Vm,bc.raycast(e,hu);for(let o=0,a=hu.length;o<a;o++){let c=hu[o];c.instanceId=s,c.object=this,t.push(c)}hu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yi(new Float32Array(r*this.count),r,this.count,dh,rr));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Td=new G,$2=new G,Z2=new st,dr=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Td.subVectors(n,t).cross($2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Td),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Z2.getNormalMatrix(e),r=this.coplanarPoint(Td).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new xr,J2=new Be(.5,.5),fu=new G,da=class{constructor(e=new dr,t=new dr,n=new dr,r=new dr,s=new dr,o=new dr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tr,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],d=s[7],x=s[8],y=s[9],m=s[10],p=s[11],M=s[12],T=s[13],g=s[14],v=s[15];if(r[0].setComponents(l-o,d-u,p-x,v-M).normalize(),r[1].setComponents(l+o,d+u,p+x,v+M).normalize(),r[2].setComponents(l+a,d+h,p+y,v+T).normalize(),r[3].setComponents(l-a,d-h,p-y,v-T).normalize(),n)r[4].setComponents(c,f,m,g).normalize(),r[5].setComponents(l-c,d-f,p-m,v-g).normalize();else if(r[4].setComponents(l-c,d-f,p-m,v-g).normalize(),t===tr)r[5].setComponents(l+c,d+f,p+m,v+g).normalize();else if(t===Rc)r[5].setComponents(c,f,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=J2.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fu.x=r.normal.x>0?e.max.x:e.min.x,fu.y=r.normal.y>0?e.max.y:e.min.y,fu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var pa=class extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Iu=new G,Du=new G,Hm=new pt,Mc=new ca,du=new xr,wd=new G,Wm=new G,Lu=class extends Rt{constructor(e=new nt,t=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Iu.fromBufferAttribute(t,r-1),Du.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Iu.distanceTo(Du);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),du.copy(n.boundingSphere),du.applyMatrix4(r),du.radius+=s,e.ray.intersectsSphere(du)===!1)return;Hm.copy(r).invert(),Mc.copy(e.ray).applyMatrix4(Hm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=d,m=x-1;y<m;y+=l){let p=u.getX(y),M=u.getX(y+1),T=pu(this,e,Mc,c,p,M,y);T&&t.push(T)}if(this.isLineLoop){let y=u.getX(x-1),m=u.getX(d),p=pu(this,e,Mc,c,y,m,x-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let y=d,m=x-1;y<m;y+=l){let p=pu(this,e,Mc,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=pu(this,e,Mc,c,x-1,d,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function pu(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Iu.fromBufferAttribute(a,r),Du.fromBufferAttribute(a,s),t.distanceSqToSegment(Iu,Du,wd,Wm)>n)return;wd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(wd);if(!(l<e.near||l>e.far))return{distance:l,point:Wm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Xm=new G,qm=new G,Bc=class extends Lu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Xm.fromBufferAttribute(t,r),qm.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Xm.distanceTo(qm);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ma=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ym=new pt,kd=new ca,mu=new xr,gu=new G,Wr=class extends Rt{constructor(e=new nt,t=new ma){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mu.copy(n.boundingSphere),mu.applyMatrix4(r),mu.radius+=s,e.ray.intersectsSphere(mu)===!1)return;Ym.copy(r).invert(),kd.copy(e.ray).applyMatrix4(Ym);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=f,y=d;x<y;x++){let m=l.getX(x);gu.fromBufferAttribute(h,m),$m(gu,m,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=f,y=d;x<y;x++)gu.fromBufferAttribute(h,x),$m(gu,x,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function $m(i,e,t,n,r,s,o){let a=kd.distanceSqToPoint(i);if(a<t){let c=new G;kd.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _n=class extends Nn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},eo=class extends Nn{constructor(e,t,n=yr,r,s,o,a=ai,c=ai,l,u=ra,h=1){if(u!==ra&&u!==Sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zc=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ys=class i extends nt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],x=0,y=[],m=n/2,p=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function M(){let g=new G,v=new G,S=0,E=(t-e)/n;for(let A=0;A<=s;A++){let b=[],_=A/s,I=_*(t-e)+e;for(let D=0;D<=r;D++){let w=D/r,R=w*c+a,O=Math.sin(R),B=Math.cos(R);v.x=I*O,v.y=-_*n+m,v.z=I*B,h.push(v.x,v.y,v.z),g.set(O,E,B).normalize(),f.push(g.x,g.y,g.z),d.push(w,1-_),b.push(x++)}y.push(b)}for(let A=0;A<r;A++)for(let b=0;b<s;b++){let _=y[b][A],I=y[b+1][A],D=y[b+1][A+1],w=y[b][A+1];(e>0||b!==0)&&(u.push(_,I,w),S+=3),(t>0||b!==s-1)&&(u.push(I,D,w),S+=3)}l.addGroup(p,S,0),p+=S}function T(g){let v=x,S=new Be,E=new G,A=0,b=g===!0?e:t,_=g===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),x++;let I=x;for(let D=0;D<=r;D++){let R=D/r*c+a,O=Math.cos(R),B=Math.sin(R);E.x=b*B,E.y=m*_,E.z=b*O,h.push(E.x,E.y,E.z),f.push(0,_,0),S.x=O*.5+.5,S.y=B*.5*_+.5,d.push(S.x,S.y),x++}for(let D=0;D<r;D++){let w=v+D,R=I+D;g===!0?u.push(R,R+1,w):u.push(R+1,R,w),A+=3}l.addGroup(p,A,g===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Be:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],s=[],o=[],a=new G,c=new pt;for(let d=0;d<=e;d++){let x=d/e;r[d]=this.getTangentAt(x,new G)}s[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(lt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(lt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let x=1;x<=e;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],d*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vc=class extends Ui{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Be){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uu=class extends Vc{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ep(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var xu=new G,Ed=new ep,Ad=new ep,Cd=new ep,_i=class extends Ui{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(xu.subVectors(r[0],r[1]).add(r[0]),l=xu);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(xu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=xu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),Ed.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,x,y,m),Ad.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,x,y,m),Cd.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,x,y,m)}else this.curveType==="catmullrom"&&(Ed.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Ad.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Cd.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ed.calc(c),Ad.calc(c),Cd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zm(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function K2(i,e){let t=1-i;return t*t*e}function j2(i,e){return 2*(1-i)*i*e}function Q2(i,e){return i*i*e}function wc(i,e,t,n){return K2(i,e)+j2(i,t)+Q2(i,n)}function ev(i,e){let t=1-i;return t*t*t*e}function tv(i,e){let t=1-i;return 3*t*t*i*e}function nv(i,e){return 3*(1-i)*i*i*e}function iv(i,e){return i*i*i*e}function Ec(i,e,t,n,r){return ev(i,e)+tv(i,t)+nv(i,n)+iv(i,r)}var ku=class extends Ui{constructor(e=new Be,t=new Be,n=new Be,r=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Be){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ec(e,r.x,s.x,o.x,a.x),Ec(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fu=class extends Ui{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ec(e,r.x,s.x,o.x,a.x),Ec(e,r.y,s.y,o.y,a.y),Ec(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nu=class extends Ui{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ou=class extends Ui{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bu=class extends Ui{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(wc(e,r.x,s.x,o.x),wc(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends Ui{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(wc(e,r.x,s.x,o.x),wc(e,r.y,s.y,o.y),wc(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zu=class extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Zm(a,c.x,l.x,u.x,h.x),Zm(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Be().fromArray(r))}return this}},rv=Object.freeze({__proto__:null,ArcCurve:Uu,CatmullRomCurve3:_i,CubicBezierCurve:ku,CubicBezierCurve3:Fu,EllipseCurve:Vc,LineCurve:Nu,LineCurve3:Ou,QuadraticBezierCurve:Bu,QuadraticBezierCurve3:Gc,SplineCurve:zu});var _s=class i extends nt{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=lt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new G,f=new Be,d=new G,x=new G,y=new G,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(x)}for(let M=0;M<=t;M++){let T=n+M*u*r,g=Math.sin(T),v=Math.cos(T);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*g,h.y=e[S].y,h.z=e[S].x*v,o.push(h.x,h.y,h.z),f.x=M/t,f.y=S/(e.length-1),a.push(f.x,f.y);let E=c[3*S+0]*g,A=c[3*S+1],b=c[3*S+0]*v;l.push(E,A,b)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let g=T+M*e.length,v=g,S=g+e.length,E=g+e.length+1,A=g+1;s.push(v,S,A),s.push(E,A,S)}this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Xt=class i extends nt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],x=[],y=[],m=[];for(let p=0;p<u;p++){let M=p*f-o;for(let T=0;T<l;T++){let g=T*h-s;x.push(g,-M,0),y.push(0,0,1),m.push(T/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let T=M+l*p,g=M+l*(p+1),v=M+1+l*(p+1),S=M+1+l*p;d.push(T,g,S),d.push(g,v,S)}this.setIndex(d),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var bn=class i extends nt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new G,f=new G,d=[],x=[],y=[],m=[];for(let p=0;p<=n;p++){let M=[],T=p/n,g=0;p===0&&o===0?g=.5/t:p===n&&c===Math.PI&&(g=-.5/t);for(let v=0;v<=t;v++){let S=v/t;h.x=-e*Math.cos(r+S*s)*Math.sin(o+T*a),h.y=e*Math.cos(o+T*a),h.z=e*Math.sin(r+S*s)*Math.sin(o+T*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(S+g,1-T),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let T=u[p][M+1],g=u[p][M],v=u[p+1][M],S=u[p+1][M+1];(p!==0||o>0)&&d.push(T,g,S),(p!==n-1||c<Math.PI)&&d.push(g,v,S)}this.setIndex(d),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wt=class i extends nt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new G,h=new G,f=new G;for(let d=0;d<=n;d++)for(let x=0;x<=r;x++){let y=x/r*s,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(x/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=r;x++){let y=(r+1)*d+x-1,m=(r+1)*(d-1)+x-1,p=(r+1)*(d-1)+x,M=(r+1)*d+x;o.push(y,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var bs=class i extends nt{constructor(e=new Gc(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,c=new G,l=new Be,u=new G,h=[],f=[],d=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function y(){for(let T=0;T<t;T++)m(T);m(s===!1?t:0),M(),p()}function m(T){u=e.getPointAt(T/t,u);let g=o.normals[T],v=o.binormals[T];for(let S=0;S<=r;S++){let E=S/r*Math.PI*2,A=Math.sin(E),b=-Math.cos(E);c.x=b*g.x+A*v.x,c.y=b*g.y+A*v.y,c.z=b*g.z+A*v.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let T=1;T<=t;T++)for(let g=1;g<=r;g++){let v=(r+1)*(T-1)+(g-1),S=(r+1)*T+(g-1),E=(r+1)*T+g,A=(r+1)*(T-1)+g;x.push(v,S,A),x.push(S,E,A)}}function M(){for(let T=0;T<=t;T++)for(let g=0;g<=r;g++)l.x=T/t,l.y=g/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new rv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Et=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Hc=class extends Li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vu=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gu=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vu(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var to=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hu=class extends to{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Id,endingEnd:Id}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dd:s=e,a=2*t-n;break;case Ld:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dd:o=e,c=2*n-t;break;case Ld:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-t)/(r-t),y=x*x,m=y*x,p=-f*m+2*f*y-f*x,M=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*x+1,T=(-1-d)*m+(1.5+d)*y+.5*x,g=d*m-d*y;for(let v=0;v!==a;++v)s[v]=p*o[u+v]+M*o[l+v]+T*o[c+v]+g*o[h+v];return s}},Wu=class extends to{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},Xu=class extends to{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vu(t,this.TimeBufferType),this.values=vu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vu(e.times,Array),values:vu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ac:t=this.InterpolantFactoryMethodDiscrete;break;case Mu:t=this.InterpolantFactoryMethodLinear;break;case yu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ac;case this.InterpolantFactoryMethodLinear:return Mu;case this.InterpolantFactoryMethodSmooth:return yu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&sv(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yu,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let x=0;x!==n;++x){let y=t[h+x];if(y!==t[f+x]||y!==t[d+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Mu;var Ss=class extends bi{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Ac;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var qu=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}};qu.prototype.ValueTypeName="color";var Yu=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}};Yu.prototype.ValueTypeName="number";var $u=class extends to{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)en.slerpFlat(s,0,o,l-a,o,l,c);return s}},Wc=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new $u(this.times,this.values,this.getValueSize(),e)}};Wc.prototype.ValueTypeName="quaternion";Wc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends bi{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Ac;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}};Zu.prototype.ValueTypeName="vector";var _u={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ju=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],x=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},X1=new Ju,ga=class{constructor(e){this.manager=e!==void 0?e:X1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=new WeakMap,Ku=class extends ga{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=_u.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=na.get(o);h===void 0&&(h=[],na.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=sa("img");function c(){u(),t&&t(this);let h=na.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}na.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),_u.remove(`image:${e}`);let f=na.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(h)}na.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_u.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var no=class extends ga{constructor(e){super(e)}load(e,t,n,r){let s=new Nn,o=new Ku(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},xa=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xc=class extends xa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rd=new pt,Jm=new G,Km=new G,ju=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=ir,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new da,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jm),Km.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Km),t.updateMatrixWorld(),Rd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var jm=new pt,Tc=new G,Pd=new G,Fd=class extends ju{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Tc.setFromMatrixPosition(e.matrixWorld),n.position.copy(Tc),Pd.copy(n.position),Pd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pd),n.updateMatrixWorld(),r.makeTranslation(-Tc.x,-Tc.y,-Tc.z),jm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jm,n.coordinateSystem,n.reversedDepth)}},qc=class extends xa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Fd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},io=class extends Uc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nd=class extends ju{constructor(){super(new io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yc=class extends xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Nd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ki=class extends nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Qu=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var tp="\\[\\]\\.:\\/",ov=new RegExp("["+tp+"]","g"),np="[^"+tp+"]",av="[^"+tp.replace("\\.","")+"]",cv=/((?:WC+[\/:])*)/.source.replace("WC",np),lv=/(WCOD+)?/.source.replace("WCOD",av),uv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",np),hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",np),fv=new RegExp("^"+cv+lv+uv+hv+"$"),dv=["material","materials","bones","map"],Od=class{constructor(e,t,n){let r=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ov,"")}static parseTrackName(e){let t=fv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);dv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Od;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jM=new Float32Array(1);function ip(i,e,t,n){let r=pv(n);switch(t){case Yd:return i*e;case dh:return i*e/r.components*r.byteLength;case ph:return i*e/r.components*r.byteLength;case Zd:return i*e*2/r.components*r.byteLength;case mh:return i*e*2/r.components*r.byteLength;case $d:return i*e*3/r.components*r.byteLength;case jn:return i*e*4/r.components*r.byteLength;case gh:return i*e*4/r.components*r.byteLength;case Kc:case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qc:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vh:case _h:return Math.max(i,16)*Math.max(e,8)/4;case xh:case yh:return Math.max(i,8)*Math.max(e,8)/2;case bh:case Sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oh:case Bh:case zh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vh:case Gh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hh:case Wh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pv(i){switch(i){case ir:case Hd:return{byteLength:1,components:1};case ya:case Wd:case _a:return{byteLength:2,components:1};case hh:case fh:return{byteLength:2,components:4};case yr:case uh:case rr:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function mg(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function yv(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],y=h[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let y=h[d];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var _v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bv=`#ifdef USE_ALPHAHASH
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
#endif`,Sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ev=`#ifdef USE_AOMAP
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
#endif`,Av=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cv=`#ifdef USE_BATCHING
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
#endif`,Rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lv=`#ifdef USE_IRIDESCENCE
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
#endif`,Uv=`#ifdef USE_BUMPMAP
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hv=`#define PI 3.141592653589793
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
} // validated`,Wv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xv=`vec3 transformedNormal = objectNormal;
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
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ay=`#ifdef USE_GRADIENTMAP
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
}`,cy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ly=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hy=`uniform bool receiveShadow;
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
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,dy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,my=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xy=`PhysicalMaterial material;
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
#endif`,vy=`struct PhysicalMaterial {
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
}`,yy=`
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
#endif`,_y=`#if defined( RE_IndirectDiffuse )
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,My=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ey=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ry=`#if defined( USE_POINTS_UV )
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
#endif`,Py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ly=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ky=`#ifdef USE_MORPHTARGETS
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
#endif`,Fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Oy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,By=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gy=`#ifdef USE_NORMALMAP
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
#endif`,Hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r_=`float getShadowMask() {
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
}`,s_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,A_=`#define DISTANCE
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
}`,C_=`#define DISTANCE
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`uniform float scale;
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
}`,D_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,U_=`uniform vec3 diffuse;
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
}`,k_=`#define LAMBERT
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
}`,F_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,O_=`#define MATCAP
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
}`,B_=`#define NORMAL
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
}`,z_=`#define NORMAL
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
}`,V_=`#define PHONG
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
}`,G_=`#define PHONG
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
}`,H_=`#define STANDARD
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
}`,W_=`#define STANDARD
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
}`,X_=`#define TOON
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
}`,q_=`#define TOON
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
}`,Y_=`uniform float size;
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
}`,$_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,J_=`uniform vec3 color;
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
}`,K_=`uniform float rotation;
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
}`,j_=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:_v,alphahash_pars_fragment:bv,alphamap_fragment:Sv,alphamap_pars_fragment:Mv,alphatest_fragment:Tv,alphatest_pars_fragment:wv,aomap_fragment:Ev,aomap_pars_fragment:Av,batching_pars_vertex:Cv,batching_vertex:Rv,begin_vertex:Pv,beginnormal_vertex:Iv,bsdfs:Dv,iridescence_fragment:Lv,bumpmap_pars_fragment:Uv,clipping_planes_fragment:kv,clipping_planes_pars_fragment:Fv,clipping_planes_pars_vertex:Nv,clipping_planes_vertex:Ov,color_fragment:Bv,color_pars_fragment:zv,color_pars_vertex:Vv,color_vertex:Gv,common:Hv,cube_uv_reflection_fragment:Wv,defaultnormal_vertex:Xv,displacementmap_pars_vertex:qv,displacementmap_vertex:Yv,emissivemap_fragment:$v,emissivemap_pars_fragment:Zv,colorspace_fragment:Jv,colorspace_pars_fragment:Kv,envmap_fragment:jv,envmap_common_pars_fragment:Qv,envmap_pars_fragment:ey,envmap_pars_vertex:ty,envmap_physical_pars_fragment:fy,envmap_vertex:ny,fog_vertex:iy,fog_pars_vertex:ry,fog_fragment:sy,fog_pars_fragment:oy,gradientmap_pars_fragment:ay,lightmap_pars_fragment:cy,lights_lambert_fragment:ly,lights_lambert_pars_fragment:uy,lights_pars_begin:hy,lights_toon_fragment:dy,lights_toon_pars_fragment:py,lights_phong_fragment:my,lights_phong_pars_fragment:gy,lights_physical_fragment:xy,lights_physical_pars_fragment:vy,lights_fragment_begin:yy,lights_fragment_maps:_y,lights_fragment_end:by,logdepthbuf_fragment:Sy,logdepthbuf_pars_fragment:My,logdepthbuf_pars_vertex:Ty,logdepthbuf_vertex:wy,map_fragment:Ey,map_pars_fragment:Ay,map_particle_fragment:Cy,map_particle_pars_fragment:Ry,metalnessmap_fragment:Py,metalnessmap_pars_fragment:Iy,morphinstance_vertex:Dy,morphcolor_vertex:Ly,morphnormal_vertex:Uy,morphtarget_pars_vertex:ky,morphtarget_vertex:Fy,normal_fragment_begin:Ny,normal_fragment_maps:Oy,normal_pars_fragment:By,normal_pars_vertex:zy,normal_vertex:Vy,normalmap_pars_fragment:Gy,clearcoat_normal_fragment_begin:Hy,clearcoat_normal_fragment_maps:Wy,clearcoat_pars_fragment:Xy,iridescence_pars_fragment:qy,opaque_fragment:Yy,packing:$y,premultiplied_alpha_fragment:Zy,project_vertex:Jy,dithering_fragment:Ky,dithering_pars_fragment:jy,roughnessmap_fragment:Qy,roughnessmap_pars_fragment:e_,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:n_,shadowmap_vertex:i_,shadowmask_pars_fragment:r_,skinbase_vertex:s_,skinning_pars_vertex:o_,skinning_vertex:a_,skinnormal_vertex:c_,specularmap_fragment:l_,specularmap_pars_fragment:u_,tonemapping_fragment:h_,tonemapping_pars_fragment:f_,transmission_fragment:d_,transmission_pars_fragment:p_,uv_pars_fragment:m_,uv_pars_vertex:g_,uv_vertex:x_,worldpos_vertex:v_,background_vert:y_,background_frag:__,backgroundCube_vert:b_,backgroundCube_frag:S_,cube_vert:M_,cube_frag:T_,depth_vert:w_,depth_frag:E_,distanceRGBA_vert:A_,distanceRGBA_frag:C_,equirect_vert:R_,equirect_frag:P_,linedashed_vert:I_,linedashed_frag:D_,meshbasic_vert:L_,meshbasic_frag:U_,meshlambert_vert:k_,meshlambert_frag:F_,meshmatcap_vert:N_,meshmatcap_frag:O_,meshnormal_vert:B_,meshnormal_frag:z_,meshphong_vert:V_,meshphong_frag:G_,meshphysical_vert:H_,meshphysical_frag:W_,meshtoon_vert:X_,meshtoon_frag:q_,points_vert:Y_,points_frag:$_,shadow_vert:Z_,shadow_frag:J_,sprite_vert:K_,sprite_frag:j_},Fe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},_r={basic:{uniforms:Bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Bn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Bn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new We(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Bn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Bn([Fe.points,Fe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Bn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Bn([Fe.common,Fe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Bn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Bn([Fe.sprite,Fe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:Bn([Fe.common,Fe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:Bn([Fe.lights,Fe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};_r.physical={uniforms:Bn([_r.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var qh={r:0,b:0,g:0},ao=new On,Q_=new pt;function eb(i,e,t,n,r,s,o){let a=new We(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function x(T){let g=T.isScene===!0?T.background:null;return g&&g.isTexture&&(g=(T.backgroundBlurriness>0?t:e).get(g)),g}function y(T){let g=!1,v=x(T);v===null?p(a,c):v&&v.isColor&&(p(v,1),g=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,g){let v=x(g);v&&(v.isCubeTexture||v.mapping===Zc)?(u===void 0&&(u=new ot(new ci(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:oo(_r.backgroundCube.uniforms),vertexShader:_r.backgroundCube.vertexShader,fragmentShader:_r.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ao.copy(g.backgroundRotation),ao.x*=-1,ao.y*=-1,ao.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ao.y*=-1,ao.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(ao)),u.material.toneMapped=vt.getTransfer(v.colorSpace)!==Ct,(h!==v||f!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ot(new Xt(2,2),new Tt({name:"BackgroundMaterial",uniforms:oo(_r.background.uniforms),vertexShader:_r.background.vertexShader,fragmentShader:_r.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=vt.getTransfer(v.colorSpace)!==Ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,g){T.getRGB(qh,Qd(i)),n.buffers.color.setClear(qh.r,qh.g,qh.b,g,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,g=1){a.set(T),c=g,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:y,addToRenderList:m,dispose:M}}function tb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,I,D,w,R){let O=!1,B=h(w,D,I);s!==B&&(s=B,l(s.object)),O=d(_,w,D,R),O&&x(_,w,D,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,g(_,I,D,w),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,I,D){let w=D.wireframe===!0,R=n[_.id];R===void 0&&(R={},n[_.id]=R);let O=R[I.id];O===void 0&&(O={},R[I.id]=O);let B=O[w];return B===void 0&&(B=f(c()),O[w]=B),B}function f(_){let I=[],D=[],w=[];for(let R=0;R<t;R++)I[R]=0,D[R]=0,w[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:w,object:_,attributes:{},index:null}}function d(_,I,D,w){let R=s.attributes,O=I.attributes,B=0,j=D.getAttributes();for(let J in j)if(j[J].location>=0){let ie=R[J],le=O[J];if(le===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(le=_.instanceColor)),ie===void 0||ie.attribute!==le||le&&ie.data!==le.data)return!0;B++}return s.attributesNum!==B||s.index!==w}function x(_,I,D,w){let R={},O=I.attributes,B=0,j=D.getAttributes();for(let J in j)if(j[J].location>=0){let ie=O[J];ie===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor));let le={};le.attribute=ie,ie&&ie.data&&(le.data=ie.data),R[J]=le,B++}s.attributes=R,s.attributesNum=B,s.index=w}function y(){let _=s.newAttributes;for(let I=0,D=_.length;I<D;I++)_[I]=0}function m(_){p(_,0)}function p(_,I){let D=s.newAttributes,w=s.enabledAttributes,R=s.attributeDivisors;D[_]=1,w[_]===0&&(i.enableVertexAttribArray(_),w[_]=1),R[_]!==I&&(i.vertexAttribDivisor(_,I),R[_]=I)}function M(){let _=s.newAttributes,I=s.enabledAttributes;for(let D=0,w=I.length;D<w;D++)I[D]!==_[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function T(_,I,D,w,R,O,B){B===!0?i.vertexAttribIPointer(_,I,D,R,O):i.vertexAttribPointer(_,I,D,w,R,O)}function g(_,I,D,w){y();let R=w.attributes,O=D.getAttributes(),B=I.defaultAttributeValues;for(let j in O){let J=O[j];if(J.location>=0){let ge=R[j];if(ge===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ge=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ge=_.instanceColor)),ge!==void 0){let ie=ge.normalized,le=ge.itemSize,se=e.get(ge);if(se===void 0)continue;let ee=se.buffer,Se=se.type,he=se.bytesPerElement,Z=Se===i.INT||Se===i.UNSIGNED_INT||ge.gpuType===uh;if(ge.isInterleavedBufferAttribute){let $=ge.data,ae=$.stride,te=ge.offset;if($.isInstancedInterleavedBuffer){for(let ce=0;ce<J.locationSize;ce++)p(J.location+ce,$.meshPerAttribute);_.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ce=0;ce<J.locationSize;ce++)m(J.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ce=0;ce<J.locationSize;ce++)T(J.location+ce,le/J.locationSize,Se,ie,ae*he,(te+le/J.locationSize*ce)*he,Z)}else{if(ge.isInstancedBufferAttribute){for(let $=0;$<J.locationSize;$++)p(J.location+$,ge.meshPerAttribute);_.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let $=0;$<J.locationSize;$++)m(J.location+$);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let $=0;$<J.locationSize;$++)T(J.location+$,le/J.locationSize,Se,ie,le*he,le/J.locationSize*$*he,Z)}}else if(B!==void 0){let ie=B[j];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(J.location,ie);break;case 3:i.vertexAttrib3fv(J.location,ie);break;case 4:i.vertexAttrib4fv(J.location,ie);break;default:i.vertexAttrib1fv(J.location,ie)}}}}M()}function v(){A();for(let _ in n){let I=n[_];for(let D in I){let w=I[D];for(let R in w)u(w[R].object),delete w[R];delete I[D]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let D in I){let w=I[D];for(let R in w)u(w[R].object),delete w[R];delete I[D]}delete n[_.id]}function E(_){for(let I in n){let D=n[I];if(D[_.id]===void 0)continue;let w=D[_.id];for(let R in w)u(w[R].object),delete w[R];delete D[_.id]}}function A(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function nb(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let x=0;for(let y=0;y<h;y++)x+=u[y]*f[y];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ib(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==jn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===_a&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ir&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==rr&&!A)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:g,vertexTextures:v,maxSamples:S}}function rb(i){let e=this,t=null,n=0,r=!1,s=!1,o=new dr,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||x===null||x.length===0||s&&!m)s?u(null):l();else{let M=s?0:n,T=M*4,g=p.clippingState||null;c.value=g,g=u(x,f,T,d);for(let v=0;v!==T;++v)g[v]=t[v];p.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,x){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,x!==!0||m===null){let p=d+y*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,g=d;T!==y;++T,g+=4)o.copy(h[T]).applyMatrix4(M,a),o.normal.toArray(m,g),m[g+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function sb(i){let e=new WeakMap;function t(o,a){return a===va?o.mapping=ro:a===ch&&(o.mapping=so),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===va||a===ch)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Pu(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ta=4,q1=[.125,.215,.35,.446,.526,.582],uo=20,rp=new io,Y1=new We,sp=null,op=0,ap=0,cp=!1,lo=(1+Math.sqrt(5))/2,Ma=1/lo,$1=[new G(-lo,Ma,0),new G(lo,Ma,0),new G(-Ma,0,lo),new G(Ma,0,lo),new G(0,lo,-Ma),new G(0,lo,Ma),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],ob=new G,Zh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=ob}=s;sp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=K1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=J1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sp,op,ap),this._renderer.xr.enabled=cp,e.scissorTest=!1,Yh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ro||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:_a,format:jn,colorSpace:Qs,depthBuffer:!1},r=Z1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Z1(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ab(s)),this._blurMaterial=cb(s,e,t)}return r}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,rp)}_sceneToCubeUV(e,t,n,r,s){let c=new Cn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Y1),h.toneMapping=qr,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let y=new Jt({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),m=new ot(new ci,y),p=!1,M=e.background;M?M.isColor&&(y.color.copy(M),e.background=null,p=!0):(y.color.copy(Y1),p=!0);for(let T=0;T<6;T++){let g=T%3;g===0?(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[T],s.y,s.z)):g===1?(c.up.set(0,0,l[T]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[T],s.z)):(c.up.set(0,l[T],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[T]));let v=this._cubeSize;Yh(r,g*v,T>2?v:0,v,v),h.setRenderTarget(r),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ro||e.mapping===so;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=K1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=J1());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Yh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,rp)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=$1[(r-s-1)%$1.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ot(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*uo-1),y=s/x,m=isFinite(s)?1+Math.floor(u*y):uo;m>uo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${uo}`);let p=[],M=0;for(let E=0;E<uo;++E){let A=E/y,b=Math.exp(-A*A/2);p.push(b),E===0?M+=b:E<m&&(M+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=x,f.mipInt.value=T-n;let g=this._sizeLods[r],v=3*g*(r>T-Ta?r-T+Ta:0),S=4*(this._cubeSize-g);Yh(t,v,S,3*g,2*g),c.setRenderTarget(t),c.render(h,rp)}};function ab(i){let e=[],t=[],n=[],r=i,s=i-Ta+1+q1.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Ta?c=q1[o-i+Ta-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,y=3,m=2,p=1,M=new Float32Array(y*x*d),T=new Float32Array(m*x*d),g=new Float32Array(p*x*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,A=S>2?0:-1,b=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];M.set(b,y*x*S),T.set(f,m*x*S);let _=[S,S,S,S,S,S];g.set(_,p*x*S)}let v=new nt;v.setAttribute("position",new rt(M,y)),v.setAttribute("uv",new rt(T,m)),v.setAttribute("faceIndex",new rt(g,p)),e.push(v),r>Ta&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Z1(i,e,t){let n=new Di(i,e,t);return n.texture.mapping=Zc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yh(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function cb(i,e,t){let n=new Float32Array(uo),r=new G(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:uo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vp(),fragmentShader:`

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
		`,blending:Xr,depthTest:!1,depthWrite:!1})}function J1(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vp(),fragmentShader:`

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
		`,blending:Xr,depthTest:!1,depthWrite:!1})}function K1(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xr,depthTest:!1,depthWrite:!1})}function vp(){return`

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
	`}function lb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===va||c===ch,u=c===ro||c===so;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Zh(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Zh(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ub(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&oa("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function hb(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,x=h.attributes.position,y=0;if(d!==null){let M=d.array;y=d.version;for(let T=0,g=M.length;T<g;T+=3){let v=M[T+0],S=M[T+1],E=M[T+2];f.push(v,S,S,E,E,v)}}else if(x!==void 0){let M=x.array;y=x.version;for(let T=0,g=M.length/3-1;T<g;T+=3){let v=T+0,S=T+1,E=T+2;f.push(v,S,S,E,E,v)}}else return;let m=new(jd(f)?Lc:Dc)(f,1);m.version=y;let p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function fb(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,s,f*o,x),t.update(d,n,x))}function u(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];t.update(m,n,1)}function h(f,d,x,y){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,y,0,x);let p=0;for(let M=0;M<x;M++)p+=d[M]*y[M];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function db(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function pb(i,e,t){let n=new WeakMap,r=new At;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),y===!0&&(T=3);let g=a.attributes.position.count*T,v=1;g>e.maxTextureSize&&(v=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let S=new Float32Array(g*v*4*h),E=new Pc(S,g,v,h);E.type=rr,E.needsUpdate=!0;let A=T*4;for(let _=0;_<h;_++){let I=m[_],D=p[_],w=M[_],R=g*v*4*_;for(let O=0;O<I.count;O++){let B=O*A;d===!0&&(r.fromBufferAttribute(I,O),S[R+B+0]=r.x,S[R+B+1]=r.y,S[R+B+2]=r.z,S[R+B+3]=0),x===!0&&(r.fromBufferAttribute(D,O),S[R+B+4]=r.x,S[R+B+5]=r.y,S[R+B+6]=r.z,S[R+B+7]=0),y===!0&&(r.fromBufferAttribute(w,O),S[R+B+8]=r.x,S[R+B+9]=r.y,S[R+B+10]=r.z,S[R+B+11]=w.itemSize===4?r.w:1)}}f={count:h,texture:E,size:new Be(g,v)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function mb(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var gg=new Nn,j1=new eo(1,1),xg=new Pc,vg=new Cu,yg=new kc,Q1=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);function Ea(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Q1[r];if(s===void 0&&(s=new Float32Array(r),Q1[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kh(i,e){let t=eg[e];t===void 0&&(t=new Int32Array(e),eg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function _b(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;ig.set(n),i.uniformMatrix2fv(this.addr,!1,ig),un(t,n)}}function bb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;ng.set(n),i.uniformMatrix3fv(this.addr,!1,ng),un(t,n)}}function Sb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;tg.set(n),i.uniformMatrix4fv(this.addr,!1,tg),un(t,n)}}function Mb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function Ab(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function Rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function Pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function Ib(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(j1.compareFunction=Jd,s=j1):s=gg,t.setTexture2D(e||s,r)}function Db(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||vg,r)}function Lb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||yg,r)}function Ub(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||xg,r)}function kb(i){switch(i){case 5126:return gb;case 35664:return xb;case 35665:return vb;case 35666:return yb;case 35674:return _b;case 35675:return bb;case 35676:return Sb;case 5124:case 35670:return Mb;case 35667:case 35671:return Tb;case 35668:case 35672:return wb;case 35669:case 35673:return Eb;case 5125:return Ab;case 36294:return Cb;case 36295:return Rb;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Lb;case 36289:case 36303:case 36311:case 36292:return Ub}}function Fb(i,e){i.uniform1fv(this.addr,e)}function Nb(i,e){let t=Ea(e,this.size,2);i.uniform2fv(this.addr,t)}function Ob(i,e){let t=Ea(e,this.size,3);i.uniform3fv(this.addr,t)}function Bb(i,e){let t=Ea(e,this.size,4);i.uniform4fv(this.addr,t)}function zb(i,e){let t=Ea(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vb(i,e){let t=Ea(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gb(i,e){let t=Ea(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hb(i,e){i.uniform1iv(this.addr,e)}function Wb(i,e){i.uniform2iv(this.addr,e)}function Xb(i,e){i.uniform3iv(this.addr,e)}function qb(i,e){i.uniform4iv(this.addr,e)}function Yb(i,e){i.uniform1uiv(this.addr,e)}function $b(i,e){i.uniform2uiv(this.addr,e)}function Zb(i,e){i.uniform3uiv(this.addr,e)}function Jb(i,e){i.uniform4uiv(this.addr,e)}function Kb(i,e,t){let n=this.cache,r=e.length,s=Kh(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||gg,s[o])}function jb(i,e,t){let n=this.cache,r=e.length,s=Kh(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||vg,s[o])}function Qb(i,e,t){let n=this.cache,r=e.length,s=Kh(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||yg,s[o])}function e3(i,e,t){let n=this.cache,r=e.length,s=Kh(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||xg,s[o])}function t3(i){switch(i){case 5126:return Fb;case 35664:return Nb;case 35665:return Ob;case 35666:return Bb;case 35674:return zb;case 35675:return Vb;case 35676:return Gb;case 5124:case 35670:return Hb;case 35667:case 35671:return Wb;case 35668:case 35672:return Xb;case 35669:case 35673:return qb;case 5125:return Yb;case 36294:return $b;case 36295:return Zb;case 36296:return Jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Qb;case 36289:case 36303:case 36311:case 36292:return e3}}var up=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kb(t.type)}},hp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t3(t.type)}},fp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},lp=/(\w+)(\])?(\[|\.)?/g;function rg(i,e){i.seq.push(e),i.map[e.id]=e}function n3(i,e,t){let n=i.name,r=n.length;for(lp.lastIndex=0;;){let s=lp.exec(n),o=lp.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){rg(t,l===void 0?new up(a,i,e):new hp(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new fp(a),rg(t,h)),t=h}}}var wa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);n3(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function sg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var i3=37297,r3=0;function s3(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var og=new st;function o3(i){vt._getMatrix(og,vt.workingColorSpace,i);let e=`mat3( ${og.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case Cc:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ag(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+s3(i.getShaderSource(e),a)}else return s}function a3(i,e){let t=o3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function c3(i,e){let t;switch(e){case S1:t="Linear";break;case M1:t="Reinhard";break;case T1:t="Cineon";break;case w1:t="ACESFilmic";break;case A1:t="AgX";break;case C1:t="Neutral";break;case E1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $h=new G;function l3(){vt.getLuminanceCoefficients($h);let i=$h.x.toFixed(4),e=$h.y.toFixed(4),t=$h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function h3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function f3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function tl(i){return i!==""}function cg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d3=/^[ \t]*#include +<([\w\d./]+)>/gm;function dp(i){return i.replace(d3,m3)}var p3=new Map;function m3(i,e){let t=at[e];if(t===void 0){let n=p3.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dp(t)}var g3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ug(i){return i.replace(g3,x3)}function x3(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function v3(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$c?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===t1?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vr&&(e="SHADOWMAP_TYPE_VSM"),e}function y3(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ro:case so:e="ENVMAP_TYPE_CUBE";break;case Zc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _3(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===so&&(e="ENVMAP_MODE_REFRACTION"),e}function b3(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ah:e="ENVMAP_BLENDING_MULTIPLY";break;case _1:e="ENVMAP_BLENDING_MIX";break;case b1:e="ENVMAP_BLENDING_ADD";break}return e}function S3(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function M3(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=v3(t),l=y3(t),u=_3(t),h=b3(t),f=S3(t),d=u3(t),x=h3(s),y=r.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(tl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(tl).join(`
`),p.length>0&&(p+=`
`)):(m=[hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),p=[hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qr?"#define TONE_MAPPING":"",t.toneMapping!==qr?at.tonemapping_pars_fragment:"",t.toneMapping!==qr?c3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,a3("linearToOutputTexel",t.outputColorSpace),l3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tl).join(`
`)),o=dp(o),o=cg(o,t),o=lg(o,t),a=dp(a),a=cg(a,t),a=lg(a,t),o=ug(o),a=ug(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=M+m+o,g=M+p+a,v=sg(r,r.VERTEX_SHADER,T),S=sg(r,r.FRAGMENT_SHADER,g);r.attachShader(y,v),r.attachShader(y,S),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function E(I){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(y)||"",w=r.getShaderInfoLog(v)||"",R=r.getShaderInfoLog(S)||"",O=D.trim(),B=w.trim(),j=R.trim(),J=!0,ge=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,v,S);else{let ie=ag(r,v,"vertex"),le=ag(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+ie+`
`+le)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||j==="")&&(ge=!1);ge&&(I.diagnostics={runnable:J,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:j,prefix:p}})}r.deleteShader(v),r.deleteShader(S),A=new wa(r,y),b=f3(r,y)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(y,i3)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r3++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=S,this}var T3=0,pp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mp(e),t.set(e,n)),n}},mp=class{constructor(e){this.id=T3++,this.code=e,this.usedTimes=0}};function w3(i,e,t,n,r,s,o){let a=new Ic,c=new pp,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,_,I,D,w){let R=D.fog,O=w.geometry,B=b.isMeshStandardMaterial?D.environment:null,j=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),J=j&&j.mapping===Zc?j.image.height:null,ge=x[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ie=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,le=ie!==void 0?ie.length:0,se=0;O.morphAttributes.position!==void 0&&(se=1),O.morphAttributes.normal!==void 0&&(se=2),O.morphAttributes.color!==void 0&&(se=3);let ee,Se,he,Z;if(ge){let St=_r[ge];ee=St.vertexShader,Se=St.fragmentShader}else ee=b.vertexShader,Se=b.fragmentShader,c.update(b),he=c.getVertexShaderID(b),Z=c.getFragmentShaderID(b);let $=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),te=w.isInstancedMesh===!0,ce=w.isBatchedMesh===!0,Pe=!!b.map,me=!!b.matcap,z=!!j,ke=!!b.aoMap,ne=!!b.lightMap,_e=!!b.bumpMap,xe=!!b.normalMap,we=!!b.displacementMap,Ee=!!b.emissiveMap,be=!!b.metalnessMap,Xe=!!b.roughnessMap,it=b.anisotropy>0,V=b.clearcoat>0,L=b.dispersion>0,C=b.iridescence>0,U=b.sheen>0,P=b.transmission>0,F=it&&!!b.anisotropyMap,H=V&&!!b.clearcoatMap,W=V&&!!b.clearcoatNormalMap,K=V&&!!b.clearcoatRoughnessMap,k=C&&!!b.iridescenceMap,X=C&&!!b.iridescenceThicknessMap,q=U&&!!b.sheenColorMap,ue=U&&!!b.sheenRoughnessMap,fe=!!b.specularMap,Q=!!b.specularColorMap,Me=!!b.specularIntensityMap,Y=P&&!!b.transmissionMap,Ie=P&&!!b.thicknessMap,ve=!!b.gradientMap,Ce=!!b.alphaMap,Ae=b.alphaTest>0,Te=!!b.alphaHash,Ge=!!b.extensions,je=qr;b.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(je=i.toneMapping);let It={shaderID:ge,shaderType:b.type,shaderName:b.name,vertexShader:ee,fragmentShader:Se,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ce,batchingColor:ce&&w._colorsTexture!==null,instancing:te,instancingColor:te&&w.instanceColor!==null,instancingMorph:te&&w.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Qs,alphaToCoverage:!!b.alphaToCoverage,map:Pe,matcap:me,envMap:z,envMapMode:z&&j.mapping,envMapCubeUVHeight:J,aoMap:ke,lightMap:ne,bumpMap:_e,normalMap:xe,displacementMap:f&&we,emissiveMap:Ee,normalMapObjectSpace:xe&&b.normalMapType===D1,normalMapTangentSpace:xe&&b.normalMapType===Xh,metalnessMap:be,roughnessMap:Xe,anisotropy:it,anisotropyMap:F,clearcoat:V,clearcoatMap:H,clearcoatNormalMap:W,clearcoatRoughnessMap:K,dispersion:L,iridescence:C,iridescenceMap:k,iridescenceThicknessMap:X,sheen:U,sheenColorMap:q,sheenRoughnessMap:ue,specularMap:fe,specularColorMap:Q,specularIntensityMap:Me,transmission:P,transmissionMap:Y,thicknessMap:Ie,gradientMap:ve,opaque:b.transparent===!1&&b.blending===Ks&&b.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ae,alphaHash:Te,combine:b.combine,mapUv:Pe&&y(b.map.channel),aoMapUv:ke&&y(b.aoMap.channel),lightMapUv:ne&&y(b.lightMap.channel),bumpMapUv:_e&&y(b.bumpMap.channel),normalMapUv:xe&&y(b.normalMap.channel),displacementMapUv:we&&y(b.displacementMap.channel),emissiveMapUv:Ee&&y(b.emissiveMap.channel),metalnessMapUv:be&&y(b.metalnessMap.channel),roughnessMapUv:Xe&&y(b.roughnessMap.channel),anisotropyMapUv:F&&y(b.anisotropyMap.channel),clearcoatMapUv:H&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:W&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:k&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:X&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:q&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:ue&&y(b.sheenRoughnessMap.channel),specularMapUv:fe&&y(b.specularMap.channel),specularColorMapUv:Q&&y(b.specularColorMap.channel),specularIntensityMapUv:Me&&y(b.specularIntensityMap.channel),transmissionMapUv:Y&&y(b.transmissionMap.channel),thicknessMapUv:Ie&&y(b.thicknessMap.channel),alphaMapUv:Ce&&y(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(xe||it),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!O.attributes.uv&&(Pe||Ce),fog:!!R,useFog:b.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:w.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:se,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:Pe&&b.map.isVideoTexture===!0&&vt.getTransfer(b.map.colorSpace)===Ct,decodeVideoTextureEmissive:Ee&&b.emissiveMap.isVideoTexture===!0&&vt.getTransfer(b.emissiveMap.colorSpace)===Ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_t,flipSided:b.side===Rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ge&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&b.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)_.push(I),_.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(M(_,b),T(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function T(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function g(b){let _=x[b.type],I;if(_){let D=_r[_];I=H1.clone(D.uniforms)}else I=b.uniforms;return I}function v(b,_){let I;for(let D=0,w=u.length;D<w;D++){let R=u[D];if(R.cacheKey===_){I=R,++I.usedTimes;break}}return I===void 0&&(I=new M3(i,_,b,s),u.push(I)),I}function S(b){if(--b.usedTimes===0){let _=u.indexOf(b);u[_]=u[u.length-1],u.pop(),b.destroy()}}function E(b){c.remove(b)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:g,acquireProgram:v,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:A}}function E3(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function A3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dg(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,x,y,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:y,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function a(h,f,d,x,y,m){let p=o(h,f,d,x,y,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(h,f,d,x,y,m){let p=o(h,f,d,x,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||A3),n.length>1&&n.sort(f||fg),r.length>1&&r.sort(f||fg)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function C3(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new dg,i.set(n,[o])):r>=s.length?(o=new dg,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function R3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new We};break;case"SpotLight":t={position:new G,direction:new G,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function P3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I3=0;function D3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L3(i){let e=new R3,t=P3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let r=new G,s=new pt,o=new pt;function a(l){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,x=0,y=0,m=0,p=0,M=0,T=0,g=0,v=0,S=0,E=0;l.sort(D3);for(let b=0,_=l.length;b<_;b++){let I=l[b],D=I.color,w=I.intensity,R=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=D.r*w,h+=D.g*w,f+=D.b*w;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],w);E++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=I.shadow.matrix,M++}n.directional[d]=B,d++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(D).multiplyScalar(w),B.distance=R,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[y]=B;let j=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,j.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[y]=j.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=O,g++}y++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(D).multiplyScalar(w),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=B,m++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let j=I.shadow,J=t.get(I);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,J.shadowCameraNear=j.camera.near,J.shadowCameraFar=j.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=I.shadow.matrix,T++}n.point[x]=B,x++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(w),B.groundColor.copy(I.groundColor).multiplyScalar(w),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==x||A.spotLength!==y||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==T||A.numSpotShadows!==g||A.numSpotMaps!==v||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=g+v-S,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,A.directionalLength=d,A.pointLength=x,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=T,A.numSpotShadows=g,A.numSpotMaps=v,A.numLightProbes=E,n.version=I3++)}function c(l,u){let h=0,f=0,d=0,x=0,y=0,m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let T=l[p];if(T.isDirectionalLight){let g=n.directional[h];g.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),h++}else if(T.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(T.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),d++}else if(T.isRectAreaLight){let g=n.rectArea[x];g.position.setFromMatrixPosition(T.matrixWorld),g.position.applyMatrix4(m),o.identity(),s.copy(T.matrixWorld),s.premultiply(m),o.extractRotation(s),g.halfWidth.set(T.width*.5,0,0),g.halfHeight.set(0,T.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(T.isPointLight){let g=n.point[f];g.position.setFromMatrixPosition(T.matrixWorld),g.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let g=n.hemi[y];g.direction.setFromMatrixPosition(T.matrixWorld),g.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function pg(i){let e=new L3(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function U3(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new pg(i),e.set(r,[a])):s>=o.length?(a=new pg(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var k3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F3=`uniform sampler2D shadow_pass;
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
}`;function N3(i,e,t){let n=new da,r=new Be,s=new Be,o=new At,a=new Vu({depthPacking:I1}),c=new Gu,l={},u=t.maxTextureSize,h={[nr]:Rn,[Rn]:nr,[_t]:_t},f=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:k3,fragmentShader:F3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new nt;x.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ot(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$c;let p=this.type;this.render=function(S,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Xr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let w=p!==vr&&this.type===vr,R=p===vr&&this.type!==vr;for(let O=0,B=S.length;O<B;O++){let j=S[O],J=j.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let ge=J.getFrameExtents();if(r.multiply(ge),s.copy(J.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ge.x),r.x=s.x*ge.x,J.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ge.y),r.y=s.y*ge.y,J.mapSize.y=s.y)),J.map===null||w===!0||R===!0){let le=this.type!==vr?{minFilter:ai,magFilter:ai}:{};J.map!==null&&J.map.dispose(),J.map=new Di(r.x,r.y,le),J.map.texture.name=j.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let ie=J.getViewportCount();for(let le=0;le<ie;le++){let se=J.getViewport(le);o.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),D.viewport(o),J.updateMatrices(j,le),n=J.getFrustum(),g(E,A,J.camera,j,this.type)}J.isPointLightShadow!==!0&&this.type===vr&&M(J,A),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,_,I)};function M(S,E){let A=e.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Di(r.x,r.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,A,d,y,null)}function T(S,E,A,b){let _=null,I=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)_=I;else if(_=A.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=_.uuid,w=E.uuid,R=l[D];R===void 0&&(R={},l[D]=R);let O=R[w];O===void 0&&(O=_.clone(),R[w]=O,E.addEventListener("dispose",v)),_=O}if(_.visible=E.visible,_.wireframe=E.wireframe,b===vr?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:h[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=i.properties.get(_);D.light=A}return _}function g(S,E,A,b,_){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===vr)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let w=e.update(S),R=S.material;if(Array.isArray(R)){let O=w.groups;for(let B=0,j=O.length;B<j;B++){let J=O[B],ge=R[J.materialIndex];if(ge&&ge.visible){let ie=T(S,ge,b,_);S.onBeforeShadow(i,S,E,A,w,ie,J),i.renderBufferDirect(A,null,w,ie,S,J),S.onAfterShadow(i,S,E,A,w,ie,J)}}}else if(R.visible){let O=T(S,R,b,_);S.onBeforeShadow(i,S,E,A,w,O,null),i.renderBufferDirect(A,null,w,O,S,null),S.onAfterShadow(i,S,E,A,w,O,null)}}let D=S.children;for(let w=0,R=D.length;w<R;w++)g(D[w],E,A,b,_)}function v(S){S.target.removeEventListener("dispose",v);for(let A in l){let b=l[A],_=S.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var O3={[eh]:th,[nh]:sh,[ih]:oh,[js]:rh,[th]:eh,[sh]:nh,[oh]:ih,[rh]:js};function B3(i,e){function t(){let Y=!1,Ie=new At,ve=null,Ce=new At(0,0,0,0);return{setMask:function(Ae){ve!==Ae&&!Y&&(i.colorMask(Ae,Ae,Ae,Ae),ve=Ae)},setLocked:function(Ae){Y=Ae},setClear:function(Ae,Te,Ge,je,It){It===!0&&(Ae*=je,Te*=je,Ge*=je),Ie.set(Ae,Te,Ge,je),Ce.equals(Ie)===!1&&(i.clearColor(Ae,Te,Ge,je),Ce.copy(Ie))},reset:function(){Y=!1,ve=null,Ce.set(-1,0,0,0)}}}function n(){let Y=!1,Ie=!1,ve=null,Ce=null,Ae=null;return{setReversed:function(Te){if(Ie!==Te){let Ge=e.get("EXT_clip_control");Te?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Ie=Te;let je=Ae;Ae=null,this.setClear(je)}},getReversed:function(){return Ie},setTest:function(Te){Te?$(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Te){ve!==Te&&!Y&&(i.depthMask(Te),ve=Te)},setFunc:function(Te){if(Ie&&(Te=O3[Te]),Ce!==Te){switch(Te){case eh:i.depthFunc(i.NEVER);break;case th:i.depthFunc(i.ALWAYS);break;case nh:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case ih:i.depthFunc(i.EQUAL);break;case rh:i.depthFunc(i.GEQUAL);break;case sh:i.depthFunc(i.GREATER);break;case oh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Te}},setLocked:function(Te){Y=Te},setClear:function(Te){Ae!==Te&&(Ie&&(Te=1-Te),i.clearDepth(Te),Ae=Te)},reset:function(){Y=!1,ve=null,Ce=null,Ae=null,Ie=!1}}}function r(){let Y=!1,Ie=null,ve=null,Ce=null,Ae=null,Te=null,Ge=null,je=null,It=null;return{setTest:function(St){Y||(St?$(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(St){Ie!==St&&!Y&&(i.stencilMask(St),Ie=St)},setFunc:function(St,kr,fr){(ve!==St||Ce!==kr||Ae!==fr)&&(i.stencilFunc(St,kr,fr),ve=St,Ce=kr,Ae=fr)},setOp:function(St,kr,fr){(Te!==St||Ge!==kr||je!==fr)&&(i.stencilOp(St,kr,fr),Te=St,Ge=kr,je=fr)},setLocked:function(St){Y=St},setClear:function(St){It!==St&&(i.clearStencil(St),It=St)},reset:function(){Y=!1,Ie=null,ve=null,Ce=null,Ae=null,Te=null,Ge=null,je=null,It=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,y=!1,m=null,p=null,M=null,T=null,g=null,v=null,S=null,E=new We(0,0,0),A=0,b=!1,_=null,I=null,D=null,w=null,R=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(J)[1]),B=j>=1):J.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),B=j>=2);let ge=null,ie={},le=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),ee=new At().fromArray(le),Se=new At().fromArray(se);function he(Y,Ie,ve,Ce){let Ae=new Uint8Array(4),Te=i.createTexture();i.bindTexture(Y,Te),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ve;Ge++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(Ie+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Te}let Z={};Z[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(js),_e(!1),xe(Bd),$(i.CULL_FACE),ke(Xr);function $(Y){u[Y]!==!0&&(i.enable(Y),u[Y]=!0)}function ae(Y){u[Y]!==!1&&(i.disable(Y),u[Y]=!1)}function te(Y,Ie){return h[Y]!==Ie?(i.bindFramebuffer(Y,Ie),h[Y]=Ie,Y===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ie),Y===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function ce(Y,Ie){let ve=d,Ce=!1;if(Y){ve=f.get(Ie),ve===void 0&&(ve=[],f.set(Ie,ve));let Ae=Y.textures;if(ve.length!==Ae.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Ge=Ae.length;Te<Ge;Te++)ve[Te]=i.COLOR_ATTACHMENT0+Te;ve.length=Ae.length,Ce=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(ve)}function Pe(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}let me={[vs]:i.FUNC_ADD,[i1]:i.FUNC_SUBTRACT,[r1]:i.FUNC_REVERSE_SUBTRACT};me[s1]=i.MIN,me[o1]=i.MAX;let z={[a1]:i.ZERO,[c1]:i.ONE,[l1]:i.SRC_COLOR,[bu]:i.SRC_ALPHA,[m1]:i.SRC_ALPHA_SATURATE,[d1]:i.DST_COLOR,[h1]:i.DST_ALPHA,[u1]:i.ONE_MINUS_SRC_COLOR,[Su]:i.ONE_MINUS_SRC_ALPHA,[p1]:i.ONE_MINUS_DST_COLOR,[f1]:i.ONE_MINUS_DST_ALPHA,[g1]:i.CONSTANT_COLOR,[x1]:i.ONE_MINUS_CONSTANT_COLOR,[v1]:i.CONSTANT_ALPHA,[y1]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(Y,Ie,ve,Ce,Ae,Te,Ge,je,It,St){if(Y===Xr){y===!0&&(ae(i.BLEND),y=!1);return}if(y===!1&&($(i.BLEND),y=!0),Y!==n1){if(Y!==m||St!==b){if((p!==vs||g!==vs)&&(i.blendEquation(i.FUNC_ADD),p=vs,g=vs),St)switch(Y){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFunc(i.ONE,i.ONE);break;case zd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}M=null,T=null,v=null,S=null,E.set(0,0,0),A=0,m=Y,b=St}return}Ae=Ae||Ie,Te=Te||ve,Ge=Ge||Ce,(Ie!==p||Ae!==g)&&(i.blendEquationSeparate(me[Ie],me[Ae]),p=Ie,g=Ae),(ve!==M||Ce!==T||Te!==v||Ge!==S)&&(i.blendFuncSeparate(z[ve],z[Ce],z[Te],z[Ge]),M=ve,T=Ce,v=Te,S=Ge),(je.equals(E)===!1||It!==A)&&(i.blendColor(je.r,je.g,je.b,It),E.copy(je),A=It),m=Y,b=!1}function ne(Y,Ie){Y.side===_t?ae(i.CULL_FACE):$(i.CULL_FACE);let ve=Y.side===Rn;Ie&&(ve=!ve),_e(ve),Y.blending===Ks&&Y.transparent===!1?ke(Xr):ke(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let Ce=Y.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ee(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(Y){_!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),_=Y)}function xe(Y){Y!==Qm?($(i.CULL_FACE),Y!==I&&(Y===Bd?i.cullFace(i.BACK):Y===e1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),I=Y}function we(Y){Y!==D&&(B&&i.lineWidth(Y),D=Y)}function Ee(Y,Ie,ve){Y?($(i.POLYGON_OFFSET_FILL),(w!==Ie||R!==ve)&&(i.polygonOffset(Ie,ve),w=Ie,R=ve)):ae(i.POLYGON_OFFSET_FILL)}function be(Y){Y?$(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Xe(Y){Y===void 0&&(Y=i.TEXTURE0+O-1),ge!==Y&&(i.activeTexture(Y),ge=Y)}function it(Y,Ie,ve){ve===void 0&&(ge===null?ve=i.TEXTURE0+O-1:ve=ge);let Ce=ie[ve];Ce===void 0&&(Ce={type:void 0,texture:void 0},ie[ve]=Ce),(Ce.type!==Y||Ce.texture!==Ie)&&(ge!==ve&&(i.activeTexture(ve),ge=ve),i.bindTexture(Y,Ie||Z[Y]),Ce.type=Y,Ce.texture=Ie)}function V(){let Y=ie[ge];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function U(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function P(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function H(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function W(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function k(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function X(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function q(Y){ee.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),ee.copy(Y))}function ue(Y){Se.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),Se.copy(Y))}function fe(Y,Ie){let ve=l.get(Ie);ve===void 0&&(ve=new WeakMap,l.set(Ie,ve));let Ce=ve.get(Y);Ce===void 0&&(Ce=i.getUniformBlockIndex(Ie,Y.name),ve.set(Y,Ce))}function Q(Y,Ie){let Ce=l.get(Ie).get(Y);c.get(Ie)!==Ce&&(i.uniformBlockBinding(Ie,Ce,Y.__bindingPointIndex),c.set(Ie,Ce))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ge=null,ie={},h={},f=new WeakMap,d=[],x=null,y=!1,m=null,p=null,M=null,T=null,g=null,v=null,S=null,E=new We(0,0,0),A=0,b=!1,_=null,I=null,D=null,w=null,R=null,ee.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:ae,bindFramebuffer:te,drawBuffers:ce,useProgram:Pe,setBlending:ke,setMaterial:ne,setFlipSided:_e,setCullFace:xe,setLineWidth:we,setPolygonOffset:Ee,setScissorTest:be,activeTexture:Xe,bindTexture:it,unbindTexture:V,compressedTexImage2D:L,compressedTexImage3D:C,texImage2D:k,texImage3D:X,updateUBOMapping:fe,uniformBlockBinding:Q,texStorage2D:W,texStorage3D:K,texSubImage2D:U,texSubImage3D:P,compressedTexSubImage2D:F,compressedTexSubImage3D:H,scissor:q,viewport:ue,reset:Me}}function z3(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(V,L){return d?new OffscreenCanvas(V,L):sa("canvas")}function y(V,L,C){let U=1,P=it(V);if((P.width>C||P.height>C)&&(U=C/Math.max(P.width,P.height)),U<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let F=Math.floor(U*P.width),H=Math.floor(U*P.height);h===void 0&&(h=x(F,H));let W=L?x(F,H):h;return W.width=F,W.height=H,W.getContext("2d").drawImage(V,0,0,F,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+F+"x"+H+")."),W}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),V;return V}function m(V){return V.generateMipmaps}function p(V){i.generateMipmap(V)}function M(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(V,L,C,U,P=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let F=L;if(L===i.RED&&(C===i.FLOAT&&(F=i.R32F),C===i.HALF_FLOAT&&(F=i.R16F),C===i.UNSIGNED_BYTE&&(F=i.R8)),L===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(F=i.R8UI),C===i.UNSIGNED_SHORT&&(F=i.R16UI),C===i.UNSIGNED_INT&&(F=i.R32UI),C===i.BYTE&&(F=i.R8I),C===i.SHORT&&(F=i.R16I),C===i.INT&&(F=i.R32I)),L===i.RG&&(C===i.FLOAT&&(F=i.RG32F),C===i.HALF_FLOAT&&(F=i.RG16F),C===i.UNSIGNED_BYTE&&(F=i.RG8)),L===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(F=i.RG8UI),C===i.UNSIGNED_SHORT&&(F=i.RG16UI),C===i.UNSIGNED_INT&&(F=i.RG32UI),C===i.BYTE&&(F=i.RG8I),C===i.SHORT&&(F=i.RG16I),C===i.INT&&(F=i.RG32I)),L===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(F=i.RGB8UI),C===i.UNSIGNED_SHORT&&(F=i.RGB16UI),C===i.UNSIGNED_INT&&(F=i.RGB32UI),C===i.BYTE&&(F=i.RGB8I),C===i.SHORT&&(F=i.RGB16I),C===i.INT&&(F=i.RGB32I)),L===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),C===i.UNSIGNED_INT&&(F=i.RGBA32UI),C===i.BYTE&&(F=i.RGBA8I),C===i.SHORT&&(F=i.RGBA16I),C===i.INT&&(F=i.RGBA32I)),L===i.RGB&&(C===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),L===i.RGBA){let H=P?Cc:vt.getTransfer(U);C===i.FLOAT&&(F=i.RGBA32F),C===i.HALF_FLOAT&&(F=i.RGBA16F),C===i.UNSIGNED_BYTE&&(F=H===Ct?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function g(V,L){let C;return V?L===null||L===yr||L===ba?C=i.DEPTH24_STENCIL8:L===rr?C=i.DEPTH32F_STENCIL8:L===ya&&(C=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===yr||L===ba?C=i.DEPTH_COMPONENT24:L===rr?C=i.DEPTH_COMPONENT32F:L===ya&&(C=i.DEPTH_COMPONENT16),C}function v(V,L){return m(V)===!0||V.isFramebufferTexture&&V.minFilter!==ai&&V.minFilter!==rn?Math.log2(Math.max(L.width,L.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?L.mipmaps.length:1}function S(V){let L=V.target;L.removeEventListener("dispose",S),A(L),L.isVideoTexture&&u.delete(L)}function E(V){let L=V.target;L.removeEventListener("dispose",E),_(L)}function A(V){let L=n.get(V);if(L.__webglInit===void 0)return;let C=V.source,U=f.get(C);if(U){let P=U[L.__cacheKey];P.usedTimes--,P.usedTimes===0&&b(V),Object.keys(U).length===0&&f.delete(C)}n.remove(V)}function b(V){let L=n.get(V);i.deleteTexture(L.__webglTexture);let C=V.source,U=f.get(C);delete U[L.__cacheKey],o.memory.textures--}function _(V){let L=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(L.__webglFramebuffer[U]))for(let P=0;P<L.__webglFramebuffer[U].length;P++)i.deleteFramebuffer(L.__webglFramebuffer[U][P]);else i.deleteFramebuffer(L.__webglFramebuffer[U]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[U])}else{if(Array.isArray(L.__webglFramebuffer))for(let U=0;U<L.__webglFramebuffer.length;U++)i.deleteFramebuffer(L.__webglFramebuffer[U]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let U=0;U<L.__webglColorRenderbuffer.length;U++)L.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[U]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let C=V.textures;for(let U=0,P=C.length;U<P;U++){let F=n.get(C[U]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(C[U])}n.remove(V)}let I=0;function D(){I=0}function w(){let V=I;return V>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+r.maxTextures),I+=1,V}function R(V){let L=[];return L.push(V.wrapS),L.push(V.wrapT),L.push(V.wrapR||0),L.push(V.magFilter),L.push(V.minFilter),L.push(V.anisotropy),L.push(V.internalFormat),L.push(V.format),L.push(V.type),L.push(V.generateMipmaps),L.push(V.premultiplyAlpha),L.push(V.flipY),L.push(V.unpackAlignment),L.push(V.colorSpace),L.join()}function O(V,L){let C=n.get(V);if(V.isVideoTexture&&be(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&C.__version!==V.version){let U=V.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(C,V,L);return}}else V.isExternalTexture&&(C.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+L)}function B(V,L){let C=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&C.__version!==V.version){Z(C,V,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+L)}function j(V,L){let C=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&C.__version!==V.version){Z(C,V,L);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+L)}function J(V,L){let C=n.get(V);if(V.version>0&&C.__version!==V.version){$(C,V,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+L)}let ge={[Kn]:i.REPEAT,[gs]:i.CLAMP_TO_EDGE,[mr]:i.MIRRORED_REPEAT},ie={[ai]:i.NEAREST,[R1]:i.NEAREST_MIPMAP_NEAREST,[Jc]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[lh]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},le={[L1]:i.NEVER,[B1]:i.ALWAYS,[U1]:i.LESS,[Jd]:i.LEQUAL,[k1]:i.EQUAL,[O1]:i.GEQUAL,[F1]:i.GREATER,[N1]:i.NOTEQUAL};function se(V,L){if(L.type===rr&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===rn||L.magFilter===lh||L.magFilter===Jc||L.magFilter===Pn||L.minFilter===rn||L.minFilter===lh||L.minFilter===Jc||L.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,ge[L.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,ge[L.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,ge[L.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,ie[L.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,ie[L.minFilter]),L.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,le[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===ai||L.minFilter!==Jc&&L.minFilter!==Pn||L.type===rr&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function ee(V,L){let C=!1;V.__webglInit===void 0&&(V.__webglInit=!0,L.addEventListener("dispose",S));let U=L.source,P=f.get(U);P===void 0&&(P={},f.set(U,P));let F=R(L);if(F!==V.__cacheKey){P[F]===void 0&&(P[F]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,C=!0),P[F].usedTimes++;let H=P[V.__cacheKey];H!==void 0&&(P[V.__cacheKey].usedTimes--,H.usedTimes===0&&b(L)),V.__cacheKey=F,V.__webglTexture=P[F].texture}return C}function Se(V,L,C){return Math.floor(Math.floor(V/C)/L)}function he(V,L,C,U){let F=V.updateRanges;if(F.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,C,U,L.data);else{F.sort((X,q)=>X.start-q.start);let H=0;for(let X=1;X<F.length;X++){let q=F[H],ue=F[X],fe=q.start+q.count,Q=Se(ue.start,L.width,4),Me=Se(q.start,L.width,4);ue.start<=fe+1&&Q===Me&&Se(ue.start+ue.count-1,L.width,4)===Q?q.count=Math.max(q.count,ue.start+ue.count-q.start):(++H,F[H]=ue)}F.length=H+1;let W=i.getParameter(i.UNPACK_ROW_LENGTH),K=i.getParameter(i.UNPACK_SKIP_PIXELS),k=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let X=0,q=F.length;X<q;X++){let ue=F[X],fe=Math.floor(ue.start/4),Q=Math.ceil(ue.count/4),Me=fe%L.width,Y=Math.floor(fe/L.width),Ie=Q,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(i.TEXTURE_2D,0,Me,Y,Ie,ve,C,U,L.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,W),i.pixelStorei(i.UNPACK_SKIP_PIXELS,K),i.pixelStorei(i.UNPACK_SKIP_ROWS,k)}}function Z(V,L,C){let U=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(U=i.TEXTURE_3D);let P=ee(V,L),F=L.source;t.bindTexture(U,V.__webglTexture,i.TEXTURE0+C);let H=n.get(F);if(F.version!==H.__version||P===!0){t.activeTexture(i.TEXTURE0+C);let W=vt.getPrimaries(vt.workingColorSpace),K=L.colorSpace===sr?null:vt.getPrimaries(L.colorSpace),k=L.colorSpace===sr||W===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let X=y(L.image,!1,r.maxTextureSize);X=Xe(L,X);let q=s.convert(L.format,L.colorSpace),ue=s.convert(L.type),fe=T(L.internalFormat,q,ue,L.colorSpace,L.isVideoTexture);se(U,L);let Q,Me=L.mipmaps,Y=L.isVideoTexture!==!0,Ie=H.__version===void 0||P===!0,ve=F.dataReady,Ce=v(L,X);if(L.isDepthTexture)fe=g(L.format===Sa,L.type),Ie&&(Y?t.texStorage2D(i.TEXTURE_2D,1,fe,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,fe,X.width,X.height,0,q,ue,null));else if(L.isDataTexture)if(Me.length>0){Y&&Ie&&t.texStorage2D(i.TEXTURE_2D,Ce,fe,Me[0].width,Me[0].height);for(let Ae=0,Te=Me.length;Ae<Te;Ae++)Q=Me[Ae],Y?ve&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,Q.width,Q.height,q,ue,Q.data):t.texImage2D(i.TEXTURE_2D,Ae,fe,Q.width,Q.height,0,q,ue,Q.data);L.generateMipmaps=!1}else Y?(Ie&&t.texStorage2D(i.TEXTURE_2D,Ce,fe,X.width,X.height),ve&&he(L,X,q,ue)):t.texImage2D(i.TEXTURE_2D,0,fe,X.width,X.height,0,q,ue,X.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Y&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,fe,Me[0].width,Me[0].height,X.depth);for(let Ae=0,Te=Me.length;Ae<Te;Ae++)if(Q=Me[Ae],L.format!==jn)if(q!==null)if(Y){if(ve)if(L.layerUpdates.size>0){let Ge=ip(Q.width,Q.height,L.format,L.type);for(let je of L.layerUpdates){let It=Q.data.subarray(je*Ge/Q.data.BYTES_PER_ELEMENT,(je+1)*Ge/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,je,Q.width,Q.height,1,q,It)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,Q.width,Q.height,X.depth,q,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,fe,Q.width,Q.height,X.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,Q.width,Q.height,X.depth,q,ue,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,fe,Q.width,Q.height,X.depth,0,q,ue,Q.data)}else{Y&&Ie&&t.texStorage2D(i.TEXTURE_2D,Ce,fe,Me[0].width,Me[0].height);for(let Ae=0,Te=Me.length;Ae<Te;Ae++)Q=Me[Ae],L.format!==jn?q!==null?Y?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,Q.width,Q.height,q,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,fe,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?ve&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,Q.width,Q.height,q,ue,Q.data):t.texImage2D(i.TEXTURE_2D,Ae,fe,Q.width,Q.height,0,q,ue,Q.data)}else if(L.isDataArrayTexture)if(Y){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,fe,X.width,X.height,X.depth),ve)if(L.layerUpdates.size>0){let Ae=ip(X.width,X.height,L.format,L.type);for(let Te of L.layerUpdates){let Ge=X.data.subarray(Te*Ae/X.data.BYTES_PER_ELEMENT,(Te+1)*Ae/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,X.width,X.height,1,q,ue,Ge)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,q,ue,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,X.width,X.height,X.depth,0,q,ue,X.data);else if(L.isData3DTexture)Y?(Ie&&t.texStorage3D(i.TEXTURE_3D,Ce,fe,X.width,X.height,X.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,q,ue,X.data)):t.texImage3D(i.TEXTURE_3D,0,fe,X.width,X.height,X.depth,0,q,ue,X.data);else if(L.isFramebufferTexture){if(Ie)if(Y)t.texStorage2D(i.TEXTURE_2D,Ce,fe,X.width,X.height);else{let Ae=X.width,Te=X.height;for(let Ge=0;Ge<Ce;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,fe,Ae,Te,0,q,ue,null),Ae>>=1,Te>>=1}}else if(Me.length>0){if(Y&&Ie){let Ae=it(Me[0]);t.texStorage2D(i.TEXTURE_2D,Ce,fe,Ae.width,Ae.height)}for(let Ae=0,Te=Me.length;Ae<Te;Ae++)Q=Me[Ae],Y?ve&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,q,ue,Q):t.texImage2D(i.TEXTURE_2D,Ae,fe,q,ue,Q);L.generateMipmaps=!1}else if(Y){if(Ie){let Ae=it(X);t.texStorage2D(i.TEXTURE_2D,Ce,fe,Ae.width,Ae.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,q,ue,X)}else t.texImage2D(i.TEXTURE_2D,0,fe,q,ue,X);m(L)&&p(U),H.__version=F.version,L.onUpdate&&L.onUpdate(L)}V.__version=L.version}function $(V,L,C){if(L.image.length!==6)return;let U=ee(V,L),P=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+C);let F=n.get(P);if(P.version!==F.__version||U===!0){t.activeTexture(i.TEXTURE0+C);let H=vt.getPrimaries(vt.workingColorSpace),W=L.colorSpace===sr?null:vt.getPrimaries(L.colorSpace),K=L.colorSpace===sr||H===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let k=L.isCompressedTexture||L.image[0].isCompressedTexture,X=L.image[0]&&L.image[0].isDataTexture,q=[];for(let Te=0;Te<6;Te++)!k&&!X?q[Te]=y(L.image[Te],!0,r.maxCubemapSize):q[Te]=X?L.image[Te].image:L.image[Te],q[Te]=Xe(L,q[Te]);let ue=q[0],fe=s.convert(L.format,L.colorSpace),Q=s.convert(L.type),Me=T(L.internalFormat,fe,Q,L.colorSpace),Y=L.isVideoTexture!==!0,Ie=F.__version===void 0||U===!0,ve=P.dataReady,Ce=v(L,ue);se(i.TEXTURE_CUBE_MAP,L);let Ae;if(k){Y&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Me,ue.width,ue.height);for(let Te=0;Te<6;Te++){Ae=q[Te].mipmaps;for(let Ge=0;Ge<Ae.length;Ge++){let je=Ae[Ge];L.format!==jn?fe!==null?Y?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ge,0,0,je.width,je.height,fe,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ge,Me,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ge,0,0,je.width,je.height,fe,Q,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ge,Me,je.width,je.height,0,fe,Q,je.data)}}}else{if(Ae=L.mipmaps,Y&&Ie){Ae.length>0&&Ce++;let Te=it(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Me,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(X){Y?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,q[Te].width,q[Te].height,fe,Q,q[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,q[Te].width,q[Te].height,0,fe,Q,q[Te].data);for(let Ge=0;Ge<Ae.length;Ge++){let It=Ae[Ge].image[Te].image;Y?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ge+1,0,0,It.width,It.height,fe,Q,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ge+1,Me,It.width,It.height,0,fe,Q,It.data)}}else{Y?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,fe,Q,q[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,fe,Q,q[Te]);for(let Ge=0;Ge<Ae.length;Ge++){let je=Ae[Ge];Y?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ge+1,0,0,fe,Q,je.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ge+1,Me,fe,Q,je.image[Te])}}}m(L)&&p(i.TEXTURE_CUBE_MAP),F.__version=P.version,L.onUpdate&&L.onUpdate(L)}V.__version=L.version}function ae(V,L,C,U,P,F){let H=s.convert(C.format,C.colorSpace),W=s.convert(C.type),K=T(C.internalFormat,H,W,C.colorSpace),k=n.get(L),X=n.get(C);if(X.__renderTarget=L,!k.__hasExternalTextures){let q=Math.max(1,L.width>>F),ue=Math.max(1,L.height>>F);P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?t.texImage3D(P,F,K,q,ue,L.depth,0,H,W,null):t.texImage2D(P,F,K,q,ue,0,H,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),Ee(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,P,X.__webglTexture,0,we(L)):(P===i.TEXTURE_2D||P>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,P,X.__webglTexture,F),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(V,L,C){if(i.bindRenderbuffer(i.RENDERBUFFER,V),L.depthBuffer){let U=L.depthTexture,P=U&&U.isDepthTexture?U.type:null,F=g(L.stencilBuffer,P),H=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=we(L);Ee(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,F,L.width,L.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,W,F,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,F,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,V)}else{let U=L.textures;for(let P=0;P<U.length;P++){let F=U[P],H=s.convert(F.format,F.colorSpace),W=s.convert(F.type),K=T(F.internalFormat,H,W,F.colorSpace),k=we(L);C&&Ee(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,k,K,L.width,L.height):Ee(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k,K,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,K,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(V,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(L.depthTexture);U.__renderTarget=L,(!U.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),O(L.depthTexture,0);let P=U.__webglTexture,F=we(L);if(L.depthTexture.format===ra)Ee(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0);else if(L.depthTexture.format===Sa)Ee(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0);else throw new Error("Unknown depthTexture format")}function Pe(V){let L=n.get(V),C=V.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==V.depthTexture){let U=V.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),U){let P=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,U.removeEventListener("dispose",P)};U.addEventListener("dispose",P),L.__depthDisposeCallback=P}L.__boundDepthTexture=U}if(V.depthTexture&&!L.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");let U=V.texture.mipmaps;U&&U.length>0?ce(L.__webglFramebuffer[0],V):ce(L.__webglFramebuffer,V)}else if(C){L.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[U]),L.__webglDepthbuffer[U]===void 0)L.__webglDepthbuffer[U]=i.createRenderbuffer(),te(L.__webglDepthbuffer[U],V,!1);else{let P=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=L.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,F)}}else{let U=V.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),te(L.__webglDepthbuffer,V,!1);else{let P=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,F)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(V,L,C){let U=n.get(V);L!==void 0&&ae(U.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&Pe(V)}function z(V){let L=V.texture,C=n.get(V),U=n.get(L);V.addEventListener("dispose",E);let P=V.textures,F=V.isWebGLCubeRenderTarget===!0,H=P.length>1;if(H||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=L.version,o.memory.textures++),F){C.__webglFramebuffer=[];for(let W=0;W<6;W++)if(L.mipmaps&&L.mipmaps.length>0){C.__webglFramebuffer[W]=[];for(let K=0;K<L.mipmaps.length;K++)C.__webglFramebuffer[W][K]=i.createFramebuffer()}else C.__webglFramebuffer[W]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){C.__webglFramebuffer=[];for(let W=0;W<L.mipmaps.length;W++)C.__webglFramebuffer[W]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(H)for(let W=0,K=P.length;W<K;W++){let k=n.get(P[W]);k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&Ee(V)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let W=0;W<P.length;W++){let K=P[W];C.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[W]);let k=s.convert(K.format,K.colorSpace),X=s.convert(K.type),q=T(K.internalFormat,k,X,K.colorSpace,V.isXRRenderTarget===!0),ue=we(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,q,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,C.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),te(C.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),se(i.TEXTURE_CUBE_MAP,L);for(let W=0;W<6;W++)if(L.mipmaps&&L.mipmaps.length>0)for(let K=0;K<L.mipmaps.length;K++)ae(C.__webglFramebuffer[W][K],V,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,K);else ae(C.__webglFramebuffer[W],V,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);m(L)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(H){for(let W=0,K=P.length;W<K;W++){let k=P[W],X=n.get(k),q=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(q=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,X.__webglTexture),se(q,k),ae(C.__webglFramebuffer,V,k,i.COLOR_ATTACHMENT0+W,q,0),m(k)&&p(q)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(W=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,U.__webglTexture),se(W,L),L.mipmaps&&L.mipmaps.length>0)for(let K=0;K<L.mipmaps.length;K++)ae(C.__webglFramebuffer[K],V,L,i.COLOR_ATTACHMENT0,W,K);else ae(C.__webglFramebuffer,V,L,i.COLOR_ATTACHMENT0,W,0);m(L)&&p(W),t.unbindTexture()}V.depthBuffer&&Pe(V)}function ke(V){let L=V.textures;for(let C=0,U=L.length;C<U;C++){let P=L[C];if(m(P)){let F=M(V),H=n.get(P).__webglTexture;t.bindTexture(F,H),p(F),t.unbindTexture()}}}let ne=[],_e=[];function xe(V){if(V.samples>0){if(Ee(V)===!1){let L=V.textures,C=V.width,U=V.height,P=i.COLOR_BUFFER_BIT,F=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=n.get(V),W=L.length>1;if(W)for(let k=0;k<L.length;k++)t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer);let K=V.texture.mipmaps;K&&K.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let k=0;k<L.length;k++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(P|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(P|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,H.__webglColorRenderbuffer[k]);let X=n.get(L[k]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,C,U,0,0,C,U,P,i.NEAREST),c===!0&&(ne.length=0,_e.length=0,ne.push(i.COLOR_ATTACHMENT0+k),V.depthBuffer&&V.resolveDepthBuffer===!1&&(ne.push(F),_e.push(F),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,_e)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let k=0;k<L.length;k++){t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,H.__webglColorRenderbuffer[k]);let X=n.get(L[k]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&c){let L=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function we(V){return Math.min(r.maxSamples,V.samples)}function Ee(V){let L=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function be(V){let L=o.render.frame;u.get(V)!==L&&(u.set(V,L),V.update())}function Xe(V,L){let C=V.colorSpace,U=V.format,P=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||C!==Qs&&C!==sr&&(vt.getTransfer(C)===Ct?(U!==jn||P!==ir)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),L}function it(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=w,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=j,this.setTextureCube=J,this.rebindTextures=me,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Ee}function V3(i,e){function t(n,r=sr){let s,o=vt.getTransfer(r);if(n===ir)return i.UNSIGNED_BYTE;if(n===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hd)return i.BYTE;if(n===Wd)return i.SHORT;if(n===ya)return i.UNSIGNED_SHORT;if(n===uh)return i.INT;if(n===yr)return i.UNSIGNED_INT;if(n===rr)return i.FLOAT;if(n===_a)return i.HALF_FLOAT;if(n===Yd)return i.ALPHA;if(n===$d)return i.RGB;if(n===jn)return i.RGBA;if(n===ra)return i.DEPTH_COMPONENT;if(n===Sa)return i.DEPTH_STENCIL;if(n===dh)return i.RED;if(n===ph)return i.RED_INTEGER;if(n===Zd)return i.RG;if(n===mh)return i.RG_INTEGER;if(n===gh)return i.RGBA_INTEGER;if(n===Kc||n===jc||n===Qc||n===el)if(o===Ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Kc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===el)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Kc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===el)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xh||n===vh||n===yh||n===_h)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===xh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_h)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bh||n===Sh||n===Mh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===bh||n===Sh)return o===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Mh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Th||n===wh||n===Eh||n===Ah||n===Ch||n===Rh||n===Ph||n===Ih||n===Dh||n===Lh||n===Uh||n===kh||n===Fh||n===Nh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Th)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ah)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ch)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ph)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ih)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oh||n===Bh||n===zh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Oh)return o===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vh||n===Gh||n===Hh||n===Wh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Vh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Gh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ba?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var G3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H3=`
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

}`,gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:G3,fragmentShader:H3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xp=class extends Hr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,x=null,y=typeof XRWebGLBinding<"u",m=new gp,p={},M=t.getContextAttributes(),T=null,g=null,v=[],S=[],E=new Be,A=null,b=new Cn;b.viewport=new At;let _=new Cn;_.viewport=new At;let I=[b,_],D=new Qu,w=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=v[Z];return $===void 0&&($=new la,v[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=v[Z];return $===void 0&&($=new la,v[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=v[Z];return $===void 0&&($=new la,v[Z]=$),$.getHandSpace()};function O(Z){let $=S.indexOf(Z.inputSource);if($===-1)return;let ae=v[$];ae!==void 0&&(ae.update(Z.inputSource,Z.frame,l||o),ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",j);for(let Z=0;Z<v.length;Z++){let $=S[Z];$!==null&&(S[Z]=null,v[Z].disconnect($))}w=null,R=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(T),d=null,f=null,h=null,r=null,g=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",B),r.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,te=null,ce=null;M.depth&&(ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=M.stencil?Sa:ra,te=M.stencil?ba:yr);let Pe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),g=new Di(f.textureWidth,f.textureHeight,{format:jn,type:ir,depthTexture:new eo(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new Di(d.framebufferWidth,d.framebufferHeight,{format:jn,type:ir,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let $=0;$<Z.removed.length;$++){let ae=Z.removed[$],te=S.indexOf(ae);te>=0&&(S[te]=null,v[te].disconnect(ae))}for(let $=0;$<Z.added.length;$++){let ae=Z.added[$],te=S.indexOf(ae);if(te===-1){for(let Pe=0;Pe<v.length;Pe++)if(Pe>=S.length){S.push(ae),te=Pe;break}else if(S[Pe]===null){S[Pe]=ae,te=Pe;break}if(te===-1)break}let ce=v[te];ce&&ce.connect(ae)}}let J=new G,ge=new G;function ie(Z,$,ae){J.setFromMatrixPosition($.matrixWorld),ge.setFromMatrixPosition(ae.matrixWorld);let te=J.distanceTo(ge),ce=$.projectionMatrix.elements,Pe=ae.projectionMatrix.elements,me=ce[14]/(ce[10]-1),z=ce[14]/(ce[10]+1),ke=(ce[9]+1)/ce[5],ne=(ce[9]-1)/ce[5],_e=(ce[8]-1)/ce[0],xe=(Pe[8]+1)/Pe[0],we=me*_e,Ee=me*xe,be=te/(-_e+xe),Xe=be*-_e;if($.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Xe),Z.translateZ(be),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ce[10]===-1)Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let it=me+be,V=z+be,L=we-Xe,C=Ee+(te-Xe),U=ke*z/V*it,P=ne*z/V*it;Z.projectionMatrix.makePerspective(L,C,U,P,it,V),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function le(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let $=Z.near,ae=Z.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),D.near=_.near=b.near=$,D.far=_.far=b.far=ae,(w!==D.near||R!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),w=D.near,R=D.far),D.layers.mask=Z.layers.mask|6,b.layers.mask=D.layers.mask&3,_.layers.mask=D.layers.mask&5;let te=Z.parent,ce=D.cameras;le(D,te);for(let Pe=0;Pe<ce.length;Pe++)le(ce[Pe],te);ce.length===2?ie(D,b,_):D.projectionMatrix.copy(b.projectionMatrix),se(Z,D,te)};function se(Z,$,ae){ae===null?Z.matrix.copy($.matrixWorld):(Z.matrix.copy(ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply($.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=wu*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let ee=null;function Se(Z,$){if(u=$.getViewerPose(l||o),x=$,u!==null){let ae=u.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let te=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,te=!0);for(let z=0;z<ae.length;z++){let ke=ae[z],ne=null;if(d!==null)ne=d.getViewport(ke);else{let xe=h.getViewSubImage(f,ke);ne=xe.viewport,z===0&&(e.setRenderTargetTextures(g,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(g))}let _e=I[z];_e===void 0&&(_e=new Cn,_e.layers.enable(z),_e.viewport=new At,I[z]=_e),_e.matrix.fromArray(ke.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(ke.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ne.x,ne.y,ne.width,ne.height),z===0&&(D.matrix.copy(_e.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),te===!0&&D.cameras.push(_e)}let ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let z=h.getDepthInformation(ae[0]);z&&z.isValid&&z.texture&&m.init(z,r.renderState)}if(ce&&ce.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let z=0;z<ae.length;z++){let ke=ae[z].camera;if(ke){let ne=p[ke];ne||(ne=new zc,p[ke]=ne);let _e=h.getCameraImage(ke);ne.sourceTexture=_e}}}}for(let ae=0;ae<v.length;ae++){let te=S[ae],ce=v[ae];te!==null&&ce!==void 0&&ce.update(te,$,l||o)}ee&&ee(Z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}let he=new mg;he.setAnimationLoop(Se),this.setAnimationLoop=function(Z){ee=Z},this.dispose=function(){}}},co=new On,W3=new pt;function X3(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Qd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,T,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,g)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),T=M.envMap,g=M.envMapRotation;T&&(m.envMap.value=T,co.copy(g),co.x*=-1,co.y*=-1,co.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(co.y*=-1,co.z*=-1),m.envMapRotation.value.setFromMatrix4(W3.makeRotationFromEuler(co)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function q3(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,T){let g=T.program;n.uniformBlockBinding(M,g)}function l(M,T){let g=r[M.id];g===void 0&&(x(M),g=u(M),r[M.id]=g,M.addEventListener("dispose",m));let v=T.program;n.updateUBOMapping(M,v);let S=e.render.frame;s[M.id]!==S&&(f(M),s[M.id]=S)}function u(M){let T=h();M.__bindingPointIndex=T;let g=i.createBuffer(),v=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,g),g}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let T=r[M.id],g=M.uniforms,v=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,E=g.length;S<E;S++){let A=Array.isArray(g[S])?g[S]:[g[S]];for(let b=0,_=A.length;b<_;b++){let I=A[b];if(d(I,S,b,v)===!0){let D=I.__offset,w=Array.isArray(I.value)?I.value:[I.value],R=0;for(let O=0;O<w.length;O++){let B=w[O],j=y(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,D+R,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,R),R+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,T,g,v){let S=M.value,E=T+"_"+g;if(v[E]===void 0)return typeof S=="number"||typeof S=="boolean"?v[E]=S:v[E]=S.clone(),!0;{let A=v[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return v[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function x(M){let T=M.uniforms,g=0,v=16;for(let E=0,A=T.length;E<A;E++){let b=Array.isArray(T[E])?T[E]:[T[E]];for(let _=0,I=b.length;_<I;_++){let D=b[_],w=Array.isArray(D.value)?D.value:[D.value];for(let R=0,O=w.length;R<O;R++){let B=w[R],j=y(B),J=g%v,ge=J%j.boundary,ie=J+ge;g+=ge,ie!==0&&v-ie<j.storage&&(g+=v-ie),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=g,g+=j.storage}}}let S=g%v;return S>0&&(g+=v-S),M.__size=g,M.__cache={},this}function y(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function m(M){let T=M.target;T.removeEventListener("dispose",m);let g=o.indexOf(T.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Jh=class{constructor(e={}){let{canvas:t=z1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,v=!1;this._outputColorSpace=Ut;let S=0,E=0,A=null,b=-1,_=null,I=new At,D=new At,w=null,R=new We(0),O=0,B=t.width,j=t.height,J=1,ge=null,ie=null,le=new At(0,0,B,j),se=new At(0,0,B,j),ee=!1,Se=new da,he=!1,Z=!1,$=new pt,ae=new G,te=new At,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function me(){return A===null?J:1}let z=n;function ke(N,re){return t.getContext(N,re)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),z===null){let re="webgl2";if(z=ke(re,N),z===null)throw ke(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ne,_e,xe,we,Ee,be,Xe,it,V,L,C,U,P,F,H,W,K,k,X,q,ue,fe,Q,Me;function Y(){ne=new ub(z),ne.init(),fe=new V3(z,ne),_e=new ib(z,ne,e,fe),xe=new B3(z,ne),_e.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),we=new db(z),Ee=new E3,be=new z3(z,ne,xe,Ee,_e,fe,we),Xe=new sb(g),it=new lb(g),V=new yv(z),Q=new tb(z,V),L=new hb(z,V,we,Q),C=new mb(z,L,V,we),X=new pb(z,_e,be),W=new rb(Ee),U=new w3(g,Xe,it,ne,_e,Q,W),P=new X3(g,Ee),F=new C3,H=new U3(ne),k=new eb(g,Xe,it,xe,C,d,c),K=new N3(g,C,_e),Me=new q3(z,we,_e,xe),q=new nb(z,ne,we),ue=new fb(z,ne,we),we.programs=U.programs,g.capabilities=_e,g.extensions=ne,g.properties=Ee,g.renderLists=F,g.shadowMap=K,g.state=xe,g.info=we}Y();let Ie=new xp(g,z);this.xr=Ie,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let N=ne.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ne.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(N){N!==void 0&&(J=N,this.setSize(B,j,!1))},this.getSize=function(N){return N.set(B,j)},this.setSize=function(N,re,de=!0){if(Ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=N,j=re,t.width=Math.floor(N*J),t.height=Math.floor(re*J),de===!0&&(t.style.width=N+"px",t.style.height=re+"px"),this.setViewport(0,0,N,re)},this.getDrawingBufferSize=function(N){return N.set(B*J,j*J).floor()},this.setDrawingBufferSize=function(N,re,de){B=N,j=re,J=de,t.width=Math.floor(N*de),t.height=Math.floor(re*de),this.setViewport(0,0,N,re)},this.getCurrentViewport=function(N){return N.copy(I)},this.getViewport=function(N){return N.copy(le)},this.setViewport=function(N,re,de,pe){N.isVector4?le.set(N.x,N.y,N.z,N.w):le.set(N,re,de,pe),xe.viewport(I.copy(le).multiplyScalar(J).round())},this.getScissor=function(N){return N.copy(se)},this.setScissor=function(N,re,de,pe){N.isVector4?se.set(N.x,N.y,N.z,N.w):se.set(N,re,de,pe),xe.scissor(D.copy(se).multiplyScalar(J).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(N){xe.setScissorTest(ee=N)},this.setOpaqueSort=function(N){ge=N},this.setTransparentSort=function(N){ie=N},this.getClearColor=function(N){return N.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(N=!0,re=!0,de=!0){let pe=0;if(N){let oe=!1;if(A!==null){let Le=A.texture.format;oe=Le===gh||Le===mh||Le===ph}if(oe){let Le=A.texture.type,Oe=Le===ir||Le===yr||Le===ya||Le===ba||Le===hh||Le===fh,He=k.getClearColor(),ze=k.getClearAlpha(),Je=He.r,Qe=He.g,Ye=He.b;Oe?(x[0]=Je,x[1]=Qe,x[2]=Ye,x[3]=ze,z.clearBufferuiv(z.COLOR,0,x)):(y[0]=Je,y[1]=Qe,y[2]=Ye,y[3]=ze,z.clearBufferiv(z.COLOR,0,y))}else pe|=z.COLOR_BUFFER_BIT}re&&(pe|=z.DEPTH_BUFFER_BIT),de&&(pe|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),k.dispose(),F.dispose(),H.dispose(),Ee.dispose(),Xe.dispose(),it.dispose(),C.dispose(),Q.dispose(),Me.dispose(),U.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",fr),Ie.removeEventListener("sessionend",tm),Os.stop()};function ve(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let N=we.autoReset,re=K.enabled,de=K.autoUpdate,pe=K.needsUpdate,oe=K.type;Y(),we.autoReset=N,K.enabled=re,K.autoUpdate=de,K.needsUpdate=pe,K.type=oe}function Ae(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Te(N){let re=N.target;re.removeEventListener("dispose",Te),Ge(re)}function Ge(N){je(N),Ee.remove(N)}function je(N){let re=Ee.get(N).programs;re!==void 0&&(re.forEach(function(de){U.releaseProgram(de)}),N.isShaderMaterial&&U.releaseShaderCache(N))}this.renderBufferDirect=function(N,re,de,pe,oe,Le){re===null&&(re=ce);let Oe=oe.isMesh&&oe.matrixWorld.determinant()<0,He=Jx(N,re,de,pe,oe);xe.setMaterial(pe,Oe);let ze=de.index,Je=1;if(pe.wireframe===!0){if(ze=L.getWireframeAttribute(de),ze===void 0)return;Je=2}let Qe=de.drawRange,Ye=de.attributes.position,ft=Qe.start*Je,Dt=(Qe.start+Qe.count)*Je;Le!==null&&(ft=Math.max(ft,Le.start*Je),Dt=Math.min(Dt,(Le.start+Le.count)*Je)),ze!==null?(ft=Math.max(ft,0),Dt=Math.min(Dt,ze.count)):Ye!=null&&(ft=Math.max(ft,0),Dt=Math.min(Dt,Ye.count));let Zt=Dt-ft;if(Zt<0||Zt===1/0)return;Q.setup(oe,pe,He,de,ze);let Gt,Ft=q;if(ze!==null&&(Gt=V.get(ze),Ft=ue,Ft.setIndex(Gt)),oe.isMesh)pe.wireframe===!0?(xe.setLineWidth(pe.wireframeLinewidth*me()),Ft.setMode(z.LINES)):Ft.setMode(z.TRIANGLES);else if(oe.isLine){let Ze=pe.linewidth;Ze===void 0&&(Ze=1),xe.setLineWidth(Ze*me()),oe.isLineSegments?Ft.setMode(z.LINES):oe.isLineLoop?Ft.setMode(z.LINE_LOOP):Ft.setMode(z.LINE_STRIP)}else oe.isPoints?Ft.setMode(z.POINTS):oe.isSprite&&Ft.setMode(z.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)oa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))Ft.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Ze=oe._multiDrawStarts,Yt=oe._multiDrawCounts,yt=oe._multiDrawCount,pi=ze?V.get(ze).bytesPerElement:1,Lo=Ee.get(pe).currentProgram.getUniforms();for(let mi=0;mi<yt;mi++)Lo.setValue(z,"_gl_DrawID",mi),Ft.render(Ze[mi]/pi,Yt[mi])}else if(oe.isInstancedMesh)Ft.renderInstances(ft,Zt,oe.count);else if(de.isInstancedBufferGeometry){let Ze=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Yt=Math.min(de.instanceCount,Ze);Ft.renderInstances(ft,Zt,Yt)}else Ft.render(ft,Zt)};function It(N,re,de){N.transparent===!0&&N.side===_t&&N.forceSinglePass===!1?(N.side=Rn,N.needsUpdate=!0,Fl(N,re,de),N.side=nr,N.needsUpdate=!0,Fl(N,re,de),N.side=_t):Fl(N,re,de)}this.compile=function(N,re,de=null){de===null&&(de=N),p=H.get(de),p.init(re),T.push(p),de.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),N!==de&&N.traverseVisible(function(oe){oe.isLight&&oe.layers.test(re.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights();let pe=new Set;return N.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Le=oe.material;if(Le)if(Array.isArray(Le))for(let Oe=0;Oe<Le.length;Oe++){let He=Le[Oe];It(He,de,oe),pe.add(He)}else It(Le,de,oe),pe.add(Le)}),p=T.pop(),pe},this.compileAsync=function(N,re,de=null){let pe=this.compile(N,re,de);return new Promise(oe=>{function Le(){if(pe.forEach(function(Oe){Ee.get(Oe).currentProgram.isReady()&&pe.delete(Oe)}),pe.size===0){oe(N);return}setTimeout(Le,10)}ne.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let St=null;function kr(N){St&&St(N)}function fr(){Os.stop()}function tm(){Os.start()}let Os=new mg;Os.setAnimationLoop(kr),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(N){St=N,Ie.setAnimationLoop(N),N===null?Os.stop():Os.start()},Ie.addEventListener("sessionstart",fr),Ie.addEventListener("sessionend",tm),this.render=function(N,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(re),re=Ie.getCamera()),N.isScene===!0&&N.onBeforeRender(g,N,re,A),p=H.get(N,T.length),p.init(re),T.push(p),$.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),Se.setFromProjectionMatrix($,tr,re.reversedDepth),Z=this.localClippingEnabled,he=W.init(this.clippingPlanes,Z),m=F.get(N,M.length),m.init(),M.push(m),Ie.enabled===!0&&Ie.isPresenting===!0){let Le=g.xr.getDepthSensingMesh();Le!==null&&Wf(Le,re,-1/0,g.sortObjects)}Wf(N,re,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(ge,ie),Pe=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Pe&&k.addToRenderList(m,N),this.info.render.frame++,he===!0&&W.beginShadows();let de=p.state.shadowsArray;K.render(de,N,re),he===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset();let pe=m.opaque,oe=m.transmissive;if(p.setupLights(),re.isArrayCamera){let Le=re.cameras;if(oe.length>0)for(let Oe=0,He=Le.length;Oe<He;Oe++){let ze=Le[Oe];im(pe,oe,N,ze)}Pe&&k.render(N);for(let Oe=0,He=Le.length;Oe<He;Oe++){let ze=Le[Oe];nm(m,N,ze,ze.viewport)}}else oe.length>0&&im(pe,oe,N,re),Pe&&k.render(N),nm(m,N,re);A!==null&&E===0&&(be.updateMultisampleRenderTarget(A),be.updateRenderTargetMipmap(A)),N.isScene===!0&&N.onAfterRender(g,N,re),Q.resetDefaultState(),b=-1,_=null,T.pop(),T.length>0?(p=T[T.length-1],he===!0&&W.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Wf(N,re,de,pe){if(N.visible===!1)return;if(N.layers.test(re.layers)){if(N.isGroup)de=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(re);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Se.intersectsSprite(N)){pe&&te.setFromMatrixPosition(N.matrixWorld).applyMatrix4($);let Oe=C.update(N),He=N.material;He.visible&&m.push(N,Oe,He,de,te.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Se.intersectsObject(N))){let Oe=C.update(N),He=N.material;if(pe&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),te.copy(N.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),te.copy(Oe.boundingSphere.center)),te.applyMatrix4(N.matrixWorld).applyMatrix4($)),Array.isArray(He)){let ze=Oe.groups;for(let Je=0,Qe=ze.length;Je<Qe;Je++){let Ye=ze[Je],ft=He[Ye.materialIndex];ft&&ft.visible&&m.push(N,Oe,ft,de,te.z,Ye)}}else He.visible&&m.push(N,Oe,He,de,te.z,null)}}let Le=N.children;for(let Oe=0,He=Le.length;Oe<He;Oe++)Wf(Le[Oe],re,de,pe)}function nm(N,re,de,pe){let oe=N.opaque,Le=N.transmissive,Oe=N.transparent;p.setupLightsView(de),he===!0&&W.setGlobalState(g.clippingPlanes,de),pe&&xe.viewport(I.copy(pe)),oe.length>0&&kl(oe,re,de),Le.length>0&&kl(Le,re,de),Oe.length>0&&kl(Oe,re,de),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function im(N,re,de,pe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[pe.id]===void 0&&(p.state.transmissionRenderTarget[pe.id]=new Di(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?_a:ir,minFilter:Pn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let Le=p.state.transmissionRenderTarget[pe.id],Oe=pe.viewport||I;Le.setSize(Oe.z*g.transmissionResolutionScale,Oe.w*g.transmissionResolutionScale);let He=g.getRenderTarget(),ze=g.getActiveCubeFace(),Je=g.getActiveMipmapLevel();g.setRenderTarget(Le),g.getClearColor(R),O=g.getClearAlpha(),O<1&&g.setClearColor(16777215,.5),g.clear(),Pe&&k.render(de);let Qe=g.toneMapping;g.toneMapping=qr;let Ye=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),p.setupLightsView(pe),he===!0&&W.setGlobalState(g.clippingPlanes,pe),kl(N,de,pe),be.updateMultisampleRenderTarget(Le),be.updateRenderTargetMipmap(Le),ne.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Dt=0,Zt=re.length;Dt<Zt;Dt++){let Gt=re[Dt],Ft=Gt.object,Ze=Gt.geometry,Yt=Gt.material,yt=Gt.group;if(Yt.side===_t&&Ft.layers.test(pe.layers)){let pi=Yt.side;Yt.side=Rn,Yt.needsUpdate=!0,rm(Ft,de,pe,Ze,Yt,yt),Yt.side=pi,Yt.needsUpdate=!0,ft=!0}}ft===!0&&(be.updateMultisampleRenderTarget(Le),be.updateRenderTargetMipmap(Le))}g.setRenderTarget(He,ze,Je),g.setClearColor(R,O),Ye!==void 0&&(pe.viewport=Ye),g.toneMapping=Qe}function kl(N,re,de){let pe=re.isScene===!0?re.overrideMaterial:null;for(let oe=0,Le=N.length;oe<Le;oe++){let Oe=N[oe],He=Oe.object,ze=Oe.geometry,Je=Oe.group,Qe=Oe.material;Qe.allowOverride===!0&&pe!==null&&(Qe=pe),He.layers.test(de.layers)&&rm(He,re,de,ze,Qe,Je)}}function rm(N,re,de,pe,oe,Le){N.onBeforeRender(g,re,de,pe,oe,Le),N.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),oe.onBeforeRender(g,re,de,pe,N,Le),oe.transparent===!0&&oe.side===_t&&oe.forceSinglePass===!1?(oe.side=Rn,oe.needsUpdate=!0,g.renderBufferDirect(de,re,pe,oe,N,Le),oe.side=nr,oe.needsUpdate=!0,g.renderBufferDirect(de,re,pe,oe,N,Le),oe.side=_t):g.renderBufferDirect(de,re,pe,oe,N,Le),N.onAfterRender(g,re,de,pe,oe,Le)}function Fl(N,re,de){re.isScene!==!0&&(re=ce);let pe=Ee.get(N),oe=p.state.lights,Le=p.state.shadowsArray,Oe=oe.state.version,He=U.getParameters(N,oe.state,Le,re,de),ze=U.getProgramCacheKey(He),Je=pe.programs;pe.environment=N.isMeshStandardMaterial?re.environment:null,pe.fog=re.fog,pe.envMap=(N.isMeshStandardMaterial?it:Xe).get(N.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&N.envMap===null?re.environmentRotation:N.envMapRotation,Je===void 0&&(N.addEventListener("dispose",Te),Je=new Map,pe.programs=Je);let Qe=Je.get(ze);if(Qe!==void 0){if(pe.currentProgram===Qe&&pe.lightsStateVersion===Oe)return om(N,He),Qe}else He.uniforms=U.getUniforms(N),N.onBeforeCompile(He,g),Qe=U.acquireProgram(He,ze),Je.set(ze,Qe),pe.uniforms=He.uniforms;let Ye=pe.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ye.clippingPlanes=W.uniform),om(N,He),pe.needsLights=jx(N),pe.lightsStateVersion=Oe,pe.needsLights&&(Ye.ambientLightColor.value=oe.state.ambient,Ye.lightProbe.value=oe.state.probe,Ye.directionalLights.value=oe.state.directional,Ye.directionalLightShadows.value=oe.state.directionalShadow,Ye.spotLights.value=oe.state.spot,Ye.spotLightShadows.value=oe.state.spotShadow,Ye.rectAreaLights.value=oe.state.rectArea,Ye.ltc_1.value=oe.state.rectAreaLTC1,Ye.ltc_2.value=oe.state.rectAreaLTC2,Ye.pointLights.value=oe.state.point,Ye.pointLightShadows.value=oe.state.pointShadow,Ye.hemisphereLights.value=oe.state.hemi,Ye.directionalShadowMap.value=oe.state.directionalShadowMap,Ye.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ye.spotShadowMap.value=oe.state.spotShadowMap,Ye.spotLightMatrix.value=oe.state.spotLightMatrix,Ye.spotLightMap.value=oe.state.spotLightMap,Ye.pointShadowMap.value=oe.state.pointShadowMap,Ye.pointShadowMatrix.value=oe.state.pointShadowMatrix),pe.currentProgram=Qe,pe.uniformsList=null,Qe}function sm(N){if(N.uniformsList===null){let re=N.currentProgram.getUniforms();N.uniformsList=wa.seqWithValue(re.seq,N.uniforms)}return N.uniformsList}function om(N,re){let de=Ee.get(N);de.outputColorSpace=re.outputColorSpace,de.batching=re.batching,de.batchingColor=re.batchingColor,de.instancing=re.instancing,de.instancingColor=re.instancingColor,de.instancingMorph=re.instancingMorph,de.skinning=re.skinning,de.morphTargets=re.morphTargets,de.morphNormals=re.morphNormals,de.morphColors=re.morphColors,de.morphTargetsCount=re.morphTargetsCount,de.numClippingPlanes=re.numClippingPlanes,de.numIntersection=re.numClipIntersection,de.vertexAlphas=re.vertexAlphas,de.vertexTangents=re.vertexTangents,de.toneMapping=re.toneMapping}function Jx(N,re,de,pe,oe){re.isScene!==!0&&(re=ce),be.resetTextureUnits();let Le=re.fog,Oe=pe.isMeshStandardMaterial?re.environment:null,He=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Qs,ze=(pe.isMeshStandardMaterial?it:Xe).get(pe.envMap||Oe),Je=pe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,Qe=!!de.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),Ye=!!de.morphAttributes.position,ft=!!de.morphAttributes.normal,Dt=!!de.morphAttributes.color,Zt=qr;pe.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Zt=g.toneMapping);let Gt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Ft=Gt!==void 0?Gt.length:0,Ze=Ee.get(pe),Yt=p.state.lights;if(he===!0&&(Z===!0||N!==_)){let Yn=N===_&&pe.id===b;W.setState(pe,N,Yn)}let yt=!1;pe.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Yt.state.version||Ze.outputColorSpace!==He||oe.isBatchedMesh&&Ze.batching===!1||!oe.isBatchedMesh&&Ze.batching===!0||oe.isBatchedMesh&&Ze.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&Ze.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&Ze.instancing===!1||!oe.isInstancedMesh&&Ze.instancing===!0||oe.isSkinnedMesh&&Ze.skinning===!1||!oe.isSkinnedMesh&&Ze.skinning===!0||oe.isInstancedMesh&&Ze.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Ze.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Ze.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Ze.instancingMorph===!1&&oe.morphTexture!==null||Ze.envMap!==ze||pe.fog===!0&&Ze.fog!==Le||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==W.numPlanes||Ze.numIntersection!==W.numIntersection)||Ze.vertexAlphas!==Je||Ze.vertexTangents!==Qe||Ze.morphTargets!==Ye||Ze.morphNormals!==ft||Ze.morphColors!==Dt||Ze.toneMapping!==Zt||Ze.morphTargetsCount!==Ft)&&(yt=!0):(yt=!0,Ze.__version=pe.version);let pi=Ze.currentProgram;yt===!0&&(pi=Fl(pe,re,oe));let Lo=!1,mi=!1,uc=!1,$t=pi.getUniforms(),Ai=Ze.uniforms;if(xe.useProgram(pi.program)&&(Lo=!0,mi=!0,uc=!0),pe.id!==b&&(b=pe.id,mi=!0),Lo||_!==N){xe.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),$t.setValue(z,"projectionMatrix",N.projectionMatrix),$t.setValue(z,"viewMatrix",N.matrixWorldInverse);let si=$t.map.cameraPosition;si!==void 0&&si.setValue(z,ae.setFromMatrixPosition(N.matrixWorld)),_e.logarithmicDepthBuffer&&$t.setValue(z,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&$t.setValue(z,"isOrthographic",N.isOrthographicCamera===!0),_!==N&&(_=N,mi=!0,uc=!0)}if(oe.isSkinnedMesh){$t.setOptional(z,oe,"bindMatrix"),$t.setOptional(z,oe,"bindMatrixInverse");let Yn=oe.skeleton;Yn&&(Yn.boneTexture===null&&Yn.computeBoneTexture(),$t.setValue(z,"boneTexture",Yn.boneTexture,be))}oe.isBatchedMesh&&($t.setOptional(z,oe,"batchingTexture"),$t.setValue(z,"batchingTexture",oe._matricesTexture,be),$t.setOptional(z,oe,"batchingIdTexture"),$t.setValue(z,"batchingIdTexture",oe._indirectTexture,be),$t.setOptional(z,oe,"batchingColorTexture"),oe._colorsTexture!==null&&$t.setValue(z,"batchingColorTexture",oe._colorsTexture,be));let Ci=de.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&X.update(oe,de,pi),(mi||Ze.receiveShadow!==oe.receiveShadow)&&(Ze.receiveShadow=oe.receiveShadow,$t.setValue(z,"receiveShadow",oe.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(Ai.envMap.value=ze,Ai.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),pe.isMeshStandardMaterial&&pe.envMap===null&&re.environment!==null&&(Ai.envMapIntensity.value=re.environmentIntensity),mi&&($t.setValue(z,"toneMappingExposure",g.toneMappingExposure),Ze.needsLights&&Kx(Ai,uc),Le&&pe.fog===!0&&P.refreshFogUniforms(Ai,Le),P.refreshMaterialUniforms(Ai,pe,J,j,p.state.transmissionRenderTarget[N.id]),wa.upload(z,sm(Ze),Ai,be)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(wa.upload(z,sm(Ze),Ai,be),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&$t.setValue(z,"center",oe.center),$t.setValue(z,"modelViewMatrix",oe.modelViewMatrix),$t.setValue(z,"normalMatrix",oe.normalMatrix),$t.setValue(z,"modelMatrix",oe.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){let Yn=pe.uniformsGroups;for(let si=0,Xf=Yn.length;si<Xf;si++){let Bs=Yn[si];Me.update(Bs,pi),Me.bind(Bs,pi)}}return pi}function Kx(N,re){N.ambientLightColor.needsUpdate=re,N.lightProbe.needsUpdate=re,N.directionalLights.needsUpdate=re,N.directionalLightShadows.needsUpdate=re,N.pointLights.needsUpdate=re,N.pointLightShadows.needsUpdate=re,N.spotLights.needsUpdate=re,N.spotLightShadows.needsUpdate=re,N.rectAreaLights.needsUpdate=re,N.hemisphereLights.needsUpdate=re}function jx(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(N,re,de){let pe=Ee.get(N);pe.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,pe.__autoAllocateDepthBuffer===!1&&(pe.__useRenderToTexture=!1),Ee.get(N.texture).__webglTexture=re,Ee.get(N.depthTexture).__webglTexture=pe.__autoAllocateDepthBuffer?void 0:de,pe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,re){let de=Ee.get(N);de.__webglFramebuffer=re,de.__useDefaultFramebuffer=re===void 0};let Qx=z.createFramebuffer();this.setRenderTarget=function(N,re=0,de=0){A=N,S=re,E=de;let pe=!0,oe=null,Le=!1,Oe=!1;if(N){let ze=Ee.get(N);if(ze.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(z.FRAMEBUFFER,null),pe=!1;else if(ze.__webglFramebuffer===void 0)be.setupRenderTarget(N);else if(ze.__hasExternalTextures)be.rebindTextures(N,Ee.get(N.texture).__webglTexture,Ee.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ye=N.depthTexture;if(ze.__boundDepthTexture!==Ye){if(Ye!==null&&Ee.has(Ye)&&(N.width!==Ye.image.width||N.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(N)}}let Je=N.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Oe=!0);let Qe=Ee.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Qe[re])?oe=Qe[re][de]:oe=Qe[re],Le=!0):N.samples>0&&be.useMultisampledRTT(N)===!1?oe=Ee.get(N).__webglMultisampledFramebuffer:Array.isArray(Qe)?oe=Qe[de]:oe=Qe,I.copy(N.viewport),D.copy(N.scissor),w=N.scissorTest}else I.copy(le).multiplyScalar(J).floor(),D.copy(se).multiplyScalar(J).floor(),w=ee;if(de!==0&&(oe=Qx),xe.bindFramebuffer(z.FRAMEBUFFER,oe)&&pe&&xe.drawBuffers(N,oe),xe.viewport(I),xe.scissor(D),xe.setScissorTest(w),Le){let ze=Ee.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+re,ze.__webglTexture,de)}else if(Oe){let ze=re;for(let Je=0;Je<N.textures.length;Je++){let Qe=Ee.get(N.textures[Je]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Je,Qe.__webglTexture,de,ze)}}else if(N!==null&&de!==0){let ze=Ee.get(N.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ze.__webglTexture,de)}b=-1},this.readRenderTargetPixels=function(N,re,de,pe,oe,Le,Oe,He=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ee.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),ze){xe.bindFramebuffer(z.FRAMEBUFFER,ze);try{let Je=N.textures[He],Qe=Je.format,Ye=Je.type;if(!_e.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=N.width-pe&&de>=0&&de<=N.height-oe&&(N.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+He),z.readPixels(re,de,pe,oe,fe.convert(Qe),fe.convert(Ye),Le))}finally{let Je=A!==null?Ee.get(A).__webglFramebuffer:null;xe.bindFramebuffer(z.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(N,re,de,pe,oe,Le,Oe,He=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ee.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),ze)if(re>=0&&re<=N.width-pe&&de>=0&&de<=N.height-oe){xe.bindFramebuffer(z.FRAMEBUFFER,ze);let Je=N.textures[He],Qe=Je.format,Ye=Je.type;if(!_e.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.bufferData(z.PIXEL_PACK_BUFFER,Le.byteLength,z.STREAM_READ),N.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+He),z.readPixels(re,de,pe,oe,fe.convert(Qe),fe.convert(Ye),0);let Dt=A!==null?Ee.get(A).__webglFramebuffer:null;xe.bindFramebuffer(z.FRAMEBUFFER,Dt);let Zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await V1(z,Zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ft),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Le),z.deleteBuffer(ft),z.deleteSync(Zt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,re=null,de=0){let pe=Math.pow(2,-de),oe=Math.floor(N.image.width*pe),Le=Math.floor(N.image.height*pe),Oe=re!==null?re.x:0,He=re!==null?re.y:0;be.setTexture2D(N,0),z.copyTexSubImage2D(z.TEXTURE_2D,de,0,0,Oe,He,oe,Le),xe.unbindTexture()};let e2=z.createFramebuffer(),t2=z.createFramebuffer();this.copyTextureToTexture=function(N,re,de=null,pe=null,oe=0,Le=null){Le===null&&(oe!==0?(oa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=oe,oe=0):Le=0);let Oe,He,ze,Je,Qe,Ye,ft,Dt,Zt,Gt=N.isCompressedTexture?N.mipmaps[Le]:N.image;if(de!==null)Oe=de.max.x-de.min.x,He=de.max.y-de.min.y,ze=de.isBox3?de.max.z-de.min.z:1,Je=de.min.x,Qe=de.min.y,Ye=de.isBox3?de.min.z:0;else{let Ci=Math.pow(2,-oe);Oe=Math.floor(Gt.width*Ci),He=Math.floor(Gt.height*Ci),N.isDataArrayTexture?ze=Gt.depth:N.isData3DTexture?ze=Math.floor(Gt.depth*Ci):ze=1,Je=0,Qe=0,Ye=0}pe!==null?(ft=pe.x,Dt=pe.y,Zt=pe.z):(ft=0,Dt=0,Zt=0);let Ft=fe.convert(re.format),Ze=fe.convert(re.type),Yt;re.isData3DTexture?(be.setTexture3D(re,0),Yt=z.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(be.setTexture2DArray(re,0),Yt=z.TEXTURE_2D_ARRAY):(be.setTexture2D(re,0),Yt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,re.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,re.unpackAlignment);let yt=z.getParameter(z.UNPACK_ROW_LENGTH),pi=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Lo=z.getParameter(z.UNPACK_SKIP_PIXELS),mi=z.getParameter(z.UNPACK_SKIP_ROWS),uc=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Gt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Gt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Je),z.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ye);let $t=N.isDataArrayTexture||N.isData3DTexture,Ai=re.isDataArrayTexture||re.isData3DTexture;if(N.isDepthTexture){let Ci=Ee.get(N),Yn=Ee.get(re),si=Ee.get(Ci.__renderTarget),Xf=Ee.get(Yn.__renderTarget);xe.bindFramebuffer(z.READ_FRAMEBUFFER,si.__webglFramebuffer),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xf.__webglFramebuffer);for(let Bs=0;Bs<ze;Bs++)$t&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.get(N).__webglTexture,oe,Ye+Bs),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.get(re).__webglTexture,Le,Zt+Bs)),z.blitFramebuffer(Je,Qe,Oe,He,ft,Dt,Oe,He,z.DEPTH_BUFFER_BIT,z.NEAREST);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(oe!==0||N.isRenderTargetTexture||Ee.has(N)){let Ci=Ee.get(N),Yn=Ee.get(re);xe.bindFramebuffer(z.READ_FRAMEBUFFER,e2),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,t2);for(let si=0;si<ze;si++)$t?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ci.__webglTexture,oe,Ye+si):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ci.__webglTexture,oe),Ai?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yn.__webglTexture,Le,Zt+si):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Yn.__webglTexture,Le),oe!==0?z.blitFramebuffer(Je,Qe,Oe,He,ft,Dt,Oe,He,z.COLOR_BUFFER_BIT,z.NEAREST):Ai?z.copyTexSubImage3D(Yt,Le,ft,Dt,Zt+si,Je,Qe,Oe,He):z.copyTexSubImage2D(Yt,Le,ft,Dt,Je,Qe,Oe,He);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ai?N.isDataTexture||N.isData3DTexture?z.texSubImage3D(Yt,Le,ft,Dt,Zt,Oe,He,ze,Ft,Ze,Gt.data):re.isCompressedArrayTexture?z.compressedTexSubImage3D(Yt,Le,ft,Dt,Zt,Oe,He,ze,Ft,Gt.data):z.texSubImage3D(Yt,Le,ft,Dt,Zt,Oe,He,ze,Ft,Ze,Gt):N.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Le,ft,Dt,Oe,He,Ft,Ze,Gt.data):N.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Le,ft,Dt,Gt.width,Gt.height,Ft,Gt.data):z.texSubImage2D(z.TEXTURE_2D,Le,ft,Dt,Oe,He,Ft,Ze,Gt);z.pixelStorei(z.UNPACK_ROW_LENGTH,yt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pi),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Lo),z.pixelStorei(z.UNPACK_SKIP_ROWS,mi),z.pixelStorei(z.UNPACK_SKIP_IMAGES,uc),Le===0&&re.generateMipmaps&&z.generateMipmap(Yt),xe.unbindTexture()},this.initRenderTarget=function(N){Ee.get(N).__webglFramebuffer===void 0&&be.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?be.setTextureCube(N,0):N.isData3DTexture?be.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?be.setTexture2DArray(N,0):be.setTexture2D(N,0),xe.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,xe.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Aa;function Y3(){if(Aa)return Aa;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let c=s+n()*55,l=o+n()*47,u=3+n()*4.7,h=e.createRadialGradient(c,l,0,c,l,5*u);h.addColorStop(0,"#ff0000"),h.addColorStop(.18,"#ff0000"),h.addColorStop(.206,"#481100"),h.addColorStop(.238,"#460000"),h.addColorStop(1,"#000"),e.fillStyle=h,e.fillRect(c-u*5,l-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(c,l,u*1.15,1.13,2.97),e.stroke();for(let f=0;f<8;f++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let d=n()*6.28,x=u+n()*8;e.moveTo(c+x*Math.cos(d),l+x*Math.sin(d)),e.lineTo(c+(x+5)*Math.cos(d),l+(x+3)*Math.sin(d)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let c=s+n()*40,l=o+n()*26,u=19+n()*98;e.moveTo(c,l),e.lineTo(c+u*.3,l-7),e.lineTo(c+u,l-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let c=0;c<12;c++){let l=c*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let h=1;h<6;h++)l+=(n()-.5)*.25,e.lineTo(o+h*u*Math.cos(l),a+h*u*Math.sin(l));e.stroke()}for(let c=0;c<5;c++)e.beginPath(),e.arc(o,a,5+c*6,c*.84,c*.84+1+n()*2),e.stroke()}return Aa=new _n(i),Aa.wrapS=Aa.wrapT=Kn,Aa}var yp=new WeakMap;function $3(i,e,t){if(yp.has(i))return yp.get(i);let n=[i],r=Y3();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,c)=>{i.onBeforeCompile(a,c),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return yp.set(i,n),n}var Ca;function Z3(i){if(Ca)return Ca.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,c,l,u)=>{let h=new nt;h.setAttribute("position",new Ke([...o,...a,...c,...l],3)),h.setIndex([0,1,2,0,2,3]),h.computeVertexNormals(),e.put(h,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,c,l]=n[o],u=[[a,c+.06,l-.021],[a,c+.044,l],[a+(o===4?.042:0),c-.031,l],[a,c-.049,l-.012]];if(s)for(let h=0;h<3;h++)r(s[h],u[h],u[h+1],s[h+1],h===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,c,l],[a,c,l+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,c+.029,l+.003],[a+.038,c-.027,l+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),Ca=e.finish(new Et({vertexColors:!0,side:_t,metalness:.51,roughness:.41})),Ca.castShadow=!0,Ca.name="Torn armor",Ca.clone()}function _g(i,e,t,n,r,s){let o=[];for(let f of i.children)!f.isMesh||f.material.map||o.push({node:f,slots:$3(f.material,f.material===r,f.material===s)});let a=Z3(n),[c,l,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(c,l,u),i.add(a),a.visible=!1;let h=0;return function(d,x,y){let m=d<=26?3:d<=53?2:d<=80?1:0;if(m!==h){for(let p=0;p<o.length;p++)o[p].node.material=o[p].slots[m];a.visible=m>=2,h=m}if(a.visible){let p=.037*Math.sin(x*18)+.059*Math.min(1,y/37)*Math.sin(x*33);a.rotation.set(-.16+p,.24+p,m===3?.92+p:.26+p)}}}var nl=new G;function Fi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;nl.copy(e),nl[n]=0,nl.normalize();let l=.5*o/(o+a),u=1-nl.angleTo(i)/c;return Math.sign(nl[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Ra=class i extends ci{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new G,l=new G,u=new G(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=h.length/6,y=new G,m=.5/o;for(let p=0,M=0;p<h.length;p+=3,M+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*s,h[p+1]=u.y*Math.sign(c.y)+l.y*s,h[p+2]=u.z*Math.sign(c.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/x)){case 0:y.set(1,0,0),d[M+0]=Fi(y,l,"z","y",s,n),d[M+1]=1-Fi(y,l,"y","z",s,t);break;case 1:y.set(-1,0,0),d[M+0]=1-Fi(y,l,"z","y",s,n),d[M+1]=1-Fi(y,l,"y","z",s,t);break;case 2:y.set(0,1,0),d[M+0]=1-Fi(y,l,"x","z",s,e),d[M+1]=Fi(y,l,"z","x",s,n);break;case 3:y.set(0,-1,0),d[M+0]=1-Fi(y,l,"x","z",s,e),d[M+1]=1-Fi(y,l,"z","x",s,n);break;case 4:y.set(0,0,1),d[M+0]=1-Fi(y,l,"x","y",s,e),d[M+1]=1-Fi(y,l,"y","x",s,t);break;case 5:y.set(0,0,-1),d[M+0]=Fi(y,l,"x","y",s,e),d[M+1]=1-Fi(y,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var In=9015448,Qn=4605511,ti=1777704,ei=593168,jh=14603185,bg=13997636,ho=16752147,Da=14825238,{sin:Ts,cos:fo,PI:La}=Math,Sg=La*2,J3=new Jt({vertexColors:!0,toneMapped:!1}),Qh=(i,e)=>(i.castShadow=!0,i.name=e,i),Ia=(i,e,t,n,r,s,o,a,c=.024)=>i.put(new Ra(s,o,a,1,c),e,t,n,r),ht=(i,e,t,n,r,s=0,o=0,a=t,c=16)=>i.bar(e,t,[s,o,n],[s,o,r],c,a),_p=new Map;function Pa(i,e){return _p.has(i)||_p.set(i,e()),_p.get(i).clone()}function K3(i,e,t,n,r){let s=i(),o=t-n;for(let a of[-1,1]){for(let c of[-1,1]){let l=c*.253,u=.253*a;s.box(ti,u,o-.141,l,.093,.242,.101),s.box(In,u,o-.051,l,.117,.044,.129),s.bar(jh,.023,[u,o,l],[u,o+.027,l],6)}s.box(Qn,a*.251,o-.024,0,.112,.055,.64),s.bar(Qn,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(In,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}Ia(s,ti,0,o-.011,0,.531,.072,.519);for(let[a,c,l,u]of[[.219,.048,.037,In],[.19,.048,.085,ei],[.212,.023,.118,Qn]])s.bar(u,a,[0,o+l-c/2,0],[0,o+l+c/2,0],20);for(let a=0;a<12;a++){let c=.181*Ts(a*La/6),l=.181*fo(a*La/6);s.bar(In,.014,[c,o+.13,l],[c,o+.145,l],6)}s.box(ti,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let c=(r?.252:.172)*a;s.bar(Qn,.056,[a*.147,o+.155,0],[c,t,0],8),s.bar(ti,.086,[c*.96,t,0],[c+a*.045,t,0],12),s.bar(In,.05,[c+a*.046,t,0],[c+a*.066,t,0],8)}return Qh(s.finish(e),"Hood cradle")}function j3(i,e){let t=i();Ia(t,Qn,0,0,.01,.34,.308,.656,.047),Ia(t,ti,0,.013,.327,.299,.23,.074),t.box(ei,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)t.box(n===0?Da:In,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){t.box(In,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(jh,.015,[.164*n,.041,r],[.182*n,.041,r],6)}t.box(ei,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)t.box(Qn,0,.195,n*.046,.208,.021,.024);Ia(t,ti,0,.226,.131,.121,.114,.192),ht(t,ei,.047,.234,.241,0,.226),ht(t,Da,.028,.241,.244,0,.226),Ia(t,ti,-.293,-.041,-.028,.224,.247,.445),t.box(In,-.407,-.026,-.028,.016,.189,.329),t.box(ei,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)t.box(ho,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*Ts(La*r);ht(t,bg,.019,.105,-.072,s,o,.019,7),ht(t,jh,.021,.103,.116,s,o,.021,7),ht(t,Da,.019,-.072,-.128,s,o,.002,7),t.box(ti,s,o,.032,.034,.044,.029)}return t.box(ei,.169,.012,-.135,.028,.101,.174),t.box(bg,.186,.014,-.123,.009,.029,.118),ht(t,ei,.179,-.286,-.419),ht(t,In,.191,-.355,-.377),ht(t,Qn,.175,-.41,-.523),Qh(t.finish(e),"Heavy receiver")}function Q3(i,e){let t=i();ht(t,ei,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*Ts(n*Sg/6),s=.098*fo(n*Sg/6);ht(t,In,.035,-.494,-1.396,r,s,.035,10),ht(t,ti,.039,-1.309,-1.442,r,s,.039,10),ht(t,In,.041,-1.428,-1.453,r,s,.041,10),ht(t,ei,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])ht(t,ti,.164,n+.046,n-.036),ht(t,n<-1?ho:Qn,.17,n+.012,n-.019),ht(t,In,.16,n-.036,n-.044);return Qh(t.finish(e),"Rotating barrels")}function eS(i,e){let t=i();ht(t,ti,.252,.324,-.932),ht(t,Qn,.26,.281,-.194),ht(t,ei,.223,.324,.339),ht(t,In,.189,.339,.348),ht(t,ti,.166,.348,.355);for(let n=0;n<5;n++)t.box(Qn,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*La/4;t.box(n%2===0?7695191:Qn,-Ts(r)*.247,fo(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(In,.014,[-Ts(r)*.261,fo(r)*.261,s],[-Ts(r)*.282,fo(r)*.282,s],6)}for(let[n,r]of[[.241,In],[.168,ho],[-.212,ei],[-.83,ei],[-.866,ho],[-.934,Qn]])ht(t,r,.279,n+.024,n-.024);ht(t,In,.258,-.955,-1.006),ht(t,ei,.224,-1.006,-1.009),ht(t,Qn,.193,-1.009,-1.011),ht(t,ei,.169,-1.011,-1.014);for(let n of[-1,1]){t.box(ti,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(ho,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);ht(t,In,.027,.257,-.926,n*.208,.203,.027,8)}return Ia(t,ei,0,.279,.024,.173,.146,.253),ht(t,Qn,.058,.151,.168,0,.282),ht(t,Da,.039,.168,.171,0,.282),t.box(jh,0,.275,-.537,.057,.018,.279),Qh(t.finish(e),"Siege launcher")}function Mg(i,e,t,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][t],o=r?.409:.348,a=s+o,c=-1.29,l=Pa("base"+s+o,()=>K3(i,e,a,o,r));l.position.z=c;let u=r?Pa("launcher",()=>eS(i,e)):Pa("receiver",()=>j3(i,e)),h=r?Pa("nose",()=>{let f=i();return ht(f,Da,.141,-1.014,-1.075,0,0,.108),ht(f,ho,.108,-1.075,-1.095,0,0,.093),ht(f,ti,.093,-1.095,-1.172,0,0,.026),f.finish(e)}):Pa("rotor",()=>Q3(i,e));return u.add(h),{base:l,gun:u,part:h,y:a,z:c,muzzle:r?1.018:1.458}}var tS=new G(0,0,-1);function Tg(i,e,t,n){let r=Pa("missile",()=>{let h=e();ht(h,Qn,.136,1.09,.246),ht(h,ho,.141,.459,.366),ht(h,Da,.137,.248,0,0,0,.012);for(let y=0;y<4;y++){let m=y*La/2;h.box(ti,-Ts(m)*.145,fo(m)*.145,.927,.037,.228,.281,0,0,m)}let f=h.finish(t),d=e();ht(d,16741152,.124,1.084,2.42,0,0,.012),ht(d,16773038,.144,1.09,1.83,0,0,.032),f.add(d.finish(J3));let x=n.clone();return x.position.z=1.26,x.scale.setScalar(2.8),f.add(x),f});r.name="Rocket flight";let s=new nt,o=new Float32Array(114);s.setAttribute("position",new rt(o,3).setUsage(kt));let a=new Wr(s,new ma({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let c=new G,l=new G,u=new G;return{dispose(){s.dispose(),a.material.dispose()},update(h,f,d){let x=(f-h.rocketT)/.32;if(a.visible=!!h.round&&x>=0&&x<2,r.visible=a.visible&&x<1&&h.exploded!==h.round,!a.visible)return;c.set(h.rx,h.ry,-h.rs),l.set(h.ex,h.ey,-h.es).sub(c),c.sub(i.position),r.visible&&(r.position.copy(c).addScaledVector(l,x).applyQuaternion(d),r.quaternion.setFromUnitVectors(tS,u.copy(l).normalize().applyQuaternion(d)),r.rotateZ(x*10)),a.material.opacity=.64*Math.min(1,2-x),a.material.size=1.17+x*.99;let y=Math.floor(Math.min(1,x)*38);s.setDrawRange(0,y);for(let m=0;m<y;m++){let p=x-m/38;u.copy(c).addScaledVector(l,m/38),u.x+=p*.42*Ts(m*5),u.y+=p*(.43+.3*fo(m*41)),u.applyQuaternion(d).toArray(o,m*3)}s.attributes.position.needsUpdate=!0}}}var Yr=G,or=8947068,Ni=1250583,Ua=3290426,Sp=13155755,il=14062910,wg=16767614,Eg=.866,ef=-.756,Ag=[1.66,1.74,1.58,1.66],bp=new Map,rl,Mp,Cg,Tp,Rg;function nS(i,e,t){if(!bp.has(t)){let n=i(),r=Ag[t];for(let o of[-1,1]){let a=o*Eg;n.box(Ua,a,r-.137,ef,.224,.068,.489),n.box(or,a,r-.177,ef,.209,.024,.472);for(let c of[-1,1]){let l=ef+c*.16;n.bar(Ua,.036,[o*.615,1.014,l+.087*c],[a,r-.181,l],8),n.bar(Ni,.032,[o*.645,1.023,l-.13*c],[a,r-.195,l],8),n.bar(or,.023,[o*.747,1.188,l],[a,r-.184,l],7),n.box(Ni,a,r-.093,l,.211,.045,.055),n.bar(Sp,.018,[a+o*.109,r-.136,l],[a+o*.123,r-.136,l],6)}}let s=n.finish(e);s.castShadow=!0,bp.set(t,s)}return bp.get(t).clone()}function iS(i,e){if(rl)return;let t=i(),n=(h,f,d,x,y=12,m=f)=>t.bar(h,f,[0,0,d],[0,0,x],y,m);t.put(new Ra(.193,.184,.623,1,.023),Ua,0,0,-.046),t.box(Ni,0,.088,-.059,.118,.043,.532),t.box(or,0,.111,-.084,.07,.009,.452),t.box(Ni,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(Ni,0,.011,.268,.139,.12,.045),t.box(or,0,.015,.292,.11,.087,.012),t.box(Ni,0,.013,.301,.073,.049,.008),t.box(il,0,.009,.306,.05,.013,.005),t.box(or,.1,0,-.026,.019,.104,.238),t.box(Ni,.112,.003,-.029,.01,.081,.19),t.box(il,.117,-.024,-.026,.006,.013,.139),t.box(Ua,-.125,.013,.005,.071,.138,.308);for(let h=0;h<6;h++){let f=h*.051-.123;t.bar(il,.018,[-.137,.093,f],[-.068,.093,f],6),t.box(Ni,-.117,.099,f,.023,.028,.027)}for(let h of[-1,1]){for(let f of[.187,-.252])t.bar(Sp,.014,[h*.099,.025,f],[h*.108,.025,f],6);t.box(or,h*.098,.063,-.052,.01,.013,.52),t.box(Ni,h*.084,-.064,-.099,.037,.051,.448)}n(or,.083,-.348,-.407),n(Ni,.078,-.408,-.869);for(let h=0;h<8;h++)n(h===0?or:Ua,.087,-.429-.054*h,-.46-.054*h,10);n(or,.087,-.866,-.93,10,.056),n(Ua,.044,-.928,-1.361),n(Sp,.049,-1.021,-1.059),n(Ni,.066,-1.34,-1.539),n(or,.07,-1.337,-1.374),n(il,.071,-1.38,-1.397),n(or,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let h=0;h<4;h++)t.box(Ni,0,0,-1.418-h*.033,.137,.045,.018);rl=t.finish(e),rl.castShadow=!0,rl.name="Riot pod";let r=i();r.bar(il,.024,[0,-.059,0],[0,.051,0],8),r.bar(wg,.026,[0,-.063,0],[0,-.055,0],8),r.bar(wg,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Mp=r.finish(new Et({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let h=0;h<10;h++){let f=2.4*h,d=.135+.21*(h%3)/2;s.bar(h%2?16740886:16757813,.085,[0,0,-.08],[d*Math.cos(f),d*Math.sin(f),-.31-.13*(h%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),Cg=s.finish(new Jt({vertexColors:!0,transparent:!0,blending:li,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),c=a.createRadialGradient(32,32,0,32,32,32);for(let[h,f]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])c.addColorStop(h,f);a.fillStyle=c,a.fillRect(0,0,64,64);let l=new _n(o);l.colorSpace=Ut,Tp=new Oc(new fa({map:l,blending:li,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),Rg=u.finish(new Jt({vertexColors:!0,transparent:!0,blending:li,depthWrite:!1,toneMapped:!1,side:_t}))}function Pg(i,e,t,n,r,s){iS(n,r);let o=jt(s),a=o==="rocket",c=o==="heavy",l=o!=="twin"?Mg(n,r,t,s,a):null,u=a?Tg(i,n,r,Tp):null,h=l?.muzzle||1.566;e.add(l?.base||nS(n,r,t));let f=(l?[1]:[-1,1]).map(R=>{let O=new Qt,B=l?.gun||rl.clone(),j=Cg.clone(),J=Tp.clone();return l?O.position.set(0,l.y,l.z):O.position.set(R*Eg,Ag[t],ef),O.rotation.order="YXZ",B.scale.x=R,O.add(B),e.add(O),B.add(j,J),j.position.z=-h,J.position.z=-h-.24,j.visible=J.visible=!1,{d:R,pivot:O,gun:B,spark:j,glow:J,age:5,gain:1}}),d=Array.from({length:14},()=>({life:0,p:new Yr,v:new Yr,spin:0})),x=new yn(Mp.geometry,Mp.material,d.length);x.name="Spent brass",x.frustumCulled=!1,x.instanceMatrix.setUsage(kt);let y=Rg.clone(),m=new Rt,p=new Yr(0,1,0);y.visible=x.visible=!1,i.add(x,y);let M=0,T=0,g=1,v=0,S=new en,E=new Yr,A=new Yr,b=new Yr,_=new Yr,I=new Yr,D=new Yr;function w(R,O,B){let j=R.round||0,J=j>M&&!R.out&&!R.reboot;if(j<M||R.reboot||R.out){g=1;for(let ie of d)ie.life=0;for(let ie of f)ie.age=1}M=j,g+=O,S.copy(i.quaternion).invert(),u&&(u.update(R,B,S),l.part.visible=!!R.ammo),J&&(g=0,a?b.set(R.ex,R.ey,-R.es):b.set(R.dx,1.91+R.dy,-R.beam).add(i.position),A.copy(b).sub(i.position).applyQuaternion(S).sub(e.position).applyQuaternion(m.quaternion.copy(e.quaternion).invert()));for(let ie of f){let{pivot:le,gun:se,d:ee,glow:Se,spark:he}=ie;if(ie.age+=O,J){let $=I.copy(A).sub(le.position),ae=Math.max(3,-$.z);le.rotation.y=Re(-Math.atan2($.x,ae),-.2,.2),le.rotation.x=Re(Math.atan2($.y,ae),-.107,.158)}else if(g>.19){let $=Math.exp(-O*10);le.rotation.y*=$,le.rotation.x*=$}if(J&&(l||ee===(j%2?1:-1))&&(ie.age=0,ie.gain=.73+Math.random()*.59,he.rotation.z=Math.random()*6.28,!a)){let $=d[T++%d.length];$.life=1,$.spin=14+Math.random()*26,$.p.set(c?.192:.15*ee,.023,c?-.121:-.032).applyQuaternion(le.quaternion).add(le.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),$.v.set(ee*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),$.v.x+=R.vx,$.v.z-=R.v*Math.cos(R.yaw),$.v.y+=R.vy,_.set(0,0,-h).applyQuaternion(le.quaternion).add(le.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),E.copy(b).sub(_),v=E.length(),E.normalize()}c&&(l.part.rotation.z+=O*[0,23,40,57][Xi(R)]*Math.exp(-ie.age*3.5)),se.position.z=(a?.16:c?.117:.081)*Math.exp(-ie.age*(a?9:26));let Z=Math.max(0,1-ie.age*(a?8:16))*ie.gain*(a?1.7:c?1.36:1);he.visible=Se.visible=Z>0,Z>0&&(he.scale.setScalar(Z),Se.scale.setScalar(1.32*Z))}let ge=Re(g/.078,0,1);if(y.visible=ge<1&&v>.3,y.visible){let ie=Math.min(v,.5+ge*v),le=Math.max(0,ie-Math.min(4.15,v*.32));y.position.copy(_).addScaledVector(E,(ie+le)*.5).sub(i.position).applyQuaternion(S),y.scale.set(1,ie-le,1),y.quaternion.setFromUnitVectors(p,D.copy(E).applyQuaternion(S))}x.count=0;for(let ie of d)if(ie.life>0){let le=J&&ie===d[(T-1)%d.length]?0:O;if(ie.life-=le,ie.p.addScaledVector(ie.v,le),ie.v.multiplyScalar(Math.exp(-.44*le)),ie.v.y-=9.81*le,ie.p.y<=ye(ie.p.x,-ie.p.z)){ie.life=0;continue}m.position.copy(ie.p).sub(i.position).applyQuaternion(S),m.rotation.set(ie.life*ie.spin,ie.life*17,ie.life*9),m.scale.setScalar((c?1.35:1)*Math.min(1,Math.max(0,5*ie.life))),m.updateMatrix(),x.setMatrixAt(x.count++,m.matrix)}x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0)}return{update:w,dispose(){x.dispose(),u?.dispose()}}}var{PI:tf,sin:sl,cos:Oa,sqrt:Dg,abs:rS,min:Lg,max:nf}=Math,ka=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Ba(i,e){let t=0;for(;t<ka.length-2&&ka[t+1][0]<i;)t++;let n=ka[t],r=ka[t+1],s=ka[t-1]||n,o=ka[t+2]||r,a=r[0]-n[0],c=nf(0,Lg(1,(i-n[0])/a)),l=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*c*c*(3-2*c)+a*c*(1-c)*(l*(1-c)-u*c)}function Ig(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let c=0;c<=i;c++){n.push(...t(c/i,a/e)),s.push(c/i,a/e);let l=a*(i+1)+c;a&&c&&r.push(l-i-2,l-1,l,l-i-2,l,l-i-1)}let o=new nt;return o.setAttribute("position",new Ke(n,3)),o.setAttribute("uv",new Ke(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function ui(i,e,t,n=0){let r=Ba(e,2),s=Ba(e,3),o=t>0?s*(1-.112*t)*Dg(nf(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?Ba(e,1)-r:.746),e]}function ol(i,e,t=0){let n=Oa(e*tf/2),r=Ba(i,2);return[Math.sign(e)*Ba(i,3)*(1-.112*n)*Dg(nf(0,1-n**5)),r+(Ba(i,1)-r)*n+t,i]}function Si(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function sn(i,e,t,n,r=6){let s=new _i(n.map(o=>new G(...o)));i.put(new bs(s,r,t,6,!1),e,0,0,0)}function $r(i,e,t,n,r,s,o,a,c=0){i.put(new bn(1,18,10).scale(s,o,a),e,t,n,r,c)}function Fa(i,e,t,n,r,s,o,a,c=0){let l=new wt(s,a,6,32).scale(1,o/s,1);i.put(l,e,t,n,r,c)}var Mn=12630706,Zr=14868958,ni=921619,Na=2303272,ar=4802631,sS=[13555164,1053466,10790828,14248740,1255760],oS=[47103,16721184,16763648,16759884,16773071],aS=["526","71","13","27","88"];function Ug(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let c=new Qt,l=e(),u=e(),h=e(),f=e(),d=e(),x=e(),y=sS[i],m=oS[i],p=i===1||i===4,M=i===1||i===3?1.37:1.327,T=(_,I,D,w,R)=>_.put(Ig(D,w,R),I,0,0,0);T(l,y,32,54,(_,I)=>ol(-1.84+3.37*I,2*_-1));function g(_,I,D){T(d,1582127,I,D,_);for(let w of[R=>_(R,0),R=>_(R,1),R=>_(0,R),R=>_(1,R)]){let R=Si(12,w);sn(h,ni,.016,R,12),sn(u,i===1?ar:Mn,.007,R.map(([O,B,j])=>[O*1.01,B+.011,j*1.007]),12)}}for(let _ of[-1,1]){let I=_>0;g((D,w)=>{let R=2*D-1,O=2*w-1,B=I?1.164+.191*O*(1-.23*R**6)-.077*R*R:-.578+.171*O*(1-.14*R**8)+.108*R*R;return ol(B,R*(I?.367:.418)*(1-.068*O**6),.014)},24,10)}for(let _=-16;_<=16;_++){let I=_/16;sn(h,ni,.009,Si(4,D=>ol(1.391-.063*I*I+.095*D,I*.37,.009)),4)}sn(u,Mn,.009,Si(14,_=>ol(-1.836+1.03*_,0,.007)),18),h.box(ni,0,.606,-.071,1.08,.347,2.95),h.box(Na,0,.993,.012,1.02,.477,2.87),u.box(ar,0,.419,-.12,.91,.053,2.86),T(l,y,20,6,(_,I)=>{let D=2*_-1;return[D*(.253+.112*I),.908-.068*I+.036*(1-D*D),-1.843+.048*D*D-.026*I]}),h.box(ni,0,.869,-1.691,.73,.154,.281),u.bar(Mn,.057,[0,.993,-1.828],[0,.996,-1.86],24),h.bar(ni,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(Zr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),T(l,y,18,5,(_,I)=>{let D=ol(1.53,2*_-1);return[D[0],D[1]*(1-I)+I*1.083,1.527]});let v=document.createElement("canvas");v.width=1024,v.height=512;let S=v.getContext("2d");S.fillStyle=p?"#f7ebd5":"#10151b",S.translate(519,256),S.transform(1,-.035,-.09,1,0,0),S.textAlign="center",S.textBaseline="middle",S.font="900 484px Title, sans-serif",S.fillText(aS[i],0,13,972);let E=new _n(v);E.colorSpace=Ut,E.anisotropy=8;let A=new Et({map:E,side:_t,alphaTest:.47,roughness:.41,metalness:.31});for(let _ of[-1,1]){if(T(l,y,40,10,(R,O)=>{let B=-1.84+3.37*R,j=Lg(1,nf(0,(rS(B)-.61)/.48)),J=ui(_,B,-O*(1-.74*j));return J[0]-=_*j*O*.116,J}),h.box(Na,_*.548,.773,-.126,.065,.504,2.456),sn(h,Na,.022,Si(10,R=>ui(_,-.587+1.15*R,-.97,.003)),11),sn(u,Mn,.009,Si(10,R=>ui(_,-.587+1.15*R,-.915,.003)),11),i===2||i===3||i===4)for(let R=0;R<4;R++){let O=.054*R;sn(h,ni,.021,Si(5,B=>ui(_,.409+O+(.338-O)*B,-.083-1.66*O,.024)),7),sn(u,ar,.008,Si(5,B=>ui(_,.409+O+(.338-O)*B,-.055-1.66*O,.025)),7)}g((R,O)=>{let B=.045*(2*O-1)**6,j=-.675+.882*R+(.319*O+B)*(1-R)-B*R;return ui(_,j,.064+.768*O-.025*(2*R-1)**8*(2*O-1),.013)},16,9),g((R,O)=>{let B=.067*(2*O-1)**6,j=.276+.698*R+(.048*O+B)*(1-R)-(.212*O*O+B)*R;return ui(_,j,.069+.734*O-.07*R*R*O,.013)},16,9);let I=(R,O,B,j,J,ge,ie)=>T(f,R,24,2,(le,se)=>ui(_,O+B*le,j+(J-j)*le+ge*(se-.5)*(.2+.8*le),ie));I(p?12501951:ni,-.61,1.42,-.895,-.122,.29,.006),I(m,-.62,1.465,-.94,-.31,.067,.009),I(p?ar:Na,-.448,1.221,-.944,-.458,.086,.006);let D=new ot(Ig(14,7,(R,O)=>ui(_,-.21-_*(R-.5)*.63,-.525+O*.453,.012)),A);D.receiveShadow=!0,c.add(D);for(let R of[-.66,.236])sn(h,1512730,.006,Si(9,O=>ui(_,R,-.964*O,.012)),9);sn(u,p?ar:Mn,.009,Si(22,R=>ui(_,-1.35+2.537*R,0,.005)),22),u.bar(Zr,.018,ui(_,.067,-.102,.034),ui(_,.19,-.102,.04)),u.bar(Mn,.014,ui(_,-.51,.122),[.945*_,1.464,-.527]),$r(u,y,.971*_,1.48,-.527,.078,.061,.043),$r(d,7506578,.971*_,1.48,-.494,.066,.051,.012),u.bar(Mn,.043,[_*.73,.512,-.757],[_*.73,.512,.757],12);for(let R of[-1,1]){let O=(B,j)=>{let J=(B-.5)*2.52,ge=.455+.523*j-.083*(2*B-1)**4;return[_*ge,.665+(.646-.082*j**4-.055*(1-j)**4)*Oa(J),R*(M+.628*sl(J))]};T(l,y,26,10,O),sn(u,p?ar:Mn,.012,Si(26,B=>O(B,1)),26),T(f,ni,21,5,(B,j)=>{let J=O(B,j);return J[1]-=.021,J}),sn(u,ar,.014,Si(18,B=>O(B,.993)).map(([B,j,J])=>[B,j-.017,J]),18),sn(h,ni,.023,Si(26,B=>O(B,.02)),26);for(let B of[0,1])sn(u,ar,.014,Si(10,j=>O(B,j)),10);u.bar(ar,.032,[_*.5,.785,R*M],[_*.62,R<0?1.073:1.178,R*(M+.119)])}let w=.737*_;$r(h,ni,w,1.015,-1.718,.14,.133,.158),$r(l,y,w,1.045,-1.802,.193,.193,.193),$r(u,Zr,w,1.05,-1.916,.181,.181,.094,.18),$r(d,1382174,w,1.057,-1.955,.153,.153,.071,.18),Fa(u,Mn,w,1.051,-1.98,.165,.165,.013,.18),Fa(x,16775393,w,1.064,-2.001,.122,.122,.012,.18),x.bar(16775919,.009,[w-.096,1.07,-2.028],[w+.096,1.07,-2.028]),$r(h,ni,w,1.017,1.722,.129,.126,.154,-.45),$r(l,y,w,1.037,1.806,.141,.182,.149,-.45),$r(h,3671045,w,1.059,1.948,.103,.166,.046,-.45),Fa(x,16717576,w,1.077,1.987,.072,.117,.012,-.45),Fa(x,16740676,w,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let _=-2;_<=2;_++)h.bar(ni,.045,[_*.152,.727,-1.942],[_*.152,.762,-2.001],14),u.bar(Mn,.012,[_*.152,.586,-1.837],[_*.152,.586,-1.886],6);sn(u,Mn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let _ of[-1,1])sn(u,Mn,.034,[[_*.413,.472,-1.314],[_*.448,.497,-1.759],[_*.474,.813,-2.01],[_*.46,1.005,-2.01]],13);h.box(Na,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let _=-5;_<=5;_++)u.box(Mn,_*.047,.632,1.751,.012,.305,.042);let b=(_,I,D,w,R,O=24)=>_.bar(I,D,[0,.99,w],[0,.99,w+R],O);b(u,ar,.284,1.47,.236),b(h,ni,.257,1.694,.018),Fa(u,Zr,0,.99,1.71,.27,.27,.014);for(let _=0;_<13;_++){let I=2*tf*_/13;u.box(_%3?10392969:Mn,.157*Oa(I),.99+.157*sl(I),1.725,.19,.018,.055,.61,0,I+.165)}b(u,8749176,.094,1.705,.077),b(h,Na,.068,1.776,.011),b(u,Zr,.041,1.78,.03,8);for(let _ of[-1,1]){let I=_*.389;for(let D=0;D<4;D++){let w=tf*(D+.5)/4;u.bar(Zr,.013,[_*.269*sl(w),.99+.269*Oa(w),1.707],[_*.269*sl(w),.99+.269*Oa(w),1.734],6)}for(let D=0;D<2;D++){let w=I+_*.038*D;sn(h,1315348,.013,[[w,.698,1.731],[_*.501,.812,1.668],[_*.509,1.036,1.535],[_*.291,1.091+.025*D,1.511]],10)}for(let D=0;D<5;D++)u.box(9997182,.077*_,.427+D*.037,1.748,.138,.012,.088);u.box(5854548,I,.731,1.595,.226,.245,.22);for(let D=0;D<6;D++)u.box(Mn,I,.624+D*.041,1.606,.262,.013,.236);h.bar(ni,.104,[I,1.034,1.564],[I,1.211,1.564],16);for(let D=0;D<16;D++){let w=D*tf/8,R=I+.102*sl(w),O=1.564+.102*Oa(w);u.bar(7893092,.008,[R,1.039,O],[R,1.215,O],5)}for(let D of[1.038,1.215])u.bar(Zr,.115,[I,D,1.564],[I,D+.021,1.564],18);for(let D=0;D<2;D++){let w=_*(.427-.114*D);sn(u,D?10583896:9926753,.04,[[w,.661,1.523],[w,.48,1.715],[w*.39,.453+.083*D,1.85],[w*.37,.645+.081*D,1.861],[I,.79,1.702],[I,.917,1.65]],22)}u.bar(7563614,.098,[I,.938,1.532],[_*.377,.937,1.877],20),Fa(u,Zr,_*.377,.937,1.877,.092,.092,.012),h.bar(ni,.084,[_*.377,.937,1.86],[_*.377,.937,1.881],20),sn(u,Mn,.034,[[_*.565,.795,1.345],[_*.531,.684,1.7],[_*.391,.463,1.941],[_*.27,.441,1.958],[0,.441,1.954]],13),u.bar(Mn,.035,[_*.48,.503,1.341],[_*.34,.442,1.944]),sn(u,Zr,.028,[[_*.475,.588,1.822],[_*.362,.767,1.913],[_*.281,.79,1.925],[0,.79,1.932]],12),u.bar(ar,.023,[_*.32,.791,1.925],[_*.359,.44,1.944]);for(let D=0;D<3;D++)u.bar(Mn,.013,[_*.44,.505+D*.11,1.681],[_*.44,.515+D*.11,1.71],6)}for(let[_,I]of[[l,i===0?s:r],[u,t],[h,n],[f,r],[d,a],[x,o]]){let D=_.finish(I);D.castShadow=_!==x&&_!==f,c.add(D)}return c}function kg(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:c}){let l=new Qt,u=e(),h=e(),f=e(),d=e(),x=e(),y=[12290396,3487805,15066335,12529691,15789798][i],m=[15255444,7567745,14276816,15556155,13750474][i],p=4472891,M=9733752,T=1053207,g=461068,v=1976886,S=i===1||i===3?1.37:1.327,{cos:E,sin:A,PI:b,abs:_}=Math,I=(he,Z,$)=>he+(Z-he)*$,D=(he,Z,$)=>he.map((ae,te)=>I(ae,Z[te],$));function w(he,Z,$,ae,te=7){for(let ce=1;ce<ae.length;ce++)he.bar(Z,$,ae[ce-1],ae[ce],te)}function R(he,Z,$,ae=!1){let te=$[0].length,ce=[];for(let me=1;me<$.length;me++)for(let z=1;z<te;z++){let ke=me*te+z,ne=ke-te;ce.push(ne-1,ke-1,ke,ne-1,ke,ne)}let Pe=new nt;Pe.setAttribute("position",new Ke($.flat(2),3)),Pe.setIndex(ae?ce.reverse():ce),Pe.computeVertexNormals(),he.put(Pe,Z,0,0,0)}function O(he,Z,...$){let ae=new nt,te=[];for(let ce=2;ce<$.length;ce++)te.push(...$[0],...$[ce-1],...$[ce]);ae.setAttribute("position",new Ke(te,3)),ae.computeVertexNormals(),he.put(ae,Z,0,0,0)}function B(he,Z,$,ae,te=!1){let ce=$[0].map((me,z)=>new _i($.map(ke=>new G(...ke[z])),!1,"catmullrom",.37)),Pe=Array.from({length:ae+1},(me,z)=>ce.map(ke=>ke.getPoint(z/ae).toArray()));return R(he,Z,Pe,te),Pe}function j(he,Z,$,ae,te,ce=14){he.bar(Z,te,$,ae,ce)}function J(he,Z,$,ae,te,ce,Pe=8){j(he,Z,[$,ae,te],[$,ae,te+Math.sign(te)*.009],ce,Pe)}f.box(T,0,.696,.048,1.31,.418,3.38),f.box(2500394,0,.47,.015,1.19,.079,3.16),f.box(g,0,.975,.08,1.45,.31,1.88);let ge=he=>1.984-.119*he*he,ie=he=>he<.22?.931:he<.43?.931-(he-.22)*.46:.835+(he-.43)*.24,le=he=>1.218+.047*Math.exp(-110*(he-.71)**2)-.126*Math.max(0,he-.8)*3.8,se=e();for(let he=-15;he<=15;he++){let Z=he*.059;for(let $=0;$<7;$++){let ae=.825+.051*$,te=Z+.0295*($%2);if(_(te)>.949||ae<ie(_(te))+.023||ae>le(_(te))-.018)continue;let ce=Array.from({length:7},(Pe,me)=>{let z=(me+.5)*b/3,ke=te+.033*E(z);return[ke,ae+.032*A(z),ge(ke)-.008]});w(se,5460307,.0029,ce.slice(0,4),4)}}let ee=.133;for(let he of[-1,1]){let Pe=function(k,X,q,ue,fe,Q){return B(k,X,ce.slice(q,ue+1).map(Me=>Me.slice(fe,Q+1)),(ue-q)*5,he<0)},Z=(k,X,q)=>[he*k,X,q],$=(k,X,...q)=>O(k,X,...q.map(([ue,fe,Q])=>Z(ue,fe,Q))),ae=(k,X,q,ue)=>B(k,X,q.map(fe=>fe.map(Q=>Z(...Q))),ue,he<0),te=(k,X,q,...ue)=>w(k,X,q,ue.map(fe=>Z(...fe))),ce=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([k,X,q,ue,fe,Q],Me)=>{let Y=Me===0?.18:Me===14?-.06:0,Ie=Z(0,X,k),ve=Z(q,ue,k+Y*.48),Ce=Z(fe,Q,k+Y),Ae=D(Ie,ve,.61);Ae[1]+=.008;let Te=D(ve,Ce,.43);return Te[1]+=Me>4&&Me<12?.038:.008,[Ie,Ae,ve,Te,Ce]});Pe(u,y,0,4,0,2),Pe(u,y,0,4,2,4);let me=Pe(x,v,4,7,0,4);Pe(u,y,7,10,0,2);let z=Pe(x,v,7,10,2,4);Pe(u,y,10,14,0,4),w(h,p,.011,[...me,...z.slice(1)].map(k=>k.at(-1))),w(h,T,.018,ce[7].slice(2)),w(h,T,.025,ce.slice(7,11).map(k=>k[2])),w(h,m,.009,ce.slice(7,11).map(k=>k[2].map((X,q)=>q===1?X+.019:X)));for(let k=0;k<3;k++){let X=1.087+k*.026,q=-1.47+k*.111;te(f,T,.014,[.111,X,q],[.288,X+.005,q])}$(x,g,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let k=0;k<8;k++){let X=.823+k*.101,q=1.506-(X-.823)*.259;te(h,p,.014,[.126,q,X],[.343+k*.019,q-.01,X+.02])}let ke=ae(u,y,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-S],[.914,1.299,-S],[1.116,1.244,-S]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,S],[.957,1.354,S],[1.128,1.255,S]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);R(u,y,ke.map(([k])=>{let X=k[2],q=ce.findIndex(Me=>Me[4][2]>=X),ue=q<0?ce.length-1:Math.max(1,q),fe=ce[ue-1][4],Q=ce[ue][4];return[D(fe,Q,(X-fe[2])/(Q[2]-fe[2])),k]}),he>0);let ne=ke.map(k=>k[2]);w(h,m,.009,ne),R(u,2499361,ne.map(([k,X,q])=>[[k,X,q],[k-he*.032,X-.028,q],[k-he*.106,X-.036,q]]),he<0);for(let k of[-1,1]){f.box(T,he*.53,.748,k*S,.16,.363,.771),te(h,p,.021,[.584,.87,k*S-.33],[.59,1.065,k*S],[.582,.87,k*S+.33]),te(h,9010019,.021,[.597,.999,k*S],[.595,1.196,k*S]);for(let X=0;X<3;X++)te(h,i===2?M:14127647,.013,[.527,1.036+X*.043,k*S],[.604,1.042+X*.043,k*S+.059],[.665,1.05+X*.043,k*S])}let _e=[.953,1.078,-.643],xe=[.964,1.144,.02],we=[.996,1.191,.677],Ee=[.885,.626,-.713],be=[.929,.689,.526],Xe=[.891,.572,.726],it=[.938,1.068,.24],V=[.922,.728,-.21];$(u,y,_e,xe,it,V,Ee),$(u,y,xe,we,it),$(u,y,we,Xe,be),$(u,2434086,Ee,V,be,Xe),$(u,y,_e,Ee,[.698,.615,-.729],[.679,1.101,-.714]),$(u,y,we,[.664,1.157,.745],[.644,.596,.698],Xe);let L=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],C=[it,we,be,V];for(let k=0;k<4;k++)$(u,k===3?3749945:2368553,C[k],C[(k+1)%4],L[(k+1)%4],L[k]);$(x,g,...L);for(let k=0;k<4;k++)te(h,p,.009,[.777,.819+k*.048,.23+k*.023],[.775,.819+k*.048,.495+k*.021]);$(u,T,Ee,Xe,[.923,.45,.68],[.921,.458,-.692]),$(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),te(h,p,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),h.box(M,he*.876,.494,0,.114,.091,1.346);for(let k=0;k<8;k++)h.bar(p,.014,Z(.932,.498,-.611+k*.17),Z(.946,.498,-.611+k*.17),6);te(h,p,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let U=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let k=0;k<2;k++){let X=k?i+1:0;for(let q of["012345","12","01643","01623","5612","05623"][X]){let[ue,fe,Q,Me]=U[q],Y=(Ie,ve)=>[.941+ve*.026,.833+.179*ve,-.425-he*((k-.5)*.121+(Ie-.5)*.078+.026*ve)];te(f,i===1?16770232:g,.018,Y(ue,fe),Y(Q,Me))}}let P=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let k=0;k<3;k++){let X=P[k],q=P[k+1];$(u,k===0?y:2368293,X,q,[q[0],.668,q[2]+.063],[X[0],.668,X[2]+.063]),te(h,m,.008,X,q)}let F=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];$(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),te(f,T,.024,...F);for(let k=0;k<3;k++){let X=D(F[0],F[1],k/3+.025),q=D(F[0],F[1],(k+1)/3-.006);te(d,16774623,.013,[X[0],X[1],X[2]-.032],[q[0],q[1],q[2]-.032])}te(d,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),$(u,T,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),$(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),te(h,M,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let k=0;k<4;k++)te(h,p,.012,[k*.081,.553,-1.953],[k*.081,.692,-2.046]);$(u,M,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),$(u,T,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let H=[];for(let k=0;k<=24;k++){let X=k*.04,q=ge(X);H.push([Z(X,le(X),q-.021),Z(X,ie(X),q-.021)])}R(x,g,H,he<0),w(h,p,.022,H.map(k=>k[1])),w(h,m,.009,H.map(k=>k[0]));let W=Array.from({length:17},(k,X)=>Z(.052*X,1.154+.003*A(X*.18),ge(.052*X)+.016));w(f,4196359,.029,W),w(d,16718603,.014,W.map(([k,X,q])=>[k,X,q+.022])),w(d,16738387,.005,W.map(([k,X,q])=>[k,X,q+.033]));let K=Z(.851,1.063,1.942);j(h,T,Z(.851,1.063,1.84),K,.105,28),d.put(new wt(.073,.009,7,32),16717830,K[0],K[1],K[2]+.006),h.put(new wt(.095,.009,7,32),p,...K),J(f,g,K[0],K[1],K[2],.063,28),$(u,T,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),$(u,p,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),$(u,T,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),j(h,p,Z(ee,.805,1.813),Z(ee,.805,2.088),.104,28),j(f,g,Z(ee,.805,2.088),Z(ee,.805,2.102),.091,28),h.put(new wt(.097,.008,7,32),M,he*ee,.805,2.1),$(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),te(h,M,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),$(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let k of[.286,.476,.612]){let X=1.981-k*.081;$(u,p,[k,.682,X],[k,.417,X-.12],[k,.408,1.486],[k,.612,1.65]),te(h,M,.011,[k,.674,X],[k,.412,X-.127])}for(let k=0;k<3;k++)J(h,T,he*(.079+k*.207),.687,1.999-.013*k,.012);$(u,M,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),J(h,p,he*.205,.594,1.98,.019)}let Se=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let he of[-1,1])B(u,y,Se.map(([Z,$,ae,te])=>[[0,te,Z],[he*(ae-.028),te-.005,Z],[he*ae,te-.024,Z],[he*(ae+.022),$,Z]]),12,he<0),O(x,g,[0,1.581,0],[0,1.655,0],[he*.14,1.65,0],[he*.17,1.629,0],[he*.188,1.581,0]);for(let he=-4;he<=4;he++)h.box(p,he*.029,1.61,-.003,.006,.037,.018);for(let[he,Z]of[[u,i===2?s:r],[h,t],[f,o],[se,n],[x,c],[d,a]]){let $=he.finish(Z);$.castShadow=Z!==a&&he!==se,l.add($)}return l}var wp=i=>[1.223,1.37,1.327,1.2295,1.327][i];function Fg(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:c}){let l=new Qt,u=i===1||i===4,h=i===0,f=i===2,d=e(),x=e(),y=e(),m=e(),p=e(),M=e(),T=[5464426,1063218,16119803,13963809,14937846][i],g=[13168636,8974380,411851,15856107,35583][i],v=u?15398126:1384497,S=1250841,E=4277066,A=395531,b=12105130,_=1253930,I=wp(i),{sin:D,cos:w,PI:R}=Math,O=(se,ee,Se)=>se.map((he,Z)=>he+(ee[Z]-he)*Se);function B(se,ee,Se,...he){for(let Z=1;Z<he.length;Z++)se.bar(ee,Se,he[Z-1],he[Z],7)}function j(se,ee,Se,he=!1){let Z=[],$=Se[0].length;for(let te=1;te<Se.length;te++)for(let ce=1;ce<$;ce++){let Pe=te*$+ce;Z.push(Pe-$-1,Pe-1,Pe,Pe-$-1,Pe,Pe-$)}let ae=new nt;ae.setAttribute("position",new Ke(Se.flat(2),3)),ae.setIndex(he?Z.reverse():Z),ae.computeVertexNormals(),se.put(ae,ee,0,0,0)}function J(se,ee,Se,he=!1,Z=4){let $=Se[0].map((ce,Pe)=>new _i(Se.map(me=>new G(...me[Pe])),!1,"catmullrom",.42)),ae=Z*(Se.length-1),te=Array.from({length:ae+1},(ce,Pe)=>$.map(me=>me.getPoint(Pe/ae).toArray()));return j(se,ee,te,he),te}let ge=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];m.box(S,0,.762,0,1.27,.534,3.71),m.box(3093558,0,.479,0,1.2,.072,3.25),m.box(A,0,.937,.01,1.349,.344,1.676);let ie=ge[0][0],le=ge[11][0];m.box(S,0,.851,ie+.123,1.507,.45,.293),m.box(S,0,.91,le-.117,1.484,.572,.254),m.box(E,0,.582,ie+.18,1.126,.088,.544,.18);for(let se of[-1,1]){let ee=(U,P,F)=>[U*se,P,F],Se=(U,P,F,...H)=>B(U,P,F,...H.map(W=>ee(...W))),he=(U,P,F,H,W,K)=>j(U,P,[[ee(...F),ee(...H)],[ee(...K),ee(...W)]],se<0),Z=ge.map(([U,P,F,H,W,K],k)=>{let X=k===0?.031:k===11?-.043:0;return[ee(0,P,U),ee(F*.59,P*.72+H*.28+.006,U),ee(F,H,U+X*.46),ee(F*.43+W*.57,H*.51+K*.49+.015,U+X*.76),ee(W,K,U+X)]}),$=(U,P,F,H,W=0,K=4)=>J(U,P,Z.slice(F,H+1).map(k=>k.slice(W,K+1)),se<0),ae=$(d,T,0,3),te=$(y,_,3,5),ce=$(d,u?S:T,5,8,0,2),Pe=$(y,659737,5,8,2,4),me=$(y,_,8,10,0,2);$(d,u?S:T,8,10,2,4),$(d,T,10,11),B(m,S,.013,...Z[3]),B(m,S,.016,...Z[5].slice(0,3)),B(m,S,.012,...Z[8].slice(0,3)),B(m,S,.012,...me.map(U=>U[2])),B(m,S,.02,...te.map(U=>U[2])),B(m,S,.02,...ce.map(U=>U[2])),B(m,S,.021,...Pe[Pe.length-1]),B(m,S,.016,...Pe[8]),B(m,S,.016,...Pe.map(U=>U[2])),B(m,E,.007,...ae.map(U=>U[2]));let z=(U,P,F)=>j(d,T,[U,U.map(([H,W,K])=>[H,F,P])]);if(z(Z[0],ie-.013,1.016),z(Z[11],le+.012,u?1.12:1.057),u){let U=[...te,...ce.slice(1),...me.slice(1)].map(P=>P[2]);B(m,E,.025,...U),B(M,g,.008,...U.map(([P,F,H])=>[P+se*.012,F+.02,H])),Se(m,E,.028,[.655,1.466,-.399],[.919,1.512,-.48]),m.box(S,se*.933,1.517,-.482,.117,.062,.101)}else Se(m,S,.025,[.727,1.268,-.126],[.883,1.339,-.182]),d.put(new bn(1,12,7).scale(.1,.056,.057),f?S:T,se*.905,1.349,-.19),x.box(b,se*.91,1.35,-.143,.136,.066,.012,0,-se*.16);let ke=u?.931:.847,ne=u?1.32:1.17,xe=Z.map(U=>U[4]).map(([U,P,F])=>{let H=Math.abs(F)<.793?ke:.635;return[[U,P,F],ee(H,P-.06,F),ee(H,.675,F),ee(H-.054,.548,F)]});J(d,T,xe,se<0,3);for(let U of[-1,1]){let P=[],F=[],H=[],W=u?1.62:1.45;for(let K=0;K<=26;K++){let k=W*(2*K/26-1),X=I*U+(.647+Math.max(0,1.327-I)*Math.max(0,U*D(k)))*D(k),q=.62+.657*w(k),ue=1.116+.046*w(k),fe=.642+.179*w(k),Q=.702+(u?.706:.604)*w(k);P.push([ee(fe-.043,Q-.046,X),ee(fe+.015,Q,X),ee(.946,q+.055,X),ee(ue-.027,q+.007,X),ee(ue,q-.024,X)]),F.push([ee(ue,q-.023,X),ee(ue-.007,q-.06,X),ee(ue-.066,q-.065,X),ee(.694,q-.088,X)]),H.push(ee(ue,q-.024,X))}if(j(d,f?U<0?T:g:u?T:2106408,P,se<0),f&&U<0){let K=P.slice(1,12).map((k,X)=>{let q=O(k[3],k[4],.11),ue=O(k[2],k[3],.43+X*.048);return[q,ue].map(([fe,Q,Me])=>[fe+.005*se,Q+.006,Me-.005])});j(M,g,K,se<0)}j(d,A,F,se<0),B(m,S,.011,...H);for(let K=3;K<25;K+=5){let[k,X,q]=H[K];x.bar(b,.009,[k-.01*se,X,q],[k+.005*se,X,q],6)}}let we=(U,P,F=0)=>[ke+F+.025*(P-.646),P,U];he(d,T,we(-.764,.645),we(.763,.645),we(.763,ne),we(-.764,ne));let Ee=(U,P,F,H,W,K)=>{he(M,U,we(P,F,.006),we(P+K,F,.006),we(H+K,W,.006),we(H,W,.006))};if(u){for(let U=0;U<3;U++){let P=-.353+.088*U;Ee(U===2?v:g,P,.686,P+.192,1.244,.057),Ee(U===0?v:g,P+.539,.774,P+.67,1.112,.054)}he(M,g,we(-.255,.757,.009),we(.217,.907,.009),we(.245,1.007,.009),we(-.214,.866,.009)),he(M,v,we(.218,1.013,.009),we(.742,1.187,.009),we(.742,1.234,.009),we(.216,1.068,.009)),Se(m,A,.013,we(-.524,1.304,.015),we(-.476,.671,.015),we(.614,.671,.015),we(.567,1.323,.015))}else if(f){he(M,g,we(-.71,.658,.01),we(.72,.658,.01),we(.72,.974,.01),we(-.71,.775,.01)),Ee(g,.301,.793,.609,1.169,.149),Ee(6471423,.236,.819,.526,1.169,.022),Se(m,A,.007,we(.59,1.17,.013),we(.58,.676,.013),we(-.517,.676,.013),we(-.52,1.163,.013));for(let U=0;U<2;U++){let P=(H,W)=>we(-.23-se*(H+(U-.5)*.169+.024*W),1.003+W*.106,.018),F=(H,W)=>[[-H,-W*.67],[-H,W*.67],[-H*.53,W],[H*.53,W],[H,W*.67],[H,-W*.67],[H*.53,-W],[-H*.53,-W],[-H,-W*.67]].map(([K,k])=>P(K,U?.395+.606*k:k));j(M,A,[F(.071,1),F(.04,U?.55:.734)].map(H=>H.map(W=>ee(...W)))),U&&he(M,A,P(.035,.171),P(.071,.171),P(.017,-1),P(-.022,-1))}m.box(A,se*.486,1.715,.176,.044,.121,.16),he(M,g,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),he(M,g,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Ee(g,-.394,.659,-.067,1.172,.198),Ee(v,-.172,.659,.155,1.172,.039);for(let U=0;U<4;U++)Ee(A,-.702+U*.056,.73,-.643+U*.056,1.071,.036);Se(m,A,.01,we(.616,1.2,.014),we(.615,.67,.014),we(-.504,.67,.014))}m.box(S,se*(ke+.018),ne-.063,.47,.026,.034,.153),Se(m,S,.049,[ke,.58,-.708],[ke,.58,.707]),Se(x,b,.014,[ke+.04,.574,-.695],[ke+.04,.574,.695]);let be=ie-.047,Xe=u?1.102:1.056,it=u?.626:.884,V=u?.178:.135,C=(u?[[.042,Xe-.055],[.124,Xe],[.323,Xe-.013],[.388,Xe-.096],[.319,it+.054],[.226,it],[.078,it+.036]]:[[.028,Xe-.023],[.088,Xe],[.281,Xe-.014],[.294,Xe-.06],[.266,it+.016],[.106,it],[.031,it+.037]]).map(([U,P])=>ee(U,P,be));C.push(C[0]),j(d,A,[C,C.map(()=>ee(V,(Xe+it)/2,be-.002))]),B(f?M:x,f?g:u?E:b,u||f?.02:.011,...C);for(let U=0;U<7;U++){let P=.07+U*(u?.041:.032);Se(m,u?S:E,.007,[P,it+.036,be-.006],[P,Xe-.025,be-.006])}if(u){Se(p,12124159,.016,[.433,1.092,be],[.78,1.122,ie-.017],[.88,1.165,-1.886]),Se(p,g,.008,[.462,1.063,be],[.781,1.09,ie-.017]),Se(m,S,.027,[.39,.668,be],[.725,.737,be],[.864,1.044,-1.928]);for(let U=0;U<3;U++)Se(m,E,.013,[.473,.766+U*.052,be],[.689,.824+U*.052,be])}else if(f){he(M,A,[.313,.917,be-.012],[.715,.924,be+.006],[.796,1.084,be+.052],[.34,1.047,be-.01]),m.box(A,se*.529,.985,be,.378,.118,.036);for(let F of[.428,.588])x.bar(E,.043,ee(F,.997,be-.022),ee(F,.997,be-.027),20),m.bar(_,.032,ee(F,.997,be-.028),ee(F,.997,be-.031),16),p.bar(16773066,.012,ee(F,.997,be-.032),ee(F,.997,be-.033),12);for(let F of[.354,.515])Se(p,16755466,.014,[F,1.005,be-.036],[F+.04,.956,be-.036],[F+.112,.961,be-.036],[F+.166,1.024,be-.036]);Se(p,16759066,.009,[.34,1.017,be-.036],[.569,1.027,be-.036],[.732,1.041,be-.036]);let U=[[0,be-.056,.83,.584],[.46,be-.053,.849,.584],[.74,be-.029,.884,.598],[.87,be+.008,.922,.605],[1.013,be+.061,.979,.639],[1.12,be+.134,1.015,.703]],P=U.map(([F,H,W,K])=>[ee(F,W+.023,H+.084),ee(F,W,H),ee(F,W-.057,H-.016),ee(F,W-.079,H+.014)]);J(d,T,P,se<0),J(d,T,U.slice(3).map(([F,H,W,K])=>[ee(F,W-.05,H-.006),ee(F,K+.041,H-.008),ee(F,K,H-.025)]),se<0),J(m,A,U.map(([F,H,W,K])=>[ee(F,K+.035,H+.074),ee(F,K+.031,H-.056),ee(F,K,H-.055),ee(F,K,H+.13)]),se<0),he(M,A,[.514,.6,be-.021],[.873,.628,be+.001],[.867,.865,be+.015],[.548,.796,be-.02]);for(let F=0;F<8;F++)m.box(S,se*(.589+.027*F),.713,be-.022,.01,.15,.012);Se(M,g,.017,[0,1.085,ie-.012],[.29,1.084,ie-.012],[.714,1.102,ie+.028],[.88,1.149,ie+.147]);for(let F of[.278,.578])x.bar(b,.017,ee(F,1.161,-1.811),ee(F,1.177,-1.811),14);d.box(T,se*.516,.701,ie-.057,.058,.23,.099,0,0,se*.126),d.box(T,se*.851,.718,ie-.057,.065,.246,.108,0,-se*.22,-se*.09),m.box(A,se*.245,.712,ie-.051,.489,.166,.02);for(let F=0;F<4;F++)m.box(E,se*.249,.65+.033*F,ie-.067,.391,.01,.014);Se(M,g,.024,[.713,.868,be-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{J(d,T,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([U,P])=>{let F=ie+.317-P;return[ee(U,.903,F+.031),ee(U,.88,F),ee(U,.853,F+.01),ee(U,.848,F+.067)]}),se<0),m.box(A,se*.525,.985,ie-.036,.395,.157,.073);for(let U of[.444,.596])m.bar(E,.067,ee(U,.989,be),ee(U,.989,be-.034),18),p.put(new wt(.048,.008,5,22),16773070,se*U,.989,be-.037),p.bar(16774374,.022,ee(U,.989,be-.034),ee(U,.989,be-.039),12);p.box(16756524,se*.697,.984,be-.027,.025,.082,.014),Se(m,S,.024,[.133,.675,be],[.733,.7,be]);for(let U=0;U<3;U++)Se(m,E,.008,[.13,.75+U*.036,be],[.666,.75+U*.036,be])}if(f||Se(x,b,.023,[.498,.533,ie+.386],[.599,.634,ie-.044],[.764,.684,ie-.038]),u){m.box(A,se*.558,.704,2.006,.228,.109,.065);for(let U of[.684,.715])Se(x,b,.006,[.47,U,2.041],[.646,U,2.041]);p.box(11726591,se*.558,.739,2.041,.17,.008,.007)}else if(f)for(let U of[.487,.629])m.bar(A,.069,ee(U,.714,1.858),ee(U,.714,2.016),24),x.bar(b,.065,ee(U,.714,2.015),ee(U,.714,2.035),24),m.bar(A,.052,ee(U,.714,2.035),ee(U,.714,2.041),24);else Se(m,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),Se(x,b,.088,[.558,.714,1.931],[.558,.714,2.035]),Se(m,A,.07,[.558,.714,2.03],[.558,.714,2.041]);m.put(new wt(.052,.014,6,14),16007439,se*.331,.55,1.974);for(let U of[.074,.224,.369])m.box(S,U*se,.528,1.819,.027,.133,.342,-.15);if(u){let U=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];Se(m,S,.066,...U),Se(p,16720392,.019,...U.map(([P,F,H])=>[P,F,H+.065])),Se(p,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let P=0;P<5;P++)Se(m,E,.015,[.084,.792+P*.063,2.014],[.603,.815+P*.063,2.014]);Se(x,g,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),Se(m,S,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(f)m.box(A,se*.566,1.081,1.93,.468,.159,.037),he(M,A,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),Se(p,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),Se(p,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),Se(p,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),Se(d,T,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),Se(p,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),m.box(S,se*.422,1.707,.107,.052,.112,.094);else if(m.bar(A,.121,ee(.63,1.075,1.83),ee(.63,1.075,1.934),24),p.put(new wt(.088,.019,6,24),16718089,se*.63,1.075,1.943),p.box(16760183,se*.63,1.074,1.947,.104,.017,.013),!h){for(let P=0;P<4;P++)m.box(E,se*.214,.809+.046*P,1.924,.419,.012,.021);Se(d,T,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(Se(m,E,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),m.box(S,se*.913,1.554,1.881,.032,.145,.21,-.095),Se(m,E,.031,[.73,.602,1.652],[.71,.658,h?2.286:1.995],[0,.658,h?2.286:1.995]),h){Se(m,E,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),Se(m,E,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let P of[.189,.784])Se(m,E,.031,[.467,1.659,P],[.467,1.795,P]);for(let P of[1.79,1.931])Se(m,S,.02,[.642,P,.061],[.642,P,.944]);for(let P of[.061,.33,.65,.944])Se(m,S,.017,[.642,1.794,P],[.642,1.932,P]);m.box(6119492,.295*se,1.977,.521,.542,.342,.664),m.box(3159597,.295*se,2.086,.521,.558,.035,.688);for(let P of[.103,.263,.423])m.box(S,P*se,1.972,.521,.04,.367,.682);for(let P of[.241,.74])m.box(S,.298*se,1.974,P,.555,.37,.038);for(let P of[.324,.63])m.box(b,.581*se,2.078,P,.017,.074,.051)}}}if(f){m.box(A,0,1.79,.108,1.198,.114,.139);for(let se=-6;se<=6;se++)x.bar(b,.042,[se*.086,1.79,.03],[se*.086,1.79,.041],10),p.bar(14809087,.033,[se*.086,1.79,.021],[se*.086,1.79,.031],10);m.box(S,0,1.256,-.86,.667,.095,.611,.127),m.box(A,0,1.308,-1.168,.59,.065,.022),d.box(g,0,1.007,1.908,.683,.267,.058),m.box(A,0,.995,1.956,.598,.164,.034);for(let se=-1;se<=1;se++)x.box(E,0,.995+se*.041,1.978,.559,.009,.009)}if(u||(m.box(S,0,1.564,1.886,1.821,.045,.202,-.1),d.box(f?g:T,0,1.568,1.98,1.808,.042,.027),p.box(16718856,0,1.539,1.981,.515,.016,.013)),h){let se=c(3355444,!1,1,0);se.rotation.y=-R/2,se.position.set(0,1.004,2.028),l.add(se);for(let ee of[1.79,1.931])for(let Se of[.061,.944])m.bar(S,.019,[-.649,ee,Se],[.649,ee,Se]);m.box(S,0,1.853,.027,1.236,.098,.059);for(let ee=-10;ee<=10;ee++)p.box(16772286,ee*.054,1.858,-.004,.041,.053,.014)}for(let[se,ee]of[[m,n],[d,r],[x,t],[y,a],[p,o],[M,r]]){let Se=se.finish(ee);Se.castShadow=ee!==o,Se.receiveShadow=ee!==o,f&&(Se.scale.y=.927),l.add(Se)}return l}var{sin:po,cos:rf,PI:Ng,min:s5,max:br}=Math,sf=G,cS=new sf(0,1,0);function lS(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(cS,n.normalize())}var Og=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function Bg(i,e,t){let n=new sf,r=new sf,s=new sf,o=0,a=0,c=0,l=0,u=0,h=0,f,d=0,x=0,y=0;return(m,p)=>{if(!p&&f!==void 0)return;let M=Og[m.suspension]||Og[0],T=f===void 0||m.s<f-4||m.s>f+22;T&&(o=a=c=l=u=h=y=0,d=m.v,x=m.vy);let g=Re(p,0,.075),v=po(m.yaw),S=rf(m.yaw),E=po(m.pitch),A=rf(m.pitch),b=po(m.roll),_=rf(m.roll),I=Re((m.v-d)/Math.max(.001,g),-29,23),D=Re((m.vy-x)/br(.001,g),-10,24);d=m.v,x=m.vy,f=m.s;let w=_*S-b*E*v,R=-b*E*S-_*v,O=b*A,B=-b*S-_*E*v,j=-_*E*S+b*v,J=_*A,ge=0,ie=0,le=0;for(let me of e){let z=me.d*.931,ke=me.z;me.baseX=m.x-ke*A*v,me.baseS=m.s-ke*A*S;let ne=me.baseX+z*w+t*B,_e=me.baseS+z*R+t*j,xe=(ye(ne+.22,_e)-ye(ne-.22,_e))/.44,we=(ye(ne,_e+.22)-ye(ne,_e-.22))/.44;me.radiusY=t/Math.sqrt(1+xe*xe+we*we),me.baseX+=xe*me.radiusY,me.baseS+=we*me.radiusY;let Ee=ye(ne+xe*me.radiusY,_e+we*me.radiusY);me.axisY=br(.55,J-xe*B-we*j),me.axisX=O-xe*w-we*R,me.ground=(Ee-m.y+me.radiusY+ke*E-z*O-t*J)/me.axisY,me.bump=ke<0?M.front:M.rear,me.contact??={x:0,s:0,y:0,gap:0,load:0};let be=Re(m.v/14,0,1)*(.019*po(_e*.438+ne*.63)+.012*po(_e*.882-ne*1.27)),Xe=me.ground+be;ke<0?ge+=Xe*.5:ie+=Xe*.5,le+=Xe*me.d*.25}let se=Re(1-m.air*9,0,1),Se=Re((ge-ie)*.32,-.155,.155)*se+I*.00164*se,he=Re(le*.8+m.steer*Re(m.v*.003,0,.103),-.16,.16)*se,Z=Re((ge+ie)*.47-D*.00275,-.071,.105)*se;!T&&m.land>y+.06&&(a-=m.land*(5.25+7*M.ride),l+=Re(ge-ie,-.3,.3)*m.land*3),y=m.land;let $=Math.max(1,Math.ceil(g*180)),ae=g/$;for(let me=0;me<$;me++)a+=((Z-o)*M.rate-a*M.damping)*ae,o+=a*ae,l+=((Se-c)*205-l*(14+M.damping*.42))*ae,c+=l*ae,h+=((he-u)*146-h*(10+M.damping*.39))*ae,u+=h*ae;let te=-.3,ce=-.3;for(let me of e){me.bias=me.d*.93*po(u)*rf(c)-me.z*po(c);let z=me.ground-me.bias-me.bump;me.z<0?te=br(te,z):ce=br(ce,z)}let Pe=br(te,ce);if(o<Pe&&(o=Math.min(.33,Pe),a<0)){let me=Re((ce-te)/.14,-1,1);l+=a*me*.56/Math.abs(e[0].z),a*=.62*Math.abs(me)-.13}i.position.y=o+M.ride,i.rotation.set(c,0,u),i.updateMatrix();for(let me of e){let{w:z,d:ke,z:ne,lower:_e,upper:xe,spring:we,sleeve:Ee,blade:be}=me,Xe=o+me.bias,it=Re(me.ground-Xe,-M.drop,me.bump)-M.ride,V=Math.sqrt(br(.18,.682**2+.068**2-(it-.068)**2)),L=ke*(V-.682)*me.axisX/me.axisY,C=Re(me.ground-Xe-L,-M.drop,me.bump);T&&(me.stroke=C,me.rate=0,me.spin=0);let U=me.stroke;for(let fe=0;fe<$;fe++)if(me.rate+=((-M.drop-me.stroke)*404-me.rate*M.shock)*ae,me.stroke+=ae*me.rate,me.stroke<=C){me.stroke=C,me.rate=Re((C-U)/br(.001,g),-3,0);break}let P=me.stroke-M.ride,F=ke*(.931+Math.sqrt(br(.18,.682**2+.068**2-(P-.068)**2))-.682),H=t+Xe+me.stroke,W=me.contact;W.x=me.baseX+F*w+H*B,W.s=me.baseS+F*R+H*j,W.y=ye(W.x,W.s),W.gap=br(0,m.y+F*O+H*J-ne*E-me.radiusY-W.y);let K=(me.stroke-U)/br(.001,g),k=1+me.stroke*2.6+K*.124;W.load=Re(k,.03,2.15)*Re(1-W.gap/.018,0,1),me.spin=(me.spin-ke*m.v*g/t)%(2*Ng),z.position.set(F,H,ne),z.rotation.set(me.spin,(ke<0?Ng:0)+(ne<0?-m.steer*.37:0),ke*P*.196,"ZYX");let X=(fe,Q,Me,Y,Ie,ve,Ce,Ae=!1)=>{n.set(ke*Q,Me,Y).applyMatrix4(i.matrix),r.set(F-ke*Ie,H+ve,ne+Ce),lS(fe,n,r,s,Ae)};X(_e,.159,.462,ne,.09,-.054,0),X(xe,.291,.646,ne,.128,.083,0),be&&X(be,.555,.497,.417,.119,-.066,.048);let q=ne<0?-1:1,ue=ne<0?1.043:1.167;X(we,.596,ue,ne+q*.136,.194,-.036,q*.114),X(Ee,.596,ue,ne+q*.136,.194,-.036,q*.114,!0)}}}function za(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new nt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=zg(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][f]);let x=zg(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function zg(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new rt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let x=0;x<t;x++){let y=u.getComponent(f,x);a.setComponent(f+h,x,y)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var ct=2106155,Bt=1053979,al=10266030,ws=16774607,Es=G,cl=new Et({vertexColors:!0,roughness:.58,metalness:.13}),of=new Jt({vertexColors:!0});function qt(){let i=[];function e(s,o,a,c,l,u=0,h=0,f=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(h).rotateZ(f),s.translate(a,c,l);let d=new We(o),x=new Float32Array(s.attributes.position.count*3);for(let y=0;y<x.length;y+=3)d.toArray(x,y);s.setAttribute("color",new rt(x,3)),i.push(s)}function t(s,o,a,c,l,u,h,...f){e(new ci(l,u,h),s,o,a,c,...f)}function n(s,o,a,c,l=7,u=o){let h=new Es(...c).sub(new Es(...a));e(new ys(u,o,h.length(),l),s,...a.map((f,d)=>(f+c[d])/2),new en().setFromUnitVectors(new Es(0,1,0),h.normalize()))}function r(s=cl){let o=new ot(za(i),s);return o.castShadow=s===cl,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var Ep=new Map,Ap=new Map,Hg=["07","21","46","13","88"],Sr=new Et({vertexColors:!0,metalness:.72,roughness:.243}),Wg=new Et({vertexColors:!0,side:_t,roughness:.208,metalness:.28}),Dp=new Et({vertexColors:!0,roughness:.94});var hn=2369322,qe=4933961,Ga=1184535,zt=12105391,{PI:gt,sin:Vt,cos:Tn}=Math,Va={value:null};function uS(i){if(Va.value&&(!i||Va.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=af(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let c=t()*s,l=t()*o,u=(t()*39+2)*o/512,h=r.createRadialGradient(c,l,0,c,l,u);h.addColorStop(0,"#9628008a"),h.addColorStop(1,"#3c200000"),r.fillStyle=h,r.fillRect(c-u,l-u,u*2,u*2)}for(let a=0;a<42e3;a++){let c=t()*s,l=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(c,l,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let c=t()*s,l=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(c,l),r.lineTo(c+t()**3*84+4,l+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=mr,n.colorSpace=sr,Va.value?.dispose(),Va.value=n}function Ha(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}Sr.onBeforeCompile=i=>Ha(i,".95");function ul(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=Va,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===Wg||i===Sr||i===cl)&&Ha(n,(i===cl?".39":i===Sr?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var Lp=ul(cl,.76),Xg=ul(Sr,.58),qg=ul(Wg,.69),hS=ul(Sr,.93),ll=ul(new Et({vertexColors:!0,side:_t,metalness:.83,roughness:.187}),.24),fS=ll.onBeforeCompile;ll.onBeforeCompile=i=>{fS(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Ip=new Et({vertexColors:!0,metalness:.21,roughness:.24});Ip.onBeforeCompile=i=>{Ha(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function mo(i,e,t){let n=e.finish(t);return n.castShadow=t!==of,i.add(n),n}function mt(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new nt;r.setAttribute("position",new Ke(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function af(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new _n(n);return r.colorSpace=Ut,r.anisotropy=4,r}function Vg(i,e,t,n,r,s,o,a=0,c=0){let l=new ot(new Xt(s,o),new Et({map:e,roughness:.332,metalness:.12}));if(l.material.onBeforeCompile=u=>Ha(u,".51"),a){let u=l.geometry.attributes.position;for(let h=0;h<u.count;h++)u.setY(h,u.getY(h)-u.getX(h)*Math.sign(a)*.087)}l.position.set(t,n,r),l.rotation.set(c,a,0,"YXZ"),l.receiveShadow=!0,i.add(l)}function dS(i,e){let t="#"+e.toString(16).padStart(6,"0");return af(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,c=(u,h,f,d,x,y,m=y)=>{n.fillStyle=u,n.beginPath(),n.moveTo(h,f),n.lineTo(h+d,f-x),n.lineTo(h+d+m,f-x),n.lineTo(h+y,f),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),c("#19191c",-680,568,1320,604,710,774),c("#f4eadb",-225,484,569,285,160,0),c("#131518",-268,297,929,334,58,393),c("#f2e5c9",103,158,640,184,16,185),c("#14151a",96,538,829,323,95,203),c("#f4eadb",501,499,626,195,91,11),c("#1c1a19",658,525,632,491,43,94),c("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(Hg[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(Zi[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let h of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,h,11,0,2*gt),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,h-1,8,0,2*gt),n.fill();let l=n.createLinearGradient(0,245,0,s);l.addColorStop(0,"rgba(53,35,26,0)"),l.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=l,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let h=a()*r,f=a()*s;n.beginPath(),n.moveTo(h,f),n.lineTo(h+a()**4*133,f-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let h=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,h,h*.6)}})}var Cp,Yg=Dp.clone();Yg.onBeforeCompile=i=>{Cp||(Cp=af(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(gt)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(gt/36)})),i.uniforms.tireArtwork={value:Cp},i.uniforms.raidWearMap=Va,i.vertexShader=`varying vec3 vTire;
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
 `)};function pS(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,c=3421754,l=1118743,u=(y,m)=>i.put(new _s(m.map(([p,M])=>new Be(M,p)),o),y,0,0,0,0,0,-gt/2),h=(y,m,p,M,T=0,g=0,v=8)=>{let S=g*Tn(T),E=g*Vt(T);i.bar(y,m,[p,S,E],[M,S,E],v)};h(l,r-.006,-.128,.049,0,0,o),h(7827819,s*.88,.049,.061,0,0,o),h(2697003,s*.64,.061,.068,0,0,o),u(c,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let f=e?5:t?12:8,d=e?12302512:t?11118498:1579292,x=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let y=0;y<f;y++){let m=y*gt*2/f,p=Tn(m),M=Vt(m),T=(g,v,S)=>[v,g*p-S*M,g*M+S*p];for(let g=1;g<x.length;g++){let[v,S,E]=x[g-1],[A,b,_]=x[g];if(mt(i,d,T(v,S,-E),T(A,b,-_),T(A,b,_),T(v,S,E)),!!n)for(let I of[-1,1]){let D=[T(v,S,E*I),T(A,b,_*I),T(A,b-.008,(_+.006)*I),T(v,S-.008,(E+.006)*I)],w=[D[3],D[2],T(A,b-.039,_*I),T(v,S-.039,E*I)];mt(i,e?a:t?13420997:c,...I>0?D:D.reverse()),mt(i,c,...I>0?w:w.reverse())}}n&&e&&mt(i,c,T(.094,.114,-.005),T(.18,.146,-.004),T(.219,.147,0),T(.18,.146,.004),T(.094,.114,.005))}if(h(d,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),h(c,.039,.108,.141,0,0,n?20:10),h(t?a:l,.031,.14,.148,0,0,n?20:10),n){let y=e?5:6;for(let m=0;m<y;m++){let p=(m+.5)*2*gt/y;h(l,.012,.108,.128,p,.053,8),h(a,.008,.128,.139,p,.053,6)}for(let m=0;m<24;m++){let p=m*gt/12;h(l,.005,.061,.062,p,s*.785,6)}}if(!e)for(let y=0;y<(n?24:12);y++){let m=y*2*gt/(n?24:12);h(c,.008,.151,.156,m,.19,6),n&&h(a,.0055,.156,.161,m,.19,6)}}function Up(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(Ep.has(o))return Ep.get(o).clone();let a=new Qt,c=qt(),l=qt(),u=qt(),h=r?.244:.196,f=[[h,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[h,.128],[h,-.128]];c.put(new _s(f.map(v=>new Be(...v)),e?48:24),2697001,0,0,0,0,0,-gt/2);let d=(v,S,E)=>{let A=[],b=v.length;for(let w of[0,1])for(let[R,O]of v){let B=w?.87:1.04;R=S+(R-S)*B,O=E+(O-E)*B;let j=.448-.86*Math.max(0,Math.abs(R)-.027)**2-5*Math.max(0,R-.109)**2-.041*(1-w);A.push(R,j*Tn(O/.44),j*Vt(O/.44))}let _=new nt,I=[];for(let w=0;w<b;w++){let R=(w+1)%b;I.push(w,R,b+R,w,b+R,b+w),w>1&&I.push(b,b+w-1,b+w)}_.setAttribute("position",new Ke(A,3)),_.setIndex(I);let D=_.toNonIndexed();return D.computeVertexNormals(),D},x=d(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),y=d(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),m=d([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),p=r?e?32:23:t===1?e?28:20:e?30:21;for(let v=0;v<p;v++){let S=v*2*gt/p;for(let E of[-1,1]){let A=S+(E===1?0:gt/p),b=(_,I,D)=>{let w=new en().setFromEuler(new On(D,E<0?gt:0,0));u.put(_.clone(),I,0,0,0,w)};b(x,v%4===1?5260859:4340791,A),b(y,4209462,A+.058*E),e&&!(v%2)&&b(m,3617325,A-.035*E),(e||!(v%3))&&u.box(3552047,.153*E,.362*Tn(A),.362*Vt(A),.018,t===1?.092:.068,t===1?.046:.032,A)}}if(t)pS(l,r,s,e);else{l.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),l.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(l.put(new wt(.161,.009,6,36),1578777,.122,0,0,0,gt/2),l.put(new wt(.183,.013,6,36),3486258,.138,0,0,0,gt/2),l.put(new wt(.202,.006,6,44),zt,.152,0,0,0,gt/2),l.bar(1775896,.032,[.16,0,0],[.171,0,0],16),l.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),l.bar(Ga,.094,[.096,0,0],[.125,0,0],16),l.bar(zt,.048,[.125,0,0],[.162,0,0],12);for(let v=0;v<10;v++){let S=v*gt/5;if(l.box(4472376,.124,.13*Tn(S),.13*Vt(S),.043,.134,.033,S),!!e){l.box(10062969,.147,.12*Tn(S),.12*Vt(S),.007,.111,.009,S),l.bar(Ga,.01,[.097,.121*Tn(S+.29),.121*Vt(S+.29)],[.102,.121*Tn(S+.29),.121*Vt(S+.29)],7);for(let E of[0,.5]){let A=S+E*gt/5;l.bar(14931911,.007,[.151,.196*Tn(A),.196*Vt(A)],[.164,.196*Tn(A),.196*Vt(A)],5)}}}if(l.put(new wt(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,gt/2),e){c.put(new wt(.26,.006,4,36),6641740,.149,0,0,0,gt/2),c.put(new wt(.32,.005,4,36),5984840,.155,0,0,0,gt/2);for(let v=0;v<6;v++){let S=v*gt/3;l.bar(14538185,.011,[.126,.071*Tn(S),.071*Vt(S)],[.151,.071*Tn(S),.071*Vt(S)],6)}}}let M=mo(a,c,Yg),T=u.finish(Dp),g=M.geometry;return M.geometry=za([g,T.geometry]),g.dispose(),T.geometry.dispose(),mo(a,l,Sr),Ep.set(o,a),a.clone()}function Gg(i,e,t,n,r,s,o,a,c){let l=a?.882:1.002,u=c?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,l+.086,1.003],[-1.752,.801,l+.081,.64,l+.019,l-.091]],h;for(let[x,y,m,p,M,T]of u){let g=(_,I)=>[_*r,I,x],v=c?(x-.574)/1.153:-x-.753,S=(_,I)=>g(p+(y-p)*_,M+(m-M)*_+I),E=.27+.32*v,A=.11-.083*v,b=[g(p,M),S(E-A,.023),S(E,.028),S(E+.036,.033),S(.721,.033),g(y-.044,m+.008),g(y-.016,m-.006),g(y+.002,m-.033),g(y+.006,T+.036),g(y+.003,T),g(y-.036,T-.012),g(p-.015,T-.014)];if(h){let _=[s,ct,o===2?qe:16378313,s,s,s,s,hn,Bt,ct,Bt,ct];for(let I=0;I<b.length;I++){let D=(I+1)%b.length;mt(i,_[I],h[I],b[I],b[D],h[D])}e.bar(qe,.011,h[9],b[9],6),e.bar(o===2?zt:16444624,.005,h[7],b[7],5),(c||v<.87)&&e.bar(qe,.007,h[4],b[4],6)}else mt(i,hn,...b);if(e.bar(zt,.01,g(y-.006,T+.032),g(y+.012,T+.032),6),v>.16&&v<.94){let[_,I,D]=b[4];e.bar(Ga,.016,[_,I-.004,D],[_,I+.003,D],9),e.bar(zt,.009,[_,I+.002,D],[_,I+.009,D],6)}h=b}if(mt(i,s,...h),!c){mt(i,Bt,[r*.68,l+.051,-1.756],[r*.805,l+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let f=1.754;mt(i,ct,[r*.462,1.209,f],[r*.77,1.253,f],[r*.961,1.231,f],[r*.922,1.092,f],[r*.682,1.029,f],[r*.46,1.107,f]),t.box(Bt,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let d=(x,y,m,p,M=.014,T=16720138)=>n.bar(T,M,[x*r,y,f+.01],[m*r,p,f+.01],7);if(d(.542,1.169,.898,1.202,.019),d(.898,1.202,.881,1.129,.018),a)d(.881,1.128,.716,1.077);else for(let x=0;x<4;x++)d(.65+.054*x,1.106+.005*x,.69+.054*x,1.11+.005*x,.011);for(let x=0;x<9;x++)n.box(16756096,r*(.566+.038*x),1.171+.00355*x,f+.03,.028,.009,.006,0,0,r*.096);d(.929,1.203,.912,1.149,.009,16747560),e.bar(qe,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(qe,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function $g(i){if(Ap.has(i))return Ap.get(i).clone();let e=new Qt,t=qt(),n=qt(),r=qt(),s=qt(),o=i===2?15857147:Zi[i]?.color??16278802,a=i===1||i===3,c=a?1.697:i===2?1.894:1.783,l=a?.69:.655,u=a?-.38:-.44,h=a?.64:.55,f=a?.774:.752,d=dS(i,o);t.box(Bt,0,.56,-.127,1.13,.25,2.64),t.box(qe,0,.424,-.12,.94,.04,2.74),t.box(hn,0,.823,.14,1.39,.446,1.53),t.box(ct,0,.965,-.713,1.32,.22,.39),t.box(Ga,0,.837,.985,.891,.498,.83),t.bar(qe,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(qe,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(qe,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(qe,0,.579,1.447,.53,.367,.43),t.box(Ga,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let g of[-1,1]){let v=g*f,S=g*l;Gg(r,n,t,s,g,o,i,a,!1),i!==2&&Gg(r,n,t,s,g,o,i,a,!0),mt(r,9998985,[0,.391,-1.327],[g*.46,.409,-1.344],[g*.367,.619,-1.879],[0,.618,-1.901]),n.bar(zt,.014,[g*.371,.618,-1.882],[0,.618,-1.908],8);for(let w=0;w<3;w++){let R=g*(.056+.112*w);n.bar(qe,.014,[R,.597,-1.85],[R,.59,-1.871],6),n.bar(al,.01,[R,.59,-1.87],[R,.582,-1.879],6),t.bar(Bt,.02,[R,.568,-1.785],[R,.506,-1.642],7)}for(let w=0;w<7;w++)n.box(7829881,g*(.021+w*.045),.798,-1.794,.008,.226,.008);mt(r,qe,[0,.384,1.351],[g*.384,.414,1.26],[g*.273,.521,1.796],[0,.508,1.808]),mt(r,hn,[0,.508,1.808],[g*.273,.521,1.796],[g*.406,.641,1.776],[0,.692,1.796]),mt(r,8682608,[0,.478,1.811],[g*.243,.497,1.81],[g*.34,.588,1.828],[0,.591,1.836]);for(let w=0;w<3;w++){let R=g*(.047+w*.081);n.bar(Bt,.024,[R,.541,1.811],[R,.548,1.832],8),n.bar(14538690,.012,[R,.541,1.832],[R,.545,1.838],6)}n.bar(qe,.033,[g*.396,.61,1.843],[g*.58,.785,1.716],10),n.bar(qe,.033,[g*.578,.782,1.72],[g*.578,.877,1.407],10),t.box(Ga,g*.217,.601,1.85,.089,.097,.072),n.bar(zt,.019,[g*.157,.604,1.895],[g*.281,.604,1.895],8),t.put(new wt(.054,.013,6,16),i===2?15832074:14233612,g*.219,.551,1.892,.111);for(let w=0;w<3;w++)t.box(Bt,.111*g,.677+.021*w,1.809,.195,.012,.023);n.bar(qe,.034,[.799*g,.502,-.714],[.799*g,.502,.718],8);for(let w of[-.737,.737])n.bar(qe,.031,[.802*g,.503,w],[.613*g,.527,w*1.103],8);t.bar(ct,.045,[v*.77,.52,-.882],[v,.53,.869]),t.bar(3618362,.036,[v,.537,-.96],[v,.538,.83]),t.bar(ct,.035,[v,1.09,-.957],[S,c,u]),t.bar(ct,.033,[S,c,u],[S,c,h]),t.bar(ct,.035,[S,c,h],[v,.78,.76]),t.bar(ct,.032,[S,c,h],[v*.84,1.11,1.415]),t.bar(ct,.026,[S,c,h],[-S,1.017,.582]),t.bar(ct,.021,[v,1.017,-.76],[v,1.15,.602]),t.bar(ct,.024,[v*.82,1.196,.66],[v*.68,1.13,1.542]),mt(r,o,[v,.583,-.711],[v,.58,.572],[v,1.204,.735],[v,1.051,-.843]),mt(r,2763564,[v,.58,-.72],[v,.58,.592],[v*.71,.43,.73],[v*.71,.43,-.53]),mt(r,ct,[v,1.06,-.83],[v,1.211,.742],[v*.82,1.113,.642],[v*.82,1.025,-.794]),mt(r,hn,[v,.59,.56],[v,1.206,.742],[v*.79,1.049,1.47]),Vg(e,d,v+g*.004,.876,-.029,1.129,.469,g*gt/2);for(let w=0;w<4;w++)n.bar(al,.012,[v,.623,w*.335-.58],[v+g*.018,.623,w*.335-.58],6);let E=(w,R)=>{let O=l+(f-l)*R,B=u+(h-u)*w;return[O*g,c-.006-(c-1.071-w*.123)*R,B+(w*.732+(1-w)*-.915-B)*R]};for(let w=1;w<8;w++)t.bar(2500136,.01,E(w/8,0),E(w/8,1),5);for(let w=1;w<5;w++)t.bar(2434087,.011,E(0,w/5),E(1,w/5),5);t.bar(ct,.025,[v,1.204,.713],[v*.896,c-.018,h]),t.bar(ct,.032,[v,1.07,-.92],[v,1.084,-.756]),t.bar(ct,.023,[v*.862,.869,1.152],[v,1.193,.591]),mt(r,hn,[v,.673,.561],[g*.795,1.22,.691],[g*.886,1.18,.928],[g*.807,.94,.861]);for(let w=0;w<4;w++)n.bar(qe,.015,[g*(.776+w*.006),.919+w*.065,.638],[g*(.812+w*.021),.983+w*.065,.841],5);let A=a?.882:1.002;mt(r,o,[0,1.113,-.894],[v*.85,1.152,-.898],[v*.91,A+.036,-1.72],[0,A,-1.79]),mt(r,o,[v*.85,1.152,-.898],[v*.91,A+.036,-1.72],[.594*g,A+.055,-1.709],[.595*g,1.17,-.911]),mt(r,ct,[0,1.124,-.903],[g*.235,1.143,-.9],[g*.163,A+.033,-1.71],[0,A+.022,-1.8]),mt(r,ct,[v*.91,A+.036,-1.72],[0,A,-1.79],[0,A-.158,-1.783],[v*.91,A-.121,-1.741]),t.bar(ct,.023,[0,1.103,-.909],[v,1.132,-.9]),mt(r,hn,[v*.845,1.152,-.898],[g,1.135,-1.084],[v,.599,-.691],[v,1.05,-.84]),mt(r,hn,[v*.92,A+.036,-1.72],[g*.36,A,-1.795],[g*.31,.658,-1.789],[g*.685,.867,-1.747]);let b=(w,R)=>[w*g,A+R,-1.855+.095*w];mt(r,Bt,b(.368,-.046),b(.81,.069),b(.761,-.038),b(.484,-.154)),n.bar(qe,.015,b(.368,-.046),b(.81,.069),7),t.box(Bt,.591*g,A-.043,-1.729,.39,.124,.113,0,.109*g,.27*g),n.bar(qe,.018,[.396*g,A-.139,-1.825],[.793*g,A-.037,-1.786],9);for(let w=0;w<3;w++){let R=.555+w*.084;t.bar(6314326,.03,[g*R,A-.073+w*.022,-1.764],[g*R,A-.073+w*.022,-1.803+.009*w],10),s.bar(16774874,.019,[g*R,A-.072+w*.022,-1.803+.009*w],[g*R,A-.072+w*.022,-1.812+.009*w],9)}let _=Math.atan((1.113-A)/.896),I=(w,R,O)=>[g*w,1.112-(1.113-A)*R+O,-.896-.894*R];t.bar(qe,.014,I(.572,.03,.042),I(.591,.936,.037),7);for(let w of[.13,.802])n.bar(zt,.028,I(.498,w,.027),I(.498,w,.037),12),t.bar(Bt,.017,I(.498,w,.036),I(.498,w,.042),10);t.box(ct,...I(.372,.456,.025),.184,.029,.319,-_);for(let w=0;w<5;w++)n.box(qe,...I(.372,.323+.066*w,.048),.16,.012,.041,-_-.358);if(s.bar(ws,.011,b(.41,-.05),b(.758,.04),7),s.bar(ws,.009,b(.759,.04),b(.724,-.027),7),s.bar(ws,.009,b(.424,-.056),b(.489,-.124),7),mt(r,ct,I(.537,.1,.057),I(.554,.83,.055),I(.272,.96,.045)),mt(r,ws,I(.497,.742,.057),I(.527,.794,.058),I(.281,.96,.047)),t.bar(qe,.037,[g*.529,.636,-1.816],[g*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?ws:qe,.043,[g*.62,.59,-1.79],[g*.44,.93,-1.95],9),n.bar(i===2?ws:qe,.043,[g*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new wt(.054,.014,6,13),15216141,g*.271,.59,-1.91,-.12)),i===1)for(let w=0;w<5;w++){let R=.425+.077*w;n.bar(qe,.014,[g*R,A-.186+.027*w,-1.846],[g*(R+.05),A+.012+.026*w,-1.838],5)}i===3&&(mt(r,16775391,[g*.04,1.138,-.903],[g*.17,1.153,-.9],[g*.129,A+.049,-1.71],[g*.033,A+.034,-1.791]),n.bar(zt,.04,[v*1.11,.571,-.705],[v*1.11,.55,.753],8)),t.bar(Bt,.021,[0,1.148,-.913],[f*g,1.148,-.913]),n.bar(qe,.012,[g*.54,1.15,-.938],[g*.33,1.224,-.887]),t.bar(Bt,.013,[g*.063,1.172,-.915],[g*.64,1.273,-.845],6),t.bar(ct,.017,[v,1.22,-.638],[v*1.22,1.29,-.71]),t.box(Bt,v*1.226,1.292,-.71,.161,.106,.09,0,-g*.214),n.box(al,v*1.226,1.292,-.661,.125,.08,.01,0,-g*.214),t.box(1448734,.361*g,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*g,1.32,.384,.272,.456,.025,-.15),t.box(ct,.365*g,1.131,.047,.42,.423,.311),t.put(new bn(.166,16,12),g>0?qe:hn,.345*g,1.407,.031),t.put(new bn(.168,16,3,0,gt*2,.89,.184),o,.345*g,1.407,.031),n.put(new bn(.169,16,3,0,gt*2,1.87,.087),zt,.345*g,1.407,.031),t.box(hn,.345*g,1.329,-.088,.179,.067,.114,.14),n.put(new bn(.17,16,5,-.16,gt+.32,1.12,.67),2699835,.345*g,1.407,.031,0,gt,0);for(let w of[-1,1])t.bar(w===1?o:hn,.048,[g*.347+w*.16,1.274,.017],[g*.347+w*.137,1.141,-.382]);let D=new _i([new Es(g*.321,.773,1.633),new Es(g*.539,.811,1.691),new Es(g*.62,1.16,1.412),new Es(g*.568,1.321,1.104)]);t.put(new bs(D,14,.017,5,!1),2632493,0,0,0);for(let w=0;w<3;w++){let R=D.getPoint(w*.27+.24),O=D.getTangent(w*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,R.clone().sub(O).toArray(),R.clone().add(O).toArray(),6)}t.bar(921876,.019,[v,1.046,-.826],[v,1.202,.737],8);for(let w of[-.64,.59]){n.box(qe,v+g*.008,.813,w,.032,.171,.073);for(let R of[.762,.867])n.bar(zt,.011,[v,R,w],[v+.029*g,R,w],6)}n.bar(9276035,.061,[v,1.121,.568],[v+.016*g,1.121,.568],14),t.bar(1645596,.043,[v+.016*g,1.121,.568],[v+.022*g,1.121,.568],12),n.box(8750212,v+.026*g,1.121,.568,.018,.013,.058);for(let w=0;w<6;w++){let R=w*.052;n.bar(w%2?11707281:7362629,.083,[g*(.336+R*.1),.87+R*.155,1.445+R],[g*(.338+R*.1),.873+R*.155,1.464+R],12)}for(let w=0;w<4;w++){let R=w*gt/2+.785;n.bar(15720647,.007,[g*.375+.078*Tn(R),.931+.077*Vt(R),1.856],[g*.377+.078*Tn(R),.934+.077*Vt(R),1.883],5)}n.bar(qe,.061,[g*.414,.497,.417],[g*.62,.497,.417],10),n.bar(zt,.024,[g*.616,.497,.417],[g*.65,.497,.417],6);for(let w of[-1,1]){let R=w*(a?1.37:1.327),O=R+w*.136,B=w<0?1.043:1.167;t.bar(ct,.053,[g*.424,.666,R],[g*.538,B,O],8),n.bar(qe,.036,[g*.53,B,O],[g*.675,B,O],9),n.bar(zt,.022,[g*.676,B,O],[g*.703,B,O],6);for(let j of[-1,1])n.bar(qe,.041,[g*.177,.462,R+.173*j],[g*.378,.685,R+.174*j],7)}n.bar(12956826,.046,[g*.563,.907,1.146],[g*.555,1.403,1.083],10);for(let w of[.965,1.35])t.box(ct,.558*g,w,1.114,.122,.04,.13);t.bar(2697516,.03,[g*.53,.636,1.592],[g*.48,1.192,1.799]),t.bar(2697516,.03,[g*.421,1.162,1.807],[g*.413,1.36,1.04]),t.bar(ct,.026,[g*.45,1.156,1.397],[g*.48,1.155,1.79]),n.bar(qe,.03,[g*.223,.587,1.708],[g*.46,1.18,1.831]),n.bar(10718064,.079,[g*.327,.855,1.358],[g*.377,.934,1.862],14),n.bar(al,.084,[g*.372,.929,1.826],[g*.377,.935,1.874],14),n.put(new wt(.078,.01,7,22),13351330,.377*g,.936,1.877,-.143,.077*g),t.bar(197638,.07,[g*.376,.935,1.871],[g*.378,.937,1.88],22)}let x=qt();mt(x,7574687,[-f,1.135,-.928],[f,1.135,-.928],[l,c-.027,u-.025],[-l,c-.027,u-.025]);let y=x.finish(new Et({vertexColors:!0,side:_t,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));y.material.forceSinglePass=!0,y.material.onBeforeCompile=g=>{Ha(g,"3.8"),g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(y),t.box(1514527,0,c-.092,u-.065,l*2,.098,.015,.666),t.bar(Bt,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new wt(.156,.017,7,24),qe,-.356,1.184,-.39,-.395),t.bar(qe,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(hn,0,1.203,-.715,1.323,.127,.163,-.247);for(let g of[-1,1])t.bar(11352092,.026,[g*.327,1.338,.349],[g*.327,1.105,.577]),t.box(o,g*.259,.668,-1.877,.103,.037,.062),t.box(ct,g*.259,.661,-1.902,.047,.022,.031);t.box(Bt,0,.796,-1.724,.756,.304,.126);for(let g=0;g<5;g++)n.box(qe,0,.695+.052*g,-1.795,.671,.016,.022);t.bar(ct,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(ct,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(ct,.035,[-l,c,u],[l,c,u]),t.bar(ct,.032,[-l,c,h],[l,c,h]),t.bar(ct,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(ct,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let g of[-1,1]){n.put(new wt(.179,.012,5,22),8880765,g*.245,1.365,.812);for(let v=0;v<8;v++){let S=v*gt/4;t.box(qe,g*.245+.105*Tn(S),1.365+.105*Vt(S),.801,.131,.052,.023,0,0,S+.29)}n.bar(2960946,.05,[g*.245,1.365,.81],[g*.245,1.365,.837],9)}t.box(hn,0,1.362,.659,1.012,.556,.192,.104);for(let g=-8;g<=8;g++)n.box(qe,g*.057,1.356,.77,.01,.478,.018,.104);for(let g=-4;g<=4;g++)t.box(Bt,0,1.36+.051*g,.784+.005*g,.956,.018,.014);t.box(ct,0,c-.115,.701,1.285,.102,.061);for(let g of[-1,1])t.bar(ct,.026,[l*g,c,h],[.593*g,c-.106,.701]),n.bar(qe,.016,[l*g,c,h],[.591*g,c-.233,.692]);t.box(hn,0,c-.044,(h+.701)/2,1.238,.115,.712-h);for(let g=-8;g<=8;g++)n.box(qe,.065*g,c-.043,.715,.049,.014,.026);if(i===2&&t.box(ct,0,c-.209,.711,1.129,.128,.036),a)for(let g of[-1,1])s.box(16719893,.489*g,c-.11,.737,.214,.065,.021),s.box(16759393,.283*g,c-.11,.737,.134,.038,.021);else{s.box(16719885,0,c-.121,.737,1.16,.047,.021);for(let g=-9;g<=9;g++)s.box(16747888,g*.059,c-.121,.752,.042,.017,.009)}let m=Up(o),p=a?.521:.239,M=a?1.51:1.659;m.rotation.set(p,0,gt/2),m.position.set(0,1.363,M),e.add(m);for(let g of[-1,1]){let v=i===0?14907172:i===2?15247927:o,S=(b,_,I)=>[b*g,1.363+_*Tn(p)-I*Vt(p),M+_*Vt(p)+I*Tn(p)],E=[g*.188,1.197,M-.464];for(let b of[S(.185,.118,-.422),S(.185,.168,-.352),S(.185,.168,.351),S(.185,.089,.414),S(.185,-.106,.415),[.185*g,.956,1.806]]){let[_,I,D]=E,[w,R,O]=b;n.box(v,_,(I+R)*.5,(D+O)*.5,.053,.012,Math.hypot(R-I,O-D)+.005,Math.atan2(I-R,O-D)),t.box(2631204,_+g*.013,(I+R)*.5,(D+O)*.5,.006,.014,Math.hypot(R-I,O-D)+.005,Math.atan2(I-R,O-D)),E=b}let A=S(.183,.183,.221);n.box(qe,...A,.077,.028,.097,p);for(let b of[.179,.255])n.box(zt,...S(.183,.208,b),.087,.015,.019,p);n.box(14140075,...S(.183,.215,.217),.036,.015,.057,p),n.bar(qe,.026,[.277*g,1.151,M-.217],[.277*g,1.171,M+.221],8),n.bar(qe,.022,[.277*g,1.171,M+.221],[g*.144,.942,1.791],8)}let T=af(512,214,(g,v,S)=>{g.fillStyle="#191c1c",g.fillRect(0,0,v,S),g.fillStyle="#f7f1dc",g.font="italic 1000 195px sans-serif",g.textAlign="center",g.fillText("T"+Hg[i],v/2,178,459);let E=g.createLinearGradient(0,37,0,S);E.addColorStop(0,"#9b6b3e00"),E.addColorStop(1,"#8e5831ac"),g.fillStyle=E,g.fillRect(0,0,v,S),g.fillStyle="#dfab6c80";let A=191;for(let b=0;b<1985;b++)A=A*16807%2147483647,g.fillRect(A%v,S-(A%186)**2/187,1+b%4,2);for(let b of[17,v-17])for(let _ of[17,S-17])g.fillStyle="#b8b1a7",g.beginPath(),g.arc(b,_,8,0,2*gt),g.fill()});t.box(ct,0,.853,1.787,.495,.223,.085),Vg(e,T,0,.857,1.834,.472,.197),t.box(Bt,0,c+.004,(u+h)/2,l*2+.055,.035,h-u+.14),t.box(o,0,c+.035,(u+h)/2,l*2+.033,.029,h-u+.148);for(let g of[-1,1]){let v=[g*(l+.016),c+.049,u-.074],S=[g*(l+.016),c+.049,h+.074],E=[g*(l+.045),c+.011,u-.068],A=[g*(l+.045),c+.011,h+.068];mt(r,o,v,S,A,E),n.bar(qe,.01,E,A,7);for(let b=0;b<4;b++){let _=u+b*(h-u)/3;n.bar(zt,.01,[g*(l-.014),c+.049,_],[g*(l-.014),c+.055,_],6)}}for(let g of[-1,1])t.box(hn,g*(l-.072),c+.051,(u+h)/2,.087,.009,h-u+.145),t.box(16181710,g*(l-.133),c+.051,(u+h)/2,.015,.006,h-u+.145),mt(r,ct,[g*.41,c+.053,.453],[g*.29,c+.154,.518],[g*.29,c+.116,-.258],[g*.385,c+.054,-.341]),mt(r,qe,[g*.29,c+.154,.518],[g*.29,c+.116,-.258],[0,c+.116,-.258],[0,c+.154,.518]),t.box(Bt,g*.49,c-.141,.71,.262,.153,.044);t.box(Bt,0,c+.064,.161,.58,.083,.744),t.box(Bt,0,c+.084,.557,.536,.098,.078);for(let g=0;g<4;g++)n.box(qe,0,c+.061+g*.023,.598,.506,.011,.023,.412);t.box(ct,0,c+.104,-.285,.492,.07,.157);for(let g of[-1,1]){n.bar(qe,.043,[g*.122,c+.124,.038],[g*.122,c+.124,-.637],10);for(let v of[-.573,-.479,-.39])n.bar(zt,.048,[g*.122,c+.124,v],[g*.122,c+.124,v+.031],8);t.bar(Bt,.033,[g*.122,c+.124,-.635],[g*.122,c+.124,-.641],8)}t.box(Bt,0,c-.042,u-.114,1.083,.123,.127),n.bar(qe,.014,[-.557,c+.023,u-.176],[.557,c+.023,u-.176],8);for(let g=0;g<6;g++){let v=(g-2.5)*.176;n.box(qe,v,c-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,v,c-.042,u-.188,.14,.071,.012);for(let S=-1;S<=1;S++)s.box(i===0?16770197:ws,v+S*.044,c-.042,u-.198,.033,.048,.011)}if(t.bar(Bt,.009,[.581,1.407,.677],[.604,c+.479,.907],5),s.bar(16738339,.013,[.604,c+.457,.903],[.604,c+.486,.909],5),i===2){for(let S=0;S<4;S++){let E=(S-1.5)*.268;t.bar(Bt,.131,[E,c+.149,u+.048],[E,c+.149,u-.128],16),n.bar(ws,.129,[E,c+.149,u-.129],[E,c+.149,u-.148],16),s.bar(16772036,.108,[E,c+.149,u-.148],[E,c+.149,u-.157],16)}let g=qt(),v=15199730;for(let S of[-1,1]){mt(g,v,[S*.477,1.165,1.761],[S*.882,1.075,1.718],[S*.965,1.22,1.667],[S*.752,1.34,1.601],[S*.481,1.315,1.63]),mt(g,12306386,[S*.965,1.22,1.667],[S*.988,1.258,1.095],[S*.811,1.38,.796],[S*.693,1.43,1.01],[S*.752,1.34,1.601]),mt(g,v,[S*.965,1.22,1.667],[S*.988,1.258,1.095],[S*.823,1.147,.826],[S*.9,1.081,1.533],[S*.882,1.075,1.718]),mt(g,zt,[S*.477,1.165,1.761],[S*.882,1.075,1.718],[S*.763,1.022,1.65],[S*.524,1.047,1.691]),t.box(Bt,S*.699,1.216,1.748,.353,.115,.053,0,0,-S*.103),s.box(12000013,S*.699,1.216,1.778,.32,.062,.025,0,0,-S*.103);for(let E=-3;E<=3;E++){let A=.699+.043*E;s.box(16738120,S*A,1.216-.0044*E,1.795,.033,.037,.011,0,0,-S*.103)}for(let E of[1.078,1.337,1.587])n.bar(qe,.012,[S*.937,1.196,E],[S*.991,1.196,E],6);g.bar(v,.035,[S*.476,1.16,1.787],[S*.33,.641,1.798],10),g.bar(v,.037,[S*.332,.628,1.811],[S*.493,.717,1.794],10),g.bar(v,.033,[S*.49,.714,1.793],[S*.78,1.112,1.717],10),g.bar(v,.028,[S*.684,c-.083,.71],[S*.541,1.297,1.561],10),g.bar(v,.034,[S*.692,c+.024,u],[S*.66,c+.036,h+.11],10),t.box(16757248,S*.244,.579,1.845,.083,.134,.037);for(let E of[-1,1])g.bar(v,.021,[S*.809,.561,E*.698],[S*.798,1.071,E*.718],8)}g.bar(v,.054,[-.364,.63,1.832],[.364,.63,1.832],14),g.bar(v,.036,[-.675,c+.027,.677],[.675,c+.027,.677],12),g.box(v,0,c+.018,.649,1.379,.061,.161),mo(e,g,ll)}if(i===4){for(let g of[-1,1])n.bar(qe,.026,[g*.554,1.212,1.131],[g*.643,1.899,1.533],8),n.bar(qe,.021,[g*.552,1.302,1.582],[g*.643,1.887,1.533],7),t.box(hn,g*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,g*.974,1.944,1.571,.031,.029,.298,-.176);t.box(hn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return mo(e,t,Lp),mo(e,n,Xg),mo(e,r,i===2?ll:qg),mo(e,s,of),Ap.set(i,e),e.clone()}var Rp=new Map;function mS(i,e){let t=i+(e?16777216:0);if(Rp.has(t))return Rp.get(t);let n=qt(),r=qt(),s=qt(),o=qt(),a=qt(),c=[],l=e?144:72,u=9;for(let x=0;x<=l;x++){let y=x/l,m=y+.036*Vt(y*gt)-.012*Vt(2*gt*y),p=y*u*2*gt;c.push(new Es(.069*Tn(p),.117+.737*m,.069*Vt(p)))}let h=new We(i).multiplyScalar(1.47);n.put(new bs(new _i(c),l,.0165,e?7:5,!1),h,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let x of[.075,.846])n.bar(2631722,.088,[0,x,0],[0,x+.047,0],10),n.bar(16768170,.089,[0,x+.015,0],[0,x+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let x of[.059,.274,.321])a.bar(3882049,.055,[0,x,0],[0,x+.019,0],10);a.bar(zt,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let f=(x,y,m,p)=>a.bar(p,m,[.12,x,0],[.12,x+y,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),f(.038,.293,.038,h),f(.072,.036,.041,hn),f(.131,.124,.0395,15984335),f(.173,.019,.041,zt),f(.292,.034,.042,hn),f(.331,.014,.031,zt),f(.345,.021,.015,i),a.bar(zt,.014,[0,.033,0],[.12,.033,0],8);for(let x of[-1,1])r.bar(8618627,.036,[0,0,x*.184],[0,1,0],7),r.bar(zt,.039,[0,0,x*.184],[0,.135,x*.159],7),s.bar(10197134,.027,[0,0,x*.156],[0,1,0],7),s.bar(h,.034,[0,.72,x*.044],[0,.91,x*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let x=0;x<5;x++)r.bar(2630954,.069,[0,.515+x*.061,0],[0,.569+x*.061,0],8,.045);r.bar(zt,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(qe,.042,[0,.84,-.128],[0,.84,.128],8);for(let x of[-1,1])r.bar(zt,.026,[0,.84,.115*x],[0,.975,.012*x],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(zt,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(qe,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let x of[-1,1])o.box(h,.036*x,.59,0,.004,.46,.036);for(let x of[-1,1])o.box(8815225,0,.502,.052*x,.093,.876,.014);for(let x of[.045,.944])o.bar(qe,.064,[-.056,x,0],[.056,x,0],8);let d=[r.finish(Sr),s.finish(Sr),n.finish(Ip),a.finish(Ip),o.finish(Xg)];for(let x of d)x.castShadow=!0;return Rp.set(t,d),d}function gS(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(l=>{let u=new ys(.282,.282,2.52,16).rotateX(gt/2).translate(l*t,n,r+1.11),h=new Float32Array(u.attributes.position.count).fill(l);return u.setAttribute("sideSign",new rt(h,1)),u}),o=za(s);for(let l of s)l.dispose();let a=new Tt({transparent:!0,side:nr,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),c=new ot(o,a);return c.name="twin-exhaust",c.renderOrder=3,c}function xS(){let e=new Float32Array(57),t=new Float32Array(19),n=new nt;n.setAttribute("position",new rt(e,3).setUsage(kt)),n.setAttribute("phase",new rt(t,1).setUsage(kt));let r=new Tt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Wr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(c,l){let u=Re((38-c.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-l*10)),s.visible=a>.018,!!s.visible){o+=l,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let h=0;h<19;h++){let f=t[h]=(o*1.12+h/19)%1,d=.39+Vt(12.39*h)*(.021+f*.35);e[h*3]=d+Vt(o*3)*f*.25,e[h*3+1]=1.08+f*(1.67+.48*Vt(h*35.81)),e[h*3+2]=1.85+f*(.55+Math.min(5.3,c.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var kp=new Et({vertexColors:!0,metalness:.4,roughness:.136,side:_t});kp.onBeforeCompile=i=>Ha(i,".65");var vS=[$g,Ug,kg,Fg],Pp=new Map;function yS(i,e){if(!i)return $g(e);let t=i*5+e;if(!Pp.has(t)){let n=vS[i](e,{kit:qt,metal:Sr,paint:Lp,lacquer:qg,nickel:ll,rubber:Dp,bulb:of,glass:kp,tire:Up});Pp.set(t,n)}return Pp.get(t).clone()}function Zg(i,e=!1,t=null,n=0,r=!1){let s=qi.includes(t)?t:qi[ko[n][i]];uS(e);let o=new Qt,a=yS(n,i),c=[],l=[],u=.448,h=i===2?15857147:Zi[i].color,f=n===3?wp(i):i===1||i===3?1.37:1.327;o.add(a);let d=_g(a,n,i,qt,kp,of);for(let b of[-1,1]){for(let R of[-f,f]){let O=Up(h,e,n,i),B=mS(s,e),[j,J,ge,ie,le]=B.slice(0,R<0?4:5).map(se=>se.clone());ie.scale.x=b,O.position.set(b*.93,u,R),O.rotation.y=b<0?gt:0,O.name=(R<0?"front":"rear")+(b<0?"-left":"-right"),ge.name=O.name+"-spring",c.push({w:O,d:b,z:R,lower:j,upper:J,spring:ge,sleeve:ie,blade:le}),o.add(O,j,J,ge,ie),le&&o.add(le)}let _=qt();_.box(6579558,0,0,0,.082,.137,1.199),_.box(11247245,.046*b,-.066,0,.048,.033,1.187);for(let R of[-1,1])for(let O of[.16,.35,.547])_.bar(zt,.012,[.053*b,.048,R*O],[.071*b,.048,R*O],6);for(let R=-1;R<=1;R++)_.box(qe,.035*b,0,R*.508,.054,.139,.086);_.box(n?s:h,.051*b,0,0,.027,.037,.85);let I=_.finish(hS),D=qt();I.castShadow=!0;for(let R of[-1,1])D.bar(al,.027,[0,0,.38*R],[b,0,.38*R]);let w=D.finish(Sr);I.position.set(b*.791,.633,0),w.position.set(b*.544,.635,0),w.scale.x=.25,l.push({head:I,shaft:w,d:b}),a.add(I,w)}let x=r?{update(){},dispose(){}}:Pg(o,a,n,qt,Lp,i),y=gS(e,n);n===3&&i===2&&(y.position.y=.714*(.927-1)),a.add(y),y.visible=!1;let m=xS();o.add(m.points);let p=i===1||i===3?1.697:i===2?1.894:1.783,M=qt();for(let b of[-1,1])M.bar(16777215,.014,[b*.719,.629,1.59],[b*.719,1.202,1.55]),M.bar(16777215,.018,[b*.738,1.245,.709],[b*.671,p-.038,.605]),M.box(16777215,.859*b,.62,0,.011,.025,1.002);M.box(16777215,0,p-.028,.728,1.305,.033,.016);let T=M.finish(new Jt({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:li}));n===2&&T.scale.set(1.1,.88,1.12),T.visible=!1,a.add(T);let g=Bg(a,c,u),v=0,S=!1,E=1.8,A=0;return{group:o,tires:c,dispose(){for(let{head:b,shaft:_}of l)b.geometry.dispose(),_.geometry.dispose();x.dispose();for(let b of[y,m.points,T])b.geometry.dispose(),b.material.dispose();o.clear()},update(b,_,I){o.position.set(b.x,b.y,-b.s),o.rotation.set(b.pitch,-b.yaw,b.roll,"YXZ"),v+=_,b.shield>1&&!b.out&&(S=!0),(!b.shield||b.out)&&(S=!1),b.ram>A+.01&&(E=b.fury?.72:1.8),A=b.ram,T.visible=!!(S||b.fury||b.hit>.28)&&!b.out,T.visible&&(T.material.color.setHex(b.hit>.28?16751927:b.fury&&(!S||Vt(v*5)>0)?16724e3:2018047),T.material.opacity=.76+.21*Vt(v*9.5)),d(b.hp,v,b.v),m.update(b,_),g(b,_);for(let{head:D,shaft:w,d:R}of l){let O=b.dir===R&&b.ram>E-.46?2.6*Vt((E-b.ram)*6.82):0;D.position.x=R*(.791+O),w.scale.x=.251+O}if(y.visible=!!b.boost&&!b.out,y.visible){let D=y.material.uniforms;D.time.value=v,D.thrust.value=.86+.26*Re(b.v/78,0,1)+(b.nitro>0?.12:0)}x.update(b,_,I)}}}var{sin:As,cos:go,PI:Fp,max:M5,min:_S}=Math,cf=2*Fp;function bS(i){let e=qt(),t=2499110,n=16747275,r=9865850;e.put(new bn(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new wt(.198,.023,6,16),n,0,a*.155,0,Fp/2);for(let c=0;c<10;c++){let l=c*cf/10;e.box(c%2?n:13127692,.235*As(l),.069*a,.235*go(l),.126,.113,.039,0,l,0)}}e.put(new wt(.248,.012,6,16),16771968,0,0,0,Fp/2);let s=new Et({vertexColors:!0,roughness:.36,metalness:.32}),o=new yn(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(kt),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function SS(i){let e=new ki().copy(new Xt(2,2)),t=2600,n=f=>{let d=new vn(new Float32Array(t*4),4);return d.setUsage(kt),e.setAttribute(f,d),d},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new Tt({transparent:!0,depthWrite:!1,side:_t,vertexShader:`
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
   }`}),c=new ot(e,a);c.frustumCulled=!1,c.visible=!1,c.renderOrder=7,i.add(c);let l=0;function u(f,d,x,y,m,p,M,T,g){l>=t||T<.01||(r.setXYZW(l,f,d,x,M),s.setXYZW(l,y,m,p,T),o.setXYZW(l++,g.r,g.g,g.b,1))}function h(){if(c.visible=l>0,e.instanceCount=l,l)for(let f of[r,s,o])f.clearUpdateRanges(),f.addUpdateRange(0,l*4),f.needsUpdate=!0;l=0}return{segment:u,flush:h}}function Jg(i){let e=bS(i),t=new Rt,{segment:n,flush:r}=SS(i),s=new We(16738568),o=new We(16760103),a=new We(8659455),c=new We(11953663);function l(x,y){let m=x.tx-x.ox,p=x.ty-x.oy,M=x.ts-x.os,T=x.ox+y*m,g=x.oy+y*p+20*y*(1-y),v=-x.os-y*M;t.position.set(T,g,v),t.rotation.set(13*y,7*y+x.i,9*y),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let S=T,E=g,A=v;for(let _=1;_<=15;_++){let I=y-_*.009;if(I<0)break;let D=x.ox+I*m,w=x.oy+I*p+20*I*(1-I),R=-x.os-I*M;if(n(S,E,A,D,w,R,.25-.009*_,1-_/16,_<5?o:s),_%2===0){let O=I*54+x.i;n(D,w,R,D+As(O)*.2,w+.22*go(O),R+.27,.048,1-_/16,o)}S=D,E=w,A=R}let b=1.24+2*(1-y);for(let _=0;_<=36;_++){let I=cf*(_/36+y*.19),D=x.tx+b*As(I),w=-x.ts+b*go(I),R=ye(D,-w)+.13;_%9>0&&n(S,E,A,D,R,w,.12,.66+.24*As(y*35),s),S=D,E=R,A=w}}function u(x,y){let m=25*(1-(1-y)**2),p=1-y*y,M,T,g;for(let v=0;v<=88;v++){let S=cf*v/88,E=x.ox+m*As(S),A=-x.os+m*go(S),b=ye(E,-A)+.43+.21*go(23*S+y*39)+.12*As(33*S-y*27);v&&(n(M,T,g,E,b,A,.44,p,a),n(M,T+.18,g,E,b+.18,A,1.79,p*.21,c)),M=E,T=b,g=A}}function h(x,y,m){let p=Math.floor(y*21)+x.i*107;for(let M=0;M<3;M++){let T,g,v;for(let S=0;S<=10;S++){let E=p*19+S*9+M*8,A=1.37+.21*go(E*5.54),b=S/10*2.74+M*cf/3+p,_=x.x+As(b)*A,I=-x.s+go(b)*A*1.46,D=x.y+1.27+.69*As(E*4.31);S&&n(T,g,v,_,D,I,.116,m,M===2?c:a),T=_,g=D,v=I}}}function f(){e.visible=!1,e.count=0,r()}function d(x,y,m){e.count=0;for(let p of x.list){if(p.jam>0&&!p.out&&!p.reboot&&h(p,x.t,_S(1,p.jam*4)),!p.used)continue;let M=x.t-p.useT;M>=0&&M<.8&&(p.used===1&&e.count<10&&l(p,Re(M/.8,0,1)),p.used===2&&M<.6&&u(p,M/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return f(),{update:d,reset:f}}var{sin:hl,cos:Np,max:Kg,min:MS,exp:TS}=Math;function wS(i){let e=[],t=[];function n(s,o,a,c,l){e.push(...s,...o,...a,...s,...a,...c);for(let u=0;u<6;u++)t.push(l,l,l)}if(i===0){let s=(o,a,c=0)=>[o,c+Kg(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,c]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(c,o+.04),s(c,o),.65),n(s(a,o),s(c,o),s(c,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let c=o===3?-.03:.21;n(s(a,-.21),s(a,c),s(a+.044,c,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,c,-.032),s(a,c),.29)}}else if(i===1){let s=(o,a,c=0)=>{let l=(o-6)*.178;return[.61*hl(l),.55*Np(l)-.36+c,a+(o===12?hl(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,c,l,u,h]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,l),s(o,c,u),s(o+1,c,u),s(o+1,a,l),h)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let c=o[a],l=o[(a+1)%o.length],u=.58+.35*hl(a*.92);e.push(...c,0,-.06*s,0,...l);for(let h=0;h<3;h++)t.push(u,u,u);n(c,l,[l[0],l[1]-.02,l[2]],[c[0],c[1]-.02,c[2]],1)}}let r=new nt;return r.setAttribute("position",new Ke(e,3)),r.setAttribute("color",new Ke(t,3)),r.computeVertexNormals(),r}function jg(i){let e=new Et({vertexColors:!0,side:_t,metalness:.65,roughness:.38}),t=[1,2,10,14].map((f,d)=>{let x=new yn(wS(d),e,f*6);x.instanceMatrix.setUsage(kt),x.frustumCulled=!1,x.visible=!1,x.castShadow=d<2,i.add(x);let y=Array.from({length:x.count},()=>({life:0,axis:new G,quat:new en,color:new We}));return{mesh:x,pool:y,count:f,kind:d}}),n=new en,r=new G(0,1,0),s=new G,o=new G,a=new Rt,c=0;function l(){c=0;for(let{mesh:f,pool:d}of t){f.visible=!1,f.count=0;for(let x of d)x.life=0}}function u(f,d,x,y,m,p,M){let T=M|0,g=0,v=()=>((T=Math.imul(T,1664525)+1013904223|0)>>>0)/4294967296,S=c++%6,E=v()*6.28;for(let{kind:A,count:b,pool:_}of t)for(let I=0;I<b;I++){let D=_[S*b+I],w=A<2,R=E+g++*2.4+v()*.35,O=(w?7+4*v():6+17*v())*m;D.x=f+Np(R)*.82*m,D.z=x+hl(R)*.82*m,D.y=d+v()*.57,D.dx=O*Np(R),D.dz=O*hl(R)-y*(w?.58:.2+.57*v()),D.dy=(w?7.5+v()*5:1.6+v()*17)*m,D.span=m*(A===0?1:A===1?.79+.38*v():A===2?.24+.28*v():.072+.17*v()),D.drag=w?.49:.87+v()*.68,D.spin=w?6+v()*6:10+24*v(),D.quat.setFromAxisAngle(r,R),D.axis.set(v()-.5,v()*.72-.36,v()-.5).normalize(),D.age=0,D.life=(w?5:3)+v()*1.2,D.rest=!1,D.color.setHex(A===0?6511958:g%3===0?p:[3552313,6445651,10065554,2498332][I%4])}}function h(f){for(let{kind:d,mesh:x,pool:y}of t){let m=0;for(let p of y){if(!p.life||(p.age+=f)>=p.life)continue;if(!p.rest&&f>0){let T=TS(-p.drag*f),g=(1-T)/p.drag;p.x+=p.dx*g,p.z+=p.dz*g,p.y+=p.dy*g-4.905*f*f,p.dx*=T,p.dz*=T,p.dy=p.dy*T-9.81*f,p.quat.premultiply(n.setFromAxisAngle(p.axis,p.spin*f));let v=ye(p.x,-p.z);if(p.y<v+.61*p.span){s.set(ye(p.x-.5,-p.z)-ye(p.x+.5,-p.z),1,ye(p.x,-p.z+.5)-ye(p.x,-p.z-.5)).normalize(),o.copy(r).applyQuaternion(p.quat);let S=s.dot(o),E=d===1?.205:d===0?.049:.069,A=v+p.span*(E+.38*Math.sqrt(Kg(0,1-S*S)));if(p.y<=A){p.y=A;let b=p.dx*s.x+p.dy*s.y+p.dz*s.z;b<0&&(p.dx=(p.dx-1.39*b*s.x)*.56,p.dz=(p.dz-1.39*b*s.z)*.56,p.dy=(p.dy-1.39*b*s.y)*.65,p.spin*=-.52,b>-1.55&&(S<0&&o.negate(),p.quat.premultiply(n.setFromUnitVectors(o,s)),p.y=v+p.span*E,p.rest=!0))}}}let M=p.span*MS(1,3*(p.life-p.age));a.position.set(p.x,p.y,p.z),a.scale.setScalar(M),a.quaternion.copy(p.quat),a.updateMatrix(),x.setMatrixAt(m,a.matrix),x.setColorAt(m++,p.color)}x.count=m,x.visible=m>0,m&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0)}}return{burst:u,update:h,reset:l}}var{sin:Jr,cos:Kr,exp:Op,min:Cs,max:fl,PI:Bp}=Math;function ES(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let c=Float32Array.from({length:o*o},r);for(let l=0;l<512*512;l++){let u=l%512*o/512,h=Math.floor(l/512)*o/512,f=u|0,d=h|0,x=(f+1)%o,y=(d+1)%o;u-=f,h-=d,u=u*u*(3-2*u),h=h*h*(3-2*h),e[l]+=a*((1-h)*((1-u)*c[o*d+f]+u*c[o*d+x])+h*((1-u)*c[o*y+f]+u*c[o*y+x]))}}for(let o=0;o<512*512;o++){let a=o%512,c=o-a,l=512*512-1;t[4*o]=Cs(255,e[o]*255),t[4*o+1]=Cs(255,fl(0,128+1190*(e[c+(a+512-1)%512]-e[c+(a+1)%512]))),t[4*o+2]=Cs(255,fl(0,128+1190*(e[o-512&l]-e[o+512&l]))),t[4*o+3]=Cs(255,fl(0,128+430*(e[o-512*6&l]-e[o+512*6&l])))}let s=new yi(t,512,512);return s.wrapS=s.wrapT=Kn,s.generateMipmaps=!0,s.magFilter=rn,s.minFilter=Pn,s.needsUpdate=!0,s}function AS(i){let t=new ki().copy(new Xt(2,2)),n=new vn(new Float32Array(640*4),4).setUsage(kt),r=new vn(new Float32Array(640*4),4).setUsage(kt);t.setAttribute("place",n),t.setAttribute("state",r);let s=new Tt({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new ot(t,s),position:n,data:r,capacity:640}}function CS(){let e=new ki().copy(new Xt(1,1)),t=new vn(new Float32Array(1500*4),4).setUsage(kt),n=new vn(new Float32Array(1500*4),4).setUsage(kt);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new Tt({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:li,vertexShader:`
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
   }`});return{mesh:new ot(e,s),capacity:1500,start:t,velocity:n,clock:r}}function Qg(i){let e=ES(),t=AS(e),n=CS(),r=t.mesh,s=n.mesh,o=jg(i),a=new yn(new Xt(1,1).rotateX(-Bp/2),new Tt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),c=[a,r,s];for(let b of c)b.frustumCulled=!1,i.add(b);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let l=b=>Array.from({length:b},()=>({life:0})),u=l(t.capacity),h=l(16),f=[],d=new We,x=new pt,y=0,m=0,p=0,M=0,T=0,g=!1,v=0;function S(){o.reset(),y=m=p=M=T=v=0,g=!1;for(let b of[u,h])for(let _ of b)_.life=0;for(let b of c)b.visible=!1}S();function E(b,_,I,D=0,w="wreck",R=1,O=6645609){let B=-I,j=w==="wreck",J=j||w==="drum",ge=w==="sand",ie=w==="crash",le=j?1:J?.66:ie?.51:.21,se=R*93211+b*91+I*357|0,ee=()=>((se=Math.imul(se,1664525)+1013904223|0)>>>0)/4294967296,Se=Cs(72,fl(0,D));function he(Z,$,ae,te,ce,Pe,me,z,ke,ne=0,_e=0){let xe=u[ke===4?480+T++%160:m++%480];xe.x=Z,xe.y=$,xe.z=ae,xe.dx=te,xe.dy=ce,xe.dz=Pe,xe.r=me,xe.life=z,xe.jet=_e,xe.heat=ke,xe.t=y+ne,xe.seed=ee()}if(w==="smoke"){for(let Z=0;Z<16;Z++){let $=Z*2.4,ae=Z<5?.32:1.53,te=Z<8?0:(Z-7)*.155;he(b+Kr($)*ae,_+ee()*1.52,B+Jr($)*ae,Kr($)*5.3,.26+ee()*.44,Jr($)*4,2.25+ee()*.83,4-te,4,te)}return}if(J){let Z=ye(b,I),$=h[M++%h.length];$.x=b,$.y=Z+.047,$.z=B,$.t=y,$.life=10,$.size=le*13,$.dx=ye(b+.5,I)-ye(b-.5,I),$.dz=ye(b,I-.5)-ye(b,I+.5),o.burst(b,_,B,Se,le,O,R);for(let ae=0;ae<17;ae++){let te=ae*2*Bp/17,ce=le*(18+ee()*13);he(b,Z+.3,B,Kr(te)*ce,ee()*1.69,Jr(te)*ce,1.62+ee()*1.59,1.24+ee()*.74,-1)}for(let ae=0;ae<19;ae++){let te=ae*2.4,ce=ae>6,Pe=le*(ce?.68:.28),me=2.2+ee()*5,z=(ce?6:2)+ee()*4;he(b+Kr(te)*Pe,_+ee()*.37,B+Jr(te)*Pe,Kr(te)*z*le,me,Jr(te)*z*le-Se*.26,le*(1.83+1.36*ee()),3.2+ee()*1.84,(ce?.99:1.51)+ee()*.54-.084*me,ee()*.131)}for(let ae=0;ae<(j?9:5);ae++){let te=ae*2.4,ce=le*(13+ee()*16),Pe=7+ee()*15;for(let me=0;me<9;me++){let z=.5+me*.069,ke=ce*z;he(b,_,B,Kr(te)*ke,Pe*z,Jr(te)*ke-Se*.32,le*(1.12-.085*me+ee()*.19),.81+ee()*.96,.18+ee()*.63,.018+ee()*.016,1)}}for(let ae=0;ae<13;ae++){let te=ae*2.4;he(b+Kr(te)*le,Z+.27,B+Jr(te)*le,Kr(te)*3,1.97+ee()*2,Jr(te)*3-1,le*(.87+.77*ee()),2.2,.88+.49*ee(),.125*ae)}he(b,_,B,0,1,-Se*.28,8.9*le,.36,3)}else{for(let Z=0;Z<(ie?4:2);Z++)he(b,_,B,(ee()-.5)*6,1+ee()*2,(ee()-.5)*6-Se*.28,le*(1.9+ee()),.38+ee()*.34,ge?-.1:ie?.43:.19);ge||he(b,_,B,0,0,-Se*.54,ie?1.6:.77,.104,3)}for(let Z=0;Z<(J?176:ie?40:ge?0:10);Z++){let $=ee()*2*Bp,ae=(J?9:3)+ee()*(J?29:13),te=p++%n.capacity;n.start.setXYZW(te,b,_,B,y);let ce=J&&Z%4===0;n.velocity.setXYZW(te,Kr($)*ae*(ce?.31:1),(ee()-.13)*(ce?10:J?24:10),(Jr($)*ae-Se*.44)*(ce?.31:1),ce?1.5+ee()*1.4:(J?.37:.14)+ee()*(J?.93:.27)),g=!0,v=fl(v,y+(J?2.91:.42))}}function A(b,_){y+=b,n.clock.value=y;let I=_.position;f.length=0;for(let w of u){let R=y-w.t;if(!w.life||R<0||R>=w.life)continue;let O=(1-Op(-3.6*R))*.278;w.px=w.x+w.dx*O+R*R*(w.heat===4?.047:.42),w.pz=w.z+w.dz*O,w.py=w.y+w.dy*(w.heat<0||w.jet?O:R*.71+.29*O),w.jet&&(w.py+=.51*R-.24*R*R),w.distance=(I.x-w.px)**2+(I.y-w.py)**2+(I.z-w.pz)**2,f.push(w)}f.sort((w,R)=>R.distance-w.distance);let D=0;for(let w of f){let R=y-w.t,O=R/w.life,B=w.heat===3,j=w.r*(B?.82+O:.21+.66*(1-Op(-12*R))+.54*O),J=B?(1-O)**2:w.heat===4?.86*(1-O**6):.96*(1-O*O)*(w.heat<0?.79:1),ge=w.heat>=3||w.heat<0?w.heat:w.heat*(1-Cs(1,R*(w.jet?1.71:.827)))**1.15;t.position.setXYZW(D,w.px,w.py,w.pz,j),t.data.setXYZW(D++,ge,R,w.seed,J)}r.geometry.instanceCount=D,r.visible=D>0,D&&(t.position.needsUpdate=t.data.needsUpdate=!0),g&&(s.geometry.instanceCount=Cs(n.capacity,p),n.velocity.needsUpdate=n.start.needsUpdate=!0,g=!1),s.visible=y<v,D=0,o.update(b);for(let w of h){let R=y-w.t;if(!w.life||R>=w.life)continue;let O=w.size;x.set(O,0,0,w.x,O*w.dx,1,O*w.dz,w.y,0,0,O,w.z,0,0,0,1),a.setMatrixAt(D,x),a.setColorAt(D++,d.setRGB(Op(-R*3.4),Cs(1,w.life-R),0))}a.count=D,a.visible=D>0,D&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:S,burst:E,update:A}}var zn=G,pl=1/120,Wa=2567477,Oi=1053206,Xa=1841945,lf=12039341,xo=5264481,Mr=16737552,zp=16772038,RS=332580,nx=[];function Hp(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new We(e),a=new Float32Array(s.attributes.position.count*3);for(let c=0;c<a.length;c+=3)o.toArray(a,c);s.setAttribute("color",new rt(a,3)),nx.push(s)}function tn(i,e,t,n,r,s,o){Hp(new bn(1,12,8).scale(r,s,o),i,e,t,n)}function Tr(i,e,t,n,r,s,o,a=0){Hp(new ci(r,s,o).rotateZ(a),i,e,t,n)}function fn(i,e,t,n,r,s=1,o=1){Hp(new ys(t,n,r,12).scale(s,1,o),i,0,e,0)}function qa(){return za(nx.splice(0))}function PS(){fn(Wa,.05,.221,.162,.48,1,.755),tn(Wa,0,.211,0,.223,.139,.158),tn(Oi,0,-.185,0,.192,.146,.139),fn(Xa,-.11,.187,.194,.088,1,.78),fn(xo,.276,.186,.219,.083,1,.75),fn(Oi,.343,.116,.154,.105,1,.94),Tr(Xa,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Tr(xo,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])tn(Mr,.202*o,.256,.006,.114,.101,.127),tn(Oi,.208*o,.231,.012,.114,.085,.128),Tr(Mr,o*.105,.1,-.147,.056,.41,.031,-o*.257),Tr(Mr,o*.102,.117,.151,.053,.396,.036,-o*.275),Tr(lf,o*.106,.067,-.17,.072,.055,.014),Tr(lf,o*.145,.26,.168,.044,.038,.011),Tr(Oi,o*.169,-.131,0,.065,.12,.158);Tr(lf,0,-.107,-.145,.083,.075,.025);let i=qa();tn(zp,0,.005,0,.156,.173,.17),tn(Oi,0,-.112,0,.131,.056,.148),tn(Mr,0,-.081,-.046,.156,.07,.167),tn(RS,0,.012,-.066,.164,.088,.147),tn(4093333,0,.048,-.109,.138,.018,.101),tn(Oi,0,.064,-.056,.171,.028,.163),Tr(Oi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])tn(Oi,o*.151,.008,-.035,.025,.044,.041),tn(lf,o*.164,.008,-.035,.018,.025,.023),tn(Mr,o*.069,.011,.071,.043,.16,.094);let e=qa();fn(Wa,0,.093,.074,.304),fn(Mr,.082,.099,.096,.095),fn(zp,.02,.089,.087,.021),tn(Xa,0,-.15,0,.087,.086,.085);let t=qa();fn(Wa,0,.081,.058,.294),fn(xo,.038,.086,.076,.149),fn(Mr,-.063,.076,.073,.038),fn(Oi,-.105,.069,.071,.05),tn(Oi,0,-.196,0,.071,.096,.067),tn(Mr,0,-.178,.036,.063,.066,.036),tn(Oi,0,-.197,-.053,.05,.049,.039);let n=qa();fn(Wa,0,.119,.092,.43,1,1.055),fn(xo,.038,.12,.109,.143),fn(Mr,-.063,.108,.105,.031),tn(Xa,0,-.206,0,.1,.108,.106),tn(xo,0,-.203,-.067,.096,.107,.065);let r=qa();fn(Wa,0,.093,.065,.42),fn(Xa,-.061,.096,.071,.302),fn(zp,.081,.101,.099,.029),fn(Mr,.042,.099,.098,.035);for(let o of[-.02,-.092])fn(xo,o,.092,.088,.023);tn(Xa,0,-.215,-.053,.087,.082,.155),Tr(Oi,0,-.265,-.053,.157,.046,.284),tn(xo,0,-.211,-.152,.082,.054,.069);let s=qa();return[i,e,t,n,r,s,t,n,r,s]}var Qr=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],ix=[];function Mi(i,e,t,n=t){ix.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)Mi(i,e,new zn(...Qr[i]).distanceTo(new zn(...Qr[e])));for(let i=0;i<2;i++){Mi(i,4,.312,.325),Mi(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,c)=>{let l=new zn(s,o,a).setLength(c).add(new zn(...Qr[r]));Mi(r,Qr.length,c),Qr.push(l.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),Mi(i,t+1,.235,.586),Mi(i+2,t+3,.33,.849),Mi(1-i,t,.398,.751),Mi(i,t+2,.537,.918),Mi(3-i,t+2,.36,.687),Mi(4,t+1,.219,2),Mi(4,t,.218,2)}Mi(7,11,.211,1.19);Mi(8,12,.196,1.91);var IS=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],uf=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],Dn=new zn,Ya=new zn,$a=new zn;function DS(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];Dn.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(Dn),r.y-=18.8*pl*pl}for(let n=0;n<6;n++){for(let[r,s,o,a]of ix){let c=e[r],l=e[s],u=Dn.subVectors(c,l).length();if(u<1e-8||u>=o&&u<=a)continue;let h=(Re(u,o,a)/u-1)/(uf[r]+uf[s]);c.addScaledVector(Dn,h*uf[r]),l.addScaledVector(Dn,-h*uf[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,c=ye(o,a),l=c+IS[r]-s.y;if(l<=0)continue;$a.set(c-ye(o+.08,a),.08,c-ye(o,a-.08)).normalize(),Dn.subVectors(s,t[r]);let u=Math.min(0,Dn.dot($a));s.addScaledVector($a,Math.min(l,.24)*$a.y),Dn.addScaledVector($a,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(Dn).addScaledVector($a,u*.24)}}}var dl=new zn,jr=new zn,hf=new zn,Vp=new zn,Gp=new zn,ex=new pt;function tx(i){let{p:e,group:t}=i,n=t.children;Vp.lerpVectors(e[0],e[1],.5),Gp.lerpVectors(e[2],e[3],.5),dl.subVectors(e[1],e[0]).normalize(),jr.subVectors(Vp,Gp).normalize(),hf.crossVectors(dl,jr).normalize(),dl.crossVectors(jr,hf).normalize(),n[0].position.lerpVectors(Vp,Gp,.542),n[0].quaternion.setFromRotationMatrix(ex.makeBasis(dl,jr,hf)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){jr.subVectors(e[o],e[a]).normalize(),Ya.crossVectors(jr,hf),Ya.lengthSq()<.01&&Ya.crossVectors(jr,dl),Ya.normalize(),Dn.crossVectors(Ya,jr),n[s].quaternion.setFromRotationMatrix(ex.makeBasis(Ya,jr,Dn)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function rx(i){let e,t=[];function n(){e??=PS();let a=new Qt;a.name="Rally driver";let c=new Et({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let l of e){let u=new ot(l,c);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:c,p:Qr.map(()=>new zn),old:Qr.map(()=>new zn)}}function r(){for(let a of t)a.group.visible=!1}function s(a,c,l,u,h,f,d){let x=t.find(M=>!M.group.visible);x||(t.length<10?(x=n(),t.push(x)):x=t.reduce((M,T)=>M.age>T.age?M:T)),x.age=x.acc=0,x.group.visible=!0,x.material.opacity=1,x.material.color.setHex(d??16777215).lerp(new We(16777215),.81);let y=f&1?1:-1,m=new zn((f&4?-1:1)*(5.8+f%11*.127),y*2.9,-y*4.71),p=new zn(y*9.4+Re(h,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let M=0;M<Qr.length;M++){let T=x.p[M].fromArray(Qr[M]);Dn.crossVectors(m,T).add(p),(M===6||M===10)&&(Dn.y+=3,Dn.x+=(M===6?-1:1)*1.48),(M===8||M===12)&&(Dn.y-=1.33,Dn.z+=M===8?-2:2),T.x+=a+y*.426,T.y+=c+1.65,T.z-=l,x.old[M].copy(T).addScaledVector(Dn,-pl)}tx(x)}function o(a){if(!(a<=0)){for(let c of t)if(c.group.visible){if(c.age+=a,c.age>4.3){c.group.visible=!1;continue}for(c.material.opacity=Re((4.3-c.age)*2,0,1),c.acc+=Math.min(a,.25);c.acc>=pl;)DS(c),c.acc-=pl;tx(c)}}}return{launch:s,update:o,reset:r}}function sx(i){let e=Qg(i),t=rx(i),n=Jg(i),r=new qc(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,c=0,l=new en,u=new G;function h(){o=[],a=0,c=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function f(p,M,T,g,v){let S=v/(1+.05*g);S>r.intensity&&(r.position.set(p,M,-T),r.intensity=S),c=Math.max(c,Math.min(1,S/310)/(1+g*.06))}function d(p,M,T,g){for(s=p,r.intensity*=Math.exp(-g*6),c*=Math.exp(-g*6.5);a<p.spent.length;a++){let v=xt[p.spent[a]],S=Math.hypot(v.x-M.x,v.s-M.s);if(S>112)continue;let E=ye(v.x,v.s)+.74;e.burst(v.x,E,v.s,0,"drum",v.id+207,14498067),f(v.x,E+1.1,v.s,S,224)}for(let v of p.list){let S=o[v.i]??={round:0,wreck:0,hit:0},E=T[v.i],A=Math.hypot(v.x-M.x,v.s-M.s),b=Ji[p.series||0][v.model].color;if(v.det&&(S.det||0)<v.det&&Math.hypot(v.tx-M.x,v.ts-M.s)<115&&(e.burst(v.tx,v.ty,v.ts,0,"wreck",v.i*3041+v.det,15307558),f(v.tx,v.ty+1.56,v.ts,Math.hypot(v.tx-M.x,v.ts-M.s),346)),S.det=v.det,v.exploded>(S.exploded||0)){let _=Math.hypot(v.ex-M.x,v.es-M.s);_<120&&(e.burst(v.ex,v.ey,v.es,0,"wreck",v.i*137+v.exploded,16742935),f(v.ex,v.ey+1.4,v.es,_,330))}if(S.exploded=v.exploded,v.fogT>=0&&v.fogT!==S.fog&&A<110&&p.t-v.fogT<4&&e.burst(v.fx,ye(v.fx,v.fs)+.75,v.fs,0,"smoke",v.i*471+v.use,3421751),S.fog=v.fogT,S.round<v.round&&A<100&&jt(v.model)==="rocket")f(v.rx,v.ry,v.rs,A,39);else if(S.round<v.round&&A<100){let _=v.target>=0?p.list[v.target]:null;if(_){let I=_.x+Math.sin(v.round*14)*.56,D=_.s-1.82;e.burst(I,_.y+1.07+.23*Math.sin(v.round*2),D,_.v,"hit",v.round,b)}else if(v.target===-1){let I=v.x+v.dx,D=v.s+v.beam,w=ye(I,D);v.y+1.91+v.dy<w+.25&&e.burst(I,w+.08,D,0,"sand",v.round,b)}A<18&&f(v.x+(v.round%2?1:-1)*.86,v.y+1.73,v.s+2.3,A,7)}if(S.wreck<v.wreck&&A<160&&(v.reboot||v.out)){let _=113*v.i+244*v.wreck+Math.round(v.s*3);E.update(v,0,p.t);let I=_&1?1:-1;S.toss={x:v.x,y:v.y,s:v.s,age:0,v:v.launchV*Math.cos(v.yaw),vx:v.launchX,sign:I,base:E.group.quaternion.clone()},e.burst(v.x,v.y+1,v.s,v.launchV,"wreck",_,b),t.launch(v.x,v.y,v.s,v.launchV,v.launchX,_,b),f(v.x,v.y+1.85,v.s,A,462)}else v.hit>S.hit+.22&&A<80&&!v.out&&!v.reboot&&v.event!==3&&e.burst(v.x,v.y+.7,v.s+1.17,v.v,"crash",v.i+Math.floor(p.t*16),b);S.hit=v.hit,S.wreck=v.wreck,S.round=v.round,!v.out&&!v.reboot&&(S.toss=null)}}function x(p,M,T){let g=o[p.i].toss;if(!g||g.age>=3.5)return!1;let v=g.age=Math.min(3.5,g.age+T),S=(1-Math.exp(-v*1.78))*.39,E=g.x+S*(g.vx-9*g.sign),A=g.s+S*g.v,b=ye(E,A),_=v<1.16?7.6*v*(1.16-v):v<1.66?5.7*(v-1.16)*(1.66-v):0,I=Math.PI*Math.min(1,v/.99)+.32*Math.sin((v-.99)*12)*Math.exp(-3*Math.abs(v-.99)),D=b+Math.max(0,g.y-b)*(1-Re(v*2,0,1))+_+.92+.27*Math.abs(Math.sin(I));return l.setFromEuler(M.group.rotation.set(-.46*Math.sin(Math.min(v/1.45,1)*Math.PI),-g.sign*S*2,g.sign*I,"YXZ")),M.group.quaternion.copy(g.base).multiply(l),u.set(0,.92,0).applyQuaternion(M.group.quaternion),M.group.position.set(E,D,-A).sub(u),M.group.visible=M.shade.visible=!0,M.shade.position.set(E,b+.06,-A),M.shade.material.opacity=.63/(1+_),v>=1.16&&!g.contact&&(g.contact=!0,e.burst(E,b+.42,A,0,"crash",p.i,7957847)),g.cx=E,g.cy=D,g.cs=A,!0}function y(p,M,T){let g=o[p.i]?.toss;if(!g)return!1;let v=g.age,S=Re(v*1.6,0,1),E=g.cx+g.sign*(6.5+S*8.5),A=g.cs-12.8+S*17+Math.min(v,1.9)*2.6;return M.position.set(E,Math.max(ye(E,A)+1.4,g.cy+3.4),-A),T.set(g.cx+g.sign*Math.min(v*5,3.5),g.cy+.94,-g.cs-1.4),!0}function m(p,M){n.update(s,p,M),e.update(p,M),t.update(p)}return{reset:h,step:d,tumble:x,follow:y,update:m,get shake(){return c}}}function LS(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new _s(e.map(s=>new Be(...s)),32),n=new Tt({uniforms:i,vertexShader:`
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
   }`}),r=new yn(t,n,48);return r.castShadow=!0,r}function US(i){let e=new ki().copy(new Xt(1,1)),t=1392;e.setAttribute("source",new vn(new Float32Array(t*4),4)),e.setAttribute("kind",new vn(new Float32Array(t),1));let n=new Tt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new ot(e,n);return r.renderOrder=3,r}function kS(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,c,l){a*=l/t,c*=l/t;let u=a|0,h=c|0,f=u+1&l-1,d=h+1&l-1,x=a-u,y=c-h;return x*=x*(3-2*x),y*=y*(3-2*y),(n[h*t+u]*(1-x)+n[h*t+f]*x)*(1-y)+(n[d*t+u]*(1-x)+n[d*t+f]*x)*y}for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=(a*t+c)*4;r[l]=255*(.51*s(c,a,8)+.26*s(c,a,16)+.14*s(c,a,32)+.06*s(c,a,64)+.03*s(c,a,128)),r[l+1]=255*s(c,a,64),r[l+2]=255*e(),r[l+3]=255*(.7*s(c,a,16)+.3*s(c,a,32))}let o=new yi(r,t,t);return o.wrapS=o.wrapT=Kn,o.generateMipmaps=!0,o.magFilter=rn,o.minFilter=Pn,o.needsUpdate=!0,o}function FS(i){let e=new Tt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new yn(new Xt(4,4).rotateX(-Math.PI/2),e,48)}function ox(i){let e={clock:{value:0},noiseMap:{value:kS()}},t=LS(e),n=US(e),r=FS(e);for(let c of[t,n,r])c.frustumCulled=!1,i.add(c);let s=[];function o(c,l,u){for(let h=0;h<u;h++){let f=c+(h===2?-.82:h===1?.91:0),d=ut(f)+l*(Ot(f)+.5+(h===1?.37:h===2?.72:0)),x=ye(d,f),y=3.85*Math.sin(d*17.3+f*.8),m=new pt().makeRotationY(y).setPosition(d,x,-f),p=ye(d+.5,f)-ye(d-.5,f),M=ye(d,f-.5)-ye(d,f+.5),T=new pt().set(1,0,0,d,p,1,M,x+.055,0,0,1,-f,0,0,0,1);s.push({x:d,y:x,s:f,seed:y,drum:m,spill:T})}}for(let c of[6,28,43,57.5,102,125,173])o(c,-1,c===6||c===102?3:2);for(let c of[14.25,32,42,80,124,185])o(c,1,c===14.25?3:2);for(let c=298;c<Wt;c+=Math.round(145+55*Math.sin(c*8)))Math.abs(c-Math.round(c/1e3)*1e3)>25&&o(c,c%2?1:-1,c%3===1?3:2);for(let c=1e3;c<=Wt;c+=1e3)for(let l of[-1,1])o(c-4,l,2);s.sort((c,l)=>c.s-l.s);let a=-1/0;return(c,l,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(l.s-a)<8)return;a=l.s;let h=0,f=0,{source:d,kind:x}=n.geometry.attributes;for(let y of s){let{x:m,y:p,s:M,seed:T,drum:g,spill:v}=y;if(!(M<l.s-46)){if(M>l.s+168)break;t.setMatrixAt(h,g),r.setMatrixAt(h,v),h++;for(let S=-12;S<=16;S++)d.setXYZW(f,m,p+.99,-M,T),x.setX(f++,S)}}t.count=r.count=h,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=f,d.needsUpdate=x.needsUpdate=!0}}var{sin:ts,cos:Rs,PI:zi,abs:NS,max:H5,min:ax}=Math,Bi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},OS={4:Bi.nitro,5:Bi.repair,6:Bi.shield,7:Bi.fury,11:Bi.bomb,12:Bi.emp,13:Bi.smoke},Vn=1712163,BS=2301983,zS=3222569,es=9407875,vo=4999235,ml=8799273,ff=16759316;function df(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new _n(n);return r.colorSpace=Ut,r.anisotropy=4,r}function VS(){let i=df((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,zi*2),e.fill())}});return i.wrapS=i.wrapT=Kn,new Et({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function GS(i,e){let t=qt(),{box:n,bar:r,put:s}=t;function o(h,f,d,x){n(Vn,h,f,d,x,.22,.046);for(let y=0;y<5;y++)n(ff,h+x*(y-2)*.188,f,d+.027,x*.091,.236,.013,0,0,-.48)}function a(h,f,d,x,y,m,p=0,M=0){s(new wt(x,y,6,24),m,h,f,d,p,M)}if(i==="tires"){for(let h=0;h<3;h++){let f=h===2?.07:h===0?-.52:.53,d=h===2?.83:.23,x=h===2?.04:-.11,y=h===2?.57:zi*.5;a(f,d,x,.374,.156,BS,y);for(let m=0;m<20;m++){let p=2*zi*m/20,M=Rs(p)*.52,T=ts(p)*.52,g=new en().setFromEuler(new On(y,0,p));s(new ci(.057,.111,.225),zS,f+M,d+T*Rs(y),x+T*ts(y),g)}a(f,d-.102*ts(y),x+.102*Rs(y),.295,.019,vo,y)}o(0,.29,.473,1.86);for(let h of[-1,1])n(ml,.76*h,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let h=0;h<2;h++){let f=h===0?-.48:.46,d=h===0?-.17:.09,x=h===0?1.23:1.07;r(h===0?12334876:13976593,.419,[f,0,d],[f,x,d],24);for(let y of[.04,x*.31,x*.68,x-.02])a(f,y,d,.42,.023,vo,zi*.5);r(16768925,.422,[f,x*.38,d],[f,x*.61,d],24),r(Vn,.083,[f+.21,x,d],[f+.21,x+.036,d],10),n(Vn,f,.49*x,d+.428,.212,.212,.02,0,0,zi*.25),n(ff,f,.49*x,d+.442,.162,.162,.015,0,0,zi*.25),n(Vn,f,.51*x,d+.455,.042,.11,.012),n(Vn,f,.423*x,d+.455,.04,.034,.012);for(let y=0;y<12;y++)n(y%2?ml:vo,f+.36*ts(y*.21),x*.21+.024*y,d+.415*Rs(y*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(ml,0,.46,0,1.48,.71,1.02,.04,0,.03),n(Vn,0,.19,.04,1.78,.23,1.13),n(vo,0,.77,0,1.61,.18,1.12);for(let h of[-1,1]){n(Vn,.52*h,.92,0,.56,.29,1.11,0,0,-.34*h);for(let f=0;f<4;f++){let d=f*.25-.39;r(es,.074,[.57*h,1.03,d],[.96*h,.69,d],8),r(vo,.077,[.96*h,.69,d],[.92*h,.41,d],8),r(Vn,.053,[.34*h,.78,d],[.34*h,1.18,d],8),r(ml,.109,[.34*h,1.18,d],[.34*h,1.21,d],8)}for(let f=0;f<6;f++)n(f%2?es:Vn,.52*h,.75+f*.045,.578,.49,.027,.14,0,0,-.34*h)}for(let[h,f,d]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,d,[h,f,.51],[h,f,.646],16),a(h,f,.655,d-.021,.018,es),r(es,d*.32,[h,f,.66],[h,f,.705],8);r(ml,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(vo,0,2,0,.08,4.28,.083),n(Vn,0,.27,0,.18,.61,.18),n(ff,0,.55,0,.19,.102,.19),n(es,0,4.17,0,1.23,.045,.075);else{let h=Bi[i],f=i==="smoke"||i==="emp"||i==="bomb";if(n(Vn,0,.54,0,1.48,.94,1.11),f){n(3490643,0,.574,0,1.46,.612,1.192);for(let d of[-1,1]){r(es,.027,[.352*d,1.09,0],[.352*d,1.24,0]);for(let x=0;x<3;x++)n(h,.66*d,.429+x*.093,.627,.134,.05,.025,0,0,d*.25);for(let x of[.253,.848])n(h,0,x,.614*d,1.068,.039,.026)}r(Vn,.04,[-.37,1.237,0],[.37,1.237,0])}n(h,0,.58,0,1.55,.71,1.165),n(vo,0,1.06,0,1.55,.124,1.14);for(let d of[-1,1]){n(Vn,0,.55,.586*d,.94,.538,.042),n(Vn,.767*d,.548,0,.09,.56,.68);for(let x of[-1,1])n(Vn,.65*d,.556,.5*x,.242,1.11,.24),n(es,.65*d,.873,.607*x,.146,.21,.054),r(es,.039,[d*.637,.238,.6*x],[d*.637,.238,.646*x],6);for(let x=-2;x<=2;x++)n(es,.627*d,1.15,x*.17,.165,.068,.112);n(Vn,0,.545+.484*d,0,1.625,.128,1.235)}}let c=t.finish(e).geometry,l=c.attributes.position,u=new Float32Array(l.count*2);for(let h=0;h<l.count;h++)u[2*h]=l.getX(h)+l.getZ(h)*.43,u[2*h+1]=l.getY(h)+l.getZ(h)*.69;return c.setAttribute("uv",new rt(u,2)),c}function HS(i){let e="#"+(Bi[i]??ff).toString(16).padStart(6,"0");return df(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,c],l)=>l?t.lineTo(a,c):t.moveTo(a,c)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*zi),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,c,l)=>{t.fillStyle=l,t.beginPath(),t.arc(o,a,c,0,2*zi),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?zi:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*zi),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function WS(i,e,t,n=!1){let r=new yn(e,t,64);return r.instanceMatrix.setUsage(kt),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function XS(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new nt;o.setAttribute("position",new rt(t,3)),o.setAttribute("color",new rt(n,3));let a=new Bc(o,new pa({vertexColors:!0,transparent:!0,depthWrite:!1,blending:li}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let c;return(l,u,h)=>{l!==c&&(c=l,r.length=0,s.clear());for(let d of l.list){let x=s.get(d.i)||[0,0],y=d.flash||0,m=d.hit||0;if(!l.test&&NS(d.s-u.s)<70&&(y>x[0]+.15||m>x[1]+.08)){let p=y>x[0]&&OS[d.event]||16747044;for(let M=0;M<42&&r.length<210;M++){let T=M%2?1:-1,g=Math.random;r.push({x:d.x+T*.92,y:d.y+.47+g()*.8,z:-d.s-.53,dx:T*(1+g()*10)+d.vx,dy:1+g()*9,dz:-d.v*(.32+g()*.81)+g()*6,life:.2+g()*.4,c:new We(M%4?p:16776416)})}}s.set(d.i,[y,m])}let f=0;for(let d=0;d<r.length;d++){let x=r[d];if(x.life-=h,x.dy-=h*20,x.life<=0)continue;r[f]=x;let y=.006+.009*ax(1,x.life*5);x.x+=x.dx*h,x.y+=x.dy*h,x.z+=x.dz*h;let m=ax(1,x.life*5);t.set([x.x,x.y,x.z,x.x-x.dx*y,x.y-x.dy*y,x.z-x.dz*y],f*6),n.set([x.c.r*m*3,x.c.g*m*3,x.c.b*m*3,x.c.r*m*.1,x.c.g*m*.1,x.c.b*m*.1],f*6),f++}r.length=f,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function cx(i){let e={},t={},n=[],r=VS(),s=new Xt(1,1),o=(p,M,T=!1)=>{let g=WS(i,p,M,T);return n.push(g),g};for(let p of["tires","barrel","wreck","jump",...Object.keys(Bi)])e[p]=o(GS(p,r),r,!0);for(let p of["jump","danger",...Object.keys(Bi)])t[p]=o(s,new Jt({map:HS(p),alphaTest:.37,side:_t}));let a=df((p,M)=>{let T=p.createLinearGradient(0,0,M,0);for(let[v,S]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])T.addColorStop(v,"rgba(255,255,255,"+S+")");p.fillStyle=T,p.fillRect(0,0,M,M),p.globalCompositeOperation="destination-in";let g=p.createLinearGradient(0,0,0,M);g.addColorStop(0,"#fff0"),g.addColorStop(1,"#ffff"),p.fillStyle=g,p.fillRect(0,0,M,M)}),c=df((p,M)=>{let T=p.createRadialGradient(M/2,M/2,0,M/2,M/2,M/2);T.addColorStop(0,"#fff"),T.addColorStop(.39,"#ffffff6b"),T.addColorStop(.65,"#ffffff21"),T.addColorStop(1,"#ffffff00"),p.fillStyle=T,p.fillRect(0,0,M,M)});function l(p,M){return o(s,new Jt({map:p,transparent:!0,opacity:M,blending:li,depthWrite:!1}))}let u=l(c,.85),h=l(a,.91),f=o(s,new Jt({map:c,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d=new Rt,x=new We,y=XS(i);function m(p,M,T,g,v,S=1,E=1,A=0,b=0,_){d.position.set(M,T,g),d.rotation.set(A,v,b,"YXZ"),d.scale.set(S,E,1),d.updateMatrix(),_!==void 0&&p.setColorAt(p.count,x.setHex(_)),p.setMatrixAt(p.count++,d.matrix)}return(p,M,T)=>{for(let g of n)g.count=0;if(y(p,M,T),!p.test){for(let g=M.cursor||0;g<xt.length;g++){let{x:v,s:S,kind:E}=xt[g],A=S-M.s;if(A>196)break;if(A<0||E==="barrel"&&p.spent.includes(g))continue;let b=ye(v,S),_=-Math.atan(oi(S)),I=Bi[E],D=-S,w=Rs(_),R=ts(_),O=Math.atan(ye(v-R*.5,S+w*.5)-ye(v+R*.5,S-w*.5)),B=Math.atan(ye(v+w*.5,S+R*.5)-ye(v-w*.5,S-R*.5));m(e[E],v,b,D,_,1,1,O,B),m(f,v,b+.048,D,_,3.65,2.72,-zi*.5+O,B);let j=Math.atan2(M.x-v,A+9),J=Re((A-30)/95,0,1),ge=Re(A/9,.035,1);if(I){let ie=1+.09*ts(p.t*6.3+g),le=2.61+J*1.16,se=(1.44+J*1.5)*ge;m(h,v,b+1.05+3.6*ge,D,j,1.62*ie*ge,7.2*ge,0,0,I),m(u,v,b+le,D,j,se*2.9*ie,se*2.9*ie,0,0,I),m(t[E],v+.15*ts(j),b+le,D+.15*Rs(j),j,se,se),m(u,v,b+.075,D,_,4.5,4,-zi*.5+O,B,I),m(t[E],v+.654*ts(_),b+.547,D+.654*Rs(_),_,.522,.522)}else{let ie=(.92+1.32*J)*ge;m(t.danger,v,b+1.98+J*.78,D,j,ie,ie)}}for(let[g,,v]of Zn){let S=g-v*.57;if(!(S<M.s-12||S>M.s+212))for(let E of[-1,1]){let A=ut(S)+E*(Ot(S)+.38),b=ye(A,S),_=-Math.atan(oi(S-27))-.18*E;m(e.jump,A,b,-S,_),m(t.jump,A+.068*ts(_),b+2.82,-S+.068*Rs(_),_,1.32,2.64)}}}for(let g of n)g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0))}}var{min:qS,max:Ka,abs:Ti,sin:Kt,cos:lr,PI:mf}=Math,Vi=i=>(i=Re(i,0,1),i*i*(3-2*i)),Za=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function YS(){let e=Za(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,c){o*=c/512,a*=c/512;let l=o|0,u=a|0,h=Vi(o-l),f=Vi(a-u),d=c-1,x=l&d,y=l+1&d,m=(u&d)*32,p=(u+1&d)*32;return(n[m+x]*(1-h)+n[m+y]*h)*(1-f)+(n[p+x]*(1-h)+n[p+y]*h)*f}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let c=(o*512+a)*4,l=r(a,o,4),u=r(a,o,16),h=r(a,o,32),f=(o*22+a*4)*mf*2/512+l*14+u*1.3+h*.62,d=(o*19+a*7)*mf*2/512+l*11+u*2.2,x=f+.31*lr(f)+.33*Kt(d-f);t[c]=e()*255,t[c+1]=Re(125+Kt(x)*83+lr(2*x+.7)*25+Kt(d)*27,0,255),t[c+2]=(l*.57+u*.31+h*.12)*255,t[c+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,c=e()*512|0,l=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let h=-4;h<=4;h++)h*h+u*u*1.8<l*l&&(t[4*((c+u&511)*512+(a+h&511))+3]=h+u>.35*l?234:45+90*e())}let s=new yi(t,512,512,jn);return s.wrapT=s.wrapS=Kn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=rn,s.minFilter=Pn,s.needsUpdate=!0,s}var $S=[.963,.963,1.036,.906,.897];function ZS(i){let e=1.42*Kt(.039*i)+.47*Kt(.102*i);return[-2.65+e+.84*Kt(.061*i),2.65+e-.76*Kt(.084*i),-6.02+1.82*Kt(.026*i+.9)+.63*Kt(.124*i+.21),6.13+1.78*Kt(.043*i+2.45)+.74*lr(.112*i),3.6*Kt(.031*i+.17)+.56*lr(.106*i)]}function JS(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,c,l,u)=>Re(128+(t[a+l]-t[c+l])*u,0,255);for(let a=0;a<e;a++)for(let c=0;c<e;c++){let l=4*(a*e+c),u=4*(a*e+(c-1&r)),h=4*(a*e+(c+1&r)),f=4*((a-1&r)*e+c),d=4*((a+1&r)*e+c);n[l]=s(h,u,1,1.43),n[l+1]=s(d,f,1,1.43),n[l+2]=s(h,u,3,.72),n[l+3]=s(d,f,3,.72)}let o=new yi(n,e,e,jn);return o.wrapS=o.wrapT=Kn,o.anisotropy=4,o.minFilter=Pn,o.magFilter=rn,o.generateMipmaps=!0,o.needsUpdate=!0,o}function KS(i){let e=new Et({roughness:.97,vertexColors:!0}),t={value:0},n=JS(i),r=new no().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=mr,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function lx(){let i=[],e=[],t=[],n=new Map;function r(l,u,h,f,d=1){let x=i.length/3,y=n.get(f);return y||(y=new We(f),n.set(f,y)),i.push(l,u,h),e.push(y.r*d,y.g*d,y.b*d),x}function s(l,u,h,f){t.push(l,u,h,l,h,f)}function o(l,u,h,f,d,x=1,y=1){s(r(...l,d,x),r(...u,d,x),r(...h,d,y),r(...f,d,y))}function a(l,u,h,f,d,x,y){let m=l-f/2,p=l+f/2,M=h-x/2,T=h+x/2,g=u+d;o([m,u,T],[p,u,T],[p,g,T],[m,g,T],y,.77),o([p,u,T],[p,u,M],[p,g,M],[p,g,T],y,.77),o([p,u,M],[m,u,M],[m,g,M],[p,g,M],y,.77),o([m,u,M],[m,u,T],[m,g,T],[m,g,M],y,.77),o([m,g,T],[p,g,T],[p,g,M],[m,g,M],y)}function c(l){let u=new nt;u.setAttribute("position",new Ke(i,3)),u.setAttribute("color",new Ke(e,3)),u.setIndex(t),u.computeVertexNormals();let h=new ot(u,l);return h.castShadow=h.receiveShadow=!0,h}return{pt:r,quad:s,panel:o,post:a,finish:c,tri:(l,u,h)=>t.push(l,u,h)}}var Er=[0];for(let i=1;i<=40;i++)Er.push(i*.3);for(let i=1;i<=7;i++)Er.push(12+i*6/7);for(let i=1;i<=72;i++)Er.push(18+i*1.75);for(let i=1;i<=31;i++)Er.push(144+i*2.4);for(let i=1;i<=6;i++)Er.push(218.4+i*3.6);for(let i=1;i<=12;i++)Er.push(240+8*2**i);Er.unshift(...Er.slice(1).reverse().map(i=>-i));function*jS(i,e,t){let n=Er.length,r=e/2,s=new nt,o=n*(r+1),a=new Float32Array(o*3),c=new Float32Array(o*2),l=new Float32Array(o*4),u=new Float32Array(o),h=new Float32Array(o*3),f=new Uint16Array(r*(n-1)*6),d=0;for(let m=0;m<=r;m++){m%10===0&&(yield);let p=i+m*2,M=ut(p),T=Ot(p),g=Ki(p),v=ZS(p),S=p<500?46:1e3*Math.round(p/1e3),E=Ti(p-S)<2.5&&S<=Wt;for(let A=0;A<n;A++){let b=Er[A],_=Ti(b),I=M+b,D=ye(I,p);if(_<T){let O=0;for(let B=0;B<5;B++){let j=Ti(Ti(b-v[B])-$S[B]);O=Ka(O,Vi(1-j/.48)*(B<2?1:.66))}D-=.019*O*Vi(T-_)}let w=m*n+A;for(let O=0;O<4;O++)l[w*4+O]=v[O];u[w]=v[4],a[3*w]=I,a[3*w+1]=D,a[3*w+2]=-p,c[2*w]=b,c[2*w+1]=T;let R=.962+(1-Vi((_-156)/84))*(.052*lr(I*.19+p*.1)+.079*Kt(D*.32+I*.04));if(_>16&&_<178&&g<.95){let O=0;for(let B of[7,17,29]){let j=I+B*.786,J=p+B*.618,ge=ye(j,J)-D;O=Ka(O,Vi((ge/B-.411)/.215))}R*=1-.44*O*Vi((_-16)/12)*Vi((178-_)/60)}if(E){let O=Ti(I-ut(S))-Ot(S)-1.38;R*=1-.64*Vi(1-Math.hypot(O*.57,(p-S)*.48))}if(h[3*w]=(.887-.076*g)*R,h[3*w+1]=(.484+.226*g)*R,h[3*w+2]=(.219+.328*g)*R,m&&A){let O=w-n-1,B=w-n,j=w-1,J=!1;if(_>13&&_<240){let ge=a[O*3+1]+D,ie=a[B*3+1]+a[j*3+1];if(Ti(ge-ie)>.01){let le=2*ye((I+a[O*3])*.5,p-1);J=Ti(ge-le)>Ti(ie-le)}}J?(f[d++]=O,f[d++]=B,f[d++]=j,f[d++]=B,f[d++]=w,f[d++]=j):(f[d++]=O,f[d++]=B,f[d++]=w,f[d++]=O,f[d++]=w,f[d++]=j)}}}yield,s.setAttribute("position",new rt(a,3)),s.setAttribute("uv",new rt(c,2)),s.setAttribute("color",new rt(h,3)),s.setAttribute("grooves",new rt(l,4)),s.setAttribute("skid",new rt(u,1)),s.setIndex(new rt(f,1)),s.computeVertexNormals();for(let m of[0,r]){let p=i+m*2;for(let M=0;M<n;M++){let T=m*n+M,g=a[T*3],v=ye(g-.65,p)-ye(g+.65,p),S=ye(g,p+.65)-ye(g,p-.65),E=1/Math.hypot(v,1.3,S);s.attributes.normal.setXYZ(T,E*v,E*1.3,E*S)}}let x=s.attributes.normal.array;for(let m=0;m<x.length;m+=3){let p=.69*x[m]+.48*x[m+1]-.54*x[m+2],M=Vi((.43-p)/.48);h[m]*=1-.42*M,h[m+1]*=1-.43*M,h[m+2]*=1-.21*M}let y=new ot(s,t);return y.receiveShadow=!0,y}function QS(i){let e=new Hc({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function eM(i,e,t,n,r,s){let a=e()*6,c=[],l=.32+.54*e(),u=.83+.68*e(),h=e()*.42;for(let p=0;p<34;p++){let M=a+2*mf*(p+.34*e())/34,T=e()**4,g=.93+.078*Kt(5*M)+.058*lr(7*M)+e()*.1-.17*T,v=.012*Kt(M*3)+.03*e()-.08*T-h*Vi((.46+Kt(M))*.9);c.push([lr(M)*g,Kt(M)*g*u,v,.91+.15*e()-.51*T])}let f=.43+.19*e(),d=Za(t*713+n*831|0),x=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[f-.11,.9,10703669],[f-.05,.8,8404528],[f,.81,11757121],[f+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],y;for(let p=0;p<x.length;p++){let[M,T,g]=x[p],v=[],S=p>=2&&p<=6?d:e;for(let E=0;E<34;E++){let[A,b,_,I]=c[E],D=T*(1+Ka(0,M)*(l-.66))*(.96+.08*S())*s,w=r*(M+Ka(0,M)**2*_)+.34*(d()-.5);v.push(i.pt(t+A*D,w,n+b*D,g,I*(.84+d()*.32)))}if(p)for(let E=0;E<34;E++){let A=(E+1)%34;i.quad(y[A],y[E],v[E],v[A])}y=v}let m=i.pt(t,r*(.998-h*.2),n,13074515);for(let p=0;p<34;p++)i.tri(y[p],m,y[(p+1)%34])}function ux(i,e,t,n,r,s,o){let c=e()*6,l=s*(.5+e()*.78),u=i.pt(t,n+l,r,o),h;for(let f=0;f<5;f++){let d=c+f*2*mf/5,x=s*(.69+e()*.52),y=lr(d)*x,m=Kt(d)*x,p=i.pt(t+y,n-.31*s,r+m,o,.39);f||(h=p),i.pt(t+.61*y,n+l*(.56+.43*e()),r+.61*m,o,.97+e()*.23)}for(let f=0;f<5;f++){let d=h+f*2,x=h+(f+1)%5*2;i.quad(x,d,d+1,x+1),i.tri(x+1,d+1,u)}}function tM(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,c=s*(.3+.76*e()),l=s*(.05+.84*e()),u=s*(.035+e()*.07),h=lr(a)*l,f=Kt(a)*l,d=o%3?12162891:8943681;i.tri(i.pt(t+h*.16-u,n-.09,r+f*.16,d,.3),i.pt(t+h*.16+u,n-.09,r+f*.16+u,d,.42),i.pt(t+h+.18*c,n+c,r+f,d,1.55))}}var cr=1384744,Ja=16774104,wr=16733964,pf=6709849;function nM(i,e,t){let n=ut(e)+t*(Ot(e)+.3),r=ye(n,e),s=-e,o=(oi(e+16)-oi(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,Ja),i.post(n,r+.79,s,.118,.31,.103,wr),i.post(n,r+.68,s,.111,.11,.105,cr),Ti(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,pf);let a=Math.atan(oi(e-16))+.22*t,c=(l,u,h=0)=>[n+l*lr(a)-h*Kt(a),r+u,s+l*Kt(a)+h*lr(a)];i.panel(c(-1.25,1.02),c(1.25,1.02),c(1.25,2.4),c(-1.25,2.4),Ja),i.panel(c(-1.19,1.08,.012),c(1.19,1.08,.012),c(1.19,2.34,.012),c(-1.19,2.34,.012),cr);for(let l of[-.52,.52]){let u=l+t*.49,h=l+t*.06;i.panel(c(u,1.17,.023),c(h,1.17,.023),c(h-t*.57,1.71,.023),c(u-t*.57,1.71,.023),16763941),i.panel(c(u-t*.57,1.71,.023),c(h-t*.57,1.71,.023),c(h,2.25,.023),c(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,cr);let a=(u,h)=>{let f=Re((u-3.52)*1.42,0,1),d=Re((u-1.21)/3,0,1);return[n+t*(h?.85-f*f*.8:.018),r+u,s+.11*Kt(4*d+e)*h]},c=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],l=[cr,Ja,cr,wr,Ja,wr,wr,wr,wr,wr];for(let u=1;u<c.length;u++){let h=c[u-1],f=c[u];i.panel(a(h,0),a(h,1),a(f,1),a(f,0),l[u-1])}}}function iM(i,e,t){let n=ut(e),r=ye(n,e),s=Ot(e)+1.38,o=Ka(r,ye(n-s,e),ye(n+s,e))+7.35,a=-e;for(let l of[-1,1]){let u=n+l*s,h=ye(u,e)-.13;i.post(u,h-.94,a,1.04,o-h+2.32,.81,cr),i.post(u,h-.94,a,1.39,1.19,1.19,cr),i.post(u,h-.94,a,1.13,1.38,.86,pf),i.post(u,h+.44,a,1.11,.84,.85,wr);for(let f=0;f<3;f++){let d=h+1.54+f*.66;i.panel([u-.51,d,a+.41],[u+.51,d+.41,a+.41],[u+.51,d+.72,a+.41],[u-.51,d+.31,a+.41],Ja)}for(let f of[-1,1])i.post(u+f*.507,h,a+.394,.072,o-h+1.28,.068,10263968);for(let f of[-1,1]){let d=u+l*f*1.39;i.post(d,ye(d,e)-.7,a,.056,o-ye(d,e)+3.4,.056,pf),i.post(d,ye(d,e)-.7,a,.161,.884,.161,cr),i.panel([d,o+1.41,a],[d+l*1.53,o+1.16,a-.43],[d+l*1.53,o+2.11,a-.43],[d,o+2.7,a],f>0?wr:cr)}}i.post(n,o,a,2*s+1.05,1.91,1.04,cr),i.post(n,o-.11,a,2*s+1.05,.12,1.04,wr),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,pf),i.post(n,o-.17,a,2*s+.25,.07,.77,cr);for(let l of[-1,1])for(let u=0;u<7;u++)for(let h=0;h<5;h++)(u+h)%2===0&&i.post(n+l*(s-u*.36),o+.05+h*.36,a+.546,.36,.36,.04,Ja);if(!t.has(e)){let l=document.createElement("canvas");l.width=1024,l.height=128;let u=l.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===Wt?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let h=new _n(l);h.colorSpace=Ut,h.anisotropy=4,t.set(e,new Jt({map:h}))}let c=new ot(new Xt(qS(13.5,2*s-5.3),1.69),t.get(e));return c.position.set(n,o+.945,a+.556),c}function Wp(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,c=7826526,l=12688498,u=Math.floor(n()*(o-2))+1,h=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],f;for(let d=0;d<=o;d++){let x=e+d*s,y=Ot(x)+r+.48*Kt(d*.87),m=ut(x)+t*y,p=-x,M=ye(m,x),T=d===u||d===o,g=.92-.36*n()-(T?.83:0),v=t*(.21*n()+(T?.57:0)),S=h.map(([E,A])=>[m+v*A-t*(E+.08),M+g+A,p+.18*A]);if(T||(i.post(m,M-.81,p,.143,g+1.23,.171,a),i.post(m,M+g+.306,p,.167,.095,.197,l),i.post(m-t*.134,M+g-.034,p,.142,.068,.072,2696997)),d&&d!==u+1){let E=n()>.5;for(let A=1;A<S.length;A++){let b=A===9||A===4?a:E&&A>5?l:c;i.panel(f[A-1],S[A-1],S[A],f[A],b,.64+.31*n(),.75+.33*n())}}f=S}}function rM(i){let e=new Et({vertexColors:!0,roughness:.92,side:_t});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*sM(i,e,t,n,r){let s=lx(),o=Za(38708+i),a=!1,c=lx(),l=Za(i+9476),u=Za(8517+i),h=[],f=Ki(i),d=i<2e3||i>5900&&i<8100,x=Za(11689+i*23);i>=0&&i<Wt&&f<.65&&(i===0?(Wp(c,19,1,x),Wp(c,74,-1,x)):x()<(d?.67:.32)&&Wp(c,i+7+x()*67,x()>.5?1:-1,x));for(let y of[-1,1]){for(let m=0;m<e;m+=12){let p=i+m;p>=0&&p<=Wt&&Ti(p-46)>4&&Ti(p-1e3*Math.round(p/1e3))>3&&nM(c,p,y)}if(yield,f<.5&&o()<(d?.81:.24)){let m=i+o()*e,p=ut(m)+y*(d?164+o()*51:184+o()*65),M=d?41+o()*44:22+o()*26,T=d?2+Math.floor(o()*3):2;for(let g=0;g<T;g++){let v=p+y*o()*25,S=-m+o()*90-45,E=g===0?34+o()*19:14+o()*19;eM(s,o,v,S,M*(1-g*.17)+o()*3,E),a=!0}}for(let m=0;m<48;m++){m%16===0&&(yield);let p=i+l()*e,M=Ot(p)+.78+l()**2*19,T=ut(p)+M*y,g=.11+l()**2*(M<Ot(p)+4?.29:.76);if(m%3===0&&f<.8){let v=2+l()*3;for(let S=0;S<v;S++){let E=T+l()-.5,A=p+l()-.5;tM(c,l,E,ye(E,A)-.045,-A,.15+l()*.77)}}else if(f<.5||l()>.57){let v=1+l()*2.3;for(let S=0;S<v;S++){let E=T+l()-.5,A=p+l()-.5;ux(c,l,E,ye(E,A)-g*.21,-A,g,l()>.42?10049332:12748883),g*=.47}}}}if(f<.7)for(let y=0;y<28;y++){y===14&&(yield);let m=i+u()*e,p=(u()>.5?-1:1)*(Ot(m)-1.73+u()*5.26),M=.047+u()**2*.102,T=5+u()*12;for(let g=0;g<T;g++){let v=m+(u()-.5)*4.3,S=ut(v)+p+u()+u()-1,E=M*(.21+.81*u()**2);ux(c,u,S,ye(S,v)-E*.34,-v,E,u()>.41?9133888:11501914)}}for(let y=Math.ceil(i/1e3)*1e3;y<i+e;y+=1e3)y>=0&&y<=Wt&&h.push(iM(c,y===0?46:y,n));if(yield,a){let y=s.finish(r);y.castShadow=y.receiveShadow=!1,h.push(y),yield}return h.push(c.finish(t)),h}function hx(i){let e=YS(),t=KS(e),n=QS(e),r=rM(e),s=120,o=new Map,a=new Map,c=new Map;function*l(u){let h=u*s,f=yield*jS(h,s,t),d=yield*sM(h,s,r,a,n);return[f,...d]}return(u,h=ut(u))=>{let f=Math.floor(u/s);for(let[y,m]of o)if(y<f-1||y>f+5){for(let p of m)i.remove(p),p.geometry.dispose();o.delete(y)}for(let y of c.keys())(y<f-1||y>f+5)&&c.delete(y);for(let y=f-1;y<=f+5;y++)if(!o.has(y)){c.has(y)||c.set(y,l(y));let m=c.get(y),p=m.next();if(y<=f+2)for(;!p.done;)p=m.next();if(p.done&&(o.set(y,p.value),i.add(...p.value),c.delete(y)),y>f+2)break}let d=h-ut(u),x=Math.sign(d)*Ka(0,Ti(d)-20)*Vi((Ti(d)-20)/20);for(let y of o.values())for(let m of y)m.material===n&&(m.position.x=x)}}var{min:gl,max:oM,abs:Xp,sin:gf,cos:aM,hypot:cM,random:hi}=Math;function lM(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(c,l){let u=Math.floor(c),h=Math.floor(l),f=c-u,d=l-h;f=f*f*(3-2*f),d=d*d*(3-2*d);let x=u&255,y=u+1&255,m=(h&255)*256,p=(h+1&255)*256;return(s[m+x]*(1-f)+s[m+y]*f)*(1-d)+(s[p+x]*(1-f)+s[p+y]*f)*d}for(let c=0;c<256;c++)for(let l=0;l<256;l++){let u=(l-128)/128,h=(c-128)/128,f=0,d=.77,x=2*u+o(u*3,h*3)*.62,y=2*h+o(h*3,u*3)*.62;for(let M=0;M<6;M++){f+=d*(o(x+23,y+16)-.5),d*=.57;let T=x;x=x*1.61-y*1.23,y=T*1.23+y*1.61}let m=u*u+h*h,p=oM(0,1-m);t[c*256+l]=Re((p+f*.92-.19)*p*1.16,0,1)}for(let c=1;c<255;c++)for(let l=1;l<255;l++){let u=c*256+l,h=u*4;e[h]=Re(128+(t[u-1]-t[u+1])*860,0,255),e[h+1]=Re(128+(t[u-256]-t[u+256])*860,0,255),e[h+2]=r()*255,e[h+3]=t[u]*255}let a=new yi(e,256,256);return a.magFilter=rn,a.minFilter=Pn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function fx(i,e,t){let n=t?9e3:1900,r=t?new nt:new ki,s=t?rt:vn,o=new s(new Float32Array(n*4),4).setUsage(kt),a=new s(new Float32Array(n*4),4).setUsage(kt),c=new s(new Float32Array(n*4),4).setUsage(kt);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",c),t?(r.setAttribute("position",new rt(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new Ke([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let l=new Tt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new Wr(r,l):new ot(r,l);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let h=0,f=0;return{add(d,x,y,m,p,M,T,g,v,S,E){let A=h++%n;o.setXYZW(A,d,x,-y,e.clock.value-E),a.setXYZW(A,m,p,M,T),c.setXYZW(A,t?hi()**.68:hi(),g,v,S),f++},update(){if(!f)return;let d=gl(n,h);t?r.setDrawRange(0,d):r.instanceCount=d;for(let x of[o,a,c])x.needsUpdate=!0;f=0},clear(){h=f=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function uM(i,e){let n=new nt,r=new Uint16Array(2200*6),s=new rt(new Float32Array(2200*12),3).setUsage(kt),o=new rt(new Float32Array(2200*16),4).setUsage(kt);for(let f=0;f<2200;f++){let d=f*4;r.set([d,d+1,d+2,d+2,d+1,d+3],f*6)}n.setIndex(new rt(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new Tt({transparent:!0,uniforms:e,depthWrite:!1,side:_t,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let c=new ot(n,a);c.frustumCulled=!1,c.renderOrder=1,i.add(c);let l=0,u=!1;function h(f,d,x,y){let m=d.x+x*.302*d.cy,p=d.s-x*.302*d.sy;s.setXYZ(f,m,ye(m,p)+.023,-p),o.setXYZW(f,x,d.travel,e.clock.value,y)}return{add(f,d,x){let y=l++%2200*4;h(y,f,-1,x),h(y+1,f,1,x),h(y+2,d,-1,x),h(y+3,d,1,x),u=!0},update(){u&&(n.setDrawRange(0,gl(l,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){l=0,n.setDrawRange(0,0)}}}function dx(i){let e={cloud:{value:lM()},clock:{value:0},px:{value:720},pace:{value:new G},sun:{value:new G(42,29,-33).normalize()}},t=fx(i,e,!1),n=fx(i,e,!0),r=uM(i,e),s=[],o=[],a=[],c=null;function l(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(h,f,d,x,y=h.i===0){if(f<=0)return;let m=h.land>.16&&h.land>(o[h.i]||0)+.055;o[h.i]=h.land;let p=gf(h.yaw),M=aM(h.yaw),T=h.model===1||h.model===3?1.37:1.327;y&&e.pace.value.set(h.vx,h.vy,-h.v*M);let g=Re((Xp(h.x-ut(h.s))-Ot(h.s)+2)/4,0,1),v=Re((h.vx-h.v*p)/6,-1,1),S=Re(Xp(v)+Xp(h.steer)*.42,0,1.35),A=Re(h.v/46,0,1.19)*(.86+g*.64+h.boost*.33+S*.44)*(1-Ki(h.s)*.66);for(let b=0;b<4;b++){let _=x?.[b],I=h.i*4+b,D=_?.d??(b<2?-1:1),w=_?.z??(b%2?T:-T),R=w>0,O=_?.contact,B=O?.x??h.x+D*.93*M-w*p,j=O?.s??h.s-w*M-D*.93*p,J=O?.y??ye(B,j),ge=O?.load??1;if((O?O.gap>.052||ge<=0:h.y-w*gf(h.pitch)+D*.93*gf(h.roll)-J>.237)||h.v<1.6&&!m){s[I]=null;continue}let le=s[I],se=le?cM(j-le.s,B-le.x):0;(se>9||le&&j<le.s)&&(le=null);let ee=le?le.travel+se:0,Se=(m||!le&&(h.land>.135||ge>1.48))&&e.clock.value-(a[I]??-1)>.16;Se&&(a[I]=e.clock.value);let he=s[I]={x:B,s:j,sy:p,cy:M,travel:ee,y:J},Z=Re(.42+.58*ge+.21*D*v,.33,1.38);le&&se>.002&&r.add(le,he,(R?.84:.34)*(.78+g*.29+S*.21)*Z);let $=(le?se:gl(h.v*f,.6))*Z,ae=gl(1.65,(R?1:.56)*A*Z),te=Math.floor(hi()+$*(y?7.6:d?2.9:1.17)*(R?1:.42)+(Se?y?18:d?9:4:0)),ce=d?Math.floor(hi()+$*(y?68:7)*(R?1:.24)*(1+S*.33)+(Se?y?138:39:0)):0;for(let Pe=0;Pe<te+ce;Pe++){let me=Pe>=te,z=me||hi()<(y?.71:R?.52:.37),ke=le&&!Se?hi():0,ne=(hi()-.5)*.36,_e=B+(le?(le.x-B)*ke:0)+ne*M,xe=j+(le?(le.s-j)*ke:0)-ne*p,we=J+(le?(le.y-J)*ke:0),Ee=hi(),be=(Se?1.85:.5+ae)*(.32+.68*Ee),Xe=z?(.17+.38*Ee)*h.v:0,it=(D*(R?3.2:3.85)+(hi()-.5)*4.2+v*2.9)*be,V=(R?hi()*6:hi()*4-6)*be-Xe,L=it*M-V*p,C=it*p+V*M,U=(me?5.14:z?4.2:3.25)*be+Xe*gf(h.pitch),P=me?.23+.39*Ee:z?.29+.31*Ee:1.28+hi()*.84,F=me?.007+.025*hi()**3:(z?.62:1.27)*(.64+hi()*.66)*(Se?1.38:1),H=me?.91:(z?.81:y?.263:.323)*gl(1.2,ae+.14)*(d?1:1.18);(me?n:t).add(_e,we+.095,xe,L,U,C,P,F,H,+z,(Se?0:ke-1)*f)}}}return{emit:u,clear:l,update(h,f){c||(c=i.children.find(d=>d.isDirectionalLight)),c&&e.sun.value.subVectors(c.position,c.target.position).normalize(),e.clock.value+=h,e.px.value=f,t.update(),n.update(),r.update()}}}var{PI:qp,sin:Ps,cos:xl,abs:ja,random:hM,max:Ar,min:yo}=Math,px=G;function fM(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new _n(t);return n.colorSpace=Ut,n}function dM(i){let e=new no().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let c=o.createLinearGradient(0,251,0,407);c.addColorStop(0,"#e2b184"),c.addColorStop(1,"#ae7855"),o.fillStyle=c,o.fillRect(0,252,1024,260);let l=new _n(s);l.mapping=va,l.colorSpace=Ut,i.environmentIntensity=.24,i.environment=l});e.colorSpace=Ut,e.wrapS=mr;let t=new Tt({side:Rn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new ot(new bn(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function pM(i){let e=new eo(1,1,yr),t=new Di(1,1,{depthTexture:e,samples:0,colorSpace:Ut}),n=new ua,r=new io(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Be},focal:{value:0},motion:{value:0},seed:{value:0}},o=new Tt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new ot(new Xt(2,2),o)),(a,c,l,u)=>{let{width:h,height:f}=i.domElement,d=h*f>36e5?0:yo(2,i.capabilities?.maxSamples||0);t.samples!==d&&(t.dispose(),t.samples=d),t.setSize(h,f),s.px.value.set(1/h,1/f),s.focal.value=.5*f*c.projectionMatrix.elements[5],s.motion.value=l,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,c),i.setRenderTarget(null),i.render(n,r)}}function mM(i,e,t=null){let n=new ua,r=new Cn(63,1,.14,1500),s=dM(n),o=hx(n),a=cx(n),c=dx(n),l=ox(n);n.fog=new Fc(16766629,.00345);let u=new Yc(16771271,3.2);n.add(u,u.target,new Xc(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=$c,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let h=fM(64,D=>{let w=D.createRadialGradient(32,32,1,32,32,32);w.addColorStop(0,"#fff"),w.addColorStop(.55,"#ffffffb0"),w.addColorStop(1,"#ffffff00"),D.fillStyle=w,D.fillRect(0,0,64,64)}),f=new yn(new Xt(1,1).rotateX(-qp/2),new Jt({map:h,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),d=new Rt;f.frustumCulled=!1,f.instanceMatrix.setUsage(kt),f.renderOrder=-1,n.add(f);let x=pM(e),y=sx(n),m=[],p=0,M=0,T=0,g=0,v=1,S=!1,E=0;function A(D,w=0,R=!1){v=1,g=0,E=0,R!==S&&(S=R,u.shadow.mapSize.setScalar(yo(e.capabilities.maxTextureSize,R?4096:2048)),u.shadow.map?.dispose(),u.shadow.map=null);for(let O of m)n.remove(O.group,O.shade),O.shade.geometry.dispose(),O.shade.material.dispose(),O.dispose?.();y.reset(),c.clear(),T=M=p=0,m=D.list.map(O=>{let B=Zg(O.model,O.i===w,O.i===w?O.shockColor:null,D.series||0,!!t&&O.i===w);return B.shade=new ot(new Xt(3.8,5.85,5,8).rotateX(-qp/2),new Jt({color:4661526,map:h,depthWrite:!1,transparent:!0})),n.add(B.group,B.shade),B})}let b=new px,_=new px;function I(D,w,R,O,B=null){let j=innerWidth,J=innerHeight,ge=yo(3840/j,2160/J,(e.capabilities.maxTextureSize||4096)/Ar(j,J)),ie=S||B?.capture?ge:yo(Ar(1,devicePixelRatio),ge)*v;(e.domElement.width!==Math.floor(j*ie)||e.domElement.height!==Math.floor(J*ie))&&e.setDrawingBufferSize(j,J,ie),o(w.s,w.x),t||a(D,w,R),l(D,w,R);let le=w.y,se=w.s,ee=w.x;u.position.set(ee+42,le+29,-se-33),u.target.position.set(ee,le,-se),y.step(D,w,m,R),f.count=0;for(let te of D.list){let ce=m[te.i];if(ce.group.visible=ce.shade.visible=!te.out&&ja(te.s-se)<290&&ja(te.x-ee)<290&&(!te.done||te===w),te.reboot||te.out){ce.group.visible=ce.shade.visible=!1,y.tumble(te,ce,R);continue}if(!ce.group.visible)continue;ce.update(te,R,D.t);let Pe=ye(te.x,te.s),me=ce.shade.geometry.attributes.position,z=Ps(te.yaw),ke=xl(te.yaw);for(let ne=0;ne<me.count;ne++){let _e=me.getX(ne),xe=me.getZ(ne);me.setY(ne,ye(te.x+_e*ke-xe*z,te.s-_e*z-xe*ke)-Pe)}if(me.needsUpdate=!0,ce.shade.position.set(te.x,Pe+.048,-te.s),ce.shade.rotation.y=-te.yaw,ce.shade.material.opacity=.73/(1+Ar(0,te.y-Pe)*2.5),ja(te.s-se)<50)for(let ne of ce.tires){let _e=ne.contact;if(!_e||_e.gap>.22)continue;let xe=Math.sqrt(1-_e.gap/.22)*(.86+.14*yo(_e.load,1.6));d.position.set(_e.x,_e.y+.035,-_e.s);let we=Math.atan2(ye(_e.x,_e.s+.38)-ye(_e.x,_e.s-.38),.76),Ee=Math.atan2(ye(_e.x+.27,_e.s)-ye(_e.x-.27,_e.s),.54);d.rotation.set(we,-te.yaw-(ne.z<0?te.steer*.37:0),Ee,"XZY"),d.scale.set(.69*xe,1,.91*xe),d.updateMatrix(),f.setMatrixAt(f.count++,d.matrix)}ja(te.s-se)<130&&ja(te.x-ee)<130&&c.emit(te,R,ja(te.s-se)<24,ce.tires,te===w)}f.instanceMatrix.needsUpdate=!0,c.update(R,J*ie*.89);let Se=1-Math.exp(-R*7);T+=(w.yaw*.78+Math.atan2(w.vx,Math.max(w.v,4))*.13-T)*Se;let he=Re((w.v-10)/55,0,1);p+=(w.boost-p)*Se;let Z=O===1?13.1:O===4?7.35+.49*he+.4*p:10.36+.48*he+.29*p,$=O===1?6.07:O===4?2.83+.25*he:3.98+.32*he,ae=.091*y.shake+.049*w.hit+.034*w.land;if(B){let te=B.angle-w.yaw,ce=B.dist*Math.cos(B.elev),Pe=ee+ce*Ps(te),me=se-ce*xl(te);r.position.set(Pe,Ar(le+1.05+B.dist*Ps(B.elev),ye(Pe,me)+.22),-me),b.set(ee,le+1.03,-se)}else if(O===2)r.position.set(ee+8.93,le+1.33,-se+3.2+2.8*Ps(D.t*1.12)),r.position.y=Ar(r.position.y,ye(r.position.x,-r.position.z)+.32),b.set(ee,le+1.03,-se+.55);else if(O===3){let te=Re(D.t/5.8,0,1),ce=12+Ps(qp*te)*4;r.position.set(ee-ce,Ar(ye(ee-ce,se+18-35*te)+1.5,le+1.45),-se-18+35*te),b.set(ee,le+1.02,-se-.47)}else{let te=ee-Z*Ps(T),ce=se-Z*xl(T),Pe=Ar(le+$+.16*p,ye(te,ce)+1.34);for(let z=2;z<6;z++){let ke=z/6,ne=ye(ee+ke*(te-ee),se+ke*(ce-se));Pe=Ar(Pe,le+1+(ne+.48-le-1)/ke)}r.position.set(te,Pe,-ce);let me=ye(ee+Ps(T)*14,se+14*xl(T))-ye(ee,se);M+=(Re(me*.52,-1.12,1.07)-M)*Se,b.set(ee+Ps(T)*11,le+1.28+M-Ar(0,Pe-le-$-.16*p)*11/Z,-se-11*xl(T))}B||y.follow(w,r,b),B||(r.position.y+=ae*(hM()-.5)*4),r.fov=B?34:O===3?23:O===2?40:(O===1?64:O===4?54:58)+he*8.5+p*5.5,t&&(r.aspect=j/J,t.view(r,b,m[0].group,R)),r.aspect=j/J,r.updateProjectionMatrix(),r.lookAt(b),!B&&!t&&r.rotateZ(-w.steer*.022),s.position.copy(r.position),y.update(R,r),B||v>.72?x(n,r,B||O===2||O===3?0:he*he*.009+p*.024,D.t):e.render(n,r),!S&&!B&&R>.001&&(g=g*.95+yo(.08,R)*.05,E++,E>42&&g>.031&&v>.53&&(v=Ar(.53,v*.84),E=0,g=.019),E>220&&g<.018&&v<1&&(v=yo(1,v/.84),E=0,g=.021))}return{quality:!0,reset:A,replay(){T=M=p=0,y.reset(),c.clear()},draw:I,project(D){return _.set(D.x,D.y+3,-D.s).project(r),_.z<1&&_.z>0?[(_.x+1)*innerWidth/2,(1-_.y)*innerHeight/2]:null}}}function mx(i){let e=document.createElement("canvas"),t=e.getContext("webgl2",{antialias:!1,alpha:!1});return t?mM(i,new Jh({canvas:e,context:t,antialias:!1,alpha:!1})):null}var Is=i=>Math.floor(Math.max(i,0)/60)+":"+(Math.max(i,0)%60).toFixed(2).padStart(5,"0"),Yp=[];for(let i=60;i<Wt-35;i+=4){let e=Math.atan(oi(i+44))-Math.atan(oi(i-44));if(Math.abs(e)<.27)continue;let t=Yp.at(-1);t&&i-t.s<96&&Math.sign(t.bend)===Math.sign(e)?Math.abs(e)>Math.abs(t.bend)&&Object.assign(t,{s:i,bend:e}):Yp.push({s:i,bend:e})}function gx(i,e,t,n,r,s,o,a,c){let l=jt(n.model),u=Xi(n),h=u===3,f=l==="rocket"?"ROCKET":l==="heavy"?"HEAVY":"TWIN",d=Math.min(2,devicePixelRatio),x=innerWidth,y=innerHeight;(i.width!==Math.round(x*d)||i.height!==Math.round(y*d))&&(i.width=Math.round(x*d),i.height=Math.round(y*d));let m=i.getContext("2d");m.setTransform(d,0,0,d,0,0),m.clearRect(0,0,x,y);let p=Math.min(x/1200,y/680,1.65),M=x/p,T=y/p,g="#ff721d",v="#fff4dc",S="#06131ce5",E="#43e2ee",A="#ff4331";m.scale(p,p);let b=(w,R,O,B,j=S)=>{m.fillStyle=j,m.fillRect(w,R,O,B)},_=(w,R,O,B=18,j=v,J="left",ge="Head",ie=1/0)=>{m.fillStyle=j,m.font=B+"px "+ge,m.textAlign=J,m.textBaseline="middle",Number.isFinite(ie)?m.fillText(w,R,O,ie):m.fillText(w,R,O)};m.save();let I=m.createLinearGradient(0,0,0,T);if(I.addColorStop(0,"#00102391"),I.addColorStop(.22,"#00000000"),I.addColorStop(.72,"#00000000"),I.addColorStop(1,"#080e18bd"),b(0,0,M,T,I),n.hit>.05){let w=m.createRadialGradient(M/2,T/2,T*.31,M/2,T/2,M*.52);w.addColorStop(0,"#ff430000"),w.addColorStop(1,"rgba(255,40,0,"+n.hit*1.8+")"),b(0,0,M,T,w)}if(t.test)b(32,28,278,85),b(32,28,5,85,g),_("SAND TEST",52,56,30),_(["CHASE CAMERA","WIDE CAMERA","SIDE CAMERA","TELEPHOTO"][s],52,91,14,g,"left","Body"),_(r?"0.35\xD7":"1.0\xD7",285,57,23,E,"right"),b(32,116,278,32),_(($n[n.suspension]||$n[0]).name.toUpperCase()+"  /  SUSPENSION",52,132,16,E),b(32,151,278,32),_((c?c.name("fire").toUpperCase():"SPACE")+"   HOLD TO FIRE     /     "+(n.ammo?f+(l==="rocket"?" READY":" MG "+u+"  "+n.ammo+" RDS"):"RELOAD"),52,167,15,g,"left","Body"),b(32,T-105,637,73),_(c?[["cam","CAMERA"],["slow","SLOW"],["reset","REPLAY"],["hud","HUD"],["pause","EXIT"]].map(([w,R])=>c.name(w).toUpperCase()+" "+R).join("    "):"C   CAMERA      T   SLOW MOTION      R   REPLAY      H   HUD      P   PHOTO      ESC   EXIT",50,T-78,17),_("AUTO DRIVE     /     "+(n.land>.22?"IMPACT":n.air>.12?"AIRBORNE     "+Math.max(0,n.y-ye(n.x,n.s)).toFixed(1)+" M":"ON SAND"),50,T-50,13,g,"left","Body");else{let w=dc(t.list),R=w.indexOf(n)+1,O=t.royale,B=O?w.filter(ne=>!ne.out).length:t.list.length,j=O&&B>1?w[B-1]:null,J=j===n&&t.t>0&&!n.out,ge=[],ie=t.t<.7||s===2?[]:w.filter(ne=>ne!==n&&!ne.out&&!ne.done&&!ne.reboot&&ne.s>n.s+2&&ne.s<n.s+65),le=ne=>Math.hypot(ne.x-n.x,ne.s-n.s);ie.sort((ne,_e)=>le(ne)-le(_e));for(let ne of ie){if(ge.length>=3)break;let _e=e.project(ne);if(!_e)continue;let xe=_e[0]/p,we=_e[1]/p;we<138||we>T-127||xe<54||xe>M-54||xe<285&&we<201||xe>M-232&&we<340||Math.abs(xe-M/2)<192&&we<Math.max(205,T*.23+48)||xe<305&&we>T-244||ge.some(Ee=>Math.abs(Ee.x-xe)<102&&Math.abs(Ee.y-we)<31)||(ge.push({x:xe,y:we}),m.globalAlpha=Re(1.5-(ne.s-n.s)/50,.32,1),ne.i===n.target&&n.shot>.012&&n.ammo&&(b(xe-54,we-24,3,25,g),b(xe+51,we-24,3,25,g)),b(xe-48,we-24,96,22,"#09131bcc"),_(ne.name,xe,we-13,13,ne.bot?v:E,"center","Body",88),b(xe-48,we-2,96*ne.hp/100,3,ne.bot?g:E))}if(m.globalAlpha=1,b(32,28,201,70),b(32,28,5,70,J?A:g),_(R,92,64,46,v,"right"),_("/ "+(n.out?t.list.length:B),101,70,24,"#bfc5c2"),_("PLACE",101,46,12,g,"left","Body"),_("KOs",183,46,12,g,"left","Body"),_(n.kos,187,71,26),O){let ne=Math.max(0,Math.ceil(t.nextCut-w[0].s)),_e=ne<=180,xe=J?A:_e?"#ffd761":g,we=M/2-160;b(we,28,320,70),b(we,63,320,4,"#39454a"),b(we,63,320*Re(1-ne/1e3,0,1),4,xe),_(j?"LAST DROPS IN":"ROYALE OVER",we+15,46,19,v),j&&_(ne+" M",we+305,46,24,_e||J?xe:v,"right");let Ee=t.lastCut,be=Jf[Kf(n.s)].toUpperCase()+"   /   "+(n.s/1e3).toFixed(2)+" KM",Xe=v;t.t<=0?be="ONE LIFE   /   LAST DRIVER WINS":J?(b(we,67,320,31,"#a5291a"),be="LAST PLACE   /   PASS "+w[B-2].name.toUpperCase()):j&&R===B-1&&_e?(Xe="#ffd761",be="HOLD POSITION   /   "+Math.max(0,Math.round(n.s-j.s))+" M CLEAR"):Ee&&t.t-Ee.t<2.6&&(be=Ee.name.toUpperCase()+" ELIMINATED",Xe="#ffd761"),_(be,M/2,83,16,Xe,"center")}else{_(Jf[Kf(n.s)].toUpperCase(),M/2,39,25,v,"center");let ne=340;b(M/2-ne/2,59,ne,6,S),b(M/2-ne/2,59,ne*n.s/Wt,6,g);for(let _e=0;_e<=6;_e++)b(M/2-ne/2+_e*ne/6,56,2,12,v);_((n.s/1e3).toFixed(2)+"  /  12 KM",M/2,85,15,v,"center","Body")}_(Is(t.t),M-102,51,31,v,"right");let se=!O&&t.splits?.latest;if(se&&t.t-se.at<4.2){let{delta:ne,km:_e,record:xe}=se,we=ne===null?v:xe?"#72ffaf":"#ffc487",Ee=ne===null?Is(se.at):Math.abs(ne)<.005?"EVEN":(ne>0?"+":"\u2212")+Math.abs(ne).toFixed(2)+" s";b(M/2-107,103,214,35),_(_e+" KM  /  "+(ne===null?"SPLIT":"VS BEST"),M/2-95,121,14,v),_(Ee,M/2+95,121,21,we,"right")}let ee=["",A,A,A,E,"#68ff9c","#72acff","#ff8b42",A,A,E,"#ff912c","#d89cff","#d6e5ef",A],Se=["","TIRE PILE","ENGINE WRECK","FUEL DRUM","NITRO  +  FULL TANK","ARMOR REPAIRED","SHIELD ONLINE",l==="rocket"?"FAST ROCKET RELOAD":h?"MG 3  \u2022  UNLIMITED":"MG 2  \u2022  RAPID FIRE","HARD LANDING","COLLISION","CLEAN LANDING  \u2022  NITRO","BOMB READY","EMP READY","SMOKE READY","BLAST DAMAGE"],he={bomb:"#ffa53b",emp:"#da9aff",smoke:"#d9efff",nitro:E,repair:"#68ff9c",shield:"#72acff",fury:"#ff8b42"};if(b(32,101,201,31,S),O)_("ROYALE",49,117,16,g),_(B+" LEFT",215,117,18,v,"right");else{_("LIVES",49,117,13,v,"left","Body");for(let ne=0;ne<3;ne++)b(111+ne*35,112,30,9,n.lives>ne?n.lives===1?A:g:"#485057")}let Z=0;for(let[ne,_e,xe,we]of[["SHIELD",ee[6],n.shield,8],["NITRO",E,n.nitro,4],[h?"INFINITE AMMO":l==="rocket"?"FAST RELOAD":"RAM FURY",ee[7],n.fury,8]]){if(!xe||n.reboot||ne==="SHIELD"&&xe<=.96&&n.event!==6)continue;let Ee=T-153-Z++*36;b(32,Ee,218,33),b(32,Ee+31,218*xe/we,2,_e),_(ne,47,Ee+16,18,_e),_(xe.toFixed(1)+" s",230,Ee+16,17,v,"right")}let $=n.x-ut(n.s),ae=Math.abs($)-Ot(n.s),te=Zn.find(([ne])=>ne>n.s);if(ae<=0&&te&&te[0]-n.s<Math.max(150,n.v*3)&&n.air<.1&&(b(32,140,201,34,S),_("JUMP",49,157,17,"#ffd761"),_(Math.ceil((te[0]-n.s)/5)*5+" M",215,157,20,v,"right")),ae>0){let ne=$>0?-1:1;b(32,140,201,58,S),b(32,140,4,58,"#ffd761"),m.save(),m.translate(60,169),m.scale(ne,1),m.strokeStyle="#ffd761",m.lineWidth=3.5,m.lineJoin="round",m.lineCap="round",m.beginPath(),m.moveTo(-10,0),m.lineTo(10,0),m.lineTo(1,-9),m.moveTo(10,0),m.lineTo(1,9),m.stroke(),m.restore(),_("OFF TRACK",86,158,19,"#ffd761"),_("TRAIL   "+Math.ceil(ae)+" M",86,181,16,v)}let ce=Math.min(.55,49/Math.max(1,Math.abs($))),Pe=M-102,me=228;m.save(),m.beginPath(),m.arc(Pe,me-52,71,0,Math.PI*2),m.clip(),b(Pe-72,me-125,144,145,"#081624ab"),m.translate(Pe,me),m.rotate(-n.yaw),m.beginPath();for(let ne=-22;ne<=80;ne++)m.lineTo((ut(n.s+ne*2.2/ce)-n.x)*ce,-ne*2.2);m.strokeStyle="#d99758",m.lineWidth=11,m.stroke(),m.strokeStyle="#fbe9c6",m.lineWidth=2,m.stroke();for(let ne=n.cursor;ne<xt.length&&xt[ne].s-n.s<238;ne++){let _e=xt[ne];t.spent.includes(ne)||b((_e.x-n.x)*ce-2,(n.s-_e.s)*ce-2,4,4,he[_e.kind]||A)}for(let ne of t.list)ne.out||(m.beginPath(),m.fillStyle=ne===n?E:"#152839",m.arc((ne.x-n.x)*ce,(n.s-ne.s)*ce,ne===n?5:3,0,7),m.fill());m.restore();let z=Yp.find(ne=>ne.s>n.s+4);if(ae<=0&&z&&z.s-n.s<210){let ne=z.s-n.s,xe=ne<Math.max(55,n.v*1.1)?g:v;b(Pe-74,259,148,49,S),m.save(),m.translate(Pe-48,285),m.scale(Math.sign(z.bend),1),m.strokeStyle=xe,m.lineWidth=3.5,m.lineCap="round",m.lineJoin="round",m.beginPath(),m.moveTo(-9,11),m.lineTo(-9,3),m.quadraticCurveTo(-9,-7,1,-7),m.lineTo(11,-7),m.moveTo(5,-13),m.lineTo(11,-7),m.lineTo(5,-1),m.stroke(),m.restore(),_((Math.abs(z.bend)>.65?"HARD ":"")+(z.bend>0?"RIGHT":"LEFT"),Pe-22,274,14,xe),_(Math.round(ne/5)*5+" M",Pe-22,293,19,v)}b(32,T-115,218,83),b(32,T-115,4,83,g);for(let[ne,_e,xe,we]of[[0,"ARMOR",n.hp,n.hp<35?A:g],[1,"NITRO",n.charge,E]]){let Ee=T-90+ne*32;(!ne||!n.boost)&&_(_e,47,Ee,16),b(108,Ee-4,124,9,"#33434b"),b(108,Ee-4,124*xe/100,9,we)}if(n.boost&&(b(32,T-115,4,83,E),b(108,T-64,124*n.charge/100,2,"#eaffff"),_("BOOST",47,T-58,16,E)),n.slot||n.jam){let ne=n.jam?A:ee[10+n.slot],_e=M/2,xe=T-117;b(_e-134,xe-18,268,37),b(_e-134,xe+16,268*(n.jam?n.jam/1.65:n.ttl/7),3,ne);let we=c?c.name("item").toUpperCase():"X";_(n.jam?"EMP   /   OFFLINE":we+"    "+["","BOMB","EMP","SMOKE"][n.slot],_e-121,xe,19,ne),_((n.jam||n.ttl).toFixed(1)+" s",_e+121,xe,17,v,"right")}if(t.t>=.7)for(let[ne,_e,xe,we]of[[-1,"Q","LEFT RAM",n.ram],[0,"SPACE","GUNS",n.shot],[1,"E","RIGHT RAM",n.ram]]){c&&(_e=c.name(["ramL","fire","ramR"][ne+1]).toUpperCase());let Ee=M/2+ne*123,be=T-61;if(!ne){let Xe=!n.ammo;b(Ee-60,be-27,120,57);let it=Xe?1-n.shot/Ol(n):n.ammo/ss(n);b(Ee-60,be+27,120*Re(it,0,1),3,Xe?A:g),_(Xe?"RELOADING":_e+(l==="rocket"?"   FIRE":"   MG "+u+"/3"),Ee,be-10,12,Xe?A:g,"center","Body",113),_(Xe?n.shot.toFixed(1)+" s":f+(h?"   MAX":l==="rocket"?"   RDY":"   "+String(n.ammo).padStart(2,"0")),Ee,be+10,18,h?g:v,"center","Head",112);continue}b(Ee-57,be-27,114,57),b(Ee-57,be+27,114*Re(1-we/(n.fury?.72:1.8),0,1),3,we?A:g),_(we?we.toFixed(1)+" s":_e,Ee,be-10,13,we?A:g,"center","Body"),_(xe,Ee,be+10,18,v,"center")}let ke=n.out&&!n.cut?"WRECKED":n.reboot?"REPAIRING  "+n.reboot.toFixed(1):n.flash>0?Se[n.event]:n.hit?"HIT!":n.air>.45?"AIR  +"+n.air.toFixed(1)+" s":"";ke&&(b(M/2-140,T*.23-20,280,40),_(ke,M/2,T*.23,21,n.flash&&!n.reboot?ee[n.event]:v,"center")),t.t<.7&&(m.shadowColor="#0006",m.shadowOffsetY=4,_(t.t>0?"GO!":Math.min(3,Math.ceil(-t.t)),M/2,T*.36,122,t.t>0?g:v,"center"),m.shadowOffsetY=0,b(M/2-255,T-87,510,58),_(c?(c.name("gas")+"  GAS      STICK  STEER      "+c.name("brake")+"  BRAKE      "+c.name("nitro")+"  NITRO").toUpperCase():"W  GAS      A / D  STEER      S  BRAKE      SHIFT  NITRO",M/2,T-58,17,v,"center"))}b(M-227,T-115,195,83),b(M-227,T-115,5,83,n.boost?E:g),_(Math.round(n.v*2.2369363),M-125,T-74,54,n.boost?E:v,"right"),_("MPH",M-115,T-86,17,v),_(Math.round(n.v*3.6)+" KM/H",M-115,T-59,14,"#cbdadd");let D=a??[15,25,35,46,56].filter(w=>n.v>w).length;_("G"+(D+1),M-49,T-86,18,n.boost?E:g,"right"),m.restore()}var vl=(i,e=1)=>Math.max(0,Math.min(e,i)),dn=(i,e,t,n=.045)=>i.setTargetAtTime(e,t,n),yl=[15,25,35,46,56,78],xx=[1,1.12,.83,1.06,1.18],xf=class{constructor(){this.muted=!1,this.running=!1,this.previous=[],this.gear=0,this.nextShift=0,this.time=-1/0}resume(){if(!this.ctx){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return;try{this.ctx=new e({latencyHint:"interactive"}),this.setup()}catch{this.ctx?.close(),this.bus=null,this.ctx=null;return}}this.ctx.resume().catch(()=>{}),this.running=!0,this.setMuted(this.muted)}setMuted(e){this.muted=!!e,this.bus&&dn(this.bus.gain,this.muted||!this.running?0:.64,this.ctx.currentTime,.012)}stop(){this.running=!1,this.setMuted(this.muted),this.previous=[],this.time=-1/0,this.nextShift=0,this.gear=0}setup(){let e=this.ctx,t=e.createDynamicsCompressor();t.threshold.value=-15,t.knee.value=9,t.ratio.value=6,t.attack.value=.003,t.release.value=.13,this.bus=e.createGain(),this.bus.gain.value=0,this.bus.connect(t).connect(e.destination);let n=(c,l)=>{let u=e.createBuffer(1,c,e.sampleRate),h=u.getChannelData(0);for(let f=0;f<c;f++)h[f]=l(f/c);return u};this.noise=n(2*e.sampleRate,()=>2*Math.random()-1);let r=[.006,-.013,.082,-.025,-.035,.052,.013,-.043],s=[1,.75,.94,.69,.91,.81,.84,.74],o=n(Math.round(e.sampleRate*.32),c=>{let l=0,u=Math.floor(c*32);for(let h=u-2;h<=u+1;h++){let f=(h+32)%32,d=c*32-h-r[f%8]-.012*Math.sin(f*3.53429174);d>0&&(l+=s[f%8]*(Math.sin(d*5.8)*Math.exp(-2.75*d)+.28*Math.sin(d*19)*Math.exp(-4*d)+.15*Math.sin(d*38)*Math.exp(-7*d)))}return Math.tanh(2.65*(l-.125))}),a=(c,l,u,h=.7)=>{let f=e.createBufferSource(),d=e.createBiquadFilter(),x=e.createGain(),y=e.createStereoPanner();return x.gain.value=0,f.buffer=c,f.loop=!0,d.type=l,d.frequency.value=u,d.Q.value=h,f.connect(d).connect(x).connect(y).connect(this.bus),f.start(0,Math.random()*c.duration),{rate:f.playbackRate,cutoff:d.frequency,gain:x.gain,pan:y.pan}};this.engine=a(o,"lowpass",500),this.exhaust=a(o,"bandpass",145,1.2),this.intake=a(this.noise,"bandpass",600,.75),this.road=a(this.noise,"bandpass",1800,.58),this.wind=a(this.noise,"lowpass",480),this.jet=a(this.noise,"bandpass",1150,1.8),this.rival=a(o,"lowpass",600)}fx(e,t,n,r,s,o=0,a=0){if(!this.running||this.muted)return;let c=this.ctx,l=c.currentTime+a,u=e==="bandpass"||e==="lowpass",h=u?c.createBufferSource():c.createOscillator(),f=u?c.createBiquadFilter():h;u&&(h.buffer=this.noise,f.Q.value=.95,h.connect(f)),f.type=e,f.frequency.setValueAtTime(t,l),f.frequency.exponentialRampToValueAtTime(n,l+s);let d=c.createGain(),x=c.createStereoPanner();x.pan.value=Math.max(-1,Math.min(1,o)),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(r,l+.005),d.gain.exponentialRampToValueAtTime(1e-4,l+s),f.connect(d).connect(x).connect(this.bus),u?h.start(l,Math.random()):h.start(l),h.stop(l+s+.01)}explosion(e,t,n){let r=(n?1:.73)/(1+e*.028);this.fx("lowpass",5800,154,1.36*r,.63,t),this.fx("sine",126,27,.74*r,.94,t,.013),this.fx("lowpass",740,67,1.61*r,1.97,t,.062),this.fx("bandpass",4400,480,.57*r,1.11,-t*.65,.159),this.fx("lowpass",1700,132,.63*r,1.76,t,.32)}update(e,t,n){if(!this.running||!e||!this.ctx)return;let r=this.ctx.currentTime;if((t.t<this.time-.25||!Number.isFinite(this.time))&&(this.previous=[],this.time=t.t-.01,this.gear=yl.filter(p=>e.v>p).length,this.nextShift=r+.2),!t.test&&this.time<0&&Math.floor(t.t)>Math.floor(this.time)){let p=t.t>=0;this.fx("triangle",p?1260:810,p?1310:790,.29,p?.59:.26),this.fx("sine",p?123:89,50,.2,.22)}this.time=t.t;let s=this.previous[e.i],o=(e.v-(s?.v??e.v))/Math.max(.004,n),a=vl(e.v/63),c=e.air>.08,l=vl(.12+a*.53+o*.039+e.boost*.32);if(r>this.nextShift&&!c){let p=this.gear<yl.length-1&&e.v>yl[this.gear]?1:this.gear>0&&e.v<yl[this.gear-1]-3?-1:0;p&&(this.gear+=p,this.nextShift=r+.34,this.fx("lowpass",720,180,.46,.16),this.fx("sine",114,58,.11,.11))}let u=r<this.nextShift-.22,f=Math.min(7500,1e3+vl(e.v/yl[this.gear],1.1)*5390+Math.sin(r*26)*34+Math.sin(r*12)*53+370*l+(c?650:0)+(t.t<0?Math.max(0,Math.sin(t.t*5))*910:0))/3e3*xx[e.model],d=e.reboot>0?.13:u?.37:1;dn(this.engine.rate,f,r,.066),dn(this.engine.gain,d*(.098+.092*l),r),dn(this.engine.cutoff,380+l*1040+a*260,r),dn(this.exhaust.rate,f*.503,r,.061),dn(this.exhaust.cutoff,72+f*47,r),dn(this.exhaust.gain,d*(.085+.117*l),r),dn(this.intake.gain,d*(.04+.106*l),r),dn(this.intake.cutoff,270+f*458,r);let x=vl(Math.abs(e.vx-Math.sin(e.yaw)*e.v)/11+.24*Math.abs(e.steer));if(dn(this.road.gain,c?0:.087*a+x*.14,r,.028),dn(this.road.cutoff,590+a*1020+x*1090,r),dn(this.road.pan,-e.steer*.45,r),dn(this.wind.gain,.155*a*a+(c?.045:0),r),dn(this.wind.cutoff,320+a*480,r),dn(this.jet.gain,e.boost?.195:0,r),dn(this.jet.cutoff,e.boost?2160:390,r,.27),s){if(e.flash>s.flash+.15)if(e.event>=4&&e.event<=7){let p=[770,490,360,175][e.event-4];this.fx("triangle",p,p*2.5,.24,.28),this.fx("bandpass",800,3e3,.2,.15)}else this.fx("lowpass",710,80,.59,.5),this.fx("bandpass",1800,360,.6,.24);if(e.boost&&!s.boost&&(this.fx("bandpass",320,3400,.51,.6),this.fx("sine",120,38,.16,.31)),e.land>s.land+.045){let p=vl(e.land*2);this.fx("sine",125,38,.34*p,.33),this.fx("lowpass",2400,140,.91*p,.48),this.fx("bandpass",4400,790,.28*p,.66,-.32,.033),this.fx("bandpass",3400,640,.24*p,.73,.34,.046)}e.hit>s.hit+.1&&(this.fx("bandpass",3300,310,.86,.41),this.fx("triangle",203,37,.37,.37)),e.reboot>s.reboot+.2&&(this.fx("lowpass",4200,90,.92,.95),this.fx("sine",95,29,.36,.79))}for(t!==this.race&&(this.race=t,this.drums=0);this.drums<t.spent.length;){let p=xt[t.spent[this.drums++]],M=Math.hypot(e.x-p.x,e.s-p.s);M<100&&this.explosion(M,(p.x-e.x)/Math.max(4,M),!1)}let y,m=32;for(let p of t.list){let M=this.previous[p.i],T=Math.hypot(p.x-e.x,p.s-e.s);if(p.i!==e.i&&!p.out&&!p.done&&T<m&&(m=T,y=p),p.exploded>(M?.exploded||0)){let g=Math.hypot(p.ex-e.x,p.es-e.s);g<100&&this.explosion(g,(p.ex-e.x)/Math.max(4,g),!0)}if(p.det>(M?.det||0)){let g=Math.hypot(p.tx-e.x,p.ts-e.s);g<100&&this.explosion(g,(p.tx-e.x)/Math.max(4,g),!0)}if(p.use>(M?.use||0)&&T<45){let g=.63/(1+T*.07);p.used===1&&this.fx("lowpass",2500,110,g,.41),p.used===2&&(this.fx("sawtooth",1240,41,g*.18,.53),this.fx("bandpass",6100,130,g,.72)),p.used===3&&this.fx("bandpass",5600,980,g,1.76)}if(p.wreck>(M?.wreck||0)&&T<95&&this.explosion(T,(p.x-e.x)/Math.max(4,T),!0),M&&T<55&&!p.done){let g=p.i===e.i?1:.46*(1-T/55),v=(p.x-e.x)/Math.max(4,T);if(p.round>M.round&&jt(p.model)==="rocket")this.fx("sine",158,26,.63*g,.39,v),this.fx("lowpass",4e3,350,1.1*g,.32,v),this.fx("bandpass",750,5500,.64*g,.49,v,.035);else if(p.round>M.round){jt(p.model)==="heavy"&&(this.fx("sine",117,32,.52*g,.21,v),this.fx("lowpass",1500,580,.75*g,.16,v));let S=p.round%2?1:-1,E=v+S*.24,A=.94+Math.random()*.12;if(this.fx("bandpass",5630*A,650,.94*g,.096,E),this.fx("lowpass",2800*A,190,.84*g,.29,E,.004),this.fx("sine",190*A,50,.34*g,.128,E),this.fx("bandpass",820,290,.36*g,.42,-E,.068),p===e&&(this.fx("bandpass",8100,4200,.117,.071,S*.87,.048),!p.ammo))for(let b of[.11,.23,.52])this.fx("bandpass",2250,660,.32,.13,.3,b)}if(p===e&&!M.ammo&&p.ammo&&this.fx("bandpass",4700,290,.4,.147,.42),p.ram>M.ram+.45){let S=p.i===e.i?p.dir*.68:v;this.fx("bandpass",370,3200,.42*g,.17,S),this.fx("triangle",142,41,.29*g,.2,S,.052),this.fx("bandpass",2800,340,.74*g,.24,S,.053)}}this.previous[p.i]={use:p.use,exploded:p.exploded,det:p.det,round:p.round,ammo:p.ammo,wreck:p.wreck,v:p.v,boost:p.boost,flash:p.flash,land:p.land,hit:p.hit,reboot:p.reboot,shot:p.shot,ram:p.ram}}if(dn(this.rival.gain,y?.083*(1-m/32):0,r,.12),y){dn(this.rival.pan,(y.x-e.x)/Math.max(4,m),r,.1);let p=(y.v-e.v)*Math.sign(e.s-y.s);dn(this.rival.rate,(.42+y.v*.034)*xx[y.model]*(1+p/320),r,.12)}}};var{abs:_o,cos:vx,sin:Gn,min:ur,max:fi,PI:bo,random:Gi,floor:ii}=Math,$e="#10171d",pn="#37404a",Nt="#a6b0ac",Hi="#fff4d4",Ds="#ff4917",yx=Zi.map(i=>"#"+i.color.toString(16).padStart(6,"0")),Cr=i=>{let e=Gn(i*834.127)*6173.54;return e-ii(e)},_x=["07","21","46","13","88"];function bx(i,e=!0){let t=new Image,n=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=C=>"#"+(C.shockColor??qi[ko[n][C.model]]).toString(16).padStart(6,"0");function o(C,U){let P=U?1.06:1.23;c.drawImage(t,480*(n-1),280*(C.model+(U?5:0)),480,280,-2.4*P,-2.65*P,4.8*P,2.8*P)}let a=document.createElement("canvas"),c=a.getContext("2d",{alpha:!1});i.replaceChildren(a);let l,u,h,f,d,x,y,m=0,p=!1,M,T,g,v=(C,U,P,F,H)=>{c.fillStyle=C,c.fillRect(U,P,F,H)};function S(C,...U){c.beginPath(),c.moveTo(U[0],U[1]);for(let P=2;P<U.length;P+=2)c.lineTo(U[P],U[P+1]);c.closePath(),c.fillStyle=C,c.fill()}function E(C,U,...P){c.beginPath(),c.moveTo(P[0],P[1]);for(let F=2;F<P.length;F+=2)c.lineTo(P[F],P[F+1]);c.lineWidth=U,c.strokeStyle=C,c.stroke()}function A(C,U,P,F,H=F){c.fillStyle=C,c.beginPath(),c.ellipse(U,P,F,H,0,0,2*bo),c.fill()}function b(C,U,P,F,H){c.save(),c.translate(U,P),c.scale(F/64,F/64),c.fillStyle=H,c.font="italic 900 64px Arial",c.textAlign="center",c.fillText(C,0,0),c.restore()}function _(C,U,...P){let F=c.createLinearGradient(0,C,0,U);return P.forEach((H,W)=>F.addColorStop(W/(P.length-1),H)),F}function I(){let C=document.createElement("canvas");C.width=C.height=96;let U=C.getContext("2d");for(let P=0;P<44;P++){let F=27+Gi()*42,H=27+Gi()*42,W=6+Gi()*21,K=U.createRadialGradient(F,H,0,F,H,W);K.addColorStop(0,"#ffedc048"),K.addColorStop(.6,"#ffcf8a20"),K.addColorStop(1,"#ee994400"),U.fillStyle=K,U.fillRect(F-W,H-W,W*2,W*2)}return C}let D=I(),w=new Image;w.src="sky.webp";let R=new Image,O;R.onload=()=>{let C=document.createElement("canvas");C.width=C.height=512;let U=C.getContext("2d");U.drawImage(R,0,0,512,512);let P=U.getImageData(0,0,512,512);for(let F=0;F<P.data.length;F+=4){let H=127+(P.data[F+1]-174)*2;P.data[F]=P.data[F+1]=P.data[F+2]=H}U.putImageData(P,0,0),O=c.createPattern(C,"repeat")},R.src="sand.webp";function B(){if(v(_(-u*.07,y+u*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,l,u),w.naturalWidth){let C=fi(l*1.62,u*2.9),U=C*w.naturalHeight/w.naturalWidth,P=p?.1+.04*Gn(M.s*.007):Re(.08+m*.32,-.46,.46);c.drawImage(w,(l-C)*(.5+P),y-.844*U,C,U)}for(let C=0;C<3;C++){c.beginPath(),c.moveTo(0,u);for(let U=0;U<l+32;U+=32){let P=U/u+m*.83+(p?M.s*.007:M.x*.003);c.lineTo(U,y+u*(.024*C+.023+.023*Gn(P*6+C*5)+.013*Gn(P*17+1.3*C)))}c.lineTo(l,u),c.fillStyle=["#da985e","#c18149","#e6a35c"][C],c.fill()}v(_(y-.13*u,y+.1*u,"#ffcc8c00","#ffd19a38","#ffc67500"),0,y-.13*u,l,.23*u)}function j(C,U,P){if(p)return[l*.51+(P-M.s)*T,g+(M.y-U)*T,T];let F=P-d;if(F<=.28)return null;let H=h/F;return[l*.5+(C-f)*H-h*m,y+(x-U)*H,H]}function J(C){return!M||C.s<M.s-2||C.s>M.s+240?null:j(C.x,C.y+2.91,C.s)?.slice(0,2)||null}function ge(C){let U=ut(C),P=Ot(C);for(let F of[-1,1]){let H=U+F*P,[W,K,k]=j(H,ye(H,C),C);W<-k||W>l+k||(v($e,W-.072*k,K-1.8*k,.144*k,1.8*k),v(Hi,W-.085*k,K-1.56*k,.17*k,.38*k),v(Ds,W-.085*k,K-1.84*k,.17*k,.31*k),C%48===0&&(v($e,W-.04*k,K-4.9*k,.08*k,3.46*k),S(Ds,W,K-4.9*k,W+F*k,K-4.75*k,W+F*k,K-2.5*k,W,K-2.72*k),S(Hi,W,K-4.26*k,W+F*k,K-4.11*k,W+F*k,K-3.46*k,W,K-3.61*k)))}}function ie(C){let U=ut(C),P=Ot(C)+1,[F,H,W]=j(U,ye(U,C),C);c.save(),c.translate(F,H),c.scale(W,W),v($e,-P-.48,-9.8,P*2+.96,2.19),v(Ds,-P-.48,-7.76,P*2+.96,.18);for(let K of[-1,1]){v($e,K*P-.48,-9.8,.96,11);for(let k=0;k<5;k++)v(Ds,K*P-.48,-7+k*1.54,.96,.66);for(let k=0;k<7;k++)for(let X=0;X<4;X++)(k+X)%2&&v(Hi,K*(P-.5*k)-.25,-9.8+X*.51,.51,.51)}b(C===46?"DUST  RIOT":C===Wt?"FINISH":C/1e3+" KM",0,-8.12,1.71,Hi),c.restore()}let le=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],se=!1;function ee(C){let U=ut(C),P=Ot(C),F=[],H=_o(M.x-U);for(let W of le){let K=_o(W)<=16?W*P/16:W+Math.sign(W)*(P-16),k=U+(_o(W)===450?Math.sign(W)*fi(450,H+460):K);F.push(j(k,ye(k,C),C))}if(se){let W=F[22],K=F[0],k=[];for(let X of[-1,1]){let q=[F[11+X*5]];for(let ue=14;ue<=246;ue+=8){let fe=U+X*ue;q.push(j(fe,ye(fe,C),C))}q.push(X<0?K:W),k.push(q)}F.bands=k}return F}function Se(C,U,P,F,H,W){let[K,k,X]=C[P],[q,ue,fe]=U[P];S(W,K+X*F,k,K+X*(F+H),k,q+fe*(F+H),ue+.65,q+fe*F,ue+.65)}function he(C,U,P){let F=Ki(C),H=ut(C),W=ye(H,C+1)-ye(H,C),K=Re((C-M.s)/270,0,.79);for(let k of U.bands?[-1,0,1]:[-1]){let X=k<0?U:U.bands[k],q=k<0?P:P.bands[k];for(let ue=k<0&&U.bands?6:0;ue<(k<0&&U.bands?16:X.length-1);ue++){let[fe,Q]=X[ue],[Me,Y]=X[ue+1],[Ie,ve]=q[ue],[Ce,Ae]=q[ue+1];if(fi(fe,Me,Ie,Ce)<0||ur(fe,Me,Ie,Ce)>l||ur(Q,Y,ve,Ae)>u)continue;let Te=k<0&&ue>=6&&ue<16,Ge=Me===fe?0:(Y-Q)/(Me-fe),je=Re(W*-.54+Ge*.31+(Te?-.135:.003)+.032*Gn(ue*.83+C*.034)+.03*Cr(C),-.3,.17),It="rgb("+ii(236+je*121+F*3)+","+ii(166+je*144+F*51+K*24)+","+ii(93+je*106+F*84+K*40)+")";S(It,fe-.75,Q-.35,Me+.75,Y-.35,Ce+.75,Ae+1,Ie-.75,ve+1)}}if(O&&C-M.s<28&&U[11][1]<u&&P[11][1]>0){let k=(U[11][2]+P[11][2])*.5,X=fi(.2,P[11][1]-U[11][1]);c.save(),c.beginPath();for(let[Me,Y]of U)c.lineTo(Me,Y);for(let Me=P.length-1;Me>=0;Me--)c.lineTo(P[Me][0],P[Me][1]);c.clip(),c.globalCompositeOperation="overlay",c.globalAlpha=.52*(1-Re((C-M.s)/28,0,1));let q=l*.5-h*m-f%7*k,ue=P[11][1]+C%7*X,fe=k*7/512,Q=X*7/512;c.translate(q,ue),c.scale(fe,Q),v(O,-q/fe,-ue/Q,l/fe,u/Q),c.restore()}if(C-M.s<95){for(let k of[8,11,14])for(let X of[-1,1]){let q=1.02*X+Gn(C*.023+k*.61)*.54;Se(U,P,k,q,.42,"#64371f37"),Se(U,P,k,q+.42,.081,"#ffe4a33f")}for(let k=0;k<(C-M.s<25?18:2);k++){let X=7+ii(Cr(C*3+k)*9),[q,ue,fe]=U[X],Q=Cr(C+11*k)*3-.6;v(k%2?"#793c2833":"#ffe1a659",q+Q*fe,ue,.11*fe+.1,.022*fe+.35)}}if(C%5===0){let k=Cr(C+3)>.5?1:-1,X=H+k*(Ot(C)+1+Cr(C+2)*18),[q,ue,fe]=j(X,ye(X,C),C),Q=fe*(.22+Cr(C)*1.25);q>-Q&&q<l+Q&&(A("#9f542a8c",q-Q*.5,ue,Q*1.29,Q*.18),S("#794736",q-Q,ue,q-.5*Q,ue-Q*.71,q+Q*.4,ue-Q*.82,q+Q,ue-.11*Q,q+.47*Q,ue+Q*.09),S("#c77d4f",q-.5*Q,ue-Q*.71,q+.41*Q,ue-Q*.83,q+Q,ue-.1*Q,q-.03*Q,ue-.29*Q))}C%16===0&&ge(C),(C===46||C>0&&C<=Wt&&C%1e3===0)&&ie(C)}let Z=[],$=[],ae=0;function te(C){for(let U of C.list){let P=Z[U.i]??={};U.round>0&&P.round!==U.round&&(P.fired=C.t),P.round=U.round,P.age=U.round&&!U.reboot&&!U.out?fi(0,C.t-P.fired):1/0}}function ce(C,U,P,F){if(!e||U<8)return;let H=jt(C.model),W=H==="rocket",K=H==="twin",k=Z[C.i].age,X=Xi(C),q=C.ammo?X===3?"#ffe955":X===2?"#ff9222":"#a2edff":Ds,ue=!W&&k<.068?j(C.x+C.dx,C.y+1.91+C.dy,C.s+C.beam):null;for(let fe of K&&!p?[-1,1]:[0]){let Q=!fe||fe===(C.round%2?1:-1),Me=Q?fi(0,1-k/.103):0,Y=p?1.04:P*.76+fe*.99,Ie=p?[-1.68,-1.56,-1.47,-1.48][n]:F+(K?.1:0);if(c.save(),c.translate(Y,Ie),p){if(E($e,.09,-.19,.32,.03,-.06,.49,.22),E(Nt,.028,-.19,.31,.03,-.06,.49,.21),c.translate(-Me*.12,0),W){v($e,-.21,-.227,1.4,.455),v(_(-.21,.2,Nt,pn,$e),-.18,-.21,1.42,.42);for(let ve of[-.19,.16,.83,1.16])v($e,ve,-.25,.11,.5);for(let ve=0;ve<3;ve++)E("#ff9c22",.05,.39+ve*.14,.081,.5+ve*.14,-.081);v(Nt,1.2,-.24,.09,.48)}else{let ve=K?.12:.19;v($e,-.22,-ve,.71,ve*2),v(Nt,-.19,-ve,.67,.036),v($e,.46,-ve*.42,.94,ve*.84),v(Nt,.59,-ve*.36,.8,.025);for(let Ce=0;Ce<5;Ce++)v(pn,.52+.086*Ce,-ve*.65,.05,ve*1.3);v(pn,1.29,-ve*.6,.19,ve*1.2);for(let Ce=0;Ce<4;Ce++)v("#c7934e",-.15+Ce*.069,-ve*.6,.042,ve)}v(q,.19,-.054,.057,.07),c.translate(W?1.31:1.49,0)}else{let ve=K?-.57*fe:0;for(let Ce of[-1,1])E($e,.074,Ce*.063,0,ve+Ce*.086,.68),E(Nt,.021,Ce*.063,0,ve+Ce*.086,.68);if(c.translate(0,Me*.082),W){v($e,-.32,-.28,.64,.42),A($e,0,-.31,.24,.2),A(Nt,0,-.31,.203,.17),A($e,0,-.31,.165,.136),A(pn,0,-.11,.35,.31),A(Nt,0,-.11,.29,.265),A($e,0,-.11,.26,.233),A("#452621",0,-.11,.21,.179);for(let Ce=0;Ce<8;Ce++)A("#f6bd60",vx(Ce*bo/4)*.309,-.11+Gn(Ce*bo/4)*.273,.02);v(q,-.1,.071,.2,.039)}else{let Ce=K?.124:.22;if(v($e,-.084,-.38,.168,.39),v(pn,-.11,-.43,.22,.118),v(Nt,-.108,-.43,.216,.025),v($e,-Ce,-.24,2*Ce,.41),v(pn,-Ce+.02,-.215,2*Ce-.04,.33),v(Nt,-Ce+.03,-.195,2*Ce-.06,.03),v(q,-Ce*.54,-.098,Ce*1.08,.046),!K)for(let Ae=0;Ae<4;Ae++)v("#ddb45d",Ce+.01,-.15+Ae*.065,.101,.046)}c.translate(0,W?-.51:-.435)}if(Q&&k<.068){if(ue){let Ce=c.getTransform(),Ae=a.width/l;c.save(),c.setTransform(Ae,0,0,Ae,0,0),E("#ff7829c2",K?3:5,Ce.e/Ae,Ce.f/Ae,ue[0],ue[1]),E("#fff9be",K?1:2,Ce.e/Ae,Ce.f/Ae,ue[0],ue[1]),c.restore()}let ve=(W?.44:K?.19:.28)*(.66+Me*.42);A("#ff862886",0,0,ve*1.32),A("#ffe05a",0,0,ve*.75),A(Hi,0,0,ve*.46)}if(!W&&Q&&k<.28){let ve=k,Ce=fe||1;c.translate(Ce*(.22+3*ve)*(p?-1:1),.4-3*ve+9*ve*ve),c.rotate(ve*29),v("#f1b954",-.069,-.027,.138,.054),v(Hi,-.06,-.021,.1,.012)}c.restore()}}function Pe(C,U){let P=q=>j(C.rx+(C.ex-C.rx)*q,C.ry+(C.ey-C.ry)*q,C.rs+(C.es-C.rs)*q),F=P(U),H=P(fi(0,U-.07));if(!F||!H)return;let[W,K,k]=F;if(W<-3*k||W>l+3*k||K<-3*k||K>u+3*k)return;c.save();for(let q=10;q>0;q--){if(U<q*.025)continue;let ue=P(U-q*.025);if(!ue||ue[2]>u*.32)continue;let fe=ue[2]*(.21+q*.065);c.globalAlpha=(11-q)*.066,c.drawImage(D,ue[0]-fe,ue[1]-fe,2*fe,2*fe)}c.globalAlpha=1,E("#ff622baf",fi(2,k*.18),H[0],H[1],W,K),E("#fff496",fi(1,k*.077),H[0],H[1],W,K),c.translate(W,K),c.rotate(Math.atan2(K-H[1],W-H[0]));let X=fi(k,10);c.scale(X,X),S($e,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),v(Nt,-.21,-.08,.33,.057),A("#ff782195",-.2,0,.25),A(Hi,-.2,0,.105),c.restore()}function me(C,U){for(;ae<C.spent.length;){let P=xt[C.spent[ae++]];$.push({x:P.x,s:P.s,y:ye(P.x,P.s),t:0})}for(let P of C.list){let F=Z[P.i]??={};if(P.round&&P.rocketT>=0&&P.exploded!==P.round){let H=(C.t-P.rocketT)/.32;H>=0&&H<=1&&Pe(P,H)}if(P.exploded&&P.exploded!==F.exploded&&$.push({x:P.ex,y:P.ey,s:P.es,t:0}),F.exploded=P.exploded,P.wreck&&F.wreck!==P.wreck&&$.push({x:P.x,s:P.s,y:P.y,t:0,driver:!0}),P.det&&F.det!==P.det&&$.push({x:P.tx,s:P.ts,y:P.ty,t:0}),P.use&&F.use!==P.use&&P.used!==1&&$.push({x:P.ox,s:P.os,y:P.oy,t:0,kind:P.used}),P.used===1&&C.t-P.useT<.8){let H=Re((C.t-P.useT)/.8,0,1),W=j(P.ox+H*(P.tx-P.ox),P.oy+H*(P.ty-P.oy)+20*H*(1-H),P.os+H*(P.ts-P.os));W&&(A($e,W[0],W[1],W[2]*.24),A("#ff7821",W[0],W[1],W[2]*.17))}F.wreck=P.wreck,F.det=P.det,F.use=P.use}for(let P=$.length-1;P>=0;P--){let F=$[P],H=F.t+=U,W=F.kind===3?4:F.kind===2?.65:2.2;if(H>W){$.splice(P,1);continue}let K=j(F.x,F.y,F.s);if(!K)continue;let[k,X,q]=K;if(!(k<-6*q||k>l+6*q||q>u*.5)){if(c.save(),c.translate(k,X),c.scale(q,q),c.globalAlpha=Re((W-H)*1.7,0,1),F.kind===2)c.beginPath(),c.ellipse(0,0,22*H,4*H,0,0,bo*2),c.lineWidth=.145,c.strokeStyle="#de92ff",c.stroke();else{for(let ue=0;ue<16;ue++){let fe=(1+Cr(23*ue))*ur(1,.2+4*H),Q=vx(ue*2.4)*fe*1.2,Me=-fe*(1+.6*Gn(ue))-H*2,Y=c.createRadialGradient(Q,Me,0,Q,Me,fe*1.8);!F.kind&&H<.5+.18*Cr(ue)?(Y.addColorStop(0,"#fffadc"),Y.addColorStop(.38,"#ffb911"),Y.addColorStop(.72,"#fc4300bd")):(Y.addColorStop(0,"#26242bd9"),Y.addColorStop(.51,"#504b49b3")),Y.addColorStop(1,"#52453700"),A(Y,Q,Me,fe*1.8)}if(F.driver){c.translate(6*H,-1.3-fi(0,H*(10-6*H))),c.rotate(H*6),E($e,.36,0,-.3,0,.37),A(Nt,0,-.57,.22);for(let ue of[-1,1])E($e,.145,0,-.21,ue*.52,-.36,ue*.73,.06),E(pn,.18,0,.27,ue*.32,.61,ue*.46,1.02)}}c.restore()}}}function z(C){let[U,P,F]=j(C.x,C.y,C.s),H=yx[C.model],W=ye(C.x,C.s),K=j(C.x,W,C.s);if(U<-4*F||U>l+4*F||P<0||P>u+4*F)return;c.save(),c.translate(...K.slice(0,2)),c.scale(F,F),c.globalAlpha=Re(.71-(C.y-W)*.11,.1,.7),A("#51291e",-.17,.015,1.87,.28),c.restore(),c.save(),c.translate(U,P),c.scale(F,F);let k=Re(C.roll,-.28,.28),X=C.model===2?.21:C.model===1||C.model===3?-.12:0,q=Re((C.vx/fi(8,C.v)-m)*.58,-.33,.33),ue=.27*C.land*Gn(C.land*14)+.025*Gn(C.s*1.9)-ur(.13,C.air*.7);for(let Q of[-1,1]){c.save(),c.translate(Q*1.24,-.53-k*Q),c.rotate(-k*.55),v($e,-.34,-.45,.68,.96),v(pn,-.24,-.47,.49,.95);for(let Me=0;Me<10;Me++){let Y=-.46+(C.s*.78+Me*.1)%.98;S("#1a1a1e",-.35,Y,0,Y+.06,.35,Y,.35,Y+.064,0,Y+.117,-.35,Y+.064),E("#5f554a",.012,-.3,Y,0,Y+.06,.3,Y)}v("#c8995d6b",.26,-.41,.035,.82),c.restore(),E($e,.083,Q*.35,-.45,Q*1.29,-.51-k*Q,Q*.67,-1.05),E(Nt,.033,Q*.35,-.47,Q*1.29,-.53-k*Q),E($e,.118,Q*1.2,-.58-k*Q,Q*.76,-1.25+ue);for(let Me=0;Me<7;Me++){let Y=Me/7;E(Me%3?s(C):Nt,.044,Q*(1.14-.44*Y),-.58-k*Q*(1-Y)-Y*(.65-ue),Q*(1.25-.44*Y),-.65-k*Q*(1-Y)-Y*(.65-ue))}}if(c.translate(0,ue),c.rotate(-k),n&&r){ce(C,F,q,n===1?-2.49:n===2?-2.02:C.model===0?-2.67:-2.31),o(C,!1);for(let Q of[-1,1]){let Me=Q*(n===1?.46:n===2?.164:.68);if(C.boost&&(S("#51e9ff",Me-.09,-.81,Me,.04+Gn(C.s)*.08,Me+.09,-.81),S(Hi,Me-.05,-.81,Me,-.32,Me+.05,-.81)),C.ram>1.34&&C.dir===Q){let Y=Q*(1+2.6*Gn((1.8-C.ram)*6.82));v(pn,0,-.89,Y,.16),v(H,Y-.19,-1.1,.38,.62)}}c.restore();return}let fe=-1.88-X;ce(C,F,q,fe-.07),v($e,-.88,-1.17,1.76,.74),S(H,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),S("#112934",-.83,-1.27,q-.69,fe,q+.69,fe,.83,-1.27),S("#275063",q-.67,fe,q+.4,fe,-.78,-1.28);for(let Q of[-1,1])if(E($e,.1,.86*Q,-1.13,q+Q*.68,fe),E($e,.065,-.66*Q,-1.25,q+Q*.62,fe),E(Nt,.019,.89*Q,-1.21,q+.71*Q,fe),v($e,Q*.83-.2,-1.15,.4,.22),v("#ff2312",Q*.83-.16,-1.11,.32,.105),v("#ffc477",Q*.83-.14,-1.1,.25,.026),A(Nt,Q*.6,-.71,.133),A($e,Q*.6,-.71,.097),C.boost&&(S("#51e9ff",Q*.69,-.7,Q*.6,-.12+Gn(C.s)*.08,Q*.49,-.7),S(Hi,Q*.65,-.7,Q*.6,-.32,Q*.55,-.7)),C.ram>1.34&&C.dir===Q){let Me=Q*(1+2.6*Gn((1.8-C.ram)*6.82));v(pn,0,-.89,Me,.16),v(H,Me-.19,-1.1,.38,.62)}v($e,-.54,-1.23,1.08,.39);for(let Q=-4;Q<=4;Q++)v(Nt,Q*.107-.014,-1.17,.029,.27);if(v(pn,-.84,-.61,1.68,.102),v(Nt,-.84,-.62,1.68,.028),v($e,q-.82,fe-.12,1.64,.17),v(H,q-.8,fe-.099,1.6,.084),[1,3,4].includes(C.model)){for(let Q of[-1,1])v(Q===1?pn:$e,Q*.72,-1.64,.084,.33);v($e,-1.18,-1.76,2.36,.17),v(H,-1.16,-1.75,2.32,.064)}v("#142535",-.28,-1.62,.56,.34),b(_x[C.model],0,-1.33,.33,Hi),E(Nt,.018,-.86,-1.37,-.22,-1.37),E("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Q of[-1,1]){E($e,.032,Q*.49,-.48,Q*.79,-.78,Q*1.11,-.78),E(Nt,.025,Q*.53,-.48,Q*.83,-.78),v("#e13a09",Q*.84-.15,-1.04,.29,.032),v(pn,q+Q*.72-.06,fe-.17,.12,.088);for(let Me=0;Me<4;Me++)A(Nt,Q*(.31+.08*Me),-.53,.017)}if(E($e,.022,.82,-1.29,.97,-2.72),S(Ds,.97,-2.72,1.51+Gn(C.s*.54)*.07,-2.49,.94,-2.38),C.model===0||C.model===2){c.save(),c.translate(0,-1.03),c.scale(1,.67);let Q=_(-.5,.46,"#4f4842","#18181c","#352f2b");A(Q,0,0,.49);for(let Me=0;Me<24;Me++)c.rotate(bo/12),v(Me%2?"#242429":"#393736",-.047,-.507,.093,.075);A(pn,0,0,.31),A($e,0,0,.253);for(let Me=0;Me<8;Me++)c.rotate(bo/4),E(Nt,.023,0,0,0,.227);A("#676157",0,0,.112),A($e,0,0,.059);for(let Me of[-1,1])E("#a0804e",.04,-.42,Me*.41,.42,-Me*.41);c.restore()}C.hit>.29&&(c.globalAlpha=.3,v("#ff5d0a",-.91,-1.26,1.82,.61)),c.restore()}function ke(C){let[U,P,F]=j(C.x,C.y,C.s),H=yx[C.model];c.save(),c.translate(U,P),c.scale(F,F),c.rotate(-C.pitch);let W=.42*C.land*Gn(C.land*14);for(let K of[-1,1]){let k=1.45*K;E($e,.12,k,-.58,K*.62,-1.29+W);for(let X=0;X<7;X++)E(X%3?s(C):Nt,.06,k-K*(X*.11),-.66-X*(.1-W/7),k-K*(X*.11+.11),-.51-X*(.1-W/7))}c.save(),c.translate(0,W),n&&r?o(C,!0):(S($e,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),S("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),E($e,.07,-.59,-1.96,.24,-1.34),S(H,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),S($e,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),E(Nt,.06,-.91,-.69,.83,-.69),v(H,-.86,-2.09,1.38,.092),v(Hi,1.93,-1.2,.209,.122),v(Ds,-1.91,-1.28,.14,.12),E($e,.026,-1.41,-1.14,-1.55,-2.93),S(Ds,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),b(_x[C.model],-.21,-.94,.41,Hi)),ce(C,F,0,0),c.restore();for(let K of[-1,1]){c.save(),c.translate(K*1.45,-.56+ur(.1,C.air)),c.rotate(C.s*1.7),A($e,0,0,.58),A(pn,0,0,.47),A($e,0,0,.41),A(H,0,0,.32),A($e,0,0,.27);for(let k=0;k<18;k++)c.rotate(bo/9),v("#363338",-.079,-.61,.164,.08),k%2===0&&E(Nt,.028,0,0,0,.26);A(H,0,0,.088),c.restore()}c.restore()}let ne=[],_e=[];function xe(C,U){let P=C.land>.19&&C.land>(_e[C.i]||0)+.035;if(_e[C.i]=C.land,!U||C.v<2||C.air>.06)return;let F=_o(C.s-M.s)<16,H=(1-Ki(C.s)*.52)*(.23+C.v/43+_o(C.steer)*.6),W=P?F?95:13:ii(Gi()+U*(F?122:25)*H);for(let K=0;K<W;K++){let k=Gi()>.5?1:-1,X=F&&Gi()<.69,q=(P?8.8:4.2*H)*Gi(),ue=C.x+k*1.23,fe=C.s-1.38+Gi()*.39;ne.push({x:ue,s:fe,y:ye(ue,fe)+.15,vx:C.vx*.37+k*(1+q),vy:q*(X?1:.38),vs:p?C.v*(P?.54:.34)-Gi()*5:-Gi()*3,t:0,r:X?.014+Gi()*.045:.72+Gi()*.66,grit:X})}}function we(C){let U=[];for(let P of ne){if(P.t+=C,P.t>1.24||P.s<M.s-36||P.grit&&P.y<ye(P.x,P.s))continue;P.x+=P.vx*C,P.y+=P.vy*C,P.s+=P.vs*C,P.vy-=C*(P.grit?9.81:1.25);let F=j(P.x,P.y,P.s);if(!F||P.s>M.s+164)continue;U.push(P);let[H,W,K]=F,k=K*(P.r+(P.grit?0:P.t*2.51));W-k>u||H+k<0||H-k>l||(P.grit?(c.globalAlpha=.8*(1-P.t/1.24),A("#8a441e",H,W,ur(2.2,k*.47),ur(1.5,k*.3))):(c.globalAlpha=(1-P.t/1.24)**2*(p?.57:.42),c.drawImage(D,H-k,W-k,2*k,2*k)))}ne=U,c.globalAlpha=1}function Ee(C){let U=fi(0,C.y-ye(C.x,C.s));T=ur(l/10.6,u/(7.25+.8*U)),g=u*(.68-.36*Re(U/8,0,1)),y=u*.49-U*T*.29,B();let P=l/T;for(let F=ii(C.s-P);F<=C.s+P;F++){let H=j(C.x,ye(C.x,F),F),W=j(C.x,ye(C.x,F+1),F+1),K=(H[1]-W[1])/T,k=Re(K*1.9,-.75,.75);S("rgb("+ii(232+22*k)+","+ii(156+38*k)+","+ii(75+31*k)+")",H[0]-.6,H[1],W[0]+.6,W[1],W[0]+.6,u,H[0]-.6,u),E("#ffdb8d",2,H[0],H[1],W[0],W[1]);for(let X=1;X<16;X++){let q=Cr(F+X*2.16);v(X%2?"#893d272c":"#ffcd7888",H[0]+q*T,H[1]+(W[1]-H[1])*q+Cr(F*X*.06)*u*.44,T*.062,1.6)}}if(O){c.save(),c.globalCompositeOperation="overlay",c.globalAlpha=.5;let F=T*8/512,H=C.s%8*T;c.translate(-H,g),c.scale(F,F*.43),v(O,H/F,0,l/F,(u-g)/(F*.43)),c.restore()}A("#59311d6e",l*.51,g+U*T,T*2.4,T*.092),ke(C)}function be(C){let U=j(C.x,ye(C.x,C.s),C.s);if(!U)return;let[P,F,H]=U;if(P<-H*3||P>l+H*3||F<-H*4)return;let W={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[C.kind],K=Re((C.s-M.s)*.014,1,2.5);if(c.save(),c.translate(P,F),c.scale(H,H),A("#491c1088",0,.04,1.45,.22),W){v(W+"33",-.49,-6,.98,5),v($e,-.8,-1.35,1.6,1.35);for(let k of[-1,1])v(pn,k*.66-.07,-1.33,.14,1.28),v(W,k*.49-.035,-1.27,.07,1.16);v(W,-.81,-1.3,1.62,.14),A($e,0,-2.4*K,.75*K),A(W,0,-2.4*K,.68*K),b({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[C.kind],0,-2.09*K,.87*K,$e)}else{if(C.kind==="tires")for(let k=0;k<3;k++)v(k===1?"#38373a":$e,-.85,-.36*(k+1),1.7,.33),A(pn,0,-.36*(k+1),.85,.079);else if(C.kind==="barrel"){v("#a44129",-.56,-1.24,1.12,1.24),A(pn,0,-1.24,.56,.1);for(let k of[.3,.93])v(Nt,-.58,-k,1.16,.09)}else{v("#42342f",-1,-.94,2,.94),v(pn,-.66,-1.22,1,.42);for(let k=-3;k<=3;k++)v(Nt,k*.19,-.87,.06,.74)}S("#ffc756",0,-2.83*K,.73*K,-1.53*K,-.73*K,-1.53*K),b("!",0,-1.71*K,.91*K,$e)}c.restore()}function Xe(C){for(let U of[-1,1]){let P=ut(C.s)+U*Ot(C.s),F=j(P,ye(P,C.s),C.s);if(!F)continue;let[H,W,K]=F;v($e,H-.12*K,W-4*K,.24*K,4*K),v("#ffbb26",H-.65*K,W-4*K,1.3*K,2.3*K);for(let k of[3.8,3])E($e,K*.24,H-.54*K,W-(k-.52)*K,H,W-k*K),E($e,K*.24,H,W-k*K,H+.54*K,W-(k-.52)*K)}}function it(C,U,P){let F=P===3?18:P===1?13.8:P===4?7.8:10.25,H=P===3?2.68:P===1?6.18:P===4?3.13:4.15;h=P===3?ur(l*1.66,u*2.18):ur(l*.89,u*.93)*(1-U.v*.00155-U.boost*.041),f=U.x-F*m,d=U.s-F;let W=Re(U.pitch,-.25,.24)*.56;x=fi(U.y+H-W*F,ye(f,d)+1.6),y=u*(P===3?.75:.787)-(x-U.y)*h/F,B();let K=C.list.filter(q=>!q.out&&!q.reboot&&q.s>d+2.4&&q.s<M.s+278&&(!q.done||q===U)).sort((q,ue)=>q.s-ue.s);if(!C.test){for(let q=U.cursor;q<xt.length&&xt[q].s-U.s<210;q++)C.spent.includes(q)||K.push(xt[q]);for(let[q,,ue]of Zn){let fe=q-ue*.57;fe>U.s-5&&fe<U.s+212&&K.push({kind:"jump",s:fe})}K.sort((q,ue)=>q.s-ue.s)}se=_o(U.x-ut(U.s))>12;let k=ii(U.s+280),X=ee(k);for(let q=k-1;q>d+.29;q--){let ue=q-U.s,fe=ue>130?8:ue>60?4:ue>24?2:1;if(q%fe&&q!==46)continue;let Q=ee(q);for(he(q,X,Q),X=Q;K.length&&K[K.length-1].s>=q;){let Me=K.pop();Me.kind==="jump"?Xe(Me):Me.kind?be(Me):z(Me)}}}function V(C,U,P,F){n=C.series||0,l=innerWidth,u=innerHeight;let H=ur(devicePixelRatio,1.6,2048/l);(a.width!==ii(l*H)||a.height!==ii(u*H))&&(a.width=ii(l*H),a.height=ii(u*H)),c.setTransform(H,0,0,H,0,0),M=U,p=F===2,m+=(Math.tan(U.yaw*.89)-m)*(1-Math.exp(-P*7.2)),h=u*.91,c.save(),e&&te(C),p?Ee(U):it(C,U,F);for(let K of C.list)!K.out&&!K.reboot&&(!p||K===U)&&_o(K.s-U.s)<125&&xe(K,P);we(P),e&&me(C,P);let W=c.createRadialGradient(l*.5,u*.48,u*.25,l*.5,u*.48,Math.hypot(l,u)*.55);W.addColorStop(0,"#06101d00"),W.addColorStop(1,"#07101c55"),v(W,0,0,l,u),c.restore()}function L(){Z.length=$.length=ae=0,m=0,ne=[],_e=[],M=null}return{draw:V,project:J,reset:L}}var $p=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return gM(e).buffer}};function gM(i){let e=0;for(let r of i)e+=r.byteLength;let t=new Uint8Array(e),n=0;for(let r of i){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,n),n+=r.byteLength}return t}function Kp(i){return new Zp(i).unpack()}function jp(i){let e=new Jp,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Zp=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,r="",s,o;for(;n<e;)s=t[n],s<160?(o=s,n++):(s^192)<32?(o=(s&31)<<6|t[n+1]&63,n+=2):(s^224)<16?(o=(s&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(s&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(n===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Jp=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>n(r+1)):n(r+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),r=e/2**n-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|n+1023<<20|s/o&1048575,c=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let o=t[s];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new $p,this._textEncoder=new TextEncoder}};var Mx=!0,Tx=!0;function Qa(i,e,t){let n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function Rr(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){_l("Unable to polyfill events");return}let r=i.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,c){if(a!==e)return s.apply(this,arguments);let l=u=>{let h=t(u);h&&(c.handleEvent?c.handleEvent(h):c(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),s.apply(this,[a,l])};let o=r.removeEventListener;r.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function wx(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Mx=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function Ex(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Tx=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function _l(){if(typeof window=="object"){if(Mx)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function ec(i,e){Tx&&console.warn(i+" is deprecated, please use "+e+" instead.")}function Ax(i){let e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(n){let r=parseInt(n.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Qa(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Qa(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Qa(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=Qa(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Sx(i){return Object.prototype.toString.call(i)==="[object Object]"}function e0(i){return Sx(i)?Object.keys(i).reduce(function(e,t){let n=Sx(i[t]),r=n?e0(i[t]):i[t],s=n&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):i}function Qp(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Qp(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(r=>{Qp(i,i.get(r),t)})}))}function t0(i,e,t){let n=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Qp(i,a,r)})}),r}var _f={};Nl(_f,{fixNegotiationNeeded:()=>a0,shimAddTrackRemoveTrack:()=>o0,shimAddTrackRemoveTrackWithNative:()=>Rx,shimGetSendersWithDtmf:()=>r0,shimGetUserMedia:()=>vf,shimMediaStream:()=>n0,shimOnTrack:()=>i0,shimPeerConnection:()=>yf,shimSenderReceiverGetStats:()=>s0});var Cx=_l;function vf(i,e){if(e.version>=64)return;let t=i&&i.navigator;if(!t.mediaDevices)return;let n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof a[l]=="object"?a[l]:{ideal:a[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let h=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(u.ideal!==void 0){c.optional=c.optional||[];let f={};typeof u.ideal=="number"?(f[h("min",l)]=u.ideal,c.optional.push(f),f={},f[h("max",l)]=u.ideal,c.optional.push(f)):(f[h("",l)]=u.ideal,c.optional.push(f))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[h("",l)]=u.exact):["min","max"].forEach(f=>{u[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[h(f,l)]=u[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},r=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(u,h,f){h in u&&!(f in u)&&(u[f]=u[h],delete u[h])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(x=>x.kind==="videoinput");let d=f.find(x=>h.some(y=>x.label.toLowerCase().includes(y)));return!d&&f.length&&h.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=n(a.video),Cx("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Cx("chrome: "+JSON.stringify(a)),c(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){r(a,u=>{t.webkitGetUserMedia(u,c,h=>{l&&l(s(h))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,l=>a(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(s(u))))}}}function n0(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function i0(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):o={track:s.track};let a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.id):o={track:s};let a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Rr(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function r0(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=r.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],n.apply(this,[s]),s.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){let e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function s0(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){let n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){let o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});let r=i.RTCPeerConnection.prototype.addTrack;r&&(i.RTCPeerConnection.prototype.addTrack=function(){let o=r.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>t0(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){let n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){let s=n.apply(this,[]);return s.forEach(o=>o._pc=this),s}),Rr(i,"track",r=>(r.receiver._pc=r.srcElement,r)),i.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(o=>t0(o,s.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;let t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){let r=arguments[0],s,o,a;return this.getSenders().forEach(c=>{c.track===r&&(s?a=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(o?a=!0:o=c),c.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Rx(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};let r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function o0(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Rx(i);let t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};let n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(d=>d.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let h=new i.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}n.apply(this,[u])};let r=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},i.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(y=>y===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(y=>y.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let x=this._streams[h.id];if(x)x.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let y=new i.MediaStream([u]);this._streams[h.id]=y,this._reverseStreams[y.id]=h,this.addStream(y)}return this.getSenders().find(y=>y.track===u)};function s(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],x=l._streams[d.id];h=h.replace(new RegExp(x.id,"g"),d.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function o(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],x=l._streams[d.id];h=h.replace(new RegExp(d.id,"g"),x.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){let u=i.RTCPeerConnection.prototype[l],h={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[x=>{let y=s(this,x);f[0].apply(null,[y])},x=>{f[1]&&f[1].apply(null,x)},arguments[2]]):u.apply(this,arguments).then(x=>s(this,x))}};i.RTCPeerConnection.prototype[l]=h[l]});let a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:s(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(y=>u.track===y)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function yf(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]})}function a0(i,e){e.version>102||Rr(i,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var Mf={};Nl(Mf,{shimAddTransceiver:()=>p0,shimCreateAnswer:()=>x0,shimCreateOffer:()=>g0,shimGetDisplayMedia:()=>Px,shimGetParameters:()=>m0,shimGetStats:()=>l0,shimGetUserMedia:()=>bf,shimOnTrack:()=>c0,shimPeerConnection:()=>Sf,shimRTCDataChannel:()=>d0,shimReceiverGetStats:()=>h0,shimRemoveStream:()=>f0,shimSenderGetStats:()=>u0});function bf(i,e){let t=i&&i.navigator;if(!t.mediaDevices)return;let n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){ec("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},n&&n.prototype.getSettings){let o=n.prototype.getSettings;n.prototype.getSettings=function(){let a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){let o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Px(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function c0(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Sf(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]}))}function l0(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){let[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[s||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,h)=>{c.set(h,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(o,a)}}function u0(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;let e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function h0(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;let e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n}),Rr(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function f0(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){ec("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function d0(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function p0(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(s){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function m0(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;let t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function g0(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function x0(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;let t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Tf={};Nl(Tf,{shimAudioContext:()=>w0,shimCallbacksAPI:()=>_0,shimConstraints:()=>Ix,shimCreateOfferLegacy:()=>T0,shimGetUserMedia:()=>b0,shimLocalStreamsAPI:()=>v0,shimRTCIceServerUrls:()=>S0,shimRemoteStreamsAPI:()=>y0,shimTrackEventTransceiver:()=>M0});function v0(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){let e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(r=>e.call(this,r,n)),n.getVideoTracks().forEach(r=>e.call(this,r,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function y0(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(s)>=0)return;n._remoteStreams.push(s);let o=new Event("addstream");o.stream=s,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function _0(i){if(typeof i!="object"||!i.RTCPeerConnection)return;let e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f},e.createAnswer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=n.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f};let a=function(c,l,u){let h=r.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h};e.setLocalDescription=a,a=function(c,l,u){let h=s.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.setRemoteDescription=a,a=function(c,l,u){let h=o.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.addIceCandidate=a}function b0(i){let e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>n(Ix(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,r,s){e.mediaDevices.getUserMedia(n).then(r,s)}.bind(e))}function Ix(i){return i&&i.video!==void 0?Object.assign({},i,{video:e0(i.video)}):i}function S0(i){if(!i.RTCPeerConnection)return;let e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,r){if(n&&n.iceServers){let s=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(ec("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(n.iceServers[o])}n.iceServers=s}return new e(n,r)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function M0(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function T0(i){let e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function w0(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}var C0={};Nl(C0,{removeExtmapAllowMixed:()=>Af,shimAddIceCandidateNullOrEmpty:()=>Tl,shimConnectionState:()=>Ef,shimMaxMessageSize:()=>Sl,shimParameterlessSetLocalDescription:()=>wl,shimRTCIceCandidate:()=>bl,shimRTCIceCandidateRelayProtocol:()=>wf,shimSendThrowTypeError:()=>Ml});var tc=am(A0());function bl(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;let e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let r=new e(n),s=tc.default.parseCandidate(n.candidate);for(let o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,Rr(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function wf(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Rr(i,"icecandidate",e=>{if(e.candidate){let t=tc.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Sl(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=tc.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let u=tc.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},n=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},r=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=tc.default.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=n(arguments[0]),l=r(c),u=s(arguments[0],c),h;l===0&&u===0?h=Number.POSITIVE_INFINITY:l===0||u===0?h=Math.max(l,u):h=Math.min(l,u);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return h}}),this._sctp=f}return o.apply(this,arguments)}}function Ml(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let o=r.send;r.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}let n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){let s=n.apply(this,arguments);return t(s,this),s},Rr(i,"datachannel",r=>(t(r.channel,r.target),r))}function Ef(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;let e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Af(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&r instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function Tl(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function wl(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;let t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var xM=am(A0());function Dx({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=_l,n=Ax(i),r={browserDetails:n,commonShim:C0,extractVersion:Qa,disableLog:wx,disableWarnings:Ex,sdp:xM};switch(n.browser){case"chrome":if(!_f||!yf||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=_f,Tl(i,n),wl(i,n),vf(i,n),n0(i,n),yf(i,n),i0(i,n),o0(i,n),r0(i,n),s0(i,n),a0(i,n),bl(i,n),wf(i,n),Ef(i,n),Sl(i,n),Ml(i,n),Af(i,n);break;case"firefox":if(!Mf||!Sf||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=Mf,Tl(i,n),wl(i,n),bf(i,n),Sf(i,n),l0(i,n),c0(i,n),f0(i,n),u0(i,n),h0(i,n),d0(i,n),p0(i,n),m0(i,n),g0(i,n),x0(i,n),bl(i,n),Ef(i,n),Sl(i,n),Ml(i,n);break;case"safari":if(!Tf||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Tf,Tl(i,n),wl(i,n),S0(i,n),T0(i,n),_0(i,n),v0(i,n),y0(i,n),M0(i,n),b0(i,n),w0(i,n),bl(i,n),wf(i,n),Sl(i,n),Ml(i,n),Af(i,n);break;default:t("Unsupported browser!");break}return r}var vM=Dx({window:typeof window>"u"?void 0:window}),R0=vM;function Mo(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}var Rf=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,r=Math.ceil(n/this.chunkedMTU),s=0,o=0;for(;o<n;){let a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:s,data:c,total:r};t.push(l),o=a,s++}return this._dataCount++,t}}};function yM(i){let e=0;for(let r of i)e+=r.byteLength;let t=new Uint8Array(e),n=0;for(let r of i)t.set(r,n),n+=r.byteLength;return t}var P0=R0.default||R0,El=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return P0.browserDetails.browser}getVersion(){return P0.browserDetails.version||0}isUnifiedPlanSupported(){let i=this.getBrowser(),e=P0.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},_M=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),Ux=()=>Math.random().toString(36).slice(2),Lx={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},I0=class extends Rf{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(r){r.target&&t(r.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Lx,this.browser=El.getBrowser(),this.browserVersion=El.getVersion(),this.pack=jp,this.unpack=Kp,this.supports=(function(){let t={browser:El.isBrowserSupported(),webRTC:El.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(Lx),t.audioVideo=!0;let r;try{r=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!El.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=_M,this.randomToken=Ux}},di=new I0,bM="PeerJS: ";var D0=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[bM,...t];for(let r in n)n[r]instanceof Error&&(n[r]="("+n[r].name+") "+n[r].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},Ve=new D0,z0={},SM=Object.prototype.hasOwnProperty,ri="~";function Cl(){}Object.create&&(Cl.prototype=Object.create(null),new Cl().__proto__||(ri=!1));function MM(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function kx(i,e,t,n,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new MM(t,n||i,r),o=ri?ri+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],s]:i._events[o].push(s):(i._events[o]=s,i._eventsCount++),i}function Cf(i,e){--i._eventsCount===0?i._events=new Cl:delete i._events[e]}function Wn(){this._events=new Cl,this._eventsCount=0}Wn.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)SM.call(t,n)&&e.push(ri?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Wn.prototype.listeners=function(e){var t=ri?ri+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,s=n.length,o=new Array(s);r<s;r++)o[r]=n[r].fn;return o};Wn.prototype.listenerCount=function(e){var t=ri?ri+e:e,n=this._events[t];return n?n.fn?1:n.length:0};Wn.prototype.emit=function(e,t,n,r,s,o){var a=ri?ri+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,u,h;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,r),!0;case 5:return c.fn.call(c.context,t,n,r,s),!0;case 6:return c.fn.call(c.context,t,n,r,s,o),!0}for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];c.fn.apply(c.context,u)}else{var f=c.length,d;for(h=0;h<f;h++)switch(c[h].once&&this.removeListener(e,c[h].fn,void 0,!0),l){case 1:c[h].fn.call(c[h].context);break;case 2:c[h].fn.call(c[h].context,t);break;case 3:c[h].fn.call(c[h].context,t,n);break;case 4:c[h].fn.call(c[h].context,t,n,r);break;default:if(!u)for(d=1,u=new Array(l-1);d<l;d++)u[d-1]=arguments[d];c[h].fn.apply(c[h].context,u)}}return!0};Wn.prototype.on=function(e,t,n){return kx(this,e,t,n,!1)};Wn.prototype.once=function(e,t,n){return kx(this,e,t,n,!0)};Wn.prototype.removeListener=function(e,t,n,r){var s=ri?ri+e:e;if(!this._events[s])return this;if(!t)return Cf(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!n||o.context===n)&&Cf(this,s);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||r&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[s]=c.length===1?c[0]:c:Cf(this,s)}return this};Wn.prototype.removeAllListeners=function(e){var t;return e?(t=ri?ri+e:e,this._events[t]&&Cf(this,t)):(this._events=new Cl,this._eventsCount=0),this};Wn.prototype.off=Wn.prototype.removeListener;Wn.prototype.addListener=Wn.prototype.on;Wn.prefixed=ri;Wn.EventEmitter=Wn;z0=Wn;var To={};Mo(To,"ConnectionType",()=>Us);Mo(To,"PeerErrorType",()=>on);Mo(To,"BaseConnectionErrorType",()=>L0);Mo(To,"DataConnectionErrorType",()=>V0);Mo(To,"SerializationType",()=>kf);Mo(To,"SocketEventType",()=>Ls);Mo(To,"ServerMessageType",()=>Hn);var Us=(function(i){return i.Data="data",i.Media="media",i})({}),on=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),L0=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),V0=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),kf=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Ls=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),Hn=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({}),Fx="1.5.5",U0=class extends z0.EventEmitter{constructor(e,t,n,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+r+"peerjs?key="+s}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Fx),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Ve.log("Server message received:",s)}catch{Ve.log("Invalid server message",r.data);return}this.emit(Ls.Message,s)},this._socket.onclose=r=>{this._disconnected||(Ve.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Ls.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ve.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ve.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:Hn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Ls.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Pf=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Us.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(n.label,r);n._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ve.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Ve.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ve.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:Hn.Candidate,payload:{candidate:o.candidate,type:r,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ve.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(L0.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ve.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(L0.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ve.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ve.log("Listening for data channel"),e.ondatachannel=o=>{Ve.log("Received data channel");let a=o.channel;s.getConnection(t,n)._initializeDataChannel(a)},Ve.log("Listening for remote stream"),e.ontrack=o=>{Ve.log("Received remote stream");let a=o.streams[0],c=s.getConnection(t,n);if(c.type===Us.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ve.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,r=this.connection.dataChannel;r&&(n=!!r.readyState&&r.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);Ve.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ve.log("Set localDescription:",n,`for:${this.connection.peer}`);let r={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Us.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:Hn.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(on.WebRTC,r),Ve.log("Failed to setLocalDescription, ",r))}}catch(n){t.emitError(on.WebRTC,n),Ve.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();Ve.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ve.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:Hn.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(on.WebRTC,r),Ve.log("Failed to setLocalDescription, ",r)}}catch(n){t.emitError(on.WebRTC,n),Ve.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,r=this.connection.provider;Ve.log("Setting remote description",t);let s=this;try{await n.setRemoteDescription(t),Ve.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(on.WebRTC,o),Ve.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ve.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ve.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(on.WebRTC,t),Ve.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ve.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ve.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Ve.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},If=class extends z0.EventEmitter{emitError(e,t){Ve.error("Error:",t),this.emit("error",new k0(`${e}`,t))}},k0=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Df=class extends If{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},Lf=class i extends Df{static#e=this.ID_PREFIX="mc_";get type(){return Us.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||i.ID_PREFIX+di.randomToken(),this._negotiator=new Pf(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ve.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ve.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ve.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case Hn.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case Hn.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Ve.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ve.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let r of n)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},F0=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${n}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Fx),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ve.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==di.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===di.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ve.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Uf=class i extends Df{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Us.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||i.ID_PREFIX+Ux(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Pf(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ve.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ve.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ve.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(V0.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Hn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Hn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ve.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},Rl=class extends Uf{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Uf.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ve.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Al=class extends Rl{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new Rf,this.serialization=kf.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Kp(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let r=yM(n.data);this._handleDataMessage({data:r})}}_send(e,t){let n=jp(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ve.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},N0=class extends Rl{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=kf.None}},O0=class extends Rl{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=di.chunkedMTU){this.emitError(V0.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=kf.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var B0=class i extends If{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:N0,json:O0,binary:Al,"binary-utf8":Al,default:Al},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:di.CLOUD_HOST,port:di.CLOUD_PORT,path:"/",key:i.DEFAULT_KEY,token:di.randomToken(),config:di.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==di.CLOUD_HOST?this._options.secure=di.isSecure():this._options.host==di.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ve.setLogFunction(this._options.logFunction),Ve.logLevel=this._options.debug||0,this._api=new F0(t),this._socket=this._createServerConnection(),!di.supports.audioVideo&&!di.supports.data){this._delayedAbort(on.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!di.validateId(n)){this._delayedAbort(on.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(on.ServerError,r))}_createServerConnection(){let e=new U0(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Ls.Message,t=>{this._handleMessage(t)}),e.on(Ls.Error,t=>{this._abort(on.SocketError,t)}),e.on(Ls.Disconnected,()=>{this.disconnected||(this.emitError(on.Network,"Lost connection to server."),this.disconnect())}),e.on(Ls.Close,()=>{this.disconnected||this._abort(on.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,r=e.src;switch(t){case Hn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Hn.Error:this._abort(on.ServerError,n.msg);break;case Hn.IdTaken:this._abort(on.UnavailableID,`ID "${this.id}" is taken`);break;case Hn.InvalidKey:this._abort(on.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Hn.Leave:Ve.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case Hn.Expire:this.emitError(on.PeerUnavailable,`Could not connect to peer ${r}`);break;case Hn.Offer:{let s=n.connectionId,o=this.getConnection(r,s);if(o&&(o.close(),Ve.warn(`Offer received for existing Connection ID:${s}`)),n.type===Us.Media){let c=new Lf(r,this,{connectionId:s,_payload:n,metadata:n.metadata});o=c,this._addConnection(r,o),this.emit("call",c)}else if(n.type===Us.Data){let c=new this._serializers[n.serialization](r,this,{connectionId:s,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(r,o),this.emit("connection",c)}else{Ve.warn(`Received malformed connection type:${n.type}`);return}let a=this._getMessages(s);for(let c of a)o.handleMessage(c);break}default:{if(!n){Ve.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=n.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):Ve.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ve.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(on.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Ve.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(on.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ve.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new Lf(e,this,{...n,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Ve.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let r of n)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ve.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ve.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ve.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ve.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ve.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(on.ServerError,t))}};var Nx=B0;var bt=i=>document.getElementById(i),TM="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Ff=i=>Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>TM[e%32]).join(""),Bx=i=>typeof i=="string"?i.replace(/[^a-zA-Z0-9 _.-]/g,"").trim().slice(0,14):"",G0=i=>({name:Bx(i?.name)||"Racer",model:Number.isInteger(i?.model)&&Zi[i.model]?i.model:0}),Of="x s y v vx vy yaw steer pitch roll air land charge boost hp hit shield shot ram dir beam dx dy kos done reboot reset bot cursor lives out nitro fury event flash round ammo target wreck launchV launchX slot ttl jam use used useT det ox oy os tx ty ts fogT fx fs mgLevel rocketT rx ry rs ex ey es exploded".split(" "),wM=Of.concat("cut"),H0=i=>i.royale?wM:Of,EM=Of.indexOf("done"),AM=Of.indexOf("out"),Ox=i=>({type:"frame",spent:i.spent.slice(),t:i.t,royale:!!i.royale,nextCut:i.nextCut||0,lastCut:i.lastCut?[i.lastCut.i,i.lastCut.s,i.lastCut.t]:null,data:i.list.map(e=>H0(i).map(t=>Math.round((e[t]??0)*1e3)))}),CM=i=>Number.isFinite(i.t)&&Array.isArray(i.spent)&&i.spent.length<=xt.length&&i.spent.every(e=>Number.isInteger(e)&&xt[e]?.kind==="barrel")&&(!i.royale||Number.isInteger(i.nextCut)&&i.nextCut>=1e3&&i.nextCut<=12e3&&(i.lastCut===null||Array.isArray(i.lastCut)&&i.lastCut.length===3&&Number.isInteger(i.lastCut[0])&&i.lastCut[0]>=0&&i.lastCut[0]<10&&Number.isFinite(i.lastCut[1])&&Number.isFinite(i.lastCut[2])))&&Array.isArray(i.data)&&i.data.length>=2&&i.data.length<=10&&i.data.every(e=>Array.isArray(e)&&e.length===H0(i).length&&e.every(t=>Number.isSafeInteger(t)&&Math.abs(t)<1e9)),RM="Keep this tab open until everyone finishes.",PM={full:"All 10 seats are taken.",racing:"This race has already started.",left:"The host closed the room."},Nf=class{constructor({show:e,launch:t,quit:n,model:r,series:s=()=>0,notice:o}){Object.assign(this,{show:e,launch:t,quit:n,model:r,series:s,notice:o}),globalThis.addEventListener?.("pagehide",()=>this.close())}open(e="",t=""){this.close(),this.show(`<h3><em></em>Multiplayer</h3>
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
      <p>Up to 10 drivers. The host picks the vehicle class in the garage. Each driver keeps their selected slot. Online rooms use PeerJS and a direct browser connection.</p>`),bt("netInfo").textContent=e,e&&(bt("netInfo").style.color="#ff9657"),bt("driverName").value=this.name||"Driver "+Ff(3),bt("roomKey").value=t,bt("createRoom").onclick=()=>this.connect(!0,Ff(6)),bt("joinForm").onsubmit=n=>{n.preventDefault();let r=bt("roomKey").value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(r)){bt("netInfo").textContent="Enter the six-character code from your host.",bt("roomKey").focus();return}this.connect(!1,r)}}connect(e,t){this.name=Bx(bt("driverName").value)||"Driver "+Ff(3);let n=G0({name:this.name,model:this.model()});this.close();let r=this.session={host:e,code:t,me:n,series:Yf(this.series()),royale:e,seed:e?crypto.getRandomValues(new Uint32Array(1))[0]:0,id:e?"host":Ff(16),key:"dustriot-v5-"+t,links:new Map,drivers:[n],index:0,created:performance.now(),frames:[],pedals:[],keys:new Array(10).fill(0),acc:0,sendIn:0,status:"Connecting online\u2026"},s=globalThis.location?.protocol==="https:"?location.origin+location.pathname+"#room="+t:"";if(this.show(`<h3><em></em>${e?"Race room":"Join race"}</h3>
      <div class="line" style="flex-wrap:wrap"><div id="code" style="user-select:all"></div>
       <div style="display:flex;gap:6px;font-size:13px"><button id="copy">Copy code</button>
       ${s?'<button id="copyInvite" style="padding:10px">Copy invite</button>':""}</div>
      </div>
      ${e?'<div class="tabs" role="group" aria-label="Race mode" style="margin-top:14px;gap:8px"><button type="button" id="roomRoyale">Battle royale</button><button type="button" id="roomRace">Standard race</button></div>':'<h4 id="roomMode"></h4>'}
      <p id="modeHelp"></p>
      <p id="netStatus" role="status">Looking for the host\u2026</p>
      <div id="drivers"></div>
      <p id="netHelp"></p>
      ${e?'<button id="launchRoom" class="big primary">Start race</button>':""}`),bt("code")&&(bt("code").textContent=t),s&&bt("copyInvite")&&(bt("copyInvite").onclick=async o=>{let a=o.currentTarget;try{await navigator.clipboard.writeText(s),a.textContent="Copied"}catch{if(r!==this.session||r.sim)return;let c=bt("inviteUrl");c||(c=document.createElement("input"),c.id="inviteUrl",c.readOnly=!0,c.setAttribute("aria-label","Select and copy room link"),bt("netStatus").before(c)),c.value=s,c.select(),a.textContent="Ctrl / \u2318 C"}}),bt("copy").onclick=async o=>{let a=o.currentTarget;try{await navigator.clipboard.writeText(t),a.textContent="Copied"}catch{let c=document.createRange();c.selectNodeContents(bt("code"));let l=getSelection();l.removeAllRanges(),l.addRange(c),a.textContent="Ctrl / \u2318 C"}},e){for(let o of["roomRace","roomRoyale"])bt(o)&&(bt(o).onclick=()=>{r.sim||r!==this.session||(r.royale=o==="roomRoyale",this.roster(r))});bt("launchRoom").onclick=()=>{r.sim||r!==this.session||(this.roster(r,!0),this.begin(r))},this.roster(r)}r.timer=setInterval(()=>this.heartbeat(r),500);try{r.channel=new BroadcastChannel(r.key),r.channel.onmessage=({data:o})=>{if(r!==this.session||o?.to!==r.id||typeof o.from!="string")return;let a=o.from;e&&/^[A-Z2-9]{16}$/.test(a)&&o.body?.type==="hello"&&r.links.size<20&&!r.links.has(a)&&this.link(r,a,null);let c=r.links.get(a);c&&!c.conn&&this.receive(r,c,o.body)}}catch{}e?this.network(r):(r.channel&&this.link(r,"host",null),r.dial=setTimeout(()=>{!r.connected&&r===this.session&&this.network(r)},r.channel?650:0))}network(e){let t=()=>{e!==this.session||e.sim||(e.host?(e.status="Online unavailable. Only tabs in this browser can join.",!e.channel&&!e.links.size?this.open("Could not open a room. Try a different browser or network."):this.display(e)):e.connected||this.open("Room unreachable. Check the code and internet connection, then retry.",e.code))};try{let n=e.peer=new Nx(e.host?e.key:void 0,{debug:0,secure:!0});n.on("error",r=>{if(e===this.session){if(e.host&&r.type==="unavailable-id"&&!e.sim)return this.open("That code is taken. Please create a new room.");(!e.host||!n.open)&&t()}}),n.on("disconnected",t),n.on("connection",r=>{if(e!==this.session||!e.host||e.links.size>=20){r.close();return}this.link(e,r.connectionId,r)}),n.on("open",()=>{if(e===this.session){if(e.host)e.status="Online room \u2022 Share the code with friends.",this.display(e);else if(!e.connected)try{let r=n.connect(e.key,{serialization:"json",reliable:!0});r?this.link(e,"host",r):t()}catch{t()}}})}catch{t()}}link(e,t,n){let r={id:t,conn:n,last:performance.now(),send:o=>{if(n){if(!n.open||o.type==="frame"&&n.dataChannel?.bufferedAmount>24e3)return;try{n.send(o)}catch{}}else e.channel.postMessage({from:e.id,to:t,body:o})}};e.links.set(t,r);let s=()=>{e.host||r.send({type:"hello",driver:e.me})};n?(n.on("open",s),n.on("data",o=>this.receive(e,r,o)),n.on("close",()=>this.drop(e,r)),n.on("error",()=>this.drop(e,r))):s()}receive(e,t,n){if(!(!n||e!==this.session||e.links.get(t.id)!==t)){if(t.last=performance.now(),n.type==="bye")return this.drop(e,t,PM[n.reason]);if(e.host){if(n.type==="hello"&&!t.driver){if(e.sim||e.drivers.length>=10){t.send({type:"bye",reason:e.sim?"racing":"full"}),this.drop(e,t);return}t.driver=G0(n.driver),this.roster(e)}else if(e.sim&&t.driver&&n.type==="keys"&&Number.isInteger(n.mask)){e.keys[t.index]=n.mask&2047;let r=n.analog;e.pedals[t.index]=r&&[r.steer,r.gas,r.brake].every(Number.isFinite)?{steer:Re(r.steer,-1,1),gas:Re(r.gas,0,1),brake:Re(r.brake,0,1)}:null,t.inputAt=t.last}}else if(n.type==="room"&&(!e.sim||n.go&&n.rematch)&&Array.isArray(n.drivers)&&n.drivers.length<=10&&Number.isInteger(n.index)&&n.index>0&&n.index<n.drivers.length){if(n.royale===!0&&(!Number.isInteger(n.seed)||n.seed<0||n.seed>4294967295))return;e.royale=n.royale===!0,e.series=Yf(n.series),e.seed=n.seed>>>0,e.connected=!0,e.drivers=n.drivers.map(G0),e.index=n.index,e.status=t.conn?"Connected online":"Connected in this browser",n.go?this.begin(e):this.display(e)}else if(!e.host&&e.sim&&n.type==="frame"&&!!n.royale===e.royale&&CM(n)&&n.data.length===e.sim.list.length){let r=e.frames.at(-1);(!r||n.t>r.t)&&(e.frames.push(n),e.frames.length>12&&e.frames.shift())}}}roster(e,t=!1){let n=[...e.links.values()].filter(r=>r.driver);e.drivers=[e.me,...n.map(r=>r.driver)],n.forEach((r,s)=>{r.index=s+1,r.send({type:"room",series:e.series,drivers:e.drivers,index:r.index,go:t,rematch:t&&!!e.sim,royale:e.royale,seed:e.seed})}),t||this.display(e)}display(e){if(e.sim||e!==this.session||!bt("drivers"))return;if(bt("netStatus").textContent=e.status,e.host)for(let n of["roomRace","roomRoyale"]){let r=e.royale===(n==="roomRoyale"),s=bt(n);s.setAttribute("aria-pressed",String(r)),s.style.borderColor=r?"#ff8c42":"",s.style.color=r?"#ffae68":"",s.style.background=r?"#4d2b1c":""}else bt("roomMode").textContent=e.connected?e.royale?"Battle royale":"Standard race":"";let t=10-e.drivers.length;bt("modeHelp").textContent=!e.host&&!e.connected?"":e.royale?"One life. Last place is eliminated each time the leader clears a kilometre. "+(t?t+" AI rival"+(t===1?"":"s")+" fill"+(t===1?"s":"")+" the grid.":"All ten seats are filled."):"Three lives. Race your friends to the 12 km finish.",bt("drivers").innerHTML=`<h4>${Uo[e.series]} \u2022 ${e.drivers.length} / 10</h4>`+e.drivers.map((n,r)=>`<div class="line"><span>${n.name} <small>${r===e.index?"YOU":r===0?"HOST":""}</small></span><span style="color:color-mix(in srgb,#${Ji[e.series][n.model].color.toString(16).padStart(6,"0")} 57%,white)">${Ji[e.series][n.model].name}</span></div>`).join(""),bt("netHelp").textContent=e.host?RM:"Waiting for the host to start the race.",e.host&&(bt("launchRoom").disabled=e.drivers.length<2,bt("launchRoom").style.opacity=e.drivers.length<2?.62:1,bt("launchRoom").textContent=e.drivers.length<2?"Waiting for drivers":e.royale?"Start battle royale":"Start race")}canReplay(){let e=this.session;return!!(e?.host&&e.sim&&[...e.links.values()].some(t=>t.driver)&&e.sim.list.every(t=>t.bot||t.done||t.out))}replay(){if(!this.canReplay())return;let e=this.session;e.seed=crypto.getRandomValues(new Uint32Array(1))[0],this.roster(e,!0),this.begin(e)}begin(e){e.acc=e.sendIn=0,e.lastMask=-1,e.frames=[],e.keys.fill(0),e.pedals=[],e.royale?e.sim=Hl(e.drivers[0].model,e.drivers,e.seed):e.sim=Oo(e.drivers),e.sim.series=e.series,e.lastTick=performance.now(),e.host||e.frames.push(Ox(e.sim)),this.launch(e.sim,e.index)}heartbeat(e){if(e!==this.session)return;let t=performance.now();if(!e.host&&!e.connected&&t-e.created>13e3)return this.open("The host did not answer. Check the room code or try a different network.",e.code);e.host&&!e.sim&&e.status.startsWith("Connecting")&&t-e.created>9e3&&(e.status="Still trying to connect online. Other tabs can join here.",this.display(e));for(let n of e.links.values()){if(t-n.last>14e3||e.host&&!n.driver&&t-n.last>6e3){this.drop(e,n);continue}e.host&&n.driver&&t-n.inputAt>1e3&&(e.keys[n.index]=0,e.pedals[n.index]=null),(e.host?n.driver:e.connected)&&n.send({type:"ping"})}if(e.host&&e.sim&&t-e.lastTick>270){let n=Math.min((t-e.lastTick)/1e3,1);e.lastTick=t,this.advance(e,0,n)}}tick(e,t,n,r=null){let s=this.session;if(!s||s.sim!==e)return;if(s.lastTick=performance.now(),s.host){this.advance(s,t,n,r);return}(t!==s.lastMask||s.lastTick-s.sent>(r||s.hadAnalog?32:160))&&(s.hadAnalog=!!r,s.links.get("host")?.send({type:"keys",mask:t,analog:r}),s.lastMask=t,s.sent=s.lastTick);let o=s.frames,a=o.at(-1),c=a.t-e.t;for(e.t=Re(e.t+n*Re(1+(c-.067)*3,.84,1.2),o[0].t,a.t);o.length>2&&o[1].t<=e.t;)o.shift();let l=o[0],u=o[1]||l,h=u===l?1:Re((e.t-l.t)/(u.t-l.t),0,1),f=h<.5?l:u;if(e.spent=f.spent,e.royale){e.nextCut=f.nextCut;let d=f.lastCut;e.lastCut=d?{i:d[0],name:e.list[d[0]].name,s:d[1],t:d[2]}:null}e.list.forEach((d,x)=>{let y=l.data[x],m=u.data[x],p=f.data[x][EM]||f.data[x][AM];H0(e).forEach((M,T)=>{let g=T<10&&!p?y[T]+(m[T]-y[T])*h:f.data[x][T];d[M]=M==="bot"||M==="cut"?!!g:g*.001})}),e.royale&&e.list[0].field&&(e.list[0].field.alive=e.list.reduce((d,x)=>d+ +!x.out,0))}advance(e,t,n,r=null){for(e.pedals[0]=r,e.keys[0]=t,e.acc+=Math.min(n,1);e.acc>=1/120;)Xl(e.sim,e.keys,1/120,e.pedals),e.acc-=1/120;if(e.sendIn-=n,e.sendIn<=0){e.sendIn=Math.max(0,e.sendIn+.04);let s=Ox(e.sim);for(let o of e.links.values())o.driver&&o.send(s)}}drop(e,t,n){e!==this.session||e.links.get(t.id)!==t||(e.links.delete(t.id),t.conn&&setTimeout(()=>t.conn.close(),160),e.host?t.driver&&(e.sim?(e.sim.list[t.index].bot=!0,this.notice(t.driver.name+" left. Autopilot engaged.")):this.roster(e)):e.sim?!e.sim.list[e.index].done&&!e.sim.list[e.index].out?this.quit(n||"Connection to host lost."):this.close():this.open(n||"Could not reach the host. Check the code and try again.",e.code))}close(){let e=this.session;if(e){this.session=null,clearInterval(e.timer),clearTimeout(e.dial);for(let t of e.links.values())t.send({type:"bye",reason:"left"});e.channel?.close(),e.peer&&setTimeout(()=>e.peer.destroy(),160)}}};var W0=i=>({twin:"Twin MG",heavy:"Heavy MG",rocket:"Rocket launcher"})[jt(i)],Ue=i=>document.getElementById(i),tt=(i,e)=>Ue(i).onclick=e,IM={crown:'<path d="M3 6l5 5 4-8 4 8 5-5-2 11H5zM6 21h12"/>',pad:'<path d="M8 6h8q4 0 5 5l1 6c0 3-3 4-5 1l-2-3H9l-2 3c-2 3-5 2-5-1l1-6q1-5 5-5Z"/><path d="M6 10h4M8 8v4m7-1h.1m2.9-2h.1"/>',screen:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8m-4-3v3M6 9V8h2m8 6h2v-2"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15h8"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',sand:'<path d="m1 18 8-12 5 7 3-4 6 9H1zm5-7 3 1 2-2"/>',music:'<path d="M9 17V5l12-3v12M9 9l12-3"/><ellipse cx="6" cy="17.5" rx="3.2" ry="2.7"/><ellipse cx="18" cy="14.5" rx="3.2" ry="2.7"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2c0-6 14-6 14 0v2M16 5c4 0 4 6 0 6m2 3c3 0 4 2 4 5"/>',flag:'<path d="M4 22V3c6-4 11 4 17 0v12c-6 4-11-4-17 0"/><path stroke="none" fill="currentColor" d="M4 3h5v4H4zm5 4h4v4H9zm4-3h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4zm-9-1h5v4H4z"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/>',x:'<path d="M5 5l14 14M5 19 19 5"/>',volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>'},$0=i=>'<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+IM[i]+"</svg>";document.querySelectorAll("[data-i]").forEach(i=>i.innerHTML=$0(i.dataset.i));async function DM(){let i=Ue("title").getContext("2d");await document.fonts.load("400 400px Title"),i.clearRect(0,0,850,850);for(let n=0;n<2;n++){i.save(),i.font="400 425px Title, Impact, sans-serif";let r=n?"RIOT":"DUST",s=i.measureText(r),o=s.width,a=365/(s.actualBoundingBoxAscent||365);i.translate(n?17:53,n?785:396),i.transform((n?694:733)/o,0,-.145*a,a,0,0),i.fillStyle=n?"#ff6219":"#fff1cf",i.fillText(r,0,0),i.restore()}i.globalCompositeOperation="destination-out";let e=11,t=()=>(e=e*16807%2147483647)/2147483647;for(let n=0;n<21e3;n++){let r=t()*850,s=t()*850,o=t()**6*3+.18;i.fillStyle="rgba(0,0,0,"+(.25+t()*.75)+")",i.fillRect(r,s,o*(t()*2+1),o),n%270===0&&(i.beginPath(),i.moveTo(r,s),i.lineTo(r-t()*95,s+t()*8),i.lineTo(r+20,s+t()*3),i.fill())}i.globalCompositeOperation="source-over"}DM();var cn=0,Ei=new xf,wn=!1,Xn=null,Ne=null,hr=0,is=0,Pl=0,Dr=!1,Co=!1,Wi=0,an=!1,wi=!1,zf=0,Z0=null,zx,En=Ue("pop"),mn=new Audio,Bf=["chase-a.mp3","chase-b.mp3"],ic=["Chase Riffs  /  A","Chase Riffs  /  B"],gn=0,X0=.49,Ir=!1,Ln=i=>{clearTimeout(zx),Ue("toast").textContent=i,Ue("toast").hidden=!1,zx=setTimeout(()=>Ue("toast").hidden=!0,2500)};function Ns(){!wn&&gn>=0&&mn.play().catch(i=>{i.name!=="AbortError"&&Ln("Audio paused. Open Soundtrack to play.")})}function ns(i){mn.pause(),gn=i,i>=0&&(mn.src=Bf[i],mn.currentTime=0),Ue("music").title=i<0?"Music off":ic[i]}mn.volume=X0;mn.preload="metadata";ns(0);mn.onended=()=>{gn<0||(ns(gn===2?2:1-gn),!wi&&(!Dr||Ue("preview"))&&Ns(),wo())};mn.onerror=()=>{gn===2?(ns(0),wo(),Ln("Cannot play this file. Try an MP3 or WAV.")):Ln("Track unavailable. Press B to switch.")};function rc(){Ue("sound").innerHTML="<i>"+$0(wn?"mute":"volume")+"</i>",Ue("sound").title=wn?"Unmute":"Mute",mn.muted=wn,Ei.setMuted(wn),!wn&&Ne&&!Dr&&Ns()}rc();tt("sound",()=>{wn=!wn,rc()});var Gx=Ji.map((i,e)=>i.map((t,n)=>dm($f(e,n),ko[e][n]))),Un=1;try{let i=localStorage.getItem("dr-class");i!==null&&/^[0-3]$/.test(i)&&(Un=Number(i))}catch{}var qn=Ji[Un],sc=Gx[Un],Ro=i=>$f(Un,i),q0=i=>i%1e3?(i/1e3).toFixed(2):String(i/1e3);function Ll(){let i=sc[cn],e=Math.min(100,i.meters/120);rs(`<h3><em></em>Suspension</h3><div class="line">${qn[cn].name}<span>${q0(i.meters)} km raced</span></div>
 <div class="travel"><b><i style="width:${e}%"></i></b></div>
 <div class="finish"><h4>Shock color</h4><span id="coat" aria-live="polite">${hc[i.paint]}</span></div>
 <div class="swatches" role="group" aria-label="Shock color">${hc.map((t,n)=>`<button id="coat${n}" aria-label="${t}" title="${t}" style="--paint:#${qi[n].toString(16).padStart(6,"0")}" aria-pressed="${n===i.paint}"></button>`).join("")}</div>
 ${$n.map((t,n)=>`<div class="shock"><div><h4>${t.name}</h4><small>${n?t.absorb*100+"% less landing damage \xB7 "+t.loss*100+"% less deep sand drag":"Standard travel and damping"}</small></div>
 <button id="try${n}" title="Preview in Sand Test">Test</button>
 <button id="fit${n}" aria-pressed="${n===i.fitted}" ${n>i.unlocked?"disabled":""}>${n>i.unlocked?"At "+q0(t.meters)+" km":n===i.fitted?"Fitted":"Fit"}</button></div>`).join("")}
 <p>Test any kit. Finish a race or get knocked out to unlock and fit upgrades. Online play uses stock shocks and keeps your color on this device.</p>
 <button class="big primary" id="doneKit">Garage</button>`),hc.forEach((t,n)=>tt("coat"+n,()=>{i.finish(n),Ue("coat").textContent=t,hc.forEach((r,s)=>Ue("coat"+s).setAttribute("aria-pressed",String(s===n)))})),$n.forEach((t,n)=>{tt("try"+n,()=>{Po(!0,n),Ne.trial=!0}),tt("fit"+n,()=>{i.fit(n)&&(Lr(cn),Ll())})}),tt("doneKit",Do)}tt("tune",Ll);var Hx="dr-royale-v1",Wx;try{Wx=JSON.parse(localStorage.getItem(Hx))}catch{}var J0=Ji.flat().map((i,e)=>{let t=Wx?.[e];return{wins:Number.isSafeInteger(t?.wins)&&t.wins>0?t.wins:0,best:Number.isInteger(t?.best)&&t.best>=1&&t.best<=10?t.best:11}}),ks=J0.slice(Ro(0),Ro(0)+5);function LM(i,e,t){let n=ks[i];n.best=Math.min(n.best,e),t&&n.wins++;try{localStorage.setItem(Hx,JSON.stringify(J0))}catch{}Lr(i)}function Lr(i){cn=(i+5)%5,document.querySelectorAll(".pick").forEach((t,n)=>{t.classList.toggle("active",n===cn),t.setAttribute("aria-pressed",n===cn),t.querySelector(".trophy").hidden=!ks[n].wins});let e=qn[cn];Ue("tune").innerHTML="Suspension<strong> \xB7 "+$n[sc[cn].fitted].name+"</strong>",Ue("stats").innerHTML=["Speed","Grip","Armor"].map((t,n)=>'<div class="measure">'+t+'<div class="bars">'+Array.from({length:7},(r,s)=>'<b class="'+(s<[Math.round((e.top-46)*.37),Math.round(e.grip*.87),Math.round(e.mass*4.4)][n]?"on":"")+'"></b>').join("")+"</div></div>").join("")}var K0=[.86,25.75,50.4,75.3,99.35];qn.forEach((i,e)=>{let t=document.createElement("button");t.className="pick",t.title=W0(e)+" \u2022 "+i.role+" \u2022 "+Math.round(i.top*2.23694)+" MPH",t.style.setProperty("--pos",K0[e]+"%"),t.innerHTML='<i class="pic"></i><i class="trophy" hidden title="Solo Battle Royale winner">'+$0("crown")+"</i><span>"+i.name+'</span><small class="mount">'+W0(e)+"</small>",t.onclick=()=>e===cn?Il(e):Lr(e),Ue("cars").append(t)});function Ul(i,e=!0){if(Un=i,qn=Ji[Un],sc=Gx[Un],ks=J0.slice(Ro(0),Ro(0)+5),e)try{localStorage.setItem("dr-class",String(i))}catch{}document.body.setAttribute("data-series",i),Uo.forEach((t,n)=>Ue("class"+n).setAttribute("aria-pressed",String(n===i))),document.querySelectorAll(".pick").forEach((t,n)=>{t.querySelector("span").textContent=qn[n].name,t.title=qn[n].role+" \u2022 "+Math.round(qn[n].top*2.23694)+" MPH",t.style.setProperty("--pos",i?n*25+"%":K0[n]+"%")}),Lr(cn)}Uo.forEach((i,e)=>tt("class"+e,()=>Ul(e)));Ul(Un,!1);var Do=()=>{let i=Z0;lc(),i?.()};function lc(){Z0=null,En.open&&En.close(),Ue("content").replaceChildren()}function rs(i,e){Ue("content").innerHTML=i,Z0=e,is=0,En.open||En.showModal()}Ue("close").onclick=i=>{i.preventDefault(),Do()};En.oncancel=i=>{i.preventDefault(),et.pending?et.pending=null:Do()};En.onclick=i=>{if(i.target===En){let e=En.getBoundingClientRect();(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&Do()}};function Il(i){i=(i+5)%5;let e=qn[i],t=ed(Ro(i));rs("<h3><em></em>"+e.name+'</h3><div id="detail"><i class="pic" style="--pos:'+(Un?25*i:K0[i])+'%"></i></div><h4>'+hm[Un][i]+'</h4><div class="line">'+e.role+" \xB7 "+W0(i)+"<span>"+Math.round(e.top*2.23694)+" MPH</span></div>"+(ks[i].best<=10?'<div class="line">Solo royale \xB7 Best #'+ks[i].best+"<span>"+ks[i].wins+" wins</span></div>":"")+(t?'<div class="line">Solo best \xB7 12 km<span>'+Is(t)+"</span></div>":"")+'<div class="browse"><button id="prev" aria-label="Previous buggy">\u2039</button><button id="take" class="primary">Select '+e.name+'</button><button id="next" aria-label="Next buggy">\u203A</button></div><button class="big" id="look">View in 3D</button>'),tt("look",()=>{Lr(i),Po(!0),Xn.quality?j0(!0):Ln("3D inspection needs WebGL 2 \xB7 Showing Sand Test")}),tt("prev",()=>Il(i-1)),tt("next",()=>Il(i+1)),tt("take",()=>{Lr(i),lc()})}tt("inspect",()=>Il(cn));var et=new Bl,Pr=!1,nc=!1;try{Pr=localStorage.getItem("dr-4k")==="on"}catch{}function UM(){rs(`<h3><em></em>Graphics</h3><p>Choose a render target for your next run. The display and GPU determine detail and frame rate.</p>
 <button class="big" id="auto" aria-pressed="${!Pr}">Auto \xB7 Adaptive</button>
 <button class="big" id="ultra" aria-pressed="${Pr}">Ultra \xB7 4K</button>
 <p>Auto adjusts resolution as you drive. Both modes use the high-detail player buggy in 3D. Ultra targets up to 3840 \xD7 2160 with sharper shadows. Use full screen on a 4K display for native detail. If driving feels slow, switch back to Auto.</p>`);for(let i of["auto","ultra"])tt(i,()=>{Pr=i==="ultra";try{localStorage.setItem("dr-4k",Pr?"on":"off")}catch{}Ue("graphics").setAttribute("aria-pressed",Pr),Do()})}Ue("graphics").setAttribute("aria-pressed",Pr);tt("graphics",UM);var Fs=i=>Math.round(i*100)+"%";function Xx(){let i=Ue("padStatus");if(!i)return;let e=et.g?et.g.id+(et.g.mapping==="standard"?"  \u2022  Standard":"  \u2022  Check mappings"):et.unsupported?"Gamepad access unavailable. Open the HTTPS game in a desktop browser.":"Press a controller button with this window active.";i.textContent!==e&&(i.textContent=e),i.classList.toggle("live",!!et.g);let t=et.state;for(let n of["gas","brake","steer"]){let r=t[n]||0;Ue("meter-"+n).style.width=Fs(Math.abs(r)*(n==="steer"?.5:1)),n==="steer"&&(Ue("meter-steer").style.left=Fs(.5+Math.min(0,r)*.5)),Ue("read-"+n).textContent=Fs(r)}for(let[n]of as){let r=Ue("map-"+n),s=et.pending?.key===n;r.disabled=!et.g,r.classList.toggle("lit",(t[n]||0)>.12);let o=s?"Move input\u2026":et.name(n);r.textContent!==o&&(r.textContent=o)}Ue("mapHint").textContent=et.pending?"Press the new button or move the stick or trigger fully. Esc cancels.":"Click a mapping to change it. Face buttons use physical positions. Choose Test inputs to try every button without leaving this screen."}function Ao(i,e="controls"){nc=!1;let t=`<div class="padRow"><div id="padStatus"></div><button id="tester">Test inputs</button></div>
 <div id="readings">${[["steer","Steer"],["gas","Gas"],["brake","Brake"]].map(([r,s])=>"<div>"+s+' <b id="read-'+r+'"></b><div class="gauge"><i id="meter-'+r+'"></i></div></div>').join("")}</div>
 <p id="mapHint"></p><div class="grid-map">${as.map(([r,s,o])=>"<div><span>"+s+"</span><kbd>"+o+'</kbd><button id="map-'+r+'"></button></div>').join("")}</div>
 <div class="tune"><label>Dead zone <b id="dz">${Fs(et.dead)}</b><input type="range" id="dead" min="0" max=".35" step=".01" value="${et.dead}"></label>
 <label>Steering <b id="sg">${Fs(et.gain)}</b><input type="range" id="gain" min=".5" max="1.6" step=".05" value="${et.gain}"></label><button id="defaultPad">Reset pad</button></div>
 <h4>42 \xB7 Repair track</h4>
 <p>Press G or click the right stick in the garage to open the test track. 42 waits for you. On the track, press H or L1 to deploy or recall him. Press P or Start to pilot him yourself. The car drives itself during repairs.</p>
 <div class="line">Walk <span>WASD \xB7 Left stick</span></div>
 <div class="line">Look <span>Arrows \xB7 Right stick</span></div>
 <div class="line">Center view <span>F \xB7 Click right stick</span></div>
 <div class="line">Hammer once <span>Space \xB7 R2 or bottom face</span></div>
 <div class="line">Take the wheel <span>B \xB7 Right face</span></div>
 <h4>Race weapons</h4>
 <p>Hold Fire for the mounted gun or launcher shown on the selected car. Orange Fury pickups upgrade the machine guns automatically. The second pickup gives eight seconds of unlimited fire. L1 remains left ram during a race.</p>
 <p>8BitDo Pro 2 \xB7 With Bluetooth connected, click in the game and press a button. If undetected, use X mode on Windows or D mode on macOS 13.2+ and pair again. In the garage press Select for the controller check. Use the D-pad to pick a buggy. Tap the left and right bumpers or Q and E in the garage to switch classes. Start or D-pad down enters Battle Royale. The bottom button starts a duel. D-pad up opens suspension upgrades. The top button inspects and the left button opens Sand Test. In menus, the bottom button selects and the right button goes back. A click or keypress may be needed for browser audio.</p><p>Cycle chase, wide and close cameras with C or the top face button in a race. Press P in a solo race or Sand Test to freeze the action in 3D. Drag to rotate, scroll to zoom and save a photo up to 4K. Press P again to resume.</p>`,n=`<h4>Vehicle classes</h4><p>In the garage, switch classes with Q and E or the controller bumpers. Dune Beetles have extra grip. Apex trades grip for speed. Raid mixes expedition coupes and electric prototypes. Each vehicle has its own suspension, paint and records. Room hosts set the class for everyone.</p>
 <h4>Duel \xB7 Three lives \xB7 12 km</h4><p>Cross first or be the last driver running. A wreck costs one life. With lives left, your crew repairs you in 2.25 seconds. At zero you\u2019re out.</p>
 <h4>Battle Royale \xB7 V in the garage</h4><p>One life. Ten drivers. Last place drops out each time the leader crosses another kilometre. Wrecks count too. Stay alive and keep someone behind you. Win solo with all five buggies to collect their crowns.</p>
 <h4>Nitrous</h4><p>Hold Shift or the bottom face button while accelerating. A clean jump on the racing line restores up to 12% of your tank. Blue crates refill it and trigger four seconds of boost.</p>
 <h4>Suspension \xB7 U in the garage</h4><p>Pick a shock color for each buggy. Start on stock shocks. Unlock Sport after 3 km and Long travel after 12 km. Your distance counts when you finish or get eliminated.</p>
 <h4>Beat your best</h4><p>Each buggy has its own solo records on this device. At each kilometre, see how far ahead of or behind your best time you are. Only a full 12 km finish counts for your stage record.</p>
 <h4>Pick a line</h4><p>Follow the yellow chevrons to launch off crests. Approach straight and fast to clear debris. Dodge tires, engines and drums when you can\u2019t clear them. Cut through the dunes to dodge a wreck or shorten a bend. Deep sand costs speed. Follow the off-track arrow to rejoin anywhere. Press R or your Recover button only if you want a tow back onto the trail.</p>
 <h4>Supply crates</h4><p>Drive through a crate to use it immediately. Each driver gets a separate chance to collect each supply.</p>
 ${[["#37eaff","Nitro","Full tank + 4 s auto boost"],["#73fb9f","Repair","Restore up to 50 armor"],["#69aaff","Shield","Block damage for 8 s"],["#ff8337","Fury","Upgrade MG or speed up launcher reload"]].map(([r,s,o])=>'<div class="line"><strong style="color:'+r+'">'+s+"</strong><span>"+o+"</span></div>").join("")}
 <h4>Special weapons</h4><p>Drive through a marked crate to carry one item for seven seconds. Press X or click the left stick to use it. A bomb arcs toward a rival ahead and explodes on landing. EMP cuts power and weapons within 25 m for 1.65 seconds. Smoke breaks targeting behind you for four seconds.</p>
 <h4>Combat</h4><p>Hold Space or the left face button to fire your starting weapon. Twin MG fires fastest. Heavy MG hits harder from the hood. Rockets deal splash damage and reload in 3.2 seconds. Collect orange Fury twice to go from MG 1 to faster MG 2 and then unlimited MG 3 for eight seconds. You keep MG 2 after the boost. More Fury reactivates MG 3. Launchers reload in 2.2 seconds during Fury. Fury also powers up rams for eight seconds. Aim down the road at a rival or a red fuel drum. Each MG belt holds 36 rounds and reloads automatically. Keep clear of exploding drums. Ram alongside with Q or E. A wreck throws the driver clear when armor runs out. You can fire during Sand Test too.</p>`;if(rs('<div id="guide"><h3><em></em>How to play</h3><div class="tabs"><button id="driveTab" aria-pressed="'+(e==="controls")+'">Controls</button><button id="surviveTab" aria-pressed="'+(e==="race")+'">Survival rules</button></div>'+(e==="controls"?t:n)+"</div>",()=>{et.pending=null,i?.()}),En.scrollTop=0,tt("driveTab",()=>Ao(i)),tt("surviveTab",()=>{et.pending=null,Ao(i,"race")}),e==="controls"){for(let[r]of as)tt("map-"+r,()=>et.bind(r));for(let[r,s]of[["dead","dz"],["gain","sg"]])Ue(r).oninput=o=>{et[r]=Number(o.target.value),Ue(s).textContent=Fs(et[r]),et.g&&et.save()};tt("tester",()=>{nc=!nc,et.pending=null,Ue("tester").textContent=nc?"End test":"Test inputs",Ue("tester").setAttribute("aria-pressed",nc)}),tt("defaultPad",()=>{et.defaults(),Ao(i)}),Xx()}}tt("controls",()=>Ao());function wo(){if(Ue("preview")){for(let[i,e]of["a","b","custom"].entries()){let t=Ue(e);t.hidden=!ic[i],t.textContent=(gn===i?"\u25B6  ":"")+(ic[i]||"")+["     \xB7   2:36","     \xB7   2:18",""][i],t.setAttribute("aria-pressed",gn===i)}Ue("muteAll").textContent=wn?"Unmute game":"Mute game",Ue("off").setAttribute("aria-pressed",gn<0),Ue("preview").textContent=mn.paused?"Play":"Pause"}}function qx(i){rs('<h3><em></em>Soundtrack</h3><p>Pick a take to listen. Both play in rotation during a race. Press B to switch.</p><button class="big" id="a"></button><button class="big" id="b"></button><button class="big" id="custom" hidden></button><input type="file" id="file" accept="audio/*" hidden><div class="line mix"><button id="preview">Play</button><button id="off">Music off</button><button id="load">Load audio</button></div><p>Optional local audio loops on this device for the session.</p><label>Music level<input type="range" min="0" max="1" step=".01" id="level" value="'+X0+'"></label><button class="big" id="muteAll"></button>',()=>{an||mn.pause(),i?.()});function e(t){wn=!1,t!==gn&&ns(t),rc(),Ns(),wo()}tt("a",()=>e(0)),tt("b",()=>e(1)),tt("custom",()=>e(2)),tt("load",()=>Ue("file").click()),Ue("file").onchange=()=>{let t=Ue("file").files[0];t&&(Bf[2]&&URL.revokeObjectURL(Bf[2]),Bf[2]=URL.createObjectURL(t),ic[2]=t.name.slice(0,24),ns(2),e(2))},tt("preview",()=>{mn.paused?e(gn<0?0:gn):mn.pause(),wo()}),tt("off",()=>{ns(-1),wo()}),Ue("level").oninput=t=>mn.volume=X0=Number(t.target.value),tt("muteAll",()=>{wn=!wn,rc(),wo()}),wo()}tt("music",()=>qx());tt("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ln("Use your browser\u2019s full-screen shortcut.")}});var Ur=new Nf({show:i=>rs(i,()=>Ur.close()),launch:(i,e)=>Q0(i,e,!0),quit:i=>{ac(),i&&Ln(i)},model:()=>cn,series:()=>Un,notice:Ln});tt("friends",()=>{Ei.resume(),Ei.stop(),Ur.open()});var Pt=null,Eo=null;function j0(i=!1){if(!(an||!Ne||wi||Pt)){if(!Xn.quality){Ln("Photo mode requires WebGL 2");return}lc(),Dr=!0,Ei.stop(),mn.pause(),is=0,i&&Object.assign(Ne.list[0],{s:83,y:ye(0,83),v:0}),Pt={angle:i?2.26:1.02,elev:i?.086:.18,dist:7.55*Re(1.45*innerHeight/innerWidth,1,2.1),studio:i},Ue("viewport").classList.add("orbit"),Ue("hud").hidden=Ue("pause").hidden=!0,Ue("subject").textContent=qn[Ne.list[hr].model].name,Ue("exitPhoto").textContent=i?"Garage":"Resume",Ue("photo").hidden=!1}}function Hf(){if(!Pt)return;let i=Pt.studio;Eo=Pt=null,Ue("viewport").classList.remove("orbit"),Ue("photo").hidden=!0,Ue("hud").hidden=Ue("pause").hidden=Ir,i?ac():Gf()}tt("exitPhoto",Hf);var oc=Ue("viewport");oc.addEventListener("pointerdown",i=>{Pt&&(Eo=[i.clientX,i.clientY],oc.setPointerCapture(i.pointerId))});oc.addEventListener("lostpointercapture",()=>Eo=null);oc.addEventListener("pointermove",i=>{!Pt||!Eo||(Pt.angle-=(i.clientX-Eo[0])*.008,Pt.elev=Re(Pt.elev+(i.clientY-Eo[1])*.006,-.54,1.4),Eo=[i.clientX,i.clientY])});oc.addEventListener("wheel",i=>{Pt&&(i.preventDefault(),Pt.dist=Re(Pt.dist*Math.exp(i.deltaY*(i.deltaMode?.05:.001)),3.35,20))},{passive:!1});tt("shot",()=>{if(!Pt)return;let i="Dust-Riot-"+qn[Ne.list[hr].model].name;Xn.draw(Ne,Ne.list[hr],0,Wi,{...Pt,capture:!0});let e=oc.querySelector("canvas"),t=e.width+" \xD7 "+e.height;e.toBlob(n=>{if(!n){Ln("Image unavailable");return}let r=document.createElement("a");r.href=URL.createObjectURL(n),r.download=i+".jpg",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4),Ln("Photo \xB7 "+t)},"image/jpeg",.97)});function ac(){lc(),Ne=null,Ei.stop(),mn.pause(),is=0,an=!1,Ur.close(),Ue("play").hidden=!0,Ue("garage").hidden=!1}function Q0(i,e=0,t=!1,n=null){lc(),document.activeElement?.blur(),Ne=i,hr=e,an=t,is=0,Dr=wi=Co=!1,Wi=i.test?2:0,Pl=0,t&&Ul(i.series??0,!1),Ne.series=Un;let r=Ne.list[hr];if(r.suspension=t?0:n??sc[r.model].fitted,r.shockColor=qi[sc[r.model].paint],Ne.startAt=r.s,Ir=Ue("hud").hidden=Ue("pause").hidden=!1,Ue("garage").hidden=!0,Ue("play").hidden=!1,!Xn){try{Xn=mx(Ue("viewport"))}catch{}Xn||(Xn=bx(Ue("viewport")))}!t&&!Ne.test&&!Ne.royale&&(Ne.splits=bm(Ro(Ne.list[hr].model))),Xn.reset(Ne,hr,Pr),Pr&&!Xn.quality&&Ln("4K unavailable \xB7 Basic graphics active"),Ei.resume(),mn.currentTime=0,Ns(),zf=performance.now()}function Po(i=!1,e=null){Q0(Oo([{name:"You",model:cn}],i),0,!1,e)}function cc(){Q0(Hl(cn))}function Vf(){(gn===0||gn===1)&&ns(1-gn),Ne.royale?cc():Po()}tt("royale",cc);tt("go",()=>Po());tt("test",()=>Po(!0));function Gf(){lc(),Dr=!1,is=0,zf=performance.now(),Ei.resume(),Ns()}function Io(){if(!(!Ne||wi)){if(Pt){Hf();return}if(Ne.test){let i=Ne.trial;ac(),i&&Ll();return}Dr=!an,Dr&&(Ei.stop(),mn.pause()),rs("<h3><em></em>"+(an?"Race menu":"Paused")+"</h3>"+(an?"<p>The race continues while this menu is open.</p>":"")+'<button class="big primary" id="resume">Resume</button><button class="big" id="mix">Soundtrack</button><button class="big" id="help">Controls</button>'+(an||!Xn.quality?"":'<button class="big" id="freeze">Photo mode \xB7 P</button>')+(an?"":'<button class="big" id="restart">Restart race</button>')+'<button class="big" id="quit">Leave race</button>',Gf),Ue("freeze")&&tt("freeze",()=>j0()),tt("resume",Gf),tt("mix",()=>qx(Io)),tt("help",()=>Ao(Io)),tt("quit",ac),an||tt("restart",Vf)}}tt("pause",Io);function kM(i){wi=!0,Ei.stop(),mn.pause();let e="dust-riot-survival-time"+(Un?"-"+Un:""),t=!Ne.royale&&i.done&&i.s>=12e3,n=Ne.splits,r=n?.latest,s="";if(n&&r){let d=ed(Ro(i.model)),x=r.delta,y=x===null?"First time":Math.abs(x)<.005?"Matched best":Math.abs(x).toFixed(2)+" s "+(x<0?"faster":"behind");s='<div class="line">'+r.km+" km \xB7 "+qn[i.model].name+"<span>"+y+"</span></div>",d&&(s+='<div class="line">Solo best \xB7 '+qn[i.model].name+"<span>"+Is(d)+"</span></div>"),n.improved&&(s+='<div class="line">Checkpoints improved<span>'+n.improved+" / 12</span></div>")}let o;if(t)try{o=Math.min(i.done,Number(localStorage.getItem(e))||1/0),localStorage.setItem(e,o)}catch{}let a=dc(Ne.list).indexOf(i)+1;if(Ne.royale&&!an){let d=!!i.done&&!i.out&&a===1;LM(i.model,a,d);let x=ks.filter(m=>m.wins>0).length,y=d?x===5?"All five crowns secured":"Take a new buggy to victory":i.cut?"Stay out of last place at the next cut":"Keep your armor up and look for green crates";s='<div class="line">Best finish \xB7 '+qn[i.model].name+"<span>#"+ks[i.model].best+'</span></div><div class="line">Solo crowns<span>'+x+" / 5</span></div><p>"+y+"</p>"}let c=sc[i.model],l=c.record(i.s-Ne.startAt);Lr(i.model);let u=$n[c.unlocked+1],h=l?$n[c.fitted].name+" fitted":u?q0(Math.ceil((u.meters-c.meters)/10)*10)+" km to "+u.name:"All kits unlocked";s+='<div class="line">Suspension<span style="color:#72e6ec">'+h+"</span></div>";let f=Ne.royale?i.out?i.cut?"Missed the cut":"Wrecked":"Royale winner":i.out?"Eliminated":t?a===1?"Victory":"Stage complete":"Last survivor";rs("<h3><em></em>"+f+"</h3><h4>Place "+a+" / "+Ne.list.length+"  \xB7  "+qn[i.model].name+'</h4><div class="line">Time <span>'+Is(i.out||i.done)+'</span></div><div class="line">Distance <span>'+(i.s/1e3).toFixed(2)+' km</span></div><div class="line">Lives left <span>'+i.lives+'</span></div><div class="line">Knockouts <span>'+i.kos+"</span></div>"+s+(o?'<div class="line">Overall best <span>'+Is(o)+"</span></div>":"")+(an?"<p>"+(Ur.session?.host?"When all players finish, start another round in this room. Leaving closes it.":"Stay for a rematch or leave for the garage.")+'</p><button id="match" hidden class="big primary">Rematch</button><div id="ranks"></div>':'<button id="restart" class="big primary">Race again</button><button id="swap" class="big">Try '+qn[(cn+1)%qn.length].name+"</button>")+'<button class="big" id="quit">Garage</button>',ac),tt("quit",ac),an&&tt("match",()=>Ur.replay()),an||(tt("restart",Vf),tt("swap",()=>{Lr(cn+1),Vf()}),Ue("restart").focus())}var Y0={KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyF:4,ShiftLeft:8,ShiftRight:8,KeyQ:16,KeyE:32,Space:64,KeyA:128,ArrowLeft:128,KeyD:256,ArrowRight:256,KeyR:512,KeyX:1024};addEventListener("keydown",i=>{if(et.pending&&i.code==="Escape"){i.preventDefault(),et.pending=null;return}if(En.open&&Ue("detail")&&(i.code==="ArrowLeft"||i.code==="ArrowRight")){i.preventDefault(),Ue(i.code==="ArrowLeft"?"prev":"next").click();return}if(!(En.open||i.ctrlKey||i.altKey||i.metaKey)){if(!Ne){i.code==="ArrowLeft"||i.code==="ArrowRight"?(Lr(cn+(i.code==="ArrowLeft"?-1:1)),document.activeElement?.blur()):(i.code==="KeyQ"||i.code==="KeyE")&&!i.repeat?Ul((Un+(i.code==="KeyQ"?3:1))%4):i.code==="KeyV"&&!i.repeat?cc():i.code==="KeyG"&&!i.repeat?location.href="repair?crew=1":i.code==="KeyU"&&!i.repeat?Ll():i.code==="Enter"&&document.activeElement===document.body&&cc();return}if(Pt){!i.repeat&&(i.code==="KeyP"||i.code==="Escape")&&Hf();return}if(i.code==="KeyP"&&!i.repeat){j0();return}Y0[i.code]&&(i.preventDefault(),is|=Y0[i.code]),!i.repeat&&(i.code==="Escape"&&Io(),i.code==="KeyC"&&Yx(),i.code==="KeyM"&&(wn=!wn,rc(),Ln(wn?"Muted":"Sound on")),i.code==="KeyB"&&(ns(gn===0?1:0),Ns(),Ir||Ln(ic[gn])),i.code==="KeyH"&&(Ir=!Ir,Ue("hud").hidden=Ue("pause").hidden=Ir),Ne?.test&&i.code==="KeyR"&&em(),Ne?.test&&i.code==="KeyT"&&(Co=!Co))}});addEventListener("keyup",i=>is&=~(Y0[i.code]||0));addEventListener("blur",()=>{is=0});document.addEventListener("visibilitychange",()=>{!Pt&&document.hidden&&Ne&&!an&&!Ne.test&&!wi&&!En.open&&Io()});function Yx(){if(Ne){if(Ne.test){Wi=(Wi+1)%4;return}Wi=Wi===0?1:Wi===1?4:0,Ln(Wi===4?"Close chase":Wi===1?"Wide chase":"Chase")}}function em(){let{trial:i,list:e}=Ne;Ne=Oo([{name:"You",model:cn}],!0),Ne.series=Un,Ne.trial=i,Ne.list[0].suspension=e[0].suspension,Ne.list[0].shockColor=e[0].shockColor,Xn.replay?Xn.replay():Xn.reset(Ne,hr,Pr),Pl=0}var Dl=pm({pad:et,show:rs,close:Do,play:cc,remap:i=>Ao(i)});tt("checkPad",Dl.open);function $x(){if(Ne)return;let i=globalThis.location?.hash||"";i==="#controller"&&Dl.open();let e=i.match(/^#room=([a-z0-9]{6})$/i);e&&Ur.open("",e[1].toUpperCase())}addEventListener("hashchange",$x);document.body.hasAttribute("data-controller")?Dl.open():$x();function FM(){let i=et.pending;if(et.poll(),(et.connected||et.lost)&&(Ue("controls").classList.toggle("paired",!!et.g),Ue("checkPad").classList.toggle("paired",!!et.g),Ue("checkPad").title=et.g?"Controller check \xB7 "+et.g.id:"Controller check",et.lost&&Ne&&!an&&!Dr&&!wi&&!Ne.test&&!En.open&&Io(),En.open||Ln(et.g?"Controller ready  \xB7  Start to race":"Controller disconnected  \xB7  Keyboard active"),Ue("dead")&&(Ue("dead").value=et.dead,Ue("gain").value=et.gain,Ue("dz").textContent=Fs(et.dead),Ue("sg").textContent=Fs(et.gain))),Dl.tick()||(Xx(),!et.g||i||document.hidden))return;let e=et.edges;if(Pt){(e.back||e.menu||e.pause)&&Hf();return}if(En.open){if(Ue("guide")&&nc)return;if(e.back){Do();return}if(Ue("detail")){(e.prev||e.next)&&Ue(e.prev?"prev":"next").click(),(e.ok||e.menu)&&Ue("take").click();return}if(e.menu&&wi&&an&&Ur.canReplay()){Ur.replay();return}if(e.menu&&wi&&Ue("restart")){Vf();return}if(e.menu&&Ue("resume")){Gf();return}if(Ue("guide")){(e.tabLeft||e.tabRight)&&Ue(e.tabLeft?"driveTab":"surviveTab").click(),(e.up||e.down)&&(En.scrollTop+=e.up?-128:128);return}let t=Array.from(Ue("content").querySelectorAll("button")).filter(r=>!r.hidden&&!r.disabled),n=t.indexOf(document.activeElement);if(!t.length)return;e.up||e.down||e.next||e.prev?(n=n<0?0:(n+(e.up||e.prev?-1:1)+t.length)%t.length,t[n].focus()):e.ok&&t[Math.max(0,n)].click();return}if(!Ne){if(e.crew){location.href="repair?crew=1";return}if(e.reset){Dl.open();return}if(e.ramL||e.ramR){Ul((Un+(e.ramL?3:1))%4);return}(e.next||e.prev)&&Lr(cn+(e.prev?-1:1)),e.menu||e.down?cc():e.up?Ll():e.ok?Po():e.cam?Il(cn):e.fire?Po(!0):e.back&&Ao();return}if(!wi){if(e.pause){Io();return}e.cam&&Yx(),e.reset&&Ne.test&&em(),e.slow&&Ne.test&&(Co=!Co),e.hud&&(Ir=!Ir,Ue("hud").hidden=Ue("pause").hidden=Ir),e.mute&&(wn=!wn,rc(),Ln(wn?"Muted":"Sound on")),e.song&&(ns(gn===0?1:0),Ns(),Ln(ic[gn]))}}var Vx=0;addEventListener("pointerdown",()=>{Ne&&!Dr&&!wi&&!En.open&&(Ei.resume(),Ns())});function Zx(i){if(requestAnimationFrame(Zx),FM(),Pt){if(!document.hidden){let s=[Pt.angle,Pt.elev,Pt.dist,innerWidth,innerHeight,devicePixelRatio].join();(Pt.key!==s||!Pt.next||i>Pt.next)&&(Xn.draw(Ne,Ne.list[hr],0,Wi,Pt),Pt.key=s,Pt.next=i+300)}return}if(!Ne||Dr||wi&&!an)return;let e=Re((i-zf)*.001,0,.1)*(Co?.35:1);zf=i;let[t,n]=En.open||document.hidden?[0,null]:et.combine(is);if(an)Ur.tick(Ne,t,e,n);else{for(Pl+=e;Pl>=1/120;)Xl(Ne,[t],1/120,[n]),Ne.splits?.update(Ne.list[hr].s,Ne.t),Pl-=1/120;Ne.test&&Ne.t>5.8&&em()}if(!Ne)return;if(wi){i-Vx>400&&Ue("ranks")&&(Vx=i,Ue("match").hidden=!Ur.canReplay(),Ue("ranks").innerHTML=dc(Ne.list).filter(s=>Ne.royale||!s.bot).map((s,o)=>'<div class="line">'+(Ne.royale?o+1+" \xB7 ":"")+s.name+"<span>"+(s.out?"OUT":s.done?Is(s.done):(s.s/1e3).toFixed(2)+" km")+"</span></div>").join(""));return}let r=Ne.list[hr];Xn.draw(Ne,r,e,Wi),Ei.update(r,Ne,e),Ir||gx(Ue("hud"),Xn,Ne,r,Co,Wi,an,Ei.ctx?Ei.gear:void 0,et.g?et:null),(r.done||r.out)&&(Ne.endDelay===void 0&&(Ne.endDelay=r.out&&r.wreck&&!r.cut||r.done&&Ne.list.some(s=>s.wreck&&s.out&&!s.cut&&Math.abs(s.out-r.done)<.15)?2.18:0),Ne.endDelay-=e,Ne.endDelay<=0&&kM(r))}requestAnimationFrame(Zx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
