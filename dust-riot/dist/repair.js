(()=>{function Vf(){let i=[],t,e=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(f=>f?.connected),a=o.find(f=>/8bitdo|pro 2/i.test(f.id))||o[0],l=a&&a.index+" "+a.id;t!==l&&(i=[]),t=l;let c=Array.from(a?.buttons||[],f=>f.pressed||f.value>.52),u=f=>c[f]&&!i[f],h=e(a?.axes[0]),d=e(a?.axes[1]),p=e(a?.axes[2]),x=e(a?.axes[3]),v=c[14]?-1:c[15]?1:h,g=c[12]?-1:c[13]?1:d;return u(9)?s("pilot"):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=v<-.65,c[18]=v>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:v,dy:g,pan:p,tilt:x,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function Gf(i,t,e,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function h(){for(let g of u)g();a=null}for(let[g,f,b]of[["walk","dx","dy"],["aim","pan","tilt"]]){let _=function(){y=null,c[f]=c[b]=0,m.style.transform=""},E=function(C){if(y!==C.pointerId)return;let S=T.getBoundingClientRect(),M=S.width*.36,R=C.clientX-S.left-S.width/2,I=C.clientY-S.top-S.height/2,A=M/Math.max(M,Math.hypot(R,I));c[f]=R*A/M,c[b]=I*A/M,m.style.transform="translate("+R*A+"px,"+I*A+"px)"},T=i(g),m=T.firstElementChild,y;u.push(_),T.onpointerdown=C=>{y==null&&(C.preventDefault(),e(),y=C.pointerId,T.setPointerCapture?.(y),E(C))},T.onpointermove=E,T.onpointerup=T.onpointercancel=T.onlostpointercapture=C=>{C.pointerId===y&&_()}}let d=i("road");d.onpointerdown=g=>{!t.pilot||t.mode==="drive"||a||o==="twin"&&l||(e(),a={id:g.pointerId,x:g.clientX,y:g.clientY},d.setPointerCapture?.(g.pointerId))},d.onpointermove=g=>{if(a?.id!==g.pointerId)return;let f=2.65/Math.min(innerWidth,innerHeight);t.yaw+=(g.clientX-a.x)*f,t.pitch=Math.min(1.36,Math.max(-.26,t.pitch+(g.clientY-a.y)*f)),a.x=g.clientX,a.y=g.clientY},d.onpointerup=d.onpointercancel=d.onlostpointercapture=g=>{a?.id===g.pointerId&&(a=null)};function p(){h(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],p();try{localStorage.setItem("dust.repair.layout",o)}catch{}},p();let x="";function v(){let g=t.pilot?t.mode:"guided";x!==g&&(h(),x=g,s.classList.toggle("manual",t.pilot),s.classList.toggle("driving",g==="drive"),s.classList.toggle("phone",!!(l&&t.pilot)),i("walk").lastElementChild.textContent=g==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:v,reset:h,enabled:l,get layout(){return o}}}var qa=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var om=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function Hf(i){return[i,...om.map(([t,e,n,r,s])=>i.map((o,a)=>({...o,name:t[a],color:e[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var ys=[16735235,40959,16759809,16716581,13511935,63642];var kr=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],Xf=Hf(kr),un=12e3;var{sin:$e,cos:_s,abs:$a,atan:h_,exp:f_,max:am,min:Ru}=Math,Dt=(i,t,e)=>am(t,Ru(i,e));function bs(i){return i=Dt(i,0,1),i*i*(3-2*i)}var ci=i=>bs(Ru((i-3920)/260,(6110-i)/260)),Ve=i=>9.64+.55*$e(i/131)+.32*$e(i/64)+ci(i)*1.2-.79*bs(Ru((i-6e3)/250,(8050-i)/240)),zr=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],Za=new Float32Array(un+1);function Wf(i){if(!i||i===zr.length-1)return 0;let[t,e]=zr[i],[n,r]=zr[i-1],[s,o]=zr[i+1],a=(e-r)/(t-n),l=(o-e)/(s-t);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<zr.length;i++){let[t,e]=zr[i-1],[n,r]=zr[i],s=n-t,o=Wf(i-1)*s,a=Wf(i)*s;for(let l=t;l<=n;l++){let c=(l-t)/s;Za[l]=e+(r-e)*bs(c)+c*(1-c)*(o*(1-c)-a*c)}}function me(i){if(i<=0||i>=un)return 0;let t=Math.floor(i);return Za[t]+(i-t)*(Za[t+1]-Za[t])}var ui=i=>(me(i+2)-me(i-2))*.25,li=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],Ya=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],Dn=[];function Zi(i,t,e){Dn.push({s:i,x:me(i)+t,kind:e})}Zi(65,-2.65,"nitro");Zi(65,2.65,"shield");for(let i=0;i<li.length;i++){let[t]=li[i],e=i%2?1:-1,n=li[i+1]?.[0]??un,r=n-t,s=i===0?-2.65:i%4===2?0:e*2.45;if(Zi(t+25,s,Ya[i%3]),i%4===2&&Zi(t+25,-4.3*e,"tires"),r>235){let o=t+Math.floor(r*.52),a=e*(i%3===0?3.1:1.8);Zi(o,-a,Ya[(i+1)%3]),Zi(o,a,Ya[3+[2,3,1,0,1,3][i%6]])}i+1<li.length&&r>270&&Zi(n-76,-e*(i%4===1?.25:2.8),Ya[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let t=94+191*i;Dn.every(e=>$a(e.s-t)>14)&&li.every(e=>$a(e[0]-t)>22)&&Zi(t,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let t=42+i*171;for(let e of[0,23,-23,45,-45]){let n=t+e;if(!(Dn.some(r=>$a(r.s-n)<14)||li.some(r=>n>=r[0]-13&&n<r[0]+48))){Zi(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Dn.sort((i,t)=>i.s-t.s).forEach((i,t)=>{i.id=t});var Ja=new Float32Array(un+1);for(let[i,t,e]of li)for(let n=-e;n<=e;n++)Ja[i+n]=t*.5*(1+_s(n*Math.PI/e));function lm(i){let t=Math.floor(i);return(i>0&&i<un?Ja[t]+(i-t)*(Ja[t+1]-Ja[t]):0)+(1-ci(i))*(3.5*$e(i*.011)+1.3*$e(i*.023)+.28*$e(i*.047))+.19*$e(i*.031)}function yt(i,t){let e=i-me(t),n=$a(e);if(n>=240)return 0;let r=1-ci(t),s=0;if(n<84){s=lm(t)+r*(e*.019*$e(t*.026)+.067*$e(t*.095+i*.22)+.028*_s(t*.159-i*.16));let x=bs((n-Ve(t)+1.1)/51);if(x&&(s+=x*(13+8*$e(t/48+i/26)+3*$e(i/11+t/17)+6*_s(t/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*t+.44*$e(.024*t-.013*i)+.15*$e(.038*i+.017*t)-1.22,a=.021*i-.028*t+.29*_s(t*.052+i*.017),l=.058*i-.019*t+.81*$e(.018*i+.027*t),c=$e(o+.24*_s(2*o)+.065*$e(l)),u=1.17-1.155*Math.sqrt(c*c+.025),h=$e(l*.73+$e(o)*1.23),d=1.1-1.09*Math.sqrt(h*h+.018),p=1.7+(.09+.91*r)*(u*(16.8+6.5*_s(a))+5.2*$e(a*.73)+2.3*$e(.041*i+.023*t)+d*(2.3+2.8*u));return n<84?s+bs((n-20)/64)*(p-s):p*(1-bs((n-120)/120))}var cm=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function um(i,t={},e=!1){let n=e?48:Math.floor(i/2)*7,r=e?0:i%2?2.65:-2.65;return{i,name:t.name||cm[i],model:t.model??i%5,bot:!t.name,x:r,s:n,y:yt(r,n),v:e?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:36,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function qf(i=[],t=!1){let e=t?1:Dt(i.length,2,10),n=Array.from({length:e},(r,s)=>um(s,i[s],t));return e===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:t?0:-3.2,test:t,list:n,spent:[]}}var{sin:Iu,cos:hm,hypot:Pu,abs:Yf,min:Uo,max:Lu}=Math,zn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],Du=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function fm(i,t){let e=Du.findIndex(l=>l[0]>=t),[n,r]=Du[e-1],[s,o]=Du[e],a=Dt((.39-Yf(i))*10,0,1)*Dt(Uo(-.42-t,t+1.24)*6,0,1);return r+(t-n)/(s-n)*(o-r)+.102*a+.1*Lu(0,1-Yf(t-.11)*6)}function Zf(i,t,e){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=Uo(2,r+1))}function c(u,h,d,p){i.yaw+=(h.pan||0)*u*2.55,i.pitch=Dt(i.pitch+(h.tilt||0)*u*1.76,-.26,1.36);let x=Iu(i.yaw),v=hm(i.yaw),g=h.dx||0,f=h.dy||0,b=.78*u/Lu(1,Pu(g,f)),T=Dt(i.z+b*(x*g+v*f),-1.66,1.52),m=.58-.16*Dt(Uo(T+.44,1.53-T)*3,0,1),y=Dt(i.x+b*(v*g-x*f),-m,m),_=Uo(1,Pu(y-i.x,T-i.z)/b);i.x=y,i.z=T,i.moving=_>.03,i.notice-=u;let E=y+x*.364+v*.038,C=T-v*.364+x*.038,S=1/0;for(let[M,[R,I]]of zn.entries()){let A=Pu(R-E,I-C);i.fix[M]<3&&A<S&&(S=A,i.idx=M)}return i.target=S<=.198&&i.pitch>.32?i.idx:-1,i.label=zn[i.idx][2],i.range=S,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(e.hammer(),i.notice=.48,i.target>=0?(t.hp=Uo(100,t.hp+9),i.fix[i.idx]++,i.done=t.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(e.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:Lu(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*_*Iu(24*d)+.003*Iu(d*19),p.group.position.set(y,fm(y,T)+i.bob,T),p.group.rotation.y=-i.yaw,p.group.scale.setScalar(1),p.group.visible=!0,p.update(d,i.hit,!0,_),_}return{init:o,stop:a,center:s,strike:l,walk:c}}var Ad=0,vh=1,Ed=2;var ma=1,Cd=2,Di=3,mi=0,fn=1,de=2,ir=0,qr=1,Un=2,yh=3,_h=4,Rd=5,Mr=100,Id=101,Pd=102,Dd=103,Ld=104,Ud=200,Fd=201,Nd=202,Bd=203,Al=204,El=205,Od=206,zd=207,kd=208,Vd=209,Gd=210,Hd=211,Wd=212,Xd=213,qd=214,oc=0,ac=1,lc=2,Yr=3,cc=4,uc=5,hc=6,fc=7,dc=0,Yd=1,Zd=2,rr=0,Jd=1,$d=2,Kd=3,jd=4,Qd=5,tp=6,ep=7;var bh=300,es=301,ns=302,to=303,pc=304,ga=306,Tn=1e3,_r=1001,Ci=1002,Ln=1003,np=1004;var xa=1005;var qe=1006,mc=1007;var dn=1008;var gi=1009,Mh=1010,Sh=1011,eo=1012,gc=1013,Li=1014,xi=1015,no=1016,xc=1017,vc=1018,io=1020,wh=35902,Th=35899,Ah=1021,Eh=1022,An=1023,Vs=1026,ro=1027,yc=1028,_c=1029,Ch=1030,bc=1031;var Mc=1033,va=33776,ya=33777,_a=33778,ba=33779,Sc=35840,wc=35841,Tc=35842,Ac=35843,Ec=36196,Cc=37492,Rc=37496,Ic=37808,Pc=37809,Dc=37810,Lc=37811,Uc=37812,Fc=37813,Nc=37814,Bc=37815,Oc=37816,zc=37817,kc=37818,Vc=37819,Gc=37820,Hc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Zc=36284,Jc=36285,$c=36286;var Zo=2300,Cl=2301,wl=2302,uh=2400,hh=2401,fh=2402;var ip=3200,rp=3201;var Kc=0,sp=1,vi="",Se="srgb",Zr="srgb-linear",Jo="linear",ye="srgb";var Xr=7680;var dh=519,op=512,ap=513,lp=514,Rh=515,cp=516,up=517,hp=518,fp=519,Rl=35044,Ce=35048;var Ih="300 es",pi=2e3,$o=2001;var nr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uu=Math.PI/180,Il=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function dm(i,t){return(i%t+t)%t}function Fu(i,t,e){return(1-e)*i+e*t}function Ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[o+0],p=s[o+1],x=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=v;return}if(h!==v||l!==d||c!==p||u!==x){let g=1-a,f=l*d+c*p+u*x+h*v,b=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let y=Math.sqrt(T),_=Math.atan2(y,f*b);g=Math.sin(g*_)/y,a=Math.sin(a*_)/y}let m=a*b;if(l=l*g+d*m,c=c*g+p*m,u=u*g+x*m,h=h*g+v*m,g===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return t[e]=a*x+u*h+l*p-c*d,t[e+1]=l*x+u*d+c*h-a*p,t[e+2]=c*x+u*p+a*d-l*h,t[e+3]=u*x-a*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),d=l(n/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"YZX":this._x=d*u*h+c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h-d*p*x;break;case"XZY":this._x=d*u*h-c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),u=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nu.copy(this).projectOnVector(t),this.sub(Nu)}reflect(t){return this.sub(Nu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nu=new X,Jf=new He,Qt=class i{constructor(t,e,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],x=n[8],v=r[0],g=r[3],f=r[6],b=r[1],T=r[4],m=r[7],y=r[2],_=r[5],E=r[8];return s[0]=o*v+a*b+l*y,s[3]=o*g+a*T+l*_,s[6]=o*f+a*m+l*E,s[1]=c*v+u*b+h*y,s[4]=c*g+u*T+h*_,s[7]=c*f+u*m+h*E,s[2]=d*v+p*b+x*y,s[5]=d*g+p*T+x*_,s[8]=d*f+p*m+x*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*s,p=c*s-o*l,x=e*h+n*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=h*v,t[1]=(r*c-u*n)*v,t[2]=(a*n-r*o)*v,t[3]=d*v,t[4]=(u*e-r*l)*v,t[5]=(r*s-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bu.makeScale(t,e)),this}rotate(t){return this.premultiply(Bu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bu=new Qt;function Ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dp(){let i=Gs("canvas");return i.style.display="block",i}var $f={};function Hs(i){i in $f||($f[i]=!0,console.warn(i))}function pp(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Kf=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ye&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(r.r=ks(r.r),r.g=ks(r.g),r.b=ks(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vi?Jo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:t,whitePoint:n,transfer:Jo,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),i}var he=pm();function er(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ms,Pl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=Gs("canvas")),Ms.width=t.width,Ms.height=t.height;let r=Ms.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=er(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(er(e[n]/255)*255):e[n]=er(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mm=0,Ws=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ou(r[o].image)):s.push(Ou(r[o]))}else s=Ou(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ou(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gm=0,zu=new X,vn=class i extends nr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_r,r=_r,s=qe,o=dn,a=An,l=gi,c=i.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=br(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zu).x}get height(){return this.source.getSize(zu).y}get depth(){return this.source.getSize(zu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tn:t.x=t.x-Math.floor(t.x);break;case _r:t.x=t.x<0?0:1;break;case Ci:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tn:t.y=t.y-Math.floor(t.y);break;case _r:t.y=t.y<0?0:1;break;case Ci:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=bh;vn.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],x=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,m=(p+1)/2,y=(f+1)/2,_=(u+d)/4,E=(h+v)/4,C=(x+g)/4;return T>m&&T>y?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=_/n,s=E/n):m>y?m<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),n=_/r,s=C/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=E/s,r=C/s),this.set(n,r,s,e),this}let b=Math.sqrt((g-x)*(g-x)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(h-v)/b,this.z=(d-u)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends nr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new vn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ko=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ll=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(s,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fo),ja.subVectors(this.max,Fo),Ss.subVectors(t.a,Fo),ws.subVectors(t.b,Fo),Ts.subVectors(t.c,Fo),pr.subVectors(ws,Ss),mr.subVectors(Ts,ws),Vr.subVectors(Ss,Ts);let e=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Vr.z,Vr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Vr.z,0,-Vr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Vr.y,Vr.x,0];return!ku(e,Ss,ws,Ts,ja)||(e=[1,0,0,0,1,0,0,0,1],!ku(e,Ss,ws,Ts,ja))?!1:(Qa.crossVectors(pr,mr),e=[Qa.x,Qa.y,Qa.z],ku(e,Ss,ws,Ts,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new X,new X,new X,new X,new X,new X,new X,new X],hi=new X,Ka=new Ri,Ss=new X,ws=new X,Ts=new X,pr=new X,mr=new X,Vr=new X,Fo=new X,ja=new X,Qa=new X,Gr=new X;function ku(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Gr.fromArray(i,s);let a=r.x*Math.abs(Gr.x)+r.y*Math.abs(Gr.y)+r.z*Math.abs(Gr.z),l=t.dot(Gr),c=e.dot(Gr),u=n.dot(Gr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var xm=new Ri,No=new X,Vu=new X,Ii=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(No,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(Vu)),this.expandByPoint(No.copy(t.center).sub(Vu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$i=new X,Gu=new X,tl=new X,gr=new X,Hu=new X,el=new X,Wu=new X,Xs=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Gu.copy(t).add(e).multiplyScalar(.5),tl.copy(e).sub(t).normalize(),gr.copy(this.origin).sub(Gu);let s=t.distanceTo(e)*.5,o=-this.direction.dot(tl),a=gr.dot(this.direction),l=-gr.dot(tl),c=gr.lengthSq(),u=Math.abs(1-o*o),h,d,p,x;if(u>0)if(h=o*l-a,d=o*a-l,x=s*u,h>=0)if(d>=-x)if(d<=x){let v=1/u;h*=v,d*=v,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Gu).addScaledVector(tl,d),p}intersectSphere(t,e){$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),r=$i.dot($i)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,r,s){Hu.subVectors(e,t),el.subVectors(n,t),Wu.crossVectors(Hu,el);let o=this.direction.dot(Wu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gr.subVectors(this.origin,t);let l=a*this.direction.dot(el.crossVectors(gr,el));if(l<0)return null;let c=a*this.direction.dot(Hu.cross(gr));if(c<0||l+c>o)return null;let u=-a*gr.dot(Wu);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,r,s,o,a,l,c,u,h,d,p,x,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,u,h,d,p,x,v,g)}set(t,e,n,r,s,o,a,l,c,u,h,d,p,x,v,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=x,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/As.setFromMatrixColumn(t,0).length(),s=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=o*u,p=o*h,x=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+x*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,x=c*u,v=c*h;e[0]=d+v*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,x=c*u,v=c*h;e[0]=d-v*a,e[4]=-o*h,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,p=o*h,x=a*u,v=a*h;e[0]=l*u,e[4]=x*c-p,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,x=a*l,v=a*c;e[0]=l*u,e[4]=v-d*h,e[8]=x*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+x,e[10]=d-v*h}else if(t.order==="XZY"){let d=o*l,p=o*c,x=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=o*u,e[9]=p*h-x,e[2]=x*h-p,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vm,t,ym)}lookAt(t,e,n){let r=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),xr.crossVectors(n,kn),xr.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),xr.crossVectors(n,kn)),xr.normalize(),nl.crossVectors(kn,xr),r[0]=xr.x,r[4]=nl.x,r[8]=kn.x,r[1]=xr.y,r[5]=nl.y,r[9]=kn.y,r[2]=xr.z,r[6]=nl.z,r[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],x=n[2],v=n[6],g=n[10],f=n[14],b=n[3],T=n[7],m=n[11],y=n[15],_=r[0],E=r[4],C=r[8],S=r[12],M=r[1],R=r[5],I=r[9],A=r[13],D=r[2],N=r[6],O=r[10],it=r[14],H=r[3],ct=r[7],ft=r[11],K=r[15];return s[0]=o*_+a*M+l*D+c*H,s[4]=o*E+a*R+l*N+c*ct,s[8]=o*C+a*I+l*O+c*ft,s[12]=o*S+a*A+l*it+c*K,s[1]=u*_+h*M+d*D+p*H,s[5]=u*E+h*R+d*N+p*ct,s[9]=u*C+h*I+d*O+p*ft,s[13]=u*S+h*A+d*it+p*K,s[2]=x*_+v*M+g*D+f*H,s[6]=x*E+v*R+g*N+f*ct,s[10]=x*C+v*I+g*O+f*ft,s[14]=x*S+v*A+g*it+f*K,s[3]=b*_+T*M+m*D+y*H,s[7]=b*E+T*R+m*N+y*ct,s[11]=b*C+T*I+m*O+y*ft,s[15]=b*S+T*A+m*it+y*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],x=t[3],v=t[7],g=t[11],f=t[15];return x*(+s*l*h-r*c*h-s*a*d+n*c*d+r*a*p-n*l*p)+v*(+e*l*p-e*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+g*(+e*c*h-e*a*p-s*o*h+n*o*p+s*a*u-n*c*u)+f*(-r*a*u-e*l*h+e*a*d+r*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],x=t[12],v=t[13],g=t[14],f=t[15],b=h*g*c-v*d*c+v*l*p-a*g*p-h*l*f+a*d*f,T=x*d*c-u*g*c-x*l*p+o*g*p+u*l*f-o*d*f,m=u*v*c-x*h*c+x*a*p-o*v*p-u*a*f+o*h*f,y=x*h*l-u*v*l-x*a*d+o*v*d+u*a*g-o*h*g,_=e*b+n*T+r*m+s*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return t[0]=b*E,t[1]=(v*d*s-h*g*s-v*r*p+n*g*p+h*r*f-n*d*f)*E,t[2]=(a*g*s-v*l*s+v*r*c-n*g*c-a*r*f+n*l*f)*E,t[3]=(h*l*s-a*d*s-h*r*c+n*d*c+a*r*p-n*l*p)*E,t[4]=T*E,t[5]=(u*g*s-x*d*s+x*r*p-e*g*p-u*r*f+e*d*f)*E,t[6]=(x*l*s-o*g*s-x*r*c+e*g*c+o*r*f-e*l*f)*E,t[7]=(o*d*s-u*l*s+u*r*c-e*d*c-o*r*p+e*l*p)*E,t[8]=m*E,t[9]=(x*h*s-u*v*s-x*n*p+e*v*p+u*n*f-e*h*f)*E,t[10]=(o*v*s-x*a*s+x*n*c-e*v*c-o*n*f+e*a*f)*E,t[11]=(u*a*s-o*h*s-u*n*c+e*h*c+o*n*p-e*a*p)*E,t[12]=y*E,t[13]=(u*v*r-x*h*r+x*n*d-e*v*d-u*n*g+e*h*g)*E,t[14]=(x*a*r-o*v*r-x*n*l+e*v*l+o*n*g-e*a*g)*E,t[15]=(o*h*r-u*a*r+u*n*l-e*h*l-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,d=s*c,p=s*u,x=s*h,v=o*u,g=o*h,f=a*h,b=l*c,T=l*u,m=l*h,y=n.x,_=n.y,E=n.z;return r[0]=(1-(v+f))*y,r[1]=(p+m)*y,r[2]=(x-T)*y,r[3]=0,r[4]=(p-m)*_,r[5]=(1-(d+f))*_,r[6]=(g+b)*_,r[7]=0,r[8]=(x+T)*E,r[9]=(g-b)*E,r[10]=(1-(d+v))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=As.set(r[0],r[1],r[2]).length(),o=As.set(r[4],r[5],r[6]).length(),a=As.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],fi.copy(this);let c=1/s,u=1/o,h=1/a;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,e.setFromRotationMatrix(fi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=pi,l=!1){let c=this.elements,u=2*s/(e-t),h=2*s/(n-r),d=(e+t)/(e-t),p=(n+r)/(n-r),x,v;if(l)x=s/(o-s),v=o*s/(o-s);else if(a===pi)x=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===$o)x=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=pi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-r),d=-(e+t)/(e-t),p=-(n+r)/(n-r),x,v;if(l)x=1/(o-s),v=o/(o-s);else if(a===pi)x=-2/(o-s),v=-(o+s)/(o-s);else if(a===$o)x=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new X,fi=new ae,vm=new X(0,0,0),ym=new X(1,1,1),xr=new X,nl=new X,kn=new X,Qf=new ae,td=new He,yn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return td.setFromEuler(this),this.setFromQuaternion(td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_m=0,ed=new X,Es=new He,Ki=new ae,il=new X,Bo=new X,bm=new X,Mm=new He,nd=new X(1,0,0),id=new X(0,1,0),rd=new X(0,0,1),sd={type:"added"},Sm={type:"removed"},Cs={type:"childadded",child:null},Xu={type:"childremoved",child:null},_e=class i extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new yn,n=new He,r=new X(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new Qt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(nd,t)}rotateY(t){return this.rotateOnAxis(id,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return ed.copy(t).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nd,t)}translateY(t){return this.translateOnAxis(id,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?il.copy(t):il.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Bo,il,this.up):Ki.lookAt(il,Bo,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Es.setFromRotationMatrix(Ki),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),Xu.child=t,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,t,bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,Mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};_e.DEFAULT_UP=new X(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new X,ji=new X,qu=new X,Qi=new X,Rs=new X,Is=new X,od=new X,Yu=new X,Zu=new X,Ju=new X,$u=new ve,Ku=new ve,ju=new ve,tr=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),di.subVectors(t,e),r.cross(di);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){di.subVectors(r,e),ji.subVectors(n,e),qu.subVectors(t,e);let o=di.dot(di),a=di.dot(ji),l=di.dot(qu),c=ji.dot(ji),u=ji.dot(qu),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,x=(o*u-a*l)*d;return s.set(1-p-x,x,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return $u.setScalar(0),Ku.setScalar(0),ju.setScalar(0),$u.fromBufferAttribute(t,e),Ku.fromBufferAttribute(t,n),ju.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector($u,s.x),o.addScaledVector(Ku,s.y),o.addScaledVector(ju,s.z),o}static isFrontFacing(t,e,n,r){return di.subVectors(n,e),ji.subVectors(t,e),di.cross(ji).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),di.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Rs.subVectors(r,n),Is.subVectors(s,n),Yu.subVectors(t,n);let l=Rs.dot(Yu),c=Is.dot(Yu);if(l<=0&&c<=0)return e.copy(n);Zu.subVectors(t,r);let u=Rs.dot(Zu),h=Is.dot(Zu);if(u>=0&&h<=u)return e.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Rs,o);Ju.subVectors(t,s);let p=Rs.dot(Ju),x=Is.dot(Ju);if(x>=0&&p<=x)return e.copy(s);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Is,a);let g=u*x-p*h;if(g<=0&&h-u>=0&&p-x>=0)return od.subVectors(s,r),a=(h-u)/(h-u+(p-x)),e.copy(r).addScaledVector(od,a);let f=1/(g+v+d);return o=v*f,a=d*f,e.copy(n).addScaledVector(Rs,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Qu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=he.workingColorSpace){if(t=dm(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Qu(o,s,t+1/3),this.g=Qu(o,s,t),this.b=Qu(o,s,t-1/3)}return he.colorSpaceToWorking(this,r),this}setStyle(t,e=Se){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=mp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return he.workingToColorSpace(xn.copy(this),t),Math.round(se(xn.r*255,0,255))*65536+Math.round(se(xn.g*255,0,255))*256+Math.round(se(xn.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(xn.copy(this),e);let n=xn.r,r=xn.g,s=xn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Se){he.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,r=xn.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(vr),this.setHSL(vr.h+t,vr.s+e,vr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vr),t.getHSL(rl);let n=Fu(vr.h,rl.h,e),r=Fu(vr.s,rl.s,e),s=Fu(vr.l,rl.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new kt;kt.NAMES=mp;var wm=0,jn=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=br(),this.name="",this.type="Material",this.blending=qr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=El,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Al&&(n.blendSrc=this.blendSrc),this.blendDst!==El&&(n.blendDst=this.blendDst),this.blendEquation!==Mr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ee=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new X,sl=new Nt,Tm=0,ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sl.fromBufferAttribute(this,e),sl.applyMatrix3(t),this.setXY(e,sl.x,sl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rl&&(t.usage=this.usage),t}};var Qo=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ta=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Am=0,$n=new ae,th=new _e,Ps=new X,Vn=new Ri,Oo=new Ri,nn=new X,jt=class i extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ph(t)?ta:Qo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return th.lookAt(t),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Vn.min,Oo.min),Vn.expandByPoint(nn),nn.addVectors(Vn.max,Oo.max),Vn.expandByPoint(nn)):(Vn.expandByPoint(Oo.min),Vn.expandByPoint(Oo.max))}Vn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)nn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(nn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)nn.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(t,c),nn.add(Ps)),r=Math.max(r,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new X,l[C]=new X;let c=new X,u=new X,h=new X,d=new Nt,p=new Nt,x=new Nt,v=new X,g=new X;function f(C,S,M){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,S),x.fromBufferAttribute(s,M),u.sub(c),h.sub(c),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(R),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),a[C].add(v),a[S].add(v),a[M].add(v),l[C].add(g),l[S].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,S=b.length;C<S;++C){let M=b[C],R=M.start,I=M.count;for(let A=R,D=R+I;A<D;A+=3)f(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let T=new X,m=new X,y=new X,_=new X;function E(C){y.fromBufferAttribute(r,C),_.copy(y);let S=a[C];T.copy(S),T.sub(y.multiplyScalar(y.dot(S))).normalize(),m.crossVectors(_,S);let R=m.dot(l[C])<0?-1:1;o.setXYZW(C,T.x,T.y,T.z,R)}for(let C=0,S=b.length;C<S;++C){let M=b[C],R=M.start,I=M.count;for(let A=R,D=R+I;A<D;A+=3)E(t.getX(A+0)),E(t.getX(A+1)),E(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new X,s=new X,o=new X,a=new X,l=new X,c=new X,u=new X,h=new X;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let f=0;f<u;f++)d[x++]=c[p++]}return new ee(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ad=new ae,Hr=new Xs,ol=new Ii,ld=new X,al=new X,ll=new X,cl=new X,eh=new X,ul=new X,cd=new X,hl=new X,$t=class extends _e{constructor(t=new jt,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){ul.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(eh.fromBufferAttribute(h,t),o?ul.addScaledVector(eh,u):ul.addScaledVector(eh.sub(e),u))}e.add(ul)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(s),Hr.copy(t.ray).recast(t.near),!(ol.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(ol,ld)===null||Hr.origin.distanceToSquared(ld)>(t.far-t.near)**2))&&(ad.copy(s).invert(),Hr.copy(t.ray).applyMatrix4(ad),!(n.boundingBox!==null&&Hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hr)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let g=d[x],f=o[g.materialIndex],b=Math.max(g.start,p.start),T=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let m=b,y=T;m<y;m+=3){let _=a.getX(m),E=a.getX(m+1),C=a.getX(m+2);r=fl(this,f,t,n,c,u,h,_,E,C),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let g=x,f=v;g<f;g+=3){let b=a.getX(g),T=a.getX(g+1),m=a.getX(g+2);r=fl(this,o,t,n,c,u,h,b,T,m),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let g=d[x],f=o[g.materialIndex],b=Math.max(g.start,p.start),T=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let m=b,y=T;m<y;m+=3){let _=m,E=m+1,C=m+2;r=fl(this,f,t,n,c,u,h,_,E,C),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=x,f=v;g<f;g+=3){let b=g,T=g+1,m=g+2;r=fl(this,o,t,n,c,u,h,b,T,m),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function Em(i,t,e,n,r,s,o,a){let l;if(t.side===fn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===mi,a),l===null)return null;hl.copy(a),hl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hl);return c<e.near||c>e.far?null:{distance:c,point:hl.clone(),object:i}}function fl(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,al),i.getVertexPosition(l,ll),i.getVertexPosition(c,cl);let u=Em(i,t,e,n,al,ll,cl,cd);if(u){let h=new X;tr.getBarycoord(cd,al,ll,cl,h),r&&(u.uv=tr.getInterpolatedAttribute(r,a,l,c,h,new Nt)),s&&(u.uv1=tr.getInterpolatedAttribute(s,a,l,c,h,new Nt)),o&&(u.normal=tr.getInterpolatedAttribute(o,a,l,c,h,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new X,materialIndex:0};tr.getNormal(al,ll,cl,d.normal),u.face=d,u.barycoord=h}return u}var rn=class i extends jt{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;x("z","y","x",-1,-1,n,e,t,o,s,0),x("z","y","x",1,-1,n,e,-t,o,s,1),x("x","z","y",1,1,t,n,e,r,o,2),x("x","z","y",1,-1,t,n,-e,r,o,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2));function x(v,g,f,b,T,m,y,_,E,C,S){let M=m/E,R=y/C,I=m/2,A=y/2,D=_/2,N=E+1,O=C+1,it=0,H=0,ct=new X;for(let ft=0;ft<O;ft++){let K=ft*R-A;for(let j=0;j<N;j++){let J=j*M-I;ct[v]=J*b,ct[g]=K*T,ct[f]=D,c.push(ct.x,ct.y,ct.z),ct[v]=0,ct[g]=0,ct[f]=_>0?1:-1,u.push(ct.x,ct.y,ct.z),h.push(j/E),h.push(1-ft/C),it+=1}}for(let ft=0;ft<C;ft++)for(let K=0;K<E;K++){let j=d+K+N*ft,J=d+K+N*(ft+1),ut=d+(K+1)+N*(ft+1),et=d+(K+1)+N*ft;l.push(j,J,et),l.push(J,ut,et),H+=6}a.addGroup(p,H,S),p+=H,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let r in n)t[r]=n[r]}return t}function Cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var gp={clone:is,merge:_n},Rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ge=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ea=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yr=new X,ud=new Nt,hd=new Nt,hn=class extends ea{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(Uu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yr.x,yr.y).multiplyScalar(-t/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-t/yr.z)}getViewSize(t,e){return this.getViewBounds(t,ud,hd),e.subVectors(hd,ud)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uu*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,Ls=1,Ul=class extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hn(Ds,Ls,t,e);r.layers=this.layers,this.add(r);let s=new hn(Ds,Ls,t,e);s.layers=this.layers,this.add(s);let o=new hn(Ds,Ls,t,e);o.layers=this.layers,this.add(o);let a=new hn(Ds,Ls,t,e);a.layers=this.layers,this.add(a);let l=new hn(Ds,Ls,t,e);l.layers=this.layers,this.add(l);let c=new hn(Ds,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},na=class extends vn{constructor(t=[],e=es,n,r,s,o,a,l,c,u){super(t,e,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fl=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new na(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rn(5,5,5),s=new ge({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ir});s.uniforms.tEquirect.value=e;let o=new $t(r,s),a=e.minFilter;return e.minFilter===dn&&(e.minFilter=qe),new Ul(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Te=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pm={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ia=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ys=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ra=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=br()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=br()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=br()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new X,Zs=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Js=class extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Us,zo=new X,Fs=new X,Ns=new X,Bs=new Nt,ko=new Nt,xp=new ae,dl=new X,Vo=new X,pl=new X,fd=new Nt,nh=new Nt,dd=new Nt,sa=class extends _e{constructor(t=new Js){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new jt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ra(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Zs(n,3,0,!1)),Us.setAttribute("uv",new Zs(n,2,3,!1))}this.geometry=Us,this.material=t,this.center=new Nt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),xp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Ns.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;ml(dl.set(-.5,-.5,0),Ns,o,Fs,r,s),ml(Vo.set(.5,-.5,0),Ns,o,Fs,r,s),ml(pl.set(.5,.5,0),Ns,o,Fs,r,s),fd.set(0,0),nh.set(1,0),dd.set(1,1);let a=t.ray.intersectTriangle(dl,Vo,pl,!1,zo);if(a===null&&(ml(Vo.set(-.5,.5,0),Ns,o,Fs,r,s),nh.set(0,1),a=t.ray.intersectTriangle(dl,pl,Vo,!1,zo),a===null))return;let l=t.ray.origin.distanceTo(zo);l<t.near||l>t.far||e.push({distance:l,point:zo.clone(),uv:tr.getInterpolation(zo,dl,Vo,pl,fd,nh,dd,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ml(i,t,e,n,r,s){Bs.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(ko.x=s*Bs.x-r*Bs.y,ko.y=r*Bs.x+s*Bs.y):ko.copy(Bs),i.copy(t),i.x+=ko.x,i.y+=ko.y,i.applyMatrix4(xp)}var Gn=class extends vn{constructor(t=null,e=1,n=1,r,s,o,a,l,c=Ln,u=Ln,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class extends ee{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new ae,pd=new ae,gl=[],md=new Ri,Dm=new ae,Go=new $t,Ho=new Ii,on=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Dm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),md.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),Ho.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(n),t.ray.intersectsSphere(Ho)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Os),pd.multiplyMatrices(n,Os),Go.matrixWorld=pd,Go.raycast(t,gl);for(let o=0,a=gl.length;o<a;o++){let l=gl[o];l.instanceId=s,l.object=this,e.push(l)}gl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gn(new Float32Array(r*this.count),r,this.count,yc,xi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ih=new X,Lm=new X,Um=new Qt,Ai=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=ih.subVectors(n,e).cross(Lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ih),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Um.getNormalMatrix(t),r=this.coplanarPoint(ih).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wr=new Ii,Fm=new Nt(.5,.5),xl=new X,$s=class{constructor(t=new Ai,e=new Ai,n=new Ai,r=new Ai,s=new Ai,o=new Ai){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],p=s[7],x=s[8],v=s[9],g=s[10],f=s[11],b=s[12],T=s[13],m=s[14],y=s[15];if(r[0].setComponents(c-o,p-u,f-x,y-b).normalize(),r[1].setComponents(c+o,p+u,f+x,y+b).normalize(),r[2].setComponents(c+a,p+h,f+v,y+T).normalize(),r[3].setComponents(c-a,p-h,f-v,y-T).normalize(),n)r[4].setComponents(l,d,g,m).normalize(),r[5].setComponents(c-l,p-d,f-g,y-m).normalize();else if(r[4].setComponents(c-l,p-d,f-g,y-m).normalize(),e===pi)r[5].setComponents(c+l,p+d,f+g,y+m).normalize();else if(e===$o)r[5].setComponents(l,d,g,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(t){Wr.center.set(0,0,0);let e=Fm.distanceTo(t.center);return Wr.radius=.7071067811865476+e,Wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(xl.x=r.normal.x>0?t.max.x:t.min.x,xl.y=r.normal.y>0?t.max.y:t.min.y,xl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ks=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nl=new X,Bl=new X,gd=new ae,Wo=new Xs,vl=new Ii,rh=new X,xd=new X,Ol=class extends _e{constructor(t=new jt,e=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Nl.fromBufferAttribute(e,r-1),Bl.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Nl.distanceTo(Bl);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(r),vl.radius+=s,t.ray.intersectsSphere(vl)===!1)return;gd.copy(r).invert(),Wo.copy(t.ray).applyMatrix4(gd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let v=p,g=x-1;v<g;v+=c){let f=u.getX(v),b=u.getX(v+1),T=yl(this,t,Wo,l,f,b,v);T&&e.push(T)}if(this.isLineLoop){let v=u.getX(x-1),g=u.getX(p),f=yl(this,t,Wo,l,v,g,x-1);f&&e.push(f)}}else{let p=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let v=p,g=x-1;v<g;v+=c){let f=yl(this,t,Wo,l,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){let v=yl(this,t,Wo,l,x-1,p,x-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function yl(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(Nl.fromBufferAttribute(a,r),Bl.fromBufferAttribute(a,s),e.distanceSqToSegment(Nl,Bl,rh,xd)>n)return;rh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(rh);if(!(c<t.near||c>t.far))return{distance:c,point:xd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var vd=new X,yd=new X,oa=class extends Ol{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)vd.fromBufferAttribute(e,r),yd.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+vd.distanceTo(yd);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zl=class extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_d=new ae,ph=new Xs,_l=new Ii,bl=new X,Jr=class extends _e{constructor(t=new jt,e=new zl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(r),_l.radius+=s,t.ray.intersectsSphere(_l)===!1)return;_d.copy(r).invert(),ph.copy(t.ray).applyMatrix4(_d);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,v=p;x<v;x++){let g=c.getX(x);bl.fromBufferAttribute(h,g),bd(bl,g,l,r,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,v=p;x<v;x++)bl.fromBufferAttribute(h,x),bd(bl,x,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function bd(i,t,e,n,r,s,o){let a=ph.distanceSqToPoint(i);if(a<e){let l=new X;ph.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var an=class extends vn{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$r=class extends vn{constructor(t,e,n=Li,r,s,o,a=Ln,l=Ln,c,u=Vs,h=1){if(u!==Vs&&u!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},aa=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Pi=class i extends jt{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],p=[],x=0,v=[],g=n/2,f=0;b(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(p,2));function b(){let m=new X,y=new X,_=0,E=(e-t)/n;for(let C=0;C<=s;C++){let S=[],M=C/s,R=M*(e-t)+t;for(let I=0;I<=r;I++){let A=I/r,D=A*l+a,N=Math.sin(D),O=Math.cos(D);y.x=R*N,y.y=-M*n+g,y.z=R*O,h.push(y.x,y.y,y.z),m.set(N,E,O).normalize(),d.push(m.x,m.y,m.z),p.push(A,1-M),S.push(x++)}v.push(S)}for(let C=0;C<r;C++)for(let S=0;S<s;S++){let M=v[S][C],R=v[S+1][C],I=v[S+1][C+1],A=v[S][C+1];(t>0||S!==0)&&(u.push(M,R,A),_+=3),(e>0||S!==s-1)&&(u.push(R,I,A),_+=3)}c.addGroup(f,_,0),f+=_}function T(m){let y=x,_=new Nt,E=new X,C=0,S=m===!0?t:e,M=m===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,g*M,0),d.push(0,M,0),p.push(.5,.5),x++;let R=x;for(let I=0;I<=r;I++){let D=I/r*l+a,N=Math.cos(D),O=Math.sin(D);E.x=S*O,E.y=g*M,E.z=S*N,h.push(E.x,E.y,E.z),d.push(0,M,0),_.x=N*.5+.5,_.y=O*.5*M+.5,p.push(_.x,_.y),x++}for(let I=0;I<r;I++){let A=y+I,D=R+I;m===!0?u.push(D,D+1,A):u.push(D+1,D,A),C+=3}c.addGroup(f,C,m===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],d=n[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new Nt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,r=[],s=[],o=[],a=new X,l=new ae;for(let p=0;p<=t;p++){let x=p/t;r[p]=this.getTangentAt(x,new X)}s[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(se(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(se(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let x=1;x<=t;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},la=class extends Qn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Nt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kl=class extends la{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,p*=u,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Ml=new X,sh=new Lh,oh=new Lh,ah=new Lh,Hn=class extends Qn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new X){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Ml.subVectors(r[0],r[1]).add(r[0]),c=Ml);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ml.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ml),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),sh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,x,v,g),oh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,x,v,g),ah.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,x,v,g)}else this.curveType==="catmullrom"&&(sh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),oh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),ah.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(sh.calc(l),oh.calc(l),ah.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new X().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Md(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*i+e}function Nm(i,t){let e=1-i;return e*e*t}function Bm(i,t){return 2*(1-i)*i*t}function Om(i,t){return i*i*t}function qo(i,t,e,n){return Nm(i,t)+Bm(i,e)+Om(i,n)}function zm(i,t){let e=1-i;return e*e*e*t}function km(i,t){let e=1-i;return 3*e*e*i*t}function Vm(i,t){return 3*(1-i)*i*i*t}function Gm(i,t){return i*i*i*t}function Yo(i,t,e,n,r){return zm(i,t)+km(i,e)+Vm(i,n)+Gm(i,r)}var Vl=class extends Qn{constructor(t=new Nt,e=new Nt,n=new Nt,r=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Nt){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yo(t,r.x,s.x,o.x,a.x),Yo(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends Qn{constructor(t=new X,e=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new X){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yo(t,r.x,s.x,o.x,a.x),Yo(t,r.y,s.y,o.y,a.y),Yo(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends Qn{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends Qn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends Qn{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(qo(t,r.x,s.x,o.x),qo(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Qn{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(qo(t,r.x,s.x,o.x),qo(t,r.y,s.y,o.y),qo(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Md(a,l.x,c.x,u.x,h.x),Md(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Nt().fromArray(r))}return this}},Hm=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:Hn,CubicBezierCurve:Vl,CubicBezierCurve3:Gl,EllipseCurve:la,LineCurve:Hl,LineCurve3:Wl,QuadraticBezierCurve:Xl,QuadraticBezierCurve3:ca,SplineCurve:ql});var Sr=class i extends jt{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=se(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,h=new X,d=new Nt,p=new X,x=new X,v=new X,g=0,f=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,f=t[b+1].y-t[b].y,p.x=f*1,p.y=-g,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[b+1].x-t[b].x,f=t[b+1].y-t[b].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(x)}for(let b=0;b<=e;b++){let T=n+b*u*r,m=Math.sin(T),y=Math.cos(T);for(let _=0;_<=t.length-1;_++){h.x=t[_].x*m,h.y=t[_].y,h.z=t[_].x*y,o.push(h.x,h.y,h.z),d.x=b/e,d.y=_/(t.length-1),a.push(d.x,d.y);let E=l[3*_+0]*m,C=l[3*_+1],S=l[3*_+0]*y;c.push(E,C,S)}}for(let b=0;b<e;b++)for(let T=0;T<t.length-1;T++){let m=T+b*t.length,y=m,_=m+t.length,E=m+t.length+1,C=m+1;s.push(y,_,C),s.push(E,C,_)}this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ue=class i extends jt{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=t/a,d=e/l,p=[],x=[],v=[],g=[];for(let f=0;f<u;f++){let b=f*d-o;for(let T=0;T<c;T++){let m=T*h-s;x.push(m,-b,0),v.push(0,0,1),g.push(T/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<a;b++){let T=b+c*f,m=b+c*(f+1),y=b+1+c*(f+1),_=b+1+c*f;p.push(T,m,_),p.push(m,y,_)}this.setIndex(p),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ua=class i extends jt{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/r,p=new X,x=new Nt;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let f=s+g/n*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}h+=d}for(let v=0;v<r;v++){let g=v*(n+1);for(let f=0;f<n;f++){let b=f+g,T=b,m=b+n+1,y=b+n+2,_=b+1;a.push(T,m,_),a.push(m,y,_)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ye=class i extends jt{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new X,d=new X,p=[],x=[],v=[],g=[];for(let f=0;f<=n;f++){let b=[],T=f/n,m=0;f===0&&o===0?m=.5/e:f===n&&l===Math.PI&&(m=-.5/e);for(let y=0;y<=e;y++){let _=y/e;h.x=-t*Math.cos(r+_*s)*Math.sin(o+T*a),h.y=t*Math.cos(o+T*a),h.z=t*Math.sin(r+_*s)*Math.sin(o+T*a),x.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(_+m,1-T),b.push(c++)}u.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){let T=u[f][b+1],m=u[f][b],y=u[f+1][b],_=u[f+1][b+1];(f!==0||o>0)&&p.push(T,m,_),(f!==n-1||l<Math.PI)&&p.push(m,y,_)}this.setIndex(p),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xe=class i extends jt{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new X,h=new X,d=new X;for(let p=0;p<=n;p++)for(let x=0;x<=r;x++){let v=x/r*s,g=p/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(x/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=r;x++){let v=(r+1)*p+x-1,g=(r+1)*(p-1)+x-1,f=(r+1)*(p-1)+x,b=(r+1)*p+x;o.push(v,g,b),o.push(g,f,b)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wr=class i extends jt{constructor(t=new ca(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,l=new X,c=new Nt,u=new X,h=[],d=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(p,2));function v(){for(let T=0;T<e;T++)g(T);g(s===!1?e:0),b(),f()}function g(T){u=t.getPointAt(T/e,u);let m=o.normals[T],y=o.binormals[T];for(let _=0;_<=r;_++){let E=_/r*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);l.x=S*m.x+C*y.x,l.y=S*m.y+C*y.y,l.z=S*m.z+C*y.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let T=1;T<=e;T++)for(let m=1;m<=r;m++){let y=(r+1)*(T-1)+(m-1),_=(r+1)*T+(m-1),E=(r+1)*T+m,C=(r+1)*(T-1)+m;x.push(y,_,C),x.push(_,E,C)}}function b(){for(let T=0;T<=e;T++)for(let m=0;m<=r;m++)c.x=T/e,c.y=m/r,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Hm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ue=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ha=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yl=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Kr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jl=class extends Kr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case hh:s=t,a=2*e-n;break;case fh:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hh:o=t,l=2*n-e;break;case fh:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-e)/(r-e),v=x*x,g=v*x,f=-d*g+2*d*v-d*x,b=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*x+1,T=(-1-p)*g+(1.5+p)*v+.5*x,m=p*g-p*v;for(let y=0;y!==a;++y)s[y]=f*o[u+y]+b*o[c+y]+T*o[l+y]+m*o[h+y];return s}},$l=class extends Kr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(r-e),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},Kl=class extends Kr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sl(e,this.TimeBufferType),this.values=Sl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sl(t.times,Array),values:Sl(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zo:e=this.InterpolantFactoryMethodDiscrete;break;case Cl:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Wm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wl,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let h=a*n,d=h-n,p=h+n;for(let x=0;x!==n;++x){let v=e[h+x];if(v!==e[d+x]||v!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Cl;var Tr=class extends Wn{constructor(t,e,n){super(t,e,n)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=Zo;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Wn{constructor(t,e,n,r){super(t,e,n,r)}};jl.prototype.ValueTypeName="color";var Ql=class extends Wn{constructor(t,e,n,r){super(t,e,n,r)}};Ql.prototype.ValueTypeName="number";var tc=class extends Kr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)He.slerpFlat(s,0,o,c-a,o,c,l);return s}},fa=class extends Wn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Wn{constructor(t,e,n){super(t,e,n)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=Zo;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Wn{constructor(t,e,n,r){super(t,e,n,r)}};ec.prototype.ValueTypeName="vector";var Tl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nc=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],x=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vp=new nc,js=class{constructor(t){this.manager=t!==void 0?t:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=new WeakMap,ic=class extends js{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Tl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let h=zs.get(o);h===void 0&&(h=[],zs.set(o,h)),h.push({onLoad:e,onError:r})}return o}let a=Gs("img");function l(){u(),e&&e(this);let h=zs.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}zs.delete(this),s.manager.itemEnd(t)}function c(h){u(),r&&r(h),Tl.remove(`image:${t}`);let d=zs.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(h)}zs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Tl.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var jr=class extends js{constructor(t){super(t)}load(t,e,n,r){let s=new vn,o=new ic(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},Qs=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},da=class extends Qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},lh=new ae,Sd=new X,wd=new X,rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sd),wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wd),e.updateMatrixWorld(),lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Td=new ae,Xo=new X,ch=new X,mh=class extends rc{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Xo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xo),ch.copy(n.position),ch.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ch),n.updateMatrixWorld(),r.makeTranslation(-Xo.x,-Xo.y,-Xo.z),Td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Td,n.coordinateSystem,n.reversedDepth)}},Qr=class extends Qs{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ts=class extends ea{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gh=class extends rc{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new gh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ti=class extends jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var sc=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Uh="\\[\\]\\.:\\/",Xm=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",qm="[^"+Uh.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Zm=/(WCOD+)?/.source.replace("WCOD",qm),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),$m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Km=new RegExp("^"+Ym+Zm+Jm+$m+"$"),jm=["material","materials","bones","map"],xh=class{constructor(t,e,n){let r=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(t){let e=Km.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);jm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=xh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);function Nh(i,t,e,n){let r=Qm(n);switch(e){case Ah:return i*t;case yc:return i*t/r.components*r.byteLength;case _c:return i*t/r.components*r.byteLength;case Ch:return i*t*2/r.components*r.byteLength;case bc:return i*t*2/r.components*r.byteLength;case Eh:return i*t*3/r.components*r.byteLength;case An:return i*t*4/r.components*r.byteLength;case Mc:return i*t*4/r.components*r.byteLength;case va:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:case Ac:return Math.max(i,16)*Math.max(t,8)/4;case Sc:case Tc:return Math.max(i,8)*Math.max(t,8)/2;case Ec:case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qm(i){switch(i){case gi:case Mh:return{byteLength:1,components:1};case eo:case Sh:case no:return{byteLength:2,components:1};case xc:case vc:return{byteLength:2,components:4};case Li:case gc:case xi:return{byteLength:4,components:1};case wh:case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gp(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function r1(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){let x=h[d],v=h[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let v=h[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var s1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o1=`#ifdef USE_ALPHAHASH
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
#endif`,a1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h1=`#ifdef USE_AOMAP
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
#endif`,f1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d1=`#ifdef USE_BATCHING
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
#endif`,p1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v1=`#ifdef USE_IRIDESCENCE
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
#endif`,y1=`#ifdef USE_BUMPMAP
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,C1=`#define PI 3.141592653589793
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
} // validated`,R1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F1="gl_FragColor = linearToOutputTexel( gl_FragColor );",N1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,G1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q1=`#ifdef USE_GRADIENTMAP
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
}`,Y1=`#ifdef USE_LIGHTMAP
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$1=`uniform bool receiveShadow;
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
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,j1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`struct PhysicalMaterial {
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
}`,rg=`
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,dx=`#define DISTANCE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`uniform float scale;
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,Sx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Ix=`#define TOON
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
}`,Px=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Nx=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:s1,alphahash_pars_fragment:o1,alphamap_fragment:a1,alphamap_pars_fragment:l1,alphatest_fragment:c1,alphatest_pars_fragment:u1,aomap_fragment:h1,aomap_pars_fragment:f1,batching_pars_vertex:d1,batching_vertex:p1,begin_vertex:m1,beginnormal_vertex:g1,bsdfs:x1,iridescence_fragment:v1,bumpmap_pars_fragment:y1,clipping_planes_fragment:_1,clipping_planes_pars_fragment:b1,clipping_planes_pars_vertex:M1,clipping_planes_vertex:S1,color_fragment:w1,color_pars_fragment:T1,color_pars_vertex:A1,color_vertex:E1,common:C1,cube_uv_reflection_fragment:R1,defaultnormal_vertex:I1,displacementmap_pars_vertex:P1,displacementmap_vertex:D1,emissivemap_fragment:L1,emissivemap_pars_fragment:U1,colorspace_fragment:F1,colorspace_pars_fragment:N1,envmap_fragment:B1,envmap_common_pars_fragment:O1,envmap_pars_fragment:z1,envmap_pars_vertex:k1,envmap_physical_pars_fragment:K1,envmap_vertex:V1,fog_vertex:G1,fog_pars_vertex:H1,fog_fragment:W1,fog_pars_fragment:X1,gradientmap_pars_fragment:q1,lightmap_pars_fragment:Y1,lights_lambert_fragment:Z1,lights_lambert_pars_fragment:J1,lights_pars_begin:$1,lights_toon_fragment:j1,lights_toon_pars_fragment:Q1,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:rg,lights_fragment_maps:sg,lights_fragment_end:og,logdepthbuf_fragment:ag,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:ug,map_fragment:hg,map_pars_fragment:fg,map_particle_fragment:dg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:xg,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:_g,morphtarget_vertex:bg,normal_fragment_begin:Mg,normal_fragment_maps:Sg,normal_pars_fragment:wg,normal_pars_vertex:Tg,normal_vertex:Ag,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Pg,opaque_fragment:Dg,packing:Lg,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:Ng,dithering_pars_fragment:Bg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Gg,shadowmask_pars_fragment:Hg,skinbase_vertex:Wg,skinning_pars_vertex:Xg,skinning_vertex:qg,skinnormal_vertex:Yg,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:$g,tonemapping_pars_fragment:Kg,transmission_fragment:jg,transmission_pars_fragment:Qg,uv_pars_fragment:tx,uv_pars_vertex:ex,uv_vertex:nx,worldpos_vertex:ix,background_vert:rx,background_frag:sx,backgroundCube_vert:ox,backgroundCube_frag:ax,cube_vert:lx,cube_frag:cx,depth_vert:ux,depth_frag:hx,distanceRGBA_vert:fx,distanceRGBA_frag:dx,equirect_vert:px,equirect_frag:mx,linedashed_vert:gx,linedashed_frag:xx,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:_x,meshlambert_frag:bx,meshmatcap_vert:Mx,meshmatcap_frag:Sx,meshnormal_vert:wx,meshnormal_frag:Tx,meshphong_vert:Ax,meshphong_frag:Ex,meshphysical_vert:Cx,meshphysical_frag:Rx,meshtoon_vert:Ix,meshtoon_frag:Px,points_vert:Dx,points_frag:Lx,shadow_vert:Ux,shadow_frag:Fx,sprite_vert:Nx,sprite_frag:Bx},Ut={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Ui={basic:{uniforms:_n([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:_n([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:_n([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:_n([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:_n([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:_n([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:_n([Ut.points,Ut.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:_n([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:_n([Ut.common,Ut.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:_n([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:_n([Ut.sprite,Ut.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:_n([Ut.common,Ut.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:_n([Ut.lights,Ut.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Ui.physical={uniforms:_n([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var jc={r:0,b:0,g:0},rs=new yn,Ox=new ae;function zx(i,t,e,n,r,s,o){let a=new kt(0),l=s===!0?0:1,c,u,h=null,d=0,p=null;function x(T){let m=T.isScene===!0?T.background:null;return m&&m.isTexture&&(m=(T.backgroundBlurriness>0?e:t).get(m)),m}function v(T){let m=!1,y=x(T);y===null?f(a,l):y&&y.isColor&&(f(y,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,m){let y=x(m);y&&(y.isCubeTexture||y.mapping===ga)?(u===void 0&&(u=new $t(new rn(1,1,1),new ge({name:"BackgroundCubeMaterial",uniforms:is(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),rs.copy(m.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(rs)),u.material.toneMapped=he.getTransfer(y.colorSpace)!==ye,(h!==y||d!==y.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=y,d=y.version,p=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $t(new Ue(2,2),new ge({name:"BackgroundMaterial",uniforms:is(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=he.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,m){T.getRGB(jc,Dh(i)),n.buffers.color.setClear(jc.r,jc.g,jc.b,m,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,m=1){a.set(T),l=m,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:v,addToRenderList:g,dispose:b}}function kx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(M,R,I,A,D){let N=!1,O=h(A,I,R);s!==O&&(s=O,c(s.object)),N=p(M,A,I,D),N&&x(M,A,I,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,m(M,R,I,A),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,R,I){let A=I.wireframe===!0,D=n[M.id];D===void 0&&(D={},n[M.id]=D);let N=D[R.id];N===void 0&&(N={},D[R.id]=N);let O=N[A];return O===void 0&&(O=d(l()),N[A]=O),O}function d(M){let R=[],I=[],A=[];for(let D=0;D<e;D++)R[D]=0,I[D]=0,A[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:A,object:M,attributes:{},index:null}}function p(M,R,I,A){let D=s.attributes,N=R.attributes,O=0,it=I.getAttributes();for(let H in it)if(it[H].location>=0){let ft=D[H],K=N[H];if(K===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),ft===void 0||ft.attribute!==K||K&&ft.data!==K.data)return!0;O++}return s.attributesNum!==O||s.index!==A}function x(M,R,I,A){let D={},N=R.attributes,O=0,it=I.getAttributes();for(let H in it)if(it[H].location>=0){let ft=N[H];ft===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));let K={};K.attribute=ft,ft&&ft.data&&(K.data=ft.data),D[H]=K,O++}s.attributes=D,s.attributesNum=O,s.index=A}function v(){let M=s.newAttributes;for(let R=0,I=M.length;R<I;R++)M[R]=0}function g(M){f(M,0)}function f(M,R){let I=s.newAttributes,A=s.enabledAttributes,D=s.attributeDivisors;I[M]=1,A[M]===0&&(i.enableVertexAttribArray(M),A[M]=1),D[M]!==R&&(i.vertexAttribDivisor(M,R),D[M]=R)}function b(){let M=s.newAttributes,R=s.enabledAttributes;for(let I=0,A=R.length;I<A;I++)R[I]!==M[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function T(M,R,I,A,D,N,O){O===!0?i.vertexAttribIPointer(M,R,I,D,N):i.vertexAttribPointer(M,R,I,A,D,N)}function m(M,R,I,A){v();let D=A.attributes,N=I.getAttributes(),O=R.defaultAttributeValues;for(let it in N){let H=N[it];if(H.location>=0){let ct=D[it];if(ct===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){let ft=ct.normalized,K=ct.itemSize,j=t.get(ct);if(j===void 0)continue;let J=j.buffer,ut=j.type,et=j.bytesPerElement,q=ut===i.INT||ut===i.UNSIGNED_INT||ct.gpuType===gc;if(ct.isInterleavedBufferAttribute){let Z=ct.data,lt=Z.stride,Q=ct.offset;if(Z.isInstancedInterleavedBuffer){for(let ot=0;ot<H.locationSize;ot++)f(H.location+ot,Z.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ot=0;ot<H.locationSize;ot++)g(H.location+ot);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ot=0;ot<H.locationSize;ot++)T(H.location+ot,K/H.locationSize,ut,ft,lt*et,(Q+K/H.locationSize*ot)*et,q)}else{if(ct.isInstancedBufferAttribute){for(let Z=0;Z<H.locationSize;Z++)f(H.location+Z,ct.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Z=0;Z<H.locationSize;Z++)g(H.location+Z);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Z=0;Z<H.locationSize;Z++)T(H.location+Z,K/H.locationSize,ut,ft,K*et,K/H.locationSize*Z*et,q)}}else if(O!==void 0){let ft=O[it];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(H.location,ft);break;case 3:i.vertexAttrib3fv(H.location,ft);break;case 4:i.vertexAttrib4fv(H.location,ft);break;default:i.vertexAttrib1fv(H.location,ft)}}}}b()}function y(){C();for(let M in n){let R=n[M];for(let I in R){let A=R[I];for(let D in A)u(A[D].object),delete A[D];delete R[I]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let I in R){let A=R[I];for(let D in A)u(A[D].object),delete A[D];delete R[I]}delete n[M.id]}function E(M){for(let R in n){let I=n[R];if(I[M.id]===void 0)continue;let A=I[M.id];for(let D in A)u(A[D].object),delete A[D];delete I[M.id]}}function C(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Vx(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x];e.update(p,n,1)}function l(c,u,h,d){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],u[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let x=0;for(let v=0;v<h;v++)x+=u[v]*d[v];e.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Gx(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==An&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===no&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==gi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==xi&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=x>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:m,vertexTextures:y,maxSamples:_}}function Hx(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Ai,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||r;return r=d,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,f=i.get(h);if(!r||x===null||x.length===0||s&&!g)s?u(null):c();else{let b=s?0:n,T=b*4,m=f.clippingState||null;l.value=m,m=u(x,d,T,p);for(let y=0;y!==T;++y)m[y]=e[y];f.clippingState=m,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,x){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let f=p+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<f)&&(g=new Float32Array(f));for(let T=0,m=p;T!==v;++T,m+=4)o.copy(h[T]).applyMatrix4(b,a),o.normal.toArray(g,m),g[m+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Wx(i){let t=new WeakMap;function e(o,a){return a===to?o.mapping=es:a===pc&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===to||a===pc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var oo=4,yp=[.125,.215,.35,.446,.526,.582],as=20,Bh=new ts,_p=new kt,Oh=null,zh=0,kh=0,Vh=!1,os=(1+Math.sqrt(5))/2,so=1/os,bp=[new X(-os,so,0),new X(os,so,0),new X(-so,0,os),new X(so,0,os),new X(0,os,-so),new X(0,os,so),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Xx=new X,eu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=Xx}=s;Oh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oh,zh,kh),this._renderer.xr.enabled=Vh,t.scissorTest=!1,Qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:no,format:An,colorSpace:Zr,depthBuffer:!1},r=Mp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mp(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qx(s)),this._blurMaterial=Yx(s,t,e)}return r}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Bh)}_sceneToCubeUV(t,e,n,r,s){let l=new hn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(_p),h.toneMapping=rr,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let v=new Ee({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new $t(new rn,v),f=!1,b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,f=!0):(v.color.copy(_p),f=!0);for(let T=0;T<6;T++){let m=T%3;m===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[T],s.y,s.z)):m===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[T]));let y=this._cubeSize;Qc(r,m*y,T>2?y:0,y,y),h.setRenderTarget(r),f&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===es||t.mapping===ns;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Qc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Bh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=bp[(r-s-1)%bp.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new $t(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*as-1),v=s/x,g=isFinite(s)?1+Math.floor(u*v):as;g>as&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${as}`);let f=[],b=0;for(let E=0;E<as;++E){let C=E/v,S=Math.exp(-C*C/2);f.push(S),E===0?b+=S:E<g&&(b+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/b;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=x,d.mipInt.value=T-n;let m=this._sizeLods[r],y=3*m*(r>T-oo?r-T+oo:0),_=4*(this._cubeSize-m);Qc(e,y,_,3*m,2*m),l.setRenderTarget(e),l.render(h,Bh)}};function qx(i){let t=[],e=[],n=[],r=i,s=i-oo+1+yp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>i-oo?l=yp[o-i+oo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,x=6,v=3,g=2,f=1,b=new Float32Array(v*x*p),T=new Float32Array(g*x*p),m=new Float32Array(f*x*p);for(let _=0;_<p;_++){let E=_%3*2/3-1,C=_>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];b.set(S,v*x*_),T.set(d,g*x*_);let M=[_,_,_,_,_,_];m.set(M,f*x*_)}let y=new jt;y.setAttribute("position",new ee(b,v)),y.setAttribute("uv",new ee(T,g)),y.setAttribute("faceIndex",new ee(m,f)),t.push(y),r>oo&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mp(i,t,e){let n=new Kn(i,t,e);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qc(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Yx(i,t,e){let n=new Float32Array(as),r=new X(0,1,0);return new ge({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:ir,depthTest:!1,depthWrite:!1})}function Sp(){return new ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:ir,depthTest:!1,depthWrite:!1})}function wp(){return new ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ir,depthTest:!1,depthWrite:!1})}function Kh(){return`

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
	`}function Zx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===to||l===pc,u=l===es||l===ns;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new eu(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(e===null&&(e=new eu(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Jx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function $x(i,t,e,n){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(t.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,x=h.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let T=0,m=b.length;T<m;T+=3){let y=b[T+0],_=b[T+1],E=b[T+2];d.push(y,_,_,E,E,y)}}else if(x!==void 0){let b=x.array;v=x.version;for(let T=0,m=b.length/3-1;T<m;T+=3){let y=T+0,_=T+1,E=T+2;d.push(y,_,_,E,E,y)}}else return;let g=new(Ph(d)?ta:Qo)(d,1);g.version=v;let f=s.get(h);f&&t.remove(f),s.set(h,g)}function u(h){let d=s.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Kx(i,t,e){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*o),e.update(p,n,1)}function c(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,d*o,x),e.update(p,n,x))}function u(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,x);let g=0;for(let f=0;f<x;f++)g+=p[f];e.update(g,n,1)}function h(d,p,x,v){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,v,0,x);let f=0;for(let b=0;b<x;b++)f+=p[b]*v[b];e.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function jx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Qx(i,t,e){let n=new WeakMap,r=new ve;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;p===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let m=a.attributes.position.count*T,y=1;m>t.maxTextureSize&&(y=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let _=new Float32Array(m*y*4*h),E=new Ko(_,m,y,h);E.type=xi,E.needsUpdate=!0;let C=T*4;for(let M=0;M<h;M++){let R=g[M],I=f[M],A=b[M],D=m*y*4*M;for(let N=0;N<R.count;N++){let O=N*C;p===!0&&(r.fromBufferAttribute(R,N),_[D+O+0]=r.x,_[D+O+1]=r.y,_[D+O+2]=r.z,_[D+O+3]=0),x===!0&&(r.fromBufferAttribute(I,N),_[D+O+4]=r.x,_[D+O+5]=r.y,_[D+O+6]=r.z,_[D+O+7]=0),v===!0&&(r.fromBufferAttribute(A,N),_[D+O+8]=r.x,_[D+O+9]=r.y,_[D+O+10]=r.z,_[D+O+11]=A.itemSize===4?r.w:1)}}d={count:h,texture:E,size:new Nt(m,y)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function t2(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Hp=new vn,Tp=new $r(1,1),Wp=new Ko,Xp=new Ll,qp=new na,Ap=[],Ep=[],Cp=new Float32Array(16),Rp=new Float32Array(9),Ip=new Float32Array(4);function lo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Ap[r];if(s===void 0&&(s=new Float32Array(r),Ap[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nu(i,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function i2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function r2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function s2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Ip.set(n),i.uniformMatrix2fv(this.addr,!1,Ip),je(e,n)}}function o2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Rp.set(n),i.uniformMatrix3fv(this.addr,!1,Rp),je(e,n)}}function a2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Cp.set(n),i.uniformMatrix4fv(this.addr,!1,Cp),je(e,n)}}function l2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function u2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function h2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function f2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function d2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function p2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function m2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function g2(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Tp.compareFunction=Rh,s=Tp):s=Hp,e.setTexture2D(t||s,r)}function x2(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Xp,r)}function v2(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||qp,r)}function y2(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Wp,r)}function _2(i){switch(i){case 5126:return e2;case 35664:return n2;case 35665:return i2;case 35666:return r2;case 35674:return s2;case 35675:return o2;case 35676:return a2;case 5124:case 35670:return l2;case 35667:case 35671:return c2;case 35668:case 35672:return u2;case 35669:case 35673:return h2;case 5125:return f2;case 36294:return d2;case 36295:return p2;case 36296:return m2;case 35678:case 36198:case 36298:case 36306:case 35682:return g2;case 35679:case 36299:case 36307:return x2;case 35680:case 36300:case 36308:case 36293:return v2;case 36289:case 36303:case 36311:case 36292:return y2}}function b2(i,t){i.uniform1fv(this.addr,t)}function M2(i,t){let e=lo(t,this.size,2);i.uniform2fv(this.addr,e)}function S2(i,t){let e=lo(t,this.size,3);i.uniform3fv(this.addr,e)}function w2(i,t){let e=lo(t,this.size,4);i.uniform4fv(this.addr,e)}function T2(i,t){let e=lo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A2(i,t){let e=lo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function E2(i,t){let e=lo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C2(i,t){i.uniform1iv(this.addr,t)}function R2(i,t){i.uniform2iv(this.addr,t)}function I2(i,t){i.uniform3iv(this.addr,t)}function P2(i,t){i.uniform4iv(this.addr,t)}function D2(i,t){i.uniform1uiv(this.addr,t)}function L2(i,t){i.uniform2uiv(this.addr,t)}function U2(i,t){i.uniform3uiv(this.addr,t)}function F2(i,t){i.uniform4uiv(this.addr,t)}function N2(i,t,e){let n=this.cache,r=t.length,s=nu(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Hp,s[o])}function B2(i,t,e){let n=this.cache,r=t.length,s=nu(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Xp,s[o])}function O2(i,t,e){let n=this.cache,r=t.length,s=nu(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||qp,s[o])}function z2(i,t,e){let n=this.cache,r=t.length,s=nu(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Wp,s[o])}function k2(i){switch(i){case 5126:return b2;case 35664:return M2;case 35665:return S2;case 35666:return w2;case 35674:return T2;case 35675:return A2;case 35676:return E2;case 5124:case 35670:return C2;case 35667:case 35671:return R2;case 35668:case 35672:return I2;case 35669:case 35673:return P2;case 5125:return D2;case 36294:return L2;case 36295:return U2;case 36296:return F2;case 35678:case 36198:case 36298:case 36306:case 35682:return N2;case 35679:case 36299:case 36307:return B2;case 35680:case 36300:case 36308:case 36293:return O2;case 36289:case 36303:case 36311:case 36292:return z2}}var Hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_2(e.type)}},Wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k2(e.type)}},Xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function Pp(i,t){i.seq.push(t),i.map[t.id]=t}function V2(i,t,e){let n=i.name,r=n.length;for(Gh.lastIndex=0;;){let s=Gh.exec(n),o=Gh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Pp(e,c===void 0?new Hh(a,i,t):new Wh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Xh(a),Pp(e,h)),e=h}}}var ao=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);V2(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function Dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G2=37297,H2=0;function W2(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Lp=new Qt;function X2(i){he._getMatrix(Lp,he.workingColorSpace,i);let t=`mat3( ${Lp.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Jo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Up(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+W2(i.getShaderSource(t),a)}else return s}function q2(i,t){let e=X2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Y2(i,t){let e;switch(t){case Jd:e="Linear";break;case $d:e="Reinhard";break;case Kd:e="Cineon";break;case jd:e="ACESFilmic";break;case tp:e="AgX";break;case ep:e="Neutral";break;case Qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tu=new X;function Z2(){he.getLuminanceCoefficients(tu);let i=tu.x.toFixed(4),t=tu.y.toFixed(4),e=tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function $2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function K2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ma(i){return i!==""}function Fp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j2=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(i){return i.replace(j2,tv)}var Q2=new Map;function tv(i,t){let e=ie[t];if(e===void 0){let n=Q2.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qh(e)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bp(i){return i.replace(ev,nv)}function nv(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Op(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function iv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ma?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(t="SHADOWMAP_TYPE_VSM"),t}function rv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ns&&(t="ENVMAP_MODE_REFRACTION"),t}function ov(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dc:t="ENVMAP_BLENDING_MULTIPLY";break;case Yd:t="ENVMAP_BLENDING_MIX";break;case Zd:t="ENVMAP_BLENDING_ADD";break}return t}function av(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lv(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=iv(e),c=rv(e),u=sv(e),h=ov(e),d=av(e),p=J2(e),x=$2(s),v=r.createProgram(),g,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ma).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ma).join(`
`),f.length>0&&(f+=`
`)):(g=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),f=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rr?"#define TONE_MAPPING":"",e.toneMapping!==rr?ie.tonemapping_pars_fragment:"",e.toneMapping!==rr?Y2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,q2("linearToOutputTexel",e.outputColorSpace),Z2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),o=qh(o),o=Fp(o,e),o=Np(o,e),a=qh(a),a=Fp(a,e),a=Np(a,e),o=Bp(o),a=Bp(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=b+g+o,m=b+f+a,y=Dp(r,r.VERTEX_SHADER,T),_=Dp(r,r.FRAGMENT_SHADER,m);r.attachShader(v,y),r.attachShader(v,_),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(R){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(v)||"",A=r.getShaderInfoLog(y)||"",D=r.getShaderInfoLog(_)||"",N=I.trim(),O=A.trim(),it=D.trim(),H=!0,ct=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,_);else{let ft=Up(r,y,"vertex"),K=Up(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+ft+`
`+K)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||it==="")&&(ct=!1);ct&&(R.diagnostics={runnable:H,programLog:N,vertexShader:{log:O,prefix:g},fragmentShader:{log:it,prefix:f}})}r.deleteShader(y),r.deleteShader(_),C=new ao(r,v),S=K2(r,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,G2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=_,this}var cv=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zh(t),e.set(t,n)),n}},Zh=class{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}};function uv(i,t,e,n,r,s,o){let a=new jo,l=new Yh,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,R,I,A){let D=I.fog,N=A.geometry,O=S.isMeshStandardMaterial?I.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||O),H=it&&it.mapping===ga?it.image.height:null,ct=x[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ft=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=ft!==void 0?ft.length:0,j=0;N.morphAttributes.position!==void 0&&(j=1),N.morphAttributes.normal!==void 0&&(j=2),N.morphAttributes.color!==void 0&&(j=3);let J,ut,et,q;if(ct){let pe=Ui[ct];J=pe.vertexShader,ut=pe.fragmentShader}else J=S.vertexShader,ut=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),q=l.getFragmentShaderID(S);let Z=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Q=A.isInstancedMesh===!0,ot=A.isBatchedMesh===!0,gt=!!S.map,ht=!!S.matcap,z=!!it,Pt=!!S.aoMap,At=!!S.lightMap,Rt=!!S.bumpMap,Tt=!!S.normalMap,Lt=!!S.displacementMap,It=!!S.emissiveMap,_t=!!S.metalnessMap,Zt=!!S.roughnessMap,k=S.anisotropy>0,P=S.clearcoat>0,w=S.dispersion>0,B=S.iridescence>0,L=S.sheen>0,V=S.transmission>0,F=k&&!!S.anisotropyMap,W=P&&!!S.clearcoatMap,nt=P&&!!S.clearcoatNormalMap,rt=P&&!!S.clearcoatRoughnessMap,G=B&&!!S.iridescenceMap,$=B&&!!S.iridescenceThicknessMap,Y=L&&!!S.sheenColorMap,mt=L&&!!S.sheenRoughnessMap,xt=!!S.specularMap,wt=!!S.specularColorMap,Gt=!!S.specularIntensityMap,tt=V&&!!S.transmissionMap,St=V&&!!S.thicknessMap,Et=!!S.gradientMap,Bt=!!S.alphaMap,bt=S.alphaTest>0,vt=!!S.alphaHash,Vt=!!S.extensions,Kt=rr;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Kt=i.toneMapping);let Ae={shaderID:ct,shaderType:S.type,shaderName:S.name,vertexShader:J,fragmentShader:ut,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ot,batchingColor:ot&&A._colorsTexture!==null,instancing:Q,instancingColor:Q&&A.instanceColor!==null,instancingMorph:Q&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Zr,alphaToCoverage:!!S.alphaToCoverage,map:gt,matcap:ht,envMap:z,envMapMode:z&&it.mapping,envMapCubeUVHeight:H,aoMap:Pt,lightMap:At,bumpMap:Rt,normalMap:Tt,displacementMap:d&&Lt,emissiveMap:It,normalMapObjectSpace:Tt&&S.normalMapType===sp,normalMapTangentSpace:Tt&&S.normalMapType===Kc,metalnessMap:_t,roughnessMap:Zt,anisotropy:k,anisotropyMap:F,clearcoat:P,clearcoatMap:W,clearcoatNormalMap:nt,clearcoatRoughnessMap:rt,dispersion:w,iridescence:B,iridescenceMap:G,iridescenceThicknessMap:$,sheen:L,sheenColorMap:Y,sheenRoughnessMap:mt,specularMap:xt,specularColorMap:wt,specularIntensityMap:Gt,transmission:V,transmissionMap:tt,thicknessMap:St,gradientMap:Et,opaque:S.transparent===!1&&S.blending===qr&&S.alphaToCoverage===!1,alphaMap:Bt,alphaTest:bt,alphaHash:vt,combine:S.combine,mapUv:gt&&v(S.map.channel),aoMapUv:Pt&&v(S.aoMap.channel),lightMapUv:At&&v(S.lightMap.channel),bumpMapUv:Rt&&v(S.bumpMap.channel),normalMapUv:Tt&&v(S.normalMap.channel),displacementMapUv:Lt&&v(S.displacementMap.channel),emissiveMapUv:It&&v(S.emissiveMap.channel),metalnessMapUv:_t&&v(S.metalnessMap.channel),roughnessMapUv:Zt&&v(S.roughnessMap.channel),anisotropyMapUv:F&&v(S.anisotropyMap.channel),clearcoatMapUv:W&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:nt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:$&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:mt&&v(S.sheenRoughnessMap.channel),specularMapUv:xt&&v(S.specularMap.channel),specularColorMapUv:wt&&v(S.specularColorMap.channel),specularIntensityMapUv:Gt&&v(S.specularIntensityMap.channel),transmissionMapUv:tt&&v(S.transmissionMap.channel),thicknessMapUv:St&&v(S.thicknessMap.channel),alphaMapUv:Bt&&v(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Tt||k),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(gt||Bt),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:lt,skinning:A.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:j,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:gt&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:It&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===de,flipSided:S.side===fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(M,S),T(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function T(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function m(S){let M=x[S.type],R;if(M){let I=Ui[M];R=gp.clone(I.uniforms)}else R=S.uniforms;return R}function y(S,M){let R;for(let I=0,A=u.length;I<A;I++){let D=u[I];if(D.cacheKey===M){R=D,++R.usedTimes;break}}return R===void 0&&(R=new lv(i,M,S,s),u.push(R)),R}function _(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:m,acquireProgram:y,releaseProgram:_,releaseShaderCache:E,programs:u,dispose:C}}function hv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function fv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kp(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h,d,p,x,v,g){let f=i[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:v,group:g},i[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=h.renderOrder,f.z=v,f.group=g),t++,f}function a(h,d,p,x,v,g){let f=o(h,d,p,x,v,g);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):e.push(f)}function l(h,d,p,x,v,g){let f=o(h,d,p,x,v,g);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):e.unshift(f)}function c(h,d){e.length>1&&e.sort(h||fv),n.length>1&&n.sort(d||zp),r.length>1&&r.sort(d||zp)}function u(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function dv(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new kp,i.set(n,[o])):r>=s.length?(o=new kp,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new kt};break;case"SpotLight":e={position:new X,direction:new X,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gv=0;function xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vv(i){let t=new pv,e=mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let r=new X,s=new ae,o=new ae;function a(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,x=0,v=0,g=0,f=0,b=0,T=0,m=0,y=0,_=0,E=0;c.sort(xv);for(let S=0,M=c.length;S<M;S++){let R=c[S],I=R.color,A=R.intensity,D=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=I.r*A,h+=I.g*A,d+=I.b*A;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],A);E++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let it=R.shadow,H=e.get(R);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=R.shadow.matrix,b++}n.directional[p]=O,p++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(I).multiplyScalar(A),O.distance=D,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[v]=O;let it=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,it.updateMatrices(R),R.castShadow&&_++),n.spotLightMatrix[v]=it.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=N,m++}v++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(I).multiplyScalar(A),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=O,g++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let it=R.shadow,H=e.get(R);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,H.shadowCameraNear=it.camera.near,H.shadowCameraFar=it.camera.far,n.pointShadow[x]=H,n.pointShadowMap[x]=N,n.pointShadowMatrix[x]=R.shadow.matrix,T++}n.point[x]=O,x++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(A),O.groundColor.copy(R.groundColor).multiplyScalar(A),n.hemi[f]=O,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==p||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==f||C.numDirectionalShadows!==b||C.numPointShadows!==T||C.numSpotShadows!==m||C.numSpotMaps!==y||C.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=g,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=m+y-_,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,C.directionalLength=p,C.pointLength=x,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=f,C.numDirectionalShadows=b,C.numPointShadows=T,C.numSpotShadows=m,C.numSpotMaps=y,C.numLightProbes=E,n.version=gv++)}function l(c,u){let h=0,d=0,p=0,x=0,v=0,g=u.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let T=c[f];if(T.isDirectionalLight){let m=n.directional[h];m.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),h++}else if(T.isSpotLight){let m=n.spot[p];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let m=n.rectArea[x];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(g),o.identity(),s.copy(T.matrixWorld),s.premultiply(g),o.extractRotation(s),m.halfWidth.set(T.width*.5,0,0),m.halfHeight.set(0,T.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),x++}else if(T.isPointLight){let m=n.point[d];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){let m=n.hemi[v];m.direction.setFromMatrixPosition(T.matrixWorld),m.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Vp(i){let t=new vv(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function yv(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Vp(i),t.set(r,[a])):s>=o.length?(a=new Vp(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`;function Mv(i,t,e){let n=new $s,r=new Nt,s=new Nt,o=new ve,a=new Yl({depthPacking:rp}),l=new Zl,c={},u=e.maxTextureSize,h={[mi]:fn,[fn]:mi,[de]:de},d=new ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:_v,fragmentShader:bv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new jt;x.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $t(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let f=this.type;this.render=function(_,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ir),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let A=f!==Di&&this.type===Di,D=f===Di&&this.type!==Di;for(let N=0,O=_.length;N<O;N++){let it=_[N],H=it.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let ct=H.getFrameExtents();if(r.multiply(ct),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ct.x),r.x=s.x*ct.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ct.y),r.y=s.y*ct.y,H.mapSize.y=s.y)),H.map===null||A===!0||D===!0){let K=this.type!==Di?{minFilter:Ln,magFilter:Ln}:{};H.map!==null&&H.map.dispose(),H.map=new Kn(r.x,r.y,K),H.map.texture.name=it.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ft=H.getViewportCount();for(let K=0;K<ft;K++){let j=H.getViewport(K);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),I.viewport(o),H.updateMatrices(it,K),n=H.getFrustum(),m(E,C,H.camera,it,this.type)}H.isPointLightShadow!==!0&&this.type===Di&&b(H,C),H.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,R)};function b(_,E){let C=t.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Kn(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(E,null,C,d,v,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(E,null,C,p,v,null)}function T(_,E,C,S){let M=null,R=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let I=M.uuid,A=E.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let N=D[A];N===void 0&&(N=M.clone(),D[A]=N,E.addEventListener("dispose",y)),M=N}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Di?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=i.properties.get(M);I.light=C}return M}function m(_,E,C,S,M){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===Di)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let A=t.update(_),D=_.material;if(Array.isArray(D)){let N=A.groups;for(let O=0,it=N.length;O<it;O++){let H=N[O],ct=D[H.materialIndex];if(ct&&ct.visible){let ft=T(_,ct,S,M);_.onBeforeShadow(i,_,E,C,A,ft,H),i.renderBufferDirect(C,null,A,ft,_,H),_.onAfterShadow(i,_,E,C,A,ft,H)}}}else if(D.visible){let N=T(_,D,S,M);_.onBeforeShadow(i,_,E,C,A,N,null),i.renderBufferDirect(C,null,A,N,_,null),_.onAfterShadow(i,_,E,C,A,N,null)}}let I=_.children;for(let A=0,D=I.length;A<D;A++)m(I[A],E,C,S,M)}function y(_){_.target.removeEventListener("dispose",y);for(let C in c){let S=c[C],M=_.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Sv={[oc]:ac,[lc]:hc,[cc]:fc,[Yr]:uc,[ac]:oc,[hc]:lc,[fc]:cc,[uc]:Yr};function wv(i,t){function e(){let tt=!1,St=new ve,Et=null,Bt=new ve(0,0,0,0);return{setMask:function(bt){Et!==bt&&!tt&&(i.colorMask(bt,bt,bt,bt),Et=bt)},setLocked:function(bt){tt=bt},setClear:function(bt,vt,Vt,Kt,Ae){Ae===!0&&(bt*=Kt,vt*=Kt,Vt*=Kt),St.set(bt,vt,Vt,Kt),Bt.equals(St)===!1&&(i.clearColor(bt,vt,Vt,Kt),Bt.copy(St))},reset:function(){tt=!1,Et=null,Bt.set(-1,0,0,0)}}}function n(){let tt=!1,St=!1,Et=null,Bt=null,bt=null;return{setReversed:function(vt){if(St!==vt){let Vt=t.get("EXT_clip_control");vt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),St=vt;let Kt=bt;bt=null,this.setClear(Kt)}},getReversed:function(){return St},setTest:function(vt){vt?Z(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(vt){Et!==vt&&!tt&&(i.depthMask(vt),Et=vt)},setFunc:function(vt){if(St&&(vt=Sv[vt]),Bt!==vt){switch(vt){case oc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Bt=vt}},setLocked:function(vt){tt=vt},setClear:function(vt){bt!==vt&&(St&&(vt=1-vt),i.clearDepth(vt),bt=vt)},reset:function(){tt=!1,Et=null,Bt=null,bt=null,St=!1}}}function r(){let tt=!1,St=null,Et=null,Bt=null,bt=null,vt=null,Vt=null,Kt=null,Ae=null;return{setTest:function(pe){tt||(pe?Z(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(pe){St!==pe&&!tt&&(i.stencilMask(pe),St=pe)},setFunc:function(pe,Yi,Ti){(Et!==pe||Bt!==Yi||bt!==Ti)&&(i.stencilFunc(pe,Yi,Ti),Et=pe,Bt=Yi,bt=Ti)},setOp:function(pe,Yi,Ti){(vt!==pe||Vt!==Yi||Kt!==Ti)&&(i.stencilOp(pe,Yi,Ti),vt=pe,Vt=Yi,Kt=Ti)},setLocked:function(pe){tt=pe},setClear:function(pe){Ae!==pe&&(i.clearStencil(pe),Ae=pe)},reset:function(){tt=!1,St=null,Et=null,Bt=null,bt=null,vt=null,Vt=null,Kt=null,Ae=null}}}let s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],x=null,v=!1,g=null,f=null,b=null,T=null,m=null,y=null,_=null,E=new kt(0,0,0),C=0,S=!1,M=null,R=null,I=null,A=null,D=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,it=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=it>=1):H.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=it>=2);let ct=null,ft={},K=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),J=new ve().fromArray(K),ut=new ve().fromArray(j);function et(tt,St,Et,Bt){let bt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(tt,vt),i.texParameteri(tt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(tt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<Et;Vt++)tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(St+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return vt}let q={};q[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Yr),Rt(!1),Tt(vh),Z(i.CULL_FACE),Pt(ir);function Z(tt){u[tt]!==!0&&(i.enable(tt),u[tt]=!0)}function lt(tt){u[tt]!==!1&&(i.disable(tt),u[tt]=!1)}function Q(tt,St){return h[tt]!==St?(i.bindFramebuffer(tt,St),h[tt]=St,tt===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=St),tt===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=St),!0):!1}function ot(tt,St){let Et=p,Bt=!1;if(tt){Et=d.get(St),Et===void 0&&(Et=[],d.set(St,Et));let bt=tt.textures;if(Et.length!==bt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Vt=bt.length;vt<Vt;vt++)Et[vt]=i.COLOR_ATTACHMENT0+vt;Et.length=bt.length,Bt=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Bt=!0);Bt&&i.drawBuffers(Et)}function gt(tt){return x!==tt?(i.useProgram(tt),x=tt,!0):!1}let ht={[Mr]:i.FUNC_ADD,[Id]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};ht[Dd]=i.MIN,ht[Ld]=i.MAX;let z={[Ud]:i.ZERO,[Fd]:i.ONE,[Nd]:i.SRC_COLOR,[Al]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[kd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[Bd]:i.ONE_MINUS_SRC_COLOR,[El]:i.ONE_MINUS_SRC_ALPHA,[Vd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[Hd]:i.CONSTANT_COLOR,[Wd]:i.ONE_MINUS_CONSTANT_COLOR,[Xd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function Pt(tt,St,Et,Bt,bt,vt,Vt,Kt,Ae,pe){if(tt===ir){v===!0&&(lt(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),tt!==Rd){if(tt!==g||pe!==S){if((f!==Mr||m!==Mr)&&(i.blendEquation(i.FUNC_ADD),f=Mr,m=Mr),pe)switch(tt){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Un:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}else switch(tt){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Un:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}b=null,T=null,y=null,_=null,E.set(0,0,0),C=0,g=tt,S=pe}return}bt=bt||St,vt=vt||Et,Vt=Vt||Bt,(St!==f||bt!==m)&&(i.blendEquationSeparate(ht[St],ht[bt]),f=St,m=bt),(Et!==b||Bt!==T||vt!==y||Vt!==_)&&(i.blendFuncSeparate(z[Et],z[Bt],z[vt],z[Vt]),b=Et,T=Bt,y=vt,_=Vt),(Kt.equals(E)===!1||Ae!==C)&&(i.blendColor(Kt.r,Kt.g,Kt.b,Ae),E.copy(Kt),C=Ae),g=tt,S=!1}function At(tt,St){tt.side===de?lt(i.CULL_FACE):Z(i.CULL_FACE);let Et=tt.side===fn;St&&(Et=!Et),Rt(Et),tt.blending===qr&&tt.transparent===!1?Pt(ir):Pt(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),s.setMask(tt.colorWrite);let Bt=tt.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),It(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(tt){M!==tt&&(tt?i.frontFace(i.CW):i.frontFace(i.CCW),M=tt)}function Tt(tt){tt!==Ad?(Z(i.CULL_FACE),tt!==R&&(tt===vh?i.cullFace(i.BACK):tt===Ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),R=tt}function Lt(tt){tt!==I&&(O&&i.lineWidth(tt),I=tt)}function It(tt,St,Et){tt?(Z(i.POLYGON_OFFSET_FILL),(A!==St||D!==Et)&&(i.polygonOffset(St,Et),A=St,D=Et)):lt(i.POLYGON_OFFSET_FILL)}function _t(tt){tt?Z(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Zt(tt){tt===void 0&&(tt=i.TEXTURE0+N-1),ct!==tt&&(i.activeTexture(tt),ct=tt)}function k(tt,St,Et){Et===void 0&&(ct===null?Et=i.TEXTURE0+N-1:Et=ct);let Bt=ft[Et];Bt===void 0&&(Bt={type:void 0,texture:void 0},ft[Et]=Bt),(Bt.type!==tt||Bt.texture!==St)&&(ct!==Et&&(i.activeTexture(Et),ct=Et),i.bindTexture(tt,St||q[tt]),Bt.type=tt,Bt.texture=St)}function P(){let tt=ft[ct];tt!==void 0&&tt.type!==void 0&&(i.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function L(){try{i.texSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function V(){try{i.texSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function nt(){try{i.texStorage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function rt(){try{i.texStorage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function G(){try{i.texImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function $(){try{i.texImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Y(tt){J.equals(tt)===!1&&(i.scissor(tt.x,tt.y,tt.z,tt.w),J.copy(tt))}function mt(tt){ut.equals(tt)===!1&&(i.viewport(tt.x,tt.y,tt.z,tt.w),ut.copy(tt))}function xt(tt,St){let Et=c.get(St);Et===void 0&&(Et=new WeakMap,c.set(St,Et));let Bt=Et.get(tt);Bt===void 0&&(Bt=i.getUniformBlockIndex(St,tt.name),Et.set(tt,Bt))}function wt(tt,St){let Bt=c.get(St).get(tt);l.get(St)!==Bt&&(i.uniformBlockBinding(St,Bt,tt.__bindingPointIndex),l.set(St,Bt))}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ct=null,ft={},h={},d=new WeakMap,p=[],x=null,v=!1,g=null,f=null,b=null,T=null,m=null,y=null,_=null,E=new kt(0,0,0),C=0,S=!1,M=null,R=null,I=null,A=null,D=null,J.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Z,disable:lt,bindFramebuffer:Q,drawBuffers:ot,useProgram:gt,setBlending:Pt,setMaterial:At,setFlipSided:Rt,setCullFace:Tt,setLineWidth:Lt,setPolygonOffset:It,setScissorTest:_t,activeTexture:Zt,bindTexture:k,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:B,texImage2D:G,texImage3D:$,updateUBOMapping:xt,uniformBlockBinding:wt,texStorage2D:nt,texStorage3D:rt,texSubImage2D:L,texSubImage3D:V,compressedTexSubImage2D:F,compressedTexSubImage3D:W,scissor:Y,viewport:mt,reset:Gt}}function Tv(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,w){return p?new OffscreenCanvas(P,w):Gs("canvas")}function v(P,w,B){let L=1,V=k(P);if((V.width>B||V.height>B)&&(L=B/Math.max(V.width,V.height)),L<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let F=Math.floor(L*V.width),W=Math.floor(L*V.height);h===void 0&&(h=x(F,W));let nt=w?x(F,W):h;return nt.width=F,nt.height=W,nt.getContext("2d").drawImage(P,0,0,F,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+F+"x"+W+")."),nt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),P;return P}function g(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,w,B,L,V=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let F=w;if(w===i.RED&&(B===i.FLOAT&&(F=i.R32F),B===i.HALF_FLOAT&&(F=i.R16F),B===i.UNSIGNED_BYTE&&(F=i.R8)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(F=i.R8UI),B===i.UNSIGNED_SHORT&&(F=i.R16UI),B===i.UNSIGNED_INT&&(F=i.R32UI),B===i.BYTE&&(F=i.R8I),B===i.SHORT&&(F=i.R16I),B===i.INT&&(F=i.R32I)),w===i.RG&&(B===i.FLOAT&&(F=i.RG32F),B===i.HALF_FLOAT&&(F=i.RG16F),B===i.UNSIGNED_BYTE&&(F=i.RG8)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(F=i.RG8UI),B===i.UNSIGNED_SHORT&&(F=i.RG16UI),B===i.UNSIGNED_INT&&(F=i.RG32UI),B===i.BYTE&&(F=i.RG8I),B===i.SHORT&&(F=i.RG16I),B===i.INT&&(F=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(F=i.RGB8UI),B===i.UNSIGNED_SHORT&&(F=i.RGB16UI),B===i.UNSIGNED_INT&&(F=i.RGB32UI),B===i.BYTE&&(F=i.RGB8I),B===i.SHORT&&(F=i.RGB16I),B===i.INT&&(F=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),B===i.UNSIGNED_INT&&(F=i.RGBA32UI),B===i.BYTE&&(F=i.RGBA8I),B===i.SHORT&&(F=i.RGBA16I),B===i.INT&&(F=i.RGBA32I)),w===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),w===i.RGBA){let W=V?Jo:he.getTransfer(L);B===i.FLOAT&&(F=i.RGBA32F),B===i.HALF_FLOAT&&(F=i.RGBA16F),B===i.UNSIGNED_BYTE&&(F=W===ye?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function m(P,w){let B;return P?w===null||w===Li||w===io?B=i.DEPTH24_STENCIL8:w===xi?B=i.DEPTH32F_STENCIL8:w===eo&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Li||w===io?B=i.DEPTH_COMPONENT24:w===xi?B=i.DEPTH_COMPONENT32F:w===eo&&(B=i.DEPTH_COMPONENT16),B}function y(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ln&&P.minFilter!==qe?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function _(P){let w=P.target;w.removeEventListener("dispose",_),C(w),w.isVideoTexture&&u.delete(w)}function E(P){let w=P.target;w.removeEventListener("dispose",E),M(w)}function C(P){let w=n.get(P);if(w.__webglInit===void 0)return;let B=P.source,L=d.get(B);if(L){let V=L[w.__cacheKey];V.usedTimes--,V.usedTimes===0&&S(P),Object.keys(L).length===0&&d.delete(B)}n.remove(P)}function S(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let B=P.source,L=d.get(B);delete L[w.__cacheKey],o.memory.textures--}function M(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(w.__webglFramebuffer[L]))for(let V=0;V<w.__webglFramebuffer[L].length;V++)i.deleteFramebuffer(w.__webglFramebuffer[L][V]);else i.deleteFramebuffer(w.__webglFramebuffer[L]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[L])}else{if(Array.isArray(w.__webglFramebuffer))for(let L=0;L<w.__webglFramebuffer.length;L++)i.deleteFramebuffer(w.__webglFramebuffer[L]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let L=0;L<w.__webglColorRenderbuffer.length;L++)w.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[L]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let B=P.textures;for(let L=0,V=B.length;L<V;L++){let F=n.get(B[L]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(B[L])}n.remove(P)}let R=0;function I(){R=0}function A(){let P=R;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function D(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function N(P,w){let B=n.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){let L=P.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,P,w);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function O(P,w){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){q(B,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function it(P,w){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){q(B,P,w);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function H(P,w){let B=n.get(P);if(P.version>0&&B.__version!==P.version){Z(B,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}let ct={[Tn]:i.REPEAT,[_r]:i.CLAMP_TO_EDGE,[Ci]:i.MIRRORED_REPEAT},ft={[Ln]:i.NEAREST,[np]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[mc]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},K={[op]:i.NEVER,[fp]:i.ALWAYS,[ap]:i.LESS,[Rh]:i.LEQUAL,[lp]:i.EQUAL,[hp]:i.GEQUAL,[cp]:i.GREATER,[up]:i.NOTEQUAL};function j(P,w){if(w.type===xi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===qe||w.magFilter===mc||w.magFilter===xa||w.magFilter===dn||w.minFilter===qe||w.minFilter===mc||w.minFilter===xa||w.minFilter===dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ct[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ct[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ct[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ft[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ft[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,K[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ln||w.minFilter!==xa&&w.minFilter!==dn||w.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function J(P,w){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",_));let L=w.source,V=d.get(L);V===void 0&&(V={},d.set(L,V));let F=D(w);if(F!==P.__cacheKey){V[F]===void 0&&(V[F]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),V[F].usedTimes++;let W=V[P.__cacheKey];W!==void 0&&(V[P.__cacheKey].usedTimes--,W.usedTimes===0&&S(w)),P.__cacheKey=F,P.__webglTexture=V[F].texture}return B}function ut(P,w,B){return Math.floor(Math.floor(P/B)/w)}function et(P,w,B,L){let F=P.updateRanges;if(F.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,B,L,w.data);else{F.sort(($,Y)=>$.start-Y.start);let W=0;for(let $=1;$<F.length;$++){let Y=F[W],mt=F[$],xt=Y.start+Y.count,wt=ut(mt.start,w.width,4),Gt=ut(Y.start,w.width,4);mt.start<=xt+1&&wt===Gt&&ut(mt.start+mt.count-1,w.width,4)===wt?Y.count=Math.max(Y.count,mt.start+mt.count-Y.start):(++W,F[W]=mt)}F.length=W+1;let nt=i.getParameter(i.UNPACK_ROW_LENGTH),rt=i.getParameter(i.UNPACK_SKIP_PIXELS),G=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let $=0,Y=F.length;$<Y;$++){let mt=F[$],xt=Math.floor(mt.start/4),wt=Math.ceil(mt.count/4),Gt=xt%w.width,tt=Math.floor(xt/w.width),St=wt,Et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(i.TEXTURE_2D,0,Gt,tt,St,Et,B,L,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,nt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,G)}}function q(P,w,B){let L=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(L=i.TEXTURE_3D);let V=J(P,w),F=w.source;e.bindTexture(L,P.__webglTexture,i.TEXTURE0+B);let W=n.get(F);if(F.version!==W.__version||V===!0){e.activeTexture(i.TEXTURE0+B);let nt=he.getPrimaries(he.workingColorSpace),rt=w.colorSpace===vi?null:he.getPrimaries(w.colorSpace),G=w.colorSpace===vi||nt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let $=v(w.image,!1,r.maxTextureSize);$=Zt(w,$);let Y=s.convert(w.format,w.colorSpace),mt=s.convert(w.type),xt=T(w.internalFormat,Y,mt,w.colorSpace,w.isVideoTexture);j(L,w);let wt,Gt=w.mipmaps,tt=w.isVideoTexture!==!0,St=W.__version===void 0||V===!0,Et=F.dataReady,Bt=y(w,$);if(w.isDepthTexture)xt=m(w.format===ro,w.type),St&&(tt?e.texStorage2D(i.TEXTURE_2D,1,xt,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,xt,$.width,$.height,0,Y,mt,null));else if(w.isDataTexture)if(Gt.length>0){tt&&St&&e.texStorage2D(i.TEXTURE_2D,Bt,xt,Gt[0].width,Gt[0].height);for(let bt=0,vt=Gt.length;bt<vt;bt++)wt=Gt[bt],tt?Et&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,wt.width,wt.height,Y,mt,wt.data):e.texImage2D(i.TEXTURE_2D,bt,xt,wt.width,wt.height,0,Y,mt,wt.data);w.generateMipmaps=!1}else tt?(St&&e.texStorage2D(i.TEXTURE_2D,Bt,xt,$.width,$.height),Et&&et(w,$,Y,mt)):e.texImage2D(i.TEXTURE_2D,0,xt,$.width,$.height,0,Y,mt,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){tt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,xt,Gt[0].width,Gt[0].height,$.depth);for(let bt=0,vt=Gt.length;bt<vt;bt++)if(wt=Gt[bt],w.format!==An)if(Y!==null)if(tt){if(Et)if(w.layerUpdates.size>0){let Vt=Nh(wt.width,wt.height,w.format,w.type);for(let Kt of w.layerUpdates){let Ae=wt.data.subarray(Kt*Vt/wt.data.BYTES_PER_ELEMENT,(Kt+1)*Vt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Kt,wt.width,wt.height,1,Y,Ae)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,wt.width,wt.height,$.depth,Y,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,xt,wt.width,wt.height,$.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,wt.width,wt.height,$.depth,Y,mt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,xt,wt.width,wt.height,$.depth,0,Y,mt,wt.data)}else{tt&&St&&e.texStorage2D(i.TEXTURE_2D,Bt,xt,Gt[0].width,Gt[0].height);for(let bt=0,vt=Gt.length;bt<vt;bt++)wt=Gt[bt],w.format!==An?Y!==null?tt?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,wt.width,wt.height,Y,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,xt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?Et&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,wt.width,wt.height,Y,mt,wt.data):e.texImage2D(i.TEXTURE_2D,bt,xt,wt.width,wt.height,0,Y,mt,wt.data)}else if(w.isDataArrayTexture)if(tt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,xt,$.width,$.height,$.depth),Et)if(w.layerUpdates.size>0){let bt=Nh($.width,$.height,w.format,w.type);for(let vt of w.layerUpdates){let Vt=$.data.subarray(vt*bt/$.data.BYTES_PER_ELEMENT,(vt+1)*bt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,$.width,$.height,1,Y,mt,Vt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,Y,mt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,$.width,$.height,$.depth,0,Y,mt,$.data);else if(w.isData3DTexture)tt?(St&&e.texStorage3D(i.TEXTURE_3D,Bt,xt,$.width,$.height,$.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,Y,mt,$.data)):e.texImage3D(i.TEXTURE_3D,0,xt,$.width,$.height,$.depth,0,Y,mt,$.data);else if(w.isFramebufferTexture){if(St)if(tt)e.texStorage2D(i.TEXTURE_2D,Bt,xt,$.width,$.height);else{let bt=$.width,vt=$.height;for(let Vt=0;Vt<Bt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,xt,bt,vt,0,Y,mt,null),bt>>=1,vt>>=1}}else if(Gt.length>0){if(tt&&St){let bt=k(Gt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,xt,bt.width,bt.height)}for(let bt=0,vt=Gt.length;bt<vt;bt++)wt=Gt[bt],tt?Et&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Y,mt,wt):e.texImage2D(i.TEXTURE_2D,bt,xt,Y,mt,wt);w.generateMipmaps=!1}else if(tt){if(St){let bt=k($);e.texStorage2D(i.TEXTURE_2D,Bt,xt,bt.width,bt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,mt,$)}else e.texImage2D(i.TEXTURE_2D,0,xt,Y,mt,$);g(w)&&f(L),W.__version=F.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Z(P,w,B){if(w.image.length!==6)return;let L=J(P,w),V=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);let F=n.get(V);if(V.version!==F.__version||L===!0){e.activeTexture(i.TEXTURE0+B);let W=he.getPrimaries(he.workingColorSpace),nt=w.colorSpace===vi?null:he.getPrimaries(w.colorSpace),rt=w.colorSpace===vi||W===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let G=w.isCompressedTexture||w.image[0].isCompressedTexture,$=w.image[0]&&w.image[0].isDataTexture,Y=[];for(let vt=0;vt<6;vt++)!G&&!$?Y[vt]=v(w.image[vt],!0,r.maxCubemapSize):Y[vt]=$?w.image[vt].image:w.image[vt],Y[vt]=Zt(w,Y[vt]);let mt=Y[0],xt=s.convert(w.format,w.colorSpace),wt=s.convert(w.type),Gt=T(w.internalFormat,xt,wt,w.colorSpace),tt=w.isVideoTexture!==!0,St=F.__version===void 0||L===!0,Et=V.dataReady,Bt=y(w,mt);j(i.TEXTURE_CUBE_MAP,w);let bt;if(G){tt&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Gt,mt.width,mt.height);for(let vt=0;vt<6;vt++){bt=Y[vt].mipmaps;for(let Vt=0;Vt<bt.length;Vt++){let Kt=bt[Vt];w.format!==An?xt!==null?tt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,0,0,Kt.width,Kt.height,xt,Kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,Gt,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,0,0,Kt.width,Kt.height,xt,wt,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,Gt,Kt.width,Kt.height,0,xt,wt,Kt.data)}}}else{if(bt=w.mipmaps,tt&&St){bt.length>0&&Bt++;let vt=k(Y[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if($){tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Y[vt].width,Y[vt].height,xt,wt,Y[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Gt,Y[vt].width,Y[vt].height,0,xt,wt,Y[vt].data);for(let Vt=0;Vt<bt.length;Vt++){let Ae=bt[Vt].image[vt].image;tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,0,0,Ae.width,Ae.height,xt,wt,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,Gt,Ae.width,Ae.height,0,xt,wt,Ae.data)}}else{tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,xt,wt,Y[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Gt,xt,wt,Y[vt]);for(let Vt=0;Vt<bt.length;Vt++){let Kt=bt[Vt];tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,0,0,xt,wt,Kt.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,Gt,xt,wt,Kt.image[vt])}}}g(w)&&f(i.TEXTURE_CUBE_MAP),F.__version=V.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function lt(P,w,B,L,V,F){let W=s.convert(B.format,B.colorSpace),nt=s.convert(B.type),rt=T(B.internalFormat,W,nt,B.colorSpace),G=n.get(w),$=n.get(B);if($.__renderTarget=w,!G.__hasExternalTextures){let Y=Math.max(1,w.width>>F),mt=Math.max(1,w.height>>F);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,F,rt,Y,mt,w.depth,0,W,nt,null):e.texImage2D(V,F,rt,Y,mt,0,W,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),It(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,V,$.__webglTexture,0,Lt(w)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,V,$.__webglTexture,F),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(P,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let L=w.depthTexture,V=L&&L.isDepthTexture?L.type:null,F=m(w.stencilBuffer,V),W=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=Lt(w);It(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,F,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,F,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,F,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,P)}else{let L=w.textures;for(let V=0;V<L.length;V++){let F=L[V],W=s.convert(F.format,F.colorSpace),nt=s.convert(F.type),rt=T(F.internalFormat,W,nt,F.colorSpace),G=Lt(w);B&&It(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,G,rt,w.width,w.height):It(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=n.get(w.depthTexture);L.__renderTarget=w,(!L.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);let V=L.__webglTexture,F=Lt(w);if(w.depthTexture.format===Vs)It(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(w.depthTexture.format===ro)It(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function gt(P){let w=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let L=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),L){let V=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,L.removeEventListener("dispose",V)};L.addEventListener("dispose",V),w.__depthDisposeCallback=V}w.__boundDepthTexture=L}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let L=P.texture.mipmaps;L&&L.length>0?ot(w.__webglFramebuffer[0],P):ot(w.__webglFramebuffer,P)}else if(B){w.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[L]),w.__webglDepthbuffer[L]===void 0)w.__webglDepthbuffer[L]=i.createRenderbuffer(),Q(w.__webglDepthbuffer[L],P,!1);else{let V=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,F)}}else{let L=P.texture.mipmaps;if(L&&L.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Q(w.__webglDepthbuffer,P,!1);else{let V=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,F)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(P,w,B){let L=n.get(P);w!==void 0&&lt(L.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&gt(P)}function z(P){let w=P.texture,B=n.get(P),L=n.get(w);P.addEventListener("dispose",E);let V=P.textures,F=P.isWebGLCubeRenderTarget===!0,W=V.length>1;if(W||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=w.version,o.memory.textures++),F){B.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[nt]=[];for(let rt=0;rt<w.mipmaps.length;rt++)B.__webglFramebuffer[nt][rt]=i.createFramebuffer()}else B.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let nt=0;nt<w.mipmaps.length;nt++)B.__webglFramebuffer[nt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(W)for(let nt=0,rt=V.length;nt<rt;nt++){let G=n.get(V[nt]);G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&It(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let nt=0;nt<V.length;nt++){let rt=V[nt];B.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[nt]);let G=s.convert(rt.format,rt.colorSpace),$=s.convert(rt.type),Y=T(rt.internalFormat,G,$,rt.colorSpace,P.isXRRenderTarget===!0),mt=Lt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,Y,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,B.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),j(i.TEXTURE_CUBE_MAP,w);for(let nt=0;nt<6;nt++)if(w.mipmaps&&w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)lt(B.__webglFramebuffer[nt][rt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,rt);else lt(B.__webglFramebuffer[nt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);g(w)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(W){for(let nt=0,rt=V.length;nt<rt;nt++){let G=V[nt],$=n.get(G),Y=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Y=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,$.__webglTexture),j(Y,G),lt(B.__webglFramebuffer,P,G,i.COLOR_ATTACHMENT0+nt,Y,0),g(G)&&f(Y)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,L.__webglTexture),j(nt,w),w.mipmaps&&w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)lt(B.__webglFramebuffer[rt],P,w,i.COLOR_ATTACHMENT0,nt,rt);else lt(B.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,nt,0);g(w)&&f(nt),e.unbindTexture()}P.depthBuffer&&gt(P)}function Pt(P){let w=P.textures;for(let B=0,L=w.length;B<L;B++){let V=w[B];if(g(V)){let F=b(P),W=n.get(V).__webglTexture;e.bindTexture(F,W),f(F),e.unbindTexture()}}}let At=[],Rt=[];function Tt(P){if(P.samples>0){if(It(P)===!1){let w=P.textures,B=P.width,L=P.height,V=i.COLOR_BUFFER_BIT,F=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=n.get(P),nt=w.length>1;if(nt)for(let G=0;G<w.length;G++)e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer);let rt=P.texture.mipmaps;rt&&rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let G=0;G<w.length;G++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,W.__webglColorRenderbuffer[G]);let $=n.get(w[G]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,B,L,0,0,B,L,V,i.NEAREST),l===!0&&(At.length=0,Rt.length=0,At.push(i.COLOR_ATTACHMENT0+G),P.depthBuffer&&P.resolveDepthBuffer===!1&&(At.push(F),Rt.push(F),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let G=0;G<w.length;G++){e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,W.__webglColorRenderbuffer[G]);let $=n.get(w[G]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Lt(P){return Math.min(r.maxSamples,P.samples)}function It(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Zt(P,w){let B=P.colorSpace,L=P.format,V=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Zr&&B!==vi&&(he.getTransfer(B)===ye?(L!==An||V!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function k(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=it,this.setTextureCube=H,this.rebindTextures=ht,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=It}function Av(i,t){function e(n,r=vi){let s,o=he.getTransfer(r);if(n===gi)return i.UNSIGNED_BYTE;if(n===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===no)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Eh)return i.RGB;if(n===An)return i.RGBA;if(n===Vs)return i.DEPTH_COMPONENT;if(n===ro)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===_c)return i.RED_INTEGER;if(n===Ch)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===va||n===ya||n===_a||n===ba)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===wc||n===Tc||n===Ac)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Sc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ac)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===Cc||n===Rc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ec||n===Cc)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Rc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ic||n===Pc||n===Dc||n===Lc||n===Uc||n===Fc||n===Nc||n===Bc||n===Oc||n===zc||n===kc||n===Vc||n===Gc||n===Hc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ic)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Wc)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Zc||n===Jc||n===$c)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ge({vertexShader:Ev,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends nr{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,x=null,v=typeof XRWebGLBinding<"u",g=new Jh,f={},b=e.getContextAttributes(),T=null,m=null,y=[],_=[],E=new Nt,C=null,S=new hn;S.viewport=new ve;let M=new hn;M.viewport=new ve;let R=[S,M],I=new sc,A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=y[q];return Z===void 0&&(Z=new qs,y[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=y[q];return Z===void 0&&(Z=new qs,y[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=y[q];return Z===void 0&&(Z=new qs,y[q]=Z),Z.getHandSpace()};function N(q){let Z=_.indexOf(q.inputSource);if(Z===-1)return;let lt=y[Z];lt!==void 0&&(lt.update(q.inputSource,q.frame,c||o),lt.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",it);for(let q=0;q<y.length;q++){let Z=_[q];Z!==null&&(_[q]=null,y[q].disconnect(Z))}A=null,D=null,g.reset();for(let q in f)delete f[q];t.setRenderTarget(T),p=null,d=null,h=null,r=null,m=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(T=t.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",O),r.addEventListener("inputsourceschange",it),b.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,Q=null,ot=null;b.depth&&(ot=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=b.stencil?ro:Vs,Q=b.stencil?io:Li);let gt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(gt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new Kn(d.textureWidth,d.textureHeight,{format:An,type:gi,depthTexture:new $r(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let lt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,lt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new Kn(p.framebufferWidth,p.framebufferHeight,{format:An,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),et.setContext(r),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(q){for(let Z=0;Z<q.removed.length;Z++){let lt=q.removed[Z],Q=_.indexOf(lt);Q>=0&&(_[Q]=null,y[Q].disconnect(lt))}for(let Z=0;Z<q.added.length;Z++){let lt=q.added[Z],Q=_.indexOf(lt);if(Q===-1){for(let gt=0;gt<y.length;gt++)if(gt>=_.length){_.push(lt),Q=gt;break}else if(_[gt]===null){_[gt]=lt,Q=gt;break}if(Q===-1)break}let ot=y[Q];ot&&ot.connect(lt)}}let H=new X,ct=new X;function ft(q,Z,lt){H.setFromMatrixPosition(Z.matrixWorld),ct.setFromMatrixPosition(lt.matrixWorld);let Q=H.distanceTo(ct),ot=Z.projectionMatrix.elements,gt=lt.projectionMatrix.elements,ht=ot[14]/(ot[10]-1),z=ot[14]/(ot[10]+1),Pt=(ot[9]+1)/ot[5],At=(ot[9]-1)/ot[5],Rt=(ot[8]-1)/ot[0],Tt=(gt[8]+1)/gt[0],Lt=ht*Rt,It=ht*Tt,_t=Q/(-Rt+Tt),Zt=_t*-Rt;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Zt),q.translateZ(_t),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ot[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let k=ht+_t,P=z+_t,w=Lt-Zt,B=It+(Q-Zt),L=Pt*z/P*k,V=At*z/P*k;q.projectionMatrix.makePerspective(w,B,L,V,k,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let Z=q.near,lt=q.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),I.near=M.near=S.near=Z,I.far=M.far=S.far=lt,(A!==I.near||D!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),A=I.near,D=I.far),I.layers.mask=q.layers.mask|6,S.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;let Q=q.parent,ot=I.cameras;K(I,Q);for(let gt=0;gt<ot.length;gt++)K(ot[gt],Q);ot.length===2?ft(I,S,M):I.projectionMatrix.copy(S.projectionMatrix),j(q,I,Q)};function j(q,Z,lt){lt===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(lt.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Il*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(q){return f[q]};let J=null;function ut(q,Z){if(u=Z.getViewerPose(c||o),x=Z,u!==null){let lt=u.views;p!==null&&(t.setRenderTargetFramebuffer(m,p.framebuffer),t.setRenderTarget(m));let Q=!1;lt.length!==I.cameras.length&&(I.cameras.length=0,Q=!0);for(let z=0;z<lt.length;z++){let Pt=lt[z],At=null;if(p!==null)At=p.getViewport(Pt);else{let Tt=h.getViewSubImage(d,Pt);At=Tt.viewport,z===0&&(t.setRenderTargetTextures(m,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(m))}let Rt=R[z];Rt===void 0&&(Rt=new hn,Rt.layers.enable(z),Rt.viewport=new ve,R[z]=Rt),Rt.matrix.fromArray(Pt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Pt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(At.x,At.y,At.width,At.height),z===0&&(I.matrix.copy(Rt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Q===!0&&I.cameras.push(Rt)}let ot=r.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let z=h.getDepthInformation(lt[0]);z&&z.isValid&&z.texture&&g.init(z,r.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let z=0;z<lt.length;z++){let Pt=lt[z].camera;if(Pt){let At=f[Pt];At||(At=new aa,f[Pt]=At);let Rt=h.getCameraImage(Pt);At.sourceTexture=Rt}}}}for(let lt=0;lt<y.length;lt++){let Q=_[lt],ot=y[lt];Q!==null&&ot!==void 0&&ot.update(Q,Z,c||o)}J&&J(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),x=null}let et=new Gp;et.setAnimationLoop(ut),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}},ss=new yn,Rv=new ae;function Iv(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Dh(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,b,T,m){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),h(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f)):f.isMeshStandardMaterial?(s(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,m)):f.isMeshMatcapMaterial?(s(g,f),x(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),v(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,b,T):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===fn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===fn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let b=t.get(f),T=b.envMap,m=b.envMapRotation;T&&(g.envMap.value=T,ss.copy(m),ss.x*=-1,ss.y*=-1,ss.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),g.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(ss)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,b,T){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*b,g.scale.value=T*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,b){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===fn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let b=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Pv(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){let m=T.program;n.uniformBlockBinding(b,m)}function c(b,T){let m=r[b.id];m===void 0&&(x(b),m=u(b),r[b.id]=m,b.addEventListener("dispose",g));let y=T.program;n.updateUBOMapping(b,y);let _=t.render.frame;s[b.id]!==_&&(d(b),s[b.id]=_)}function u(b){let T=h();b.__bindingPointIndex=T;let m=i.createBuffer(),y=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,y,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,m),m}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let T=r[b.id],m=b.uniforms,y=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let _=0,E=m.length;_<E;_++){let C=Array.isArray(m[_])?m[_]:[m[_]];for(let S=0,M=C.length;S<M;S++){let R=C[S];if(p(R,_,S,y)===!0){let I=R.__offset,A=Array.isArray(R.value)?R.value:[R.value],D=0;for(let N=0;N<A.length;N++){let O=A[N],it=v(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,I+D,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,D),D+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,T,m,y){let _=b.value,E=T+"_"+m;if(y[E]===void 0)return typeof _=="number"||typeof _=="boolean"?y[E]=_:y[E]=_.clone(),!0;{let C=y[E];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return y[E]=_,!0}else if(C.equals(_)===!1)return C.copy(_),!0}return!1}function x(b){let T=b.uniforms,m=0,y=16;for(let E=0,C=T.length;E<C;E++){let S=Array.isArray(T[E])?T[E]:[T[E]];for(let M=0,R=S.length;M<R;M++){let I=S[M],A=Array.isArray(I.value)?I.value:[I.value];for(let D=0,N=A.length;D<N;D++){let O=A[D],it=v(O),H=m%y,ct=H%it.boundary,ft=H+ct;m+=ct,ft!==0&&y-ft<it.storage&&(m+=y-ft),I.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=m,m+=it.storage}}}let _=m%y;return _>0&&(m+=y-_),b.__size=m,b.__cache={},this}function v(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function g(b){let T=b.target;T.removeEventListener("dispose",g);let m=o.indexOf(T.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function f(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var Sa=class{constructor(t={}){let{canvas:e=dp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),v=new Int32Array(4),g=null,f=null,b=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,y=!1;this._outputColorSpace=Se;let _=0,E=0,C=null,S=-1,M=null,R=new ve,I=new ve,A=null,D=new kt(0),N=0,O=e.width,it=e.height,H=1,ct=null,ft=null,K=new ve(0,0,O,it),j=new ve(0,0,O,it),J=!1,ut=new $s,et=!1,q=!1,Z=new ae,lt=new X,Q=new ve,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function ht(){return C===null?H:1}let z=n;function Pt(U,st){return e.getContext(U,st)}try{let U={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),z===null){let st="webgl2";if(z=Pt(st,U),z===null)throw Pt(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let At,Rt,Tt,Lt,It,_t,Zt,k,P,w,B,L,V,F,W,nt,rt,G,$,Y,mt,xt,wt,Gt;function tt(){At=new Jx(z),At.init(),xt=new Av(z,At),Rt=new Gx(z,At,t,xt),Tt=new wv(z,At),Rt.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),Lt=new jx(z),It=new hv,_t=new Tv(z,At,Tt,It,Rt,xt,Lt),Zt=new Wx(m),k=new Zx(m),P=new r1(z),wt=new kx(z,P),w=new $x(z,P,Lt,wt),B=new t2(z,w,P,Lt),$=new Qx(z,Rt,_t),nt=new Hx(It),L=new uv(m,Zt,k,At,Rt,wt,nt),V=new Iv(m,It),F=new dv,W=new yv(At),G=new zx(m,Zt,k,Tt,B,p,l),rt=new Mv(m,B,Rt),Gt=new Pv(z,Lt,Rt,Tt),Y=new Vx(z,At,Lt),mt=new Kx(z,At,Lt),Lt.programs=L.programs,m.capabilities=Rt,m.extensions=At,m.properties=It,m.renderLists=F,m.shadowMap=rt,m.state=Tt,m.info=Lt}tt();let St=new $h(m,z);this.xr=St,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let U=At.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=At.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(U){U!==void 0&&(H=U,this.setSize(O,it,!1))},this.getSize=function(U){return U.set(O,it)},this.setSize=function(U,st,dt=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=U,it=st,e.width=Math.floor(U*H),e.height=Math.floor(st*H),dt===!0&&(e.style.width=U+"px",e.style.height=st+"px"),this.setViewport(0,0,U,st)},this.getDrawingBufferSize=function(U){return U.set(O*H,it*H).floor()},this.setDrawingBufferSize=function(U,st,dt){O=U,it=st,H=dt,e.width=Math.floor(U*dt),e.height=Math.floor(st*dt),this.setViewport(0,0,U,st)},this.getCurrentViewport=function(U){return U.copy(R)},this.getViewport=function(U){return U.copy(K)},this.setViewport=function(U,st,dt,pt){U.isVector4?K.set(U.x,U.y,U.z,U.w):K.set(U,st,dt,pt),Tt.viewport(R.copy(K).multiplyScalar(H).round())},this.getScissor=function(U){return U.copy(j)},this.setScissor=function(U,st,dt,pt){U.isVector4?j.set(U.x,U.y,U.z,U.w):j.set(U,st,dt,pt),Tt.scissor(I.copy(j).multiplyScalar(H).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(U){Tt.setScissorTest(J=U)},this.setOpaqueSort=function(U){ct=U},this.setTransparentSort=function(U){ft=U},this.getClearColor=function(U){return U.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(U=!0,st=!0,dt=!0){let pt=0;if(U){let at=!1;if(C!==null){let Ct=C.texture.format;at=Ct===Mc||Ct===bc||Ct===_c}if(at){let Ct=C.texture.type,Ft=Ct===gi||Ct===Li||Ct===eo||Ct===io||Ct===xc||Ct===vc,zt=G.getClearColor(),Ot=G.getClearAlpha(),Yt=zt.r,Jt=zt.g,Wt=zt.b;Ft?(x[0]=Yt,x[1]=Jt,x[2]=Wt,x[3]=Ot,z.clearBufferuiv(z.COLOR,0,x)):(v[0]=Yt,v[1]=Jt,v[2]=Wt,v[3]=Ot,z.clearBufferiv(z.COLOR,0,v))}else pt|=z.COLOR_BUFFER_BIT}st&&(pt|=z.DEPTH_BUFFER_BIT),dt&&(pt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),G.dispose(),F.dispose(),W.dispose(),It.dispose(),Zt.dispose(),k.dispose(),B.dispose(),wt.dispose(),Gt.dispose(),L.dispose(),St.dispose(),St.removeEventListener("sessionstart",Ti),St.removeEventListener("sessionend",Ff),Br.stop()};function Et(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let U=Lt.autoReset,st=rt.enabled,dt=rt.autoUpdate,pt=rt.needsUpdate,at=rt.type;tt(),Lt.autoReset=U,rt.enabled=st,rt.autoUpdate=dt,rt.needsUpdate=pt,rt.type=at}function bt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function vt(U){let st=U.target;st.removeEventListener("dispose",vt),Vt(st)}function Vt(U){Kt(U),It.remove(U)}function Kt(U){let st=It.get(U).programs;st!==void 0&&(st.forEach(function(dt){L.releaseProgram(dt)}),U.isShaderMaterial&&L.releaseShaderCache(U))}this.renderBufferDirect=function(U,st,dt,pt,at,Ct){st===null&&(st=ot);let Ft=at.isMesh&&at.matrixWorld.determinant()<0,zt=tm(U,st,dt,pt,at);Tt.setMaterial(pt,Ft);let Ot=dt.index,Yt=1;if(pt.wireframe===!0){if(Ot=w.getWireframeAttribute(dt),Ot===void 0)return;Yt=2}let Jt=dt.drawRange,Wt=dt.attributes.position,oe=Jt.start*Yt,be=(Jt.start+Jt.count)*Yt;Ct!==null&&(oe=Math.max(oe,Ct.start*Yt),be=Math.min(be,(Ct.start+Ct.count)*Yt)),Ot!==null?(oe=Math.max(oe,0),be=Math.min(be,Ot.count)):Wt!=null&&(oe=Math.max(oe,0),be=Math.min(be,Wt.count));let ke=be-oe;if(ke<0||ke===1/0)return;wt.setup(at,pt,zt,dt,Ot);let De,we=Y;if(Ot!==null&&(De=P.get(Ot),we=mt,we.setIndex(De)),at.isMesh)pt.wireframe===!0?(Tt.setLineWidth(pt.wireframeLinewidth*ht()),we.setMode(z.LINES)):we.setMode(z.TRIANGLES);else if(at.isLine){let qt=pt.linewidth;qt===void 0&&(qt=1),Tt.setLineWidth(qt*ht()),at.isLineSegments?we.setMode(z.LINES):at.isLineLoop?we.setMode(z.LINE_LOOP):we.setMode(z.LINE_STRIP)}else at.isPoints?we.setMode(z.POINTS):at.isSprite&&we.setMode(z.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))we.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let qt=at._multiDrawStarts,Be=at._multiDrawCounts,fe=at._multiDrawCount,Bn=Ot?P.get(Ot).bytesPerElement:1,vs=It.get(pt).currentProgram.getUniforms();for(let On=0;On<fe;On++)vs.setValue(z,"_gl_DrawID",On),we.render(qt[On]/Bn,Be[On])}else if(at.isInstancedMesh)we.renderInstances(oe,ke,at.count);else if(dt.isInstancedBufferGeometry){let qt=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Be=Math.min(dt.instanceCount,qt);we.renderInstances(oe,ke,Be)}else we.render(oe,ke)};function Ae(U,st,dt){U.transparent===!0&&U.side===de&&U.forceSinglePass===!1?(U.side=fn,U.needsUpdate=!0,Xa(U,st,dt),U.side=mi,U.needsUpdate=!0,Xa(U,st,dt),U.side=de):Xa(U,st,dt)}this.compile=function(U,st,dt=null){dt===null&&(dt=U),f=W.get(dt),f.init(st),T.push(f),dt.traverseVisible(function(at){at.isLight&&at.layers.test(st.layers)&&(f.pushLight(at),at.castShadow&&f.pushShadow(at))}),U!==dt&&U.traverseVisible(function(at){at.isLight&&at.layers.test(st.layers)&&(f.pushLight(at),at.castShadow&&f.pushShadow(at))}),f.setupLights();let pt=new Set;return U.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Ct=at.material;if(Ct)if(Array.isArray(Ct))for(let Ft=0;Ft<Ct.length;Ft++){let zt=Ct[Ft];Ae(zt,dt,at),pt.add(zt)}else Ae(Ct,dt,at),pt.add(Ct)}),f=T.pop(),pt},this.compileAsync=function(U,st,dt=null){let pt=this.compile(U,st,dt);return new Promise(at=>{function Ct(){if(pt.forEach(function(Ft){It.get(Ft).currentProgram.isReady()&&pt.delete(Ft)}),pt.size===0){at(U);return}setTimeout(Ct,10)}At.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let pe=null;function Yi(U){pe&&pe(U)}function Ti(){Br.stop()}function Ff(){Br.start()}let Br=new Gp;Br.setAnimationLoop(Yi),typeof self<"u"&&Br.setContext(self),this.setAnimationLoop=function(U){pe=U,St.setAnimationLoop(U),U===null?Br.stop():Br.start()},St.addEventListener("sessionstart",Ti),St.addEventListener("sessionend",Ff),this.render=function(U,st){if(st!==void 0&&st.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(st),st=St.getCamera()),U.isScene===!0&&U.onBeforeRender(m,U,st,C),f=W.get(U,T.length),f.init(st),T.push(f),Z.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),ut.setFromProjectionMatrix(Z,pi,st.reversedDepth),q=this.localClippingEnabled,et=nt.init(this.clippingPlanes,q),g=F.get(U,b.length),g.init(),b.push(g),St.enabled===!0&&St.isPresenting===!0){let Ct=m.xr.getDepthSensingMesh();Ct!==null&&Eu(Ct,st,-1/0,m.sortObjects)}Eu(U,st,0,m.sortObjects),g.finish(),m.sortObjects===!0&&g.sort(ct,ft),gt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,gt&&G.addToRenderList(g,U),this.info.render.frame++,et===!0&&nt.beginShadows();let dt=f.state.shadowsArray;rt.render(dt,U,st),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let pt=g.opaque,at=g.transmissive;if(f.setupLights(),st.isArrayCamera){let Ct=st.cameras;if(at.length>0)for(let Ft=0,zt=Ct.length;Ft<zt;Ft++){let Ot=Ct[Ft];Bf(pt,at,U,Ot)}gt&&G.render(U);for(let Ft=0,zt=Ct.length;Ft<zt;Ft++){let Ot=Ct[Ft];Nf(g,U,Ot,Ot.viewport)}}else at.length>0&&Bf(pt,at,U,st),gt&&G.render(U),Nf(g,U,st);C!==null&&E===0&&(_t.updateMultisampleRenderTarget(C),_t.updateRenderTargetMipmap(C)),U.isScene===!0&&U.onAfterRender(m,U,st),wt.resetDefaultState(),S=-1,M=null,T.pop(),T.length>0?(f=T[T.length-1],et===!0&&nt.setGlobalState(m.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Eu(U,st,dt,pt){if(U.visible===!1)return;if(U.layers.test(st.layers)){if(U.isGroup)dt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(st);else if(U.isLight)f.pushLight(U),U.castShadow&&f.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||ut.intersectsSprite(U)){pt&&Q.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Z);let Ft=B.update(U),zt=U.material;zt.visible&&g.push(U,Ft,zt,dt,Q.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||ut.intersectsObject(U))){let Ft=B.update(U),zt=U.material;if(pt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Q.copy(U.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Q.copy(Ft.boundingSphere.center)),Q.applyMatrix4(U.matrixWorld).applyMatrix4(Z)),Array.isArray(zt)){let Ot=Ft.groups;for(let Yt=0,Jt=Ot.length;Yt<Jt;Yt++){let Wt=Ot[Yt],oe=zt[Wt.materialIndex];oe&&oe.visible&&g.push(U,Ft,oe,dt,Q.z,Wt)}}else zt.visible&&g.push(U,Ft,zt,dt,Q.z,null)}}let Ct=U.children;for(let Ft=0,zt=Ct.length;Ft<zt;Ft++)Eu(Ct[Ft],st,dt,pt)}function Nf(U,st,dt,pt){let at=U.opaque,Ct=U.transmissive,Ft=U.transparent;f.setupLightsView(dt),et===!0&&nt.setGlobalState(m.clippingPlanes,dt),pt&&Tt.viewport(R.copy(pt)),at.length>0&&Wa(at,st,dt),Ct.length>0&&Wa(Ct,st,dt),Ft.length>0&&Wa(Ft,st,dt),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Bf(U,st,dt,pt){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[pt.id]===void 0&&(f.state.transmissionRenderTarget[pt.id]=new Kn(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?no:gi,minFilter:dn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let Ct=f.state.transmissionRenderTarget[pt.id],Ft=pt.viewport||R;Ct.setSize(Ft.z*m.transmissionResolutionScale,Ft.w*m.transmissionResolutionScale);let zt=m.getRenderTarget(),Ot=m.getActiveCubeFace(),Yt=m.getActiveMipmapLevel();m.setRenderTarget(Ct),m.getClearColor(D),N=m.getClearAlpha(),N<1&&m.setClearColor(16777215,.5),m.clear(),gt&&G.render(dt);let Jt=m.toneMapping;m.toneMapping=rr;let Wt=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),f.setupLightsView(pt),et===!0&&nt.setGlobalState(m.clippingPlanes,pt),Wa(U,dt,pt),_t.updateMultisampleRenderTarget(Ct),_t.updateRenderTargetMipmap(Ct),At.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let be=0,ke=st.length;be<ke;be++){let De=st[be],we=De.object,qt=De.geometry,Be=De.material,fe=De.group;if(Be.side===de&&we.layers.test(pt.layers)){let Bn=Be.side;Be.side=fn,Be.needsUpdate=!0,Of(we,dt,pt,qt,Be,fe),Be.side=Bn,Be.needsUpdate=!0,oe=!0}}oe===!0&&(_t.updateMultisampleRenderTarget(Ct),_t.updateRenderTargetMipmap(Ct))}m.setRenderTarget(zt,Ot,Yt),m.setClearColor(D,N),Wt!==void 0&&(pt.viewport=Wt),m.toneMapping=Jt}function Wa(U,st,dt){let pt=st.isScene===!0?st.overrideMaterial:null;for(let at=0,Ct=U.length;at<Ct;at++){let Ft=U[at],zt=Ft.object,Ot=Ft.geometry,Yt=Ft.group,Jt=Ft.material;Jt.allowOverride===!0&&pt!==null&&(Jt=pt),zt.layers.test(dt.layers)&&Of(zt,st,dt,Ot,Jt,Yt)}}function Of(U,st,dt,pt,at,Ct){U.onBeforeRender(m,st,dt,pt,at,Ct),U.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),at.onBeforeRender(m,st,dt,pt,U,Ct),at.transparent===!0&&at.side===de&&at.forceSinglePass===!1?(at.side=fn,at.needsUpdate=!0,m.renderBufferDirect(dt,st,pt,at,U,Ct),at.side=mi,at.needsUpdate=!0,m.renderBufferDirect(dt,st,pt,at,U,Ct),at.side=de):m.renderBufferDirect(dt,st,pt,at,U,Ct),U.onAfterRender(m,st,dt,pt,at,Ct)}function Xa(U,st,dt){st.isScene!==!0&&(st=ot);let pt=It.get(U),at=f.state.lights,Ct=f.state.shadowsArray,Ft=at.state.version,zt=L.getParameters(U,at.state,Ct,st,dt),Ot=L.getProgramCacheKey(zt),Yt=pt.programs;pt.environment=U.isMeshStandardMaterial?st.environment:null,pt.fog=st.fog,pt.envMap=(U.isMeshStandardMaterial?k:Zt).get(U.envMap||pt.environment),pt.envMapRotation=pt.environment!==null&&U.envMap===null?st.environmentRotation:U.envMapRotation,Yt===void 0&&(U.addEventListener("dispose",vt),Yt=new Map,pt.programs=Yt);let Jt=Yt.get(Ot);if(Jt!==void 0){if(pt.currentProgram===Jt&&pt.lightsStateVersion===Ft)return kf(U,zt),Jt}else zt.uniforms=L.getUniforms(U),U.onBeforeCompile(zt,m),Jt=L.acquireProgram(zt,Ot),Yt.set(Ot,Jt),pt.uniforms=zt.uniforms;let Wt=pt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Wt.clippingPlanes=nt.uniform),kf(U,zt),pt.needsLights=nm(U),pt.lightsStateVersion=Ft,pt.needsLights&&(Wt.ambientLightColor.value=at.state.ambient,Wt.lightProbe.value=at.state.probe,Wt.directionalLights.value=at.state.directional,Wt.directionalLightShadows.value=at.state.directionalShadow,Wt.spotLights.value=at.state.spot,Wt.spotLightShadows.value=at.state.spotShadow,Wt.rectAreaLights.value=at.state.rectArea,Wt.ltc_1.value=at.state.rectAreaLTC1,Wt.ltc_2.value=at.state.rectAreaLTC2,Wt.pointLights.value=at.state.point,Wt.pointLightShadows.value=at.state.pointShadow,Wt.hemisphereLights.value=at.state.hemi,Wt.directionalShadowMap.value=at.state.directionalShadowMap,Wt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Wt.spotShadowMap.value=at.state.spotShadowMap,Wt.spotLightMatrix.value=at.state.spotLightMatrix,Wt.spotLightMap.value=at.state.spotLightMap,Wt.pointShadowMap.value=at.state.pointShadowMap,Wt.pointShadowMatrix.value=at.state.pointShadowMatrix),pt.currentProgram=Jt,pt.uniformsList=null,Jt}function zf(U){if(U.uniformsList===null){let st=U.currentProgram.getUniforms();U.uniformsList=ao.seqWithValue(st.seq,U.uniforms)}return U.uniformsList}function kf(U,st){let dt=It.get(U);dt.outputColorSpace=st.outputColorSpace,dt.batching=st.batching,dt.batchingColor=st.batchingColor,dt.instancing=st.instancing,dt.instancingColor=st.instancingColor,dt.instancingMorph=st.instancingMorph,dt.skinning=st.skinning,dt.morphTargets=st.morphTargets,dt.morphNormals=st.morphNormals,dt.morphColors=st.morphColors,dt.morphTargetsCount=st.morphTargetsCount,dt.numClippingPlanes=st.numClippingPlanes,dt.numIntersection=st.numClipIntersection,dt.vertexAlphas=st.vertexAlphas,dt.vertexTangents=st.vertexTangents,dt.toneMapping=st.toneMapping}function tm(U,st,dt,pt,at){st.isScene!==!0&&(st=ot),_t.resetTextureUnits();let Ct=st.fog,Ft=pt.isMeshStandardMaterial?st.environment:null,zt=C===null?m.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Zr,Ot=(pt.isMeshStandardMaterial?k:Zt).get(pt.envMap||Ft),Yt=pt.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,Jt=!!dt.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),Wt=!!dt.morphAttributes.position,oe=!!dt.morphAttributes.normal,be=!!dt.morphAttributes.color,ke=rr;pt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ke=m.toneMapping);let De=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,we=De!==void 0?De.length:0,qt=It.get(pt),Be=f.state.lights;if(et===!0&&(q===!0||U!==M)){let Sn=U===M&&pt.id===S;nt.setState(pt,U,Sn)}let fe=!1;pt.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Be.state.version||qt.outputColorSpace!==zt||at.isBatchedMesh&&qt.batching===!1||!at.isBatchedMesh&&qt.batching===!0||at.isBatchedMesh&&qt.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&qt.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&qt.instancing===!1||!at.isInstancedMesh&&qt.instancing===!0||at.isSkinnedMesh&&qt.skinning===!1||!at.isSkinnedMesh&&qt.skinning===!0||at.isInstancedMesh&&qt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&qt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&qt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&qt.instancingMorph===!1&&at.morphTexture!==null||qt.envMap!==Ot||pt.fog===!0&&qt.fog!==Ct||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==nt.numPlanes||qt.numIntersection!==nt.numIntersection)||qt.vertexAlphas!==Yt||qt.vertexTangents!==Jt||qt.morphTargets!==Wt||qt.morphNormals!==oe||qt.morphColors!==be||qt.toneMapping!==ke||qt.morphTargetsCount!==we)&&(fe=!0):(fe=!0,qt.__version=pt.version);let Bn=qt.currentProgram;fe===!0&&(Bn=Xa(pt,st,at));let vs=!1,On=!1,Lo=!1,Oe=Bn.getUniforms(),Zn=qt.uniforms;if(Tt.useProgram(Bn.program)&&(vs=!0,On=!0,Lo=!0),pt.id!==S&&(S=pt.id,On=!0),vs||M!==U){Tt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Oe.setValue(z,"projectionMatrix",U.projectionMatrix),Oe.setValue(z,"viewMatrix",U.matrixWorldInverse);let Pn=Oe.map.cameraPosition;Pn!==void 0&&Pn.setValue(z,lt.setFromMatrixPosition(U.matrixWorld)),Rt.logarithmicDepthBuffer&&Oe.setValue(z,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&Oe.setValue(z,"isOrthographic",U.isOrthographicCamera===!0),M!==U&&(M=U,On=!0,Lo=!0)}if(at.isSkinnedMesh){Oe.setOptional(z,at,"bindMatrix"),Oe.setOptional(z,at,"bindMatrixInverse");let Sn=at.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Oe.setValue(z,"boneTexture",Sn.boneTexture,_t))}at.isBatchedMesh&&(Oe.setOptional(z,at,"batchingTexture"),Oe.setValue(z,"batchingTexture",at._matricesTexture,_t),Oe.setOptional(z,at,"batchingIdTexture"),Oe.setValue(z,"batchingIdTexture",at._indirectTexture,_t),Oe.setOptional(z,at,"batchingColorTexture"),at._colorsTexture!==null&&Oe.setValue(z,"batchingColorTexture",at._colorsTexture,_t));let Jn=dt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&$.update(at,dt,Bn),(On||qt.receiveShadow!==at.receiveShadow)&&(qt.receiveShadow=at.receiveShadow,Oe.setValue(z,"receiveShadow",at.receiveShadow)),pt.isMeshGouraudMaterial&&pt.envMap!==null&&(Zn.envMap.value=Ot,Zn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),pt.isMeshStandardMaterial&&pt.envMap===null&&st.environment!==null&&(Zn.envMapIntensity.value=st.environmentIntensity),On&&(Oe.setValue(z,"toneMappingExposure",m.toneMappingExposure),qt.needsLights&&em(Zn,Lo),Ct&&pt.fog===!0&&V.refreshFogUniforms(Zn,Ct),V.refreshMaterialUniforms(Zn,pt,H,it,f.state.transmissionRenderTarget[U.id]),ao.upload(z,zf(qt),Zn,_t)),pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(ao.upload(z,zf(qt),Zn,_t),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&Oe.setValue(z,"center",at.center),Oe.setValue(z,"modelViewMatrix",at.modelViewMatrix),Oe.setValue(z,"normalMatrix",at.normalMatrix),Oe.setValue(z,"modelMatrix",at.matrixWorld),pt.isShaderMaterial||pt.isRawShaderMaterial){let Sn=pt.uniformsGroups;for(let Pn=0,Cu=Sn.length;Pn<Cu;Pn++){let Or=Sn[Pn];Gt.update(Or,Bn),Gt.bind(Or,Bn)}}return Bn}function em(U,st){U.ambientLightColor.needsUpdate=st,U.lightProbe.needsUpdate=st,U.directionalLights.needsUpdate=st,U.directionalLightShadows.needsUpdate=st,U.pointLights.needsUpdate=st,U.pointLightShadows.needsUpdate=st,U.spotLights.needsUpdate=st,U.spotLightShadows.needsUpdate=st,U.rectAreaLights.needsUpdate=st,U.hemisphereLights.needsUpdate=st}function nm(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(U,st,dt){let pt=It.get(U);pt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,pt.__autoAllocateDepthBuffer===!1&&(pt.__useRenderToTexture=!1),It.get(U.texture).__webglTexture=st,It.get(U.depthTexture).__webglTexture=pt.__autoAllocateDepthBuffer?void 0:dt,pt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,st){let dt=It.get(U);dt.__webglFramebuffer=st,dt.__useDefaultFramebuffer=st===void 0};let im=z.createFramebuffer();this.setRenderTarget=function(U,st=0,dt=0){C=U,_=st,E=dt;let pt=!0,at=null,Ct=!1,Ft=!1;if(U){let Ot=It.get(U);if(Ot.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(z.FRAMEBUFFER,null),pt=!1;else if(Ot.__webglFramebuffer===void 0)_t.setupRenderTarget(U);else if(Ot.__hasExternalTextures)_t.rebindTextures(U,It.get(U.texture).__webglTexture,It.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Wt=U.depthTexture;if(Ot.__boundDepthTexture!==Wt){if(Wt!==null&&It.has(Wt)&&(U.width!==Wt.image.width||U.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(U)}}let Yt=U.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ft=!0);let Jt=It.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Jt[st])?at=Jt[st][dt]:at=Jt[st],Ct=!0):U.samples>0&&_t.useMultisampledRTT(U)===!1?at=It.get(U).__webglMultisampledFramebuffer:Array.isArray(Jt)?at=Jt[dt]:at=Jt,R.copy(U.viewport),I.copy(U.scissor),A=U.scissorTest}else R.copy(K).multiplyScalar(H).floor(),I.copy(j).multiplyScalar(H).floor(),A=J;if(dt!==0&&(at=im),Tt.bindFramebuffer(z.FRAMEBUFFER,at)&&pt&&Tt.drawBuffers(U,at),Tt.viewport(R),Tt.scissor(I),Tt.setScissorTest(A),Ct){let Ot=It.get(U.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ot.__webglTexture,dt)}else if(Ft){let Ot=st;for(let Yt=0;Yt<U.textures.length;Yt++){let Jt=It.get(U.textures[Yt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Yt,Jt.__webglTexture,dt,Ot)}}else if(U!==null&&dt!==0){let Ot=It.get(U.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ot.__webglTexture,dt)}S=-1},this.readRenderTargetPixels=function(U,st,dt,pt,at,Ct,Ft,zt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=It.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ot=Ot[Ft]),Ot){Tt.bindFramebuffer(z.FRAMEBUFFER,Ot);try{let Yt=U.textures[zt],Jt=Yt.format,Wt=Yt.type;if(!Rt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=U.width-pt&&dt>=0&&dt<=U.height-at&&(U.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+zt),z.readPixels(st,dt,pt,at,xt.convert(Jt),xt.convert(Wt),Ct))}finally{let Yt=C!==null?It.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(z.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(U,st,dt,pt,at,Ct,Ft,zt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=It.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ot=Ot[Ft]),Ot)if(st>=0&&st<=U.width-pt&&dt>=0&&dt<=U.height-at){Tt.bindFramebuffer(z.FRAMEBUFFER,Ot);let Yt=U.textures[zt],Jt=Yt.format,Wt=Yt.type;if(!Rt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,oe),z.bufferData(z.PIXEL_PACK_BUFFER,Ct.byteLength,z.STREAM_READ),U.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+zt),z.readPixels(st,dt,pt,at,xt.convert(Jt),xt.convert(Wt),0);let be=C!==null?It.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(z.FRAMEBUFFER,be);let ke=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await pp(z,ke,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,oe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ct),z.deleteBuffer(oe),z.deleteSync(ke),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,st=null,dt=0){let pt=Math.pow(2,-dt),at=Math.floor(U.image.width*pt),Ct=Math.floor(U.image.height*pt),Ft=st!==null?st.x:0,zt=st!==null?st.y:0;_t.setTexture2D(U,0),z.copyTexSubImage2D(z.TEXTURE_2D,dt,0,0,Ft,zt,at,Ct),Tt.unbindTexture()};let rm=z.createFramebuffer(),sm=z.createFramebuffer();this.copyTextureToTexture=function(U,st,dt=null,pt=null,at=0,Ct=null){Ct===null&&(at!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=at,at=0):Ct=0);let Ft,zt,Ot,Yt,Jt,Wt,oe,be,ke,De=U.isCompressedTexture?U.mipmaps[Ct]:U.image;if(dt!==null)Ft=dt.max.x-dt.min.x,zt=dt.max.y-dt.min.y,Ot=dt.isBox3?dt.max.z-dt.min.z:1,Yt=dt.min.x,Jt=dt.min.y,Wt=dt.isBox3?dt.min.z:0;else{let Jn=Math.pow(2,-at);Ft=Math.floor(De.width*Jn),zt=Math.floor(De.height*Jn),U.isDataArrayTexture?Ot=De.depth:U.isData3DTexture?Ot=Math.floor(De.depth*Jn):Ot=1,Yt=0,Jt=0,Wt=0}pt!==null?(oe=pt.x,be=pt.y,ke=pt.z):(oe=0,be=0,ke=0);let we=xt.convert(st.format),qt=xt.convert(st.type),Be;st.isData3DTexture?(_t.setTexture3D(st,0),Be=z.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(_t.setTexture2DArray(st,0),Be=z.TEXTURE_2D_ARRAY):(_t.setTexture2D(st,0),Be=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,st.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,st.unpackAlignment);let fe=z.getParameter(z.UNPACK_ROW_LENGTH),Bn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),vs=z.getParameter(z.UNPACK_SKIP_PIXELS),On=z.getParameter(z.UNPACK_SKIP_ROWS),Lo=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,De.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Yt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Wt);let Oe=U.isDataArrayTexture||U.isData3DTexture,Zn=st.isDataArrayTexture||st.isData3DTexture;if(U.isDepthTexture){let Jn=It.get(U),Sn=It.get(st),Pn=It.get(Jn.__renderTarget),Cu=It.get(Sn.__renderTarget);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Cu.__webglFramebuffer);for(let Or=0;Or<Ot;Or++)Oe&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(U).__webglTexture,at,Wt+Or),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(st).__webglTexture,Ct,ke+Or)),z.blitFramebuffer(Yt,Jt,Ft,zt,oe,be,Ft,zt,z.DEPTH_BUFFER_BIT,z.NEAREST);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(at!==0||U.isRenderTargetTexture||It.has(U)){let Jn=It.get(U),Sn=It.get(st);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,rm),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,sm);for(let Pn=0;Pn<Ot;Pn++)Oe?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Jn.__webglTexture,at,Wt+Pn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Jn.__webglTexture,at),Zn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Sn.__webglTexture,Ct,ke+Pn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Sn.__webglTexture,Ct),at!==0?z.blitFramebuffer(Yt,Jt,Ft,zt,oe,be,Ft,zt,z.COLOR_BUFFER_BIT,z.NEAREST):Zn?z.copyTexSubImage3D(Be,Ct,oe,be,ke+Pn,Yt,Jt,Ft,zt):z.copyTexSubImage2D(Be,Ct,oe,be,Yt,Jt,Ft,zt);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Zn?U.isDataTexture||U.isData3DTexture?z.texSubImage3D(Be,Ct,oe,be,ke,Ft,zt,Ot,we,qt,De.data):st.isCompressedArrayTexture?z.compressedTexSubImage3D(Be,Ct,oe,be,ke,Ft,zt,Ot,we,De.data):z.texSubImage3D(Be,Ct,oe,be,ke,Ft,zt,Ot,we,qt,De):U.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ct,oe,be,Ft,zt,we,qt,De.data):U.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ct,oe,be,De.width,De.height,we,De.data):z.texSubImage2D(z.TEXTURE_2D,Ct,oe,be,Ft,zt,we,qt,De);z.pixelStorei(z.UNPACK_ROW_LENGTH,fe),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Bn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,vs),z.pixelStorei(z.UNPACK_SKIP_ROWS,On),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Lo),Ct===0&&st.generateMipmaps&&z.generateMipmap(Be),Tt.unbindTexture()},this.initRenderTarget=function(U){It.get(U).__webglFramebuffer===void 0&&_t.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?_t.setTextureCube(U,0):U.isData3DTexture?_t.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?_t.setTexture2DArray(U,0):_t.setTexture2D(U,0),Tt.unbindTexture()},this.resetState=function(){_=0,E=0,C=null,Tt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var co;function Dv(){if(co)return co;let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=794,n=()=>(e=e*16807%2147483647)/2147483647;t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,h=t.createRadialGradient(l,c,0,l,c,5*u);h.addColorStop(0,"#ff0000"),h.addColorStop(.18,"#ff0000"),h.addColorStop(.206,"#481100"),h.addColorStop(.238,"#460000"),h.addColorStop(1,"#000"),t.fillStyle=h,t.fillRect(l-u*5,c-u*5,u*10,u*10),t.strokeStyle="#00c400",t.lineWidth=2,t.beginPath(),t.arc(l,c,u*1.15,1.13,2.97),t.stroke();for(let d=0;d<8;d++){t.strokeStyle="#00a300",t.lineWidth=n()*2+.8,t.beginPath();let p=n()*6.28,x=u+n()*8;t.moveTo(l+x*Math.cos(p),c+x*Math.sin(p)),t.lineTo(l+(x+5)*Math.cos(p),c+(x+3)*Math.sin(p)),t.stroke()}}if(r%2)for(let a=0;a<8;a++){t.strokeStyle="#005e00",t.lineWidth=n()*3+.65,t.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;t.moveTo(l,c),t.lineTo(l+u*.3,c-7),t.lineTo(l+u,c-u*.23-1),t.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;t.beginPath(),t.moveTo(o,a),t.strokeStyle="#0000a7",t.lineWidth=n()+1;for(let h=1;h<6;h++)c+=(n()-.5)*.25,t.lineTo(o+h*u*Math.cos(c),a+h*u*Math.sin(c));t.stroke()}for(let l=0;l<5;l++)t.beginPath(),t.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),t.stroke()}return co=new an(i),co.wrapS=co.wrapT=Tn,co}var jh=new WeakMap;function Lv(i,t,e){if(jh.has(i))return jh.get(i);let n=[i],r=Dv();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+t+"-"+e,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
    ${t?"outgoingLight+=vec3(.72,.8,.82)*scar.b*max(0.,stage-1.)*reach;":""}
    ${e?"if(stage>1.5 && pHit.x<-.045 && pHit.z>.48)outgoingLight=vec3(.026,.004,.002);":""}
    #include <opaque_fragment>
   `)},n.push(o)}return jh.set(i,n),n}var uo;function Uv(i){if(uo)return uo.clone();let t=i(),e=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let h=new jt;h.setAttribute("position",new Xt([...o,...a,...l,...c],3)),h.setIndex([0,1,2,0,2,3]),h.computeVertexNormals(),t.put(h,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let h=0;h<3;h++)r(s[h],u[h],u[h+1],s[h+1],h===1?o===4?7947047:4672590:e);o<4&&t.bar(e,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&t.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return t.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),uo=t.finish(new ue({vertexColors:!0,side:de,metalness:.51,roughness:.41})),uo.castShadow=!0,uo.name="Torn armor",uo.clone()}function Yp(i,t,e,n,r,s){let o=[];for(let d of i.children)!d.isMesh||d.material.map||o.push({node:d,slots:Lv(d.material,d.material===r,d.material===s)});let a=Uv(n),[l,c,u]=t===1?[-.304,.776,1.927]:t===2?[-.31,.736,1.942]:t===3?[e===0?-.565:-.375,.83,e===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let h=0;return function(p,x,v){let g=p<=26?3:p<=53?2:p<=80?1:0;if(g!==h){for(let f=0;f<o.length;f++)o[f].node.material=o[f].slots[g];a.visible=g>=2,h=g}if(a.visible){let f=.037*Math.sin(x*18)+.059*Math.min(1,v/37)*Math.sin(x*33);a.rotation.set(-.16+f,.24+f,g===3?.92+f:.26+f)}}}var wa=new X;function ei(i,t,e,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;wa.copy(t),wa[n]=0,wa.normalize();let c=.5*o/(o+a),u=1-wa.angleTo(i)/l;return Math.sign(wa[e])===1?u*c:a/(o+a)+c+c*(1-u)}var ho=class i extends rn{constructor(t=1,e=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new X,c=new X,u=new X(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,x=h.length/6,v=new X,g=.5/o;for(let f=0,b=0;f<h.length;f+=3,b+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[f+0]=u.x*Math.sign(l.x)+c.x*s,h[f+1]=u.y*Math.sign(l.y)+c.y*s,h[f+2]=u.z*Math.sign(l.z)+c.z*s,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/x)){case 0:v.set(1,0,0),p[b+0]=ei(v,c,"z","y",s,n),p[b+1]=1-ei(v,c,"y","z",s,e);break;case 1:v.set(-1,0,0),p[b+0]=1-ei(v,c,"z","y",s,n),p[b+1]=1-ei(v,c,"y","z",s,e);break;case 2:v.set(0,1,0),p[b+0]=1-ei(v,c,"x","z",s,t),p[b+1]=ei(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),p[b+0]=1-ei(v,c,"x","z",s,t),p[b+1]=1-ei(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),p[b+0]=1-ei(v,c,"x","y",s,t),p[b+1]=1-ei(v,c,"y","x",s,e);break;case 5:v.set(0,0,-1),p[b+0]=ei(v,c,"x","y",s,t),p[b+1]=1-ei(v,c,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var sr=X,yi=8947068,ni=1250583,fo=3290426,tf=13155755,Ta=14062910,Zp=16767614,Jp=.866,iu=-.756,$p=[1.66,1.74,1.58,1.66],Qh=new Map,Aa,ef,Kp,jp,Qp;function Fv(i,t,e){if(!Qh.has(e)){let n=i(),r=$p[e];for(let o of[-1,1]){let a=o*Jp;n.box(fo,a,r-.137,iu,.224,.068,.489),n.box(yi,a,r-.177,iu,.209,.024,.472);for(let l of[-1,1]){let c=iu+l*.16;n.bar(fo,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(ni,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(yi,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(ni,a,r-.093,c,.211,.045,.055),n.bar(tf,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(t);s.castShadow=!0,Qh.set(e,s)}return Qh.get(e).clone()}function Nv(i,t){if(Aa)return;let e=i(),n=(h,d,p,x,v=12,g=d)=>e.bar(h,d,[0,0,p],[0,0,x],v,g);e.put(new ho(.193,.184,.623,1,.023),fo,0,0,-.046),e.box(ni,0,.088,-.059,.118,.043,.532),e.box(yi,0,.111,-.084,.07,.009,.452),e.box(ni,0,.112,.098,.111,.083,.138),e.box(12721162,0,.122,.169,.073,.021,.012),e.box(ni,0,.011,.268,.139,.12,.045),e.box(yi,0,.015,.292,.11,.087,.012),e.box(ni,0,.013,.301,.073,.049,.008),e.box(Ta,0,.009,.306,.05,.013,.005),e.box(yi,.1,0,-.026,.019,.104,.238),e.box(ni,.112,.003,-.029,.01,.081,.19),e.box(Ta,.117,-.024,-.026,.006,.013,.139),e.box(fo,-.125,.013,.005,.071,.138,.308);for(let h=0;h<6;h++){let d=h*.051-.123;e.bar(Ta,.018,[-.137,.093,d],[-.068,.093,d],6),e.box(ni,-.117,.099,d,.023,.028,.027)}for(let h of[-1,1]){for(let d of[.187,-.252])e.bar(tf,.014,[h*.099,.025,d],[h*.108,.025,d],6);e.box(yi,h*.098,.063,-.052,.01,.013,.52),e.box(ni,h*.084,-.064,-.099,.037,.051,.448)}n(yi,.083,-.348,-.407),n(ni,.078,-.408,-.869);for(let h=0;h<8;h++)n(h===0?yi:fo,.087,-.429-.054*h,-.46-.054*h,10);n(yi,.087,-.866,-.93,10,.056),n(fo,.044,-.928,-1.361),n(tf,.049,-1.021,-1.059),n(ni,.066,-1.34,-1.539),n(yi,.07,-1.337,-1.374),n(Ta,.071,-1.38,-1.397),n(yi,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let h=0;h<4;h++)e.box(ni,0,0,-1.418-h*.033,.137,.045,.018);Aa=e.finish(t),Aa.castShadow=!0,Aa.name="Riot pod";let r=i();r.bar(Ta,.024,[0,-.059,0],[0,.051,0],8),r.bar(Zp,.026,[0,-.063,0],[0,-.055,0],8),r.bar(Zp,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),ef=r.finish(new ue({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let h=0;h<10;h++){let d=2.4*h,p=.135+.21*(h%3)/2;s.bar(h%2?16740886:16757813,.085,[0,0,-.08],[p*Math.cos(d),p*Math.sin(d),-.31-.13*(h%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),Kp=s.finish(new Ee({vertexColors:!0,transparent:!0,blending:Un,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[h,d]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(h,d);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new an(o);c.colorSpace=Se,jp=new sa(new Js({map:c,blending:Un,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),Qp=u.finish(new Ee({vertexColors:!0,transparent:!0,blending:Un,depthWrite:!1,toneMapped:!1,side:de}))}function t0(i,t,e,n,r){Nv(n,r),t.add(Fv(n,r,e));let s=[-1,1].map(E=>{let C=new Te,S=Aa.clone(),M=Kp.clone(),R=jp.clone();return C.position.set(E*Jp,$p[e],iu),C.rotation.order="YXZ",S.scale.x=E,C.add(S),t.add(C),S.add(M,R),M.position.z=-1.566,R.position.z=-1.82,M.visible=R.visible=!1,{d:E,pivot:C,gun:S,spark:M,glow:R,age:5,gain:1}}),o=Array.from({length:14},()=>({life:0,p:new sr,v:new sr,spin:0})),a=new on(ef.geometry,ef.material,o.length);a.name="Spent brass",a.frustumCulled=!1,a.instanceMatrix.setUsage(Ce);let l=Qp.clone(),c=new _e,u=new sr(0,1,0);l.visible=a.visible=!1,i.add(a,l);let h=0,d=0,p=1,x=0,v=new He,g=new sr,f=new sr,b=new sr,T=new sr,m=new sr,y=new sr;function _(E,C){let S=E.round||0,M=S>h&&!E.out&&!E.reboot;if(S<h||E.reboot||E.out){p=1;for(let I of o)I.life=0;for(let I of s)I.age=1}h=S,p+=C,v.copy(i.quaternion).invert(),M&&(p=0,b.set(E.dx,1.91+E.dy,-E.beam).add(i.position),f.copy(b).sub(i.position).applyQuaternion(v).sub(t.position).applyQuaternion(c.quaternion.copy(t.quaternion).invert()));for(let I of s){let{pivot:A,gun:D,d:N,glow:O,spark:it}=I;if(I.age+=C,M){let ct=m.copy(f).sub(A.position),ft=Math.max(3,-ct.z);A.rotation.y=Dt(-Math.atan2(ct.x,ft),-.2,.2),A.rotation.x=Dt(Math.atan2(ct.y,ft),-.107,.158)}else if(p>.19){let ct=Math.exp(-C*10);A.rotation.y*=ct,A.rotation.x*=ct}if(M&&N===(S%2?1:-1)){I.age=0,I.gain=.73+Math.random()*.59,it.rotation.z=Math.random()*6.28;let ct=o[d++%o.length];ct.life=1,ct.spin=14+Math.random()*26,ct.p.set(.15*N,.023,-.032).applyQuaternion(A.quaternion).add(A.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(i.quaternion).add(i.position),ct.v.set(N*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),ct.v.x+=E.vx,ct.v.z-=E.v*Math.cos(E.yaw),ct.v.y+=E.vy,T.set(0,0,-1.49).applyQuaternion(A.quaternion).add(A.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(i.quaternion).add(i.position),g.copy(b).sub(T),x=g.length(),g.normalize()}D.position.z=.081*Math.exp(-I.age*26);let H=Math.max(0,1-I.age*16)*I.gain;it.visible=O.visible=H>0,H>0&&(it.scale.setScalar(H),O.scale.setScalar(1.32*H))}let R=Dt(p/.078,0,1);if(l.visible=R<1&&x>.3,l.visible){let I=Math.min(x,.5+R*x),A=Math.max(0,I-Math.min(4.15,x*.32));l.position.copy(T).addScaledVector(g,(I+A)*.5).sub(i.position).applyQuaternion(v),l.scale.set(1,I-A,1),l.quaternion.setFromUnitVectors(u,y.copy(g).applyQuaternion(v))}a.count=0;for(let I of o)if(I.life>0){let A=M&&I===o[(d-1)%o.length]?0:C;if(I.life-=A,I.p.addScaledVector(I.v,A),I.v.multiplyScalar(Math.exp(-.44*A)),I.v.y-=9.81*A,I.p.y<=yt(I.p.x,-I.p.z)){I.life=0;continue}c.position.copy(I.p).sub(i.position).applyQuaternion(v),c.rotation.set(I.life*I.spin,I.life*17,I.life*9),c.scale.setScalar(Math.min(1,Math.max(0,5*I.life))),c.updateMatrix(),a.setMatrixAt(a.count++,c.matrix)}a.visible=a.count>0,a.visible&&(a.instanceMatrix.needsUpdate=!0)}return{update:_,dispose(){a.dispose()}}}var{PI:ru,sin:Ea,cos:xo,sqrt:n0,abs:Bv,min:i0,max:su}=Math,po=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function vo(i,t){let e=0;for(;e<po.length-2&&po[e+1][0]<i;)e++;let n=po[e],r=po[e+1],s=po[e-1]||n,o=po[e+2]||r,a=r[0]-n[0],l=su(0,i0(1,(i-n[0])/a)),c=(r[t]-s[t])/(r[0]-s[0]),u=(o[t]-n[t])/(o[0]-n[0]);return n[t]+(r[t]-n[t])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function e0(i,t,e){let n=[],r=[],s=[];for(let a=0;a<=t;a++)for(let l=0;l<=i;l++){n.push(...e(l/i,a/t)),s.push(l/i,a/t);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new jt;return o.setAttribute("position",new Xt(n,3)),o.setAttribute("uv",new Xt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Fn(i,t,e,n=0){let r=vo(t,2),s=vo(t,3),o=e>0?s*(1-.112*e)*n0(su(0,1-e**5)):s*(1+.13*e**3);return[i*(o+n),r+e*(e>0?vo(t,1)-r:.746),t]}function Ca(i,t,e=0){let n=xo(t*ru/2),r=vo(i,2);return[Math.sign(t)*vo(i,3)*(1-.112*n)*n0(su(0,1-n**5)),r+(vo(i,1)-r)*n+e,i]}function Xn(i,t){return Array.from({length:i+1},(e,n)=>t(n/i))}function Je(i,t,e,n,r=6){let s=new Hn(n.map(o=>new X(...o)));i.put(new wr(s,r,e,6,!1),t,0,0,0)}function or(i,t,e,n,r,s,o,a,l=0){i.put(new Ye(1,18,10).scale(s,o,a),t,e,n,r,l)}function mo(i,t,e,n,r,s,o,a,l=0){let c=new xe(s,a,6,32).scale(1,o/s,1);i.put(c,t,e,n,r,l)}var ln=12630706,ar=14868958,En=921619,go=2303272,_i=4802631,Ov=[13555164,1053466,10790828,14248740,1255760],zv=[47103,16721184,16763648,16759884,16773071],kv=["526","71","13","27","88"];function r0(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new Te,c=t(),u=t(),h=t(),d=t(),p=t(),x=t(),v=Ov[i],g=zv[i],f=i===1||i===4,b=i===1||i===3?1.37:1.327,T=(M,R,I,A,D)=>M.put(e0(I,A,D),R,0,0,0);T(c,v,32,54,(M,R)=>Ca(-1.84+3.37*R,2*M-1));function m(M,R,I){T(p,1582127,R,I,M);for(let A of[D=>M(D,0),D=>M(D,1),D=>M(0,D),D=>M(1,D)]){let D=Xn(12,A);Je(h,En,.016,D,12),Je(u,i===1?_i:ln,.007,D.map(([N,O,it])=>[N*1.01,O+.011,it*1.007]),12)}}for(let M of[-1,1]){let R=M>0;m((I,A)=>{let D=2*I-1,N=2*A-1,O=R?1.164+.191*N*(1-.23*D**6)-.077*D*D:-.578+.171*N*(1-.14*D**8)+.108*D*D;return Ca(O,D*(R?.367:.418)*(1-.068*N**6),.014)},24,10)}for(let M=-16;M<=16;M++){let R=M/16;Je(h,En,.009,Xn(4,I=>Ca(1.391-.063*R*R+.095*I,R*.37,.009)),4)}Je(u,ln,.009,Xn(14,M=>Ca(-1.836+1.03*M,0,.007)),18),h.box(En,0,.606,-.071,1.08,.347,2.95),h.box(go,0,.993,.012,1.02,.477,2.87),u.box(_i,0,.419,-.12,.91,.053,2.86),T(c,v,20,6,(M,R)=>{let I=2*M-1;return[I*(.253+.112*R),.908-.068*R+.036*(1-I*I),-1.843+.048*I*I-.026*R]}),h.box(En,0,.869,-1.691,.73,.154,.281),u.bar(ln,.057,[0,.993,-1.828],[0,.996,-1.86],24),h.bar(En,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(ar,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),T(c,v,18,5,(M,R)=>{let I=Ca(1.53,2*M-1);return[I[0],I[1]*(1-R)+R*1.083,1.527]});let y=document.createElement("canvas");y.width=1024,y.height=512;let _=y.getContext("2d");_.fillStyle=f?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(kv[i],0,13,972);let E=new an(y);E.colorSpace=Se,E.anisotropy=8;let C=new ue({map:E,side:de,alphaTest:.47,roughness:.41,metalness:.31});for(let M of[-1,1]){if(T(c,v,40,10,(D,N)=>{let O=-1.84+3.37*D,it=i0(1,su(0,(Bv(O)-.61)/.48)),H=Fn(M,O,-N*(1-.74*it));return H[0]-=M*it*N*.116,H}),h.box(go,M*.548,.773,-.126,.065,.504,2.456),Je(h,go,.022,Xn(10,D=>Fn(M,-.587+1.15*D,-.97,.003)),11),Je(u,ln,.009,Xn(10,D=>Fn(M,-.587+1.15*D,-.915,.003)),11),i===2||i===3||i===4)for(let D=0;D<4;D++){let N=.054*D;Je(h,En,.021,Xn(5,O=>Fn(M,.409+N+(.338-N)*O,-.083-1.66*N,.024)),7),Je(u,_i,.008,Xn(5,O=>Fn(M,.409+N+(.338-N)*O,-.055-1.66*N,.025)),7)}m((D,N)=>{let O=.045*(2*N-1)**6,it=-.675+.882*D+(.319*N+O)*(1-D)-O*D;return Fn(M,it,.064+.768*N-.025*(2*D-1)**8*(2*N-1),.013)},16,9),m((D,N)=>{let O=.067*(2*N-1)**6,it=.276+.698*D+(.048*N+O)*(1-D)-(.212*N*N+O)*D;return Fn(M,it,.069+.734*N-.07*D*D*N,.013)},16,9);let R=(D,N,O,it,H,ct,ft)=>T(d,D,24,2,(K,j)=>Fn(M,N+O*K,it+(H-it)*K+ct*(j-.5)*(.2+.8*K),ft));R(f?12501951:En,-.61,1.42,-.895,-.122,.29,.006),R(g,-.62,1.465,-.94,-.31,.067,.009),R(f?_i:go,-.448,1.221,-.944,-.458,.086,.006);let I=new $t(e0(14,7,(D,N)=>Fn(M,-.21-M*(D-.5)*.63,-.525+N*.453,.012)),C);I.receiveShadow=!0,l.add(I);for(let D of[-.66,.236])Je(h,1512730,.006,Xn(9,N=>Fn(M,D,-.964*N,.012)),9);Je(u,f?_i:ln,.009,Xn(22,D=>Fn(M,-1.35+2.537*D,0,.005)),22),u.bar(ar,.018,Fn(M,.067,-.102,.034),Fn(M,.19,-.102,.04)),u.bar(ln,.014,Fn(M,-.51,.122),[.945*M,1.464,-.527]),or(u,v,.971*M,1.48,-.527,.078,.061,.043),or(p,7506578,.971*M,1.48,-.494,.066,.051,.012),u.bar(ln,.043,[M*.73,.512,-.757],[M*.73,.512,.757],12);for(let D of[-1,1]){let N=(O,it)=>{let H=(O-.5)*2.52,ct=.455+.523*it-.083*(2*O-1)**4;return[M*ct,.665+(.646-.082*it**4-.055*(1-it)**4)*xo(H),D*(b+.628*Ea(H))]};T(c,v,26,10,N),Je(u,f?_i:ln,.012,Xn(26,O=>N(O,1)),26),T(d,En,21,5,(O,it)=>{let H=N(O,it);return H[1]-=.021,H}),Je(u,_i,.014,Xn(18,O=>N(O,.993)).map(([O,it,H])=>[O,it-.017,H]),18),Je(h,En,.023,Xn(26,O=>N(O,.02)),26);for(let O of[0,1])Je(u,_i,.014,Xn(10,it=>N(O,it)),10);u.bar(_i,.032,[M*.5,.785,D*b],[M*.62,D<0?1.073:1.178,D*(b+.119)])}let A=.737*M;or(h,En,A,1.015,-1.718,.14,.133,.158),or(c,v,A,1.045,-1.802,.193,.193,.193),or(u,ar,A,1.05,-1.916,.181,.181,.094,.18),or(p,1382174,A,1.057,-1.955,.153,.153,.071,.18),mo(u,ln,A,1.051,-1.98,.165,.165,.013,.18),mo(x,16775393,A,1.064,-2.001,.122,.122,.012,.18),x.bar(16775919,.009,[A-.096,1.07,-2.028],[A+.096,1.07,-2.028]),or(h,En,A,1.017,1.722,.129,.126,.154,-.45),or(c,v,A,1.037,1.806,.141,.182,.149,-.45),or(h,3671045,A,1.059,1.948,.103,.166,.046,-.45),mo(x,16717576,A,1.077,1.987,.072,.117,.012,-.45),mo(x,16740676,A,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let M=-2;M<=2;M++)h.bar(En,.045,[M*.152,.727,-1.942],[M*.152,.762,-2.001],14),u.bar(ln,.012,[M*.152,.586,-1.837],[M*.152,.586,-1.886],6);Je(u,ln,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let M of[-1,1])Je(u,ln,.034,[[M*.413,.472,-1.314],[M*.448,.497,-1.759],[M*.474,.813,-2.01],[M*.46,1.005,-2.01]],13);h.box(go,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let M=-5;M<=5;M++)u.box(ln,M*.047,.632,1.751,.012,.305,.042);let S=(M,R,I,A,D,N=24)=>M.bar(R,I,[0,.99,A],[0,.99,A+D],N);S(u,_i,.284,1.47,.236),S(h,En,.257,1.694,.018),mo(u,ar,0,.99,1.71,.27,.27,.014);for(let M=0;M<13;M++){let R=2*ru*M/13;u.box(M%3?10392969:ln,.157*xo(R),.99+.157*Ea(R),1.725,.19,.018,.055,.61,0,R+.165)}S(u,8749176,.094,1.705,.077),S(h,go,.068,1.776,.011),S(u,ar,.041,1.78,.03,8);for(let M of[-1,1]){let R=M*.389;for(let I=0;I<4;I++){let A=ru*(I+.5)/4;u.bar(ar,.013,[M*.269*Ea(A),.99+.269*xo(A),1.707],[M*.269*Ea(A),.99+.269*xo(A),1.734],6)}for(let I=0;I<2;I++){let A=R+M*.038*I;Je(h,1315348,.013,[[A,.698,1.731],[M*.501,.812,1.668],[M*.509,1.036,1.535],[M*.291,1.091+.025*I,1.511]],10)}for(let I=0;I<5;I++)u.box(9997182,.077*M,.427+I*.037,1.748,.138,.012,.088);u.box(5854548,R,.731,1.595,.226,.245,.22);for(let I=0;I<6;I++)u.box(ln,R,.624+I*.041,1.606,.262,.013,.236);h.bar(En,.104,[R,1.034,1.564],[R,1.211,1.564],16);for(let I=0;I<16;I++){let A=I*ru/8,D=R+.102*Ea(A),N=1.564+.102*xo(A);u.bar(7893092,.008,[D,1.039,N],[D,1.215,N],5)}for(let I of[1.038,1.215])u.bar(ar,.115,[R,I,1.564],[R,I+.021,1.564],18);for(let I=0;I<2;I++){let A=M*(.427-.114*I);Je(u,I?10583896:9926753,.04,[[A,.661,1.523],[A,.48,1.715],[A*.39,.453+.083*I,1.85],[A*.37,.645+.081*I,1.861],[R,.79,1.702],[R,.917,1.65]],22)}u.bar(7563614,.098,[R,.938,1.532],[M*.377,.937,1.877],20),mo(u,ar,M*.377,.937,1.877,.092,.092,.012),h.bar(En,.084,[M*.377,.937,1.86],[M*.377,.937,1.881],20),Je(u,ln,.034,[[M*.565,.795,1.345],[M*.531,.684,1.7],[M*.391,.463,1.941],[M*.27,.441,1.958],[0,.441,1.954]],13),u.bar(ln,.035,[M*.48,.503,1.341],[M*.34,.442,1.944]),Je(u,ar,.028,[[M*.475,.588,1.822],[M*.362,.767,1.913],[M*.281,.79,1.925],[0,.79,1.932]],12),u.bar(_i,.023,[M*.32,.791,1.925],[M*.359,.44,1.944]);for(let I=0;I<3;I++)u.bar(ln,.013,[M*.44,.505+I*.11,1.681],[M*.44,.515+I*.11,1.71],6)}for(let[M,R]of[[c,i===0?s:r],[u,e],[h,n],[d,r],[p,a],[x,o]]){let I=M.finish(R);I.castShadow=M!==x&&M!==d,l.add(I)}return l}function s0(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new Te,u=t(),h=t(),d=t(),p=t(),x=t(),v=[12290396,3487805,15066335,12529691,15789798][i],g=[15255444,7567745,14276816,15556155,13750474][i],f=4472891,b=9733752,T=1053207,m=461068,y=1976886,_=i===1||i===3?1.37:1.327,{cos:E,sin:C,PI:S,abs:M}=Math,R=(et,q,Z)=>et+(q-et)*Z,I=(et,q,Z)=>et.map((lt,Q)=>R(lt,q[Q],Z));function A(et,q,Z,lt,Q=7){for(let ot=1;ot<lt.length;ot++)et.bar(q,Z,lt[ot-1],lt[ot],Q)}function D(et,q,Z,lt=!1){let Q=Z[0].length,ot=[];for(let ht=1;ht<Z.length;ht++)for(let z=1;z<Q;z++){let Pt=ht*Q+z,At=Pt-Q;ot.push(At-1,Pt-1,Pt,At-1,Pt,At)}let gt=new jt;gt.setAttribute("position",new Xt(Z.flat(2),3)),gt.setIndex(lt?ot.reverse():ot),gt.computeVertexNormals(),et.put(gt,q,0,0,0)}function N(et,q,...Z){let lt=new jt,Q=[];for(let ot=2;ot<Z.length;ot++)Q.push(...Z[0],...Z[ot-1],...Z[ot]);lt.setAttribute("position",new Xt(Q,3)),lt.computeVertexNormals(),et.put(lt,q,0,0,0)}function O(et,q,Z,lt,Q=!1){let ot=Z[0].map((ht,z)=>new Hn(Z.map(Pt=>new X(...Pt[z])),!1,"catmullrom",.37)),gt=Array.from({length:lt+1},(ht,z)=>ot.map(Pt=>Pt.getPoint(z/lt).toArray()));return D(et,q,gt,Q),gt}function it(et,q,Z,lt,Q,ot=14){et.bar(q,Q,Z,lt,ot)}function H(et,q,Z,lt,Q,ot,gt=8){it(et,q,[Z,lt,Q],[Z,lt,Q+Math.sign(Q)*.009],ot,gt)}d.box(T,0,.696,.048,1.31,.418,3.38),d.box(2500394,0,.47,.015,1.19,.079,3.16),d.box(m,0,.975,.08,1.45,.31,1.88);let ct=et=>1.984-.119*et*et,ft=et=>et<.22?.931:et<.43?.931-(et-.22)*.46:.835+(et-.43)*.24,K=et=>1.218+.047*Math.exp(-110*(et-.71)**2)-.126*Math.max(0,et-.8)*3.8,j=t();for(let et=-15;et<=15;et++){let q=et*.059;for(let Z=0;Z<7;Z++){let lt=.825+.051*Z,Q=q+.0295*(Z%2);if(M(Q)>.949||lt<ft(M(Q))+.023||lt>K(M(Q))-.018)continue;let ot=Array.from({length:7},(gt,ht)=>{let z=(ht+.5)*S/3,Pt=Q+.033*E(z);return[Pt,lt+.032*C(z),ct(Pt)-.008]});A(j,5460307,.0029,ot.slice(0,4),4)}}let J=.133;for(let et of[-1,1]){let gt=function(G,$,Y,mt,xt,wt){return O(G,$,ot.slice(Y,mt+1).map(Gt=>Gt.slice(xt,wt+1)),(mt-Y)*5,et<0)},q=(G,$,Y)=>[et*G,$,Y],Z=(G,$,...Y)=>N(G,$,...Y.map(([mt,xt,wt])=>q(mt,xt,wt))),lt=(G,$,Y,mt)=>O(G,$,Y.map(xt=>xt.map(wt=>q(...wt))),mt,et<0),Q=(G,$,Y,...mt)=>A(G,$,Y,mt.map(xt=>q(...xt))),ot=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([G,$,Y,mt,xt,wt],Gt)=>{let tt=Gt===0?.18:Gt===14?-.06:0,St=q(0,$,G),Et=q(Y,mt,G+tt*.48),Bt=q(xt,wt,G+tt),bt=I(St,Et,.61);bt[1]+=.008;let vt=I(Et,Bt,.43);return vt[1]+=Gt>4&&Gt<12?.038:.008,[St,bt,Et,vt,Bt]});gt(u,v,0,4,0,2),gt(u,v,0,4,2,4);let ht=gt(x,y,4,7,0,4);gt(u,v,7,10,0,2);let z=gt(x,y,7,10,2,4);gt(u,v,10,14,0,4),A(h,f,.011,[...ht,...z.slice(1)].map(G=>G.at(-1))),A(h,T,.018,ot[7].slice(2)),A(h,T,.025,ot.slice(7,11).map(G=>G[2])),A(h,g,.009,ot.slice(7,11).map(G=>G[2].map(($,Y)=>Y===1?$+.019:$)));for(let G=0;G<3;G++){let $=1.087+G*.026,Y=-1.47+G*.111;Q(d,T,.014,[.111,$,Y],[.288,$+.005,Y])}Z(x,m,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let G=0;G<8;G++){let $=.823+G*.101,Y=1.506-($-.823)*.259;Q(h,f,.014,[.126,Y,$],[.343+G*.019,Y-.01,$+.02])}let Pt=lt(u,v,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);D(u,v,Pt.map(([G])=>{let $=G[2],Y=ot.findIndex(Gt=>Gt[4][2]>=$),mt=Y<0?ot.length-1:Math.max(1,Y),xt=ot[mt-1][4],wt=ot[mt][4];return[I(xt,wt,($-xt[2])/(wt[2]-xt[2])),G]}),et>0);let At=Pt.map(G=>G[2]);A(h,g,.009,At),D(u,2499361,At.map(([G,$,Y])=>[[G,$,Y],[G-et*.032,$-.028,Y],[G-et*.106,$-.036,Y]]),et<0);for(let G of[-1,1]){d.box(T,et*.53,.748,G*_,.16,.363,.771),Q(h,f,.021,[.584,.87,G*_-.33],[.59,1.065,G*_],[.582,.87,G*_+.33]),Q(h,9010019,.021,[.597,.999,G*_],[.595,1.196,G*_]);for(let $=0;$<3;$++)Q(h,i===2?b:14127647,.013,[.527,1.036+$*.043,G*_],[.604,1.042+$*.043,G*_+.059],[.665,1.05+$*.043,G*_])}let Rt=[.953,1.078,-.643],Tt=[.964,1.144,.02],Lt=[.996,1.191,.677],It=[.885,.626,-.713],_t=[.929,.689,.526],Zt=[.891,.572,.726],k=[.938,1.068,.24],P=[.922,.728,-.21];Z(u,v,Rt,Tt,k,P,It),Z(u,v,Tt,Lt,k),Z(u,v,Lt,Zt,_t),Z(u,2434086,It,P,_t,Zt),Z(u,v,Rt,It,[.698,.615,-.729],[.679,1.101,-.714]),Z(u,v,Lt,[.664,1.157,.745],[.644,.596,.698],Zt);let w=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],B=[k,Lt,_t,P];for(let G=0;G<4;G++)Z(u,G===3?3749945:2368553,B[G],B[(G+1)%4],w[(G+1)%4],w[G]);Z(x,m,...w);for(let G=0;G<4;G++)Q(h,f,.009,[.777,.819+G*.048,.23+G*.023],[.775,.819+G*.048,.495+G*.021]);Z(u,T,It,Zt,[.923,.45,.68],[.921,.458,-.692]),Z(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),Q(h,f,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),h.box(b,et*.876,.494,0,.114,.091,1.346);for(let G=0;G<8;G++)h.bar(f,.014,q(.932,.498,-.611+G*.17),q(.946,.498,-.611+G*.17),6);Q(h,f,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let L=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let G=0;G<2;G++){let $=G?i+1:0;for(let Y of["012345","12","01643","01623","5612","05623"][$]){let[mt,xt,wt,Gt]=L[Y],tt=(St,Et)=>[.941+Et*.026,.833+.179*Et,-.425-et*((G-.5)*.121+(St-.5)*.078+.026*Et)];Q(d,i===1?16770232:m,.018,tt(mt,xt),tt(wt,Gt))}}let V=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let G=0;G<3;G++){let $=V[G],Y=V[G+1];Z(u,G===0?v:2368293,$,Y,[Y[0],.668,Y[2]+.063],[$[0],.668,$[2]+.063]),Q(h,g,.008,$,Y)}let F=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];Z(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),Q(d,T,.024,...F);for(let G=0;G<3;G++){let $=I(F[0],F[1],G/3+.025),Y=I(F[0],F[1],(G+1)/3-.006);Q(p,16774623,.013,[$[0],$[1],$[2]-.032],[Y[0],Y[1],Y[2]-.032])}Q(p,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),Z(u,T,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),Z(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),Q(h,b,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let G=0;G<4;G++)Q(h,f,.012,[G*.081,.553,-1.953],[G*.081,.692,-2.046]);Z(u,b,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),Z(u,T,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let W=[];for(let G=0;G<=24;G++){let $=G*.04,Y=ct($);W.push([q($,K($),Y-.021),q($,ft($),Y-.021)])}D(x,m,W,et<0),A(h,f,.022,W.map(G=>G[1])),A(h,g,.009,W.map(G=>G[0]));let nt=Array.from({length:17},(G,$)=>q(.052*$,1.154+.003*C($*.18),ct(.052*$)+.016));A(d,4196359,.029,nt),A(p,16718603,.014,nt.map(([G,$,Y])=>[G,$,Y+.022])),A(p,16738387,.005,nt.map(([G,$,Y])=>[G,$,Y+.033]));let rt=q(.851,1.063,1.942);it(h,T,q(.851,1.063,1.84),rt,.105,28),p.put(new xe(.073,.009,7,32),16717830,rt[0],rt[1],rt[2]+.006),h.put(new xe(.095,.009,7,32),f,...rt),H(d,m,rt[0],rt[1],rt[2],.063,28),Z(u,T,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),Z(u,f,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),Z(u,T,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),it(h,f,q(J,.805,1.813),q(J,.805,2.088),.104,28),it(d,m,q(J,.805,2.088),q(J,.805,2.102),.091,28),h.put(new xe(.097,.008,7,32),b,et*J,.805,2.1),Z(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),Q(h,b,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),Z(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let G of[.286,.476,.612]){let $=1.981-G*.081;Z(u,f,[G,.682,$],[G,.417,$-.12],[G,.408,1.486],[G,.612,1.65]),Q(h,b,.011,[G,.674,$],[G,.412,$-.127])}for(let G=0;G<3;G++)H(h,T,et*(.079+G*.207),.687,1.999-.013*G,.012);Z(u,b,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),H(h,f,et*.205,.594,1.98,.019)}let ut=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let et of[-1,1])O(u,v,ut.map(([q,Z,lt,Q])=>[[0,Q,q],[et*(lt-.028),Q-.005,q],[et*lt,Q-.024,q],[et*(lt+.022),Z,q]]),12,et<0),N(x,m,[0,1.581,0],[0,1.655,0],[et*.14,1.65,0],[et*.17,1.629,0],[et*.188,1.581,0]);for(let et=-4;et<=4;et++)h.box(f,et*.029,1.61,-.003,.006,.037,.018);for(let[et,q]of[[u,i===2?s:r],[h,e],[d,o],[j,n],[x,l],[p,a]]){let Z=et.finish(q);Z.castShadow=q!==a&&et!==j,c.add(Z)}return c}var nf=i=>[1.223,1.37,1.327,1.2295,1.327][i];function o0(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new Te,u=i===1||i===4,h=i===0,d=i===2,p=t(),x=t(),v=t(),g=t(),f=t(),b=t(),T=[5464426,1063218,16119803,13963809,14937846][i],m=[13168636,8974380,411851,15856107,35583][i],y=u?15398126:1384497,_=1250841,E=4277066,C=395531,S=12105130,M=1253930,R=nf(i),{sin:I,cos:A,PI:D}=Math,N=(j,J,ut)=>j.map((et,q)=>et+(J[q]-et)*ut);function O(j,J,ut,...et){for(let q=1;q<et.length;q++)j.bar(J,ut,et[q-1],et[q],7)}function it(j,J,ut,et=!1){let q=[],Z=ut[0].length;for(let Q=1;Q<ut.length;Q++)for(let ot=1;ot<Z;ot++){let gt=Q*Z+ot;q.push(gt-Z-1,gt-1,gt,gt-Z-1,gt,gt-Z)}let lt=new jt;lt.setAttribute("position",new Xt(ut.flat(2),3)),lt.setIndex(et?q.reverse():q),lt.computeVertexNormals(),j.put(lt,J,0,0,0)}function H(j,J,ut,et=!1,q=4){let Z=ut[0].map((ot,gt)=>new Hn(ut.map(ht=>new X(...ht[gt])),!1,"catmullrom",.42)),lt=q*(ut.length-1),Q=Array.from({length:lt+1},(ot,gt)=>Z.map(ht=>ht.getPoint(gt/lt).toArray()));return it(j,J,Q,et),Q}let ct=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];g.box(_,0,.762,0,1.27,.534,3.71),g.box(3093558,0,.479,0,1.2,.072,3.25),g.box(C,0,.937,.01,1.349,.344,1.676);let ft=ct[0][0],K=ct[11][0];g.box(_,0,.851,ft+.123,1.507,.45,.293),g.box(_,0,.91,K-.117,1.484,.572,.254),g.box(E,0,.582,ft+.18,1.126,.088,.544,.18);for(let j of[-1,1]){let J=(L,V,F)=>[L*j,V,F],ut=(L,V,F,...W)=>O(L,V,F,...W.map(nt=>J(...nt))),et=(L,V,F,W,nt,rt)=>it(L,V,[[J(...F),J(...W)],[J(...rt),J(...nt)]],j<0),q=ct.map(([L,V,F,W,nt,rt],G)=>{let $=G===0?.031:G===11?-.043:0;return[J(0,V,L),J(F*.59,V*.72+W*.28+.006,L),J(F,W,L+$*.46),J(F*.43+nt*.57,W*.51+rt*.49+.015,L+$*.76),J(nt,rt,L+$)]}),Z=(L,V,F,W,nt=0,rt=4)=>H(L,V,q.slice(F,W+1).map(G=>G.slice(nt,rt+1)),j<0),lt=Z(p,T,0,3),Q=Z(v,M,3,5),ot=Z(p,u?_:T,5,8,0,2),gt=Z(v,659737,5,8,2,4),ht=Z(v,M,8,10,0,2);Z(p,u?_:T,8,10,2,4),Z(p,T,10,11),O(g,_,.013,...q[3]),O(g,_,.016,...q[5].slice(0,3)),O(g,_,.012,...q[8].slice(0,3)),O(g,_,.012,...ht.map(L=>L[2])),O(g,_,.02,...Q.map(L=>L[2])),O(g,_,.02,...ot.map(L=>L[2])),O(g,_,.021,...gt[gt.length-1]),O(g,_,.016,...gt[8]),O(g,_,.016,...gt.map(L=>L[2])),O(g,E,.007,...lt.map(L=>L[2]));let z=(L,V,F)=>it(p,T,[L,L.map(([W,nt,rt])=>[W,F,V])]);if(z(q[0],ft-.013,1.016),z(q[11],K+.012,u?1.12:1.057),u){let L=[...Q,...ot.slice(1),...ht.slice(1)].map(V=>V[2]);O(g,E,.025,...L),O(b,m,.008,...L.map(([V,F,W])=>[V+j*.012,F+.02,W])),ut(g,E,.028,[.655,1.466,-.399],[.919,1.512,-.48]),g.box(_,j*.933,1.517,-.482,.117,.062,.101)}else ut(g,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),p.put(new Ye(1,12,7).scale(.1,.056,.057),d?_:T,j*.905,1.349,-.19),x.box(S,j*.91,1.35,-.143,.136,.066,.012,0,-j*.16);let Pt=u?.931:.847,At=u?1.32:1.17,Tt=q.map(L=>L[4]).map(([L,V,F])=>{let W=Math.abs(F)<.793?Pt:.635;return[[L,V,F],J(W,V-.06,F),J(W,.675,F),J(W-.054,.548,F)]});H(p,T,Tt,j<0,3);for(let L of[-1,1]){let V=[],F=[],W=[],nt=u?1.62:1.45;for(let rt=0;rt<=26;rt++){let G=nt*(2*rt/26-1),$=R*L+(.647+Math.max(0,1.327-R)*Math.max(0,L*I(G)))*I(G),Y=.62+.657*A(G),mt=1.116+.046*A(G),xt=.642+.179*A(G),wt=.702+(u?.706:.604)*A(G);V.push([J(xt-.043,wt-.046,$),J(xt+.015,wt,$),J(.946,Y+.055,$),J(mt-.027,Y+.007,$),J(mt,Y-.024,$)]),F.push([J(mt,Y-.023,$),J(mt-.007,Y-.06,$),J(mt-.066,Y-.065,$),J(.694,Y-.088,$)]),W.push(J(mt,Y-.024,$))}if(it(p,d?L<0?T:m:u?T:2106408,V,j<0),d&&L<0){let rt=V.slice(1,12).map((G,$)=>{let Y=N(G[3],G[4],.11),mt=N(G[2],G[3],.43+$*.048);return[Y,mt].map(([xt,wt,Gt])=>[xt+.005*j,wt+.006,Gt-.005])});it(b,m,rt,j<0)}it(p,C,F,j<0),O(g,_,.011,...W);for(let rt=3;rt<25;rt+=5){let[G,$,Y]=W[rt];x.bar(S,.009,[G-.01*j,$,Y],[G+.005*j,$,Y],6)}}let Lt=(L,V,F=0)=>[Pt+F+.025*(V-.646),V,L];et(p,T,Lt(-.764,.645),Lt(.763,.645),Lt(.763,At),Lt(-.764,At));let It=(L,V,F,W,nt,rt)=>{et(b,L,Lt(V,F,.006),Lt(V+rt,F,.006),Lt(W+rt,nt,.006),Lt(W,nt,.006))};if(u){for(let L=0;L<3;L++){let V=-.353+.088*L;It(L===2?y:m,V,.686,V+.192,1.244,.057),It(L===0?y:m,V+.539,.774,V+.67,1.112,.054)}et(b,m,Lt(-.255,.757,.009),Lt(.217,.907,.009),Lt(.245,1.007,.009),Lt(-.214,.866,.009)),et(b,y,Lt(.218,1.013,.009),Lt(.742,1.187,.009),Lt(.742,1.234,.009),Lt(.216,1.068,.009)),ut(g,C,.013,Lt(-.524,1.304,.015),Lt(-.476,.671,.015),Lt(.614,.671,.015),Lt(.567,1.323,.015))}else if(d){et(b,m,Lt(-.71,.658,.01),Lt(.72,.658,.01),Lt(.72,.974,.01),Lt(-.71,.775,.01)),It(m,.301,.793,.609,1.169,.149),It(6471423,.236,.819,.526,1.169,.022),ut(g,C,.007,Lt(.59,1.17,.013),Lt(.58,.676,.013),Lt(-.517,.676,.013),Lt(-.52,1.163,.013));for(let L=0;L<2;L++){let V=(W,nt)=>Lt(-.23-j*(W+(L-.5)*.169+.024*nt),1.003+nt*.106,.018),F=(W,nt)=>[[-W,-nt*.67],[-W,nt*.67],[-W*.53,nt],[W*.53,nt],[W,nt*.67],[W,-nt*.67],[W*.53,-nt],[-W*.53,-nt],[-W,-nt*.67]].map(([rt,G])=>V(rt,L?.395+.606*G:G));it(b,C,[F(.071,1),F(.04,L?.55:.734)].map(W=>W.map(nt=>J(...nt)))),L&&et(b,C,V(.035,.171),V(.071,.171),V(.017,-1),V(-.022,-1))}g.box(C,j*.486,1.715,.176,.044,.121,.16),et(b,m,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),et(b,m,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{It(m,-.394,.659,-.067,1.172,.198),It(y,-.172,.659,.155,1.172,.039);for(let L=0;L<4;L++)It(C,-.702+L*.056,.73,-.643+L*.056,1.071,.036);ut(g,C,.01,Lt(.616,1.2,.014),Lt(.615,.67,.014),Lt(-.504,.67,.014))}g.box(_,j*(Pt+.018),At-.063,.47,.026,.034,.153),ut(g,_,.049,[Pt,.58,-.708],[Pt,.58,.707]),ut(x,S,.014,[Pt+.04,.574,-.695],[Pt+.04,.574,.695]);let _t=ft-.047,Zt=u?1.102:1.056,k=u?.626:.884,P=u?.178:.135,B=(u?[[.042,Zt-.055],[.124,Zt],[.323,Zt-.013],[.388,Zt-.096],[.319,k+.054],[.226,k],[.078,k+.036]]:[[.028,Zt-.023],[.088,Zt],[.281,Zt-.014],[.294,Zt-.06],[.266,k+.016],[.106,k],[.031,k+.037]]).map(([L,V])=>J(L,V,_t));B.push(B[0]),it(p,C,[B,B.map(()=>J(P,(Zt+k)/2,_t-.002))]),O(d?b:x,d?m:u?E:S,u||d?.02:.011,...B);for(let L=0;L<7;L++){let V=.07+L*(u?.041:.032);ut(g,u?_:E,.007,[V,k+.036,_t-.006],[V,Zt-.025,_t-.006])}if(u){ut(f,12124159,.016,[.433,1.092,_t],[.78,1.122,ft-.017],[.88,1.165,-1.886]),ut(f,m,.008,[.462,1.063,_t],[.781,1.09,ft-.017]),ut(g,_,.027,[.39,.668,_t],[.725,.737,_t],[.864,1.044,-1.928]);for(let L=0;L<3;L++)ut(g,E,.013,[.473,.766+L*.052,_t],[.689,.824+L*.052,_t])}else if(d){et(b,C,[.313,.917,_t-.012],[.715,.924,_t+.006],[.796,1.084,_t+.052],[.34,1.047,_t-.01]),g.box(C,j*.529,.985,_t,.378,.118,.036);for(let F of[.428,.588])x.bar(E,.043,J(F,.997,_t-.022),J(F,.997,_t-.027),20),g.bar(M,.032,J(F,.997,_t-.028),J(F,.997,_t-.031),16),f.bar(16773066,.012,J(F,.997,_t-.032),J(F,.997,_t-.033),12);for(let F of[.354,.515])ut(f,16755466,.014,[F,1.005,_t-.036],[F+.04,.956,_t-.036],[F+.112,.961,_t-.036],[F+.166,1.024,_t-.036]);ut(f,16759066,.009,[.34,1.017,_t-.036],[.569,1.027,_t-.036],[.732,1.041,_t-.036]);let L=[[0,_t-.056,.83,.584],[.46,_t-.053,.849,.584],[.74,_t-.029,.884,.598],[.87,_t+.008,.922,.605],[1.013,_t+.061,.979,.639],[1.12,_t+.134,1.015,.703]],V=L.map(([F,W,nt,rt])=>[J(F,nt+.023,W+.084),J(F,nt,W),J(F,nt-.057,W-.016),J(F,nt-.079,W+.014)]);H(p,T,V,j<0),H(p,T,L.slice(3).map(([F,W,nt,rt])=>[J(F,nt-.05,W-.006),J(F,rt+.041,W-.008),J(F,rt,W-.025)]),j<0),H(g,C,L.map(([F,W,nt,rt])=>[J(F,rt+.035,W+.074),J(F,rt+.031,W-.056),J(F,rt,W-.055),J(F,rt,W+.13)]),j<0),et(b,C,[.514,.6,_t-.021],[.873,.628,_t+.001],[.867,.865,_t+.015],[.548,.796,_t-.02]);for(let F=0;F<8;F++)g.box(_,j*(.589+.027*F),.713,_t-.022,.01,.15,.012);ut(b,m,.017,[0,1.085,ft-.012],[.29,1.084,ft-.012],[.714,1.102,ft+.028],[.88,1.149,ft+.147]);for(let F of[.278,.578])x.bar(S,.017,J(F,1.161,-1.811),J(F,1.177,-1.811),14);p.box(T,j*.516,.701,ft-.057,.058,.23,.099,0,0,j*.126),p.box(T,j*.851,.718,ft-.057,.065,.246,.108,0,-j*.22,-j*.09),g.box(C,j*.245,.712,ft-.051,.489,.166,.02);for(let F=0;F<4;F++)g.box(E,j*.249,.65+.033*F,ft-.067,.391,.01,.014);ut(b,m,.024,[.713,.868,_t-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{H(p,T,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([L,V])=>{let F=ft+.317-V;return[J(L,.903,F+.031),J(L,.88,F),J(L,.853,F+.01),J(L,.848,F+.067)]}),j<0),g.box(C,j*.525,.985,ft-.036,.395,.157,.073);for(let L of[.444,.596])g.bar(E,.067,J(L,.989,_t),J(L,.989,_t-.034),18),f.put(new xe(.048,.008,5,22),16773070,j*L,.989,_t-.037),f.bar(16774374,.022,J(L,.989,_t-.034),J(L,.989,_t-.039),12);f.box(16756524,j*.697,.984,_t-.027,.025,.082,.014),ut(g,_,.024,[.133,.675,_t],[.733,.7,_t]);for(let L=0;L<3;L++)ut(g,E,.008,[.13,.75+L*.036,_t],[.666,.75+L*.036,_t])}if(d||ut(x,S,.023,[.498,.533,ft+.386],[.599,.634,ft-.044],[.764,.684,ft-.038]),u){g.box(C,j*.558,.704,2.006,.228,.109,.065);for(let L of[.684,.715])ut(x,S,.006,[.47,L,2.041],[.646,L,2.041]);f.box(11726591,j*.558,.739,2.041,.17,.008,.007)}else if(d)for(let L of[.487,.629])g.bar(C,.069,J(L,.714,1.858),J(L,.714,2.016),24),x.bar(S,.065,J(L,.714,2.015),J(L,.714,2.035),24),g.bar(C,.052,J(L,.714,2.035),J(L,.714,2.041),24);else ut(g,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),ut(x,S,.088,[.558,.714,1.931],[.558,.714,2.035]),ut(g,C,.07,[.558,.714,2.03],[.558,.714,2.041]);g.put(new xe(.052,.014,6,14),16007439,j*.331,.55,1.974);for(let L of[.074,.224,.369])g.box(_,L*j,.528,1.819,.027,.133,.342,-.15);if(u){let L=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];ut(g,_,.066,...L),ut(f,16720392,.019,...L.map(([V,F,W])=>[V,F,W+.065])),ut(f,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let V=0;V<5;V++)ut(g,E,.015,[.084,.792+V*.063,2.014],[.603,.815+V*.063,2.014]);ut(x,m,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),ut(g,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(d)g.box(C,j*.566,1.081,1.93,.468,.159,.037),et(b,C,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),ut(f,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),ut(f,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),ut(f,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),ut(p,T,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),ut(f,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),g.box(_,j*.422,1.707,.107,.052,.112,.094);else if(g.bar(C,.121,J(.63,1.075,1.83),J(.63,1.075,1.934),24),f.put(new xe(.088,.019,6,24),16718089,j*.63,1.075,1.943),f.box(16760183,j*.63,1.074,1.947,.104,.017,.013),!h){for(let V=0;V<4;V++)g.box(E,j*.214,.809+.046*V,1.924,.419,.012,.021);ut(p,T,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(ut(g,E,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),g.box(_,j*.913,1.554,1.881,.032,.145,.21,-.095),ut(g,E,.031,[.73,.602,1.652],[.71,.658,h?2.286:1.995],[0,.658,h?2.286:1.995]),h){ut(g,E,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),ut(g,E,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let V of[.189,.784])ut(g,E,.031,[.467,1.659,V],[.467,1.795,V]);for(let V of[1.79,1.931])ut(g,_,.02,[.642,V,.061],[.642,V,.944]);for(let V of[.061,.33,.65,.944])ut(g,_,.017,[.642,1.794,V],[.642,1.932,V]);g.box(6119492,.295*j,1.977,.521,.542,.342,.664),g.box(3159597,.295*j,2.086,.521,.558,.035,.688);for(let V of[.103,.263,.423])g.box(_,V*j,1.972,.521,.04,.367,.682);for(let V of[.241,.74])g.box(_,.298*j,1.974,V,.555,.37,.038);for(let V of[.324,.63])g.box(S,.581*j,2.078,V,.017,.074,.051)}}}if(d){g.box(C,0,1.79,.108,1.198,.114,.139);for(let j=-6;j<=6;j++)x.bar(S,.042,[j*.086,1.79,.03],[j*.086,1.79,.041],10),f.bar(14809087,.033,[j*.086,1.79,.021],[j*.086,1.79,.031],10);g.box(_,0,1.256,-.86,.667,.095,.611,.127),g.box(C,0,1.308,-1.168,.59,.065,.022),p.box(m,0,1.007,1.908,.683,.267,.058),g.box(C,0,.995,1.956,.598,.164,.034);for(let j=-1;j<=1;j++)x.box(E,0,.995+j*.041,1.978,.559,.009,.009)}if(u||(g.box(_,0,1.564,1.886,1.821,.045,.202,-.1),p.box(d?m:T,0,1.568,1.98,1.808,.042,.027),f.box(16718856,0,1.539,1.981,.515,.016,.013)),h){let j=l(3355444,!1,1,0);j.rotation.y=-D/2,j.position.set(0,1.004,2.028),c.add(j);for(let J of[1.79,1.931])for(let ut of[.061,.944])g.bar(_,.019,[-.649,J,ut],[.649,J,ut]);g.box(_,0,1.853,.027,1.236,.098,.059);for(let J=-10;J<=10;J++)f.box(16772286,J*.054,1.858,-.004,.041,.053,.014)}for(let[j,J]of[[g,n],[p,r],[x,e],[v,a],[f,o],[b,r]]){let ut=j.finish(J);ut.castShadow=J!==o,ut.receiveShadow=J!==o,d&&(ut.scale.y=.927),c.add(ut)}return c}var{sin:ls,cos:ou,PI:a0,min:xM,max:Fi}=Math,au=X,Vv=new au(0,1,0);function Gv(i,t,e,n,r=!1){i.position.copy(t),n.subVectors(e,t),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(Vv,n.normalize())}var l0=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function c0(i,t,e){let n=new au,r=new au,s=new au,o=0,a=0,l=0,c=0,u=0,h=0,d,p=0,x=0,v=0;return(g,f)=>{if(!f&&d!==void 0)return;let b=l0[g.suspension]||l0[0],T=d===void 0||g.s<d-4||g.s>d+22;T&&(o=a=l=c=u=h=v=0,p=g.v,x=g.vy);let m=Dt(f,0,.075),y=ls(g.yaw),_=ou(g.yaw),E=ls(g.pitch),C=ou(g.pitch),S=ls(g.roll),M=ou(g.roll),R=Dt((g.v-p)/Math.max(.001,m),-29,23),I=Dt((g.vy-x)/Fi(.001,m),-10,24);p=g.v,x=g.vy,d=g.s;let A=M*_-S*E*y,D=-S*E*_-M*y,N=S*C,O=-S*_-M*E*y,it=-M*E*_+S*y,H=M*C,ct=0,ft=0,K=0;for(let ht of t){let z=ht.d*.931,Pt=ht.z;ht.baseX=g.x-Pt*C*y,ht.baseS=g.s-Pt*C*_;let At=ht.baseX+z*A+e*O,Rt=ht.baseS+z*D+e*it,Tt=(yt(At+.22,Rt)-yt(At-.22,Rt))/.44,Lt=(yt(At,Rt+.22)-yt(At,Rt-.22))/.44;ht.radiusY=e/Math.sqrt(1+Tt*Tt+Lt*Lt),ht.baseX+=Tt*ht.radiusY,ht.baseS+=Lt*ht.radiusY;let It=yt(At+Tt*ht.radiusY,Rt+Lt*ht.radiusY);ht.axisY=Fi(.55,H-Tt*O-Lt*it),ht.axisX=N-Tt*A-Lt*D,ht.ground=(It-g.y+ht.radiusY+Pt*E-z*N-e*H)/ht.axisY,ht.bump=Pt<0?b.front:b.rear,ht.contact??={x:0,s:0,y:0,gap:0,load:0};let _t=Dt(g.v/14,0,1)*(.019*ls(Rt*.438+At*.63)+.012*ls(Rt*.882-At*1.27)),Zt=ht.ground+_t;Pt<0?ct+=Zt*.5:ft+=Zt*.5,K+=Zt*ht.d*.25}let j=Dt(1-g.air*9,0,1),ut=Dt((ct-ft)*.32,-.155,.155)*j+R*.00164*j,et=Dt(K*.8+g.steer*Dt(g.v*.003,0,.103),-.16,.16)*j,q=Dt((ct+ft)*.47-I*.00275,-.071,.105)*j;!T&&g.land>v+.06&&(a-=g.land*(5.25+7*b.ride),c+=Dt(ct-ft,-.3,.3)*g.land*3),v=g.land;let Z=Math.max(1,Math.ceil(m*180)),lt=m/Z;for(let ht=0;ht<Z;ht++)a+=((q-o)*b.rate-a*b.damping)*lt,o+=a*lt,c+=((ut-l)*205-c*(14+b.damping*.42))*lt,l+=c*lt,h+=((et-u)*146-h*(10+b.damping*.39))*lt,u+=h*lt;let Q=-.3,ot=-.3;for(let ht of t){ht.bias=ht.d*.93*ls(u)*ou(l)-ht.z*ls(l);let z=ht.ground-ht.bias-ht.bump;ht.z<0?Q=Fi(Q,z):ot=Fi(ot,z)}let gt=Fi(Q,ot);if(o<gt&&(o=Math.min(.33,gt),a<0)){let ht=Dt((ot-Q)/.14,-1,1);c+=a*ht*.56/Math.abs(t[0].z),a*=.62*Math.abs(ht)-.13}i.position.y=o+b.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let ht of t){let{w:z,d:Pt,z:At,lower:Rt,upper:Tt,spring:Lt,sleeve:It,blade:_t}=ht,Zt=o+ht.bias,k=Dt(ht.ground-Zt,-b.drop,ht.bump)-b.ride,P=Math.sqrt(Fi(.18,.682**2+.068**2-(k-.068)**2)),w=Pt*(P-.682)*ht.axisX/ht.axisY,B=Dt(ht.ground-Zt-w,-b.drop,ht.bump);T&&(ht.stroke=B,ht.rate=0,ht.spin=0);let L=ht.stroke;for(let xt=0;xt<Z;xt++)if(ht.rate+=((-b.drop-ht.stroke)*404-ht.rate*b.shock)*lt,ht.stroke+=lt*ht.rate,ht.stroke<=B){ht.stroke=B,ht.rate=Dt((B-L)/Fi(.001,m),-3,0);break}let V=ht.stroke-b.ride,F=Pt*(.931+Math.sqrt(Fi(.18,.682**2+.068**2-(V-.068)**2))-.682),W=e+Zt+ht.stroke,nt=ht.contact;nt.x=ht.baseX+F*A+W*O,nt.s=ht.baseS+F*D+W*it,nt.y=yt(nt.x,nt.s),nt.gap=Fi(0,g.y+F*N+W*H-At*E-ht.radiusY-nt.y);let rt=(ht.stroke-L)/Fi(.001,m),G=1+ht.stroke*2.6+rt*.124;nt.load=Dt(G,.03,2.15)*Dt(1-nt.gap/.018,0,1),ht.spin=(ht.spin-Pt*g.v*m/e)%(2*a0),z.position.set(F,W,At),z.rotation.set(ht.spin,(Pt<0?a0:0)+(At<0?-g.steer*.37:0),Pt*V*.196,"ZYX");let $=(xt,wt,Gt,tt,St,Et,Bt,bt=!1)=>{n.set(Pt*wt,Gt,tt).applyMatrix4(i.matrix),r.set(F-Pt*St,W+Et,At+Bt),Gv(xt,n,r,s,bt)};$(Rt,.159,.462,At,.09,-.054,0),$(Tt,.291,.646,At,.128,.083,0),_t&&$(_t,.555,.497,.417,.119,-.066,.048);let Y=At<0?-1:1,mt=At<0?1.043:1.167;$(Lt,.596,mt,At+Y*.136,.194,-.036,Y*.114),$(It,.596,mt,At+Y*.136,.194,-.036,Y*.114,!0)}}}function yo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new jt,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let x=0;x<p.count;++x)h.push(p.getX(x)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=u0(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let p=[];for(let v=0;v<o[u].length;++v)p.push(o[u][v][d]);let x=u0(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function u0(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new ee(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,p=u.count;d<p;d++)for(let x=0;x<e;x++){let v=u.getComponent(d,x);a.setComponent(d+h,x,v)}}else o.set(u.array,l);l+=u.count*e}return r!==void 0&&(a.gpuType=r),a}var re=2106155,Re=1053979,Ra=10266030,Er=16774607,Cr=X,Ia=new ue({vertexColors:!0,roughness:.58,metalness:.13}),lu=new Ee({vertexColors:!0});function Fe(){let i=[];function t(s,o,a,l,c,u=0,h=0,d=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(h).rotateZ(d),s.translate(a,l,c);let p=new kt(o),x=new Float32Array(s.attributes.position.count*3);for(let v=0;v<x.length;v+=3)p.toArray(x,v);s.setAttribute("color",new ee(x,3)),i.push(s)}function e(s,o,a,l,c,u,h,...d){t(new rn(c,u,h),s,o,a,l,...d)}function n(s,o,a,l,c=7,u=o){let h=new Cr(...l).sub(new Cr(...a));t(new Pi(u,o,h.length(),c),s,...a.map((d,p)=>(d+l[p])/2),new He().setFromUnitVectors(new Cr(0,1,0),h.normalize()))}function r(s=Ia){let o=new $t(yo(i),s);return o.castShadow=s===Ia,o.receiveShadow=!0,i=[],o}return{put:t,box:e,bar:n,finish:r}}var rf=new Map,sf=new Map,d0=["07","21","46","13","88"],Ni=new ue({vertexColors:!0,metalness:.72,roughness:.243}),p0=new ue({vertexColors:!0,side:de,roughness:.208,metalness:.28}),uf=new ue({vertexColors:!0,roughness:.94});var Qe=2369322,Ht=4933961,bo=1184535,Ie=12105391,{PI:ce,sin:Pe,cos:cn}=Math,_o={value:null};function Hv(i){if(_o.value&&(!i||_o.value.image.width===4096))return;let t=721,e=()=>(t=t*16807%2147483647)/2147483647,n=cu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=e()*s,c=e()*o,u=(e()*39+2)*o/512,h=r.createRadialGradient(l,c,0,l,c,u);h.addColorStop(0,"#9628008a"),h.addColorStop(1,"#3c200000"),r.fillStyle=h,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=e()*s,c=e()*o,u=(.62+e()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=e()*s,c=e()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=e()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+e()**3*84+4,c+e()*13-6),r.stroke()}});n.wrapS=n.wrapT=Ci,n.colorSpace=vi,_o.value?.dispose(),_o.value=n}function Mo(i,t){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
   outgoingLight+=skyRaid*levelRaid*(1.-roughnessFactor*.79)*(${t});
   #include <opaque_fragment>
 `)}Ni.onBeforeCompile=i=>Mo(i,".95");function Da(i,t){let e=i.clone();return e.customProgramCacheKey=()=>"raid-v4-"+t,e.onBeforeCompile=n=>{n.uniforms.raidWearMap=_o,n.vertexShader=`varying vec3 vRaidPos;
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
    float patina=(.027+grit.r*.43+grit.g*.63)*${t.toFixed(2)};
    patina*=.17+.65*(1.-smoothstep(.53,1.59,vRaidPos.y));
    diffuseColor.rgb*=1.-grit.g*.21;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.344,.177,.076),min(.55,patina));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.54,.44),grit.b*.67);
  `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+patina*.49-grit.b*.24,.13,.97);
  `),(i===p0||i===Ni||i===Ia)&&Mo(n,(i===Ia?".39":i===Ni?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},e}var hf=Da(Ia,.76),m0=Da(Ni,.58),g0=Da(p0,.69),Wv=Da(Ni,.93),Pa=Da(new ue({vertexColors:!0,side:de,metalness:.83,roughness:.187}),.24),Xv=Pa.onBeforeCompile;Pa.onBeforeCompile=i=>{Xv(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var cf=new ue({vertexColors:!0,metalness:.21,roughness:.24});cf.onBeforeCompile=i=>{Mo(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function cs(i,t,e){let n=t.finish(e);return n.castShadow=e!==lu,i.add(n),n}function le(i,t,...e){let n=[];for(let s=2;s<e.length;s++)n.push(...e[0],...e[s-1],...e[s]);let r=new jt;r.setAttribute("position",new Xt(n,3)),r.computeVertexNormals(),i.put(r,t,0,0,0)}function cu(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let r=new an(n);return r.colorSpace=Se,r.anisotropy=4,r}function h0(i,t,e,n,r,s,o,a=0,l=0){let c=new $t(new Ue(s,o),new ue({map:t,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>Mo(u,".51"),a){let u=c.geometry.attributes.position;for(let h=0;h<u.count;h++)u.setY(h,u.getY(h)-u.getX(h)*Math.sign(a)*.087)}c.position.set(e,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function qv(i,t){let e="#"+t.toString(16).padStart(6,"0");return cu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,h,d,p,x,v,g=v)=>{n.fillStyle=u,n.beginPath(),n.moveTo(h,d),n.lineTo(h+p,d-x),n.lineTo(h+p+g,d-x),n.lineTo(h+v,d),n.fill()};n.fillStyle=e,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(d0[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(kr[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let h of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,h,11,0,2*ce),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,h-1,8,0,2*ce),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let h=a()*r,d=a()*s;n.beginPath(),n.moveTo(h,d),n.lineTo(h+a()**4*133,d-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let h=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,h,h*.6)}})}var of,x0=uf.clone();x0.onBeforeCompile=i=>{of||(of=cu(1024,1024,(t,e)=>{t.fillStyle="#000",t.fillRect(0,0,e,e),t.translate(512,512),t.fillStyle="#e5dbbf",t.textAlign="center",t.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){t.save(),t.rotate(-.064*(n.length-1));for(let r of n)t.fillText(r,0,-335),t.rotate(.128);t.restore(),t.rotate(ce)}for(let n=0;n<72;n++)t.fillStyle=n%6===0?"#75604e":"#362f29",t.fillRect(-4,-458,8,36),t.rotate(ce/36)})),i.uniforms.tireArtwork={value:of},i.uniforms.raidWearMap=_o,i.vertexShader=`varying vec3 vTire;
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
 `)};function Yv(i,t,e,n){let r=t?.252:.21,s=t?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(v,g)=>i.put(new Sr(g.map(([f,b])=>new Nt(b,f)),o),v,0,0,0,0,0,-ce/2),h=(v,g,f,b,T=0,m=0,y=8)=>{let _=m*cn(T),E=m*Pe(T);i.bar(v,g,[f,_,E],[b,_,E],y)};h(c,r-.006,-.128,.049,0,0,o),h(7827819,s*.88,.049,.061,0,0,o),h(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let d=t?5:e?12:8,p=t?12302512:e?11118498:1579292,x=t?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:e?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let v=0;v<d;v++){let g=v*ce*2/d,f=cn(g),b=Pe(g),T=(m,y,_)=>[y,m*f-_*b,m*b+_*f];for(let m=1;m<x.length;m++){let[y,_,E]=x[m-1],[C,S,M]=x[m];if(le(i,p,T(y,_,-E),T(C,S,-M),T(C,S,M),T(y,_,E)),!!n)for(let R of[-1,1]){let I=[T(y,_,E*R),T(C,S,M*R),T(C,S-.008,(M+.006)*R),T(y,_-.008,(E+.006)*R)],A=[I[3],I[2],T(C,S-.039,M*R),T(y,_-.039,E*R)];le(i,t?a:e?13420997:l,...R>0?I:I.reverse()),le(i,l,...R>0?A:A.reverse())}}n&&t&&le(i,l,T(.094,.114,-.005),T(.18,.146,-.004),T(.219,.147,0),T(.18,.146,.004),T(.094,.114,.005))}if(h(p,t?.067:.085,.064,e?.127:.11,0,0,n?24:12),h(l,.039,.108,.141,0,0,n?20:10),h(e?a:c,.031,.14,.148,0,0,n?20:10),n){let v=t?5:6;for(let g=0;g<v;g++){let f=(g+.5)*2*ce/v;h(c,.012,.108,.128,f,.053,8),h(a,.008,.128,.139,f,.053,6)}for(let g=0;g<24;g++){let f=g*ce/12;h(c,.005,.061,.062,f,s*.785,6)}}if(!t)for(let v=0;v<(n?24:12);v++){let g=v*2*ce/(n?24:12);h(l,.008,.151,.156,g,.19,6),n&&h(a,.0055,.156,.161,g,.19,6)}}function ff(i,t=!0,e=0,n=0){let r=e===2,s=e===1&&n===2,o=e?"race-"+e+"-"+s+"-"+t:i+(t?16777216:0);if(rf.has(o))return rf.get(o).clone();let a=new Te,l=Fe(),c=Fe(),u=Fe(),h=r?.244:.196,d=[[h,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[h,.128],[h,-.128]];l.put(new Sr(d.map(y=>new Nt(...y)),t?48:24),2697001,0,0,0,0,0,-ce/2);let p=(y,_,E)=>{let C=[],S=y.length;for(let A of[0,1])for(let[D,N]of y){let O=A?.87:1.04;D=_+(D-_)*O,N=E+(N-E)*O;let it=.448-.86*Math.max(0,Math.abs(D)-.027)**2-5*Math.max(0,D-.109)**2-.041*(1-A);C.push(D,it*cn(N/.44),it*Pe(N/.44))}let M=new jt,R=[];for(let A=0;A<S;A++){let D=(A+1)%S;R.push(A,D,S+D,A,S+D,S+A),A>1&&R.push(S,S+A-1,S+A)}M.setAttribute("position",new Xt(C,3)),M.setIndex(R);let I=M.toNonIndexed();return I.computeVertexNormals(),I},x=p(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),v=p(e===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),g=p([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),f=r?t?32:23:e===1?t?28:20:t?30:21;for(let y=0;y<f;y++){let _=y*2*ce/f;for(let E of[-1,1]){let C=_+(E===1?0:ce/f),S=(M,R,I)=>{let A=new He().setFromEuler(new yn(I,E<0?ce:0,0));u.put(M.clone(),R,0,0,0,A)};S(x,y%4===1?5260859:4340791,C),S(v,4209462,C+.058*E),t&&!(y%2)&&S(g,3617325,C-.035*E),(t||!(y%3))&&u.box(3552047,.153*E,.362*cn(C),.362*Pe(C),.018,e===1?.092:.068,e===1?.046:.032,C)}}if(e)Yv(c,r,s,t);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),t&&(c.put(new xe(.161,.009,6,36),1578777,.122,0,0,0,ce/2),c.put(new xe(.183,.013,6,36),3486258,.138,0,0,0,ce/2),c.put(new xe(.202,.006,6,44),Ie,.152,0,0,0,ce/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(bo,.094,[.096,0,0],[.125,0,0],16),c.bar(Ie,.048,[.125,0,0],[.162,0,0],12);for(let y=0;y<10;y++){let _=y*ce/5;if(c.box(4472376,.124,.13*cn(_),.13*Pe(_),.043,.134,.033,_),!!t){c.box(10062969,.147,.12*cn(_),.12*Pe(_),.007,.111,.009,_),c.bar(bo,.01,[.097,.121*cn(_+.29),.121*Pe(_+.29)],[.102,.121*cn(_+.29),.121*Pe(_+.29)],7);for(let E of[0,.5]){let C=_+E*ce/5;c.bar(14931911,.007,[.151,.196*cn(C),.196*Pe(C)],[.164,.196*cn(C),.196*Pe(C)],5)}}}if(c.put(new xe(.191,.02,t?6:4,t?36:20),i,.14,0,0,0,ce/2),t){l.put(new xe(.26,.006,4,36),6641740,.149,0,0,0,ce/2),l.put(new xe(.32,.005,4,36),5984840,.155,0,0,0,ce/2);for(let y=0;y<6;y++){let _=y*ce/3;c.bar(14538185,.011,[.126,.071*cn(_),.071*Pe(_)],[.151,.071*cn(_),.071*Pe(_)],6)}}}let b=cs(a,l,x0),T=u.finish(uf),m=b.geometry;return b.geometry=yo([m,T.geometry]),m.dispose(),T.geometry.dispose(),cs(a,c,Ni),rf.set(o,a),a.clone()}function f0(i,t,e,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],h;for(let[x,v,g,f,b,T]of u){let m=(M,R)=>[M*r,R,x],y=l?(x-.574)/1.153:-x-.753,_=(M,R)=>m(f+(v-f)*M,b+(g-b)*M+R),E=.27+.32*y,C=.11-.083*y,S=[m(f,b),_(E-C,.023),_(E,.028),_(E+.036,.033),_(.721,.033),m(v-.044,g+.008),m(v-.016,g-.006),m(v+.002,g-.033),m(v+.006,T+.036),m(v+.003,T),m(v-.036,T-.012),m(f-.015,T-.014)];if(h){let M=[s,re,o===2?Ht:16378313,s,s,s,s,Qe,Re,re,Re,re];for(let R=0;R<S.length;R++){let I=(R+1)%S.length;le(i,M[R],h[R],S[R],S[I],h[I])}t.bar(Ht,.011,h[9],S[9],6),t.bar(o===2?Ie:16444624,.005,h[7],S[7],5),(l||y<.87)&&t.bar(Ht,.007,h[4],S[4],6)}else le(i,Qe,...S);if(t.bar(Ie,.01,m(v-.006,T+.032),m(v+.012,T+.032),6),y>.16&&y<.94){let[M,R,I]=S[4];t.bar(bo,.016,[M,R-.004,I],[M,R+.003,I],9),t.bar(Ie,.009,[M,R+.002,I],[M,R+.009,I],6)}h=S}if(le(i,s,...h),!l){le(i,Re,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let d=1.754;le(i,re,[r*.462,1.209,d],[r*.77,1.253,d],[r*.961,1.231,d],[r*.922,1.092,d],[r*.682,1.029,d],[r*.46,1.107,d]),e.box(Re,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let p=(x,v,g,f,b=.014,T=16720138)=>n.bar(T,b,[x*r,v,d+.01],[g*r,f,d+.01],7);if(p(.542,1.169,.898,1.202,.019),p(.898,1.202,.881,1.129,.018),a)p(.881,1.128,.716,1.077);else for(let x=0;x<4;x++)p(.65+.054*x,1.106+.005*x,.69+.054*x,1.11+.005*x,.011);for(let x=0;x<9;x++)n.box(16756096,r*(.566+.038*x),1.171+.00355*x,d+.03,.028,.009,.006,0,0,r*.096);p(.929,1.203,.912,1.149,.009,16747560),t.bar(Ht,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),t.bar(Ht,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function v0(i){if(sf.has(i))return sf.get(i).clone();let t=new Te,e=Fe(),n=Fe(),r=Fe(),s=Fe(),o=i===2?15857147:kr[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,h=a?.64:.55,d=a?.774:.752,p=qv(i,o);e.box(Re,0,.56,-.127,1.13,.25,2.64),e.box(Ht,0,.424,-.12,.94,.04,2.74),e.box(Qe,0,.823,.14,1.39,.446,1.53),e.box(re,0,.965,-.713,1.32,.22,.39),e.box(bo,0,.837,.985,.891,.498,.83),e.bar(Ht,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(Ht,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(Ht,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(Ht,0,.579,1.447,.53,.367,.43),e.box(bo,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let m of[-1,1]){let y=m*d,_=m*c;f0(r,n,e,s,m,o,i,a,!1),i!==2&&f0(r,n,e,s,m,o,i,a,!0),le(r,9998985,[0,.391,-1.327],[m*.46,.409,-1.344],[m*.367,.619,-1.879],[0,.618,-1.901]),n.bar(Ie,.014,[m*.371,.618,-1.882],[0,.618,-1.908],8);for(let A=0;A<3;A++){let D=m*(.056+.112*A);n.bar(Ht,.014,[D,.597,-1.85],[D,.59,-1.871],6),n.bar(Ra,.01,[D,.59,-1.87],[D,.582,-1.879],6),e.bar(Re,.02,[D,.568,-1.785],[D,.506,-1.642],7)}for(let A=0;A<7;A++)n.box(7829881,m*(.021+A*.045),.798,-1.794,.008,.226,.008);le(r,Ht,[0,.384,1.351],[m*.384,.414,1.26],[m*.273,.521,1.796],[0,.508,1.808]),le(r,Qe,[0,.508,1.808],[m*.273,.521,1.796],[m*.406,.641,1.776],[0,.692,1.796]),le(r,8682608,[0,.478,1.811],[m*.243,.497,1.81],[m*.34,.588,1.828],[0,.591,1.836]);for(let A=0;A<3;A++){let D=m*(.047+A*.081);n.bar(Re,.024,[D,.541,1.811],[D,.548,1.832],8),n.bar(14538690,.012,[D,.541,1.832],[D,.545,1.838],6)}n.bar(Ht,.033,[m*.396,.61,1.843],[m*.58,.785,1.716],10),n.bar(Ht,.033,[m*.578,.782,1.72],[m*.578,.877,1.407],10),e.box(bo,m*.217,.601,1.85,.089,.097,.072),n.bar(Ie,.019,[m*.157,.604,1.895],[m*.281,.604,1.895],8),e.put(new xe(.054,.013,6,16),i===2?15832074:14233612,m*.219,.551,1.892,.111);for(let A=0;A<3;A++)e.box(Re,.111*m,.677+.021*A,1.809,.195,.012,.023);n.bar(Ht,.034,[.799*m,.502,-.714],[.799*m,.502,.718],8);for(let A of[-.737,.737])n.bar(Ht,.031,[.802*m,.503,A],[.613*m,.527,A*1.103],8);e.bar(re,.045,[y*.77,.52,-.882],[y,.53,.869]),e.bar(3618362,.036,[y,.537,-.96],[y,.538,.83]),e.bar(re,.035,[y,1.09,-.957],[_,l,u]),e.bar(re,.033,[_,l,u],[_,l,h]),e.bar(re,.035,[_,l,h],[y,.78,.76]),e.bar(re,.032,[_,l,h],[y*.84,1.11,1.415]),e.bar(re,.026,[_,l,h],[-_,1.017,.582]),e.bar(re,.021,[y,1.017,-.76],[y,1.15,.602]),e.bar(re,.024,[y*.82,1.196,.66],[y*.68,1.13,1.542]),le(r,o,[y,.583,-.711],[y,.58,.572],[y,1.204,.735],[y,1.051,-.843]),le(r,2763564,[y,.58,-.72],[y,.58,.592],[y*.71,.43,.73],[y*.71,.43,-.53]),le(r,re,[y,1.06,-.83],[y,1.211,.742],[y*.82,1.113,.642],[y*.82,1.025,-.794]),le(r,Qe,[y,.59,.56],[y,1.206,.742],[y*.79,1.049,1.47]),h0(t,p,y+m*.004,.876,-.029,1.129,.469,m*ce/2);for(let A=0;A<4;A++)n.bar(Ra,.012,[y,.623,A*.335-.58],[y+m*.018,.623,A*.335-.58],6);let E=(A,D)=>{let N=c+(d-c)*D,O=u+(h-u)*A;return[N*m,l-.006-(l-1.071-A*.123)*D,O+(A*.732+(1-A)*-.915-O)*D]};for(let A=1;A<8;A++)e.bar(2500136,.01,E(A/8,0),E(A/8,1),5);for(let A=1;A<5;A++)e.bar(2434087,.011,E(0,A/5),E(1,A/5),5);e.bar(re,.025,[y,1.204,.713],[y*.896,l-.018,h]),e.bar(re,.032,[y,1.07,-.92],[y,1.084,-.756]),e.bar(re,.023,[y*.862,.869,1.152],[y,1.193,.591]),le(r,Qe,[y,.673,.561],[m*.795,1.22,.691],[m*.886,1.18,.928],[m*.807,.94,.861]);for(let A=0;A<4;A++)n.bar(Ht,.015,[m*(.776+A*.006),.919+A*.065,.638],[m*(.812+A*.021),.983+A*.065,.841],5);let C=a?.882:1.002;le(r,o,[0,1.113,-.894],[y*.85,1.152,-.898],[y*.91,C+.036,-1.72],[0,C,-1.79]),le(r,o,[y*.85,1.152,-.898],[y*.91,C+.036,-1.72],[.594*m,C+.055,-1.709],[.595*m,1.17,-.911]),le(r,re,[0,1.124,-.903],[m*.235,1.143,-.9],[m*.163,C+.033,-1.71],[0,C+.022,-1.8]),le(r,re,[y*.91,C+.036,-1.72],[0,C,-1.79],[0,C-.158,-1.783],[y*.91,C-.121,-1.741]),e.bar(re,.023,[0,1.103,-.909],[y,1.132,-.9]),le(r,Qe,[y*.845,1.152,-.898],[m,1.135,-1.084],[y,.599,-.691],[y,1.05,-.84]),le(r,Qe,[y*.92,C+.036,-1.72],[m*.36,C,-1.795],[m*.31,.658,-1.789],[m*.685,.867,-1.747]);let S=(A,D)=>[A*m,C+D,-1.855+.095*A];le(r,Re,S(.368,-.046),S(.81,.069),S(.761,-.038),S(.484,-.154)),n.bar(Ht,.015,S(.368,-.046),S(.81,.069),7),e.box(Re,.591*m,C-.043,-1.729,.39,.124,.113,0,.109*m,.27*m),n.bar(Ht,.018,[.396*m,C-.139,-1.825],[.793*m,C-.037,-1.786],9);for(let A=0;A<3;A++){let D=.555+A*.084;e.bar(6314326,.03,[m*D,C-.073+A*.022,-1.764],[m*D,C-.073+A*.022,-1.803+.009*A],10),s.bar(16774874,.019,[m*D,C-.072+A*.022,-1.803+.009*A],[m*D,C-.072+A*.022,-1.812+.009*A],9)}let M=Math.atan((1.113-C)/.896),R=(A,D,N)=>[m*A,1.112-(1.113-C)*D+N,-.896-.894*D];e.bar(Ht,.014,R(.572,.03,.042),R(.591,.936,.037),7);for(let A of[.13,.802])n.bar(Ie,.028,R(.498,A,.027),R(.498,A,.037),12),e.bar(Re,.017,R(.498,A,.036),R(.498,A,.042),10);e.box(re,...R(.372,.456,.025),.184,.029,.319,-M);for(let A=0;A<5;A++)n.box(Ht,...R(.372,.323+.066*A,.048),.16,.012,.041,-M-.358);if(s.bar(Er,.011,S(.41,-.05),S(.758,.04),7),s.bar(Er,.009,S(.759,.04),S(.724,-.027),7),s.bar(Er,.009,S(.424,-.056),S(.489,-.124),7),le(r,re,R(.537,.1,.057),R(.554,.83,.055),R(.272,.96,.045)),le(r,Er,R(.497,.742,.057),R(.527,.794,.058),R(.281,.96,.047)),e.bar(Ht,.037,[m*.529,.636,-1.816],[m*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?Er:Ht,.043,[m*.62,.59,-1.79],[m*.44,.93,-1.95],9),n.bar(i===2?Er:Ht,.043,[m*.44,.93,-1.95],[0,.93,-1.95],9),e.put(new xe(.054,.014,6,13),15216141,m*.271,.59,-1.91,-.12)),i===1)for(let A=0;A<5;A++){let D=.425+.077*A;n.bar(Ht,.014,[m*D,C-.186+.027*A,-1.846],[m*(D+.05),C+.012+.026*A,-1.838],5)}i===3&&(le(r,16775391,[m*.04,1.138,-.903],[m*.17,1.153,-.9],[m*.129,C+.049,-1.71],[m*.033,C+.034,-1.791]),n.bar(Ie,.04,[y*1.11,.571,-.705],[y*1.11,.55,.753],8)),e.bar(Re,.021,[0,1.148,-.913],[d*m,1.148,-.913]),n.bar(Ht,.012,[m*.54,1.15,-.938],[m*.33,1.224,-.887]),e.bar(Re,.013,[m*.063,1.172,-.915],[m*.64,1.273,-.845],6),e.bar(re,.017,[y,1.22,-.638],[y*1.22,1.29,-.71]),e.box(Re,y*1.226,1.292,-.71,.161,.106,.09,0,-m*.214),n.box(Ra,y*1.226,1.292,-.661,.125,.08,.01,0,-m*.214),e.box(1448734,.361*m,1.12,.287,.46,.739,.163,-.15),e.box(o,.361*m,1.32,.384,.272,.456,.025,-.15),e.box(re,.365*m,1.131,.047,.42,.423,.311),e.put(new Ye(.166,16,12),m>0?Ht:Qe,.345*m,1.407,.031),e.put(new Ye(.168,16,3,0,ce*2,.89,.184),o,.345*m,1.407,.031),n.put(new Ye(.169,16,3,0,ce*2,1.87,.087),Ie,.345*m,1.407,.031),e.box(Qe,.345*m,1.329,-.088,.179,.067,.114,.14),n.put(new Ye(.17,16,5,-.16,ce+.32,1.12,.67),2699835,.345*m,1.407,.031,0,ce,0);for(let A of[-1,1])e.bar(A===1?o:Qe,.048,[m*.347+A*.16,1.274,.017],[m*.347+A*.137,1.141,-.382]);let I=new Hn([new Cr(m*.321,.773,1.633),new Cr(m*.539,.811,1.691),new Cr(m*.62,1.16,1.412),new Cr(m*.568,1.321,1.104)]);e.put(new wr(I,14,.017,5,!1),2632493,0,0,0);for(let A=0;A<3;A++){let D=I.getPoint(A*.27+.24),N=I.getTangent(A*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,D.clone().sub(N).toArray(),D.clone().add(N).toArray(),6)}e.bar(921876,.019,[y,1.046,-.826],[y,1.202,.737],8);for(let A of[-.64,.59]){n.box(Ht,y+m*.008,.813,A,.032,.171,.073);for(let D of[.762,.867])n.bar(Ie,.011,[y,D,A],[y+.029*m,D,A],6)}n.bar(9276035,.061,[y,1.121,.568],[y+.016*m,1.121,.568],14),e.bar(1645596,.043,[y+.016*m,1.121,.568],[y+.022*m,1.121,.568],12),n.box(8750212,y+.026*m,1.121,.568,.018,.013,.058);for(let A=0;A<6;A++){let D=A*.052;n.bar(A%2?11707281:7362629,.083,[m*(.336+D*.1),.87+D*.155,1.445+D],[m*(.338+D*.1),.873+D*.155,1.464+D],12)}for(let A=0;A<4;A++){let D=A*ce/2+.785;n.bar(15720647,.007,[m*.375+.078*cn(D),.931+.077*Pe(D),1.856],[m*.377+.078*cn(D),.934+.077*Pe(D),1.883],5)}n.bar(Ht,.061,[m*.414,.497,.417],[m*.62,.497,.417],10),n.bar(Ie,.024,[m*.616,.497,.417],[m*.65,.497,.417],6);for(let A of[-1,1]){let D=A*(a?1.37:1.327),N=D+A*.136,O=A<0?1.043:1.167;e.bar(re,.053,[m*.424,.666,D],[m*.538,O,N],8),n.bar(Ht,.036,[m*.53,O,N],[m*.675,O,N],9),n.bar(Ie,.022,[m*.676,O,N],[m*.703,O,N],6);for(let it of[-1,1])n.bar(Ht,.041,[m*.177,.462,D+.173*it],[m*.378,.685,D+.174*it],7)}n.bar(12956826,.046,[m*.563,.907,1.146],[m*.555,1.403,1.083],10);for(let A of[.965,1.35])e.box(re,.558*m,A,1.114,.122,.04,.13);e.bar(2697516,.03,[m*.53,.636,1.592],[m*.48,1.192,1.799]),e.bar(2697516,.03,[m*.421,1.162,1.807],[m*.413,1.36,1.04]),e.bar(re,.026,[m*.45,1.156,1.397],[m*.48,1.155,1.79]),n.bar(Ht,.03,[m*.223,.587,1.708],[m*.46,1.18,1.831]),n.bar(10718064,.079,[m*.327,.855,1.358],[m*.377,.934,1.862],14),n.bar(Ra,.084,[m*.372,.929,1.826],[m*.377,.935,1.874],14),n.put(new xe(.078,.01,7,22),13351330,.377*m,.936,1.877,-.143,.077*m),e.bar(197638,.07,[m*.376,.935,1.871],[m*.378,.937,1.88],22)}let x=Fe();le(x,7574687,[-d,1.135,-.928],[d,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let v=x.finish(new ue({vertexColors:!0,side:de,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,v.material.onBeforeCompile=m=>{Mo(m,"3.8"),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},t.add(v),e.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),e.bar(Re,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),e.put(new xe(.156,.017,7,24),Ht,-.356,1.184,-.39,-.395),e.bar(Ht,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),e.box(Qe,0,1.203,-.715,1.323,.127,.163,-.247);for(let m of[-1,1])e.bar(11352092,.026,[m*.327,1.338,.349],[m*.327,1.105,.577]),e.box(o,m*.259,.668,-1.877,.103,.037,.062),e.box(re,m*.259,.661,-1.902,.047,.022,.031);e.box(Re,0,.796,-1.724,.756,.304,.126);for(let m=0;m<5;m++)n.box(Ht,0,.695+.052*m,-1.795,.671,.016,.022);e.bar(re,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),e.bar(re,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),e.bar(re,.035,[-c,l,u],[c,l,u]),e.bar(re,.032,[-c,l,h],[c,l,h]),e.bar(re,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),e.bar(re,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let m of[-1,1]){n.put(new xe(.179,.012,5,22),8880765,m*.245,1.365,.812);for(let y=0;y<8;y++){let _=y*ce/4;e.box(Ht,m*.245+.105*cn(_),1.365+.105*Pe(_),.801,.131,.052,.023,0,0,_+.29)}n.bar(2960946,.05,[m*.245,1.365,.81],[m*.245,1.365,.837],9)}e.box(Qe,0,1.362,.659,1.012,.556,.192,.104);for(let m=-8;m<=8;m++)n.box(Ht,m*.057,1.356,.77,.01,.478,.018,.104);for(let m=-4;m<=4;m++)e.box(Re,0,1.36+.051*m,.784+.005*m,.956,.018,.014);e.box(re,0,l-.115,.701,1.285,.102,.061);for(let m of[-1,1])e.bar(re,.026,[c*m,l,h],[.593*m,l-.106,.701]),n.bar(Ht,.016,[c*m,l,h],[.591*m,l-.233,.692]);e.box(Qe,0,l-.044,(h+.701)/2,1.238,.115,.712-h);for(let m=-8;m<=8;m++)n.box(Ht,.065*m,l-.043,.715,.049,.014,.026);if(i===2&&e.box(re,0,l-.209,.711,1.129,.128,.036),a)for(let m of[-1,1])s.box(16719893,.489*m,l-.11,.737,.214,.065,.021),s.box(16759393,.283*m,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let m=-9;m<=9;m++)s.box(16747888,m*.059,l-.121,.752,.042,.017,.009)}let g=ff(o),f=a?.521:.239,b=a?1.51:1.659;g.rotation.set(f,0,ce/2),g.position.set(0,1.363,b),t.add(g);for(let m of[-1,1]){let y=i===0?14907172:i===2?15247927:o,_=(S,M,R)=>[S*m,1.363+M*cn(f)-R*Pe(f),b+M*Pe(f)+R*cn(f)],E=[m*.188,1.197,b-.464];for(let S of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*m,.956,1.806]]){let[M,R,I]=E,[A,D,N]=S;n.box(y,M,(R+D)*.5,(I+N)*.5,.053,.012,Math.hypot(D-R,N-I)+.005,Math.atan2(R-D,N-I)),e.box(2631204,M+m*.013,(R+D)*.5,(I+N)*.5,.006,.014,Math.hypot(D-R,N-I)+.005,Math.atan2(R-D,N-I)),E=S}let C=_(.183,.183,.221);n.box(Ht,...C,.077,.028,.097,f);for(let S of[.179,.255])n.box(Ie,..._(.183,.208,S),.087,.015,.019,f);n.box(14140075,..._(.183,.215,.217),.036,.015,.057,f),n.bar(Ht,.026,[.277*m,1.151,b-.217],[.277*m,1.171,b+.221],8),n.bar(Ht,.022,[.277*m,1.171,b+.221],[m*.144,.942,1.791],8)}let T=cu(512,214,(m,y,_)=>{m.fillStyle="#191c1c",m.fillRect(0,0,y,_),m.fillStyle="#f7f1dc",m.font="italic 1000 195px sans-serif",m.textAlign="center",m.fillText("T"+d0[i],y/2,178,459);let E=m.createLinearGradient(0,37,0,_);E.addColorStop(0,"#9b6b3e00"),E.addColorStop(1,"#8e5831ac"),m.fillStyle=E,m.fillRect(0,0,y,_),m.fillStyle="#dfab6c80";let C=191;for(let S=0;S<1985;S++)C=C*16807%2147483647,m.fillRect(C%y,_-(C%186)**2/187,1+S%4,2);for(let S of[17,y-17])for(let M of[17,_-17])m.fillStyle="#b8b1a7",m.beginPath(),m.arc(S,M,8,0,2*ce),m.fill()});e.box(re,0,.853,1.787,.495,.223,.085),h0(t,T,0,.857,1.834,.472,.197),e.box(Re,0,l+.004,(u+h)/2,c*2+.055,.035,h-u+.14),e.box(o,0,l+.035,(u+h)/2,c*2+.033,.029,h-u+.148);for(let m of[-1,1]){let y=[m*(c+.016),l+.049,u-.074],_=[m*(c+.016),l+.049,h+.074],E=[m*(c+.045),l+.011,u-.068],C=[m*(c+.045),l+.011,h+.068];le(r,o,y,_,C,E),n.bar(Ht,.01,E,C,7);for(let S=0;S<4;S++){let M=u+S*(h-u)/3;n.bar(Ie,.01,[m*(c-.014),l+.049,M],[m*(c-.014),l+.055,M],6)}}for(let m of[-1,1])e.box(Qe,m*(c-.072),l+.051,(u+h)/2,.087,.009,h-u+.145),e.box(16181710,m*(c-.133),l+.051,(u+h)/2,.015,.006,h-u+.145),le(r,re,[m*.41,l+.053,.453],[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[m*.385,l+.054,-.341]),le(r,Ht,[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),e.box(Re,m*.49,l-.141,.71,.262,.153,.044);e.box(Re,0,l+.064,.161,.58,.083,.744),e.box(Re,0,l+.084,.557,.536,.098,.078);for(let m=0;m<4;m++)n.box(Ht,0,l+.061+m*.023,.598,.506,.011,.023,.412);e.box(re,0,l+.104,-.285,.492,.07,.157);for(let m of[-1,1]){n.bar(Ht,.043,[m*.122,l+.124,.038],[m*.122,l+.124,-.637],10);for(let y of[-.573,-.479,-.39])n.bar(Ie,.048,[m*.122,l+.124,y],[m*.122,l+.124,y+.031],8);e.bar(Re,.033,[m*.122,l+.124,-.635],[m*.122,l+.124,-.641],8)}e.box(Re,0,l-.042,u-.114,1.083,.123,.127),n.bar(Ht,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let m=0;m<6;m++){let y=(m-2.5)*.176;n.box(Ht,y,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,y,l-.042,u-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(i===0?16770197:Er,y+_*.044,l-.042,u-.198,.033,.048,.011)}if(e.bar(Re,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let _=0;_<4;_++){let E=(_-1.5)*.268;e.bar(Re,.131,[E,l+.149,u+.048],[E,l+.149,u-.128],16),n.bar(Er,.129,[E,l+.149,u-.129],[E,l+.149,u-.148],16),s.bar(16772036,.108,[E,l+.149,u-.148],[E,l+.149,u-.157],16)}let m=Fe(),y=15199730;for(let _ of[-1,1]){le(m,y,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),le(m,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),le(m,y,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),le(m,Ie,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),e.box(Re,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let E=-3;E<=3;E++){let C=.699+.043*E;s.box(16738120,_*C,1.216-.0044*E,1.795,.033,.037,.011,0,0,-_*.103)}for(let E of[1.078,1.337,1.587])n.bar(Ht,.012,[_*.937,1.196,E],[_*.991,1.196,E],6);m.bar(y,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),m.bar(y,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),m.bar(y,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),m.bar(y,.028,[_*.684,l-.083,.71],[_*.541,1.297,1.561],10),m.bar(y,.034,[_*.692,l+.024,u],[_*.66,l+.036,h+.11],10),e.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let E of[-1,1])m.bar(y,.021,[_*.809,.561,E*.698],[_*.798,1.071,E*.718],8)}m.bar(y,.054,[-.364,.63,1.832],[.364,.63,1.832],14),m.bar(y,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),m.box(y,0,l+.018,.649,1.379,.061,.161),cs(t,m,Pa)}if(i===4){for(let m of[-1,1])n.bar(Ht,.026,[m*.554,1.212,1.131],[m*.643,1.899,1.533],8),n.bar(Ht,.021,[m*.552,1.302,1.582],[m*.643,1.887,1.533],7),e.box(Qe,m*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,m*.974,1.944,1.571,.031,.029,.298,-.176);e.box(Qe,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return cs(t,e,hf),cs(t,n,m0),cs(t,r,i===2?Pa:g0),cs(t,s,lu),sf.set(i,t),t.clone()}var af=new Map;function Zv(i,t){let e=i+(t?16777216:0);if(af.has(e))return af.get(e);let n=Fe(),r=Fe(),s=Fe(),o=Fe(),a=Fe(),l=[],c=t?144:72,u=9;for(let x=0;x<=c;x++){let v=x/c,g=v+.036*Pe(v*ce)-.012*Pe(2*ce*v),f=v*u*2*ce;l.push(new Cr(.069*cn(f),.117+.737*g,.069*Pe(f)))}let h=new kt(i).multiplyScalar(1.47);n.put(new wr(new Hn(l),c,.0165,t?7:5,!1),h,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let x of[.075,.846])n.bar(2631722,.088,[0,x,0],[0,x+.047,0],10),n.bar(16768170,.089,[0,x+.015,0],[0,x+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let x of[.059,.274,.321])a.bar(3882049,.055,[0,x,0],[0,x+.019,0],10);a.bar(Ie,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let d=(x,v,g,f)=>a.bar(f,g,[.12,x,0],[.12,x+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),d(.038,.293,.038,h),d(.072,.036,.041,Qe),d(.131,.124,.0395,15984335),d(.173,.019,.041,Ie),d(.292,.034,.042,Qe),d(.331,.014,.031,Ie),d(.345,.021,.015,i),a.bar(Ie,.014,[0,.033,0],[.12,.033,0],8);for(let x of[-1,1])r.bar(8618627,.036,[0,0,x*.184],[0,1,0],7),r.bar(Ie,.039,[0,0,x*.184],[0,.135,x*.159],7),s.bar(10197134,.027,[0,0,x*.156],[0,1,0],7),s.bar(h,.034,[0,.72,x*.044],[0,.91,x*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let x=0;x<5;x++)r.bar(2630954,.069,[0,.515+x*.061,0],[0,.569+x*.061,0],8,.045);r.bar(Ie,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(Ht,.042,[0,.84,-.128],[0,.84,.128],8);for(let x of[-1,1])r.bar(Ie,.026,[0,.84,.115*x],[0,.975,.012*x],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(Ie,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(Ht,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let x of[-1,1])o.box(h,.036*x,.59,0,.004,.46,.036);for(let x of[-1,1])o.box(8815225,0,.502,.052*x,.093,.876,.014);for(let x of[.045,.944])o.bar(Ht,.064,[-.056,x,0],[.056,x,0],8);let p=[r.finish(Ni),s.finish(Ni),n.finish(cf),a.finish(cf),o.finish(m0)];for(let x of p)x.castShadow=!0;return af.set(e,p),p}function Jv(i,t){let[e,n,r]=t===2?[.133,.805,2.105]:t===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new Pi(.282,.282,2.52,16).rotateX(ce/2).translate(c*e,n,r+1.11),h=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new ee(h,1)),u}),o=yo(s);for(let c of s)c.dispose();let a=new ge({transparent:!0,side:mi,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
   attribute float sideSign;
   varying vec4 jet;
   varying vec3 ray;
   void main(){
    float d=sideSign;
    jet=vec4(position-vec3(${e}*d,${n},${r}),d);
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
   }`}),l=new $t(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function $v(){let t=new Float32Array(57),e=new Float32Array(19),n=new jt;n.setAttribute("position",new ee(t,3).setUsage(Ce)),n.setAttribute("phase",new ee(e,1).setUsage(Ce));let r=new ge({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Jr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Dt((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let h=0;h<19;h++){let d=e[h]=(o*1.12+h/19)%1,p=.39+Pe(12.39*h)*(.021+d*.35);t[h*3]=p+Pe(o*3)*d*.25,t[h*3+1]=1.08+d*(1.67+.48*Pe(h*35.81)),t[h*3+2]=1.85+d*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var df=new ue({vertexColors:!0,metalness:.4,roughness:.136,side:de});df.onBeforeCompile=i=>Mo(i,".65");var Kv=[v0,r0,s0,o0],lf=new Map;function jv(i,t){if(!i)return v0(t);let e=i*5+t;if(!lf.has(e)){let n=Kv[i](t,{kit:Fe,metal:Ni,paint:hf,lacquer:g0,nickel:Pa,rubber:uf,bulb:lu,glass:df,tire:ff});lf.set(e,n)}return lf.get(e).clone()}function y0(i,t=!1,e=null,n=0,r=!1){let s=ys.includes(e)?e:ys[qa[n][i]];Hv(t);let o=new Te,a=jv(n,i),l=[],c=[],u=.448,h=i===2?15857147:kr[i].color,d=n===3?nf(i):i===1||i===3?1.37:1.327;o.add(a);let p=Yp(a,n,i,Fe,df,lu);for(let S of[-1,1]){for(let D of[-d,d]){let N=ff(h,t,n,i),O=Zv(s,t),[it,H,ct,ft,K]=O.slice(0,D<0?4:5).map(j=>j.clone());ft.scale.x=S,N.position.set(S*.93,u,D),N.rotation.y=S<0?ce:0,N.name=(D<0?"front":"rear")+(S<0?"-left":"-right"),ct.name=N.name+"-spring",l.push({w:N,d:S,z:D,lower:it,upper:H,spring:ct,sleeve:ft,blade:K}),o.add(N,it,H,ct,ft),K&&o.add(K)}let M=Fe();M.box(6579558,0,0,0,.082,.137,1.199),M.box(11247245,.046*S,-.066,0,.048,.033,1.187);for(let D of[-1,1])for(let N of[.16,.35,.547])M.bar(Ie,.012,[.053*S,.048,D*N],[.071*S,.048,D*N],6);for(let D=-1;D<=1;D++)M.box(Ht,.035*S,0,D*.508,.054,.139,.086);M.box(n?s:h,.051*S,0,0,.027,.037,.85);let R=M.finish(Wv),I=Fe();R.castShadow=!0;for(let D of[-1,1])I.bar(Ra,.027,[0,0,.38*D],[S,0,.38*D]);let A=I.finish(Ni);R.position.set(S*.791,.633,0),A.position.set(S*.544,.635,0),A.scale.x=.25,c.push({head:R,shaft:A,d:S}),a.add(R,A)}let x=r?{update(){},dispose(){}}:t0(o,a,n,Fe,hf),v=Jv(t,n);n===3&&i===2&&(v.position.y=.714*(.927-1)),a.add(v),v.visible=!1;let g=$v();o.add(g.points);let f=i===1||i===3?1.697:i===2?1.894:1.783,b=Fe();for(let S of[-1,1])b.bar(16777215,.014,[S*.719,.629,1.59],[S*.719,1.202,1.55]),b.bar(16777215,.018,[S*.738,1.245,.709],[S*.671,f-.038,.605]),b.box(16777215,.859*S,.62,0,.011,.025,1.002);b.box(16777215,0,f-.028,.728,1.305,.033,.016);let T=b.finish(new Ee({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:Un}));n===2&&T.scale.set(1.1,.88,1.12),T.visible=!1,a.add(T);let m=c0(a,l,u),y=0,_=!1,E=1.8,C=0;return{group:o,tires:l,dispose(){for(let{head:S,shaft:M}of c)S.geometry.dispose(),M.geometry.dispose();x.dispose();for(let S of[v,g.points,T])S.geometry.dispose(),S.material.dispose();o.clear()},update(S,M){o.position.set(S.x,S.y,-S.s),o.rotation.set(S.pitch,-S.yaw,S.roll,"YXZ"),y+=M,S.shield>1&&!S.out&&(_=!0),(!S.shield||S.out)&&(_=!1),S.ram>C+.01&&(E=S.fury?.72:1.8),C=S.ram,T.visible=!!(_||S.fury||S.hit>.28)&&!S.out,T.visible&&(T.material.color.setHex(S.hit>.28?16751927:S.fury&&(!_||Pe(y*5)>0)?16724e3:2018047),T.material.opacity=.76+.21*Pe(y*9.5)),p(S.hp,y,S.v),g.update(S,M),m(S,M);for(let{head:R,shaft:I,d:A}of c){let D=S.dir===A&&S.ram>E-.46?2.6*Pe((E-S.ram)*6.82):0;R.position.x=A*(.791+D),I.scale.x=.251+D}if(v.visible=!!S.boost&&!S.out,v.visible){let R=v.material.uniforms;R.time.value=y,R.thrust.value=.86+.26*Dt(S.v/78,0,1)+(S.nitro>0?.12:0)}x.update(S,M)}}}var{sin:Rr,cos:us,PI:pf,max:FM,min:Qv}=Math,uu=2*pf;function ty(i){let t=Fe(),e=2499110,n=16747275,r=9865850;t.put(new Ye(.249,16,12),e,0,0,0);for(let a of[-1,1]){t.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),t.bar(e,.103,[0,.223*a,0],[0,.26*a,0],10),t.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),t.put(new xe(.198,.023,6,16),n,0,a*.155,0,pf/2);for(let l=0;l<10;l++){let c=l*uu/10;t.box(l%2?n:13127692,.235*Rr(c),.069*a,.235*us(c),.126,.113,.039,0,c,0)}}t.put(new xe(.248,.012,6,16),16771968,0,0,0,pf/2);let s=new ue({vertexColors:!0,roughness:.36,metalness:.32}),o=new on(t.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Ce),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function ey(i){let t=new ti().copy(new Ue(2,2)),e=2600,n=d=>{let p=new sn(new Float32Array(e*4),4);return p.setUsage(Ce),t.setAttribute(d,p),p},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new ge({transparent:!0,depthWrite:!1,side:de,vertexShader:`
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
   }`}),l=new $t(t,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(d,p,x,v,g,f,b,T,m){c>=e||T<.01||(r.setXYZW(c,d,p,x,b),s.setXYZW(c,v,g,f,T),o.setXYZW(c++,m.r,m.g,m.b,1))}function h(){if(l.visible=c>0,t.instanceCount=c,c)for(let d of[r,s,o])d.clearUpdateRanges(),d.addUpdateRange(0,c*4),d.needsUpdate=!0;c=0}return{segment:u,flush:h}}function _0(i){let t=ty(i),e=new _e,{segment:n,flush:r}=ey(i),s=new kt(16738568),o=new kt(16760103),a=new kt(8659455),l=new kt(11953663);function c(x,v){let g=x.tx-x.ox,f=x.ty-x.oy,b=x.ts-x.os,T=x.ox+v*g,m=x.oy+v*f+20*v*(1-v),y=-x.os-v*b;e.position.set(T,m,y),e.rotation.set(13*v,7*v+x.i,9*v),e.updateMatrix(),t.setMatrixAt(t.count++,e.matrix);let _=T,E=m,C=y;for(let M=1;M<=15;M++){let R=v-M*.009;if(R<0)break;let I=x.ox+R*g,A=x.oy+R*f+20*R*(1-R),D=-x.os-R*b;if(n(_,E,C,I,A,D,.25-.009*M,1-M/16,M<5?o:s),M%2===0){let N=R*54+x.i;n(I,A,D,I+Rr(N)*.2,A+.22*us(N),D+.27,.048,1-M/16,o)}_=I,E=A,C=D}let S=1.24+2*(1-v);for(let M=0;M<=36;M++){let R=uu*(M/36+v*.19),I=x.tx+S*Rr(R),A=-x.ts+S*us(R),D=yt(I,-A)+.13;M%9>0&&n(_,E,C,I,D,A,.12,.66+.24*Rr(v*35),s),_=I,E=D,C=A}}function u(x,v){let g=25*(1-(1-v)**2),f=1-v*v,b,T,m;for(let y=0;y<=88;y++){let _=uu*y/88,E=x.ox+g*Rr(_),C=-x.os+g*us(_),S=yt(E,-C)+.43+.21*us(23*_+v*39)+.12*Rr(33*_-v*27);y&&(n(b,T,m,E,S,C,.44,f,a),n(b,T+.18,m,E,S+.18,C,1.79,f*.21,l)),b=E,T=S,m=C}}function h(x,v,g){let f=Math.floor(v*21)+x.i*107;for(let b=0;b<3;b++){let T,m,y;for(let _=0;_<=10;_++){let E=f*19+_*9+b*8,C=1.37+.21*us(E*5.54),S=_/10*2.74+b*uu/3+f,M=x.x+Rr(S)*C,R=-x.s+us(S)*C*1.46,I=x.y+1.27+.69*Rr(E*4.31);_&&n(T,m,y,M,I,R,.116,g,b===2?l:a),T=M,m=I,y=R}}}function d(){t.visible=!1,t.count=0,r()}function p(x,v,g){t.count=0;for(let f of x.list){if(f.jam>0&&!f.out&&!f.reboot&&h(f,x.t,Qv(1,f.jam*4)),!f.used)continue;let b=x.t-f.useT;b>=0&&b<.8&&(f.used===1&&t.count<10&&c(f,Dt(b/.8,0,1)),f.used===2&&b<.6&&u(f,b/.6))}t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0),r()}return d(),{update:p,reset:d}}var{sin:La,cos:mf,max:b0,min:ny,exp:iy}=Math;function ry(i){let t=[],e=[];function n(s,o,a,l,c){t.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)e.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+b0(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*La(c),.55*mf(c)-.36+l,a+(o===12?La(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,h]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),h)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*La(a*.92);t.push(...l,0,-.06*s,0,...c);for(let h=0;h<3;h++)e.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new jt;return r.setAttribute("position",new Xt(t,3)),r.setAttribute("color",new Xt(e,3)),r.computeVertexNormals(),r}function M0(i){let t=new ue({vertexColors:!0,side:de,metalness:.65,roughness:.38}),e=[1,2,10,14].map((d,p)=>{let x=new on(ry(p),t,d*6);x.instanceMatrix.setUsage(Ce),x.frustumCulled=!1,x.visible=!1,x.castShadow=p<2,i.add(x);let v=Array.from({length:x.count},()=>({life:0,axis:new X,quat:new He,color:new kt}));return{mesh:x,pool:v,count:d,kind:p}}),n=new He,r=new X(0,1,0),s=new X,o=new X,a=new _e,l=0;function c(){l=0;for(let{mesh:d,pool:p}of e){d.visible=!1,d.count=0;for(let x of p)x.life=0}}function u(d,p,x,v,g,f,b){let T=b|0,m=0,y=()=>((T=Math.imul(T,1664525)+1013904223|0)>>>0)/4294967296,_=l++%6,E=y()*6.28;for(let{kind:C,count:S,pool:M}of e)for(let R=0;R<S;R++){let I=M[_*S+R],A=C<2,D=E+m++*2.4+y()*.35,N=(A?7+4*y():6+17*y())*g;I.x=d+mf(D)*.82*g,I.z=x+La(D)*.82*g,I.y=p+y()*.57,I.dx=N*mf(D),I.dz=N*La(D)-v*(A?.58:.2+.57*y()),I.dy=(A?7.5+y()*5:1.6+y()*17)*g,I.span=g*(C===0?1:C===1?.79+.38*y():C===2?.24+.28*y():.072+.17*y()),I.drag=A?.49:.87+y()*.68,I.spin=A?6+y()*6:10+24*y(),I.quat.setFromAxisAngle(r,D),I.axis.set(y()-.5,y()*.72-.36,y()-.5).normalize(),I.age=0,I.life=(A?5:3)+y()*1.2,I.rest=!1,I.color.setHex(C===0?6511958:m%3===0?f:[3552313,6445651,10065554,2498332][R%4])}}function h(d){for(let{kind:p,mesh:x,pool:v}of e){let g=0;for(let f of v){if(!f.life||(f.age+=d)>=f.life)continue;if(!f.rest&&d>0){let T=iy(-f.drag*d),m=(1-T)/f.drag;f.x+=f.dx*m,f.z+=f.dz*m,f.y+=f.dy*m-4.905*d*d,f.dx*=T,f.dz*=T,f.dy=f.dy*T-9.81*d,f.quat.premultiply(n.setFromAxisAngle(f.axis,f.spin*d));let y=yt(f.x,-f.z);if(f.y<y+.61*f.span){s.set(yt(f.x-.5,-f.z)-yt(f.x+.5,-f.z),1,yt(f.x,-f.z+.5)-yt(f.x,-f.z-.5)).normalize(),o.copy(r).applyQuaternion(f.quat);let _=s.dot(o),E=p===1?.205:p===0?.049:.069,C=y+f.span*(E+.38*Math.sqrt(b0(0,1-_*_)));if(f.y<=C){f.y=C;let S=f.dx*s.x+f.dy*s.y+f.dz*s.z;S<0&&(f.dx=(f.dx-1.39*S*s.x)*.56,f.dz=(f.dz-1.39*S*s.z)*.56,f.dy=(f.dy-1.39*S*s.y)*.65,f.spin*=-.52,S>-1.55&&(_<0&&o.negate(),f.quat.premultiply(n.setFromUnitVectors(o,s)),f.y=y+f.span*E,f.rest=!0))}}}let b=f.span*ny(1,3*(f.life-f.age));a.position.set(f.x,f.y,f.z),a.scale.setScalar(b),a.quaternion.copy(f.quat),a.updateMatrix(),x.setMatrixAt(g,a.matrix),x.setColorAt(g++,f.color)}x.count=g,x.visible=g>0,g&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0)}}return{burst:u,update:h,reset:c}}var{sin:lr,cos:cr,exp:gf,min:Ir,max:Ua,PI:xf}=Math;function sy(){let t=new Float32Array(262144),e=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,h=Math.floor(c/512)*o/512,d=u|0,p=h|0,x=(d+1)%o,v=(p+1)%o;u-=d,h-=p,u=u*u*(3-2*u),h=h*h*(3-2*h),t[c]+=a*((1-h)*((1-u)*l[o*p+d]+u*l[o*p+x])+h*((1-u)*l[o*v+d]+u*l[o*v+x]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;e[4*o]=Ir(255,t[o]*255),e[4*o+1]=Ir(255,Ua(0,128+1190*(t[l+(a+512-1)%512]-t[l+(a+1)%512]))),e[4*o+2]=Ir(255,Ua(0,128+1190*(t[o-512&c]-t[o+512&c]))),e[4*o+3]=Ir(255,Ua(0,128+430*(t[o-512*6&c]-t[o+512*6&c])))}let s=new Gn(e,512,512);return s.wrapS=s.wrapT=Tn,s.generateMipmaps=!0,s.magFilter=qe,s.minFilter=dn,s.needsUpdate=!0,s}function oy(i){let e=new ti().copy(new Ue(2,2)),n=new sn(new Float32Array(640*4),4).setUsage(Ce),r=new sn(new Float32Array(640*4),4).setUsage(Ce);e.setAttribute("place",n),e.setAttribute("state",r);let s=new ge({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new $t(e,s),position:n,data:r,capacity:640}}function ay(){let t=new ti().copy(new Ue(1,1)),e=new sn(new Float32Array(1500*4),4).setUsage(Ce),n=new sn(new Float32Array(1500*4),4).setUsage(Ce);t.setAttribute("start",e),t.setAttribute("velocity",n);let r={value:0},s=new ge({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:Un,vertexShader:`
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
   }`});return{mesh:new $t(t,s),capacity:1500,start:e,velocity:n,clock:r}}function S0(i){let t=sy(),e=oy(t),n=ay(),r=e.mesh,s=n.mesh,o=M0(i),a=new on(new Ue(1,1).rotateX(-xf/2),new ge({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:t}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let S of l)S.frustumCulled=!1,i.add(S);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=S=>Array.from({length:S},()=>({life:0})),u=c(e.capacity),h=c(16),d=[],p=new kt,x=new ae,v=0,g=0,f=0,b=0,T=0,m=!1,y=0;function _(){o.reset(),v=g=f=b=T=y=0,m=!1;for(let S of[u,h])for(let M of S)M.life=0;for(let S of l)S.visible=!1}_();function E(S,M,R,I=0,A="wreck",D=1,N=6645609){let O=-R,it=A==="wreck",H=it||A==="drum",ct=A==="sand",ft=A==="crash",K=it?1:H?.66:ft?.51:.21,j=D*93211+S*91+R*357|0,J=()=>((j=Math.imul(j,1664525)+1013904223|0)>>>0)/4294967296,ut=Ir(72,Ua(0,I));function et(q,Z,lt,Q,ot,gt,ht,z,Pt,At=0,Rt=0){let Tt=u[Pt===4?480+T++%160:g++%480];Tt.x=q,Tt.y=Z,Tt.z=lt,Tt.dx=Q,Tt.dy=ot,Tt.dz=gt,Tt.r=ht,Tt.life=z,Tt.jet=Rt,Tt.heat=Pt,Tt.t=v+At,Tt.seed=J()}if(A==="smoke"){for(let q=0;q<16;q++){let Z=q*2.4,lt=q<5?.32:1.53,Q=q<8?0:(q-7)*.155;et(S+cr(Z)*lt,M+J()*1.52,O+lr(Z)*lt,cr(Z)*5.3,.26+J()*.44,lr(Z)*4,2.25+J()*.83,4-Q,4,Q)}return}if(H){let q=yt(S,R),Z=h[b++%h.length];Z.x=S,Z.y=q+.047,Z.z=O,Z.t=v,Z.life=10,Z.size=K*13,Z.dx=yt(S+.5,R)-yt(S-.5,R),Z.dz=yt(S,R-.5)-yt(S,R+.5),o.burst(S,M,O,ut,K,N,D);for(let lt=0;lt<17;lt++){let Q=lt*2*xf/17,ot=K*(18+J()*13);et(S,q+.3,O,cr(Q)*ot,J()*1.69,lr(Q)*ot,1.62+J()*1.59,1.24+J()*.74,-1)}for(let lt=0;lt<19;lt++){let Q=lt*2.4,ot=lt>6,gt=K*(ot?.68:.28),ht=2.2+J()*5,z=(ot?6:2)+J()*4;et(S+cr(Q)*gt,M+J()*.37,O+lr(Q)*gt,cr(Q)*z*K,ht,lr(Q)*z*K-ut*.26,K*(1.83+1.36*J()),3.2+J()*1.84,(ot?.99:1.51)+J()*.54-.084*ht,J()*.131)}for(let lt=0;lt<(it?9:5);lt++){let Q=lt*2.4,ot=K*(13+J()*16),gt=7+J()*15;for(let ht=0;ht<9;ht++){let z=.5+ht*.069,Pt=ot*z;et(S,M,O,cr(Q)*Pt,gt*z,lr(Q)*Pt-ut*.32,K*(1.12-.085*ht+J()*.19),.81+J()*.96,.18+J()*.63,.018+J()*.016,1)}}for(let lt=0;lt<13;lt++){let Q=lt*2.4;et(S+cr(Q)*K,q+.27,O+lr(Q)*K,cr(Q)*3,1.97+J()*2,lr(Q)*3-1,K*(.87+.77*J()),2.2,.88+.49*J(),.125*lt)}et(S,M,O,0,1,-ut*.28,8.9*K,.36,3)}else{for(let q=0;q<(ft?4:2);q++)et(S,M,O,(J()-.5)*6,1+J()*2,(J()-.5)*6-ut*.28,K*(1.9+J()),.38+J()*.34,ct?-.1:ft?.43:.19);ct||et(S,M,O,0,0,-ut*.54,ft?1.6:.77,.104,3)}for(let q=0;q<(H?176:ft?40:ct?0:10);q++){let Z=J()*2*xf,lt=(H?9:3)+J()*(H?29:13),Q=f++%n.capacity;n.start.setXYZW(Q,S,M,O,v);let ot=H&&q%4===0;n.velocity.setXYZW(Q,cr(Z)*lt*(ot?.31:1),(J()-.13)*(ot?10:H?24:10),(lr(Z)*lt-ut*.44)*(ot?.31:1),ot?1.5+J()*1.4:(H?.37:.14)+J()*(H?.93:.27)),m=!0,y=Ua(y,v+(H?2.91:.42))}}function C(S,M){v+=S,n.clock.value=v;let R=M.position;d.length=0;for(let A of u){let D=v-A.t;if(!A.life||D<0||D>=A.life)continue;let N=(1-gf(-3.6*D))*.278;A.px=A.x+A.dx*N+D*D*(A.heat===4?.047:.42),A.pz=A.z+A.dz*N,A.py=A.y+A.dy*(A.heat<0||A.jet?N:D*.71+.29*N),A.jet&&(A.py+=.51*D-.24*D*D),A.distance=(R.x-A.px)**2+(R.y-A.py)**2+(R.z-A.pz)**2,d.push(A)}d.sort((A,D)=>D.distance-A.distance);let I=0;for(let A of d){let D=v-A.t,N=D/A.life,O=A.heat===3,it=A.r*(O?.82+N:.21+.66*(1-gf(-12*D))+.54*N),H=O?(1-N)**2:A.heat===4?.86*(1-N**6):.96*(1-N*N)*(A.heat<0?.79:1),ct=A.heat>=3||A.heat<0?A.heat:A.heat*(1-Ir(1,D*(A.jet?1.71:.827)))**1.15;e.position.setXYZW(I,A.px,A.py,A.pz,it),e.data.setXYZW(I++,ct,D,A.seed,H)}r.geometry.instanceCount=I,r.visible=I>0,I&&(e.position.needsUpdate=e.data.needsUpdate=!0),m&&(s.geometry.instanceCount=Ir(n.capacity,f),n.velocity.needsUpdate=n.start.needsUpdate=!0,m=!1),s.visible=v<y,I=0,o.update(S);for(let A of h){let D=v-A.t;if(!A.life||D>=A.life)continue;let N=A.size;x.set(N,0,0,A.x,N*A.dx,1,N*A.dz,A.y,0,0,N,A.z,0,0,0,1),a.setMatrixAt(I,x),a.setColorAt(I++,p.setRGB(gf(-D*3.4),Ir(1,A.life-D),0))}a.count=I,a.visible=I>0,I&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:_,burst:E,update:C}}var bn=X,Na=1/120,So=2567477,ii=1053206,wo=1841945,hu=12039341,hs=5264481,Bi=16737552,vf=16772038,ly=332580,A0=[];function bf(i,t,e,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(e,n,r);let o=new kt(t),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new ee(a,3)),A0.push(s)}function We(i,t,e,n,r,s,o){bf(new Ye(1,12,8).scale(r,s,o),i,t,e,n)}function Oi(i,t,e,n,r,s,o,a=0){bf(new rn(r,s,o).rotateZ(a),i,t,e,n)}function tn(i,t,e,n,r,s=1,o=1){bf(new Pi(e,n,r,12).scale(s,1,o),i,0,t,0)}function To(){return yo(A0.splice(0))}function cy(){tn(So,.05,.221,.162,.48,1,.755),We(So,0,.211,0,.223,.139,.158),We(ii,0,-.185,0,.192,.146,.139),tn(wo,-.11,.187,.194,.088,1,.78),tn(hs,.276,.186,.219,.083,1,.75),tn(ii,.343,.116,.154,.105,1,.94),Oi(wo,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Oi(hs,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])We(Bi,.202*o,.256,.006,.114,.101,.127),We(ii,.208*o,.231,.012,.114,.085,.128),Oi(Bi,o*.105,.1,-.147,.056,.41,.031,-o*.257),Oi(Bi,o*.102,.117,.151,.053,.396,.036,-o*.275),Oi(hu,o*.106,.067,-.17,.072,.055,.014),Oi(hu,o*.145,.26,.168,.044,.038,.011),Oi(ii,o*.169,-.131,0,.065,.12,.158);Oi(hu,0,-.107,-.145,.083,.075,.025);let i=To();We(vf,0,.005,0,.156,.173,.17),We(ii,0,-.112,0,.131,.056,.148),We(Bi,0,-.081,-.046,.156,.07,.167),We(ly,0,.012,-.066,.164,.088,.147),We(4093333,0,.048,-.109,.138,.018,.101),We(ii,0,.064,-.056,.171,.028,.163),Oi(ii,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])We(ii,o*.151,.008,-.035,.025,.044,.041),We(hu,o*.164,.008,-.035,.018,.025,.023),We(Bi,o*.069,.011,.071,.043,.16,.094);let t=To();tn(So,0,.093,.074,.304),tn(Bi,.082,.099,.096,.095),tn(vf,.02,.089,.087,.021),We(wo,0,-.15,0,.087,.086,.085);let e=To();tn(So,0,.081,.058,.294),tn(hs,.038,.086,.076,.149),tn(Bi,-.063,.076,.073,.038),tn(ii,-.105,.069,.071,.05),We(ii,0,-.196,0,.071,.096,.067),We(Bi,0,-.178,.036,.063,.066,.036),We(ii,0,-.197,-.053,.05,.049,.039);let n=To();tn(So,0,.119,.092,.43,1,1.055),tn(hs,.038,.12,.109,.143),tn(Bi,-.063,.108,.105,.031),We(wo,0,-.206,0,.1,.108,.106),We(hs,0,-.203,-.067,.096,.107,.065);let r=To();tn(So,0,.093,.065,.42),tn(wo,-.061,.096,.071,.302),tn(vf,.081,.101,.099,.029),tn(Bi,.042,.099,.098,.035);for(let o of[-.02,-.092])tn(hs,o,.092,.088,.023);We(wo,0,-.215,-.053,.087,.082,.155),Oi(ii,0,-.265,-.053,.157,.046,.284),We(hs,0,-.211,-.152,.082,.054,.069);let s=To();return[i,t,e,n,r,s,e,n,r,s]}var hr=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],E0=[];function qn(i,t,e,n=e){E0.push([i,t,e,n])}for(let i=0;i<4;i++)for(let t=i+1;t<4;t++)qn(i,t,new bn(...hr[i]).distanceTo(new bn(...hr[t])));for(let i=0;i<2;i++){qn(i,4,.312,.325),qn(i+2,4,.681,.725);let t=2*i-1,e=5+i*4,n=(r,s,o,a,l)=>{let c=new bn(s,o,a).setLength(l).add(new bn(...hr[r]));qn(r,hr.length,l),hr.push(c.toArray())};n(i,t*.89,i?.41:-.25,-.27,.309),n(e,t*.56,.73,-.55,.285),n(i+2,t*.41,-.69,-.84,.437),n(e+2,t*.18,-.94,.39,.421),qn(i,e+1,.235,.586),qn(i+2,e+3,.33,.849),qn(1-i,e,.398,.751),qn(i,e+2,.537,.918),qn(3-i,e+2,.36,.687),qn(4,e+1,.219,2),qn(4,e,.218,2)}qn(7,11,.211,1.19);qn(8,12,.196,1.91);var uy=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],fu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],pn=new bn,Ao=new bn,Eo=new bn;function hy(i){let{p:t,old:e}=i;for(let n=0;n<t.length;n++){let r=t[n];pn.subVectors(r,e[n]).multiplyScalar(n>=5?.9969:.9979),e[n].copy(r),r.add(pn),r.y-=18.8*Na*Na}for(let n=0;n<6;n++){for(let[r,s,o,a]of E0){let l=t[r],c=t[s],u=pn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let h=(Dt(u,o,a)/u-1)/(fu[r]+fu[s]);l.addScaledVector(pn,h*fu[r]),c.addScaledVector(pn,-h*fu[s])}if(n%2!==0)for(let r=0;r<t.length;r++){let s=t[r],o=s.x,a=-s.z,l=yt(o,a),c=l+uy[r]-s.y;if(c<=0)continue;Eo.set(l-yt(o+.08,a),.08,l-yt(o,a-.08)).normalize(),pn.subVectors(s,e[r]);let u=Math.min(0,pn.dot(Eo));s.addScaledVector(Eo,Math.min(c,.24)*Eo.y),pn.addScaledVector(Eo,-u).multiplyScalar(Math.max(0,.986+u*6.1)),e[r].copy(s).sub(pn).addScaledVector(Eo,u*.24)}}}var Fa=new bn,ur=new bn,du=new bn,yf=new bn,_f=new bn,w0=new ae;function T0(i){let{p:t,group:e}=i,n=e.children;yf.lerpVectors(t[0],t[1],.5),_f.lerpVectors(t[2],t[3],.5),Fa.subVectors(t[1],t[0]).normalize(),ur.subVectors(yf,_f).normalize(),du.crossVectors(Fa,ur).normalize(),Fa.crossVectors(ur,du).normalize(),n[0].position.lerpVectors(yf,_f,.542),n[0].quaternion.setFromRotationMatrix(w0.makeBasis(Fa,ur,du)),n[1].position.copy(t[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){ur.subVectors(t[o],t[a]).normalize(),Ao.crossVectors(ur,du),Ao.lengthSq()<.01&&Ao.crossVectors(ur,Fa),Ao.normalize(),pn.crossVectors(Ao,ur),n[s].quaternion.setFromRotationMatrix(w0.makeBasis(Ao,ur,pn)),n[s].position.lerpVectors(t[o],t[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function C0(i){let t,e=[];function n(){t??=cy();let a=new Te;a.name="Rally driver";let l=new ue({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of t){let u=new $t(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:hr.map(()=>new bn),old:hr.map(()=>new bn)}}function r(){for(let a of e)a.group.visible=!1}function s(a,l,c,u,h,d,p){let x=e.find(b=>!b.group.visible);x||(e.length<10?(x=n(),e.push(x)):x=e.reduce((b,T)=>b.age>T.age?b:T)),x.age=x.acc=0,x.group.visible=!0,x.material.opacity=1,x.material.color.setHex(p??16777215).lerp(new kt(16777215),.81);let v=d&1?1:-1,g=new bn((d&4?-1:1)*(5.8+d%11*.127),v*2.9,-v*4.71),f=new bn(v*9.4+Dt(h,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let b=0;b<hr.length;b++){let T=x.p[b].fromArray(hr[b]);pn.crossVectors(g,T).add(f),(b===6||b===10)&&(pn.y+=3,pn.x+=(b===6?-1:1)*1.48),(b===8||b===12)&&(pn.y-=1.33,pn.z+=b===8?-2:2),T.x+=a+v*.426,T.y+=l+1.65,T.z-=c,x.old[b].copy(T).addScaledVector(pn,-Na)}T0(x)}function o(a){if(!(a<=0)){for(let l of e)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Dt((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=Na;)hy(l),l.acc-=Na;T0(l)}}}return{launch:s,update:o,reset:r}}function R0(i){let t=S0(i),e=C0(i),n=_0(i),r=new Qr(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new He,u=new X;function h(){o=[],a=0,l=0,r.intensity=0,t.reset(),e.reset(),n.reset()}function d(f,b,T,m,y){let _=y/(1+.05*m);_>r.intensity&&(r.position.set(f,b,-T),r.intensity=_),l=Math.max(l,Math.min(1,_/310)/(1+m*.06))}function p(f,b,T,m){for(s=f,r.intensity*=Math.exp(-m*6),l*=Math.exp(-m*6.5);a<f.spent.length;a++){let y=Dn[f.spent[a]],_=Math.hypot(y.x-b.x,y.s-b.s);if(_>112)continue;let E=yt(y.x,y.s)+.74;t.burst(y.x,E,y.s,0,"drum",y.id+207,14498067),d(y.x,E+1.1,y.s,_,224)}for(let y of f.list){let _=o[y.i]??={round:0,wreck:0,hit:0},E=T[y.i],C=Math.hypot(y.x-b.x,y.s-b.s),S=Xf[f.series||0][y.model].color;if(y.det&&(_.det||0)<y.det&&Math.hypot(y.tx-b.x,y.ts-b.s)<115&&(t.burst(y.tx,y.ty,y.ts,0,"wreck",y.i*3041+y.det,15307558),d(y.tx,y.ty+1.56,y.ts,Math.hypot(y.tx-b.x,y.ts-b.s),346)),_.det=y.det,y.fogT>=0&&y.fogT!==_.fog&&C<110&&f.t-y.fogT<4&&t.burst(y.fx,yt(y.fx,y.fs)+.75,y.fs,0,"smoke",y.i*471+y.use,3421751),_.fog=y.fogT,_.round<y.round&&C<100){let M=y.target>=0?f.list[y.target]:null;if(M){let R=M.x+Math.sin(y.round*14)*.56,I=M.s-1.82;t.burst(R,M.y+1.07+.23*Math.sin(y.round*2),I,M.v,"hit",y.round,S)}else if(y.target===-1){let R=y.x+y.dx,I=y.s+y.beam,A=yt(R,I);y.y+1.91+y.dy<A+.25&&t.burst(R,A+.08,I,0,"sand",y.round,S)}C<18&&d(y.x+(y.round%2?1:-1)*.86,y.y+1.73,y.s+2.3,C,7)}if(_.wreck<y.wreck&&C<160&&(y.reboot||y.out)){let M=113*y.i+244*y.wreck+Math.round(y.s*3);E.update(y,0);let R=M&1?1:-1;_.toss={x:y.x,y:y.y,s:y.s,age:0,v:y.launchV*Math.cos(y.yaw),vx:y.launchX,sign:R,base:E.group.quaternion.clone()},t.burst(y.x,y.y+1,y.s,y.launchV,"wreck",M,S),e.launch(y.x,y.y,y.s,y.launchV,y.launchX,M,S),d(y.x,y.y+1.85,y.s,C,462)}else y.hit>_.hit+.22&&C<80&&!y.out&&!y.reboot&&y.event!==3&&t.burst(y.x,y.y+.7,y.s+1.17,y.v,"crash",y.i+Math.floor(f.t*16),S);_.hit=y.hit,_.wreck=y.wreck,_.round=y.round,!y.out&&!y.reboot&&(_.toss=null)}}function x(f,b,T){let m=o[f.i].toss;if(!m||m.age>=3.5)return!1;let y=m.age=Math.min(3.5,m.age+T),_=(1-Math.exp(-y*1.78))*.39,E=m.x+_*(m.vx-9*m.sign),C=m.s+_*m.v,S=yt(E,C),M=y<1.16?7.6*y*(1.16-y):y<1.66?5.7*(y-1.16)*(1.66-y):0,R=Math.PI*Math.min(1,y/.99)+.32*Math.sin((y-.99)*12)*Math.exp(-3*Math.abs(y-.99)),I=S+Math.max(0,m.y-S)*(1-Dt(y*2,0,1))+M+.92+.27*Math.abs(Math.sin(R));return c.setFromEuler(b.group.rotation.set(-.46*Math.sin(Math.min(y/1.45,1)*Math.PI),-m.sign*_*2,m.sign*R,"YXZ")),b.group.quaternion.copy(m.base).multiply(c),u.set(0,.92,0).applyQuaternion(b.group.quaternion),b.group.position.set(E,I,-C).sub(u),b.group.visible=b.shade.visible=!0,b.shade.position.set(E,S+.06,-C),b.shade.material.opacity=.63/(1+M),y>=1.16&&!m.contact&&(m.contact=!0,t.burst(E,S+.42,C,0,"crash",f.i,7957847)),m.cx=E,m.cy=I,m.cs=C,!0}function v(f,b,T){let m=o[f.i]?.toss;if(!m)return!1;let y=m.age,_=Dt(y*1.6,0,1),E=m.cx+m.sign*(6.5+_*8.5),C=m.cs-12.8+_*17+Math.min(y,1.9)*2.6;return b.position.set(E,Math.max(yt(E,C)+1.4,m.cy+3.4),-C),T.set(m.cx+m.sign*Math.min(y*5,3.5),m.cy+.94,-m.cs-1.4),!0}function g(f,b){n.update(s,f,b),t.update(f,b),e.update(f)}return{reset:h,step:p,tumble:x,follow:v,update:g,get shake(){return l}}}function fy(i){let t=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])t.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);t.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let e=new Sr(t.map(s=>new Nt(...s)),32),n=new ge({uniforms:i,vertexShader:`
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
   }`}),r=new on(e,n,48);return r.castShadow=!0,r}function dy(i){let t=new ti().copy(new Ue(1,1)),e=1392;t.setAttribute("source",new sn(new Float32Array(e*4),4)),t.setAttribute("kind",new sn(new Float32Array(e),1));let n=new ge({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new $t(t,n);return r.renderOrder=3,r}function py(){let i=2156,t=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,e=256,n=Float32Array.from({length:e*e},t),r=new Uint8Array(e*e*4);function s(a,l,c){a*=c/e,l*=c/e;let u=a|0,h=l|0,d=u+1&c-1,p=h+1&c-1,x=a-u,v=l-h;return x*=x*(3-2*x),v*=v*(3-2*v),(n[h*e+u]*(1-x)+n[h*e+d]*x)*(1-v)+(n[p*e+u]*(1-x)+n[p*e+d]*x)*v}for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=(a*e+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*t(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new Gn(r,e,e);return o.wrapS=o.wrapT=Tn,o.generateMipmaps=!0,o.magFilter=qe,o.minFilter=dn,o.needsUpdate=!0,o}function my(i){let t=new ge({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new on(new Ue(4,4).rotateX(-Math.PI/2),t,48)}function I0(i){let t={clock:{value:0},noiseMap:{value:py()}},e=fy(t),n=dy(t),r=my(t);for(let l of[e,n,r])l.frustumCulled=!1,i.add(l);let s=[];function o(l,c,u){for(let h=0;h<u;h++){let d=l+(h===2?-.82:h===1?.91:0),p=me(d)+c*(Ve(d)+.5+(h===1?.37:h===2?.72:0)),x=yt(p,d),v=3.85*Math.sin(p*17.3+d*.8),g=new ae().makeRotationY(v).setPosition(p,x,-d),f=yt(p+.5,d)-yt(p-.5,d),b=yt(p,d-.5)-yt(p,d+.5),T=new ae().set(1,0,0,p,f,1,b,x+.055,0,0,1,-d,0,0,0,1);s.push({x:p,y:x,s:d,seed:v,drum:g,spill:T})}}for(let l of[6,28,43,57.5,102,125,173])o(l,-1,l===6||l===102?3:2);for(let l of[14.25,32,42,80,124,185])o(l,1,l===14.25?3:2);for(let l=298;l<un;l+=Math.round(145+55*Math.sin(l*8)))Math.abs(l-Math.round(l/1e3)*1e3)>25&&o(l,l%2?1:-1,l%3===1?3:2);for(let l=1e3;l<=un;l+=1e3)for(let c of[-1,1])o(l-4,c,2);s.sort((l,c)=>l.s-c.s);let a=-1/0;return(l,c,u)=>{if(u>0&&(t.clock.value+=u),Math.abs(c.s-a)<8)return;a=c.s;let h=0,d=0,{source:p,kind:x}=n.geometry.attributes;for(let v of s){let{x:g,y:f,s:b,seed:T,drum:m,spill:y}=v;if(!(b<c.s-46)){if(b>c.s+168)break;e.setMatrixAt(h,m),r.setMatrixAt(h,y),h++;for(let _=-12;_<=16;_++)p.setXYZW(d,g,f+.99,-b,T),x.setX(d++,_)}}e.count=r.count=h,e.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=d,p.needsUpdate=x.needsUpdate=!0}}var{sin:dr,cos:Pr,PI:si,abs:gy,max:tS,min:P0}=Math,ri={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},xy={4:ri.nitro,5:ri.repair,6:ri.shield,7:ri.fury,11:ri.bomb,12:ri.emp,13:ri.smoke},Mn=1712163,vy=2301983,yy=3222569,fr=9407875,fs=4999235,Ba=8799273,pu=16759316;function mu(i,t=256,e=t){let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let r=new an(n);return r.colorSpace=Se,r.anisotropy=4,r}function _y(){let i=mu((t,e)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;t.fillStyle="#f4f1e8",t.fillRect(0,0,e,e);for(let s=0;s<1300;s++){let o=r()*e,a=r()*e;t.fillStyle=s%2?"#52332063":"#ffefc48c",t.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(t.fillStyle="#5a311825",t.beginPath(),t.arc(o,a,2+r()*15,0,si*2),t.fill())}});return i.wrapS=i.wrapT=Tn,new ue({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function by(i,t){let e=Fe(),{box:n,bar:r,put:s}=e;function o(h,d,p,x){n(Mn,h,d,p,x,.22,.046);for(let v=0;v<5;v++)n(pu,h+x*(v-2)*.188,d,p+.027,x*.091,.236,.013,0,0,-.48)}function a(h,d,p,x,v,g,f=0,b=0){s(new xe(x,v,6,24),g,h,d,p,f,b)}if(i==="tires"){for(let h=0;h<3;h++){let d=h===2?.07:h===0?-.52:.53,p=h===2?.83:.23,x=h===2?.04:-.11,v=h===2?.57:si*.5;a(d,p,x,.374,.156,vy,v);for(let g=0;g<20;g++){let f=2*si*g/20,b=Pr(f)*.52,T=dr(f)*.52,m=new He().setFromEuler(new yn(v,0,f));s(new rn(.057,.111,.225),yy,d+b,p+T*Pr(v),x+T*dr(v),m)}a(d,p-.102*dr(v),x+.102*Pr(v),.295,.019,fs,v)}o(0,.29,.473,1.86);for(let h of[-1,1])n(Ba,.76*h,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let h=0;h<2;h++){let d=h===0?-.48:.46,p=h===0?-.17:.09,x=h===0?1.23:1.07;r(h===0?12334876:13976593,.419,[d,0,p],[d,x,p],24);for(let v of[.04,x*.31,x*.68,x-.02])a(d,v,p,.42,.023,fs,si*.5);r(16768925,.422,[d,x*.38,p],[d,x*.61,p],24),r(Mn,.083,[d+.21,x,p],[d+.21,x+.036,p],10),n(Mn,d,.49*x,p+.428,.212,.212,.02,0,0,si*.25),n(pu,d,.49*x,p+.442,.162,.162,.015,0,0,si*.25),n(Mn,d,.51*x,p+.455,.042,.11,.012),n(Mn,d,.423*x,p+.455,.04,.034,.012);for(let v=0;v<12;v++)n(v%2?Ba:fs,d+.36*dr(v*.21),x*.21+.024*v,p+.415*Pr(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(Ba,0,.46,0,1.48,.71,1.02,.04,0,.03),n(Mn,0,.19,.04,1.78,.23,1.13),n(fs,0,.77,0,1.61,.18,1.12);for(let h of[-1,1]){n(Mn,.52*h,.92,0,.56,.29,1.11,0,0,-.34*h);for(let d=0;d<4;d++){let p=d*.25-.39;r(fr,.074,[.57*h,1.03,p],[.96*h,.69,p],8),r(fs,.077,[.96*h,.69,p],[.92*h,.41,p],8),r(Mn,.053,[.34*h,.78,p],[.34*h,1.18,p],8),r(Ba,.109,[.34*h,1.18,p],[.34*h,1.21,p],8)}for(let d=0;d<6;d++)n(d%2?fr:Mn,.52*h,.75+d*.045,.578,.49,.027,.14,0,0,-.34*h)}for(let[h,d,p]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,p,[h,d,.51],[h,d,.646],16),a(h,d,.655,p-.021,.018,fr),r(fr,p*.32,[h,d,.66],[h,d,.705],8);r(Ba,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(fs,0,2,0,.08,4.28,.083),n(Mn,0,.27,0,.18,.61,.18),n(pu,0,.55,0,.19,.102,.19),n(fr,0,4.17,0,1.23,.045,.075);else{let h=ri[i],d=i==="smoke"||i==="emp"||i==="bomb";if(n(Mn,0,.54,0,1.48,.94,1.11),d){n(3490643,0,.574,0,1.46,.612,1.192);for(let p of[-1,1]){r(fr,.027,[.352*p,1.09,0],[.352*p,1.24,0]);for(let x=0;x<3;x++)n(h,.66*p,.429+x*.093,.627,.134,.05,.025,0,0,p*.25);for(let x of[.253,.848])n(h,0,x,.614*p,1.068,.039,.026)}r(Mn,.04,[-.37,1.237,0],[.37,1.237,0])}n(h,0,.58,0,1.55,.71,1.165),n(fs,0,1.06,0,1.55,.124,1.14);for(let p of[-1,1]){n(Mn,0,.55,.586*p,.94,.538,.042),n(Mn,.767*p,.548,0,.09,.56,.68);for(let x of[-1,1])n(Mn,.65*p,.556,.5*x,.242,1.11,.24),n(fr,.65*p,.873,.607*x,.146,.21,.054),r(fr,.039,[p*.637,.238,.6*x],[p*.637,.238,.646*x],6);for(let x=-2;x<=2;x++)n(fr,.627*p,1.15,x*.17,.165,.068,.112);n(Mn,0,.545+.484*p,0,1.625,.128,1.235)}}let l=e.finish(t).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let h=0;h<c.count;h++)u[2*h]=c.getX(h)+c.getZ(h)*.43,u[2*h+1]=c.getY(h)+c.getZ(h)*.69;return l.setAttribute("uv",new ee(u,2)),l}function My(i){let t="#"+(ri[i]??pu).toString(16).padStart(6,"0");return mu(e=>{function n(s,o){e.fillStyle=o,e.beginPath(),s.forEach(([a,l],c)=>c?e.lineTo(a,l):e.moveTo(a,l)),e.closePath(),e.fill()}if(i==="jump"){e.fillStyle="#141b21",e.fillRect(1,1,254,510),e.fillStyle=t,e.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");e.fillStyle="#10191f",e.textAlign="center",e.font="94px Head, sans-serif",e.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],t),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),e.fillStyle="#181719",e.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,t],[98,"#071019"]])e.fillStyle=o,e.beginPath(),e.arc(128,128,s,0,2*si),e.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(e.fillStyle=r,e.fillRect(107,58,42,140),e.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],t)),i==="bomb"){let s=(o,a,l,c)=>{e.fillStyle=c,e.beginPath(),e.arc(o,a,l,0,2*si),e.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,t),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],t)}if(i==="emp"){e.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?si:0;e.beginPath(),e.arc(128,128,o,a-.69,a+.69),e.strokeStyle=o===53?t:r,e.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){e.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])e.beginPath(),e.arc(s,o,a,0,2*si),e.fill();n([[57,163],[183,163],[167,176],[76,176]],t),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);e.fillStyle=t,e.fillRect(90,170,20,25),e.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function Sy(i,t,e,n=!1){let r=new on(t,e,64);return r.instanceMatrix.setUsage(Ce),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function wy(i){let e=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new jt;o.setAttribute("position",new ee(e,3)),o.setAttribute("color",new ee(n,3));let a=new oa(o,new Ks({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Un}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,h)=>{c!==l&&(l=c,r.length=0,s.clear());for(let p of c.list){let x=s.get(p.i)||[0,0],v=p.flash||0,g=p.hit||0;if(!c.test&&gy(p.s-u.s)<70&&(v>x[0]+.15||g>x[1]+.08)){let f=v>x[0]&&xy[p.event]||16747044;for(let b=0;b<42&&r.length<210;b++){let T=b%2?1:-1,m=Math.random;r.push({x:p.x+T*.92,y:p.y+.47+m()*.8,z:-p.s-.53,dx:T*(1+m()*10)+p.vx,dy:1+m()*9,dz:-p.v*(.32+m()*.81)+m()*6,life:.2+m()*.4,c:new kt(b%4?f:16776416)})}}s.set(p.i,[v,g])}let d=0;for(let p=0;p<r.length;p++){let x=r[p];if(x.life-=h,x.dy-=h*20,x.life<=0)continue;r[d]=x;let v=.006+.009*P0(1,x.life*5);x.x+=x.dx*h,x.y+=x.dy*h,x.z+=x.dz*h;let g=P0(1,x.life*5);e.set([x.x,x.y,x.z,x.x-x.dx*v,x.y-x.dy*v,x.z-x.dz*v],d*6),n.set([x.c.r*g*3,x.c.g*g*3,x.c.b*g*3,x.c.r*g*.1,x.c.g*g*.1,x.c.b*g*.1],d*6),d++}r.length=d,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function D0(i){let t={},e={},n=[],r=_y(),s=new Ue(1,1),o=(f,b,T=!1)=>{let m=Sy(i,f,b,T);return n.push(m),m};for(let f of["tires","barrel","wreck","jump",...Object.keys(ri)])t[f]=o(by(f,r),r,!0);for(let f of["jump","danger",...Object.keys(ri)])e[f]=o(s,new Ee({map:My(f),alphaTest:.37,side:de}));let a=mu((f,b)=>{let T=f.createLinearGradient(0,0,b,0);for(let[y,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])T.addColorStop(y,"rgba(255,255,255,"+_+")");f.fillStyle=T,f.fillRect(0,0,b,b),f.globalCompositeOperation="destination-in";let m=f.createLinearGradient(0,0,0,b);m.addColorStop(0,"#fff0"),m.addColorStop(1,"#ffff"),f.fillStyle=m,f.fillRect(0,0,b,b)}),l=mu((f,b)=>{let T=f.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);T.addColorStop(0,"#fff"),T.addColorStop(.39,"#ffffff6b"),T.addColorStop(.65,"#ffffff21"),T.addColorStop(1,"#ffffff00"),f.fillStyle=T,f.fillRect(0,0,b,b)});function c(f,b){return o(s,new Ee({map:f,transparent:!0,opacity:b,blending:Un,depthWrite:!1}))}let u=c(l,.85),h=c(a,.91),d=o(s,new Ee({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),p=new _e,x=new kt,v=wy(i);function g(f,b,T,m,y,_=1,E=1,C=0,S=0,M){p.position.set(b,T,m),p.rotation.set(C,y,S,"YXZ"),p.scale.set(_,E,1),p.updateMatrix(),M!==void 0&&f.setColorAt(f.count,x.setHex(M)),f.setMatrixAt(f.count++,p.matrix)}return(f,b,T)=>{for(let m of n)m.count=0;if(v(f,b,T),!f.test){for(let m=b.cursor||0;m<Dn.length;m++){let{x:y,s:_,kind:E}=Dn[m],C=_-b.s;if(C>196)break;if(C<0||E==="barrel"&&f.spent.includes(m))continue;let S=yt(y,_),M=-Math.atan(ui(_)),R=ri[E],I=-_,A=Pr(M),D=dr(M),N=Math.atan(yt(y-D*.5,_+A*.5)-yt(y+D*.5,_-A*.5)),O=Math.atan(yt(y+A*.5,_+D*.5)-yt(y-A*.5,_-D*.5));g(t[E],y,S,I,M,1,1,N,O),g(d,y,S+.048,I,M,3.65,2.72,-si*.5+N,O);let it=Math.atan2(b.x-y,C+9),H=Dt((C-30)/95,0,1),ct=Dt(C/9,.035,1);if(R){let ft=1+.09*dr(f.t*6.3+m),K=2.61+H*1.16,j=(1.44+H*1.5)*ct;g(h,y,S+1.05+3.6*ct,I,it,1.62*ft*ct,7.2*ct,0,0,R),g(u,y,S+K,I,it,j*2.9*ft,j*2.9*ft,0,0,R),g(e[E],y+.15*dr(it),S+K,I+.15*Pr(it),it,j,j),g(u,y,S+.075,I,M,4.5,4,-si*.5+N,O,R),g(e[E],y+.654*dr(M),S+.547,I+.654*Pr(M),M,.522,.522)}else{let ft=(.92+1.32*H)*ct;g(e.danger,y,S+1.98+H*.78,I,it,ft,ft)}}for(let[m,,y]of li){let _=m-y*.57;if(!(_<b.s-12||_>b.s+212))for(let E of[-1,1]){let C=me(_)+E*(Ve(_)+.38),S=yt(C,_),M=-Math.atan(ui(_-27))-.18*E;g(t.jump,C,S,-_,M),g(e.jump,C+.068*dr(M),S+2.82,-_+.068*Pr(M),M,1.32,2.64)}}}for(let m of n)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0))}}var{min:Ty,max:Io,abs:Yn,sin:Ge,cos:Mi,PI:xu}=Math,oi=i=>(i=Dt(i,0,1),i*i*(3-2*i)),Co=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function Ay(){let t=Co(45),e=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},t);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,h=oi(o-c),d=oi(a-u),p=l-1,x=c&p,v=c+1&p,g=(u&p)*32,f=(u+1&p)*32;return(n[g+x]*(1-h)+n[g+v]*h)*(1-d)+(n[f+x]*(1-h)+n[f+v]*h)*d}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),h=r(a,o,32),d=(o*22+a*4)*xu*2/512+c*14+u*1.3+h*.62,p=(o*19+a*7)*xu*2/512+c*11+u*2.2,x=d+.31*Mi(d)+.33*Ge(p-d);e[l]=t()*255,e[l+1]=Dt(125+Ge(x)*83+Mi(2*x+.7)*25+Ge(p)*27,0,255),e[l+2]=(c*.57+u*.31+h*.12)*255,e[l+3]=183}for(let o=0;o<3100;o++){let a=t()*512|0,l=t()*512|0,c=.7+3.4*t()**6;for(let u=-4;u<=4;u++)for(let h=-4;h<=4;h++)h*h+u*u*1.8<c*c&&(e[4*((l+u&511)*512+(a+h&511))+3]=h+u>.35*c?234:45+90*t())}let s=new Gn(e,512,512,An);return s.wrapT=s.wrapS=Tn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=qe,s.minFilter=dn,s.needsUpdate=!0,s}var Ey=[.963,.963,1.036,.906,.897];function Cy(i){let t=1.42*Ge(.039*i)+.47*Ge(.102*i);return[-2.65+t+.84*Ge(.061*i),2.65+t-.76*Ge(.084*i),-6.02+1.82*Ge(.026*i+.9)+.63*Ge(.124*i+.21),6.13+1.78*Ge(.043*i+2.45)+.74*Mi(.112*i),3.6*Ge(.031*i+.17)+.56*Mi(.106*i)]}function Ry(i){let{width:t,data:e}=i.image,n=new Uint8Array(t*t*4),r=t-1,s=(a,l,c,u)=>Dt(128+(e[a+c]-e[l+c])*u,0,255);for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=4*(a*t+l),u=4*(a*t+(l-1&r)),h=4*(a*t+(l+1&r)),d=4*((a-1&r)*t+l),p=4*((a+1&r)*t+l);n[c]=s(h,u,1,1.43),n[c+1]=s(p,d,1,1.43),n[c+2]=s(h,u,3,.72),n[c+3]=s(p,d,3,.72)}let o=new Gn(n,t,t,An);return o.wrapS=o.wrapT=Tn,o.anisotropy=4,o.minFilter=dn,o.magFilter=qe,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Iy(i){let t=new ue({roughness:.97,vertexColors:!0}),e={value:0},n=Ry(i),r=new jr().load("sand.webp",()=>{e.value=1});return r.wrapT=r.wrapS=Ci,r.anisotropy=8,t.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=e,s.vertexShader=`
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
  `)},t}function L0(){let i=[],t=[],e=[],n=new Map;function r(c,u,h,d,p=1){let x=i.length/3,v=n.get(d);return v||(v=new kt(d),n.set(d,v)),i.push(c,u,h),t.push(v.r*p,v.g*p,v.b*p),x}function s(c,u,h,d){e.push(c,u,h,c,h,d)}function o(c,u,h,d,p,x=1,v=1){s(r(...c,p,x),r(...u,p,x),r(...h,p,v),r(...d,p,v))}function a(c,u,h,d,p,x,v){let g=c-d/2,f=c+d/2,b=h-x/2,T=h+x/2,m=u+p;o([g,u,T],[f,u,T],[f,m,T],[g,m,T],v,.77),o([f,u,T],[f,u,b],[f,m,b],[f,m,T],v,.77),o([f,u,b],[g,u,b],[g,m,b],[f,m,b],v,.77),o([g,u,b],[g,u,T],[g,m,T],[g,m,b],v,.77),o([g,m,T],[f,m,T],[f,m,b],[g,m,b],v)}function l(c){let u=new jt;u.setAttribute("position",new Xt(i,3)),u.setAttribute("color",new Xt(t,3)),u.setIndex(e),u.computeVertexNormals();let h=new $t(u,c);return h.castShadow=h.receiveShadow=!0,h}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,h)=>e.push(c,u,h)}}var ki=[0];for(let i=1;i<=40;i++)ki.push(i*.3);for(let i=1;i<=7;i++)ki.push(12+i*6/7);for(let i=1;i<=72;i++)ki.push(18+i*1.75);for(let i=1;i<=31;i++)ki.push(144+i*2.4);for(let i=1;i<=6;i++)ki.push(218.4+i*3.6);for(let i=1;i<=12;i++)ki.push(240+8*2**i);ki.unshift(...ki.slice(1).reverse().map(i=>-i));function*Py(i,t,e){let n=ki.length,r=t/2,s=new jt,o=n*(r+1),a=new Float32Array(o*3),l=new Float32Array(o*2),c=new Float32Array(o*4),u=new Float32Array(o),h=new Float32Array(o*3),d=new Uint16Array(r*(n-1)*6),p=0;for(let g=0;g<=r;g++){g%10===0&&(yield);let f=i+g*2,b=me(f),T=Ve(f),m=ci(f),y=Cy(f),_=f<500?46:1e3*Math.round(f/1e3),E=Yn(f-_)<2.5&&_<=un;for(let C=0;C<n;C++){let S=ki[C],M=Yn(S),R=b+S,I=yt(R,f);if(M<T){let N=0;for(let O=0;O<5;O++){let it=Yn(Yn(S-y[O])-Ey[O]);N=Io(N,oi(1-it/.48)*(O<2?1:.66))}I-=.019*N*oi(T-M)}let A=g*n+C;for(let N=0;N<4;N++)c[A*4+N]=y[N];u[A]=y[4],a[3*A]=R,a[3*A+1]=I,a[3*A+2]=-f,l[2*A]=S,l[2*A+1]=T;let D=.962+(1-oi((M-156)/84))*(.052*Mi(R*.19+f*.1)+.079*Ge(I*.32+R*.04));if(M>16&&M<178&&m<.95){let N=0;for(let O of[7,17,29]){let it=R+O*.786,H=f+O*.618,ct=yt(it,H)-I;N=Io(N,oi((ct/O-.411)/.215))}D*=1-.44*N*oi((M-16)/12)*oi((178-M)/60)}if(E){let N=Yn(R-me(_))-Ve(_)-1.38;D*=1-.64*oi(1-Math.hypot(N*.57,(f-_)*.48))}if(h[3*A]=(.887-.076*m)*D,h[3*A+1]=(.484+.226*m)*D,h[3*A+2]=(.219+.328*m)*D,g&&C){let N=A-n-1,O=A-n,it=A-1,H=!1;if(M>13&&M<240){let ct=a[N*3+1]+I,ft=a[O*3+1]+a[it*3+1];if(Yn(ct-ft)>.01){let K=2*yt((R+a[N*3])*.5,f-1);H=Yn(ct-K)>Yn(ft-K)}}H?(d[p++]=N,d[p++]=O,d[p++]=it,d[p++]=O,d[p++]=A,d[p++]=it):(d[p++]=N,d[p++]=O,d[p++]=A,d[p++]=N,d[p++]=A,d[p++]=it)}}}yield,s.setAttribute("position",new ee(a,3)),s.setAttribute("uv",new ee(l,2)),s.setAttribute("color",new ee(h,3)),s.setAttribute("grooves",new ee(c,4)),s.setAttribute("skid",new ee(u,1)),s.setIndex(new ee(d,1)),s.computeVertexNormals();for(let g of[0,r]){let f=i+g*2;for(let b=0;b<n;b++){let T=g*n+b,m=a[T*3],y=yt(m-.65,f)-yt(m+.65,f),_=yt(m,f+.65)-yt(m,f-.65),E=1/Math.hypot(y,1.3,_);s.attributes.normal.setXYZ(T,E*y,E*1.3,E*_)}}let x=s.attributes.normal.array;for(let g=0;g<x.length;g+=3){let f=.69*x[g]+.48*x[g+1]-.54*x[g+2],b=oi((.43-f)/.48);h[g]*=1-.42*b,h[g+1]*=1-.43*b,h[g+2]*=1-.21*b}let v=new $t(s,e);return v.receiveShadow=!0,v}function Dy(i){let t=new ha({vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.scree={value:i},e.vertexShader=`varying vec3 vButte;
`+e.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vButte=position;
   float horizon=smoothstep(370.,512.,distance(cameraPosition.xz,(modelMatrix*vec4(position,1.)).xz));
   transformed.y-=(position.y+48.)*horizon;
  `),e.fragmentShader=`varying vec3 vButte;uniform sampler2D scree;
`+e.fragmentShader.replace("#include <color_fragment>",`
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
  `)},t}function Ly(i,t,e,n,r,s){let a=t()*6,l=[],c=.32+.54*t(),u=.83+.68*t(),h=t()*.42;for(let f=0;f<34;f++){let b=a+2*xu*(f+.34*t())/34,T=t()**4,m=.93+.078*Ge(5*b)+.058*Mi(7*b)+t()*.1-.17*T,y=.012*Ge(b*3)+.03*t()-.08*T-h*oi((.46+Ge(b))*.9);l.push([Mi(b)*m,Ge(b)*m*u,y,.91+.15*t()-.51*T])}let d=.43+.19*t(),p=Co(e*713+n*831|0),x=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[d-.11,.9,10703669],[d-.05,.8,8404528],[d,.81,11757121],[d+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],v;for(let f=0;f<x.length;f++){let[b,T,m]=x[f],y=[],_=f>=2&&f<=6?p:t;for(let E=0;E<34;E++){let[C,S,M,R]=l[E],I=T*(1+Io(0,b)*(c-.66))*(.96+.08*_())*s,A=r*(b+Io(0,b)**2*M)+.34*(p()-.5);y.push(i.pt(e+C*I,A,n+S*I,m,R*(.84+p()*.32)))}if(f)for(let E=0;E<34;E++){let C=(E+1)%34;i.quad(v[C],v[E],y[E],y[C])}v=y}let g=i.pt(e,r*(.998-h*.2),n,13074515);for(let f=0;f<34;f++)i.tri(v[f],g,v[(f+1)%34])}function U0(i,t,e,n,r,s,o){let l=t()*6,c=s*(.5+t()*.78),u=i.pt(e,n+c,r,o),h;for(let d=0;d<5;d++){let p=l+d*2*xu/5,x=s*(.69+t()*.52),v=Mi(p)*x,g=Ge(p)*x,f=i.pt(e+v,n-.31*s,r+g,o,.39);d||(h=f),i.pt(e+.61*v,n+c*(.56+.43*t()),r+.61*g,o,.97+t()*.23)}for(let d=0;d<5;d++){let p=h+d*2,x=h+(d+1)%5*2;i.quad(x,p,p+1,x+1),i.tri(x+1,p+1,u)}}function Uy(i,t,e,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*t()),c=s*(.05+.84*t()),u=s*(.035+t()*.07),h=Mi(a)*c,d=Ge(a)*c,p=o%3?12162891:8943681;i.tri(i.pt(e+h*.16-u,n-.09,r+d*.16,p,.3),i.pt(e+h*.16+u,n-.09,r+d*.16+u,p,.42),i.pt(e+h+.18*l,n+l,r+d,p,1.55))}}var bi=1384744,Ro=16774104,zi=16733964,gu=6709849;function Fy(i,t,e){let n=me(t)+e*(Ve(t)+.3),r=yt(n,t),s=-t,o=(ui(t+16)-ui(t-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,Ro),i.post(n,r+.79,s,.118,.31,.103,zi),i.post(n,r+.68,s,.111,.11,.105,bi),Yn(o)>.0052&&Math.sign(o)===-e){i.post(n,r+.82,s,.084,1.14,.08,gu);let a=Math.atan(ui(t-16))+.22*e,l=(c,u,h=0)=>[n+c*Mi(a)-h*Ge(a),r+u,s+c*Ge(a)+h*Mi(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),Ro),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),bi);for(let c of[-.52,.52]){let u=c+e*.49,h=c+e*.06;i.panel(l(u,1.17,.023),l(h,1.17,.023),l(h-e*.57,1.71,.023),l(u-e*.57,1.71,.023),16763941),i.panel(l(u-e*.57,1.71,.023),l(h-e*.57,1.71,.023),l(h,2.25,.023),l(u,2.25,.023),16763941)}}else if(t%60===0){i.post(n,r+.75,s,.056,3.52,.056,bi);let a=(u,h)=>{let d=Dt((u-3.52)*1.42,0,1),p=Dt((u-1.21)/3,0,1);return[n+e*(h?.85-d*d*.8:.018),r+u,s+.11*Ge(4*p+t)*h]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[bi,Ro,bi,zi,Ro,zi,zi,zi,zi,zi];for(let u=1;u<l.length;u++){let h=l[u-1],d=l[u];i.panel(a(h,0),a(h,1),a(d,1),a(d,0),c[u-1])}}}function Ny(i,t,e){let n=me(t),r=yt(n,t),s=Ve(t)+1.38,o=Io(r,yt(n-s,t),yt(n+s,t))+7.35,a=-t;for(let c of[-1,1]){let u=n+c*s,h=yt(u,t)-.13;i.post(u,h-.94,a,1.04,o-h+2.32,.81,bi),i.post(u,h-.94,a,1.39,1.19,1.19,bi),i.post(u,h-.94,a,1.13,1.38,.86,gu),i.post(u,h+.44,a,1.11,.84,.85,zi);for(let d=0;d<3;d++){let p=h+1.54+d*.66;i.panel([u-.51,p,a+.41],[u+.51,p+.41,a+.41],[u+.51,p+.72,a+.41],[u-.51,p+.31,a+.41],Ro)}for(let d of[-1,1])i.post(u+d*.507,h,a+.394,.072,o-h+1.28,.068,10263968);for(let d of[-1,1]){let p=u+c*d*1.39;i.post(p,yt(p,t)-.7,a,.056,o-yt(p,t)+3.4,.056,gu),i.post(p,yt(p,t)-.7,a,.161,.884,.161,bi),i.panel([p,o+1.41,a],[p+c*1.53,o+1.16,a-.43],[p+c*1.53,o+2.11,a-.43],[p,o+2.7,a],d>0?zi:bi)}}i.post(n,o,a,2*s+1.05,1.91,1.04,bi),i.post(n,o-.11,a,2*s+1.05,.12,1.04,zi),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,gu),i.post(n,o-.17,a,2*s+.25,.07,.77,bi);for(let c of[-1,1])for(let u=0;u<7;u++)for(let h=0;h<5;h++)(u+h)%2===0&&i.post(n+c*(s-u*.36),o+.05+h*.36,a+.546,.36,.36,.04,Ro);if(!e.has(t)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(t===46?"DUST RIOT   /   START":t===un?"FINISH":t/1e3+" KM    /    DUST RIOT",512,62,950);let h=new an(c);h.colorSpace=Se,h.anisotropy=4,e.set(t,new Ee({map:h}))}let l=new $t(new Ue(Ty(13.5,2*s-5.3),1.69),e.get(t));return l.position.set(n,o+.945,a+.556),l}function Mf(i,t,e,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,h=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],d;for(let p=0;p<=o;p++){let x=t+p*s,v=Ve(x)+r+.48*Ge(p*.87),g=me(x)+e*v,f=-x,b=yt(g,x),T=p===u||p===o,m=.92-.36*n()-(T?.83:0),y=e*(.21*n()+(T?.57:0)),_=h.map(([E,C])=>[g+y*C-e*(E+.08),b+m+C,f+.18*C]);if(T||(i.post(g,b-.81,f,.143,m+1.23,.171,a),i.post(g,b+m+.306,f,.167,.095,.197,c),i.post(g-e*.134,b+m-.034,f,.142,.068,.072,2696997)),p&&p!==u+1){let E=n()>.5;for(let C=1;C<_.length;C++){let S=C===9||C===4?a:E&&C>5?c:l;i.panel(d[C-1],_[C-1],_[C],d[C],S,.64+.31*n(),.75+.33*n())}}d=_}}function By(i){let t=new ue({vertexColors:!0,roughness:.92,side:de});return t.onBeforeCompile=e=>{e.uniforms.wearAtlas={value:i},e.vertexShader=`varying vec3 vSurface;
`+e.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vSurface=position;
  `),e.fragmentShader=`varying vec3 vSurface;uniform sampler2D wearAtlas;
`+e.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 local=vec2(vSurface.x*.76+vSurface.z*.63,vSurface.y-.12*vSurface.z);
   vec4 corrosion=texture2D(wearAtlas,local*vec2(.42,.13));
   vec4 grit=texture2D(wearAtlas,local*vec2(2.9,2.38));
   float gritAmount=.64*corrosion.b+.28*grit.b+.08*grit.r;
   float metal=1.-smoothstep(.017,.115,abs(diffuseColor.r-diffuseColor.g));
   float rust=smoothstep(.58,.71,gritAmount)*metal;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.055,.016),rust*.82);
   diffuseColor.rgb*=.47+.93*gritAmount+.11*grit.r;
  `)},t}function*Oy(i,t,e,n,r){let s=L0(),o=Co(38708+i),a=!1,l=L0(),c=Co(i+9476),u=Co(8517+i),h=[],d=ci(i),p=i<2e3||i>5900&&i<8100,x=Co(11689+i*23);i>=0&&i<un&&d<.65&&(i===0?(Mf(l,19,1,x),Mf(l,74,-1,x)):x()<(p?.67:.32)&&Mf(l,i+7+x()*67,x()>.5?1:-1,x));for(let v of[-1,1]){for(let g=0;g<t;g+=12){let f=i+g;f>=0&&f<=un&&Yn(f-46)>4&&Yn(f-1e3*Math.round(f/1e3))>3&&Fy(l,f,v)}if(yield,d<.5&&o()<(p?.81:.24)){let g=i+o()*t,f=me(g)+v*(p?164+o()*51:184+o()*65),b=p?41+o()*44:22+o()*26,T=p?2+Math.floor(o()*3):2;for(let m=0;m<T;m++){let y=f+v*o()*25,_=-g+o()*90-45,E=m===0?34+o()*19:14+o()*19;Ly(s,o,y,_,b*(1-m*.17)+o()*3,E),a=!0}}for(let g=0;g<48;g++){g%16===0&&(yield);let f=i+c()*t,b=Ve(f)+.78+c()**2*19,T=me(f)+b*v,m=.11+c()**2*(b<Ve(f)+4?.29:.76);if(g%3===0&&d<.8){let y=2+c()*3;for(let _=0;_<y;_++){let E=T+c()-.5,C=f+c()-.5;Uy(l,c,E,yt(E,C)-.045,-C,.15+c()*.77)}}else if(d<.5||c()>.57){let y=1+c()*2.3;for(let _=0;_<y;_++){let E=T+c()-.5,C=f+c()-.5;U0(l,c,E,yt(E,C)-m*.21,-C,m,c()>.42?10049332:12748883),m*=.47}}}}if(d<.7)for(let v=0;v<28;v++){v===14&&(yield);let g=i+u()*t,f=(u()>.5?-1:1)*(Ve(g)-1.73+u()*5.26),b=.047+u()**2*.102,T=5+u()*12;for(let m=0;m<T;m++){let y=g+(u()-.5)*4.3,_=me(y)+f+u()+u()-1,E=b*(.21+.81*u()**2);U0(l,u,_,yt(_,y)-E*.34,-y,E,u()>.41?9133888:11501914)}}for(let v=Math.ceil(i/1e3)*1e3;v<i+t;v+=1e3)v>=0&&v<=un&&h.push(Ny(l,v===0?46:v,n));if(yield,a){let v=s.finish(r);v.castShadow=v.receiveShadow=!1,h.push(v),yield}return h.push(l.finish(e)),h}function F0(i){let t=Ay(),e=Iy(t),n=Dy(t),r=By(t),s=120,o=new Map,a=new Map,l=new Map;function*c(u){let h=u*s,d=yield*Py(h,s,e),p=yield*Oy(h,s,r,a,n);return[d,...p]}return(u,h=me(u))=>{let d=Math.floor(u/s);for(let[v,g]of o)if(v<d-1||v>d+5){for(let f of g)i.remove(f),f.geometry.dispose();o.delete(v)}for(let v of l.keys())(v<d-1||v>d+5)&&l.delete(v);for(let v=d-1;v<=d+5;v++)if(!o.has(v)){l.has(v)||l.set(v,c(v));let g=l.get(v),f=g.next();if(v<=d+2)for(;!f.done;)f=g.next();if(f.done&&(o.set(v,f.value),i.add(...f.value),l.delete(v)),v>d+2)break}let p=h-me(u),x=Math.sign(p)*Io(0,Yn(p)-20)*oi((Yn(p)-20)/20);for(let v of o.values())for(let g of v)g.material===n&&(g.position.x=x)}}var{min:Oa,max:zy,abs:Sf,sin:vu,cos:ky,hypot:Vy,random:Nn}=Math;function Gy(){let t=new Uint8Array(262144),e=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),h=Math.floor(c),d=l-u,p=c-h;d=d*d*(3-2*d),p=p*p*(3-2*p);let x=u&255,v=u+1&255,g=(h&255)*256,f=(h+1&255)*256;return(s[g+x]*(1-d)+s[g+v]*d)*(1-p)+(s[f+x]*(1-d)+s[f+v]*d)*p}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,h=(l-128)/128,d=0,p=.77,x=2*u+o(u*3,h*3)*.62,v=2*h+o(h*3,u*3)*.62;for(let b=0;b<6;b++){d+=p*(o(x+23,v+16)-.5),p*=.57;let T=x;x=x*1.61-v*1.23,v=T*1.23+v*1.61}let g=u*u+h*h,f=zy(0,1-g);e[l*256+c]=Dt((f+d*.92-.19)*f*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,h=u*4;t[h]=Dt(128+(e[u-1]-e[u+1])*860,0,255),t[h+1]=Dt(128+(e[u-256]-e[u+256])*860,0,255),t[h+2]=r()*255,t[h+3]=e[u]*255}let a=new Gn(t,256,256);return a.magFilter=qe,a.minFilter=dn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function N0(i,t,e){let n=e?9e3:1900,r=e?new jt:new ti,s=e?ee:sn,o=new s(new Float32Array(n*4),4).setUsage(Ce),a=new s(new Float32Array(n*4),4).setUsage(Ce),l=new s(new Float32Array(n*4),4).setUsage(Ce);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),e?(r.setAttribute("position",new ee(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new Xt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new ge({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`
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
    ${e?`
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
   ${e?`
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
   }`}),u=e?new Jr(r,c):new $t(r,c);u.frustumCulled=!1,u.renderOrder=e?5:4,i.add(u);let h=0,d=0;return{add(p,x,v,g,f,b,T,m,y,_,E){let C=h++%n;o.setXYZW(C,p,x,-v,t.clock.value-E),a.setXYZW(C,g,f,b,T),l.setXYZW(C,e?Nn()**.68:Nn(),m,y,_),d++},update(){if(!d)return;let p=Oa(n,h);e?r.setDrawRange(0,p):r.instanceCount=p;for(let x of[o,a,l])x.needsUpdate=!0;d=0},clear(){h=d=0,e?r.setDrawRange(0,0):r.instanceCount=0}}}function Hy(i,t){let n=new jt,r=new Uint16Array(2200*6),s=new ee(new Float32Array(2200*12),3).setUsage(Ce),o=new ee(new Float32Array(2200*16),4).setUsage(Ce);for(let d=0;d<2200;d++){let p=d*4;r.set([p,p+1,p+2,p+2,p+1,p+3],d*6)}n.setIndex(new ee(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new ge({transparent:!0,uniforms:t,depthWrite:!1,side:de,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new $t(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function h(d,p,x,v){let g=p.x+x*.302*p.cy,f=p.s-x*.302*p.sy;s.setXYZ(d,g,yt(g,f)+.023,-f),o.setXYZW(d,x,p.travel,t.clock.value,v)}return{add(d,p,x){let v=c++%2200*4;h(v,d,-1,x),h(v+1,d,1,x),h(v+2,p,-1,x),h(v+3,p,1,x),u=!0},update(){u&&(n.setDrawRange(0,Oa(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function B0(i){let t={cloud:{value:Gy()},clock:{value:0},px:{value:720},pace:{value:new X},sun:{value:new X(42,29,-33).normalize()}},e=N0(i,t,!1),n=N0(i,t,!0),r=Hy(i,t),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,t.clock.value=0,e.clear(),n.clear(),r.clear()}function u(h,d,p,x,v=h.i===0){if(d<=0)return;let g=h.land>.16&&h.land>(o[h.i]||0)+.055;o[h.i]=h.land;let f=vu(h.yaw),b=ky(h.yaw),T=h.model===1||h.model===3?1.37:1.327;v&&t.pace.value.set(h.vx,h.vy,-h.v*b);let m=Dt((Sf(h.x-me(h.s))-Ve(h.s)+2)/4,0,1),y=Dt((h.vx-h.v*f)/6,-1,1),_=Dt(Sf(y)+Sf(h.steer)*.42,0,1.35),C=Dt(h.v/46,0,1.19)*(.86+m*.64+h.boost*.33+_*.44)*(1-ci(h.s)*.66);for(let S=0;S<4;S++){let M=x?.[S],R=h.i*4+S,I=M?.d??(S<2?-1:1),A=M?.z??(S%2?T:-T),D=A>0,N=M?.contact,O=N?.x??h.x+I*.93*b-A*f,it=N?.s??h.s-A*b-I*.93*f,H=N?.y??yt(O,it),ct=N?.load??1;if((N?N.gap>.052||ct<=0:h.y-A*vu(h.pitch)+I*.93*vu(h.roll)-H>.237)||h.v<1.6&&!g){s[R]=null;continue}let K=s[R],j=K?Vy(it-K.s,O-K.x):0;(j>9||K&&it<K.s)&&(K=null);let J=K?K.travel+j:0,ut=(g||!K&&(h.land>.135||ct>1.48))&&t.clock.value-(a[R]??-1)>.16;ut&&(a[R]=t.clock.value);let et=s[R]={x:O,s:it,sy:f,cy:b,travel:J,y:H},q=Dt(.42+.58*ct+.21*I*y,.33,1.38);K&&j>.002&&r.add(K,et,(D?.84:.34)*(.78+m*.29+_*.21)*q);let Z=(K?j:Oa(h.v*d,.6))*q,lt=Oa(1.65,(D?1:.56)*C*q),Q=Math.floor(Nn()+Z*(v?7.6:p?2.9:1.17)*(D?1:.42)+(ut?v?18:p?9:4:0)),ot=p?Math.floor(Nn()+Z*(v?68:7)*(D?1:.24)*(1+_*.33)+(ut?v?138:39:0)):0;for(let gt=0;gt<Q+ot;gt++){let ht=gt>=Q,z=ht||Nn()<(v?.71:D?.52:.37),Pt=K&&!ut?Nn():0,At=(Nn()-.5)*.36,Rt=O+(K?(K.x-O)*Pt:0)+At*b,Tt=it+(K?(K.s-it)*Pt:0)-At*f,Lt=H+(K?(K.y-H)*Pt:0),It=Nn(),_t=(ut?1.85:.5+lt)*(.32+.68*It),Zt=z?(.17+.38*It)*h.v:0,k=(I*(D?3.2:3.85)+(Nn()-.5)*4.2+y*2.9)*_t,P=(D?Nn()*6:Nn()*4-6)*_t-Zt,w=k*b-P*f,B=k*f+P*b,L=(ht?5.14:z?4.2:3.25)*_t+Zt*vu(h.pitch),V=ht?.23+.39*It:z?.29+.31*It:1.28+Nn()*.84,F=ht?.007+.025*Nn()**3:(z?.62:1.27)*(.64+Nn()*.66)*(ut?1.38:1),W=ht?.91:(z?.81:v?.263:.323)*Oa(1.2,lt+.14)*(p?1:1.18);(ht?n:e).add(Rt,Lt+.095,Tt,w,L,B,V,F,W,+z,(ut?0:Pt-1)*d)}}}return{emit:u,clear:c,update(h,d){l||(l=i.children.find(p=>p.isDirectionalLight)),l&&t.sun.value.subVectors(l.position,l.target.position).normalize(),t.clock.value+=h,t.px.value=d,e.update(),n.update(),r.update()}}}var{PI:wf,sin:Dr,cos:za,abs:Po,random:Wy,max:Vi,min:ds}=Math,O0=X;function Xy(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new an(e);return n.colorSpace=Se,n}function qy(i){let t=new jr().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let l=o.createLinearGradient(0,251,0,407);l.addColorStop(0,"#e2b184"),l.addColorStop(1,"#ae7855"),o.fillStyle=l,o.fillRect(0,252,1024,260);let c=new an(s);c.mapping=to,c.colorSpace=Se,i.environmentIntensity=.24,i.environment=c});t.colorSpace=Se,t.wrapS=Ci;let e=new ge({side:fn,depthWrite:!1,uniforms:{photo:{value:t}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new $t(new Ye(1120,44,28),e);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function Yy(i){let t=new $r(1,1,Li),e=new Kn(1,1,{depthTexture:t,samples:0,colorSpace:Se}),n=new Ys,r=new ts(-1,1,1,-1,0,1),s={frame:{value:e.texture},depthMap:{value:t},px:{value:new Nt},focal:{value:0},motion:{value:0},seed:{value:0}},o=new ge({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new $t(new Ue(2,2),o)),(a,l,c,u)=>{let{width:h,height:d}=i.domElement,p=h*d>36e5?0:ds(2,i.capabilities?.maxSamples||0);e.samples!==p&&(e.dispose(),e.samples=p),e.setSize(h,d),s.px.value.set(1/h,1/d),s.focal.value=.5*d*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(e),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function z0(i,t,e=null){let n=new Ys,r=new hn(63,1,.14,1500),s=qy(n),o=F0(n),a=D0(n),l=B0(n),c=I0(n);n.fog=new ia(16766629,.00345);let u=new pa(16771271,3.2);n.add(u,u.target,new da(15201279,14788728,1.25)),t.shadowMap.enabled=!0,t.shadowMap.type=ma,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,i.replaceChildren(t.domElement);let h=Xy(64,I=>{let A=I.createRadialGradient(32,32,1,32,32,32);A.addColorStop(0,"#fff"),A.addColorStop(.55,"#ffffffb0"),A.addColorStop(1,"#ffffff00"),I.fillStyle=A,I.fillRect(0,0,64,64)}),d=new on(new Ue(1,1).rotateX(-wf/2),new Ee({map:h,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),p=new _e;d.frustumCulled=!1,d.instanceMatrix.setUsage(Ce),d.renderOrder=-1,n.add(d);let x=Yy(t),v=R0(n),g=[],f=0,b=0,T=0,m=0,y=1,_=!1,E=0;function C(I,A=0,D=!1){y=1,m=0,E=0,D!==_&&(_=D,u.shadow.mapSize.setScalar(ds(t.capabilities.maxTextureSize,D?4096:2048)),u.shadow.map?.dispose(),u.shadow.map=null);for(let N of g)n.remove(N.group,N.shade),N.shade.geometry.dispose(),N.shade.material.dispose(),N.dispose?.();v.reset(),l.clear(),T=b=f=0,g=I.list.map(N=>{let O=y0(N.model,N.i===A,N.i===A?N.shockColor:null,I.series||0,!!e&&N.i===A);return O.shade=new $t(new Ue(3.8,5.85,5,8).rotateX(-wf/2),new Ee({color:4661526,map:h,depthWrite:!1,transparent:!0})),n.add(O.group,O.shade),O})}let S=new O0,M=new O0;function R(I,A,D,N,O=null){let it=innerWidth,H=innerHeight,ct=ds(3840/it,2160/H,(t.capabilities.maxTextureSize||4096)/Vi(it,H)),ft=_||O?.capture?ct:ds(Vi(1,devicePixelRatio),ct)*y;(t.domElement.width!==Math.floor(it*ft)||t.domElement.height!==Math.floor(H*ft))&&t.setDrawingBufferSize(it,H,ft),o(A.s,A.x),e||a(I,A,D),c(I,A,D);let K=A.y,j=A.s,J=A.x;u.position.set(J+42,K+29,-j-33),u.target.position.set(J,K,-j),v.step(I,A,g,D),d.count=0;for(let Q of I.list){let ot=g[Q.i];if(ot.group.visible=ot.shade.visible=!Q.out&&Po(Q.s-j)<290&&Po(Q.x-J)<290&&(!Q.done||Q===A),Q.reboot||Q.out){ot.group.visible=ot.shade.visible=!1,v.tumble(Q,ot,D);continue}if(!ot.group.visible)continue;ot.update(Q,D);let gt=yt(Q.x,Q.s),ht=ot.shade.geometry.attributes.position,z=Dr(Q.yaw),Pt=za(Q.yaw);for(let At=0;At<ht.count;At++){let Rt=ht.getX(At),Tt=ht.getZ(At);ht.setY(At,yt(Q.x+Rt*Pt-Tt*z,Q.s-Rt*z-Tt*Pt)-gt)}if(ht.needsUpdate=!0,ot.shade.position.set(Q.x,gt+.048,-Q.s),ot.shade.rotation.y=-Q.yaw,ot.shade.material.opacity=.73/(1+Vi(0,Q.y-gt)*2.5),Po(Q.s-j)<50)for(let At of ot.tires){let Rt=At.contact;if(!Rt||Rt.gap>.22)continue;let Tt=Math.sqrt(1-Rt.gap/.22)*(.86+.14*ds(Rt.load,1.6));p.position.set(Rt.x,Rt.y+.035,-Rt.s);let Lt=Math.atan2(yt(Rt.x,Rt.s+.38)-yt(Rt.x,Rt.s-.38),.76),It=Math.atan2(yt(Rt.x+.27,Rt.s)-yt(Rt.x-.27,Rt.s),.54);p.rotation.set(Lt,-Q.yaw-(At.z<0?Q.steer*.37:0),It,"XZY"),p.scale.set(.69*Tt,1,.91*Tt),p.updateMatrix(),d.setMatrixAt(d.count++,p.matrix)}Po(Q.s-j)<130&&Po(Q.x-J)<130&&l.emit(Q,D,Po(Q.s-j)<24,ot.tires,Q===A)}d.instanceMatrix.needsUpdate=!0,l.update(D,H*ft*.89);let ut=1-Math.exp(-D*7);T+=(A.yaw*.78+Math.atan2(A.vx,Math.max(A.v,4))*.13-T)*ut;let et=Dt((A.v-10)/55,0,1);f+=(A.boost-f)*ut;let q=N===1?13.1:N===4?7.35+.49*et+.4*f:10.36+.48*et+.29*f,Z=N===1?6.07:N===4?2.83+.25*et:3.98+.32*et,lt=.091*v.shake+.049*A.hit+.034*A.land;if(O){let Q=O.angle-A.yaw,ot=O.dist*Math.cos(O.elev),gt=J+ot*Dr(Q),ht=j-ot*za(Q);r.position.set(gt,Vi(K+1.05+O.dist*Dr(O.elev),yt(gt,ht)+.22),-ht),S.set(J,K+1.03,-j)}else if(N===2)r.position.set(J+8.93,K+1.33,-j+3.2+2.8*Dr(I.t*1.12)),r.position.y=Vi(r.position.y,yt(r.position.x,-r.position.z)+.32),S.set(J,K+1.03,-j+.55);else if(N===3){let Q=Dt(I.t/5.8,0,1),ot=12+Dr(wf*Q)*4;r.position.set(J-ot,Vi(yt(J-ot,j+18-35*Q)+1.5,K+1.45),-j-18+35*Q),S.set(J,K+1.02,-j-.47)}else{let Q=J-q*Dr(T),ot=j-q*za(T),gt=Vi(K+Z+.16*f,yt(Q,ot)+1.34);for(let z=2;z<6;z++){let Pt=z/6,At=yt(J+Pt*(Q-J),j+Pt*(ot-j));gt=Vi(gt,K+1+(At+.48-K-1)/Pt)}r.position.set(Q,gt,-ot);let ht=yt(J+Dr(T)*14,j+14*za(T))-yt(J,j);b+=(Dt(ht*.52,-1.12,1.07)-b)*ut,S.set(J+Dr(T)*11,K+1.28+b-Vi(0,gt-K-Z-.16*f)*11/q,-j-11*za(T))}O||v.follow(A,r,S),O||(r.position.y+=lt*(Wy()-.5)*4),r.fov=O?34:N===3?23:N===2?40:(N===1?64:N===4?54:58)+et*8.5+f*5.5,e&&(r.aspect=it/H,e.view(r,S,g[0].group,D)),r.aspect=it/H,r.updateProjectionMatrix(),r.lookAt(S),!O&&!e&&r.rotateZ(-A.steer*.022),s.position.copy(r.position),v.update(D,r),O||y>.72?x(n,r,O||N===2||N===3?0:et*et*.009+f*.024,I.t):t.render(n,r),!_&&!O&&D>.001&&(m=m*.95+ds(.08,D)*.05,E++,E>42&&m>.031&&y>.53&&(y=Vi(.53,y*.84),E=0,m=.019),E>220&&m<.018&&y<1&&(y=ds(1,y/.84),E=0,m=.021))}return{quality:!0,reset:C,replay(){T=b=f=0,v.reset(),l.clear()},draw:R,project(I){return M.set(I.x,I.y+3,-I.s).project(r),M.z<1&&M.z>0?[(M.x+1)*innerWidth/2,(1-M.y)*innerHeight/2]:null}}}function k0(i,t){let e=document.createElement("div"),n=document.createElement("div");e.id="deck",n.id="hands",i.append(e,n);let r=zn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",e.append(a),a});return()=>{let s=t.pilot&&t.mode==="eyes";if(e.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(t.yaw),u=Math.cos(t.yaw),h=Math.cos(t.pitch),d=Math.sin(t.pitch);function p(b,T){b-=t.x,T-=t.z;let m=u*b+c*T,y=c*b-u*T+.065,_=.51+t.bob,E=y*h+_*d;return[o*.5*E+l*m,a*.5*E+l*(_*h-y*d),0,E]}let x=p(-1.215,-2.16),v=(b,T)=>p(b-1.215,T-2.16).map((m,y)=>m-x[y]),g=[...v(.0025,0),...v(0,.0025),0,0,1,0,...x];e.style.transform="matrix3d("+g.join(",")+")",t.marks=zn.map(([b,T],m)=>{r[m].className=t.fix[m]===3?"fixed":m===t.target?"hot":"";let[y,_,,E]=p(b,T);return[100*y/E/o,100*_/E/a,E<.01?2:.5]});let f=Math.round(t.hit*11);return n.style.backgroundPosition=f%3*50+"% "+Math.floor(f/3)*100/3+"%",n.style.transform="translateY("+((.724-t.pitch)*l+t.bob*a)+"px)",!0}}var{abs:ps,cos:Zy,sin:Rn,min:Si,max:Lr,PI:ka,random:ai,floor:In}=Math,te="#10171d",Cn="#37404a",mn="#a6b0ac",Gi="#fff4d4",Ur="#ff4917",V0=kr.map(i=>"#"+i.color.toString(16).padStart(6,"0")),Hi=i=>{let t=Rn(i*834.127)*6173.54;return t-In(t)},G0=["07","21","46","13","88"];function H0(i){let t=new Image,e=0,n=!1;t.onload=()=>{n=!0},t.src="rigs.webp";let r=k=>"#"+(k.shockColor??ys[qa[e][k.model]]).toString(16).padStart(6,"0");function s(k,P){let w=P?1.06:1.23;a.drawImage(t,480*(e-1),280*(k.model+(P?5:0)),480,280,-2.4*w,-2.65*w,4.8*w,2.8*w)}let o=document.createElement("canvas"),a=o.getContext("2d",{alpha:!1});i.replaceChildren(o);let l,c,u,h,d,p,x,v=0,g=!1,f,b,T,m=(k,P,w,B,L)=>{a.fillStyle=k,a.fillRect(P,w,B,L)};function y(k,...P){a.beginPath(),a.moveTo(P[0],P[1]);for(let w=2;w<P.length;w+=2)a.lineTo(P[w],P[w+1]);a.closePath(),a.fillStyle=k,a.fill()}function _(k,P,...w){a.beginPath(),a.moveTo(w[0],w[1]);for(let B=2;B<w.length;B+=2)a.lineTo(w[B],w[B+1]);a.lineWidth=P,a.strokeStyle=k,a.stroke()}function E(k,P,w,B,L=B){a.fillStyle=k,a.beginPath(),a.ellipse(P,w,B,L,0,0,2*ka),a.fill()}function C(k,P,w,B,L){a.save(),a.translate(P,w),a.scale(B/64,B/64),a.fillStyle=L,a.font="italic 900 64px Arial",a.textAlign="center",a.fillText(k,0,0),a.restore()}function S(k,P,...w){let B=a.createLinearGradient(0,k,0,P);return w.forEach((L,V)=>B.addColorStop(V/(w.length-1),L)),B}function M(){let k=document.createElement("canvas");k.width=k.height=96;let P=k.getContext("2d");for(let w=0;w<44;w++){let B=27+ai()*42,L=27+ai()*42,V=6+ai()*21,F=P.createRadialGradient(B,L,0,B,L,V);F.addColorStop(0,"#ffedc048"),F.addColorStop(.6,"#ffcf8a20"),F.addColorStop(1,"#ee994400"),P.fillStyle=F,P.fillRect(B-V,L-V,V*2,V*2)}return k}let R=M(),I=new Image;I.src="sky.webp";let A=new Image,D;A.onload=()=>{let k=document.createElement("canvas");k.width=k.height=512;let P=k.getContext("2d");P.drawImage(A,0,0,512,512);let w=P.getImageData(0,0,512,512);for(let B=0;B<w.data.length;B+=4){let L=127+(w.data[B+1]-174)*2;w.data[B]=w.data[B+1]=w.data[B+2]=L}P.putImageData(w,0,0),D=a.createPattern(k,"repeat")},A.src="sand.webp";function N(){if(m(S(-c*.07,x+c*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,l,c),I.naturalWidth){let k=Lr(l*1.62,c*2.9),P=k*I.naturalHeight/I.naturalWidth,w=g?.1+.04*Rn(f.s*.007):Dt(.08+v*.32,-.46,.46);a.drawImage(I,(l-k)*(.5+w),x-.844*P,k,P)}for(let k=0;k<3;k++){a.beginPath(),a.moveTo(0,c);for(let P=0;P<l+32;P+=32){let w=P/c+v*.83+(g?f.s*.007:f.x*.003);a.lineTo(P,x+c*(.024*k+.023+.023*Rn(w*6+k*5)+.013*Rn(w*17+1.3*k)))}a.lineTo(l,c),a.fillStyle=["#da985e","#c18149","#e6a35c"][k],a.fill()}m(S(x-.13*c,x+.1*c,"#ffcc8c00","#ffd19a38","#ffc67500"),0,x-.13*c,l,.23*c)}function O(k,P,w){if(g)return[l*.51+(w-f.s)*b,T+(f.y-P)*b,b];let B=w-d;if(B<=.28)return null;let L=u/B;return[l*.5+(k-h)*L-u*v,x+(p-P)*L,L]}function it(k){return!f||k.s<f.s-2||k.s>f.s+240?null:O(k.x,k.y+2.91,k.s)?.slice(0,2)||null}function H(k){let P=me(k),w=Ve(k);for(let B of[-1,1]){let L=P+B*w,[V,F,W]=O(L,yt(L,k),k);V<-W||V>l+W||(m(te,V-.072*W,F-1.8*W,.144*W,1.8*W),m(Gi,V-.085*W,F-1.56*W,.17*W,.38*W),m(Ur,V-.085*W,F-1.84*W,.17*W,.31*W),k%48===0&&(m(te,V-.04*W,F-4.9*W,.08*W,3.46*W),y(Ur,V,F-4.9*W,V+B*W,F-4.75*W,V+B*W,F-2.5*W,V,F-2.72*W),y(Gi,V,F-4.26*W,V+B*W,F-4.11*W,V+B*W,F-3.46*W,V,F-3.61*W)))}}function ct(k){let P=me(k),w=Ve(k)+1,[B,L,V]=O(P,yt(P,k),k);a.save(),a.translate(B,L),a.scale(V,V),m(te,-w-.48,-9.8,w*2+.96,2.19),m(Ur,-w-.48,-7.76,w*2+.96,.18);for(let F of[-1,1]){m(te,F*w-.48,-9.8,.96,11);for(let W=0;W<5;W++)m(Ur,F*w-.48,-7+W*1.54,.96,.66);for(let W=0;W<7;W++)for(let nt=0;nt<4;nt++)(W+nt)%2&&m(Gi,F*(w-.5*W)-.25,-9.8+nt*.51,.51,.51)}C(k===46?"DUST  RIOT":k===un?"FINISH":k/1e3+" KM",0,-8.12,1.71,Gi),a.restore()}let ft=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],K=!1;function j(k){let P=me(k),w=Ve(k),B=[],L=ps(f.x-P);for(let V of ft){let F=ps(V)<=16?V*w/16:V+Math.sign(V)*(w-16),W=P+(ps(V)===450?Math.sign(V)*Lr(450,L+460):F);B.push(O(W,yt(W,k),k))}if(K){let V=B[22],F=B[0],W=[];for(let nt of[-1,1]){let rt=[B[11+nt*5]];for(let G=14;G<=246;G+=8){let $=P+nt*G;rt.push(O($,yt($,k),k))}rt.push(nt<0?F:V),W.push(rt)}B.bands=W}return B}function J(k,P,w,B,L,V){let[F,W,nt]=k[w],[rt,G,$]=P[w];y(V,F+nt*B,W,F+nt*(B+L),W,rt+$*(B+L),G+.65,rt+$*B,G+.65)}function ut(k,P,w){let B=ci(k),L=me(k),V=yt(L,k+1)-yt(L,k),F=Dt((k-f.s)/270,0,.79);for(let W of P.bands?[-1,0,1]:[-1]){let nt=W<0?P:P.bands[W],rt=W<0?w:w.bands[W];for(let G=W<0&&P.bands?6:0;G<(W<0&&P.bands?16:nt.length-1);G++){let[$,Y]=nt[G],[mt,xt]=nt[G+1],[wt,Gt]=rt[G],[tt,St]=rt[G+1];if(Lr($,mt,wt,tt)<0||Si($,mt,wt,tt)>l||Si(Y,xt,Gt,St)>c)continue;let Et=W<0&&G>=6&&G<16,Bt=mt===$?0:(xt-Y)/(mt-$),bt=Dt(V*-.54+Bt*.31+(Et?-.135:.003)+.032*Rn(G*.83+k*.034)+.03*Hi(k),-.3,.17),vt="rgb("+In(236+bt*121+B*3)+","+In(166+bt*144+B*51+F*24)+","+In(93+bt*106+B*84+F*40)+")";y(vt,$-.75,Y-.35,mt+.75,xt-.35,tt+.75,St+1,wt-.75,Gt+1)}}if(D&&k-f.s<28&&P[11][1]<c&&w[11][1]>0){let W=(P[11][2]+w[11][2])*.5,nt=Lr(.2,w[11][1]-P[11][1]);a.save(),a.beginPath();for(let[mt,xt]of P)a.lineTo(mt,xt);for(let mt=w.length-1;mt>=0;mt--)a.lineTo(w[mt][0],w[mt][1]);a.clip(),a.globalCompositeOperation="overlay",a.globalAlpha=.52*(1-Dt((k-f.s)/28,0,1));let rt=l*.5-u*v-h%7*W,G=w[11][1]+k%7*nt,$=W*7/512,Y=nt*7/512;a.translate(rt,G),a.scale($,Y),m(D,-rt/$,-G/Y,l/$,c/Y),a.restore()}if(k-f.s<95){for(let W of[8,11,14])for(let nt of[-1,1]){let rt=1.02*nt+Rn(k*.023+W*.61)*.54;J(P,w,W,rt,.42,"#64371f37"),J(P,w,W,rt+.42,.081,"#ffe4a33f")}for(let W=0;W<(k-f.s<25?18:2);W++){let nt=7+In(Hi(k*3+W)*9),[rt,G,$]=P[nt],Y=Hi(k+11*W)*3-.6;m(W%2?"#793c2833":"#ffe1a659",rt+Y*$,G,.11*$+.1,.022*$+.35)}}if(k%5===0){let W=Hi(k+3)>.5?1:-1,nt=L+W*(Ve(k)+1+Hi(k+2)*18),[rt,G,$]=O(nt,yt(nt,k),k),Y=$*(.22+Hi(k)*1.25);rt>-Y&&rt<l+Y&&(E("#9f542a8c",rt-Y*.5,G,Y*1.29,Y*.18),y("#794736",rt-Y,G,rt-.5*Y,G-Y*.71,rt+Y*.4,G-Y*.82,rt+Y,G-.11*Y,rt+.47*Y,G+Y*.09),y("#c77d4f",rt-.5*Y,G-Y*.71,rt+.41*Y,G-Y*.83,rt+Y,G-.1*Y,rt-.03*Y,G-.29*Y))}k%16===0&&H(k),(k===46||k>0&&k<=un&&k%1e3===0)&&ct(k)}let et=[],q=[],Z=0;function lt(k){let P=k.round%2?1:-1,w=O(k.x+P*.98,k.y+1.77,k.s+1.26),B=O(k.x+k.dx,k.y+1.91+k.dy,k.s+k.beam);!w||!B||(_("#ff9424af",4,w[0],w[1],B[0],B[1]),_("#fff9b4",1.6,w[0],w[1],B[0],B[1]),E("#ffe05a",w[0],w[1],w[2]*.22),E(Gi,w[0],w[1],w[2]*.13))}function Q(k,P){for(;Z<k.spent.length;){let w=Dn[k.spent[Z++]];q.push({x:w.x,s:w.s,y:yt(w.x,w.s),t:0})}for(let w of k.list){let B=et[w.i]??={};if(w.wreck&&B.wreck!==w.wreck&&q.push({x:w.x,s:w.s,y:w.y,t:0,driver:!0}),w.det&&B.det!==w.det&&q.push({x:w.tx,s:w.ts,y:w.ty,t:0}),w.use&&B.use!==w.use&&w.used!==1&&q.push({x:w.ox,s:w.os,y:w.oy,t:0,kind:w.used}),w.used===1&&k.t-w.useT<.8){let L=Dt((k.t-w.useT)/.8,0,1),V=O(w.ox+L*(w.tx-w.ox),w.oy+L*(w.ty-w.oy)+20*L*(1-L),w.os+L*(w.ts-w.os));V&&(E(te,V[0],V[1],V[2]*.24),E("#ff7821",V[0],V[1],V[2]*.17))}B.wreck=w.wreck,B.det=w.det,B.use=w.use}for(let w=q.length-1;w>=0;w--){let B=q[w],L=B.t+=P,V=B.kind===3?4:B.kind===2?.65:2.2;if(L>V){q.splice(w,1);continue}let F=O(B.x,B.y,B.s);if(!F)continue;let[W,nt,rt]=F;if(a.save(),a.translate(W,nt),a.scale(rt,rt),a.globalAlpha=Dt((V-L)*1.7,0,1),B.kind===2)a.beginPath(),a.ellipse(0,0,22*L,4*L,0,0,ka*2),a.lineWidth=.145,a.strokeStyle="#de92ff",a.stroke();else{for(let G=0;G<16;G++){let $=(1+Hi(23*G))*Si(1,.2+4*L),Y=Zy(G*2.4)*$*1.2,mt=-$*(1+.6*Rn(G))-L*2,xt=a.createRadialGradient(Y,mt,0,Y,mt,$*1.8);!B.kind&&L<.5+.18*Hi(G)?(xt.addColorStop(0,"#fffadc"),xt.addColorStop(.38,"#ffb911"),xt.addColorStop(.72,"#fc4300bd")):(xt.addColorStop(0,"#26242bd9"),xt.addColorStop(.51,"#504b49b3")),xt.addColorStop(1,"#52453700"),E(xt,Y,mt,$*1.8)}if(B.driver){a.translate(6*L,-1.3-Lr(0,L*(10-6*L))),a.rotate(L*6),_(te,.36,0,-.3,0,.37),E(mn,0,-.57,.22);for(let G of[-1,1])_(te,.145,0,-.21,G*.52,-.36,G*.73,.06),_(Cn,.18,0,.27,G*.32,.61,G*.46,1.02)}}a.restore()}}function ot(k){let[P,w,B]=O(k.x,k.y,k.s),L=V0[k.model],V=yt(k.x,k.s),F=O(k.x,V,k.s);if(P<-4*B||P>l+4*B||w<0||w>c+4*B)return;k.round&&(k.shot>.047&&k.ammo||!k.ammo&&k.shot>(k.fury?.68:1.58))&&lt(k),a.save(),a.translate(...F.slice(0,2)),a.scale(B,B),a.globalAlpha=Dt(.71-(k.y-V)*.11,.1,.7),E("#51291e",-.17,.015,1.87,.28),a.restore(),a.save(),a.translate(P,w),a.scale(B,B);let W=Dt(k.roll,-.28,.28),nt=k.model===2?.21:k.model===1||k.model===3?-.12:0,rt=Dt((k.vx/Lr(8,k.v)-v)*.58,-.33,.33),G=.27*k.land*Rn(k.land*14)+.025*Rn(k.s*1.9)-Si(.13,k.air*.7);for(let Y of[-1,1]){a.save(),a.translate(Y*1.24,-.53-W*Y),a.rotate(-W*.55),m(te,-.34,-.45,.68,.96),m(Cn,-.24,-.47,.49,.95);for(let mt=0;mt<10;mt++){let xt=-.46+(k.s*.78+mt*.1)%.98;y("#1a1a1e",-.35,xt,0,xt+.06,.35,xt,.35,xt+.064,0,xt+.117,-.35,xt+.064),_("#5f554a",.012,-.3,xt,0,xt+.06,.3,xt)}m("#c8995d6b",.26,-.41,.035,.82),a.restore(),_(te,.083,Y*.35,-.45,Y*1.29,-.51-W*Y,Y*.67,-1.05),_(mn,.033,Y*.35,-.47,Y*1.29,-.53-W*Y),_(te,.118,Y*1.2,-.58-W*Y,Y*.76,-1.25+G);for(let mt=0;mt<7;mt++){let xt=mt/7;_(mt%3?r(k):mn,.044,Y*(1.14-.44*xt),-.58-W*Y*(1-xt)-xt*(.65-G),Y*(1.25-.44*xt),-.65-W*Y*(1-xt)-xt*(.65-G))}}a.translate(0,G),a.rotate(-W);for(let Y of[-1,1])m(te,Y*1.04-.115,-1.91,.23,.59),m(mn,Y*1.04-.089,-1.87,.178,.08),m("#cf8e27",Y*1.04-.035,-1.7,.07,.037);if(e&&n){s(k,!1);for(let Y of[-1,1]){let mt=Y*(e===1?.46:e===2?.164:.68);if(k.boost&&(y("#51e9ff",mt-.09,-.81,mt,.04+Rn(k.s)*.08,mt+.09,-.81),y(Gi,mt-.05,-.81,mt,-.32,mt+.05,-.81)),k.ram>1.34&&k.dir===Y){let xt=Y*(1+2.6*Rn((1.8-k.ram)*6.82));m(Cn,0,-.89,xt,.16),m(L,xt-.19,-1.1,.38,.62)}}a.restore();return}let $=-1.88-nt;m(te,-.88,-1.17,1.76,.74),y(L,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),y("#112934",-.83,-1.27,rt-.69,$,rt+.69,$,.83,-1.27),y("#275063",rt-.67,$,rt+.4,$,-.78,-1.28);for(let Y of[-1,1])if(_(te,.1,.86*Y,-1.13,rt+Y*.68,$),_(te,.065,-.66*Y,-1.25,rt+Y*.62,$),_(mn,.019,.89*Y,-1.21,rt+.71*Y,$),m(te,Y*.83-.2,-1.15,.4,.22),m("#ff2312",Y*.83-.16,-1.11,.32,.105),m("#ffc477",Y*.83-.14,-1.1,.25,.026),E(mn,Y*.6,-.71,.133),E(te,Y*.6,-.71,.097),k.boost&&(y("#51e9ff",Y*.69,-.7,Y*.6,-.12+Rn(k.s)*.08,Y*.49,-.7),y(Gi,Y*.65,-.7,Y*.6,-.32,Y*.55,-.7)),k.ram>1.34&&k.dir===Y){let mt=Y*(1+2.6*Rn((1.8-k.ram)*6.82));m(Cn,0,-.89,mt,.16),m(L,mt-.19,-1.1,.38,.62)}m(te,-.54,-1.23,1.08,.39);for(let Y=-4;Y<=4;Y++)m(mn,Y*.107-.014,-1.17,.029,.27);if(m(Cn,-.84,-.61,1.68,.102),m(mn,-.84,-.62,1.68,.028),m(te,rt-.82,$-.12,1.64,.17),m(L,rt-.8,$-.099,1.6,.084),m(Cn,rt-.28,$-.36,.56,.27),m(te,rt-.21,$-.31,.42,.17),m(k.ammo?"#51e6f2":Ur,rt-.12,$-.24,.24,.061),[1,3,4].includes(k.model)){for(let Y of[-1,1])m(Y===1?Cn:te,Y*.72,-1.64,.084,.33);m(te,-1.18,-1.76,2.36,.17),m(L,-1.16,-1.75,2.32,.064)}m("#142535",-.28,-1.62,.56,.34),C(G0[k.model],0,-1.33,.33,Gi),_(mn,.018,-.86,-1.37,-.22,-1.37),_("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Y of[-1,1]){_(te,.032,Y*.49,-.48,Y*.79,-.78,Y*1.11,-.78),_(mn,.025,Y*.53,-.48,Y*.83,-.78),m("#e13a09",Y*.84-.15,-1.04,.29,.032),m(Cn,rt+Y*.72-.06,$-.17,.12,.088);for(let mt=0;mt<4;mt++)E(mn,Y*(.31+.08*mt),-.53,.017)}if(_(te,.022,.82,-1.29,.97,-2.72),y(Ur,.97,-2.72,1.51+Rn(k.s*.54)*.07,-2.49,.94,-2.38),k.model===0||k.model===2){a.save(),a.translate(0,-1.03),a.scale(1,.67);let Y=S(-.5,.46,"#4f4842","#18181c","#352f2b");E(Y,0,0,.49);for(let mt=0;mt<24;mt++)a.rotate(ka/12),m(mt%2?"#242429":"#393736",-.047,-.507,.093,.075);E(Cn,0,0,.31),E(te,0,0,.253);for(let mt=0;mt<8;mt++)a.rotate(ka/4),_(mn,.023,0,0,0,.227);E("#676157",0,0,.112),E(te,0,0,.059);for(let mt of[-1,1])_("#a0804e",.04,-.42,mt*.41,.42,-mt*.41);a.restore()}k.hit>.29&&(a.globalAlpha=.3,m("#ff5d0a",-.91,-1.26,1.82,.61)),a.restore()}function gt(k){let[P,w,B]=O(k.x,k.y,k.s),L=V0[k.model];a.save(),a.translate(P,w),a.scale(B,B),a.rotate(-k.pitch);let V=.42*k.land*Rn(k.land*14);for(let F of[-1,1]){let W=1.45*F;_(te,.12,W,-.58,F*.62,-1.29+V);for(let nt=0;nt<7;nt++)_(nt%3?r(k):mn,.06,W-F*(nt*.11),-.66-nt*(.1-V/7),W-F*(nt*.11+.11),-.51-nt*(.1-V/7))}a.save(),a.translate(0,V),e&&n?s(k,!0):(y(te,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),y("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),_(te,.07,-.59,-1.96,.24,-1.34),y(L,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),y(te,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),_(mn,.06,-.91,-.69,.83,-.69),m(L,-.86,-2.09,1.38,.092),m(Cn,-.42,-2.31,.59,.23),m(te,0,-2.29,1.05,.126),m(Gi,1.93,-1.2,.209,.122),m(Ur,-1.91,-1.28,.14,.12),_(te,.026,-1.41,-1.14,-1.55,-2.93),y(Ur,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),C(G0[k.model],-.21,-.94,.41,Gi)),a.restore();for(let F of[-1,1]){a.save(),a.translate(F*1.45,-.56+Si(.1,k.air)),a.rotate(k.s*1.7),E(te,0,0,.58),E(Cn,0,0,.47),E(te,0,0,.41),E(L,0,0,.32),E(te,0,0,.27);for(let W=0;W<18;W++)a.rotate(ka/9),m("#363338",-.079,-.61,.164,.08),W%2===0&&_(mn,.028,0,0,0,.26);E(L,0,0,.088),a.restore()}a.restore()}let ht=[],z=[];function Pt(k,P){let w=k.land>.19&&k.land>(z[k.i]||0)+.035;if(z[k.i]=k.land,!P||k.v<2||k.air>.06)return;let B=ps(k.s-f.s)<16,L=(1-ci(k.s)*.52)*(.23+k.v/43+ps(k.steer)*.6),V=w?B?95:13:In(ai()+P*(B?122:25)*L);for(let F=0;F<V;F++){let W=ai()>.5?1:-1,nt=B&&ai()<.69,rt=(w?8.8:4.2*L)*ai(),G=k.x+W*1.23,$=k.s-1.38+ai()*.39;ht.push({x:G,s:$,y:yt(G,$)+.15,vx:k.vx*.37+W*(1+rt),vy:rt*(nt?1:.38),vs:g?k.v*(w?.54:.34)-ai()*5:-ai()*3,t:0,r:nt?.014+ai()*.045:.72+ai()*.66,grit:nt})}}function At(k){let P=[];for(let w of ht){if(w.t+=k,w.t>1.24||w.s<f.s-36||w.grit&&w.y<yt(w.x,w.s))continue;w.x+=w.vx*k,w.y+=w.vy*k,w.s+=w.vs*k,w.vy-=k*(w.grit?9.81:1.25);let B=O(w.x,w.y,w.s);if(!B||w.s>f.s+164)continue;P.push(w);let[L,V,F]=B,W=F*(w.r+(w.grit?0:w.t*2.51));V-W>c||L+W<0||L-W>l||(w.grit?(a.globalAlpha=.8*(1-w.t/1.24),E("#8a441e",L,V,Si(2.2,W*.47),Si(1.5,W*.3))):(a.globalAlpha=(1-w.t/1.24)**2*(g?.57:.42),a.drawImage(R,L-W,V-W,2*W,2*W)))}ht=P,a.globalAlpha=1}function Rt(k){let P=Lr(0,k.y-yt(k.x,k.s));b=Si(l/10.6,c/(7.25+.8*P)),T=c*(.68-.36*Dt(P/8,0,1)),x=c*.49-P*b*.29,N();let w=l/b;for(let B=In(k.s-w);B<=k.s+w;B++){let L=O(k.x,yt(k.x,B),B),V=O(k.x,yt(k.x,B+1),B+1),F=(L[1]-V[1])/b,W=Dt(F*1.9,-.75,.75);y("rgb("+In(232+22*W)+","+In(156+38*W)+","+In(75+31*W)+")",L[0]-.6,L[1],V[0]+.6,V[1],V[0]+.6,c,L[0]-.6,c),_("#ffdb8d",2,L[0],L[1],V[0],V[1]);for(let nt=1;nt<16;nt++){let rt=Hi(B+nt*2.16);m(nt%2?"#893d272c":"#ffcd7888",L[0]+rt*b,L[1]+(V[1]-L[1])*rt+Hi(B*nt*.06)*c*.44,b*.062,1.6)}}if(D){a.save(),a.globalCompositeOperation="overlay",a.globalAlpha=.5;let B=b*8/512,L=k.s%8*b;a.translate(-L,T),a.scale(B,B*.43),m(D,L/B,0,l/B,(c-T)/(B*.43)),a.restore()}E("#59311d6e",l*.51,T+P*b,b*2.4,b*.092),gt(k)}function Tt(k){let P=O(k.x,yt(k.x,k.s),k.s);if(!P)return;let[w,B,L]=P;if(w<-L*3||w>l+L*3||B<-L*4)return;let V={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[k.kind],F=Dt((k.s-f.s)*.014,1,2.5);if(a.save(),a.translate(w,B),a.scale(L,L),E("#491c1088",0,.04,1.45,.22),V){m(V+"33",-.49,-6,.98,5),m(te,-.8,-1.35,1.6,1.35);for(let W of[-1,1])m(Cn,W*.66-.07,-1.33,.14,1.28),m(V,W*.49-.035,-1.27,.07,1.16);m(V,-.81,-1.3,1.62,.14),E(te,0,-2.4*F,.75*F),E(V,0,-2.4*F,.68*F),C({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[k.kind],0,-2.09*F,.87*F,te)}else{if(k.kind==="tires")for(let W=0;W<3;W++)m(W===1?"#38373a":te,-.85,-.36*(W+1),1.7,.33),E(Cn,0,-.36*(W+1),.85,.079);else if(k.kind==="barrel"){m("#a44129",-.56,-1.24,1.12,1.24),E(Cn,0,-1.24,.56,.1);for(let W of[.3,.93])m(mn,-.58,-W,1.16,.09)}else{m("#42342f",-1,-.94,2,.94),m(Cn,-.66,-1.22,1,.42);for(let W=-3;W<=3;W++)m(mn,W*.19,-.87,.06,.74)}y("#ffc756",0,-2.83*F,.73*F,-1.53*F,-.73*F,-1.53*F),C("!",0,-1.71*F,.91*F,te)}a.restore()}function Lt(k){for(let P of[-1,1]){let w=me(k.s)+P*Ve(k.s),B=O(w,yt(w,k.s),k.s);if(!B)continue;let[L,V,F]=B;m(te,L-.12*F,V-4*F,.24*F,4*F),m("#ffbb26",L-.65*F,V-4*F,1.3*F,2.3*F);for(let W of[3.8,3])_(te,F*.24,L-.54*F,V-(W-.52)*F,L,V-W*F),_(te,F*.24,L,V-W*F,L+.54*F,V-(W-.52)*F)}}function It(k,P,w){let B=w===3?18:w===1?13.8:w===4?7.8:10.25,L=w===3?2.68:w===1?6.18:w===4?3.13:4.15;u=w===3?Si(l*1.66,c*2.18):Si(l*.89,c*.93)*(1-P.v*.00155-P.boost*.041),h=P.x-B*v,d=P.s-B;let V=Dt(P.pitch,-.25,.24)*.56;p=Lr(P.y+L-V*B,yt(h,d)+1.6),x=c*(w===3?.75:.787)-(p-P.y)*u/B,N();let F=k.list.filter(rt=>!rt.out&&!rt.reboot&&rt.s>d+2.4&&rt.s<f.s+278&&(!rt.done||rt===P)).sort((rt,G)=>rt.s-G.s);if(!k.test){for(let rt=P.cursor;rt<Dn.length&&Dn[rt].s-P.s<210;rt++)k.spent.includes(rt)||F.push(Dn[rt]);for(let[rt,,G]of li){let $=rt-G*.57;$>P.s-5&&$<P.s+212&&F.push({kind:"jump",s:$})}F.sort((rt,G)=>rt.s-G.s)}K=ps(P.x-me(P.s))>12;let W=In(P.s+280),nt=j(W);for(let rt=W-1;rt>d+.29;rt--){let G=rt-P.s,$=G>130?8:G>60?4:G>24?2:1;if(rt%$&&rt!==46)continue;let Y=j(rt);for(ut(rt,nt,Y),nt=Y;F.length&&F[F.length-1].s>=rt;){let mt=F.pop();mt.kind==="jump"?Lt(mt):mt.kind?Tt(mt):ot(mt)}}}function _t(k,P,w,B){e=k.series||0,l=innerWidth,c=innerHeight;let L=Si(devicePixelRatio,1.6,2048/l);(o.width!==In(l*L)||o.height!==In(c*L))&&(o.width=In(l*L),o.height=In(c*L)),a.setTransform(L,0,0,L,0,0),f=P,g=B===2,v+=(Math.tan(P.yaw*.89)-v)*(1-Math.exp(-w*7.2)),u=c*.91,a.save(),g?Rt(P):It(k,P,B);for(let F of k.list)!F.out&&!F.reboot&&(!g||F===P)&&ps(F.s-P.s)<125&&Pt(F,w);At(w),g||Q(k,w);let V=a.createRadialGradient(l*.5,c*.48,c*.25,l*.5,c*.48,Math.hypot(l,c)*.55);V.addColorStop(0,"#06101d00"),V.addColorStop(1,"#07101c55"),m(V,0,0,l,c),a.restore()}function Zt(){et.length=q.length=Z=0,v=0,ht=[],z=[],f=null}return{draw:_t,project:it,reset:Zt}}var Tf={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function W0(i,t){let e=H0(i),n=i.firstElementChild.getContext("2d"),r=t.state,s={};for(let h of Object.keys(Tf)){let d=s[h]=new Image;d.src=h+".webp"}let o=k0(i,r),a=t.sim.list.slice(1),l=null,c=1;function u(h,d,p){let x=r.mode==="eyes",v=r.mode==="drive";if(e.draw({...h,test:!0,list:v?h.list:a},d,p,v?0:4),o()){l=null;return}if(v){r.marks=[],l=null;return}let g=(x?"visor":"unit")+r.idx,f=s[g],b=innerWidth,T=innerHeight,m=Math.max(T,b*9/16),y=m*16/9,_=(b-y)*.5-(x?r.turn*b*.1:0),E=(T-m)*.5+Math.sin(d.s*.47)*T*.003+(x?r.look*T*.9:0);if(r.marks=Tf[g].map(([S,M,R])=>[(_+y*S*.01)*100/b,(E+m*M*.01)*100/T,R]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/b,0,0,n.canvas.height/T,0,0),!f.naturalWidth){n.fillStyle="#101820",n.fillRect(b*.34,T*.4,b*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",b/2,T*.4+29),n.restore();return}let C=Math.round(r.hit*5);l!==g&&(c=0,l=g),c=Math.min(1,c+p*9),n.drawImage(f,C%2*800,Math.floor(C/2)*450,800,450,_,E+T*(1-c)*.028,y,m);for(let[S,[M,R]]of r.marks.entries())r.fix[S]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(M*b/100,R*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",M*b/100,R*T/100+6));n.restore()}return{draw:u,replay:e.reset,reset:e.reset}}function X0(){let i,t,e,n,r,s=!1,o=0,a=1;function l(x){s=!!x,t&&t.gain.setTargetAtTime(s?0:.69,i.currentTime,.012)}function c(){let x=globalThis.AudioContext||globalThis.webkitAudioContext;if(x){if(!i)try{i=new x({latencyHint:"interactive"});let v=i.createDynamicsCompressor();v.threshold.value=-13,v.knee.value=7,v.ratio.value=7,v.attack.value=.002,v.release.value=.095,t=i.createGain(),t.gain.value=0,t.connect(v).connect(i.destination);let g=(b,T)=>{let m=i.createBuffer(1,Math.round(b*i.sampleRate),i.sampleRate),y=m.getChannelData(0);for(let _=0;_<y.length;_++)y[_]=T(_/y.length);return m};r=g(2,()=>2*Math.random()-1);let f=(b,T)=>{let m=i.createBufferSource(),y=i.createBiquadFilter(),_=i.createGain();return _.gain.value=0,y.frequency.value=T,m.buffer=b,m.loop=!0,m.connect(y).connect(_).connect(t),m.start(),{gain:_.gain,rate:m.playbackRate,cut:y.frequency}};e=f(g(.32,b=>{let T=2*Math.PI*32*b+.105*Math.sin(b*16*Math.PI);return Math.tanh(Math.sin(T)+.6*Math.sin(.5*T)+.32*Math.sin(2*T)+.21*Math.sin(3.5*T))}),480),n=f(r,830),l(s)}catch{i?.close().catch(()=>{}),i=t=null;return}i.state!=="running"&&i.resume().catch(()=>{})}}function u(x,v,g,f,b,T=0,m=0){if(!i||s||i.state!=="running")return;let y=i.currentTime+m,_=x==="bandpass",E=_?i.createBufferSource():i.createOscillator(),C=_?i.createBiquadFilter():E;_&&(E.buffer=r,E.connect(C)),C.type=x,C.frequency.setValueAtTime(v,y),C.frequency.exponentialRampToValueAtTime(g,y+b);let S=i.createGain(),M=i.createStereoPanner();M.pan.value=T,S.gain.setValueAtTime(0,y),S.gain.linearRampToValueAtTime(f,y+.002),S.gain.exponentialRampToValueAtTime(1e-4,y+b),C.connect(S).connect(M).connect(t),_?E.start(y,Math.random()):E.start(y),E.stop(y+b+.005)}function h(x=0,v=0){if(!i||i.state!=="running")return;let g=i.currentTime,f=Math.min(1,Math.abs(x)/54),b=.54+1.29*f+.014*Math.sin(21*g)+.009*Math.sin(13*g);if(e.rate.setTargetAtTime(b,g,.06),e.cut.setTargetAtTime(205+f*610,g,.08),e.gain.setTargetAtTime(.069+.066*f,g,.05),n.cut.setTargetAtTime(460+f*1250,g,.12),n.gain.setTargetAtTime(.019+.245*f,g,.1),v>.025&&g>=o){o=g+.28-.12*v,a*=-1;let T=.32*a,m=.38+.62*v;u("triangle",380+42*a,1130,.034*m,.175,T),u("bandpass",1220,3300,.094*m,.136,T),u("sine",413,191,.078*m,.088,T,.098),u("bandpass",3800,1840,.17*m,.074,T,.098)}}function d(){let x=.95+.1*Math.random();u("sine",199*x,66,.39,.206),u("bandpass",954,260,.48,.135),u("bandpass",7190,2740,.42,.081,.15);for(let[v,g,f,b]of[[378,.156,.325,-.12],[824,.128,.43,.18],[1397,.096,.57,-.2],[2341,.078,.34,.23],[3907,.057,.225,-.14]])u("sine",v*x,v*x*.987,g,f,b);u("bandpass",3900,1560,.18,.079,-.22,.045)}function p(){u("sine",980,1560,.119,.105,.1),u("sine",1410,2120,.1,.16,-.1,.067)}return{start:c,update:h,hammer:d,success:p,mute:l}}var yu=X,{sin:Wi,cos:Va,PI:q0}=Math,Y0=new yu(0,1,0);function Z0(){let i=new Te;i.name="Pit mechanic";function t(K,j=.55,J=.34){return new ue({color:K,metalness:j,roughness:J})}let e=t(16755721,.29,.28),n=t(16767064,.26,.26),r=t(1317408,.54,.31),s=t(11648193,.77,.23),o=t(4476241,.64,.38),a=t(1578772,.12,.78),l=t(12611900,.63,.28),c=t(466741,.39,.12),u=new Ee({color:5303551}),h=new Ee({color:16121855}),d=new Ee({color:16731672}),p=new Map;function x(K,j=0,J=0,ut=0){let et=new Te;return et.position.set(j,J,ut),K.add(et),et}function v(K,j,J,ut,et,q){let Z=new $t(j,J);return Z.position.set(ut,et,q),K.add(Z),Z.castShadow=!J.isMeshBasicMaterial,Z.receiveShadow=!0,Z}function g(K,j){return p.has(K)||p.set(K,j()),p.get(K)}function f(K,j,J,ut,et,q,Z,lt,Q=0){let ot=Q?g([q,Z,lt,Q].join(),()=>new ho(q,Z,lt,2,Q)):g("cube",()=>new rn),gt=v(K,ot,j,J,ut,et);return Q||gt.scale.set(q,Z,lt),gt}function b(K,j,J,ut,et,q,Z,lt="y",Q=16){let ot=v(K,g("tube"+Q,()=>new Pi(1,1,1,Q)),j,J,ut,et);return ot.scale.set(q,Z,q),lt==="x"&&(ot.rotation.z=q0/2),lt==="z"&&(ot.rotation.x=q0/2),ot}function T(K,j,J,ut,et,q){let Z=v(K,g("sphere",()=>new Ye(1,18,12)),j,J,ut,et);return Z.scale.setScalar(q),Z}function m(K,j,J){K.position.copy(j),K.scale.y=K.position.distanceTo(J),K.quaternion.setFromUnitVectors(Y0,y.subVectors(J,j).normalize())}let y=new yu;function _(K,j,J=e){let ut=x(K);return b(ut,s,0,.5,0,j*.65,1),b(ut,r,0,.42,0,j,.67),b(ut,J,0,.36,0,j*1.08,.42),b(ut,l,0,.68,0,j*1.09,.065),ut}let E=x(i),C=x(E),S=x(C,0,.148,-.028);b(C,r,0,-.101,0,.077,.081),b(C,s,0,-.114,0,.083,.015),f(C,o,0,0,0,.202,.185,.161,.042),f(C,e,0,.009,-.027,.211,.153,.148,.035),f(C,r,0,-.014,-.099,.092,.061,.016,.009);for(let K=0;K<4;K++)f(C,K===3?n:u,-.029+.019*K,-.014,-.109,.011,.022,.003);f(C,r,0,.015,.081,.16,.14,.056,.012);for(let K=-2;K<=2;K++)f(C,s,0,.019+K*.018,.109,.113,.007,.013);for(let K of[-1,1])b(C,l,K*.076,.01,.084,.019,.143),b(C,o,K*.076,.054,.084,.022,.019),b(C,s,K*.112,.025,0,.039,.048,"x"),b(C,r,K*.14,.025,0,.035,.012,"x");b(C,r,0,.102,-.025,.058,.071),b(C,l,0,.105,-.025,.062,.016),f(S,r,0,.035,0,.291,.145,.143,.036),f(S,e,0,.059,.013,.31,.141,.142,.038),f(S,n,0,.108,-.041,.311,.026,.114,.012),f(S,r,0,.074,.083,.195,.052,.012,.005);for(let K=-3;K<=3;K++)f(S,K===-3?d:K===3?u:o,K*.023,.073,.09,.012,.026,.004);let M=[];for(let K of[-1,1]){let j=x(S,K*.073,.032,-.066);b(j,r,0,0,0,.072,.065,"z",32),b(j,s,0,0,-.028,.065,.018,"z",32),b(j,o,0,0,-.039,.059,.009,"z",32),b(j,c,0,0,-.044,.053,.009,"z",32);let J=x(j,0,0,-.049);M.push(J),b(J,u,0,0,0,.034,.006,"z",32),b(J,r,0,0,-.004,.026,.005,"z",32),b(J,c,0,0,-.007,.018,.005,"z"),T(J,h,-.011,.014,-.011,.008),T(J,h,.007,-.004,-.011,.003),f(j,e,0,.063,-.025,.134,.018,.07,.008).rotation.z=K*.089,b(S,o,K*.155,.038,.009,.042,.025,"x"),b(S,s,K*.17,.038,.009,.028,.013,"x"),b(S,r,K*.18,.038,.009,.012,.013,"x",6)}let R=x(S,-.109,.127,.04);b(R,o,0,.011,0,.014,.024),b(R,s,0,.065,0,.004,.105),T(R,d,0,.117,0,.014);let I=[];for(let K of[-1,1])for(let j of[-1,1]){let J=x(E);f(J,a,0,.011,0,.083,.022,.103,.008),f(J,e,0,.027,0,.08,.028,.091,.009);for(let et of[-1,1])f(J,s,.023*et,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;T(J,r,0,.049,0,.023);let ut=x(E);b(ut,o,0,0,0,.033,.054,"x"),b(ut,s,K*.028,0,0,.022,.013,"x"),b(ut,r,K*.037,0,0,.011,.006,"x",6),I.push({s:K,front:j,foot:J,knee:ut,upper:_(E,.019,o),lower:_(E,.021)})}let A=x(i);f(A,o,0,0,0,.061,.081,.082,.009);for(let K of[-1,1])b(A,s,0,K*.044,0,.047,.025,"y",8),b(A,r,0,K*.04,0,.048,.006,"y",8),b(A,s,K*.031,0,0,.013,.008,"x",6);b(A,e,0,0,.128,.017,.196,"z"),b(A,r,0,0,.067,.021,.039,"z"),b(A,a,0,0,.219,.022,.113,"z"),b(A,l,0,0,.277,.025,.011,"z");let D=[];for(let K of[-1,1]){let j=x(i),J=x(i);b(J,o,0,0,0,.032,.054,"x"),b(J,l,K*.03,0,0,.024,.012,"x"),f(j,r,0,0,0,.069,.054,.061,.014);for(let ut=-1;ut<=1;ut++)f(j,s,-K*.014,.011,ut*.023,.056,.031,.019,.005),f(j,o,-K*.041,-.004,ut*.023,.018,.027,.019,.005);f(j,e,K*.029,0,0,.025,.05,.06,.009),D.push({hand:j,elbow:J,s:K,upper:_(i,.022,o),fore:_(i,.024)})}let N=[];for(let K=0;K<18;K++){let j=f(i,K%3?n:h,0,0,0,.003,.025,.003);j.material=K%3?d:h,j.castShadow=!1,N.push(j)}let O=new Qr(16752949,0,.73,2);O.position.set(.037,.075,-.36),i.add(O);let it=new yu,H=new yu;function ct(K,j,J,ut){let et=K*15,q=Wi(et),Z=q*ut;E.visible=!J,C.position.set(.014*Z,.342-.044*j+.012*ut*Va(et*2)+.003*Wi(K*4),-.05*j),C.rotation.set(-.13*j-.08*ut,.12*Z,.058*Z),S.rotation.set(-.18-.24*j+.038*Wi(K*5),.16*Wi(K*3.4),-.07*Z+.047*Wi(K*3)),R.rotation.set(.22+.21*ut+.16*Wi(K*17),0,.15*Wi(K*12));for(let Q of M)Q.position.x=.009*Wi(K*3.4),Q.position.y=-.005-.006*j,Q.scale.y=1-.92*Math.pow(Math.max(0,Va(K*2.6)),170);for(let{s:Q,front:ot,foot:gt,knee:ht,upper:z,lower:Pt}of I){let At=Q*ot*ut,Rt=.057*ft(q*At);gt.position.set(.153*Q,Rt,.117*ot+.061*Va(et)*At),ht.position.set(.195*Q,.169+.51*Rt-.023*j,.092*ot+.042*Va(et)*At),it.set(.048*Q,-.105,.05*ot).applyQuaternion(C.quaternion).add(C.position),m(z,it,ht.position),H.copy(gt.position),H.y+=.049,m(Pt,ht.position,H)}A.position.set(.038+.087*(1-j),.058+.332*(1-j)+.008*Z,-.364+.089*(1-j)),A.rotation.set(.96-1.29*j,.41,0,"YXZ");for(let{s:Q,elbow:ot,hand:gt,upper:ht,fore:z}of D)it.set(Q*.126,.025,0).applyQuaternion(C.quaternion).add(C.position),Q===1?(gt.position.set(.013,0,.215).applyQuaternion(A.quaternion).add(A.position),gt.quaternion.copy(A.quaternion),ot.position.set(.231,.239-.091*j,-.039+.024*Z)):(gt.position.set(-.148,.058+.054*(1-j)+.023*Z,-.241+.048*Z),gt.rotation.set(-.24+.09*Z,.4,.76),ot.position.set(-.235,.216-.057*j,-.071+.025*Z)),m(ht,it,ot.position),m(z,ot.position,gt.position);let lt=Math.max(0,j*10-9);O.intensity=.19*lt;for(let Q=0;Q<N.length;Q++){let ot=N[Q],gt=(K*7+.378*Q)%1,ht=Q*2.4;ot.visible=lt>.005,ot.visible&&(y.set(Va(ht),.5+Wi(Q*21)*.4,Wi(ht)),ot.position.copy(y).multiplyScalar(gt*.19).add(it.set(.038,.018-.049*gt*gt,-.365)),ot.quaternion.setFromUnitVectors(Y0,y.normalize()),ot.scale.set(.003,.028,.003).multiplyScalar(lt*(1-gt)))}}function ft(K){return Math.max(0,K)}return ct(0,0,!1,0),{group:i,update:ct}}var{sin:qi,cos:Rf,atan:Af,hypot:$y,exp:_u,max:J0,min:Ef}=Math,Xi=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Cf=X;function Ky(i){let t=new Te,[e,n]=zn[i];t.position.set(e,i===1?1.113:1.138,n),t.rotation.x=i===1?-.173:-.088;function r(u,h,d,p,x,v,g){let f=new $t(new rn(h,d,p),new ue({color:u,metalness:.62,roughness:.38}));return f.position.set(x,v,g),f.castShadow=f.receiveShadow=!0,t.add(f),f}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let h of[-.079,.079])r(13814716,.021,.014,.021,u,.048,h);let a=new Ee({color:16740373,transparent:!0,depthWrite:!1}),l=new $t(new ua(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,t.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:t,update(u,h,d){l.visible=d&&h<3,l.scale.setScalar(1+.056*qi(u*7)),a.color.setHex(h===3?5701083:d?16757270:16726018),a.opacity=d?.88+.12*Rf(u*6):.85,s.rotation.z=(3-h)*.093,s.position.y=.032+.008*(3-h),s.material.color.setHex(h===3?8958140:7360580),o.forEach((p,x)=>{p.rotation.y=qi(x*4)*(3-h)*.067,p.position.y=.047+.007*(3-h)})}}}function $0(i){let t=qf([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);t.series=3;let e=t.list[0],n=Z0(),r=zn.map((H,ct)=>Ky(ct)),s=new Te;s.add(n.group,...r.map(H=>H.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,h=0,d=0,p=0,x=0,v=-1,g=0,f=0,b=0,T=!1,m=0,y=0,_=0,E=0,C=Zf(o,e,i),S=[0,2,1];function M(H=!0){m=0,a=t.t=0,l=c=-10,v=-1,u=h=f=g=E=b=0,T=!1,C.stop(),n.group.rotation.y=0,Object.assign(o,{pilot:!1,demo:H,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),y=-.11,_=-.675,e.s=38,e.hp=19,e.v=25,R(0)}function R(H){H<0||H>2||(m=0,v=-1,o.idx=H,p=y,x=_,d=a,h=.32+$y(zn[H][0]-.11-y,zn[H][1]+.36-_)*.71,g=a+h,o.turn=o.look=0)}function I(H){if(H==="demo"){M(!0);return}if(H==="restart"){M(!1);return}if(H==="pilot"){o.demo&&M(!1),o.pilot||C.init(),m=0,v=-1,u=1,C.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){H==="drive"?(C.stop(),o.mode="drive",n.group.visible=!1):H==="camera"?o.mode="eyes":H==="center"?C.center():H==="strike"&&o.mode==="eyes"&&C.strike();return}if(H==="strike"||H==="repair"){if(o.demo&&o.done&&M(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let ft=o.fix.findIndex(K=>K<3);if(ft<0)return;R(ft)}m=Ef(3-o.fix[o.idx],H==="repair"?3:m+1);return}if(H==="drive"){m=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let ct=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}ct&&H!=="camera"&&(o.mode="eyes"),H==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(H==="left"||H==="right")&&R((o.idx+(H==="left"?2:1))%3),typeof H=="number"&&o.idx!==H&&R(H)}M();function A(H,ct={}){a+=H,t.t=a,e.s>=938?(o.demo||o.done&&!o.pilot?M(o.demo):(e.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",b=Xi((a-4.15)/.6)*(1-Xi((a-5.25)/.6)),(E===0&&a>5.72||E===1&&a>8.64)&&(E++,R(S[E]))):b=0;let ft=o.mode==="drive",K=0;if(o.pilot)ft||(K=C.walk(H,ct,a,n));else{o.look+=((ct.look||b||0)-o.look)*(1-_u(-H*9)),o.turn+=((ct.turn||0)-o.turn)*(1-_u(-H*8)),u=Dt(u+(ft?-H:H)*1.38,0,1);let et=zn[o.idx],q=Xi((a-d)/h);y=p+(et[0]-.038-p)*q,_=x+(et[1]+.36-x)*q;let Z=!ft&&q===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,lt=o.demo?a>1.79&&a>g+.24:ct.hit||m>0;Z||(v=-1),Z&&lt&&a-l>.354&&o.fix[o.idx]<3&&v<0&&(v=a),v>=0&&a-v>=.127&&(v=-1,c=l=a,i.hammer(),m=J0(0,m-1),o.fix[o.idx]++,e.hp=Ef(100,e.hp+9),o.fix[o.idx]===3&&i.success(),e.hp===100&&(T=!0));let Q=v>=0?.88*Xi((a-v)/.127):1-Xi((a-c)/.276);o.busy=m>0||v>=0,o.hit=Q,o.done=T,o.moving=q<1||u<1,o.label=et[2],K=o.moving?1:0;let ot=Xi(u),gt=-.31+(_+.31)*ot,ht=.102*(1-Xi((Math.abs(y)-.26)/.13))*(1-Xi((-gt-1.03)/.22));n.group.position.set(y*ot,1.133+.063*(gt+1.5)+ht+.012*K*qi(24*a),gt),n.group.visible=u>.015,n.group.scale.setScalar(J0(.01,ot)),n.update(a,Q,o.mode==="eyes"&&u>.8,K)}r.forEach((et,q)=>et.update(a,o.fix[q],q===(o.pilot?o.target:o.idx))),o.speed=e.v,o.time=a,ft&&!o.demo?(f=Dt(f+(ct.steer||0)*H*7,-6.3,6.3),e.v=Dt(e.v+(ct.gas?10:ct.brake?-14:0)*H,12,39)):(f*=_u(-H*1.5),e.v+=(25+2*qi(a*.85)-e.v)*(1-_u(-H*1.5))),e.s+=H*e.v,o.distance=Ef(900,e.s-38);let j=a%36,J=[f,-4.8,4.8,-4.4],ut=[0,-35+j*6,46-j*4,28+j*2];for(let et of t.list){let q=et.i;et.s=e.s+ut[q],q&&(et.v=e.v+[0,6,-4,2][q]),et.x=me(et.s)+J[q]+(q?.36*qi(a+q):0),et.y=yt(et.x,et.s),et.yaw=Af(ui(et.s))+(q||!ft?0:(ct.steer||0)*.113),et.pitch=Af((yt(et.x,et.s+1)-yt(et.x,et.s-1))*.5),et.roll=Af((yt(et.x+.9,et.s)-yt(et.x-.9,et.s))*.556),et.vx=et.v*qi(et.yaw),et.steer=Dt(ui(et.s+6)-ui(et.s-6),-.5,.5)}i.update(e.v,K*(ft?0:1))}let D=new Cf,N=new Cf,O=new Cf;function it(H,ct,ft){let K=ft.children[0];if(s.parent!==K&&K.add(s),K.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let J=n.group.position;if(o.pilot){let ut=qi(o.yaw),et=Rf(o.yaw),q=Rf(o.pitch);D.set(J.x-.065*ut,J.y+.51,J.z+.065*et),N.set(D.x+ut*q,D.y-qi(o.pitch),D.z-et*q)}else D.set(J.x,J.y+.51+.004*qi(a*19),J.z+.065),N.set(J.x+.032+.6*o.turn,J.y+.113+.455*o.look,J.z-.382);H.fov=70,H.near=.026}else if(o.mode==="drive")D.set(0,3.54,7.4),N.set(0,1.16,-7.8),H.fov=57,H.near=.14;else{let J=o.demo?1-Xi((a-.22)/2.04)+Xi((a-12.1)/2.6):.105,ut=qi(a*.43)*.27;D.set(-1.71-1.7*J+ut,2.03+.58*J,-3.33-2.72*J),N.set(-.075,1.395-.32*J,-1.03+.96*J),H.fov=37,H.near=.074}H.position.copy(K.localToWorld(D)),ct.copy(K.localToWorld(N)),H.lookAt(ct),H.updateProjectionMatrix(),H.updateMatrixWorld(),o.marks=r.map(({part:J})=>(O.set(0,.104,0),J.localToWorld(O).project(H),[(1+O.x)*50,(1-O.y)*50,O.z]))}return{sim:t,p:e,state:o,view:it,update:A,act:I}}var ne=i=>document.getElementById(i),Pf=[...document.querySelectorAll(".mark")],K0=[...document.querySelectorAll(".panelButton")],Ga=new Set,ms=i=>Ga.has(i),Au=X0(),Ne=$0(Au),Mt=Ne.state,Mu=["Left intake","Nose plate","Right intake"],Fr=!1,Df=!1,Lf=!1,Do=!1,Nr=!1,Uf=new URLSearchParams(location.search),jy=Vf(),wi=Gf(ne,Mt,Ha,Uf),xs,Su,Tu=!1,If=0,wu=0,ze=(i,t)=>{ne(i).textContent!==String(t)&&(ne(i).textContent=t)};function Ha(){if(!Df){Df=!0,Fr=!0;try{Au.start()}catch{Fr=!1}ze("sound",Fr?"Sound on":"Sound off")}}function gs(){Tu||(Tu=!0,xs=W0(ne("road"),Ne),xs.reset(),Su?.dispose(),ne("quality").hidden=!0,ze("renderer","Lite"))}function Qy(){if(new URLSearchParams(location.search).has("lite"))return gs();try{let i=document.createElement("canvas"),t=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!t)return gs();let e=t.getExtension("WEBGL_debug_renderer_info");if(e&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(t.getParameter(e.UNMASKED_RENDERER_WEBGL)))return gs();i.addEventListener("webglcontextlost",gs),Su=new Sa({canvas:i,context:t,antialias:!1,alpha:!1}),Su.setSize(innerWidth,innerHeight,!1),xs=z0(ne("road"),Su,Ne),xs.reset(Ne.sim)}catch{gs()}}function en(i){Ha(),Nr=!1,Mt.pilot&&i==="reset"?(Ne.act("restart"),Ne.act("pilot")):Mt.pilot&&typeof i=="number"?Ne.act("strike"):i==="try"||i==="reset"?(Ne.act("restart"),Ne.act("camera"),i==="try"&&Ne.act("repair")):i==="cycle"?Ne.act(Mt.mode==="drive"?"camera":"drive"):typeof i=="number"?(Mt.mode==="drive"&&Ne.act("camera"),Ne.act(i),Ne.act("repair")):Ne.act(i),ze("status",i==="demo"?"Replaying demo":i==="cycle"&&Mt.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+Mu[Mt.idx]:"Switching view")}ne("sound").onclick=()=>{if(!Df){Ha();return}Fr=!Fr,Au.mute(!Fr),ze("sound",Fr?"Sound on":"Sound off")};ne("pilot").onclick=()=>en("pilot");ne("replay").onclick=()=>en("demo");ne("reset").onclick=()=>en("reset");ne("eye").onclick=()=>en("camera");ne("exit").onclick=()=>en("cycle");ne("look").onclick=()=>{if(Mt.pilot)return en("center");Ha(),Nr=!Nr};var j0=-1/0;ne("primary").onpointerdown=i=>{i.pointerType!=="touch"||!Mt.pilot||Mt.mode!=="eyes"||Mt.done||(i.preventDefault(),j0=performance.now(),en("strike"))};ne("primary").onclick=i=>{i.detail&&performance.now()-j0<650||(Mt.pilot?en(Mt.mode==="drive"?"pilot":Mt.done?"drive":"strike"):Mt.demo||Mt.mode==="drive"&&Mt.done?en("try"):Mt.mode==="drive"?en("camera"):Mt.done?en("drive"):en("repair"))};for(let i of[Pf,K0])i.forEach((t,e)=>t.onclick=()=>en(e));ne("road").onclick=i=>{if(Mt.pilot)return;if(Mt.demo){en("try");return}if(Mt.mode==="drive"||Mt.done)return;if(Nr){Nr=!1;return}let t=i.clientX/innerWidth*100,e=i.clientY/innerHeight*100,n=1/0,r=Mt.idx;for(let[s,[o,a,l]]of(Mt.marks||[]).entries()){let c=Math.hypot((t-o)*innerWidth/innerHeight,e-a);l<1&&c<n&&(n=c,r=s)}n<21?en(r):en("strike")};var bu={KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let t=i.code;if(!(!bu[t]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(t))&&!(t==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(Ga.add(t),Ha(),Mt.pilot){let e={Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[t];e&&en(e);return}Mt.mode==="drive"&&["left","right"].includes(bu[t])||bu[t]&&en(bu[t])}});addEventListener("keyup",i=>Ga.delete(i.code));addEventListener("blur",()=>{Ga.clear(),wi.reset()});document.addEventListener("visibilitychange",()=>{Lf=document.hidden,Au.mute(Lf||!Fr),Ga.clear(),wi.reset(),wu=0});function t_(){let i;try{i=navigator.getGamepads?.()}catch{}let t=jy(i,Mt,en),e=wi.axes;Do=t.connected;let n=(l,c)=>Number(ms(l))-Number(ms(c)),r=n("KeyD","KeyA")||e.dx||t.dx,s=n("KeyS","KeyW")||e.dy||t.dy,o=n("ArrowRight","ArrowLeft")||e.pan||t.pan,a=n("ArrowDown","ArrowUp")||e.tilt||t.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:ms("Space")||t.hit,look:ms("KeyW")||ms("ArrowUp")||t.up||Nr?1:Math.max(0,-t.tilt),turn:t.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||ms("ArrowUp")||t.gas,brake:s>.23||ms("ArrowDown")||t.brake}}function e_(i){let t=wi.enabled;ze("mode",i?"Manual drive":"Autodrive  /  "+(Do?"Pad online":t?"Touch":"Manual bot")),ze("view",i?"Atlas 09   /   Chase":"Unit 07   /   Manual optics");let e=Mt.target>=0,n=i?"You have the wheel":Mt.done?"Armor restored":Mt.notice>0?Mt.feedback:Mt.label+"  \xB7  "+(e?Mt.fix[Mt.idx]+"/3  \xB7  In reach":Mt.pitch<=.32?"Look down":Mt.range<.45?"Step closer":"Follow the orange dots");ze("status",n),ze("help",i?t?"Move stick up for gas, down to brake":Do?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":Mt.done?"Take the wheel or reset to practice again":t?(wi.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":Do?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  Right button drive":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  Start on pad"),ze("primary",i?"Deploy bot":Mt.done?"Drive":"Hammer"),ne("primary").disabled=!1,ne("primary").classList.toggle("armed",e&&!Mt.done&&!i),ne("primary").classList.toggle("swing",Mt.hit>.48),ne("eye").hidden=ne("stations").hidden=!0,ne("look").hidden=i,ne("exit").hidden=i||Mt.done,ze("look","Center");let r=ne("pointer").style;r.left=50+Mt.x*53+"%",r.top=50+Mt.z*23+"%",r.transform="translate(-50%,-50%) rotate("+Mt.yaw+"rad)",zn.forEach(([s,o],a)=>{let l=ne("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=Mt.fix[a]===3?"fixed":a===Mt.target?"hot":""}),ne("scope").hidden=i}function n_(){let i=Mt.mode==="drive",t=Mt.mode==="eyes",e=Mt.fix.filter(r=>r===3).length;if(wi.refresh(),ne("pilot").hidden=Mt.pilot,ne("layout").hidden=!(Mt.pilot&&wi.enabled),ne("quality").href=Mt.pilot?"?lite=1&pilot=1"+(wi.enabled?"&layout="+wi.layout:""):"?lite=1",ze("hp",Ne.p.hp),ze("repaired",e+" / 3 repaired"),ne("bar").firstElementChild.style.cssText="width:"+Ne.p.hp+"%;background:"+(Mt.done?"var(--mint)":"var(--orange)"),ze("mph",Math.round(Ne.p.v*2.237)),ze("lap","Loop "+String(Mt.loop).padStart(2,"0")+"  \xB7  "+Math.floor(Mt.distance)+" / 900 m"),Mt.pilot){ne("reset").hidden=!1,ze("exit","Drive");for(let r of Pf)r.hidden=!0;e_(i);return}ne("scope").hidden=!0;let n=Mt.fix[Mt.idx]<3?Mt.idx:Mt.fix.findIndex(r=>r<3);ze("mode",Mt.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),ze("view",t?"Unit 07   /   Optics":i?"Atlas 09   /   Chase":"Unit 07   /   Exterior"),ze("status",Mt.done?"Armor restored":i?"You have the wheel":Mt.look>.55?"Road ahead":Mt.label+"   /   "+(Mt.moving?"Moving":Mt.fix[Mt.idx]===3?"Repaired":Mt.fix[Mt.idx]+" of 3 strikes")),ze("help",Mt.demo?"Click Start repair to fix the first panel.":i?Do?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":Mt.done?"All panels repaired. Take the wheel or reset.":Do?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),ze("primary",Mt.demo||i&&Mt.done?"Start repair":i?"Deploy bot":Mt.done?"Drive":Mt.busy?"Repairing\u2026":"Repair "+Mu[n]),ne("primary").disabled=!!(Mt.busy&&!Mt.demo&&!i&&!Mt.done),ne("eye").hidden=i||Mt.demo,ne("look").hidden=!t||Mt.demo,ne("exit").hidden=i||Mt.done||Mt.demo,ne("reset").hidden=Mt.demo,ne("stations").hidden=Mt.demo||i||Mt.done,ze("look",Nr?"Look down":"Look up"),ze("eye",t?"Exterior":"Bot view"),ze("exit","Drive"),ne("primary").classList.remove("armed","swing"),K0.forEach((r,s)=>{r.textContent=Mu[s]+"  "+(Mt.fix[s]===3?"\u2713":Mt.fix[s]+"/3"),r.className="panelButton "+(Mt.fix[s]===3?"fixed":s===Mt.idx?"active":""),r.disabled=Mt.fix[s]===3}),Pf.forEach((r,s)=>{let[o,a,l]=Mt.marks?.[s]||[0,0,2];r.hidden=i||Mt.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||Mt.fix[s]===3||Mt.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===Mt.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+Mt.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+Mu[s]))})}function Q0(i){let t=wu?(i-wu)*.001:.016;if(wu=i,!Lf){Tu||(If=t>.18?If+1:0,(If>=3||t>1.5)&&gs());let e=t_(),n=Math.min(.24,Math.max(.001,t));do{let r=Math.min(.05,n);Ne.update(r,e),n-=r,(Mt.wrapped||Mt.time<.07)&&(Nr=!1,xs.replay())}while(n>1e-5);try{xs.draw(Ne.sim,Ne.p,Math.min(t,.064),0)}catch(r){if(Tu)throw r;gs(),xs.draw(Ne.sim,Ne.p,.016,0)}n_(),ne("load").hidden=!0}requestAnimationFrame(Q0)}(Uf.has("pilot")||Uf.has("layout"))&&Ne.act("pilot");ne("load").querySelector("a").href=Mt.pilot?"?lite=1&pilot=1"+(wi.enabled?"&layout="+wi.layout:""):"?lite=1";Qy();requestAnimationFrame(Q0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
