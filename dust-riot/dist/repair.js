(()=>{function Cd(){let i=[],e,t=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(h=>h?.connected),a=o.find(h=>/8bitdo|pro 2/i.test(h.id))||o[0],l=a&&a.index+" "+a.id;e!==l&&(i=[]),e=l;let c=Array.from(a?.buttons||[],h=>h.pressed||h.value>.52),u=h=>c[h]&&!i[h],f=t(a?.axes[0]),p=t(a?.axes[1]),d=t(a?.axes[2]),x=t(a?.axes[3]),y=c[14]?-1:c[15]?1:f,g=c[12]?-1:c[13]?1:p;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=y<-.65,c[18]=y>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:y,dy:g,pan:d,tilt:x,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function Rd(i,e,t,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let g of u)g();a=null}for(let[g,h,b]of[["walk","dx","dy"],["aim","pan","tilt"]]){let _=function(){v=null,c[h]=c[b]=0,m.style.transform=""},A=function(T){if(v!==T.pointerId)return;let S=w.getBoundingClientRect(),M=S.width*.36,C=T.clientX-S.left-S.width/2,R=T.clientY-S.top-S.height/2,E=M/Math.max(M,Math.hypot(C,R));c[h]=C*E/M,c[b]=R*E/M,m.style.transform="translate("+C*E+"px,"+R*E+"px)"},w=i(g),m=w.firstElementChild,v;u.push(_),w.onpointerdown=T=>{v==null&&(T.preventDefault(),t(),v=T.pointerId,w.setPointerCapture?.(v),A(T))},w.onpointermove=A,w.onpointerup=w.onpointercancel=w.onlostpointercapture=T=>{T.pointerId===v&&_()}}let p=i("road");p.onpointerdown=g=>{!e.pilot||e.mode==="drive"||a||o==="twin"&&l||(t(),a={id:g.pointerId,x:g.clientX,y:g.clientY},p.setPointerCapture?.(g.pointerId))},p.onpointermove=g=>{if(a?.id!==g.pointerId)return;let h=2.65/Math.min(innerWidth,innerHeight);e.yaw+=(g.clientX-a.x)*h,e.pitch=Math.min(1.36,Math.max(-.26,e.pitch+(g.clientY-a.y)*h)),a.x=g.clientX,a.y=g.clientY},p.onpointerup=p.onpointercancel=p.onlostpointercapture=g=>{a?.id===g.pointerId&&(a=null)};function d(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],d();try{localStorage.setItem("dust.repair.layout",o)}catch{}},d();let x="";function y(){let g=e.pilot?e.mode:"guided";x!==g&&(f(),x=g,s.classList.toggle("manual",e.pilot),s.classList.toggle("driving",g==="drive"),s.classList.toggle("phone",!!(l&&e.pilot)),i("walk").lastElementChild.textContent=g==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:y,reset:f,enabled:l,get layout(){return o}}}var im=["twin","heavy","rocket","twin","heavy"],vr=i=>im[i]||"twin";var Id=i=>vr(i.model)==="rocket"?1:36;function va(i){return vr(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var rm=.127;var D3=.62+rm;var Dd=[.521,.772,1.877,.688,1.892,1.33,.68],sm=[.353,.624,1.952,.63,1.963,1.01,.79],om=[.545,1.012,1.95,.842,1.952,1.4,.65],am=[.521,.958,2.062,.937,2.065,1.39,.91],Ld=[.57,.816,1.963,.665,1.982,1.61,.79];function Hr(i,e,t,n,r,s){let o=Math.cos(n),a=Math.sin(n),l=e-i*(o*1.123-a*1.48),c=t+i*(a*1.123+o*1.48),u=[0,e-i*(.021*o+.279*a),t+i*(.021*a-.279*o)],f=[[-.448*i,e,t],u,[.448*i,e,t]];return{size:i,offset:[0,l,c],angle:n,points:f,roof:r,tail:s}}var lm=Hr(.78,1.109,-1.421,.061,2.36,Dd),cm=Hr(.78,1.041,-1.421,.199,2.21,Dd),um=Hr(.69,1.354,-1.423,.222,2.48,sm),fm=Hr(.815,1.115,-1.501,.143,2.1,om),Pd=Hr(.86,1.326,-1.506,.088,2.273,am),hm=Hr(.93,1.217,-1.48,.021,2.168,Ld),dm=Hr(.93,1.217,-1.48,.021,2.168,[.595,.88,2.28,.683,2.322,1.12,.695]),pm=Hr(1,1.123,-1.48,0,2.1,Ld);function yr(i=3,e=2){return i===0?e===1||e===3?cm:lm:i===1?um:i===2?fm:[dm,Pd,pm,hm,Pd][e]}var Rl=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var mm=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function Ud(i){return[i,...mm.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var $s=[16735235,40959,16759809,16716581,13511935,63642];var ms=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],Nd=Ud(ms),Pn=12e3;var{sin:yn,cos:js,abs:_a,atan:Q3,exp:eb,max:gm,min:yf}=Math,Oe=(i,e,t)=>gm(e,yf(i,t));function Qs(i){return i=Oe(i,0,1),i*i*(3-2*i)}var ki=i=>Qs(yf((i-3920)/260,(6110-i)/260)),cn=i=>9.64+.55*yn(i/131)+.32*yn(i/64)+ki(i)*1.2-.79*Qs(yf((i-6e3)/250,(8050-i)/240)),ps=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],Pl=new Float32Array(Pn+1);function Fd(i){if(!i||i===ps.length-1)return 0;let[e,t]=ps[i],[n,r]=ps[i-1],[s,o]=ps[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<ps.length;i++){let[e,t]=ps[i-1],[n,r]=ps[i],s=n-e,o=Fd(i-1)*s,a=Fd(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;Pl[l]=t+(r-t)*Qs(c)+c*(1-c)*(o*(1-c)-a*c)}}function Lt(i){if(i<=0||i>=Pn)return 0;let e=Math.floor(i);return Pl[e]+(i-e)*(Pl[e+1]-Pl[e])}var Vi=i=>(Lt(i+2)-Lt(i-2))*.25,Ai=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],Il=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],kn=[];function Ti(i,e,t){kn.push({s:i,x:Lt(i)+e,kind:t})}Ti(65,-2.65,"nitro");Ti(65,2.65,"shield");for(let i=0;i<Ai.length;i++){let[e]=Ai[i],t=i%2?1:-1,n=Ai[i+1]?.[0]??Pn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(Ti(e+25,s,Il[i%3]),i%4===2&&Ti(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);Ti(o,-a,Il[(i+1)%3]),Ti(o,a,Il[3+[2,3,1,0,1,3][i%6]])}i+1<Ai.length&&r>270&&Ti(n-76,-t*(i%4===1?.25:2.8),Il[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;kn.every(t=>_a(t.s-e)>14)&&Ai.every(t=>_a(t[0]-e)>22)&&Ti(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(kn.some(r=>_a(r.s-n)<14)||Ai.some(r=>n>=r[0]-13&&n<r[0]+48))){Ti(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Ti(87,-1.2,"fury");Ti(245,0,"fury");var ya=kn.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,e)=>i-e);for(let i=1;i<ya.length;i++){let e=Math.round((ya[i]+ya[i-1])/2);if(!(ya[i]-ya[i-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let n=e+t;if(!(kn.some(r=>_a(r.s-n)<18)||Ai.some(r=>n>=r[0]-15&&n<r[0]+70))){Ti(n,0,"fury");break}}}kn.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var Dl=new Float32Array(Pn+1);for(let[i,e,t]of Ai)for(let n=-t;n<=t;n++)Dl[i+n]=e*.5*(1+js(n*Math.PI/t));function xm(i){let e=Math.floor(i);return(i>0&&i<Pn?Dl[e]+(i-e)*(Dl[e+1]-Dl[e]):0)+(1-ki(i))*(3.5*yn(i*.011)+1.3*yn(i*.023)+.28*yn(i*.047))+.19*yn(i*.031)}function Pe(i,e){let t=i-Lt(e),n=_a(t);if(n>=240)return 0;let r=1-ki(e),s=0;if(n<84){s=xm(e)+r*(t*.019*yn(e*.026)+.067*yn(e*.095+i*.22)+.028*js(e*.159-i*.16));let x=Qs((n-cn(e)+1.1)/51);if(x&&(s+=x*(13+8*yn(e/48+i/26)+3*yn(i/11+e/17)+6*js(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*yn(.024*e-.013*i)+.15*yn(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*js(e*.052+i*.017),l=.058*i-.019*e+.81*yn(.018*i+.027*e),c=yn(o+.24*js(2*o)+.065*yn(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=yn(l*.73+yn(o)*1.23),p=1.1-1.09*Math.sqrt(f*f+.018),d=1.7+(.09+.91*r)*(u*(16.8+6.5*js(a))+5.2*yn(a*.73)+2.3*yn(.041*i+.023*e)+p*(2.3+2.8*u));return n<84?s+Qs((n-20)/64)*(d-s):d*(1-Qs((n-120)/120))}var vm=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function ym(i,e={},t=!1){let n=e.model??i%5,r=t?48:Math.floor(i/2)*7,s=t?0:i%2?2.65:-2.65;return{i,name:e.name||vm[i],model:n,bot:!e.name,x:s,s:r,y:Pe(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:Id({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Bd(i=[],e=!1){let t=e?1:Oe(i.length,2,10),n=Array.from({length:t},(r,s)=>ym(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n,spent:[]}}var{sin:_f,cos:_m,hypot:bf,abs:Od,min:ba,max:Sf}=Math,Vn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],Mf=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function bm(i,e){let t=Mf.findIndex(l=>l[0]>=e),[n,r]=Mf[t-1],[s,o]=Mf[t],a=Oe((.39-Od(i))*10,0,1)*Oe(ba(-.42-e,e+1.24)*6,0,1);return r+(e-n)/(s-n)*(o-r)+.102*a+.1*Sf(0,1-Od(e-.11)*6)}function zd(i,e,t){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=ba(2,r+1))}function c(u,f,p,d){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Oe(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let x=_f(i.yaw),y=_m(i.yaw),g=f.dx||0,h=f.dy||0,b=.78*u/Sf(1,bf(g,h)),w=Oe(i.z+b*(x*g+y*h),-1.66,1.52),m=.58-.16*Oe(ba(w+.44,1.53-w)*3,0,1),v=Oe(i.x+b*(y*g-x*h),-m,m),_=ba(1,bf(v-i.x,w-i.z)/b);i.x=v,i.z=w,i.moving=_>.03,i.notice-=u;let A=v+x*.364+y*.038,T=w-y*.364+x*.038,S=1/0;for(let[M,[C,R]]of Vn.entries()){let E=bf(C-A,R-T);i.fix[M]<3&&E<S&&(S=E,i.idx=M)}return i.target=S<=.198&&i.pitch>.32?i.idx:-1,i.label=Vn[i.idx][2],i.range=S,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(t.hammer(),i.notice=.48,i.target>=0?(e.hp=ba(100,e.hp+9),i.fix[i.idx]++,i.done=e.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(t.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:Sf(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*_*_f(24*p)+.003*_f(p*19),d.group.position.set(v,bm(v,w)+i.bob,w),d.group.rotation.y=-i.yaw,d.group.scale.setScalar(1),d.group.visible=!0,d.update(p,i.hit,!0,_),_}return{init:o,stop:a,center:s,strike:l,walk:c}}var xp=0,lh=1,vp=2;var tl=1,yp=2,cr=3,qi=0,Fn=1,Pt=2,Rr=0,bs=1,ci=2,ch=3,uh=4,_p=5,jr=100,bp=101,Mp=102,Sp=103,wp=104,Tp=200,Ap=201,Ep=202,Cp=203,cc=204,uc=205,Rp=206,Ip=207,Pp=208,Dp=209,Lp=210,Up=211,Fp=212,Np=213,Bp=214,Gc=0,Hc=1,Wc=2,Ms=3,Xc=4,qc=5,Yc=6,Zc=7,Jc=0,Op=1,zp=2,Ir=0,kp=1,Vp=2,Gp=3,Hp=4,Wp=5,Xp=6,qp=7;var fh=300,Is=301,Ps=302,Uo=303,Kc=304,nl=306,Ln=1e3,Kr=1001,sr=1002,ai=1003,Yp=1004;var il=1005;var jt=1006,$c=1007;var Nn=1008,hh=1008,Zi=1009,dh=1010,ph=1011,Fo=1012,jc=1013,ur=1014,Ji=1015,No=1016,Qc=1017,eu=1018,Bo=1020,mh=35902,gh=35899,xh=1021,vh=1022,$n=1023,_o=1026,Oo=1027,zo=1028,tu=1029,yh=1030,nu=1031;var iu=1033,rl=33776,sl=33777,ol=33778,al=33779,ru=35840,su=35841,ou=35842,au=35843,lu=36196,cu=37492,uu=37496,fu=37808,hu=37809,du=37810,pu=37811,mu=37812,gu=37813,xu=37814,vu=37815,yu=37816,_u=37817,bu=37818,Mu=37819,Su=37820,wu=37821,Tu=36492,Au=36494,Eu=36495,Cu=36283,Ru=36284,Iu=36285,Pu=36286;var Fa=2300,fc=2301,ac=2302,eh=2400,th=2401,nh=2402;var Zp=3200,Jp=3201;var Du=0,Kp=1,Ki="",Ut="srgb",Ss="srgb-linear",Na="linear",Bt="srgb";var _s=7680;var ih=519,$p=512,jp=513,Qp=514,_h=515,e0=516,t0=517,n0=518,i0=519,hc=35044,kt=35048;var bh="300 es",Xi=2e3,Ba=2001;var Er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wf=Math.PI/180,dc=180/Math.PI;function $r(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function Mm(i,e){return(i%e+e)%e}function Tf(i,e,t){return(1-t)*i+t*e}function rr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var He=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],p=s[o+0],d=s[o+1],x=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=x,e[t+3]=y;return}if(f!==y||l!==p||c!==d||u!==x){let g=1-a,h=l*p+c*d+u*x+f*y,b=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let v=Math.sqrt(w),_=Math.atan2(v,h*b);g=Math.sin(g*_)/v,a=Math.sin(a*_)/v}let m=a*b;if(l=l*g+p*m,c=c*g+d*m,u=u*g+x*m,f=f*g+y*m,g===1-a){let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],p=s[o+1],d=s[o+2],x=s[o+3];return e[t]=a*x+u*f+l*d-c*p,e[t+1]=l*x+u*p+c*f-a*d,e[t+2]=c*x+u*d+a*p-l*f,e[t+3]=u*x-a*f-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),p=l(n/2),d=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=p*u*f+c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f-p*d*x;break;case"YXZ":this._x=p*u*f+c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f+p*d*x;break;case"ZXY":this._x=p*u*f-c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f-p*d*x;break;case"ZYX":this._x=p*u*f-c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f+p*d*x;break;case"YZX":this._x=p*u*f+c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f-p*d*x;break;case"XZY":this._x=p*u*f-c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Af.copy(this).projectOnVector(e),this.sub(Af)}reflect(e){return this.sub(Af.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Af=new k,kd=new Qt,pt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],d=n[5],x=n[8],y=r[0],g=r[3],h=r[6],b=r[1],w=r[4],m=r[7],v=r[2],_=r[5],A=r[8];return s[0]=o*y+a*b+l*v,s[3]=o*g+a*w+l*_,s[6]=o*h+a*m+l*A,s[1]=c*y+u*b+f*v,s[4]=c*g+u*w+f*_,s[7]=c*h+u*m+f*A,s[2]=p*y+d*b+x*v,s[5]=p*g+d*w+x*_,s[8]=p*h+d*m+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,p=a*l-u*s,d=c*s-o*l,x=t*f+n*p+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=f*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=p*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ef.makeScale(e,t)),this}rotate(e){return this.premultiply(Ef.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ef.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ef=new pt;function Mh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function r0(){let i=bo("canvas");return i.style.display="block",i}var Vd={};function Mo(i){i in Vd||(Vd[i]=!0,console.warn(i))}function s0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Gd=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hd=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){let i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Bt&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Bt&&(r.r=yo(r.r),r.g=yo(r.g),r.b=yo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ki?Na:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:e,whitePoint:n,transfer:Na,toXYZ:Gd,fromXYZ:Hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Gd,fromXYZ:Hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var Tt=Sm();function Ar(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var eo,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{eo===void 0&&(eo=bo("canvas")),eo.width=e.width,eo.height=e.height;let r=eo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=eo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ar(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ar(t[n]/255)*255):t[n]=Ar(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wm=0,So=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Cf(r[o].image)):s.push(Cf(r[o]))}else s=Cf(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Cf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tm=0,Rf=new k,Wn=class i extends Er{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kr,r=Kr,s=jt,o=Nn,a=$n,l=Zi,c=i.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=$r(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rf).x}get height(){return this.source.getSize(Rf).y}get depth(){return this.source.getSize(Rf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case Kr:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case Kr:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=fh;Wn.DEFAULT_ANISOTROPY=1;var Nt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],d=l[5],x=l[9],y=l[2],g=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,m=(d+1)/2,v=(h+1)/2,_=(u+p)/4,A=(f+y)/4,T=(x+g)/4;return w>m&&w>v?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=_/n,s=A/n):m>v?m<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),n=_/r,s=T/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=A/s,r=T/s),this.set(n,r,s,t),this}let b=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(f-y)/b,this.z=(p-u)/b,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends Er{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Wn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new So(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oa=class extends Wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ai,this.minFilter=ai,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends Wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ai,this.minFilter=ai,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var or=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gi):Gi.fromBufferAttribute(s,o),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ul.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ul.copy(n.boundingBox)),Ul.applyMatrix4(e.matrixWorld),this.union(Ul)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ma),Fl.subVectors(this.max,Ma),to.subVectors(e.a,Ma),no.subVectors(e.b,Ma),io.subVectors(e.c,Ma),Wr.subVectors(no,to),Xr.subVectors(io,no),gs.subVectors(to,io);let t=[0,-Wr.z,Wr.y,0,-Xr.z,Xr.y,0,-gs.z,gs.y,Wr.z,0,-Wr.x,Xr.z,0,-Xr.x,gs.z,0,-gs.x,-Wr.y,Wr.x,0,-Xr.y,Xr.x,0,-gs.y,gs.x,0];return!If(t,to,no,io,Fl)||(t=[1,0,0,0,1,0,0,0,1],!If(t,to,no,io,Fl))?!1:(Nl.crossVectors(Wr,Xr),t=[Nl.x,Nl.y,Nl.z],If(t,to,no,io,Fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_r),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_r=[new k,new k,new k,new k,new k,new k,new k,new k],Gi=new k,Ul=new or,to=new k,no=new k,io=new k,Wr=new k,Xr=new k,gs=new k,Ma=new k,Fl=new k,Nl=new k,xs=new k;function If(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){xs.fromArray(i,s);let a=r.x*Math.abs(xs.x)+r.y*Math.abs(xs.y)+r.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),u=n.dot(xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Am=new or,Sa=new k,Pf=new k,ar=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Am.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Sa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(Pf)),this.expandByPoint(Sa.copy(e.center).sub(Pf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},br=new k,Df=new k,Bl=new k,qr=new k,Lf=new k,Ol=new k,Uf=new k,wo=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(br.copy(this.origin).addScaledVector(this.direction,t),br.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Df.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),qr.copy(this.origin).sub(Df);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Bl),a=qr.dot(this.direction),l=-qr.dot(Bl),c=qr.lengthSq(),u=Math.abs(1-o*o),f,p,d,x;if(u>0)if(f=o*l-a,p=o*a-l,x=s*u,f>=0)if(p>=-x)if(p<=x){let y=1/u;f*=y,p*=y,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-x?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c):p<=x?(f=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Df).addScaledVector(Bl,p),d}intersectSphere(e,t){br.subVectors(e.center,this.origin);let n=br.dot(this.direction),r=br.dot(br)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,br)!==null}intersectTriangle(e,t,n,r,s){Lf.subVectors(t,e),Ol.subVectors(n,e),Uf.crossVectors(Lf,Ol);let o=this.direction.dot(Uf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qr.subVectors(this.origin,e);let l=a*this.direction.dot(Ol.crossVectors(qr,Ol));if(l<0)return null;let c=a*this.direction.dot(Lf.cross(qr));if(c<0||l+c>o)return null;let u=-a*qr.dot(Uf);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,r,s,o,a,l,c,u,f,p,d,x,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,p,d,x,y,g)}set(e,t,n,r,s,o,a,l,c,u,f,p,d,x,y,g){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=d,h[7]=x,h[11]=y,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ro.setFromMatrixColumn(e,0).length(),s=1/ro.setFromMatrixColumn(e,1).length(),o=1/ro.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=o*u,d=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+x*c,t[5]=p-y*c,t[9]=-a*l,t[2]=y-p*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,d=l*f,x=c*u,y=c*f;t[0]=p+y*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-x,t[6]=y+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,d=l*f,x=c*u,y=c*f;t[0]=p-y*a,t[4]=-o*f,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*u,t[9]=y-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,d=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=x*c-d,t[8]=p*c+y,t[1]=l*f,t[5]=y*c+p,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=y-p*f,t[8]=x*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+x,t[10]=p-y*f}else if(e.order==="XZY"){let p=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+y,t[5]=o*u,t[9]=d*f-x,t[2]=x*f-d,t[6]=a*u,t[10]=y*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Em,e,Cm)}lookAt(e,t,n){let r=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Yr.crossVectors(n,mi),Yr.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Yr.crossVectors(n,mi)),Yr.normalize(),zl.crossVectors(mi,Yr),r[0]=Yr.x,r[4]=zl.x,r[8]=mi.x,r[1]=Yr.y,r[5]=zl.y,r[9]=mi.y,r[2]=Yr.z,r[6]=zl.z,r[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],d=n[13],x=n[2],y=n[6],g=n[10],h=n[14],b=n[3],w=n[7],m=n[11],v=n[15],_=r[0],A=r[4],T=r[8],S=r[12],M=r[1],C=r[5],R=r[9],E=r[13],I=r[2],U=r[6],B=r[10],K=r[14],V=r[3],fe=r[7],X=r[11],re=r[15];return s[0]=o*_+a*M+l*I+c*V,s[4]=o*A+a*C+l*U+c*fe,s[8]=o*T+a*R+l*B+c*X,s[12]=o*S+a*E+l*K+c*re,s[1]=u*_+f*M+p*I+d*V,s[5]=u*A+f*C+p*U+d*fe,s[9]=u*T+f*R+p*B+d*X,s[13]=u*S+f*E+p*K+d*re,s[2]=x*_+y*M+g*I+h*V,s[6]=x*A+y*C+g*U+h*fe,s[10]=x*T+y*R+g*B+h*X,s[14]=x*S+y*E+g*K+h*re,s[3]=b*_+w*M+m*I+v*V,s[7]=b*A+w*C+m*U+v*fe,s[11]=b*T+w*R+m*B+v*X,s[15]=b*S+w*E+m*K+v*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],d=e[14],x=e[3],y=e[7],g=e[11],h=e[15];return x*(+s*l*f-r*c*f-s*a*p+n*c*p+r*a*d-n*l*d)+y*(+t*l*d-t*c*p+s*o*p-r*o*d+r*c*u-s*l*u)+g*(+t*c*f-t*a*d-s*o*f+n*o*d+s*a*u-n*c*u)+h*(-r*a*u-t*l*f+t*a*p+r*o*f-n*o*p+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],d=e[11],x=e[12],y=e[13],g=e[14],h=e[15],b=f*g*c-y*p*c+y*l*d-a*g*d-f*l*h+a*p*h,w=x*p*c-u*g*c-x*l*d+o*g*d+u*l*h-o*p*h,m=u*y*c-x*f*c+x*a*d-o*y*d-u*a*h+o*f*h,v=x*f*l-u*y*l-x*a*p+o*y*p+u*a*g-o*f*g,_=t*b+n*w+r*m+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/_;return e[0]=b*A,e[1]=(y*p*s-f*g*s-y*r*d+n*g*d+f*r*h-n*p*h)*A,e[2]=(a*g*s-y*l*s+y*r*c-n*g*c-a*r*h+n*l*h)*A,e[3]=(f*l*s-a*p*s-f*r*c+n*p*c+a*r*d-n*l*d)*A,e[4]=w*A,e[5]=(u*g*s-x*p*s+x*r*d-t*g*d-u*r*h+t*p*h)*A,e[6]=(x*l*s-o*g*s-x*r*c+t*g*c+o*r*h-t*l*h)*A,e[7]=(o*p*s-u*l*s+u*r*c-t*p*c-o*r*d+t*l*d)*A,e[8]=m*A,e[9]=(x*f*s-u*y*s-x*n*d+t*y*d+u*n*h-t*f*h)*A,e[10]=(o*y*s-x*a*s+x*n*c-t*y*c-o*n*h+t*a*h)*A,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*d-t*a*d)*A,e[12]=v*A,e[13]=(u*y*r-x*f*r+x*n*p-t*y*p-u*n*g+t*f*g)*A,e[14]=(x*a*r-o*y*r-x*n*l+t*y*l+o*n*g-t*a*g)*A,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*p+t*a*p)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,p=s*c,d=s*u,x=s*f,y=o*u,g=o*f,h=a*f,b=l*c,w=l*u,m=l*f,v=n.x,_=n.y,A=n.z;return r[0]=(1-(y+h))*v,r[1]=(d+m)*v,r[2]=(x-w)*v,r[3]=0,r[4]=(d-m)*_,r[5]=(1-(p+h))*_,r[6]=(g+b)*_,r[7]=0,r[8]=(x+w)*A,r[9]=(g-b)*A,r[10]=(1-(p+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ro.set(r[0],r[1],r[2]).length(),o=ro.set(r[4],r[5],r[6]).length(),a=ro.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Hi.copy(this);let c=1/s,u=1/o,f=1/a;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=u,Hi.elements[5]*=u,Hi.elements[6]*=u,Hi.elements[8]*=f,Hi.elements[9]*=f,Hi.elements[10]*=f,t.setFromRotationMatrix(Hi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Xi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),p=(t+e)/(t-e),d=(n+r)/(n-r),x,y;if(l)x=s/(o-s),y=o*s/(o-s);else if(a===Xi)x=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Ba)x=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Xi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),p=-(t+e)/(t-e),d=-(n+r)/(n-r),x,y;if(l)x=1/(o-s),y=o/(o-s);else if(a===Xi)x=-2/(o-s),y=-(o+s)/(o-s);else if(a===Ba)x=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ro=new k,Hi=new bt,Em=new k(0,0,0),Cm=new k(1,1,1),Yr=new k,zl=new k,mi=new k,Wd=new bt,Xd=new Qt,Tn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rm=0,qd=new k,so=new Qt,Mr=new bt,kl=new k,wa=new k,Im=new k,Pm=new Qt,Yd=new k(1,0,0),Zd=new k(0,1,0),Jd=new k(0,0,1),Kd={type:"added"},Dm={type:"removed"},oo={type:"childadded",child:null},Ff={type:"childremoved",child:null},It=class i extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Tn,n=new Qt,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new pt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?kl.copy(e):kl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mr.lookAt(wa,kl,this.up):Mr.lookAt(kl,wa,this.up),this.quaternion.setFromRotationMatrix(Mr),r&&(Mr.extractRotation(r.matrixWorld),so.setFromRotationMatrix(Mr),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),oo.child=e,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),Ff.child=e,this.dispatchEvent(Ff),Ff.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};It.DEFAULT_UP=new k(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wi=new k,Sr=new k,Nf=new k,wr=new k,ao=new k,lo=new k,$d=new k,Bf=new k,Of=new k,zf=new k,kf=new Nt,Vf=new Nt,Gf=new Nt,Tr=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Wi.subVectors(e,t),r.cross(Wi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Wi.subVectors(r,t),Sr.subVectors(n,t),Nf.subVectors(e,t);let o=Wi.dot(Wi),a=Wi.dot(Sr),l=Wi.dot(Nf),c=Sr.dot(Sr),u=Sr.dot(Nf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,d=(c*l-a*u)*p,x=(o*u-a*l)*p;return s.set(1-d-x,x,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,wr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wr.x),l.addScaledVector(o,wr.y),l.addScaledVector(a,wr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return kf.setScalar(0),Vf.setScalar(0),Gf.setScalar(0),kf.fromBufferAttribute(e,t),Vf.fromBufferAttribute(e,n),Gf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(kf,s.x),o.addScaledVector(Vf,s.y),o.addScaledVector(Gf,s.z),o}static isFrontFacing(e,t,n,r){return Wi.subVectors(n,t),Sr.subVectors(e,t),Wi.cross(Sr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),Wi.cross(Sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ao.subVectors(r,n),lo.subVectors(s,n),Bf.subVectors(e,n);let l=ao.dot(Bf),c=lo.dot(Bf);if(l<=0&&c<=0)return t.copy(n);Of.subVectors(e,r);let u=ao.dot(Of),f=lo.dot(Of);if(u>=0&&f<=u)return t.copy(r);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ao,o);zf.subVectors(e,s);let d=ao.dot(zf),x=lo.dot(zf);if(x>=0&&d<=x)return t.copy(s);let y=d*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(lo,a);let g=u*x-d*f;if(g<=0&&f-u>=0&&d-x>=0)return $d.subVectors(s,r),a=(f-u)/(f-u+(d-x)),t.copy(r).addScaledVector($d,a);let h=1/(g+y+p);return o=y*h,a=p*h,t.copy(n).addScaledVector(ao,o).addScaledVector(lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},o0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zr={h:0,s:0,l:0},Vl={h:0,s:0,l:0};function Hf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tt.workingColorSpace){if(e=Mm(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Hf(o,s,e+1/3),this.g=Hf(o,s,e),this.b=Hf(o,s,e-1/3)}return Tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ut){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=o0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return Tt.workingToColorSpace(Hn.copy(this),e),Math.round(vt(Hn.r*255,0,255))*65536+Math.round(vt(Hn.g*255,0,255))*256+Math.round(vt(Hn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,r=Hn.g,s=Hn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Ut){Tt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,r=Hn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Zr),this.setHSL(Zr.h+e,Zr.s+t,Zr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zr),e.getHSL(Vl);let n=Tf(Zr.h,Vl.h,t),r=Tf(Zr.s,Vl.s,t),s=Tf(Zr.l,Vl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new $e;$e.NAMES=o0;var Lm=0,Ri=class extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=bs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=uc,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cc&&(n.blendSrc=this.blendSrc),this.blendDst!==uc&&(n.blendDst=this.blendDst),this.blendEquation!==jr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ct=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mn=new k,Gl=new He,Um=0,dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hc,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gl.fromBufferAttribute(this,t),Gl.applyMatrix3(e),this.setXY(t,Gl.x,Gl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rr(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rr(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rr(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hc&&(e.usage=this.usage),e}};var ka=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Va=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fm=0,Ei=new bt,Wf=new It,co=new k,gi=new or,Ta=new or,wn=new k,ht=class i extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mh(e)?Va:ka)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new pt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(gi.min,Ta.min),gi.expandByPoint(wn),wn.addVectors(gi.max,Ta.max),gi.expandByPoint(wn)):(gi.expandByPoint(Ta.min),gi.expandByPoint(Ta.max))}gi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(wn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)wn.fromBufferAttribute(a,c),l&&(co.fromBufferAttribute(e,c),wn.add(co)),r=Math.max(r,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new k,l[T]=new k;let c=new k,u=new k,f=new k,p=new He,d=new He,x=new He,y=new k,g=new k;function h(T,S,M){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),p.fromBufferAttribute(s,T),d.fromBufferAttribute(s,S),x.fromBufferAttribute(s,M),u.sub(c),f.sub(c),d.sub(p),x.sub(p);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(C),a[T].add(y),a[S].add(y),a[M].add(y),l[T].add(g),l[S].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,S=b.length;T<S;++T){let M=b[T],C=M.start,R=M.count;for(let E=C,I=C+R;E<I;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let w=new k,m=new k,v=new k,_=new k;function A(T){v.fromBufferAttribute(r,T),_.copy(v);let S=a[T];w.copy(S),w.sub(v.multiplyScalar(v.dot(S))).normalize(),m.crossVectors(_,S);let C=m.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,C)}for(let T=0,S=b.length;T<S;++T){let M=b[T],C=M.start,R=M.count;for(let E=C,I=C+R;E<I;E+=3)A(e.getX(E+0)),A(e.getX(E+1)),A(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,u=new k,f=new k;if(e)for(let p=0,d=e.count;p<d;p+=3){let x=e.getX(p+0),y=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),d=0,x=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let h=0;h<u;h++)p[x++]=c[d++]}return new dt(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jd=new bt,vs=new wo,Hl=new ar,Qd=new k,Wl=new k,Xl=new k,ql=new k,Xf=new k,Yl=new k,ep=new k,Zl=new k,ot=class extends It{constructor(e=new ht,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Yl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Xf.fromBufferAttribute(f,e),o?Yl.addScaledVector(Xf,u):Yl.addScaledVector(Xf.sub(t),u))}t.add(Yl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(s),vs.copy(e.ray).recast(e.near),!(Hl.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Hl,Qd)===null||vs.origin.distanceToSquared(Qd)>(e.far-e.near)**2))&&(jd.copy(s).invert(),vs.copy(e.ray).applyMatrix4(jd),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=p.length;x<y;x++){let g=p[x],h=o[g.materialIndex],b=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let m=b,v=w;m<v;m+=3){let _=a.getX(m),A=a.getX(m+1),T=a.getX(m+2);r=Jl(this,h,e,n,c,u,f,_,A,T),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=x,h=y;g<h;g+=3){let b=a.getX(g),w=a.getX(g+1),m=a.getX(g+2);r=Jl(this,o,e,n,c,u,f,b,w,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=p.length;x<y;x++){let g=p[x],h=o[g.materialIndex],b=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let m=b,v=w;m<v;m+=3){let _=m,A=m+1,T=m+2;r=Jl(this,h,e,n,c,u,f,_,A,T),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=x,h=y;g<h;g+=3){let b=g,w=g+1,m=g+2;r=Jl(this,o,e,n,c,u,f,b,w,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Nm(i,e,t,n,r,s,o,a){let l;if(e.side===Fn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===qi,a),l===null)return null;Zl.copy(a),Zl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zl);return c<t.near||c>t.far?null:{distance:c,point:Zl.clone(),object:i}}function Jl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Wl),i.getVertexPosition(l,Xl),i.getVertexPosition(c,ql);let u=Nm(i,e,t,n,Wl,Xl,ql,ep);if(u){let f=new k;Tr.getBarycoord(ep,Wl,Xl,ql,f),r&&(u.uv=Tr.getInterpolatedAttribute(r,a,l,c,f,new He)),s&&(u.uv1=Tr.getInterpolatedAttribute(s,a,l,c,f,new He)),o&&(u.normal=Tr.getInterpolatedAttribute(o,a,l,c,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new k,materialIndex:0};Tr.getNormal(Wl,Xl,ql,p.normal),u.face=p,u.barycoord=f}return u}var un=class i extends ht{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,d=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function x(y,g,h,b,w,m,v,_,A,T,S){let M=m/A,C=v/T,R=m/2,E=v/2,I=_/2,U=A+1,B=T+1,K=0,V=0,fe=new k;for(let X=0;X<B;X++){let re=X*C-E;for(let oe=0;oe<U;oe++){let te=oe*M-R;fe[y]=te*b,fe[g]=re*w,fe[h]=I,c.push(fe.x,fe.y,fe.z),fe[y]=0,fe[g]=0,fe[h]=_>0?1:-1,u.push(fe.x,fe.y,fe.z),f.push(oe/A),f.push(1-X/T),K+=1}}for(let X=0;X<T;X++)for(let re=0;re<A;re++){let oe=p+re+U*X,te=p+re+U*(X+1),be=p+(re+1)+U*(X+1),ne=p+(re+1)+U*X;l.push(oe,te,ne),l.push(te,be,ne),V+=6}a.addGroup(d,V,S),d+=V,p+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let r in n)e[r]=n[r]}return e}function Bm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var a0={clone:Ds,merge:Xn},Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ga=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jr=new k,tp=new He,np=new He,Dn=class extends Ga{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dc*2*Math.atan(Math.tan(wf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jr.x,Jr.y).multiplyScalar(-e/Jr.z),Jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jr.x,Jr.y).multiplyScalar(-e/Jr.z)}getViewSize(e,t){return this.getViewBounds(e,tp,np),t.subVectors(np,tp)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uo=-90,fo=1,xc=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Dn(uo,fo,e,t);r.layers=this.layers,this.add(r);let s=new Dn(uo,fo,e,t);s.layers=this.layers,this.add(s);let o=new Dn(uo,fo,e,t);o.layers=this.layers,this.add(o);let a=new Dn(uo,fo,e,t);a.layers=this.layers,this.add(a);let l=new Dn(uo,fo,e,t);l.layers=this.layers,this.add(l);let c=new Dn(uo,fo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,p,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ha=class extends Wn{constructor(e=[],t=Is,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vc=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ha(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new un(5,5,5),s=new Rt({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Rr});s.uniforms.tEquirect.value=t;let o=new ot(r,s),a=t.minFilter;return t.minFilter===Nn&&(t.minFilter=jt),new xc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},wt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),h=this._getHandJoint(c,y);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&p>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(km)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ao=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hc,this.updateRanges=[],this.version=0,this.uuid=$r()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$r()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$r()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kn=new k,Eo=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=rr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=rr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=rr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=rr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=rr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),n=zt(n,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Co=class extends Ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ho,Aa=new k,po=new k,mo=new k,go=new He,Ea=new He,l0=new bt,Kl=new k,Ca=new k,$l=new k,ip=new He,qf=new He,rp=new He,qa=class extends It{constructor(e=new Co){if(super(),this.isSprite=!0,this.type="Sprite",ho===void 0){ho=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xa(t,5);ho.setIndex([0,1,2,0,2,3]),ho.setAttribute("position",new Eo(n,3,0,!1)),ho.setAttribute("uv",new Eo(n,2,3,!1))}this.geometry=ho,this.material=e,this.center=new He(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),po.setFromMatrixScale(this.matrixWorld),l0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&po.multiplyScalar(-mo.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;jl(Kl.set(-.5,-.5,0),mo,o,po,r,s),jl(Ca.set(.5,-.5,0),mo,o,po,r,s),jl($l.set(.5,.5,0),mo,o,po,r,s),ip.set(0,0),qf.set(1,0),rp.set(1,1);let a=e.ray.intersectTriangle(Kl,Ca,$l,!1,Aa);if(a===null&&(jl(Ca.set(-.5,.5,0),mo,o,po,r,s),qf.set(0,1),a=e.ray.intersectTriangle(Kl,$l,Ca,!1,Aa),a===null))return;let l=e.ray.origin.distanceTo(Aa);l<e.near||l>e.far||t.push({distance:l,point:Aa.clone(),uv:Tr.getInterpolation(Aa,Kl,Ca,$l,ip,qf,rp,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function jl(i,e,t,n,r,s){go.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ea.x=s*go.x-r*go.y,Ea.y=r*go.x+s*go.y):Ea.copy(go),i.copy(e),i.x+=Ea.x,i.y+=Ea.y,i.applyMatrix4(l0)}var Un=class extends Wn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=ai,u=ai,f,p){super(null,o,a,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class extends dt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xo=new bt,sp=new bt,Ql=[],op=new or,Vm=new bt,Ra=new ot,Ia=new ar,gn=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new or),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xo),op.copy(e.boundingBox).applyMatrix4(xo),this.boundingBox.union(op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xo),Ia.copy(e.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),e.ray.intersectsSphere(Ia)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,xo),sp.multiplyMatrices(n,xo),Ra.matrixWorld=sp,Ra.raycast(e,Ql);for(let o=0,a=Ql.length;o<a;o++){let l=Ql[o];l.instanceId=s,l.object=this,t.push(l)}Ql.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Un(new Float32Array(r*this.count),r,this.count,zo,Ji));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yf=new k,Gm=new k,Hm=new pt,ir=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Yf.subVectors(n,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Yf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),r=this.coplanarPoint(Yf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new ar,Wm=new He(.5,.5),ec=new k,Ro=class{constructor(e=new ir,t=new ir,n=new ir,r=new ir,s=new ir,o=new ir){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xi,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],d=s[7],x=s[8],y=s[9],g=s[10],h=s[11],b=s[12],w=s[13],m=s[14],v=s[15];if(r[0].setComponents(c-o,d-u,h-x,v-b).normalize(),r[1].setComponents(c+o,d+u,h+x,v+b).normalize(),r[2].setComponents(c+a,d+f,h+y,v+w).normalize(),r[3].setComponents(c-a,d-f,h-y,v-w).normalize(),n)r[4].setComponents(l,p,g,m).normalize(),r[5].setComponents(c-l,d-p,h-g,v-m).normalize();else if(r[4].setComponents(c-l,d-p,h-g,v-m).normalize(),t===Xi)r[5].setComponents(c+l,d+p,h+g,v+m).normalize();else if(t===Ba)r[5].setComponents(l,p,g,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=Wm.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ec.x=r.normal.x>0?e.max.x:e.min.x,ec.y=r.normal.y>0?e.max.y:e.min.y,ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Io=class extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yc=new k,_c=new k,ap=new bt,Pa=new wo,tc=new ar,Zf=new k,lp=new k,bc=class extends It{constructor(e=new ht,t=new Io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)yc.fromBufferAttribute(t,r-1),_c.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=yc.distanceTo(_c);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),tc.radius+=s,e.ray.intersectsSphere(tc)===!1)return;ap.copy(r).invert(),Pa.copy(e.ray).applyMatrix4(ap);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=d,g=x-1;y<g;y+=c){let h=u.getX(y),b=u.getX(y+1),w=nc(this,e,Pa,l,h,b,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(x-1),g=u.getX(d),h=nc(this,e,Pa,l,y,g,x-1);h&&t.push(h)}}else{let d=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let y=d,g=x-1;y<g;y+=c){let h=nc(this,e,Pa,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=nc(this,e,Pa,l,x-1,d,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function nc(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(yc.fromBufferAttribute(a,r),_c.fromBufferAttribute(a,s),t.distanceSqToSegment(yc,_c,Zf,lp)>n)return;Zf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Zf);if(!(c<e.near||c>e.far))return{distance:c,point:lp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cp=new k,up=new k,Ya=class extends bc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)cp.fromBufferAttribute(t,r),up.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+cp.distanceTo(up);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Po=class extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fp=new bt,rh=new wo,ic=new ar,rc=new k,Cr=class extends It{constructor(e=new ht,t=new Po){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),ic.radius+=s,e.ray.intersectsSphere(ic)===!1)return;fp.copy(r).invert(),rh.copy(e.ray).applyMatrix4(fp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=p,y=d;x<y;x++){let g=c.getX(x);rc.fromBufferAttribute(f,g),hp(rc,g,l,r,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=p,y=d;x<y;x++)rc.fromBufferAttribute(f,x),hp(rc,x,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function hp(i,e,t,n,r,s,o){let a=rh.distanceSqToPoint(i);if(a<t){let l=new k;rh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var An=class extends Wn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ws=class extends Wn{constructor(e,t,n=ur,r,s,o,a=ai,l=ai,c,u=_o,f=1){if(u!==_o&&u!==Oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new So(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Za=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var lr=class i extends ht{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],p=[],d=[],x=0,y=[],g=n/2,h=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(p,3)),this.setAttribute("uv",new st(d,2));function b(){let m=new k,v=new k,_=0,A=(t-e)/n;for(let T=0;T<=s;T++){let S=[],M=T/s,C=M*(t-e)+e;for(let R=0;R<=r;R++){let E=R/r,I=E*l+a,U=Math.sin(I),B=Math.cos(I);v.x=C*U,v.y=-M*n+g,v.z=C*B,f.push(v.x,v.y,v.z),m.set(U,A,B).normalize(),p.push(m.x,m.y,m.z),d.push(E,1-M),S.push(x++)}y.push(S)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){let M=y[S][T],C=y[S+1][T],R=y[S+1][T+1],E=y[S][T+1];(e>0||S!==0)&&(u.push(M,C,E),_+=3),(t>0||S!==s-1)&&(u.push(C,R,E),_+=3)}c.addGroup(h,_,0),h+=_}function w(m){let v=x,_=new He,A=new k,T=0,S=m===!0?e:t,M=m===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,g*M,0),p.push(0,M,0),d.push(.5,.5),x++;let C=x;for(let R=0;R<=r;R++){let I=R/r*l+a,U=Math.cos(I),B=Math.sin(I);A.x=S*B,A.y=g*M,A.z=S*U,f.push(A.x,A.y,A.z),p.push(0,M,0),_.x=U*.5+.5,_.y=B*.5*M+.5,d.push(_.x,_.y),x++}for(let R=0;R<r;R++){let E=v+R,I=C+R;m===!0?u.push(I,I+1,E):u.push(I+1,I,E),T+=3}c.addGroup(h,T,m===!0?1:2),h+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],p=n[r+1]-u,d=(o-u)/p;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new He:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,r=[],s=[],o=[],a=new k,l=new bt;for(let d=0;d<=e;d++){let x=d/e;r[d]=this.getTangentAt(x,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(vt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(vt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],d*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ja=class extends Ii{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new He){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*f+this.aX,c=p*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mc=class extends Ja{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let p=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,d*=u,r(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var sc=new k,Jf=new wh,Kf=new wh,$f=new wh,xi=class extends Ii{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(sc.subVectors(r[0],r[1]).add(r[0]),c=sc);let f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(sc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=sc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(u),d);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),Jf.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,x,y,g),Kf.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,x,y,g),$f.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,x,y,g)}else this.curveType==="catmullrom"&&(Jf.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),Kf.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),$f.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(Jf.calc(l),Kf.calc(l),$f.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dp(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Xm(i,e){let t=1-i;return t*t*e}function qm(i,e){return 2*(1-i)*i*e}function Ym(i,e){return i*i*e}function La(i,e,t,n){return Xm(i,e)+qm(i,t)+Ym(i,n)}function Zm(i,e){let t=1-i;return t*t*t*e}function Jm(i,e){let t=1-i;return 3*t*t*i*e}function Km(i,e){return 3*(1-i)*i*i*e}function $m(i,e){return i*i*i*e}function Ua(i,e,t,n,r){return Zm(i,e)+Jm(i,t)+Km(i,n)+$m(i,r)}var Sc=class extends Ii{constructor(e=new He,t=new He,n=new He,r=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new He){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ua(e,r.x,s.x,o.x,a.x),Ua(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wc=class extends Ii{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ua(e,r.x,s.x,o.x,a.x),Ua(e,r.y,s.y,o.y,a.y),Ua(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends Ii{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends Ii{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends Ii{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(La(e,r.x,s.x,o.x),La(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Ii{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(La(e,r.x,s.x,o.x),La(e,r.y,s.y,o.y),La(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(dp(a,l.x,c.x,u.x,f.x),dp(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new He().fromArray(r))}return this}},jm=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:xi,CubicBezierCurve:Sc,CubicBezierCurve3:wc,EllipseCurve:Ja,LineCurve:Tc,LineCurve3:Ac,QuadraticBezierCurve:Ec,QuadraticBezierCurve3:Ka,SplineCurve:Cc});var Yi=class i extends ht{constructor(e=[new He(0,-.5),new He(.5,0),new He(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=vt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new k,p=new He,d=new k,x=new k,y=new k,g=0,h=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,d.x=h*1,d.y=-g,d.z=h*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,d.x=h*1,d.y=-g,d.z=h*0,x.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(x)}for(let b=0;b<=t;b++){let w=n+b*u*r,m=Math.sin(w),v=Math.cos(w);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*m,f.y=e[_].y,f.z=e[_].x*v,o.push(f.x,f.y,f.z),p.x=b/t,p.y=_/(e.length-1),a.push(p.x,p.y);let A=l[3*_+0]*m,T=l[3*_+1],S=l[3*_+0]*v;c.push(A,T,S)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let m=w+b*e.length,v=m,_=m+e.length,A=m+e.length+1,T=m+1;s.push(v,_,T),s.push(A,T,_)}this.setIndex(s),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Wt=class i extends ht{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,p=t/l,d=[],x=[],y=[],g=[];for(let h=0;h<u;h++){let b=h*p-o;for(let w=0;w<c;w++){let m=w*f-s;x.push(m,-b,0),y.push(0,0,1),g.push(w/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let w=b+c*h,m=b+c*(h+1),v=b+1+c*(h+1),_=b+1+c*h;d.push(w,m,_),d.push(m,v,_)}this.setIndex(d),this.setAttribute("position",new st(x,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ts=class i extends ht{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,p=(t-e)/r,d=new k,x=new He;for(let y=0;y<=r;y++){for(let g=0;g<=n;g++){let h=s+g/n*o;d.x=f*Math.cos(h),d.y=f*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,u.push(x.x,x.y)}f+=p}for(let y=0;y<r;y++){let g=y*(n+1);for(let h=0;h<n;h++){let b=h+g,w=b,m=b+n+1,v=b+n+2,_=b+1;a.push(w,m,_),a.push(m,v,_)}}this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xn=class i extends ht{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new k,p=new k,d=[],x=[],y=[],g=[];for(let h=0;h<=n;h++){let b=[],w=h/n,m=0;h===0&&o===0?m=.5/t:h===n&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let _=v/t;f.x=-e*Math.cos(r+_*s)*Math.sin(o+w*a),f.y=e*Math.cos(o+w*a),f.z=e*Math.sin(r+_*s)*Math.sin(o+w*a),x.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),g.push(_+m,1-w),b.push(c++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let w=u[h][b+1],m=u[h][b],v=u[h+1][b],_=u[h+1][b+1];(h!==0||o>0)&&d.push(w,m,_),(h!==n-1||l<Math.PI)&&d.push(m,v,_)}this.setIndex(d),this.setAttribute("position",new st(x,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ft=class i extends ht{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new k,f=new k,p=new k;for(let d=0;d<=n;d++)for(let x=0;x<=r;x++){let y=x/r*s,g=d/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(x/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=r;x++){let y=(r+1)*d+x-1,g=(r+1)*(d-1)+x-1,h=(r+1)*(d-1)+x,b=(r+1)*d+x;o.push(y,g,b),o.push(g,h,b)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Qr=class i extends ht{constructor(e=new Ka(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new He,u=new k,f=[],p=[],d=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(p,3)),this.setAttribute("uv",new st(d,2));function y(){for(let w=0;w<t;w++)g(w);g(s===!1?t:0),b(),h()}function g(w){u=e.getPointAt(w/t,u);let m=o.normals[w],v=o.binormals[w];for(let _=0;_<=r;_++){let A=_/r*Math.PI*2,T=Math.sin(A),S=-Math.cos(A);l.x=S*m.x+T*v.x,l.y=S*m.y+T*v.y,l.z=S*m.z+T*v.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let w=1;w<=t;w++)for(let m=1;m<=r;m++){let v=(r+1)*(w-1)+(m-1),_=(r+1)*w+(m-1),A=(r+1)*w+m,T=(r+1)*(w-1)+m;x.push(v,_,T),x.push(_,A,T)}}function b(){for(let w=0;w<=t;w++)for(let m=0;m<=r;m++)c.x=w/t,c.y=m/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new jm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var xt=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $a=class extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rc=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends As{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case th:s=e,a=2*t-n;break;case nh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case th:o=e,l=2*n-t;break;case nh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,x=(n-t)/(r-t),y=x*x,g=y*x,h=-p*g+2*p*y-p*x,b=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*x+1,w=(-1-d)*g+(1.5+d)*y+.5*x,m=d*g-d*y;for(let v=0;v!==a;++v)s[v]=h*o[u+v]+b*o[c+v]+w*o[l+v]+m*o[f+v];return s}},Dc=class extends As{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let p=0;p!==a;++p)s[p]=o[c+p]*f+o[l+p]*u;return s}},Lc=class extends As{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oc(t,this.TimeBufferType),this.values=oc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oc(e.times,Array),values:oc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fa:t=this.InterpolantFactoryMethodDiscrete;break;case fc:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Qm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ac,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,p=f-n,d=f+n;for(let x=0;x!==n;++x){let y=t[f+x];if(y!==t[p+x]||y!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=fc;var es=class extends vi{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Fa;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends vi{constructor(e,t,n,r){super(e,t,n,r)}};Uc.prototype.ValueTypeName="color";var Fc=class extends vi{constructor(e,t,n,r){super(e,t,n,r)}};Fc.prototype.ValueTypeName="number";var Nc=class extends As{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Qt.slerpFlat(s,0,o,c-a,o,c,l);return s}},ja=class extends vi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends vi{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Fa;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends vi{constructor(e,t,n,r){super(e,t,n,r)}};Bc.prototype.ValueTypeName="vector";var lc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Oc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},c0=new Oc,Do=class{constructor(e){this.manager=e!==void 0?e:c0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=new WeakMap,zc=class extends Do{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=lc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=vo.get(o);f===void 0&&(f=[],vo.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=bo("img");function l(){u(),t&&t(this);let f=vo.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}vo.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),lc.remove(`image:${e}`);let p=vo.get(this)||[];for(let d=0;d<p.length;d++){let x=p[d];x.onError&&x.onError(f)}vo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),lc.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Es=class extends Do{constructor(e){super(e)}load(e,t,n,r){let s=new Wn,o=new zc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Lo=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qa=class extends Lo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jf=new bt,pp=new k,mp=new k,kc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Zi,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(pp),mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mp),t.updateMatrixWorld(),jf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var gp=new bt,Da=new k,Qf=new k,sh=class extends kc{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Da.setFromMatrixPosition(e.matrixWorld),n.position.copy(Da),Qf.copy(n.position),Qf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qf),n.updateMatrixWorld(),r.makeTranslation(-Da.x,-Da.y,-Da.z),gp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gp,n.coordinateSystem,n.reversedDepth)}},Cs=class extends Lo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rs=class extends Ga{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends kc{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},el=class extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var li=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vc=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Th="\\[\\]\\.:\\/",eg=new RegExp("["+Th+"]","g"),Ah="[^"+Th+"]",tg="[^"+Th.replace("\\.","")+"]",ng=/((?:WC+[\/:])*)/.source.replace("WC",Ah),ig=/(WCOD+)?/.source.replace("WCOD",tg),rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),og=new RegExp("^"+ng+ig+rg+sg+"$"),ag=["material","materials","bones","map"],ah=class{constructor(e,t,n){let r=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eg,"")}static parseTrackName(e){let t=og.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ag.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=ah;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rb=new Float32Array(1);function Eh(i,e,t,n){let r=lg(n);switch(t){case xh:return i*e;case zo:return i*e/r.components*r.byteLength;case tu:return i*e/r.components*r.byteLength;case yh:return i*e*2/r.components*r.byteLength;case nu:return i*e*2/r.components*r.byteLength;case vh:return i*e*3/r.components*r.byteLength;case $n:return i*e*4/r.components*r.byteLength;case iu:return i*e*4/r.components*r.byteLength;case rl:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case su:case au:return Math.max(i,16)*Math.max(e,8)/4;case ru:case ou:return Math.max(i,8)*Math.max(e,8)/2;case lu:case cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case du:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _u:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Su:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tu:case Au:case Eu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cu:case Ru:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Iu:case Pu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lg(i){switch(i){case Zi:case dh:return{byteLength:1,components:1};case Fo:case ph:case No:return{byteLength:2,components:1};case Qc:case eu:return{byteLength:2,components:4};case ur:case jc:case Ji:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function L0(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function dg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,x)=>d.start-x.start);let p=0;for(let d=1;d<f.length;d++){let x=f[p],y=f[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++p,f[p]=y)}f.length=p+1;for(let d=0,x=f.length;d<x;d++){let y=f[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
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
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mg=`#ifdef USE_BATCHING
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
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,Og=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t2=`#ifdef USE_GRADIENTMAP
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
}`,n2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s2=`uniform bool receiveShadow;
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
#endif`,o2=`#ifdef USE_ENVMAP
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
#endif`,a2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f2=`PhysicalMaterial material;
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
#endif`,h2=`struct PhysicalMaterial {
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
}`,d2=`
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
#endif`,p2=`#if defined( RE_IndirectDiffuse )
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
#endif`,m2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S2=`#if defined( USE_POINTS_UV )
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
#endif`,w2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R2=`#ifdef USE_MORPHTARGETS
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
#endif`,I2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N2=`#ifdef USE_NORMALMAP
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
#endif`,B2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j2=`float getShadowMask() {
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
}`,Q2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,_x=`#if DEPTH_PACKING == 3200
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
}`,bx=`#define DISTANCE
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Lx=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,Fx=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,Bx=`#define STANDARD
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
}`,Ox=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,kx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,Xx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:xg,alphatest_fragment:vg,alphatest_pars_fragment:yg,aomap_fragment:_g,aomap_pars_fragment:bg,batching_pars_vertex:Mg,batching_vertex:Sg,begin_vertex:wg,beginnormal_vertex:Tg,bsdfs:Ag,iridescence_fragment:Eg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Dg,color_fragment:Lg,color_pars_fragment:Ug,color_pars_vertex:Fg,color_vertex:Ng,common:Bg,cube_uv_reflection_fragment:Og,defaultnormal_vertex:zg,displacementmap_pars_vertex:kg,displacementmap_vertex:Vg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Hg,colorspace_fragment:Wg,colorspace_pars_fragment:Xg,envmap_fragment:qg,envmap_common_pars_fragment:Yg,envmap_pars_fragment:Zg,envmap_pars_vertex:Jg,envmap_physical_pars_fragment:o2,envmap_vertex:Kg,fog_vertex:$g,fog_pars_vertex:jg,fog_fragment:Qg,fog_pars_fragment:e2,gradientmap_pars_fragment:t2,lightmap_pars_fragment:n2,lights_lambert_fragment:i2,lights_lambert_pars_fragment:r2,lights_pars_begin:s2,lights_toon_fragment:a2,lights_toon_pars_fragment:l2,lights_phong_fragment:c2,lights_phong_pars_fragment:u2,lights_physical_fragment:f2,lights_physical_pars_fragment:h2,lights_fragment_begin:d2,lights_fragment_maps:p2,lights_fragment_end:m2,logdepthbuf_fragment:g2,logdepthbuf_pars_fragment:x2,logdepthbuf_pars_vertex:v2,logdepthbuf_vertex:y2,map_fragment:_2,map_pars_fragment:b2,map_particle_fragment:M2,map_particle_pars_fragment:S2,metalnessmap_fragment:w2,metalnessmap_pars_fragment:T2,morphinstance_vertex:A2,morphcolor_vertex:E2,morphnormal_vertex:C2,morphtarget_pars_vertex:R2,morphtarget_vertex:I2,normal_fragment_begin:P2,normal_fragment_maps:D2,normal_pars_fragment:L2,normal_pars_vertex:U2,normal_vertex:F2,normalmap_pars_fragment:N2,clearcoat_normal_fragment_begin:B2,clearcoat_normal_fragment_maps:O2,clearcoat_pars_fragment:z2,iridescence_pars_fragment:k2,opaque_fragment:V2,packing:G2,premultiplied_alpha_fragment:H2,project_vertex:W2,dithering_fragment:X2,dithering_pars_fragment:q2,roughnessmap_fragment:Y2,roughnessmap_pars_fragment:Z2,shadowmap_pars_fragment:J2,shadowmap_pars_vertex:K2,shadowmap_vertex:$2,shadowmask_pars_fragment:j2,skinbase_vertex:Q2,skinning_pars_vertex:ex,skinning_vertex:tx,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:rx,tonemapping_fragment:sx,tonemapping_pars_fragment:ox,transmission_fragment:ax,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:ux,uv_vertex:fx,worldpos_vertex:hx,background_vert:dx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:vx,depth_vert:yx,depth_frag:_x,distanceRGBA_vert:bx,distanceRGBA_frag:Mx,equirect_vert:Sx,equirect_frag:wx,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Ex,meshbasic_frag:Cx,meshlambert_vert:Rx,meshlambert_frag:Ix,meshmatcap_vert:Px,meshmatcap_frag:Dx,meshnormal_vert:Lx,meshnormal_frag:Ux,meshphong_vert:Fx,meshphong_frag:Nx,meshphysical_vert:Bx,meshphysical_frag:Ox,meshtoon_vert:zx,meshtoon_frag:kx,points_vert:Vx,points_frag:Gx,shadow_vert:Hx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:qx},We={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},fr={basic:{uniforms:Xn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Xn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new $e(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Xn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Xn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Xn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new $e(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Xn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Xn([We.points,We.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Xn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Xn([We.common,We.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Xn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Xn([We.sprite,We.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Xn([We.common,We.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Xn([We.lights,We.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};fr.physical={uniforms:Xn([fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Lu={r:0,b:0,g:0},Ls=new Tn,Yx=new bt;function Zx(i,e,t,n,r,s,o){let a=new $e(0),l=s===!0?0:1,c,u,f=null,p=0,d=null;function x(w){let m=w.isScene===!0?w.background:null;return m&&m.isTexture&&(m=(w.backgroundBlurriness>0?t:e).get(m)),m}function y(w){let m=!1,v=x(w);v===null?h(a,l):v&&v.isColor&&(h(v,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,m){let v=x(m);v&&(v.isCubeTexture||v.mapping===nl)?(u===void 0&&(u=new ot(new un(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Ds(fr.backgroundCube.uniforms),vertexShader:fr.backgroundCube.vertexShader,fragmentShader:fr.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ls.copy(m.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(Ls)),u.material.toneMapped=Tt.getTransfer(v.colorSpace)!==Bt,(f!==v||p!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=v,p=v.version,d=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ot(new Wt(2,2),new Rt({name:"BackgroundMaterial",uniforms:Ds(fr.background.uniforms),vertexShader:fr.background.vertexShader,fragmentShader:fr.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Tt.getTransfer(v.colorSpace)!==Bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||p!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,p=v.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function h(w,m){w.getRGB(Lu,Sh(i)),n.buffers.color.setClear(Lu.r,Lu.g,Lu.b,m,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,m=1){a.set(w),l=m,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,h(a,l)},render:y,addToRenderList:g,dispose:b}}function Jx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(M,C,R,E,I){let U=!1,B=f(E,R,C);s!==B&&(s=B,c(s.object)),U=d(M,E,R,I),U&&x(M,E,R,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,m(M,C,R,E),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,C,R){let E=R.wireframe===!0,I=n[M.id];I===void 0&&(I={},n[M.id]=I);let U=I[C.id];U===void 0&&(U={},I[C.id]=U);let B=U[E];return B===void 0&&(B=p(l()),U[E]=B),B}function p(M){let C=[],R=[],E=[];for(let I=0;I<t;I++)C[I]=0,R[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:E,object:M,attributes:{},index:null}}function d(M,C,R,E){let I=s.attributes,U=C.attributes,B=0,K=R.getAttributes();for(let V in K)if(K[V].location>=0){let X=I[V],re=U[V];if(re===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),X===void 0||X.attribute!==re||re&&X.data!==re.data)return!0;B++}return s.attributesNum!==B||s.index!==E}function x(M,C,R,E){let I={},U=C.attributes,B=0,K=R.getAttributes();for(let V in K)if(K[V].location>=0){let X=U[V];X===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(X=M.instanceColor));let re={};re.attribute=X,X&&X.data&&(re.data=X.data),I[V]=re,B++}s.attributes=I,s.attributesNum=B,s.index=E}function y(){let M=s.newAttributes;for(let C=0,R=M.length;C<R;C++)M[C]=0}function g(M){h(M,0)}function h(M,C){let R=s.newAttributes,E=s.enabledAttributes,I=s.attributeDivisors;R[M]=1,E[M]===0&&(i.enableVertexAttribArray(M),E[M]=1),I[M]!==C&&(i.vertexAttribDivisor(M,C),I[M]=C)}function b(){let M=s.newAttributes,C=s.enabledAttributes;for(let R=0,E=C.length;R<E;R++)C[R]!==M[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function w(M,C,R,E,I,U,B){B===!0?i.vertexAttribIPointer(M,C,R,I,U):i.vertexAttribPointer(M,C,R,E,I,U)}function m(M,C,R,E){y();let I=E.attributes,U=R.getAttributes(),B=C.defaultAttributeValues;for(let K in U){let V=U[K];if(V.location>=0){let fe=I[K];if(fe===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),fe!==void 0){let X=fe.normalized,re=fe.itemSize,oe=e.get(fe);if(oe===void 0)continue;let te=oe.buffer,be=oe.type,ne=oe.bytesPerElement,H=be===i.INT||be===i.UNSIGNED_INT||fe.gpuType===jc;if(fe.isInterleavedBufferAttribute){let z=fe.data,se=z.stride,pe=fe.offset;if(z.isInstancedInterleavedBuffer){for(let xe=0;xe<V.locationSize;xe++)h(V.location+xe,z.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let xe=0;xe<V.locationSize;xe++)g(V.location+xe);i.bindBuffer(i.ARRAY_BUFFER,te);for(let xe=0;xe<V.locationSize;xe++)w(V.location+xe,re/V.locationSize,be,X,se*ne,(pe+re/V.locationSize*xe)*ne,H)}else{if(fe.isInstancedBufferAttribute){for(let z=0;z<V.locationSize;z++)h(V.location+z,fe.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let z=0;z<V.locationSize;z++)g(V.location+z);i.bindBuffer(i.ARRAY_BUFFER,te);for(let z=0;z<V.locationSize;z++)w(V.location+z,re/V.locationSize,be,X,re*ne,re/V.locationSize*z*ne,H)}}else if(B!==void 0){let X=B[K];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(V.location,X);break;case 3:i.vertexAttrib3fv(V.location,X);break;case 4:i.vertexAttrib4fv(V.location,X);break;default:i.vertexAttrib1fv(V.location,X)}}}}b()}function v(){T();for(let M in n){let C=n[M];for(let R in C){let E=C[R];for(let I in E)u(E[I].object),delete E[I];delete C[R]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let R in C){let E=C[R];for(let I in E)u(E[I].object),delete E[I];delete C[R]}delete n[M.id]}function A(M){for(let C in n){let R=n[C];if(R[M.id]===void 0)continue;let E=R[M.id];for(let I in E)u(E[I].object),delete E[I];delete R[M.id]}}function T(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function Kx(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let x=0;x<f;x++)d+=u[x];t.update(d,n,1)}function l(c,u,f,p){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],u[x],p[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y]*p[y];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $x(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==$n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===No&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Zi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ji&&!T)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=x>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:m,vertexTextures:v,maxSamples:_}}function jx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ir,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||r;return r=p,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,d){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,h=i.get(f);if(!r||x===null||x.length===0||s&&!g)s?u(null):c();else{let b=s?0:n,w=b*4,m=h.clippingState||null;l.value=m,m=u(x,p,w,d);for(let v=0;v!==w;++v)m[v]=t[v];h.clippingState=m,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,d,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let h=d+y*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<h)&&(g=new Float32Array(h));for(let w=0,m=d;w!==y;++w,m+=4)o.copy(f[w]).applyMatrix4(b,a),o.normal.toArray(g,m),g[m+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Qx(i){let e=new WeakMap;function t(o,a){return a===Uo?o.mapping=Is:a===Kc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Uo||a===Kc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new vc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Vo=4,u0=[.125,.215,.35,.446,.526,.582],Ns=20,Ch=new Rs,f0=new $e,Rh=null,Ih=0,Ph=0,Dh=!1,Fs=(1+Math.sqrt(5))/2,ko=1/Fs,h0=[new k(-Fs,ko,0),new k(Fs,ko,0),new k(-ko,0,Fs),new k(ko,0,Fs),new k(0,Fs,-ko),new k(0,Fs,ko),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],ev=new k,Nu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=ev}=s;Rh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rh,Ih,Ph),this._renderer.xr.enabled=Dh,e.scissorTest=!1,Uu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:No,format:$n,colorSpace:Ss,depthBuffer:!1},r=d0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=d0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tv(s)),this._blurMaterial=nv(s,e,t)}return r}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,Ch)}_sceneToCubeUV(e,t,n,r,s){let l=new Dn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(f0),f.toneMapping=Ir,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let y=new Ct({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),g=new ot(new un,y),h=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,h=!0):(y.color.copy(f0),h=!0);for(let w=0;w<6;w++){let m=w%3;m===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):m===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let v=this._cubeSize;Uu(r,m*v,w>2?v:0,v,v),f.setRenderTarget(r),h&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=p,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Is||e.mapping===Ps;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=p0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Uu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ch)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=h0[(r-s-1)%h0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ot(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),y=s/x,g=isFinite(s)?1+Math.floor(u*y):Ns;g>Ns&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ns}`);let h=[],b=0;for(let A=0;A<Ns;++A){let T=A/y,S=Math.exp(-T*T/2);h.push(S),A===0?b+=S:A<g&&(b+=2*S)}for(let A=0;A<h.length;A++)h[A]=h[A]/b;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=x,p.mipInt.value=w-n;let m=this._sizeLods[r],v=3*m*(r>w-Vo?r-w+Vo:0),_=4*(this._cubeSize-m);Uu(t,v,_,3*m,2*m),l.setRenderTarget(t),l.render(f,Ch)}};function tv(i){let e=[],t=[],n=[],r=i,s=i-Vo+1+u0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Vo?l=u0[o-i+Vo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,x=6,y=3,g=2,h=1,b=new Float32Array(y*x*d),w=new Float32Array(g*x*d),m=new Float32Array(h*x*d);for(let _=0;_<d;_++){let A=_%3*2/3-1,T=_>2?0:-1,S=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];b.set(S,y*x*_),w.set(p,g*x*_);let M=[_,_,_,_,_,_];m.set(M,h*x*_)}let v=new ht;v.setAttribute("position",new dt(b,y)),v.setAttribute("uv",new dt(w,g)),v.setAttribute("faceIndex",new dt(m,h)),e.push(v),r>Vo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function d0(i,e,t){let n=new Ci(i,e,t);return n.texture.mapping=nl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function nv(i,e,t){let n=new Float32Array(Ns),r=new k(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function p0(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function m0(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rr,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function iv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Uo||l===Kc,u=l===Is||l===Ps;if(c||u){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Nu(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Nu(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function rv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Mo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function sv(i,e,t,n){let r={},s=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(f){let p=f.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function c(f){let p=[],d=f.index,x=f.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let w=0,m=b.length;w<m;w+=3){let v=b[w+0],_=b[w+1],A=b[w+2];p.push(v,_,_,A,A,v)}}else if(x!==void 0){let b=x.array;y=x.version;for(let w=0,m=b.length/3-1;w<m;w+=3){let v=w+0,_=w+1,A=w+2;p.push(v,_,_,A,A,v)}}else return;let g=new(Mh(p)?Va:ka)(p,1);g.version=y;let h=s.get(f);h&&e.remove(h),s.set(f,g)}function u(f){let p=s.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function ov(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,s,p*o),t.update(d,n,1)}function c(p,d,x){x!==0&&(i.drawElementsInstanced(n,d,s,p*o,x),t.update(d,n,x))}function u(p,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,x);let g=0;for(let h=0;h<x;h++)g+=d[h];t.update(g,n,1)}function f(p,d,x,y){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<p.length;h++)c(p[h]/o,d[h],y[h]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,p,0,y,0,x);let h=0;for(let b=0;b<x;b++)h+=d[b]*y[b];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function av(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function lv(i,e,t){let n=new WeakMap,r=new Nt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;d===!0&&(w=1),x===!0&&(w=2),y===!0&&(w=3);let m=a.attributes.position.count*w,v=1;m>e.maxTextureSize&&(v=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let _=new Float32Array(m*v*4*f),A=new Oa(_,m,v,f);A.type=Ji,A.needsUpdate=!0;let T=w*4;for(let M=0;M<f;M++){let C=g[M],R=h[M],E=b[M],I=m*v*4*M;for(let U=0;U<C.count;U++){let B=U*T;d===!0&&(r.fromBufferAttribute(C,U),_[I+B+0]=r.x,_[I+B+1]=r.y,_[I+B+2]=r.z,_[I+B+3]=0),x===!0&&(r.fromBufferAttribute(R,U),_[I+B+4]=r.x,_[I+B+5]=r.y,_[I+B+6]=r.z,_[I+B+7]=0),y===!0&&(r.fromBufferAttribute(E,U),_[I+B+8]=r.x,_[I+B+9]=r.y,_[I+B+10]=r.z,_[I+B+11]=E.itemSize===4?r.w:1)}}p={count:f,texture:A,size:new He(m,v)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function cv(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var U0=new Wn,g0=new ws(1,1),F0=new Oa,N0=new gc,B0=new Ha,x0=[],v0=[],y0=new Float32Array(16),_0=new Float32Array(9),b0=new Float32Array(4);function Ho(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=x0[r];if(s===void 0&&(s=new Float32Array(r),x0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bu(i,e){let t=v0[e];t===void 0&&(t=new Int32Array(e),v0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,n))return;b0.set(n),i.uniformMatrix2fv(this.addr,!1,b0),bn(t,n)}}function mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,n))return;_0.set(n),i.uniformMatrix3fv(this.addr,!1,_0),bn(t,n)}}function gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,n))return;y0.set(n),i.uniformMatrix4fv(this.addr,!1,y0),bn(t,n)}}function xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function Tv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(g0.compareFunction=_h,s=g0):s=U0,t.setTexture2D(e||s,r)}function Av(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||N0,r)}function Ev(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||B0,r)}function Cv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||F0,r)}function Rv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return hv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return vv;case 35668:case 35672:return yv;case 35669:case 35673:return _v;case 5125:return bv;case 36294:return Mv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Cv}}function Iv(i,e){i.uniform1fv(this.addr,e)}function Pv(i,e){let t=Ho(e,this.size,2);i.uniform2fv(this.addr,t)}function Dv(i,e){let t=Ho(e,this.size,3);i.uniform3fv(this.addr,t)}function Lv(i,e){let t=Ho(e,this.size,4);i.uniform4fv(this.addr,t)}function Uv(i,e){let t=Ho(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fv(i,e){let t=Ho(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nv(i,e){let t=Ho(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bv(i,e){i.uniform1iv(this.addr,e)}function Ov(i,e){i.uniform2iv(this.addr,e)}function zv(i,e){i.uniform3iv(this.addr,e)}function kv(i,e){i.uniform4iv(this.addr,e)}function Vv(i,e){i.uniform1uiv(this.addr,e)}function Gv(i,e){i.uniform2uiv(this.addr,e)}function Hv(i,e){i.uniform3uiv(this.addr,e)}function Wv(i,e){i.uniform4uiv(this.addr,e)}function Xv(i,e,t){let n=this.cache,r=e.length,s=Bu(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||U0,s[o])}function qv(i,e,t){let n=this.cache,r=e.length,s=Bu(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||N0,s[o])}function Yv(i,e,t){let n=this.cache,r=e.length,s=Bu(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||B0,s[o])}function Zv(i,e,t){let n=this.cache,r=e.length,s=Bu(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||F0,s[o])}function Jv(i){switch(i){case 5126:return Iv;case 35664:return Pv;case 35665:return Dv;case 35666:return Lv;case 35674:return Uv;case 35675:return Fv;case 35676:return Nv;case 5124:case 35670:return Bv;case 35667:case 35671:return Ov;case 35668:case 35672:return zv;case 35669:case 35673:return kv;case 5125:return Vv;case 36294:return Gv;case 36295:return Hv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rv(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jv(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function M0(i,e){i.seq.push(e),i.map[e.id]=e}function Kv(i,e,t){let n=i.name,r=n.length;for(Lh.lastIndex=0;;){let s=Lh.exec(n),o=Lh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){M0(t,c===void 0?new Uh(a,i,e):new Fh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Nh(a),M0(t,f)),t=f}}}var Go=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Kv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function S0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $v=37297,jv=0;function Qv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var w0=new pt;function ey(i){Tt._getMatrix(w0,Tt.workingColorSpace,i);let e=`mat3( ${w0.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(i)){case Na:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function T0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Qv(i.getShaderSource(e),a)}else return s}function ty(i,e){let t=ey(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ny(i,e){let t;switch(e){case kp:t="Linear";break;case Vp:t="Reinhard";break;case Gp:t="Cineon";break;case Hp:t="ACESFilmic";break;case Xp:t="AgX";break;case qp:t="Neutral";break;case Wp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fu=new k;function iy(){Tt.getLuminanceCoefficients(Fu);let i=Fu.x.toFixed(4),e=Fu.y.toFixed(4),t=Fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ry(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function sy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ll(i){return i!==""}function A0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function E0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(ay,cy)}var ly=new Map;function cy(i,e){let t=mt[e];if(t===void 0){let n=ly.get(e);if(n!==void 0)t=mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bh(t)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(i){return i.replace(uy,fy)}function fy(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function R0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function hy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===yp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cr&&(e="SHADOWMAP_TYPE_VSM"),e}function dy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ps:e="ENVMAP_TYPE_CUBE";break;case nl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function py(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ps&&(e="ENVMAP_MODE_REFRACTION"),e}function my(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jc:e="ENVMAP_BLENDING_MULTIPLY";break;case Op:e="ENVMAP_BLENDING_MIX";break;case zp:e="ENVMAP_BLENDING_ADD";break}return e}function gy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xy(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=hy(t),c=dy(t),u=py(t),f=my(t),p=gy(t),d=ry(t),x=sy(s),y=r.createProgram(),g,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ll).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ll).join(`
`),h.length>0&&(h+=`
`)):(g=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),h=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ir?"#define TONE_MAPPING":"",t.toneMapping!==Ir?mt.tonemapping_pars_fragment:"",t.toneMapping!==Ir?ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,ty("linearToOutputTexel",t.outputColorSpace),iy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ll).join(`
`)),o=Bh(o),o=A0(o,t),o=E0(o,t),a=Bh(a),a=A0(a,t),a=E0(a,t),o=C0(o),a=C0(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=b+g+o,m=b+h+a,v=S0(r,r.VERTEX_SHADER,w),_=S0(r,r.FRAGMENT_SHADER,m);r.attachShader(y,v),r.attachShader(y,_),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(C){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(y)||"",E=r.getShaderInfoLog(v)||"",I=r.getShaderInfoLog(_)||"",U=R.trim(),B=E.trim(),K=I.trim(),V=!0,fe=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,v,_);else{let X=T0(r,v,"vertex"),re=T0(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+X+`
`+re)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||K==="")&&(fe=!1);fe&&(C.diagnostics={runnable:V,programLog:U,vertexShader:{log:B,prefix:g},fragmentShader:{log:K,prefix:h}})}r.deleteShader(v),r.deleteShader(_),T=new Go(r,y),S=oy(r,y)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(y,$v)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=_,this}var vy=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zh(e),t.set(e,n)),n}},zh=class{constructor(e){this.id=vy++,this.code=e,this.usedTimes=0}};function yy(i,e,t,n,r,s,o){let a=new za,l=new Oh,c=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,C,R,E){let I=R.fog,U=E.geometry,B=S.isMeshStandardMaterial?R.environment:null,K=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),V=K&&K.mapping===nl?K.image.height:null,fe=x[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let X=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,re=X!==void 0?X.length:0,oe=0;U.morphAttributes.position!==void 0&&(oe=1),U.morphAttributes.normal!==void 0&&(oe=2),U.morphAttributes.color!==void 0&&(oe=3);let te,be,ne,H;if(fe){let ue=fr[fe];te=ue.vertexShader,be=ue.fragmentShader}else te=S.vertexShader,be=S.fragmentShader,l.update(S),ne=l.getVertexShaderID(S),H=l.getFragmentShaderID(S);let z=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),pe=E.isInstancedMesh===!0,xe=E.isBatchedMesh===!0,Ne=!!S.map,le=!!S.matcap,P=!!K,he=!!S.aoMap,me=!!S.lightMap,Re=!!S.bumpMap,Se=!!S.normalMap,Ie=!!S.displacementMap,Me=!!S.emissiveMap,Ce=!!S.metalnessMap,Qe=!!S.roughnessMap,tt=S.anisotropy>0,O=S.clearcoat>0,L=S.dispersion>0,Q=S.iridescence>0,G=S.sheen>0,ee=S.transmission>0,J=tt&&!!S.anisotropyMap,we=O&&!!S.clearcoatMap,_e=O&&!!S.clearcoatNormalMap,Te=O&&!!S.clearcoatRoughnessMap,Z=Q&&!!S.iridescenceMap,j=Q&&!!S.iridescenceThicknessMap,ge=G&&!!S.sheenColorMap,ke=G&&!!S.sheenRoughnessMap,ze=!!S.specularMap,De=!!S.specularColorMap,Xe=!!S.specularIntensityMap,$=ee&&!!S.transmissionMap,Le=ee&&!!S.thicknessMap,D=!!S.gradientMap,Y=!!S.alphaMap,F=S.alphaTest>0,W=!!S.alphaHash,q=!!S.extensions,ie=Ir;S.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ie=i.toneMapping);let de={shaderID:fe,shaderType:S.type,shaderName:S.name,vertexShader:te,fragmentShader:be,defines:S.defines,customVertexShaderID:ne,customFragmentShaderID:H,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:xe,batchingColor:xe&&E._colorsTexture!==null,instancing:pe,instancingColor:pe&&E.instanceColor!==null,instancingMorph:pe&&E.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ss,alphaToCoverage:!!S.alphaToCoverage,map:Ne,matcap:le,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:V,aoMap:he,lightMap:me,bumpMap:Re,normalMap:Se,displacementMap:p&&Ie,emissiveMap:Me,normalMapObjectSpace:Se&&S.normalMapType===Kp,normalMapTangentSpace:Se&&S.normalMapType===Du,metalnessMap:Ce,roughnessMap:Qe,anisotropy:tt,anisotropyMap:J,clearcoat:O,clearcoatMap:we,clearcoatNormalMap:_e,clearcoatRoughnessMap:Te,dispersion:L,iridescence:Q,iridescenceMap:Z,iridescenceThicknessMap:j,sheen:G,sheenColorMap:ge,sheenRoughnessMap:ke,specularMap:ze,specularColorMap:De,specularIntensityMap:Xe,transmission:ee,transmissionMap:$,thicknessMap:Le,gradientMap:D,opaque:S.transparent===!1&&S.blending===bs&&S.alphaToCoverage===!1,alphaMap:Y,alphaTest:F,alphaHash:W,combine:S.combine,mapUv:Ne&&y(S.map.channel),aoMapUv:he&&y(S.aoMap.channel),lightMapUv:me&&y(S.lightMap.channel),bumpMapUv:Re&&y(S.bumpMap.channel),normalMapUv:Se&&y(S.normalMap.channel),displacementMapUv:Ie&&y(S.displacementMap.channel),emissiveMapUv:Me&&y(S.emissiveMap.channel),metalnessMapUv:Ce&&y(S.metalnessMap.channel),roughnessMapUv:Qe&&y(S.roughnessMap.channel),anisotropyMapUv:J&&y(S.anisotropyMap.channel),clearcoatMapUv:we&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:_e&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:j&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:ke&&y(S.sheenRoughnessMap.channel),specularMapUv:ze&&y(S.specularMap.channel),specularColorMapUv:De&&y(S.specularColorMap.channel),specularIntensityMapUv:Xe&&y(S.specularIntensityMap.channel),transmissionMapUv:$&&y(S.transmissionMap.channel),thicknessMapUv:Le&&y(S.thicknessMap.channel),alphaMapUv:Y&&y(S.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Se||tt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!U.attributes.uv&&(Ne||Y),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:E.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:oe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ne&&S.map.isVideoTexture===!0&&Tt.getTransfer(S.map.colorSpace)===Bt,decodeVideoTextureEmissive:Me&&S.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(S.emissiveMap.colorSpace)===Bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pt,flipSided:S.side===Fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:q&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(q&&S.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function h(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(M,S),w(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function m(S){let M=x[S.type],C;if(M){let R=fr[M];C=a0.clone(R.uniforms)}else C=S.uniforms;return C}function v(S,M){let C;for(let R=0,E=u.length;R<E;R++){let I=u[R];if(I.cacheKey===M){C=I,++C.usedTimes;break}}return C===void 0&&(C=new xy(i,M,S,s),u.push(C)),C}function _(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:m,acquireProgram:v,releaseProgram:_,releaseShaderCache:A,programs:u,dispose:T}}function _y(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function by(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function I0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function P0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,p,d,x,y,g){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:p,material:d,groupOrder:x,renderOrder:f.renderOrder,z:y,group:g},i[e]=h):(h.id=f.id,h.object=f,h.geometry=p,h.material=d,h.groupOrder=x,h.renderOrder=f.renderOrder,h.z=y,h.group=g),e++,h}function a(f,p,d,x,y,g){let h=o(f,p,d,x,y,g);d.transmission>0?n.push(h):d.transparent===!0?r.push(h):t.push(h)}function l(f,p,d,x,y,g){let h=o(f,p,d,x,y,g);d.transmission>0?n.unshift(h):d.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,p){t.length>1&&t.sort(f||by),n.length>1&&n.sort(p||I0),r.length>1&&r.sort(p||I0)}function u(){for(let f=e,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function My(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new P0,i.set(n,[o])):r>=s.length?(o=new P0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new $e};break;case"SpotLight":t={position:new k,direction:new k,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ty=0;function Ay(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ey(i){let e=new Sy,t=wy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let r=new k,s=new bt,o=new bt;function a(c){let u=0,f=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,x=0,y=0,g=0,h=0,b=0,w=0,m=0,v=0,_=0,A=0;c.sort(Ay);for(let S=0,M=c.length;S<M;S++){let C=c[S],R=C.color,E=C.intensity,I=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=R.r*E,f+=R.g*E,p+=R.b*E;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],E);A++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=C.shadow.matrix,b++}n.directional[d]=B,d++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(R).multiplyScalar(E),B.distance=I,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[y]=B;let K=C.shadow;if(C.map&&(n.spotLightMap[v]=C.map,v++,K.updateMatrices(C),C.castShadow&&_++),n.spotLightMatrix[y]=K.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=U,m++}y++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(R).multiplyScalar(E),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=B,g++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let K=C.shadow,V=t.get(C);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=C.shadow.matrix,w++}n.point[x]=B,x++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(E),B.groundColor.copy(C.groundColor).multiplyScalar(E),n.hemi[h]=B,h++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let T=n.hash;(T.directionalLength!==d||T.pointLength!==x||T.spotLength!==y||T.rectAreaLength!==g||T.hemiLength!==h||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==m||T.numSpotMaps!==v||T.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=m+v-_,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,T.directionalLength=d,T.pointLength=x,T.spotLength=y,T.rectAreaLength=g,T.hemiLength=h,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=m,T.numSpotMaps=v,T.numLightProbes=A,n.version=Ty++)}function l(c,u){let f=0,p=0,d=0,x=0,y=0,g=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let w=c[h];if(w.isDirectionalLight){let m=n.directional[f];m.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),f++}else if(w.isSpotLight){let m=n.spot[d];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),d++}else if(w.isRectAreaLight){let m=n.rectArea[x];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),o.identity(),s.copy(w.matrixWorld),s.premultiply(g),o.extractRotation(s),m.halfWidth.set(w.width*.5,0,0),m.halfHeight.set(0,w.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let m=n.point[p];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){let m=n.hemi[y];m.direction.setFromMatrixPosition(w.matrixWorld),m.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function D0(i){let e=new Ey(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Cy(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new D0(i),e.set(r,[a])):s>=o.length?(a=new D0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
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
}`;function Py(i,e,t){let n=new Ro,r=new He,s=new He,o=new Nt,a=new Rc({depthPacking:Jp}),l=new Ic,c={},u=t.maxTextureSize,f={[qi]:Fn,[Fn]:qi,[Pt]:Pt},p=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Ry,fragmentShader:Iy}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let x=new ht;x.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ot(x,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tl;let h=this.type;this.render=function(_,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Rr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let E=h!==cr&&this.type===cr,I=h===cr&&this.type!==cr;for(let U=0,B=_.length;U<B;U++){let K=_[U],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let fe=V.getFrameExtents();if(r.multiply(fe),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/fe.x),r.x=s.x*fe.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/fe.y),r.y=s.y*fe.y,V.mapSize.y=s.y)),V.map===null||E===!0||I===!0){let re=this.type!==cr?{minFilter:ai,magFilter:ai}:{};V.map!==null&&V.map.dispose(),V.map=new Ci(r.x,r.y,re),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let X=V.getViewportCount();for(let re=0;re<X;re++){let oe=V.getViewport(re);o.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),R.viewport(o),V.updateMatrices(K,re),n=V.getFrustum(),m(A,T,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===cr&&b(V,T),V.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,C)};function b(_,A){let T=e.update(y);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Ci(r.x,r.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(A,null,T,p,y,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(A,null,T,d,y,null)}function w(_,A,T,S){let M=null,C=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let R=M.uuid,E=A.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let U=I[E];U===void 0&&(U=M.clone(),I[E]=U,A.addEventListener("dispose",v)),M=U}if(M.visible=A.visible,M.wireframe=A.wireframe,S===cr?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=i.properties.get(M);R.light=T}return M}function m(_,A,T,S,M){if(_.visible===!1)return;if(_.layers.test(A.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===cr)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);let E=e.update(_),I=_.material;if(Array.isArray(I)){let U=E.groups;for(let B=0,K=U.length;B<K;B++){let V=U[B],fe=I[V.materialIndex];if(fe&&fe.visible){let X=w(_,fe,S,M);_.onBeforeShadow(i,_,A,T,E,X,V),i.renderBufferDirect(T,null,E,X,_,V),_.onAfterShadow(i,_,A,T,E,X,V)}}}else if(I.visible){let U=w(_,I,S,M);_.onBeforeShadow(i,_,A,T,E,U,null),i.renderBufferDirect(T,null,E,U,_,null),_.onAfterShadow(i,_,A,T,E,U,null)}}let R=_.children;for(let E=0,I=R.length;E<I;E++)m(R[E],A,T,S,M)}function v(_){_.target.removeEventListener("dispose",v);for(let T in c){let S=c[T],M=_.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Dy={[Gc]:Hc,[Wc]:Yc,[Xc]:Zc,[Ms]:qc,[Hc]:Gc,[Yc]:Wc,[Zc]:Xc,[qc]:Ms};function Ly(i,e){function t(){let $=!1,Le=new Nt,D=null,Y=new Nt(0,0,0,0);return{setMask:function(F){D!==F&&!$&&(i.colorMask(F,F,F,F),D=F)},setLocked:function(F){$=F},setClear:function(F,W,q,ie,de){de===!0&&(F*=ie,W*=ie,q*=ie),Le.set(F,W,q,ie),Y.equals(Le)===!1&&(i.clearColor(F,W,q,ie),Y.copy(Le))},reset:function(){$=!1,D=null,Y.set(-1,0,0,0)}}}function n(){let $=!1,Le=!1,D=null,Y=null,F=null;return{setReversed:function(W){if(Le!==W){let q=e.get("EXT_clip_control");W?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),Le=W;let ie=F;F=null,this.setClear(ie)}},getReversed:function(){return Le},setTest:function(W){W?z(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(W){D!==W&&!$&&(i.depthMask(W),D=W)},setFunc:function(W){if(Le&&(W=Dy[W]),Y!==W){switch(W){case Gc:i.depthFunc(i.NEVER);break;case Hc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Xc:i.depthFunc(i.EQUAL);break;case qc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case Zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=W}},setLocked:function(W){$=W},setClear:function(W){F!==W&&(Le&&(W=1-W),i.clearDepth(W),F=W)},reset:function(){$=!1,D=null,Y=null,F=null,Le=!1}}}function r(){let $=!1,Le=null,D=null,Y=null,F=null,W=null,q=null,ie=null,de=null;return{setTest:function(ue){$||(ue?z(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(ue){Le!==ue&&!$&&(i.stencilMask(ue),Le=ue)},setFunc:function(ue,Ge,Ee){(D!==ue||Y!==Ge||F!==Ee)&&(i.stencilFunc(ue,Ge,Ee),D=ue,Y=Ge,F=Ee)},setOp:function(ue,Ge,Ee){(W!==ue||q!==Ge||ie!==Ee)&&(i.stencilOp(ue,Ge,Ee),W=ue,q=Ge,ie=Ee)},setLocked:function(ue){$=ue},setClear:function(ue){de!==ue&&(i.clearStencil(ue),de=ue)},reset:function(){$=!1,Le=null,D=null,Y=null,F=null,W=null,q=null,ie=null,de=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,d=[],x=null,y=!1,g=null,h=null,b=null,w=null,m=null,v=null,_=null,A=new $e(0,0,0),T=0,S=!1,M=null,C=null,R=null,E=null,I=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=K>=2);let fe=null,X={},re=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),te=new Nt().fromArray(re),be=new Nt().fromArray(oe);function ne($,Le,D,Y){let F=new Uint8Array(4),W=i.createTexture();i.bindTexture($,W),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let q=0;q<D;q++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Le,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(Le+q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return W}let H={};H[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(Ms),Re(!1),Se(lh),z(i.CULL_FACE),he(Rr);function z($){u[$]!==!0&&(i.enable($),u[$]=!0)}function se($){u[$]!==!1&&(i.disable($),u[$]=!1)}function pe($,Le){return f[$]!==Le?(i.bindFramebuffer($,Le),f[$]=Le,$===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Le),$===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Le),!0):!1}function xe($,Le){let D=d,Y=!1;if($){D=p.get(Le),D===void 0&&(D=[],p.set(Le,D));let F=$.textures;if(D.length!==F.length||D[0]!==i.COLOR_ATTACHMENT0){for(let W=0,q=F.length;W<q;W++)D[W]=i.COLOR_ATTACHMENT0+W;D.length=F.length,Y=!0}}else D[0]!==i.BACK&&(D[0]=i.BACK,Y=!0);Y&&i.drawBuffers(D)}function Ne($){return x!==$?(i.useProgram($),x=$,!0):!1}let le={[jr]:i.FUNC_ADD,[bp]:i.FUNC_SUBTRACT,[Mp]:i.FUNC_REVERSE_SUBTRACT};le[Sp]=i.MIN,le[wp]=i.MAX;let P={[Tp]:i.ZERO,[Ap]:i.ONE,[Ep]:i.SRC_COLOR,[cc]:i.SRC_ALPHA,[Lp]:i.SRC_ALPHA_SATURATE,[Pp]:i.DST_COLOR,[Rp]:i.DST_ALPHA,[Cp]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[Dp]:i.ONE_MINUS_DST_COLOR,[Ip]:i.ONE_MINUS_DST_ALPHA,[Up]:i.CONSTANT_COLOR,[Fp]:i.ONE_MINUS_CONSTANT_COLOR,[Np]:i.CONSTANT_ALPHA,[Bp]:i.ONE_MINUS_CONSTANT_ALPHA};function he($,Le,D,Y,F,W,q,ie,de,ue){if($===Rr){y===!0&&(se(i.BLEND),y=!1);return}if(y===!1&&(z(i.BLEND),y=!0),$!==_p){if($!==g||ue!==S){if((h!==jr||m!==jr)&&(i.blendEquation(i.FUNC_ADD),h=jr,m=jr),ue)switch($){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}b=null,w=null,v=null,_=null,A.set(0,0,0),T=0,g=$,S=ue}return}F=F||Le,W=W||D,q=q||Y,(Le!==h||F!==m)&&(i.blendEquationSeparate(le[Le],le[F]),h=Le,m=F),(D!==b||Y!==w||W!==v||q!==_)&&(i.blendFuncSeparate(P[D],P[Y],P[W],P[q]),b=D,w=Y,v=W,_=q),(ie.equals(A)===!1||de!==T)&&(i.blendColor(ie.r,ie.g,ie.b,de),A.copy(ie),T=de),g=$,S=!1}function me($,Le){$.side===Pt?se(i.CULL_FACE):z(i.CULL_FACE);let D=$.side===Fn;Le&&(D=!D),Re(D),$.blending===bs&&$.transparent===!1?he(Rr):he($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);let Y=$.stencilWrite;a.setTest(Y),Y&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Me($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re($){M!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),M=$)}function Se($){$!==xp?(z(i.CULL_FACE),$!==C&&($===lh?i.cullFace(i.BACK):$===vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),C=$}function Ie($){$!==R&&(B&&i.lineWidth($),R=$)}function Me($,Le,D){$?(z(i.POLYGON_OFFSET_FILL),(E!==Le||I!==D)&&(i.polygonOffset(Le,D),E=Le,I=D)):se(i.POLYGON_OFFSET_FILL)}function Ce($){$?z(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function Qe($){$===void 0&&($=i.TEXTURE0+U-1),fe!==$&&(i.activeTexture($),fe=$)}function tt($,Le,D){D===void 0&&(fe===null?D=i.TEXTURE0+U-1:D=fe);let Y=X[D];Y===void 0&&(Y={type:void 0,texture:void 0},X[D]=Y),(Y.type!==$||Y.texture!==Le)&&(fe!==D&&(i.activeTexture(D),fe=D),i.bindTexture($,Le||H[$]),Y.type=$,Y.texture=Le)}function O(){let $=X[fe];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function G(){try{i.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ee(){try{i.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _e(){try{i.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Te(){try{i.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Z(){try{i.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function j(){try{i.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ge($){te.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),te.copy($))}function ke($){be.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),be.copy($))}function ze($,Le){let D=c.get(Le);D===void 0&&(D=new WeakMap,c.set(Le,D));let Y=D.get($);Y===void 0&&(Y=i.getUniformBlockIndex(Le,$.name),D.set($,Y))}function De($,Le){let Y=c.get(Le).get($);l.get(Le)!==Y&&(i.uniformBlockBinding(Le,Y,$.__bindingPointIndex),l.set(Le,Y))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},fe=null,X={},f={},p=new WeakMap,d=[],x=null,y=!1,g=null,h=null,b=null,w=null,m=null,v=null,_=null,A=new $e(0,0,0),T=0,S=!1,M=null,C=null,R=null,E=null,I=null,te.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:z,disable:se,bindFramebuffer:pe,drawBuffers:xe,useProgram:Ne,setBlending:he,setMaterial:me,setFlipSided:Re,setCullFace:Se,setLineWidth:Ie,setPolygonOffset:Me,setScissorTest:Ce,activeTexture:Qe,bindTexture:tt,unbindTexture:O,compressedTexImage2D:L,compressedTexImage3D:Q,texImage2D:Z,texImage3D:j,updateUBOMapping:ze,uniformBlockBinding:De,texStorage2D:_e,texStorage3D:Te,texSubImage2D:G,texSubImage3D:ee,compressedTexSubImage2D:J,compressedTexSubImage3D:we,scissor:ge,viewport:ke,reset:Xe}}function Uy(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,u=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,L){return d?new OffscreenCanvas(O,L):bo("canvas")}function y(O,L,Q){let G=1,ee=tt(O);if((ee.width>Q||ee.height>Q)&&(G=Q/Math.max(ee.width,ee.height)),G<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let J=Math.floor(G*ee.width),we=Math.floor(G*ee.height);f===void 0&&(f=x(J,we));let _e=L?x(J,we):f;return _e.width=J,_e.height=we,_e.getContext("2d").drawImage(O,0,0,J,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+we+")."),_e}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),O;return O}function g(O){return O.generateMipmaps}function h(O){i.generateMipmap(O)}function b(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(O,L,Q,G,ee=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let J=L;if(L===i.RED&&(Q===i.FLOAT&&(J=i.R32F),Q===i.HALF_FLOAT&&(J=i.R16F),Q===i.UNSIGNED_BYTE&&(J=i.R8)),L===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.R8UI),Q===i.UNSIGNED_SHORT&&(J=i.R16UI),Q===i.UNSIGNED_INT&&(J=i.R32UI),Q===i.BYTE&&(J=i.R8I),Q===i.SHORT&&(J=i.R16I),Q===i.INT&&(J=i.R32I)),L===i.RG&&(Q===i.FLOAT&&(J=i.RG32F),Q===i.HALF_FLOAT&&(J=i.RG16F),Q===i.UNSIGNED_BYTE&&(J=i.RG8)),L===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.RG8UI),Q===i.UNSIGNED_SHORT&&(J=i.RG16UI),Q===i.UNSIGNED_INT&&(J=i.RG32UI),Q===i.BYTE&&(J=i.RG8I),Q===i.SHORT&&(J=i.RG16I),Q===i.INT&&(J=i.RG32I)),L===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(J=i.RGB16UI),Q===i.UNSIGNED_INT&&(J=i.RGB32UI),Q===i.BYTE&&(J=i.RGB8I),Q===i.SHORT&&(J=i.RGB16I),Q===i.INT&&(J=i.RGB32I)),L===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),Q===i.UNSIGNED_INT&&(J=i.RGBA32UI),Q===i.BYTE&&(J=i.RGBA8I),Q===i.SHORT&&(J=i.RGBA16I),Q===i.INT&&(J=i.RGBA32I)),L===i.RGB&&(Q===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),L===i.RGBA){let we=ee?Na:Tt.getTransfer(G);Q===i.FLOAT&&(J=i.RGBA32F),Q===i.HALF_FLOAT&&(J=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(J=we===Bt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function m(O,L){let Q;return O?L===null||L===ur||L===Bo?Q=i.DEPTH24_STENCIL8:L===Ji?Q=i.DEPTH32F_STENCIL8:L===Fo&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ur||L===Bo?Q=i.DEPTH_COMPONENT24:L===Ji?Q=i.DEPTH_COMPONENT32F:L===Fo&&(Q=i.DEPTH_COMPONENT16),Q}function v(O,L){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==ai&&O.minFilter!==jt?Math.log2(Math.max(L.width,L.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?L.mipmaps.length:1}function _(O){let L=O.target;L.removeEventListener("dispose",_),T(L),L.isVideoTexture&&u.delete(L)}function A(O){let L=O.target;L.removeEventListener("dispose",A),M(L)}function T(O){let L=n.get(O);if(L.__webglInit===void 0)return;let Q=O.source,G=p.get(Q);if(G){let ee=G[L.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(O),Object.keys(G).length===0&&p.delete(Q)}n.remove(O)}function S(O){let L=n.get(O);i.deleteTexture(L.__webglTexture);let Q=O.source,G=p.get(Q);delete G[L.__cacheKey],o.memory.textures--}function M(O){let L=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(L.__webglFramebuffer[G]))for(let ee=0;ee<L.__webglFramebuffer[G].length;ee++)i.deleteFramebuffer(L.__webglFramebuffer[G][ee]);else i.deleteFramebuffer(L.__webglFramebuffer[G]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[G])}else{if(Array.isArray(L.__webglFramebuffer))for(let G=0;G<L.__webglFramebuffer.length;G++)i.deleteFramebuffer(L.__webglFramebuffer[G]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let G=0;G<L.__webglColorRenderbuffer.length;G++)L.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[G]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let Q=O.textures;for(let G=0,ee=Q.length;G<ee;G++){let J=n.get(Q[G]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(Q[G])}n.remove(O)}let C=0;function R(){C=0}function E(){let O=C;return O>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),C+=1,O}function I(O){let L=[];return L.push(O.wrapS),L.push(O.wrapT),L.push(O.wrapR||0),L.push(O.magFilter),L.push(O.minFilter),L.push(O.anisotropy),L.push(O.internalFormat),L.push(O.format),L.push(O.type),L.push(O.generateMipmaps),L.push(O.premultiplyAlpha),L.push(O.flipY),L.push(O.unpackAlignment),L.push(O.colorSpace),L.join()}function U(O,L){let Q=n.get(O);if(O.isVideoTexture&&Ce(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&Q.__version!==O.version){let G=O.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(Q,O,L);return}}else O.isExternalTexture&&(Q.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+L)}function B(O,L){let Q=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Q.__version!==O.version){H(Q,O,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+L)}function K(O,L){let Q=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Q.__version!==O.version){H(Q,O,L);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+L)}function V(O,L){let Q=n.get(O);if(O.version>0&&Q.__version!==O.version){z(Q,O,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+L)}let fe={[Ln]:i.REPEAT,[Kr]:i.CLAMP_TO_EDGE,[sr]:i.MIRRORED_REPEAT},X={[ai]:i.NEAREST,[Yp]:i.NEAREST_MIPMAP_NEAREST,[il]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[$c]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},re={[$p]:i.NEVER,[i0]:i.ALWAYS,[jp]:i.LESS,[_h]:i.LEQUAL,[Qp]:i.EQUAL,[n0]:i.GEQUAL,[e0]:i.GREATER,[t0]:i.NOTEQUAL};function oe(O,L){if(L.type===Ji&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===jt||L.magFilter===$c||L.magFilter===il||L.magFilter===Nn||L.minFilter===jt||L.minFilter===$c||L.minFilter===il||L.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,fe[L.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,fe[L.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,fe[L.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,X[L.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,X[L.minFilter]),L.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,re[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===ai||L.minFilter!==il&&L.minFilter!==Nn||L.type===Ji&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function te(O,L){let Q=!1;O.__webglInit===void 0&&(O.__webglInit=!0,L.addEventListener("dispose",_));let G=L.source,ee=p.get(G);ee===void 0&&(ee={},p.set(G,ee));let J=I(L);if(J!==O.__cacheKey){ee[J]===void 0&&(ee[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ee[J].usedTimes++;let we=ee[O.__cacheKey];we!==void 0&&(ee[O.__cacheKey].usedTimes--,we.usedTimes===0&&S(L)),O.__cacheKey=J,O.__webglTexture=ee[J].texture}return Q}function be(O,L,Q){return Math.floor(Math.floor(O/Q)/L)}function ne(O,L,Q,G){let J=O.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,Q,G,L.data);else{J.sort((j,ge)=>j.start-ge.start);let we=0;for(let j=1;j<J.length;j++){let ge=J[we],ke=J[j],ze=ge.start+ge.count,De=be(ke.start,L.width,4),Xe=be(ge.start,L.width,4);ke.start<=ze+1&&De===Xe&&be(ke.start+ke.count-1,L.width,4)===De?ge.count=Math.max(ge.count,ke.start+ke.count-ge.start):(++we,J[we]=ke)}J.length=we+1;let _e=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Z=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let j=0,ge=J.length;j<ge;j++){let ke=J[j],ze=Math.floor(ke.start/4),De=Math.ceil(ke.count/4),Xe=ze%L.width,$=Math.floor(ze/L.width),Le=De,D=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,$),t.texSubImage2D(i.TEXTURE_2D,0,Xe,$,Le,D,Q,G,L.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z)}}function H(O,L,Q){let G=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(G=i.TEXTURE_3D);let ee=te(O,L),J=L.source;t.bindTexture(G,O.__webglTexture,i.TEXTURE0+Q);let we=n.get(J);if(J.version!==we.__version||ee===!0){t.activeTexture(i.TEXTURE0+Q);let _e=Tt.getPrimaries(Tt.workingColorSpace),Te=L.colorSpace===Ki?null:Tt.getPrimaries(L.colorSpace),Z=L.colorSpace===Ki||_e===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let j=y(L.image,!1,r.maxTextureSize);j=Qe(L,j);let ge=s.convert(L.format,L.colorSpace),ke=s.convert(L.type),ze=w(L.internalFormat,ge,ke,L.colorSpace,L.isVideoTexture);oe(G,L);let De,Xe=L.mipmaps,$=L.isVideoTexture!==!0,Le=we.__version===void 0||ee===!0,D=J.dataReady,Y=v(L,j);if(L.isDepthTexture)ze=m(L.format===Oo,L.type),Le&&($?t.texStorage2D(i.TEXTURE_2D,1,ze,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,ze,j.width,j.height,0,ge,ke,null));else if(L.isDataTexture)if(Xe.length>0){$&&Le&&t.texStorage2D(i.TEXTURE_2D,Y,ze,Xe[0].width,Xe[0].height);for(let F=0,W=Xe.length;F<W;F++)De=Xe[F],$?D&&t.texSubImage2D(i.TEXTURE_2D,F,0,0,De.width,De.height,ge,ke,De.data):t.texImage2D(i.TEXTURE_2D,F,ze,De.width,De.height,0,ge,ke,De.data);L.generateMipmaps=!1}else $?(Le&&t.texStorage2D(i.TEXTURE_2D,Y,ze,j.width,j.height),D&&ne(L,j,ge,ke)):t.texImage2D(i.TEXTURE_2D,0,ze,j.width,j.height,0,ge,ke,j.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){$&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Y,ze,Xe[0].width,Xe[0].height,j.depth);for(let F=0,W=Xe.length;F<W;F++)if(De=Xe[F],L.format!==$n)if(ge!==null)if($){if(D)if(L.layerUpdates.size>0){let q=Eh(De.width,De.height,L.format,L.type);for(let ie of L.layerUpdates){let de=De.data.subarray(ie*q/De.data.BYTES_PER_ELEMENT,(ie+1)*q/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,ie,De.width,De.height,1,ge,de)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,De.width,De.height,j.depth,ge,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,F,ze,De.width,De.height,j.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,De.width,De.height,j.depth,ge,ke,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,F,ze,De.width,De.height,j.depth,0,ge,ke,De.data)}else{$&&Le&&t.texStorage2D(i.TEXTURE_2D,Y,ze,Xe[0].width,Xe[0].height);for(let F=0,W=Xe.length;F<W;F++)De=Xe[F],L.format!==$n?ge!==null?$?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,F,0,0,De.width,De.height,ge,De.data):t.compressedTexImage2D(i.TEXTURE_2D,F,ze,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?D&&t.texSubImage2D(i.TEXTURE_2D,F,0,0,De.width,De.height,ge,ke,De.data):t.texImage2D(i.TEXTURE_2D,F,ze,De.width,De.height,0,ge,ke,De.data)}else if(L.isDataArrayTexture)if($){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Y,ze,j.width,j.height,j.depth),D)if(L.layerUpdates.size>0){let F=Eh(j.width,j.height,L.format,L.type);for(let W of L.layerUpdates){let q=j.data.subarray(W*F/j.data.BYTES_PER_ELEMENT,(W+1)*F/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,j.width,j.height,1,ge,ke,q)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ge,ke,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,j.width,j.height,j.depth,0,ge,ke,j.data);else if(L.isData3DTexture)$?(Le&&t.texStorage3D(i.TEXTURE_3D,Y,ze,j.width,j.height,j.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ge,ke,j.data)):t.texImage3D(i.TEXTURE_3D,0,ze,j.width,j.height,j.depth,0,ge,ke,j.data);else if(L.isFramebufferTexture){if(Le)if($)t.texStorage2D(i.TEXTURE_2D,Y,ze,j.width,j.height);else{let F=j.width,W=j.height;for(let q=0;q<Y;q++)t.texImage2D(i.TEXTURE_2D,q,ze,F,W,0,ge,ke,null),F>>=1,W>>=1}}else if(Xe.length>0){if($&&Le){let F=tt(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Y,ze,F.width,F.height)}for(let F=0,W=Xe.length;F<W;F++)De=Xe[F],$?D&&t.texSubImage2D(i.TEXTURE_2D,F,0,0,ge,ke,De):t.texImage2D(i.TEXTURE_2D,F,ze,ge,ke,De);L.generateMipmaps=!1}else if($){if(Le){let F=tt(j);t.texStorage2D(i.TEXTURE_2D,Y,ze,F.width,F.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,ke,j)}else t.texImage2D(i.TEXTURE_2D,0,ze,ge,ke,j);g(L)&&h(G),we.__version=J.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function z(O,L,Q){if(L.image.length!==6)return;let G=te(O,L),ee=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+Q);let J=n.get(ee);if(ee.version!==J.__version||G===!0){t.activeTexture(i.TEXTURE0+Q);let we=Tt.getPrimaries(Tt.workingColorSpace),_e=L.colorSpace===Ki?null:Tt.getPrimaries(L.colorSpace),Te=L.colorSpace===Ki||we===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Z=L.isCompressedTexture||L.image[0].isCompressedTexture,j=L.image[0]&&L.image[0].isDataTexture,ge=[];for(let W=0;W<6;W++)!Z&&!j?ge[W]=y(L.image[W],!0,r.maxCubemapSize):ge[W]=j?L.image[W].image:L.image[W],ge[W]=Qe(L,ge[W]);let ke=ge[0],ze=s.convert(L.format,L.colorSpace),De=s.convert(L.type),Xe=w(L.internalFormat,ze,De,L.colorSpace),$=L.isVideoTexture!==!0,Le=J.__version===void 0||G===!0,D=ee.dataReady,Y=v(L,ke);oe(i.TEXTURE_CUBE_MAP,L);let F;if(Z){$&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,Xe,ke.width,ke.height);for(let W=0;W<6;W++){F=ge[W].mipmaps;for(let q=0;q<F.length;q++){let ie=F[q];L.format!==$n?ze!==null?$?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,q,0,0,ie.width,ie.height,ze,ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,q,Xe,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,q,0,0,ie.width,ie.height,ze,De,ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,q,Xe,ie.width,ie.height,0,ze,De,ie.data)}}}else{if(F=L.mipmaps,$&&Le){F.length>0&&Y++;let W=tt(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,Xe,W.width,W.height)}for(let W=0;W<6;W++)if(j){$?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,ge[W].width,ge[W].height,ze,De,ge[W].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Xe,ge[W].width,ge[W].height,0,ze,De,ge[W].data);for(let q=0;q<F.length;q++){let de=F[q].image[W].image;$?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,q+1,0,0,de.width,de.height,ze,De,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,q+1,Xe,de.width,de.height,0,ze,De,de.data)}}else{$?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,ze,De,ge[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Xe,ze,De,ge[W]);for(let q=0;q<F.length;q++){let ie=F[q];$?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,q+1,0,0,ze,De,ie.image[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,q+1,Xe,ze,De,ie.image[W])}}}g(L)&&h(i.TEXTURE_CUBE_MAP),J.__version=ee.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function se(O,L,Q,G,ee,J){let we=s.convert(Q.format,Q.colorSpace),_e=s.convert(Q.type),Te=w(Q.internalFormat,we,_e,Q.colorSpace),Z=n.get(L),j=n.get(Q);if(j.__renderTarget=L,!Z.__hasExternalTextures){let ge=Math.max(1,L.width>>J),ke=Math.max(1,L.height>>J);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,Te,ge,ke,L.depth,0,we,_e,null):t.texImage2D(ee,J,Te,ge,ke,0,we,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Me(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,ee,j.__webglTexture,0,Ie(L)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,ee,j.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(O,L,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,O),L.depthBuffer){let G=L.depthTexture,ee=G&&G.isDepthTexture?G.type:null,J=m(L.stencilBuffer,ee),we=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=Ie(L);Me(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,J,L.width,L.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,J,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,J,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,O)}else{let G=L.textures;for(let ee=0;ee<G.length;ee++){let J=G[ee],we=s.convert(J.format,J.colorSpace),_e=s.convert(J.type),Te=w(J.internalFormat,we,_e,J.colorSpace),Z=Ie(L);Q&&Me(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,Te,L.width,L.height):Me(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,Te,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Te,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(O,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(L.depthTexture);G.__renderTarget=L,(!G.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),U(L.depthTexture,0);let ee=G.__webglTexture,J=Ie(L);if(L.depthTexture.format===_o)Me(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(L.depthTexture.format===Oo)Me(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ne(O){let L=n.get(O),Q=O.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==O.depthTexture){let G=O.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),G){let ee=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,G.removeEventListener("dispose",ee)};G.addEventListener("dispose",ee),L.__depthDisposeCallback=ee}L.__boundDepthTexture=G}if(O.depthTexture&&!L.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let G=O.texture.mipmaps;G&&G.length>0?xe(L.__webglFramebuffer[0],O):xe(L.__webglFramebuffer,O)}else if(Q){L.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[G]),L.__webglDepthbuffer[G]===void 0)L.__webglDepthbuffer[G]=i.createRenderbuffer(),pe(L.__webglDepthbuffer[G],O,!1);else{let ee=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=L.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,J)}}else{let G=O.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),pe(L.__webglDepthbuffer,O,!1);else{let ee=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(O,L,Q){let G=n.get(O);L!==void 0&&se(G.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Ne(O)}function P(O){let L=O.texture,Q=n.get(O),G=n.get(L);O.addEventListener("dispose",A);let ee=O.textures,J=O.isWebGLCubeRenderTarget===!0,we=ee.length>1;if(we||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=L.version,o.memory.textures++),J){Q.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(L.mipmaps&&L.mipmaps.length>0){Q.__webglFramebuffer[_e]=[];for(let Te=0;Te<L.mipmaps.length;Te++)Q.__webglFramebuffer[_e][Te]=i.createFramebuffer()}else Q.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){Q.__webglFramebuffer=[];for(let _e=0;_e<L.mipmaps.length;_e++)Q.__webglFramebuffer[_e]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(we)for(let _e=0,Te=ee.length;_e<Te;_e++){let Z=n.get(ee[_e]);Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Me(O)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let _e=0;_e<ee.length;_e++){let Te=ee[_e];Q.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[_e]);let Z=s.convert(Te.format,Te.colorSpace),j=s.convert(Te.type),ge=w(Te.internalFormat,Z,j,Te.colorSpace,O.isXRRenderTarget===!0),ke=Ie(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,ge,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Q.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(Q.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),oe(i.TEXTURE_CUBE_MAP,L);for(let _e=0;_e<6;_e++)if(L.mipmaps&&L.mipmaps.length>0)for(let Te=0;Te<L.mipmaps.length;Te++)se(Q.__webglFramebuffer[_e][Te],O,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Te);else se(Q.__webglFramebuffer[_e],O,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(L)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let _e=0,Te=ee.length;_e<Te;_e++){let Z=ee[_e],j=n.get(Z),ge=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ge=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),oe(ge,Z),se(Q.__webglFramebuffer,O,Z,i.COLOR_ATTACHMENT0+_e,ge,0),g(Z)&&h(ge)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(_e=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,G.__webglTexture),oe(_e,L),L.mipmaps&&L.mipmaps.length>0)for(let Te=0;Te<L.mipmaps.length;Te++)se(Q.__webglFramebuffer[Te],O,L,i.COLOR_ATTACHMENT0,_e,Te);else se(Q.__webglFramebuffer,O,L,i.COLOR_ATTACHMENT0,_e,0);g(L)&&h(_e),t.unbindTexture()}O.depthBuffer&&Ne(O)}function he(O){let L=O.textures;for(let Q=0,G=L.length;Q<G;Q++){let ee=L[Q];if(g(ee)){let J=b(O),we=n.get(ee).__webglTexture;t.bindTexture(J,we),h(J),t.unbindTexture()}}}let me=[],Re=[];function Se(O){if(O.samples>0){if(Me(O)===!1){let L=O.textures,Q=O.width,G=O.height,ee=i.COLOR_BUFFER_BIT,J=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(O),_e=L.length>1;if(_e)for(let Z=0;Z<L.length;Z++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Te=O.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Z=0;Z<L.length;Z++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Z]);let j=n.get(L[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,Q,G,0,0,Q,G,ee,i.NEAREST),l===!0&&(me.length=0,Re.length=0,me.push(i.COLOR_ATTACHMENT0+Z),O.depthBuffer&&O.resolveDepthBuffer===!1&&(me.push(J),Re.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Z=0;Z<L.length;Z++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,we.__webglColorRenderbuffer[Z]);let j=n.get(L[Z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,j,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let L=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Ie(O){return Math.min(r.maxSamples,O.samples)}function Me(O){let L=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ce(O){let L=o.render.frame;u.get(O)!==L&&(u.set(O,L),O.update())}function Qe(O,L){let Q=O.colorSpace,G=O.format,ee=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Q!==Ss&&Q!==Ki&&(Tt.getTransfer(Q)===Bt?(G!==$n||ee!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),L}function tt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=le,this.setupRenderTarget=P,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Me}function Fy(i,e){function t(n,r=Ki){let s,o=Tt.getTransfer(r);if(n===Zi)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===Fo)return i.UNSIGNED_SHORT;if(n===jc)return i.INT;if(n===ur)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===No)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===vh)return i.RGB;if(n===$n)return i.RGBA;if(n===_o)return i.DEPTH_COMPONENT;if(n===Oo)return i.DEPTH_STENCIL;if(n===zo)return i.RED;if(n===tu)return i.RED_INTEGER;if(n===yh)return i.RG;if(n===nu)return i.RG_INTEGER;if(n===iu)return i.RGBA_INTEGER;if(n===rl||n===sl||n===ol||n===al)if(o===Bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ol)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ru||n===su||n===ou||n===au)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ru)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===su)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ou)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===au)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lu||n===cu||n===uu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===lu||n===cu)return o===Bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===uu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fu||n===hu||n===du||n===pu||n===mu||n===gu||n===xu||n===vu||n===yu||n===_u||n===bu||n===Mu||n===Su||n===wu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===fu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===du)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_u)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Su)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wu)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tu||n===Au||n===Eu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Tu)return o===Bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Au)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cu||n===Ru||n===Iu||n===Pu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Cu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ru)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Iu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:Ny,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Er{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,d=null,x=null,y=typeof XRWebGLBinding<"u",g=new kh,h={},b=t.getContextAttributes(),w=null,m=null,v=[],_=[],A=new He,T=null,S=new Dn;S.viewport=new Nt;let M=new Dn;M.viewport=new Nt;let C=[S,M],R=new Vc,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let z=v[H];return z===void 0&&(z=new To,v[H]=z),z.getTargetRaySpace()},this.getControllerGrip=function(H){let z=v[H];return z===void 0&&(z=new To,v[H]=z),z.getGripSpace()},this.getHand=function(H){let z=v[H];return z===void 0&&(z=new To,v[H]=z),z.getHandSpace()};function U(H){let z=_.indexOf(H.inputSource);if(z===-1)return;let se=v[z];se!==void 0&&(se.update(H.inputSource,H.frame,c||o),se.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",K);for(let H=0;H<v.length;H++){let z=_[H];z!==null&&(_[H]=null,v[H].disconnect(z))}E=null,I=null,g.reset();for(let H in h)delete h[H];e.setRenderTarget(w),d=null,p=null,f=null,r=null,m=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",B),r.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,pe=null,xe=null;b.depth&&(xe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=b.stencil?Oo:_o,pe=b.stencil?Bo:ur);let Ne={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Ne),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),m=new Ci(p.textureWidth,p.textureHeight,{format:$n,type:Zi,depthTexture:new ws(p.textureWidth,p.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Ci(d.framebufferWidth,d.framebufferHeight,{format:$n,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(H){for(let z=0;z<H.removed.length;z++){let se=H.removed[z],pe=_.indexOf(se);pe>=0&&(_[pe]=null,v[pe].disconnect(se))}for(let z=0;z<H.added.length;z++){let se=H.added[z],pe=_.indexOf(se);if(pe===-1){for(let Ne=0;Ne<v.length;Ne++)if(Ne>=_.length){_.push(se),pe=Ne;break}else if(_[Ne]===null){_[Ne]=se,pe=Ne;break}if(pe===-1)break}let xe=v[pe];xe&&xe.connect(se)}}let V=new k,fe=new k;function X(H,z,se){V.setFromMatrixPosition(z.matrixWorld),fe.setFromMatrixPosition(se.matrixWorld);let pe=V.distanceTo(fe),xe=z.projectionMatrix.elements,Ne=se.projectionMatrix.elements,le=xe[14]/(xe[10]-1),P=xe[14]/(xe[10]+1),he=(xe[9]+1)/xe[5],me=(xe[9]-1)/xe[5],Re=(xe[8]-1)/xe[0],Se=(Ne[8]+1)/Ne[0],Ie=le*Re,Me=le*Se,Ce=pe/(-Re+Se),Qe=Ce*-Re;if(z.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Qe),H.translateZ(Ce),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),xe[10]===-1)H.projectionMatrix.copy(z.projectionMatrix),H.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let tt=le+Ce,O=P+Ce,L=Ie-Qe,Q=Me+(pe-Qe),G=he*P/O*tt,ee=me*P/O*tt;H.projectionMatrix.makePerspective(L,Q,G,ee,tt,O),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function re(H,z){z===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(z.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let z=H.near,se=H.far;g.texture!==null&&(g.depthNear>0&&(z=g.depthNear),g.depthFar>0&&(se=g.depthFar)),R.near=M.near=S.near=z,R.far=M.far=S.far=se,(E!==R.near||I!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),E=R.near,I=R.far),R.layers.mask=H.layers.mask|6,S.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;let pe=H.parent,xe=R.cameras;re(R,pe);for(let Ne=0;Ne<xe.length;Ne++)re(xe[Ne],pe);xe.length===2?X(R,S,M):R.projectionMatrix.copy(S.projectionMatrix),oe(H,R,pe)};function oe(H,z,se){se===null?H.matrix.copy(z.matrixWorld):(H.matrix.copy(se.matrixWorld),H.matrix.invert(),H.matrix.multiply(z.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(z.projectionMatrix),H.projectionMatrixInverse.copy(z.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=dc*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(H){l=H,p!==null&&(p.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(H){return h[H]};let te=null;function be(H,z){if(u=z.getViewerPose(c||o),x=z,u!==null){let se=u.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let pe=!1;se.length!==R.cameras.length&&(R.cameras.length=0,pe=!0);for(let P=0;P<se.length;P++){let he=se[P],me=null;if(d!==null)me=d.getViewport(he);else{let Se=f.getViewSubImage(p,he);me=Se.viewport,P===0&&(e.setRenderTargetTextures(m,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(m))}let Re=C[P];Re===void 0&&(Re=new Dn,Re.layers.enable(P),Re.viewport=new Nt,C[P]=Re),Re.matrix.fromArray(he.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(he.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(me.x,me.y,me.width,me.height),P===0&&(R.matrix.copy(Re.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),pe===!0&&R.cameras.push(Re)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let P=f.getDepthInformation(se[0]);P&&P.isValid&&P.texture&&g.init(P,r.renderState)}if(xe&&xe.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let P=0;P<se.length;P++){let he=se[P].camera;if(he){let me=h[he];me||(me=new Za,h[he]=me);let Re=f.getCameraImage(he);me.sourceTexture=Re}}}}for(let se=0;se<v.length;se++){let pe=_[se],xe=v[se];pe!==null&&xe!==void 0&&xe.update(pe,z,c||o)}te&&te(H,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),x=null}let ne=new L0;ne.setAnimationLoop(be),this.setAnimationLoop=function(H){te=H},this.dispose=function(){}}},Us=new Tn,Oy=new bt;function zy(i,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,Sh(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,b,w,m){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(g,h):h.isMeshToonMaterial?(s(g,h),f(g,h)):h.isMeshPhongMaterial?(s(g,h),u(g,h)):h.isMeshStandardMaterial?(s(g,h),p(g,h),h.isMeshPhysicalMaterial&&d(g,h,m)):h.isMeshMatcapMaterial?(s(g,h),x(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),y(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,b,w):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Fn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Fn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let b=e.get(h),w=b.envMap,m=b.envMapRotation;w&&(g.envMap.value=w,Us.copy(m),Us.x*=-1,Us.y*=-1,Us.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),g.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(Us)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,b,w){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*b,g.scale.value=w*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function p(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,b){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Fn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,h){h.matcap&&(g.matcap.value=h.matcap)}function y(g,h){let b=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ky(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let m=w.program;n.uniformBlockBinding(b,m)}function c(b,w){let m=r[b.id];m===void 0&&(x(b),m=u(b),r[b.id]=m,b.addEventListener("dispose",g));let v=w.program;n.updateUBOMapping(b,v);let _=e.render.frame;s[b.id]!==_&&(p(b),s[b.id]=_)}function u(b){let w=f();b.__bindingPointIndex=w;let m=i.createBuffer(),v=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,v,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,m),m}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let w=r[b.id],m=b.uniforms,v=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,A=m.length;_<A;_++){let T=Array.isArray(m[_])?m[_]:[m[_]];for(let S=0,M=T.length;S<M;S++){let C=T[S];if(d(C,_,S,v)===!0){let R=C.__offset,E=Array.isArray(C.value)?C.value:[C.value],I=0;for(let U=0;U<E.length;U++){let B=E[U],K=y(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,R+I,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,I),I+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,w,m,v){let _=b.value,A=w+"_"+m;if(v[A]===void 0)return typeof _=="number"||typeof _=="boolean"?v[A]=_:v[A]=_.clone(),!0;{let T=v[A];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return v[A]=_,!0}else if(T.equals(_)===!1)return T.copy(_),!0}return!1}function x(b){let w=b.uniforms,m=0,v=16;for(let A=0,T=w.length;A<T;A++){let S=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,C=S.length;M<C;M++){let R=S[M],E=Array.isArray(R.value)?R.value:[R.value];for(let I=0,U=E.length;I<U;I++){let B=E[I],K=y(B),V=m%v,fe=V%K.boundary,X=V+fe;m+=fe,X!==0&&v-X<K.storage&&(m+=v-X),R.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=m,m+=K.storage}}}let _=m%v;return _>0&&(m+=v-_),b.__size=m,b.__cache={},this}function y(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function g(b){let w=b.target;w.removeEventListener("dispose",g);let m=o.indexOf(w.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function h(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var cl=class{constructor(e={}){let{canvas:t=r0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),y=new Int32Array(4),g=null,h=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,v=!1;this._outputColorSpace=Ut;let _=0,A=0,T=null,S=-1,M=null,C=new Nt,R=new Nt,E=null,I=new $e(0),U=0,B=t.width,K=t.height,V=1,fe=null,X=null,re=new Nt(0,0,B,K),oe=new Nt(0,0,B,K),te=!1,be=new Ro,ne=!1,H=!1,z=new bt,se=new k,pe=new Nt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function le(){return T===null?V:1}let P=n;function he(N,ae){return t.getContext(N,ae)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",D,!1),t.addEventListener("webglcontextrestored",Y,!1),t.addEventListener("webglcontextcreationerror",F,!1),P===null){let ae="webgl2";if(P=he(ae,N),P===null)throw he(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let me,Re,Se,Ie,Me,Ce,Qe,tt,O,L,Q,G,ee,J,we,_e,Te,Z,j,ge,ke,ze,De,Xe;function $(){me=new rv(P),me.init(),ze=new Fy(P,me),Re=new $x(P,me,e,ze),Se=new Ly(P,me),Re.reversedDepthBuffer&&p&&Se.buffers.depth.setReversed(!0),Ie=new av(P),Me=new _y,Ce=new Uy(P,me,Se,Me,Re,ze,Ie),Qe=new Qx(m),tt=new iv(m),O=new dg(P),De=new Jx(P,O),L=new sv(P,O,Ie,De),Q=new cv(P,L,O,Ie),j=new lv(P,Re,Ce),_e=new jx(Me),G=new yy(m,Qe,tt,me,Re,De,_e),ee=new zy(m,Me),J=new My,we=new Cy(me),Z=new Zx(m,Qe,tt,Se,Q,d,l),Te=new Py(m,Q,Re),Xe=new ky(P,Ie,Re,Se),ge=new Kx(P,me,Ie),ke=new ov(P,me,Ie),Ie.programs=G.programs,m.capabilities=Re,m.extensions=me,m.properties=Me,m.renderLists=J,m.shadowMap=Te,m.state=Se,m.info=Ie}$();let Le=new Vh(m,P);this.xr=Le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let N=me.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=me.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(N){N!==void 0&&(V=N,this.setSize(B,K,!1))},this.getSize=function(N){return N.set(B,K)},this.setSize=function(N,ae,ve=!0){if(Le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=N,K=ae,t.width=Math.floor(N*V),t.height=Math.floor(ae*V),ve===!0&&(t.style.width=N+"px",t.style.height=ae+"px"),this.setViewport(0,0,N,ae)},this.getDrawingBufferSize=function(N){return N.set(B*V,K*V).floor()},this.setDrawingBufferSize=function(N,ae,ve){B=N,K=ae,V=ve,t.width=Math.floor(N*ve),t.height=Math.floor(ae*ve),this.setViewport(0,0,N,ae)},this.getCurrentViewport=function(N){return N.copy(C)},this.getViewport=function(N){return N.copy(re)},this.setViewport=function(N,ae,ve,ye){N.isVector4?re.set(N.x,N.y,N.z,N.w):re.set(N,ae,ve,ye),Se.viewport(C.copy(re).multiplyScalar(V).round())},this.getScissor=function(N){return N.copy(oe)},this.setScissor=function(N,ae,ve,ye){N.isVector4?oe.set(N.x,N.y,N.z,N.w):oe.set(N,ae,ve,ye),Se.scissor(R.copy(oe).multiplyScalar(V).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(N){Se.setScissorTest(te=N)},this.setOpaqueSort=function(N){fe=N},this.setTransparentSort=function(N){X=N},this.getClearColor=function(N){return N.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(N=!0,ae=!0,ve=!0){let ye=0;if(N){let ce=!1;if(T!==null){let Be=T.texture.format;ce=Be===iu||Be===nu||Be===tu}if(ce){let Be=T.texture.type,Ve=Be===Zi||Be===ur||Be===Fo||Be===Bo||Be===Qc||Be===eu,Ze=Z.getClearColor(),Ye=Z.getClearAlpha(),rt=Ze.r,ft=Ze.g,it=Ze.b;Ve?(x[0]=rt,x[1]=ft,x[2]=it,x[3]=Ye,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=rt,y[1]=ft,y[2]=it,y[3]=Ye,P.clearBufferiv(P.COLOR,0,y))}else ye|=P.COLOR_BUFFER_BIT}ae&&(ye|=P.DEPTH_BUFFER_BIT),ve&&(ye|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",D,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",F,!1),Z.dispose(),J.dispose(),we.dispose(),Me.dispose(),Qe.dispose(),tt.dispose(),Q.dispose(),De.dispose(),Xe.dispose(),G.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Ee),Le.removeEventListener("sessionend",Ue),Je.stop()};function D(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let N=Ie.autoReset,ae=Te.enabled,ve=Te.autoUpdate,ye=Te.needsUpdate,ce=Te.type;$(),Ie.autoReset=N,Te.enabled=ae,Te.autoUpdate=ve,Te.needsUpdate=ye,Te.type=ce}function F(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function W(N){let ae=N.target;ae.removeEventListener("dispose",W),q(ae)}function q(N){ie(N),Me.remove(N)}function ie(N){let ae=Me.get(N).programs;ae!==void 0&&(ae.forEach(function(ve){G.releaseProgram(ve)}),N.isShaderMaterial&&G.releaseShaderCache(N))}this.renderBufferDirect=function(N,ae,ve,ye,ce,Be){ae===null&&(ae=xe);let Ve=ce.isMesh&&ce.matrixWorld.determinant()<0,Ze=an(N,ae,ve,ye,ce);Se.setMaterial(ye,Ve);let Ye=ve.index,rt=1;if(ye.wireframe===!0){if(Ye=L.getWireframeAttribute(ve),Ye===void 0)return;rt=2}let ft=ve.drawRange,it=ve.attributes.position,_t=ft.start*rt,Ot=(ft.start+ft.count)*rt;Be!==null&&(_t=Math.max(_t,Be.start*rt),Ot=Math.min(Ot,(Be.start+Be.count)*rt)),Ye!==null?(_t=Math.max(_t,0),Ot=Math.min(Ot,Ye.count)):it!=null&&(_t=Math.max(_t,0),Ot=Math.min(Ot,it.count));let ln=Ot-_t;if(ln<0||ln===1/0)return;De.setup(ce,ye,Ze,ve,Ye);let Kt,Vt=ge;if(Ye!==null&&(Kt=O.get(Ye),Vt=ke,Vt.setIndex(Kt)),ce.isMesh)ye.wireframe===!0?(Se.setLineWidth(ye.wireframeLinewidth*le()),Vt.setMode(P.LINES)):Vt.setMode(P.TRIANGLES);else if(ce.isLine){let lt=ye.linewidth;lt===void 0&&(lt=1),Se.setLineWidth(lt*le()),ce.isLineSegments?Vt.setMode(P.LINES):ce.isLineLoop?Vt.setMode(P.LINE_LOOP):Vt.setMode(P.LINE_STRIP)}else ce.isPoints?Vt.setMode(P.POINTS):ce.isSprite&&Vt.setMode(P.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)Mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Vt.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))Vt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let lt=ce._multiDrawStarts,rn=ce._multiDrawCounts,Et=ce._multiDrawCount,di=Ye?O.get(Ye).bytesPerElement:1,Ks=Me.get(ye).currentProgram.getUniforms();for(let pi=0;pi<Et;pi++)Ks.setValue(P,"_gl_DrawID",pi),Vt.render(lt[pi]/di,rn[pi])}else if(ce.isInstancedMesh)Vt.renderInstances(_t,ln,ce.count);else if(ve.isInstancedBufferGeometry){let lt=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,rn=Math.min(ve.instanceCount,lt);Vt.renderInstances(_t,ln,rn)}else Vt.render(_t,ln)};function de(N,ae,ve){N.transparent===!0&&N.side===Pt&&N.forceSinglePass===!1?(N.side=Fn,N.needsUpdate=!0,je(N,ae,ve),N.side=qi,N.needsUpdate=!0,je(N,ae,ve),N.side=Pt):je(N,ae,ve)}this.compile=function(N,ae,ve=null){ve===null&&(ve=N),h=we.get(ve),h.init(ae),w.push(h),ve.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ae.layers)&&(h.pushLight(ce),ce.castShadow&&h.pushShadow(ce))}),N!==ve&&N.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ae.layers)&&(h.pushLight(ce),ce.castShadow&&h.pushShadow(ce))}),h.setupLights();let ye=new Set;return N.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Be=ce.material;if(Be)if(Array.isArray(Be))for(let Ve=0;Ve<Be.length;Ve++){let Ze=Be[Ve];de(Ze,ve,ce),ye.add(Ze)}else de(Be,ve,ce),ye.add(Be)}),h=w.pop(),ye},this.compileAsync=function(N,ae,ve=null){let ye=this.compile(N,ae,ve);return new Promise(ce=>{function Be(){if(ye.forEach(function(Ve){Me.get(Ve).currentProgram.isReady()&&ye.delete(Ve)}),ye.size===0){ce(N);return}setTimeout(Be,10)}me.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let ue=null;function Ge(N){ue&&ue(N)}function Ee(){Je.stop()}function Ue(){Je.start()}let Je=new L0;Je.setAnimationLoop(Ge),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(N){ue=N,Le.setAnimationLoop(N),N===null?Je.stop():Je.start()},Le.addEventListener("sessionstart",Ee),Le.addEventListener("sessionend",Ue),this.render=function(N,ae){if(ae!==void 0&&ae.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(ae),ae=Le.getCamera()),N.isScene===!0&&N.onBeforeRender(m,N,ae,T),h=we.get(N,w.length),h.init(ae),w.push(h),z.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),be.setFromProjectionMatrix(z,Xi,ae.reversedDepth),H=this.localClippingEnabled,ne=_e.init(this.clippingPlanes,H),g=J.get(N,b.length),g.init(),b.push(g),Le.enabled===!0&&Le.isPresenting===!0){let Be=m.xr.getDepthSensingMesh();Be!==null&&qe(Be,ae,-1/0,m.sortObjects)}qe(N,ae,0,m.sortObjects),g.finish(),m.sortObjects===!0&&g.sort(fe,X),Ne=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,Ne&&Z.addToRenderList(g,N),this.info.render.frame++,ne===!0&&_e.beginShadows();let ve=h.state.shadowsArray;Te.render(ve,N,ae),ne===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=g.opaque,ce=g.transmissive;if(h.setupLights(),ae.isArrayCamera){let Be=ae.cameras;if(ce.length>0)for(let Ve=0,Ze=Be.length;Ve<Ze;Ve++){let Ye=Be[Ve];Ke(ye,ce,N,Ye)}Ne&&Z.render(N);for(let Ve=0,Ze=Be.length;Ve<Ze;Ve++){let Ye=Be[Ve];Fe(g,N,Ye,Ye.viewport)}}else ce.length>0&&Ke(ye,ce,N,ae),Ne&&Z.render(N),Fe(g,N,ae);T!==null&&A===0&&(Ce.updateMultisampleRenderTarget(T),Ce.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(m,N,ae),De.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(h=w[w.length-1],ne===!0&&_e.setGlobalState(m.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function qe(N,ae,ve,ye){if(N.visible===!1)return;if(N.layers.test(ae.layers)){if(N.isGroup)ve=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ae);else if(N.isLight)h.pushLight(N),N.castShadow&&h.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||be.intersectsSprite(N)){ye&&pe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(z);let Ve=Q.update(N),Ze=N.material;Ze.visible&&g.push(N,Ve,Ze,ve,pe.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||be.intersectsObject(N))){let Ve=Q.update(N),Ze=N.material;if(ye&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),pe.copy(N.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),pe.copy(Ve.boundingSphere.center)),pe.applyMatrix4(N.matrixWorld).applyMatrix4(z)),Array.isArray(Ze)){let Ye=Ve.groups;for(let rt=0,ft=Ye.length;rt<ft;rt++){let it=Ye[rt],_t=Ze[it.materialIndex];_t&&_t.visible&&g.push(N,Ve,_t,ve,pe.z,it)}}else Ze.visible&&g.push(N,Ve,Ze,ve,pe.z,null)}}let Be=N.children;for(let Ve=0,Ze=Be.length;Ve<Ze;Ve++)qe(Be[Ve],ae,ve,ye)}function Fe(N,ae,ve,ye){let ce=N.opaque,Be=N.transmissive,Ve=N.transparent;h.setupLightsView(ve),ne===!0&&_e.setGlobalState(m.clippingPlanes,ve),ye&&Se.viewport(C.copy(ye)),ce.length>0&&at(ce,ae,ve),Be.length>0&&at(Be,ae,ve),Ve.length>0&&at(Ve,ae,ve),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ke(N,ae,ve,ye){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ye.id]===void 0&&(h.state.transmissionRenderTarget[ye.id]=new Ci(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?No:Zi,minFilter:Nn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));let Be=h.state.transmissionRenderTarget[ye.id],Ve=ye.viewport||C;Be.setSize(Ve.z*m.transmissionResolutionScale,Ve.w*m.transmissionResolutionScale);let Ze=m.getRenderTarget(),Ye=m.getActiveCubeFace(),rt=m.getActiveMipmapLevel();m.setRenderTarget(Be),m.getClearColor(I),U=m.getClearAlpha(),U<1&&m.setClearColor(16777215,.5),m.clear(),Ne&&Z.render(ve);let ft=m.toneMapping;m.toneMapping=Ir;let it=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),h.setupLightsView(ye),ne===!0&&_e.setGlobalState(m.clippingPlanes,ye),at(N,ve,ye),Ce.updateMultisampleRenderTarget(Be),Ce.updateRenderTargetMipmap(Be),me.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let Ot=0,ln=ae.length;Ot<ln;Ot++){let Kt=ae[Ot],Vt=Kt.object,lt=Kt.geometry,rn=Kt.material,Et=Kt.group;if(rn.side===Pt&&Vt.layers.test(ye.layers)){let di=rn.side;rn.side=Fn,rn.needsUpdate=!0,ct(Vt,ve,ye,lt,rn,Et),rn.side=di,rn.needsUpdate=!0,_t=!0}}_t===!0&&(Ce.updateMultisampleRenderTarget(Be),Ce.updateRenderTargetMipmap(Be))}m.setRenderTarget(Ze,Ye,rt),m.setClearColor(I,U),it!==void 0&&(ye.viewport=it),m.toneMapping=ft}function at(N,ae,ve){let ye=ae.isScene===!0?ae.overrideMaterial:null;for(let ce=0,Be=N.length;ce<Be;ce++){let Ve=N[ce],Ze=Ve.object,Ye=Ve.geometry,rt=Ve.group,ft=Ve.material;ft.allowOverride===!0&&ye!==null&&(ft=ye),Ze.layers.test(ve.layers)&&ct(Ze,ae,ve,Ye,ft,rt)}}function ct(N,ae,ve,ye,ce,Be){N.onBeforeRender(m,ae,ve,ye,ce,Be),N.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ce.onBeforeRender(m,ae,ve,ye,N,Be),ce.transparent===!0&&ce.side===Pt&&ce.forceSinglePass===!1?(ce.side=Fn,ce.needsUpdate=!0,m.renderBufferDirect(ve,ae,ye,ce,N,Be),ce.side=qi,ce.needsUpdate=!0,m.renderBufferDirect(ve,ae,ye,ce,N,Be),ce.side=Pt):m.renderBufferDirect(ve,ae,ye,ce,N,Be),N.onAfterRender(m,ae,ve,ye,ce,Be)}function je(N,ae,ve){ae.isScene!==!0&&(ae=xe);let ye=Me.get(N),ce=h.state.lights,Be=h.state.shadowsArray,Ve=ce.state.version,Ze=G.getParameters(N,ce.state,Be,ae,ve),Ye=G.getProgramCacheKey(Ze),rt=ye.programs;ye.environment=N.isMeshStandardMaterial?ae.environment:null,ye.fog=ae.fog,ye.envMap=(N.isMeshStandardMaterial?tt:Qe).get(N.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&N.envMap===null?ae.environmentRotation:N.envMapRotation,rt===void 0&&(N.addEventListener("dispose",W),rt=new Map,ye.programs=rt);let ft=rt.get(Ye);if(ft!==void 0){if(ye.currentProgram===ft&&ye.lightsStateVersion===Ve)return Jt(N,Ze),ft}else Ze.uniforms=G.getUniforms(N),N.onBeforeCompile(Ze,m),ft=G.acquireProgram(Ze,Ye),rt.set(Ye,ft),ye.uniforms=Ze.uniforms;let it=ye.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(it.clippingPlanes=_e.uniform),Jt(N,Ze),ye.needsLights=nn(N),ye.lightsStateVersion=Ve,ye.needsLights&&(it.ambientLightColor.value=ce.state.ambient,it.lightProbe.value=ce.state.probe,it.directionalLights.value=ce.state.directional,it.directionalLightShadows.value=ce.state.directionalShadow,it.spotLights.value=ce.state.spot,it.spotLightShadows.value=ce.state.spotShadow,it.rectAreaLights.value=ce.state.rectArea,it.ltc_1.value=ce.state.rectAreaLTC1,it.ltc_2.value=ce.state.rectAreaLTC2,it.pointLights.value=ce.state.point,it.pointLightShadows.value=ce.state.pointShadow,it.hemisphereLights.value=ce.state.hemi,it.directionalShadowMap.value=ce.state.directionalShadowMap,it.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,it.spotShadowMap.value=ce.state.spotShadowMap,it.spotLightMatrix.value=ce.state.spotLightMatrix,it.spotLightMap.value=ce.state.spotLightMap,it.pointShadowMap.value=ce.state.pointShadowMap,it.pointShadowMatrix.value=ce.state.pointShadowMatrix),ye.currentProgram=ft,ye.uniformsList=null,ft}function tn(N){if(N.uniformsList===null){let ae=N.currentProgram.getUniforms();N.uniformsList=Go.seqWithValue(ae.seq,N.uniforms)}return N.uniformsList}function Jt(N,ae){let ve=Me.get(N);ve.outputColorSpace=ae.outputColorSpace,ve.batching=ae.batching,ve.batchingColor=ae.batchingColor,ve.instancing=ae.instancing,ve.instancingColor=ae.instancingColor,ve.instancingMorph=ae.instancingMorph,ve.skinning=ae.skinning,ve.morphTargets=ae.morphTargets,ve.morphNormals=ae.morphNormals,ve.morphColors=ae.morphColors,ve.morphTargetsCount=ae.morphTargetsCount,ve.numClippingPlanes=ae.numClippingPlanes,ve.numIntersection=ae.numClipIntersection,ve.vertexAlphas=ae.vertexAlphas,ve.vertexTangents=ae.vertexTangents,ve.toneMapping=ae.toneMapping}function an(N,ae,ve,ye,ce){ae.isScene!==!0&&(ae=xe),Ce.resetTextureUnits();let Be=ae.fog,Ve=ye.isMeshStandardMaterial?ae.environment:null,Ze=T===null?m.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ss,Ye=(ye.isMeshStandardMaterial?tt:Qe).get(ye.envMap||Ve),rt=ye.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,ft=!!ve.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),it=!!ve.morphAttributes.position,_t=!!ve.morphAttributes.normal,Ot=!!ve.morphAttributes.color,ln=Ir;ye.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ln=m.toneMapping);let Kt=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,Vt=Kt!==void 0?Kt.length:0,lt=Me.get(ye),rn=h.state.lights;if(ne===!0&&(H===!0||N!==M)){let Jn=N===M&&ye.id===S;_e.setState(ye,N,Jn)}let Et=!1;ye.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==rn.state.version||lt.outputColorSpace!==Ze||ce.isBatchedMesh&&lt.batching===!1||!ce.isBatchedMesh&&lt.batching===!0||ce.isBatchedMesh&&lt.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&lt.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&lt.instancing===!1||!ce.isInstancedMesh&&lt.instancing===!0||ce.isSkinnedMesh&&lt.skinning===!1||!ce.isSkinnedMesh&&lt.skinning===!0||ce.isInstancedMesh&&lt.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&lt.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&lt.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&lt.instancingMorph===!1&&ce.morphTexture!==null||lt.envMap!==Ye||ye.fog===!0&&lt.fog!==Be||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==_e.numPlanes||lt.numIntersection!==_e.numIntersection)||lt.vertexAlphas!==rt||lt.vertexTangents!==ft||lt.morphTargets!==it||lt.morphNormals!==_t||lt.morphColors!==Ot||lt.toneMapping!==ln||lt.morphTargetsCount!==Vt)&&(Et=!0):(Et=!0,lt.__version=ye.version);let di=lt.currentProgram;Et===!0&&(di=je(ye,ae,ce));let Ks=!1,pi=!1,xa=!1,sn=di.getUniforms(),Si=lt.uniforms;if(Se.useProgram(di.program)&&(Ks=!0,pi=!0,xa=!0),ye.id!==S&&(S=ye.id,pi=!0),Ks||M!==N){Se.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),sn.setValue(P,"projectionMatrix",N.projectionMatrix),sn.setValue(P,"viewMatrix",N.matrixWorldInverse);let oi=sn.map.cameraPosition;oi!==void 0&&oi.setValue(P,se.setFromMatrixPosition(N.matrixWorld)),Re.logarithmicDepthBuffer&&sn.setValue(P,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&sn.setValue(P,"isOrthographic",N.isOrthographicCamera===!0),M!==N&&(M=N,pi=!0,xa=!0)}if(ce.isSkinnedMesh){sn.setOptional(P,ce,"bindMatrix"),sn.setOptional(P,ce,"bindMatrixInverse");let Jn=ce.skeleton;Jn&&(Jn.boneTexture===null&&Jn.computeBoneTexture(),sn.setValue(P,"boneTexture",Jn.boneTexture,Ce))}ce.isBatchedMesh&&(sn.setOptional(P,ce,"batchingTexture"),sn.setValue(P,"batchingTexture",ce._matricesTexture,Ce),sn.setOptional(P,ce,"batchingIdTexture"),sn.setValue(P,"batchingIdTexture",ce._indirectTexture,Ce),sn.setOptional(P,ce,"batchingColorTexture"),ce._colorsTexture!==null&&sn.setValue(P,"batchingColorTexture",ce._colorsTexture,Ce));let wi=ve.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&j.update(ce,ve,di),(pi||lt.receiveShadow!==ce.receiveShadow)&&(lt.receiveShadow=ce.receiveShadow,sn.setValue(P,"receiveShadow",ce.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(Si.envMap.value=Ye,Si.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&ae.environment!==null&&(Si.envMapIntensity.value=ae.environmentIntensity),pi&&(sn.setValue(P,"toneMappingExposure",m.toneMappingExposure),lt.needsLights&&In(Si,xa),Be&&ye.fog===!0&&ee.refreshFogUniforms(Si,Be),ee.refreshMaterialUniforms(Si,ye,V,K,h.state.transmissionRenderTarget[N.id]),Go.upload(P,tn(lt),Si,Ce)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(Go.upload(P,tn(lt),Si,Ce),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&sn.setValue(P,"center",ce.center),sn.setValue(P,"modelViewMatrix",ce.modelViewMatrix),sn.setValue(P,"normalMatrix",ce.normalMatrix),sn.setValue(P,"modelMatrix",ce.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let Jn=ye.uniformsGroups;for(let oi=0,vf=Jn.length;oi<vf;oi++){let ds=Jn[oi];Xe.update(ds,di),Xe.bind(ds,di)}}return di}function In(N,ae){N.ambientLightColor.needsUpdate=ae,N.lightProbe.needsUpdate=ae,N.directionalLights.needsUpdate=ae,N.directionalLightShadows.needsUpdate=ae,N.pointLights.needsUpdate=ae,N.pointLightShadows.needsUpdate=ae,N.spotLights.needsUpdate=ae,N.spotLightShadows.needsUpdate=ae,N.rectAreaLights.needsUpdate=ae,N.hemisphereLights.needsUpdate=ae}function nn(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,ae,ve){let ye=Me.get(N);ye.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),Me.get(N.texture).__webglTexture=ae,Me.get(N.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:ve,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,ae){let ve=Me.get(N);ve.__webglFramebuffer=ae,ve.__useDefaultFramebuffer=ae===void 0};let Zn=P.createFramebuffer();this.setRenderTarget=function(N,ae=0,ve=0){T=N,_=ae,A=ve;let ye=!0,ce=null,Be=!1,Ve=!1;if(N){let Ye=Me.get(N);if(Ye.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(P.FRAMEBUFFER,null),ye=!1;else if(Ye.__webglFramebuffer===void 0)Ce.setupRenderTarget(N);else if(Ye.__hasExternalTextures)Ce.rebindTextures(N,Me.get(N.texture).__webglTexture,Me.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let it=N.depthTexture;if(Ye.__boundDepthTexture!==it){if(it!==null&&Me.has(it)&&(N.width!==it.image.width||N.height!==it.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(N)}}let rt=N.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Ve=!0);let ft=Me.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ft[ae])?ce=ft[ae][ve]:ce=ft[ae],Be=!0):N.samples>0&&Ce.useMultisampledRTT(N)===!1?ce=Me.get(N).__webglMultisampledFramebuffer:Array.isArray(ft)?ce=ft[ve]:ce=ft,C.copy(N.viewport),R.copy(N.scissor),E=N.scissorTest}else C.copy(re).multiplyScalar(V).floor(),R.copy(oe).multiplyScalar(V).floor(),E=te;if(ve!==0&&(ce=Zn),Se.bindFramebuffer(P.FRAMEBUFFER,ce)&&ye&&Se.drawBuffers(N,ce),Se.viewport(C),Se.scissor(R),Se.setScissorTest(E),Be){let Ye=Me.get(N.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ye.__webglTexture,ve)}else if(Ve){let Ye=ae;for(let rt=0;rt<N.textures.length;rt++){let ft=Me.get(N.textures[rt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+rt,ft.__webglTexture,ve,Ye)}}else if(N!==null&&ve!==0){let Ye=Me.get(N.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ye.__webglTexture,ve)}S=-1},this.readRenderTargetPixels=function(N,ae,ve,ye,ce,Be,Ve,Ze=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Me.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ye=Ye[Ve]),Ye){Se.bindFramebuffer(P.FRAMEBUFFER,Ye);try{let rt=N.textures[Ze],ft=rt.format,it=rt.type;if(!Re.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=N.width-ye&&ve>=0&&ve<=N.height-ce&&(N.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ze),P.readPixels(ae,ve,ye,ce,ze.convert(ft),ze.convert(it),Be))}finally{let rt=T!==null?Me.get(T).__webglFramebuffer:null;Se.bindFramebuffer(P.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(N,ae,ve,ye,ce,Be,Ve,Ze=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Me.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ye=Ye[Ve]),Ye)if(ae>=0&&ae<=N.width-ye&&ve>=0&&ve<=N.height-ce){Se.bindFramebuffer(P.FRAMEBUFFER,Ye);let rt=N.textures[Ze],ft=rt.format,it=rt.type;if(!Re.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.bufferData(P.PIXEL_PACK_BUFFER,Be.byteLength,P.STREAM_READ),N.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ze),P.readPixels(ae,ve,ye,ce,ze.convert(ft),ze.convert(it),0);let Ot=T!==null?Me.get(T).__webglFramebuffer:null;Se.bindFramebuffer(P.FRAMEBUFFER,Ot);let ln=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await s0(P,ln,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Be),P.deleteBuffer(_t),P.deleteSync(ln),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,ae=null,ve=0){let ye=Math.pow(2,-ve),ce=Math.floor(N.image.width*ye),Be=Math.floor(N.image.height*ye),Ve=ae!==null?ae.x:0,Ze=ae!==null?ae.y:0;Ce.setTexture2D(N,0),P.copyTexSubImage2D(P.TEXTURE_2D,ve,0,0,Ve,Ze,ce,Be),Se.unbindTexture()};let si=P.createFramebuffer(),zi=P.createFramebuffer();this.copyTextureToTexture=function(N,ae,ve=null,ye=null,ce=0,Be=null){Be===null&&(ce!==0?(Mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=ce,ce=0):Be=0);let Ve,Ze,Ye,rt,ft,it,_t,Ot,ln,Kt=N.isCompressedTexture?N.mipmaps[Be]:N.image;if(ve!==null)Ve=ve.max.x-ve.min.x,Ze=ve.max.y-ve.min.y,Ye=ve.isBox3?ve.max.z-ve.min.z:1,rt=ve.min.x,ft=ve.min.y,it=ve.isBox3?ve.min.z:0;else{let wi=Math.pow(2,-ce);Ve=Math.floor(Kt.width*wi),Ze=Math.floor(Kt.height*wi),N.isDataArrayTexture?Ye=Kt.depth:N.isData3DTexture?Ye=Math.floor(Kt.depth*wi):Ye=1,rt=0,ft=0,it=0}ye!==null?(_t=ye.x,Ot=ye.y,ln=ye.z):(_t=0,Ot=0,ln=0);let Vt=ze.convert(ae.format),lt=ze.convert(ae.type),rn;ae.isData3DTexture?(Ce.setTexture3D(ae,0),rn=P.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(Ce.setTexture2DArray(ae,0),rn=P.TEXTURE_2D_ARRAY):(Ce.setTexture2D(ae,0),rn=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,ae.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,ae.unpackAlignment);let Et=P.getParameter(P.UNPACK_ROW_LENGTH),di=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ks=P.getParameter(P.UNPACK_SKIP_PIXELS),pi=P.getParameter(P.UNPACK_SKIP_ROWS),xa=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Kt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Kt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,rt),P.pixelStorei(P.UNPACK_SKIP_ROWS,ft),P.pixelStorei(P.UNPACK_SKIP_IMAGES,it);let sn=N.isDataArrayTexture||N.isData3DTexture,Si=ae.isDataArrayTexture||ae.isData3DTexture;if(N.isDepthTexture){let wi=Me.get(N),Jn=Me.get(ae),oi=Me.get(wi.__renderTarget),vf=Me.get(Jn.__renderTarget);Se.bindFramebuffer(P.READ_FRAMEBUFFER,oi.__webglFramebuffer),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,vf.__webglFramebuffer);for(let ds=0;ds<Ye;ds++)sn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(N).__webglTexture,ce,it+ds),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.get(ae).__webglTexture,Be,ln+ds)),P.blitFramebuffer(rt,ft,Ve,Ze,_t,Ot,Ve,Ze,P.DEPTH_BUFFER_BIT,P.NEAREST);Se.bindFramebuffer(P.READ_FRAMEBUFFER,null),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(ce!==0||N.isRenderTargetTexture||Me.has(N)){let wi=Me.get(N),Jn=Me.get(ae);Se.bindFramebuffer(P.READ_FRAMEBUFFER,si),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,zi);for(let oi=0;oi<Ye;oi++)sn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wi.__webglTexture,ce,it+oi):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wi.__webglTexture,ce),Si?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jn.__webglTexture,Be,ln+oi):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jn.__webglTexture,Be),ce!==0?P.blitFramebuffer(rt,ft,Ve,Ze,_t,Ot,Ve,Ze,P.COLOR_BUFFER_BIT,P.NEAREST):Si?P.copyTexSubImage3D(rn,Be,_t,Ot,ln+oi,rt,ft,Ve,Ze):P.copyTexSubImage2D(rn,Be,_t,Ot,rt,ft,Ve,Ze);Se.bindFramebuffer(P.READ_FRAMEBUFFER,null),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Si?N.isDataTexture||N.isData3DTexture?P.texSubImage3D(rn,Be,_t,Ot,ln,Ve,Ze,Ye,Vt,lt,Kt.data):ae.isCompressedArrayTexture?P.compressedTexSubImage3D(rn,Be,_t,Ot,ln,Ve,Ze,Ye,Vt,Kt.data):P.texSubImage3D(rn,Be,_t,Ot,ln,Ve,Ze,Ye,Vt,lt,Kt):N.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Be,_t,Ot,Ve,Ze,Vt,lt,Kt.data):N.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Be,_t,Ot,Kt.width,Kt.height,Vt,Kt.data):P.texSubImage2D(P.TEXTURE_2D,Be,_t,Ot,Ve,Ze,Vt,lt,Kt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Et),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,di),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ks),P.pixelStorei(P.UNPACK_SKIP_ROWS,pi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,xa),Be===0&&ae.generateMipmaps&&P.generateMipmap(rn),Se.unbindTexture()},this.initRenderTarget=function(N){Me.get(N).__webglFramebuffer===void 0&&Ce.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ce.setTextureCube(N,0):N.isData3DTexture?Ce.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ce.setTexture2DArray(N,0):Ce.setTexture2D(N,0),Se.unbindTexture()},this.resetState=function(){_=0,A=0,T=null,Se.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};function Ou(){let i=0,e=0,t=0,n=0,r=[1,.84,.7,.59,.53];function s(){i=e=t=n=0}function o(a){if(!(a>.001))return r[i];if(t+=Math.min(.1,a),e++,e>=8){let l=t/e;l>.031?(i=Math.min(r.length-1,i+(l>.06?2:1)),n=0):(n=l<.019?n+t:0,n>4&&(i=Math.max(0,i-1),n=0)),e=t=0}return r[i]}return{reset:s,sample:o}}var Wo;function Vy(){if(Wo)return Wo;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=e.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),e.fillStyle=f,e.fillRect(l-u*5,c-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,u*1.15,1.13,2.97),e.stroke();for(let p=0;p<8;p++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let d=n()*6.28,x=u+n()*8;e.moveTo(l+x*Math.cos(d),c+x*Math.sin(d)),e.lineTo(l+(x+5)*Math.cos(d),c+(x+3)*Math.sin(d)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;e.moveTo(l,c),e.lineTo(l+u*.3,c-7),e.lineTo(l+u,c-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,e.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return Wo=new An(i),Wo.wrapS=Wo.wrapT=Ln,Wo}var Hh=new WeakMap;function Gy(i,e,t){if(Hh.has(i))return Hh.get(i);let n=[i],r=Vy();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return Hh.set(i,n),n}var Xo;function Hy(i){if(Xo)return Xo.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new ht;f.setAttribute("position",new st([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),e.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),Xo=e.finish(new xt({vertexColors:!0,side:Pt,metalness:.51,roughness:.41})),Xo.castShadow=!0,Xo.name="Torn armor",Xo.clone()}function O0(i,e,t,n,r,s){let o=[];for(let p of i.children)!p.isMesh||p.material.map||o.push({node:p,slots:Gy(p.material,p.material===r,p.material===s)});let a=Hy(n),[l,c,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(d,x,y){let g=d<=26?3:d<=53?2:d<=80?1:0;if(g!==f){for(let h=0;h<o.length;h++)o[h].node.material=o[h].slots[g];a.visible=g>=2,f=g}if(a.visible){let h=.037*Math.sin(x*18)+.059*Math.min(1,y/37)*Math.sin(x*33);a.rotation.set(-.16+h,.24+h,g===3?.92+h:.26+h)}}}var ul=new k;function Pi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ul.copy(e),ul[n]=0,ul.normalize();let c=.5*o/(o+a),u=1-ul.angleTo(i)/l;return Math.sign(ul[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Di=class i extends un{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,u=new k(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,x=f.length/6,y=new k,g=.5/o;for(let h=0,b=0;h<f.length;h+=3,b+=2)switch(l.fromArray(f,h),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[h+0]=u.x*Math.sign(l.x)+c.x*s,f[h+1]=u.y*Math.sign(l.y)+c.y*s,f[h+2]=u.z*Math.sign(l.z)+c.z*s,p[h+0]=c.x,p[h+1]=c.y,p[h+2]=c.z,Math.floor(h/x)){case 0:y.set(1,0,0),d[b+0]=Pi(y,c,"z","y",s,n),d[b+1]=1-Pi(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),d[b+0]=1-Pi(y,c,"z","y",s,n),d[b+1]=1-Pi(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),d[b+0]=1-Pi(y,c,"x","z",s,e),d[b+1]=Pi(y,c,"z","x",s,n);break;case 3:y.set(0,-1,0),d[b+0]=1-Pi(y,c,"x","z",s,e),d[b+1]=1-Pi(y,c,"z","x",s,n);break;case 4:y.set(0,0,1),d[b+0]=1-Pi(y,c,"x","y",s,e),d[b+1]=1-Pi(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),d[b+0]=Pi(y,c,"x","y",s,e),d[b+1]=1-Pi(y,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Bn=9015448,jn=4605511,ei=1777704,Qn=593168,zu=14603185,z0=13997636,Bs=16752147,Zo=14825238,{sin:ns,cos:Os,PI:Jo}=Math,k0=Jo*2,Wy=new Ct({vertexColors:!0,toneMapped:!1}),ku=(i,e)=>(i.castShadow=!0,i.name=e,i),Yo=(i,e,t,n,r,s,o,a,l=.024)=>i.put(new Di(s,o,a,1,l),e,t,n,r),yt=(i,e,t,n,r,s=0,o=0,a=t,l=16)=>i.bar(e,t,[s,o,n],[s,o,r],l,a),Wh=new Map;function qo(i,e){return Wh.has(i)||Wh.set(i,e()),Wh.get(i).clone()}function Xy(i,e,t,n,r){let s=i(),o=t-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(ei,u,o-.141,c,.093,.242,.101),s.box(Bn,u,o-.051,c,.117,.044,.129),s.bar(zu,.023,[u,o,c],[u,o+.027,c],6)}s.box(jn,a*.251,o-.024,0,.112,.055,.64),s.bar(jn,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(Bn,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}Yo(s,ei,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,Bn],[.19,.048,.085,Qn],[.212,.023,.118,jn]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*ns(a*Jo/6),c=.181*Os(a*Jo/6);s.bar(Bn,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(ei,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(jn,.056,[a*.147,o+.155,0],[l,t,0],8),s.bar(ei,.086,[l*.96,t,0],[l+a*.045,t,0],12),s.bar(Bn,.05,[l+a*.046,t,0],[l+a*.066,t,0],8)}return ku(s.finish(e),"Hood cradle")}function qy(i,e){let t=i();Yo(t,jn,0,0,.01,.34,.308,.656,.047),Yo(t,ei,0,.013,.327,.299,.23,.074),t.box(Qn,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)t.box(n===0?Zo:Bn,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){t.box(Bn,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(zu,.015,[.164*n,.041,r],[.182*n,.041,r],6)}t.box(Qn,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)t.box(jn,0,.195,n*.046,.208,.021,.024);Yo(t,ei,0,.226,.131,.121,.114,.192),yt(t,Qn,.047,.234,.241,0,.226),yt(t,Zo,.028,.241,.244,0,.226),Yo(t,ei,-.293,-.041,-.028,.224,.247,.445),t.box(Bn,-.407,-.026,-.028,.016,.189,.329),t.box(Qn,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)t.box(Bs,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*ns(Jo*r);yt(t,z0,.019,.105,-.072,s,o,.019,7),yt(t,zu,.021,.103,.116,s,o,.021,7),yt(t,Zo,.019,-.072,-.128,s,o,.002,7),t.box(ei,s,o,.032,.034,.044,.029)}return t.box(Qn,.169,.012,-.135,.028,.101,.174),t.box(z0,.186,.014,-.123,.009,.029,.118),yt(t,Qn,.179,-.286,-.419),yt(t,Bn,.191,-.355,-.377),yt(t,jn,.175,-.41,-.523),ku(t.finish(e),"Heavy receiver")}function Yy(i,e){let t=i();yt(t,Qn,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*ns(n*k0/6),s=.098*Os(n*k0/6);yt(t,Bn,.035,-.494,-1.396,r,s,.035,10),yt(t,ei,.039,-1.309,-1.442,r,s,.039,10),yt(t,Bn,.041,-1.428,-1.453,r,s,.041,10),yt(t,Qn,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])yt(t,ei,.164,n+.046,n-.036),yt(t,n<-1?Bs:jn,.17,n+.012,n-.019),yt(t,Bn,.16,n-.036,n-.044);return ku(t.finish(e),"Rotating barrels")}function Zy(i,e){let t=i();yt(t,ei,.252,.324,-.932),yt(t,jn,.26,.281,-.194),yt(t,Qn,.223,.324,.339),yt(t,Bn,.189,.339,.348),yt(t,ei,.166,.348,.355);for(let n=0;n<5;n++)t.box(jn,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*Jo/4;t.box(n%2===0?7695191:jn,-ns(r)*.247,Os(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(Bn,.014,[-ns(r)*.261,Os(r)*.261,s],[-ns(r)*.282,Os(r)*.282,s],6)}for(let[n,r]of[[.241,Bn],[.168,Bs],[-.212,Qn],[-.83,Qn],[-.866,Bs],[-.934,jn]])yt(t,r,.279,n+.024,n-.024);yt(t,Bn,.258,-.955,-1.006),yt(t,Qn,.224,-1.006,-1.009),yt(t,jn,.193,-1.009,-1.011),yt(t,Qn,.169,-1.011,-1.014);for(let n of[-1,1]){t.box(ei,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(Bs,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);yt(t,Bn,.027,.257,-.926,n*.208,.203,.027,8)}return Yo(t,Qn,0,.279,.024,.173,.146,.253),yt(t,jn,.058,.151,.168,0,.282),yt(t,Zo,.039,.168,.171,0,.282),t.box(zu,0,.275,-.537,.057,.018,.279),ku(t.finish(e),"Siege launcher")}function V0(i,e,t,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][t],o=r?.409:.348,a=s+o,l=-1.29,c=qo("base"+s+o,()=>Xy(i,e,a,o,r));c.position.z=l;let u=r?qo("launcher",()=>Zy(i,e)):qo("receiver",()=>qy(i,e)),f=r?qo("nose",()=>{let p=i();return yt(p,Zo,.141,-1.014,-1.075,0,0,.108),yt(p,Bs,.108,-1.075,-1.095,0,0,.093),yt(p,ei,.093,-1.095,-1.172,0,0,.026),p.finish(e)}):qo("rotor",()=>Yy(i,e));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var Jy=new k(0,0,-1);function G0(i,e,t,n){let r=qo("missile",()=>{let f=e();yt(f,jn,.136,1.09,.246),yt(f,Bs,.141,.459,.366),yt(f,Zo,.137,.248,0,0,0,.012);for(let y=0;y<4;y++){let g=y*Jo/2;f.box(ei,-ns(g)*.145,Os(g)*.145,.927,.037,.228,.281,0,0,g)}let p=f.finish(t),d=e();yt(d,16741152,.124,1.084,2.42,0,0,.012),yt(d,16773038,.144,1.09,1.83,0,0,.032),p.add(d.finish(Wy));let x=n.clone();return x.position.z=1.26,x.scale.setScalar(2.8),p.add(x),p});r.name="Rocket flight";let s=new ht,o=new Float32Array(114);s.setAttribute("position",new dt(o,3).setUsage(kt));let a=new Cr(s,new Po({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new k,c=new k,u=new k;return{dispose(){s.dispose(),a.material.dispose()},update(f,p,d){let x=(p-f.rocketT)/.32;if(a.visible=!!f.round&&x>=0&&x<2,r.visible=a.visible&&x<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,x).applyQuaternion(d),r.quaternion.setFromUnitVectors(Jy,u.copy(c).normalize().applyQuaternion(d)),r.rotateZ(x*10)),a.material.opacity=.64*Math.min(1,2-x),a.material.size=1.17+x*.99;let y=Math.floor(Math.min(1,x)*38);s.setDrawRange(0,y);for(let g=0;g<y;g++){let h=x-g/38;u.copy(l).addScaledVector(c,g/38),u.x+=h*.42*ns(g*5),u.y+=h*(.43+.3*Os(g*41)),u.applyQuaternion(d).toArray(o,g*3)}s.attributes.position.needsUpdate=!0}}}var Pr=k,$i=8947068,Li=1250583,Ko=3290426,qh=13155755,fl=14062910,H0=16767614,W0=.866,Vu=-.756,X0=[1.66,1.74,1.58,1.66],Xh=new Map,hl,Yh,q0,Zh,Y0;function Ky(i,e,t){if(!Xh.has(t)){let n=i(),r=X0[t];for(let o of[-1,1]){let a=o*W0;n.box(Ko,a,r-.137,Vu,.224,.068,.489),n.box($i,a,r-.177,Vu,.209,.024,.472);for(let l of[-1,1]){let c=Vu+l*.16;n.bar(Ko,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(Li,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar($i,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(Li,a,r-.093,c,.211,.045,.055),n.bar(qh,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,Xh.set(t,s)}return Xh.get(t).clone()}function $y(i,e){if(hl)return;let t=i(),n=(f,p,d,x,y=12,g=p)=>t.bar(f,p,[0,0,d],[0,0,x],y,g);t.put(new Di(.193,.184,.623,1,.023),Ko,0,0,-.046),t.box(Li,0,.088,-.059,.118,.043,.532),t.box($i,0,.111,-.084,.07,.009,.452),t.box(Li,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(Li,0,.011,.268,.139,.12,.045),t.box($i,0,.015,.292,.11,.087,.012),t.box(Li,0,.013,.301,.073,.049,.008),t.box(fl,0,.009,.306,.05,.013,.005),t.box($i,.1,0,-.026,.019,.104,.238),t.box(Li,.112,.003,-.029,.01,.081,.19),t.box(fl,.117,-.024,-.026,.006,.013,.139),t.box(Ko,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let p=f*.051-.123;t.bar(fl,.018,[-.137,.093,p],[-.068,.093,p],6),t.box(Li,-.117,.099,p,.023,.028,.027)}for(let f of[-1,1]){for(let p of[.187,-.252])t.bar(qh,.014,[f*.099,.025,p],[f*.108,.025,p],6);t.box($i,f*.098,.063,-.052,.01,.013,.52),t.box(Li,f*.084,-.064,-.099,.037,.051,.448)}n($i,.083,-.348,-.407),n(Li,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?$i:Ko,.087,-.429-.054*f,-.46-.054*f,10);n($i,.087,-.866,-.93,10,.056),n(Ko,.044,-.928,-1.361),n(qh,.049,-1.021,-1.059),n(Li,.066,-1.34,-1.539),n($i,.07,-1.337,-1.374),n(fl,.071,-1.38,-1.397),n($i,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)t.box(Li,0,0,-1.418-f*.033,.137,.045,.018);hl=t.finish(e),hl.castShadow=!0,hl.name="Riot pod";let r=i();r.bar(fl,.024,[0,-.059,0],[0,.051,0],8),r.bar(H0,.026,[0,-.063,0],[0,-.055,0],8),r.bar(H0,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Yh=r.finish(new xt({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let p=2.4*f,d=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[d*Math.cos(p),d*Math.sin(p),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),q0=s.finish(new Ct({vertexColors:!0,transparent:!0,blending:ci,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,p]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,p);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new An(o);c.colorSpace=Ut,Zh=new qa(new Co({map:c,blending:ci,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),Y0=u.finish(new Ct({vertexColors:!0,transparent:!0,blending:ci,depthWrite:!1,toneMapped:!1,side:Pt}))}function Z0(i,e,t,n,r,s){$y(n,r);let o=vr(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?V0(n,r,t,s,a):null,u=a?G0(i,n,r,Zh):null,f=c?.muzzle||1.566;e.add(c?.base||Ky(n,r,t));let p=(c?[1]:[-1,1]).map(I=>{let U=new wt,B=c?.gun||hl.clone(),K=q0.clone(),V=Zh.clone();return c?U.position.set(0,c.y,c.z):U.position.set(I*W0,X0[t],Vu),U.rotation.order="YXZ",B.scale.x=I,U.add(B),e.add(U),B.add(K,V),K.position.z=-f,V.position.z=-f-.24,K.visible=V.visible=!1,{d:I,pivot:U,gun:B,spark:K,glow:V,age:5,gain:1}}),d=Array.from({length:14},()=>({life:0,p:new Pr,v:new Pr,spin:0})),x=new gn(Yh.geometry,Yh.material,d.length);x.name="Spent brass",x.frustumCulled=!1,x.instanceMatrix.setUsage(kt);let y=Y0.clone(),g=new It,h=new Pr(0,1,0);y.visible=x.visible=!1,i.add(x,y);let b=0,w=0,m=1,v=0,_=new Qt,A=new Pr,T=new Pr,S=new Pr,M=new Pr,C=new Pr,R=new Pr;function E(I,U,B){let K=I.round||0,V=K>b&&!I.out&&!I.reboot;if(K<b||I.reboot||I.out){m=1;for(let X of d)X.life=0;for(let X of p)X.age=1}b=K,m+=U,_.copy(i.quaternion).invert(),u&&(u.update(I,B,_),c.part.visible=!!I.ammo),V&&(m=0,a?S.set(I.ex,I.ey,-I.es):S.set(I.dx,1.91+I.dy,-I.beam).add(i.position),T.copy(S).sub(i.position).applyQuaternion(_).sub(e.position).applyQuaternion(g.quaternion.copy(e.quaternion).invert()));for(let X of p){let{pivot:re,gun:oe,d:te,glow:be,spark:ne}=X;if(X.age+=U,V){let z=C.copy(T).sub(re.position),se=Math.max(3,-z.z);re.rotation.y=Oe(-Math.atan2(z.x,se),-.2,.2),re.rotation.x=Oe(Math.atan2(z.y,se),-.107,.158)}else if(m>.19){let z=Math.exp(-U*10);re.rotation.y*=z,re.rotation.x*=z}if(V&&(c||te===(K%2?1:-1))&&(X.age=0,X.gain=.73+Math.random()*.59,ne.rotation.z=Math.random()*6.28,!a)){let z=d[w++%d.length];z.life=1,z.spin=14+Math.random()*26,z.p.set(l?.192:.15*te,.023,l?-.121:-.032).applyQuaternion(re.quaternion).add(re.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),z.v.set(te*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),z.v.x+=I.vx,z.v.z-=I.v*Math.cos(I.yaw),z.v.y+=I.vy,M.set(0,0,-f).applyQuaternion(re.quaternion).add(re.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),A.copy(S).sub(M),v=A.length(),A.normalize()}l&&(c.part.rotation.z+=U*[0,23,40,57][va(I)]*Math.exp(-X.age*3.5)),oe.position.z=(a?.16:l?.117:.081)*Math.exp(-X.age*(a?9:26));let H=Math.max(0,1-X.age*(a?8:16))*X.gain*(a?1.7:l?1.36:1);ne.visible=be.visible=H>0,H>0&&(ne.scale.setScalar(H),be.scale.setScalar(1.32*H))}let fe=Oe(m/.078,0,1);if(y.visible=fe<1&&v>.3,y.visible){let X=Math.min(v,.5+fe*v),re=Math.max(0,X-Math.min(4.15,v*.32));y.position.copy(M).addScaledVector(A,(X+re)*.5).sub(i.position).applyQuaternion(_),y.scale.set(1,X-re,1),y.quaternion.setFromUnitVectors(h,R.copy(A).applyQuaternion(_))}x.count=0;for(let X of d)if(X.life>0){let re=V&&X===d[(w-1)%d.length]?0:U;if(X.life-=re,X.p.addScaledVector(X.v,re),X.v.multiplyScalar(Math.exp(-.44*re)),X.v.y-=9.81*re,X.p.y<=Pe(X.p.x,-X.p.z)){X.life=0;continue}g.position.copy(X.p).sub(i.position).applyQuaternion(_),g.rotation.set(X.life*X.spin,X.life*17,X.life*9),g.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*X.life))),g.updateMatrix(),x.setMatrixAt(x.count++,g.matrix)}x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0)}return{update:E,dispose(){x.dispose(),u?.dispose()}}}var{PI:Gu,sin:dl,cos:ea,sqrt:K0,abs:jy,min:$0,max:Hu}=Math,$o=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function ta(i,e){let t=0;for(;t<$o.length-2&&$o[t+1][0]<i;)t++;let n=$o[t],r=$o[t+1],s=$o[t-1]||n,o=$o[t+2]||r,a=r[0]-n[0],l=Hu(0,$0(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function J0(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new ht;return o.setAttribute("position",new st(n,3)),o.setAttribute("uv",new st(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function ui(i,e,t,n=0){let r=ta(e,2),s=ta(e,3),o=t>0?s*(1-.112*t)*K0(Hu(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?ta(e,1)-r:.746),e]}function pl(i,e,t=0){let n=ea(e*Gu/2),r=ta(i,2);return[Math.sign(e)*ta(i,3)*(1-.112*n)*K0(Hu(0,1-n**5)),r+(ta(i,1)-r)*n+t,i]}function yi(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function vn(i,e,t,n,r=6){let s=new xi(n.map(o=>new k(...o)));i.put(new Qr(s,r,t,6,!1),e,0,0,0)}function Dr(i,e,t,n,r,s,o,a,l=0){i.put(new xn(1,18,10).scale(s,o,a),e,t,n,r,l)}function jo(i,e,t,n,r,s,o,a,l=0){let c=new Ft(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var En=12630706,Lr=14868958,ti=921619,Qo=2303272,ji=4802631,Qy=[13555164,1053466,10790828,14248740,1255760],e_=[47103,16721184,16763648,16759884,16773071],t_=["526","71","13","27","88"];function j0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new wt,c=e(),u=e(),f=e(),p=e(),d=e(),x=e(),y=Qy[i],g=e_[i],h=i===1||i===4,b=i===1||i===3?1.37:1.327,w=(M,C,R,E,I)=>M.put(J0(R,E,I),C,0,0,0);w(c,y,32,54,(M,C)=>pl(-1.84+3.37*C,2*M-1));function m(M,C,R){w(d,1582127,C,R,M);for(let E of[I=>M(I,0),I=>M(I,1),I=>M(0,I),I=>M(1,I)]){let I=yi(12,E);vn(f,ti,.016,I,12),vn(u,i===1?ji:En,.007,I.map(([U,B,K])=>[U*1.01,B+.011,K*1.007]),12)}}for(let M of[-1,1]){let C=M>0;m((R,E)=>{let I=2*R-1,U=2*E-1,B=C?1.164+.191*U*(1-.23*I**6)-.077*I*I:-.578+.171*U*(1-.14*I**8)+.108*I*I;return pl(B,I*(C?.367:.418)*(1-.068*U**6),.014)},24,10)}for(let M=-16;M<=16;M++){let C=M/16;vn(f,ti,.009,yi(4,R=>pl(1.391-.063*C*C+.095*R,C*.37,.009)),4)}vn(u,En,.009,yi(14,M=>pl(-1.836+1.03*M,0,.007)),18),f.box(ti,0,.606,-.071,1.08,.347,2.95),f.box(Qo,0,.993,.012,1.02,.477,2.87),u.box(ji,0,.419,-.12,.91,.053,2.86),w(c,y,20,6,(M,C)=>{let R=2*M-1;return[R*(.253+.112*C),.908-.068*C+.036*(1-R*R),-1.843+.048*R*R-.026*C]}),f.box(ti,0,.869,-1.691,.73,.154,.281),u.bar(En,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(ti,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(Lr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),w(c,y,18,5,(M,C)=>{let R=pl(1.53,2*M-1);return[R[0],R[1]*(1-C)+C*1.083,1.527]});let v=document.createElement("canvas");v.width=1024,v.height=512;let _=v.getContext("2d");_.fillStyle=h?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(t_[i],0,13,972);let A=new An(v);A.colorSpace=Ut,A.anisotropy=8;let T=new xt({map:A,side:Pt,alphaTest:.47,roughness:.41,metalness:.31});for(let M of[-1,1]){if(w(c,y,40,10,(I,U)=>{let B=-1.84+3.37*I,K=$0(1,Hu(0,(jy(B)-.61)/.48)),V=ui(M,B,-U*(1-.74*K));return V[0]-=M*K*U*.116,V}),f.box(Qo,M*.548,.773,-.126,.065,.504,2.456),vn(f,Qo,.022,yi(10,I=>ui(M,-.587+1.15*I,-.97,.003)),11),vn(u,En,.009,yi(10,I=>ui(M,-.587+1.15*I,-.915,.003)),11),i===2||i===3||i===4)for(let I=0;I<4;I++){let U=.054*I;vn(f,ti,.021,yi(5,B=>ui(M,.409+U+(.338-U)*B,-.083-1.66*U,.024)),7),vn(u,ji,.008,yi(5,B=>ui(M,.409+U+(.338-U)*B,-.055-1.66*U,.025)),7)}m((I,U)=>{let B=.045*(2*U-1)**6,K=-.675+.882*I+(.319*U+B)*(1-I)-B*I;return ui(M,K,.064+.768*U-.025*(2*I-1)**8*(2*U-1),.013)},16,9),m((I,U)=>{let B=.067*(2*U-1)**6,K=.276+.698*I+(.048*U+B)*(1-I)-(.212*U*U+B)*I;return ui(M,K,.069+.734*U-.07*I*I*U,.013)},16,9);let C=(I,U,B,K,V,fe,X)=>w(p,I,24,2,(re,oe)=>ui(M,U+B*re,K+(V-K)*re+fe*(oe-.5)*(.2+.8*re),X));C(h?12501951:ti,-.61,1.42,-.895,-.122,.29,.006),C(g,-.62,1.465,-.94,-.31,.067,.009),C(h?ji:Qo,-.448,1.221,-.944,-.458,.086,.006);let R=new ot(J0(14,7,(I,U)=>ui(M,-.21-M*(I-.5)*.63,-.525+U*.453,.012)),T);R.receiveShadow=!0,l.add(R);for(let I of[-.66,.236])vn(f,1512730,.006,yi(9,U=>ui(M,I,-.964*U,.012)),9);vn(u,h?ji:En,.009,yi(22,I=>ui(M,-1.35+2.537*I,0,.005)),22),u.bar(Lr,.018,ui(M,.067,-.102,.034),ui(M,.19,-.102,.04)),u.bar(En,.014,ui(M,-.51,.122),[.945*M,1.464,-.527]),Dr(u,y,.971*M,1.48,-.527,.078,.061,.043),Dr(d,7506578,.971*M,1.48,-.494,.066,.051,.012),u.bar(En,.043,[M*.73,.512,-.757],[M*.73,.512,.757],12);for(let I of[-1,1]){let U=(B,K)=>{let V=(B-.5)*2.52,fe=.455+.523*K-.083*(2*B-1)**4;return[M*fe,.665+(.646-.082*K**4-.055*(1-K)**4)*ea(V),I*(b+.628*dl(V))]};w(c,y,26,10,U),vn(u,h?ji:En,.012,yi(26,B=>U(B,1)),26),w(p,ti,21,5,(B,K)=>{let V=U(B,K);return V[1]-=.021,V}),vn(u,ji,.014,yi(18,B=>U(B,.993)).map(([B,K,V])=>[B,K-.017,V]),18),vn(f,ti,.023,yi(26,B=>U(B,.02)),26);for(let B of[0,1])vn(u,ji,.014,yi(10,K=>U(B,K)),10);u.bar(ji,.032,[M*.5,.785,I*b],[M*.62,I<0?1.073:1.178,I*(b+.119)])}let E=.737*M;Dr(f,ti,E,1.015,-1.718,.14,.133,.158),Dr(c,y,E,1.045,-1.802,.193,.193,.193),Dr(u,Lr,E,1.05,-1.916,.181,.181,.094,.18),Dr(d,1382174,E,1.057,-1.955,.153,.153,.071,.18),jo(u,En,E,1.051,-1.98,.165,.165,.013,.18),jo(x,16775393,E,1.064,-2.001,.122,.122,.012,.18),x.bar(16775919,.009,[E-.096,1.07,-2.028],[E+.096,1.07,-2.028]),Dr(f,ti,E,1.017,1.722,.129,.126,.154,-.45),Dr(c,y,E,1.037,1.806,.141,.182,.149,-.45),Dr(f,3671045,E,1.059,1.948,.103,.166,.046,-.45),jo(x,16717576,E,1.077,1.987,.072,.117,.012,-.45),jo(x,16740676,E,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let M=-2;M<=2;M++)f.bar(ti,.045,[M*.152,.727,-1.942],[M*.152,.762,-2.001],14),u.bar(En,.012,[M*.152,.586,-1.837],[M*.152,.586,-1.886],6);vn(u,En,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let M of[-1,1])vn(u,En,.034,[[M*.413,.472,-1.314],[M*.448,.497,-1.759],[M*.474,.813,-2.01],[M*.46,1.005,-2.01]],13);f.box(Qo,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let M=-5;M<=5;M++)u.box(En,M*.047,.632,1.751,.012,.305,.042);let S=(M,C,R,E,I,U=24)=>M.bar(C,R,[0,.99,E],[0,.99,E+I],U);S(u,ji,.284,1.47,.236),S(f,ti,.257,1.694,.018),jo(u,Lr,0,.99,1.71,.27,.27,.014);for(let M=0;M<13;M++){let C=2*Gu*M/13;u.box(M%3?10392969:En,.157*ea(C),.99+.157*dl(C),1.725,.19,.018,.055,.61,0,C+.165)}S(u,8749176,.094,1.705,.077),S(f,Qo,.068,1.776,.011),S(u,Lr,.041,1.78,.03,8);for(let M of[-1,1]){let C=M*.389;for(let R=0;R<4;R++){let E=Gu*(R+.5)/4;u.bar(Lr,.013,[M*.269*dl(E),.99+.269*ea(E),1.707],[M*.269*dl(E),.99+.269*ea(E),1.734],6)}for(let R=0;R<2;R++){let E=C+M*.038*R;vn(f,1315348,.013,[[E,.698,1.731],[M*.501,.812,1.668],[M*.509,1.036,1.535],[M*.291,1.091+.025*R,1.511]],10)}for(let R=0;R<5;R++)u.box(9997182,.077*M,.427+R*.037,1.748,.138,.012,.088);u.box(5854548,C,.731,1.595,.226,.245,.22);for(let R=0;R<6;R++)u.box(En,C,.624+R*.041,1.606,.262,.013,.236);f.bar(ti,.104,[C,1.034,1.564],[C,1.211,1.564],16);for(let R=0;R<16;R++){let E=R*Gu/8,I=C+.102*dl(E),U=1.564+.102*ea(E);u.bar(7893092,.008,[I,1.039,U],[I,1.215,U],5)}for(let R of[1.038,1.215])u.bar(Lr,.115,[C,R,1.564],[C,R+.021,1.564],18);for(let R=0;R<2;R++){let E=M*(.427-.114*R);vn(u,R?10583896:9926753,.04,[[E,.661,1.523],[E,.48,1.715],[E*.39,.453+.083*R,1.85],[E*.37,.645+.081*R,1.861],[C,.79,1.702],[C,.917,1.65]],22)}u.bar(7563614,.098,[C,.938,1.532],[M*.377,.937,1.877],20),jo(u,Lr,M*.377,.937,1.877,.092,.092,.012),f.bar(ti,.084,[M*.377,.937,1.86],[M*.377,.937,1.881],20),vn(u,En,.034,[[M*.565,.795,1.345],[M*.531,.684,1.7],[M*.391,.463,1.941],[M*.27,.441,1.958],[0,.441,1.954]],13),u.bar(En,.035,[M*.48,.503,1.341],[M*.34,.442,1.944]),vn(u,Lr,.028,[[M*.475,.588,1.822],[M*.362,.767,1.913],[M*.281,.79,1.925],[0,.79,1.932]],12),u.bar(ji,.023,[M*.32,.791,1.925],[M*.359,.44,1.944]);for(let R=0;R<3;R++)u.bar(En,.013,[M*.44,.505+R*.11,1.681],[M*.44,.515+R*.11,1.71],6)}for(let[M,C]of[[c,i===0?s:r],[u,t],[f,n],[p,r],[d,a],[x,o]]){let R=M.finish(C);R.castShadow=M!==x&&M!==p,l.add(R)}return l}function Q0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new wt,u=e(),f=e(),p=e(),d=e(),x=e(),y=[12290396,3487805,15066335,12529691,15789798][i],g=[15255444,7567745,14276816,15556155,13750474][i],h=4472891,b=9733752,w=1053207,m=461068,v=1976886,_=i===1||i===3?1.37:1.327,{cos:A,sin:T,PI:S,abs:M}=Math,C=(ne,H,z)=>ne+(H-ne)*z,R=(ne,H,z)=>ne.map((se,pe)=>C(se,H[pe],z));function E(ne,H,z,se,pe=7){for(let xe=1;xe<se.length;xe++)ne.bar(H,z,se[xe-1],se[xe],pe)}function I(ne,H,z,se=!1){let pe=z[0].length,xe=[];for(let le=1;le<z.length;le++)for(let P=1;P<pe;P++){let he=le*pe+P,me=he-pe;xe.push(me-1,he-1,he,me-1,he,me)}let Ne=new ht;Ne.setAttribute("position",new st(z.flat(2),3)),Ne.setIndex(se?xe.reverse():xe),Ne.computeVertexNormals(),ne.put(Ne,H,0,0,0)}function U(ne,H,...z){let se=new ht,pe=[];for(let xe=2;xe<z.length;xe++)pe.push(...z[0],...z[xe-1],...z[xe]);se.setAttribute("position",new st(pe,3)),se.computeVertexNormals(),ne.put(se,H,0,0,0)}function B(ne,H,z,se,pe=!1){let xe=z[0].map((le,P)=>new xi(z.map(he=>new k(...he[P])),!1,"catmullrom",.37)),Ne=Array.from({length:se+1},(le,P)=>xe.map(he=>he.getPoint(P/se).toArray()));return I(ne,H,Ne,pe),Ne}function K(ne,H,z,se,pe,xe=14){ne.bar(H,pe,z,se,xe)}function V(ne,H,z,se,pe,xe,Ne=8){K(ne,H,[z,se,pe],[z,se,pe+Math.sign(pe)*.009],xe,Ne)}p.box(w,0,.696,.048,1.31,.418,3.38),p.box(2500394,0,.47,.015,1.19,.079,3.16),p.box(m,0,.975,.08,1.45,.31,1.88);let fe=ne=>1.984-.119*ne*ne,X=ne=>ne<.22?.931:ne<.43?.931-(ne-.22)*.46:.835+(ne-.43)*.24,re=ne=>1.218+.047*Math.exp(-110*(ne-.71)**2)-.126*Math.max(0,ne-.8)*3.8,oe=e();for(let ne=-15;ne<=15;ne++){let H=ne*.059;for(let z=0;z<7;z++){let se=.825+.051*z,pe=H+.0295*(z%2);if(M(pe)>.949||se<X(M(pe))+.023||se>re(M(pe))-.018)continue;let xe=Array.from({length:7},(Ne,le)=>{let P=(le+.5)*S/3,he=pe+.033*A(P);return[he,se+.032*T(P),fe(he)-.008]});E(oe,5460307,.0029,xe.slice(0,4),4)}}let te=.133;for(let ne of[-1,1]){let Ne=function(Z,j,ge,ke,ze,De){return B(Z,j,xe.slice(ge,ke+1).map(Xe=>Xe.slice(ze,De+1)),(ke-ge)*5,ne<0)},H=(Z,j,ge)=>[ne*Z,j,ge],z=(Z,j,...ge)=>U(Z,j,...ge.map(([ke,ze,De])=>H(ke,ze,De))),se=(Z,j,ge,ke)=>B(Z,j,ge.map(ze=>ze.map(De=>H(...De))),ke,ne<0),pe=(Z,j,ge,...ke)=>E(Z,j,ge,ke.map(ze=>H(...ze))),xe=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([Z,j,ge,ke,ze,De],Xe)=>{let $=Xe===0?.18:Xe===14?-.06:0,Le=H(0,j,Z),D=H(ge,ke,Z+$*.48),Y=H(ze,De,Z+$),F=R(Le,D,.61);F[1]+=.008;let W=R(D,Y,.43);return W[1]+=Xe>4&&Xe<12?.038:.008,[Le,F,D,W,Y]});Ne(u,y,0,4,0,2),Ne(u,y,0,4,2,4);let le=Ne(x,v,4,7,0,4);Ne(u,y,7,10,0,2);let P=Ne(x,v,7,10,2,4);Ne(u,y,10,14,0,4),E(f,h,.011,[...le,...P.slice(1)].map(Z=>Z.at(-1))),E(f,w,.018,xe[7].slice(2)),E(f,w,.025,xe.slice(7,11).map(Z=>Z[2])),E(f,g,.009,xe.slice(7,11).map(Z=>Z[2].map((j,ge)=>ge===1?j+.019:j)));for(let Z=0;Z<3;Z++){let j=1.087+Z*.026,ge=-1.47+Z*.111;pe(p,w,.014,[.111,j,ge],[.288,j+.005,ge])}z(x,m,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let Z=0;Z<8;Z++){let j=.823+Z*.101,ge=1.506-(j-.823)*.259;pe(f,h,.014,[.126,ge,j],[.343+Z*.019,ge-.01,j+.02])}let he=se(u,y,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);I(u,y,he.map(([Z])=>{let j=Z[2],ge=xe.findIndex(Xe=>Xe[4][2]>=j),ke=ge<0?xe.length-1:Math.max(1,ge),ze=xe[ke-1][4],De=xe[ke][4];return[R(ze,De,(j-ze[2])/(De[2]-ze[2])),Z]}),ne>0);let me=he.map(Z=>Z[2]);E(f,g,.009,me),I(u,2499361,me.map(([Z,j,ge])=>[[Z,j,ge],[Z-ne*.032,j-.028,ge],[Z-ne*.106,j-.036,ge]]),ne<0);for(let Z of[-1,1]){p.box(w,ne*.53,.748,Z*_,.16,.363,.771),pe(f,h,.021,[.584,.87,Z*_-.33],[.59,1.065,Z*_],[.582,.87,Z*_+.33]),pe(f,9010019,.021,[.597,.999,Z*_],[.595,1.196,Z*_]);for(let j=0;j<3;j++)pe(f,i===2?b:14127647,.013,[.527,1.036+j*.043,Z*_],[.604,1.042+j*.043,Z*_+.059],[.665,1.05+j*.043,Z*_])}let Re=[.953,1.078,-.643],Se=[.964,1.144,.02],Ie=[.996,1.191,.677],Me=[.885,.626,-.713],Ce=[.929,.689,.526],Qe=[.891,.572,.726],tt=[.938,1.068,.24],O=[.922,.728,-.21];z(u,y,Re,Se,tt,O,Me),z(u,y,Se,Ie,tt),z(u,y,Ie,Qe,Ce),z(u,2434086,Me,O,Ce,Qe),z(u,y,Re,Me,[.698,.615,-.729],[.679,1.101,-.714]),z(u,y,Ie,[.664,1.157,.745],[.644,.596,.698],Qe);let L=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],Q=[tt,Ie,Ce,O];for(let Z=0;Z<4;Z++)z(u,Z===3?3749945:2368553,Q[Z],Q[(Z+1)%4],L[(Z+1)%4],L[Z]);z(x,m,...L);for(let Z=0;Z<4;Z++)pe(f,h,.009,[.777,.819+Z*.048,.23+Z*.023],[.775,.819+Z*.048,.495+Z*.021]);z(u,w,Me,Qe,[.923,.45,.68],[.921,.458,-.692]),z(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),pe(f,h,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(b,ne*.876,.494,0,.114,.091,1.346);for(let Z=0;Z<8;Z++)f.bar(h,.014,H(.932,.498,-.611+Z*.17),H(.946,.498,-.611+Z*.17),6);pe(f,h,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let G=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let Z=0;Z<2;Z++){let j=Z?i+1:0;for(let ge of["012345","12","01643","01623","5612","05623"][j]){let[ke,ze,De,Xe]=G[ge],$=(Le,D)=>[.941+D*.026,.833+.179*D,-.425-ne*((Z-.5)*.121+(Le-.5)*.078+.026*D)];pe(p,i===1?16770232:m,.018,$(ke,ze),$(De,Xe))}}let ee=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let Z=0;Z<3;Z++){let j=ee[Z],ge=ee[Z+1];z(u,Z===0?y:2368293,j,ge,[ge[0],.668,ge[2]+.063],[j[0],.668,j[2]+.063]),pe(f,g,.008,j,ge)}let J=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];z(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),pe(p,w,.024,...J);for(let Z=0;Z<3;Z++){let j=R(J[0],J[1],Z/3+.025),ge=R(J[0],J[1],(Z+1)/3-.006);pe(d,16774623,.013,[j[0],j[1],j[2]-.032],[ge[0],ge[1],ge[2]-.032])}pe(d,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),z(u,w,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),z(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),pe(f,b,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let Z=0;Z<4;Z++)pe(f,h,.012,[Z*.081,.553,-1.953],[Z*.081,.692,-2.046]);z(u,b,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),z(u,w,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let we=[];for(let Z=0;Z<=24;Z++){let j=Z*.04,ge=fe(j);we.push([H(j,re(j),ge-.021),H(j,X(j),ge-.021)])}I(x,m,we,ne<0),E(f,h,.022,we.map(Z=>Z[1])),E(f,g,.009,we.map(Z=>Z[0]));let _e=Array.from({length:17},(Z,j)=>H(.052*j,1.154+.003*T(j*.18),fe(.052*j)+.016));E(p,4196359,.029,_e),E(d,16718603,.014,_e.map(([Z,j,ge])=>[Z,j,ge+.022])),E(d,16738387,.005,_e.map(([Z,j,ge])=>[Z,j,ge+.033]));let Te=H(.851,1.063,1.942);K(f,w,H(.851,1.063,1.84),Te,.105,28),d.put(new Ft(.073,.009,7,32),16717830,Te[0],Te[1],Te[2]+.006),f.put(new Ft(.095,.009,7,32),h,...Te),V(p,m,Te[0],Te[1],Te[2],.063,28),z(u,w,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),z(u,h,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),z(u,w,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),K(f,h,H(te,.805,1.813),H(te,.805,2.088),.104,28),K(p,m,H(te,.805,2.088),H(te,.805,2.102),.091,28),f.put(new Ft(.097,.008,7,32),b,ne*te,.805,2.1),z(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),pe(f,b,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),z(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let Z of[.286,.476,.612]){let j=1.981-Z*.081;z(u,h,[Z,.682,j],[Z,.417,j-.12],[Z,.408,1.486],[Z,.612,1.65]),pe(f,b,.011,[Z,.674,j],[Z,.412,j-.127])}for(let Z=0;Z<3;Z++)V(f,w,ne*(.079+Z*.207),.687,1.999-.013*Z,.012);z(u,b,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),V(f,h,ne*.205,.594,1.98,.019)}let be=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let ne of[-1,1])B(u,y,be.map(([H,z,se,pe])=>[[0,pe,H],[ne*(se-.028),pe-.005,H],[ne*se,pe-.024,H],[ne*(se+.022),z,H]]),12,ne<0),U(x,m,[0,1.581,0],[0,1.655,0],[ne*.14,1.65,0],[ne*.17,1.629,0],[ne*.188,1.581,0]);for(let ne=-4;ne<=4;ne++)f.box(h,ne*.029,1.61,-.003,.006,.037,.018);for(let[ne,H]of[[u,i===2?s:r],[f,t],[p,o],[oe,n],[x,l],[d,a]]){let z=ne.finish(H);z.castShadow=H!==a&&ne!==oe,c.add(z)}return c}var Jh=i=>[1.223,1.37,1.327,1.2295,1.327][i];function e1(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new wt,u=i===1||i===4,f=i===0,p=i===2,d=e(),x=e(),y=e(),g=e(),h=e(),b=e(),w=[5464426,1063218,16119803,13963809,14937846][i],m=[13168636,8974380,411851,15856107,35583][i],v=u?15398126:1384497,_=1250841,A=4277066,T=395531,S=12105130,M=1253930,C=Jh(i),{sin:R,cos:E,PI:I}=Math,U=(oe,te,be)=>oe.map((ne,H)=>ne+(te[H]-ne)*be);function B(oe,te,be,...ne){for(let H=1;H<ne.length;H++)oe.bar(te,be,ne[H-1],ne[H],7)}function K(oe,te,be,ne=!1){let H=[],z=be[0].length;for(let pe=1;pe<be.length;pe++)for(let xe=1;xe<z;xe++){let Ne=pe*z+xe;H.push(Ne-z-1,Ne-1,Ne,Ne-z-1,Ne,Ne-z)}let se=new ht;se.setAttribute("position",new st(be.flat(2),3)),se.setIndex(ne?H.reverse():H),se.computeVertexNormals(),oe.put(se,te,0,0,0)}function V(oe,te,be,ne=!1,H=4){let z=be[0].map((xe,Ne)=>new xi(be.map(le=>new k(...le[Ne])),!1,"catmullrom",.42)),se=H*(be.length-1),pe=Array.from({length:se+1},(xe,Ne)=>z.map(le=>le.getPoint(Ne/se).toArray()));return K(oe,te,pe,ne),pe}let fe=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];g.box(_,0,.762,0,1.27,.534,3.71),g.box(3093558,0,.479,0,1.2,.072,3.25),g.box(T,0,.937,.01,1.349,.344,1.676);let X=fe[0][0],re=fe[11][0];g.box(_,0,.851,X+.123,1.507,.45,.293),g.box(_,0,.91,re-.117,1.484,.572,.254),g.box(A,0,.582,X+.18,1.126,.088,.544,.18);for(let oe of[-1,1]){let te=(G,ee,J)=>[G*oe,ee,J],be=(G,ee,J,...we)=>B(G,ee,J,...we.map(_e=>te(..._e))),ne=(G,ee,J,we,_e,Te)=>K(G,ee,[[te(...J),te(...we)],[te(...Te),te(..._e)]],oe<0),H=fe.map(([G,ee,J,we,_e,Te],Z)=>{let j=Z===0?.031:Z===11?-.043:0;return[te(0,ee,G),te(J*.59,ee*.72+we*.28+.006,G),te(J,we,G+j*.46),te(J*.43+_e*.57,we*.51+Te*.49+.015,G+j*.76),te(_e,Te,G+j)]}),z=(G,ee,J,we,_e=0,Te=4)=>V(G,ee,H.slice(J,we+1).map(Z=>Z.slice(_e,Te+1)),oe<0),se=z(d,w,0,3),pe=z(y,M,3,5),xe=z(d,u?_:w,5,8,0,2),Ne=z(y,659737,5,8,2,4),le=z(y,M,8,10,0,2);z(d,u?_:w,8,10,2,4),z(d,w,10,11),B(g,_,.013,...H[3]),B(g,_,.016,...H[5].slice(0,3)),B(g,_,.012,...H[8].slice(0,3)),B(g,_,.012,...le.map(G=>G[2])),B(g,_,.02,...pe.map(G=>G[2])),B(g,_,.02,...xe.map(G=>G[2])),B(g,_,.021,...Ne[Ne.length-1]),B(g,_,.016,...Ne[8]),B(g,_,.016,...Ne.map(G=>G[2])),B(g,A,.007,...se.map(G=>G[2]));let P=(G,ee,J)=>K(d,w,[G,G.map(([we,_e,Te])=>[we,J,ee])]);if(P(H[0],X-.013,1.016),P(H[11],re+.012,u?1.12:1.057),u){let G=[...pe,...xe.slice(1),...le.slice(1)].map(ee=>ee[2]);B(g,A,.025,...G),B(b,m,.008,...G.map(([ee,J,we])=>[ee+oe*.012,J+.02,we])),be(g,A,.028,[.655,1.466,-.399],[.919,1.512,-.48]),g.box(_,oe*.933,1.517,-.482,.117,.062,.101)}else be(g,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),d.put(new xn(1,12,7).scale(.1,.056,.057),p?_:w,oe*.905,1.349,-.19),x.box(S,oe*.91,1.35,-.143,.136,.066,.012,0,-oe*.16);let he=u?.931:.847,me=u?1.32:1.17,Se=H.map(G=>G[4]).map(([G,ee,J])=>{let we=Math.abs(J)<.793?he:.635;return[[G,ee,J],te(we,ee-.06,J),te(we,.675,J),te(we-.054,.548,J)]});V(d,w,Se,oe<0,3);for(let G of[-1,1]){let ee=[],J=[],we=[],_e=u?1.62:1.45;for(let Te=0;Te<=26;Te++){let Z=_e*(2*Te/26-1),j=C*G+(.647+Math.max(0,1.327-C)*Math.max(0,G*R(Z)))*R(Z),ge=.62+.657*E(Z),ke=1.116+.046*E(Z),ze=.642+.179*E(Z),De=.702+(u?.706:.604)*E(Z);ee.push([te(ze-.043,De-.046,j),te(ze+.015,De,j),te(.946,ge+.055,j),te(ke-.027,ge+.007,j),te(ke,ge-.024,j)]),J.push([te(ke,ge-.023,j),te(ke-.007,ge-.06,j),te(ke-.066,ge-.065,j),te(.694,ge-.088,j)]),we.push(te(ke,ge-.024,j))}if(K(d,p?G<0?w:m:u?w:2106408,ee,oe<0),p&&G<0){let Te=ee.slice(1,12).map((Z,j)=>{let ge=U(Z[3],Z[4],.11),ke=U(Z[2],Z[3],.43+j*.048);return[ge,ke].map(([ze,De,Xe])=>[ze+.005*oe,De+.006,Xe-.005])});K(b,m,Te,oe<0)}K(d,T,J,oe<0),B(g,_,.011,...we);for(let Te=3;Te<25;Te+=5){let[Z,j,ge]=we[Te];x.bar(S,.009,[Z-.01*oe,j,ge],[Z+.005*oe,j,ge],6)}}let Ie=(G,ee,J=0)=>[he+J+.025*(ee-.646),ee,G];ne(d,w,Ie(-.764,.645),Ie(.763,.645),Ie(.763,me),Ie(-.764,me));let Me=(G,ee,J,we,_e,Te)=>{ne(b,G,Ie(ee,J,.006),Ie(ee+Te,J,.006),Ie(we+Te,_e,.006),Ie(we,_e,.006))};if(u){for(let G=0;G<3;G++){let ee=-.353+.088*G;Me(G===2?v:m,ee,.686,ee+.192,1.244,.057),Me(G===0?v:m,ee+.539,.774,ee+.67,1.112,.054)}ne(b,m,Ie(-.255,.757,.009),Ie(.217,.907,.009),Ie(.245,1.007,.009),Ie(-.214,.866,.009)),ne(b,v,Ie(.218,1.013,.009),Ie(.742,1.187,.009),Ie(.742,1.234,.009),Ie(.216,1.068,.009)),be(g,T,.013,Ie(-.524,1.304,.015),Ie(-.476,.671,.015),Ie(.614,.671,.015),Ie(.567,1.323,.015))}else if(p){ne(b,m,Ie(-.71,.658,.01),Ie(.72,.658,.01),Ie(.72,.974,.01),Ie(-.71,.775,.01)),Me(m,.301,.793,.609,1.169,.149),Me(6471423,.236,.819,.526,1.169,.022),be(g,T,.007,Ie(.59,1.17,.013),Ie(.58,.676,.013),Ie(-.517,.676,.013),Ie(-.52,1.163,.013));for(let G=0;G<2;G++){let ee=(we,_e)=>Ie(-.23-oe*(we+(G-.5)*.169+.024*_e),1.003+_e*.106,.018),J=(we,_e)=>[[-we,-_e*.67],[-we,_e*.67],[-we*.53,_e],[we*.53,_e],[we,_e*.67],[we,-_e*.67],[we*.53,-_e],[-we*.53,-_e],[-we,-_e*.67]].map(([Te,Z])=>ee(Te,G?.395+.606*Z:Z));K(b,T,[J(.071,1),J(.04,G?.55:.734)].map(we=>we.map(_e=>te(..._e)))),G&&ne(b,T,ee(.035,.171),ee(.071,.171),ee(.017,-1),ee(-.022,-1))}g.box(T,oe*.486,1.715,.176,.044,.121,.16),ne(b,m,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),ne(b,m,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Me(m,-.394,.659,-.067,1.172,.198),Me(v,-.172,.659,.155,1.172,.039);for(let G=0;G<4;G++)Me(T,-.702+G*.056,.73,-.643+G*.056,1.071,.036);be(g,T,.01,Ie(.616,1.2,.014),Ie(.615,.67,.014),Ie(-.504,.67,.014))}g.box(_,oe*(he+.018),me-.063,.47,.026,.034,.153),be(g,_,.049,[he,.58,-.708],[he,.58,.707]),be(x,S,.014,[he+.04,.574,-.695],[he+.04,.574,.695]);let Ce=X-.047,Qe=u?1.102:1.056,tt=u?.626:.884,O=u?.178:.135,Q=(u?[[.042,Qe-.055],[.124,Qe],[.323,Qe-.013],[.388,Qe-.096],[.319,tt+.054],[.226,tt],[.078,tt+.036]]:[[.028,Qe-.023],[.088,Qe],[.281,Qe-.014],[.294,Qe-.06],[.266,tt+.016],[.106,tt],[.031,tt+.037]]).map(([G,ee])=>te(G,ee,Ce));Q.push(Q[0]),K(d,T,[Q,Q.map(()=>te(O,(Qe+tt)/2,Ce-.002))]),B(p?b:x,p?m:u?A:S,u||p?.02:.011,...Q);for(let G=0;G<7;G++){let ee=.07+G*(u?.041:.032);be(g,u?_:A,.007,[ee,tt+.036,Ce-.006],[ee,Qe-.025,Ce-.006])}if(u){be(h,12124159,.016,[.433,1.092,Ce],[.78,1.122,X-.017],[.88,1.165,-1.886]),be(h,m,.008,[.462,1.063,Ce],[.781,1.09,X-.017]),be(g,_,.027,[.39,.668,Ce],[.725,.737,Ce],[.864,1.044,-1.928]);for(let G=0;G<3;G++)be(g,A,.013,[.473,.766+G*.052,Ce],[.689,.824+G*.052,Ce])}else if(p){ne(b,T,[.313,.917,Ce-.012],[.715,.924,Ce+.006],[.796,1.084,Ce+.052],[.34,1.047,Ce-.01]),g.box(T,oe*.529,.985,Ce,.378,.118,.036);for(let J of[.428,.588])x.bar(A,.043,te(J,.997,Ce-.022),te(J,.997,Ce-.027),20),g.bar(M,.032,te(J,.997,Ce-.028),te(J,.997,Ce-.031),16),h.bar(16773066,.012,te(J,.997,Ce-.032),te(J,.997,Ce-.033),12);for(let J of[.354,.515])be(h,16755466,.014,[J,1.005,Ce-.036],[J+.04,.956,Ce-.036],[J+.112,.961,Ce-.036],[J+.166,1.024,Ce-.036]);be(h,16759066,.009,[.34,1.017,Ce-.036],[.569,1.027,Ce-.036],[.732,1.041,Ce-.036]);let G=[[0,Ce-.056,.83,.584],[.46,Ce-.053,.849,.584],[.74,Ce-.029,.884,.598],[.87,Ce+.008,.922,.605],[1.013,Ce+.061,.979,.639],[1.12,Ce+.134,1.015,.703]],ee=G.map(([J,we,_e,Te])=>[te(J,_e+.023,we+.084),te(J,_e,we),te(J,_e-.057,we-.016),te(J,_e-.079,we+.014)]);V(d,w,ee,oe<0),V(d,w,G.slice(3).map(([J,we,_e,Te])=>[te(J,_e-.05,we-.006),te(J,Te+.041,we-.008),te(J,Te,we-.025)]),oe<0),V(g,T,G.map(([J,we,_e,Te])=>[te(J,Te+.035,we+.074),te(J,Te+.031,we-.056),te(J,Te,we-.055),te(J,Te,we+.13)]),oe<0),ne(b,T,[.514,.6,Ce-.021],[.873,.628,Ce+.001],[.867,.865,Ce+.015],[.548,.796,Ce-.02]);for(let J=0;J<8;J++)g.box(_,oe*(.589+.027*J),.713,Ce-.022,.01,.15,.012);be(b,m,.017,[0,1.085,X-.012],[.29,1.084,X-.012],[.714,1.102,X+.028],[.88,1.149,X+.147]);for(let J of[.278,.578])x.bar(S,.017,te(J,1.161,-1.811),te(J,1.177,-1.811),14);d.box(w,oe*.516,.701,X-.057,.058,.23,.099,0,0,oe*.126),d.box(w,oe*.851,.718,X-.057,.065,.246,.108,0,-oe*.22,-oe*.09),g.box(T,oe*.245,.712,X-.051,.489,.166,.02);for(let J=0;J<4;J++)g.box(A,oe*.249,.65+.033*J,X-.067,.391,.01,.014);be(b,m,.024,[.713,.868,Ce-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{V(d,w,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([G,ee])=>{let J=X+.317-ee;return[te(G,.903,J+.031),te(G,.88,J),te(G,.853,J+.01),te(G,.848,J+.067)]}),oe<0),g.box(T,oe*.525,.985,X-.036,.395,.157,.073);for(let G of[.444,.596])g.bar(A,.067,te(G,.989,Ce),te(G,.989,Ce-.034),18),h.put(new Ft(.048,.008,5,22),16773070,oe*G,.989,Ce-.037),h.bar(16774374,.022,te(G,.989,Ce-.034),te(G,.989,Ce-.039),12);h.box(16756524,oe*.697,.984,Ce-.027,.025,.082,.014),be(g,_,.024,[.133,.675,Ce],[.733,.7,Ce]);for(let G=0;G<3;G++)be(g,A,.008,[.13,.75+G*.036,Ce],[.666,.75+G*.036,Ce])}if(p||be(x,S,.023,[.498,.533,X+.386],[.599,.634,X-.044],[.764,.684,X-.038]),u){g.box(T,oe*.558,.704,2.006,.228,.109,.065);for(let G of[.684,.715])be(x,S,.006,[.47,G,2.041],[.646,G,2.041]);h.box(11726591,oe*.558,.739,2.041,.17,.008,.007)}else if(p)for(let G of[.487,.629])g.bar(T,.069,te(G,.714,1.858),te(G,.714,2.016),24),x.bar(S,.065,te(G,.714,2.015),te(G,.714,2.035),24),g.bar(T,.052,te(G,.714,2.035),te(G,.714,2.041),24);else be(g,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),be(x,S,.088,[.558,.714,1.931],[.558,.714,2.035]),be(g,T,.07,[.558,.714,2.03],[.558,.714,2.041]);g.put(new Ft(.052,.014,6,14),16007439,oe*.331,.55,1.974);for(let G of[.074,.224,.369])g.box(_,G*oe,.528,1.819,.027,.133,.342,-.15);if(u){let G=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];be(g,_,.066,...G),be(h,16720392,.019,...G.map(([ee,J,we])=>[ee,J,we+.065])),be(h,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let ee=0;ee<5;ee++)be(g,A,.015,[.084,.792+ee*.063,2.014],[.603,.815+ee*.063,2.014]);be(x,m,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),be(g,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(p)g.box(T,oe*.566,1.081,1.93,.468,.159,.037),ne(b,T,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),be(h,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),be(h,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),be(h,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),be(d,w,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),be(h,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),g.box(_,oe*.422,1.707,.107,.052,.112,.094);else if(g.bar(T,.121,te(.63,1.075,1.83),te(.63,1.075,1.934),24),h.put(new Ft(.088,.019,6,24),16718089,oe*.63,1.075,1.943),h.box(16760183,oe*.63,1.074,1.947,.104,.017,.013),!f){for(let ee=0;ee<4;ee++)g.box(A,oe*.214,.809+.046*ee,1.924,.419,.012,.021);be(d,w,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(be(g,A,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),g.box(_,oe*.913,1.554,1.881,.032,.145,.21,-.095),be(g,A,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){be(g,A,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),be(g,A,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let ee of[.189,.784])be(g,A,.031,[.467,1.659,ee],[.467,1.795,ee]);for(let ee of[1.79,1.931])be(g,_,.02,[.642,ee,.061],[.642,ee,.944]);for(let ee of[.061,.33,.65,.944])be(g,_,.017,[.642,1.794,ee],[.642,1.932,ee]);g.box(6119492,.295*oe,1.977,.521,.542,.342,.664),g.box(3159597,.295*oe,2.086,.521,.558,.035,.688);for(let ee of[.103,.263,.423])g.box(_,ee*oe,1.972,.521,.04,.367,.682);for(let ee of[.241,.74])g.box(_,.298*oe,1.974,ee,.555,.37,.038);for(let ee of[.324,.63])g.box(S,.581*oe,2.078,ee,.017,.074,.051)}}}if(p){g.box(T,0,1.79,.108,1.198,.114,.139);for(let oe=-6;oe<=6;oe++)x.bar(S,.042,[oe*.086,1.79,.03],[oe*.086,1.79,.041],10),h.bar(14809087,.033,[oe*.086,1.79,.021],[oe*.086,1.79,.031],10);g.box(_,0,1.256,-.86,.667,.095,.611,.127),g.box(T,0,1.308,-1.168,.59,.065,.022),d.box(m,0,1.007,1.908,.683,.267,.058),g.box(T,0,.995,1.956,.598,.164,.034);for(let oe=-1;oe<=1;oe++)x.box(A,0,.995+oe*.041,1.978,.559,.009,.009)}if(u||(g.box(_,0,1.564,1.886,1.821,.045,.202,-.1),d.box(p?m:w,0,1.568,1.98,1.808,.042,.027),h.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let oe=l(3355444,!1,1,0);oe.rotation.y=-I/2,oe.position.set(0,1.004,2.028),c.add(oe);for(let te of[1.79,1.931])for(let be of[.061,.944])g.bar(_,.019,[-.649,te,be],[.649,te,be]);g.box(_,0,1.853,.027,1.236,.098,.059);for(let te=-10;te<=10;te++)h.box(16772286,te*.054,1.858,-.004,.041,.053,.014)}for(let[oe,te]of[[g,n],[d,r],[x,t],[y,a],[h,o],[b,r]]){let be=oe.finish(te);be.castShadow=te!==o,be.receiveShadow=te!==o,p&&(be.scale.y=.927),c.add(be)}return c}var{sin:zs,cos:Wu,PI:t1,min:uS,max:hr}=Math,Xu=k,n_=new Xu(0,1,0);function i_(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(n_,n.normalize())}var n1=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function i1(i,e,t){let n=new Xu,r=new Xu,s=new Xu,o=0,a=0,l=0,c=0,u=0,f=0,p,d=0,x=0,y=0;return(g,h)=>{if(!h&&p!==void 0)return;let b=n1[g.suspension]||n1[0],w=p===void 0||g.s<p-4||g.s>p+22;w&&(o=a=l=c=u=f=y=0,d=g.v,x=g.vy);let m=Oe(h,0,.075),v=zs(g.yaw),_=Wu(g.yaw),A=zs(g.pitch),T=Wu(g.pitch),S=zs(g.roll),M=Wu(g.roll),C=Oe((g.v-d)/Math.max(.001,m),-29,23),R=Oe((g.vy-x)/hr(.001,m),-10,24);d=g.v,x=g.vy,p=g.s;let E=M*_-S*A*v,I=-S*A*_-M*v,U=S*T,B=-S*_-M*A*v,K=-M*A*_+S*v,V=M*T,fe=0,X=0,re=0;for(let le of e){let P=le.d*.931,he=le.z;le.baseX=g.x-he*T*v,le.baseS=g.s-he*T*_;let me=le.baseX+P*E+t*B,Re=le.baseS+P*I+t*K,Se=(Pe(me+.22,Re)-Pe(me-.22,Re))/.44,Ie=(Pe(me,Re+.22)-Pe(me,Re-.22))/.44;le.radiusY=t/Math.sqrt(1+Se*Se+Ie*Ie),le.baseX+=Se*le.radiusY,le.baseS+=Ie*le.radiusY;let Me=Pe(me+Se*le.radiusY,Re+Ie*le.radiusY);le.axisY=hr(.55,V-Se*B-Ie*K),le.axisX=U-Se*E-Ie*I,le.ground=(Me-g.y+le.radiusY+he*A-P*U-t*V)/le.axisY,le.bump=he<0?b.front:b.rear,le.contact??={x:0,s:0,y:0,gap:0,load:0};let Ce=Oe(g.v/14,0,1)*(.019*zs(Re*.438+me*.63)+.012*zs(Re*.882-me*1.27)),Qe=le.ground+Ce;he<0?fe+=Qe*.5:X+=Qe*.5,re+=Qe*le.d*.25}let oe=Oe(1-g.air*9,0,1),be=Oe((fe-X)*.32,-.155,.155)*oe+C*.00164*oe,ne=Oe(re*.8+g.steer*Oe(g.v*.003,0,.103),-.16,.16)*oe,H=Oe((fe+X)*.47-R*.00275,-.071,.105)*oe;!w&&g.land>y+.06&&(a-=g.land*(5.25+7*b.ride),c+=Oe(fe-X,-.3,.3)*g.land*3),y=g.land;let z=Math.max(1,Math.ceil(m*180)),se=m/z;for(let le=0;le<z;le++)a+=((H-o)*b.rate-a*b.damping)*se,o+=a*se,c+=((be-l)*205-c*(14+b.damping*.42))*se,l+=c*se,f+=((ne-u)*146-f*(10+b.damping*.39))*se,u+=f*se;let pe=-.3,xe=-.3;for(let le of e){le.bias=le.d*.93*zs(u)*Wu(l)-le.z*zs(l);let P=le.ground-le.bias-le.bump;le.z<0?pe=hr(pe,P):xe=hr(xe,P)}let Ne=hr(pe,xe);if(o<Ne&&(o=Math.min(.33,Ne),a<0)){let le=Oe((xe-pe)/.14,-1,1);c+=a*le*.56/Math.abs(e[0].z),a*=.62*Math.abs(le)-.13}i.position.y=o+b.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let le of e){let{w:P,d:he,z:me,lower:Re,upper:Se,spring:Ie,sleeve:Me,blade:Ce}=le,Qe=o+le.bias,tt=Oe(le.ground-Qe,-b.drop,le.bump)-b.ride,O=Math.sqrt(hr(.18,.682**2+.068**2-(tt-.068)**2)),L=he*(O-.682)*le.axisX/le.axisY,Q=Oe(le.ground-Qe-L,-b.drop,le.bump);w&&(le.stroke=Q,le.rate=0,le.spin=0);let G=le.stroke;for(let ze=0;ze<z;ze++)if(le.rate+=((-b.drop-le.stroke)*404-le.rate*b.shock)*se,le.stroke+=se*le.rate,le.stroke<=Q){le.stroke=Q,le.rate=Oe((Q-G)/hr(.001,m),-3,0);break}let ee=le.stroke-b.ride,J=he*(.931+Math.sqrt(hr(.18,.682**2+.068**2-(ee-.068)**2))-.682),we=t+Qe+le.stroke,_e=le.contact;_e.x=le.baseX+J*E+we*B,_e.s=le.baseS+J*I+we*K,_e.y=Pe(_e.x,_e.s),_e.gap=hr(0,g.y+J*U+we*V-me*A-le.radiusY-_e.y);let Te=(le.stroke-G)/hr(.001,m),Z=1+le.stroke*2.6+Te*.124;_e.load=Oe(Z,.03,2.15)*Oe(1-_e.gap/.018,0,1),le.spin=(le.spin-he*g.v*m/t)%(2*t1),P.position.set(J,we,me),P.rotation.set(le.spin,(he<0?t1:0)+(me<0?-g.steer*.37:0),he*ee*.196,"ZYX");let j=(ze,De,Xe,$,Le,D,Y,F=!1)=>{n.set(he*De,Xe,$).applyMatrix4(i.matrix),r.set(J-he*Le,we+D,me+Y),i_(ze,n,r,s,F)};j(Re,.159,.462,me,.09,-.054,0),j(Se,.291,.646,me,.128,.083,0),Ce&&j(Ce,.555,.497,.417,.119,-.066,.048);let ge=me<0?-1:1,ke=me<0?1.043:1.167;j(Ie,.596,ke,me+ge*.136,.194,-.036,ge*.114),j(Me,.596,ke,me+ge*.136,.194,-.036,ge*.114,!0)}}}function na(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new ht,c=0;for(let u=0;u<i.length;++u){let f=i[u],p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let x=0;x<d.count;++x)f.push(d.getX(x)+u);u+=i[p].attributes.position.count}l.setIndex(f)}for(let u in s){let f=r1(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){let d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][p]);let x=r1(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function r1(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new dt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let p=0,d=u.count;p<d;p++)for(let x=0;x<t;x++){let y=u.getComponent(p,x);a.setComponent(p+f,x,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var gt=2106155,qt=1053979,ml=10266030,is=16774607,rs=k,gl=new xt({vertexColors:!0,roughness:.58,metalness:.13}),qu=new Ct({vertexColors:!0});function Gt(){let i=[];function e(s,o,a,l,c,u=0,f=0,p=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(p),s.translate(a,l,c);let d=new $e(o),x=new Float32Array(s.attributes.position.count*3);for(let y=0;y<x.length;y+=3)d.toArray(x,y);s.setAttribute("color",new dt(x,3)),i.push(s)}function t(s,o,a,l,c,u,f,...p){e(new un(c,u,f),s,o,a,l,...p)}function n(s,o,a,l,c=7,u=o){let f=new rs(...l).sub(new rs(...a));e(new lr(u,o,f.length(),c),s,...a.map((p,d)=>(p+l[d])/2),new Qt().setFromUnitVectors(new rs(0,1,0),f.normalize()))}function r(s=gl){let o=new ot(na(i),s);return o.castShadow=s===gl,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var Kh=new Map,$h=new Map,a1=["07","21","46","13","88"],dr=new xt({vertexColors:!0,metalness:.72,roughness:.243}),l1=new xt({vertexColors:!0,side:Pt,roughness:.208,metalness:.28}),nd=new xt({vertexColors:!0,roughness:.94});var Mn=2369322,nt=4933961,ra=1184535,Yt=12105391,{PI:St,sin:Zt,cos:Cn}=Math,ia={value:null};function r_(i){if(ia.value&&(!i||ia.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=Yu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,u=(t()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=sr,n.colorSpace=Ki,ia.value?.dispose(),ia.value=n}function sa(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}dr.onBeforeCompile=i=>sa(i,".95");function vl(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=ia,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===l1||i===dr||i===gl)&&sa(n,(i===gl?".39":i===dr?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var id=vl(gl,.76),c1=vl(dr,.58),u1=vl(l1,.69),s_=vl(dr,.93),xl=vl(new xt({vertexColors:!0,side:Pt,metalness:.83,roughness:.187}),.24),o_=xl.onBeforeCompile;xl.onBeforeCompile=i=>{o_(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var td=new xt({vertexColors:!0,metalness:.21,roughness:.24});td.onBeforeCompile=i=>{sa(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function ks(i,e,t){let n=e.finish(t);return n.castShadow=t!==qu,i.add(n),n}function Mt(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new ht;r.setAttribute("position",new st(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function Yu(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new An(n);return r.colorSpace=Ut,r.anisotropy=4,r}function s1(i,e,t,n,r,s,o,a=0,l=0){let c=new ot(new Wt(s,o),new xt({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>sa(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function a_(i,e){let t="#"+e.toString(16).padStart(6,"0");return Yu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,p,d,x,y,g=y)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,p),n.lineTo(f+d,p-x),n.lineTo(f+d+g,p-x),n.lineTo(f+y,p),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(a1[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(ms[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*St),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*St),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,p=a()*s;n.beginPath(),n.moveTo(f,p),n.lineTo(f+a()**4*133,p-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var jh,f1=nd.clone();f1.onBeforeCompile=i=>{jh||(jh=Yu(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(St)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(St/36)})),i.uniforms.tireArtwork={value:jh},i.uniforms.raidWearMap=ia,i.vertexShader=`varying vec3 vTire;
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
 `)};function l_(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(y,g)=>i.put(new Yi(g.map(([h,b])=>new He(b,h)),o),y,0,0,0,0,0,-St/2),f=(y,g,h,b,w=0,m=0,v=8)=>{let _=m*Cn(w),A=m*Zt(w);i.bar(y,g,[h,_,A],[b,_,A],v)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let p=e?5:t?12:8,d=e?12302512:t?11118498:1579292,x=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let y=0;y<p;y++){let g=y*St*2/p,h=Cn(g),b=Zt(g),w=(m,v,_)=>[v,m*h-_*b,m*b+_*h];for(let m=1;m<x.length;m++){let[v,_,A]=x[m-1],[T,S,M]=x[m];if(Mt(i,d,w(v,_,-A),w(T,S,-M),w(T,S,M),w(v,_,A)),!!n)for(let C of[-1,1]){let R=[w(v,_,A*C),w(T,S,M*C),w(T,S-.008,(M+.006)*C),w(v,_-.008,(A+.006)*C)],E=[R[3],R[2],w(T,S-.039,M*C),w(v,_-.039,A*C)];Mt(i,e?a:t?13420997:l,...C>0?R:R.reverse()),Mt(i,l,...C>0?E:E.reverse())}}n&&e&&Mt(i,l,w(.094,.114,-.005),w(.18,.146,-.004),w(.219,.147,0),w(.18,.146,.004),w(.094,.114,.005))}if(f(d,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(t?a:c,.031,.14,.148,0,0,n?20:10),n){let y=e?5:6;for(let g=0;g<y;g++){let h=(g+.5)*2*St/y;f(c,.012,.108,.128,h,.053,8),f(a,.008,.128,.139,h,.053,6)}for(let g=0;g<24;g++){let h=g*St/12;f(c,.005,.061,.062,h,s*.785,6)}}if(!e)for(let y=0;y<(n?24:12);y++){let g=y*2*St/(n?24:12);f(l,.008,.151,.156,g,.19,6),n&&f(a,.0055,.156,.161,g,.19,6)}}function rd(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(Kh.has(o))return Kh.get(o).clone();let a=new wt,l=Gt(),c=Gt(),u=Gt(),f=r?.244:.196,p=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new Yi(p.map(v=>new He(...v)),e?48:24),2697001,0,0,0,0,0,-St/2);let d=(v,_,A)=>{let T=[],S=v.length;for(let E of[0,1])for(let[I,U]of v){let B=E?.87:1.04;I=_+(I-_)*B,U=A+(U-A)*B;let K=.448-.86*Math.max(0,Math.abs(I)-.027)**2-5*Math.max(0,I-.109)**2-.041*(1-E);T.push(I,K*Cn(U/.44),K*Zt(U/.44))}let M=new ht,C=[];for(let E=0;E<S;E++){let I=(E+1)%S;C.push(E,I,S+I,E,S+I,S+E),E>1&&C.push(S,S+E-1,S+E)}M.setAttribute("position",new st(T,3)),M.setIndex(C);let R=M.toNonIndexed();return R.computeVertexNormals(),R},x=d(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),y=d(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),g=d([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),h=r?e?32:23:t===1?e?28:20:e?30:21;for(let v=0;v<h;v++){let _=v*2*St/h;for(let A of[-1,1]){let T=_+(A===1?0:St/h),S=(M,C,R)=>{let E=new Qt().setFromEuler(new Tn(R,A<0?St:0,0));u.put(M.clone(),C,0,0,0,E)};S(x,v%4===1?5260859:4340791,T),S(y,4209462,T+.058*A),e&&!(v%2)&&S(g,3617325,T-.035*A),(e||!(v%3))&&u.box(3552047,.153*A,.362*Cn(T),.362*Zt(T),.018,t===1?.092:.068,t===1?.046:.032,T)}}if(t)l_(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new Ft(.161,.009,6,36),1578777,.122,0,0,0,St/2),c.put(new Ft(.183,.013,6,36),3486258,.138,0,0,0,St/2),c.put(new Ft(.202,.006,6,44),Yt,.152,0,0,0,St/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(ra,.094,[.096,0,0],[.125,0,0],16),c.bar(Yt,.048,[.125,0,0],[.162,0,0],12);for(let v=0;v<10;v++){let _=v*St/5;if(c.box(4472376,.124,.13*Cn(_),.13*Zt(_),.043,.134,.033,_),!!e){c.box(10062969,.147,.12*Cn(_),.12*Zt(_),.007,.111,.009,_),c.bar(ra,.01,[.097,.121*Cn(_+.29),.121*Zt(_+.29)],[.102,.121*Cn(_+.29),.121*Zt(_+.29)],7);for(let A of[0,.5]){let T=_+A*St/5;c.bar(14931911,.007,[.151,.196*Cn(T),.196*Zt(T)],[.164,.196*Cn(T),.196*Zt(T)],5)}}}if(c.put(new Ft(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,St/2),e){l.put(new Ft(.26,.006,4,36),6641740,.149,0,0,0,St/2),l.put(new Ft(.32,.005,4,36),5984840,.155,0,0,0,St/2);for(let v=0;v<6;v++){let _=v*St/3;c.bar(14538185,.011,[.126,.071*Cn(_),.071*Zt(_)],[.151,.071*Cn(_),.071*Zt(_)],6)}}}let b=ks(a,l,f1),w=u.finish(nd),m=b.geometry;return b.geometry=na([m,w.geometry]),m.dispose(),w.geometry.dispose(),ks(a,c,dr),Kh.set(o,a),a.clone()}function o1(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[x,y,g,h,b,w]of u){let m=(M,C)=>[M*r,C,x],v=l?(x-.574)/1.153:-x-.753,_=(M,C)=>m(h+(y-h)*M,b+(g-b)*M+C),A=.27+.32*v,T=.11-.083*v,S=[m(h,b),_(A-T,.023),_(A,.028),_(A+.036,.033),_(.721,.033),m(y-.044,g+.008),m(y-.016,g-.006),m(y+.002,g-.033),m(y+.006,w+.036),m(y+.003,w),m(y-.036,w-.012),m(h-.015,w-.014)];if(f){let M=[s,gt,o===2?nt:16378313,s,s,s,s,Mn,qt,gt,qt,gt];for(let C=0;C<S.length;C++){let R=(C+1)%S.length;Mt(i,M[C],f[C],S[C],S[R],f[R])}e.bar(nt,.011,f[9],S[9],6),e.bar(o===2?Yt:16444624,.005,f[7],S[7],5),(l||v<.87)&&e.bar(nt,.007,f[4],S[4],6)}else Mt(i,Mn,...S);if(e.bar(Yt,.01,m(y-.006,w+.032),m(y+.012,w+.032),6),v>.16&&v<.94){let[M,C,R]=S[4];e.bar(ra,.016,[M,C-.004,R],[M,C+.003,R],9),e.bar(Yt,.009,[M,C+.002,R],[M,C+.009,R],6)}f=S}if(Mt(i,s,...f),!l){Mt(i,qt,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let p=1.754;Mt(i,gt,[r*.462,1.209,p],[r*.77,1.253,p],[r*.961,1.231,p],[r*.922,1.092,p],[r*.682,1.029,p],[r*.46,1.107,p]),t.box(qt,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let d=(x,y,g,h,b=.014,w=16720138)=>n.bar(w,b,[x*r,y,p+.01],[g*r,h,p+.01],7);if(d(.542,1.169,.898,1.202,.019),d(.898,1.202,.881,1.129,.018),a)d(.881,1.128,.716,1.077);else for(let x=0;x<4;x++)d(.65+.054*x,1.106+.005*x,.69+.054*x,1.11+.005*x,.011);for(let x=0;x<9;x++)n.box(16756096,r*(.566+.038*x),1.171+.00355*x,p+.03,.028,.009,.006,0,0,r*.096);d(.929,1.203,.912,1.149,.009,16747560),e.bar(nt,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(nt,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function h1(i){if($h.has(i))return $h.get(i).clone();let e=new wt,t=Gt(),n=Gt(),r=Gt(),s=Gt(),o=i===2?15857147:ms[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,p=a?.774:.752,d=a_(i,o);t.box(qt,0,.56,-.127,1.13,.25,2.64),t.box(nt,0,.424,-.12,.94,.04,2.74),t.box(Mn,0,.823,.14,1.39,.446,1.53),t.box(gt,0,.965,-.713,1.32,.22,.39),t.box(ra,0,.837,.985,.891,.498,.83),t.bar(nt,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(nt,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(nt,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(nt,0,.579,1.447,.53,.367,.43),t.box(ra,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let m of[-1,1]){let v=m*p,_=m*c;o1(r,n,t,s,m,o,i,a,!1),i!==2&&o1(r,n,t,s,m,o,i,a,!0),Mt(r,9998985,[0,.391,-1.327],[m*.46,.409,-1.344],[m*.367,.619,-1.879],[0,.618,-1.901]),n.bar(Yt,.014,[m*.371,.618,-1.882],[0,.618,-1.908],8);for(let E=0;E<3;E++){let I=m*(.056+.112*E);n.bar(nt,.014,[I,.597,-1.85],[I,.59,-1.871],6),n.bar(ml,.01,[I,.59,-1.87],[I,.582,-1.879],6),t.bar(qt,.02,[I,.568,-1.785],[I,.506,-1.642],7)}for(let E=0;E<7;E++)n.box(7829881,m*(.021+E*.045),.798,-1.794,.008,.226,.008);Mt(r,nt,[0,.384,1.351],[m*.384,.414,1.26],[m*.273,.521,1.796],[0,.508,1.808]),Mt(r,Mn,[0,.508,1.808],[m*.273,.521,1.796],[m*.406,.641,1.776],[0,.692,1.796]),Mt(r,8682608,[0,.478,1.811],[m*.243,.497,1.81],[m*.34,.588,1.828],[0,.591,1.836]);for(let E=0;E<3;E++){let I=m*(.047+E*.081);n.bar(qt,.024,[I,.541,1.811],[I,.548,1.832],8),n.bar(14538690,.012,[I,.541,1.832],[I,.545,1.838],6)}n.bar(nt,.033,[m*.396,.61,1.843],[m*.58,.785,1.716],10),n.bar(nt,.033,[m*.578,.782,1.72],[m*.578,.877,1.407],10),t.box(ra,m*.217,.601,1.85,.089,.097,.072),n.bar(Yt,.019,[m*.157,.604,1.895],[m*.281,.604,1.895],8),t.put(new Ft(.054,.013,6,16),i===2?15832074:14233612,m*.219,.551,1.892,.111);for(let E=0;E<3;E++)t.box(qt,.111*m,.677+.021*E,1.809,.195,.012,.023);n.bar(nt,.034,[.799*m,.502,-.714],[.799*m,.502,.718],8);for(let E of[-.737,.737])n.bar(nt,.031,[.802*m,.503,E],[.613*m,.527,E*1.103],8);t.bar(gt,.045,[v*.77,.52,-.882],[v,.53,.869]),t.bar(3618362,.036,[v,.537,-.96],[v,.538,.83]),t.bar(gt,.035,[v,1.09,-.957],[_,l,u]),t.bar(gt,.033,[_,l,u],[_,l,f]),t.bar(gt,.035,[_,l,f],[v,.78,.76]),t.bar(gt,.032,[_,l,f],[v*.84,1.11,1.415]),t.bar(gt,.026,[_,l,f],[-_,1.017,.582]),t.bar(gt,.021,[v,1.017,-.76],[v,1.15,.602]),t.bar(gt,.024,[v*.82,1.196,.66],[v*.68,1.13,1.542]),Mt(r,o,[v,.583,-.711],[v,.58,.572],[v,1.204,.735],[v,1.051,-.843]),Mt(r,2763564,[v,.58,-.72],[v,.58,.592],[v*.71,.43,.73],[v*.71,.43,-.53]),Mt(r,gt,[v,1.06,-.83],[v,1.211,.742],[v*.82,1.113,.642],[v*.82,1.025,-.794]),Mt(r,Mn,[v,.59,.56],[v,1.206,.742],[v*.79,1.049,1.47]),s1(e,d,v+m*.004,.876,-.029,1.129,.469,m*St/2);for(let E=0;E<4;E++)n.bar(ml,.012,[v,.623,E*.335-.58],[v+m*.018,.623,E*.335-.58],6);let A=(E,I)=>{let U=c+(p-c)*I,B=u+(f-u)*E;return[U*m,l-.006-(l-1.071-E*.123)*I,B+(E*.732+(1-E)*-.915-B)*I]};for(let E=1;E<8;E++)t.bar(2500136,.01,A(E/8,0),A(E/8,1),5);for(let E=1;E<5;E++)t.bar(2434087,.011,A(0,E/5),A(1,E/5),5);t.bar(gt,.025,[v,1.204,.713],[v*.896,l-.018,f]),t.bar(gt,.032,[v,1.07,-.92],[v,1.084,-.756]),t.bar(gt,.023,[v*.862,.869,1.152],[v,1.193,.591]),Mt(r,Mn,[v,.673,.561],[m*.795,1.22,.691],[m*.886,1.18,.928],[m*.807,.94,.861]);for(let E=0;E<4;E++)n.bar(nt,.015,[m*(.776+E*.006),.919+E*.065,.638],[m*(.812+E*.021),.983+E*.065,.841],5);let T=a?.882:1.002;Mt(r,o,[0,1.113,-.894],[v*.85,1.152,-.898],[v*.91,T+.036,-1.72],[0,T,-1.79]),Mt(r,o,[v*.85,1.152,-.898],[v*.91,T+.036,-1.72],[.594*m,T+.055,-1.709],[.595*m,1.17,-.911]),Mt(r,gt,[0,1.124,-.903],[m*.235,1.143,-.9],[m*.163,T+.033,-1.71],[0,T+.022,-1.8]),Mt(r,gt,[v*.91,T+.036,-1.72],[0,T,-1.79],[0,T-.158,-1.783],[v*.91,T-.121,-1.741]),t.bar(gt,.023,[0,1.103,-.909],[v,1.132,-.9]),Mt(r,Mn,[v*.845,1.152,-.898],[m,1.135,-1.084],[v,.599,-.691],[v,1.05,-.84]),Mt(r,Mn,[v*.92,T+.036,-1.72],[m*.36,T,-1.795],[m*.31,.658,-1.789],[m*.685,.867,-1.747]);let S=(E,I)=>[E*m,T+I,-1.855+.095*E];Mt(r,qt,S(.368,-.046),S(.81,.069),S(.761,-.038),S(.484,-.154)),n.bar(nt,.015,S(.368,-.046),S(.81,.069),7),t.box(qt,.591*m,T-.043,-1.729,.39,.124,.113,0,.109*m,.27*m),n.bar(nt,.018,[.396*m,T-.139,-1.825],[.793*m,T-.037,-1.786],9);for(let E=0;E<3;E++){let I=.555+E*.084;t.bar(6314326,.03,[m*I,T-.073+E*.022,-1.764],[m*I,T-.073+E*.022,-1.803+.009*E],10),s.bar(16774874,.019,[m*I,T-.072+E*.022,-1.803+.009*E],[m*I,T-.072+E*.022,-1.812+.009*E],9)}let M=Math.atan((1.113-T)/.896),C=(E,I,U)=>[m*E,1.112-(1.113-T)*I+U,-.896-.894*I];t.bar(nt,.014,C(.572,.03,.042),C(.591,.936,.037),7);for(let E of[.13,.802])n.bar(Yt,.028,C(.498,E,.027),C(.498,E,.037),12),t.bar(qt,.017,C(.498,E,.036),C(.498,E,.042),10);t.box(gt,...C(.372,.456,.025),.184,.029,.319,-M);for(let E=0;E<5;E++)n.box(nt,...C(.372,.323+.066*E,.048),.16,.012,.041,-M-.358);if(s.bar(is,.011,S(.41,-.05),S(.758,.04),7),s.bar(is,.009,S(.759,.04),S(.724,-.027),7),s.bar(is,.009,S(.424,-.056),S(.489,-.124),7),Mt(r,gt,C(.537,.1,.057),C(.554,.83,.055),C(.272,.96,.045)),Mt(r,is,C(.497,.742,.057),C(.527,.794,.058),C(.281,.96,.047)),t.bar(nt,.037,[m*.529,.636,-1.816],[m*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?is:nt,.043,[m*.62,.59,-1.79],[m*.44,.93,-1.95],9),n.bar(i===2?is:nt,.043,[m*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new Ft(.054,.014,6,13),15216141,m*.271,.59,-1.91,-.12)),i===1)for(let E=0;E<5;E++){let I=.425+.077*E;n.bar(nt,.014,[m*I,T-.186+.027*E,-1.846],[m*(I+.05),T+.012+.026*E,-1.838],5)}i===3&&(Mt(r,16775391,[m*.04,1.138,-.903],[m*.17,1.153,-.9],[m*.129,T+.049,-1.71],[m*.033,T+.034,-1.791]),n.bar(Yt,.04,[v*1.11,.571,-.705],[v*1.11,.55,.753],8)),t.bar(qt,.021,[0,1.148,-.913],[p*m,1.148,-.913]),n.bar(nt,.012,[m*.54,1.15,-.938],[m*.33,1.224,-.887]),t.bar(qt,.013,[m*.063,1.172,-.915],[m*.64,1.273,-.845],6),t.bar(gt,.017,[v,1.22,-.638],[v*1.22,1.29,-.71]),t.box(qt,v*1.226,1.292,-.71,.161,.106,.09,0,-m*.214),n.box(ml,v*1.226,1.292,-.661,.125,.08,.01,0,-m*.214),t.box(1448734,.361*m,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*m,1.32,.384,.272,.456,.025,-.15),t.box(gt,.365*m,1.131,.047,.42,.423,.311),t.put(new xn(.166,16,12),m>0?nt:Mn,.345*m,1.407,.031),t.put(new xn(.168,16,3,0,St*2,.89,.184),o,.345*m,1.407,.031),n.put(new xn(.169,16,3,0,St*2,1.87,.087),Yt,.345*m,1.407,.031),t.box(Mn,.345*m,1.329,-.088,.179,.067,.114,.14),n.put(new xn(.17,16,5,-.16,St+.32,1.12,.67),2699835,.345*m,1.407,.031,0,St,0);for(let E of[-1,1])t.bar(E===1?o:Mn,.048,[m*.347+E*.16,1.274,.017],[m*.347+E*.137,1.141,-.382]);let R=new xi([new rs(m*.321,.773,1.633),new rs(m*.539,.811,1.691),new rs(m*.62,1.16,1.412),new rs(m*.568,1.321,1.104)]);t.put(new Qr(R,14,.017,5,!1),2632493,0,0,0);for(let E=0;E<3;E++){let I=R.getPoint(E*.27+.24),U=R.getTangent(E*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,I.clone().sub(U).toArray(),I.clone().add(U).toArray(),6)}t.bar(921876,.019,[v,1.046,-.826],[v,1.202,.737],8);for(let E of[-.64,.59]){n.box(nt,v+m*.008,.813,E,.032,.171,.073);for(let I of[.762,.867])n.bar(Yt,.011,[v,I,E],[v+.029*m,I,E],6)}n.bar(9276035,.061,[v,1.121,.568],[v+.016*m,1.121,.568],14),t.bar(1645596,.043,[v+.016*m,1.121,.568],[v+.022*m,1.121,.568],12),n.box(8750212,v+.026*m,1.121,.568,.018,.013,.058);for(let E=0;E<6;E++){let I=E*.052;n.bar(E%2?11707281:7362629,.083,[m*(.336+I*.1),.87+I*.155,1.445+I],[m*(.338+I*.1),.873+I*.155,1.464+I],12)}for(let E=0;E<4;E++){let I=E*St/2+.785;n.bar(15720647,.007,[m*.375+.078*Cn(I),.931+.077*Zt(I),1.856],[m*.377+.078*Cn(I),.934+.077*Zt(I),1.883],5)}n.bar(nt,.061,[m*.414,.497,.417],[m*.62,.497,.417],10),n.bar(Yt,.024,[m*.616,.497,.417],[m*.65,.497,.417],6);for(let E of[-1,1]){let I=E*(a?1.37:1.327),U=I+E*.136,B=E<0?1.043:1.167;t.bar(gt,.053,[m*.424,.666,I],[m*.538,B,U],8),n.bar(nt,.036,[m*.53,B,U],[m*.675,B,U],9),n.bar(Yt,.022,[m*.676,B,U],[m*.703,B,U],6);for(let K of[-1,1])n.bar(nt,.041,[m*.177,.462,I+.173*K],[m*.378,.685,I+.174*K],7)}n.bar(12956826,.046,[m*.563,.907,1.146],[m*.555,1.403,1.083],10);for(let E of[.965,1.35])t.box(gt,.558*m,E,1.114,.122,.04,.13);t.bar(2697516,.03,[m*.53,.636,1.592],[m*.48,1.192,1.799]),t.bar(2697516,.03,[m*.421,1.162,1.807],[m*.413,1.36,1.04]),t.bar(gt,.026,[m*.45,1.156,1.397],[m*.48,1.155,1.79]),n.bar(nt,.03,[m*.223,.587,1.708],[m*.46,1.18,1.831]),n.bar(10718064,.079,[m*.327,.855,1.358],[m*.377,.934,1.862],14),n.bar(ml,.084,[m*.372,.929,1.826],[m*.377,.935,1.874],14),n.put(new Ft(.078,.01,7,22),13351330,.377*m,.936,1.877,-.143,.077*m),t.bar(197638,.07,[m*.376,.935,1.871],[m*.378,.937,1.88],22)}let x=Gt();Mt(x,7574687,[-p,1.135,-.928],[p,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let y=x.finish(new xt({vertexColors:!0,side:Pt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));y.material.forceSinglePass=!0,y.material.onBeforeCompile=m=>{sa(m,"3.8"),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(y),t.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),t.bar(qt,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new Ft(.156,.017,7,24),nt,-.356,1.184,-.39,-.395),t.bar(nt,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(Mn,0,1.203,-.715,1.323,.127,.163,-.247);for(let m of[-1,1])t.bar(11352092,.026,[m*.327,1.338,.349],[m*.327,1.105,.577]),t.box(o,m*.259,.668,-1.877,.103,.037,.062),t.box(gt,m*.259,.661,-1.902,.047,.022,.031);t.box(qt,0,.796,-1.724,.756,.304,.126);for(let m=0;m<5;m++)n.box(nt,0,.695+.052*m,-1.795,.671,.016,.022);t.bar(gt,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(gt,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(gt,.035,[-c,l,u],[c,l,u]),t.bar(gt,.032,[-c,l,f],[c,l,f]),t.bar(gt,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(gt,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let m of[-1,1]){n.put(new Ft(.179,.012,5,22),8880765,m*.245,1.365,.812);for(let v=0;v<8;v++){let _=v*St/4;t.box(nt,m*.245+.105*Cn(_),1.365+.105*Zt(_),.801,.131,.052,.023,0,0,_+.29)}n.bar(2960946,.05,[m*.245,1.365,.81],[m*.245,1.365,.837],9)}t.box(Mn,0,1.362,.659,1.012,.556,.192,.104);for(let m=-8;m<=8;m++)n.box(nt,m*.057,1.356,.77,.01,.478,.018,.104);for(let m=-4;m<=4;m++)t.box(qt,0,1.36+.051*m,.784+.005*m,.956,.018,.014);t.box(gt,0,l-.115,.701,1.285,.102,.061);for(let m of[-1,1])t.bar(gt,.026,[c*m,l,f],[.593*m,l-.106,.701]),n.bar(nt,.016,[c*m,l,f],[.591*m,l-.233,.692]);t.box(Mn,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let m=-8;m<=8;m++)n.box(nt,.065*m,l-.043,.715,.049,.014,.026);if(i===2&&t.box(gt,0,l-.209,.711,1.129,.128,.036),a)for(let m of[-1,1])s.box(16719893,.489*m,l-.11,.737,.214,.065,.021),s.box(16759393,.283*m,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let m=-9;m<=9;m++)s.box(16747888,m*.059,l-.121,.752,.042,.017,.009)}let g=rd(o),h=a?.521:.239,b=a?1.51:1.659;g.rotation.set(h,0,St/2),g.position.set(0,1.363,b),e.add(g);for(let m of[-1,1]){let v=i===0?14907172:i===2?15247927:o,_=(S,M,C)=>[S*m,1.363+M*Cn(h)-C*Zt(h),b+M*Zt(h)+C*Cn(h)],A=[m*.188,1.197,b-.464];for(let S of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*m,.956,1.806]]){let[M,C,R]=A,[E,I,U]=S;n.box(v,M,(C+I)*.5,(R+U)*.5,.053,.012,Math.hypot(I-C,U-R)+.005,Math.atan2(C-I,U-R)),t.box(2631204,M+m*.013,(C+I)*.5,(R+U)*.5,.006,.014,Math.hypot(I-C,U-R)+.005,Math.atan2(C-I,U-R)),A=S}let T=_(.183,.183,.221);n.box(nt,...T,.077,.028,.097,h);for(let S of[.179,.255])n.box(Yt,..._(.183,.208,S),.087,.015,.019,h);n.box(14140075,..._(.183,.215,.217),.036,.015,.057,h),n.bar(nt,.026,[.277*m,1.151,b-.217],[.277*m,1.171,b+.221],8),n.bar(nt,.022,[.277*m,1.171,b+.221],[m*.144,.942,1.791],8)}let w=Yu(512,214,(m,v,_)=>{m.fillStyle="#191c1c",m.fillRect(0,0,v,_),m.fillStyle="#f7f1dc",m.font="italic 1000 195px sans-serif",m.textAlign="center",m.fillText("T"+a1[i],v/2,178,459);let A=m.createLinearGradient(0,37,0,_);A.addColorStop(0,"#9b6b3e00"),A.addColorStop(1,"#8e5831ac"),m.fillStyle=A,m.fillRect(0,0,v,_),m.fillStyle="#dfab6c80";let T=191;for(let S=0;S<1985;S++)T=T*16807%2147483647,m.fillRect(T%v,_-(T%186)**2/187,1+S%4,2);for(let S of[17,v-17])for(let M of[17,_-17])m.fillStyle="#b8b1a7",m.beginPath(),m.arc(S,M,8,0,2*St),m.fill()});t.box(gt,0,.853,1.787,.495,.223,.085),s1(e,w,0,.857,1.834,.472,.197),t.box(qt,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),t.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let m of[-1,1]){let v=[m*(c+.016),l+.049,u-.074],_=[m*(c+.016),l+.049,f+.074],A=[m*(c+.045),l+.011,u-.068],T=[m*(c+.045),l+.011,f+.068];Mt(r,o,v,_,T,A),n.bar(nt,.01,A,T,7);for(let S=0;S<4;S++){let M=u+S*(f-u)/3;n.bar(Yt,.01,[m*(c-.014),l+.049,M],[m*(c-.014),l+.055,M],6)}}for(let m of[-1,1])t.box(Mn,m*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),t.box(16181710,m*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),Mt(r,gt,[m*.41,l+.053,.453],[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[m*.385,l+.054,-.341]),Mt(r,nt,[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(qt,m*.49,l-.141,.71,.262,.153,.044);t.box(qt,0,l+.064,.161,.58,.083,.744),t.box(qt,0,l+.084,.557,.536,.098,.078);for(let m=0;m<4;m++)n.box(nt,0,l+.061+m*.023,.598,.506,.011,.023,.412);t.box(gt,0,l+.104,-.285,.492,.07,.157);for(let m of[-1,1]){n.bar(nt,.043,[m*.122,l+.124,.038],[m*.122,l+.124,-.637],10);for(let v of[-.573,-.479,-.39])n.bar(Yt,.048,[m*.122,l+.124,v],[m*.122,l+.124,v+.031],8);t.bar(qt,.033,[m*.122,l+.124,-.635],[m*.122,l+.124,-.641],8)}t.box(qt,0,l-.042,u-.114,1.083,.123,.127),n.bar(nt,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let m=0;m<6;m++){let v=(m-2.5)*.176;n.box(nt,v,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,v,l-.042,u-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(i===0?16770197:is,v+_*.044,l-.042,u-.198,.033,.048,.011)}if(t.bar(qt,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let _=0;_<4;_++){let A=(_-1.5)*.268;t.bar(qt,.131,[A,l+.149,u+.048],[A,l+.149,u-.128],16),n.bar(is,.129,[A,l+.149,u-.129],[A,l+.149,u-.148],16),s.bar(16772036,.108,[A,l+.149,u-.148],[A,l+.149,u-.157],16)}let m=Gt(),v=15199730;for(let _ of[-1,1]){Mt(m,v,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),Mt(m,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),Mt(m,v,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),Mt(m,Yt,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),t.box(qt,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let A=-3;A<=3;A++){let T=.699+.043*A;s.box(16738120,_*T,1.216-.0044*A,1.795,.033,.037,.011,0,0,-_*.103)}for(let A of[1.078,1.337,1.587])n.bar(nt,.012,[_*.937,1.196,A],[_*.991,1.196,A],6);m.bar(v,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),m.bar(v,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),m.bar(v,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),m.bar(v,.028,[_*.684,l-.083,.71],[_*.541,1.297,1.561],10),m.bar(v,.034,[_*.692,l+.024,u],[_*.66,l+.036,f+.11],10),t.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let A of[-1,1])m.bar(v,.021,[_*.809,.561,A*.698],[_*.798,1.071,A*.718],8)}m.bar(v,.054,[-.364,.63,1.832],[.364,.63,1.832],14),m.bar(v,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),m.box(v,0,l+.018,.649,1.379,.061,.161),ks(e,m,xl)}if(i===4){for(let m of[-1,1])n.bar(nt,.026,[m*.554,1.212,1.131],[m*.643,1.899,1.533],8),n.bar(nt,.021,[m*.552,1.302,1.582],[m*.643,1.887,1.533],7),t.box(Mn,m*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,m*.974,1.944,1.571,.031,.029,.298,-.176);t.box(Mn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return ks(e,t,id),ks(e,n,c1),ks(e,r,i===2?xl:u1),ks(e,s,qu),$h.set(i,e),e.clone()}var Qh=new Map;function c_(i,e){let t=i+(e?16777216:0);if(Qh.has(t))return Qh.get(t);let n=Gt(),r=Gt(),s=Gt(),o=Gt(),a=Gt(),l=[],c=e?144:72,u=9;for(let x=0;x<=c;x++){let y=x/c,g=y+.036*Zt(y*St)-.012*Zt(2*St*y),h=y*u*2*St;l.push(new rs(.069*Cn(h),.117+.737*g,.069*Zt(h)))}let f=new $e(i).multiplyScalar(1.47);n.put(new Qr(new xi(l),c,.0165,e?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let x of[.075,.846])n.bar(2631722,.088,[0,x,0],[0,x+.047,0],10),n.bar(16768170,.089,[0,x+.015,0],[0,x+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let x of[.059,.274,.321])a.bar(3882049,.055,[0,x,0],[0,x+.019,0],10);a.bar(Yt,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let p=(x,y,g,h)=>a.bar(h,g,[.12,x,0],[.12,x+y,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),p(.038,.293,.038,f),p(.072,.036,.041,Mn),p(.131,.124,.0395,15984335),p(.173,.019,.041,Yt),p(.292,.034,.042,Mn),p(.331,.014,.031,Yt),p(.345,.021,.015,i),a.bar(Yt,.014,[0,.033,0],[.12,.033,0],8);for(let x of[-1,1])r.bar(8618627,.036,[0,0,x*.184],[0,1,0],7),r.bar(Yt,.039,[0,0,x*.184],[0,.135,x*.159],7),s.bar(10197134,.027,[0,0,x*.156],[0,1,0],7),s.bar(f,.034,[0,.72,x*.044],[0,.91,x*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let x=0;x<5;x++)r.bar(2630954,.069,[0,.515+x*.061,0],[0,.569+x*.061,0],8,.045);r.bar(Yt,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(nt,.042,[0,.84,-.128],[0,.84,.128],8);for(let x of[-1,1])r.bar(Yt,.026,[0,.84,.115*x],[0,.975,.012*x],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(Yt,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(nt,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let x of[-1,1])o.box(f,.036*x,.59,0,.004,.46,.036);for(let x of[-1,1])o.box(8815225,0,.502,.052*x,.093,.876,.014);for(let x of[.045,.944])o.bar(nt,.064,[-.056,x,0],[.056,x,0],8);let d=[r.finish(dr),s.finish(dr),n.finish(td),a.finish(td),o.finish(c1)];for(let x of d)x.castShadow=!0;return Qh.set(t,d),d}function u_(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new lr(.282,.282,2.52,16).rotateX(St/2).translate(c*t,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new dt(f,1)),u}),o=na(s);for(let c of s)c.dispose();let a=new Rt({transparent:!0,side:qi,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new ot(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function f_(){let e=new Float32Array(57),t=new Float32Array(19),n=new ht;n.setAttribute("position",new dt(e,3).setUsage(kt)),n.setAttribute("phase",new dt(t,1).setUsage(kt));let r=new Rt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Cr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Oe((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let p=t[f]=(o*1.12+f/19)%1,d=.39+Zt(12.39*f)*(.021+p*.35);e[f*3]=d+Zt(o*3)*p*.25,e[f*3+1]=1.08+p*(1.67+.48*Zt(f*35.81)),e[f*3+2]=1.85+p*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var sd=new xt({vertexColors:!0,metalness:.4,roughness:.136,side:Pt});sd.onBeforeCompile=i=>sa(i,".65");var h_=[h1,j0,Q0,e1],ed=new Map;function d_(i,e){if(!i)return h1(e);let t=i*5+e;if(!ed.has(t)){let n=h_[i](e,{kit:Gt,metal:dr,paint:id,lacquer:u1,nickel:xl,rubber:nd,bulb:qu,glass:sd,tire:rd});ed.set(t,n)}return ed.get(t).clone()}function d1(i,e=!1,t=null,n=0,r=!1){let s=$s.includes(t)?t:$s[Rl[n][i]];r_(e);let o=new wt,a=d_(n,i),l=[],c=[],u=.448,f=i===2?15857147:ms[i].color,p=n===3?Jh(i):i===1||i===3?1.37:1.327;o.add(a);let d=O0(a,n,i,Gt,sd,qu);for(let S of[-1,1]){for(let I of[-p,p]){let U=rd(f,e,n,i),B=c_(s,e),[K,V,fe,X,re]=B.slice(0,I<0?4:5).map(oe=>oe.clone());X.scale.x=S,U.position.set(S*.93,u,I),U.rotation.y=S<0?St:0,U.name=(I<0?"front":"rear")+(S<0?"-left":"-right"),fe.name=U.name+"-spring",l.push({w:U,d:S,z:I,lower:K,upper:V,spring:fe,sleeve:X,blade:re}),o.add(U,K,V,fe,X),re&&o.add(re)}let M=Gt();M.box(6579558,0,0,0,.082,.137,1.199),M.box(11247245,.046*S,-.066,0,.048,.033,1.187);for(let I of[-1,1])for(let U of[.16,.35,.547])M.bar(Yt,.012,[.053*S,.048,I*U],[.071*S,.048,I*U],6);for(let I=-1;I<=1;I++)M.box(nt,.035*S,0,I*.508,.054,.139,.086);M.box(n?s:f,.051*S,0,0,.027,.037,.85);let C=M.finish(s_),R=Gt();C.castShadow=!0;for(let I of[-1,1])R.bar(ml,.027,[0,0,.38*I],[S,0,.38*I]);let E=R.finish(dr);C.position.set(S*.791,.633,0),E.position.set(S*.544,.635,0),E.scale.x=.25,c.push({head:C,shaft:E,d:S}),a.add(C,E)}let x=r?{update(){},dispose(){}}:Z0(o,a,n,Gt,id,i),y=u_(e,n);n===3&&i===2&&(y.position.y=.714*(.927-1)),a.add(y),y.visible=!1;let g=f_();o.add(g.points);let h=i===1||i===3?1.697:i===2?1.894:1.783,b=Gt();for(let S of[-1,1])b.bar(16777215,.014,[S*.719,.629,1.59],[S*.719,1.202,1.55]),b.bar(16777215,.018,[S*.738,1.245,.709],[S*.671,h-.038,.605]),b.box(16777215,.859*S,.62,0,.011,.025,1.002);b.box(16777215,0,h-.028,.728,1.305,.033,.016);let w=b.finish(new Ct({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:ci}));n===2&&w.scale.set(1.1,.88,1.12),w.visible=!1,a.add(w);let m=i1(a,l,u),v=0,_=!1,A=1.8,T=0;return{group:o,tires:l,dispose(){for(let{head:S,shaft:M}of c)S.geometry.dispose(),M.geometry.dispose();x.dispose();for(let S of[y,g.points,w])S.geometry.dispose(),S.material.dispose();o.clear()},update(S,M,C){o.position.set(S.x,S.y,-S.s),o.rotation.set(S.pitch,-S.yaw,S.roll,"YXZ"),v+=M,S.shield>1&&!S.out&&(_=!0),(!S.shield||S.out)&&(_=!1),S.ram>T+.01&&(A=S.fury?.72:1.8),T=S.ram,w.visible=!!(_||S.fury||S.hit>.28)&&!S.out,w.visible&&(w.material.color.setHex(S.hit>.28?16751927:S.fury&&(!_||Zt(v*5)>0)?16724e3:2018047),w.material.opacity=.76+.21*Zt(v*9.5)),d(S.hp,v,S.v),g.update(S,M),m(S,M);for(let{head:R,shaft:E,d:I}of c){let U=S.dir===I&&S.ram>A-.46?2.6*Zt((A-S.ram)*6.82):0;R.position.x=I*(.791+U),E.scale.x=.251+U}if(y.visible=!!S.boost&&!S.out,y.visible){let R=y.material.uniforms;R.time.value=v,R.thrust.value=.86+.26*Oe(S.v/78,0,1)+(S.nitro>0?.12:0)}x.update(S,M,C)}}}var{sin:ss,cos:Vs,PI:od,max:CS,min:p_}=Math,Zu=2*od;function m_(i){let e=Gt(),t=2499110,n=16747275,r=9865850;e.put(new xn(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new Ft(.198,.023,6,16),n,0,a*.155,0,od/2);for(let l=0;l<10;l++){let c=l*Zu/10;e.box(l%2?n:13127692,.235*ss(c),.069*a,.235*Vs(c),.126,.113,.039,0,c,0)}}e.put(new Ft(.248,.012,6,16),16771968,0,0,0,od/2);let s=new xt({vertexColors:!0,roughness:.36,metalness:.32}),o=new gn(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(kt),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function g_(i){let e=new li().copy(new Wt(2,2)),t=2600,n=p=>{let d=new dn(new Float32Array(t*4),4);return d.setUsage(kt),e.setAttribute(p,d),d},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new Rt({transparent:!0,depthWrite:!1,side:Pt,vertexShader:`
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
   }`}),l=new ot(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(p,d,x,y,g,h,b,w,m){c>=t||w<.01||(r.setXYZW(c,p,d,x,b),s.setXYZW(c,y,g,h,w),o.setXYZW(c++,m.r,m.g,m.b,1))}function f(){if(l.visible=c>0,e.instanceCount=c,c)for(let p of[r,s,o])p.clearUpdateRanges(),p.addUpdateRange(0,c*4),p.needsUpdate=!0;c=0}return{segment:u,flush:f}}function p1(i){let e=m_(i),t=new It,{segment:n,flush:r}=g_(i),s=new $e(16738568),o=new $e(16760103),a=new $e(8659455),l=new $e(11953663);function c(x,y){let g=x.tx-x.ox,h=x.ty-x.oy,b=x.ts-x.os,w=x.ox+y*g,m=x.oy+y*h+20*y*(1-y),v=-x.os-y*b;t.position.set(w,m,v),t.rotation.set(13*y,7*y+x.i,9*y),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let _=w,A=m,T=v;for(let M=1;M<=15;M++){let C=y-M*.009;if(C<0)break;let R=x.ox+C*g,E=x.oy+C*h+20*C*(1-C),I=-x.os-C*b;if(n(_,A,T,R,E,I,.25-.009*M,1-M/16,M<5?o:s),M%2===0){let U=C*54+x.i;n(R,E,I,R+ss(U)*.2,E+.22*Vs(U),I+.27,.048,1-M/16,o)}_=R,A=E,T=I}let S=1.24+2*(1-y);for(let M=0;M<=36;M++){let C=Zu*(M/36+y*.19),R=x.tx+S*ss(C),E=-x.ts+S*Vs(C),I=Pe(R,-E)+.13;M%9>0&&n(_,A,T,R,I,E,.12,.66+.24*ss(y*35),s),_=R,A=I,T=E}}function u(x,y){let g=25*(1-(1-y)**2),h=1-y*y,b,w,m;for(let v=0;v<=88;v++){let _=Zu*v/88,A=x.ox+g*ss(_),T=-x.os+g*Vs(_),S=Pe(A,-T)+.43+.21*Vs(23*_+y*39)+.12*ss(33*_-y*27);v&&(n(b,w,m,A,S,T,.44,h,a),n(b,w+.18,m,A,S+.18,T,1.79,h*.21,l)),b=A,w=S,m=T}}function f(x,y,g){let h=Math.floor(y*21)+x.i*107;for(let b=0;b<3;b++){let w,m,v;for(let _=0;_<=10;_++){let A=h*19+_*9+b*8,T=1.37+.21*Vs(A*5.54),S=_/10*2.74+b*Zu/3+h,M=x.x+ss(S)*T,C=-x.s+Vs(S)*T*1.46,R=x.y+1.27+.69*ss(A*4.31);_&&n(w,m,v,M,R,C,.116,g,b===2?l:a),w=M,m=R,v=C}}}function p(){e.visible=!1,e.count=0,r()}function d(x,y,g){e.count=0;for(let h of x.list){if(h.jam>0&&!h.out&&!h.reboot&&f(h,x.t,p_(1,h.jam*4)),!h.used)continue;let b=x.t-h.useT;b>=0&&b<.8&&(h.used===1&&e.count<10&&c(h,Oe(b/.8,0,1)),h.used===2&&b<.6&&u(h,b/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return p(),{update:d,reset:p}}var{sin:yl,cos:ad,max:m1,min:x_,exp:v_}=Math;function y_(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+m1(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*yl(c),.55*ad(c)-.36+l,a+(o===12?yl(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*yl(a*.92);e.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)t.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new ht;return r.setAttribute("position",new st(e,3)),r.setAttribute("color",new st(t,3)),r.computeVertexNormals(),r}function g1(i){let e=new xt({vertexColors:!0,side:Pt,metalness:.65,roughness:.38}),t=[1,2,10,14].map((p,d)=>{let x=new gn(y_(d),e,p*6);x.instanceMatrix.setUsage(kt),x.frustumCulled=!1,x.visible=!1,x.castShadow=d<2,i.add(x);let y=Array.from({length:x.count},()=>({life:0,axis:new k,quat:new Qt,color:new $e}));return{mesh:x,pool:y,count:p,kind:d}}),n=new Qt,r=new k(0,1,0),s=new k,o=new k,a=new It,l=0;function c(){l=0;for(let{mesh:p,pool:d}of t){p.visible=!1,p.count=0;for(let x of d)x.life=0}}function u(p,d,x,y,g,h,b){let w=b|0,m=0,v=()=>((w=Math.imul(w,1664525)+1013904223|0)>>>0)/4294967296,_=l++%6,A=v()*6.28;for(let{kind:T,count:S,pool:M}of t)for(let C=0;C<S;C++){let R=M[_*S+C],E=T<2,I=A+m++*2.4+v()*.35,U=(E?7+4*v():6+17*v())*g;R.x=p+ad(I)*.82*g,R.z=x+yl(I)*.82*g,R.y=d+v()*.57,R.dx=U*ad(I),R.dz=U*yl(I)-y*(E?.58:.2+.57*v()),R.dy=(E?7.5+v()*5:1.6+v()*17)*g,R.span=g*(T===0?1:T===1?.79+.38*v():T===2?.24+.28*v():.072+.17*v()),R.drag=E?.49:.87+v()*.68,R.spin=E?6+v()*6:10+24*v(),R.quat.setFromAxisAngle(r,I),R.axis.set(v()-.5,v()*.72-.36,v()-.5).normalize(),R.age=0,R.life=(E?5:3)+v()*1.2,R.rest=!1,R.color.setHex(T===0?6511958:m%3===0?h:[3552313,6445651,10065554,2498332][C%4])}}function f(p){for(let{kind:d,mesh:x,pool:y}of t){let g=0;for(let h of y){if(!h.life||(h.age+=p)>=h.life)continue;if(!h.rest&&p>0){let w=v_(-h.drag*p),m=(1-w)/h.drag;h.x+=h.dx*m,h.z+=h.dz*m,h.y+=h.dy*m-4.905*p*p,h.dx*=w,h.dz*=w,h.dy=h.dy*w-9.81*p,h.quat.premultiply(n.setFromAxisAngle(h.axis,h.spin*p));let v=Pe(h.x,-h.z);if(h.y<v+.61*h.span){s.set(Pe(h.x-.5,-h.z)-Pe(h.x+.5,-h.z),1,Pe(h.x,-h.z+.5)-Pe(h.x,-h.z-.5)).normalize(),o.copy(r).applyQuaternion(h.quat);let _=s.dot(o),A=d===1?.205:d===0?.049:.069,T=v+h.span*(A+.38*Math.sqrt(m1(0,1-_*_)));if(h.y<=T){h.y=T;let S=h.dx*s.x+h.dy*s.y+h.dz*s.z;S<0&&(h.dx=(h.dx-1.39*S*s.x)*.56,h.dz=(h.dz-1.39*S*s.z)*.56,h.dy=(h.dy-1.39*S*s.y)*.65,h.spin*=-.52,S>-1.55&&(_<0&&o.negate(),h.quat.premultiply(n.setFromUnitVectors(o,s)),h.y=v+h.span*A,h.rest=!0))}}}let b=h.span*x_(1,3*(h.life-h.age));a.position.set(h.x,h.y,h.z),a.scale.setScalar(b),a.quaternion.copy(h.quat),a.updateMatrix(),x.setMatrixAt(g,a.matrix),x.setColorAt(g++,h.color)}x.count=g,x.visible=g>0,g&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:Ur,cos:Fr,exp:ld,min:os,max:_l,PI:cd}=Math;function __(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,p=u|0,d=f|0,x=(p+1)%o,y=(d+1)%o;u-=p,f-=d,u=u*u*(3-2*u),f=f*f*(3-2*f),e[c]+=a*((1-f)*((1-u)*l[o*d+p]+u*l[o*d+x])+f*((1-u)*l[o*y+p]+u*l[o*y+x]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=os(255,e[o]*255),t[4*o+1]=os(255,_l(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=os(255,_l(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=os(255,_l(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new Un(t,512,512);return s.wrapS=s.wrapT=Ln,s.generateMipmaps=!0,s.magFilter=jt,s.minFilter=Nn,s.needsUpdate=!0,s}function b_(i){let t=new li().copy(new Wt(2,2)),n=new dn(new Float32Array(640*4),4).setUsage(kt),r=new dn(new Float32Array(640*4),4).setUsage(kt);t.setAttribute("place",n),t.setAttribute("state",r);let s=new Rt({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new ot(t,s),position:n,data:r,capacity:640}}function M_(){let e=new li().copy(new Wt(1,1)),t=new dn(new Float32Array(1500*4),4).setUsage(kt),n=new dn(new Float32Array(1500*4),4).setUsage(kt);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new Rt({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:ci,vertexShader:`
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
   }`});return{mesh:new ot(e,s),capacity:1500,start:t,velocity:n,clock:r}}function x1(i){let e=__(),t=b_(e),n=M_(),r=t.mesh,s=n.mesh,o=g1(i),a=new gn(new Wt(1,1).rotateX(-cd/2),new Rt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let S of l)S.frustumCulled=!1,i.add(S);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=S=>Array.from({length:S},()=>({life:0})),u=c(t.capacity),f=c(16),p=[],d=new $e,x=new bt,y=0,g=0,h=0,b=0,w=0,m=!1,v=0;function _(){o.reset(),y=g=h=b=w=v=0,m=!1;for(let S of[u,f])for(let M of S)M.life=0;for(let S of l)S.visible=!1}_();function A(S,M,C,R=0,E="wreck",I=1,U=6645609){let B=-C,K=E==="wreck",V=K||E==="drum",fe=E==="sand",X=E==="crash",re=K?1:V?.66:X?.51:.21,oe=I*93211+S*91+C*357|0,te=()=>((oe=Math.imul(oe,1664525)+1013904223|0)>>>0)/4294967296,be=os(72,_l(0,R));function ne(H,z,se,pe,xe,Ne,le,P,he,me=0,Re=0){let Se=u[he===4?480+w++%160:g++%480];Se.x=H,Se.y=z,Se.z=se,Se.dx=pe,Se.dy=xe,Se.dz=Ne,Se.r=le,Se.life=P,Se.jet=Re,Se.heat=he,Se.t=y+me,Se.seed=te()}if(E==="smoke"){for(let H=0;H<16;H++){let z=H*2.4,se=H<5?.32:1.53,pe=H<8?0:(H-7)*.155;ne(S+Fr(z)*se,M+te()*1.52,B+Ur(z)*se,Fr(z)*5.3,.26+te()*.44,Ur(z)*4,2.25+te()*.83,4-pe,4,pe)}return}if(V){let H=Pe(S,C),z=f[b++%f.length];z.x=S,z.y=H+.047,z.z=B,z.t=y,z.life=10,z.size=re*13,z.dx=Pe(S+.5,C)-Pe(S-.5,C),z.dz=Pe(S,C-.5)-Pe(S,C+.5),o.burst(S,M,B,be,re,U,I);for(let se=0;se<17;se++){let pe=se*2*cd/17,xe=re*(18+te()*13);ne(S,H+.3,B,Fr(pe)*xe,te()*1.69,Ur(pe)*xe,1.62+te()*1.59,1.24+te()*.74,-1)}for(let se=0;se<19;se++){let pe=se*2.4,xe=se>6,Ne=re*(xe?.68:.28),le=2.2+te()*5,P=(xe?6:2)+te()*4;ne(S+Fr(pe)*Ne,M+te()*.37,B+Ur(pe)*Ne,Fr(pe)*P*re,le,Ur(pe)*P*re-be*.26,re*(1.83+1.36*te()),3.2+te()*1.84,(xe?.99:1.51)+te()*.54-.084*le,te()*.131)}for(let se=0;se<(K?9:5);se++){let pe=se*2.4,xe=re*(13+te()*16),Ne=7+te()*15;for(let le=0;le<9;le++){let P=.5+le*.069,he=xe*P;ne(S,M,B,Fr(pe)*he,Ne*P,Ur(pe)*he-be*.32,re*(1.12-.085*le+te()*.19),.81+te()*.96,.18+te()*.63,.018+te()*.016,1)}}for(let se=0;se<13;se++){let pe=se*2.4;ne(S+Fr(pe)*re,H+.27,B+Ur(pe)*re,Fr(pe)*3,1.97+te()*2,Ur(pe)*3-1,re*(.87+.77*te()),2.2,.88+.49*te(),.125*se)}ne(S,M,B,0,1,-be*.28,8.9*re,.36,3)}else{for(let H=0;H<(X?4:2);H++)ne(S,M,B,(te()-.5)*6,1+te()*2,(te()-.5)*6-be*.28,re*(1.9+te()),.38+te()*.34,fe?-.1:X?.43:.19);fe||ne(S,M,B,0,0,-be*.54,X?1.6:.77,.104,3)}for(let H=0;H<(V?176:X?40:fe?0:10);H++){let z=te()*2*cd,se=(V?9:3)+te()*(V?29:13),pe=h++%n.capacity;n.start.setXYZW(pe,S,M,B,y);let xe=V&&H%4===0;n.velocity.setXYZW(pe,Fr(z)*se*(xe?.31:1),(te()-.13)*(xe?10:V?24:10),(Ur(z)*se-be*.44)*(xe?.31:1),xe?1.5+te()*1.4:(V?.37:.14)+te()*(V?.93:.27)),m=!0,v=_l(v,y+(V?2.91:.42))}}function T(S,M){y+=S,n.clock.value=y;let C=M.position;p.length=0;for(let E of u){let I=y-E.t;if(!E.life||I<0||I>=E.life)continue;let U=(1-ld(-3.6*I))*.278;E.px=E.x+E.dx*U+I*I*(E.heat===4?.047:.42),E.pz=E.z+E.dz*U,E.py=E.y+E.dy*(E.heat<0||E.jet?U:I*.71+.29*U),E.jet&&(E.py+=.51*I-.24*I*I),E.distance=(C.x-E.px)**2+(C.y-E.py)**2+(C.z-E.pz)**2,p.push(E)}p.sort((E,I)=>I.distance-E.distance);let R=0;for(let E of p){let I=y-E.t,U=I/E.life,B=E.heat===3,K=E.r*(B?.82+U:.21+.66*(1-ld(-12*I))+.54*U),V=B?(1-U)**2:E.heat===4?.86*(1-U**6):.96*(1-U*U)*(E.heat<0?.79:1),fe=E.heat>=3||E.heat<0?E.heat:E.heat*(1-os(1,I*(E.jet?1.71:.827)))**1.15;t.position.setXYZW(R,E.px,E.py,E.pz,K),t.data.setXYZW(R++,fe,I,E.seed,V)}r.geometry.instanceCount=R,r.visible=R>0,R&&(t.position.needsUpdate=t.data.needsUpdate=!0),m&&(s.geometry.instanceCount=os(n.capacity,h),n.velocity.needsUpdate=n.start.needsUpdate=!0,m=!1),s.visible=y<v,R=0,o.update(S);for(let E of f){let I=y-E.t;if(!E.life||I>=E.life)continue;let U=E.size;x.set(U,0,0,E.x,U*E.dx,1,U*E.dz,E.y,0,0,U,E.z,0,0,0,1),a.setMatrixAt(R,x),a.setColorAt(R++,d.setRGB(ld(-I*3.4),os(1,E.life-I),0))}a.count=R,a.visible=R>0,R&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:_,burst:A,update:T}}var qn=k,Ml=1/120,oa=2567477,Ui=1053206,aa=1841945,Ju=12039341,Gs=5264481,pr=16737552,ud=16772038,S_=332580,_1=[];function dd(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new $e(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new dt(a,3)),_1.push(s)}function pn(i,e,t,n,r,s,o){dd(new xn(1,12,8).scale(r,s,o),i,e,t,n)}function mr(i,e,t,n,r,s,o,a=0){dd(new un(r,s,o).rotateZ(a),i,e,t,n)}function Sn(i,e,t,n,r,s=1,o=1){dd(new lr(t,n,r,12).scale(s,1,o),i,0,e,0)}function la(){return na(_1.splice(0))}function w_(){Sn(oa,.05,.221,.162,.48,1,.755),pn(oa,0,.211,0,.223,.139,.158),pn(Ui,0,-.185,0,.192,.146,.139),Sn(aa,-.11,.187,.194,.088,1,.78),Sn(Gs,.276,.186,.219,.083,1,.75),Sn(Ui,.343,.116,.154,.105,1,.94),mr(aa,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)mr(Gs,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])pn(pr,.202*o,.256,.006,.114,.101,.127),pn(Ui,.208*o,.231,.012,.114,.085,.128),mr(pr,o*.105,.1,-.147,.056,.41,.031,-o*.257),mr(pr,o*.102,.117,.151,.053,.396,.036,-o*.275),mr(Ju,o*.106,.067,-.17,.072,.055,.014),mr(Ju,o*.145,.26,.168,.044,.038,.011),mr(Ui,o*.169,-.131,0,.065,.12,.158);mr(Ju,0,-.107,-.145,.083,.075,.025);let i=la();pn(ud,0,.005,0,.156,.173,.17),pn(Ui,0,-.112,0,.131,.056,.148),pn(pr,0,-.081,-.046,.156,.07,.167),pn(S_,0,.012,-.066,.164,.088,.147),pn(4093333,0,.048,-.109,.138,.018,.101),pn(Ui,0,.064,-.056,.171,.028,.163),mr(Ui,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])pn(Ui,o*.151,.008,-.035,.025,.044,.041),pn(Ju,o*.164,.008,-.035,.018,.025,.023),pn(pr,o*.069,.011,.071,.043,.16,.094);let e=la();Sn(oa,0,.093,.074,.304),Sn(pr,.082,.099,.096,.095),Sn(ud,.02,.089,.087,.021),pn(aa,0,-.15,0,.087,.086,.085);let t=la();Sn(oa,0,.081,.058,.294),Sn(Gs,.038,.086,.076,.149),Sn(pr,-.063,.076,.073,.038),Sn(Ui,-.105,.069,.071,.05),pn(Ui,0,-.196,0,.071,.096,.067),pn(pr,0,-.178,.036,.063,.066,.036),pn(Ui,0,-.197,-.053,.05,.049,.039);let n=la();Sn(oa,0,.119,.092,.43,1,1.055),Sn(Gs,.038,.12,.109,.143),Sn(pr,-.063,.108,.105,.031),pn(aa,0,-.206,0,.1,.108,.106),pn(Gs,0,-.203,-.067,.096,.107,.065);let r=la();Sn(oa,0,.093,.065,.42),Sn(aa,-.061,.096,.071,.302),Sn(ud,.081,.101,.099,.029),Sn(pr,.042,.099,.098,.035);for(let o of[-.02,-.092])Sn(Gs,o,.092,.088,.023);pn(aa,0,-.215,-.053,.087,.082,.155),mr(Ui,0,-.265,-.053,.157,.046,.284),pn(Gs,0,-.211,-.152,.082,.054,.069);let s=la();return[i,e,t,n,r,s,t,n,r,s]}var Br=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],b1=[];function _i(i,e,t,n=t){b1.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)_i(i,e,new qn(...Br[i]).distanceTo(new qn(...Br[e])));for(let i=0;i<2;i++){_i(i,4,.312,.325),_i(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new qn(s,o,a).setLength(l).add(new qn(...Br[r]));_i(r,Br.length,l),Br.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),_i(i,t+1,.235,.586),_i(i+2,t+3,.33,.849),_i(1-i,t,.398,.751),_i(i,t+2,.537,.918),_i(3-i,t+2,.36,.687),_i(4,t+1,.219,2),_i(4,t,.218,2)}_i(7,11,.211,1.19);_i(8,12,.196,1.91);var T_=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Ku=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],On=new qn,ca=new qn,ua=new qn;function A_(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];On.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(On),r.y-=18.8*Ml*Ml}for(let n=0;n<6;n++){for(let[r,s,o,a]of b1){let l=e[r],c=e[s],u=On.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Oe(u,o,a)/u-1)/(Ku[r]+Ku[s]);l.addScaledVector(On,f*Ku[r]),c.addScaledVector(On,-f*Ku[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=Pe(o,a),c=l+T_[r]-s.y;if(c<=0)continue;ua.set(l-Pe(o+.08,a),.08,l-Pe(o,a-.08)).normalize(),On.subVectors(s,t[r]);let u=Math.min(0,On.dot(ua));s.addScaledVector(ua,Math.min(c,.24)*ua.y),On.addScaledVector(ua,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(On).addScaledVector(ua,u*.24)}}}var bl=new qn,Nr=new qn,$u=new qn,fd=new qn,hd=new qn,v1=new bt;function y1(i){let{p:e,group:t}=i,n=t.children;fd.lerpVectors(e[0],e[1],.5),hd.lerpVectors(e[2],e[3],.5),bl.subVectors(e[1],e[0]).normalize(),Nr.subVectors(fd,hd).normalize(),$u.crossVectors(bl,Nr).normalize(),bl.crossVectors(Nr,$u).normalize(),n[0].position.lerpVectors(fd,hd,.542),n[0].quaternion.setFromRotationMatrix(v1.makeBasis(bl,Nr,$u)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){Nr.subVectors(e[o],e[a]).normalize(),ca.crossVectors(Nr,$u),ca.lengthSq()<.01&&ca.crossVectors(Nr,bl),ca.normalize(),On.crossVectors(ca,Nr),n[s].quaternion.setFromRotationMatrix(v1.makeBasis(ca,Nr,On)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function M1(i){let e,t=[];function n(){e??=w_();let a=new wt;a.name="Rally driver";let l=new xt({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let u=new ot(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:Br.map(()=>new qn),old:Br.map(()=>new qn)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,u,f,p,d){let x=t.find(b=>!b.group.visible);x||(t.length<10?(x=n(),t.push(x)):x=t.reduce((b,w)=>b.age>w.age?b:w)),x.age=x.acc=0,x.group.visible=!0,x.material.opacity=1,x.material.color.setHex(d??16777215).lerp(new $e(16777215),.81);let y=p&1?1:-1,g=new qn((p&4?-1:1)*(5.8+p%11*.127),y*2.9,-y*4.71),h=new qn(y*9.4+Oe(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let b=0;b<Br.length;b++){let w=x.p[b].fromArray(Br[b]);On.crossVectors(g,w).add(h),(b===6||b===10)&&(On.y+=3,On.x+=(b===6?-1:1)*1.48),(b===8||b===12)&&(On.y-=1.33,On.z+=b===8?-2:2),w.x+=a+y*.426,w.y+=l+1.65,w.z-=c,x.old[b].copy(w).addScaledVector(On,-Ml)}y1(x)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Oe((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=Ml;)A_(l),l.acc-=Ml;y1(l)}}}return{launch:s,update:o,reset:r}}function S1(i){let e=x1(i),t=M1(i),n=p1(i),r=new Cs(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new Qt,u=new k;function f(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function p(h,b,w,m,v){let _=v/(1+.05*m);_>r.intensity&&(r.position.set(h,b,-w),r.intensity=_),l=Math.max(l,Math.min(1,_/310)/(1+m*.06))}function d(h,b,w,m){for(s=h,r.intensity*=Math.exp(-m*6),l*=Math.exp(-m*6.5);a<h.spent.length;a++){let v=kn[h.spent[a]],_=Math.hypot(v.x-b.x,v.s-b.s);if(_>112)continue;let A=Pe(v.x,v.s)+.74;e.burst(v.x,A,v.s,0,"drum",v.id+207,14498067),p(v.x,A+1.1,v.s,_,224)}for(let v of h.list){let _=o[v.i]??={round:0,wreck:0,hit:0},A=w[v.i],T=Math.hypot(v.x-b.x,v.s-b.s),S=Nd[h.series||0][v.model].color;if(v.det&&(_.det||0)<v.det&&Math.hypot(v.tx-b.x,v.ts-b.s)<115&&(e.burst(v.tx,v.ty,v.ts,0,"wreck",v.i*3041+v.det,15307558),p(v.tx,v.ty+1.56,v.ts,Math.hypot(v.tx-b.x,v.ts-b.s),346)),_.det=v.det,v.exploded>(_.exploded||0)){let M=Math.hypot(v.ex-b.x,v.es-b.s);M<120&&(e.burst(v.ex,v.ey,v.es,0,"wreck",v.i*137+v.exploded,16742935),p(v.ex,v.ey+1.4,v.es,M,330))}if(_.exploded=v.exploded,v.fogT>=0&&v.fogT!==_.fog&&T<110&&h.t-v.fogT<4&&e.burst(v.fx,Pe(v.fx,v.fs)+.75,v.fs,0,"smoke",v.i*471+v.use,3421751),_.fog=v.fogT,_.round<v.round&&T<100&&vr(v.model)==="rocket")p(v.rx,v.ry,v.rs,T,39);else if(_.round<v.round&&T<100){let M=v.target>=0?h.list[v.target]:null;if(M){let C=M.x+Math.sin(v.round*14)*.56,R=M.s-1.82;e.burst(C,M.y+1.07+.23*Math.sin(v.round*2),R,M.v,"hit",v.round,S)}else if(v.target===-1){let C=v.x+v.dx,R=v.s+v.beam,E=Pe(C,R);v.y+1.91+v.dy<E+.25&&e.burst(C,E+.08,R,0,"sand",v.round,S)}T<18&&p(v.x+(v.round%2?1:-1)*.86,v.y+1.73,v.s+2.3,T,7)}if(_.wreck<v.wreck&&T<160&&(v.reboot||v.out)){let M=113*v.i+244*v.wreck+Math.round(v.s*3);A.update(v,0,h.t);let C=M&1?1:-1;_.toss={x:v.x,y:v.y,s:v.s,age:0,v:v.launchV*Math.cos(v.yaw),vx:v.launchX,sign:C,base:A.group.quaternion.clone()},e.burst(v.x,v.y+1,v.s,v.launchV,"wreck",M,S),t.launch(v.x,v.y,v.s,v.launchV,v.launchX,M,S),p(v.x,v.y+1.85,v.s,T,462)}else v.hit>_.hit+.22&&T<80&&!v.out&&!v.reboot&&v.event!==3&&e.burst(v.x,v.y+.7,v.s+1.17,v.v,"crash",v.i+Math.floor(h.t*16),S);_.hit=v.hit,_.wreck=v.wreck,_.round=v.round,!v.out&&!v.reboot&&(_.toss=null)}}function x(h,b,w){let m=o[h.i].toss;if(!m||m.age>=3.5)return!1;let v=m.age=Math.min(3.5,m.age+w),_=(1-Math.exp(-v*1.78))*.39,A=m.x+_*(m.vx-9*m.sign),T=m.s+_*m.v,S=Pe(A,T),M=v<1.16?7.6*v*(1.16-v):v<1.66?5.7*(v-1.16)*(1.66-v):0,C=Math.PI*Math.min(1,v/.99)+.32*Math.sin((v-.99)*12)*Math.exp(-3*Math.abs(v-.99)),R=S+Math.max(0,m.y-S)*(1-Oe(v*2,0,1))+M+.92+.27*Math.abs(Math.sin(C));return c.setFromEuler(b.group.rotation.set(-.46*Math.sin(Math.min(v/1.45,1)*Math.PI),-m.sign*_*2,m.sign*C,"YXZ")),b.group.quaternion.copy(m.base).multiply(c),u.set(0,.92,0).applyQuaternion(b.group.quaternion),b.group.position.set(A,R,-T).sub(u),b.group.visible=b.shade.visible=!0,b.shade.position.set(A,S+.06,-T),b.shade.material.opacity=.63/(1+M),v>=1.16&&!m.contact&&(m.contact=!0,e.burst(A,S+.42,T,0,"crash",h.i,7957847)),m.cx=A,m.cy=R,m.cs=T,!0}function y(h,b,w){let m=o[h.i]?.toss;if(!m)return!1;let v=m.age,_=Oe(v*1.6,0,1),A=m.cx+m.sign*(6.5+_*8.5),T=m.cs-12.8+_*17+Math.min(v,1.9)*2.6;return b.position.set(A,Math.max(Pe(A,T)+1.4,m.cy+3.4),-T),w.set(m.cx+m.sign*Math.min(v*5,3.5),m.cy+.94,-m.cs-1.4),!0}function g(h,b){n.update(s,h,b),e.update(h,b),t.update(h)}return{reset:f,step:d,tumble:x,follow:y,update:g,get shake(){return l}}}function E_(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new Yi(e.map(s=>new He(...s)),32),n=new Rt({uniforms:i,vertexShader:`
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
   }`}),r=new gn(t,n,48);return r.castShadow=!0,r}function C_(i){let e=new li().copy(new Wt(1,1)),t=1392;e.setAttribute("source",new dn(new Float32Array(t*4),4)),e.setAttribute("kind",new dn(new Float32Array(t),1));let n=new Rt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new ot(e,n);return r.renderOrder=3,r}function R_(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let u=a|0,f=l|0,p=u+1&c-1,d=f+1&c-1,x=a-u,y=l-f;return x*=x*(3-2*x),y*=y*(3-2*y),(n[f*t+u]*(1-x)+n[f*t+p]*x)*(1-y)+(n[d*t+u]*(1-x)+n[d*t+p]*x)*y}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new Un(r,t,t);return o.wrapS=o.wrapT=Ln,o.generateMipmaps=!0,o.magFilter=jt,o.minFilter=Nn,o.needsUpdate=!0,o}function I_(i){let e=new Rt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new gn(new Wt(4,4).rotateX(-Math.PI/2),e,48)}function w1(i){let e={clock:{value:0},noiseMap:{value:R_()}},t=E_(e),n=C_(e),r=I_(e);for(let l of[t,n,r])l.frustumCulled=!1,i.add(l);let s=[];function o(l,c,u){for(let f=0;f<u;f++){let p=l+(f===2?-.82:f===1?.91:0),d=Lt(p)+c*(cn(p)+.5+(f===1?.37:f===2?.72:0)),x=Pe(d,p),y=3.85*Math.sin(d*17.3+p*.8),g=new bt().makeRotationY(y).setPosition(d,x,-p),h=Pe(d+.5,p)-Pe(d-.5,p),b=Pe(d,p-.5)-Pe(d,p+.5),w=new bt().set(1,0,0,d,h,1,b,x+.055,0,0,1,-p,0,0,0,1);s.push({x:d,y:x,s:p,seed:y,drum:g,spill:w})}}for(let l of[6,28,43,57.5,102,125,173])o(l,-1,l===6||l===102?3:2);for(let l of[14.25,32,42,80,124,185])o(l,1,l===14.25?3:2);for(let l=298;l<Pn;l+=Math.round(145+55*Math.sin(l*8)))Math.abs(l-Math.round(l/1e3)*1e3)>25&&o(l,l%2?1:-1,l%3===1?3:2);for(let l=1e3;l<=Pn;l+=1e3)for(let c of[-1,1])o(l-4,c,2);s.sort((l,c)=>l.s-c.s);let a=-1/0;return(l,c,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(c.s-a)<8)return;a=c.s;let f=0,p=0,{source:d,kind:x}=n.geometry.attributes;for(let y of s){let{x:g,y:h,s:b,seed:w,drum:m,spill:v}=y;if(!(b<c.s-46)){if(b>c.s+168)break;t.setMatrixAt(f,m),r.setMatrixAt(f,v),f++;for(let _=-12;_<=16;_++)d.setXYZW(p,g,h+.99,-b,w),x.setX(p++,_)}}t.count=r.count=f,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=p,d.needsUpdate=x.needsUpdate=!0}}var{sin:zr,cos:as,PI:Ni,abs:P_,max:ZS,min:T1}=Math,Fi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},D_={4:Fi.nitro,5:Fi.repair,6:Fi.shield,7:Fi.fury,11:Fi.bomb,12:Fi.emp,13:Fi.smoke},Yn=1712163,L_=2301983,U_=3222569,Or=9407875,Hs=4999235,Sl=8799273,ju=16759316;function Qu(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new An(n);return r.colorSpace=Ut,r.anisotropy=4,r}function F_(){let i=Qu((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,Ni*2),e.fill())}});return i.wrapS=i.wrapT=Ln,new xt({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function N_(i,e){let t=Gt(),{box:n,bar:r,put:s}=t;function o(f,p,d,x){n(Yn,f,p,d,x,.22,.046);for(let y=0;y<5;y++)n(ju,f+x*(y-2)*.188,p,d+.027,x*.091,.236,.013,0,0,-.48)}function a(f,p,d,x,y,g,h=0,b=0){s(new Ft(x,y,6,24),g,f,p,d,h,b)}if(i==="tires"){for(let f=0;f<3;f++){let p=f===2?.07:f===0?-.52:.53,d=f===2?.83:.23,x=f===2?.04:-.11,y=f===2?.57:Ni*.5;a(p,d,x,.374,.156,L_,y);for(let g=0;g<20;g++){let h=2*Ni*g/20,b=as(h)*.52,w=zr(h)*.52,m=new Qt().setFromEuler(new Tn(y,0,h));s(new un(.057,.111,.225),U_,p+b,d+w*as(y),x+w*zr(y),m)}a(p,d-.102*zr(y),x+.102*as(y),.295,.019,Hs,y)}o(0,.29,.473,1.86);for(let f of[-1,1])n(Sl,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let p=f===0?-.48:.46,d=f===0?-.17:.09,x=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[p,0,d],[p,x,d],24);for(let y of[.04,x*.31,x*.68,x-.02])a(p,y,d,.42,.023,Hs,Ni*.5);r(16768925,.422,[p,x*.38,d],[p,x*.61,d],24),r(Yn,.083,[p+.21,x,d],[p+.21,x+.036,d],10),n(Yn,p,.49*x,d+.428,.212,.212,.02,0,0,Ni*.25),n(ju,p,.49*x,d+.442,.162,.162,.015,0,0,Ni*.25),n(Yn,p,.51*x,d+.455,.042,.11,.012),n(Yn,p,.423*x,d+.455,.04,.034,.012);for(let y=0;y<12;y++)n(y%2?Sl:Hs,p+.36*zr(y*.21),x*.21+.024*y,d+.415*as(y*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(Sl,0,.46,0,1.48,.71,1.02,.04,0,.03),n(Yn,0,.19,.04,1.78,.23,1.13),n(Hs,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(Yn,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let p=0;p<4;p++){let d=p*.25-.39;r(Or,.074,[.57*f,1.03,d],[.96*f,.69,d],8),r(Hs,.077,[.96*f,.69,d],[.92*f,.41,d],8),r(Yn,.053,[.34*f,.78,d],[.34*f,1.18,d],8),r(Sl,.109,[.34*f,1.18,d],[.34*f,1.21,d],8)}for(let p=0;p<6;p++)n(p%2?Or:Yn,.52*f,.75+p*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,p,d]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,d,[f,p,.51],[f,p,.646],16),a(f,p,.655,d-.021,.018,Or),r(Or,d*.32,[f,p,.66],[f,p,.705],8);r(Sl,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(Hs,0,2,0,.08,4.28,.083),n(Yn,0,.27,0,.18,.61,.18),n(ju,0,.55,0,.19,.102,.19),n(Or,0,4.17,0,1.23,.045,.075);else{let f=Fi[i],p=i==="smoke"||i==="emp"||i==="bomb";if(n(Yn,0,.54,0,1.48,.94,1.11),p){n(3490643,0,.574,0,1.46,.612,1.192);for(let d of[-1,1]){r(Or,.027,[.352*d,1.09,0],[.352*d,1.24,0]);for(let x=0;x<3;x++)n(f,.66*d,.429+x*.093,.627,.134,.05,.025,0,0,d*.25);for(let x of[.253,.848])n(f,0,x,.614*d,1.068,.039,.026)}r(Yn,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(Hs,0,1.06,0,1.55,.124,1.14);for(let d of[-1,1]){n(Yn,0,.55,.586*d,.94,.538,.042),n(Yn,.767*d,.548,0,.09,.56,.68);for(let x of[-1,1])n(Yn,.65*d,.556,.5*x,.242,1.11,.24),n(Or,.65*d,.873,.607*x,.146,.21,.054),r(Or,.039,[d*.637,.238,.6*x],[d*.637,.238,.646*x],6);for(let x=-2;x<=2;x++)n(Or,.627*d,1.15,x*.17,.165,.068,.112);n(Yn,0,.545+.484*d,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new dt(u,2)),l}function B_(i){let e="#"+(Fi[i]??ju).toString(16).padStart(6,"0");return Qu(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*Ni),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*Ni),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?Ni:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*Ni),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function O_(i,e,t,n=!1){let r=new gn(e,t,64);return r.instanceMatrix.setUsage(kt),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function z_(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new ht;o.setAttribute("position",new dt(t,3)),o.setAttribute("color",new dt(n,3));let a=new Ya(o,new Io({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ci}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let d of c.list){let x=s.get(d.i)||[0,0],y=d.flash||0,g=d.hit||0;if(!c.test&&P_(d.s-u.s)<70&&(y>x[0]+.15||g>x[1]+.08)){let h=y>x[0]&&D_[d.event]||16747044;for(let b=0;b<42&&r.length<210;b++){let w=b%2?1:-1,m=Math.random;r.push({x:d.x+w*.92,y:d.y+.47+m()*.8,z:-d.s-.53,dx:w*(1+m()*10)+d.vx,dy:1+m()*9,dz:-d.v*(.32+m()*.81)+m()*6,life:.2+m()*.4,c:new $e(b%4?h:16776416)})}}s.set(d.i,[y,g])}let p=0;for(let d=0;d<r.length;d++){let x=r[d];if(x.life-=f,x.dy-=f*20,x.life<=0)continue;r[p]=x;let y=.006+.009*T1(1,x.life*5);x.x+=x.dx*f,x.y+=x.dy*f,x.z+=x.dz*f;let g=T1(1,x.life*5);t.set([x.x,x.y,x.z,x.x-x.dx*y,x.y-x.dy*y,x.z-x.dz*y],p*6),n.set([x.c.r*g*3,x.c.g*g*3,x.c.b*g*3,x.c.r*g*.1,x.c.g*g*.1,x.c.b*g*.1],p*6),p++}r.length=p,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function A1(i){let e={},t={},n=[],r=F_(),s=new Wt(1,1),o=(h,b,w=!1)=>{let m=O_(i,h,b,w);return n.push(m),m};for(let h of["tires","barrel","wreck","jump",...Object.keys(Fi)])e[h]=o(N_(h,r),r,!0);for(let h of["jump","danger",...Object.keys(Fi)])t[h]=o(s,new Ct({map:B_(h),alphaTest:.37,side:Pt}));let a=Qu((h,b)=>{let w=h.createLinearGradient(0,0,b,0);for(let[v,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])w.addColorStop(v,"rgba(255,255,255,"+_+")");h.fillStyle=w,h.fillRect(0,0,b,b),h.globalCompositeOperation="destination-in";let m=h.createLinearGradient(0,0,0,b);m.addColorStop(0,"#fff0"),m.addColorStop(1,"#ffff"),h.fillStyle=m,h.fillRect(0,0,b,b)}),l=Qu((h,b)=>{let w=h.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);w.addColorStop(0,"#fff"),w.addColorStop(.39,"#ffffff6b"),w.addColorStop(.65,"#ffffff21"),w.addColorStop(1,"#ffffff00"),h.fillStyle=w,h.fillRect(0,0,b,b)});function c(h,b){return o(s,new Ct({map:h,transparent:!0,opacity:b,blending:ci,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),p=o(s,new Ct({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d=new It,x=new $e,y=z_(i);function g(h,b,w,m,v,_=1,A=1,T=0,S=0,M){d.position.set(b,w,m),d.rotation.set(T,v,S,"YXZ"),d.scale.set(_,A,1),d.updateMatrix(),M!==void 0&&h.setColorAt(h.count,x.setHex(M)),h.setMatrixAt(h.count++,d.matrix)}return(h,b,w)=>{for(let m of n)m.count=0;if(y(h,b,w),!h.test){for(let m=b.cursor||0;m<kn.length;m++){let{x:v,s:_,kind:A}=kn[m],T=_-b.s;if(T>196)break;if(T<0||A==="barrel"&&h.spent.includes(m))continue;let S=Pe(v,_),M=-Math.atan(Vi(_)),C=Fi[A],R=-_,E=as(M),I=zr(M),U=Math.atan(Pe(v-I*.5,_+E*.5)-Pe(v+I*.5,_-E*.5)),B=Math.atan(Pe(v+E*.5,_+I*.5)-Pe(v-E*.5,_-I*.5));g(e[A],v,S,R,M,1,1,U,B),g(p,v,S+.048,R,M,3.65,2.72,-Ni*.5+U,B);let K=Math.atan2(b.x-v,T+9),V=Oe((T-30)/95,0,1),fe=Oe(T/9,.035,1);if(C){let X=1+.09*zr(h.t*6.3+m),re=2.61+V*1.16,oe=(1.44+V*1.5)*fe;g(f,v,S+1.05+3.6*fe,R,K,1.62*X*fe,7.2*fe,0,0,C),g(u,v,S+re,R,K,oe*2.9*X,oe*2.9*X,0,0,C),g(t[A],v+.15*zr(K),S+re,R+.15*as(K),K,oe,oe),g(u,v,S+.075,R,M,4.5,4,-Ni*.5+U,B,C),g(t[A],v+.654*zr(M),S+.547,R+.654*as(M),M,.522,.522)}else{let X=(.92+1.32*V)*fe;g(t.danger,v,S+1.98+V*.78,R,K,X,X)}}for(let[m,,v]of Ai){let _=m-v*.57;if(!(_<b.s-12||_>b.s+212))for(let A of[-1,1]){let T=Lt(_)+A*(cn(_)+.38),S=Pe(T,_),M=-Math.atan(Vi(_-27))-.18*A;g(e.jump,T,S,-_,M),g(t.jump,T+.068*zr(M),S+2.82,-_+.068*as(M),M,1.32,2.64)}}}for(let m of n)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0))}}function k_(){let e=new Uint8Array(16384),t=2389,n=Float32Array.from(e,()=>(t=t*16807%2147483647)/2147483647),r=(a,l,c)=>n[(l&c)*128+(a&c)],s=(a,l,c)=>a+(l-a)*c*c*(3-2*c);for(let a=0;a<e.length;a++){let l=0;for(let c=0;c<5;c++){let u=16>>c,f=a%128/u,p=(a>>7)/u,d=f|0,x=p|0,y=128/u-1;l+=s(s(r(d,x,y),r(d+1,x,y),f-d),s(r(d,x+1,y),r(d+1,x+1,y),f-d),p-x)*(.51/2**c)}e[a]=255*l}let o=new Un(e,128,128,zo);return o.wrapS=o.wrapT=Ln,o.magFilter=o.minFilter=jt,o.needsUpdate=!0,o}var V_;function E1(){let i=yr().points,e=24,t=3*e,n=new li().copy(new Wt(1,1)),r=new dn(new Float32Array(3*t),3),s=new dn(new Float32Array(4*t),4);n.setAttribute("centerPoint",r),n.setAttribute("info",s);let o=new Rt({uniforms:{mist:{value:V_??=k_()},hood:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),a=new ot(n,o);a.frustumCulled=!1,a.renderOrder=5,a.name="Damage vent trails";let l=[0,0,0],c=null;function u(f,p,d){let x=c===null?1:Math.max(0,f.clock-c);c=f.clock,o.uniforms.hood.value=Number(d);let y=0;for(let g=0;g<3;g++){let[h,b,w]=i[g],m=g-1,v=Math.min(1,Math.max(0,(f.damage[g]-5)/19));l[g]+=(v-l[g])*(1-Math.exp(-x*8));let _=l[g];if(!(_<.015))for(let A=0;A<e;A++){let T=(f.clock*1.38+8+A/e+g*.34)%1,S=A*4.43+g*2.4,M=Math.sin(15*T+S)*.045+Math.cos(T*6+S)*.18*T,C=T*(.55+Math.min(5.8,p.v*.114))*(.33+.67*Math.min(1,T*2.5)),R=m*(.48*C+.29*T)-p.steer*T*.6+M,E=T*(1.21+_*1.72+.28*Math.sin(S))+.065*Math.sin(S+T*9)*T;r.setXYZ(y,h+R,b+.057+E,w+.018+C),s.setXYZW(y,.14+.11*_+T*(.6+1.2*_),T,S,(.15+.56*_)*Math.sqrt(_)),y++}}a.visible=!!y&&!p.out,n.instanceCount=y,r.needsUpdate=s.needsUpdate=!0}return{attach(f,p,d){i=yr(p,d).points,c=null,l.fill(0),f.children[0].add(a)},detach(){a.removeFromParent()},update:u}}var G_=new Di(1,1,1,1,.16),H_=new xt({roughness:.46,metalness:.32}),W_=15266556,pd=1203656,C1=9609137,fa=1055014,X_=new k(0,1,0),R1=[-1,1];function I1(){let i=new wt,e=new gn(G_,H_,38);i.name="42 \xB7 Rival",e.frustumCulled=!1,e.castShadow=!0,i.add(e);let t=new k,n=new k,r=new It,s=new $e,o=0;function a(f){r.updateMatrix(),e.setMatrixAt(o,r.matrix),e.setColorAt(o++,s.setHex(f))}function l(f,p,d,x,y,g,h){r.position.set(p,d,x),r.scale.set(y,g,h),r.quaternion.identity(),a(f)}function c(f,p,d,x,y,g,h,b){t.set(p,d,x),n.set(y,g,h),r.position.lerpVectors(t,n,.5),r.scale.set(b,t.distanceTo(n),b),r.quaternion.setFromUnitVectors(X_,n.sub(t).normalize()),a(f)}function u(f,p,d,x){o=0;let y=.013*Math.sin(f*23)*x,g=.204+y-.028*p;l(pd,0,g,0,.29,.135,.234),l(fa,0,g,.098,.202,.117,.111),l(W_,0,g+.11,-.019,.296,.127,.166),l(fa,0,g+.11,-.105,.26,.088,.022),l(C1,0,g+.11,.066,.18,.042,.014),c(fa,-.11,g+.09,.035,-.168,g+.25,.095,.012),l(f%1.2<.46?16729105:6366484,-.168,g+.25,.095,.036,.036,.036);for(let w of R1){l(7666943,w*.061,g+.117,-.12,.063,.035,.014);for(let m of R1){let v=Math.sin(18*f)*w*m*x,_=w*.25,A=m*.183+.051*v,T=.025+.05*Math.max(0,v);c(fa,w*.093,g,m*.057,_,g+.013,A,.051),l(pd,_,g,A,.08,.064,.075),c(C1,_,g,A,_*1.22,T,A,.042),l(fa,_*1.22,T,A,.083,.062,.09)}}let h=-.196-.16*p,b=.396-.354*p;c(pd,.136,g,0,.19,.174,-.105,.066),c(14129493,.19,.174,-.105,.04,b,h,.032),l(fa,.04,b,h,.137,.097,.099),e.count=o,e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0}return{group:i,update:u}}var ef=k,{sin:Rn,cos:ls,PI:Ws}=Math,P1=new ef(0,1,0),Qi=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function ha(i,e){let t=Math.abs(i),n=1.132+.049*(e+1.32)-.022*Qi((t-.25)/.31),r=Qi((.355-t)/.055)*Qi((e+1.2)/.062)*Qi((-.51-e)/.08);return n+(1.216-n)*r+.71*Math.max(0,e+.43)*Qi((.78-t)/.24)}function tf(){let i=new wt;i.name="42";function e(P,he=.55,me=.34){return new xt({color:P,metalness:he,roughness:me})}let t=e(15332351,.31,.22),n=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),u=new Ct({color:5303551}),f=new Ct({color:16121855}),p=new Ct({color:16731672}),d=new Map;function x(P,he=0,me=0,Re=0){let Se=new wt;return Se.position.set(he,me,Re),P.add(Se),Se}function y(P,he,me,Re,Se,Ie){let Me=new ot(he,me);return Me.position.set(Re,Se,Ie),P.add(Me),Me.castShadow=!me.isMeshBasicMaterial,Me.receiveShadow=!0,Me}function g(P,he){return d.has(P)||d.set(P,he()),d.get(P)}function h(P,he,me,Re,Se,Ie,Me,Ce,Qe=0){let tt=Qe?g([Ie,Me,Ce,Qe].join(),()=>new Di(Ie,Me,Ce,2,Qe)):g("cube",()=>new un),O=y(P,tt,he,me,Re,Se);return Qe||O.scale.set(Ie,Me,Ce),O}function b(P,he,me,Re,Se,Ie,Me,Ce="y",Qe=16){let tt=y(P,g("tube"+Qe,()=>new lr(1,1,1,Qe)),he,me,Re,Se);return tt.scale.set(Ie,Me,Ie),Ce==="x"&&(tt.rotation.z=Ws/2),Ce==="z"&&(tt.rotation.x=Ws/2),tt}function w(P,he,me,Re,Se,Ie){let Me=y(P,g("sphere",()=>new xn(1,18,12)),he,me,Re,Se);return Me.scale.setScalar(Ie),Me}function m(P,he,me){P.position.copy(he),P.scale.y=P.position.distanceTo(me),P.quaternion.setFromUnitVectors(P1,v.subVectors(me,he).normalize())}let v=new ef;function _(P,he,me=t){let Re=x(P);return b(Re,s,0,.5,0,he*.65,1),b(Re,r,0,.42,0,he,.67),b(Re,me,0,.36,0,he*1.08,.42),b(Re,l,0,.68,0,he*1.09,.065),Re}let A=x(i),T=x(A),S=x(T,0,.148,-.028);b(T,r,0,-.101,0,.077,.081),b(T,s,0,-.114,0,.083,.015),h(T,o,0,0,0,.202,.185,.161,.042),h(T,t,0,.009,-.027,.211,.153,.148,.035),h(T,r,0,-.061,-.099,.092,.021,.016,.005);for(let P=0;P<4;P++)h(T,P===3?n:u,-.029+.019*P,-.061,-.109,.011,.015,.003);h(T,r,0,.015,.081,.16,.14,.056,.012);for(let P=-2;P<=2;P++)h(T,s,0,.019+P*.018,.109,.113,.007,.013);for(let P of[-1,1])b(T,l,P*.076,.01,.084,.019,.143),b(T,o,P*.076,.054,.084,.022,.019),b(T,s,P*.112,.025,0,.039,.048,"x"),b(T,r,P*.14,.025,0,.035,.012,"x");b(T,r,0,.102,-.025,.058,.071),b(T,l,0,.105,-.025,.062,.016),h(S,r,0,.035,0,.291,.145,.143,.036),h(S,t,0,.059,.013,.31,.141,.142,.038),h(S,n,0,.108,-.041,.311,.026,.114,.012),h(S,r,0,.074,.083,.195,.052,.012,.005);for(let P=-3;P<=3;P++)h(S,P===-3?p:P===3?u:o,P*.023,.073,.09,.012,.026,.004);let M=[];for(let P of[-1,1]){let he=x(S,P*.073,.032,-.066);b(he,r,0,0,0,.072,.065,"z",32),b(he,s,0,0,-.028,.065,.018,"z",32),b(he,o,0,0,-.039,.059,.009,"z",32),b(he,c,0,0,-.044,.053,.009,"z",32);let me=x(he,0,0,-.049);M.push(me),b(me,u,0,0,0,.034,.006,"z",32),b(me,r,0,0,-.004,.026,.005,"z",32),b(me,c,0,0,-.007,.018,.005,"z"),w(me,f,-.011,.014,-.011,.008),w(me,f,.007,-.004,-.011,.003),h(he,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=P*.089,b(S,o,P*.155,.038,.009,.042,.025,"x"),b(S,s,P*.17,.038,.009,.028,.013,"x"),b(S,r,P*.18,.038,.009,.012,.013,"x",6)}let C=x(T,-.095,.069,.108);b(C,s,0,.034,0,.018,.042);for(let P=0;P<6;P++)b(C,r,0,.061+P*.009,0,.013,.006);b(C,s,0,.202,0,.004,.222),b(C,r,0,.313,0,.012,.031);let R=new Ct({color:16729606}),E=w(C,R,0,.34,0,.019),I=w(C,new Ct({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),U=["101101111001001","111001111100111"];function B(P,he,me,Re,Se){for(let Ie=0;Ie<2;Ie++)for(let Me=0;Me<15;Me++)U[Ie][Me]==="1"&&h(P,f,he-(Ie*4+Me%3-3)*Se,me+(2-Math.floor(Me/3))*Se,Re,Se*1.02,Se*1.02,.002)}h(T,n,0,.021,-.102,.113,.091,.012,.004),B(T,0,.021,-.11,.012),h(S,n,0,.114,-.1,.081,.049,.009,.004),B(S,0,.114,-.106,.008);let K=[];for(let P of[-1,1])for(let he of[-1,1]){let me=x(A);me.name="Grip "+P+" "+he,me.rotation.y=-P*(he<0?.54:2.43),h(me,a,0,.011,0,.083,.022,.103,.008),h(me,t,0,.027,0,.08,.028,.091,.009);for(let Se of[-1,1])h(me,s,.023*Se,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;w(me,r,0,.049,0,.023);let Re=x(A);b(Re,o,0,0,0,.033,.054,"x"),b(Re,s,P*.028,0,0,.022,.013,"x"),b(Re,r,P*.037,0,0,.011,.006,"x",6),K.push({s:P,front:he,foot:me,knee:Re,upper:_(A,.019,o),lower:_(A,.021)})}let V=.85;A.scale.setScalar(V);let fe=x(i),X=e(1645342,.025,.76),re=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];y(fe,new Yi(re.map(([P,he])=>new He(P,he)),48),X,0,0,0);let oe=e(16777215,.02,.53),te=256,be=512,ne=new Uint8Array(te*be*4);for(let P=0;P<be;P++)for(let he=0;he<te;he++){let me=he/te*Ws*2,Re=(P*te+he)*4,Se=me*17+.74*Rn(P*.021+2*me)+.12*ls(P*.013+6*me),Ie=9*Rn(Se)+5*Rn(Se*3+.38)+2*Rn(Se*6)+4*ls(me*32+P*.014)+5*ls(me*87+P*.07);ne.set([196+Ie,135+Ie,72+Ie,255],Re)}oe.map=new Un(ne,te,be),oe.map.colorSpace=Ut,oe.map.magFilter=jt,oe.map.minFilter=hh,oe.map.generateMipmaps=!0,oe.map.needsUpdate=!0;let H=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];y(fe,new Yi(H.map(([P,he])=>new He(P,he)),32),oe,0,0,0).rotation.x=Ws/2;let z=[];for(let P of[-1,1]){let he=x(i),me=x(i);b(me,o,0,0,0,.032,.054,"x"),b(me,l,P*.03,0,0,.024,.012,"x"),h(he,r,0,0,0,.069,.054,.061,.014);for(let Re=-1;Re<=1;Re++)h(he,s,-P*.014,.011,Re*.023,.056,.031,.019,.005),h(he,o,-P*.041,-.004,Re*.023,.018,.027,.019,.005);h(he,t,P*.029,0,0,.025,.05,.06,.009),h(he,n,0,.034,0,.069,.02,.073,.009);for(let Re=-1;Re<=1;Re++)h(he,t,-P*.024,.03,Re*.023,.033,.014,.019,.004),b(he,r,P*.031,.016,.021*Re,.006,.016,"x",8);h(he,u,P*.018,.045,0,.006,.003,.05),b(me,n,P*.025,0,0,.034,.013,"x"),b(me,s,P*.036,0,0,.017,.008,"x",8),z.push({hand:he,elbow:me,s:P,upper:_(i,.022,o),fore:_(i,.024)})}let se=[];for(let P=0;P<18;P++){let he=h(i,P%3?n:f,0,0,0,.003,.025,.003);he.material=P%3?p:f,he.castShadow=!1,se.push(he)}let pe=new Cs(16752949,0,.73,2);pe.position.set(.037,.075,-.36),i.add(pe);let xe=new ef,Ne=new ef;function le(P,he,me,Re,Se=0,Ie){let{progress:Me=1,dx:Ce=0,dz:Qe=0}=Ie||{},tt=Math.hypot(Ce,Qe),O=Math.max(2,Math.round(tt/.176)),L=Me*O,Q=Re*Qi(Me*8)*Qi((1-Me)*8),G=me?Rn(P*15)*Re:Rn(L*2*Ws)*Q,ee=tt?Q*Ce/tt:0;A.visible=!me,me?(T.position.set(.014*G,.342-.044*he+.012*Re*ls(P*30)+.003*Rn(P*4),-.05*he),T.rotation.set(-.13*he-.08*Re,.12*G,.058*G)):(T.position.set(.019*G+.022*ee,.215-.034*he-.018*Q+.006*Q*ls(L*4*Ws)+.003*Rn(P*4),-.035*he-.015*Q),T.rotation.set(-.36-.1*he-.1*Q,.09*G-.24*ee,.078*G-.055*ee),S.position.set(0,.123,-.067),S.rotation.set(.25-.14*he+.038*Rn(P*5),.12*Rn(P*3.4)-.26*ee,-.06*G+.04*Rn(P*3)));let J=P%1.4,we=J<.14||J>.24&&J<.35||Se>0;R.color.setHex(we?16736272:7673607),I.visible=we,E.scale.setScalar(we?.021:.017),Se&&(T.position.y+=.016*Se,T.rotation.z+=.115*Rn(P*13)*Se,S.rotation.y+=.27*ls(P*13)*Se),C.rotation.set(.86+.31*Q+.12*Rn(P*17),0,.15*Rn(P*12));for(let Te of M)Te.position.x=.009*Rn(P*3.4),Te.position.y=-.005-.006*he,Te.scale.y=1-.92*Math.pow(Math.max(0,ls(P*2.6)),170);for(let{s:Te,front:Z,foot:j,knee:ge,upper:ke,lower:ze}of K){let De=(Te*Z>0?.5:0)+(Z>0?.055:0),Xe=Math.floor(L-De),$=(L-De-Xe)/.415,Le=Xe<=0?0:Xe>=O?1:Qi((Xe+De-.29)/O),D=Xe<0?0:Xe>=O-1?1:Qi((Xe+De+.71)/O),Y=(Le+(D-Le)*Qi($)-Qi(Me))*i.scale.x,F=Xe>=0&&Xe<O&&$<1?.081*Rn(Ws*$)**2:0,W=.264*Te+Y*Ce,q=.169*Z+Y*Qe,ie=i.position,de=ha(ie.x+W,ie.z+q)-ie.y;j.position.set(W/V,de/V+F,q/V),j.rotation.x=Z*(.052+F*3),xe.set(.072*Te,-.076,.05*Z).applyQuaternion(T.quaternion).add(T.position),ge.position.lerpVectors(xe,j.position,.53),ge.position.x+=.132*Te,ge.position.z+=.085*Z,ge.position.y+=.175+.42*F-.022*he-.014*Q,m(ke,xe,ge.position),Ne.copy(j.position),Ne.y+=.049,m(ze,ge.position,Ne)}if(me)fe.position.set(.038+.087*(1-he),.109+.286*(1-he)+.008*G+.17*Se,-.364+.089*(1-he)),fe.rotation.set(.96-1.04*he+.59*Se,.41,0,"YXZ");else{let Te=1-he;fe.position.set(.038+.135*Te,.109+(.201-.073*Q)*Te+.008*G+.117*Se,-.364+.048*Te),fe.rotation.set((.77-.28*Q)*Te-.08+.54*Se,.41,0,"YXZ")}for(let{s:Te,elbow:Z,hand:j,upper:ge,fore:ke}of z){if(xe.set(Te*.126,.025,0).applyQuaternion(T.quaternion).add(T.position),me||xe.multiplyScalar(V),Te===1)j.position.set(.013,0,.215).applyQuaternion(fe.quaternion).add(fe.position),j.quaternion.copy(fe.quaternion),me?Z.position.set(.231,.239-.091*he,-.039+.024*G):Z.position.set(.215,.18-.039*he-.045*Q,-.051+.02*G);else if(me)j.position.set(-.148,.058+.054*(1-he)+.023*G,-.241+.048*G),j.rotation.set(-.24+.09*G,.4,.76),Z.position.set(-.235,.216-.057*he,-.071+.025*G);else{let De=-.226+.076*Q,Xe=i.position;j.position.set(-.12,.036+ha(Xe.x+-.12,Xe.z+De)-Xe.y+.072*Q,De),j.rotation.set(-.08,.28,.15+.27*Q),Z.position.set(-.192,.149-.044*he,-.067+.018*G)}m(ge,xe,Z.position),m(ke,Z.position,j.position)}let _e=Math.max(0,he*10-9);pe.intensity=.19*_e;for(let Te=0;Te<se.length;Te++){let Z=se[Te],j=(P*7+.378*Te)%1,ge=Te*2.4;Z.visible=_e>.005,Z.visible&&(v.set(ls(ge),.5+Rn(Te*21)*.4,Rn(ge)),Z.position.copy(v).multiplyScalar(j*.19).add(xe.set(.038,.018-.049*j*j,-.365)),Z.quaternion.setFromUnitVectors(P1,v.normalize()),Z.scale.set(.003,.028,.003).multiplyScalar(_e*(1-j)))}}return le(0,0,!1,0),{group:i,update:le}}var{sin:md,cos:D1,PI:L1}=Math,rf=12764614,q_=7767960,nf=1053978,gd=2632238,Y_=1394846,U1=i=>i>=24?4:i>=16?3:i>=8?2:i>0?1:0;function Z_(){let i=new xt({vertexColors:!0,metalness:.56,roughness:.33}),e=Gt(),t=Gt();e.box(gd,0,-.037,0,.294,.073,.216),e.box(nf,0,-.084,0,.239,.052,.174),e.box(nf,0,.003,0,.314,.015,.235);for(let o of[-1,1]){e.box(q_,o*.15,.014,0,.016,.014,.233),e.box(gd,0,.014,o*.111,.292,.014,.016),e.bar(13071679,.01,[o*.087,.014,-.097],[o*.087,.014,.097],10);for(let a=-1;a<=1;a++)e.box(rf,o*.087,.018,a*.07,.025,.014,.01),e.box(3618102,o*.12,.014,a*.061,.021,.017,.044)}for(let o=-4;o<=4;o++)e.box(5985360,0,.014,o*.021,.134,.01,.009);e.bar(13520922,.007,[-.082,.021,-.064],[-.021,.021,.046]),e.bar(4265993,.005,[.084,.02,.081],[.043,.019,-.05]);let n=e.finish(i);t.put(new Di(.304,.016,.225,1,.007),10794178,0,.031,0),t.box(nf,0,.04,0,.186,.002,.17);for(let o=-2;o<=2;o++)t.box(4016470,0,.046,o*.032,.174,.006,.027,.33),t.box(rf,0,.05,o*.032-.012,.172,.003,.003);for(let o of[-1,1]){t.box(Y_,o*.114,.04,0,.031,.003,.208);for(let a of[-.084,.084]){let l=o*.127;t.bar(gd,.014,[l,.04,a],[l,.043,a],12),t.bar(rf,.009,[l,.043,a],[l,.05,a],6),t.bar(nf,.004,[l,.05,a],[l,.0505,a],6)}for(let a=-1;a<=1;a++)t.box(16687665,o*.114,.043,.018*a,.028,.002,.008,0,-.36*o)}let r=t.finish(i);r.castShadow=!0;let s=[r];for(let o of[.19,.52,1]){let a=r.clone();a.geometry=r.geometry.clone();let{position:l,color:c}=a.geometry.attributes;for(let u=0;u<l.count;u++){let f=l.getX(u),p=l.getZ(u),d=Oe((f-p*.63-.015)/.19,0,1),x=Oe((-.04-f-p*.37)/.12,0,1),y=1-o*(.22+.47*d+.2*x);l.setXYZ(u,f-o*.045*d,l.getY(u)+o*(.132*d-.016*x),p+.014*o*d),c.setXYZ(u,c.getX(u)*y,c.getY(u)*y*y,c.getZ(u)*y*y)}a.geometry.computeVertexNormals(),s.push(a)}return{skins:s,coreMesh:n}}var J_;function F1(i){let{skins:e,coreMesh:t}=J_??=Z_(),n=[],r=new Qt,s=new Qt,o=new k,a=new k,l=new un(.116,.006,.011),c=new Ts(.193,.199,40).rotateX(-L1/2),u=new un(.026,.011,.187),f=new un(.056,.023,.103),p=new xt({color:rf,metalness:.65,roughness:.31});for(let h=0;h<3;h++)for(let b of[!1,!0]){let w=h-1,m=new wt,v=e[0].clone();m.name=(b?"Tail guard ":"Hood armor ")+h;let _=new Ct({color:5701083}),A=new ot(l,_);A.position.set(0,.025,.111);let T=b?null:new ot(c,_);T&&(T.position.y=.088,m.add(T)),m.add(t.clone(),v,A);let S=[-1,1].map(C=>{let R=new ot(u,p);return R.position.set(.11*C,.032,0),R.rotation.y=.22*C,m.add(R),R});i.add(m);let M=[];for(let C=0;C<4;C++){let R=C?new ot(f,p):e[3].clone();R.visible=!1,R.scale.copy(m.scale),i.add(R),M.push({mesh:R,velocity:new k,origin:new k,born:-10})}n.push({i:h,rear:b,anchor:m,lid:v,led:A,halo:T,clamps:S,signal:_,debris:M,side:w||(b?1:-1),prior:null,change:-10,repair:!1})}function d(h,b,w,m){let{anchor:v,side:_,rear:A,debris:T}=h;for(let S=m?0:1;S<T.length;S++){let M=T[S];M.born=w,M.origin.copy(v.position).applyQuaternion(r).add(o),M.velocity.set(_*(A?1.74:3.14)*(1+.53*S),A?5.2+S*.84:8.5+S*.76,(A?5:3)+S*.7),M.velocity.applyQuaternion(r),M.velocity.x+=b.vx+md(b.yaw)*b.v*.69,M.velocity.y+=b.vy,M.velocity.z-=D1(b.yaw)*b.v*.69}}function x(h,b){let w=h.clock;o.set(b.x,b.y,-b.s),r.setFromEuler(y.set(b.pitch,-b.yaw,b.roll,"YXZ")),s.copy(r).invert();for(let m of n){let{i:v,side:_,rear:A,anchor:T,lid:S,led:M,halo:C,signal:R,prior:E}=m,I=h.damage[v],U=U1(I);E!==null&&I!==E&&(m.change=w,m.repair=I<E,I>E&&U1(E)<U&&U>=2&&d(m,b,w,U===4)),m.prior=I;let B=w-m.change,K=Oe(1-B/.21,0,1),V=U===3;if(S.visible=U!==4,S.visible){S.geometry=e[U].geometry;let re=V?(.064+.044*Math.min(1,b.v/40))*md(w*32+v):0;S.rotation.z=_*(re+U*.014+K*.081*D1(B*52)),S.rotation.x=V?-.101+re:0,S.position.y=(V?.025:U*.003)+K*.018,S.scale.x=_}let fe=Oe(1-(I-24)/(v===1?12:8),0,1);for(let re of m.clamps)re.visible=U===4&&fe>0,re.visible&&(re.scale.z=fe,re.position.z=.093*(1-fe),re.position.y=.032+K*.016);let X=h.active&&h.panel===v;C&&(C.visible=X,C.scale.setScalar(1+K*.075)),M.position.y=U===4?.025:.054,R.color.setHex(K>.4?m.repair?9109423:16775340:X?16755481:U>1?16728085:U?16757832:5629183),U>1&&!X&&R.color.multiplyScalar(.66+.34*md(14*w));for(let re=0;re<m.debris.length;re++){let{mesh:oe,origin:te,velocity:be,born:ne}=m.debris[re],H=w-ne;if(oe.visible=H>=0&&H<1.72,!!oe.visible){if(a.copy(te).addScaledVector(be,H),a.y-=7.2*H*H,a.y<Pe(a.x,-a.z)){oe.visible=!1;continue}oe.position.copy(a).sub(o).applyQuaternion(s),oe.rotation.set(T.rotation.x+H*(10+3*re),_*H*5,H*_*(8+re))}}}}let y=new Tn;function g(h=3,b=2){let{points:w,size:m,angle:v,tail:_}=yr(h,b),[A,T,S,M,C,R,E]=_;for(let{i:I,rear:U,anchor:B,debris:K}of n){let V=I-1;U?(B.position.set(V*A,V?T:M,V?S:C),B.rotation.set(L1/2,V*.085,0,"YXZ"),B.scale.set(V?R:R*1.116,1.3,V?E:E*1.19)):(B.position.set(...w[I]),B.rotation.x=(V?-.088:-.173)-v,B.scale.setScalar(m));for(let fe of K)fe.mesh.scale.copy(B.scale)}for(let I of n){I.prior=null,I.change=-10;for(let U of I.debris)U.mesh.visible=!1,U.born=-10}}return{reset:g,update:x}}function K_(i,e=3,t=2){let n=i.children[0],r=n.getObjectByName("Hood cradle");if(!r)return;let s=n.getObjectByName(t===2?"Siege launcher":"Heavy receiver");if(!s)return;let o=s.parent,a=yr(e,t).roof;return r.userData.pivotY??=o.position.y,r.position.set(0,a-r.userData.pivotY,.62),o.position.set(0,a,.62),s}function N1(i=tf){let e=new wt,t=i(),n=F1(e),r=new wt;e.name="Repair deck",r.add(t.group),e.add(r);let s=[[-.13,-.34],...Vn.map(([d,x])=>[d-.038,x+.36])],o,a,l,c;function u(d,x=3,y=2){o=K_(d,x,y),a=yr(x,y),l=x===3&&y===2,c=x===0,s[0][1]=l?-.34:x===3&&(y===0||y===3)?-.56:-.79,r.position.set(...a.offset),r.rotation.x=-a.angle,r.scale.setScalar(a.size),n.reset(x,y),d.children[0].add(e),e.visible=!1}function f(d,x,y=!0){if(o&&(o.visible=!0),e.visible=y&&!x.out&&!x.reboot,!e.visible||(t.group.visible=d.active&&!x.done,n.update(d,x),!t.group.visible))return;let{panel:g,elapsed:h,travel:b,hit:w,from:m}=d,[v,_]=s[m+1],[A,T]=s[g+1],S=A-v,M=T-_,C=b*b*(3-2*b),R=v+S*C,E=_+M*C;t.group.position.set(R,ha(R,E),E),t.update(h,w,!1,b<1?1:0,0,{progress:b,dx:S,dz:M})}function p(d,x,y,g){o&&(o.visible=!1);let h=Oe((1.32-y)/.9,0,1),b=1-Oe(g/.72,0,1),w=t.group.position.x*(.06+.94*h)+.1*(1-h);d.position.set(w,1.78+.04*b,-.25-(l?.18:.045)*b),r.localToWorld(d.position);let m=a.angle+(c?.074:0);x.set(w,1.78+.04*b-2.74+.64*b+a.angle*3.4,-10.25-(l?.18:.045)*b),r.localToWorld(x),c&&(e.worldToLocal(d.position),d.position.z=-.68,e.localToWorld(d.position)),d.fov=69+20*h+5*b+m*24}return{attach:u,detach(){o&&(o.visible=!0),o=null,e.removeFromParent()},update:f,view:p}}var{min:$_,max:ma,abs:bi,sin:fn,cos:tr,PI:of}=Math,Bi=i=>(i=Oe(i,0,1),i*i*(3-2*i)),da=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function j_(){let e=da(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=Bi(o-c),p=Bi(a-u),d=l-1,x=c&d,y=c+1&d,g=(u&d)*32,h=(u+1&d)*32;return(n[g+x]*(1-f)+n[g+y]*f)*(1-p)+(n[h+x]*(1-f)+n[h+y]*f)*p}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),p=(o*22+a*4)*of*2/512+c*14+u*1.3+f*.62,d=(o*19+a*7)*of*2/512+c*11+u*2.2,x=p+.31*tr(p)+.33*fn(d-p);t[l]=e()*255,t[l+1]=Oe(125+fn(x)*83+tr(2*x+.7)*25+fn(d)*27,0,255),t[l+2]=(c*.57+u*.31+f*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(t[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*e())}let s=new Un(t,512,512,$n);return s.wrapT=s.wrapS=Ln,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=jt,s.minFilter=Nn,s.needsUpdate=!0,s}var Q_=[.963,.963,1.036,.906,.897];function e3(i){let e=1.42*fn(.039*i)+.47*fn(.102*i);return[-2.65+e+.84*fn(.061*i),2.65+e-.76*fn(.084*i),-6.02+1.82*fn(.026*i+.9)+.63*fn(.124*i+.21),6.13+1.78*fn(.043*i+2.45)+.74*tr(.112*i),3.6*fn(.031*i+.17)+.56*tr(.106*i)]}function t3(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,u)=>Oe(128+(t[a+c]-t[l+c])*u,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),u=4*(a*e+(l-1&r)),f=4*(a*e+(l+1&r)),p=4*((a-1&r)*e+l),d=4*((a+1&r)*e+l);n[c]=s(f,u,1,1.43),n[c+1]=s(d,p,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(d,p,3,.72)}let o=new Un(n,e,e,$n);return o.wrapS=o.wrapT=Ln,o.anisotropy=4,o.minFilter=Nn,o.magFilter=jt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function n3(i){let e=new xt({roughness:.97,vertexColors:!0}),t={value:0},n=t3(i),r=new Es().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=sr,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function B1(){let i=[],e=[],t=[],n=new Map;function r(c,u,f,p,d=1){let x=i.length/3,y=n.get(p);return y||(y=new $e(p),n.set(p,y)),i.push(c,u,f),e.push(y.r*d,y.g*d,y.b*d),x}function s(c,u,f,p){t.push(c,u,f,c,f,p)}function o(c,u,f,p,d,x=1,y=1){s(r(...c,d,x),r(...u,d,x),r(...f,d,y),r(...p,d,y))}function a(c,u,f,p,d,x,y){let g=c-p/2,h=c+p/2,b=f-x/2,w=f+x/2,m=u+d;o([g,u,w],[h,u,w],[h,m,w],[g,m,w],y,.77),o([h,u,w],[h,u,b],[h,m,b],[h,m,w],y,.77),o([h,u,b],[g,u,b],[g,m,b],[h,m,b],y,.77),o([g,u,b],[g,u,w],[g,m,w],[g,m,b],y,.77),o([g,m,w],[h,m,w],[h,m,b],[g,m,b],y)}function l(c){let u=new ht;u.setAttribute("position",new st(i,3)),u.setAttribute("color",new st(e,3)),u.setIndex(t),u.computeVertexNormals();let f=new ot(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>t.push(c,u,f)}}var xr=[0];for(let i=1;i<=40;i++)xr.push(i*.3);for(let i=1;i<=7;i++)xr.push(12+i*6/7);for(let i=1;i<=72;i++)xr.push(18+i*1.75);for(let i=1;i<=31;i++)xr.push(144+i*2.4);for(let i=1;i<=6;i++)xr.push(218.4+i*3.6);for(let i=1;i<=12;i++)xr.push(240+8*2**i);xr.unshift(...xr.slice(1).reverse().map(i=>-i));function*i3(i,e,t){let n=xr.length,r=e/2,s=new ht,o=n*(r+1),a=new Float32Array(o*3),l=new Float32Array(o*2),c=new Float32Array(o*4),u=new Float32Array(o),f=new Float32Array(o*3),p=new Uint16Array(r*(n-1)*6),d=0;for(let g=0;g<=r;g++){g%10===0&&(yield);let h=i+g*2,b=Lt(h),w=cn(h),m=ki(h),v=e3(h),_=h<500?46:1e3*Math.round(h/1e3),A=bi(h-_)<2.5&&_<=Pn;for(let T=0;T<n;T++){let S=xr[T],M=bi(S),C=b+S,R=Pe(C,h);if(M<w){let U=0;for(let B=0;B<5;B++){let K=bi(bi(S-v[B])-Q_[B]);U=ma(U,Bi(1-K/.48)*(B<2?1:.66))}R-=.019*U*Bi(w-M)}let E=g*n+T;for(let U=0;U<4;U++)c[E*4+U]=v[U];u[E]=v[4],a[3*E]=C,a[3*E+1]=R,a[3*E+2]=-h,l[2*E]=S,l[2*E+1]=w;let I=.962+(1-Bi((M-156)/84))*(.052*tr(C*.19+h*.1)+.079*fn(R*.32+C*.04));if(M>16&&M<178&&m<.95){let U=0;for(let B of[7,17,29]){let K=C+B*.786,V=h+B*.618,fe=Pe(K,V)-R;U=ma(U,Bi((fe/B-.411)/.215))}I*=1-.44*U*Bi((M-16)/12)*Bi((178-M)/60)}if(A){let U=bi(C-Lt(_))-cn(_)-1.38;I*=1-.64*Bi(1-Math.hypot(U*.57,(h-_)*.48))}if(f[3*E]=(.887-.076*m)*I,f[3*E+1]=(.484+.226*m)*I,f[3*E+2]=(.219+.328*m)*I,g&&T){let U=E-n-1,B=E-n,K=E-1,V=!1;if(M>13&&M<240){let fe=a[U*3+1]+R,X=a[B*3+1]+a[K*3+1];if(bi(fe-X)>.01){let re=2*Pe((C+a[U*3])*.5,h-1);V=bi(fe-re)>bi(X-re)}}V?(p[d++]=U,p[d++]=B,p[d++]=K,p[d++]=B,p[d++]=E,p[d++]=K):(p[d++]=U,p[d++]=B,p[d++]=E,p[d++]=U,p[d++]=E,p[d++]=K)}}}yield,s.setAttribute("position",new dt(a,3)),s.setAttribute("uv",new dt(l,2)),s.setAttribute("color",new dt(f,3)),s.setAttribute("grooves",new dt(c,4)),s.setAttribute("skid",new dt(u,1)),s.setIndex(new dt(p,1)),s.computeVertexNormals();for(let g of[0,r]){let h=i+g*2;for(let b=0;b<n;b++){let w=g*n+b,m=a[w*3],v=Pe(m-.65,h)-Pe(m+.65,h),_=Pe(m,h+.65)-Pe(m,h-.65),A=1/Math.hypot(v,1.3,_);s.attributes.normal.setXYZ(w,A*v,A*1.3,A*_)}}let x=s.attributes.normal.array;for(let g=0;g<x.length;g+=3){let h=.69*x[g]+.48*x[g+1]-.54*x[g+2],b=Bi((.43-h)/.48);f[g]*=1-.42*b,f[g+1]*=1-.43*b,f[g+2]*=1-.21*b}let y=new ot(s,t);return y.receiveShadow=!0,y}function r3(i){let e=new $a({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function s3(i,e,t,n,r,s){let a=e()*6,l=[],c=.32+.54*e(),u=.83+.68*e(),f=e()*.42;for(let h=0;h<34;h++){let b=a+2*of*(h+.34*e())/34,w=e()**4,m=.93+.078*fn(5*b)+.058*tr(7*b)+e()*.1-.17*w,v=.012*fn(b*3)+.03*e()-.08*w-f*Bi((.46+fn(b))*.9);l.push([tr(b)*m,fn(b)*m*u,v,.91+.15*e()-.51*w])}let p=.43+.19*e(),d=da(t*713+n*831|0),x=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[p-.11,.9,10703669],[p-.05,.8,8404528],[p,.81,11757121],[p+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],y;for(let h=0;h<x.length;h++){let[b,w,m]=x[h],v=[],_=h>=2&&h<=6?d:e;for(let A=0;A<34;A++){let[T,S,M,C]=l[A],R=w*(1+ma(0,b)*(c-.66))*(.96+.08*_())*s,E=r*(b+ma(0,b)**2*M)+.34*(d()-.5);v.push(i.pt(t+T*R,E,n+S*R,m,C*(.84+d()*.32)))}if(h)for(let A=0;A<34;A++){let T=(A+1)%34;i.quad(y[T],y[A],v[A],v[T])}y=v}let g=i.pt(t,r*(.998-f*.2),n,13074515);for(let h=0;h<34;h++)i.tri(y[h],g,y[(h+1)%34])}function O1(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),u=i.pt(t,n+c,r,o),f;for(let p=0;p<5;p++){let d=l+p*2*of/5,x=s*(.69+e()*.52),y=tr(d)*x,g=fn(d)*x,h=i.pt(t+y,n-.31*s,r+g,o,.39);p||(f=h),i.pt(t+.61*y,n+c*(.56+.43*e()),r+.61*g,o,.97+e()*.23)}for(let p=0;p<5;p++){let d=f+p*2,x=f+(p+1)%5*2;i.quad(x,d,d+1,x+1),i.tri(x+1,d+1,u)}}function o3(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),u=s*(.035+e()*.07),f=tr(a)*c,p=fn(a)*c,d=o%3?12162891:8943681;i.tri(i.pt(t+f*.16-u,n-.09,r+p*.16,d,.3),i.pt(t+f*.16+u,n-.09,r+p*.16+u,d,.42),i.pt(t+f+.18*l,n+l,r+p,d,1.55))}}var er=1384744,pa=16774104,gr=16733964,sf=6709849;function a3(i,e,t){let n=Lt(e)+t*(cn(e)+.3),r=Pe(n,e),s=-e,o=(Vi(e+16)-Vi(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,pa),i.post(n,r+.79,s,.118,.31,.103,gr),i.post(n,r+.68,s,.111,.11,.105,er),bi(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,sf);let a=Math.atan(Vi(e-16))+.22*t,l=(c,u,f=0)=>[n+c*tr(a)-f*fn(a),r+u,s+c*fn(a)+f*tr(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),pa),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),er);for(let c of[-.52,.52]){let u=c+t*.49,f=c+t*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-t*.57,1.71,.023),l(u-t*.57,1.71,.023),16763941),i.panel(l(u-t*.57,1.71,.023),l(f-t*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,er);let a=(u,f)=>{let p=Oe((u-3.52)*1.42,0,1),d=Oe((u-1.21)/3,0,1);return[n+t*(f?.85-p*p*.8:.018),r+u,s+.11*fn(4*d+e)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[er,pa,er,gr,pa,gr,gr,gr,gr,gr];for(let u=1;u<l.length;u++){let f=l[u-1],p=l[u];i.panel(a(f,0),a(f,1),a(p,1),a(p,0),c[u-1])}}}function l3(i,e,t){let n=Lt(e),r=Pe(n,e),s=cn(e)+1.38,o=ma(r,Pe(n-s,e),Pe(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let u=n+c*s,f=Pe(u,e)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,er),i.post(u,f-.94,a,1.39,1.19,1.19,er),i.post(u,f-.94,a,1.13,1.38,.86,sf),i.post(u,f+.44,a,1.11,.84,.85,gr);for(let p=0;p<3;p++){let d=f+1.54+p*.66;i.panel([u-.51,d,a+.41],[u+.51,d+.41,a+.41],[u+.51,d+.72,a+.41],[u-.51,d+.31,a+.41],pa)}for(let p of[-1,1])i.post(u+p*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let p of[-1,1]){let d=u+c*p*1.39;i.post(d,Pe(d,e)-.7,a,.056,o-Pe(d,e)+3.4,.056,sf),i.post(d,Pe(d,e)-.7,a,.161,.884,.161,er),i.panel([d,o+1.41,a],[d+c*1.53,o+1.16,a-.43],[d+c*1.53,o+2.11,a-.43],[d,o+2.7,a],p>0?gr:er)}}i.post(n,o,a,2*s+1.05,1.91,1.04,er),i.post(n,o-.11,a,2*s+1.05,.12,1.04,gr),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,sf),i.post(n,o-.17,a,2*s+.25,.07,.77,er);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,pa);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===Pn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let f=new An(c);f.colorSpace=Ut,f.anisotropy=4,t.set(e,new Ct({map:f}))}let l=new ot(new Wt($_(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function xd(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],p;for(let d=0;d<=o;d++){let x=e+d*s,y=cn(x)+r+.48*fn(d*.87),g=Lt(x)+t*y,h=-x,b=Pe(g,x),w=d===u||d===o,m=.92-.36*n()-(w?.83:0),v=t*(.21*n()+(w?.57:0)),_=f.map(([A,T])=>[g+v*T-t*(A+.08),b+m+T,h+.18*T]);if(w||(i.post(g,b-.81,h,.143,m+1.23,.171,a),i.post(g,b+m+.306,h,.167,.095,.197,c),i.post(g-t*.134,b+m-.034,h,.142,.068,.072,2696997)),d&&d!==u+1){let A=n()>.5;for(let T=1;T<_.length;T++){let S=T===9||T===4?a:A&&T>5?c:l;i.panel(p[T-1],_[T-1],_[T],p[T],S,.64+.31*n(),.75+.33*n())}}p=_}}function c3(i){let e=new xt({vertexColors:!0,roughness:.92,side:Pt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*u3(i,e,t,n,r){let s=B1(),o=da(38708+i),a=!1,l=B1(),c=da(i+9476),u=da(8517+i),f=[],p=ki(i),d=i<2e3||i>5900&&i<8100,x=da(11689+i*23);i>=0&&i<Pn&&p<.65&&(i===0?(xd(l,19,1,x),xd(l,74,-1,x)):x()<(d?.67:.32)&&xd(l,i+7+x()*67,x()>.5?1:-1,x));for(let y of[-1,1]){for(let g=0;g<e;g+=12){let h=i+g;h>=0&&h<=Pn&&bi(h-46)>4&&bi(h-1e3*Math.round(h/1e3))>3&&a3(l,h,y)}if(yield,p<.5&&o()<(d?.81:.24)){let g=i+o()*e,h=Lt(g)+y*(d?164+o()*51:184+o()*65),b=d?41+o()*44:22+o()*26,w=d?2+Math.floor(o()*3):2;for(let m=0;m<w;m++){let v=h+y*o()*25,_=-g+o()*90-45,A=m===0?34+o()*19:14+o()*19;s3(s,o,v,_,b*(1-m*.17)+o()*3,A),a=!0}}for(let g=0;g<48;g++){g%16===0&&(yield);let h=i+c()*e,b=cn(h)+.78+c()**2*19,w=Lt(h)+b*y,m=.11+c()**2*(b<cn(h)+4?.29:.76);if(g%3===0&&p<.8){let v=2+c()*3;for(let _=0;_<v;_++){let A=w+c()-.5,T=h+c()-.5;o3(l,c,A,Pe(A,T)-.045,-T,.15+c()*.77)}}else if(p<.5||c()>.57){let v=1+c()*2.3;for(let _=0;_<v;_++){let A=w+c()-.5,T=h+c()-.5;O1(l,c,A,Pe(A,T)-m*.21,-T,m,c()>.42?10049332:12748883),m*=.47}}}}if(p<.7)for(let y=0;y<28;y++){y===14&&(yield);let g=i+u()*e,h=(u()>.5?-1:1)*(cn(g)-1.73+u()*5.26),b=.047+u()**2*.102,w=5+u()*12;for(let m=0;m<w;m++){let v=g+(u()-.5)*4.3,_=Lt(v)+h+u()+u()-1,A=b*(.21+.81*u()**2);O1(l,u,_,Pe(_,v)-A*.34,-v,A,u()>.41?9133888:11501914)}}for(let y=Math.ceil(i/1e3)*1e3;y<i+e;y+=1e3)y>=0&&y<=Pn&&f.push(l3(l,y===0?46:y,n));if(yield,a){let y=s.finish(r);y.castShadow=y.receiveShadow=!1,f.push(y),yield}return f.push(l.finish(t)),f}function z1(i){let e=j_(),t=n3(e),n=r3(e),r=c3(e),s=120,o=new Map,a=new Map,l=new Map;function*c(u){let f=u*s,p=yield*i3(f,s,t),d=yield*u3(f,s,r,a,n);return[p,...d]}return(u,f=Lt(u))=>{let p=Math.floor(u/s);for(let[y,g]of o)if(y<p-1||y>p+5){for(let h of g)i.remove(h),h.geometry.dispose();o.delete(y)}for(let y of l.keys())(y<p-1||y>p+5)&&l.delete(y);for(let y=p-1;y<=p+5;y++)if(!o.has(y)){l.has(y)||l.set(y,c(y));let g=l.get(y),h=g.next();if(y<=p+2)for(;!h.done;)h=g.next();if(h.done&&(o.set(y,h.value),i.add(...h.value),l.delete(y)),y>p+2)break}let d=f-Lt(u),x=Math.sign(d)*ma(0,bi(d)-20)*Bi((bi(d)-20)/20);for(let y of o.values())for(let g of y)g.material===n&&(g.position.x=x)}}var{min:wl,max:f3,abs:vd,sin:af,cos:h3,hypot:d3,random:fi}=Math;function p3(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),p=l-u,d=c-f;p=p*p*(3-2*p),d=d*d*(3-2*d);let x=u&255,y=u+1&255,g=(f&255)*256,h=(f+1&255)*256;return(s[g+x]*(1-p)+s[g+y]*p)*(1-d)+(s[h+x]*(1-p)+s[h+y]*p)*d}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,p=0,d=.77,x=2*u+o(u*3,f*3)*.62,y=2*f+o(f*3,u*3)*.62;for(let b=0;b<6;b++){p+=d*(o(x+23,y+16)-.5),d*=.57;let w=x;x=x*1.61-y*1.23,y=w*1.23+y*1.61}let g=u*u+f*f,h=f3(0,1-g);t[l*256+c]=Oe((h+p*.92-.19)*h*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;e[f]=Oe(128+(t[u-1]-t[u+1])*860,0,255),e[f+1]=Oe(128+(t[u-256]-t[u+256])*860,0,255),e[f+2]=r()*255,e[f+3]=t[u]*255}let a=new Un(e,256,256);return a.magFilter=jt,a.minFilter=Nn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function k1(i,e,t){let n=t?9e3:1900,r=t?new ht:new li,s=t?dt:dn,o=new s(new Float32Array(n*4),4).setUsage(kt),a=new s(new Float32Array(n*4),4).setUsage(kt),l=new s(new Float32Array(n*4),4).setUsage(kt);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new dt(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new st([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new Rt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new Cr(r,c):new ot(r,c);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let f=0,p=0;return{add(d,x,y,g,h,b,w,m,v,_,A){let T=f++%n;o.setXYZW(T,d,x,-y,e.clock.value-A),a.setXYZW(T,g,h,b,w),l.setXYZW(T,t?fi()**.68:fi(),m,v,_),p++},update(){if(!p)return;let d=wl(n,f);t?r.setDrawRange(0,d):r.instanceCount=d;for(let x of[o,a,l])x.needsUpdate=!0;p=0},clear(){f=p=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function m3(i,e){let n=new ht,r=new Uint16Array(2200*6),s=new dt(new Float32Array(2200*12),3).setUsage(kt),o=new dt(new Float32Array(2200*16),4).setUsage(kt);for(let p=0;p<2200;p++){let d=p*4;r.set([d,d+1,d+2,d+2,d+1,d+3],p*6)}n.setIndex(new dt(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new Rt({transparent:!0,uniforms:e,depthWrite:!1,side:Pt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new ot(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(p,d,x,y){let g=d.x+x*.302*d.cy,h=d.s-x*.302*d.sy;s.setXYZ(p,g,Pe(g,h)+.023,-h),o.setXYZW(p,x,d.travel,e.clock.value,y)}return{add(p,d,x){let y=c++%2200*4;f(y,p,-1,x),f(y+1,p,1,x),f(y+2,d,-1,x),f(y+3,d,1,x),u=!0},update(){u&&(n.setDrawRange(0,wl(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function V1(i){let e={cloud:{value:p3()},clock:{value:0},px:{value:720},pace:{value:new k},sun:{value:new k(42,29,-33).normalize()}},t=k1(i,e,!1),n=k1(i,e,!0),r=m3(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(f,p,d,x,y=f.i===0){if(p<=0)return;let g=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let h=af(f.yaw),b=h3(f.yaw),w=f.model===1||f.model===3?1.37:1.327;y&&e.pace.value.set(f.vx,f.vy,-f.v*b);let m=Oe((vd(f.x-Lt(f.s))-cn(f.s)+2)/4,0,1),v=Oe((f.vx-f.v*h)/6,-1,1),_=Oe(vd(v)+vd(f.steer)*.42,0,1.35),T=Oe(f.v/46,0,1.19)*(.86+m*.64+f.boost*.33+_*.44)*(1-ki(f.s)*.66);for(let S=0;S<4;S++){let M=x?.[S],C=f.i*4+S,R=M?.d??(S<2?-1:1),E=M?.z??(S%2?w:-w),I=E>0,U=M?.contact,B=U?.x??f.x+R*.93*b-E*h,K=U?.s??f.s-E*b-R*.93*h,V=U?.y??Pe(B,K),fe=U?.load??1;if((U?U.gap>.052||fe<=0:f.y-E*af(f.pitch)+R*.93*af(f.roll)-V>.237)||f.v<1.6&&!g){s[C]=null;continue}let re=s[C],oe=re?d3(K-re.s,B-re.x):0;(oe>9||re&&K<re.s)&&(re=null);let te=re?re.travel+oe:0,be=(g||!re&&(f.land>.135||fe>1.48))&&e.clock.value-(a[C]??-1)>.16;be&&(a[C]=e.clock.value);let ne=s[C]={x:B,s:K,sy:h,cy:b,travel:te,y:V},H=Oe(.42+.58*fe+.21*R*v,.33,1.38);re&&oe>.002&&r.add(re,ne,(I?.84:.34)*(.78+m*.29+_*.21)*H);let z=(re?oe:wl(f.v*p,.6))*H,se=wl(1.65,(I?1:.56)*T*H),pe=Math.floor(fi()+z*(y?7.6:d?2.9:1.17)*(I?1:.42)+(be?y?18:d?9:4:0)),xe=d?Math.floor(fi()+z*(y?68:7)*(I?1:.24)*(1+_*.33)+(be?y?138:39:0)):0;for(let Ne=0;Ne<pe+xe;Ne++){let le=Ne>=pe,P=le||fi()<(y?.71:I?.52:.37),he=re&&!be?fi():0,me=(fi()-.5)*.36,Re=B+(re?(re.x-B)*he:0)+me*b,Se=K+(re?(re.s-K)*he:0)-me*h,Ie=V+(re?(re.y-V)*he:0),Me=fi(),Ce=(be?1.85:.5+se)*(.32+.68*Me),Qe=P?(.17+.38*Me)*f.v:0,tt=(R*(I?3.2:3.85)+(fi()-.5)*4.2+v*2.9)*Ce,O=(I?fi()*6:fi()*4-6)*Ce-Qe,L=tt*b-O*h,Q=tt*h+O*b,G=(le?5.14:P?4.2:3.25)*Ce+Qe*af(f.pitch),ee=le?.23+.39*Me:P?.29+.31*Me:1.28+fi()*.84,J=le?.007+.025*fi()**3:(P?.62:1.27)*(.64+fi()*.66)*(be?1.38:1),we=le?.91:(P?.81:y?.263:.323)*wl(1.2,se+.14)*(d?1:1.18);(le?n:t).add(Re,Ie+.095,Se,L,G,Q,ee,J,we,+P,(be?0:he-1)*p)}}}return{emit:u,clear:c,update(f,p){l||(l=i.children.find(d=>d.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=f,e.px.value=p,t.update(),n.update(),r.update()}}}var{PI:yd,sin:cs,cos:Tl,abs:ga,random:g3,max:kr,min:Al}=Math,G1=k;function x3(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new An(t);return n.colorSpace=Ut,n}function v3(i){let e=new Es().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let l=o.createLinearGradient(0,251,0,407);l.addColorStop(0,"#e2b184"),l.addColorStop(1,"#ae7855"),o.fillStyle=l,o.fillRect(0,252,1024,260);let c=new An(s);c.mapping=Uo,c.colorSpace=Ut,i.environmentIntensity=.24,i.environment=c});e.colorSpace=Ut,e.wrapS=sr;let t=new Rt({side:Fn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new ot(new xn(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function y3(i){let e=new ws(1,1,ur),t=new Ci(1,1,{depthTexture:e,samples:0,colorSpace:Ut}),n=new Ao,r=new Rs(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new He},focal:{value:0},motion:{value:0},seed:{value:0}},o=new Rt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new ot(new Wt(2,2),o)),(a,l,c,u)=>{let{width:f,height:p}=i.domElement,d=f*p>36e5?0:Al(2,i.capabilities?.maxSamples||0);t.samples!==d&&(t.dispose(),t.samples=d),t.setSize(f,p),s.px.value.set(1/f,1/p),s.focal.value=.5*p*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function H1(i,e,t=null){let n=new Ao,r=new Dn(63,1,.14,1500),s=v3(n),o=z1(n),a=A1(n),l=V1(n),c=w1(n);n.fog=new Wa(16766629,.00345);let u=new el(16771271,3.2);n.add(u,u.target,new Qa(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=tl,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let f=x3(64,U=>{let B=U.createRadialGradient(32,32,1,32,32,32);B.addColorStop(0,"#fff"),B.addColorStop(.55,"#ffffffb0"),B.addColorStop(1,"#ffffff00"),U.fillStyle=B,U.fillRect(0,0,64,64)}),p=new gn(new Wt(1,1).rotateX(-yd/2),new Ct({map:f,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),d=new It;p.frustumCulled=!1,p.instanceMatrix.setUsage(kt),p.renderOrder=-1,n.add(p);let x=y3(e),y=S1(n),g=[],h=0,b=0,w=0,m=1,v=Ou(),_=!!globalThis.matchMedia?.("(pointer: coarse)").matches,A=_?1024:2048;u.shadow.mapSize.setScalar(A);let T=[],S=!1,M;function C(U,B=0,K=!1){m=1,v.reset(),K!==S&&(S=K,u.shadow.mapSize.setScalar(Al(e.capabilities.maxTextureSize,K?4096:A)),u.shadow.map?.dispose(),u.shadow.map=null);for(let V of T)V.bay.detach(),V.steam.detach();for(let V of g)n.remove(V.group,V.shade),V.shade.geometry.dispose(),V.shade.material.dispose(),V.dispose?.();if(y.reset(),l.clear(),w=b=h=0,g=U.list.map(V=>{let fe=d1(V.model,V.i===B,V.i===B?V.shockColor:null,U.series||0,!!t&&V.i===B);return fe.shade=new ot(new Wt(3.8,5.85,5,8).rotateX(-yd/2),new Ct({color:4661526,map:f,depthWrite:!1,transparent:!0})),n.add(fe.group,fe.shade),fe}),U.service){let V=1;for(let fe of U.list){if(!(U.services?.[fe.i]??(fe.i===B?U.service:null)))continue;let re=g[fe.i],oe=fe.i===B?0:V++,te=T[oe]??={bay:N1(oe?I1:void 0),steam:E1()};te.bay.attach(re.group,U.series,fe.model),te.steam.attach(re.group,U.series,fe.model),re.crew=te}M=T[0].bay}}let R=new G1,E=new G1;function I(U,B,K,V,fe=null){let X=innerWidth,re=innerHeight,oe=Al(3840/X,2160/re,(e.capabilities.maxTextureSize||4096)/kr(X,re)),te=S||fe?.capture?oe:Al(kr(1,devicePixelRatio),oe,_?Math.sqrt(13e5/(X*re)):1/0)*m;(e.domElement.width!==Math.floor(X*te)||e.domElement.height!==Math.floor(re*te))&&e.setDrawingBufferSize(X,re,te),o(B.s,B.x),t||a(U,B,K),c(U,B,K);let be=B.y,ne=B.s,H=B.x;u.position.set(H+42,be+29,-ne-33),u.target.position.set(H,be,-ne),y.step(U,B,g,K),p.count=0;for(let le of U.list){let P=g[le.i];if(P.group.visible=P.shade.visible=!le.out&&ga(le.s-ne)<290&&ga(le.x-H)<290&&(!le.done||le===B),le.reboot||le.out){P.group.visible=P.shade.visible=!1,y.tumble(le,P,K);continue}if(!P.group.visible)continue;if(P.update(le,K,U.t),P.crew){let Ie=U.services?.[le.i]??U.service,Me=le===B||(le.x-H)**2+(le.s-ne)**2<1764;P.crew.bay.update(Ie,le,Me),P.crew.steam.update(Ie,le,le===B&&!fe&&V===0&&Ie.active)}let he=Pe(le.x,le.s),me=P.shade.geometry.attributes.position,Re=cs(le.yaw),Se=Tl(le.yaw);for(let Ie=0;Ie<me.count;Ie++){let Me=me.getX(Ie),Ce=me.getZ(Ie);me.setY(Ie,Pe(le.x+Me*Se-Ce*Re,le.s-Me*Re-Ce*Se)-he)}if(me.needsUpdate=!0,P.shade.position.set(le.x,he+.048,-le.s),P.shade.rotation.y=-le.yaw,P.shade.material.opacity=.73/(1+kr(0,le.y-he)*2.5),ga(le.s-ne)<50)for(let Ie of P.tires){let Me=Ie.contact;if(!Me||Me.gap>.22)continue;let Ce=Math.sqrt(1-Me.gap/.22)*(.86+.14*Al(Me.load,1.6));d.position.set(Me.x,Me.y+.035,-Me.s);let Qe=Math.atan2(Pe(Me.x,Me.s+.38)-Pe(Me.x,Me.s-.38),.76),tt=Math.atan2(Pe(Me.x+.27,Me.s)-Pe(Me.x-.27,Me.s),.54);d.rotation.set(Qe,-le.yaw-(Ie.z<0?le.steer*.37:0),tt,"XZY"),d.scale.set(.69*Ce,1,.91*Ce),d.updateMatrix(),p.setMatrixAt(p.count++,d.matrix)}ga(le.s-ne)<130&&ga(le.x-H)<130&&l.emit(le,K,ga(le.s-ne)<24,P.tires,le===B)}p.instanceMatrix.needsUpdate=!0,l.update(K,re*te*.89);let z=1-Math.exp(-K*7);w+=(B.yaw*.78+Math.atan2(B.vx,Math.max(B.v,4))*.13-w)*(1-Math.exp(-K*11));let se=Oe((B.v-10)/55,0,1);h+=(B.boost-h)*z;let pe=V===1?13.1:V===4?7.35+.49*se+.4*h:10.36+.48*se+.29*h,xe=V===1?6.07:V===4?2.83+.25*se:3.98+.32*se,Ne=.091*y.shake+.049*B.hit+.034*B.land;if(fe){let le=fe.angle-B.yaw,P=fe.dist*Math.cos(fe.elev),he=H+P*cs(le),me=ne-P*Tl(le);r.position.set(he,kr(be+1.05+fe.dist*cs(fe.elev),Pe(he,me)+.22),-me),fe.crew&&U.services[B.i].active?R.set(H+Math.sin(B.yaw)*1.24,be+1.27,-ne-Math.cos(B.yaw)*1.24):R.set(H,be+1.03,-ne)}else if(V===2)r.position.set(H+8.93,be+1.33,-ne+3.2+2.8*cs(U.t*1.12)),r.position.y=kr(r.position.y,Pe(r.position.x,-r.position.z)+.32),R.set(H,be+1.03,-ne+.55);else if(V===3){let le=Oe(U.t/5.8,0,1),P=12+cs(yd*le)*4;r.position.set(H-P,kr(Pe(H-P,ne+18-35*le)+1.5,be+1.45),-ne-18+35*le),R.set(H,be+1.02,-ne-.47)}else{let le=H-pe*cs(w),P=ne-pe*Tl(w),he=kr(be+xe+.16*h,Pe(le,P)+1.34);for(let Re=2;Re<6;Re++){let Se=Re/6,Ie=Pe(H+Se*(le-H),ne+Se*(P-ne));he=kr(he,be+1+(Ie+.48-be-1)/Se)}r.position.set(le,he,-P);let me=Pe(H+cs(w)*14,ne+14*Tl(w))-Pe(H,ne);b+=(Oe(me*.52,-1.12,1.07)-b)*z,R.set(H+cs(w)*11,be+1.28+b-kr(0,he-be-xe-.16*h)*11/pe,-ne-11*Tl(w))}fe||y.follow(B,r,R),fe||(r.position.y+=Ne*(g3()-.5)*4),r.fov=fe?34:V===3?23:V===2?40:(V===1?64:V===4?54:58)+se*8.5+h*5.5,!fe&&V===0&&U.service?.active&&!B.out&&!B.done&&!B.reboot&&M.view(r,R,X/re,U.service.elapsed),t&&(r.aspect=X/re,t.view(r,R,g[0].group,K)),r.aspect=X/re,r.updateProjectionMatrix(),r.lookAt(R),!fe&&!t&&r.rotateZ(-B.steer*.022),s.position.copy(r.position),y.update(K,r),fe||S||!_&&m>.72?x(n,r,fe||V===2||V===3?0:se*se*.009+h*.024,U.t):e.render(n,r),!S&&!fe&&(m=v.sample(K))}return{quality:!0,reset:C,replay(){w=b=h=0,y.reset(),l.clear()},draw:I,project(U){return E.set(U.x,U.y+3,-U.s).project(r),E.z<1&&E.z>0?[(E.x+1)*innerWidth/2,(1-E.y)*innerHeight/2]:null}}}function W1(i,e){let t=document.createElement("div"),n=document.createElement("div");t.id="deck",n.id="hands",i.append(t,n);let r=Vn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",t.append(a),a});return()=>{let s=e.pilot&&e.mode==="eyes";if(t.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(e.yaw),u=Math.cos(e.yaw),f=Math.cos(e.pitch),p=Math.sin(e.pitch);function d(b,w){b-=e.x,w-=e.z;let m=u*b+c*w,v=c*b-u*w+.065,_=.51+e.bob,A=v*f+_*p;return[o*.5*A+l*m,a*.5*A+l*(_*f-v*p),0,A]}let x=d(-1.215,-2.16),y=(b,w)=>d(b-1.215,w-2.16).map((m,v)=>m-x[v]),g=[...y(.0025,0),...y(0,.0025),0,0,1,0,...x];t.style.transform="matrix3d("+g.join(",")+")",e.marks=Vn.map(([b,w],m)=>{r[m].className=e.fix[m]===3?"fixed":m===e.target?"hot":"";let[v,_,,A]=d(b,w);return[100*v/A/o,100*_/A/a,A<.01?2:.5]});let h=Math.round(e.hit*11);return n.style.backgroundPosition=h%3*50+"% "+Math.floor(h/3)*100/3+"%",n.style.transform="translateY("+((.724-e.pitch)*l+e.bob*a)+"px)",!0}}var{abs:Xs,cos:lf,sin:en,min:ni,max:ii,PI:Vr,random:Oi,floor:zn}=Math,et="#10171d",on="#37404a",At="#a6b0ac",ri="#fff4d4",us="#ff4917",X1=ms.map(i=>"#"+i.color.toString(16).padStart(6,"0")),hi=i=>{let e=en(i*834.127)*6173.54;return e-zn(e)},q1=["07","21","46","13","88"];function Y1(i,e=!0){let t=new Image,n=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=D=>"#"+(D.shockColor??$s[Rl[n][D.model]]).toString(16).padStart(6,"0");function o(D,Y){let F=Y?1.06:1.23;l.drawImage(t,480*(n-1),280*(D.model+(Y?5:0)),480,280,-2.4*F,-2.65*F,4.8*F,2.8*F)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1});i.replaceChildren(a);let c,u,f,p,d,x,y,g=0,h=!1,b,w,m,v=(D,Y,F,W,q)=>{l.fillStyle=D,l.fillRect(Y,F,W,q)};function _(D,...Y){l.beginPath(),l.moveTo(Y[0],Y[1]);for(let F=2;F<Y.length;F+=2)l.lineTo(Y[F],Y[F+1]);l.closePath(),l.fillStyle=D,l.fill()}function A(D,Y,...F){l.beginPath(),l.moveTo(F[0],F[1]);for(let W=2;W<F.length;W+=2)l.lineTo(F[W],F[W+1]);l.lineWidth=Y,l.strokeStyle=D,l.stroke()}function T(D,Y,F,W,q=W){l.fillStyle=D,l.beginPath(),l.ellipse(Y,F,W,q,0,0,2*Vr),l.fill()}function S(D,Y,F,W,q){l.save(),l.translate(Y,F),l.scale(W/64,W/64),l.fillStyle=q,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(D,0,0),l.restore()}function M(D,Y,...F){let W=l.createLinearGradient(0,D,0,Y);return F.forEach((q,ie)=>W.addColorStop(ie/(F.length-1),q)),W}function C(){let D=document.createElement("canvas");D.width=D.height=96;let Y=D.getContext("2d");for(let F=0;F<44;F++){let W=27+Oi()*42,q=27+Oi()*42,ie=6+Oi()*21,de=Y.createRadialGradient(W,q,0,W,q,ie);de.addColorStop(0,"#ffedc048"),de.addColorStop(.6,"#ffcf8a20"),de.addColorStop(1,"#ee994400"),Y.fillStyle=de,Y.fillRect(W-ie,q-ie,ie*2,ie*2)}return D}let R=C(),E=new Image;E.src="sky.webp";let I=new Image,U=Ou(),B,K,V=1;I.onload=()=>{let D=document.createElement("canvas");D.width=D.height=512;let Y=D.getContext("2d");Y.drawImage(I,0,0,512,512);let F=Y.getImageData(0,0,512,512);for(let q=0;q<F.data.length;q+=4){let ie=127+(F.data[q+1]-174)*2;F.data[q]=F.data[q+1]=F.data[q+2]=ie}Y.putImageData(F,0,0),B=l.createPattern(D,"repeat");let W=document.createElement("canvas");W.width=W.height=512;for(let q=0;q<F.data.length;q+=4){let ie=F.data[q]-127;F.data[q]=F.data[q+1]=F.data[q+2]=ie<0?0:255,F.data[q+3]=Math.min(120,Math.abs(ie)*1.45)}W.getContext("2d").putImageData(F,0,0),K=l.createPattern(W,"repeat")},I.src="sand.webp";function fe(){if(v(M(-u*.07,y+u*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,c,u),E.naturalWidth){let D=ii(c*1.62,u*2.9),Y=D*E.naturalHeight/E.naturalWidth,F=h?.1+.04*en(b.s*.007):Oe(.08+g*.32,-.46,.46);l.drawImage(E,(c-D)*(.5+F),y-.844*Y,D,Y)}for(let D=0;D<3;D++){l.beginPath(),l.moveTo(0,u);for(let Y=0;Y<c+32;Y+=32){let F=Y/u+g*.83+(h?b.s*.007:b.x*.003);l.lineTo(Y,y+u*(.024*D+.023+.023*en(F*6+D*5)+.013*en(F*17+1.3*D)))}l.lineTo(c,u),l.fillStyle=["#da985e","#c18149","#e6a35c"][D],l.fill()}v(M(y-.13*u,y+.1*u,"#ffcc8c00","#ffd19a38","#ffc67500"),0,y-.13*u,c,.23*u)}function X(D,Y,F){if(h)return[c*.51+(F-b.s)*w,m+(b.y-Y)*w,w];let W=F-d;if(W<=.28)return null;let q=f/W;return[c*.5+(D-p)*q-f*g,y+(x-Y)*q,q]}function re(D){return!b||D.s<b.s-2||D.s>b.s+240?null:X(D.x,D.y+2.91,D.s)?.slice(0,2)||null}function oe(D){let Y=Lt(D),F=cn(D);for(let W of[-1,1]){let q=Y+W*F,[ie,de,ue]=X(q,Pe(q,D),D);ie<-ue||ie>c+ue||(v(et,ie-.072*ue,de-1.8*ue,.144*ue,1.8*ue),v(ri,ie-.085*ue,de-1.56*ue,.17*ue,.38*ue),v(us,ie-.085*ue,de-1.84*ue,.17*ue,.31*ue),D%48===0&&(v(et,ie-.04*ue,de-4.9*ue,.08*ue,3.46*ue),_(us,ie,de-4.9*ue,ie+W*ue,de-4.75*ue,ie+W*ue,de-2.5*ue,ie,de-2.72*ue),_(ri,ie,de-4.26*ue,ie+W*ue,de-4.11*ue,ie+W*ue,de-3.46*ue,ie,de-3.61*ue)))}}function te(D){let Y=Lt(D),F=cn(D)+1,[W,q,ie]=X(Y,Pe(Y,D),D);l.save(),l.translate(W,q),l.scale(ie,ie),v(et,-F-.48,-9.8,F*2+.96,2.19),v(us,-F-.48,-7.76,F*2+.96,.18);for(let de of[-1,1]){v(et,de*F-.48,-9.8,.96,11);for(let ue=0;ue<5;ue++)v(us,de*F-.48,-7+ue*1.54,.96,.66);for(let ue=0;ue<7;ue++)for(let Ge=0;Ge<4;Ge++)(ue+Ge)%2&&v(ri,de*(F-.5*ue)-.25,-9.8+Ge*.51,.51,.51)}S(D===46?"DUST  RIOT":D===Pn?"FINISH":D/1e3+" KM",0,-8.12,1.71,ri),l.restore()}let be=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],ne=!1;function H(D){let Y=Lt(D),F=cn(D),W=[],q=Xs(b.x-Y);for(let ie of be){let de=Xs(ie)<=16?ie*F/16:ie+Math.sign(ie)*(F-16),ue=Y+(Xs(ie)===450?Math.sign(ie)*ii(450,q+460):de);W.push(X(ue,Pe(ue,D),D))}if(ne){let ie=W[22],de=W[0],ue=[];for(let Ge of[-1,1]){let Ee=[W[11+Ge*5]];for(let Ue=14;Ue<=246;Ue+=8){let Je=Y+Ge*Ue;Ee.push(X(Je,Pe(Je,D),D))}Ee.push(Ge<0?de:ie),ue.push(Ee)}W.bands=ue}return W}function z(D,Y,F,W,q,ie){let[de,ue,Ge]=D[F],[Ee,Ue,Je]=Y[F];_(ie,de+Ge*W,ue,de+Ge*(W+q),ue,Ee+Je*(W+q),Ue+.65,Ee+Je*W,Ue+.65)}function se(D,Y,F){let W=ki(D),q=Lt(D),ie=Pe(q,D+1)-Pe(q,D),de=Oe((D-b.s)/270,0,.79);for(let ue of Y.bands?[-1,0,1]:[-1]){let Ge=ue<0?Y:Y.bands[ue],Ee=ue<0?F:F.bands[ue];for(let Ue=ue<0&&Y.bands?6:0;Ue<(ue<0&&Y.bands?16:Ge.length-1);Ue++){let[Je,qe]=Ge[Ue],[Fe,Ke]=Ge[Ue+1],[at,ct]=Ee[Ue],[je,tn]=Ee[Ue+1];if(ii(Je,Fe,at,je)<0||ni(Je,Fe,at,je)>c||ni(qe,Ke,ct,tn)>u)continue;let Jt=ue<0&&Ue>=6&&Ue<16,an=Fe===Je?0:(Ke-qe)/(Fe-Je),In=Oe(ie*-.54+an*.31+(Jt?-.135:.003)+.032*en(Ue*.83+D*.034)+.03*hi(D),-.3,.17),nn="rgb("+zn(236+In*121+W*3)+","+zn(166+In*144+W*51+de*24)+","+zn(93+In*106+W*84+de*40)+")";_(nn,Je-.75,qe-.35,Fe+.75,Ke-.35,je+.75,tn+1,at-.75,ct+1)}}if(B&&D-b.s<28&&Y[11][1]<u&&F[11][1]>0){let ue=(Y[11][2]+F[11][2])*.5,Ge=ii(.2,F[11][1]-Y[11][1]);l.save(),l.beginPath();for(let[Fe,Ke]of Y)l.lineTo(Fe,Ke);for(let Fe=F.length-1;Fe>=0;Fe--)l.lineTo(F[Fe][0],F[Fe][1]);l.clip(),V>.72&&(l.globalCompositeOperation="overlay"),l.globalAlpha=.52*(1-Oe((D-b.s)/28,0,1));let Ee=c*.5-f*g-p%7*ue,Ue=F[11][1]+D%7*Ge,Je=ue*7/512,qe=Ge*7/512;l.translate(Ee,Ue),l.scale(Je,qe),v(V>.72?B:K,-Ee/Je,-Ue/qe,c/Je,u/qe),l.restore()}if(D-b.s<95){for(let ue of[8,11,14])for(let Ge of[-1,1]){let Ee=1.02*Ge+en(D*.023+ue*.61)*.54;z(Y,F,ue,Ee,.42,"#64371f37"),z(Y,F,ue,Ee+.42,.081,"#ffe4a33f")}for(let ue=0;ue<(D-b.s<25?18:2);ue++){let Ge=7+zn(hi(D*3+ue)*9),[Ee,Ue,Je]=Y[Ge],qe=hi(D+11*ue)*3-.6;v(ue%2?"#793c2833":"#ffe1a659",Ee+qe*Je,Ue,.11*Je+.1,.022*Je+.35)}}if(D%5===0){let ue=hi(D+3)>.5?1:-1,Ge=q+ue*(cn(D)+1+hi(D+2)*18),[Ee,Ue,Je]=X(Ge,Pe(Ge,D),D),qe=Je*(.22+hi(D)*1.25);Ee>-qe&&Ee<c+qe&&(T("#9f542a8c",Ee-qe*.5,Ue,qe*1.29,qe*.18),_("#794736",Ee-qe,Ue,Ee-.5*qe,Ue-qe*.71,Ee+qe*.4,Ue-qe*.82,Ee+qe,Ue-.11*qe,Ee+.47*qe,Ue+qe*.09),_("#c77d4f",Ee-.5*qe,Ue-qe*.71,Ee+.41*qe,Ue-qe*.83,Ee+qe,Ue-.1*qe,Ee-.03*qe,Ue-.29*qe))}D%16===0&&oe(D),(D===46||D>0&&D<=Pn&&D%1e3===0)&&te(D)}let pe=[],xe=[],Ne=0;function le(D){for(let Y of D.list){let F=pe[Y.i]??={};Y.round>0&&F.round!==Y.round&&(F.fired=D.t),F.round=Y.round,F.age=Y.round&&!Y.reboot&&!Y.out?ii(0,D.t-F.fired):1/0}}function P(D,Y,F,W){if(!e||Y<8)return;let q=vr(D.model),ie=q==="rocket",de=q==="twin",ue=pe[D.i].age,Ge=va(D),Ee=D.ammo?Ge===3?"#ffe955":Ge===2?"#ff9222":"#a2edff":us,Ue=!ie&&ue<.068?X(D.x+D.dx,D.y+1.91+D.dy,D.s+D.beam):null;for(let Je of de&&!h?[-1,1]:[0]){let qe=!Je||Je===(D.round%2?1:-1),Fe=qe?ii(0,1-ue/.103):0,Ke=h?1.04:F*.76+Je*.99,at=h?[-1.68,-1.56,-1.47,-1.48][n]:W+(de?.1:0);if(l.save(),l.translate(Ke,at),h){if(A(et,.09,-.19,.32,.03,-.06,.49,.22),A(At,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-Fe*.12,0),ie){v(et,-.21,-.227,1.4,.455),v(M(-.21,.2,At,on,et),-.18,-.21,1.42,.42);for(let ct of[-.19,.16,.83,1.16])v(et,ct,-.25,.11,.5);for(let ct=0;ct<3;ct++)A("#ff9c22",.05,.39+ct*.14,.081,.5+ct*.14,-.081);v(At,1.2,-.24,.09,.48)}else{let ct=de?.12:.19;v(et,-.22,-ct,.71,ct*2),v(At,-.19,-ct,.67,.036),v(et,.46,-ct*.42,.94,ct*.84),v(At,.59,-ct*.36,.8,.025);for(let je=0;je<5;je++)v(on,.52+.086*je,-ct*.65,.05,ct*1.3);v(on,1.29,-ct*.6,.19,ct*1.2);for(let je=0;je<4;je++)v("#c7934e",-.15+je*.069,-ct*.6,.042,ct)}v(Ee,.19,-.054,.057,.07),l.translate(ie?1.31:1.49,0)}else{let ct=de?-.57*Je:0;for(let je of[-1,1])A(et,.074,je*.063,0,ct+je*.086,.68),A(At,.021,je*.063,0,ct+je*.086,.68);if(l.translate(0,Fe*.082),ie){v(et,-.32,-.28,.64,.42),T(et,0,-.31,.24,.2),T(At,0,-.31,.203,.17),T(et,0,-.31,.165,.136),T(on,0,-.11,.35,.31),T(At,0,-.11,.29,.265),T(et,0,-.11,.26,.233),T("#452621",0,-.11,.21,.179);for(let je=0;je<8;je++)T("#f6bd60",lf(je*Vr/4)*.309,-.11+en(je*Vr/4)*.273,.02);v(Ee,-.1,.071,.2,.039)}else{let je=de?.124:.22;if(v(et,-.084,-.38,.168,.39),v(on,-.11,-.43,.22,.118),v(At,-.108,-.43,.216,.025),v(et,-je,-.24,2*je,.41),v(on,-je+.02,-.215,2*je-.04,.33),v(At,-je+.03,-.195,2*je-.06,.03),v(Ee,-je*.54,-.098,je*1.08,.046),!de)for(let tn=0;tn<4;tn++)v("#ddb45d",je+.01,-.15+tn*.065,.101,.046)}l.translate(0,ie?-.51:-.435)}if(qe&&ue<.068){if(Ue){let je=l.getTransform(),tn=a.width/c;l.save(),l.setTransform(tn,0,0,tn,0,0),A("#ff7829c2",de?3:5,je.e/tn,je.f/tn,Ue[0],Ue[1]),A("#fff9be",de?1:2,je.e/tn,je.f/tn,Ue[0],Ue[1]),l.restore()}let ct=(ie?.44:de?.19:.28)*(.66+Fe*.42);T("#ff862886",0,0,ct*1.32),T("#ffe05a",0,0,ct*.75),T(ri,0,0,ct*.46)}if(!ie&&qe&&ue<.28){let ct=ue,je=Je||1;l.translate(je*(.22+3*ct)*(h?-1:1),.4-3*ct+9*ct*ct),l.rotate(ct*29),v("#f1b954",-.069,-.027,.138,.054),v(ri,-.06,-.021,.1,.012)}l.restore()}}function he(D,Y){let F=Ee=>X(D.rx+(D.ex-D.rx)*Ee,D.ry+(D.ey-D.ry)*Ee,D.rs+(D.es-D.rs)*Ee),W=F(Y),q=F(ii(0,Y-.07));if(!W||!q)return;let[ie,de,ue]=W;if(ie<-3*ue||ie>c+3*ue||de<-3*ue||de>u+3*ue)return;l.save();for(let Ee=10;Ee>0;Ee--){if(Y<Ee*.025)continue;let Ue=F(Y-Ee*.025);if(!Ue||Ue[2]>u*.32)continue;let Je=Ue[2]*(.21+Ee*.065);l.globalAlpha=(11-Ee)*.066,l.drawImage(R,Ue[0]-Je,Ue[1]-Je,2*Je,2*Je)}l.globalAlpha=1,A("#ff622baf",ii(2,ue*.18),q[0],q[1],ie,de),A("#fff496",ii(1,ue*.077),q[0],q[1],ie,de),l.translate(ie,de),l.rotate(Math.atan2(de-q[1],ie-q[0]));let Ge=ii(ue,10);l.scale(Ge,Ge),_(et,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),v(At,-.21,-.08,.33,.057),T("#ff782195",-.2,0,.25),T(ri,-.2,0,.105),l.restore()}function me(D,Y){for(;Ne<D.spent.length;){let F=kn[D.spent[Ne++]];xe.push({x:F.x,s:F.s,y:Pe(F.x,F.s),t:0})}for(let F of D.list){let W=pe[F.i]??={};if(F.round&&F.rocketT>=0&&F.exploded!==F.round){let q=(D.t-F.rocketT)/.32;q>=0&&q<=1&&he(F,q)}if(F.exploded&&F.exploded!==W.exploded&&xe.push({x:F.ex,y:F.ey,s:F.es,t:0}),W.exploded=F.exploded,F.wreck&&W.wreck!==F.wreck&&xe.push({x:F.x,s:F.s,y:F.y,t:0,driver:!0}),F.det&&W.det!==F.det&&xe.push({x:F.tx,s:F.ts,y:F.ty,t:0}),F.use&&W.use!==F.use&&F.used!==1&&xe.push({x:F.ox,s:F.os,y:F.oy,t:0,kind:F.used}),F.used===1&&D.t-F.useT<.8){let q=Oe((D.t-F.useT)/.8,0,1),ie=X(F.ox+q*(F.tx-F.ox),F.oy+q*(F.ty-F.oy)+20*q*(1-q),F.os+q*(F.ts-F.os));ie&&(T(et,ie[0],ie[1],ie[2]*.24),T("#ff7821",ie[0],ie[1],ie[2]*.17))}W.wreck=F.wreck,W.det=F.det,W.use=F.use}for(let F=xe.length-1;F>=0;F--){let W=xe[F],q=W.t+=Y,ie=W.kind===3?4:W.kind===2?.65:2.2;if(q>ie){xe.splice(F,1);continue}let de=X(W.x,W.y,W.s);if(!de)continue;let[ue,Ge,Ee]=de;if(!(ue<-6*Ee||ue>c+6*Ee||Ee>u*.5)){if(l.save(),l.translate(ue,Ge),l.scale(Ee,Ee),l.globalAlpha=Oe((ie-q)*1.7,0,1),W.kind===2)l.beginPath(),l.ellipse(0,0,22*q,4*q,0,0,Vr*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let Ue=0;Ue<16;Ue++){let Je=(1+hi(23*Ue))*ni(1,.2+4*q),qe=lf(Ue*2.4)*Je*1.2,Fe=-Je*(1+.6*en(Ue))-q*2,Ke=l.createRadialGradient(qe,Fe,0,qe,Fe,Je*1.8);!W.kind&&q<.5+.18*hi(Ue)?(Ke.addColorStop(0,"#fffadc"),Ke.addColorStop(.38,"#ffb911"),Ke.addColorStop(.72,"#fc4300bd")):(Ke.addColorStop(0,"#26242bd9"),Ke.addColorStop(.51,"#504b49b3")),Ke.addColorStop(1,"#52453700"),T(Ke,qe,Fe,Je*1.8)}if(W.driver){l.translate(6*q,-1.3-ii(0,q*(10-6*q))),l.rotate(q*6),A(et,.36,0,-.3,0,.37),T(At,0,-.57,.22);for(let Ue of[-1,1])A(et,.145,0,-.21,Ue*.52,-.36,Ue*.73,.06),A(on,.18,0,.27,Ue*.32,.61,Ue*.46,1.02)}}l.restore()}}}let Re=[[-.66,-1.045],[0,-.962],[.66,-1.045]],Se=[[0,-1.77],...Re.map(([D,Y])=>[D+.42,Y-.101])],Ie=D=>D<=0?0:D>=1?1:D*D*(3-2*D),Me;function Ce(){let D=document.createElement("canvas");D.width=D.height=80;let Y=D.getContext("2d");for(let F=0;F<23;F++){let W=19+hi(F+631)*42,q=19+hi(F+622)*42,ie=9+hi(F+618)*10,de=Y.createRadialGradient(W,q,0,W,q,ie);de.addColorStop(0,q<35?"#534e47ae":"#151418d4"),de.addColorStop(.58,"#27242675"),de.addColorStop(1,"#211d1f00"),Y.fillStyle=de,Y.fillRect(W-ie,q-ie,ie*2,ie*2)}return D}function Qe(D){let Y=D>1?.065:0,F=M(-.14,.145,...D>1?["#d6cab7","#84756a","#332f2d"]:["#f8ffff","#b5ccdb","#4a5972"]);_(F,-.29,-.093,-.225,-.136,.232,-.136,.29,-.081,.29,.068,.235,.126,-.105,.126,-.137,.126-Y,-.16,.126,-.237,.126,-.29,.067),A("#f7f9e9",.015,-.276,-.09,-.224,-.13,.23,-.13,.282,-.08);for(let W=-1;W<=1;W++){let q=.066*W;A(et,.043,-.159,q-.014,.141,q-.014),A(At,.011,-.135,q+.01,.153,q+.01)}for(let W of[-1,1]){v(D>1?"#71351a":"#0a3583",.206*W-.024,-.101,.048,.202);for(let q of[-.075,.075])T(ri,.206*W,q,.015)}D&&(T("#20141180",-.127,.007,.074,.063),A("#26201f",.023,-.212,-.13,-.11,-.03,-.15,.025,-.067,.124),A(ri,.012,-.2,-.13,-.098,-.03,-.138,.025))}let tt=[[.72,.81,-.25],[.65,.76,-.49],[.78,.84,-.53],[[.72,.76,-.65],[.84,.88,-.11],[1,1,0],[.81,.84,-.22],[.84,.88,-.11]]],O=[.72,.76,-.145],L=(D,Y)=>D.services?.[Y.i]??(Y===b?D.service:null),Q=[];function G(D){for(let Y of D.list){let F=L(D,Y);if(!F||Y.out||Y.reboot){Q[Y.i]=null;continue}let W=Q[Y.i];(!W||W.job!==F)&&(W=Q[Y.i]={job:F,panels:F.damage.map(q=>({previous:q,lost:-10,fixed:-10}))});for(let q=0;q<3;q++){let ie=W.panels[q],de=F.damage[q];de>=24&&ie.previous<24&&(ie.lost=F.clock),de<ie.previous&&(ie.fixed=F.clock),ie.previous=de}}}function ee(D,Y,F){let{clock:W,damage:q}=D,[ie,de,ue]=h?O:n===3?tt[3][Y.model]:tt[n],Ge=Y!==b&&F*ie<17;l.save(),l.translate(0,ue),l.scale(ie,de);for(let Ee=0;Ee<3;Ee++){let[Ue,Je]=Re[Ee],qe=q[Ee],Fe=Q[Y.i].panels[Ee],Ke=Ee===0?-1:1,at=qe>=24?4:qe>=16?3:qe>=8?2:qe?1:0,ct=W-Fe.fixed,je=W-Fe.lost;l.save(),l.translate(Ue,Je),l.lineJoin="round";let tn=D.active&&D.panel===Ee;if(v("#07101b",-.311,-.153,.622,.306),tn||ct<.29){let Jt=ct<.29?"#78ffbf":"#ffbd40";for(let an of[-1,1])A(Jt,.034,an*.2,-.16,an*.315,-.16,an*.315,.16,an*.2,.16)}if(Ge){if(at<4&&v(at>1?on:At,-.27,at===3?-.26:-.11,.54,.22),at>=2){Me??=Ce();let Jt=(W+5+Ee*.31+Y.i*.17)%1;l.globalAlpha=.3+.16*(at-2),l.drawImage(Me,-.5+Ke*Jt*.3,-.85-Jt*.64,1,1)}l.restore();continue}if(at>=2){for(let Jt=-2;Jt<=2;Jt++)v(on,.084*Jt-.024,-.126,.048,.248);A("#dc581d",.025,-.28,-.09,-.125,.05,.073,-.057,.284,.05),A("#ffd069",.013,-.28,.1,-.14,.05,-.09,.105,.24,-.07),T("#ff5c1488",0,0,.126+.03*en(W*19),.084)}if(at<4){l.save();let Jt=at===3;l.translate(0,(Jt?-.144:at===2?-.042:0)-.09*ii(0,1-ct/.18)**2),l.rotate(Ke*(Jt?.46+.082*en(W*27):at===2?.108:0)),Qe(at),l.restore()}if(at>=2){Me??=Ce();let Jt=.64+ni(1,Y.v/67)*.52;for(let an=0;an<9;an++){let In=(W*Jt+8+an/9+Ee*.31+Y.i*.17)%1,nn=.32+In*(.67+.21*at),Zn=(h?-.81-ni(2,Y.v*.037):Ee===1?-.33:Ke*.5)*In;l.save(),l.globalAlpha=(.176*(at-1)+.08)*(1-In)**1.12,l.translate(Ke*.196+Zn+In*.13*en(an*32+W*6),-.055-In*(.91+at*.32)),l.rotate(an*5.1+In*.8),l.drawImage(Me,-nn/2,-nn/2,nn,nn),l.restore()}}if(je>=0&&je<.84){l.save(),l.globalAlpha=ni(1,(.84-je)*6),l.translate(Ke*je*(Ee===1?1.75:2.7),je*(6.3*je-3.8)),l.rotate(je*12*Ke);let Jt=1+je*1.6;l.scale(Jt,Jt*lf(je*16)),Qe(3),l.restore();for(let an=0;an<4;an++){let In=je*(an+1)*1.65;T(At,Ke*In*.8,je*je*7-In,.028)}}l.restore()}D.active&&!Y.done&&J(D),l.restore()}function J({elapsed:D,travel:Y,panel:F,hit:W,from:q}){let[ie,de]=Se[q+1],[ue,Ge]=Se[F+1],Ee=Ie(Y),Ue=ue-ie,Je=Ge-de,qe=q===-1?5:3,Fe=Y*qe,Ke=en(Fe*2*Vr)*.024,at="#144dcc",ct="#eff7ff";l.save(),l.translate(ie+Ue*Ee,de+Je*Ee),l.scale(.85,1),l.lineJoin=l.lineCap="round",T("#07102488",0,0,.44,.105);for(let nn of[-1,1])for(let Zn of[-1,1]){let si=nn*Zn>0?.5:0,zi=zn(Fe-si),N=(Fe-si-zi)/.43,ae=zi<=0?0:zi===qe?1:Ie((zi+si-.29)/qe),ve=zi<0?0:zi>=qe-1?1:Ie((zi+si+.71)/qe),ye=ae+(ve-ae)*Ie(N)-Ee,ce=zi>=0&&zi<qe&&N<1?.085*en(Vr*N)**2:0,Be=ni(Zn*(.36+.061*nn)+ye*Ue,(1.31-ie-Ue*Ee)/.85),Ve=.096*nn+ye*Je-ce,Ze=Zn*.386+ye*Ue*.4,Ye=-.21+nn*.069-ce*.55+W*.029,rt=[Ke,-.136,Ze,Ye,Be,Ve];A(et,.085,...rt),A(nn<0?on:At,.044,...rt),A(nn<0?At:ct,.042,Ze,Ye,Ze*.5+Be*.5,(Ye+Ve)*.5),T(on,Ze,Ye,.052),T(ct,Ze,Ye,.027),T(et,Be,Ve,.068,.033),T(At,Be,Ve-.018,.053,.02)}let je=.048*W+.008*en(D*12),tn=.268+.042*en(D*16),Jt=D%1.4;A(et,.022,.117,-.2,tn,-.63+je);let an=Jt<.14||Jt>.24&&Jt<.35;an&&T("#ff520063",tn,-.63+je,.094),T(an?"#ff4d08":"#611d11",tn,-.63+je,.041),an&&T("#fff6ad",tn,-.64+je,.022),l.save(),l.translate(Ke,je),l.rotate(Ke*3),v(et,-.142,-.27,.284,.208),v(at,-.116,-.246,.232,.153),S("42",0,-.112,.142,ct);let In=M(-.467,-.23,ct,"#b9d3ec","#44546b");A(et,.25,-.114,-.341,.114,-.341),A(In,.21,-.114,-.35,.114,-.35),A(at,.053,-.163,-.433,.163,-.433);for(let nn of[-1,1]){let Zn=nn*.098,si=-.323;T(et,Zn,si,.099),T("#56f1ff",Zn,si,.066),T("#041023",Zn,si,.042),T(ct,Zn-.022,si-.019,.017)}if(l.restore(),A(et,.077,.13,-.18,.26,-.13,.172,.082),A(ct,.041,.13,-.18,.26,-.13,.172,.082),T(at,.172,.082,.062,.047),l.save(),l.translate(-.2,-.17+.055*W),l.rotate(.97-1.24*W),A("#663712",.06,.05,0,-.307,0),A("#ecbe7e",.038,.05,0,-.307,0),A("#10121a",.175,-.307,-.05,-.307,.05),A("#363b48",.139,-.307,-.051,-.307,.051),T("#171822",-.307,-.091,.082,.041),T(at,0,0,.065),T(ct,0,-.023,.039,.023),l.restore(),W>.88){for(let nn=0;nn<7;nn++){let Zn=nn*.94,si=.11+.11*hi(nn+zn(D*24));A(nn%2?ri:"#ff9c19",.025,-.5,.1,-.5+si*lf(Zn),.1+si*en(Zn))}T("#fff6c0",-.5,.1,.066)}l.restore()}function we(D,Y){let[F,W,q]=X(D.x,D.y,D.s),ie=X1[D.model],de=Pe(D.x,D.s),ue=X(D.x,de,D.s);if(F<-4*q||F>c+4*q||W<0||W>u+4*q)return;l.save(),l.translate(...ue.slice(0,2)),l.scale(q,q),l.globalAlpha=Oe(.71-(D.y-de)*.11,.1,.7),T("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(F,W),l.scale(q,q);let Ge=Oe(D.roll,-.28,.28),Ee=D.model===2?.21:D.model===1||D.model===3?-.12:0,Ue=Oe((D.vx/ii(8,D.v)-g)*.58,-.33,.33),Je=.27*D.land*en(D.land*14)+.025*en(D.s*1.9)-ni(.13,D.air*.7);for(let Fe of[-1,1]){l.save(),l.translate(Fe*1.24,-.53-Ge*Fe),l.rotate(-Ge*.55),v(et,-.34,-.45,.68,.96),v(on,-.24,-.47,.49,.95);for(let Ke=0;Ke<10;Ke++){let at=-.46+(D.s*.78+Ke*.1)%.98;_("#1a1a1e",-.35,at,0,at+.06,.35,at,.35,at+.064,0,at+.117,-.35,at+.064),A("#5f554a",.012,-.3,at,0,at+.06,.3,at)}v("#c8995d6b",.26,-.41,.035,.82),l.restore(),A(et,.083,Fe*.35,-.45,Fe*1.29,-.51-Ge*Fe,Fe*.67,-1.05),A(At,.033,Fe*.35,-.47,Fe*1.29,-.53-Ge*Fe),A(et,.118,Fe*1.2,-.58-Ge*Fe,Fe*.76,-1.25+Je);for(let Ke=0;Ke<7;Ke++){let at=Ke/7;A(Ke%3?s(D):At,.044,Fe*(1.14-.44*at),-.58-Ge*Fe*(1-at)-at*(.65-Je),Fe*(1.25-.44*at),-.65-Ge*Fe*(1-at)-at*(.65-Je))}}if(l.translate(0,Je),l.rotate(-Ge),n&&r){P(D,q,Ue,n===1?-2.49:n===2?-2.02:D.model===0?-2.67:-2.31),o(D,!1),Y&&ee(Y,D,q);for(let Fe of[-1,1]){let Ke=Fe*(n===1?.46:n===2?.164:.68);if(D.boost&&(_("#51e9ff",Ke-.09,-.81,Ke,.04+en(D.s)*.08,Ke+.09,-.81),_(ri,Ke-.05,-.81,Ke,-.32,Ke+.05,-.81)),D.ram>1.34&&D.dir===Fe){let at=Fe*(1+2.6*en((1.8-D.ram)*6.82));v(on,0,-.89,at,.16),v(ie,at-.19,-1.1,.38,.62)}}l.restore();return}let qe=-1.88-Ee;P(D,q,Ue,qe-.07),v(et,-.88,-1.17,1.76,.74),_(ie,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),_("#112934",-.83,-1.27,Ue-.69,qe,Ue+.69,qe,.83,-1.27),_("#275063",Ue-.67,qe,Ue+.4,qe,-.78,-1.28);for(let Fe of[-1,1])if(A(et,.1,.86*Fe,-1.13,Ue+Fe*.68,qe),A(et,.065,-.66*Fe,-1.25,Ue+Fe*.62,qe),A(At,.019,.89*Fe,-1.21,Ue+.71*Fe,qe),v(et,Fe*.83-.2,-1.15,.4,.22),v("#ff2312",Fe*.83-.16,-1.11,.32,.105),v("#ffc477",Fe*.83-.14,-1.1,.25,.026),T(At,Fe*.6,-.71,.133),T(et,Fe*.6,-.71,.097),D.boost&&(_("#51e9ff",Fe*.69,-.7,Fe*.6,-.12+en(D.s)*.08,Fe*.49,-.7),_(ri,Fe*.65,-.7,Fe*.6,-.32,Fe*.55,-.7)),D.ram>1.34&&D.dir===Fe){let Ke=Fe*(1+2.6*en((1.8-D.ram)*6.82));v(on,0,-.89,Ke,.16),v(ie,Ke-.19,-1.1,.38,.62)}v(et,-.54,-1.23,1.08,.39);for(let Fe=-4;Fe<=4;Fe++)v(At,Fe*.107-.014,-1.17,.029,.27);if(v(on,-.84,-.61,1.68,.102),v(At,-.84,-.62,1.68,.028),v(et,Ue-.82,qe-.12,1.64,.17),v(ie,Ue-.8,qe-.099,1.6,.084),[1,3,4].includes(D.model)){for(let Fe of[-1,1])v(Fe===1?on:et,Fe*.72,-1.64,.084,.33);v(et,-1.18,-1.76,2.36,.17),v(ie,-1.16,-1.75,2.32,.064)}v("#142535",-.28,-1.62,.56,.34),S(q1[D.model],0,-1.33,.33,ri),A(At,.018,-.86,-1.37,-.22,-1.37),A("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Fe of[-1,1]){A(et,.032,Fe*.49,-.48,Fe*.79,-.78,Fe*1.11,-.78),A(At,.025,Fe*.53,-.48,Fe*.83,-.78),v("#e13a09",Fe*.84-.15,-1.04,.29,.032),v(on,Ue+Fe*.72-.06,qe-.17,.12,.088);for(let Ke=0;Ke<4;Ke++)T(At,Fe*(.31+.08*Ke),-.53,.017)}if(A(et,.022,.82,-1.29,.97,-2.72),_(us,.97,-2.72,1.51+en(D.s*.54)*.07,-2.49,.94,-2.38),D.model===0||D.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let Fe=M(-.5,.46,"#4f4842","#18181c","#352f2b");T(Fe,0,0,.49);for(let Ke=0;Ke<24;Ke++)l.rotate(Vr/12),v(Ke%2?"#242429":"#393736",-.047,-.507,.093,.075);T(on,0,0,.31),T(et,0,0,.253);for(let Ke=0;Ke<8;Ke++)l.rotate(Vr/4),A(At,.023,0,0,0,.227);T("#676157",0,0,.112),T(et,0,0,.059);for(let Ke of[-1,1])A("#a0804e",.04,-.42,Ke*.41,.42,-Ke*.41);l.restore()}D.hit>.29&&(l.globalAlpha=.3,v("#ff5d0a",-.91,-1.26,1.82,.61)),Y&&(l.globalAlpha=1,ee(Y,D,q)),l.restore()}function _e(D,Y){let[F,W,q]=X(D.x,D.y,D.s),ie=X1[D.model];l.save(),l.translate(F,W),l.scale(q,q),l.rotate(-D.pitch);let de=.42*D.land*en(D.land*14);for(let ue of[-1,1]){let Ge=1.45*ue;A(et,.12,Ge,-.58,ue*.62,-1.29+de);for(let Ee=0;Ee<7;Ee++)A(Ee%3?s(D):At,.06,Ge-ue*(Ee*.11),-.66-Ee*(.1-de/7),Ge-ue*(Ee*.11+.11),-.51-Ee*(.1-de/7))}l.save(),l.translate(0,de),n&&r?o(D,!0):(_(et,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),_("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),A(et,.07,-.59,-1.96,.24,-1.34),_(ie,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),_(et,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),A(At,.06,-.91,-.69,.83,-.69),v(ie,-.86,-2.09,1.38,.092),v(ri,1.93,-1.2,.209,.122),v(us,-1.91,-1.28,.14,.12),A(et,.026,-1.41,-1.14,-1.55,-2.93),_(us,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),S(q1[D.model],-.21,-.94,.41,ri)),P(D,q,0,0),Y&&!D.out&&!D.reboot&&ee(Y,D,q),l.restore();for(let ue of[-1,1]){l.save(),l.translate(ue*1.45,-.56+ni(.1,D.air)),l.rotate(D.s*1.7),T(et,0,0,.58),T(on,0,0,.47),T(et,0,0,.41),T(ie,0,0,.32),T(et,0,0,.27);for(let Ge=0;Ge<18;Ge++)l.rotate(Vr/9),v("#363338",-.079,-.61,.164,.08),Ge%2===0&&A(At,.028,0,0,0,.26);T(ie,0,0,.088),l.restore()}l.restore()}let Te=[],Z=[];function j(D,Y){let F=D.land>.19&&D.land>(Z[D.i]||0)+.035;if(Z[D.i]=D.land,!Y||D.v<2||D.air>.06)return;let W=Xs(D.s-b.s)<16,q=(1-ki(D.s)*.52)*(.23+D.v/43+Xs(D.steer)*.6),ie=F?W?95:13:zn(Oi()+Y*(W?122:25)*q);for(let de=0;de<ie;de++){let ue=Oi()>.5?1:-1,Ge=W&&Oi()<.69,Ee=(F?8.8:4.2*q)*Oi(),Ue=D.x+ue*1.23,Je=D.s-1.38+Oi()*.39;Te.push({x:Ue,s:Je,y:Pe(Ue,Je)+.15,vx:D.vx*.37+ue*(1+Ee),vy:Ee*(Ge?1:.38),vs:h?D.v*(F?.54:.34)-Oi()*5:-Oi()*3,t:0,r:Ge?.014+Oi()*.045:.72+Oi()*.66,grit:Ge})}}function ge(D){let Y=[];for(let F of Te){if(F.t+=D,F.t>1.24||F.s<b.s-36||F.grit&&F.y<Pe(F.x,F.s))continue;F.x+=F.vx*D,F.y+=F.vy*D,F.s+=F.vs*D,F.vy-=D*(F.grit?9.81:1.25);let W=X(F.x,F.y,F.s);if(!W||F.s>b.s+164)continue;Y.push(F);let[q,ie,de]=W,ue=de*(F.r+(F.grit?0:F.t*2.51));ie-ue>u||q+ue<0||q-ue>c||(F.grit?(l.globalAlpha=.8*(1-F.t/1.24),T("#8a441e",q,ie,ni(2.2,ue*.47),ni(1.5,ue*.3))):(l.globalAlpha=(1-F.t/1.24)**2*(h?.57:.42),l.drawImage(R,q-ue,ie-ue,2*ue,2*ue)))}Te=Y,l.globalAlpha=1}function ke(D,Y){let F=ii(0,D.y-Pe(D.x,D.s));w=ni(c/10.6,u/(7.25+.8*F)),m=u*(.68-.36*Oe(F/8,0,1)),y=u*.49-F*w*.29,fe();let W=c/w;for(let q=zn(D.s-W);q<=D.s+W;q++){let ie=X(D.x,Pe(D.x,q),q),de=X(D.x,Pe(D.x,q+1),q+1),ue=(ie[1]-de[1])/w,Ge=Oe(ue*1.9,-.75,.75);_("rgb("+zn(232+22*Ge)+","+zn(156+38*Ge)+","+zn(75+31*Ge)+")",ie[0]-.6,ie[1],de[0]+.6,de[1],de[0]+.6,u,ie[0]-.6,u),A("#ffdb8d",2,ie[0],ie[1],de[0],de[1]);for(let Ee=1;Ee<16;Ee++){let Ue=hi(q+Ee*2.16);v(Ee%2?"#893d272c":"#ffcd7888",ie[0]+Ue*w,ie[1]+(de[1]-ie[1])*Ue+hi(q*Ee*.06)*u*.44,w*.062,1.6)}}if(B){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let q=w*8/512,ie=D.s%8*w;l.translate(-ie,m),l.scale(q,q*.43),v(B,ie/q,0,c/q,(u-m)/(q*.43)),l.restore()}T("#59311d6e",c*.51,m+F*w,w*2.4,w*.092),_e(D,Y)}function ze(D){let Y=X(D.x,Pe(D.x,D.s),D.s);if(!Y)return;let[F,W,q]=Y;if(F<-q*3||F>c+q*3||W<-q*4)return;let ie={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[D.kind],de=Oe((D.s-b.s)*.014,1,2.5);if(l.save(),l.translate(F,W),l.scale(q,q),T("#491c1088",0,.04,1.45,.22),ie){v(ie+"33",-.49,-6,.98,5),v(et,-.8,-1.35,1.6,1.35);for(let ue of[-1,1])v(on,ue*.66-.07,-1.33,.14,1.28),v(ie,ue*.49-.035,-1.27,.07,1.16);v(ie,-.81,-1.3,1.62,.14),T(et,0,-2.4*de,.75*de),T(ie,0,-2.4*de,.68*de),S({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[D.kind],0,-2.09*de,.87*de,et)}else{if(D.kind==="tires")for(let ue=0;ue<3;ue++)v(ue===1?"#38373a":et,-.85,-.36*(ue+1),1.7,.33),T(on,0,-.36*(ue+1),.85,.079);else if(D.kind==="barrel"){v("#a44129",-.56,-1.24,1.12,1.24),T(on,0,-1.24,.56,.1);for(let ue of[.3,.93])v(At,-.58,-ue,1.16,.09)}else{v("#42342f",-1,-.94,2,.94),v(on,-.66,-1.22,1,.42);for(let ue=-3;ue<=3;ue++)v(At,ue*.19,-.87,.06,.74)}_("#ffc756",0,-2.83*de,.73*de,-1.53*de,-.73*de,-1.53*de),S("!",0,-1.71*de,.91*de,et)}l.restore()}function De(D){for(let Y of[-1,1]){let F=Lt(D.s)+Y*cn(D.s),W=X(F,Pe(F,D.s),D.s);if(!W)continue;let[q,ie,de]=W;v(et,q-.12*de,ie-4*de,.24*de,4*de),v("#ffbb26",q-.65*de,ie-4*de,1.3*de,2.3*de);for(let ue of[3.8,3])A(et,de*.24,q-.54*de,ie-(ue-.52)*de,q,ie-ue*de),A(et,de*.24,q,ie-ue*de,q+.54*de,ie-(ue-.52)*de)}}function Xe(D,Y,F){let W=F===3?18:F===1?13.8:F===4?7.8:10.25,q=F===3?2.68:F===1?6.18:F===4?3.13:4.15;f=F===3?ni(c*1.66,u*2.18):ni(c*.89,u*.93)*(1-Y.v*.00155-Y.boost*.041),p=Y.x-W*g,d=Y.s-W;let ie=Oe(Y.pitch,-.25,.24)*.56;x=ii(Y.y+q-ie*W,Pe(p,d)+1.6),y=u*(F===3?.75:.787)-(x-Y.y)*f/W,fe();let de=D.list.filter(Ee=>!Ee.out&&!Ee.reboot&&Ee.s>d+2.4&&Ee.s<b.s+278&&(!Ee.done||Ee===Y)).sort((Ee,Ue)=>Ee.s-Ue.s);if(!D.test){for(let Ee=Y.cursor;Ee<kn.length&&kn[Ee].s-Y.s<210;Ee++)D.spent.includes(Ee)||de.push(kn[Ee]);for(let[Ee,,Ue]of Ai){let Je=Ee-Ue*.57;Je>Y.s-5&&Je<Y.s+212&&de.push({kind:"jump",s:Je})}de.sort((Ee,Ue)=>Ee.s-Ue.s)}ne=Xs(Y.x-Lt(Y.s))>12;let ue=zn(Y.s+280),Ge=H(ue);for(let Ee=ue-1;Ee>d+.29;Ee--){let Ue=Ee-Y.s,Je=Ue>130?8:Ue>60?4:Ue>24?2:1;if(V<.6&&Ue>32&&(Je*=2),Ee%Je&&Ee!==46)continue;let qe=H(Ee);for(se(Ee,Ge,qe),Ge=qe;de.length&&de[de.length-1].s>=Ee;){let Fe=de.pop();Fe.kind==="jump"?De(Fe):Fe.kind?ze(Fe):we(Fe,L(D,Fe))}}}function $(D,Y,F,W){n=D.series||0,c=innerWidth,u=innerHeight,V=U.sample(F);let q=ni(devicePixelRatio,1.6,2048/c)*V;(a.width!==zn(c*q)||a.height!==zn(u*q))&&(a.width=zn(c*q),a.height=zn(u*q)),l.setTransform(q,0,0,q,0,0),b=Y,h=W===2,g+=(Math.tan(Y.yaw*.89)-g)*(1-Math.exp(-F*11)),f=u*.91,l.save(),e&&le(D),(D.services||D.service)&&G(D),h?ke(Y,L(D,Y)):Xe(D,Y,W);for(let de of D.list)!de.out&&!de.reboot&&(!h||de===Y)&&Xs(de.s-Y.s)<125&&j(de,F);ge(F),e&&me(D,F);let ie=l.createRadialGradient(c*.5,u*.48,u*.25,c*.5,u*.48,Math.hypot(c,u)*.55);ie.addColorStop(0,"#06101d00"),ie.addColorStop(1,"#07101c55"),v(ie,0,0,c,u),l.restore()}function Le(){U.reset(),Q.length=0,pe.length=xe.length=Ne=0,g=0,Te=[],Z=[],b=null}return{draw:$,project:re,reset:Le}}var _d={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function Z1(i,e){let t=Y1(i,!1),n=i.firstElementChild.getContext("2d"),r=e.state,s={};for(let g of Object.keys(_d)){let h=s[g]=new Image;h.src=g+".webp?v=17"}let o=[1,35,62],a=[27,54,81],l=[],c=0;function u(g){if(!l.length)for(let R=0;R<8;R++){let E=new Image;E.src="crawl-"+R+".webp?v=17",l.push(E)}let h=r.idx,b=r.time%1.4,w=b<.14||b>.24&&b<.35,m=0;r.deployed&&(r.done&&r.cheer>.05?m=89+Math.floor(r.time*11)%7:r.done?m=95:r.moving?m=o[h]+Math.floor(r.travel*(a[h]-o[h])):m=a[h]+(r.hit>.02?1+Math.round(r.hit*6):w?0:1)),l[Math.floor(m/12)]?.naturalWidth||(m=c);let v=l[Math.floor(m/12)];if(!v?.naturalWidth)return;c=m;let _=innerWidth,A=innerHeight,T=Math.min(Math.max(A,_*9/16),_*1.22),S=T*16/9,M=(_-S)*.5,C=A-T+Math.sin(g.s*.47)*A*.003;n.save(),n.setTransform(n.canvas.width/_,0,0,n.canvas.height/A,0,0),n.drawImage(v,m%3*864,Math.floor(m%12/3)*486,864,486,M,C,S,T),n.restore()}let f=W1(i,r),p=e.sim.list.slice(1),d=null,x=1;function y(g,h,b){let w=r.mode==="eyes",m=r.mode==="drive";if(t.draw({...g,test:!0,list:m?g.list:p},h,b,m?0:4),f()){d=null;return}if(r.crew){r.marks=[],d=null,u(h);return}if(m){r.marks=[],d=null;return}let v=(w?"visor":"unit")+r.idx,_=s[v],A=innerWidth,T=innerHeight,S=Math.max(T,A*9/16),M=S*16/9,C=(A-M)*.5-(w?r.turn*A*.1:0),R=(T-S)*.5+Math.sin(h.s*.47)*T*.003+(w?r.look*T*.9:0);if(r.marks=_d[v].map(([I,U,B])=>[(C+M*I*.01)*100/A,(R+S*U*.01)*100/T,B]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/A,0,0,n.canvas.height/T,0,0),!_.naturalWidth){n.fillStyle="#101820",n.fillRect(A*.34,T*.4,A*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",A/2,T*.4+29),n.restore();return}let E=Math.round(r.hit*5);d!==v&&(x=0,d=v),x=Math.min(1,x+b*9),n.drawImage(_,E%2*800,Math.floor(E/2)*450,800,450,C,R+T*(1-x)*.028,M,S);for(let[I,[U,B]]of r.marks.entries())r.fix[I]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(U*A/100,B*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",U*A/100,B*T/100+6));n.restore()}return{draw:y,replay:t.reset,reset:t.reset}}function J1(i){let e,t,n,r,s,o=!1,a=0,l=1;function c(w){o=!!w,t&&!i&&t.gain.setTargetAtTime(o?0:.69,e.currentTime,.012)}function u(){!i||!i.bus||(e=i.ctx,t=i.bus,s=i.noise)}function f(){if(i){u();return}let w=globalThis.AudioContext||globalThis.webkitAudioContext;if(w){if(!e)try{e=new w({latencyHint:"interactive"});let m=e.createDynamicsCompressor();m.threshold.value=-13,m.knee.value=7,m.ratio.value=7,m.attack.value=.002,m.release.value=.095,t=e.createGain(),t.gain.value=0,t.connect(m).connect(e.destination);let v=(A,T)=>{let S=e.createBuffer(1,Math.round(A*e.sampleRate),e.sampleRate),M=S.getChannelData(0);for(let C=0;C<M.length;C++)M[C]=T(C/M.length);return S};s=v(2,()=>2*Math.random()-1);let _=(A,T)=>{let S=e.createBufferSource(),M=e.createBiquadFilter(),C=e.createGain();return C.gain.value=0,M.frequency.value=T,S.buffer=A,S.loop=!0,S.connect(M).connect(C).connect(t),S.start(),{gain:C.gain,rate:S.playbackRate,cut:M.frequency}};n=_(v(.32,A=>{let T=2*Math.PI*32*A+.105*Math.sin(A*16*Math.PI);return Math.tanh(Math.sin(T)+.6*Math.sin(.5*T)+.32*Math.sin(2*T)+.21*Math.sin(3.5*T))}),480),r=_(s,830),c(o)}catch{e?.close().catch(()=>{}),e=t=null;return}e.state!=="running"&&e.resume().catch(()=>{})}}function p(w,m,v,_,A,T=0,S=0){if(!e||o||e.state!=="running")return;let M=e.currentTime+S,C=w==="bandpass",R=C?e.createBufferSource():e.createOscillator(),E=C?e.createBiquadFilter():R;C&&(R.buffer=s,R.connect(E)),E.type=w,E.frequency.setValueAtTime(m,M),E.frequency.exponentialRampToValueAtTime(v,M+A);let I=e.createGain(),U=e.createStereoPanner();U.pan.value=T,I.gain.setValueAtTime(0,M),I.gain.linearRampToValueAtTime(_,M+.002),I.gain.exponentialRampToValueAtTime(1e-4,M+A),E.connect(I).connect(U).connect(t),C?R.start(M,Math.random()):R.start(M),R.stop(M+A+.005)}function d(w,m,v,_,A=0,T=0,S=.084){if(!e||o||e.state!=="running")return;let M=e.currentTime+T,C=.965+Math.random()*.07,R=e.createGain(),E=e.createStereoPanner();R.connect(E).connect(t),E.pan.value=A,R.gain.setValueAtTime(1e-4,M),R.gain.linearRampToValueAtTime(S,M+.014),R.gain.exponentialRampToValueAtTime(S*.44,M+_*.68),R.gain.exponentialRampToValueAtTime(1e-4,M+_);for(let I of[1,2.06]){let U=e.createOscillator(),B=e.createGain();B.gain.value=I===1?1:.19,U.type=I===1?"sine":"triangle";let K=U.frequency;K.setValueAtTime(w*I*C,M),K.exponentialRampToValueAtTime(m*I*C,M+.38*_),K.exponentialRampToValueAtTime(v*I*C,M+_),U.connect(B).connect(R),U.start(M),U.stop(M+_+.01)}}function x(w){w==="out"?(p("bandpass",2200,420,.45,.13),d(490,1520,1190,.19,-.14,.042),d(1270,813,1880,.24,.15,.23)):w==="home"?d(1520,760,280,.35,.2):d(570,1040,640,.12,-.22,0,.054)}function y(w=0,m=0){if(!e||e.state!=="running")return;let v=e.currentTime,_=Math.min(1,Math.abs(w)/54);if(!i){let A=.54+1.29*_+.014*Math.sin(21*v)+.009*Math.sin(13*v);n.rate.setTargetAtTime(A,v,.06),n.cut.setTargetAtTime(205+_*610,v,.08),n.gain.setTargetAtTime(.069+.066*_,v,.05),r.cut.setTargetAtTime(460+_*1250,v,.12),r.gain.setTargetAtTime(.019+.245*_,v,.1)}if(m>.025&&v>=a){a=v+.28-.12*m,l*=-1;let A=.32*l,T=.38+.62*m;l>0&&d(620,920+Math.random()*440,490,.142,A,.014,.031*T),p("triangle",380+42*l,1130,.034*T,.175,A),p("bandpass",1220,3300,.094*T,.136,A),p("sine",413,191,.078*T,.088,A,.098),p("bandpass",3800,1840,.17*T,.074,A,.098)}}function g(){let w=.95+.1*Math.random();p("sine",157*w,47,.56,.174),p("bandpass",954,260,.48,.135),p("bandpass",2580,1080,.18,.068,.15);for(let[m,v,_,A]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])p("sine",m*w,m*w*.987,v,_,A);p("bandpass",3900,1560,.094,.079,-.22,.045),d(340,665,420,.1,.16,.073,.037)}function h(w){u();let m=(w-1)*.54;p("bandpass",4600,420,.51,.29,m),p("sawtooth",166,48,.078,.19,m,.024);for(let[v,_]of[[1733,.012],[1170,.062],[687,.12],[859,.223]])p("sine",v,v*.82,.063,.23,m,_),p("bandpass",v*2,v,.21,.09,m,_)}function b(){d(890,1320,880,.112,-.17,.08),d(1080,1980,1680,.218,.15,.19)}return{start:f,update:y,hammer:g,success:b,mute:c,call:x,shear:h}}var{sin:K1,cos:b3}=Math;function $1(i){let e=new wt,[t,n]=Vn[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(u,f,p,d,x,y,g){let h=new ot(new un(f,p,d),new xt({color:u,metalness:.62,roughness:.38}));return h.position.set(x,y,g),h.castShadow=h.receiveShadow=!0,e.add(h),h}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new Ct({color:16740373,transparent:!0,depthWrite:!1}),l=new ot(new Ts(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(u,f,p){l.visible=p&&f<3,l.scale.setScalar(1+.056*K1(u*7)),a.color.setHex(f===3?5701083:p?16757270:16726018),a.opacity=p?.88+.12*b3(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((d,x)=>{d.rotation.y=K1(x*4)*(3-f)*.067,d.position.y=.047+.007*(3-f)})}}}var{sin:Gr,cos:j1,atan:bd,hypot:M3,exp:cf,max:Md,min:Sd}=Math,Mi=i=>i<=0?0:i>=1?1:i*i*(3-2*i),wd=k;function Q1(i){let e=Bd([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=tf(),r=Vn.map((X,re)=>$1(re)),s=new wt;s.add(n.group,...r.map(X=>X.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,p=0,d=0,x=0,y=-1,g=0,h=0,b=0,w=!1,m=-1,v=0,_=0,A=0,T=0,S=0,M=zd(o,t,i),C=[0,2,1];function R(X=!0){_=0,a=e.t=0,l=c=-10,y=-1,u=f=h=g=S=b=0,w=!1,M.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:X,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),A=-.11,T=-.675,t.s=38,t.hp=19,t.v=25,E(0)}function E(X){X<0||X>2||(_=0,y=-1,o.idx=X,d=A,x=T,p=a,f=.32+M3(Vn[X][0]-.11-A,Vn[X][1]+.36-T)*.71,g=a+f,o.turn=o.look=0)}function I(X){if(X==="demo"){R(!0);return}if(X==="restart"){R(!1);return}if(X==="standby"){R(!1),o.crew=!0,o.loop=1,u=0;return}if(X==="deploy"){if((o.demo||o.done)&&I("standby"),o.crew&&o.deployed){o.deployed=!1,_=0,y=-1,u=0,i.call?.("home");return}o.pilot&&(M.stop(),w=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,m=-1,o.look=o.turn=0,u=1,A=-.13,T=-.34,n.group.rotation.y=0,E(o.fix.findIndex(oe=>oe<3)),f=1.52,g=a+f,v=a,i.call?.("out");return}if(o.crew&&X!=="pilot"&&X!=="drive")return;if(X==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,M.init(),o.x=A,o.z=T,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&R(!1),o.pilot||M.init(),_=0,y=-1,u=1,M.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){X==="drive"?(M.stop(),o.mode="drive",n.group.visible=!1):X==="camera"?o.mode="eyes":X==="center"?M.center():X==="strike"&&o.mode==="eyes"&&M.strike();return}if(X==="strike"||X==="repair"){if(o.demo&&o.done&&R(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let oe=o.fix.findIndex(te=>te<3);if(oe<0)return;E(oe)}_=Sd(3-o.fix[o.idx],X==="repair"?3:_+1);return}if(X==="drive"){o.crew&&(o.pilot=!0,M.init(),M.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,_=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let re=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}re&&X!=="camera"&&(o.mode="eyes"),X==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(X==="left"||X==="right")&&E((o.idx+(X==="left"?2:1))%3),typeof X=="number"&&o.idx!==X&&E(X)}R();function U(X,re={}){a+=X,e.t=a,t.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?R(o.demo):(t.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",b=Mi((a-4.15)/.6)*(1-Mi((a-5.25)/.6)),(S===0&&a>5.72||S===1&&a>8.64)&&(S++,E(C[S]))):b=0;let oe=o.mode==="drive",te=0;if(o.pilot)oe||(te=M.walk(X,re,a,n));else{let z=o.crew&&o.deployed;z&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(E(o.fix.findIndex(Me=>Me<3)),f=1.06,g=a+f,i.call?.("move")),o.look+=((o.crew?0:re.look||b||0)-o.look)*(1-cf(-X*9)),o.turn+=((o.crew?0:re.turn||0)-o.turn)*(1-cf(-X*8)),u=Oe(u+(oe?-X:X)*1.38,0,1);let se=Vn[o.idx],pe=Oe((a-p)/f,0,1),xe=Mi(pe);A=d+(se[0]-.038-d)*xe,T=x+(se[1]+.36-x)*xe;let Ne=(!o.crew||z)&&!oe&&xe===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,le=z?a>g+.24:o.demo?a>1.79&&a>g+.24:re.hit||_>0;Ne||(y=-1),Ne&&le&&a-l>(z?.62:.354)&&o.fix[o.idx]<3&&y<0&&(y=a),y>=0&&a-y>=.127&&(y=-1,c=l=a,i.hammer(),_=Md(0,_-1),o.fix[o.idx]++,t.hp=Sd(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(w=!0,m=a));let P=y>=0?.88*Mi((a-y)/.127):1-Mi((a-c)/.276);o.busy=_>0||y>=0,o.hit=P,o.done=w,o.moving=xe<1||u<1,o.label=se[2],te=o.moving?1:0;let he=Mi(u),me=-.31+(T+.31)*he,Re=o.mode==="eyes"&&u>.8,Se=.102*(1-Mi((Math.abs(A)-.26)/.13))*(1-Mi((-me-1.03)/.22)),Ie=Re?1.133+.063*(me+1.5)+Se+.012*te*Gr(24*a):ha(A*he,me);n.group.position.set(A*he,Ie,me),o.travel=pe,o.cheer=z&&o.done?Mi((a-m-.28)*3)*(1-Mi((a-m-1.72)*2)):0,n.group.rotation.set(0,0,0),o.crew&&!z&&(te=0),n.group.visible=u>.015&&(!o.crew||z),n.group.scale.setScalar(Md(.01,he)),n.update(a,P,Re,te,o.cheer,{progress:pe,dx:se[0]-.038-d,dz:se[1]+.36-x})}r.forEach((z,se)=>z.update(a,o.fix[se],se===(o.pilot?o.target:o.idx))),o.speed=t.v,o.time=a,oe&&!o.demo?(h=Oe(h+(re.steer||0)*X*7,-6.3,6.3),t.v=Oe(t.v+(re.gas?10:re.brake?-14:0)*X,12,39)):(h*=cf(-X*1.5),t.v+=(25+2*Gr(a*.85)-t.v)*(1-cf(-X*1.5))),t.s+=X*t.v,o.distance=Sd(900,t.s-38);let be=a%36,ne=[h,-4.8,4.8,-4.4],H=[0,-35+be*6,46-be*4,28+be*2];for(let z of e.list){let se=z.i;z.s=t.s+H[se],se&&(z.v=t.v+[0,6,-4,2][se]),z.x=Lt(z.s)+ne[se]+(se?.36*Gr(a+se):0),z.y=Pe(z.x,z.s),z.yaw=bd(Vi(z.s))+(se||!oe?0:(re.steer||0)*.113),z.pitch=bd((Pe(z.x,z.s+1)-Pe(z.x,z.s-1))*.5),z.roll=bd((Pe(z.x+.9,z.s)-Pe(z.x-.9,z.s))*.556),z.vx=z.v*Gr(z.yaw),z.steer=Oe(Vi(z.s+6)-Vi(z.s-6),-.5,.5)}i.update(t.v,te*(oe?0:1))}let B=new wd,K=new wd,V=new wd;function fe(X,re,oe){let te=oe.children[0];if(s.parent!==te&&te.add(s),te.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let ne=n.group.position;if(o.pilot){let H=Gr(o.yaw),z=j1(o.yaw),se=j1(o.pitch);B.set(ne.x-.065*H,ne.y+.51,ne.z+.065*z),K.set(B.x+H*se,B.y-Gr(o.pitch),B.z-z*se)}else B.set(ne.x,ne.y+.51+.004*Gr(a*19),ne.z+.065),K.set(ne.x+.032+.6*o.turn,ne.y+.113+.455*o.look,ne.z-.382);X.fov=70,X.near=.026}else if(o.crew){let ne=o.deployed?Mi((a-v)/1.37):0,H=n.group.position,z=Md(0,.94-X.aspect)*1.85,se=H.x*ne,pe=-1.06+(H.z+1.1)*ne;B.set(se-1.43+.38*ne+.15*Gr(a*.71),2.39-.37*ne+z*.39,pe-3.18+1.4*ne-z),K.set(se*.89,1.43+ne*.023,pe-.062),X.fov=35+z*7,X.near=.056}else if(o.mode==="drive")B.set(0,3.54,7.4),K.set(0,1.16,-7.8),X.fov=57,X.near=.14;else{let ne=o.demo?1-Mi((a-.22)/2.04)+Mi((a-12.1)/2.6):.105,H=Gr(a*.43)*.27;B.set(-1.71-1.7*ne+H,2.03+.58*ne,-3.33-2.72*ne),K.set(-.075,1.395-.32*ne,-1.03+.96*ne),X.fov=37,X.near=.074}X.position.copy(te.localToWorld(B)),re.copy(te.localToWorld(K)),X.lookAt(re),X.updateProjectionMatrix(),X.updateMatrixWorld(),o.marks=r.map(({part:ne})=>(V.set(0,.104,0),ne.localToWorld(V).project(X),[(1+V.x)*50,(1-V.y)*50,V.z]))}return{sim:e,p:t,state:o,view:fe,update:U,act:I,bot:n}}var ut=i=>document.getElementById(i),mf=[...document.querySelectorAll(".mark")],em=[...document.querySelectorAll(".panelButton")],El=new Set,qs=i=>El.has(i),xf=J1(),Ht=Q1(xf),Ae=Ht.state,ff=["Left intake","Nose plate","Right intake"],fs=!1,Ad=!1,Ed=!1,Zs=!1,hs=!1,hf=new URLSearchParams(location.search),S3=Cd(),nr=Rd(ut,Ae,Cl,hf),Js,df,gf=!1,Td=0,pf=0,Dt=(i,e)=>{ut(i).textContent!==String(e)&&(ut(i).textContent=e)};function Cl(){if(!Ad){Ad=!0,fs=!0;try{xf.start()}catch{fs=!1}Dt("sound",fs?"Sound on":"Sound off")}}function Ys(){gf||(gf=!0,Js=Z1(ut("road"),Ht),Js.reset(),df?.dispose(),ut("quality").hidden=!0,Dt("renderer","Lite"))}function w3(){if(new URLSearchParams(location.search).has("lite"))return Ys();try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!e)return Ys();let t=e.getExtension("WEBGL_debug_renderer_info");if(t&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return Ys();i.addEventListener("webglcontextlost",Ys),df=new cl({canvas:i,context:e,antialias:!1,alpha:!1}),df.setSize(innerWidth,innerHeight,!1),Js=H1(ut("road"),df,Ht),Js.reset(Ht.sim)}catch{Ys()}}function hn(i){Cl(),hs=!1,Ae.crew&&i==="reset"?Ht.act("standby"):Ae.crew&&i==="cycle"?Ht.act("drive"):Ae.pilot&&i==="reset"?(Ht.act("restart"),Ht.act("pilot")):Ae.pilot&&typeof i=="number"?Ht.act("strike"):i==="try"||i==="reset"?(Ht.act("restart"),Ht.act("camera"),i==="try"&&Ht.act("repair")):i==="cycle"?Ht.act(Ae.mode==="drive"?"camera":"drive"):typeof i=="number"?(Ae.mode==="drive"&&Ht.act("camera"),Ht.act(i),Ht.act("repair")):Ht.act(i),Dt("status",i==="demo"?"Replaying demo":i==="cycle"&&Ae.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+ff[Ae.idx]:"Switching view")}ut("sound").onclick=()=>{if(!Ad){Cl();return}fs=!fs,xf.mute(!fs),Dt("sound",fs?"Sound on":"Sound off")};ut("deploy").onclick=()=>hn("deploy");ut("pilot").onclick=()=>hn("pilot");ut("replay").onclick=()=>hn("demo");ut("reset").onclick=()=>hn("reset");ut("eye").onclick=()=>hn("camera");ut("exit").onclick=()=>hn("cycle");ut("look").onclick=()=>{if(Ae.pilot)return hn("center");Cl(),hs=!hs};var tm=-1/0;ut("primary").onpointerdown=i=>{i.pointerType!=="touch"||!Ae.pilot||Ae.mode!=="eyes"||Ae.done||(i.preventDefault(),tm=performance.now(),hn("strike"))};ut("primary").onclick=i=>{i.detail&&performance.now()-tm<650||(Ae.crew?hn(Ae.done?"standby":"deploy"):Ae.pilot?hn(Ae.mode==="drive"?"pilot":Ae.done?"drive":"strike"):Ae.demo||Ae.mode==="drive"&&Ae.done?hn("try"):Ae.mode==="drive"?hn("camera"):Ae.done?hn("drive"):hn("repair"))};for(let i of[mf,em])i.forEach((e,t)=>e.onclick=()=>hn(t));ut("road").onclick=i=>{if(Ae.pilot||Ae.crew)return;if(Ae.demo){hn("try");return}if(Ae.mode==="drive"||Ae.done)return;if(hs){hs=!1;return}let e=i.clientX/innerWidth*100,t=i.clientY/innerHeight*100,n=1/0,r=Ae.idx;for(let[s,[o,a,l]]of(Ae.marks||[]).entries()){let c=Math.hypot((e-o)*innerWidth/innerHeight,t-a);l<1&&c<n&&(n=c,r=s)}n<21?hn(r):hn("strike")};var uf={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.code;if(!(!uf[e]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(e))&&!(e==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(El.add(e),Cl(),Ae.crew){let t={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[e];t&&hn(t);return}if(Ae.pilot){let t={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[e];t&&hn(t);return}Ae.mode==="drive"&&["left","right"].includes(uf[e])||uf[e]&&hn(uf[e])}});addEventListener("keyup",i=>El.delete(i.code));addEventListener("blur",()=>{El.clear(),nr.reset()});document.addEventListener("visibilitychange",()=>{Ed=document.hidden,xf.mute(Ed||!fs),El.clear(),nr.reset(),pf=0});function T3(){let i;try{i=navigator.getGamepads?.()}catch{}let e=S3(i,Ae,hn),t=nr.axes;Zs=e.connected;let n=(l,c)=>Number(qs(l))-Number(qs(c)),r=n("KeyD","KeyA")||t.dx||e.dx,s=n("KeyS","KeyW")||t.dy||e.dy,o=n("ArrowRight","ArrowLeft")||t.pan||e.pan,a=n("ArrowDown","ArrowUp")||t.tilt||e.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:qs("Space")||e.hit,look:qs("KeyW")||qs("ArrowUp")||e.up||hs?1:Math.max(0,-e.tilt),turn:e.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||qs("ArrowUp")||e.gas,brake:s>.23||qs("ArrowDown")||e.brake}}function A3(i){let e=nr.enabled;Dt("mode",i?"Manual drive":"Autodrive  /  "+(Zs?"Pad online":e?"Touch":"Manual bot")),Dt("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let t=Ae.target>=0,n=i?"You have the wheel":Ae.done?"Armor restored":Ae.notice>0?Ae.feedback:Ae.label+"  \xB7  "+(t?Ae.fix[Ae.idx]+"/3  \xB7  In reach":Ae.pitch<=.32?"Look down":Ae.range<.45?"Step closer":"Follow the orange dots");Dt("status",n),Dt("help",i?e?"Move stick up for gas, down to brake":Zs?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":Ae.done?"Take the wheel or reset to practice again":e?(nr.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":Zs?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),Dt("primary",i?"Pilot 42":Ae.done?"Drive":"Hammer"),ut("primary").disabled=!1,ut("primary").classList.toggle("armed",t&&!Ae.done&&!i),ut("primary").classList.toggle("swing",Ae.hit>.48),ut("eye").hidden=ut("stations").hidden=!0,ut("look").hidden=i,ut("exit").hidden=i||Ae.done,Dt("look","Center");let r=ut("pointer").style;r.left=50+Ae.x*53+"%",r.top=50+Ae.z*23+"%",r.transform="translate(-50%,-50%) rotate("+Ae.yaw+"rad)",Vn.forEach(([s,o],a)=>{let l=ut("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=Ae.fix[a]===3?"fixed":a===Ae.target?"hot":""}),ut("scope").hidden=i}function E3(){ut("scope").hidden=ut("stations").hidden=ut("eye").hidden=ut("look").hidden=!0,ut("exit").hidden=ut("reset").hidden=!1,ut("primary").disabled=!1;for(let i of mf)i.hidden=!0;Dt("primary",Ae.done?"Reset track":Ae.deployed?"Recall 42":"Deploy 42"),Dt("exit","Drive"),Dt("view","42   /   Exterior"),Dt("mode","Autodrive  /  "+(Ae.deployed?Ae.done?"All clear":"Repairing":"Standby")),Dt("status",Ae.done?"42  /  Armor restored":Ae.deployed?Ae.label+"  \xB7  "+(Ae.moving?"Crawling":Ae.fix[Ae.idx]===3?"Repaired":Ae.fix[Ae.idx]+" / 3 hits"):"42 ready  /  "+(3-Ae.fix.filter(i=>i===3).length)+" panels left"),Dt("help",Ae.done?"Drive or reset the repair loop":Zs?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function C3(){let i=Ae.mode==="drive",e=Ae.mode==="eyes",t=Ae.fix.filter(r=>r===3).length;if(nr.refresh(),document.body.classList.toggle("crew",Ae.crew),ut("deploy").hidden=Ae.crew||Ae.done&&Ae.pilot,Dt("pilot","Pilot 42"),Dt("reset","Reset"),ut("pilot").hidden=Ae.pilot,ut("layout").hidden=!(Ae.pilot&&nr.enabled),ut("quality").href=Ae.pilot?"?lite=1&pilot=1"+(nr.enabled?"&layout="+nr.layout:""):Ae.crew?"?lite=1&crew=1":"?lite=1",Dt("hp",Ht.p.hp),Dt("repaired",t+" / 3 repaired"),ut("bar").firstElementChild.style.cssText="width:"+Ht.p.hp+"%;background:"+(Ae.done?"var(--mint)":"var(--orange)"),Dt("mph",Math.round(Ht.p.v*2.237)),Dt("lap","Loop "+String(Ae.loop).padStart(2,"0")+"  \xB7  "+Math.floor(Ae.distance)+" / 900 m"),Ae.crew){E3();return}if(Ae.pilot){ut("reset").hidden=!1,Dt("exit","Drive");for(let r of mf)r.hidden=!0;A3(i);return}ut("scope").hidden=!0;let n=Ae.fix[Ae.idx]<3?Ae.idx:Ae.fix.findIndex(r=>r<3);Dt("mode",Ae.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),Dt("view",e?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),Dt("status",Ae.done?"Armor restored":i?"You have the wheel":Ae.look>.55?"Road ahead":Ae.label+"   /   "+(Ae.moving?"Moving":Ae.fix[Ae.idx]===3?"Repaired":Ae.fix[Ae.idx]+" of 3 strikes")),Dt("help",Ae.demo?"Click Start repair to fix the first panel.":i?Zs?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":Ae.done?"All panels repaired. Take the wheel or reset.":Zs?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),Dt("primary",Ae.demo||i&&Ae.done?"Start repair":i?"Pilot 42":Ae.done?"Drive":Ae.busy?"Repairing\u2026":"Repair "+ff[n]),ut("primary").disabled=!!(Ae.busy&&!Ae.demo&&!i&&!Ae.done),ut("eye").hidden=i||Ae.demo,ut("look").hidden=!e||Ae.demo,ut("exit").hidden=i||Ae.done||Ae.demo,ut("reset").hidden=Ae.demo,ut("stations").hidden=Ae.demo||i||Ae.done,Dt("look",hs?"Look down":"Look up"),Dt("eye",e?"Exterior":"Bot view"),Dt("exit","Drive"),ut("primary").classList.remove("armed","swing"),em.forEach((r,s)=>{r.textContent=ff[s]+"  "+(Ae.fix[s]===3?"\u2713":Ae.fix[s]+"/3"),r.className="panelButton "+(Ae.fix[s]===3?"fixed":s===Ae.idx?"active":""),r.disabled=Ae.fix[s]===3}),mf.forEach((r,s)=>{let[o,a,l]=Ae.marks?.[s]||[0,0,2];r.hidden=i||Ae.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||Ae.fix[s]===3||Ae.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===Ae.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+Ae.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+ff[s]))})}function nm(i){let e=pf?(i-pf)*.001:.016;if(pf=i,!Ed){gf||(Td=e>.18?Td+1:0,(Td>=3||e>1.5)&&Ys());let t=T3(),n=Math.min(.24,Math.max(.001,e));do{let r=Math.min(.05,n);Ht.update(r,t),n-=r,(Ae.wrapped||Ae.time<.07)&&(hs=!1,Js.replay())}while(n>1e-5);try{Js.draw(Ht.sim,Ht.p,Math.min(e,.064),0)}catch(r){if(gf)throw r;Ys(),Js.draw(Ht.sim,Ht.p,.016,0)}C3(),ut("load").hidden=!0}requestAnimationFrame(nm)}hf.has("pilot")||hf.has("layout")?Ht.act("pilot"):hf.has("crew")&&Ht.act("standby");ut("load").querySelector("a").href=Ae.pilot?"?lite=1&pilot=1"+(nr.enabled?"&layout="+nr.layout:""):Ae.crew?"?lite=1&crew=1":"?lite=1";w3();requestAnimationFrame(nm);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
